// Only known source names and short editorial codes can reach the draft.
// No cookies, external requests, referrer, or storage of answers.
(() => {
  const key = 'portfolio-entry-v1';
  const params = new URLSearchParams(location.search);
  function clean(value, code) {
    const name = String(value || '').trim().toLowerCase();
    const source = name === 'ig' ? 'instagram' : name === 'tg' ? 'telegram' : name;
    if (!['instagram', 'telegram', 'website', 'referral', 'vk', 'search', 'check', 'other'].includes(source)) return null;
    return {source, code: /^(?:r\d{2}|w\d{2}[a-z]?)$/i.test(code || '') ? code.toUpperCase() : ''};
  }
  function remember(entry) {
    try {
      if (entry) sessionStorage.setItem(key, JSON.stringify(entry));
      else sessionStorage.removeItem(key);
    } catch { /* The current URL still works in private mode. */ }
  }
  let entry = clean(params.get('utm_source'), params.get('utm_content'));
  if (params.has('utm_source')) remember(entry);
  else {
    try {
      const previous = JSON.parse(sessionStorage.getItem(key));
      entry = clean(previous?.source, previous?.code);
    } catch { /* Storage is optional. */ }
  }
  window.portfolioEntry = {
    entry,
    choose(value) {
      this.entry = clean(value, value === this.entry?.source ? this.entry.code : '');
      remember(this.entry);
    }
  };
})();
