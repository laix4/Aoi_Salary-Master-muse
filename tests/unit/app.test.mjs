import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const html = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(appDir, 'styles.css'), 'utf8');
const scriptFiles = [
  'js/i18n.js', 'js/core.js', 'js/app-ui.js', 'js/cumulative.js', 'js/incentive.js',
  'js/avatar.js', 'js/quick-sound.js', 'js/main.js'
];
const js = scriptFiles
  .map((file) => fs.readFileSync(path.join(appDir, file), 'utf8'))
  .join('\n');

class ElementStub {
  constructor(tag = 'div', id = '') {
    this.tagName = String(tag).toUpperCase();
    this.id = id;
    this.children = [];
    this.style = {};
    this.dataset = {};
    this.classList = {
      add() {}, remove() {}, toggle() {}, contains() { return false; }
    };
    this.value = '';
    this.checked = false;
    this.textContent = '';
    this.innerHTML = '';
    this.placeholder = '';
  }
  addEventListener() {}
  appendChild(child) { this.children.push(child); return child; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  querySelectorAll() { return []; }
  querySelector() { return null; }
  closest() { return null; }
  setAttribute(name, value) { this[name] = value; }
  getAttribute() { return null; }
  removeAttribute() {}
  remove() {}
  click() {}
  pause() {}
  play() { return Promise.resolve(); }
}

function loadApp() {
  const elements = new Map();
  const defaults = {
    rate_wd1: '1.34', rate_wd2: '1.67', rate_rst1: '2', rate_rst2: '2',
    rate_rst3: '2.67', rate_hol: '2', filterMonth: '2026-12',
    recordDate: '2026-12-01', recordHours: '2.5', splitRecordHours: '2.5',
    cycleStart: '26', cycleEnd: '25', baseSalary: '48000',
    nightShiftAllowance: '300', shiftType: 'A'
  };
  const document = {
    readyState: 'loading',
    hidden: false,
    visibilityState: 'visible',
    activeElement: null,
    body: new ElementStub('body'),
    documentElement: new ElementStub('html'),
    getElementById(id) {
      if (!elements.has(id)) {
        const element = new ElementStub('div', id);
        if (Object.hasOwn(defaults, id)) element.value = defaults[id];
        elements.set(id, element);
      }
      return elements.get(id);
    },
    querySelector(selector) {
      return selector.includes('mainType') ? { value: '加班' } : null;
    },
    querySelectorAll() { return []; },
    createElement(tag) { return new ElementStub(tag); },
    createDocumentFragment() { return new ElementStub('fragment'); },
    createTextNode(text) { return { textContent: text }; },
    addEventListener() {}
  };
  const storage = new Map();
  const context = {
    console,
    document,
    navigator: {},
    location: { reload() {} },
    localStorage: {
      getItem: (key) => storage.has(key) ? storage.get(key) : null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key)
    },
    alert() {},
    confirm() { return true; },
    setTimeout,
    clearTimeout,
    Blob,
    URL,
    matchMedia: () => ({ matches: false }),
    addEventListener() {}
  };
  context.window = context;
  context.globalThis = context;
  context.self = context;
  vm.createContext(context);
  vm.runInContext(`${js}
;globalThis.__api = {
  parseLocalDate, formatLocalDate, getSalaryMonth, escapeHtml,
  normalizeBackupData, getMonthlyStats, getCycleRange,
  IncentiveBonusEngine, resolveDayType, taiwanNationalHolidaySet,
  sanitizeMediaBackup, HOLIDAY_DATA_THROUGH_YEAR, CumulativeSalaryModule,
  deleteRecord, undoDelete, getRecords: () => records,
  setState: (nextRecords, nextConfigs) => {
    records = nextRecords;
    monthlyConfigs = nextConfigs;
    invalidateConfigCache();
    invalidateRatesCache();
  }
};`, context, { filename: 'js-modules.js' });
  return context.__api;
}

