# New Tab

A clean, deeply customizable Manifest V3 Chrome New Tab extension — minimal by default, with optional themes, wallpapers, heading & minimal clock modes, search suggestions, AI mode, and website shortcuts.

## Features

- **Distraction-free canvas** — No floating buttons on the New Tab page; click the extension icon in Chrome's toolbar to slide open the Chrome-style customization panel, or hide every element for a pure blank page.
- **Appearance & Chrome theme presets** — Switch between **Light**, **Dark**, and **Device** modes, choose from **15 built-in Chrome theme colors** (defaulting to **Classic Blue**), or pick any **custom color** using the hue slider, native color picker, or hex input.
- **Custom background image** — Upload or drag-and-drop local images (PNG, JPG, WebP, or GIF) stored locally in IndexedDB, with adjustable **background overlay** and **background blur** sliders for text readability.
- **Customizable heading & minimal clock** — Show or hide the heading, and switch between **Custom text** (`Hello There` by default), a live **Minimal clock** (12/24-hour format, optional seconds, and optional localized date), or a **Time-based greeting** (morning / afternoon / evening with an optional name).
- **Flexible search box, opt-in suggestions & AI mode** — Show or hide the search bar, choose Chrome's default search engine, a built-in provider (Google, Bing, Baidu, DuckDuckGo, Yahoo, Yandex, Perplexity, Kagi), or a **custom search URL** template (`%s` or `{query}`). Optionally enable real-time **search suggestions**, or turn on **AI mode**: click the subtle icon on the left side of the search bar to toggle between web search and AI, type into an auto-growing multiline composer (`Enter` to send, `Shift + Enter` for new lines, with web suggestions automatically paused), and switch between your multi-selected AI services (**ChatGPT**, **ChatGPT Temporary Chat**, **Claude**, **Perplexity**, **Google AI Mode**, **Grok**, and multiple **custom AI URLs**) while remembering your last choice.
- **Opt-in website shortcuts** — Keep the canvas minimal by default, or enable hybrid shortcuts: pin your own shortcuts with **drag-and-drop reordering**, customize both the **maximum display count (`1`–`50`)** and **shortcuts per row (`2`–`10`)**, optionally open shortcuts in a **new tab**, and optionally auto-fill remaining slots with Chrome's **most visited sites** (`topSites`) and local site icons (`favicon`).
- **Fast & private** — Zero tracking, zero network requests by default, instant pre-paint theme loading with no flicker, and localized in English and Simplified Chinese.

## Installation

### Chrome Web Store

Install directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/new-tab/dpfockjhbablbklnkdbkafiecglnaile).

### Load Unpacked (Manual)

1. Download and extract the latest `.zip` from [GitHub Releases](https://github.com/ivershuo/newtab/releases), or clone this repository:
   ```bash
   git clone https://github.com/ivershuo/newtab.git
   ```
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted or cloned directory.
4. Open a new tab, and click the extension icon in the Chrome toolbar whenever you want to customize it.

## Permissions

### Required
- `search` — Performs searches using Chrome's configured default search engine.
- `storage` — Saves your appearance, background, heading, search, AI mode, and shortcut preferences locally and keeps open New Tab pages in sync.

### Optional (requested only when you enable the feature)
- `topSites` — Auto-fills remaining shortcut slots with your most visited sites when enabled.
- `favicon` — Displays Chrome's locally cached website icons on shortcut tiles when enabled.
- Specific search suggestion domains (`optional_host_permissions`) — Requested individually for the active suggestion provider only when **Search suggestions** is enabled.

Clicking **Reset to defaults** restores all settings and revokes all granted optional permissions.

## Privacy

All preferences, custom AI services, custom shortcuts, and background images stay locally on your device; optional search suggestions are off by default (and paused in AI mode), and AI mode makes zero background requests—navigating directly only when you submit a prompt. See the [Privacy Policy](PRIVACY.md) for details.

## License

[MIT](LICENSE)
