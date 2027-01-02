/* js/core.js — 日期、安全驗證、備份正規化、快取、語言與 PRO 基礎功能。
   Classic script module: load order in index.html matters; payroll rules are unchanged. */
    /* ================= 共用安全與日期工具 =================
       日期字串一律以本地年月日解析，避免 new Date('YYYY-MM-DD') 在
       UTC 以西時區被解讀成前一天；今天也改用本地日期而非 UTC 日期。 */
    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
    const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
    const toFiniteNumber = (value, fallback = 0) => {
        const num = Number(value);
        return Number.isFinite(num) ? num : fallback;
    };
    const clampNumber = (value, min, max) => Math.min(max, Math.max(min, value));

    function parseLocalDate(value) {
        if (typeof value !== 'string') return null;
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!match) return null;
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
            ? date
            : null;
    }

    function formatLocalDate(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function todayLocalStr() {
        return formatLocalDate(new Date());
    }

    function isValidMonthStr(value) {
        if (typeof value !== 'string') return false;
        const match = /^(\d{4})-(\d{2})$/.exec(value);
        return Boolean(match) && Number(match[1]) >= 2000 && Number(match[1]) <= 2100 &&
            Number(match[2]) >= 1 && Number(match[2]) <= 12;
    }

    function dateWithClampedDay(year, monthIndex, day) {
        const lastDay = new Date(year, monthIndex + 1, 0).getDate();
        return new Date(year, monthIndex, clampNumber(Math.trunc(toFiniteNumber(day, 1)), 1, lastDay));
    }

    function getCycleRange(monthStr, config = {}) {
        if (!isValidMonthStr(monthStr)) return null;
        const [year, month] = monthStr.split('-').map(Number);
        const cycleStart = clampNumber(Math.trunc(toFiniteNumber(config.cycleStart, 26)) || 26, 1, 31);
        const cycleEnd = clampNumber(Math.trunc(toFiniteNumber(config.cycleEnd, 25)) || 25, 1, 31);
        const startOffset = cycleStart > 15 ? -1 : 0;
        let startD = dateWithClampedDay(year, month - 1 + startOffset, cycleStart);
        const endD = dateWithClampedDay(year, month - 1, cycleEnd);
        // 只修正原本會形成空區間的設定（例如 10 日至 9 日），不改變既有有效週期。
        if (endD < startD) startD = dateWithClampedDay(year, month - 2, cycleStart);
        return { startD, endD, startStr: formatLocalDate(startD), endStr: formatLocalDate(endD) };
    }

    let storageWarningShown = false;
    function safeLocalStorageSet(key, value, warnUser = false) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (err) {
            console.error('Local storage write failed:', err);
            if (warnUser && !storageWarningShown) {
                storageWarningShown = true;
                alert(t('storage_full'));
            }
            return false;
        }
    }

    const VALID_DAY_TYPES = new Set(['workday', 'restday', 'regularHoliday', 'nationalHoliday', 'typhoon']);
    const VALID_OT_SUBTYPES = new Set(['工作日', '平日', '休假日', '休息日', '例假日', '國定假日', '颱風假']);
    const VALID_LEAVE_SUBTYPES = new Set(['事假', '病假', '生理假', '特休', '年假']);

    function sanitizeText(value, maxLength, fallback = '') {
        return typeof value === 'string' ? value.slice(0, maxLength) : fallback;
    }

    function sanitizeMoneyValue(value, fallback = 0) {
        if (value === '') return '';
        if (value === null || value === undefined) return fallback;
        const num = Number(value);
        return Number.isFinite(num) && Math.abs(num) <= 1000000000 ? num : fallback;
    }

    function sanitizeRateValue(value, fallback) {
        const num = Number(value);
        return Number.isFinite(num) && num >= 0 && num <= 100 ? num : fallback;
    }

    function defaultDeductions() {
        return [
            { name: '勞保費', amount: 0, isDefault: true },
            { name: '健保費', amount: 0, isDefault: true },
            { name: '眷保費', amount: 0, isDefault: true },
            { name: '餐費扣抵', amount: 0, isDefault: true }
        ];
    }

    function sanitizeItemList(value, includeDefaultFlag = false) {
        if (!Array.isArray(value)) return [];
        return value.slice(0, 100).filter(isPlainObject).map((item) => {
            const clean = {
                name: sanitizeText(item.name, 100),
                amount: sanitizeMoneyValue(item.amount, 0)
            };
            if (includeDefaultFlag) clean.isDefault = item.isDefault === true;
            return clean;
        });
    }

    function sanitizeConfig(raw = {}) {
        const source = isPlainObject(raw) ? raw : {};
        const customDays = {};
        if (isPlainObject(source.customDays)) {
            Object.entries(source.customDays).slice(0, 500).forEach(([date, type]) => {
                if (parseLocalDate(date) && VALID_DAY_TYPES.has(type)) customDays[date] = type;
            });
        }
        return {
            cycleStart: clampNumber(Math.trunc(toFiniteNumber(source.cycleStart, 26)) || 26, 1, 31),
            cycleEnd: clampNumber(Math.trunc(toFiniteNumber(source.cycleEnd, 25)) || 25, 1, 31),
            baseSalary: sanitizeMoneyValue(source.baseSalary, 30000),
            isNightShiftMode: source.isNightShiftMode === true,
            nightShiftAllowance: sanitizeMoneyValue(source.nightShiftAllowance, 300),
            shiftType: Object.prototype.hasOwnProperty.call(shiftRules, source.shiftType) ? source.shiftType : 'A',
            customDays,
            allowances: sanitizeItemList(source.allowances),
            deductions: Array.isArray(source.deductions)
                ? sanitizeItemList(source.deductions, true)
                : defaultDeductions()
        };
    }

    function sanitizeSettings(raw = {}) {
        const source = isPlainObject(raw) ? raw : {};
        return {
            appTitle: sanitizeText(source.appTitle, 100),
            baseSalary: sanitizeMoneyValue(source.baseSalary, 30000),
            rate_wd1: sanitizeRateValue(source.rate_wd1, 1.34),
            rate_wd2: sanitizeRateValue(source.rate_wd2, 1.67),
            rate_rst1: sanitizeRateValue(source.rate_rst1, 2),
            rate_rst2: sanitizeRateValue(source.rate_rst2, 2),
            rate_rst3: sanitizeRateValue(source.rate_rst3, 2.67),
            rate_hol: sanitizeRateValue(source.rate_hol, 2),
            quickAddEnabled: source.quickAddEnabled === true,
            quickAddLabel: sanitizeText(source.quickAddLabel, 40)
        };
    }

    function sanitizeTierList(value, defaults) {
        return defaults.map((fallback, index) => {
            const tier = Array.isArray(value) && isPlainObject(value[index]) ? value[index] : {};
            return {
                minHours: clampNumber(toFiniteNumber(tier.minHours, fallback.minHours), 0, 1000),
                amount: clampNumber(toFiniteNumber(tier.amount, fallback.amount), 0, 1000000000)
            };
        });
    }

    function sanitizeIncentiveConfig(raw) {
        const defaults = DEFAULT_INCENTIVE_CONFIG;
        const source = isPlainObject(raw) ? raw : {};
        const cycle = isPlainObject(source.cycle) ? source.cycle : {};
        const eligibility = isPlainObject(source.eligibility) ? source.eligibility : {};
        const startDay = clampNumber(Math.trunc(toFiniteNumber(cycle.startDay, defaults.cycle.startDay)) || defaults.cycle.startDay, 1, 31);
        const endDay = clampNumber(Math.trunc(toFiniteNumber(cycle.endDay, defaults.cycle.endDay)) || defaults.cycle.endDay, 1, 31);
        const excluded = Array.isArray(eligibility.excludedLeaveTypes)
            ? eligibility.excludedLeaveTypes.filter((type) => type === '特休' || type === '年假')
            : [];
        return {
            enabled: source.enabled !== false,
            cycle: {
                startDay,
                endDay,
                startMonthOffset: cycle.startMonthOffset === 0 || cycle.startMonthOffset === -1
                    ? cycle.startMonthOffset
                    : (startDay > 15 ? -1 : 0)
            },
            eligibility: {
                maxLeaveHours: clampNumber(toFiniteNumber(eligibility.maxLeaveHours, defaults.eligibility.maxLeaveHours), 0, 1000),
                minWeekdayOvertimeHours: clampNumber(toFiniteNumber(eligibility.minWeekdayOvertimeHours, defaults.eligibility.minWeekdayOvertimeHours), 0, 1000),
                excludedLeaveTypes: [...new Set(excluded)],
                applyGateToHolidayBonus: eligibility.applyGateToHolidayBonus !== false
            },
            weekdayTiers: sanitizeTierList(source.weekdayTiers, defaults.weekdayTiers),
            holidayTiers: sanitizeTierList(source.holidayTiers, defaults.holidayTiers)
        };
    }

    function sanitizeRecords(value) {
        if (!Array.isArray(value)) return null;
        const usedIds = new Set();
        let fallbackId = Date.now();
        return value.slice(0, 20000).flatMap((raw) => {
            if (!isPlainObject(raw) || !parseLocalDate(raw.date)) return [];
            const validSubtype = raw.mainType === '加班'
                ? VALID_OT_SUBTYPES.has(raw.subType)
                : raw.mainType === '請假' && VALID_LEAVE_SUBTYPES.has(raw.subType);
            const hours = Number(raw.hours);
            if (!validSubtype || !Number.isFinite(hours) || hours < 0 || hours > 24) return [];
            let id = Number(raw.id);
            if (!Number.isFinite(id) || usedIds.has(id)) {
                do { fallbackId += 1; } while (usedIds.has(fallbackId));
                id = fallbackId;
            }
            usedIds.add(id);
            return [{
                id,
                date: raw.date,
                salaryMonth: getSalaryMonth(raw.date),
                mainType: raw.mainType,
                subType: raw.subType,
                hours
            }];
        });
    }


    const MAX_AVATAR_BACKUP_BYTES = 15 * 1024 * 1024;
    const MAX_SOUND_BACKUP_BYTES = 5 * 1024 * 1024;

    function isValidMediaDataUrl(dataUrl, mimePattern, maxBytes) {
        if (typeof dataUrl !== 'string') return false;
        const match = /^data:([^;,]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
        if (!match || !mimePattern.test(match[1])) return false;
        const base64Length = match[2].replace(/\s/g, '').length;
        return base64Length > 0 && base64Length <= Math.ceil(maxBytes * 4 / 3) + 4;
    }

    function sanitizeMediaBackup(raw) {
        if (!isPlainObject(raw)) return null;
        const media = { avatar: null, quickSound: null };
        if (isPlainObject(raw.avatar) &&
            isValidMediaDataUrl(raw.avatar.dataUrl, /^(?:image|video)\//, MAX_AVATAR_BACKUP_BYTES)) {
            media.avatar = {
                dataUrl: raw.avatar.dataUrl,
                type: sanitizeText(raw.avatar.type, 80),
                transform: isPlainObject(raw.avatar.transform) ? {
                    x: clampNumber(toFiniteNumber(raw.avatar.transform.x), -150, 150),
                    y: clampNumber(toFiniteNumber(raw.avatar.transform.y), -150, 150),
                    scale: clampNumber(toFiniteNumber(raw.avatar.transform.scale, 1), 1, 3)
                } : { x: 0, y: 0, scale: 1 }
            };
        }
        if (isPlainObject(raw.quickSound) &&
            isValidMediaDataUrl(raw.quickSound.dataUrl, /^audio\//, MAX_SOUND_BACKUP_BYTES)) {
            media.quickSound = {
                dataUrl: raw.quickSound.dataUrl,
                name: sanitizeText(raw.quickSound.name, 120, 'custom-sound')
            };
        }
        return media.avatar || media.quickSound ? media : null;
    }

    function dataUrlToBlob(dataUrl) {
        const match = /^data:([^;,]+);base64,([\s\S]+)$/.exec(dataUrl || '');
        if (!match) throw new Error('Invalid data URL');
        const binary = atob(match[2].replace(/\s/g, ''));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return new Blob([bytes], { type: match[1] });
    }

    function blobToDataUrl(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
        });
    }

    function normalizeBackupData(raw) {
        if (!isPlainObject(raw)) return null;
        const knownKeys = ['settings', 'monthlyConfigs', 'records', 'incentiveConfig', 'media', 'cumulConfig'];
        if (!knownKeys.some((key) => Object.prototype.hasOwnProperty.call(raw, key))) return null;
        if (raw.settings !== undefined && !isPlainObject(raw.settings)) return null;
        if (raw.monthlyConfigs !== undefined && !isPlainObject(raw.monthlyConfigs)) return null;
        if (raw.records !== undefined && !Array.isArray(raw.records)) return null;
        if (raw.incentiveConfig !== undefined && !isPlainObject(raw.incentiveConfig)) return null;
        if (raw.media !== undefined && raw.media !== null && !isPlainObject(raw.media)) return null;
        if (raw.cumulConfig !== undefined && raw.cumulConfig !== null && !isPlainObject(raw.cumulConfig)) return null;

        const cleanMonthlyConfigs = {};
        Object.entries(raw.monthlyConfigs || {}).slice(0, 240).forEach(([month, config]) => {
            if (isValidMonthStr(month)) cleanMonthlyConfigs[month] = sanitizeConfig(config);
        });
        const normalized = {
            settings: sanitizeSettings(raw.settings),
            monthlyConfigs: cleanMonthlyConfigs,
            records: sanitizeRecords(raw.records || []),
            incentiveConfig: sanitizeIncentiveConfig(raw.incentiveConfig),
            // 媒體只供匯入流程還原到 IndexedDB，不寫入 localStorage。
            media: sanitizeMediaBackup(raw.media),
            cumulConfig: isPlainObject(raw.cumulConfig)
                ? CumulativeSalaryModule.sanitizeConfig(raw.cumulConfig)
                : null
        };
        // 相容舊版備份的頂層 allowances / deductions。
        if (Array.isArray(raw.allowances)) normalized.allowances = sanitizeItemList(raw.allowances);
        if (Array.isArray(raw.deductions)) normalized.deductions = sanitizeItemList(raw.deductions, true);
        return normalized;
    }

    /* 設定與倍率快取：避免每次重繪、每一筆紀錄都深拷貝設定或重讀 DOM。 */
    const configCache = new Map();
    let ratesCache = null;
    function invalidateConfigCache() { configCache.clear(); }
    function invalidateRatesCache() { ratesCache = null; }
    function getRates() {
        if (ratesCache) return ratesCache;
        ratesCache = {
            wd1: sanitizeRateValue(document.getElementById('rate_wd1')?.value, 1.34),
            wd2: sanitizeRateValue(document.getElementById('rate_wd2')?.value, 1.67),
            rst1: sanitizeRateValue(document.getElementById('rate_rst1')?.value, 2),
            rst2: sanitizeRateValue(document.getElementById('rate_rst2')?.value, 2),
            rst3: sanitizeRateValue(document.getElementById('rate_rst3')?.value, 2.67),
            hol: sanitizeRateValue(document.getElementById('rate_hol')?.value, 2)
        };
        return ratesCache;
    }

    /* 高頻輸入先更新畫面，250ms 後再序列化保存；離開頁面時立即補存。 */
    let saveMemoryTimer = null;
    function scheduleSaveMemory(delay = 250) {
        invalidateConfigCache();
        clearTimeout(saveMemoryTimer);
        saveMemoryTimer = setTimeout(() => {
            saveMemoryTimer = null;
            saveMemory();
        }, delay);
    }
    function cancelScheduledSave() {
        clearTimeout(saveMemoryTimer);
        saveMemoryTimer = null;
    }
    function flushScheduledSave() {
        if (!saveMemoryTimer) return;
        cancelScheduledSave();
        saveMemory();
    }
    window.addEventListener('pagehide', flushScheduledSave);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushScheduledSave();
    });

    function getEffectiveOtSubType(record, monthStr) {
        if (record.subType === '颱風假') return '颱風假';
        const dayType = resolveDayType(record.date, monthStr);
        if (dayType === 'restday') return '休假日';
        if (dayType === 'regularHoliday') return '例假日';
        if (dayType === 'nationalHoliday') return '國定假日';
        return '工作日';
    }

    function toggleLang() {
        currentLang = currentLang === 'zh' ? 'vi' : 'zh';
        safeLocalStorageSet('salaryAppLang', currentLang);
        applyTranslations();
    }

    function applyTranslations(options = {}) {
        const refreshData = options.refreshData !== false;
        document.documentElement.lang = currentLang === 'vi' ? 'vi' : 'zh-TW';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = t(el.getAttribute('data-i18n'));
            if (typeof value !== 'string') return;
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'number')) {
                if (el.placeholder) el.placeholder = value;
            } else {
                el.textContent = value;
            }
        });
        if (!refreshData) return;
        buildMonthDropdown();
        toggleRecordType({ preserveHours: true });
        onMonthChange();
        syncQuickAddUI();
        if (typeof QuickSoundModule !== 'undefined') QuickSoundModule.refreshStatus();
    }

    const abbrevMap = {
        'zh': { '工作日': '平', '休假日': '休', '例假日': '例', '國定假日': '國', '颱風假': '颱', '事假': '事', '病假': '病', '生理假': '生', '特休': '特', '年假': '年' },
        'vi': { '工作日': 'T.Thường', '休假日': 'Nghỉ', '例假日': 'Lễ', '國定假日': 'Quốc', '颱風假': 'Bão', '事假': 'Việc', '病假': 'Ốm', '生理假': 'SL', '特休': 'Phép', '年假': 'Năm' }
    };
    
    const subtypeKeys = { '工作日': 'sub_wd', '休假日': 'sub_rst', '例假日': 'sub_reg', '國定假日': 'sub_hol', '颱風假': 'sub_typhoon', '事假': 'sub_pl', '病假': 'sub_sl', '生理假': 'sub_ml', '特休': 'sub_al', '年假': 'sub_annual' };
    const defDeductKeys = { '勞保費': 'def_d1', '健保費': 'def_d2', '眷保費': 'def_d3', '餐費扣抵': 'def_d4' };

    const taiwanNationalHolidays = [
        "2025-01-01", "2025-01-25", "2025-01-26", "2025-01-27", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-02-28", "2025-04-03", "2025-04-04", "2025-05-01", "2025-05-30", "2025-05-31", "2025-10-06", "2025-10-10",
        "2026-01-01", "2026-02-16", "2026-02-17", "2026-02-18", "2026-02-19", "2026-02-20", "2026-02-23", "2026-02-24", "2026-02-28", "2026-04-03", "2026-04-04", "2026-04-05", "2026-04-06", "2026-05-01", "2026-06-19", "2026-09-25", "2026-10-10",
        "2027-01-01", "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-11", "2027-02-28", "2027-04-04", "2027-04-05", "2027-05-01", "2027-06-09", "2027-09-15", "2027-10-10"
    ];

    const taiwanNationalHolidaySet = new Set(taiwanNationalHolidays);
    const HOLIDAY_DATA_THROUGH_YEAR = Math.max(
        ...taiwanNationalHolidays.map((date) => Number(date.slice(0, 4)))
    );

    function updateHolidayCoverageWarning(monthStr) {
        const warning = document.getElementById('holidayCoverageWarning');
        if (!warning || !isValidMonthStr(monthStr)) return;
        const year = Number(monthStr.slice(0, 4));
        const show = year > HOLIDAY_DATA_THROUGH_YEAR;
        warning.hidden = !show;
        warning.textContent = show ? t('holiday_coverage_warn')(HOLIDAY_DATA_THROUGH_YEAR) : '';
    }

    const shiftRules = {
        'A': { rest: 6, regular: 0 },
        'B': { rest: 0, regular: 1 },
        'C': { rest: 1, regular: 2 },
        'D': { rest: 2, regular: 3 },
        'E': { rest: 3, regular: 4 },
        'F': { rest: 4, regular: 5 },
        'G': { rest: 5, regular: 6 },
        'H': { rest: 1, regular: 0 }
    };

    const DEFAULT_INCENTIVE_CONFIG = {
        enabled: true,
        cycle: { startDay: 26, endDay: 25, startMonthOffset: -1 },
        eligibility: {
            maxLeaveHours: 16,
            minWeekdayOvertimeHours: 30,
            excludedLeaveTypes: [],
            applyGateToHolidayBonus: true
        },
        weekdayTiers: [
            { minHours: 30, amount: 1000 },
            { minHours: 40, amount: 1500 },
            { minHours: 50, amount: 2000 }
        ],
        holidayTiers: [
            { minHours: 16, amount: 1500 },
            { minHours: 24, amount: 2000 },
            { minHours: 32, amount: 3000 }
        ]
    };

    let records = [];
    let monthlyConfigs = {}; 
    let incentiveConfig = JSON.parse(JSON.stringify(DEFAULT_INCENTIVE_CONFIG));
    const STORAGE_KEY = 'salaryApp_DynamicMonth_Data';
    const PRO_STORAGE_KEY = 'laix4_overtime_pro_mode';
    const DARK_STORAGE_KEY = 'laix4_overtime_dark_mode';

    function isDarkMode() {
        return document.body.classList.contains('dark-mode');
    }

    function applyDarkMode(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        safeLocalStorageSet(DARK_STORAGE_KEY, isDark ? '1' : '0');
        const btn = document.getElementById('btnDarkMode');
        if (btn) {
            btn.textContent = isDark ? '☀️' : '🌙';
            btn.setAttribute('aria-pressed', String(isDark));
        }
        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', isDark ? '#0d0b14' : '#5e4884');
    }

    function toggleDarkMode() {
        if (!isProMode()) return;
        const nextDark = !isDarkMode();
        applyDarkMode(nextDark);
        playProSound(nextDark ? 'on' : 'off');
        showProToast(nextDark ? t('dark_toast_on') : t('dark_toast_off'), nextDark);
    }
    // 獨立記錄 PRO 開關是否顯示，與 PRO 模式啟用狀態分開保存。
    const PRO_REVEALED_KEY = 'laix4_overtime_pro_revealed';

    /* ================= PRO 模式狀態、Toast、音效與彩蛋初始化 ================= */
    function isProMode() {
        return document.body.classList.contains('pro-mode');
    }

    let proToastTimer = null;
    function showProToast(message, isProHighlight = false) {
        const toast = document.getElementById('proToast');
        if (!toast) return;

        toast.textContent = message;
        toast.classList.toggle('pro-active', isProHighlight);
        toast.classList.remove('show');

        // 強制重繪，讓連續切換時動畫也能重新播放
        void toast.offsetWidth;
        toast.classList.add('show');

        clearTimeout(proToastTimer);
        proToastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    }

    let proAudioCtx = null;
    function playProSound(type) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!proAudioCtx) proAudioCtx = new AudioCtx();
            if (proAudioCtx.state === 'suspended') proAudioCtx.resume().catch(() => {});

            const now = proAudioCtx.currentTime;
            const patterns = {
                // 彩蛋解鎖：輕快上行三音 (C6 -> E6 -> G6)
                unlock: [
                    { freq: 1046.5, start: 0.00, dur: 0.14, gain: 0.12, wave: 'sine' },
                    { freq: 1318.5, start: 0.07, dur: 0.16, gain: 0.12, wave: 'sine' },
                    { freq: 1568.0, start: 0.14, dur: 0.28, gain: 0.14, wave: 'triangle' }
                ],
                // 隱藏開關：柔和下行兩音 (E5 -> C5)
                hide: [
                    { freq: 659.25, start: 0.00, dur: 0.11, gain: 0.10, wave: 'sine' },
                    { freq: 523.25, start: 0.07, dur: 0.18, gain: 0.10, wave: 'sine' }
                ],
                // 開啟 PRO 完整版：清亮升級三音 (A5 -> C#6 -> E6)
                on: [
                    { freq: 880.0,  start: 0.00, dur: 0.12, gain: 0.11, wave: 'triangle' },
                    { freq: 1108.7, start: 0.06, dur: 0.15, gain: 0.12, wave: 'triangle' },
                    { freq: 1318.5, start: 0.12, dur: 0.30, gain: 0.14, wave: 'sine' }
                ],
                // 切回精簡版：輕柔下行兩音 (G5 -> D5)
                off: [
                    { freq: 783.99, start: 0.00, dur: 0.11, gain: 0.10, wave: 'sine' },
                    { freq: 587.33, start: 0.07, dur: 0.20, gain: 0.09, wave: 'sine' }
                ]
            };

            const notes = patterns[type];
            if (!notes) return;

            notes.forEach(n => {
                const osc = proAudioCtx.createOscillator();
                const gainNode = proAudioCtx.createGain();

                osc.type = n.wave;
                osc.frequency.setValueAtTime(n.freq, now + n.start);

                // 柔和起音與指數淡出，避免破音或爆音
                gainNode.gain.setValueAtTime(0.0001, now + n.start);
                gainNode.gain.linearRampToValueAtTime(n.gain, now + n.start + 0.012);
                gainNode.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

                osc.connect(gainNode).connect(proAudioCtx.destination);
                osc.start(now + n.start);
                osc.stop(now + n.start + n.dur + 0.02);
            });
        } catch (e) {
            // 靜默容錯，不影響正常切換
        }
    }

    function initProModeEasterEgg() {
        const triggerEl = document.getElementById('laix4Trigger');
        const switchBox = document.getElementById('proSwitchBox');
        const proToggle = document.getElementById('proModeToggle');
        if (!triggerEl || !switchBox || !proToggle) return;

        function applyProMode(isPro, shouldRecalculate = true) {
            document.body.classList.toggle('pro-mode', isPro);
            proToggle.checked = isPro;
            safeLocalStorageSet(PRO_STORAGE_KEY, isPro ? '1' : '0');

            if (shouldRecalculate) {
                syncQuickAddUI();
                updateUI();
            }
        }

        // 還原 PRO 模式啟用狀態；此狀態不再影響開關本身的顯示／隱藏。
        const savedPro = localStorage.getItem(PRO_STORAGE_KEY) === '1';
        applyProMode(savedPro, false);
        applyDarkMode(localStorage.getItem(DARK_STORAGE_KEY) === '1');

        // 獨立還原 PRO 開關顯示狀態；預設隱藏，重整後維持上次設定。
        const savedRevealed = localStorage.getItem(PRO_REVEALED_KEY) === '1';
        switchBox.classList.toggle('revealed', savedRevealed);

        function setSwitchRevealed(isRevealed) {
            switchBox.classList.toggle('revealed', isRevealed);
            safeLocalStorageSet(PRO_REVEALED_KEY, isRevealed ? '1' : '0');
        }

        // 彩蛋：0.8 秒內連點 3 下 Designed by laix4 顯示／收合 PRO 開關
        let tapCount = 0;
        let tapTimer = null;

        // 長按 1 秒解鎖；按住期間由 .is-pressing 顯示 CSS 進度填充。
        let pressTimer = null;
        let longPressTriggered = false;
        const pressDuration = 1000;

        function clearPressState() {
            clearTimeout(pressTimer);
            triggerEl.classList.remove('is-pressing');
        }

        triggerEl.addEventListener('pointerdown', (event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            longPressTriggered = false;
            clearPressState();
            triggerEl.classList.add('is-pressing');
            pressTimer = setTimeout(() => {
                longPressTriggered = true;
                triggerEl.classList.remove('is-pressing');
                tapCount = 0;
                clearTimeout(tapTimer);
                const isRevealed = !switchBox.classList.contains('revealed');
                setSwitchRevealed(isRevealed);
                if (navigator.vibrate) navigator.vibrate(35);
                playProSound(isRevealed ? 'unlock' : 'hide');
                showProToast(
                    isRevealed ? t('pro_toast_unlocked') : t('pro_toast_hidden'),
                    isRevealed
                );
            }, pressDuration);
        });

        ['pointerup', 'pointerleave', 'pointercancel'].forEach((eventName) => {
            triggerEl.addEventListener(eventName, clearPressState);
        });

        triggerEl.addEventListener('click', (event) => {
            // 長按完成後瀏覽器可能補送 click，避免重複切換或計入連點。
            if (longPressTriggered) {
                longPressTriggered = false;
                event.preventDefault();
                return;
            }

            tapCount += 1;
            clearTimeout(tapTimer);

            if (tapCount >= 3) {
                tapCount = 0;
                const isRevealed = !switchBox.classList.contains('revealed');
                setSwitchRevealed(isRevealed);
                if (navigator.vibrate) navigator.vibrate(25);
                playProSound(isRevealed ? 'unlock' : 'hide');
                showProToast(
                    isRevealed ? t('pro_toast_unlocked') : t('pro_toast_hidden'),
                    isRevealed
                );
            } else {
                tapTimer = setTimeout(() => {
                    tapCount = 0;
                }, 800);
            }
        });

        proToggle.addEventListener('change', (e) => {
            const isPro = e.target.checked;
            applyProMode(isPro, true);
            playProSound(isPro ? 'on' : 'off');
            showProToast(
                isPro ? t('pro_toast_on') : t('pro_toast_off'),
                isPro
            );
        });
    }
