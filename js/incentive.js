/* js/incentive.js — 加班激勵獎金引擎與渲染。
   Classic script module: load order in index.html matters; payroll rules are unchanged. */
    const IncentiveBonusEngine = (() => {
        function formatDateStr(d) {
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        function getCycleRange(monthStr, cycleCfg) {
            const [y, m] = monthStr.split('-').map(Number);
            const offset = cycleCfg.startMonthOffset ?? -1;
            // 保留既有月份位移語意，只修正 29–31 日在短月份溢位到下個月的問題。
            const startD = dateWithClampedDay(y, m - 1 + offset, cycleCfg.startDay);
            const endD = dateWithClampedDay(y, m + offset, cycleCfg.endDay);
            return { startStr: formatDateStr(startD), endStr: formatDateStr(endD) };
        }

        function evaluateTier(hours, tiers) {
            const sorted = [...tiers].sort((a, b) => a.minHours - b.minHours);
            let matched = null;
            let nextTier = null;
            for (const tier of sorted) {
                if (hours >= tier.minHours) matched = tier;
                else { nextTier = tier; break; }
            }
            return {
                amount: matched ? matched.amount : 0,
                nextTier: nextTier ? {
                    minHours: nextTier.minHours,
                    amount: nextTier.amount,
                    hoursNeeded: Number((nextTier.minHours - hours).toFixed(2))
                } : null
            };
        }

        function calculate(normalizedRecords, monthStr, config) {
            const range = getCycleRange(monthStr, config.cycle);

            const stats = normalizedRecords.reduce((acc, rec) => {
                if (rec.workDate >= range.startStr && rec.workDate <= range.endStr) {
                    acc.weekdayOtHours += rec.weekdayOtHours;
                    acc.holidayOtHours += rec.holidayOtHours;
                    acc.leaveHours += rec.leaveHours;
                }
                return acc;
            }, { weekdayOtHours: 0, holidayOtHours: 0, leaveHours: 0 });

            stats.weekdayOtHours = Number(stats.weekdayOtHours.toFixed(2));
            stats.holidayOtHours = Number(stats.holidayOtHours.toFixed(2));
            stats.leaveHours = Number(stats.leaveHours.toFixed(2));

            const passLeave = stats.leaveHours <= config.eligibility.maxLeaveHours;
            const passWeekdayOt = stats.weekdayOtHours >= config.eligibility.minWeekdayOvertimeHours;
            const isEligible = passLeave && passWeekdayOt;

            const wdEval = evaluateTier(stats.weekdayOtHours, config.weekdayTiers);
            const holEval = evaluateTier(stats.holidayOtHours, config.holidayTiers);

            const weekdayBonus = isEligible ? wdEval.amount : 0;
            const holidayBonus = (isEligible || !config.eligibility.applyGateToHolidayBonus) ? holEval.amount : 0;

            return {
                range,
                stats,
                eligibility: { isEligible, passLeave, passWeekdayOt },
                weekday: { hours: stats.weekdayOtHours, bonus: weekdayBonus, potential: wdEval.amount, nextTier: wdEval.nextTier },
                holiday: { hours: stats.holidayOtHours, bonus: holidayBonus, potential: holEval.amount, nextTier: holEval.nextTier },
                totalBonus: weekdayBonus + holidayBonus
            };
        }

        return { calculate, getCycleRange };
    })();

    // Adapter 層：只讀現有 records 與 resolveDayType，轉換為引擎標準格式
    function adaptRecordsForIncentive(rawRecords, selectedMonth, config, range = null) {
        const excluded = config.eligibility.excludedLeaveTypes || [];
        return rawRecords.flatMap((record) => {
            if (range && (record.date < range.startStr || record.date > range.endStr)) return [];
            let weekdayOtHours = 0;
            let holidayOtHours = 0;
            let leaveHours = 0;

            if (record.mainType === '加班') {
                if (getEffectiveOtSubType(record, selectedMonth) === '工作日') {
                    weekdayOtHours = toFiniteNumber(record.hours);
                } else {
                    holidayOtHours = toFiniteNumber(record.hours);
                }
            } else if (record.mainType === '請假' && !excluded.includes(record.subType)) {
                leaveHours = toFiniteNumber(record.hours);
            }
            return [{ workDate: record.date, weekdayOtHours, holidayOtHours, leaveHours }];
        });
    }

    // 渲染獨立獎金區塊 UI（PRO 關閉或功能關閉時直接跳過計算）
    function renderIncentiveBonusSection(selectedMonth) {
        applyIncentiveVisibility();
        if (!isProMode() || incentiveConfig.enabled === false) return;
        if (!selectedMonth) return;
        const incentiveRange = IncentiveBonusEngine.getCycleRange(selectedMonth, incentiveConfig.cycle);
        const normalized = adaptRecordsForIncentive(records, selectedMonth, incentiveConfig, incentiveRange);
        const res = IncentiveBonusEngine.calculate(normalized, selectedMonth, incentiveConfig);
        const cfg = incentiveConfig.eligibility;

        document.getElementById('incPeriodText').innerText = `${res.range.startStr} ~ ${res.range.endStr}`;

        const badge = document.getElementById('incStatusBadge');
        badge.className = `incentive-badge ${res.eligibility.isEligible ? 'pass' : 'fail'}`;
        badge.innerText = res.eligibility.isEligible
            ? `${t('inc_pass')} · NT$ ${res.totalBonus.toLocaleString('en-US')}`
            : t('inc_fail');

        document.getElementById('incGateRow').innerHTML = `
            <span class="gate-pill ${res.eligibility.passLeave ? 'ok' : 'ng'}">
                ${res.eligibility.passLeave ? '✔' : '✖'} ${t('inc_gate_leave')}：${res.stats.leaveHours} / ${cfg.maxLeaveHours}h
            </span>
            <span class="gate-pill ${res.eligibility.passWeekdayOt ? 'ok' : 'ng'}">
                ${res.eligibility.passWeekdayOt ? '✔' : '✖'} ${t('inc_gate_wd')}：${res.stats.weekdayOtHours} / ${cfg.minWeekdayOvertimeHours}h
            </span>
        `;

        const formatSub = (item) => {
            const nextTxt = item.nextTier
                ? i18n[currentLang].inc_next_tier(item.nextTier.hoursNeeded, item.nextTier.amount)
                : t('inc_max_tier');
            const potTxt = (!res.eligibility.isEligible && item.potential > 0)
                ? `<br>${i18n[currentLang].inc_unqualified_potential(item.potential)}`
                : '';
            return `${t('inc_hours_prefix')} ${item.hours}h · ${nextTxt}${potTxt}`;
        };

        document.getElementById('incWeekdayBonus').innerText = `NT$ ${res.weekday.bonus.toLocaleString('en-US')}`;
        document.getElementById('incWeekdaySub').innerHTML = formatSub(res.weekday);

        document.getElementById('incHolidayBonus').innerText = `NT$ ${res.holiday.bonus.toLocaleString('en-US')}`;
        document.getElementById('incHolidaySub').innerHTML = formatSub(res.holiday);

        document.getElementById('incTotalBonus').innerText = `NT$ ${res.totalBonus.toLocaleString('en-US')}`;
    }
