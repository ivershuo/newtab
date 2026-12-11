(() => {
  const CACHE_KEY = 'newtab_settings_v1';
  const DEFAULT_GREETING = 'Hello There';

  const SEARCH_ENGINES = [
    {
      id: 'chrome_default',
      nameKey: 'engine_chrome_default',
      fallbackName: 'Chrome default',
      urlTemplate: null,
    },
    {
      id: 'google',
      nameKey: 'engine_google',
      fallbackName: 'Google',
      urlTemplate: 'https://www.google.com/search?q=%s',
    },
    {
      id: 'bing',
      nameKey: 'engine_bing',
      fallbackName: 'Bing',
      urlTemplate: 'https://www.bing.com/search?q=%s',
    },
    {
      id: 'baidu',
      nameKey: 'engine_baidu',
      fallbackName: 'Baidu',
      urlTemplate: 'https://www.baidu.com/s?wd=%s',
    },
    {
      id: 'duckduckgo',
      nameKey: 'engine_duckduckgo',
      fallbackName: 'DuckDuckGo',
      urlTemplate: 'https://duckduckgo.com/?q=%s',
    },
    {
      id: 'yahoo',
      nameKey: 'engine_yahoo',
      fallbackName: 'Yahoo',
      urlTemplate: 'https://search.yahoo.com/search?p=%s',
    },
    {
      id: 'yandex',
      nameKey: 'engine_yandex',
      fallbackName: 'Yandex',
      urlTemplate: 'https://yandex.com/search/?text=%s',
    },
    {
      id: 'perplexity',
      nameKey: 'engine_perplexity',
      fallbackName: 'Perplexity',
      urlTemplate: 'https://www.perplexity.ai/search?q=%s',
    },
    {
      id: 'kagi',
      nameKey: 'engine_kagi',
      fallbackName: 'Kagi',
      urlTemplate: 'https://kagi.com/search?q=%s',
    },
    {
      id: 'custom',
      nameKey: 'engine_custom',
      fallbackName: 'Custom URL',
      urlTemplate: '',
    },
  ];

  const SUGGESTION_PROVIDERS = [
    {
      id: 'google',
      nameKey: 'engine_google',
      fallbackName: 'Google',
      origin: 'https://suggestqueries.google.com/*',
    },
    {
      id: 'bing',
      nameKey: 'engine_bing',
      fallbackName: 'Bing',
      origin: 'https://api.bing.com/*',
    },
    {
      id: 'baidu',
      nameKey: 'engine_baidu',
      fallbackName: 'Baidu',
      origin: 'https://www.baidu.com/*',
    },
    {
      id: 'duckduckgo',
      nameKey: 'engine_duckduckgo',
      fallbackName: 'DuckDuckGo',
      origin: 'https://duckduckgo.com/*',
    },
    {
      id: 'yahoo',
      nameKey: 'engine_yahoo',
      fallbackName: 'Yahoo',
      origin: 'https://ff.search.yahoo.com/*',
    },
    {
      id: 'yandex',
      nameKey: 'engine_yandex',
      fallbackName: 'Yandex',
      origin: 'https://suggest.yandex.com/*',
    },
    {
      id: 'kagi',
      nameKey: 'engine_kagi',
      fallbackName: 'Kagi',
      origin: 'https://kagi.com/*',
    },
  ];

  const AI_PROVIDERS = [
    {
      id: 'chatgpt',
      nameKey: 'ai_provider_chatgpt',
      shortNameKey: 'ai_provider_chatgpt',
      fallbackName: 'ChatGPT',
      fallbackShortName: 'ChatGPT',
      urlTemplate: 'https://chatgpt.com/?q=%s',
      defaultEnabled: true,
    },
    {
      id: 'chatgpt_temp',
      nameKey: 'ai_provider_chatgpt_temp',
      shortNameKey: 'ai_provider_chatgpt_temp_short',
      fallbackName: 'ChatGPT (Temporary)',
      fallbackShortName: 'Temp Chat',
      urlTemplate: 'https://chatgpt.com/?q=%s&temporary-chat=true',
      defaultEnabled: false,
    },
    {
      id: 'claude',
      nameKey: 'ai_provider_claude',
      shortNameKey: 'ai_provider_claude',
      fallbackName: 'Claude',
      fallbackShortName: 'Claude',
      urlTemplate: 'https://claude.ai/new?q=%s',
      defaultEnabled: true,
    },
    {
      id: 'perplexity',
      nameKey: 'ai_provider_perplexity',
      shortNameKey: 'ai_provider_perplexity',
      fallbackName: 'Perplexity',
      fallbackShortName: 'Perplexity',
      urlTemplate: 'https://www.perplexity.ai/search?q=%s',
      defaultEnabled: false,
    },
    {
      id: 'google_ai',
      nameKey: 'ai_provider_google_ai',
      shortNameKey: 'ai_provider_google_ai_short',
      fallbackName: 'Google AI Mode',
      fallbackShortName: 'AI Mode',
      urlTemplate: 'https://www.google.com/search?udm=50&q=%s',
      defaultEnabled: true,
    },
    {
      id: 'grok',
      nameKey: 'ai_provider_grok',
      shortNameKey: 'ai_provider_grok',
      fallbackName: 'Grok',
      fallbackShortName: 'Grok',
      urlTemplate: 'https://grok.com/?q=%s',
      defaultEnabled: true,
    },
  ];

  const DEFAULT_ENABLED_AI_PROVIDERS = Object.freeze(
    AI_PROVIDERS.filter(provider => provider.defaultEnabled).map(provider => provider.id)
  );

  const MAX_SHORTCUTS_MIN = 1;
  const MAX_SHORTCUTS_MAX = 50;
  const SHORTCUTS_PER_ROW_MIN = 2;
  const SHORTCUTS_PER_ROW_MAX = 10;
  const GREETING_MODES = ['custom', 'clock', 'time_greeting'];
  const BG_DIM_MIN = 0;
  const BG_DIM_MAX = 65;
  const BG_BLUR_MIN = 0;
  const BG_BLUR_MAX = 24;

  const DEFAULT_SETTINGS = Object.freeze({
    mode: 'device', // 'light' | 'dark' | 'device'
    themeId: 'default_blue', // preset id or 'custom'
    customColor: '#1a73e8',
    showGreeting: true,
    greetingMode: 'custom', // 'custom' | 'clock' | 'time_greeting'
    greeting: DEFAULT_GREETING,
    greetingName: '',
    clock24Hour: true,
    clockShowSeconds: false,
    clockShowDate: true,
    showSearch: true,
    searchEngine: 'chrome_default',
    customSearchUrl: '',
    showSearchSuggestions: false,
    suggestionProvider: 'google',
    showAiMode: false,
    aiProvider: 'chatgpt',
    enabledAiProviders: DEFAULT_ENABLED_AI_PROVIDERS,
    customAiProviders: [],
    showShortcuts: false,
    shortcutsOpenInNewTab: false,
    maxShortcuts: 10,
    shortcutsPerRow: 5,
    fillWithTopSites: false,
    customShortcuts: [],
    hiddenTopSites: [],
    hasBackground: false,
    backgroundDim: 24, // 0..65 (%)
    backgroundBlur: 0, // 0..24 (px)
    backgroundUpdatedAt: 0,
  });

  /**
   * 15 built-in Chrome Customize themes matching Chrome's 4x4 color grid
   * (slot 16 is the custom color picker button).
   */
  const PRESET_THEMES = [
    {
      id: 'default_blue',
      nameKey: 'theme_default_blue',
      fallbackName: 'Classic Blue',
      swatch: {
        light: { top: '#d3e3fd', bl: '#0b57d0', br: '#e3e3e3' },
        dark: { top: '#083b8f', bl: '#96b3e1', br: '#696969' },
      },
      light: {
        pageBg: '#ffffff',
        heading: '#0b57d0',
        fieldBg: '#f3f6fc',
        fieldBorder: '#7c8fa8',
        text: '#1f2937',
        placeholder: '#506075',
        accent: '#0b57d0',
        accentFg: '#ffffff',
        accentSoft: '#d3e3fd',
        accentSoftFg: '#062e6f',
        focus: '#0b57d0',
        selectionBg: '#d3e3fd',
        panelBg: '#ffffff',
        panelSurface: '#f1f3f4',
        panelTile: '#f1f3f4',
        panelBorder: '#dadce0',
        panelMuted: '#5f6368',
      },
      dark: {
        pageBg: '#202124',
        heading: '#ffffff',
        fieldBg: '#303134',
        fieldBorder: '#676b70',
        text: '#e8eaed',
        placeholder: '#bdc1c6',
        accent: '#a8c7fa',
        accentFg: '#062e6f',
        accentSoft: '#0842a0',
        accentSoftFg: '#d3e3fd',
        focus: '#a8c7fa',
        selectionBg: '#083b8f',
        panelBg: '#292a2d',
        panelSurface: '#202124',
        panelTile: '#1f2023',
        panelBorder: '#444746',
        panelMuted: '#c4c7c5',
      },
    },
    {
      id: 'grey',
      nameKey: 'theme_grey',
      fallbackName: 'Grey',
      swatch: {
        light: { top: '#e1e3e1', bl: '#0b57d0', br: '#c7c7c7' },
        dark: { top: '#404040', bl: '#96b3e1', br: '#696969' },
      },
      light: {
        pageBg: '#f8f9fa',
        heading: '#3c4043',
        fieldBg: '#ffffff',
        fieldBorder: '#80868b',
        text: '#202124',
        placeholder: '#5f6368',
        accent: '#1a73e8',
        accentFg: '#ffffff',
        accentSoft: '#d2e3fc',
        accentSoftFg: '#062e6f',
        focus: '#1a73e8',
        selectionBg: '#d2e3fc',
        panelBg: '#ffffff',
        panelSurface: '#f1f3f4',
        panelTile: '#f1f3f4',
        panelBorder: '#dadce0',
        panelMuted: '#5f6368',
      },
      dark: {
        pageBg: '#292a2d',
        heading: '#f1f3f4',
        fieldBg: '#3c4043',
        fieldBorder: '#74787d',
        text: '#e8eaed',
        placeholder: '#c4c7c5',
        accent: '#a8c7fa',
        accentFg: '#062e6f',
        accentSoft: '#394457',
        accentSoftFg: '#d3e3fd',
        focus: '#a8c7fa',
        selectionBg: '#3c4c6b',
        panelBg: '#2b2c2f',
        panelSurface: '#202124',
        panelTile: '#1f2023',
        panelBorder: '#46484b',
        panelMuted: '#c4c7c5',
      },
    },
    {
      id: 'blue',
      nameKey: 'theme_blue',
      fallbackName: 'Blue',
      swatch: {
        light: { top: '#d4e3ff', bl: '#2f5ba6', br: '#dbe2f0' },
        dark: { top: '#1c3f72', bl: '#99b3e4', br: '#646b7b' },
      },
      light: {
        pageBg: '#f4f7fc',
        heading: '#31548e',
        fieldBg: '#ffffff',
        fieldBorder: '#7d8fa8',
        text: '#1d2a3d',
        placeholder: '#4f617a',
        accent: '#2f5ba6',
        accentFg: '#ffffff',
        accentSoft: '#d4e3ff',
        accentSoftFg: '#102b57',
        focus: '#2f5ba6',
        selectionBg: '#cfe0fc',
        panelBg: '#f9fbff',
        panelSurface: '#edf2fa',
        panelTile: '#e8eef8',
        panelBorder: '#cfd9e8',
        panelMuted: '#4e5d73',
      },
      dark: {
        pageBg: '#2b3445',
        heading: '#a8c2f7',
        fieldBg: '#414c61',
        fieldBorder: '#7886a1',
        text: '#f1f5fc',
        placeholder: '#cfd9ec',
        accent: '#99b3e4',
        accentFg: '#0c2142',
        accentSoft: '#1c3f72',
        accentSoftFg: '#d8e6ff',
        focus: '#b0c6fa',
        selectionBg: '#1c3f72',
        panelBg: '#262d3b',
        panelSurface: '#1e2430',
        panelTile: '#1c212b',
        panelBorder: '#3e485c',
        panelMuted: '#b8c3d9',
      },
    },
    {
      id: 'slate',
      nameKey: 'theme_slate',
      fallbackName: 'Cool Grey',
      swatch: {
        light: { top: '#dae2f0', bl: '#4a5b78', br: '#dfe2e8' },
        dark: { top: '#354055', bl: '#a7b3cb', br: '#696b72' },
      },
      light: {
        pageBg: '#f5f7fa',
        heading: '#3f4e68',
        fieldBg: '#ffffff',
        fieldBorder: '#7e899c',
        text: '#202733',
        placeholder: '#525d70',
        accent: '#4a5b78',
        accentFg: '#ffffff',
        accentSoft: '#dae2f0',
        accentSoftFg: '#1f2c42',
        focus: '#4a5b78',
        selectionBg: '#d7e0ef',
        panelBg: '#fafbfd',
        panelSurface: '#eff2f7',
        panelTile: '#eaedf3',
        panelBorder: '#d3d8e2',
        panelMuted: '#545e70',
      },
      dark: {
        pageBg: '#2d333f',
        heading: '#b9c6df',
        fieldBg: '#424a59',
        fieldBorder: '#798294',
        text: '#edf1f7',
        placeholder: '#cdd4e0',
        accent: '#a7b3cb',
        accentFg: '#162033',
        accentSoft: '#354055',
        accentSoftFg: '#dde4f2',
        focus: '#b9c6df',
        selectionBg: '#354055',
        panelBg: '#272c36',
        panelSurface: '#1f232b',
        panelTile: '#1d2128',
        panelBorder: '#404754',
        panelMuted: '#bcc3d1',
      },
    },
    {
      id: 'mist',
      nameKey: 'theme_mist',
      fallbackName: 'Sage Mist',
      swatch: {
        light: { top: '#d7e5e7', bl: '#425b5e', br: '#dce3e4' },
        dark: { top: '#334244', bl: '#a5b5b8', br: '#636d6e' },
      },
      light: {
        pageBg: '#f4f8f8',
        heading: '#385154',
        fieldBg: '#ffffff',
        fieldBorder: '#798c8e',
        text: '#1e2b2d',
        placeholder: '#4d6163',
        accent: '#425b5e',
        accentFg: '#ffffff',
        accentSoft: '#d7e5e7',
        accentSoftFg: '#1c3133',
        focus: '#425b5e',
        selectionBg: '#d2e3e6',
        panelBg: '#f9fcfc',
        panelSurface: '#edf3f4',
        panelTile: '#e8eff0',
        panelBorder: '#cfdadd',
        panelMuted: '#4e6163',
      },
      dark: {
        pageBg: '#293334',
        heading: '#b7c8cb',
        fieldBg: '#3d4a4c',
        fieldBorder: '#728285',
        text: '#ebf3f4',
        placeholder: '#c9d7d9',
        accent: '#a5b5b8',
        accentFg: '#152526',
        accentSoft: '#334244',
        accentSoftFg: '#dce7e8',
        focus: '#b7c8cb',
        selectionBg: '#334244',
        panelBg: '#232c2d',
        panelSurface: '#1b2324',
        panelTile: '#1a2122',
        panelBorder: '#3c484a',
        panelMuted: '#b9c6c8',
      },
    },
    {
      id: 'teal',
      nameKey: 'theme_teal',
      fallbackName: 'Teal',
      swatch: {
        light: { top: '#bcece6', bl: '#006a61', br: '#d5e5e2' },
        dark: { top: '#034842', bl: '#6ac1b6', br: '#576f6c' },
      },
      light: {
        pageBg: '#f1faf8',
        heading: '#005c54',
        fieldBg: '#ffffff',
        fieldBorder: '#6a8e89',
        text: '#142c29',
        placeholder: '#3e615d',
        accent: '#006a61',
        accentFg: '#ffffff',
        accentSoft: '#bcece6',
        accentSoftFg: '#003732',
        focus: '#006a61',
        selectionBg: '#bcece6',
        panelBg: '#f8fdfc',
        panelSurface: '#e9f4f2',
        panelTile: '#e3f0ee',
        panelBorder: '#c4dbd7',
        panelMuted: '#42615d',
      },
      dark: {
        pageBg: '#1d302e',
        heading: '#7fd4c9',
        fieldBg: '#2f4744',
        fieldBorder: '#648581',
        text: '#e6f5f3',
        placeholder: '#bfe2dd',
        accent: '#6ac1b6',
        accentFg: '#002c28',
        accentSoft: '#034842',
        accentSoftFg: '#c1f0ea',
        focus: '#7fd4c9',
        selectionBg: '#034842',
        panelBg: '#1a2927',
        panelSurface: '#13201e',
        panelTile: '#121d1c',
        panelBorder: '#314946',
        panelMuted: '#b0ccc8',
      },
    },
    {
      id: 'green',
      nameKey: 'theme_green',
      fallbackName: 'Green',
      swatch: {
        light: { top: '#cdebc2', bl: '#2f6823', br: '#dce4d6' },
        dark: { top: '#204819', bl: '#90bf82', br: '#626e5a' },
      },
      light: {
        pageBg: '#f3f9f1',
        heading: '#2a5d1f',
        fieldBg: '#ffffff',
        fieldBorder: '#748b6c',
        text: '#1b2b17',
        placeholder: '#486041',
        accent: '#2f6823',
        accentFg: '#ffffff',
        accentSoft: '#cdebc2',
        accentSoftFg: '#13360c',
        focus: '#2f6823',
        selectionBg: '#cceac1',
        panelBg: '#f9fcf8',
        panelSurface: '#edf4ea',
        panelTile: '#e7f0e4',
        panelBorder: '#cedcc8',
        panelMuted: '#4b6144',
      },
      dark: {
        pageBg: '#233020',
        heading: '#a3d295',
        fieldBg: '#364732',
        fieldBorder: '#6b8165',
        text: '#eaf4e7',
        placeholder: '#c8dbc3',
        accent: '#90bf82',
        accentFg: '#0e2908',
        accentSoft: '#204819',
        accentSoftFg: '#d2f0c8',
        focus: '#a3d295',
        selectionBg: '#204819',
        panelBg: '#1f291c',
        panelSurface: '#172015',
        panelTile: '#161e14',
        panelBorder: '#394a34',
        panelMuted: '#b7c9b2',
      },
    },
    {
      id: 'olive',
      nameKey: 'theme_olive',
      fallbackName: 'Olive',
      swatch: {
        light: { top: '#dde6d9', bl: '#4c5d47', br: '#e0e4dd' },
        dark: { top: '#384236', bl: '#aab5a5', br: '#666d64' },
      },
      light: {
        pageBg: '#f6f8f5',
        heading: '#42523d',
        fieldBg: '#ffffff',
        fieldBorder: '#7e8b7a',
        text: '#222a20',
        placeholder: '#515e4d',
        accent: '#4c5d47',
        accentFg: '#ffffff',
        accentSoft: '#dde6d9',
        accentSoftFg: '#22301e',
        focus: '#4c5d47',
        selectionBg: '#dae4d6',
        panelBg: '#fafcf9',
        panelSurface: '#eff3ed',
        panelTile: '#eaefe8',
        panelBorder: '#d3dbd0',
        panelMuted: '#536050',
      },
      dark: {
        pageBg: '#2c322a',
        heading: '#bcc7b7',
        fieldBg: '#40493e',
        fieldBorder: '#748071',
        text: '#edf2eb',
        placeholder: '#cdd6ca',
        accent: '#aab5a5',
        accentFg: '#1b2419',
        accentSoft: '#384236',
        accentSoftFg: '#e0e8dc',
        focus: '#bcc7b7',
        selectionBg: '#384236',
        panelBg: '#262b24',
        panelSurface: '#1e221c',
        panelTile: '#1c201b',
        panelBorder: '#3f473d',
        panelMuted: '#bec7bb',
      },
    },
    {
      id: 'yellow',
      nameKey: 'theme_yellow',
      fallbackName: 'Yellow',
      swatch: {
        light: { top: '#f4e5a4', bl: '#6e5d00', br: '#e9e3ce' },
        dark: { top: '#4c4001', bl: '#c8b259', br: '#726b4f' },
      },
      light: {
        pageBg: '#fbf9f0',
        heading: '#5e4f00',
        fieldBg: '#ffffff',
        fieldBorder: '#8d845e',
        text: '#2d2812',
        placeholder: '#5f5733',
        accent: '#6e5d00',
        accentFg: '#ffffff',
        accentSoft: '#f4e5a4',
        accentSoftFg: '#352d00',
        focus: '#6e5d00',
        selectionBg: '#f2e29d',
        panelBg: '#fdfcf7',
        panelSurface: '#f5f1e1',
        panelTile: '#f0ebd8',
        panelBorder: '#ded7be',
        panelMuted: '#625b3d',
      },
      dark: {
        pageBg: '#302c1b',
        heading: '#dbc66e',
        fieldBg: '#46412b',
        fieldBorder: '#7f7757',
        text: '#f6f2e2',
        placeholder: '#dcd4b6',
        accent: '#c8b259',
        accentFg: '#282100',
        accentSoft: '#4c4001',
        accentSoftFg: '#f7eac0',
        focus: '#dbc66e',
        selectionBg: '#4c4001',
        panelBg: '#292618',
        panelSurface: '#211e12',
        panelTile: '#1f1c11',
        panelBorder: '#47422c',
        panelMuted: '#ccc4a7',
      },
    },
    {
      id: 'orange',
      nameKey: 'theme_orange',
      fallbackName: 'Orange',
      swatch: {
        light: { top: '#ffdcc4', bl: '#8c470b', br: '#eedfd5' },
        dark: { top: '#653104', bl: '#e5a478', br: '#816554' },
      },
      light: {
        pageBg: '#fcf6f1',
        heading: '#7c3e08',
        fieldBg: '#ffffff',
        fieldBorder: '#9b7a64',
        text: '#302116',
        placeholder: '#6a503d',
        accent: '#8c470b',
        accentFg: '#ffffff',
        accentSoft: '#ffdcc4',
        accentSoftFg: '#451f00',
        focus: '#8c470b',
        selectionBg: '#ffd9be',
        panelBg: '#fefaf7',
        panelSurface: '#f7ece4',
        panelTile: '#f2e5dc',
        panelBorder: '#e3cfc2',
        panelMuted: '#6d5444',
      },
      dark: {
        pageBg: '#35271e',
        heading: '#f2b58b',
        fieldBg: '#4d3a2f',
        fieldBorder: '#8a7060',
        text: '#f8eee7',
        placeholder: '#e2ccc0',
        accent: '#e5a478',
        accentFg: '#3a1a00',
        accentSoft: '#653104',
        accentSoftFg: '#ffe0cc',
        focus: '#f2b58b',
        selectionBg: '#653104',
        panelBg: '#2e221a',
        panelSurface: '#241a14',
        panelTile: '#221813',
        panelBorder: '#4d3b30',
        panelMuted: '#d4beb1',
      },
    },
    {
      id: 'brown',
      nameKey: 'theme_brown',
      fallbackName: 'Warm Brown',
      swatch: {
        light: { top: '#ebd9cf', bl: '#694f40', br: '#e6deda' },
        dark: { top: '#4e3b30', bl: '#c7ad9f', br: '#776860' },
      },
      light: {
        pageBg: '#faf6f4',
        heading: '#5c4537',
        fieldBg: '#ffffff',
        fieldBorder: '#917d72',
        text: '#2d231d',
        placeholder: '#615148',
        accent: '#694f40',
        accentFg: '#ffffff',
        accentSoft: '#ebd9cf',
        accentSoftFg: '#36241b',
        focus: '#694f40',
        selectionBg: '#e8d5cb',
        panelBg: '#fdfbfa',
        panelSurface: '#f4eee9',
        panelTile: '#eee7e2',
        panelBorder: '#ded3cc',
        panelMuted: '#63544c',
      },
      dark: {
        pageBg: '#322a25',
        heading: '#d9bfb1',
        fieldBg: '#483e38',
        fieldBorder: '#82736a',
        text: '#f5eeea',
        placeholder: '#daccc4',
        accent: '#c7ad9f',
        accentFg: '#2d1e16',
        accentSoft: '#4e3b30',
        accentSoftFg: '#f0e0d7',
        focus: '#d9bfb1',
        selectionBg: '#4e3b30',
        panelBg: '#2b2420',
        panelSurface: '#221c19',
        panelTile: '#201a17',
        panelBorder: '#473d37',
        panelMuted: '#cbbdb5',
      },
    },
    {
      id: 'red',
      nameKey: 'theme_red',
      fallbackName: 'Crimson',
      swatch: {
        light: { top: '#ffd9df', bl: '#94374c', br: '#eedce0' },
        dark: { top: '#6a2b3a', bl: '#e59fac', br: '#826368' },
      },
      light: {
        pageBg: '#fcf4f5',
        heading: '#832f42',
        fieldBg: '#ffffff',
        fieldBorder: '#9b757d',
        text: '#311c21',
        placeholder: '#6a4a51',
        accent: '#94374c',
        accentFg: '#ffffff',
        accentSoft: '#ffd9df',
        accentSoftFg: '#4c1220',
        focus: '#94374c',
        selectionBg: '#ffd6dd',
        panelBg: '#fef9fa',
        panelSurface: '#f7eaec',
        panelTile: '#f2e3e6',
        panelBorder: '#e2ccd1',
        panelMuted: '#6e4e55',
      },
      dark: {
        pageBg: '#362428',
        heading: '#f2b1bd',
        fieldBg: '#4e373c',
        fieldBorder: '#8c6b73',
        text: '#f9ecef',
        placeholder: '#e4c8ce',
        accent: '#e59fac',
        accentFg: '#3f0e1a',
        accentSoft: '#6a2b3a',
        accentSoftFg: '#ffe0e5',
        focus: '#f2b1bd',
        selectionBg: '#6a2b3a',
        panelBg: '#2e1f23',
        panelSurface: '#24181b',
        panelTile: '#221619',
        panelBorder: '#4f373d',
        panelMuted: '#d6bac0',
      },
    },
    {
      id: 'rose',
      nameKey: 'theme_rose',
      fallbackName: 'Dusty Rose',
      swatch: {
        light: { top: '#ecd9dc', bl: '#6b4c52', br: '#e6dee0' },
        dark: { top: '#4e3a3e', bl: '#c7abaf', br: '#766769' },
      },
      light: {
        pageBg: '#faf6f7',
        heading: '#5e4247',
        fieldBg: '#ffffff',
        fieldBorder: '#907b7f',
        text: '#2d2123',
        placeholder: '#614e52',
        accent: '#6b4c52',
        accentFg: '#ffffff',
        accentSoft: '#ecd9dc',
        accentSoftFg: '#382126',
        focus: '#6b4c52',
        selectionBg: '#e9d5d8',
        panelBg: '#fdfafb',
        panelSurface: '#f4ecef',
        panelTile: '#eee5e7',
        panelBorder: '#ded2d4',
        panelMuted: '#645155',
      },
      dark: {
        pageBg: '#32292b',
        heading: '#d9bdc1',
        fieldBg: '#483d3f',
        fieldBorder: '#817174',
        text: '#f5edee',
        placeholder: '#dacacd',
        accent: '#c7abaf',
        accentFg: '#2e1c20',
        accentSoft: '#4e3a3e',
        accentSoftFg: '#f0dfe2',
        focus: '#d9bdc1',
        selectionBg: '#4e3a3e',
        panelBg: '#2b2325',
        panelSurface: '#221b1d',
        panelTile: '#20191b',
        panelBorder: '#483c3e',
        panelMuted: '#cbbbc0',
      },
    },
    {
      id: 'pink',
      nameKey: 'theme_pink',
      fallbackName: 'Pink',
      swatch: {
        light: { top: '#fad6f2', bl: '#823c7a', br: '#eadde7' },
        dark: { top: '#5e2d59', bl: '#dd9ed2', br: '#796475' },
      },
      light: {
        pageBg: '#fbf4fa',
        heading: '#73336b',
        fieldBg: '#ffffff',
        fieldBorder: '#957590',
        text: '#2f1d2d',
        placeholder: '#654b61',
        accent: '#823c7a',
        accentFg: '#ffffff',
        accentSoft: '#fad6f2',
        accentSoftFg: '#42153d',
        focus: '#823c7a',
        selectionBg: '#f7d0ef',
        panelBg: '#fef9fd',
        panelSurface: '#f6eaf4',
        panelTile: '#f0e2ee',
        panelBorder: '#e0cce0',
        panelMuted: '#694f65',
      },
      dark: {
        pageBg: '#342432',
        heading: '#ebb0e1',
        fieldBg: '#4b3648',
        fieldBorder: '#876a83',
        text: '#f7edf6',
        placeholder: '#e1c8de',
        accent: '#dd9ed2',
        accentFg: '#3a1135',
        accentSoft: '#5e2d59',
        accentSoftFg: '#fcdef7',
        focus: '#ebb0e1',
        selectionBg: '#5e2d59',
        panelBg: '#2d1f2b',
        panelSurface: '#231722',
        panelTile: '#211620',
        panelBorder: '#4c3649',
        panelMuted: '#d2bad0',
      },
    },
    {
      id: 'purple',
      nameKey: 'theme_purple',
      fallbackName: 'Purple',
      swatch: {
        light: { top: '#e6dcfa', bl: '#5e458c', br: '#e2dee9' },
        dark: { top: '#49346d', bl: '#bfa8e4', br: '#70677b' },
      },
      light: {
        pageBg: '#f7f5fc',
        heading: '#523b7c',
        fieldBg: '#ffffff',
        fieldBorder: '#85789b',
        text: '#251e33',
        placeholder: '#574c6d',
        accent: '#5e458c',
        accentFg: '#ffffff',
        accentSoft: '#e6dcfa',
        accentSoftFg: '#2a184b',
        focus: '#5e458c',
        selectionBg: '#e3d7f8',
        panelBg: '#fbfaff',
        panelSurface: '#f0ecf7',
        panelTile: '#eae5f3',
        panelBorder: '#d7cfe6',
        panelMuted: '#5b5070',
      },
      dark: {
        pageBg: '#2c2538',
        heading: '#d1bcf2',
        fieldBg: '#413852',
        fieldBorder: '#7a6e91',
        text: '#f2eef9',
        placeholder: '#d4cbe5',
        accent: '#bfa8e4',
        accentFg: '#241442',
        accentSoft: '#49346d',
        accentSoftFg: '#ebe2fc',
        focus: '#d1bcf2',
        selectionBg: '#49346d',
        panelBg: '#262030',
        panelSurface: '#1d1826',
        panelTile: '#1c1724',
        panelBorder: '#423854',
        panelMuted: '#c2b9d4',
      },
    },
  ];

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function normalizeHex(input) {
    if (typeof input !== 'string') return '#1a73e8';
    const cleaned = input.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
      return (
        '#' +
        cleaned
          .split('')
          .map(ch => ch + ch)
          .join('')
          .toLowerCase()
      );
    }
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
      return '#' + cleaned.toLowerCase();
    }
    return '#1a73e8';
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = n => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) {
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
      } else if (max === gn) {
        h = (bn - rn) / d + 2;
      } else {
        h = (rn - gn) / d + 4;
      }
      h *= 60;
    }

    return { h: Math.round(h) % 360, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0;
    let g = 0;
    let b = 0;

    if (hn < 60) {
      r = c;
      g = x;
    } else if (hn < 120) {
      r = x;
      g = c;
    } else if (hn < 180) {
      g = c;
      b = x;
    } else if (hn < 240) {
      g = x;
      b = c;
    } else if (hn < 300) {
      r = x;
      b = c;
    } else {
      r = c;
      b = x;
    }

    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const channel = v => {
      const n = v / 255;
      return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }

  function contrastRatio(hexA, hexB) {
    const l1 = relativeLuminance(hexA);
    const l2 = relativeLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function ensureMinContrast(h, s, initialL, againstHex, minRatio, direction) {
    let l = initialL;
    for (let i = 0; i < 40; i++) {
      const candidate = hslToHex(h, s, l);
      if (contrastRatio(candidate, againstHex) >= minRatio) {
        return candidate;
      }
      l = clamp(l + direction * 2.5, 4, 96);
    }
    return hslToHex(h, s, direction < 0 ? 12 : 92);
  }

  /**
   * Generates an accessible Light & Dark Material-inspired palette from any hex color.
   */
  function buildCustomTheme(hexInput) {
    const hex = normalizeHex(hexInput);
    const { r, g, b } = hexToRgb(hex);
    const { h, s } = rgbToHsl(r, g, b);

    const isNeutral = s < 8;
    const chroma = isNeutral ? 4 : clamp(s, 22, 72);
    const softChroma = isNeutral ? 3 : clamp(s * 0.45, 10, 32);
    const neutralTint = isNeutral ? 3 : clamp(s * 0.28, 8, 22);

    // Light palette
    const lightPageBg = hslToHex(h, clamp(softChroma, 0, 42), 96.5);
    const lightHeading = ensureMinContrast(h, chroma, 36, lightPageBg, 5.2, -1);
    const lightAccent = ensureMinContrast(h, clamp(chroma + 8, 12, 78), 38, '#ffffff', 4.6, -1);
    const lightAccentSoft = hslToHex(h, clamp(chroma, 8, 65), 88);
    const lightAccentSoftFg = ensureMinContrast(h, chroma, 22, lightAccentSoft, 7.0, -1);
    const lightFieldBorder = ensureMinContrast(h, neutralTint, 52, '#ffffff', 3.1, -1);
    const lightText = hslToHex(h, neutralTint, 16);
    const lightPlaceholder = ensureMinContrast(h, neutralTint, 40, '#ffffff', 4.7, -1);
    const lightPanelBg = hslToHex(h, clamp(softChroma * 0.5, 0, 28), 98.5);
    const lightPanelSurface = hslToHex(h, clamp(softChroma * 0.7, 0, 32), 93.5);
    const lightPanelTile = hslToHex(h, clamp(softChroma * 0.75, 0, 34), 91.5);
    const lightPanelBorder = hslToHex(h, neutralTint, 83);
    const lightPanelMuted = ensureMinContrast(h, neutralTint, 39, lightPanelBg, 4.7, -1);

    // Dark palette
    const darkPageBg = hslToHex(h, neutralTint, 19);
    const darkFieldBg = hslToHex(h, neutralTint, 28);
    const darkFieldBorder = ensureMinContrast(h, neutralTint, 51, darkPageBg, 3.1, 1);
    const darkAccent = ensureMinContrast(h, clamp(chroma, 18, 75), 76, darkPageBg, 5.5, 1);
    const darkHeading = isNeutral
      ? '#f1f3f4'
      : ensureMinContrast(h, clamp(chroma + 8, 22, 82), 80, darkPageBg, 6.2, 1);
    const darkAccentFg =
      contrastRatio('#ffffff', darkAccent) >= contrastRatio('#101418', darkAccent)
        ? '#ffffff'
        : hslToHex(h, clamp(chroma, 12, 60), 14);
    const darkAccentSoft = hslToHex(h, clamp(chroma * 0.75, 8, 58), 26);
    const darkAccentSoftFg = ensureMinContrast(h, clamp(chroma, 12, 65), 88, darkAccentSoft, 7.0, 1);
    const darkText = hslToHex(h, clamp(neutralTint * 0.6, 0, 24), 95);
    const darkPlaceholder = ensureMinContrast(h, clamp(neutralTint * 0.8, 0, 28), 82, darkFieldBg, 4.8, 1);
    const darkPanelBg = hslToHex(h, neutralTint, 16);
    const darkPanelSurface = hslToHex(h, neutralTint, 12.5);
    const darkPanelTile = hslToHex(h, neutralTint, 11.5);
    const darkPanelBorder = hslToHex(h, neutralTint, 28);
    const darkPanelMuted = ensureMinContrast(h, clamp(neutralTint * 0.7, 0, 22), 75, darkPanelBg, 4.8, 1);

    return {
      id: 'custom',
      nameKey: 'custom_color',
      fallbackName: 'Custom color',
      seedHex: hex,
      swatch: {
        light: {
          top: lightAccentSoft,
          bl: lightAccent,
          br: hslToHex(h, neutralTint, 86),
        },
        dark: {
          top: darkAccentSoft,
          bl: darkAccent,
          br: hslToHex(h, neutralTint, 44),
        },
      },
      light: {
        pageBg: lightPageBg,
        heading: lightHeading,
        fieldBg: '#ffffff',
        fieldBorder: lightFieldBorder,
        text: lightText,
        placeholder: lightPlaceholder,
        accent: lightAccent,
        accentFg: '#ffffff',
        accentSoft: lightAccentSoft,
        accentSoftFg: lightAccentSoftFg,
        focus: lightAccent,
        selectionBg: lightAccentSoft,
        panelBg: lightPanelBg,
        panelSurface: lightPanelSurface,
        panelTile: lightPanelTile,
        panelBorder: lightPanelBorder,
        panelMuted: lightPanelMuted,
      },
      dark: {
        pageBg: darkPageBg,
        heading: darkHeading,
        fieldBg: darkFieldBg,
        fieldBorder: darkFieldBorder,
        text: darkText,
        placeholder: darkPlaceholder,
        accent: darkAccent,
        accentFg: darkAccentFg,
        accentSoft: darkAccentSoft,
        accentSoftFg: darkAccentSoftFg,
        focus: darkAccent,
        selectionBg: darkAccentSoft,
        panelBg: darkPanelBg,
        panelSurface: darkPanelSurface,
        panelTile: darkPanelTile,
        panelBorder: darkPanelBorder,
        panelMuted: darkPanelMuted,
      },
    };
  }

  function resolveTheme(settings) {
    if (settings.themeId === 'custom') {
      return buildCustomTheme(settings.customColor);
    }
    return PRESET_THEMES.find(t => t.id === settings.themeId) || PRESET_THEMES[0];
  }

  function ld(lightVal, darkVal) {
    return `light-dark(${lightVal}, ${darkVal})`;
  }

  function normalizeShortcutUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return { valid: false, empty: true };
    const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { valid: false, empty: false };
      }
      if (!parsed.hostname) {
        return { valid: false, empty: false };
      }
      return {
        valid: true,
        empty: false,
        url: parsed.href,
        hostname: parsed.hostname,
      };
    } catch {
      return { valid: false, empty: false };
    }
  }

  function canonicalizeUrlKey(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      const port = parsed.port ? `:${parsed.port}` : '';
      const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, '');
      return `${host}${port}${path}${parsed.search}`;
    } catch {
      return String(rawUrl || '').trim().toLowerCase();
    }
  }

  function getEffectiveSuggestionProviderId(settings) {
    if (SUGGESTION_PROVIDERS.some(p => p.id === settings.searchEngine)) {
      return settings.searchEngine;
    }
    if (SUGGESTION_PROVIDERS.some(p => p.id === settings.suggestionProvider)) {
      return settings.suggestionProvider;
    }
    return 'google';
  }

  function engineNeedsSuggestionSource(searchEngine) {
    return !SUGGESTION_PROVIDERS.some(p => p.id === searchEngine);
  }

  function validateQueryUrlTemplate(rawUrl) {
    const template = String(rawUrl || '').trim();
    if (!template) return { valid: false, empty: true };
    if (!template.includes('%s') && !template.includes('{query}')) {
      return { valid: false, empty: false };
    }
    try {
      const testUrl = template.replaceAll('%s', 'test').replaceAll('{query}', 'test');
      const parsed = new URL(testUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { valid: false, empty: false };
      }
      if (!parsed.hostname) {
        return { valid: false, empty: false };
      }
      return { valid: true, empty: false, template, host: parsed.hostname };
    } catch {
      return { valid: false, empty: false };
    }
  }

  function sanitizeEnabledAiProviders(rawList) {
    if (!Array.isArray(rawList)) return [...DEFAULT_ENABLED_AI_PROVIDERS];
    const validIds = new Set(AI_PROVIDERS.map(provider => provider.id));
    const seen = new Set();
    const result = [];
    for (const id of rawList) {
      if (typeof id !== 'string' || !validIds.has(id) || seen.has(id)) continue;
      seen.add(id);
      result.push(id);
    }
    return result;
  }

  function sanitizeCustomAiProviders(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seenIds = new Set();
    const result = [];
    for (let i = 0; i < rawList.length; i += 1) {
      const item = rawList[i];
      if (!item || typeof item !== 'object') continue;
      const check = validateQueryUrlTemplate(item.url);
      if (!check.valid) continue;
      let id =
        typeof item.id === 'string' && item.id.trim()
          ? item.id.trim()
          : `ai_${i}_${check.host}`;
      while (seenIds.has(id) || AI_PROVIDERS.some(p => p.id === id)) {
        id = `${id}_${i}`;
      }
      seenIds.add(id);
      const rawName = typeof item.name === 'string' ? item.name.trim() : '';
      const name = (rawName || check.host.replace(/^www\./, '')).slice(0, 40);
      result.push({ id, name, url: check.template, host: check.host });
      if (result.length >= 20) break;
    }
    return result;
  }

  function sanitizeCustomShortcuts(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seenIds = new Set();
    const result = [];
    for (let i = 0; i < rawList.length; i += 1) {
      const item = rawList[i];
      if (!item || typeof item !== 'object') continue;
      const check = normalizeShortcutUrl(item.url);
      if (!check.valid) continue;
      let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `sc_${i}_${check.hostname}`;
      while (seenIds.has(id)) {
        id = `${id}_${i}`;
      }
      seenIds.add(id);
      const rawTitle = typeof item.title === 'string' ? item.title.trim() : '';
      const title = (rawTitle || check.hostname.replace(/^www\./, '')).slice(0, 80);
      result.push({ id, title, url: check.url });
    }
    return result;
  }

  function sanitizeHiddenTopSites(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const result = [];
    for (const entry of rawList) {
      if (typeof entry !== 'string') continue;
      const trimmed = entry.trim();
      if (!trimmed) continue;
      const key = canonicalizeUrlKey(trimmed);
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(trimmed);
      if (result.length >= 200) break;
    }
    return result;
  }

  function sanitizeSettings(raw) {
    const merged = { ...DEFAULT_SETTINGS, ...(raw && typeof raw === 'object' ? raw : {}) };
    if (merged.mode !== 'light' && merged.mode !== 'dark' && merged.mode !== 'device') {
      merged.mode = 'device';
    }
    if (
      merged.themeId !== 'custom' &&
      !PRESET_THEMES.some(preset => preset.id === merged.themeId)
    ) {
      merged.themeId = DEFAULT_SETTINGS.themeId;
    }
    merged.customColor = normalizeHex(merged.customColor);
    merged.showGreeting = merged.showGreeting !== false;
    if (!GREETING_MODES.includes(merged.greetingMode)) {
      merged.greetingMode = DEFAULT_SETTINGS.greetingMode;
    }
    if (typeof merged.greeting !== 'string') {
      merged.greeting = DEFAULT_GREETING;
    }
    if (typeof merged.greetingName !== 'string') {
      merged.greetingName = '';
    } else {
      merged.greetingName = merged.greetingName.slice(0, 60);
    }
    merged.clock24Hour = merged.clock24Hour !== false;
    merged.clockShowSeconds = Boolean(merged.clockShowSeconds);
    merged.clockShowDate = merged.clockShowDate !== false;
    merged.showSearch = merged.showSearch !== false;
    if (!SEARCH_ENGINES.some(engine => engine.id === merged.searchEngine)) {
      merged.searchEngine = DEFAULT_SETTINGS.searchEngine;
    }
    if (typeof merged.customSearchUrl !== 'string') {
      merged.customSearchUrl = '';
    }
    merged.showSearchSuggestions = Boolean(merged.showSearchSuggestions);
    if (!SUGGESTION_PROVIDERS.some(provider => provider.id === merged.suggestionProvider)) {
      merged.suggestionProvider = DEFAULT_SETTINGS.suggestionProvider;
    }
    merged.showAiMode = Boolean(merged.showAiMode);
    merged.enabledAiProviders = sanitizeEnabledAiProviders(raw?.enabledAiProviders);
    merged.customAiProviders = sanitizeCustomAiProviders(raw?.customAiProviders);
    // Migrate legacy single customAiUrl if present.
    if (
      merged.customAiProviders.length === 0 &&
      typeof raw?.customAiUrl === 'string' &&
      raw.customAiUrl.trim()
    ) {
      const migrated = sanitizeCustomAiProviders([
        { id: 'ai_custom_legacy', name: '', url: raw.customAiUrl },
      ]);
      if (migrated.length > 0) {
        merged.customAiProviders = migrated;
        if (raw.aiProvider === 'custom') {
          merged.aiProvider = migrated[0].id;
        }
      }
    }
    if (merged.enabledAiProviders.length === 0 && merged.customAiProviders.length === 0) {
      merged.enabledAiProviders = [AI_PROVIDERS[0].id];
    }
    const activeAiIds = new Set([
      ...merged.enabledAiProviders,
      ...merged.customAiProviders.map(item => item.id),
    ]);
    if (!activeAiIds.has(merged.aiProvider)) {
      merged.aiProvider =
        merged.enabledAiProviders[0] || merged.customAiProviders[0]?.id || AI_PROVIDERS[0].id;
    }
    delete merged.customAiUrl;
    merged.showShortcuts = Boolean(merged.showShortcuts);
    merged.shortcutsOpenInNewTab = Boolean(merged.shortcutsOpenInNewTab);
    const parsedMax = Number(merged.maxShortcuts);
    merged.maxShortcuts = Number.isFinite(parsedMax)
      ? clamp(Math.round(parsedMax), MAX_SHORTCUTS_MIN, MAX_SHORTCUTS_MAX)
      : DEFAULT_SETTINGS.maxShortcuts;
    const parsedPerRow = Number(merged.shortcutsPerRow);
    merged.shortcutsPerRow = Number.isFinite(parsedPerRow)
      ? clamp(Math.round(parsedPerRow), SHORTCUTS_PER_ROW_MIN, SHORTCUTS_PER_ROW_MAX)
      : DEFAULT_SETTINGS.shortcutsPerRow;
    merged.fillWithTopSites = Boolean(merged.fillWithTopSites);
    merged.customShortcuts = sanitizeCustomShortcuts(merged.customShortcuts);
    merged.hiddenTopSites = sanitizeHiddenTopSites(merged.hiddenTopSites);
    merged.hasBackground = Boolean(merged.hasBackground);
    merged.backgroundDim = clamp(Math.round(Number(merged.backgroundDim) || 0), BG_DIM_MIN, BG_DIM_MAX);
    merged.backgroundBlur = clamp(
      Math.round(Number(merged.backgroundBlur) || 0),
      BG_BLUR_MIN,
      BG_BLUR_MAX
    );
    merged.backgroundUpdatedAt = Number(merged.backgroundUpdatedAt) || 0;
    return merged;
  }

  function applySettingsToDocument(rawSettings) {
    const settings = sanitizeSettings(rawSettings);
    const theme = resolveTheme(settings);
    const root = document.documentElement;

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = settings.mode === 'device' ? 'light dark' : settings.mode;
    }

    const vars = {
      '--page-background': ld(theme.light.pageBg, theme.dark.pageBg),
      '--heading-color': ld(theme.light.heading, theme.dark.heading),
      '--field-background': ld(theme.light.fieldBg, theme.dark.fieldBg),
      '--field-border': ld(theme.light.fieldBorder, theme.dark.fieldBorder),
      '--text': ld(theme.light.text, theme.dark.text),
      '--placeholder': ld(theme.light.placeholder, theme.dark.placeholder),
      '--accent': ld(theme.light.accent, theme.dark.accent),
      '--accent-fg': ld(theme.light.accentFg, theme.dark.accentFg),
      '--accent-soft': ld(theme.light.accentSoft, theme.dark.accentSoft),
      '--accent-soft-fg': ld(theme.light.accentSoftFg, theme.dark.accentSoftFg),
      '--pill-active-bg': ld(theme.light.accentSoft, theme.dark.accent),
      '--pill-active-fg': ld(theme.light.accentSoftFg, theme.dark.accentFg),
      '--focus': ld(theme.light.focus, theme.dark.focus),
      '--selection-bg': ld(theme.light.selectionBg, theme.dark.selectionBg),
      '--error': ld('#b3261e', '#ffb4ab'),
      '--panel-bg': ld(theme.light.panelBg, theme.dark.panelBg),
      '--panel-surface': ld(theme.light.panelSurface, theme.dark.panelSurface),
      '--panel-tile': ld(theme.light.panelTile, theme.dark.panelTile),
      '--panel-border': ld(theme.light.panelBorder, theme.dark.panelBorder),
      '--panel-muted': ld(theme.light.panelMuted, theme.dark.panelMuted),
      '--bg-dim': (settings.backgroundDim / 100).toFixed(2),
      '--bg-blur': `${settings.backgroundBlur}px`,
      '--shortcuts-columns': String(settings.shortcutsPerRow),
    };

    for (const [prop, val] of Object.entries(vars)) {
      root.style.setProperty(prop, val);
    }

    root.dataset.hasBg = settings.hasBackground ? 'true' : 'false';
    root.dataset.hasBgBlur =
      settings.hasBackground && settings.backgroundBlur > 0 ? 'true' : 'false';
    root.dataset.greetingMode = settings.greetingMode;
    const isCustomEmpty =
      settings.greetingMode === 'custom' && settings.greeting.trim() === '';
    root.dataset.greetingHidden = !settings.showGreeting || isCustomEmpty ? 'true' : 'false';
    root.dataset.searchHidden = settings.showSearch ? 'false' : 'true';
    root.dataset.aiModeEnabled = settings.showAiMode ? 'true' : 'false';
    root.dataset.shortcutsHidden = settings.showShortcuts ? 'false' : 'true';
    return settings;
  }

  function readCachedSettings() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      return sanitizeSettings(JSON.parse(raw));
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function writeCachedSettings(settings) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(sanitizeSettings(settings)));
    } catch {
      // Ignore storage quota or privacy restrictions for fast cache.
    }
  }

  globalThis.NEWTAB_THEME = {
    CACHE_KEY,
    DEFAULT_GREETING,
    DEFAULT_SETTINGS,
    MAX_SHORTCUTS_MIN,
    MAX_SHORTCUTS_MAX,
    SHORTCUTS_PER_ROW_MIN,
    SHORTCUTS_PER_ROW_MAX,
    GREETING_MODES,
    BG_DIM_MIN,
    BG_DIM_MAX,
    BG_BLUR_MIN,
    BG_BLUR_MAX,
    PRESET_THEMES,
    SEARCH_ENGINES,
    SUGGESTION_PROVIDERS,
    AI_PROVIDERS,
    DEFAULT_ENABLED_AI_PROVIDERS,
    validateQueryUrlTemplate,
    normalizeHex,
    hexToRgb,
    rgbToHsl,
    hslToHex,
    normalizeShortcutUrl,
    canonicalizeUrlKey,
    getEffectiveSuggestionProviderId,
    engineNeedsSuggestionSource,
    buildCustomTheme,
    resolveTheme,
    sanitizeSettings,
    applySettingsToDocument,
    readCachedSettings,
    writeCachedSettings,
  };

  // Synchronous pre-paint boot to prevent FOUC on new tab open.
  applySettingsToDocument(readCachedSettings());
})();