const api = loadApp();
const decemberConfig = {
  '2026-12': {
    cycleStart: 26, cycleEnd: 25, baseSalary: 48000,
    isNightShiftMode: false, nightShiftAllowance: 300, shiftType: 'A',
    customDays: {}, allowances: [],
    deductions: [
      { name: '勞保費', amount: 0, isDefault: true },
      { name: '健保費', amount: 0, isDefault: true },
      { name: '眷保費', amount: 0, isDefault: true },
      { name: '餐費扣抵', amount: 0, isDefault: true }
    ]
  }
};

test('split files are linked and contain no inline script, style, or handlers', () => {
  assert.match(html, /<link rel="stylesheet" href="\.\/styles\.css">/);
  const loadedScripts = [...html.matchAll(/<script src="\.\/([^"]+)" defer><\/script>/g)]
    .map((match) => match[1]);
  assert.deepEqual(loadedScripts, scriptFiles);
  assert.doesNotMatch(html, /<style[\s>]/);
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/);
  assert.doesNotMatch(html, /\bon(?:click|input|change)=/);
  assert.ok(css.length > 50_000);
  assert.ok(js.length > 100_000);
});

test('CSP allows only same-origin scripts', () => {
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1] || '';
  assert.match(csp, /script-src 'self'(?:;|$)/);
  assert.doesNotMatch(csp, /script-src[^;]*unsafe-inline/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'self'/);
});

test('HTML IDs are unique and every declarative event is bound in the JS modules', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);

  for (const attribute of ['data-action', 'data-change', 'data-input']) {
    const values = new Set(
      [...html.matchAll(new RegExp(`${attribute}="([^"]+)"`, 'g'))].map((match) => match[1])
    );
    assert.ok(values.size > 0, `${attribute} should be used`);
    for (const value of values) {
      assert.ok(
        js.includes(`'${value}':`) || js.includes(`'${value}'`) || js.includes(`"${value}"`),
        `${attribute}="${value}" has no binding`
      );
    }
  }
});

test('local dates do not shift across time zones', () => {
  assert.equal(api.parseLocalDate('2026-01-04').getDay(), 0);
  assert.equal(api.formatLocalDate(api.parseLocalDate('2026-01-04')), '2026-01-04');
  assert.equal(api.parseLocalDate('2026-02-30'), null);
  assert.equal(api.getSalaryMonth('2026-12-26'), '2027-01');
  assert.equal(api.getSalaryMonth('2026-02-30'), '');
});

test('company holiday decision is preserved', () => {
  for (const date of ['2026-09-28', '2026-10-25', '2026-12-25']) {
    assert.equal(api.taiwanNationalHolidaySet.has(date), false, date);
  }
  api.setState([], decemberConfig);
  // 2026-12-25 is a Friday and shift A treats it as a workday unless the
  // user manually changes it in calendar edit mode.
  assert.equal(api.resolveDayType('2026-12-25', '2026-12'), 'workday');
});

test('backup normalization rejects executable or invalid record data', () => {
  assert.equal(
    api.escapeHtml('"><img src=x onerror=alert(1)>'),
    '&quot;&gt;&lt;img src=x onerror=alert(1)&gt;'
  );
  const normalized = api.normalizeBackupData({
    settings: { appTitle: 'x'.repeat(200), rate_wd1: -5 },
    monthlyConfigs: {
      '2026-12': {
        cycleStart: 99, cycleEnd: 0, baseSalary: '48000', shiftType: 'X',
        customDays: {
          '2026-12-01': 'typhoon',
          '2026-02-30': 'restday',
          '2026-12-02': 'evil'
        },
        allowances: [{ name: '"><svg onload=alert(1)>', amount: '1000' }],
        deductions: [{ name: '勞保費', amount: 100, isDefault: true }]
      },
      'bad-month': { baseSalary: 1 }
    },
    records: [
      { id: 1, date: '2026-12-01', mainType: '加班', subType: '工作日', hours: 2.5 },
      { id: 1, date: '2026-12-02', mainType: '請假', subType: '病假', hours: 8 },
      { id: 2, date: '2026-02-30', mainType: '加班', subType: '工作日', hours: 2 },
      { id: 3, date: '2026-12-03', mainType: '加班', subType: '<script>', hours: 2 },
      { id: 4, date: '2026-12-04', mainType: '加班', subType: '工作日', hours: 25 }
    ],
    incentiveConfig: { weekdayTiers: [null, { minHours: '40', amount: '1500' }] }
  });

  assert.equal(normalized.settings.appTitle.length, 100);
  assert.equal(normalized.settings.rate_wd1, 1.34);
  assert.equal(Object.keys(normalized.monthlyConfigs).join(','), '2026-12');
  assert.equal(normalized.monthlyConfigs['2026-12'].cycleStart, 31);
  assert.equal(normalized.monthlyConfigs['2026-12'].cycleEnd, 25);
  assert.equal(normalized.monthlyConfigs['2026-12'].shiftType, 'A');
  assert.equal(
    JSON.stringify(normalized.monthlyConfigs['2026-12'].customDays),
    JSON.stringify({ '2026-12-01': 'typhoon' })
  );
  assert.equal(normalized.records.length, 2);
  assert.notEqual(normalized.records[0].id, normalized.records[1].id);
  assert.equal(normalized.incentiveConfig.weekdayTiers.length, 3);
  assert.equal(api.normalizeBackupData({ monthlyConfigs: [] }), null);
  assert.equal(api.normalizeBackupData({ unknown: true }), null);
});

