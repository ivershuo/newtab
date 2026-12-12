const THEME = globalThis.NEWTAB_THEME;
const SUGGESTIONS = globalThis.NEWTAB_SUGGESTIONS;
const STORAGE_KEY = 'newtab_settings';
const DB_NAME = 'newtab_media_v1';
const DB_STORE = 'wallpapers';
const BG_RECORD_KEY = 'background';
const MAX_IMAGE_EDGE = 3840;
const MAX_RAW_BYTES = 8 * 1024 * 1024;
const SUGGEST_COALESCE_MS = 45;
const SUGGEST_LEADING_IDLE_MS = 85;
const TOAST_DURATION_MS = 5200;

// DOM references
const bgLayer = document.querySelector('#bg-layer');
const greetingBlock = document.querySelector('#greeting-block');
const greetingHeading = document.querySelector('#greeting-heading');
const greetingSubtext = document.querySelector('#greeting-subtext');
const searchForm = document.querySelector('#search-form');
const searchBoxWrap = document.querySelector('#search-box-wrap');
const searchInput = document.querySelector('#search-input');
const searchSuggestionsList = document.querySelector('#search-suggestions');
const searchStatus = document.querySelector('#search-status');
const searchModeBtn = document.querySelector('#search-mode-btn');
const aiInlinePickerBtn = document.querySelector('#ai-inline-picker-btn');
const aiComposerBar = document.querySelector('#ai-composer-bar');
const aiFooterPickerBtn = document.querySelector('#ai-footer-picker-btn');
const aiSendBtn = document.querySelector('#ai-send-btn');
const aiModeMenu = document.querySelector('#ai-mode-menu');

const shortcutsSection = document.querySelector('#shortcuts-section');
const shortcutsGrid = document.querySelector('#shortcuts-grid');

const drawer = document.querySelector('#customize-drawer');
const drawerCloseBtn = document.querySelector('#drawer-close');

const modeInputs = Array.from(document.querySelectorAll('input[name="appearance-mode"]'));
const swatchGrid = document.querySelector('#swatch-grid');
const colorPickerCard = document.querySelector('#color-picker-card');
const colorPickerCloseBtn = document.querySelector('#color-picker-close');
const hueSlider = document.querySelector('#hue-slider');
const nativeColorInput = document.querySelector('#native-color-input');
const hexColorInput = document.querySelector('#hex-color-input');

const bgFileInput = document.querySelector('#bg-file-input');
const bgDropzone = document.querySelector('#bg-dropzone');
const bgPreviewWrap = document.querySelector('#bg-preview-wrap');
const bgPreviewImg = document.querySelector('#bg-preview-img');
const bgChangeBtn = document.querySelector('#bg-change-btn');
const bgRemoveBtn = document.querySelector('#bg-remove-btn');
const bgDimSlider = document.querySelector('#bg-dim-slider');
const bgDimValue = document.querySelector('#bg-dim-value');
const bgBlurSlider = document.querySelector('#bg-blur-slider');
const bgBlurValue = document.querySelector('#bg-blur-value');
const bgError = document.querySelector('#bg-error');

const showGreetingToggle = document.querySelector('#show-greeting-toggle');
const greetingControls = document.querySelector('#greeting-controls');
const greetingModeInputs = Array.from(document.querySelectorAll('input[name="greeting-mode"]'));
const greetingCustomWrap = document.querySelector('#greeting-custom-wrap');
const greetingInput = document.querySelector('#greeting-input');
const greetingResetBtn = document.querySelector('#greeting-reset-btn');
const greetingClockWrap = document.querySelector('#greeting-clock-wrap');
const clock24hToggle = document.querySelector('#clock-24h-toggle');
const clockSecondsToggle = document.querySelector('#clock-seconds-toggle');
const clockDateToggle = document.querySelector('#clock-date-toggle');
const greetingTimeWrap = document.querySelector('#greeting-time-wrap');
const greetingNameInput = document.querySelector('#greeting-name-input');

const showSearchToggle = document.querySelector('#show-search-toggle');
const searchControls = document.querySelector('#search-controls');
const searchEngineSelectEl = document.querySelector('#search-engine-select');
const customSearchWrap = document.querySelector('#custom-search-wrap');
const customSearchInput = document.querySelector('#custom-search-input');
const customSearchError = document.querySelector('#custom-search-error');
const showSuggestionsToggle = document.querySelector('#show-suggestions-toggle');
const suggestionSourceWrap = document.querySelector('#suggestion-source-wrap');
const suggestionSourceSelectEl = document.querySelector('#suggestion-source-select');
const drawerBody = document.querySelector('.drawer-body');
const suggestionPermBanner = document.querySelector('#suggestion-perm-banner');
const suggestionPermText = document.querySelector('#suggestion-perm-text');
const suggestionGrantBtn = document.querySelector('#suggestion-grant-btn');
const suggestionPermError = document.querySelector('#suggestion-perm-error');
const showAiToggle = document.querySelector('#show-ai-toggle');
const aiControls = document.querySelector('#ai-controls');
const aiServicesSelectEl = document.querySelector('#ai-services-select');
const aiCustomList = document.querySelector('#ai-custom-list');
const drawerAddAiBtn = document.querySelector('#drawer-add-ai-btn');
const aiDialog = document.querySelector('#ai-provider-dialog');
const aiDialogTitle = document.querySelector('#ai-dialog-title');
const aiDialogForm = document.querySelector('#ai-dialog-form');
const aiDialogCloseBtn = document.querySelector('#ai-dialog-close');
const aiDialogCancelBtn = document.querySelector('#ai-dialog-cancel');
const aiNameInput = document.querySelector('#ai-name-input');
const aiUrlInput = document.querySelector('#ai-url-input');
const aiDialogError = document.querySelector('#ai-dialog-error');

const showShortcutsToggle = document.querySelector('#show-shortcuts-toggle');
const shortcutsControls = document.querySelector('#shortcuts-controls');
const maxShortcutsDecBtn = document.querySelector('#max-shortcuts-dec');
const maxShortcutsInput = document.querySelector('#max-shortcuts-input');
const maxShortcutsIncBtn = document.querySelector('#max-shortcuts-inc');
const shortcutsPerRowDecBtn = document.querySelector('#shortcuts-per-row-dec');
const shortcutsPerRowInput = document.querySelector('#shortcuts-per-row-input');
const shortcutsPerRowIncBtn = document.querySelector('#shortcuts-per-row-inc');
const fillTopSitesToggle = document.querySelector('#fill-topsites-toggle');
const shortcutsNewTabToggle = document.querySelector('#shortcuts-newtab-toggle');
const drawerAddShortcutBtn = document.querySelector('#drawer-add-shortcut-btn');
const grantFaviconBtn = document.querySelector('#grant-favicon-btn');
const restoreTopSitesBtn = document.querySelector('#restore-topsites-btn');
const shortcutsPermError = document.querySelector('#shortcuts-perm-error');

const shortcutDialog = document.querySelector('#shortcut-dialog');
const shortcutDialogTitle = document.querySelector('#shortcut-dialog-title');
const shortcutDialogForm = document.querySelector('#shortcut-dialog-form');
const shortcutDialogCloseBtn = document.querySelector('#shortcut-dialog-close');
const shortcutDialogCancelBtn = document.querySelector('#shortcut-dialog-cancel');
const shortcutNameInput = document.querySelector('#shortcut-name-input');
const shortcutUrlInput = document.querySelector('#shortcut-url-input');
const shortcutDialogError = document.querySelector('#shortcut-dialog-error');

const shortcutMenu = document.querySelector('#shortcut-menu');
const menuEditBtn = document.querySelector('#menu-edit-btn');
const menuPinBtn = document.querySelector('#menu-pin-btn');
const menuMovePrevBtn = document.querySelector('#menu-move-prev-btn');
const menuMoveNextBtn = document.querySelector('#menu-move-next-btn');
const menuRemoveBtn = document.querySelector('#menu-remove-btn');

const actionToast = document.querySelector('#action-toast');
const actionToastText = document.querySelector('#action-toast-text');
const actionToastUndoBtn = document.querySelector('#action-toast-undo');

const resetAllBtn = document.querySelector('#reset-all-btn');

let currentSettings = THEME.readCachedSettings();
let isSearching = false;
let currentBgUrl = null;
let loadedBgTimestamp = -1;
let persistTimer = null;
let greetingTickTimer = null;
let customTileBtn = null;
let customDiscEl = null;

// Optional permissions cache (kept synchronously readable for user-gesture requests)
const grantedPerms = {
  permissions: new Set(),
  origins: new Set(),
};

// Shortcuts runtime state
let cachedTopSites = [];
let editingShortcutId = null;
let activeMenuContext = null;
let draggedShortcutId = null;
let dropTargetId = null;
let dropPosition = 'before';
let toastTimer = null;
let toastUndoAction = null;

// Search suggestions & AI mode runtime state
let aiModeActive = false;
let aiMenuActiveIndex = -1;
let aiMenuProviders = [];
let activeAiPickerBtn = null;
let editingAiProviderId = null;
let activeSuggestions = [];
let highlightedSuggestionIndex = -1;
let originalTypedQuery = '';
let isComposing = false;
let suggestDebounceTimer = null;
let suggestRequestSeq = 0;
let lastRenderedSuggestSeq = 0;
let lastSuggestFetchAt = 0;
const activeSuggestControllers = new Set();

function t(key, fallback = '', substitutions) {
  try {
    const msg = globalThis.chrome?.i18n?.getMessage?.(key, substitutions);
    if (msg) return msg;
  } catch {
    // Fall back to default copy outside extension context.
  }
  if (Array.isArray(substitutions) && fallback) {
    return substitutions.reduce(
      (acc, val, idx) => acc.replaceAll(`$${idx + 1}`, val),
      fallback
    );
  }
  return fallback;
}

function applyLocalization() {
  const lang = t('search_language', 'en');
  document.documentElement.lang = lang;
  document.title = t('page_title', 'New Tab');

  const searchLabel = t('search_label', 'Search the web');
  searchInput.placeholder = searchLabel;
  searchInput.setAttribute('aria-label', searchLabel);

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const text = t(el.dataset.i18n, el.textContent);
    if (text) el.textContent = text;
  }
  for (const el of document.querySelectorAll('[data-i18n-aria]')) {
    const label = t(el.dataset.i18nAria, el.getAttribute('aria-label') || '');
    if (label) el.setAttribute('aria-label', label);
  }
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) {
    const ph = t(el.dataset.i18nPlaceholder, el.getAttribute('placeholder') || '');
    if (ph) el.setAttribute('placeholder', ph);
  }
  for (const el of document.querySelectorAll('[data-i18n-title]')) {
    const title = t(el.dataset.i18nTitle, el.getAttribute('title') || '');
    if (title) el.setAttribute('title', title);
  }
}

// Storage helpers (chrome.storage.local + synchronous localStorage fast cache)
async function readStoredSettings() {
  try {
    if (globalThis.chrome?.storage?.local) {
      const result = await chrome.storage.local.get(STORAGE_KEY);
      if (result && result[STORAGE_KEY]) {
        return THEME.sanitizeSettings(result[STORAGE_KEY]);
      }
    }
  } catch {
    // Fall back to cached settings if chrome.storage is unavailable.
  }
  return THEME.readCachedSettings();
}

async function persistSettings(settings) {
  const sanitized = THEME.sanitizeSettings(settings);
  THEME.writeCachedSettings(sanitized);
  try {
    if (globalThis.chrome?.storage?.local) {
      await chrome.storage.local.set({ [STORAGE_KEY]: sanitized });
    }
  } catch {
    // Cache is already updated.
  }
}

function schedulePersist(settings) {
  THEME.writeCachedSettings(settings);
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    persistTimer = null;
    persistSettings(currentSettings);
  }, 140);
}

