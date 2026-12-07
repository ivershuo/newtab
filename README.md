# New Tab

A clean, minimal Manifest V3 Chrome New Tab extension with customizable themes, wallpapers, greeting text, and search providers.

## Features

- **Distraction-free canvas** — No floating buttons on the New Tab page; click the extension icon in Chrome's toolbar to toggle the customization panel.
- **Appearance & Chrome theme presets** — Switch between **Light**, **Dark**, and **Device** modes, choose from **15 built-in Chrome default theme colors**, or pick any **custom color** using the hue slider, native color picker, or hex input.
- **Custom background image** — Upload or drag-and-drop local images (PNG, JPG, WebP, or GIF) stored locally in IndexedDB, with an adjustable background overlay slider for text readability.
- **Customizable greeting** — Show or hide the greeting heading, edit the text (`Hello There` by default), or reset anytime.
- **Flexible search box** — Show or hide the search bar and choose your preferred search engine: defaults to **Chrome's default search engine**, with built-in options (Google, Bing, Baidu, DuckDuckGo, Yahoo, Yandex, Perplexity, Kagi) and **custom search URL** templates (`%s` or `{query}`).
- **Fast & private** — Zero tracking, zero network requests from the extension itself, instant pre-paint theme loading with no flicker, and localized in English and Simplified Chinese.

> [!NOTE]
> To keep the page minimal and avoid requesting extra permissions, this extension does not currently include website shortcuts. If you rely on New Tab shortcuts, we don't recommend installing it for now.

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

- `search` — Performs searches using Chrome's configured default search engine.
- `storage` — Saves your appearance, greeting, and search preferences locally and keeps open New Tab pages in sync.

## Privacy

All preferences and custom background images stay locally on your device. See the [Privacy Policy](PRIVACY.md) for details.

## License

[MIT](LICENSE)
