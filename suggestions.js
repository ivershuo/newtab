(() => {
  const MAX_SUGGESTIONS = 8;
  const MAX_CACHE_ENTRIES = 60;
  const cache = new Map();
  const preconnectedOrigins = new Set();

  function parseOpenSearchList(data) {
    if (!Array.isArray(data) || !Array.isArray(data[1])) return [];
    return data[1].filter(item => typeof item === 'string');
  }

  function parseBaiduSuggestions(data) {
    if (!data || !Array.isArray(data.g)) return [];
    return data.g
      .map(entry => (entry && typeof entry.q === 'string' ? entry.q : ''))
      .filter(Boolean);
  }

  function getLangParam() {
    return globalThis.document?.documentElement?.lang || 'en';
  }

  const ADAPTERS = {
    google: {
      origin: 'https://suggestqueries.google.com',
      buildUrl: q =>
        `https://suggestqueries.google.com/complete/search?client=firefox&hl=${encodeURIComponent(getLangParam())}&q=${encodeURIComponent(q)}`,
      parse: parseOpenSearchList,
    },
    bing: {
      origin: 'https://api.bing.com',
      buildUrl: q => `https://api.bing.com/osjson.aspx?query=${encodeURIComponent(q)}`,
      parse: parseOpenSearchList,
    },
    baidu: {
      origin: 'https://www.baidu.com',
      buildUrl: q => `https://www.baidu.com/sugrec?prod=pc&wd=${encodeURIComponent(q)}`,
      parse: parseBaiduSuggestions,
    },
    duckduckgo: {
      origin: 'https://duckduckgo.com',
      buildUrl: q => `https://duckduckgo.com/ac/?q=${encodeURIComponent(q)}&type=list`,
      parse: parseOpenSearchList,
    },
    yahoo: {
      origin: 'https://ff.search.yahoo.com',
      buildUrl: q =>
        `https://ff.search.yahoo.com/gossip?output=fxjson&command=${encodeURIComponent(q)}`,
      parse: parseOpenSearchList,
    },
    yandex: {
      origin: 'https://suggest.yandex.com',
      buildUrl: q => `https://suggest.yandex.com/suggest-ff.cgi?part=${encodeURIComponent(q)}`,
      parse: parseOpenSearchList,
    },
    kagi: {
      origin: 'https://kagi.com',
      buildUrl: q => `https://kagi.com/api/autosuggest?q=${encodeURIComponent(q)}`,
      parse: parseOpenSearchList,
    },
  };

  function looksLikeUrl(text) {
    const trimmed = text.trim();
    if (!trimmed || /\s/.test(trimmed)) return false;
    return /^(https?:\/\/|chrome:\/\/|file:\/\/|localhost(?::\d+)?)/i.test(trimmed);
  }

  function makeCacheKey(providerId, query) {
    return `${providerId}\0${String(query || '').trim().toLowerCase()}`;
  }

  function normalizeSuggestions(rawItems) {
    const seen = new Set();
    const clean = [];
    for (const raw of rawItems) {
      const text = String(raw || '').trim();
      if (!text) continue;
      const key = text.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      clean.push(text);
      if (clean.length >= MAX_SUGGESTIONS) break;
    }
    return clean;
  }

  function setCache(key, value) {
    if (cache.has(key)) {
      cache.delete(key);
    }
    cache.set(key, value);
    if (cache.size > MAX_CACHE_ENTRIES) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey !== undefined) {
        cache.delete(oldestKey);
      }
    }
  }

  function getCachedSuggestions(providerId, query) {
    const trimmed = String(query || '').trim();
    if (!trimmed) return null;
    const key = makeCacheKey(providerId, trimmed);
    if (!cache.has(key)) return null;
    const cached = cache.get(key);
    cache.delete(key);
    cache.set(key, cached);
    return cached;
  }

  function filterMatchingSuggestions(items, query) {
    const lower = String(query || '').trim().toLowerCase();
    if (!lower || !Array.isArray(items) || !items.length) return [];
    return items.filter(item => item.toLowerCase().startsWith(lower)).slice(0, MAX_SUGGESTIONS);
  }

  function getCachedPrefixFallback(providerId, query) {
    const lower = String(query || '').trim().toLowerCase();
    if (lower.length < 2) return [];
    for (let len = lower.length - 1; len >= 1; len -= 1) {
      const prefixKey = `${providerId}\0${lower.slice(0, len)}`;
      if (cache.has(prefixKey)) {
        const matches = filterMatchingSuggestions(cache.get(prefixKey), lower);
        if (matches.length > 0) return matches;
      }
    }
    return [];
  }

  function preconnect(providerId) {
    const adapter = ADAPTERS[providerId];
    if (!adapter?.origin || preconnectedOrigins.has(adapter.origin)) return;
    if (!globalThis.document?.head) return;
    preconnectedOrigins.add(adapter.origin);
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = adapter.origin;
    link.crossOrigin = 'anonymous';
    document.head.append(link);
  }

  function clearCache() {
    cache.clear();
  }

  async function fetchSuggestions(providerId, query, { signal } = {}) {
    const adapter = ADAPTERS[providerId];
    const trimmed = String(query || '').trim();
    if (!adapter || !trimmed || trimmed.length > 200 || looksLikeUrl(trimmed)) {
      return [];
    }

    const cached = getCachedSuggestions(providerId, trimmed);
    if (cached) {
      return cached;
    }

    const response = await fetch(adapter.buildUrl(trimmed), {
      method: 'GET',
      credentials: 'omit',
      signal,
    });
    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    const list = normalizeSuggestions(adapter.parse(data));
    setCache(makeCacheKey(providerId, trimmed), list);
    return list;
  }

  globalThis.NEWTAB_SUGGESTIONS = {
    MAX_SUGGESTIONS,
    looksLikeUrl,
    getCachedSuggestions,
    getCachedPrefixFallback,
    filterMatchingSuggestions,
    preconnect,
    clearCache,
    fetchSuggestions,
  };
})();