// IndexedDB helpers for custom background image Blob storage
function openMediaDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveWallpaperBlob(blob) {
  const db = await openMediaDb();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(blob, BG_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

async function loadWallpaperBlob() {
  const db = await openMediaDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const req = tx.objectStore(DB_STORE).get(BG_RECORD_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } finally {
    db.close();
  }
}

async function deleteWallpaperBlob() {
  const db = await openMediaDb();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).delete(BG_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

async function optimizeImageFile(file) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    throw new Error('Invalid image file');
  }

  // Keep animated GIFs intact as-is.
  if (file.type === 'image/gif') {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  try {
    const maxDim = Math.max(bitmap.width, bitmap.height);
    if (maxDim <= MAX_IMAGE_EDGE && file.size <= MAX_RAW_BYTES) {
      return file;
    }

    const scale = maxDim > MAX_IMAGE_EDGE ? MAX_IMAGE_EDGE / maxDim : 1;
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, width, height);

    const encoded = await new Promise(resolve => {
      canvas.toBlob(blob => resolve(blob), 'image/webp', 0.9);
    });
    return encoded || file;
  } finally {
    bitmap.close();
  }
}

function revokeBgUrl() {
  if (currentBgUrl) {
    URL.revokeObjectURL(currentBgUrl);
    currentBgUrl = null;
  }
}

function clearBackgroundDisplay() {
  revokeBgUrl();
  loadedBgTimestamp = -1;
  bgLayer.classList.remove('is-loaded');
  bgLayer.style.backgroundImage = '';
  bgPreviewImg.removeAttribute('src');
  bgDropzone.hidden = false;
  bgPreviewWrap.hidden = true;
}

async function syncBackgroundDisplay(settings) {
  bgDimSlider.value = String(settings.backgroundDim);
  bgDimSlider.style.setProperty(
    '--slider-pct',
    `${(settings.backgroundDim / THEME.BG_DIM_MAX) * 100}%`
  );
  bgDimValue.textContent = `${settings.backgroundDim}%`;

  bgBlurSlider.value = String(settings.backgroundBlur);
  bgBlurSlider.style.setProperty(
    '--slider-pct',
    `${(settings.backgroundBlur / THEME.BG_BLUR_MAX) * 100}%`
  );
  bgBlurValue.textContent = `${settings.backgroundBlur}px`;

  if (!settings.hasBackground) {
    clearBackgroundDisplay();
    return;
  }

  if (currentBgUrl && loadedBgTimestamp === settings.backgroundUpdatedAt) {
    bgDropzone.hidden = true;
    bgPreviewWrap.hidden = false;
    return;
  }

  try {
    const blob = await loadWallpaperBlob();
    if (!blob) {
      clearBackgroundDisplay();
      currentSettings = THEME.applySettingsToDocument({
        ...currentSettings,
        hasBackground: false,
      });
      await persistSettings(currentSettings);
      return;
    }

    const nextUrl = URL.createObjectURL(blob);
    revokeBgUrl();
    currentBgUrl = nextUrl;
    loadedBgTimestamp = settings.backgroundUpdatedAt;

    bgLayer.style.backgroundImage = `url("${nextUrl}")`;
    bgLayer.classList.add('is-loaded');
    bgPreviewImg.src = nextUrl;
    bgDropzone.hidden = true;
    bgPreviewWrap.hidden = false;
  } catch {
    clearBackgroundDisplay();
  }
}

// Build the 4x4 Chrome theme swatch grid (15 Chrome presets + 1 custom color button)
function createCheckBadge() {
  const badge = document.createElement('span');
  badge.className = 'swatch-check';
  badge.setAttribute('aria-hidden', 'true');
  badge.innerHTML =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  return badge;
}

function createSwatchSvg(swatch) {
  const topColor = `light-dark(${swatch.light.top}, ${swatch.dark.top})`;
  const blColor = `light-dark(${swatch.light.bl}, ${swatch.dark.bl})`;
  const brColor = `light-dark(${swatch.light.br}, ${swatch.dark.br})`;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 48 48');
  svg.setAttribute('class', 'swatch-circle');
  svg.setAttribute('aria-hidden', 'true');

  // Top semicircle
  const topPath = document.createElementNS(svgNS, 'path');
  topPath.setAttribute('d', 'M 0 24 A 24 24 0 0 1 48 24 Z');
  topPath.style.fill = topColor;

  // Bottom-left quarter
  const blPath = document.createElementNS(svgNS, 'path');
  blPath.setAttribute('d', 'M 0 24 L 24 24 L 24 48 A 24 24 0 0 1 0 24 Z');
  blPath.style.fill = blColor;

  // Bottom-right quarter
  const brPath = document.createElementNS(svgNS, 'path');
  brPath.setAttribute('d', 'M 24 24 L 48 24 A 24 24 0 0 1 24 48 Z');
  brPath.style.fill = brColor;

  svg.append(topPath, blPath, brPath);
  return svg;
}

function renderSwatchGrid() {
  swatchGrid.innerHTML = '';

  for (const preset of THEME.PRESET_THEMES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-tile';
    btn.setAttribute('role', 'radio');
    btn.dataset.themeId = preset.id;
    const label = t(preset.nameKey, preset.fallbackName);
    btn.setAttribute('aria-label', label);
    btn.title = label;

    btn.append(createSwatchSvg(preset.swatch), createCheckBadge());
    btn.addEventListener('click', () => {
      colorPickerCard.hidden = true;
      updateSettings({ themeId: preset.id }, { immediate: true });
    });

    swatchGrid.append(btn);
  }

  // Slot 16: Custom color button (eyedropper icon)
  customTileBtn = document.createElement('button');
  customTileBtn.type = 'button';
  customTileBtn.className = 'swatch-tile';
  customTileBtn.setAttribute('role', 'radio');
  customTileBtn.dataset.themeId = 'custom';
  const customLabel = t('custom_color', 'Custom color');
  customTileBtn.setAttribute('aria-label', customLabel);
  customTileBtn.title = customLabel;

  customDiscEl = document.createElement('span');
  customDiscEl.className = 'custom-swatch-disc';
  customDiscEl.setAttribute('aria-hidden', 'true');
  customDiscEl.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/></svg>';

  customTileBtn.append(customDiscEl, createCheckBadge());
  customTileBtn.addEventListener('click', () => {
    const isAlreadyCustom = currentSettings.themeId === 'custom';
    if (!isAlreadyCustom) {
      updateSettings({ themeId: 'custom' }, { immediate: true });
      colorPickerCard.hidden = false;
    } else {
      colorPickerCard.hidden = !colorPickerCard.hidden;
    }
    if (!colorPickerCard.hidden) {
      hueSlider.focus();
    }
  });

  swatchGrid.append(customTileBtn);
}

// Keyboard arrow navigation for the 4x4 radiogroup
swatchGrid.addEventListener('keydown', event => {
  const tiles = Array.from(swatchGrid.querySelectorAll('.swatch-tile'));
  const currentIndex = tiles.indexOf(document.activeElement);
  if (currentIndex === -1) return;

  let nextIndex = currentIndex;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tiles.length;
  else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tiles.length) % tiles.length;
  else if (event.key === 'ArrowDown') nextIndex = (currentIndex + 4) % tiles.length;
  else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 4 + tiles.length) % tiles.length;
  else return;

  event.preventDefault();
  const targetTile = tiles[nextIndex];
  targetTile.focus();
  if (targetTile.dataset.themeId === 'custom') {
    updateSettings({ themeId: 'custom' }, { immediate: true });
  } else {
    colorPickerCard.hidden = true;
    updateSettings({ themeId: targetTile.dataset.themeId }, { immediate: true });
  }
});

function stopGreetingTicker() {
  if (greetingTickTimer) {
    clearTimeout(greetingTickTimer);
    greetingTickTimer = null;
  }
}

function scheduleGreetingTicker(settings) {
  stopGreetingTicker();
  if (
    !settings.showGreeting ||
    settings.greetingMode === 'custom' ||
    document.visibilityState === 'hidden'
  ) {
    return;
  }
  const now = Date.now();
  let delay;
  if (settings.greetingMode === 'clock') {
    delay = settings.clockShowSeconds
      ? 1000 - (now % 1000) + 15
      : 60000 - (now % 60000) + 25;
  } else {
    delay = 3600000 - (now % 3600000) + 50;
  }
  greetingTickTimer = setTimeout(() => {
    greetingTickTimer = null;
    renderGreeting(currentSettings);
  }, delay);
}

function getActiveLocale() {
  return document.documentElement.lang || t('search_language', 'en') || 'en';
}

