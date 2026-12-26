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

  const url = new URL(location.href);
  const current = document.documentElement.lang;
  const page = url.pathname.split('/').pop();
  // Keep links to the old inline biography working.
  if (url.hash === '#about' && ['', 'index.html', 'en.html', 'de.html'].includes(page)) {
    const destination = current === 'ru' ? 'about.html' : 'about-' + current + '.html';
    location.replace(destination + url.search);
    return;
  }

  // The Russian pages also serve as the automatic entry points.
  if (current !== 'ru') return;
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
  const prefix = ['kids.html', 'about.html'].includes(page) ? page.replace('.html', '-') : '';
  location.replace(prefix + language + '.html' + url.search + url.hash);
})();
