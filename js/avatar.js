/* js/avatar.js — 個人頭像圖片／短影片與 IndexedDB。
   Classic script module: load order in index.html matters; payroll rules are unchanged. */
    /* =====================================================================
- 獨立模組：個人頭像 (100x100 圖片/短影片 + 拖曳縮放 + IndexedDB 持久化)
- ===================================================================== */
    const ProfileAvatarModule = (() => {
        const DB_NAME = 'SalaryApp_UserProfileDB';
        const STORE_NAME = 'media';
        const MAX_SIZE_MB = 15;

        const profileWidget = document.getElementById('profileWidget');
        const avatarTrigger = document.getElementById('avatarTrigger');
        const avatarDefault = document.getElementById('avatarDefault');
        const avatarImg = document.getElementById('avatarImg');
        const avatarVideo = document.getElementById('avatarVideo');
        const avatarInput = document.getElementById('avatarInput');
        const userNameInput = document.getElementById('userNameInput');
        const avatarMenu = document.getElementById('avatarMenu');

        const cropModal = document.getElementById('cropModal');
        const cropStage = document.getElementById('cropStage');
        const cropImg = document.getElementById('cropImg');
        const cropVideo = document.getElementById('cropVideo');
        const zoomSlider = document.getElementById('zoomSlider');

        let currentRecord = null;
        let currentObjectUrl = null;
        let draftTransform = { x: 0, y: 0, scale: 1 };
        let pendingFile = null;
        let pendingFileType = '';
        let previewUrl = null;

        function openDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(DB_NAME, 1);
                req.onupgradeneeded = (e) => e.target.result.createObjectStore(STORE_NAME);
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => reject(e.target.error);
            });
        }

        async function saveProfileMedia(record) {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                tx.objectStore(STORE_NAME).put(record, 'avatar');
                tx.oncomplete = () => { db.close(); resolve(); };
                tx.onerror = () => { db.close(); reject(tx.error); };
            });
        }

        async function loadProfileMedia() {
            const db = await openDB();
            return new Promise((resolve) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const req = tx.objectStore(STORE_NAME).get('avatar');
                req.onsuccess = () => { db.close(); resolve(req.result || null); };
                req.onerror = () => { db.close(); resolve(null); };
            });
        }

        async function deleteProfileMedia() {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                tx.objectStore(STORE_NAME).delete('avatar');
                tx.oncomplete = () => { db.close(); resolve(); };
                tx.onerror = () => { db.close(); reject(tx.error); };
            });
        }

        function sanitizeTransform(transform = {}) {
            return {
                x: clampNumber(toFiniteNumber(transform.x), -150, 150),
                y: clampNumber(toFiniteNumber(transform.y), -150, 150),
                scale: clampNumber(toFiniteNumber(transform.scale, 1), 1, 3)
            };
        }

        function applyTransformStyle(el, transform) {
            const { x, y, scale } = sanitizeTransform(transform);
            el.style.transform = `translate(${x}%, ${y}%) scale(${scale})`;
        }

        function renderMainAvatar(record) {
            if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);

            if (!record || !(record.blob instanceof Blob)) {
                currentObjectUrl = null;
                avatarTrigger.classList.add('is-empty');
                avatarDefault.style.display = 'flex';
                avatarImg.style.display = 'none';
                avatarImg.removeAttribute('src');
                avatarVideo.style.display = 'none';
                avatarVideo.pause();
                avatarVideo.removeAttribute('src');
                return;
            }

            currentObjectUrl = URL.createObjectURL(record.blob);
            const tf = sanitizeTransform(record.transform);
            const mediaType = typeof record.type === 'string' ? record.type : record.blob.type || '';

            avatarTrigger.classList.remove('is-empty');
            avatarDefault.style.display = 'none';

            if (mediaType.startsWith('video/')) {
                avatarImg.style.display = 'none';
                avatarImg.removeAttribute('src');
                avatarVideo.src = currentObjectUrl;
                avatarVideo.style.display = 'block';
                applyTransformStyle(avatarVideo, tf);
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) {
                    avatarVideo.play().catch(() => {});
                }
            } else {
                avatarVideo.style.display = 'none';
                avatarVideo.pause();
                avatarVideo.removeAttribute('src');
                avatarImg.src = currentObjectUrl;
                avatarImg.style.display = 'block';
                applyTransformStyle(avatarImg, tf);
            }
        }

        function closeMenu() {
            avatarMenu.classList.remove('open');
        }

        avatarTrigger.setAttribute('role', 'button');
        avatarTrigger.setAttribute('tabindex', '0');
        avatarTrigger.setAttribute('aria-label', '設定個人頭像');
        avatarTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!currentRecord) {
                avatarInput.click();
            } else {
                avatarMenu.classList.toggle('open');
            }
        });
        avatarTrigger.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            avatarTrigger.click();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                avatarVideo.pause();
            } else if (currentRecord && avatarVideo.style.display === 'block' &&
                !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                avatarVideo.play().catch(() => {});
            }
        });

        document.addEventListener('click', (e) => {
            if (!profileWidget.contains(e.target)) closeMenu();
        });

        document.getElementById('btnUploadNew').addEventListener('click', () => {
            closeMenu();
            avatarInput.click();
        });

        document.getElementById('btnOpenCrop').addEventListener('click', () => {
            closeMenu();
            if (currentRecord) {
                pendingFile = null;
                openCropModal(currentRecord.blob, currentRecord.type, currentRecord.transform);
            }
        });

        document.getElementById('btnResetDefault').addEventListener('click', async () => {
            closeMenu();
            if (!confirm(t('profile_reset_confirm'))) return;
            currentRecord = null;
            await deleteProfileMedia();
            renderMainAvatar(null);
        });

        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            avatarInput.value = '';
            if (!file) return;

            if (file.size > MAX_SIZE_MB * 1024 * 1024) {
                alert(i18n[currentLang].profile_size_err(MAX_SIZE_MB));
                return;
            }
            const isSupportedMedia = file.type.startsWith('image/') || file.type.startsWith('video/') ||
                /\.(?:png|jpe?g|gif|webp|mp4|webm|mov)$/i.test(file.name);
            if (!isSupportedMedia) {
                alert(t('alert_format_err'));
                return;
            }

            pendingFile = file;
            const inferredType = file.type || (/\.(?:mp4|webm|mov)$/i.test(file.name) ? 'video/mp4' : 'image/png');
            pendingFileType = inferredType;
            openCropModal(file, inferredType, { x: 0, y: 0, scale: 1 });
        });

        function openCropModal(blob, type, initialTransform) {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            previewUrl = URL.createObjectURL(blob);

            draftTransform = sanitizeTransform(initialTransform);
            zoomSlider.value = draftTransform.scale;

            if (typeof type === 'string' && type.startsWith('video/')) {
                cropImg.style.display = 'none';
                cropVideo.src = previewUrl;
                cropVideo.style.display = 'block';
                cropVideo.play().catch(() => {});
            } else {
                cropVideo.style.display = 'none';
                cropVideo.pause();
                cropImg.src = previewUrl;
                cropImg.style.display = 'block';
            }

            updatePreviewTransform();
            cropModal.classList.add('open');
        }

        function closeCropModal() {
            cropModal.classList.remove('open');
            cropVideo.pause();
            cropVideo.removeAttribute('src');
            cropImg.removeAttribute('src');
            pendingFile = null;
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
                previewUrl = null;
            }
        }

        function updatePreviewTransform() {
            const activeEl = cropVideo.style.display === 'block' ? cropVideo : cropImg;
            applyTransformStyle(activeEl, draftTransform);
        }

        let isDragging = false;
        let startX = 0, startY = 0, originX = 0, originY = 0;

        cropStage.addEventListener('pointerdown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            originX = draftTransform.x;
            originY = draftTransform.y;
            cropStage.setPointerCapture(e.pointerId);
        });

        cropStage.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const stageSize = cropStage.clientWidth || 200;
            const dxPercent = ((e.clientX - startX) / stageSize) * 100;
            const dyPercent = ((e.clientY - startY) / stageSize) * 100;

            const limit = 50 * draftTransform.scale;
            draftTransform.x = Math.max(-limit, Math.min(limit, originX + dxPercent));
            draftTransform.y = Math.max(-limit, Math.min(limit, originY + dyPercent));
            updatePreviewTransform();
        });

        const stopCropDrag = (e) => {
            isDragging = false;
            try { cropStage.releasePointerCapture(e.pointerId); } catch (err) {}
        };
        cropStage.addEventListener('pointerup', stopCropDrag);
        cropStage.addEventListener('pointercancel', stopCropDrag);

        zoomSlider.addEventListener('input', (e) => {
            draftTransform.scale = parseFloat(e.target.value);
            updatePreviewTransform();
        });

        document.getElementById('btnResetTransform').addEventListener('click', () => {
            draftTransform = { x: 0, y: 0, scale: 1 };
            zoomSlider.value = 1;
            updatePreviewTransform();
        });

        document.getElementById('btnCancelCrop').addEventListener('click', closeCropModal);

        document.getElementById('btnSaveCrop').addEventListener('click', async () => {
            const targetBlob = pendingFile || currentRecord?.blob;
            const targetType = pendingFile ? (pendingFile.type || pendingFileType) : currentRecord?.type;
            if (!targetBlob) return closeCropModal();

            currentRecord = {
                blob: targetBlob,
                type: targetType,
                transform: { ...draftTransform }
            };

            await saveProfileMedia(currentRecord);
            renderMainAvatar(currentRecord);
            closeCropModal();
        });

        let userNameSaveTimer = null;
        const flushUserName = () => {
            clearTimeout(userNameSaveTimer);
            userNameSaveTimer = null;
            safeLocalStorageSet('profile_user_name', userNameInput.value);
        };
        userNameInput.addEventListener('input', () => {
            clearTimeout(userNameSaveTimer);
            userNameSaveTimer = setTimeout(flushUserName, 250);
        });
        window.addEventListener('pagehide', flushUserName);

        window.addEventListener('DOMContentLoaded', async () => {
            const savedName = localStorage.getItem('profile_user_name');
            if (savedName) userNameInput.value = savedName;

            try {
                const savedMedia = await loadProfileMedia();
                if (savedMedia) {
                    currentRecord = savedMedia;
                    renderMainAvatar(currentRecord);
                }
            } catch (e) {
                console.error('Avatar load failed:', e);
            }
        });

        async function exportBackup() {
            const record = await loadProfileMedia();
            if (!record || !(record.blob instanceof Blob)) return null;
            return {
                dataUrl: await blobToDataUrl(record.blob),
                type: record.blob.type,
                transform: sanitizeTransform(record.transform)
            };
        }

        async function importBackup(backup) {
            const blob = dataUrlToBlob(backup.dataUrl);
            if (!/^(?:image|video)\//.test(blob.type) || blob.size > MAX_SIZE_MB * 1024 * 1024) {
                throw new Error('Invalid avatar backup');
            }
            await saveProfileMedia({
                blob,
                transform: sanitizeTransform(backup.transform)
            });
        }

        return { clearAll: deleteProfileMedia, exportBackup, importBackup };
    })();
