// Usage: node check_site.js [path-to-index.html]   (needs Playwright)
// Checks html lang, title, data-section blocks, empty i18n nodes, horizontal scroll and console errors.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const url = 'file://' + path.resolve(process.argv[2] || 'src/index.html');
  const need = ['intro','education','subjects','activities','projects','plans','contact','privacy'];
  const b = await chromium.launch(); let bad = 0;
  for (const width of [1280, 375]) {
    const p = await b.newPage({ viewport: { width, height: 800 } });
    const errs = []; p.on('console', m => m.type()==='error' && errs.push(m.text())); p.on('pageerror', e => errs.push(String(e)));
    await p.goto(url);
    for (const l of ['kk','ru','en']) {
      await p.click(`[data-testid="lang-${l}"]`);
      const r = await p.evaluate(() => ({ lang: document.documentElement.lang, title: document.title,
        sec: [...document.querySelectorAll('[data-section]')].map(e => e.dataset.section),
        empty: [...document.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim()).length,
        scroll: document.documentElement.scrollWidth > document.documentElement.clientWidth }));
      const ok = r.lang===l && r.title && need.every(s => r.sec.includes(s)) && r.empty===0 && !r.scroll;
      if (!ok) bad++; console.log(width, l, ok ? 'OK' : 'FAIL', JSON.stringify(r));
    }
    if (errs.length) { bad++; console.log(width, 'console errors', errs); }
    await p.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
