# 薪資與加班費結算系統（第二階段拆分版）

這是從 `index-optimized.html` 拆分出的版本。薪資、加班、請假、夜班與激勵獎金公式沒有改變，畫面與 PRO 功能也保留。

公司不照 9/28 教師節、10/25 光復節、12/25 行憲紀念日放假，因此這三天**沒有**加入國定假日清單；需要時仍用月曆的調休編輯模式手動調整。

## 檔案結構

```text
overtime-app/
├── index.html                  # 畫面結構、CSP、載入 CSS/JS
├── styles.css                  # 全部樣式
├── app.js                      # 全部行為與計算邏輯
├── package.json                # 測試指令
├── playwright.config.mjs       # 瀏覽器測試設定
└── tests/
    ├── unit/app.test.mjs       # Node 單元與靜態測試
    └── e2e/app.spec.mjs        # Playwright 瀏覽器測試
```

`app.js` 目前仍是一個檔案，內部依功能分段。這次先完成 HTML／CSS／JS 拆分與事件綁定整理，避免在同一步把計算、儲存、頭像、音效全部改成 ES modules 而增加回歸風險。

## 這次拆分做了什麼

- `index.html` 不再包含 `<style>`、inline script 或 `onclick`／`oninput`／`onchange`。
- 原本 65 個靜態 inline handler 改成 `data-action`、`data-change`、`data-input`，集中在 `app.js` 的 `initStaticEventBindings()` 綁定。
- 加入 Content Security Policy：`script-src 'self'`，只允許載入同來源的 `app.js`；inline script 會被瀏覽器阻擋。
- 舊版面仍有 inline `style="..."`，因此 CSP 以 `style-src-attr 'unsafe-inline'` 明確允許樣式屬性；外部樣式表仍限制為同來源。
- 常用按鈕與匯入欄位補上穩定 ID，方便自動化測試定位。
- 加班／請假切換文字支援鍵盤 Enter／空白鍵。

## 如何開啟

建議用本機伺服器或原本的網站空間開啟，不要直接雙擊 `index.html`。拆分版需要同目錄的 `styles.css` 與 `app.js`，而 `file://` 下的 CSP、`localStorage` 與 IndexedDB 行為也可能和網站不同。

在本目錄執行：

```bash
npm run serve
```

然後開啟 <http://127.0.0.1:4173>。

部署時請把 `index.html`、`styles.css`、`app.js` 放在同一個目錄。`tests/`、`package.json` 與 Playwright 設定不需要部署到正式網站。

## 資料保存與搬移

- 儲存 key 與第一階段優化版相同。
- 若拆分版和原版位於**相同網址來源**，可沿用既有 `localStorage` 資料。
- 若換網域、換本機伺服器連接埠，或從單檔改成本機伺服器，瀏覽器會視為不同儲存空間。請先從原版匯出 JSON，再到拆分版匯入。
- 頭像與自訂快速鍵音效存在 IndexedDB，不包含在 JSON 備份內；換來源時需要重新設定。

## 測試

### 已執行：單元與靜態測試

```bash
npm test
```

目前 8 項全部通過，涵蓋：

- HTML／CSS／JS 已拆分，沒有 inline script、style 或 handler。
- CSP 只允許同來源 script。
- HTML ID 無重複，所有 `data-action`／`data-change`／`data-input` 都有對應綁定。
- 本地日期與時區、短月份計薪週期。
- 公司不照三個新增假日的規則。
- 惡意或格式錯誤備份的正規化。
- 代表性的平日加班、休假日加班與病假扣薪金額。

### 瀏覽器測試

第一次執行前安裝 Playwright 與 Chromium：

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Playwright 設定會自動啟動 `http://127.0.0.1:4173` 本機伺服器。測試涵蓋：

- 頁面載入、月曆顯示、無 inline handler、無 console error。
- 新增加班、儀表板金額與重新整理後資料保存。
- 切換語言保留已輸入時數。
- 2026-12-25 不自動判定為國定假日。
- 折疊區塊鍵盤操作。
- 匯入含 HTML payload 的津貼名稱時只顯示文字、不執行。
- PRO 與深色主題還原及切換。
- 手機寬度不水平溢位。

製作這份拆分版的環境沒有安裝 Playwright Chromium，因此瀏覽器測試已寫好並通過語法檢查，但尚未在該環境實際執行；單元與靜態測試已實際執行通過。

## 後續可再拆的部分

若之後要繼續模組化，建議依序拆成：

1. `js/i18n.js`
2. `js/date-utils.js`
3. `js/storage.js`
4. `js/payroll.js`
5. `js/incentive.js`
6. `js/avatar.js`
7. `js/quick-sound.js`
8. `js/app.js`

每拆一個模組就跑一次單元與瀏覽器測試，避免一次搬移全部邏輯。
