# 薪資與加班費結算系統（第三階段優化版 v3.1）

這是從第二階段拆分版繼續優化出的版本。薪資、加班、請假、夜班與激勵獎金公式沒有改變，畫面與 PRO 功能也保留。

公司不照 9/28 教師節、10/25 光復節、12/25 行憲紀念日放假，因此這三天**沒有**加入國定假日清單；需要時仍用月曆的調休編輯模式手動調整。

## v3.1 深色模式優化

- 深色模式改為五層表面階梯：頁面、主容器、主要區塊、卡片、巢狀面板逐層變亮，不再只是把背景換成深色。
- 輸入框改成凹陷面，搭配較強邊框、內陰影與清楚的 focus 光環，和卡片背景分開。
- 文字分成強、一般、次要、弱化四級；標題、標籤、金額、說明不再全部同一個亮度。
- 儀表板使用獨立深紫漸層，最終實領金額再用主色漸層突出；月曆、明細表、獎金、趨勢圖、頭像選單與彈窗也各自有對應層級。
- 主要文字在各層表面上的對比皆至少 4.5:1，並有自動化測試檢查表面亮度順序與對比。

## 第三階段新增

- **刪除復原**：刪除單筆紀錄或用快速鍵刪除當日加班後，畫面下方會出現 8 秒的「復原」提示，誤觸可以救回。
- **完整備份**：匯出 JSON 現在包含個人頭像（圖片／短影片與位置縮放）和自訂快速鍵音效；匯入時會驗證媒體類型與大小，再還原到 IndexedDB。媒體不會寫進 `localStorage`，避免佔用薪資資料空間。
- **國定假日資料提醒**：目前清單到 2027 年；查看 2028 年以後月份時，月曆上方會提醒國定假日不會自動判定，請手動設定。
- **JavaScript 再拆分**：原本 3,085 行的 `app.js` 拆成 7 個依序載入的模組檔，方便維護與定位問題。

## 檔案結構

```text
overtime-app/
├── index.html                  # 畫面結構、CSP、載入 CSS/JS
├── styles.css                  # 全部樣式
├── js/
│   ├── i18n.js                 # 中文／越南文字典與目前語言
│   ├── core.js                 # 日期、安全驗證、備份正規化、快取、PRO 基礎
│   ├── app-ui.js               # 事件、儲存、薪資統計、月曆、紀錄介面
│   ├── incentive.js            # 加班激勵獎金引擎與渲染
│   ├── avatar.js               # 個人頭像與 IndexedDB
│   ├── quick-sound.js          # 快速鍵音效與 IndexedDB
│   └── main.js                 # 初始化入口，必須最後載入
├── package.json                # 測試指令
├── playwright.config.mjs       # 瀏覽器測試設定
└── tests/
    ├── unit/app.test.mjs       # Node 單元與靜態測試
    └── e2e/app.spec.mjs        # Playwright 瀏覽器測試
```

`js/*.js` 是依序載入的 classic script 模組，共用同一全域範圍；`index.html` 裡的載入順序不能任意調換，`js/main.js` 必須最後。

## 既有安全與拆分設計

- `index.html` 不包含 `<style>`、inline script 或 `onclick`／`oninput`／`onchange`。
- 靜態事件以 `data-action`、`data-change`、`data-input` 集中綁定。
- Content Security Policy 使用 `script-src 'self'`，只允許載入同來源的 JavaScript；inline script 會被瀏覽器阻擋。
- 舊版面仍有 inline `style="..."`，因此 CSP 以 `style-src-attr 'unsafe-inline'` 明確允許樣式屬性；外部樣式表仍限制為同來源。
- 匯入備份會驗證月份、紀錄、設定、激勵獎金規則與媒體 data URL；津貼、扣款與明細名稱以文字渲染，不會被當 HTML 執行。

## 如何開啟

建議用本機伺服器或原本的網站空間開啟，不要直接雙擊 `index.html`。拆分版需要同目錄的 `styles.css` 與 `js/` 資料夾，而 `file://` 下的 CSP、`localStorage` 與 IndexedDB 行為也可能和網站不同。

在本目錄執行：

```bash
npm run serve
```

然後開啟 <http://127.0.0.1:4173>。

部署時請把 `index.html`、`styles.css` 與整個 `js/` 資料夾放在同一個目錄。`tests/`、`package.json` 與 Playwright 設定不需要部署到正式網站。

## 資料保存與搬移

- 儲存 key 與前兩階段相同。
- 若新版和原版位於**相同網址來源**，可沿用既有 `localStorage` 與 IndexedDB 資料。
- 若換網域、換本機伺服器連接埠，或從單檔改成本機伺服器，瀏覽器會視為不同儲存空間。請先從原版匯出 JSON，再到新版匯入。
- 第三階段匯出的完整備份包含頭像與自訂快速鍵音效；舊版備份仍可匯入，只是沒有媒體可還原，現有頭像與音效會保留。
- 完整備份可能因頭像影片而變大；匯入上限為 35MB，頭像上限 15MB、音效上限 5MB。

## 測試

### 已執行：單元與靜態測試

```bash
npm test
```

目前 12 項全部通過，涵蓋：

- HTML／CSS／JS 拆分、模組載入順序，沒有 inline script、style 或 handler。
- CSP 只允許同來源 script。
- HTML ID 無重複，所有 `data-action`／`data-change`／`data-input` 都有對應綁定。
- 本地日期與時區、短月份計薪週期。
- 公司不照三個新增假日的規則與國定假日資料年份。
- 惡意或格式錯誤備份的正規化。
- 代表性的平日加班、休假日加班與病假扣薪金額。
- 刪除紀錄後復原。
- 完整備份的媒體類型、大小與頭像位置驗證。
- 深色模式五層表面的亮度順序與文字對比。

### 瀏覽器測試

第一次執行前安裝 Playwright 與 Chromium：

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Playwright 設定會自動啟動 `http://127.0.0.1:4173` 本機伺服器。12 項測試涵蓋：

- 頁面載入、月曆顯示、無 inline handler、無 console error。
- 新增加班、儀表板金額與重新整理後資料保存。
- 切換語言保留已輸入時數。
- 2026-12-25 不自動判定為國定假日。
- 折疊區塊鍵盤操作。
- 匯入含 HTML payload 的津貼名稱時只顯示文字、不執行。
- PRO 與深色主題還原及切換。
- 手機寬度不水平溢位。
- 刪除紀錄後從復原提示救回。
- 查看 2028 年月份時顯示國定假日資料提醒。
- 完整備份還原頭像與快速鍵音效，且媒體不寫入 `localStorage`。
- 深色模式各層表面顏色不同，輸入框和卡片可區分。

第二階段的 7 項核心流程曾以 jsdom 模擬瀏覽器環境實際跑過並通過；第三階段新增的 Playwright 測試已通過語法檢查，但尚未在真實 Chromium 執行。

## 後續可再優化的部分

- 把 inline `style="..."` 全面改成 CSS class，進一步收緊 CSP。
- 把 classic script 模組改成 ES modules，明確宣告 import／export。
- 自訂計薪週期與紀錄歸屬月份完全連動（會改變現有歸屬規則，需要先確認）。
- PWA 離線使用（適合部署在網站時再評估）。
