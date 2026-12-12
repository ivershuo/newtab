# Privacy Policy for NilTab

Last updated: December 13, 2026

## Overview

NilTab (formerly New Tab) is designed to work completely locally in your browser. We do not collect, sell, share, or transmit any personal information, browsing history, or usage analytics.

## Data Stored Locally on Your Device

All customization data is stored exclusively on your device and never leaves your browser:

- **Extension preferences**: Your appearance mode (Light, Dark, or Device), selected theme color or custom hex color, heading visibility, heading style (custom text, minimal clock with 12/24-hour, seconds, and date toggles, or time-based greeting with optional name), search box visibility, selected search provider, custom search URL template, search suggestion preference and suggestion source, AI mode visibility, enabled AI services, last selected AI service, custom AI services (names and URL templates), shortcut visibility, open-in-new-tab preference, auto-fill most visited sites preference, maximum shortcut count, shortcuts per row, pinned manual shortcuts, hidden top-site URLs, and background overlay/blur levels are stored locally in `chrome.storage.local` (with a lightweight local cache in `localStorage` to apply your theme and visibility settings immediately before first paint).
- **Custom background image**: If you select a local image file as your background, it is stored locally in your browser's IndexedDB. The image is never uploaded to any external server.
- **Most visited sites & site icons (optional)**: If you explicitly enable **Auto-fill most visited sites** or **Show site icons**, the extension requests Chrome's optional `topSites` and/or `favicon` permissions and reads that data strictly locally on your device to render shortcut tiles. This data is never transmitted anywhere.

## Search Queries, AI Prompts & Optional Search Suggestions

NilTab does not log, store, or track what you search or ask AI services.

- When using **Chrome default**, your search text is passed directly to Chrome's built-in `chrome.search` API to open your browser's configured default search engine.
- When using another built-in search engine (such as Google, Bing, Baidu, DuckDuckGo, Yahoo, Yandex, Perplexity, or Kagi), an opt-in AI service (such as ChatGPT, ChatGPT Temporary Chat, Claude, Perplexity, Google AI Mode, or Grok), or a custom URL you configured, the extension navigates the tab directly to that provider's URL with your query.
- **Optional Search Suggestions (off by default)**: If you explicitly enable **Search suggestions** and grant the optional host permission for the selected suggestion provider, the browser may preconnect to that provider's suggestion host to reduce latency, and the text you type into the search box during web search is sent directly from your browser (without cookies) to that search provider's suggestion endpoint to display autocomplete suggestions. Search suggestions are automatically paused while **AI mode** is active so AI prompts are never sent to search suggestion endpoints. Suggestion responses are cached only briefly in memory for the current tab session and are never persisted to disk or sent to any developer server.

Once you navigate to or request suggestions from a search or AI provider, that interaction is governed by that provider's own privacy policy.

## Third-Party Services, Analytics, and Data Sharing

- This extension does not use cookies, telemetry, analytics, crash reporting, or advertising services.
- By default, this extension makes zero network requests. Background network requests occur only if you explicitly opt in to **Search suggestions**, and only to the suggestion endpoint of the provider you chose. **AI mode** makes no background network requests and only navigates to your chosen AI provider's URL when you submit a prompt.

## Data Retention and Deletion

Your settings and custom background image stay on your device for as long as you keep them. You can delete them at any time by:

- Clicking **Remove** in the Background section to delete your stored background image.
- Clicking **Reset to defaults** in the customization panel to restore all default settings, clear stored media, and revoke all granted optional permissions.
- Uninstalling the extension from `chrome://extensions`, which permanently removes all locally stored extension data.

## Changes to This Policy

If the extension's privacy practices change in a future update, this policy will be revised and the "Last updated" date at the top will be updated accordingly.

## Contact

If you have any questions about this Privacy Policy, you can open an issue at [https://github.com/ivershuo/newtab/issues](https://github.com/ivershuo/newtab/issues).
