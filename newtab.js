const THEME = globalThis.NEWTAB_THEME;
const STORAGE_KEY = 'newtab_settings';
const DB_NAME = 'newtab_media_v1';
const DB_STORE = 'wallpapers';
const BG_RECORD_KEY = 'background';
const MAX_IMAGE_EDGE = 3840;
const MAX_RAW_BYTES = 8 * 1024 * 1024;

// DOM references
const bgLayer = document.querySelector('#bg-layer');
const greetingHeading = document.querySelector('#greeting-heading');
const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('#search-status');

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
const bgError = document.querySelector('#bg-error');

const showGreetingToggle = document.querySelector('#show-greeting-toggle');
const greetingControls = document.querySelector('#greeting-controls');
const greetingInput = document.querySelector('#greeting-input');
const greetingResetBtn = document.querySelector('#greeting-reset-btn');

const showSearchToggle = document.querySelector('#show-search-toggle');
const searchControls = document.querySelector('#search-controls');
const searchEngineSelect = document.querySelector('#search-engine-select');
const customSearchWrap = document.querySelector('#custom-search-wrap');
const customSearchInput = document.querySelector('#custom-search-input');
const customSearchError = document.querySelector('#custom-search-error');

const resetAllBtn = document.querySelector('#reset-all-btn');

let currentSettings = THEME.readCachedSettings();
let isSearching = false;
let currentBgUrl = null;
let loadedBgTimestamp = -1;
let persistTimer = null;
let customTileBtn = null;
let customDiscEl = null;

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
  document.title = t('name', 'New Tab');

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
  bgDimValue.textContent = `${settings.backgroundDim}%`;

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

function renderGreeting(settings) {
  const trimmed = settings.greeting.trim();
  if (!settings.showGreeting || !trimmed) {
    greetingHeading.hidden = true;
    greetingHeading.textContent = '';
  } else {
    greetingHeading.hidden = false;
    greetingHeading.textContent = settings.greeting;
    if (settings.greeting === THEME.DEFAULT_GREETING) {
      greetingHeading.setAttribute('lang', 'en');
    } else {
      greetingHeading.removeAttribute('lang');
    }
  }
}

function renderSearchEngineOptions() {
  searchEngineSelect.innerHTML = '';
  for (const engine of THEME.SEARCH_ENGINES) {
    const option = document.createElement('option');
    option.value = engine.id;
    option.textContent = t(engine.nameKey, engine.fallbackName);
    searchEngineSelect.append(option);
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

function getSearchPlaceholder(settings) {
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

  // Greeting
  showGreetingToggle.checked = settings.showGreeting;
  greetingControls.hidden = !settings.showGreeting;
  renderGreeting(settings);
  if (document.activeElement !== greetingInput) {
    greetingInput.value = settings.greeting;
  }
  greetingResetBtn.disabled = settings.greeting === THEME.DEFAULT_GREETING;

  // Search box & provider
  showSearchToggle.checked = settings.showSearch;
  searchForm.hidden = !settings.showSearch;
  searchStatus.hidden = !settings.showSearch;
  searchControls.hidden = !settings.showSearch;
  searchEngineSelect.value = settings.searchEngine;
  customSearchWrap.hidden = settings.searchEngine !== 'custom';
  if (document.activeElement !== customSearchInput) {
    customSearchInput.value = settings.customSearchUrl;
  }
  if (settings.searchEngine !== 'custom') {
    customSearchError.textContent = '';
  }

  const searchLabel = getSearchPlaceholder(settings);
  searchInput.placeholder = searchLabel;
  searchInput.setAttribute('aria-label', searchLabel);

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
  bgDimValue.textContent = `${dim}%`;
  updateSettings({ backgroundDim: dim }, { immediate: false });
});

bgDimSlider.addEventListener('change', () => {
  persistSettings(currentSettings);
});

// Greeting visibility & input handlers
showGreetingToggle.addEventListener('change', () => {
  updateSettings({ showGreeting: showGreetingToggle.checked }, { immediate: true });
});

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

// Search box visibility & engine handlers
showSearchToggle.addEventListener('change', () => {
  searchStatus.textContent = '';
  updateSettings({ showSearch: showSearchToggle.checked }, { immediate: true });
});

searchEngineSelect.addEventListener('change', () => {
  searchStatus.textContent = '';
  customSearchError.textContent = '';
  updateSettings({ searchEngine: searchEngineSelect.value }, { immediate: true });
  if (searchEngineSelect.value === 'custom') {
    customSearchInput.focus();
  }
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

// Reset all handler
resetAllBtn.addEventListener('click', async () => {
  bgError.textContent = '';
  customSearchError.textContent = '';
  searchStatus.textContent = '';
  colorPickerCard.hidden = true;
  try {
    await deleteWallpaperBlob();
  } catch {
    // Ignore IDB cleanup error.
  }
  const defaults = { ...THEME.DEFAULT_SETTINGS };
  greetingInput.value = defaults.greeting;
  customSearchInput.value = defaults.customSearchUrl;
  updateSettings(defaults, { immediate: true });
});

// Customize drawer modal open/close/toggle + backdrop light-dismiss
function openDrawer() {
  if (!drawer.open) {
    drawer.showModal();
  }
}

function closeDrawer() {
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

// Search behavior
searchInput.addEventListener('input', () => {
  searchStatus.textContent = '';
});

searchForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (isSearching) return;

  const text = searchInput.value.trim();
  searchStatus.textContent = '';
  if (!text) return;

  isSearching = true;
  try {
    const targetUrl = buildSearchTargetUrl(currentSettings, text);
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

// Cross-tab live sync
if (globalThis.chrome?.storage?.onChanged) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local' || !changes[STORAGE_KEY]?.newValue) return;
    currentSettings = THEME.applySettingsToDocument(changes[STORAGE_KEY].newValue);
    THEME.writeCachedSettings(currentSettings);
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

window.addEventListener('pagehide', revokeBgUrl);

// Boot
async function init() {
  applyLocalization();
  renderSwatchGrid();
  renderSearchEngineOptions();
  syncUiFromSettings(currentSettings);

  const stored = await readStoredSettings();
  currentSettings = THEME.applySettingsToDocument(stored);
  THEME.writeCachedSettings(currentSettings);
  syncUiFromSettings(currentSettings);

  const params = new URLSearchParams(location.search);
  if (params.get('customize') === '1') {
    openDrawer();
    history.replaceState(null, '', location.pathname);
  }
}

init();
