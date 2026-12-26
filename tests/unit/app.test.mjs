import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const html = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(appDir, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');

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
  setState: (nextRecords, nextConfigs) => {
    records = nextRecords;
    monthlyConfigs = nextConfigs;
    invalidateConfigCache();
    invalidateRatesCache();
  }
};`, context, { filename: 'app.js' });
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
  assert.match(html, /<script src="\.\/app\.js" defer><\/script>/);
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

test('HTML IDs are unique and every declarative event is bound in app.js', () => {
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
