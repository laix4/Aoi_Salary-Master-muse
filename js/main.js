/* js/main.js — 初始化入口。必須最後載入，確保所有模組都已定義。 */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp, { once: true });
    } else {
        queueMicrotask(initApp);
    }
