import { expect, test } from '@playwright/test';

const baseSeed = {
  settings: {
    appTitle: '💰 薪資與加班費結算系統',
    rate_wd1: 1.34,
    rate_wd2: 1.67,
    rate_rst1: 2,
    rate_rst2: 2,
    rate_rst3: 2.67,
    rate_hol: 2,
    quickAddEnabled: true,
    quickAddLabel: '快速加班'
  },
  monthlyConfigs: {
    '2026-12': {
      cycleStart: 26,
      cycleEnd: 25,
      baseSalary: 48000,
      isNightShiftMode: false,
      nightShiftAllowance: 300,
      shiftType: 'A',
      customDays: {},
      allowances: [],
      deductions: [
        { name: '勞保費', amount: 0, isDefault: true },
        { name: '健保費', amount: 0, isDefault: true },
        { name: '眷保費', amount: 0, isDefault: true },
        { name: '餐費扣抵', amount: 0, isDefault: true }
      ]
    }
  },
  records: [],
  incentiveConfig: {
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
  }
};

async function seed(page, { pro = false, data = baseSeed } = {}) {
  await page.addInitScript(({ seedData, enablePro }) => {
    if (sessionStorage.getItem('overtime-test-seeded')) return;
    sessionStorage.setItem('overtime-test-seeded', '1');
    localStorage.setItem('salaryApp_DynamicMonth_Data', JSON.stringify(seedData));
    localStorage.setItem('salaryAppLang', 'zh');
    localStorage.setItem('laix4_overtime_pro_mode', enablePro ? '1' : '0');
    localStorage.setItem('laix4_overtime_pro_revealed', enablePro ? '1' : '0');
    localStorage.setItem('laix4_overtime_dark_mode', enablePro ? '1' : '0');
  }, { seedData: data, enablePro: pro });
}

async function chooseDecember(page) {
  await page.locator('#filterMonth').selectOption('2026-12');
}

async function setRecordDate(page, value) {
  await page.locator('#recordDate').fill(value);
  await page.locator('#recordDate').evaluate((element) => {
    element.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

test('loads split assets without inline handlers or console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await seed(page);
  await page.goto('/');

  await expect(page.locator('#calendarView .calendar-cell[data-date]')).not.toHaveCount(0);
  await expect(page.locator('[onclick], [oninput], [onchange]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('adds overtime, updates the dashboard, and persists after reload', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await chooseDecember(page);
  await setRecordDate(page, '2026-12-01');
  await page.locator('#recordHours').fill('2.5');
  await page.locator('#btnAddRecord').click();

  await expect(page.locator('#dashOT')).toHaveText('+$ 703');
  await expect(page.locator('#recordTableBody tr')).toHaveCount(1);

  await page.reload();
  await chooseDecember(page);
  await expect(page.locator('#dashOT')).toHaveText('+$ 703');
  await expect(page.locator('#recordTableBody tr')).toHaveCount(1);
});

test('language switch preserves typed hours', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await page.locator('#recordHours').fill('3.5');
  await page.locator('#btnToggleLang').click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
  await expect(page.locator('#recordHours')).toHaveValue('3.5');
});

test('2026-12-25 is not automatically a national holiday for this company', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await chooseDecember(page);
  await setRecordDate(page, '2026-12-25');

  await expect(page.locator('#recordSubType')).toHaveValue('工作日');
  await expect(
    page.locator('#calendarView .calendar-cell[data-date="2026-12-25"] .dt-national')
  ).toHaveCount(0);
});

test('collapsible sections work from the keyboard', async ({ page }) => {
  await seed(page);
  await page.goto('/');

  const header = page.locator('[data-action="toggle-section"][data-toggle-content="sec1-content"]');
  await header.focus();
  await page.keyboard.press('Enter');

  await expect(page.locator('#sec1-content')).toBeVisible();
  await expect(header).toHaveAttribute('aria-expanded', 'true');
});

test('imported allowance names render as text, not HTML', async ({ page }) => {
  await seed(page);
  page.on('dialog', async (dialog) => dialog.accept());
  await page.goto('/');

  const payload = '"><svg onload="window.__xss = true">';
  const backup = structuredClone(baseSeed);
  backup.monthlyConfigs['2026-12'].allowances = [{ name: payload, amount: 1000 }];

  await Promise.all([
    page.waitForNavigation(),
    page.locator('#importFileInput').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup))
    })
  ]);
  await chooseDecember(page);

  const allowanceName = await page.locator('#allowanceList input[type="text"]').first().inputValue();
  expect(allowanceName).toBe(payload);
  await expect(page.locator('svg[onload]')).toHaveCount(0);
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
});

test('PRO and dark mode restore and toggle', async ({ page }) => {
  await seed(page, { pro: true });
  await page.goto('/');

  await expect(page.locator('body')).toHaveClass(/pro-mode/);
  await expect(page.locator('body')).toHaveClass(/dark-mode/);
  await expect(page.locator('#incentiveBonusSection')).toBeVisible();
  await expect(page.locator('#trendChartSection')).toBeVisible();

  await page.locator('#btnDarkMode').click();
  await expect(page.locator('body')).not.toHaveClass(/dark-mode/);
});

