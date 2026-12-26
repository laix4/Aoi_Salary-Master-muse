/* js/quick-sound.js — 快速鍵自訂音效與 IndexedDB。
   Classic script module: load order in index.html matters; payroll rules are unchanged. */
    /* =====================================================================
- 獨立模組：加班快速鍵音效 (內建收銀機音效 + 自訂 MP3 雙層持久化 + Web Audio 播放)
- ===================================================================== */
    const QuickSoundModule = (() => {
        const DB_NAME = 'SalaryApp_QuickSoundDB';
        const STORE_NAME = 'audio';
        const FALLBACK_KEY = 'salaryApp_QuickSound_Fallback';
        const MAX_SIZE_MB = 5;

        let audioCtx = null;
        let customDataUrl = '';
        let customAudioEl = null;
        let customBuffer = null;
        let customBufferPromise = null;
        let customName = '';

        function getAudioCtx() {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            if (!audioCtx) audioCtx = new AudioCtx();
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
            return audioCtx;
        }

        function openDB() {
            return new Promise((resolve, reject) => {
                if (!window.indexedDB) return reject(new Error('No IndexedDB'));
                const req = indexedDB.open(DB_NAME, 1);
                req.onupgradeneeded = (e) => e.target.result.createObjectStore(STORE_NAME);
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => reject(e.target.error);
            });
        }

        async function saveSound(record) {
            // 1. 優先存入 IndexedDB（純字串相容性最高）
            try {
                const db = await openDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readwrite');
                    tx.objectStore(STORE_NAME).put(record, 'quickAdd');
                    tx.oncomplete = () => { db.close(); resolve(); };
                    tx.onerror = () => { db.close(); reject(tx.error); };
                });
            } catch (e) {
                console.warn('IndexedDB save fallback:', e);
            }

            // 2. 同步備份至 localStorage（檔案小於 ~2MB 時，防止本機開啟 HTML 無法使用 IndexedDB）
            try {
                if (record.dataUrl && record.dataUrl.length < 2500000) {
                    safeLocalStorageSet(FALLBACK_KEY, JSON.stringify(record));
                } else {
                    localStorage.removeItem(FALLBACK_KEY);
                }
            } catch (e) {}
        }

        async function loadSound() {
            try {
                const db = await openDB();
                const res = await new Promise((resolve) => {
                    const tx = db.transaction(STORE_NAME, 'readonly');
                    const req = tx.objectStore(STORE_NAME).get('quickAdd');
                    req.onsuccess = () => { db.close(); resolve(req.result || null); };
                    req.onerror = () => { db.close(); resolve(null); };
                });
                if (res && res.dataUrl) return res;
            } catch (e) {}

            try {
                const fallback = localStorage.getItem(FALLBACK_KEY);
                if (fallback) {
                    const parsed = JSON.parse(fallback);
                    if (parsed && parsed.dataUrl) return parsed;
                }
            } catch (e) {}
            return null;
        }

        async function deleteSound() {
            localStorage.removeItem(FALLBACK_KEY);
            try {
                const db = await openDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readwrite');
                    tx.objectStore(STORE_NAME).delete('quickAdd');
                    tx.oncomplete = () => { db.close(); resolve(); };
                    tx.onerror = () => { db.close(); reject(tx.error); };
                });
            } catch (e) {}
        }

        function dataUrlToArrayBuffer(dataUrl) {
            const base64 = dataUrl.split(',')[1];
            const binary = atob(base64);
            const len = binary.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
            return bytes.buffer;
        }

        function refreshStatus() {
            const statusEl = document.getElementById('quickSoundStatus');
            const resetBtn = document.getElementById('btnResetQuickSound');
            if (statusEl) {
                statusEl.textContent = customName || t('quick_sound_default');
            }
            if (resetBtn) {
                resetBtn.classList.toggle('hidden', !customDataUrl);
            }
        }

        async function bindCustomAudio(record) {
            const dataUrl = typeof record?.dataUrl === 'string' ? record.dataUrl : '';
            if (!/^data:(?:audio\/|application\/octet-stream|;)/i.test(dataUrl)) {
                customDataUrl = '';
                customAudioEl = null;
                customBuffer = null;
                customBufferPromise = null;
                customName = '';
                refreshStatus();
                return;
            }

            customDataUrl = dataUrl;
            customName = sanitizeText(record.name, 100, '自訂音效');
            customBuffer = null;
            customBufferPromise = null;
            customAudioEl = new Audio(customDataUrl);
            customAudioEl.preload = 'auto';
            refreshStatus();
            // 不在頁面載入時建立 AudioContext；第一次播放時才解碼，
            // 避免瀏覽器自動播放政策警告，也減少初始載入工作。
        }

        function ensureCustomBuffer() {
            if (customBuffer || customBufferPromise || !customDataUrl) return customBufferPromise;
            const ctx = getAudioCtx();
            if (!ctx) return null;
            let audioData;
            try {
                audioData = dataUrlToArrayBuffer(customDataUrl);
            } catch (err) {
                return null;
            }
            customBufferPromise = ctx.decodeAudioData(audioData)
                .then((buffer) => { customBuffer = buffer; return buffer; })
                .catch(() => { customBuffer = null; return null; })
                .finally(() => { customBufferPromise = null; });
            return customBufferPromise;
        }

        // 內建合成：收銀機「喀鏘！」入帳音效
        function playDefaultChaChing() {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const now = ctx.currentTime;

            const noiseLen = Math.floor(ctx.sampleRate * 0.055);
            const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < noiseLen; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.35));
            }
            const noiseSrc = ctx.createBufferSource();
            noiseSrc.buffer = noiseBuf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1600, now);
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.35, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
            noiseSrc.connect(filter).connect(noiseGain).connect(ctx.destination);
            noiseSrc.start(now);

            const bellStart = now + 0.075;
            const partials = [
                { freq: 2093, gain: 0.22, dur: 0.85 },
                { freq: 2637, gain: 0.14, dur: 0.70 },
                { freq: 3136, gain: 0.12, dur: 0.65 },
                { freq: 4186, gain: 0.10, dur: 0.55 },
                { freq: 5420, gain: 0.06, dur: 0.40 }
            ];
            partials.forEach(p => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(p.freq, bellStart);
                g.gain.setValueAtTime(0.001, bellStart);
                g.gain.linearRampToValueAtTime(p.gain, bellStart + 0.008);
                g.gain.exponentialRampToValueAtTime(0.0008, bellStart + p.dur);
                osc.connect(g).connect(ctx.destination);
                osc.start(bellStart);
                osc.stop(bellStart + p.dur + 0.02);
            });
        }

        function play() {
            // 若已上傳自訂音檔，優先播放自訂音檔（不再誤退回內建音效）
            if (customDataUrl) {
                const ctx = getAudioCtx();
                if (ctx && customBuffer) {
                    try {
                        const src = ctx.createBufferSource();
                        src.buffer = customBuffer;
                        src.connect(ctx.destination);
                        src.start(0);
                        return;
                    } catch (e) {}
                }
                ensureCustomBuffer();
                if (customAudioEl) {
                    try {
                        customAudioEl.currentTime = 0;
                        customAudioEl.play().catch(() => {});
                        return;
                    } catch (e) {}
                }
                return;
            }
            playDefaultChaChing();
        }

        async function reset() {
            await deleteSound();
            await bindCustomAudio(null);
            playDefaultChaChing();
        }

        function readFileAsDataUrl(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsDataURL(file);
            });
        }

        window.addEventListener('DOMContentLoaded', async () => {
            const fileInput = document.getElementById('quickSoundInput');
            if (fileInput) {
                fileInput.addEventListener('change', async (e) => {
                    const file = e.target.files[0];
                    fileInput.value = '';
                    if (!file) return;
                    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
                        alert(t('quick_sound_size_err'));
                        return;
                    }
                    const isSupportedAudio = file.type.startsWith('audio/') ||
                        /\.(?:mp3|wav|m4a|ogg|aac)$/i.test(file.name);
                    if (!isSupportedAudio) {
                        alert(t('alert_format_err'));
                        return;
                    }
                    try {
                        const dataUrl = await readFileAsDataUrl(file);
                        const record = { dataUrl, name: file.name };
                        // 先綁定再存檔，確保當下立即可播放
                        await bindCustomAudio(record);
                        await saveSound(record);
                        play();
                    } catch (err) {
                        console.error('Sound upload failed:', err);
                        alert(t('alert_read_err'));
                    }
                });
            }

            try {
                const saved = await loadSound();
                if (saved) await bindCustomAudio(saved);
                else refreshStatus();
            } catch (e) {
                refreshStatus();
            }
        });

        async function exportBackup() {
            const record = await loadSound();
            return record?.dataUrl ? { dataUrl: record.dataUrl, name: record.name || '' } : null;
        }

        async function importBackup(backup) {
            const blob = dataUrlToBlob(backup.dataUrl);
            if (!/^audio\//.test(blob.type) || blob.size > MAX_SIZE_MB * 1024 * 1024) {
                throw new Error('Invalid quick sound backup');
            }
            const record = { dataUrl: backup.dataUrl, name: backup.name || 'custom-sound' };
            await saveSound(record);
            await bindCustomAudio(record);
        }

        return { play, reset, refreshStatus, clearAll: deleteSound, exportBackup, importBackup };
    })();
