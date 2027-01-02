/* js/cumulative.js — 月薪累計總覽。
   只透過 adapter 讀取既有單月結算結果，不改薪資公式或紀錄格式。 */
    const CumulativeSalaryModule = (() => {
        const STORAGE_KEY = 'salary_cumul_config_v1';
        const PRESETS = new Set(['ytd', '3m', '6m', 'all', 'custom']);
        let config = { preset: 'ytd', startMonth: '', endMonth: '', goalAmount: 0 };
        let adapters = {
            getCurrentMonth: () => getSalaryMonth(todayLocalStr()),
            getAvailableMonths: () => [],
            calculateMonth: () => null,
            onSelectMonth: () => {}
        };
        let el = {};
        let initialized = false;

        const fmtMoney = (value) => `$${Math.round(toFiniteNumber(value)).toLocaleString('en-US')}`;
        const fmtHours = (value) => `${Number(toFiniteNumber(value).toFixed(2))} H`;
        const fmtGoalAmount = (value) => {
            const amount = clampNumber(toFiniteNumber(value), 0, 1000000000);
            return amount > 0 ? Math.round(amount).toLocaleString('en-US') : '';
        };
        const parseGoalAmount = (value) => clampNumber(
            toFiniteNumber(String(value ?? '').replace(/[^0-9.]/g, '')),
            0,
            1000000000
        );

        function sanitizeConfig(raw) {
            const source = isPlainObject(raw) ? raw : {};
            return {
                preset: PRESETS.has(source.preset) ? source.preset : 'ytd',
                startMonth: isValidMonthStr(source.startMonth) ? source.startMonth : '',
                endMonth: isValidMonthStr(source.endMonth) ? source.endMonth : '',
                goalAmount: clampNumber(toFiniteNumber(source.goalAmount), 0, 1000000000)
            };
        }

        function loadConfig() {
            try {
                config = sanitizeConfig(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
            } catch (_) {
                config = sanitizeConfig({});
            }
        }

        function saveConfig() {
            safeLocalStorageSet(STORAGE_KEY, JSON.stringify(config));
        }

        function shiftMonth(ym, deltaMonths) {
            const [year, month] = ym.split('-').map(Number);
            const date = new Date(year, month - 1 + deltaMonths, 1);
            return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        }

        function availableMonths() {
            return [...new Set(adapters.getAvailableMonths().filter(isValidMonthStr))].sort();
        }

        function resolveDateRange() {
            const selected = adapters.getCurrentMonth();
            const currentYM = isValidMonthStr(selected) ? selected : getSalaryMonth(todayLocalStr());
            const months = availableMonths();
            let start = config.startMonth;
            let end = config.endMonth || currentYM;

            if (config.preset === 'ytd') {
                start = `${currentYM.slice(0, 4)}-01`;
                end = currentYM;
            } else if (config.preset === '3m') {
                start = shiftMonth(currentYM, -2);
                end = currentYM;
            } else if (config.preset === '6m') {
                start = shiftMonth(currentYM, -5);
                end = currentYM;
            } else if (config.preset === 'all') {
                start = months[0] || currentYM;
                end = months[months.length - 1] || currentYM;
            } else {
                if (!start) start = `${currentYM.slice(0, 4)}-01`;
                if (!end) end = currentYM;
            }
            if (start > end) [start, end] = [end, start];
            return { start, end };
        }

        function renderMonthRows(rows) {
            if (!rows.length) {
                const empty = document.createElement('div');
                empty.className = 'cumul-empty';
                empty.textContent = t('cumul_empty');
                el.monthList.replaceChildren(empty);
                return;
            }
            const fragment = document.createDocumentFragment();
            [...rows].reverse().forEach((row) => {
                const item = document.createElement('div');
                item.className = 'cumul-list-row';
                item.dataset.ym = row.ym;
                item.setAttribute('role', 'button');
                item.setAttribute('tabindex', '0');
                item.setAttribute('aria-label', `${row.ym} ${fmtMoney(row.netPay)}`);
                [
                    ['col-ym', row.ym],
                    ['col-ot', fmtHours(row.otHours)],
                    ['col-net', fmtMoney(row.netPay)]
                ].forEach(([className, text]) => {
                    const span = document.createElement('span');
                    span.className = className;
                    span.textContent = text;
                    item.appendChild(span);
                });
                fragment.appendChild(item);
            });
            el.monthList.replaceChildren(fragment);
        }

        function refresh() {
            if (!initialized) return;
            const { start, end } = resolveDateRange();
            el.startInput.value = start;
            el.endInput.value = end;
            el.presets.querySelectorAll('.cumul-pill').forEach((button) => {
                const active = button.dataset.preset === config.preset;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', String(active));
            });
            el.rangeTag.textContent = config.preset === 'custom'
                ? `${start} ~ ${end}`
                : t(`cumul_preset_${config.preset}`);

            const rows = [];
            let totalNet = 0;
            let totalOtPay = 0;
            let totalOtHours = 0;
            let totalDeduct = 0;
            let totalFixedDeduct = 0;
            let totalLeaveDeduct = 0;
            let totalLeaveHours = 0;

            availableMonths()
                .filter((ym) => ym >= start && ym <= end)
                .forEach((ym) => {
                    const result = adapters.calculateMonth(ym);
                    if (!result?.hasData) return;
                    const row = {
                        ym,
                        netPay: toFiniteNumber(result.netPay),
                        overtimePay: toFiniteNumber(result.overtimePay),
                        otHours: toFiniteNumber(result.overtimeHours),
                        fixedDeduction: toFiniteNumber(result.fixedDeduction),
                        leaveDeduction: toFiniteNumber(result.leaveDeduction),
                        totalDeduction: toFiniteNumber(result.totalDeduction),
                        leaveHours: toFiniteNumber(result.leaveHours)
                    };
                    rows.push(row);
                    totalNet += row.netPay;
                    totalOtPay += row.overtimePay;
                    totalOtHours += row.otHours;
                    totalFixedDeduct += row.fixedDeduction;
                    totalLeaveDeduct += row.leaveDeduction;
                    totalDeduct += row.fixedDeduction + row.leaveDeduction;
                    totalLeaveHours += row.leaveHours;
                });

            const count = rows.length;
            const avgNet = count ? totalNet / count : 0;
            const avgOtHours = count ? totalOtHours / count : 0;
            const otRatio = totalNet > 0 ? Math.round((totalOtPay / totalNet) * 100) : 0;

            el.previewVal.textContent = fmtMoney(totalNet);
            el.totalNet.textContent = fmtMoney(totalNet);
            el.monthCount.textContent = t('cumul_month_count')(count);
            el.totalOtPay.textContent = fmtMoney(totalOtPay);
            el.otRatio.textContent = t('cumul_ot_ratio')(otRatio);
            el.totalOtHours.textContent = fmtHours(totalOtHours);
            el.avgOtHours.textContent = t('cumul_avg_ot_hours')(fmtHours(avgOtHours));
            el.avgNet.textContent = fmtMoney(avgNet);
            el.totalDeduct.textContent = fmtMoney(totalDeduct);
            el.leaveHours.textContent = t('cumul_deduct_detail')(
                fmtMoney(totalFixedDeduct),
                fmtMoney(totalLeaveDeduct),
                fmtHours(totalLeaveHours)
            );

            const goal = toFiniteNumber(config.goalAmount);
            if (goal > 0) {
                const pct = Math.min(999, Math.round((totalNet / goal) * 100));
                el.goalPct.textContent = `${pct}%`;
                el.progressTrack.hidden = false;
                el.progressBar.style.width = `${clampNumber(pct, 0, 100)}%`;
            } else {
                el.goalPct.textContent = '';
                el.progressTrack.hidden = true;
                el.progressBar.style.width = '0%';
            }
            renderMonthRows(rows);
        }

        function toggleCard() {
            const isOpen = el.card.classList.toggle('is-open');
            el.header.setAttribute('aria-expanded', String(isOpen));
        }

        function bindEvents() {
            el.header.addEventListener('click', toggleCard);
            el.header.addEventListener('keydown', (event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                toggleCard();
            });
            el.presets.addEventListener('click', (event) => {
                const button = event.target.closest('.cumul-pill');
                if (!button || !PRESETS.has(button.dataset.preset)) return;
                config.preset = button.dataset.preset;
                if (config.preset === 'custom') {
                    config.startMonth = el.startInput.value;
                    config.endMonth = el.endInput.value;
                }
                saveConfig();
                refresh();
            });
            const onDateChange = () => {
                config.preset = 'custom';
                config.startMonth = el.startInput.value;
                config.endMonth = el.endInput.value;
                saveConfig();
                refresh();
            };
            el.startInput.addEventListener('change', onDateChange);
            el.endInput.addEventListener('change', onDateChange);
            el.goalInput.addEventListener('input', () => {
                config.goalAmount = parseGoalAmount(el.goalInput.value);
                el.goalInput.value = fmtGoalAmount(config.goalAmount);
                saveConfig();
                refresh();
            });
            el.goalInput.addEventListener('blur', () => {
                el.goalInput.value = fmtGoalAmount(config.goalAmount);
            });
            const selectRow = (event) => {
                const row = event.target.closest('.cumul-list-row');
                if (row) adapters.onSelectMonth(row.dataset.ym);
            };
            el.monthList.addEventListener('click', selectRow);
            el.monthList.addEventListener('keydown', (event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                selectRow(event);
            });
        }

        function init(userAdapters = {}) {
            if (initialized) return;
            adapters = { ...adapters, ...userAdapters };
            loadConfig();
            el = {
                card: document.getElementById('cumulCard'),
                header: document.getElementById('cumulHeader'),
                rangeTag: document.getElementById('cumulRangeTag'),
                previewVal: document.getElementById('cumulPreviewVal'),
                presets: document.getElementById('cumulPresets'),
                startInput: document.getElementById('cumulStartMonth'),
                endInput: document.getElementById('cumulEndMonth'),
                monthCount: document.getElementById('cumulMonthCount'),
                totalNet: document.getElementById('cumulTotalNet'),
                goalInput: document.getElementById('cumulGoalInput'),
                goalPct: document.getElementById('cumulGoalPct'),
                progressTrack: document.getElementById('cumulProgressTrack'),
                progressBar: document.getElementById('cumulProgressBar'),
                totalOtPay: document.getElementById('cumulTotalOtPay'),
                otRatio: document.getElementById('cumulOtRatio'),
                totalOtHours: document.getElementById('cumulTotalOtHours'),
                avgOtHours: document.getElementById('cumulAvgOtHours'),
                avgNet: document.getElementById('cumulAvgNet'),
                totalDeduct: document.getElementById('cumulTotalDeduct'),
                leaveHours: document.getElementById('cumulLeaveHours'),
                monthList: document.getElementById('cumulMonthList')
            };
            if (Object.values(el).some((node) => !node)) return;
            el.goalInput.value = fmtGoalAmount(config.goalAmount);
            initialized = true;
            bindEvents();
            refresh();
        }

        return {
            init,
            refresh,
            sanitizeConfig,
            exportConfig: () => ({ ...config }),
            importConfig: (imported) => {
                config = sanitizeConfig(imported);
                saveConfig();
                if (initialized) {
                    el.goalInput.value = fmtGoalAmount(config.goalAmount);
                    refresh();
                }
            },
            clearConfig: () => {
                config = sanitizeConfig({});
                localStorage.removeItem(STORAGE_KEY);
                if (initialized) {
                    el.goalInput.value = '';
                    el.card.classList.remove('is-open');
                    el.header.setAttribute('aria-expanded', 'false');
                    refresh();
                }
            }
        };
    })();