test('mobile layout does not overflow horizontally', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page);
  await page.goto('/');

  await expect(page.locator('#calendarView')).toBeVisible();
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth + 1);
});

test('deleted record can be restored from the undo toast', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await chooseDecember(page);
  await setRecordDate(page, '2026-12-01');
  await page.locator('#recordHours').fill('2.5');
  await page.locator('#btnAddRecord').click();
  await expect(page.locator('#recordTableBody tr')).toHaveCount(1);

  await page.locator('#recordTableBody .btn-small-del').click();
  await expect(page.locator('#recordTableBody tr')).toHaveCount(0);
  await expect(page.locator('#undoToast')).toBeVisible();

  await page.locator('#btnUndoDelete').click();
  await expect(page.locator('#recordTableBody tr')).toHaveCount(1);
  await expect(page.locator('#dashOT')).toHaveText('+$ 703');
});

test('warns when viewing a year beyond holiday data coverage', async ({ page }) => {
  const data = structuredClone(baseSeed);
  data.monthlyConfigs['2028-01'] = structuredClone(data.monthlyConfigs['2026-12']);
  await seed(page, { data });
  await page.goto('/');
  await page.locator('#filterMonth').selectOption('2028-01');

  await expect(page.locator('#holidayCoverageWarning')).toBeVisible();
  await expect(page.locator('#holidayCoverageWarning')).toContainText('2027');
});

test('complete backup restores avatar and quick sound without storing media in localStorage', async ({ page }) => {
  await seed(page);
  page.on('dialog', async (dialog) => dialog.accept());
  await page.goto('/');

  const backup = structuredClone(baseSeed);
  backup.version = 2;
  backup.media = {
    avatar: {
      dataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=',
      type: 'image/png',
      transform: { x: 0, y: 0, scale: 1 }
    },
    quickSound: {
      dataUrl: 'data:audio/mpeg;base64,SUQzAwAAAAAA',
      name: 'ding.mp3'
    }
  };

  await Promise.all([
    page.waitForNavigation(),
    page.locator('#importFileInput').setInputFiles({
      name: 'complete-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup))
    })
  ]);

  await expect(page.locator('#quickSoundStatus')).toHaveText('ding.mp3');
  await expect(page.locator('#avatarImg')).toHaveAttribute('src', /^blob:/);
  const stored = await page.evaluate(() => localStorage.getItem('salaryApp_DynamicMonth_Data'));
  expect(stored).not.toContain('data:image');
  expect(stored).not.toContain('data:audio');
});

test('dark theme uses distinct layered surfaces', async ({ page }) => {
  await seed(page, { pro: true });
  await page.goto('/');

  const surfaces = await page.evaluate(() => {
    const background = (selector) => getComputedStyle(document.querySelector(selector)).backgroundColor;
    return {
      body: getComputedStyle(document.body).backgroundColor,
      container: background('.container'),
      section: background('.filter-box'),
      card: background('.card'),
      nested: background('.main-type-switch-bar'),
      input: background('#baseSalary'),
      colorScheme: getComputedStyle(document.body).colorScheme
    };
  });

  expect(new Set(Object.values(surfaces).slice(0, 6)).size).toBeGreaterThanOrEqual(5);
  expect(surfaces.input).not.toBe(surfaces.card);
  expect(surfaces.colorScheme).toBe('dark');
  await expect(page.locator('#btnDarkMode')).toHaveAttribute('aria-pressed', 'true');
});