function buildClockTimeElement(date, settings, locale) {
  const pad2 = n => String(n).padStart(2, '0');
  const timeEl = document.createElement('time');
  timeEl.dateTime = settings.clockShowSeconds
    ? `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`
    : `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;

  const formatter = new Intl.DateTimeFormat(locale, {
    hour: settings.clock24Hour ? '2-digit' : 'numeric',
    minute: '2-digit',
    ...(settings.clockShowSeconds ? { second: '2-digit' } : {}),
    hourCycle: settings.clock24Hour ? 'h23' : 'h12',
  });

  const parts = formatter.formatToParts(date);
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (part.type === 'dayPeriod') {
      const periodSpan = document.createElement('span');
      periodSpan.className = 'clock-period';
      periodSpan.textContent = part.value;
      timeEl.append(periodSpan);
    } else if (
      part.type === 'literal' &&
      part.value.trim() === '' &&
      (parts[i - 1]?.type === 'dayPeriod' || parts[i + 1]?.type === 'dayPeriod')
    ) {
      // Spacing around dayPeriod is handled by .clock-period CSS margin-inline.
      continue;
    } else {
      timeEl.append(document.createTextNode(part.value));
    }
  }
  return timeEl;
}

function buildClockDateElement(date, locale) {
  const pad2 = n => String(n).padStart(2, '0');
  const timeEl = document.createElement('time');
  timeEl.dateTime = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

  if (locale.toLowerCase().startsWith('zh')) {
    const md = new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric' }).format(date);
    const wd = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
    timeEl.textContent = `${md} ${wd}`;
  } else {
    timeEl.textContent = new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }
  return timeEl;
}

function formatTimeOfDayGreeting(date, settings) {
  const hour = date.getHours();
  let slot;
  let fallback;
  if (hour < 5) {
    slot = 'late_night';
    fallback = 'Good evening';
  } else if (hour < 12) {
    slot = 'morning';
    fallback = 'Good morning';
  } else if (hour < 14) {
    slot = 'noon';
    fallback = 'Good afternoon';
  } else if (hour < 18) {
    slot = 'afternoon';
    fallback = 'Good afternoon';
  } else {
    slot = 'evening';
    fallback = 'Good evening';
  }

  const name = settings.greetingName.trim();
  if (name) {
    return t(`time_greeting_${slot}_named`, `${fallback}, $1`, [name]);
  }
  return t(`time_greeting_${slot}`, fallback);
}

function renderGreeting(settings) {
  const mode = settings.greetingMode;

  if (!settings.showGreeting) {
    stopGreetingTicker();
    greetingBlock.hidden = true;
    greetingHeading.textContent = '';
    greetingSubtext.hidden = true;
    greetingSubtext.textContent = '';
    document.documentElement.dataset.greetingReady = 'true';
    return;
  }

  if (mode === 'clock') {
    const now = new Date();
    const locale = getActiveLocale();
    greetingBlock.hidden = false;
    greetingHeading.removeAttribute('lang');
    greetingHeading.replaceChildren(buildClockTimeElement(now, settings, locale));
    if (settings.clockShowDate) {
      greetingSubtext.replaceChildren(buildClockDateElement(now, locale));
      greetingSubtext.hidden = false;
    } else {
      greetingSubtext.hidden = true;
      greetingSubtext.textContent = '';
    }
    document.documentElement.dataset.greetingReady = 'true';
    scheduleGreetingTicker(settings);
    return;
  }

  if (mode === 'time_greeting') {
    const now = new Date();
    greetingBlock.hidden = false;
    greetingHeading.removeAttribute('lang');
    greetingHeading.textContent = formatTimeOfDayGreeting(now, settings);
    greetingSubtext.hidden = true;
    greetingSubtext.textContent = '';
    document.documentElement.dataset.greetingReady = 'true';
    scheduleGreetingTicker(settings);
    return;
  }

  // Custom text mode
  stopGreetingTicker();
  greetingSubtext.hidden = true;
  greetingSubtext.textContent = '';
  const trimmed = settings.greeting.trim();
  if (!trimmed) {
    greetingBlock.hidden = true;
    greetingHeading.textContent = '';
  } else {
    greetingBlock.hidden = false;
    greetingHeading.textContent = settings.greeting;
    if (settings.greeting === THEME.DEFAULT_GREETING) {
      greetingHeading.setAttribute('lang', 'en');
    } else {
      greetingHeading.removeAttribute('lang');
    }
  }
  document.documentElement.dataset.greetingReady = 'true';
}

// Reusable fused dropdown select controller
const fusedSelectInstances = new Set();

function closeAllFusedSelects(except = null) {
  for (const instance of fusedSelectInstances) {
    if (instance !== except) {
      instance.close();
    }
  }
}

function createFusedSelect(anchorEl, onChange) {
  const shell = anchorEl.querySelector('.fused-select');
  const trigger = anchorEl.querySelector('.fused-select-trigger');
  const labelEl = anchorEl.querySelector('.fused-select-label');
  const listbox = anchorEl.querySelector('.fused-select-list');

  let options = [];
  let currentValue = '';
  let activeIndex = -1;
  let isOpen = false;

  function syncActiveVisual() {
    const items = listbox.querySelectorAll('.fused-select-option');
    items.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIndex);
    });
    if (activeIndex >= 0 && items[activeIndex]) {
      const activeEl = items[activeIndex];
      trigger.setAttribute('aria-activedescendant', activeEl.id);
      activeEl.scrollIntoView({ block: 'nearest' });
    } else {
      trigger.removeAttribute('aria-activedescendant');
    }
  }

  function syncSelectedVisual() {
    const selected = options.find(opt => opt.value === currentValue) || options[0];
    labelEl.textContent = selected ? selected.label : '';
    const items = listbox.querySelectorAll('.fused-select-option');
    items.forEach((el, idx) => {
      const isSelected = options[idx]?.value === currentValue;
      el.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }

  function setOptions(nextOptions) {
    options = nextOptions;
    const fragment = document.createDocumentFragment();
    options.forEach((opt, idx) => {
      const li = document.createElement('li');
      li.id = `${listbox.id}-opt-${idx}`;
      li.className = 'fused-select-option';
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', opt.value === currentValue ? 'true' : 'false');
      li.dataset.value = opt.value;

      const check = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      check.setAttribute('class', 'fused-select-check');
      check.setAttribute('viewBox', '0 0 24 24');
      check.setAttribute('fill', 'none');
      check.setAttribute('stroke', 'currentColor');
      check.setAttribute('stroke-width', '2.5');
      check.setAttribute('stroke-linecap', 'round');
      check.setAttribute('stroke-linejoin', 'round');
      check.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M20 6 9 17l-5-5');
      check.append(path);

      const text = document.createElement('span');
      text.className = 'fused-select-option-text';
      text.textContent = opt.label;

      li.append(check, text);

      li.addEventListener('mouseenter', () => {
        activeIndex = idx;
        syncActiveVisual();
      });

      li.addEventListener('mousedown', event => {
        event.preventDefault();
        selectIndex(idx);
      });

      fragment.append(li);
    });
    listbox.replaceChildren(fragment);
    syncSelectedVisual();
  }

  function setValue(val) {
    currentValue = val;
    syncSelectedVisual();
  }

  function open() {
    if (isOpen || !options.length) return;
    closeAllFusedSelects(api);

    // Decide downward vs dropup cleanly inside the drawer viewport so the card stays fused.
    const anchorRect = anchorEl.getBoundingClientRect();
    const boundsRect = drawerBody
      ? drawerBody.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight };
    const spaceBelow = boundsRect.bottom - anchorRect.bottom - 10;
    const spaceAbove = anchorRect.top - boundsRect.top - 10;
    const estimatedHeight = Math.min(options.length * 34 + 12, 248);
    const shouldDropup = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    shell.classList.toggle('is-dropup', shouldDropup);
    shell.classList.add('is-open');
    listbox.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    isOpen = true;

    activeIndex = Math.max(
      0,
      options.findIndex(opt => opt.value === currentValue)
    );
    syncActiveVisual();
  }

  function close({ restoreFocus = false } = {}) {
    if (!isOpen) return;
    isOpen = false;
    activeIndex = -1;
    shell.classList.remove('is-open', 'is-dropup');
    listbox.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-activedescendant');
    if (restoreFocus) {
      trigger.focus();
    }
  }

  function selectIndex(idx) {
    const opt = options[idx];
    if (!opt) return;
    const changed = opt.value !== currentValue;
    currentValue = opt.value;
    syncSelectedVisual();
    close({ restoreFocus: true });
    if (changed) {
      onChange(currentValue);
    }
  }

  trigger.addEventListener('click', event => {
    event.stopPropagation();
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        open({ focusKeyboard: true });
      } else {
        activeIndex = (activeIndex + 1) % options.length;
        syncActiveVisual();
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        open({ focusKeyboard: true });
      } else {
        activeIndex = (activeIndex - 1 + options.length) % options.length;
        syncActiveVisual();
      }
    } else if (event.key === 'Home' && isOpen) {
      event.preventDefault();
      activeIndex = 0;
      syncActiveVisual();
    } else if (event.key === 'End' && isOpen) {
      event.preventDefault();
      activeIndex = options.length - 1;
      syncActiveVisual();
    } else if ((event.key === 'Enter' || event.key === ' ') && isOpen) {
      event.preventDefault();
      if (activeIndex >= 0) {
        selectIndex(activeIndex);
      } else {
        close({ restoreFocus: true });
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      close({ restoreFocus: true });
    } else if (event.key === 'Tab' && isOpen) {
      close();
    }
  });

  const api = {
    anchorEl,
    setOptions,
    setValue,
    open,
    close,
    isOpen: () => isOpen,
  };
  fusedSelectInstances.add(api);
  return api;
}

function createFusedMultiSelect(anchorEl, { onToggle, formatSummary }) {
  const shell = anchorEl.querySelector('.fused-select');
  const trigger = anchorEl.querySelector('.fused-select-trigger');
  const labelEl = anchorEl.querySelector('.fused-select-label');
  const listbox = anchorEl.querySelector('.fused-select-list');

  let options = [];
  let selectedSet = new Set();
  let lockLastSelected = false;
  let activeIndex = -1;
  let isOpen = false;

  function isItemLocked(value) {
    return lockLastSelected && selectedSet.has(value);
  }

  function syncActiveVisual() {
    const items = listbox.querySelectorAll('.fused-select-option');
    items.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIndex);
    });
    if (activeIndex >= 0 && items[activeIndex]) {
      const activeEl = items[activeIndex];
      trigger.setAttribute('aria-activedescendant', activeEl.id);
      activeEl.scrollIntoView({ block: 'nearest' });
    } else {
      trigger.removeAttribute('aria-activedescendant');
    }
  }

  function syncSelectedVisual() {
    const selectedOptions = options.filter(opt => selectedSet.has(opt.value));
    labelEl.textContent = formatSummary(selectedOptions);
    const items = listbox.querySelectorAll('.fused-select-option');
    items.forEach((el, idx) => {
      const val = options[idx]?.value;
      const isSelected = Boolean(val && selectedSet.has(val));
      el.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      if (isSelected && lockLastSelected) {
        el.setAttribute('aria-disabled', 'true');
      } else {
        el.removeAttribute('aria-disabled');
      }
    });
  }

  function setOptions(nextOptions) {
    options = nextOptions;
    const fragment = document.createDocumentFragment();
    options.forEach((opt, idx) => {
      const li = document.createElement('li');
      li.id = `${listbox.id}-opt-${idx}`;
      li.className = 'fused-select-option';
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', selectedSet.has(opt.value) ? 'true' : 'false');
      li.dataset.value = opt.value;

      const box = document.createElement('span');
      box.className = 'fused-select-checkbox';
      box.setAttribute('aria-hidden', 'true');
      const check = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      check.setAttribute('viewBox', '0 0 24 24');
      check.setAttribute('fill', 'none');
      check.setAttribute('stroke', 'currentColor');
      check.setAttribute('stroke-width', '3');
      check.setAttribute('stroke-linecap', 'round');
      check.setAttribute('stroke-linejoin', 'round');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M20 6 9 17l-5-5');
      check.append(path);
      box.append(check);

      const text = document.createElement('span');
      text.className = 'fused-select-option-text';
      text.textContent = opt.label;

      li.append(box, text);

      li.addEventListener('mouseenter', () => {
        activeIndex = idx;
        syncActiveVisual();
      });

      li.addEventListener('mousedown', event => {
        event.preventDefault();
        toggleIndex(idx);
      });

      fragment.append(li);
    });
    listbox.replaceChildren(fragment);
    syncSelectedVisual();
  }

  function setSelection(values, { lockLast = false } = {}) {
    selectedSet = new Set(values);
    lockLastSelected = lockLast;
    syncSelectedVisual();
  }

  function open({ focusKeyboard = false } = {}) {
    if (isOpen || !options.length) return;
    closeAllFusedSelects(api);

    const anchorRect = anchorEl.getBoundingClientRect();
    const boundsRect = drawerBody
      ? drawerBody.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight };
    const spaceBelow = boundsRect.bottom - anchorRect.bottom - 10;
    const spaceAbove = anchorRect.top - boundsRect.top - 10;
    const estimatedHeight = Math.min(options.length * 34 + 12, 248);
    const shouldDropup = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    shell.classList.toggle('is-dropup', shouldDropup);
    shell.classList.add('is-open');
    listbox.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    isOpen = true;

    activeIndex = focusKeyboard ? 0 : -1;
    syncActiveVisual();
  }

  function close({ restoreFocus = false } = {}) {
    if (!isOpen) return;
    isOpen = false;
    activeIndex = -1;
    shell.classList.remove('is-open', 'is-dropup');
    listbox.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-activedescendant');
    if (restoreFocus) {
      trigger.focus();
    }
  }

  function toggleIndex(idx) {
    const opt = options[idx];
    if (!opt || isItemLocked(opt.value)) return;
    onToggle(opt.value);
  }

  trigger.addEventListener('click', event => {
    event.stopPropagation();
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        open({ focusKeyboard: true });
      } else {
        activeIndex = (activeIndex + 1) % options.length;
        syncActiveVisual();
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        open({ focusKeyboard: true });
      } else {
        activeIndex = (activeIndex - 1 + options.length) % options.length;
        syncActiveVisual();
      }
    } else if (event.key === 'Home' && isOpen) {
      event.preventDefault();
      activeIndex = 0;
      syncActiveVisual();
    } else if (event.key === 'End' && isOpen) {
      event.preventDefault();
      activeIndex = options.length - 1;
      syncActiveVisual();
    } else if ((event.key === 'Enter' || event.key === ' ') && isOpen) {
      event.preventDefault();
      if (activeIndex >= 0) {
        toggleIndex(activeIndex);
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      close({ restoreFocus: true });
    } else if (event.key === 'Tab' && isOpen) {
      close();
    }
  });

  const api = {
    anchorEl,
    setOptions,
    setSelection,
    open,
    close,
    isOpen: () => isOpen,
  };
  fusedSelectInstances.add(api);
  return api;
}

const searchEngineSelect = createFusedSelect(searchEngineSelectEl, value => {
  searchStatus.textContent = '';
  customSearchError.textContent = '';
  suggestionPermError.textContent = '';
  cancelPendingSuggestionFetch();
  closeSuggestions();
  updateSettings({ searchEngine: value }, { immediate: true });
  if (value === 'custom') {
    customSearchInput.focus();
  }
});

const suggestionSourceSelect = createFusedSelect(suggestionSourceSelectEl, value => {
  suggestionPermError.textContent = '';
  cancelPendingSuggestionFetch();
  closeSuggestions();
  updateSettings({ suggestionProvider: value }, { immediate: true });
});

const aiServicesSelect = createFusedMultiSelect(aiServicesSelectEl, {
  onToggle(providerId) {
    const next = new Set(currentSettings.enabledAiProviders);
    if (next.has(providerId)) {
      if (next.size + currentSettings.customAiProviders.length <= 1) return;
      next.delete(providerId);
    } else {
      next.add(providerId);
    }
    const ordered = THEME.AI_PROVIDERS.map(p => p.id).filter(id => next.has(id));
    updateSettings({ enabledAiProviders: ordered }, { immediate: true });
  },
  formatSummary(selectedOptions) {
    if (selectedOptions.length === 0) {
      return t('ai_services_none', 'None selected');
    }
    const names = selectedOptions.slice(0, 2).map(opt => opt.shortLabel || opt.label);
    const extra = selectedOptions.length - names.length;
    return extra > 0 ? `${names.join(', ')} +${extra}` : names.join(', ');
  },
});

function renderSearchEngineOptions() {
  searchEngineSelect.setOptions(
    THEME.SEARCH_ENGINES.map(engine => ({
      value: engine.id,
      label: t(engine.nameKey, engine.fallbackName),
    }))
  );
}

function renderSuggestionSourceOptions() {
  suggestionSourceSelect.setOptions(
    THEME.SUGGESTION_PROVIDERS.map(provider => ({
      value: provider.id,
      label: t(provider.nameKey, provider.fallbackName),
    }))
  );
}

function renderAiServiceOptions() {
  aiServicesSelect.setOptions(
    THEME.AI_PROVIDERS.map(provider => ({
      value: provider.id,
      label: t(provider.nameKey, provider.fallbackName),
      shortLabel: t(provider.shortNameKey, provider.fallbackShortName),
    }))
  );
}

// Optional permissions helpers
function hasPermission(name) {
  return grantedPerms.permissions.has(name);
}

function hasOrigin(origin) {
  return grantedPerms.origins.has(origin);
}

function getEffectiveSuggestionProvider(settings) {
  const id = THEME.getEffectiveSuggestionProviderId(settings);
  return THEME.SUGGESTION_PROVIDERS.find(p => p.id === id) || THEME.SUGGESTION_PROVIDERS[0];
}

async function refreshGrantedPermissions() {
  if (!globalThis.chrome?.permissions?.getAll) return;
  try {
    const all = await chrome.permissions.getAll();
    grantedPerms.permissions.clear();
    grantedPerms.origins.clear();
    for (const p of all.permissions || []) grantedPerms.permissions.add(p);
    for (const o of all.origins || []) grantedPerms.origins.add(o);
  } catch {
    // Ignore outside extension context.
  }
}

// Must be called inside a user-gesture handler with NO await before it.
async function requestOptionalPermissions({ permissions = [], origins = [] }) {
  if (!globalThis.chrome?.permissions?.request) {
    return false;
  }
  const missingPerms = permissions.filter(p => !hasPermission(p));
  const missingOrigins = origins.filter(o => !hasOrigin(o));
  if (missingPerms.length === 0 && missingOrigins.length === 0) {
    return true;
  }
  const req = {};
  if (missingPerms.length > 0) req.permissions = missingPerms;
  if (missingOrigins.length > 0) req.origins = missingOrigins;
  try {
    const granted = await chrome.permissions.request(req);
    if (granted) {
      for (const p of missingPerms) grantedPerms.permissions.add(p);
      for (const o of missingOrigins) grantedPerms.origins.add(o);
    }
    return Boolean(granted);
  } catch {
    return false;
  }
}

async function revokeAllOptionalPermissions() {
  if (!globalThis.chrome?.permissions?.remove) return;
  const optionalPermNames = ['topSites', 'favicon'].filter(p => hasPermission(p));
  const optionalOrigins = THEME.SUGGESTION_PROVIDERS.map(p => p.origin).filter(o => hasOrigin(o));
  if (optionalPermNames.length === 0 && optionalOrigins.length === 0) return;

  const payload = {};
  if (optionalPermNames.length > 0) payload.permissions = optionalPermNames;
  if (optionalOrigins.length > 0) payload.origins = optionalOrigins;
  try {
    const removed = await chrome.permissions.remove(payload);
    if (removed) {
      for (const p of optionalPermNames) grantedPerms.permissions.delete(p);
      for (const o of optionalOrigins) grantedPerms.origins.delete(o);
    }
  } catch {
    // Ignore permission removal errors.
  }
}

// Toast helper (with undo support)
function hideToast() {
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
  toastUndoAction = null;
  actionToast.hidden = true;
}

function showToast(message, onUndo = null) {
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
  actionToastText.textContent = message;
  toastUndoAction = typeof onUndo === 'function' ? onUndo : null;
  actionToastUndoBtn.hidden = !toastUndoAction;
  actionToast.hidden = false;
  toastTimer = setTimeout(() => {
    hideToast();
  }, TOAST_DURATION_MS);
}

actionToastUndoBtn.addEventListener('click', () => {
  const fn = toastUndoAction;
  hideToast();
  if (fn) fn();
});

// Shortcuts helpers (Hybrid: Pinned manual shortcuts + Top Sites auto-fill)
function generateShortcutId() {
  if (globalThis.crypto?.randomUUID) {
    return `sc_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `sc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function getMonogramChar(title, url) {
  const cleanTitle = String(title || '').trim();
  if (cleanTitle) {
    const first = Array.from(cleanTitle)[0];
    if (first) return first.toUpperCase();
  }
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return (host[0] || '?').toUpperCase();
  } catch {
    return '?';
  }
}

function buildFaviconUrl(pageUrl) {
  if (!hasPermission('favicon') || !globalThis.chrome?.runtime?.getURL) {
    return null;
  }
  return chrome.runtime.getURL(`/_favicon/?pageUrl=${encodeURIComponent(pageUrl)}&size=32`);
}

async function loadTopSites() {
  if (!currentSettings.showShortcuts || !currentSettings.fillWithTopSites || !hasPermission('topSites')) {
    cachedTopSites = [];
    return;
  }
  if (!globalThis.chrome?.topSites?.get) {
    cachedTopSites = [];
    return;
  }
  try {
    const sites = await chrome.topSites.get();
    cachedTopSites = Array.isArray(sites) ? sites : [];
  } catch {
    cachedTopSites = [];
  }
}

function computeShortcutSlots(settings) {
  const max = settings.maxShortcuts;
  const pinned = settings.customShortcuts.slice(0, max).map(item => ({
    ...item,
    kind: 'custom',
  }));

  const canAddMore = settings.customShortcuts.length < max;
  const topSitesActive = settings.fillWithTopSites && hasPermission('topSites');

  let topSitesList = [];
  if (topSitesActive && pinned.length < max) {
    const excludedKeys = new Set();
    for (const item of settings.customShortcuts) {
      excludedKeys.add(THEME.canonicalizeUrlKey(item.url));
    }
    for (const hiddenUrl of settings.hiddenTopSites) {
      excludedKeys.add(THEME.canonicalizeUrlKey(hiddenUrl));
    }

    const filtered = [];
    for (const site of cachedTopSites) {
      const check = THEME.normalizeShortcutUrl(site?.url);
      if (!check.valid) continue;
      const key = THEME.canonicalizeUrlKey(check.url);
      if (excludedKeys.has(key)) continue;
      excludedKeys.add(key);
      const title = (typeof site.title === 'string' && site.title.trim())
        ? site.title.trim()
        : check.hostname.replace(/^www\./, '');
      filtered.push({
        id: `ts_${key}`,
        title,
        url: check.url,
        kind: 'top_site',
      });
    }

    // Reserve 1 slot for the "+ Add shortcut" tile when max >= 2 and manual shortcuts aren't full.
    const reserveAddSlot = canAddMore && max >= 2 ? 1 : 0;
    const budget = Math.max(0, max - pinned.length - reserveAddSlot);
    topSitesList = filtered.slice(0, budget);
  }

  const items = [...pinned, ...topSitesList];
  const showAddTile = canAddMore && items.length < max;
  return { items, pinnedCount: pinned.length, showAddTile };
}

function closeShortcutMenu() {
  if (activeMenuContext?.triggerBtn) {
    activeMenuContext.triggerBtn.setAttribute('aria-expanded', 'false');
  }
  activeMenuContext = null;
  shortcutMenu.hidden = true;
}

function openShortcutMenu(item, indexInPinned, totalPinned, triggerBtn) {
  if (activeMenuContext?.triggerBtn === triggerBtn && !shortcutMenu.hidden) {
    closeShortcutMenu();
    return;
  }
  closeShortcutMenu();
  activeMenuContext = { item, indexInPinned, totalPinned, triggerBtn };
  triggerBtn.setAttribute('aria-expanded', 'true');

  const isCustom = item.kind === 'custom';
  menuEditBtn.hidden = !isCustom;
  menuPinBtn.hidden = isCustom;
  menuMovePrevBtn.hidden = !isCustom || indexInPinned <= 0;
  menuMoveNextBtn.hidden = !isCustom || indexInPinned >= totalPinned - 1;
  menuRemoveBtn.textContent = isCustom
    ? t('remove_shortcut', 'Remove')
    : t('hide_site', 'Hide site');

  shortcutMenu.hidden = false;
  const rect = triggerBtn.getBoundingClientRect();
  const menuRect = shortcutMenu.getBoundingClientRect();
  const margin = 8;
  let left = rect.right - menuRect.width;
  if (left < margin) left = margin;
  if (left + menuRect.width > window.innerWidth - margin) {
    left = window.innerWidth - menuRect.width - margin;
  }
  let top = rect.bottom + 4;
  if (top + menuRect.height > window.innerHeight - margin) {
    top = Math.max(margin, rect.top - menuRect.height - 4);
  }
  shortcutMenu.style.left = `${Math.round(left)}px`;
  shortcutMenu.style.top = `${Math.round(top)}px`;

  const firstVisible = Array.from(shortcutMenu.querySelectorAll('.shortcut-menu-item')).find(
    btn => !btn.hidden
  );
  firstVisible?.focus();
}

function clearDragIndicators() {
  for (const el of shortcutsGrid.querySelectorAll('.drop-before, .drop-after, .is-dragging')) {
    el.classList.remove('drop-before', 'drop-after', 'is-dragging');
  }
  dropTargetId = null;
}

function reorderCustomShortcuts(sourceId, targetId, position) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const list = [...currentSettings.customShortcuts];
  const fromIndex = list.findIndex(item => item.id === sourceId);
  if (fromIndex === -1) return;
  const [moved] = list.splice(fromIndex, 1);
  const toIndex = list.findIndex(item => item.id === targetId);
  if (toIndex === -1) return;
  const insertAt = position === 'after' ? toIndex + 1 : toIndex;
  list.splice(insertAt, 0, moved);
  updateSettings({ customShortcuts: list }, { immediate: true });
}

function moveCustomShortcutByOffset(shortcutId, offset) {
  const list = [...currentSettings.customShortcuts];
  const fromIndex = list.findIndex(item => item.id === shortcutId);
  const targetIndex = fromIndex + offset;
  if (fromIndex === -1 || targetIndex < 0 || targetIndex >= list.length) return;
  const [moved] = list.splice(fromIndex, 1);
  list.splice(targetIndex, 0, moved);
  updateSettings({ customShortcuts: list }, { immediate: true });
}

function createShortcutIconElement(item) {
  const wrap = document.createElement('span');
  wrap.className = 'shortcut-icon-wrap';
  wrap.setAttribute('aria-hidden', 'true');

  const createMonogram = () => {
    const mono = document.createElement('span');
    mono.className = 'shortcut-monogram';
    mono.textContent = getMonogramChar(item.title, item.url);
    return mono;
  };

  const faviconUrl = buildFaviconUrl(item.url);
  if (faviconUrl) {
    const img = document.createElement('img');
    img.className = 'shortcut-favicon';
    img.alt = '';
    img.loading = 'lazy';
    img.src = faviconUrl;
    img.addEventListener('error', () => {
      wrap.replaceChildren(createMonogram());
    });
    wrap.append(img);
  } else {
    wrap.append(createMonogram());
  }
  return wrap;
}

function renderShortcuts(settings) {
  shortcutsSection.hidden = !settings.showShortcuts;
  if (!settings.showShortcuts) {
    closeShortcutMenu();
    return;
  }

  const { items, pinnedCount, showAddTile } = computeShortcutSlots(settings);
  const fragment = document.createDocumentFragment();

  items.forEach((item, index) => {
    const tile = document.createElement('div');
    tile.className = 'shortcut-tile';
    tile.setAttribute('role', 'listitem');
    tile.dataset.shortcutKind = item.kind;
    tile.dataset.shortcutId = item.id;

    const isCustom = item.kind === 'custom';
    if (isCustom) {
      tile.draggable = true;
      tile.addEventListener('dragstart', event => {
        draggedShortcutId = item.id;
        closeShortcutMenu();
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', item.id);
        }
        requestAnimationFrame(() => tile.classList.add('is-dragging'));
      });

      tile.addEventListener('dragover', event => {
        if (!draggedShortcutId || draggedShortcutId === item.id) return;
        event.preventDefault();
        if (event.dataTransfer) {
          event.dataTransfer.dropEffect = 'move';
        }
        const rect = tile.getBoundingClientRect();
        const nextPos = event.clientX < rect.left + rect.width / 2 ? 'before' : 'after';
        if (dropTargetId !== item.id || dropPosition !== nextPos) {
          for (const el of shortcutsGrid.querySelectorAll('.drop-before, .drop-after')) {
            el.classList.remove('drop-before', 'drop-after');
          }
          dropTargetId = item.id;
          dropPosition = nextPos;
          tile.classList.add(nextPos === 'before' ? 'drop-before' : 'drop-after');
        }
      });

      tile.addEventListener('drop', event => {
        if (!draggedShortcutId || draggedShortcutId === item.id) return;
        event.preventDefault();
        const sourceId = draggedShortcutId;
        const targetId = item.id;
        const pos = dropPosition;
        draggedShortcutId = null;
        clearDragIndicators();
        reorderCustomShortcuts(sourceId, targetId, pos);
      });

      tile.addEventListener('dragend', () => {
        draggedShortcutId = null;
        clearDragIndicators();
      });
    }

    const link = document.createElement('a');
    link.className = 'shortcut-link';
    link.href = item.url;
    link.title = item.title;
    link.draggable = false;
    if (settings.shortcutsOpenInNewTab) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    const titleSpan = document.createElement('span');
    titleSpan.className = 'shortcut-title';
    titleSpan.textContent = item.title;

    link.append(createShortcutIconElement(item), titleSpan);

    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'shortcut-more-btn';
    moreBtn.setAttribute('aria-haspopup', 'menu');
    moreBtn.setAttribute('aria-expanded', 'false');
    moreBtn.setAttribute('aria-label', t('shortcut_more_actions', 'More actions for $1', [item.title]));
    moreBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="12" cy="19" r="1.75"/></svg>';
    moreBtn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      openShortcutMenu(item, index, pinnedCount, moreBtn);
    });

    tile.append(link, moreBtn);
    fragment.append(tile);
  });

  if (showAddTile) {
    const addTile = document.createElement('div');
    addTile.className = 'shortcut-tile';
    addTile.setAttribute('role', 'listitem');

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'shortcut-add-btn';
    addBtn.setAttribute('aria-label', t('add_shortcut', 'Add shortcut'));

    const iconWrap = document.createElement('span');
    iconWrap.className = 'shortcut-icon-wrap';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>';

    const labelSpan = document.createElement('span');
    labelSpan.className = 'shortcut-title';
    labelSpan.textContent = t('add_shortcut', 'Add shortcut');

    addBtn.append(iconWrap, labelSpan);
    addBtn.addEventListener('click', () => openShortcutDialog(null));
    addTile.append(addBtn);
    fragment.append(addTile);
  }

  shortcutsGrid.replaceChildren(fragment);
}

function openShortcutDialog(shortcut = null) {
  closeShortcutMenu();
  editingShortcutId = shortcut ? shortcut.id : null;
  shortcutDialogTitle.textContent = shortcut
    ? t('edit_shortcut', 'Edit shortcut')
    : t('add_shortcut', 'Add shortcut');
  shortcutNameInput.value = shortcut ? shortcut.title : '';
  shortcutUrlInput.value = shortcut ? shortcut.url : '';
  shortcutDialogError.textContent = '';

  if (!shortcutDialog.open) {
    shortcutDialog.showModal();
  }
  shortcutUrlInput.focus();
}

function closeShortcutDialog() {
  editingShortcutId = null;
  shortcutDialogError.textContent = '';
  if (shortcutDialog.open) {
    shortcutDialog.close();
  }
}

// Search suggestions UI & fetch controller
function closeSuggestions({ restoreOriginal = false } = {}) {
  if (restoreOriginal && highlightedSuggestionIndex !== -1) {
    searchInput.value = originalTypedQuery;
  }
  activeSuggestions = [];
  highlightedSuggestionIndex = -1;
  searchSuggestionsList.hidden = true;
  searchSuggestionsList.replaceChildren();
  searchBoxWrap.classList.remove('is-open');
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.removeAttribute('aria-activedescendant');
}

function cancelPendingSuggestionFetch({ abortInFlight = true } = {}) {
  if (suggestDebounceTimer) {
    clearTimeout(suggestDebounceTimer);
    suggestDebounceTimer = null;
  }
  if (abortInFlight) {
    for (const controller of activeSuggestControllers) {
      controller.abort();
    }
    activeSuggestControllers.clear();
  }
  suggestRequestSeq += 1;
}

function warmSuggestionConnection(settings = currentSettings) {
  if (!settings.showSearch || !settings.showSearchSuggestions) return;
  const provider = getEffectiveSuggestionProvider(settings);
  if (provider && hasOrigin(provider.origin)) {
    SUGGESTIONS.preconnect(provider.id);
  }
}

function createSuggestionContent(suggestion, query) {
  const textSpan = document.createElement('span');
  textSpan.className = 'suggestion-text';
  const trimmedQuery = query.trim();
  if (
    trimmedQuery &&
    suggestion.toLowerCase().startsWith(trimmedQuery.toLowerCase())
  ) {
    const matchSpan = document.createElement('span');
    matchSpan.className = 'suggestion-match';
    matchSpan.textContent = suggestion.slice(0, trimmedQuery.length);

    const restSpan = document.createElement('span');
    restSpan.className = 'suggestion-rest';
    restSpan.textContent = suggestion.slice(trimmedQuery.length);
    textSpan.append(matchSpan, restSpan);
  } else {
    const restSpan = document.createElement('span');
    restSpan.className = 'suggestion-rest';
    restSpan.textContent = suggestion;
    textSpan.append(restSpan);
  }
  return textSpan;
}

function renderSuggestions(items, query) {
  activeSuggestions = items;
  highlightedSuggestionIndex = -1;
  searchInput.removeAttribute('aria-activedescendant');

  if (!items.length || document.activeElement !== searchInput) {
    searchSuggestionsList.hidden = true;
    searchSuggestionsList.replaceChildren();
    searchBoxWrap.classList.remove('is-open');
    searchInput.setAttribute('aria-expanded', 'false');
    return;
  }

  const fragment = document.createDocumentFragment();
  items.forEach((suggestion, index) => {
    const li = document.createElement('li');
    li.id = `search-suggestion-${index}`;
    li.className = 'suggestion-item';
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', 'false');

    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'suggestion-icon');
    icon.setAttribute('width', '18');
    icon.setAttribute('height', '18');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('aria-hidden', 'true');
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '7');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'm20 20-3.5-3.5');
    icon.append(circle, path);

    li.append(icon, createSuggestionContent(suggestion, query));

    li.addEventListener('mouseenter', () => {
      updateHighlightedSuggestion(index, { syncInput: false });
    });

    li.addEventListener('mousedown', event => {
      event.preventDefault();
      searchInput.value = suggestion;
      closeSuggestions();
      searchForm.requestSubmit();
    });

    fragment.append(li);
  });

  searchSuggestionsList.replaceChildren(fragment);
  searchSuggestionsList.hidden = false;
  searchBoxWrap.classList.add('is-open');
  searchInput.setAttribute('aria-expanded', 'true');
}

function updateHighlightedSuggestion(nextIndex, { syncInput = true } = {}) {
  if (!activeSuggestions.length) return;
  if (highlightedSuggestionIndex === -1 && nextIndex !== -1 && syncInput) {
    originalTypedQuery = searchInput.value;
  }

  highlightedSuggestionIndex = nextIndex;
  const optionEls = searchSuggestionsList.querySelectorAll('.suggestion-item');
  optionEls.forEach((el, idx) => {
    const selected = idx === highlightedSuggestionIndex;
    el.setAttribute('aria-selected', selected ? 'true' : 'false');
  });

  if (highlightedSuggestionIndex === -1) {
    searchInput.removeAttribute('aria-activedescendant');
    if (syncInput) {
      searchInput.value = originalTypedQuery;
    }
  } else {
    const activeId = `search-suggestion-${highlightedSuggestionIndex}`;
    searchInput.setAttribute('aria-activedescendant', activeId);
    if (syncInput) {
      searchInput.value = activeSuggestions[highlightedSuggestionIndex];
    }
  }
}

async function executeSuggestionFetch(provider, query, seq) {
  lastSuggestFetchAt = performance.now();
  // Cap concurrent in-flight requests to avoid flooding while allowing recent prefix responses to populate cache.
  while (activeSuggestControllers.size >= 2) {
    const oldest = activeSuggestControllers.values().next().value;
    if (!oldest) break;
    oldest.abort();
    activeSuggestControllers.delete(oldest);
  }

  const controller = new AbortController();
  activeSuggestControllers.add(controller);
  try {
    const list = await SUGGESTIONS.fetchSuggestions(provider.id, query, {
      signal: controller.signal,
    });
    if (controller.signal.aborted) return;

    const currentQuery = searchInput.value.trim();
    if (!currentQuery) return;

    if (seq === suggestRequestSeq && currentQuery === query) {
      lastRenderedSuggestSeq = seq;
      renderSuggestions(list, query);
    } else if (seq > lastRenderedSuggestSeq && currentQuery.toLowerCase().startsWith(query.toLowerCase())) {
      // Earlier prefix returned before the latest request finished: show matching items immediately.
      const filtered = SUGGESTIONS.filterMatchingSuggestions(list, currentQuery);
      if (filtered.length > 0) {
        lastRenderedSuggestSeq = seq;
        renderSuggestions(filtered, currentQuery);
      }
    }
  } catch {
    if (seq === suggestRequestSeq) {
      closeSuggestions();
    }
  } finally {
    activeSuggestControllers.delete(controller);
  }
}

function scheduleSuggestionFetch(rawQuery) {
  if (suggestDebounceTimer) {
    clearTimeout(suggestDebounceTimer);
    suggestDebounceTimer = null;
  }

  if (
    !currentSettings.showSearch ||
    !currentSettings.showSearchSuggestions ||
    aiModeActive ||
    isComposing
  ) {
    cancelPendingSuggestionFetch({ abortInFlight: true });
    closeSuggestions();
    return;
  }

  const provider = getEffectiveSuggestionProvider(currentSettings);
  if (!provider || !hasOrigin(provider.origin)) {
    cancelPendingSuggestionFetch({ abortInFlight: true });
    closeSuggestions();
    return;
  }

  const query = rawQuery.trim();
  if (!query || query.length > 200 || SUGGESTIONS.looksLikeUrl(query)) {
    cancelPendingSuggestionFetch({ abortInFlight: true });
    closeSuggestions();
    return;
  }

  suggestRequestSeq += 1;
  const seq = suggestRequestSeq;

  // 1. Instant 0ms synchronous cache hit (e.g. backspace or re-focus)
  const exactCached = SUGGESTIONS.getCachedSuggestions(provider.id, query);
  if (exactCached) {
    lastRenderedSuggestSeq = seq;
    renderSuggestions(exactCached, query);
    return;
  }

  // 2. Optimistic 0ms prefix filtering while fresh network suggestions are fetched
  const prefixFallback = SUGGESTIONS.getCachedPrefixFallback(provider.id, query);
  if (prefixFallback.length > 0) {
    renderSuggestions(prefixFallback, query);
  } else if (activeSuggestions.length > 0) {
    const filteredCurrent = SUGGESTIONS.filterMatchingSuggestions(activeSuggestions, query);
    if (filteredCurrent.length > 0) {
      renderSuggestions(filteredCurrent, query);
    }
  }

  // 3. Leading-edge immediate fetch after idle; crisp 45ms coalesce during rapid typing
  const elapsed = performance.now() - lastSuggestFetchAt;
  if (elapsed >= SUGGEST_LEADING_IDLE_MS) {
    executeSuggestionFetch(provider, query, seq);
  } else {
    suggestDebounceTimer = setTimeout(() => {
      suggestDebounceTimer = null;
      if (seq !== suggestRequestSeq) return;
      executeSuggestionFetch(provider, query, seq);
    }, SUGGEST_COALESCE_MS);
  }
}

function validateCustomSearchUrl(rawUrl) {
  const template = (rawUrl || '').trim();
  if (!template) {
    return { valid: false, empty: true };
  }
  if (!template.includes('%s') && !template.includes('{query}')) {
    return { valid: false, empty: false };
  }
  try {
    const testUrl = template.replaceAll('%s', 'test').replaceAll('{query}', 'test');
    const parsed = new URL(testUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false, empty: false };
    }
    return { valid: true, template, host: parsed.hostname };
  } catch {
    return { valid: false, empty: false };
  }
}

function buildSearchTargetUrl(settings, query) {
  if (settings.searchEngine === 'chrome_default') {
    return null;
  }

  const encoded = encodeURIComponent(query);
  if (settings.searchEngine === 'custom') {
    const check = validateCustomSearchUrl(settings.customSearchUrl);
    if (!check.valid) {
      throw new Error('INVALID_CUSTOM_SEARCH_URL');
    }
    return check.template.replaceAll('%s', encoded).replaceAll('{query}', encoded);
  }

  const engine = THEME.SEARCH_ENGINES.find(item => item.id === settings.searchEngine);
  if (!engine?.urlTemplate) {
    return null;
  }
  return engine.urlTemplate.replaceAll('%s', encoded);
}

function generateCustomAiId() {
  if (globalThis.crypto?.randomUUID) {
    return `ai_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `ai_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function getActiveAiProviders(settings) {
  const enabledSet = new Set(settings.enabledAiProviders);
  const builtins = THEME.AI_PROVIDERS.filter(p => enabledSet.has(p.id)).map(p => ({
    id: p.id,
    name: t(p.nameKey, p.fallbackName),
    shortName: t(p.shortNameKey, p.fallbackShortName),
    urlTemplate: p.urlTemplate,
    isCustom: false,
  }));
  const customs = settings.customAiProviders.map(item => ({
    id: item.id,
    name: item.name,
    shortName: item.name,
    urlTemplate: item.url,
    host: item.host,
    isCustom: true,
  }));
  return [...builtins, ...customs];
}

function getSelectedAiProvider(settings) {
  const list = getActiveAiProviders(settings);
  return list.find(provider => provider.id === settings.aiProvider) || list[0] || null;
}

function buildAiTargetUrl(settings, query) {
  const provider = getSelectedAiProvider(settings);
  if (!provider?.urlTemplate) {
    throw new Error('INVALID_CUSTOM_SEARCH_URL');
  }
  const encoded = encodeURIComponent(query);
  return provider.urlTemplate.replaceAll('%s', encoded).replaceAll('{query}', encoded);
}

function syncAiMenuPosition() {
  if (aiModeMenu.hidden) return;
  aiModeMenu.style.top = `${searchBoxWrap.offsetHeight + 6}px`;
  aiModeMenu.classList.toggle('is-align-start', activeAiPickerBtn === aiFooterPickerBtn);
}

function syncAiMenuActiveVisual() {
  const items = aiModeMenu.querySelectorAll('.ai-mode-option');
  items.forEach((el, idx) => {
    el.classList.toggle('is-active', idx === aiMenuActiveIndex);
  });
  if (activeAiPickerBtn) {
    if (aiMenuActiveIndex >= 0 && items[aiMenuActiveIndex]) {
      const activeEl = items[aiMenuActiveIndex];
      activeAiPickerBtn.setAttribute('aria-activedescendant', activeEl.id);
      activeEl.scrollIntoView({ block: 'nearest' });
    } else {
      activeAiPickerBtn.removeAttribute('aria-activedescendant');
    }
  }
}

function closeAiModeMenu({ restoreFocus = false } = {}) {
  if (aiModeMenu.hidden) return;
  const trigger = activeAiPickerBtn;
  aiModeMenu.hidden = true;
  aiMenuActiveIndex = -1;
  activeAiPickerBtn = null;
  for (const btn of [aiInlinePickerBtn, aiFooterPickerBtn]) {
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('aria-activedescendant');
  }
  if (restoreFocus && trigger && !trigger.hidden) {
    trigger.focus();
  }
}

function selectAiProviderFromMenu(providerId) {
  aiModeActive = true;
  searchStatus.textContent = '';
  cancelPendingSuggestionFetch();
  closeSuggestions();
  closeAiModeMenu();
  if (currentSettings.aiProvider !== providerId) {
    updateSettings({ aiProvider: providerId }, { immediate: true });
  } else {
    syncAiModeUi(currentSettings);
  }
  searchInput.focus();
}

function openAiModeMenu(triggerBtn) {
  if (!currentSettings.showSearch || !currentSettings.showAiMode || !aiModeActive) return;
  aiMenuProviders = getActiveAiProviders(currentSettings);
  if (aiMenuProviders.length <= 1) return;

  closeSuggestions();
  closeShortcutMenu();
  activeAiPickerBtn = triggerBtn;

  const fragment = document.createDocumentFragment();
  aiMenuProviders.forEach((provider, idx) => {
    const li = document.createElement('li');
    li.id = `ai-mode-opt-${idx}`;
    li.className = 'ai-mode-option';
    li.setAttribute('role', 'option');
    li.setAttribute(
      'aria-selected',
      provider.id === currentSettings.aiProvider ? 'true' : 'false'
    );

    const check = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    check.setAttribute('class', 'ai-mode-option-check');
    check.setAttribute('viewBox', '0 0 24 24');
    check.setAttribute('fill', 'none');
    check.setAttribute('stroke', 'currentColor');
    check.setAttribute('stroke-width', '2.5');
    check.setAttribute('stroke-linecap', 'round');
    check.setAttribute('stroke-linejoin', 'round');
    check.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M20 6 9 17l-5-5');
    check.append(path);

    const text = document.createElement('span');
    text.className = 'ai-mode-option-text';
    text.textContent = provider.name;

    li.append(text, check);
    li.addEventListener('mouseenter', () => {
      aiMenuActiveIndex = idx;
      syncAiMenuActiveVisual();
    });
    li.addEventListener('mousedown', event => {
      event.preventDefault();
      selectAiProviderFromMenu(provider.id);
    });
    fragment.append(li);
  });

  aiModeMenu.replaceChildren(fragment);
  aiModeMenu.hidden = false;
  syncAiMenuPosition();
  triggerBtn.setAttribute('aria-expanded', 'true');
  aiMenuActiveIndex = Math.max(
    0,
    aiMenuProviders.findIndex(provider => provider.id === currentSettings.aiProvider)
  );
  syncAiMenuActiveVisual();
}

function getSearchPlaceholder(settings) {
  if (aiModeActive && settings.showAiMode) {
    const provider = getSelectedAiProvider(settings);
    if (provider) {
      return t('ask_ai', 'Ask $1', [provider.name]);
    }
  }
  const defaultLabel = t('search_label', 'Search the web');
  if (settings.searchEngine === 'chrome_default') {
    return defaultLabel;
  }
  if (settings.searchEngine === 'custom') {
    const check = validateCustomSearchUrl(settings.customSearchUrl);
    return check.valid ? t('search_with', 'Search $1', [check.host]) : defaultLabel;
  }
  const engine = THEME.SEARCH_ENGINES.find(item => item.id === settings.searchEngine);
  if (!engine) return defaultLabel;
  const engineName = t(engine.nameKey, engine.fallbackName);
  return t('search_with', 'Search $1', [engineName]);
}

function syncSearchInputLayout(settings = currentSettings) {
  const inAi = aiModeActive && settings.showAiMode && settings.showSearch;
  const expanded = inAi && searchInput.value.length > 0;
  const wasExpanded = searchBoxWrap.classList.contains('is-ai-expanded');

  if (wasExpanded !== expanded && !aiModeMenu.hidden) {
    closeAiModeMenu();
  }

  searchBoxWrap.classList.toggle('is-ai-expanded', expanded);
  aiInlinePickerBtn.hidden = !(inAi && !expanded);
  aiComposerBar.hidden = !expanded;
  aiSendBtn.disabled = searchInput.value.trim().length === 0;

  if (expanded) {
    searchInput.style.height = 'auto';
    const minHeight = 72;
    const maxHeight = 216;
    const nextHeight = Math.min(maxHeight, Math.max(minHeight, searchInput.scrollHeight));
    searchInput.style.height = `${nextHeight}px`;
  } else {
    searchInput.style.height = '';
  }

  if (!aiModeMenu.hidden) {
    syncAiMenuPosition();
  }
}

function syncAiModeUi(settings) {
  if (!settings.showSearch || !settings.showAiMode) {
    aiModeActive = false;
    closeAiModeMenu();
    searchBoxWrap.classList.remove('is-ai-mode', 'is-ai-expanded');
    searchModeBtn.setAttribute('aria-hidden', 'true');
    searchModeBtn.setAttribute('aria-pressed', 'false');
    searchModeBtn.tabIndex = -1;
    searchModeBtn.removeAttribute('title');
    searchModeBtn.removeAttribute('aria-label');
    aiInlinePickerBtn.hidden = true;
    aiComposerBar.hidden = true;
    searchInput.style.height = '';
  } else {
    const activeProviders = getActiveAiProviders(settings);
    const provider = getSelectedAiProvider(settings);
    const canSwitch = activeProviders.length > 1;
    const modeLabel = aiModeActive
      ? t('ai_switch_to_search', 'Switch to web search')
      : t('ai_switch_to_ai', 'Switch to AI mode');

    searchModeBtn.removeAttribute('aria-hidden');
    searchModeBtn.tabIndex = 0;
    searchModeBtn.setAttribute('aria-pressed', aiModeActive ? 'true' : 'false');
    searchModeBtn.setAttribute('aria-label', modeLabel);
    searchModeBtn.title = modeLabel;
    searchBoxWrap.classList.toggle('is-ai-mode', aiModeActive);

    const inlineLabel = provider ? provider.shortName : '';
    const footerLabel = provider ? provider.name : '';
    aiInlinePickerBtn.querySelector('.ai-picker-label').textContent = inlineLabel;
    aiFooterPickerBtn.querySelector('.ai-picker-label').textContent = footerLabel;
    aiInlinePickerBtn.disabled = !canSwitch;
    aiFooterPickerBtn.disabled = !canSwitch;
    aiInlinePickerBtn.title = footerLabel;
    aiFooterPickerBtn.title = footerLabel;

    if (!aiModeActive) {
      closeAiModeMenu();
    }
    syncSearchInputLayout(settings);
  }

  const searchLabel = getSearchPlaceholder(settings);
  searchInput.placeholder = searchLabel;
  searchInput.setAttribute('aria-label', searchLabel);
}

function renderAiDrawerControls(settings) {
  const totalActive = settings.enabledAiProviders.length + settings.customAiProviders.length;

  aiServicesSelect.setSelection(settings.enabledAiProviders, {
    lockLast: totalActive <= 1,
  });

  // Custom AI providers list
  aiCustomList.hidden = settings.customAiProviders.length === 0;
  const customFrag = document.createDocumentFragment();
  for (const item of settings.customAiProviders) {
    const row = document.createElement('div');
    row.className = 'ai-custom-item';

    const meta = document.createElement('div');
    meta.className = 'ai-custom-meta';
    const nameEl = document.createElement('span');
    nameEl.className = 'ai-custom-name';
    nameEl.textContent = item.name;
    const hostEl = document.createElement('span');
    hostEl.className = 'ai-custom-host';
    hostEl.textContent = item.host || item.url;
    meta.append(nameEl, hostEl);

    const actions = document.createElement('div');
    actions.className = 'ai-custom-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'ai-custom-icon-btn';
    editBtn.setAttribute('aria-label', t('edit_custom_ai', 'Edit custom AI'));
    editBtn.title = t('edit_custom_ai', 'Edit custom AI');
    editBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    editBtn.addEventListener('click', () => openAiDialog(item));

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'ai-custom-icon-btn ai-custom-icon-btn-danger';
    removeBtn.setAttribute('aria-label', t('remove_shortcut', 'Remove'));
    removeBtn.title = t('remove_shortcut', 'Remove');
    removeBtn.disabled = totalActive <= 1;
    removeBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    removeBtn.addEventListener('click', () => {
      if (currentSettings.enabledAiProviders.length + currentSettings.customAiProviders.length <= 1) {
        return;
      }
      const prevList = [...currentSettings.customAiProviders];
      const nextList = prevList.filter(entry => entry.id !== item.id);
      updateSettings({ customAiProviders: nextList }, { immediate: true });
      showToast(t('ai_removed', 'AI service removed'), () => {
        updateSettings({ customAiProviders: prevList }, { immediate: true });
      });
    });

    actions.append(editBtn, removeBtn);
    row.append(meta, actions);
    customFrag.append(row);
  }
  aiCustomList.replaceChildren(customFrag);
  drawerAddAiBtn.disabled = settings.customAiProviders.length >= 20;
}

function openAiDialog(provider = null) {
  editingAiProviderId = provider ? provider.id : null;
  aiDialogTitle.textContent = provider
    ? t('edit_custom_ai', 'Edit custom AI')
    : t('add_custom_ai', 'Add custom AI');
  aiNameInput.value = provider ? provider.name : '';
  aiUrlInput.value = provider ? provider.url : '';
  aiDialogError.textContent = '';

  if (!aiDialog.open) {
    aiDialog.showModal();
  }
  aiUrlInput.focus();
}

function closeAiDialog() {
  editingAiProviderId = null;
  aiDialogError.textContent = '';
  if (aiDialog.open) {
    aiDialog.close();
  }
}

function syncColorPickerControls(hex) {
  const normalized = THEME.normalizeHex(hex);
  const { r, g, b } = THEME.hexToRgb(normalized);
  const { h } = THEME.rgbToHsl(r, g, b);

  document.documentElement.style.setProperty('--hue-preview', normalized);
  hueSlider.value = String(h);
  nativeColorInput.value = normalized;
  if (document.activeElement !== hexColorInput) {
    hexColorInput.value = normalized.toUpperCase();
  }

  if (customDiscEl) {
    const customTheme = THEME.buildCustomTheme(normalized);
    customDiscEl.style.setProperty(
      '--custom-disc-bg',
      `light-dark(${customTheme.light.accentSoft}, ${customTheme.dark.accentSoft})`
    );
    customDiscEl.style.setProperty(
      '--custom-disc-fg',
      `light-dark(${customTheme.light.accentSoftFg}, ${customTheme.dark.accentSoftFg})`
    );
  }
}

function syncUiFromSettings(settings) {
  // Appearance mode radios
  for (const input of modeInputs) {
    input.checked = input.value === settings.mode;
  }

  // Swatch selection states & roving tabindex
  const tiles = swatchGrid.querySelectorAll('.swatch-tile');
  for (const tile of tiles) {
    const isSelected = tile.dataset.themeId === settings.themeId;
    tile.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    tile.tabIndex = isSelected ? 0 : -1;
  }

  syncColorPickerControls(settings.customColor);

  // Greeting / Heading
  showGreetingToggle.checked = settings.showGreeting;
  greetingControls.hidden = !settings.showGreeting;
  for (const input of greetingModeInputs) {
    input.checked = input.value === settings.greetingMode;
  }
  greetingCustomWrap.hidden = settings.greetingMode !== 'custom';
  greetingClockWrap.hidden = settings.greetingMode !== 'clock';
  greetingTimeWrap.hidden = settings.greetingMode !== 'time_greeting';
  clock24hToggle.checked = settings.clock24Hour;
  clockSecondsToggle.checked = settings.clockShowSeconds;
  clockDateToggle.checked = settings.clockShowDate;
  if (document.activeElement !== greetingInput) {
    greetingInput.value = settings.greeting;
  }
  if (document.activeElement !== greetingNameInput) {
    greetingNameInput.value = settings.greetingName;
  }
  greetingResetBtn.disabled = settings.greeting === THEME.DEFAULT_GREETING;
  renderGreeting(settings);

  // Search box & provider
  showSearchToggle.checked = settings.showSearch;
  searchForm.hidden = !settings.showSearch;
  searchStatus.hidden = !settings.showSearch;
  searchControls.hidden = !settings.showSearch;
  searchEngineSelect.setValue(settings.searchEngine);
  customSearchWrap.hidden = settings.searchEngine !== 'custom';
  if (document.activeElement !== customSearchInput) {
    customSearchInput.value = settings.customSearchUrl;
  }
  if (settings.searchEngine !== 'custom') {
    customSearchError.textContent = '';
  }

  // Search suggestions controls
  showSuggestionsToggle.checked = settings.showSearchSuggestions;
  const needsSourcePicker =
    settings.showSearchSuggestions && THEME.engineNeedsSuggestionSource(settings.searchEngine);
  suggestionSourceWrap.hidden = !needsSourcePicker;
  suggestionSourceSelect.setValue(settings.suggestionProvider);

  const effectiveProvider = getEffectiveSuggestionProvider(settings);
  const effectiveProviderName = t(effectiveProvider.nameKey, effectiveProvider.fallbackName);
  const missingSuggestionOrigin =
    settings.showSearchSuggestions && !hasOrigin(effectiveProvider.origin);
  suggestionPermBanner.hidden = !missingSuggestionOrigin;
  if (missingSuggestionOrigin) {
    suggestionPermText.textContent = t(
      'suggestion_perm_needed',
      'Allow access to $1 to show suggestions.',
      [effectiveProviderName]
    );
  }
  if (!settings.showSearchSuggestions) {
    suggestionPermError.textContent = '';
    cancelPendingSuggestionFetch();
    closeSuggestions();
  }

  // AI mode controls
  showAiToggle.checked = settings.showAiMode;
  aiControls.hidden = !settings.showAiMode;
  if (settings.showAiMode) {
    renderAiDrawerControls(settings);
  }
  syncAiModeUi(settings);

  // Shortcuts controls & grid
  showShortcutsToggle.checked = settings.showShortcuts;
  shortcutsControls.hidden = !settings.showShortcuts;
  shortcutsNewTabToggle.checked = settings.shortcutsOpenInNewTab;
  if (document.activeElement !== maxShortcutsInput) {
    maxShortcutsInput.value = String(settings.maxShortcuts);
  }
  maxShortcutsDecBtn.disabled = settings.maxShortcuts <= THEME.MAX_SHORTCUTS_MIN;
  maxShortcutsIncBtn.disabled = settings.maxShortcuts >= THEME.MAX_SHORTCUTS_MAX;
  if (document.activeElement !== shortcutsPerRowInput) {
    shortcutsPerRowInput.value = String(settings.shortcutsPerRow);
  }
  shortcutsPerRowDecBtn.disabled = settings.shortcutsPerRow <= THEME.SHORTCUTS_PER_ROW_MIN;
  shortcutsPerRowIncBtn.disabled = settings.shortcutsPerRow >= THEME.SHORTCUTS_PER_ROW_MAX;
  const topSitesGranted = hasPermission('topSites');
  fillTopSitesToggle.checked = settings.fillWithTopSites && topSitesGranted;
  drawerAddShortcutBtn.disabled = settings.customShortcuts.length >= settings.maxShortcuts;
  grantFaviconBtn.hidden = hasPermission('favicon');
  restoreTopSitesBtn.hidden =
    !(settings.fillWithTopSites && topSitesGranted && settings.hiddenTopSites.length > 0);
  if (!settings.showShortcuts) {
    shortcutsPermError.textContent = '';
  }
  renderShortcuts(settings);

  // Background
  syncBackgroundDisplay(settings);
}

function updateSettings(patch, { immediate = false } = {}) {
  currentSettings = THEME.applySettingsToDocument({
    ...currentSettings,
    ...patch,
  });
  syncUiFromSettings(currentSettings);
  if (immediate) {
    if (persistTimer) {
      clearTimeout(persistTimer);
      persistTimer = null;
    }
    persistSettings(currentSettings);
  } else {
    schedulePersist(currentSettings);
  }
}

// Appearance mode toggle handlers
for (const input of modeInputs) {
  input.addEventListener('change', () => {
    if (input.checked) {
      updateSettings({ mode: input.value }, { immediate: true });
    }
  });
}

// Custom color picker handlers
colorPickerCloseBtn.addEventListener('click', () => {
  colorPickerCard.hidden = true;
  customTileBtn?.focus();
});

hueSlider.addEventListener('input', () => {
  const hue = Number(hueSlider.value);
  const hex = THEME.hslToHex(hue, 84, 52);
  updateSettings({ themeId: 'custom', customColor: hex }, { immediate: false });
});

hueSlider.addEventListener('change', () => {
  persistSettings(currentSettings);
});

nativeColorInput.addEventListener('input', () => {
  const hex = THEME.normalizeHex(nativeColorInput.value);
  updateSettings({ themeId: 'custom', customColor: hex }, { immediate: false });
});

nativeColorInput.addEventListener('change', () => {
  persistSettings(currentSettings);
});

hexColorInput.addEventListener('input', () => {
  const raw = hexColorInput.value.trim();
  if (/^#?[0-9a-fA-F]{6}$/.test(raw)) {
    const hex = THEME.normalizeHex(raw);
    updateSettings({ themeId: 'custom', customColor: hex }, { immediate: true });
  }
});

hexColorInput.addEventListener('blur', () => {
  const raw = hexColorInput.value.trim();
  if (/^#?[0-9a-fA-F]{3}$/.test(raw) || /^#?[0-9a-fA-F]{6}$/.test(raw)) {
    const hex = THEME.normalizeHex(raw);
    hexColorInput.value = hex.toUpperCase();
    updateSettings({ themeId: 'custom', customColor: hex }, { immediate: true });
  } else {
    hexColorInput.value = currentSettings.customColor.toUpperCase();
  }
});

// Background image handlers
async function handleSelectedImageFile(file) {
  bgError.textContent = '';
  if (!file) return;

  try {
    const processedBlob = await optimizeImageFile(file);
    await saveWallpaperBlob(processedBlob);
    const updatedAt = Date.now();
    updateSettings(
      { hasBackground: true, backgroundUpdatedAt: updatedAt },
      { immediate: true }
    );
  } catch {
    bgError.textContent = t(
      'background_error',
      "Couldn't load that image. Please choose a valid image file."
    );
  } finally {
    bgFileInput.value = '';
  }
}

bgDropzone.addEventListener('click', () => bgFileInput.click());
bgChangeBtn.addEventListener('click', () => bgFileInput.click());

bgFileInput.addEventListener('change', async () => {
  const [file] = bgFileInput.files || [];
  await handleSelectedImageFile(file);
});

bgDropzone.addEventListener('dragover', event => {
  event.preventDefault();
  bgDropzone.classList.add('is-dragover');
});

bgDropzone.addEventListener('dragleave', () => {
  bgDropzone.classList.remove('is-dragover');
});

bgDropzone.addEventListener('drop', async event => {
  event.preventDefault();
  bgDropzone.classList.remove('is-dragover');
  const [file] = event.dataTransfer?.files || [];
  await handleSelectedImageFile(file);
});

bgRemoveBtn.addEventListener('click', async () => {
  bgError.textContent = '';
  try {
    await deleteWallpaperBlob();
  } catch {
    // Proceed even if IndexedDB deletion fails.
  }
  updateSettings(
    { hasBackground: false, backgroundUpdatedAt: Date.now() },
    { immediate: true }
  );
});

bgDimSlider.addEventListener('input', () => {
  const dim = Number(bgDimSlider.value);
  bgDimSlider.style.setProperty('--slider-pct', `${(dim / THEME.BG_DIM_MAX) * 100}%`);
  bgDimValue.textContent = `${dim}%`;
  updateSettings({ backgroundDim: dim }, { immediate: false });
});

bgDimSlider.addEventListener('change', () => {
  persistSettings(currentSettings);
});

bgBlurSlider.addEventListener('input', () => {
  const blur = Number(bgBlurSlider.value);
  bgBlurSlider.style.setProperty('--slider-pct', `${(blur / THEME.BG_BLUR_MAX) * 100}%`);
  bgBlurValue.textContent = `${blur}px`;
  updateSettings({ backgroundBlur: blur }, { immediate: false });
});

bgBlurSlider.addEventListener('change', () => {
  persistSettings(currentSettings);
});

// Greeting visibility, mode & input handlers
showGreetingToggle.addEventListener('change', () => {
  updateSettings({ showGreeting: showGreetingToggle.checked }, { immediate: true });
});

for (const input of greetingModeInputs) {
  input.addEventListener('change', () => {
    if (input.checked) {
      updateSettings({ greetingMode: input.value }, { immediate: true });
    }
  });
}

greetingInput.addEventListener('input', () => {
  updateSettings({ greeting: greetingInput.value }, { immediate: false });
});

greetingInput.addEventListener('change', () => {
  persistSettings(currentSettings);
});

greetingResetBtn.addEventListener('click', () => {
  greetingInput.value = THEME.DEFAULT_GREETING;
  updateSettings({ greeting: THEME.DEFAULT_GREETING }, { immediate: true });
  greetingInput.focus();
});

clock24hToggle.addEventListener('change', () => {
  updateSettings({ clock24Hour: clock24hToggle.checked }, { immediate: true });
});

clockSecondsToggle.addEventListener('change', () => {
  updateSettings({ clockShowSeconds: clockSecondsToggle.checked }, { immediate: true });
});

clockDateToggle.addEventListener('change', () => {
  updateSettings({ clockShowDate: clockDateToggle.checked }, { immediate: true });
});

greetingNameInput.addEventListener('input', () => {
  updateSettings({ greetingName: greetingNameInput.value }, { immediate: false });
});

greetingNameInput.addEventListener('change', () => {
  persistSettings(currentSettings);
});

// Search box visibility, engine & suggestions handlers
showSearchToggle.addEventListener('change', () => {
  searchStatus.textContent = '';
  if (!showSearchToggle.checked) {
    cancelPendingSuggestionFetch();
    closeSuggestions();
    closeAllFusedSelects();
  }
  updateSettings({ showSearch: showSearchToggle.checked }, { immediate: true });
});

customSearchInput.addEventListener('input', () => {
  const value = customSearchInput.value;
  const check = validateCustomSearchUrl(value);
  if (check.valid || check.empty) {
    customSearchError.textContent = '';
  }
  updateSettings({ customSearchUrl: value }, { immediate: false });
});

customSearchInput.addEventListener('blur', () => {
  const value = customSearchInput.value.trim();
  const check = validateCustomSearchUrl(value);
  if (!check.empty && !check.valid) {
    customSearchError.textContent = t(
      'custom_search_error',
      'Enter a valid http(s) URL containing %s.'
    );
  } else {
    customSearchError.textContent = '';
  }
  updateSettings({ customSearchUrl: value }, { immediate: true });
});

showSuggestionsToggle.addEventListener('change', async () => {
  suggestionPermError.textContent = '';
  if (!showSuggestionsToggle.checked) {
    cancelPendingSuggestionFetch();
    closeSuggestions();
    SUGGESTIONS.clearCache();
    updateSettings({ showSearchSuggestions: false }, { immediate: true });
    return;
  }

  const provider = getEffectiveSuggestionProvider(currentSettings);
  if (hasOrigin(provider.origin)) {
    updateSettings({ showSearchSuggestions: true }, { immediate: true });
    warmSuggestionConnection(currentSettings);
    return;
  }

  // Call permissions.request before any other await so the user gesture is preserved.
  const granted = await requestOptionalPermissions({ origins: [provider.origin] });
  if (granted) {
    updateSettings({ showSearchSuggestions: true }, { immediate: true });
    warmSuggestionConnection(currentSettings);
  } else {
    showSuggestionsToggle.checked = false;
    suggestionPermError.textContent = t(
      'permission_denied',
      'Permission was not granted.'
    );
  }
});

suggestionGrantBtn.addEventListener('click', async () => {
  suggestionPermError.textContent = '';
  const provider = getEffectiveSuggestionProvider(currentSettings);
  const granted = await requestOptionalPermissions({ origins: [provider.origin] });
  if (granted) {
    syncUiFromSettings(currentSettings);
    warmSuggestionConnection(currentSettings);
  } else {
    suggestionPermError.textContent = t(
      'permission_denied',
      'Permission was not granted.'
    );
  }
});

// AI mode drawer, dialog & searchbox handlers
showAiToggle.addEventListener('change', () => {
  searchStatus.textContent = '';
  if (!showAiToggle.checked) {
    aiModeActive = false;
    closeAiModeMenu();
    if (searchInput.value.includes('\n')) {
      searchInput.value = searchInput.value.replace(/\s*\r?\n\s*/g, ' ');
    }
  }
  updateSettings({ showAiMode: showAiToggle.checked }, { immediate: true });
});

drawerAddAiBtn.addEventListener('click', () => {
  openAiDialog(null);
});

aiDialogCloseBtn.addEventListener('click', closeAiDialog);
aiDialogCancelBtn.addEventListener('click', closeAiDialog);
aiDialog.addEventListener('close', () => {
  editingAiProviderId = null;
  aiDialogError.textContent = '';
});

aiDialog.addEventListener('click', event => {
  if (event.target !== aiDialog) return;
  const rect = aiDialog.getBoundingClientRect();
  const clickedInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!clickedInside) {
    closeAiDialog();
  }
});

aiDialogForm.addEventListener('submit', event => {
  event.preventDefault();
  const check = THEME.validateQueryUrlTemplate(aiUrlInput.value);
  if (!check.valid) {
    aiDialogError.textContent = t(
      'custom_search_error',
      'Enter a valid http(s) URL containing %s.'
    );
    aiUrlInput.focus();
    return;
  }

  const rawName = aiNameInput.value.trim();
  const name = (rawName || check.host.replace(/^www\./, '')).slice(0, 40);
  const nextList = [...currentSettings.customAiProviders];

  if (editingAiProviderId) {
    const idx = nextList.findIndex(item => item.id === editingAiProviderId);
    if (idx !== -1) {
      nextList[idx] = { ...nextList[idx], name, url: check.template, host: check.host };
    }
  } else {
    nextList.push({
      id: generateCustomAiId(),
      name,
      url: check.template,
      host: check.host,
    });
  }

  updateSettings({ customAiProviders: nextList }, { immediate: true });
  closeAiDialog();
});

searchModeBtn.addEventListener('click', () => {
  if (!currentSettings.showAiMode) return;
  closeAiModeMenu();
  searchStatus.textContent = '';
  aiModeActive = !aiModeActive;
  if (aiModeActive) {
    cancelPendingSuggestionFetch();
    closeSuggestions();
  } else if (searchInput.value.includes('\n')) {
    searchInput.value = searchInput.value.replace(/\s*\r?\n\s*/g, ' ');
  }
  syncAiModeUi(currentSettings);
  searchInput.focus();
});

function handleAiPickerClick(btn, event) {
  event.stopPropagation();
  if (btn.disabled) return;
  if (!aiModeMenu.hidden && activeAiPickerBtn === btn) {
    closeAiModeMenu();
  } else {
    openAiModeMenu(btn);
  }
}

function handleAiPickerKeydown(btn, event) {
  if (btn.disabled) return;
  const isOpen = !aiModeMenu.hidden && activeAiPickerBtn === btn;
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (!isOpen) {
      openAiModeMenu(btn);
    } else if (aiMenuProviders.length) {
      aiMenuActiveIndex = (aiMenuActiveIndex + 1) % aiMenuProviders.length;
      syncAiMenuActiveVisual();
    }
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (!isOpen) {
      openAiModeMenu(btn);
    } else if (aiMenuProviders.length) {
      aiMenuActiveIndex =
        (aiMenuActiveIndex - 1 + aiMenuProviders.length) % aiMenuProviders.length;
      syncAiMenuActiveVisual();
    }
  } else if (event.key === 'Home' && isOpen && aiMenuProviders.length) {
    event.preventDefault();
    aiMenuActiveIndex = 0;
    syncAiMenuActiveVisual();
  } else if (event.key === 'End' && isOpen && aiMenuProviders.length) {
    event.preventDefault();
    aiMenuActiveIndex = aiMenuProviders.length - 1;
    syncAiMenuActiveVisual();
  } else if ((event.key === 'Enter' || event.key === ' ') && isOpen) {
    event.preventDefault();
    const chosen = aiMenuProviders[aiMenuActiveIndex];
    if (chosen) {
      selectAiProviderFromMenu(chosen.id);
    } else {
      closeAiModeMenu({ restoreFocus: true });
    }
  } else if (event.key === 'Escape' && isOpen) {
    event.preventDefault();
    event.stopPropagation();
    closeAiModeMenu({ restoreFocus: true });
  } else if (event.key === 'Tab' && isOpen) {
    closeAiModeMenu();
  }
}

aiInlinePickerBtn.addEventListener('click', event => handleAiPickerClick(aiInlinePickerBtn, event));
aiFooterPickerBtn.addEventListener('click', event => handleAiPickerClick(aiFooterPickerBtn, event));
aiInlinePickerBtn.addEventListener('keydown', event =>
  handleAiPickerKeydown(aiInlinePickerBtn, event)
);
aiFooterPickerBtn.addEventListener('keydown', event =>
  handleAiPickerKeydown(aiFooterPickerBtn, event)
);

// Shortcuts controls & modal/menu handlers
showShortcutsToggle.addEventListener('change', async () => {
  shortcutsPermError.textContent = '';
  const enabled = showShortcutsToggle.checked;
  updateSettings({ showShortcuts: enabled }, { immediate: true });
  if (enabled && currentSettings.fillWithTopSites && hasPermission('topSites')) {
    await loadTopSites();
    renderShortcuts(currentSettings);
  }
});

maxShortcutsDecBtn.addEventListener('click', () => {
  const next = Math.max(THEME.MAX_SHORTCUTS_MIN, currentSettings.maxShortcuts - 1);
  maxShortcutsInput.value = String(next);
  updateSettings({ maxShortcuts: next }, { immediate: true });
});

maxShortcutsIncBtn.addEventListener('click', () => {
  const next = Math.min(THEME.MAX_SHORTCUTS_MAX, currentSettings.maxShortcuts + 1);
  maxShortcutsInput.value = String(next);
  updateSettings({ maxShortcuts: next }, { immediate: true });
});

maxShortcutsInput.addEventListener('input', () => {
  const raw = Number(maxShortcutsInput.value);
  if (Number.isFinite(raw) && raw >= THEME.MAX_SHORTCUTS_MIN && raw <= THEME.MAX_SHORTCUTS_MAX) {
    updateSettings({ maxShortcuts: Math.round(raw) }, { immediate: false });
  }
});

maxShortcutsInput.addEventListener('change', () => {
  const raw = Number(maxShortcutsInput.value);
  const clamped = Number.isFinite(raw)
    ? Math.min(THEME.MAX_SHORTCUTS_MAX, Math.max(THEME.MAX_SHORTCUTS_MIN, Math.round(raw)))
    : currentSettings.maxShortcuts;
  maxShortcutsInput.value = String(clamped);
  updateSettings({ maxShortcuts: clamped }, { immediate: true });
});

shortcutsPerRowDecBtn.addEventListener('click', () => {
  const next = Math.max(THEME.SHORTCUTS_PER_ROW_MIN, currentSettings.shortcutsPerRow - 1);
  shortcutsPerRowInput.value = String(next);
  updateSettings({ shortcutsPerRow: next }, { immediate: true });
});

shortcutsPerRowIncBtn.addEventListener('click', () => {
  const next = Math.min(THEME.SHORTCUTS_PER_ROW_MAX, currentSettings.shortcutsPerRow + 1);
  shortcutsPerRowInput.value = String(next);
  updateSettings({ shortcutsPerRow: next }, { immediate: true });
});

shortcutsPerRowInput.addEventListener('input', () => {
  const raw = Number(shortcutsPerRowInput.value);
  if (
    Number.isFinite(raw) &&
    raw >= THEME.SHORTCUTS_PER_ROW_MIN &&
    raw <= THEME.SHORTCUTS_PER_ROW_MAX
  ) {
    updateSettings({ shortcutsPerRow: Math.round(raw) }, { immediate: false });
  }
});

shortcutsPerRowInput.addEventListener('change', () => {
  const raw = Number(shortcutsPerRowInput.value);
  const clamped = Number.isFinite(raw)
    ? Math.min(
        THEME.SHORTCUTS_PER_ROW_MAX,
        Math.max(THEME.SHORTCUTS_PER_ROW_MIN, Math.round(raw))
      )
    : currentSettings.shortcutsPerRow;
  shortcutsPerRowInput.value = String(clamped);
  updateSettings({ shortcutsPerRow: clamped }, { immediate: true });
});

fillTopSitesToggle.addEventListener('change', async () => {
  shortcutsPermError.textContent = '';
  if (!fillTopSitesToggle.checked) {
    cachedTopSites = [];
    updateSettings({ fillWithTopSites: false }, { immediate: true });
    return;
  }

  if (hasPermission('topSites')) {
    updateSettings({ fillWithTopSites: true }, { immediate: true });
    await loadTopSites();
    renderShortcuts(currentSettings);
    return;
  }

  // Request topSites (plus favicon if not yet granted) before any await to preserve gesture.
  const permsToRequest = hasPermission('favicon') ? ['topSites'] : ['topSites', 'favicon'];
  const granted = await requestOptionalPermissions({ permissions: permsToRequest });
  if (granted) {
    updateSettings({ fillWithTopSites: true }, { immediate: true });
    await loadTopSites();
    renderShortcuts(currentSettings);
  } else {
    fillTopSitesToggle.checked = false;
    shortcutsPermError.textContent = t(
      'permission_denied',
      'Permission was not granted.'
    );
  }
});

shortcutsNewTabToggle.addEventListener('change', () => {
  updateSettings({ shortcutsOpenInNewTab: shortcutsNewTabToggle.checked }, { immediate: true });
});

drawerAddShortcutBtn.addEventListener('click', () => {
  openShortcutDialog(null);
});

grantFaviconBtn.addEventListener('click', async () => {
  shortcutsPermError.textContent = '';
  const granted = await requestOptionalPermissions({ permissions: ['favicon'] });
  if (granted) {
    syncUiFromSettings(currentSettings);
  } else {
    shortcutsPermError.textContent = t(
      'permission_denied',
      'Permission was not granted.'
    );
  }
});

restoreTopSitesBtn.addEventListener('click', () => {
  updateSettings({ hiddenTopSites: [] }, { immediate: true });
  showToast(t('hidden_sites_restored', 'Hidden sites restored.'));
});

// Add / Edit shortcut dialog handlers
shortcutDialogCloseBtn.addEventListener('click', closeShortcutDialog);
shortcutDialogCancelBtn.addEventListener('click', closeShortcutDialog);
shortcutDialog.addEventListener('close', () => {
  editingShortcutId = null;
  shortcutDialogError.textContent = '';
});

shortcutDialog.addEventListener('click', event => {
  if (event.target !== shortcutDialog) return;
  const rect = shortcutDialog.getBoundingClientRect();
  const clickedInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!clickedInside) {
    closeShortcutDialog();
  }
});

shortcutDialogForm.addEventListener('submit', event => {
  event.preventDefault();
  const check = THEME.normalizeShortcutUrl(shortcutUrlInput.value);
  if (!check.valid) {
    shortcutDialogError.textContent = t(
      'shortcut_url_error',
      'Enter a valid http(s) website URL.'
    );
    shortcutUrlInput.focus();
    return;
  }

  const rawTitle = shortcutNameInput.value.trim();
  const title = (rawTitle || check.hostname.replace(/^www\./, '')).slice(0, 80);
  const nextList = [...currentSettings.customShortcuts];

  if (editingShortcutId) {
    const idx = nextList.findIndex(item => item.id === editingShortcutId);
    if (idx !== -1) {
      nextList[idx] = { ...nextList[idx], title, url: check.url };
    }
  } else {
    nextList.push({
      id: generateShortcutId(),
      title,
      url: check.url,
    });
  }

  updateSettings({ customShortcuts: nextList }, { immediate: true });
  closeShortcutDialog();
});

// Shortcut action menu handlers
menuEditBtn.addEventListener('click', () => {
  const ctx = activeMenuContext;
  closeShortcutMenu();
  if (ctx?.item?.kind === 'custom') {
    openShortcutDialog(ctx.item);
  }
});

menuPinBtn.addEventListener('click', () => {
  const ctx = activeMenuContext;
  closeShortcutMenu();
  if (!ctx?.item || ctx.item.kind !== 'top_site') return;
  const key = THEME.canonicalizeUrlKey(ctx.item.url);
  if (currentSettings.customShortcuts.some(s => THEME.canonicalizeUrlKey(s.url) === key)) {
    return;
  }
  const nextList = [
    ...currentSettings.customShortcuts,
    {
      id: generateShortcutId(),
      title: ctx.item.title,
      url: ctx.item.url,
    },
  ];
  updateSettings({ customShortcuts: nextList }, { immediate: true });
});

menuMovePrevBtn.addEventListener('click', () => {
  const ctx = activeMenuContext;
  closeShortcutMenu();
  if (ctx?.item?.kind === 'custom') {
    moveCustomShortcutByOffset(ctx.item.id, -1);
  }
});

menuMoveNextBtn.addEventListener('click', () => {
  const ctx = activeMenuContext;
  closeShortcutMenu();
  if (ctx?.item?.kind === 'custom') {
    moveCustomShortcutByOffset(ctx.item.id, 1);
  }
});

menuRemoveBtn.addEventListener('click', () => {
  const ctx = activeMenuContext;
  closeShortcutMenu();
  if (!ctx?.item) return;

  if (ctx.item.kind === 'custom') {
    const prevList = [...currentSettings.customShortcuts];
    const nextList = prevList.filter(s => s.id !== ctx.item.id);
    updateSettings({ customShortcuts: nextList }, { immediate: true });
    showToast(t('shortcut_removed', 'Shortcut removed'), () => {
      updateSettings({ customShortcuts: prevList }, { immediate: true });
    });
  } else {
    const prevHidden = [...currentSettings.hiddenTopSites];
    const nextHidden = [...prevHidden, ctx.item.url];
    updateSettings({ hiddenTopSites: nextHidden }, { immediate: true });
    showToast(t('site_hidden', 'Site hidden'), () => {
      updateSettings({ hiddenTopSites: prevHidden }, { immediate: true });
    });
  }
});

shortcutMenu.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  const visible = Array.from(shortcutMenu.querySelectorAll('.shortcut-menu-item')).filter(
    btn => !btn.hidden
  );
  if (!visible.length) return;
  event.preventDefault();
  const current = visible.indexOf(document.activeElement);
  const delta = event.key === 'ArrowDown' ? 1 : -1;
  const next = current === -1 ? 0 : (current + delta + visible.length) % visible.length;
  visible[next].focus();
});

document.addEventListener('click', event => {
  if (!shortcutMenu.hidden && !shortcutMenu.contains(event.target)) {
    closeShortcutMenu();
  }
  if (!searchSuggestionsList.hidden && !searchBoxWrap.contains(event.target)) {
    closeSuggestions();
  }
  if (
    !aiModeMenu.hidden &&
    !aiModeMenu.contains(event.target) &&
    !aiInlinePickerBtn.contains(event.target) &&
    !aiFooterPickerBtn.contains(event.target)
  ) {
    closeAiModeMenu();
  }
  for (const instance of fusedSelectInstances) {
    if (instance.isOpen() && !instance.anchorEl.contains(event.target)) {
      instance.close();
    }
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !shortcutMenu.hidden) {
    const trigger = activeMenuContext?.triggerBtn;
    closeShortcutMenu();
    trigger?.focus();
  } else if (event.key === 'Escape' && !aiModeMenu.hidden) {
    closeAiModeMenu({ restoreFocus: true });
  }
});

window.addEventListener('scroll', closeShortcutMenu, { passive: true });
window.addEventListener('resize', closeShortcutMenu, { passive: true });

// Reset all handler (also revokes all granted optional permissions)
resetAllBtn.addEventListener('click', async () => {
  bgError.textContent = '';
  customSearchError.textContent = '';
  suggestionPermError.textContent = '';
  shortcutsPermError.textContent = '';
  searchStatus.textContent = '';
  colorPickerCard.hidden = true;
  aiModeActive = false;
  closeAiModeMenu();
  closeShortcutMenu();
  hideToast();
  cancelPendingSuggestionFetch();
  closeSuggestions();
  SUGGESTIONS.clearCache();
  cachedTopSites = [];
  try {
    await deleteWallpaperBlob();
  } catch {
    // Ignore IDB cleanup error.
  }
  await revokeAllOptionalPermissions();
  const defaults = {
    ...THEME.DEFAULT_SETTINGS,
    enabledAiProviders: [...THEME.DEFAULT_ENABLED_AI_PROVIDERS],
    customAiProviders: [],
    customShortcuts: [],
    hiddenTopSites: [],
  };
  greetingInput.value = defaults.greeting;
  greetingNameInput.value = defaults.greetingName;
  customSearchInput.value = defaults.customSearchUrl;
  updateSettings(defaults, { immediate: true });
});

// Customize drawer modal open/close/toggle + backdrop light-dismiss
function openDrawer() {
  closeAiModeMenu();
  if (!drawer.open) {
    drawer.showModal();
  }
}

function closeDrawer() {
  closeAllFusedSelects();
  if (drawer.open) {
    drawer.close();
  }
}

function toggleDrawer() {
  if (drawer.open) {
    closeDrawer();
  } else {
    openDrawer();
  }
}

drawerCloseBtn.addEventListener('click', closeDrawer);
drawer.addEventListener('close', () => closeAllFusedSelects());

drawer.addEventListener('click', event => {
  if (event.target !== drawer) return;
  const rect = drawer.getBoundingClientRect();
  const clickedInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!clickedInside) {
    closeDrawer();
  }
});

// Listen for toolbar icon toggle messages from background service worker
if (globalThis.chrome?.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === 'TOGGLE_CUSTOMIZE') {
      toggleDrawer();
      sendResponse({ ok: true, open: drawer.open });
    }
  });
}

// Search & suggestions interaction behavior
searchInput.addEventListener('compositionstart', () => {
  isComposing = true;
  cancelPendingSuggestionFetch();
});

searchInput.addEventListener('compositionend', () => {
  isComposing = false;
  originalTypedQuery = searchInput.value;
  syncSearchInputLayout(currentSettings);
  scheduleSuggestionFetch(searchInput.value);
});

searchInput.addEventListener('input', () => {
  searchStatus.textContent = '';
  if (!aiModeActive && searchInput.value.includes('\n')) {
    searchInput.value = searchInput.value.replace(/\s*\r?\n\s*/g, ' ');
  }
  syncSearchInputLayout(currentSettings);
  if (isComposing) return;
  originalTypedQuery = searchInput.value;
  highlightedSuggestionIndex = -1;
  scheduleSuggestionFetch(searchInput.value);
});

searchInput.addEventListener('focus', () => {
  closeAiModeMenu();
  warmSuggestionConnection(currentSettings);
  if (searchInput.value.trim() && !isComposing) {
    scheduleSuggestionFetch(searchInput.value);
  }
});

searchInput.addEventListener('keydown', event => {
  if (isComposing || event.isComposing) return;

  if (event.key === 'Enter') {
    if (aiModeActive && currentSettings.showAiMode && event.shiftKey) {
      return;
    }
    event.preventDefault();
    searchForm.requestSubmit();
    return;
  }

  if (searchSuggestionsList.hidden || activeSuggestions.length === 0) return;

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    const next =
      highlightedSuggestionIndex >= activeSuggestions.length - 1
        ? -1
        : highlightedSuggestionIndex + 1;
    updateHighlightedSuggestion(next, { syncInput: true });
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    const next =
      highlightedSuggestionIndex <= -1
        ? activeSuggestions.length - 1
        : highlightedSuggestionIndex - 1;
    updateHighlightedSuggestion(next, { syncInput: true });
  } else if (event.key === 'Escape') {
    event.preventDefault();
    closeSuggestions({ restoreOriginal: true });
  } else if (event.key === 'Tab') {
    closeSuggestions();
  }
});

searchForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (isSearching || isComposing) return;

  cancelPendingSuggestionFetch();
  closeSuggestions();

  const text = searchInput.value.trim();
  searchStatus.textContent = '';
  if (!text) return;

  isSearching = true;
  try {
    const targetUrl =
      aiModeActive && currentSettings.showAiMode
        ? buildAiTargetUrl(currentSettings, text)
        : buildSearchTargetUrl(currentSettings, text);
    if (targetUrl) {
      window.location.assign(targetUrl);
    } else {
      await chrome.search.query({ text });
    }
  } catch (err) {
    if (err?.message === 'INVALID_CUSTOM_SEARCH_URL') {
      searchStatus.textContent = t(
        'custom_search_error',
        'Enter a valid http(s) URL containing %s.'
      );
    } else {
      searchStatus.textContent = t('search_error', "Couldn't start the search. Try again.");
    }
    searchInput.focus();
  } finally {
    isSearching = false;
  }
});

// Sync optional permission changes (e.g. granted/revoked in another tab or chrome://extensions)
if (globalThis.chrome?.permissions?.onAdded) {
  chrome.permissions.onAdded.addListener(async perms => {
    for (const p of perms.permissions || []) grantedPerms.permissions.add(p);
    for (const o of perms.origins || []) grantedPerms.origins.add(o);
    if (perms.permissions?.includes('topSites')) {
      await loadTopSites();
    }
    syncUiFromSettings(currentSettings);
  });
}

if (globalThis.chrome?.permissions?.onRemoved) {
  chrome.permissions.onRemoved.addListener(perms => {
    for (const p of perms.permissions || []) grantedPerms.permissions.delete(p);
    for (const o of perms.origins || []) grantedPerms.origins.delete(o);
    if (perms.permissions?.includes('topSites')) {
      cachedTopSites = [];
    }
    if (perms.origins?.length) {
      SUGGESTIONS.clearCache();
      closeSuggestions();
    }
    syncUiFromSettings(currentSettings);
  });
}

// Cross-tab live sync
if (globalThis.chrome?.storage?.onChanged) {
  chrome.storage.onChanged.addListener(async (changes, areaName) => {
    if (areaName !== 'local' || !changes[STORAGE_KEY]?.newValue) return;
    const prevFill = currentSettings.fillWithTopSites;
    const prevShow = currentSettings.showShortcuts;
    currentSettings = THEME.applySettingsToDocument(changes[STORAGE_KEY].newValue);
    THEME.writeCachedSettings(currentSettings);
    if (
      currentSettings.showShortcuts &&
      currentSettings.fillWithTopSites &&
      (!prevFill || !prevShow)
    ) {
      await loadTopSites();
    }
    syncUiFromSettings(currentSettings);
  });
}

window.addEventListener('storage', event => {
  if (event.key !== THEME.CACHE_KEY || !event.newValue) return;
  try {
    currentSettings = THEME.applySettingsToDocument(JSON.parse(event.newValue));
    syncUiFromSettings(currentSettings);
  } catch {
    // Ignore malformed cache updates.
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    stopGreetingTicker();
  } else if (currentSettings.showGreeting && currentSettings.greetingMode !== 'custom') {
    renderGreeting(currentSettings);
  }
});

window.addEventListener('focus', () => {
  if (currentSettings.showGreeting && currentSettings.greetingMode !== 'custom') {
    renderGreeting(currentSettings);
  }
});

window.addEventListener('pagehide', () => {
  stopGreetingTicker();
  revokeBgUrl();
  cancelPendingSuggestionFetch();
  SUGGESTIONS.clearCache();
});

// Boot
async function init() {
  applyLocalization();
  renderSwatchGrid();
  renderSearchEngineOptions();
  renderSuggestionSourceOptions();
  renderAiServiceOptions();
  syncUiFromSettings(currentSettings);

  const [stored] = await Promise.all([
    readStoredSettings(),
    refreshGrantedPermissions(),
  ]);
  currentSettings = THEME.applySettingsToDocument(stored);
  THEME.writeCachedSettings(currentSettings);
  await loadTopSites();
  syncUiFromSettings(currentSettings);
  warmSuggestionConnection(currentSettings);

  const params = new URLSearchParams(location.search);
  if (params.get('customize') === '1') {
    openDrawer();
    history.replaceState(null, '', location.pathname);
  }
}

init();