test('representative payroll formulas remain unchanged', () => {
  api.setState([
    { id: 1, date: '2026-12-01', salaryMonth: '2026-12', mainType: '加班', subType: '工作日', hours: 2.5 },
    { id: 2, date: '2026-12-05', salaryMonth: '2026-12', mainType: '加班', subType: '休假日', hours: 10.5 },
    { id: 3, date: '2026-12-02', salaryMonth: '2026-12', mainType: '請假', subType: '病假', hours: 8 }
  ], decemberConfig);

  const stats = api.getMonthlyStats('2026-12');
  assert.equal(stats.totalOTPay, 703 + 4535);
  assert.equal(stats.totalLeaveDeduct, 800);
  assert.equal(stats.salary, 52438);
  assert.equal(stats.otHours, 13);
  assert.equal(stats.weekdayOTHours, 2.5);
  assert.equal(stats.restdayOTHours, 10.5);
});

test('short-month cycle starts clamp instead of overflowing', () => {
  assert.equal(
    api.getCycleRange('2026-03', { cycleStart: 31, cycleEnd: 25 }).startStr,
    '2026-02-28'
  );
  assert.equal(
    api.getCycleRange('2026-12', { cycleStart: 10, cycleEnd: 9 }).startStr,
    '2026-11-10'
  );
  assert.equal(
    api.IncentiveBonusEngine.getCycleRange('2026-03', {
      startDay: 31, endDay: 25, startMonthOffset: -1
    }).startStr,
    '2026-02-28'
  );
});


test('deleted records can be restored with undo', () => {
  api.setState([
    { id: 1, date: '2026-12-01', salaryMonth: '2026-12', mainType: '加班', subType: '工作日', hours: 2.5 },
    { id: 2, date: '2026-12-02', salaryMonth: '2026-12', mainType: '請假', subType: '病假', hours: 8 }
  ], decemberConfig);

  api.deleteRecord(1);
  assert.deepEqual(api.getRecords().map((record) => record.id), [2]);

  api.undoDelete();
  assert.deepEqual(api.getRecords().map((record) => record.id), [1, 2]);
  assert.equal(api.getRecords()[0].hours, 2.5);
});

test('media backup validation accepts only bounded image/video/audio data URLs', () => {
  const media = api.sanitizeMediaBackup({
    avatar: {
      dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
      type: 'image/png',
      transform: { x: 999, y: -999, scale: 99 }
    },
    quickSound: {
      dataUrl: 'data:audio/mpeg;base64,SUQzAw==',
      name: 'ding.mp3'
    }
  });
  assert.equal(media.avatar.type, 'image/png');
  assert.deepEqual(
    { ...media.avatar.transform },
    { x: 150, y: -150, scale: 3 }
  );
  assert.equal(media.quickSound.name, 'ding.mp3');

  assert.equal(api.sanitizeMediaBackup({
    avatar: { dataUrl: 'data:text/html;base64,PHNjcmlwdD4=' },
    quickSound: { dataUrl: 'https://example.com/sound.mp3' }
  }), null);

  const normalized = api.normalizeBackupData({
    records: [],
    media: {
      avatar: { dataUrl: 'data:image/png;base64,iVBORw0KGgo=', type: 'image/png' }
    }
  });
  assert.ok(normalized.media.avatar);
});

