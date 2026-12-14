(() => {
  const preferenceKey = 'inktag-manual-language';
  const url = new URL(location.href);
  const pageLanguage = document.documentElement.lang;
  const explicit = url.searchParams.get('lang');
  let saved = null;

  try {
    if (explicit === 'zh-CN' || explicit === 'en') {
      localStorage.setItem(preferenceKey, explicit);
    }
    saved = localStorage.getItem(preferenceKey);
  } catch {
    // Language links work through the URL when browser storage is unavailable.
  }

  // Detect language only on the home page. An English link stays in English
  // unless the URL explicitly requests Chinese.
  const preferred = explicit === 'zh-CN' || explicit === 'en'
    ? explicit
    : saved || (/^zh(?:-|$)/i.test(navigator.language) ? 'zh-CN' : 'en');
  const route = pageLanguage === 'zh-CN' && preferred === 'en' ? 'en/'
    : pageLanguage === 'en' && explicit === 'zh-CN' ? '../' : null;
  if (route) {
    const target = new URL(route, url);
    target.search = url.search;
    target.hash = url.hash;
    location.replace(target.href);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const switcher = document.querySelector('.language-link');
    const syncAnchor = () => { switcher.hash = location.hash; };
    syncAnchor();
    addEventListener('hashchange', syncAnchor);
  });
})();
