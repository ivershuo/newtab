const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('#search-status');
let isSearching = false;

const searchLabel = chrome.i18n.getMessage('search_label');
document.documentElement.lang = chrome.i18n.getMessage('search_language');
searchInput.placeholder = searchLabel;
searchInput.setAttribute('aria-label', searchLabel);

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
    await chrome.search.query({ text });
  } catch {
    searchStatus.textContent = chrome.i18n.getMessage('search_error');
    searchInput.focus();
  } finally {
    isSearching = false;
  }
});