test('holiday coverage year is derived from the holiday list', () => {
  assert.equal(api.HOLIDAY_DATA_THROUGH_YEAR, 2027);
  assert.match(html, /id="holidayCoverageWarning"/);
});

test('dark theme surfaces are layered and text contrast stays readable', () => {
  const darkBlock = css.match(/body\.pro-mode\.dark-mode \{([\s\S]*?)\n        \}/)?.[1] || '';
  const token = (name) => darkBlock.match(new RegExp(`${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
  const luminance = (hex) => {
    const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
      .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const contrast = (foreground, background) => {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };

  const surfaces = ['--bg-page', '--surface-0', '--surface-1', '--surface-2', '--surface-3']
    .map((name) => token(name));
  assert.ok(surfaces.every(Boolean));
  for (let i = 1; i < surfaces.length; i++) {
    assert.ok(
      luminance(surfaces[i]) > luminance(surfaces[i - 1]),
      `${surfaces[i]} should be lighter than ${surfaces[i - 1]}`
    );
  }

  const textTokens = ['--text-strong', '--text-color', '--text-secondary', '--text-muted'];
  for (const surface of surfaces.slice(1)) {
    for (const name of textTokens) {
      assert.ok(
        contrast(token(name), surface) >= 4.5,
        `${name} on ${surface} should meet 4.5:1 contrast`
      );
    }
  }
  assert.ok(contrast(token('--text-strong'), token('--surface-inset')) >= 7);
});

test('soft calendar provides week/month views, focus date, summary, and add shortcut', () => {
  for (const id of [
    'btnCalendarWeek', 'btnCalendarMonth', 'calendarFocusDay',
    'calendarFocusWeekday', 'calendarFocusMonth', 'calendarDaySummary',
    'btnCalendarAdd', 'dailyRecordCard'
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(js, /salaryAppCalendarView/);
  assert.match(js, /'calendar-week':/);
  assert.match(js, /'calendar-month':/);
  assert.match(js, /'calendar-add':/);
  assert.match(js, /calendar-dots/);
  assert.match(css, /\.calendar-card \{/);
  assert.match(css, /\.calendar-view-switch \{/);
  assert.match(css, /body\.pro-mode\.dark-mode \.calendar-card \{/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.calendar-view-enter/);
});

test('whole interface uses the soft raised/inset UI language', () => {
  for (const selector of [
    '.container', '.filter-box', '.incentive-card', '.card', '.section-card',
    '.summary-dashboard', '.dashboard-item.final', '.table-scroll',
    '.main-type-switch-bar .mt-side.active', '.btn-submit', '.avatar-circle'
  ]) {
    assert.ok(css.includes(selector), `${selector} should be styled`);
  }
  assert.match(css, /--soft-shadow-raised:/);
  assert.match(css, /--soft-shadow-inset:/);
  assert.match(css, /body\.pro-mode\.dark-mode \.section-card/);
  assert.match(html, /class="section-card table-card"/);
  assert.match(html, /class="pro-only section-card trend-card"/);
  assert.match(html, /class="salary-rate-summary"/);

  const token = (name) => css.match(new RegExp(`${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
  const luminance = (hex) => {
    const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
      .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const contrast = (foreground, background) => {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };
  for (const background of ['--soft-bg', '--soft-surface', '--soft-tray']) {
    assert.ok(contrast(token('--soft-text'), token(background)) >= 7);
    assert.ok(contrast(token('--soft-text-muted'), token(background)) >= 4.5);
  }
});

test('soft shadows are scaled to component size', () => {
  for (const token of [
    '--soft-shadow-xs', '--soft-shadow-sm', '--soft-shadow-md',
    '--soft-shadow-lg', '--soft-shadow-xl', '--soft-inset-xs',
    '--soft-inset-sm', '--soft-inset-md', '--soft-inset-lg'
  ]) {
    assert.match(css, new RegExp(`${token}:`));
  }
  assert.match(css, /\.switch-slider, \.pro-slider \{\s+box-shadow: var\(--soft-inset-xs\);/);
  assert.match(css, /\.container \{ box-shadow: var\(--soft-shadow-xl\); \}/);
  assert.match(css, /\.dashboard-item, \.dashboard-item\.final, \.avatar-circle \{\s+box-shadow: var\(--soft-shadow-md\);/);
});

test('PRO badge, trend pill, and final amount use consistent raised surfaces', () => {
  assert.match(css, /body\.pro-mode \.designer-tag::after \{[\s\S]*?background: linear-gradient\(135deg, #7a5cab/);
  assert.match(css, /\.trend-indicator-sub \{\s+border: 1px solid rgba\(255, 255, 255, 0\.88\);\s+box-shadow: var\(--soft-shadow-xs\);/);
  assert.match(css, /\.dashboard-item\.final \{\s+border: 1px solid transparent;\s+box-shadow: var\(--soft-shadow-md\);/);
  assert.match(css, /\.quick-sound-status \{\s+border: 1px solid rgba\(255, 255, 255, 0\.88\);[\s\S]*?box-shadow: var\(--soft-shadow-xs\);/);
  assert.match(css, /body\.pro-mode\.dark-mode \.zoom-row \{ color: var\(--text-secondary\); \}/);
  assert.match(css, /body\.pro-mode\.dark-mode \.calendar-card \.calendar-header \.is-weekend \{ color: #ffb08c; \}/);
});


test('cumulative salary overview is integrated and backup-safe', () => {
  for (const id of [
    'cumulCard', 'cumulHeader', 'cumulRangeTag', 'cumulPreviewVal',
    'cumulPresets', 'cumulStartMonth', 'cumulEndMonth', 'cumulTotalNet',
    'cumulGoalInput', 'cumulProgressBar', 'cumulTotalOtPay',
    'cumulTotalOtHours', 'cumulAvgNet', 'cumulTotalDeduct', 'cumulMonthList'
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.ok(html.indexOf('class="section-card table-card"') < html.indexOf('id="cumulCard"'));
  assert.ok(html.indexOf('id="cumulCard"') < html.indexOf('id="trendChartSection"'));
  assert.match(html, /<section class="cumul-card pro-only" id="cumulCard">/);
  assert.match(html, /NT\$[\s\S]*?id="cumulGoalInput"[^>]*inputmode="numeric"/);
  assert.doesNotMatch(css, /\.cumul-card::before/);
  assert.match(js, /salary_cumul_config_v1/);
  assert.match(js, /cumulConfig: CumulativeSalaryModule\.exportConfig\(\)/);
  assert.match(js, /CumulativeSalaryModule\.refresh\(\)/);
  assert.match(css, /\.cumul-card \{[\s\S]*?box-shadow: var\(--soft-shadow-lg\);/);
  assert.match(css, /body\.pro-mode\.dark-mode \.cumul-card \{/);
  assert.match(js, /fixedDeduction: stats\.fixedDeductions/);
  assert.match(js, /leaveDeduction: stats\.totalLeaveDeduct/);
  assert.match(js, /totalDeduct \+= row\.fixedDeduction \+ row\.leaveDeduction/);

  assert.deepEqual(
    JSON.parse(JSON.stringify(api.CumulativeSalaryModule.sanitizeConfig({
      preset: 'evil', startMonth: '2026-13', endMonth: '2026-12', goalAmount: -5
    }))),
    { preset: 'ytd', startMonth: '', endMonth: '2026-12', goalAmount: 0 }
  );
  const normalized = api.normalizeBackupData({
    records: [],
    cumulConfig: { preset: 'custom', startMonth: '2026-10', endMonth: '2026-12', goalAmount: 500000 }
  });
  assert.deepEqual(JSON.parse(JSON.stringify(normalized.cumulConfig)), {
    preset: 'custom', startMonth: '2026-10', endMonth: '2026-12', goalAmount: 500000
  });
  assert.equal(api.normalizeBackupData({ cumulConfig: [] }), null);
});
