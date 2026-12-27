// A shared language link takes precedence over a saved choice. The browser locale
// is never used: search robots come with an English one and would lose this page.
(() => {
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  const page = document.documentElement.lang;
  const valid = value => value === 'ru' || value === 'en';
  let saved;
  try {
    if (valid(requested)) localStorage.setItem('portfolio-language', requested);
    else if (page === 'en') localStorage.setItem('portfolio-language', 'en');
    saved = localStorage.getItem('portfolio-language');
  } catch { /* Storage may be disabled. The URL still works. */ }
  const preferred = valid(requested) ? requested : page === 'en' ? 'en' : valid(saved) ? saved : page;
  function destination(lang) {
    const next = new URL(lang === 'en' ? 'en.html' : './', url);
    next.search = url.search;
    next.hash = url.hash;
    return next;
  }
  if (preferred !== page) {
    location.replace(destination(preferred).href);
    return;
  }
  function refresh() {
    const link = document.querySelector('.language');
    const lang = link.hreflang;
    const next = destination(lang);
    next.searchParams.set('lang', lang);
    link.href = next.href;
  }
  document.addEventListener('DOMContentLoaded', () => {
    refresh();
    document.querySelector('.language').addEventListener('click', refresh);
  });
})();
