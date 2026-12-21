(() => {
  const key = 'asyafit.language';
  const supported = ['ru', 'en', 'de'];

  // Only an explicit switch changes the preference for future visits.
  document.addEventListener('click', event => {
    const link = event.target.closest('.languages a[hreflang]');
    if (!link || !supported.includes(link.hreflang)) return;
    try {
      localStorage.setItem(key, link.hreflang);
    } catch {
      // The links still work when the browser blocks storage.
    }
  });

  // The two Russian pages also serve as the automatic entry points.
  if (document.documentElement.lang !== 'ru') return;
  const url = new URL(location.href);
  if (url.searchParams.get('lang') === 'ru') return;

  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Use browser preferences instead.
  }
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  const language = supported.includes(saved) ? saved : preferences
    .map(tag => tag?.split('-')[0].toLowerCase())
    .find(code => supported.includes(code)) || 'en';

  if (language === 'ru') return;
  const prefix = url.pathname.endsWith('/kids.html') ? 'kids-' : '';
  location.replace(prefix + language + '.html' + url.search + url.hash);
})();
