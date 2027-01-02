/* js/app-ui.js — 畫面事件、儲存、薪資統計、月曆、紀錄與激勵獎金設定介面。
   Classic script module: load order in index.html matters; payroll rules are unchanged. */
    let calendarViewMode = localStorage.getItem('salaryAppCalendarView') === 'week' ? 'week' : 'month';
    let lastRenderedCalendarMode = '';

    function setCalendarViewMode(mode) {
        calendarViewMode = mode === 'week' ? 'week' : 'month';
        safeLocalStorageSet('salaryAppCalendarView', calendarViewMode);
        updateUI();
    }

    function focusDailyRecordForm() {
        const card = document.getElementById('dailyRecordCard');
        const hours = document.getElementById('recordHours');
        card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        window.setTimeout(() => hours?.focus({ preventScroll: true }), 350);
    }

    function toggleSection(contentId, iconId) {
        const content = document.getElementById(contentId);
        const icon = document.getElementById(iconId);
        if (!content) return;
        const willOpen = content.style.display === 'none';
        content.style.display = willOpen ? 'block' : 'none';
        if (icon) icon.style.transform = willOpen ? 'rotate(0deg)' : 'rotate(-90deg)';
        document.querySelectorAll(`[data-toggle-content="${contentId}"]`).forEach((el) => {
            el.setAttribute('aria-expanded', String(willOpen));
        });
    }

    function initCollapsibleAccessibility() {
        document.querySelectorAll('[data-action="toggle-section"]').forEach((el) => {
            const contentId = el.dataset.toggleContent;
            if (!contentId) return;
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.setAttribute('aria-controls', contentId);
            const content = document.getElementById(contentId);
            el.setAttribute('aria-expanded', String(content?.style.display !== 'none'));
        });
    }

    function initDelegatedEvents() {
        const calendar = document.getElementById('calendarView');
        calendar?.addEventListener('click', (event) => {
            const cell = event.target.closest('.calendar-cell[data-date]');
            if (cell) handleCellClick(cell.dataset.date);
        });
        calendar?.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const cell = event.target.closest('.calendar-cell[data-date]');
            if (!cell) return;
            event.preventDefault();
            handleCellClick(cell.dataset.date);
        });

        const chart = document.getElementById('chartBars');
        const openChartMonth = (event) => {
            const bar = event.target.closest('.bar-group[data-month]');
            if (!bar) return;
            document.getElementById('filterMonth').value = bar.dataset.month;
            onMonthChange();
        };
        chart?.addEventListener('click', openChartMonth);
        chart?.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openChartMonth(event);
        });

        const tbody = document.getElementById('recordTableBody');
        tbody?.addEventListener('change', (event) => {
            const input = event.target.closest('.inline-hour-edit[data-record-id]');
            if (input) updateRecordHours(Number(input.dataset.recordId), input.value);
        });
        tbody?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-delete-record-id]');
            if (button) deleteRecord(Number(button.dataset.deleteRecordId));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const header = event.target.closest?.('[data-toggle-content]');
            if (!header || event.target !== header) return;
            event.preventDefault();
            toggleSection(header.dataset.toggleContent, header.dataset.toggleIcon);
        });
    }


    function initStaticEventBindings() {
        const clickActions = {
            'toggle-lang': () => toggleLang(),
            'toggle-dark': () => toggleDarkMode(),
            'reset-incentive': () => resetIncentiveConfig(),
            'quick-add': () => triggerQuickAdd(),
            'quick-delete': () => deleteQuickSelectedOvertime(),
            'add-allowance': () => { addAllowanceItemUI('', 0); onConfigInputChange(); },
            'add-deduction': () => { addDeductionItemUI('', 0, false); onConfigInputChange(); },
            'add-record': () => addRecord(),
            'calendar-week': () => setCalendarViewMode('week'),
            'calendar-month': () => setCalendarViewMode('month'),
            'calendar-add': () => focusDailyRecordForm(),
            'quick-sound-test': () => QuickSoundModule.play(),
            'quick-sound-upload': () => document.getElementById('quickSoundInput')?.click(),
            'quick-sound-reset': () => QuickSoundModule.reset(),
            'export-data': () => exportData(),
            'clear-memory': () => clearMemory(),
            'undo-delete': () => undoDelete()
        };

        document.addEventListener('click', (event) => {
            const el = event.target.closest?.('[data-action]');
            if (!el) return;
            const action = el.dataset.action;
            if (action === 'toggle-section') {
                // The quick-add switch sits inside its collapsible header.
                if (event.target.closest('[data-stop-toggle]')) return;
                toggleSection(el.dataset.toggleContent, el.dataset.toggleIcon);
                return;
            }
            if (action === 'set-main-type') {
                setMainType(el.dataset.mainType);
                return;
            }
            clickActions[action]?.();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const el = event.target.closest?.('[data-action="set-main-type"]');
            if (!el || event.target !== el) return;
            event.preventDefault();
            setMainType(el.dataset.mainType);
        });

        const changeActions = {
            'save-memory': () => saveMemory(),
            'month': () => onMonthChange(),
            'config': () => onConfigInputChange(),
            'incentive-feature': () => onIncentiveFeatureToggle(),
            'incentive-config': () => onIncentiveConfigChange(),
            'calendar-edit': () => updateUI(),
            'main-type': () => onMainTypeToggle(),
            'record-date': () => onDateChange(),
            'record-subtype': () => updateDefaultHours(),
            'quick-setting': () => onQuickAddSettingChange()
        };
        document.addEventListener('change', (event) => {
            const el = event.target.closest?.('[data-change]');
            if (!el) return;
            if (el.dataset.change === 'import-data') {
                importData(event);
                return;
            }
            changeActions[el.dataset.change]?.();
        });

        const inputActions = {
            'incentive-config': () => onIncentiveConfigChange(),
            'config': () => onConfigInputChange(),
            'rates': () => saveGlobalRates(),
            'quick-preview': () => updateQuickAddPreview(),
            'quick-setting': () => onQuickAddSettingChange()
        };
        document.addEventListener('input', (event) => {
            const el = event.target.closest?.('[data-input]');
            if (!el) return;
            inputActions[el.dataset.input]?.();
        });
    }

    function initApp() {
        initProModeEasterEgg();
        initCollapsibleAccessibility();
        initDelegatedEvents();
        initStaticEventBindings();
        loadMemory();
        loadIncentiveConfigToUI();
        document.getElementById('recordDate').value = todayLocalStr();
        buildMonthDropdown();
        document.getElementById('filterMonth').value = getSalaryMonth(todayLocalStr());
        // 初始化只翻譯靜態文字一次，避免 applyTranslations 再重建月份與表單。
        applyTranslations({ refreshData: false });
        toggleRecordType();
        onMonthChange();
        CumulativeSalaryModule.init({
            getCurrentMonth: () => document.getElementById('filterMonth').value,
            getAvailableMonths: () => [
                ...Object.keys(monthlyConfigs),
                ...records.map((record) => record.salaryMonth)
            ],
            calculateMonth: (ym) => {
                const hasData = monthlyConfigs[ym] !== undefined ||
                    records.some((record) => record.salaryMonth === ym);
                if (!hasData) return { hasData: false };
                const stats = getMonthlyStats(ym);
                return {
                    hasData: true,
                    netPay: stats.salary,
                    overtimePay: stats.totalOTPay,
                    overtimeHours: stats.otHours,
                    fixedDeduction: stats.fixedDeductions,
                    leaveDeduction: stats.totalLeaveDeduct,
                    totalDeduction: stats.fixedDeductions + stats.totalLeaveDeduct,
                    leaveHours: stats.filteredRecords
                        .filter((record) => record.mainType === '請假')
                        .reduce((sum, record) => sum + toFiniteNumber(record.hours), 0)
                };
            },
            onSelectMonth: (ym) => {
                const filterMonth = document.getElementById('filterMonth');
                if (![...filterMonth.options].some((option) => option.value === ym)) {
                    buildMonthDropdown();
                }
                filterMonth.value = ym;
                onMonthChange();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
        syncQuickAddUI();
        if (typeof QuickSoundModule !== 'undefined') QuickSoundModule.refreshStatus();
    }

    function buildMonthDropdown() {
        const filterSelect = document.getElementById('filterMonth');
        if (!filterSelect) return;
        const currentValue = filterSelect.value;
        const months = new Set();
        const currentYear = new Date().getFullYear();
        for (let y = currentYear - 1; y <= currentYear + 1; y++) {
            for (let m = 1; m <= 12; m++) {
                months.add(`${y}-${String(m).padStart(2, '0')}`);
            }
        }
        // 舊資料與未來紀錄不因跨年而從選單消失。
        Object.keys(monthlyConfigs).forEach((month) => {
            if (isValidMonthStr(month)) months.add(month);
        });
        records.forEach((record) => {
            if (isValidMonthStr(record.salaryMonth)) months.add(record.salaryMonth);
        });
        if (isValidMonthStr(currentValue)) months.add(currentValue);

        const fragment = document.createDocumentFragment();
        [...months].sort().forEach((month) => {
            const [year, monthNumber] = month.split('-');
            const option = document.createElement('option');
            option.value = month;
            option.textContent = i18n[currentLang].month_format(year, monthNumber);
            fragment.appendChild(option);
        });
        filterSelect.replaceChildren(fragment);
        if (months.has(currentValue)) filterSelect.value = currentValue;
    }

    function collectSettings() {
        return {
            appTitle: document.getElementById('appTitle')?.value || '',
            rate_wd1: document.getElementById('rate_wd1')?.value,
            rate_wd2: document.getElementById('rate_wd2')?.value,
            rate_rst1: document.getElementById('rate_rst1')?.value,
            rate_rst2: document.getElementById('rate_rst2')?.value,
            rate_rst3: document.getElementById('rate_rst3')?.value,
            rate_hol: document.getElementById('rate_hol')?.value,
            quickAddEnabled: document.getElementById('toggleQuickAdd')?.checked || false,
            quickAddLabel: document.getElementById('inputQuickAddName')?.value || ''
        };
    }

    async function exportData() {
        flushScheduledSave();
        let media = null;
        let mediaWarning = false;
        try {
            const [avatar, quickSound] = await Promise.all([
                ProfileAvatarModule.exportBackup(),
                QuickSoundModule.exportBackup()
            ]);
            media = sanitizeMediaBackup({ avatar, quickSound });
        } catch (err) {
            console.warn('Media backup failed:', err);
            mediaWarning = true;
        }
        const dataObj = {
            version: 2,
            exportedAt: new Date().toISOString(),
            settings: collectSettings(),
            monthlyConfigs,
            records,
            incentiveConfig,
            cumulConfig: CumulativeSalaryModule.exportConfig(),
            media,
            proMode: isProMode(),
            darkMode: isDarkMode(),
            userName: document.getElementById('userNameInput')?.value
                ?? localStorage.getItem('profile_user_name')
                ?? '',
            lang: currentLang
        };
        const blob = new Blob([JSON.stringify(dataObj)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SalaryBackup_${todayLocalStr()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 0);
        if (mediaWarning) alert(t('backup_media_warn'));
    }

    async function importData(event) {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;
        // 完整備份可能包含頭像影片與自訂音效的 base64 資料。
        if (file.size > 35 * 1024 * 1024) {
            alert(t('alert_format_err'));
            return;
        }
        try {
            const raw = JSON.parse(await file.text());
            const normalized = normalizeBackupData(raw);
            if (!normalized) {
                alert(t('alert_format_err'));
                return;
            }
            cancelScheduledSave();
            const media = normalized.media;
            const cumulConfig = normalized.cumulConfig;
            delete normalized.media;
            delete normalized.cumulConfig;
            if (!safeLocalStorageSet(STORAGE_KEY, JSON.stringify(normalized), true)) return;
            let mediaWarning = false;
            if (media?.avatar) {
                try { await ProfileAvatarModule.importBackup(media.avatar); }
                catch (err) { console.warn('Avatar restore failed:', err); mediaWarning = true; }
            }
            if (media?.quickSound) {
                try { await QuickSoundModule.importBackup(media.quickSound); }
                catch (err) { console.warn('Quick sound restore failed:', err); mediaWarning = true; }
            }
            if (cumulConfig) CumulativeSalaryModule.importConfig(cumulConfig);
            if (typeof raw.proMode === 'boolean') {
                safeLocalStorageSet(PRO_STORAGE_KEY, raw.proMode ? '1' : '0');
            }
            if (typeof raw.darkMode === 'boolean') {
                safeLocalStorageSet(DARK_STORAGE_KEY, raw.darkMode ? '1' : '0');
            }
            if (typeof raw.userName === 'string') {
                safeLocalStorageSet('profile_user_name', raw.userName.slice(0, 16));
            }
            if (SUPPORTED_LANGS.includes(raw.lang)) {
                safeLocalStorageSet('salaryAppLang', raw.lang);
            }
            alert(mediaWarning ? t('backup_media_warn') : t('alert_sync_ok'));
            location.reload();
        } catch (err) {
            console.error('Import failed:', err);
            alert(t('alert_read_err'));
        }
    }

    function getSalaryMonth(dateString) {
        const date = parseLocalDate(dateString);
        if (!date) return '';
        let year = date.getFullYear();
        let month = date.getMonth() + 1;
        if (date.getDate() >= 26) {
            month += 1;
            if (month > 12) {
                month = 1;
                year += 1;
            }
        }
        return `${year}-${String(month).padStart(2, '0')}`;
    }

    function loadMemory() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return false;
        try {
            const normalized = normalizeBackupData(JSON.parse(saved));
            if (!normalized) throw new Error('Invalid saved data shape');
            const { settings } = normalized;
            document.getElementById('appTitle').value = settings.appTitle || t('sys_title');
            document.getElementById('rate_wd1').value = settings.rate_wd1;
            document.getElementById('rate_wd2').value = settings.rate_wd2;
            document.getElementById('rate_rst1').value = settings.rate_rst1;
            document.getElementById('rate_rst2').value = settings.rate_rst2;
            document.getElementById('rate_rst3').value = settings.rate_rst3;
            document.getElementById('rate_hol').value = settings.rate_hol;
            document.getElementById('toggleQuickAdd').checked = settings.quickAddEnabled;
            document.getElementById('inputQuickAddName').value = settings.quickAddLabel;

            records = normalized.records;
            monthlyConfigs = normalized.monthlyConfigs;
            incentiveConfig = normalized.incentiveConfig;

            if (Object.keys(monthlyConfigs).length === 0) {
                const todayMonth = getSalaryMonth(todayLocalStr());
                monthlyConfigs[todayMonth] = sanitizeConfig({
                    baseSalary: settings.baseSalary,
                    allowances: normalized.allowances || [],
                    deductions: normalized.deductions
                });
            }
            invalidateConfigCache();
            invalidateRatesCache();
            return true;
        } catch (err) {
            console.error('Local storage load failed:', err);
            return false;
        }
    }

    function saveMemory() {
        cancelScheduledSave();
        const data = {
            settings: collectSettings(),
            monthlyConfigs,
            records,
            incentiveConfig
        };
        const saved = safeLocalStorageSet(STORAGE_KEY, JSON.stringify(data), true);
        invalidateConfigCache();
        return saved;
    }

    function saveGlobalRates() {
        invalidateRatesCache();
        scheduleSaveMemory();
        updateUI();
    }

    async function clearMemory() {
        if (!confirm(t('alert_clear'))) return;
        cancelScheduledSave();
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(PRO_STORAGE_KEY);
        localStorage.removeItem(DARK_STORAGE_KEY);
        localStorage.removeItem(PRO_REVEALED_KEY);
        localStorage.removeItem('profile_user_name');
        localStorage.removeItem('salaryAppLang');
        CumulativeSalaryModule.clearConfig();
        try { await ProfileAvatarModule.clearAll(); } catch (err) {}
        try { await QuickSoundModule.clearAll(); } catch (err) {}
        location.reload();
    }

    function getNextDate(dateStr) {
        const date = parseLocalDate(dateStr);
        if (!date) return '';
        date.setDate(date.getDate() + 1);
        return formatLocalDate(date);
    }

    function getPrevMonthStr(monthStr) {
        if (!isValidMonthStr(monthStr)) return '';
        const [year, month] = monthStr.split('-').map(Number);
        const previous = new Date(year, month - 2, 1);
        return `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, '0')}`;
    }

    function getConfigForMonth(targetMonth) {
        if (monthlyConfigs[targetMonth]) {
            return sanitizeConfig(monthlyConfigs[targetMonth]);
        }
        const fallbackMonth = Object.keys(monthlyConfigs)
            .filter((month) => isValidMonthStr(month) && month < targetMonth)
            .sort()
            .at(-1);
        return fallbackMonth
            ? sanitizeConfig(monthlyConfigs[fallbackMonth])
            : sanitizeConfig({ baseSalary: 30000 });
    }

    function getCachedConfigForMonth(targetMonth) {
        if (!configCache.has(targetMonth)) {
            configCache.set(targetMonth, getConfigForMonth(targetMonth));
        }
        return configCache.get(targetMonth);
    }

    function isMonthCompleted(monthStr) {
        const range = getCycleRange(monthStr, getCachedConfigForMonth(monthStr));
        if (!range) return false;
        const end = new Date(range.endD);
        end.setHours(23, 59, 59, 999);
        return new Date() > end;
    }

    function getLatestCompletedMonthStr() {
        const baseMonthStr = getSalaryMonth(todayLocalStr());
        if (isMonthCompleted(baseMonthStr)) return baseMonthStr;
        let cursor = baseMonthStr;
        for (let i = 0; i < 6; i++) {
            cursor = getPrevMonthStr(cursor);
            if (isMonthCompleted(cursor)) return cursor;
        }
        return getPrevMonthStr(getPrevMonthStr(baseMonthStr));
    }

    function resolveDayType(dateStr, targetMonth) {
        const salaryMonth = targetMonth || getSalaryMonth(dateStr);
        const config = getCachedConfigForMonth(salaryMonth);
        if (config.customDays?.[dateStr]) return config.customDays[dateStr];
        if (taiwanNationalHolidaySet.has(dateStr)) return 'nationalHoliday';

        const date = parseLocalDate(dateStr);
        if (!date) return 'workday';
        const rule = shiftRules[config.shiftType] || shiftRules.A;
        const dayOfWeek = date.getDay();
        if (dayOfWeek === rule.rest) return 'restday';
        if (dayOfWeek === rule.regular) return 'regularHoliday';
        return 'workday';
    }

    function mapDtToName(dt) {
        if (dt === 'restday') return '休假日';
        if (dt === 'regularHoliday') return '例假日';
        if (dt === 'nationalHoliday') return '國定假日';
        if (dt === 'typhoon') return '颱風假';
        return '平日'; 
    }

    function onMonthChange() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const config = getConfigForMonth(selectedMonth);
        
        document.getElementById('cycleStart').value = config.cycleStart;
        document.getElementById('cycleEnd').value = config.cycleEnd;
        document.getElementById('baseSalary').value = config.baseSalary;
        document.getElementById('monthNightMode').checked = config.isNightShiftMode;
        document.getElementById('nightShiftAllowance').value = config.nightShiftAllowance;
        document.getElementById('shiftType').value = config.shiftType;
        
        document.getElementById('nightAllowanceWrapper').style.display = config.isNightShiftMode ? 'block' : 'none';

        const allowanceList = document.getElementById('allowanceList');
        const allowanceFragment = document.createDocumentFragment();
        config.allowances.forEach((a) => addAllowanceItemUI(a.name, a.amount, allowanceFragment));
        allowanceList.replaceChildren(allowanceFragment);

        const deductionList = document.getElementById('deductionList');
        const deductionFragment = document.createDocumentFragment();
        config.deductions.forEach((d) => addDeductionItemUI(d.name, d.amount, d.isDefault, deductionFragment));
        deductionList.replaceChildren(deductionFragment);

        calculateBaseAndRate();
    }

    function createDynamicRow({ name, amount, placeholder, amountClass, isDefault = false }) {
        const row = document.createElement('div');
        row.className = 'dynamic-row';

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = placeholder;
        nameInput.value = isDefault ? (t(defDeductKeys[name]) || name || '') : (name || '');
        if (isDefault) {
            nameInput.disabled = true;
            nameInput.style.background = '#eee';
            nameInput.dataset.internal = name || '';
        } else {
            nameInput.addEventListener('input', onConfigInputChange);
        }

        const amountInput = document.createElement('input');
        amountInput.type = 'number';
        amountInput.className = amountClass;
        amountInput.value = amount ?? 0;
        amountInput.addEventListener('input', onConfigInputChange);

        row.append(nameInput, amountInput);
        if (!isDefault) {
            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'btn-small-del';
            deleteButton.textContent = t('del');
            deleteButton.addEventListener('click', () => {
                row.remove();
                onConfigInputChange();
            });
            row.appendChild(deleteButton);
        }
        return row;
    }

    function addAllowanceItemUI(name, amount, parent = document.getElementById('allowanceList')) {
        parent?.appendChild(createDynamicRow({ name, amount, placeholder: t('allowance_ph'), amountClass: 'allowance-amount' }));
    }

    function addDeductionItemUI(name, amount, isDefault, parent = document.getElementById('deductionList')) {
        parent?.appendChild(createDynamicRow({
            name,
            amount,
            placeholder: t('deduction_ph'),
            amountClass: 'deduct-amount',
            isDefault: isDefault === true
        }));
    }

    function onConfigInputChange() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const previousConfig = monthlyConfigs[selectedMonth] || getConfigForMonth(selectedMonth);
        const cycleStartInput = parseInt(document.getElementById('cycleStart').value, 10);
        const cycleEndInput = parseInt(document.getElementById('cycleEnd').value, 10);
        const cycleStart = Number.isFinite(cycleStartInput)
            ? clampNumber(cycleStartInput, 1, 31)
            : previousConfig.cycleStart;
        const cycleEnd = Number.isFinite(cycleEndInput)
            ? clampNumber(cycleEndInput, 1, 31)
            : previousConfig.cycleEnd;
        const baseSalary = document.getElementById('baseSalary').value;
        const isNightShiftMode = document.getElementById('monthNightMode').checked;
        const nightShiftAllowance = document.getElementById('nightShiftAllowance').value;
        const shiftType = document.getElementById('shiftType').value;
        
        document.getElementById('nightAllowanceWrapper').style.display = isNightShiftMode ? 'block' : 'none';

        const allowances = [];
        document.querySelectorAll('#allowanceList .dynamic-row').forEach(row => {
            const inputs = row.querySelectorAll('input');
            allowances.push({ name: inputs[0].value, amount: inputs[1].value });
        });
        
        const deductions = [];
        document.querySelectorAll('#deductionList .dynamic-row').forEach(row => {
            const inputs = row.querySelectorAll('input');
            const isDefault = inputs[0].disabled;
            const saveName = isDefault ? inputs[0].getAttribute('data-internal') : inputs[0].value;
            deductions.push({ name: saveName, amount: inputs[1].value, isDefault: isDefault });
        });

        const customDays = { ...(previousConfig.customDays || {}) };

        monthlyConfigs[selectedMonth] = { cycleStart, cycleEnd, baseSalary, isNightShiftMode, nightShiftAllowance, shiftType, customDays, allowances, deductions };
        scheduleSaveMemory();
        calculateBaseAndRate();
    }

    function formatNumber(num) {
        const value = toFiniteNumber(num, 0);
        const rounded = Number.isInteger(value) ? value : parseFloat(value.toFixed(3));
        return rounded.toLocaleString('en-US', { maximumFractionDigits: 3 });
    }
    
    function getMonthlyStats(monthStr) {
        const config = getCachedConfigForMonth(monthStr);
        const range = getCycleRange(monthStr, config);
        const empty = {
            salary: 0, otHours: 0, weekdayOTHours: 0, restdayOTHours: 0,
            totalOTPay: 0, totalLeaveDeduct: 0, attendanceCount: 0,
            nightAllowanceTotal: 0, monthTotalBase: 0, totalAllowance: 0,
            fixedDeductions: 0, filteredRecords: [], recordImpacts: new Map(),
            config, startD: null, endD: null
        };
        if (!range) return empty;

        const { startD, endD, startStr, endStr } = range;
        const filteredRecords = records
            .filter((record) => record.date >= startStr && record.date <= endStr)
            .sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id);

        const recordsByDate = new Map();
        filteredRecords.forEach((record) => {
            if (!recordsByDate.has(record.date)) recordsByDate.set(record.date, []);
            recordsByDate.get(record.date).push(record);
        });

        let attendanceCount = 0;
        for (let cursor = new Date(startD); cursor <= endD; cursor.setDate(cursor.getDate() + 1)) {
            const dateStr = formatLocalDate(cursor);
            const dayType = resolveDayType(dateStr, monthStr);
            const dayRecords = recordsByDate.get(dateStr) || [];
            const hasOvertime = dayRecords.some((r) => r.mainType === '加班' && r.hours > 0);
            const leaveHours = dayRecords
                .filter((r) => r.mainType === '請假')
                .reduce((sum, r) => sum + toFiniteNumber(r.hours), 0);
            const attended = dayType === 'workday'
                ? leaveHours < 8 || hasOvertime
                : hasOvertime;
            if (attended) attendanceCount += 1;
        }

        let totalOTPay = 0;
        let totalOTHours = 0;
        let weekdayOTHours = 0;
        let restdayOTHours = 0;
        let totalLeaveDeduct = 0;
        const recordImpacts = new Map();

        filteredRecords.forEach((record) => {
            const impact = calculateSingleImpact(record, monthStr);
            recordImpacts.set(record, impact);
            if (record.mainType === '加班') {
                totalOTPay += impact;
                totalOTHours += toFiniteNumber(record.hours);
                if (getEffectiveOtSubType(record, monthStr) === '工作日') {
                    weekdayOTHours += toFiniteNumber(record.hours);
                } else {
                    restdayOTHours += toFiniteNumber(record.hours);
                }
            } else {
                totalLeaveDeduct += Math.abs(impact);
            }
        });

        const base = toFiniteNumber(config.baseSalary);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const fixedDeductions = config.deductions.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const nightAllowanceTotal = config.isNightShiftMode
            ? attendanceCount * toFiniteNumber(config.nightShiftAllowance)
            : 0;
        const monthTotalBase = base + totalAllowance;
        const salary = monthTotalBase + totalOTPay + nightAllowanceTotal -
            totalLeaveDeduct - fixedDeductions;

        return {
            salary, otHours: totalOTHours, weekdayOTHours, restdayOTHours,
            totalOTPay, totalLeaveDeduct, attendanceCount, nightAllowanceTotal,
            monthTotalBase, totalAllowance, fixedDeductions, filteredRecords,
            recordImpacts, config, startD, endD
        };
    }

    function getTrendStatus(currentVal, prevVal) {
        if (prevVal === null) return 'flat';
        let diff = currentVal - prevVal;
        if (diff > 0) return 'up';
        if (diff < 0) return 'down';
        return 'flat';
    }

    function buildTrendHTML(currentVal, prevVal, otHours, otBreakdown = null) {
        let diffStr = '';
        let cardClass = getTrendStatus(currentVal, prevVal);
        
        if (prevVal === null) {
            diffStr = t('trend_no_data');
        } else {
            let diff = currentVal - prevVal;
            if (diff > 0) {
                let pct = prevVal === 0 ? '' : ` (+${((diff/prevVal)*100).toFixed(1)}%)`;
                diffStr = `▲ ${t('trend_up')} $ ${diff.toLocaleString('en-US')}${pct}`;
            } else if (diff < 0) {
                let pct = prevVal === 0 ? '' : ` (${((diff/prevVal)*100).toFixed(1)}%)`;
                diffStr = `▼ ${t('trend_down')} $ ${Math.abs(diff).toLocaleString('en-US')}${pct}`;
            } else {
                diffStr = t('trend_flat');
            }
        }
        
        let otStr = otHours > 0 ? `<div class="trend-indicator-ot">${t('top_ot_hours')}${otHours} hrs</div>` : '';
        let breakdownStr = '';
        if (otBreakdown && otHours > 0) {
            breakdownStr = `
                <div class="trend-indicator-ot-detail">
                    <div class="ot-weekday">${t('weekday_ot_hours')}${otBreakdown.weekday} hrs</div>
                    <div class="ot-restday">${t('restday_ot_hours')}${otBreakdown.restday} hrs</div>
                </div>
            `;
        }
        return `<div class="trend-indicator-sub ${cardClass}"><div>${diffStr}</div>${otStr}${breakdownStr}</div>`;
    }

    function renderTrendChart(selectedMonth, currentStats = null) {
        const targetMonthStr = selectedMonth || getSalaryMonth(todayLocalStr());
        if (!isValidMonthStr(targetMonthStr)) return;
        const proEnabled = isProMode();
        const statsCache = new Map();
        const statsFor = (month) => {
            if (month === targetMonthStr && currentStats) return currentStats;
            if (!statsCache.has(month)) statsCache.set(month, getMonthlyStats(month));
            return statsCache.get(month);
        };
        const hasData = (month) => monthlyConfigs[month] !== undefined ||
            records.some((record) => record.salaryMonth === month);
        const previousSalary = (month) => {
            const previousMonth = getPrevMonthStr(month);
            return hasData(previousMonth) ? statsFor(previousMonth).salary : null;
        };

        const statsCurrent = statsFor(targetMonthStr);
        const prevSalary1 = previousSalary(targetMonthStr);
        const currentTrendStatus = getTrendStatus(statsCurrent.salary, prevSalary1);
        const showIncentiveDetails = proEnabled && incentiveConfig.enabled !== false;
        const trendHTML1 = buildTrendHTML(
            statsCurrent.salary,
            prevSalary1,
            statsCurrent.otHours,
            showIncentiveDetails
                ? { weekday: statsCurrent.weekdayOTHours, restday: statsCurrent.restdayOTHours }
                : null
        );

        const selectedMonthNumber = Number(targetMonthStr.split('-')[1]);
        const insuranceBracketReminder = [1, 5, 6, 7, 11, 12].includes(selectedMonthNumber)
            ? `<div class="insurance-bracket-reminder">${escapeHtml(t('insurance_bracket_reference_month'))}</div>`
            : '';
        document.getElementById('currentMonthKpiCard').innerHTML = `
            <div class="trend-indicator-card">
                <div class="trend-indicator-title">${escapeHtml(t('est_total_income_current'))}</div>
                ${insuranceBracketReminder}
                <div class="trend-indicator-value ${currentTrendStatus}">$ ${statsCurrent.salary.toLocaleString('en-US')}</div>
                ${trendHTML1}
            </div>
        `;

        if (!proEnabled) return;

        const latestCompleted = getLatestCompletedMonthStr();
        const rightCardMonth = isMonthCompleted(targetMonthStr) ? targetMonthStr : latestCompleted;
        const statsRight = statsFor(rightCardMonth);
        const trendHTML2 = buildTrendHTML(
            statsRight.salary,
            previousSalary(rightCardMonth),
            statsRight.otHours
        );
        const rightMonthNumber = Number(rightCardMonth.split('-')[1]);
        const rightTitle = currentLang === 'zh'
            ? `${rightMonthNumber}月${t('est_total_income_selected')}`
            : `${t('est_total_income_selected')} (Tháng ${rightMonthNumber})`;

        document.getElementById('trendIndicatorCards').innerHTML = `
            <div class="trend-indicator-card">
                <div class="trend-indicator-title">${escapeHtml(rightTitle)}</div>
                <div class="trend-indicator-value">$ ${statsRight.salary.toLocaleString('en-US')}</div>
                ${trendHTML2}
            </div>
        `;

        const [latestYear, latestMonth] = latestCompleted.split('-').map(Number);
        const months = Array.from({ length: 6 }, (_, index) => {
            const date = new Date(latestYear, latestMonth - 6 + index, 1);
            return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        });
        const data = months.map((month) => {
            const monthHasData = hasData(month);
            const monthNumber = Number(month.split('-')[1]);
            return {
                month,
                label: currentLang === 'zh' ? `${monthNumber}月` : `Tháng ${monthNumber}`,
                value: monthHasData ? statsFor(month).salary : 0,
                hasData: monthHasData
            };
        });
        const maxValue = Math.max(...data.map((item) => Math.max(item.value, 0)), 1000);
        const activeMonth = isMonthCompleted(targetMonthStr) ? targetMonthStr : latestCompleted;

        document.getElementById('chartBars').innerHTML = data.map((item) => {
            const height = item.hasData ? clampNumber((item.value / maxValue) * 100, 0, 100) : 0;
            const valueDisplay = item.hasData ? `$${item.value.toLocaleString('en-US')}` : '-';
            return `
                <div class="bar-group" data-month="${item.month}" role="button" tabindex="0" aria-label="${escapeHtml(item.month)} ${escapeHtml(valueDisplay)}">
                    <div class="bar ${item.month === activeMonth ? 'active' : ''}" style="height: ${height}%;">
                        <div class="bar-val">${escapeHtml(valueDisplay)}</div>
                    </div>
                    <div class="chart-label">${escapeHtml(item.label)}</div>
                </div>
            `;
        }).join('');
    }

    function calculateBaseAndRate() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const config = getCachedConfigForMonth(selectedMonth);
        const base = toFiniteNumber(config.baseSalary);
        const nightAllowance = toFiniteNumber(config.nightShiftAllowance);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const calculatedTotalBase = base + totalAllowance;
        const hourlyRate = calculatedTotalBase / 240;
        const nightHourlyRate = hourlyRate + nightAllowance / 8;

        document.getElementById('totalBaseDisplay').textContent = formatNumber(calculatedTotalBase);
        document.getElementById('hourlyRateDisplay').textContent = formatNumber(hourlyRate);
        document.getElementById('nightRateDisplayWrapper').style.display =
            config.isNightShiftMode ? 'flex' : 'none';
        document.getElementById('nightHourlyRateDisplay').textContent = formatNumber(nightHourlyRate);

        // 同步日期類型與夜班颱風拆分欄位，但保留已輸入時數。
        onDateChange({ preserveHours: true, updatePreview: false, skipCalendarRefresh: true });
        updateUI();
    }

    function onDateChange(options = {}) {
        const preserveHours = options.preserveHours === true;
        const mainTypeEl = document.querySelector('input[name="mainType"]:checked');
        if (!mainTypeEl) return;
        const mainType = mainTypeEl.value;
        const dateStr = document.getElementById('recordDate').value;
        const subTypeSelect = document.getElementById('recordSubType');
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const hoursLabel = document.getElementById('hoursLabel');
        const grid = document.getElementById('dailyInputGrid');
        
        const selectedMonth = document.getElementById('filterMonth').value;

        if (mainType === '加班' && dateStr) {
            const dt = resolveDayType(dateStr, selectedMonth);
            
            if (isNightMode && dt === 'typhoon') {
                subTypeSelect.value = '颱風假';
                hoursLabel.innerText = t('typhoon_ot_hours');
                
                if (!grid.classList.contains('split-mode') && !preserveHours) {
                    document.getElementById('recordHours').value = 3.5;
                    document.getElementById('splitRecordHours').value = 2.5;
                }
                splitWrapper.style.display = 'block';
                grid.classList.add('split-mode');
            } else {
                if (dt === 'restday') subTypeSelect.value = '休假日';
                else if (dt === 'regularHoliday') subTypeSelect.value = '例假日';
                else if (dt === 'nationalHoliday') subTypeSelect.value = '國定假日';
                else if (dt === 'typhoon') subTypeSelect.value = '颱風假';
                else subTypeSelect.value = '工作日';

                hoursLabel.innerText = t('ext_ot_hours');
                splitWrapper.style.display = 'none';
                grid.classList.remove('split-mode');
                if (!preserveHours) updateDefaultHours();
            }
        } else {
            splitWrapper.style.display = 'none';
            grid.classList.remove('split-mode');
        }
        if (options.updatePreview !== false) updateQuickAddPreview();
        highlightSelectedCalendarCell(dateStr);
        if (!options.skipCalendarRefresh) updateUI();
    }

    function updateDefaultHours() {
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        const subType = document.getElementById('recordSubType').value;
        const hoursInput = document.getElementById('recordHours');
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');

        if (mainType === "加班") {
            if (isNightMode && subType === '颱風假' && splitWrapper.style.display === 'block') {
                updateQuickAddPreview();
                return; 
            }
            if (subType === "工作日") hoursInput.value = 2.5;
            else if (subType === "颱風假") hoursInput.value = 8;
            else hoursInput.value = 10.5; 
        } else {
            hoursInput.value = 8; 
        }
        updateQuickAddPreview();
    }

    function syncMainTypeSwitchUI(mainType) {
        const toggleEl = document.getElementById('mainTypeToggle');
        const otLabel = document.querySelector('#mainTypeSwitchBar .mt-ot');
        const leaveLabel = document.querySelector('#mainTypeSwitchBar .mt-leave');
        const isLeave = mainType === '請假';

        if (toggleEl) toggleEl.checked = isLeave;
        if (otLabel) otLabel.classList.toggle('active', !isLeave);
        if (leaveLabel) leaveLabel.classList.toggle('active', isLeave);

        const targetRadio = document.querySelector(`input[name="mainType"][value="${mainType}"]`);
        if (targetRadio) targetRadio.checked = true;
    }

    function setMainType(mainType) {
        const current = document.querySelector('input[name="mainType"]:checked')?.value;
        syncMainTypeSwitchUI(mainType);
        if (current !== mainType) toggleRecordType();
    }

    function onMainTypeToggle() {
        const isLeave = document.getElementById('mainTypeToggle').checked;
        const mainType = isLeave ? '請假' : '加班';
        syncMainTypeSwitchUI(mainType);
        toggleRecordType();
    }

    function toggleRecordType(options = {}) {
        const preserveHours = options.preserveHours === true;
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        const subTypeSelect = document.getElementById('recordSubType');
        const previousSubType = subTypeSelect.value;
        const hoursLabel = document.getElementById('hoursLabel');
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const grid = document.getElementById('dailyInputGrid');

        const buildOptions = (entries) => entries.map(([value, key]) =>
            `<option value="${escapeHtml(value)}" data-i18n="${escapeHtml(key)}">${escapeHtml(t(key))}</option>`
        ).join('');

        if (mainType === '加班') {
            subTypeSelect.innerHTML = buildOptions([
                ['工作日', 'sub_wd'], ['休假日', 'sub_rst'], ['例假日', 'sub_reg'],
                ['國定假日', 'sub_hol'], ['颱風假', 'sub_typhoon']
            ]);
            subTypeSelect.disabled = true;
            const autoOption = document.createElement('option');
            autoOption.text = `(${t('auto_detect')})`;
            autoOption.disabled = true;
            subTypeSelect.add(autoOption, 0);
            hoursLabel.textContent = t('ext_ot_hours');
            if (!preserveHours) document.getElementById('recordHours').value = 0;
            onDateChange({ preserveHours });
        } else {
            subTypeSelect.disabled = false;
            subTypeSelect.innerHTML = buildOptions([
                ['事假', 'sub_pl'], ['病假', 'sub_sl'], ['生理假', 'sub_ml'],
                ['特休', 'sub_al'], ['年假', 'sub_annual']
            ]);
            if (VALID_LEAVE_SUBTYPES.has(previousSubType)) subTypeSelect.value = previousSubType;
            hoursLabel.textContent = t('leave_hours');
            if (!preserveHours) document.getElementById('recordHours').value = 8;
            splitWrapper.style.display = 'none';
            grid.classList.remove('split-mode');
        }
        updateQuickAddPreview();
    }

    function normalizeOtSubType(subType) {
        if (subType === '平日' || subType === '工作日') return '工作日';
        if (subType === '休息日' || subType === '休假日') return '休假日';
        return subType;
    }

    let lastRecordId = 0;
    function nextRecordId() {
        let candidate = Math.max(Date.now(), lastRecordId + 1);
        const usedIds = new Set(records.map((record) => record.id));
        while (usedIds.has(candidate)) candidate += 1;
        lastRecordId = candidate;
        return candidate;
    }

    function upsertOvertimeRecord(dateStr, salaryMonth, subType, hours, fallbackId) {
        const targetKey = normalizeOtSubType(subType);
        const existingIndex = records.findIndex(r =>
            r.date === dateStr &&
            r.mainType === '加班' &&
            normalizeOtSubType(r.subType) === targetKey
        );

        if (existingIndex !== -1) {
            records[existingIndex].hours = hours;
            records[existingIndex].subType = subType;
            records[existingIndex].salaryMonth = salaryMonth;
            return 'updated';
        }

        let recordId = fallbackId;
        const usedIds = new Set(records.map((record) => record.id));
        while (usedIds.has(recordId)) recordId += 1;
        lastRecordId = Math.max(lastRecordId, recordId);
        records.push({
            id: recordId,
            date: dateStr,
            salaryMonth: salaryMonth,
            mainType: '加班',
            subType: subType,
            hours: hours
        });
        return 'added';
    }

    function addRecord() {
        const dateStr = document.getElementById('recordDate').value;
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        let subType = document.getElementById('recordSubType').value;
        const inputHours = parseFloat(document.getElementById('recordHours').value) || 0;
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const selectedMonth = document.getElementById('filterMonth').value;

        if (!parseLocalDate(dateStr) || inputHours < 0 || inputHours > 24) {
            alert(t('alert_fill'));
            return false;
        }

        let actionResult = 'added';

        if (mainType === '請假') {
            if (inputHours <= 0) { alert(t('alert_fill')); return false; }
            if (subType === '事假' && Math.abs(inputHours * 2 - Math.round(inputHours * 2)) > 1e-9) {
                alert(t('alert_unit_err'));
                return false;
            }
            const existing = records.find((record) =>
                record.date === dateStr &&
                record.mainType === '請假' &&
                record.subType === subType
            );
            if (existing) {
                existing.hours = inputHours;
                existing.salaryMonth = selectedMonth;
                actionResult = 'updated';
            } else {
                records.push({
                    id: nextRecordId(), date: dateStr, salaryMonth: selectedMonth,
                    mainType: '請假', subType, hours: inputHours
                });
            }
        } else {
            const nowId = nextRecordId();
            const dayType = resolveDayType(dateStr, selectedMonth);

            if (isNightMode && dayType === 'typhoon' && splitWrapper.style.display !== 'none') {
                const splitHours = parseFloat(document.getElementById('splitRecordHours').value) || 0;
                if (splitHours < 0 || splitHours > 24 || (inputHours === 0 && splitHours === 0)) {
                    alert(t('alert_fill'));
                    return false;
                }
                const results = [];
                if (inputHours > 0) {
                    results.push(upsertOvertimeRecord(dateStr, selectedMonth, '颱風假', inputHours, nowId));
                }
                if (splitHours > 0) {
                    const nextDate = getNextDate(dateStr);
                    const nextSubType = mapDtToName(resolveDayType(nextDate, selectedMonth));
                    results.push(upsertOvertimeRecord(dateStr, selectedMonth, nextSubType, splitHours, nowId + 1));
                }
                actionResult = results.includes('updated') ? 'updated' : 'added';
            } else {
                if (subType !== '颱風假') {
                    subType = getEffectiveOtSubType({ date: dateStr, subType }, selectedMonth);
                }
                if (inputHours <= 0) { alert(t('alert_fill')); return false; }
                actionResult = upsertOvertimeRecord(dateStr, selectedMonth, subType, inputHours, nowId);
            }
        }

        saveMemory();
        updateUI();
        return actionResult;
    }

    /* ================= 快速新增加班紀錄模組 (PRO 專屬) ================= */
    function syncQuickAddUI() {
        const toggleEl = document.getElementById('toggleQuickAdd');
        const barEl = document.getElementById('quickAddOvertimeBar');
        const textEl = document.getElementById('quickAddBtnText');
        const nameInput = document.getElementById('inputQuickAddName');
        if (!toggleEl || !barEl || !textEl) return;

        const isEnabled = isProMode() && toggleEl.checked;
        barEl.classList.toggle('hidden', !isEnabled);

        if (!isProMode()) return;

        const customLabel = (nameInput?.value || '').trim();
        textEl.textContent = customLabel || t('quick_add_default');

        updateQuickAddPreview();
    }

    function onQuickAddSettingChange() {
        syncQuickAddUI();
        scheduleSaveMemory();
    }

    function updateQuickAddPreview() {
        if (!isProMode()) return;
        const previewEl = document.getElementById('quickAddPreview');
        const delBtn = document.getElementById('btnQuickDelOvertime');
        if (!previewEl) return;

        const dateStr = document.getElementById('recordDate')?.value || '';
        const mainType = document.querySelector('input[name="mainType"]:checked')?.value || '加班';
        const subTypeVal = document.getElementById('recordSubType')?.value || '';
        const hoursVal = parseFloat(document.getElementById('recordHours')?.value) || 0;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const splitHoursVal = parseFloat(document.getElementById('splitRecordHours')?.value) || 0;

        // 檢查選中日期是否已有加班紀錄，有才顯示刪除按鈕
        const hasOtOnDate = Boolean(dateStr && records.some(r => r.date === dateStr && r.mainType === '加班'));
        if (delBtn) delBtn.classList.toggle('hidden', !hasOtOnDate);

        if (!dateStr) {
            previewEl.textContent = t('quick_add_preview_empty');
            return;
        }

        const mainLabel = mainType === '加班' ? t('badge_ot') : t('badge_leave');
        const subLabel = t(subtypeKeys[subTypeVal]) || subTypeVal;
        const typeDisplay = subLabel ? `${mainLabel} (${subLabel})` : mainLabel;

        let hoursDisplay = `${hoursVal} hr`;
        if (mainType === '加班' && splitWrapper && splitWrapper.style.display !== 'none') {
            hoursDisplay = `${hoursVal} + ${splitHoursVal} hr`;
        }

        previewEl.innerHTML = `${escapeHtml(t('quick_add_preview_prefix'))}<span class="preview-val">${escapeHtml(dateStr)}</span><span class="preview-sep">｜</span><span class="preview-val">${escapeHtml(typeDisplay)}</span><span class="preview-sep">｜</span><span class="preview-val">${escapeHtml(hoursDisplay)}</span>`;
    }


    let undoSnapshot = null;
    let undoToastTimer = null;

    function hideUndoToast() {
        clearTimeout(undoToastTimer);
        undoToastTimer = null;
        const toast = document.getElementById('undoToast');
        if (toast) toast.hidden = true;
    }

    function showUndoToast(deletedEntries) {
        if (!deletedEntries.length) return;
        undoSnapshot = deletedEntries;
        const toast = document.getElementById('undoToast');
        const text = document.getElementById('undoToastText');
        const button = document.getElementById('btnUndoDelete');
        if (!toast || !text || !button) return;
        text.textContent = t('undo_delete')(deletedEntries.length);
        button.textContent = t('undo');
        toast.hidden = false;
        clearTimeout(undoToastTimer);
        undoToastTimer = setTimeout(() => {
            undoSnapshot = null;
            hideUndoToast();
        }, 8000);
    }

    function deleteRecordsWithUndo(predicate) {
        const deletedEntries = [];
        records = records.filter((record, index) => {
            if (!predicate(record)) return true;
            deletedEntries.push({ index, record: { ...record } });
            return false;
        });
        if (!deletedEntries.length) return 0;
        saveMemory();
        updateUI();
        showUndoToast(deletedEntries);
        return deletedEntries.length;
    }

    function undoDelete() {
        if (!undoSnapshot?.length) return;
        const existingIds = new Set(records.map((record) => record.id));
        [...undoSnapshot]
            .sort((a, b) => a.index - b.index)
            .forEach(({ index, record }) => {
                if (existingIds.has(record.id)) return;
                records.splice(Math.min(index, records.length), 0, { ...record });
                existingIds.add(record.id);
            });
        undoSnapshot = null;
        hideUndoToast();
        saveMemory();
        updateUI();
    }

    function deleteQuickSelectedOvertime() {
        if (!isProMode()) return;
        const dateStr = document.getElementById('recordDate')?.value;
        if (!dateStr) return;

        deleteRecordsWithUndo((record) => record.date === dateStr && record.mainType === '加班');
    }

    function triggerQuickAdd() {
        if (!isProMode()) return;
        const result = addRecord();
        if (!result) return;

        QuickSoundModule.play();

        const btnEl = document.getElementById('btnQuickAddOvertime');
        const textEl = document.getElementById('quickAddBtnText');
        if (!btnEl || !textEl) return;

        const customLabel = (document.getElementById('inputQuickAddName')?.value || '').trim();
        const restoreLabel = customLabel || t('quick_add_default');

        btnEl.classList.add('is-triggered');
        textEl.textContent = result === 'updated' ? t('quick_add_updated') : t('quick_add_done');
        setTimeout(() => {
            btnEl.classList.remove('is-triggered');
            textEl.textContent = restoreLabel;
        }, 1000);
    }

    function deleteRecord(id) {
        deleteRecordsWithUndo((record) => record.id === id);
    }
    
    function updateRecordHours(id, newVal) {
        const val = parseFloat(newVal);
        if (!Number.isFinite(val) || val < 0 || val > 24) {
            alert(t('alert_fill'));
            updateUI();
            return;
        }
        const rec = records.find((record) => record.id === id);
        if (rec) {
            rec.hours = val;
            saveMemory();
            updateUI();
        }
    }

    function calculateSingleImpact(record, currentViewMonth) {
        const salaryMonth = currentViewMonth || record.salaryMonth;
        const config = getCachedConfigForMonth(salaryMonth);
        const base = toFiniteNumber(config.baseSalary);
        const nightAllowance = toFiniteNumber(config.nightShiftAllowance);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const baseHourlyRate = (base + totalAllowance) / 240;
        const hours = clampNumber(toFiniteNumber(record.hours), 0, 24);
        let amount = 0;

        if (record.mainType === '加班') {
            const recordHourlyRate = config.isNightShiftMode
                ? baseHourlyRate + nightAllowance / 8
                : baseHourlyRate;
            const rates = getRates();
            const effectiveSubType = getEffectiveOtSubType(record, salaryMonth);

            if (effectiveSubType === '工作日') {
                amount = hours <= 2
                    ? hours * recordHourlyRate * rates.wd1
                    : (2 * recordHourlyRate * rates.wd1) +
                      ((hours - 2) * recordHourlyRate * rates.wd2);
            } else if (effectiveSubType === '休假日') {
                if (hours <= 2) {
                    amount = hours * recordHourlyRate * rates.rst1;
                } else if (hours <= 8) {
                    amount = (2 * recordHourlyRate * rates.rst1) +
                        ((hours - 2) * recordHourlyRate * rates.rst2);
                } else {
                    amount = (2 * recordHourlyRate * rates.rst1) +
                        (6 * recordHourlyRate * rates.rst2) +
                        ((hours - 8) * recordHourlyRate * rates.rst3);
                }
            } else {
                amount = hours * recordHourlyRate * rates.hol;
            }
            return Math.round(amount);
        }

        if (record.subType === '事假') amount = hours * baseHourlyRate;
        else if (record.subType === '病假' || record.subType === '生理假') {
            amount = hours * baseHourlyRate * 0.5;
        }
        return -Math.round(amount);
    }

    function highlightSelectedCalendarCell(dateStr) {
        document.querySelectorAll('#calendarView .calendar-cell.cal-selected')
            .forEach(el => el.classList.remove('cal-selected'));
        if (!dateStr) return;
        const target = document.querySelector(`#calendarView .calendar-cell[data-date="${dateStr}"]`);
        if (target) target.classList.add('cal-selected');
    }

    function handleCellClick(dateStr) {
        const isEditMode = document.getElementById('calEditMode').checked;

        // 關閉調休編輯模式：帶入日期至第 4 區塊，並同步更新預設時數與快速鍵預覽
        if (!isEditMode) {
            const dateInput = document.getElementById('recordDate');
            if (dateInput) {
                dateInput.value = dateStr;
                onDateChange();
            }
            return;
        }
        
        const selectedMonth = document.getElementById('filterMonth').value;
        const sMonth = selectedMonth; 

        if (!monthlyConfigs[sMonth]) monthlyConfigs[sMonth] = getConfigForMonth(sMonth);
        monthlyConfigs[sMonth].customDays = { ...(monthlyConfigs[sMonth].customDays || {}) };
        
        const currentType = resolveDayType(dateStr, sMonth);
        let nextType = '';
        if (currentType === 'workday') nextType = 'restday';
        else if (currentType === 'restday') nextType = 'regularHoliday';
        else if (currentType === 'regularHoliday') nextType = 'nationalHoliday';
        else if (currentType === 'nationalHoliday') nextType = 'typhoon';
        else if (currentType === 'typhoon') nextType = 'workday';
        
        monthlyConfigs[sMonth].customDays[dateStr] = nextType;
        
        const dummyConfig = JSON.parse(JSON.stringify(monthlyConfigs[sMonth]));
        delete dummyConfig.customDays[dateStr];
        let defaultType = 'workday';
        if (taiwanNationalHolidaySet.has(dateStr)) {
            defaultType = 'nationalHoliday';
        } else {
            const dow = parseLocalDate(dateStr)?.getDay() ?? 0;
            const shift = dummyConfig.shiftType || 'A';
            const rule = shiftRules[shift];
            if (dow === rule.rest) defaultType = 'restday';
            if (dow === rule.regular) defaultType = 'regularHoliday';
        }
        
        if (nextType === defaultType) {
            delete monthlyConfigs[sMonth].customDays[dateStr];
        }
        
        saveMemory();
        updateUI();
        onDateChange(); 
    }

    function renderCalendar(selectedMonthStr, filteredRecords, startD, endD) {
        const recordMap = {};
        records.forEach(r => {
            if (!recordMap[r.date]) recordMap[r.date] = [];
            recordMap[r.date].push(r);
        });

        const isEditMode = document.getElementById('calEditMode') ? document.getElementById('calEditMode').checked : false;
        const selectedDate = document.getElementById('recordDate')?.value;
        const selected = parseLocalDate(selectedDate) || new Date(startD);
        const today = todayLocalStr();
        const isWeekView = calendarViewMode === 'week';

        const weekdayNames = currentLang === 'vi'
            ? ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy']
            : ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        const focusDay = document.getElementById('calendarFocusDay');
        const focusWeekday = document.getElementById('calendarFocusWeekday');
        const focusMonth = document.getElementById('calendarFocusMonth');
        if (focusDay) focusDay.textContent = String(selected.getDate());
        if (focusWeekday) focusWeekday.textContent = weekdayNames[selected.getDay()];
        if (focusMonth) {
            focusMonth.textContent = currentLang === 'vi'
                ? `Tháng ${selected.getMonth() + 1} ${selected.getFullYear()}`
                : `${selected.getFullYear()} 年 ${selected.getMonth() + 1} 月`;
        }

        const weekButton = document.getElementById('btnCalendarWeek');
        const monthButton = document.getElementById('btnCalendarMonth');
        weekButton?.classList.toggle('is-active', isWeekView);
        monthButton?.classList.toggle('is-active', !isWeekView);
        weekButton?.setAttribute('aria-pressed', String(isWeekView));
        monthButton?.setAttribute('aria-pressed', String(!isWeekView));
        const addButton = document.getElementById('btnCalendarAdd');
        addButton?.setAttribute('aria-label', t('cal_add_record'));
        addButton?.setAttribute('title', t('cal_add_record'));

        const dayTypeLabels = {
            workday: t('sub_wd'),
            restday: t('sub_rst'),
            regularHoliday: t('sub_reg'),
            nationalHoliday: t('sub_hol'),
            typhoon: t('sub_typhoon')
        };
        const selectedDateStr = formatLocalDate(selected);
        const selectedRecords = recordMap[selectedDateStr] || [];
        const recordSummary = selectedRecords.length
            ? selectedRecords.map(r => {
                const subtype = t(subtypeKeys[r.subType]) || r.subType || '';
                const main = r.mainType === '加班' ? t('type_ot') : t('type_leave');
                return `${main} ${subtype} ${toFiniteNumber(r.hours)}h`;
            }).join(' · ')
            : t('cal_no_records');
        const summary = document.getElementById('calendarDaySummary');
        if (summary) {
            summary.textContent = '';
            const marker = document.createElement('span');
            marker.className = 'calendar-summary-marker';
            const copy = document.createElement('span');
            copy.className = 'calendar-summary-copy';
            const primary = document.createElement('strong');
            primary.textContent = recordSummary;
            const secondary = document.createElement('span');
            secondary.textContent = dayTypeLabels[resolveDayType(selectedDateStr, selectedMonthStr)] || '';
            copy.append(primary, secondary);
            summary.append(marker, copy);
        }

        let html = `<div class="calendar-header">
            <div class="is-weekend">${t('sun')}</div><div>${t('mon')}</div><div>${t('tue')}</div><div>${t('wed')}</div>
            <div>${t('thu')}</div><div>${t('fri')}</div><div class="is-weekend">${t('sat')}</div>
        </div><div class="calendar-grid ${isWeekView ? 'is-week-view' : 'is-month-view'}">`;

        let visualStartDate;
        let visualEndDate;
        if (isWeekView) {
            visualStartDate = new Date(selected);
            visualStartDate.setDate(selected.getDate() - selected.getDay());
            visualEndDate = new Date(visualStartDate);
            visualEndDate.setDate(visualStartDate.getDate() + 6);
        } else {
            visualStartDate = new Date(startD);
            visualEndDate = new Date(endD.getFullYear(), endD.getMonth() + 1, 0);
            const startDayOfWeek = visualStartDate.getDay();
            for (let i = 0; i < startDayOfWeek; i++) {
                html += `<div class="calendar-cell cal-out-of-range" aria-hidden="true"></div>`;
            }
        }

        let currentDate = new Date(visualStartDate);
        while (currentDate <= visualEndDate) {
            const dateStr = formatLocalDate(currentDate);
            let displayDate = currentDate.getDate();
            if (!isWeekView && (currentDate.getDate() === 1 || currentDate.getTime() === visualStartDate.getTime())) {
                displayDate = `${currentDate.getMonth()+1}/${currentDate.getDate()}`;
            }

            const dt = resolveDayType(dateStr, selectedMonthStr);
            let badgeHtml = '';
            if (dt === 'restday') badgeHtml = `<span class="dt-badge dt-rest">${t('badge_rest')}</span>`;
            else if (dt === 'regularHoliday') badgeHtml = `<span class="dt-badge dt-regular">${t('badge_regular')}</span>`;
            else if (dt === 'nationalHoliday') badgeHtml = `<span class="dt-badge dt-national">${t('badge_national')}</span>`;
            else if (dt === 'typhoon') badgeHtml = `<span class="dt-badge dt-typhoon">${t('badge_typhoon')}</span>`;

            let recordHtml = '';
            let dotsHtml = '';
            const isNextCycle = currentDate > endD;
            const dayRecords = recordMap[dateStr] || [];
            if ((isWeekView || !isNextCycle) && dayRecords.length) {
                dotsHtml = `<div class="calendar-dots" aria-hidden="true">${dayRecords.slice(0, 3).map(r =>
                    `<span class="${r.mainType === '加班' ? 'is-overtime' : 'is-leave'}"></span>`
                ).join('')}</div>`;
                dayRecords.forEach(r => {
                    if (r.mainType === "加班") {
                        recordHtml += `<div class="calendar-record cal-ot">+${escapeHtml(toFiniteNumber(r.hours))}</div>`;
                    } else {
                        const finalSubType = r.subType || '未知';
                        const abbrev = abbrevMap[currentLang][finalSubType] || finalSubType.substring(0, 1);
                        const isSpecial = (r.subType === "特休" || r.subType === "年假");
                        const hoursDisplay = r.hours < 8 ? `-${r.hours}` : '';
                        recordHtml += `<div class="calendar-record ${isSpecial ? 'cal-leave-special' : 'cal-leave'}">${escapeHtml(abbrev)}${escapeHtml(hoursDisplay)}</div>`;
                    }
                });
            }

            let cellClass = 'calendar-cell';
            if (isEditMode) cellClass += ' edit-mode-on';
            if (!isWeekView && isNextCycle) cellClass += ' next-cycle-cell';
            if (dateStr === selectedDateStr) cellClass += ' cal-selected';
            if (dateStr === today) cellClass += ' cal-today';
            if (currentDate.getDay() === 0 || currentDate.getDay() === 6) cellClass += ' is-weekend';
            if (currentDate.getMonth() !== selected.getMonth()) cellClass += ' is-other-month';

            html += `<div class="${cellClass}" data-date="${dateStr}" role="button" tabindex="0" aria-label="${dateStr} ${escapeHtml(dayTypeLabels[dt] || '')}" aria-pressed="${dateStr === selectedDateStr}">
                <div class="day-header-wrapper">
                    <div class="calendar-date">${displayDate}</div>
                    ${badgeHtml}
                </div>
                ${dotsHtml}
                ${recordHtml}
            </div>`;

            currentDate.setDate(currentDate.getDate() + 1);
        }

        if (!isWeekView) {
            const endDayOfWeek = visualEndDate.getDay();
            if (endDayOfWeek !== 6) {
                for (let i = endDayOfWeek + 1; i <= 6; i++) {
                    html += `<div class="calendar-cell cal-out-of-range" aria-hidden="true"></div>`;
                }
            }
        }

        html += `</div>`;

        const calView = document.getElementById('calendarView');
        if (calView) {
            calView.innerHTML = html;
            calView.dataset.viewMode = calendarViewMode;
            if (lastRenderedCalendarMode && lastRenderedCalendarMode !== calendarViewMode) {
                calView.classList.remove('calendar-view-enter');
                void calView.offsetWidth;
                calView.classList.add('calendar-view-enter');
            }
            lastRenderedCalendarMode = calendarViewMode;
        }
    }

    function updateUI() {
        try {
            const tbody = document.getElementById('recordTableBody');
            const selectedMonth = document.getElementById('filterMonth').value;
            if (!tbody || !isValidMonthStr(selectedMonth)) return;

            updateHolidayCoverageWarning(selectedMonth);
            const stats = getMonthlyStats(selectedMonth);
            const {
                config, startD, endD, filteredRecords, recordImpacts,
                totalOTPay, totalLeaveDeduct, attendanceCount,
                nightAllowanceTotal, monthTotalBase, fixedDeductions, salary
            } = stats;
            const isNightMode = config.isNightShiftMode;

            const cycleStartInput = document.getElementById('cycleStart');
            const cycleEndInput = document.getElementById('cycleEnd');
            if (document.activeElement !== cycleStartInput) cycleStartInput.value = config.cycleStart;
            if (document.activeElement !== cycleEndInput) cycleEndInput.value = config.cycleEnd;
            document.getElementById('rangeStartYM').textContent =
                `${startD.getFullYear()}-${String(startD.getMonth() + 1).padStart(2, '0')}-`;
            document.getElementById('rangeEndYM').textContent =
                `${endD.getFullYear()}-${String(endD.getMonth() + 1).padStart(2, '0')}-`;

            const tableTitleEl = document.getElementById('tableTitleText');
            if (tableTitleEl) {
                tableTitleEl.textContent = isNightMode ? `🌙 📅 ${t('table_title')}` : `📅 ${t('table_title')}`;
            }
            document.querySelectorAll('table th').forEach((th) => {
                th.style.backgroundColor = isNightMode ? 'var(--primary-color)' : 'rgba(94, 72, 132, 0.05)';
                th.style.color = isNightMode ? '#fff' : 'var(--dashboard-bg)';
            });

            renderCalendar(selectedMonth, filteredRecords, startD, endD);

            const createHourInput = (record) => {
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'inline-hour-edit';
                input.value = record.hours;
                input.step = '0.5';
                input.min = '0';
                input.max = '24';
                input.dataset.recordId = record.id;
                input.setAttribute('aria-label', t('hours'));
                return input;
            };

            const fragment = document.createDocumentFragment();
            filteredRecords.forEach((record) => {
                const impact = recordImpacts.get(record) || 0;
                const isOvertime = record.mainType === '加班';
                const finalSubType = record.subType || '未知';
                const displaySubType = t(subtypeKeys[finalSubType]) || finalSubType;
                const abbrev = abbrevMap[currentLang][finalSubType] || finalSubType.substring(0, 1);
                const sign = isOvertime ? '+' : '-';

                const row = document.createElement('tr');
                const addCell = (className, text = '') => {
                    const cell = document.createElement('td');
                    if (className) cell.className = className;
                    cell.textContent = text;
                    row.appendChild(cell);
                    return cell;
                };

                addCell('desktop-only', record.date);
                addCell('desktop-only', record.salaryMonth);
                const badgeCell = addCell('desktop-only');
                const badge = document.createElement('span');
                badge.className = isOvertime ? 'badge-ot' : 'badge-leave';
                badge.textContent = isOvertime ? t('badge_ot') : t('badge_leave');
                badgeCell.appendChild(badge);
                addCell('desktop-only', displaySubType);

                const desktopHoursCell = addCell('desktop-only');
                desktopHoursCell.append(createHourInput(record), document.createTextNode(' H'));

                addCell('mobile-only date-col', record.date.substring(5).replace('-', '/'));
                const mobileDetailCell = addCell('mobile-only detail-col');
                const mobileWrapper = document.createElement('div');
                mobileWrapper.className = 'mobile-input-wrapper';
                const mobileLabel = document.createElement('span');
                mobileLabel.textContent = `${abbrev}${sign}`;
                mobileWrapper.append(mobileLabel, createHourInput(record));
                mobileDetailCell.appendChild(mobileWrapper);

                const amountCell = addCell(
                    'amount-col',
                    isOvertime
                        ? `+$${impact.toLocaleString('en-US')}`
                        : `-$${Math.abs(impact).toLocaleString('en-US')}`
                );
                amountCell.style.color = isOvertime
                    ? 'var(--success-color)'
                    : impact === 0 ? '#95a5a6' : 'var(--danger-color)';

                const actionCell = addCell('');
                const deleteButton = document.createElement('button');
                deleteButton.type = 'button';
                deleteButton.className = 'btn-small-del';
                deleteButton.dataset.deleteRecordId = record.id;
                deleteButton.textContent = t('del');
                actionCell.appendChild(deleteButton);

                fragment.appendChild(row);
            });
            tbody.replaceChildren(fragment);

            document.getElementById('dashBase').textContent = `$ ${monthTotalBase.toLocaleString('en-US')}`;
            document.getElementById('dashOT').textContent = `+$ ${totalOTPay.toLocaleString('en-US')}`;
            document.getElementById('dashLeave').textContent = `-$ ${totalLeaveDeduct.toLocaleString('en-US')}`;
            document.getElementById('dashDeduct').textContent = `-$ ${fixedDeductions.toLocaleString('en-US')}`;

            const dashboardEl = document.getElementById('summaryDashboard');
            const nightItem = document.getElementById('dashNightItem');
            dashboardEl.classList.toggle('has-night', isNightMode);
            nightItem.style.display = isNightMode ? 'block' : 'none';
            if (isNightMode) {
                document.getElementById('dashNightTitle').textContent =
                    `${t('dash_night_allow_prefix')} ${attendanceCount} ${t('dash_night_allow_suffix')}`;
                document.getElementById('dashNightAllow').textContent =
                    `+$ ${nightAllowanceTotal.toLocaleString('en-US')}`;
            }
            document.getElementById('dashFinalTitle').textContent =
                t(isNightMode ? 'dash_final_on' : 'dash_final_off');
            document.getElementById('dashFinal').textContent = `$ ${salary.toLocaleString('en-US')}`;

            renderTrendChart(selectedMonth, stats);
            CumulativeSalaryModule.refresh();
            renderIncentiveBonusSection(selectedMonth);
            updateQuickAddPreview();
        } catch (err) {
            console.error('UI Update Failed:', err);
        }
    }

    /* =====================================================================
- 獨立模組：加班激勵獎金引擎 (PRO 專屬，Config-Driven，不影響原本薪資計算)
- ===================================================================== */
    function applyIncentiveVisibility() {
        const sec = document.getElementById('incentiveBonusSection');
        if (sec) {
            sec.style.display = (isProMode() && incentiveConfig.enabled !== false) ? 'block' : 'none';
        }
    }

    function onIncentiveFeatureToggle() {
        const toggleEl = document.getElementById('toggleIncentiveFeature');
        incentiveConfig.enabled = toggleEl ? toggleEl.checked : true;
        saveMemory();
        applyIncentiveVisibility();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderTrendChart(selectedMonth);
        renderIncentiveBonusSection(selectedMonth);
    }

    function loadIncentiveConfigToUI() {
        const toggleEl = document.getElementById('toggleIncentiveFeature');
        if (toggleEl) toggleEl.checked = incentiveConfig.enabled !== false;

        document.getElementById('incCfgMaxLeave').value = incentiveConfig.eligibility.maxLeaveHours;
        document.getElementById('incCfgMinWd').value = incentiveConfig.eligibility.minWeekdayOvertimeHours;
        document.getElementById('incCfgStartDay').value = incentiveConfig.cycle.startDay;
        document.getElementById('incCfgEndDay').value = incentiveConfig.cycle.endDay;

        const excluded = incentiveConfig.eligibility.excludedLeaveTypes || [];
        document.getElementById('incCfgExcludeSpecialLeave').checked = excluded.includes('特休') || excluded.includes('年假');

        for (let i = 0; i < 3; i++) {
            document.getElementById(`incWdH${i}`).value = incentiveConfig.weekdayTiers[i].minHours;
            document.getElementById(`incWdA${i}`).value = incentiveConfig.weekdayTiers[i].amount;
            document.getElementById(`incHolH${i}`).value = incentiveConfig.holidayTiers[i].minHours;
            document.getElementById(`incHolA${i}`).value = incentiveConfig.holidayTiers[i].amount;
        }
        applyIncentiveVisibility();
    }

    function onIncentiveConfigChange() {
        const startDay = Math.min(31, Math.max(1, parseInt(document.getElementById('incCfgStartDay').value) || 26));
        const endDay = Math.min(31, Math.max(1, parseInt(document.getElementById('incCfgEndDay').value) || 25));

        incentiveConfig.cycle.startDay = startDay;
        incentiveConfig.cycle.endDay = endDay;
        incentiveConfig.cycle.startMonthOffset = startDay > 15 ? -1 : 0;

        incentiveConfig.eligibility.maxLeaveHours = parseFloat(document.getElementById('incCfgMaxLeave').value) || 0;
        incentiveConfig.eligibility.minWeekdayOvertimeHours = parseFloat(document.getElementById('incCfgMinWd').value) || 0;

        const excludeSpecial = document.getElementById('incCfgExcludeSpecialLeave').checked;
        incentiveConfig.eligibility.excludedLeaveTypes = excludeSpecial ? ['特休', '年假'] : [];

        for (let i = 0; i < 3; i++) {
            incentiveConfig.weekdayTiers[i] = {
                minHours: parseFloat(document.getElementById(`incWdH${i}`).value) || 0,
                amount: parseFloat(document.getElementById(`incWdA${i}`).value) || 0
            };
            incentiveConfig.holidayTiers[i] = {
                minHours: parseFloat(document.getElementById(`incHolH${i}`).value) || 0,
                amount: parseFloat(document.getElementById(`incHolA${i}`).value) || 0
            };
        }

        scheduleSaveMemory();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderIncentiveBonusSection(selectedMonth);
    }

    function resetIncentiveConfig() {
        if (!confirm(t('inc_cfg_reset_confirm'))) return;
        incentiveConfig = JSON.parse(JSON.stringify(DEFAULT_INCENTIVE_CONFIG));
        loadIncentiveConfigToUI();
        saveMemory();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderTrendChart(selectedMonth);
        renderIncentiveBonusSection(selectedMonth);
    }