test('soft calendar switches between week and month and summarizes the selected day', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await chooseDecember(page);
  await setRecordDate(page, '2026-12-23');
  await page.locator('#recordHours').fill('2.5');
  await page.locator('#btnAddRecord').click();

  await expect(page.locator('#calendarFocusDay')).toHaveText('23');
  await expect(page.locator('#calendarFocusWeekday')).toHaveText('星期三');
  await expect(page.locator('#calendarDaySummary')).toContainText('加班 工作日 2.5h');

  await page.locator('#btnCalendarWeek').click();
  await expect(page.locator('#btnCalendarWeek')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#calendarView .calendar-cell[data-date]')).toHaveCount(7);
  await expect(page.locator('#calendarView')).toHaveAttribute('data-view-mode', 'week');

  await page.locator('#calendarView .calendar-cell[data-date="2026-12-25"]').click();
  await expect(page.locator('#calendarFocusDay')).toHaveText('25');
  await expect(page.locator('#calendarDaySummary')).toContainText('尚無紀錄');
  await expect(page.locator('#recordSubType')).toHaveValue('工作日');

  await page.locator('#btnCalendarMonth').click();
  await expect(page.locator('#btnCalendarMonth')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#calendarView')).toHaveAttribute('data-view-mode', 'month');
  expect(await page.locator('#calendarView .calendar-cell[data-date]').count()).toBeGreaterThan(7);

  await page.locator('#btnCalendarAdd').click();
  await expect(page.locator('#recordHours')).toBeFocused();
});

test('whole interface uses soft raised cards and inset controls', async ({ page }) => {
  await seed(page);
  await page.goto('/');

  const styles = await page.evaluate(() => {
    const style = (selector) => getComputedStyle(document.querySelector(selector));
    return {
      containerRadius: style('.container').borderRadius,
      cardRadius: style('.card').borderRadius,
      cardShadow: style('.card').boxShadow,
      inputRadius: style('#recordHours').borderRadius,
      inputShadow: style('#recordHours').boxShadow,
      dashboardRadius: style('.summary-dashboard').borderRadius,
      submitRadius: style('#btnAddRecord').borderRadius,
      tableRadius: style('.table-scroll').borderRadius
    };
  });

  expect(styles.containerRadius).toBe('36px');
  expect(styles.cardRadius).toBe('28px');
  expect(styles.cardShadow).not.toBe('none');
  expect(styles.inputRadius).toBe('16px');
  expect(styles.inputShadow).toContain('inset');
  expect(styles.dashboardRadius).toBe('28px');
  expect(styles.submitRadius).toBe('999px');
  expect(styles.tableRadius).toBe('22px');
});

test('switch shadow stays tighter than input and card shadows', async ({ page }) => {
  await seed(page);
  await page.goto('/');

  const shadows = await page.evaluate(() => {
    const shadow = (selector) => getComputedStyle(document.querySelector(selector)).boxShadow;
    const maxBlur = (value) => Math.max(...[...value.matchAll(/(-?\d+(?:\.\d+)?)px/g)].map((match) => Number(match[1])));
    return {
      switchBlur: maxBlur(shadow('.switch-slider')),
      inputBlur: maxBlur(shadow('#recordHours')),
      cardBlur: maxBlur(shadow('.card')),
      containerBlur: maxBlur(shadow('.container'))
    };
  });

  expect(shadows.switchBlur).toBeLessThan(shadows.inputBlur);
  expect(shadows.inputBlur).toBeLessThan(shadows.cardBlur);
  expect(shadows.cardBlur).toBeLessThanOrEqual(shadows.containerBlur);
});

test('PRO badge is visible, trend pill is raised, and final amount has no extra frame', async ({ page }) => {
  await seed(page, { pro: true });
  await page.goto('/');

  const styles = await page.evaluate(() => {
    const badge = getComputedStyle(document.querySelector('.designer-tag'), '::after');
    const trend = getComputedStyle(document.querySelector('.trend-indicator-sub'));
    const item = getComputedStyle(document.querySelector('.dashboard-item:not(.final)'));
    const final = getComputedStyle(document.querySelector('.dashboard-item.final'));
    return {
      badgeBackground: badge.backgroundImage,
      badgeColor: badge.color,
      trendShadow: trend.boxShadow,
      finalBorderColor: final.borderTopColor,
      itemShadow: item.boxShadow,
      finalShadow: final.boxShadow
    };
  });

  expect(styles.badgeBackground).toContain('linear-gradient');
  expect(styles.badgeColor).toBe('rgb(255, 255, 255)');
  expect(styles.trendShadow).not.toContain('inset 2px 2px 5px');
  expect(styles.finalBorderColor).toBe('rgba(0, 0, 0, 0)');
  expect(styles.finalShadow).toBe(styles.itemShadow);
});


test('cumulative salary overview expands, filters, tracks goal, and switches month', async ({ page }) => {
  await seed(page, { pro: true });
  await page.goto('/');
  await page.locator('#filterMonth').selectOption('2026-12');

  await expect(page.locator('#cumulHeader')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#cumulPreviewVal')).not.toHaveText('$0');
  await page.locator('#cumulHeader').click();
  await expect(page.locator('#cumulHeader')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#cumulMonthCount')).toContainText('個月');
  await expect(page.locator('#cumulMonthList .cumul-list-row').first()).toBeVisible();

  await page.locator('[data-preset="3m"]').click();
  await expect(page.locator('[data-preset="3m"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#cumulRangeTag')).toHaveText('近 3 個月');

  await page.locator('#cumulGoalInput').fill('100000');
  await expect(page.locator('#cumulGoalInput')).toHaveValue('100,000');
  await expect(page.locator('#cumulLeaveHours')).toContainText('固定 $');
  await expect(page.locator('#cumulLeaveHours')).toContainText('請假 $');
  await expect(page.locator('#cumulGoalPct')).not.toHaveText('');
  await expect(page.locator('#cumulProgressTrack')).toBeVisible();

  const rowMonth = await page.locator('#cumulMonthList .cumul-list-row').first().getAttribute('data-ym');
  await page.locator('#cumulMonthList .cumul-list-row').first().click();
  await expect(page.locator('#filterMonth')).toHaveValue(rowMonth);
});
