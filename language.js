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

  // Only the default Chinese URL detects language. A shared English URL is
  // explicit, so opening it never redirects the visitor based on preferences.
  const preferred = explicit === 'zh-CN' || explicit === 'en'
    ? explicit
    : saved || (/^zh(?:-|$)/i.test(navigator.language) ? 'zh-CN' : 'en');
  if (pageLanguage === 'zh-CN' && preferred === 'en') {
    const target = new URL('en/index.html', url);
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
