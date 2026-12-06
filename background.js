chrome.action.onClicked.addListener(async tab => {
  if (tab?.id != null) {
    try {
      const response = await chrome.tabs.sendMessage(tab.id, {
        type: 'TOGGLE_CUSTOMIZE',
      });
      if (response?.ok) return;
    } catch {
      // Active tab is not this extension's New Tab page; open one with the panel open.
    }
  }

  await chrome.tabs.create({
    url: chrome.runtime.getURL('newtab.html?customize=1'),
  });
});
