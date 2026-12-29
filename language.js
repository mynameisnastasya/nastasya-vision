// A language link should always open the requested version. The browser locale
// is never used: search robots come with an English one and would lose this page.
(() => {
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  const page = document.documentElement.lang;
  const valid = value => value === 'ru' || value === 'en';
  // Distinct, permanent language URLs. Old explicit language links still work.
  const preferred = valid(requested) ? requested : page;
  function destination(lang) {
    // A project or rate can be selected after the page first loads.
    const current = new URL(location.href);
    const next = new URL(lang === 'en' ? 'en.html' : './', current);
    next.search = current.search;
    next.hash = current.hash;
    // The ruble-only BUSINESS site has no equivalent in the USD catalogue.
    if (lang === 'en' && ['#price-sitebiz','#all-services'].includes(next.hash)) next.hash = '#prices';
    if (lang === 'en' && next.hash === '#brief-sitebiz') next.hash = '#brief';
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
  function bind() {
    refresh();
    document.querySelector('.language').addEventListener('click', refresh);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, {once:true});
  else bind();
})();
