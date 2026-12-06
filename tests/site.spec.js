// Automated acceptance tests for AC-01..AC-08 (docs/requirements.csv).
// Run from the repository root:  node --test tests/site.spec.js
// Needs Node 18+ and the "playwright" package with Chromium installed. No other dependencies.
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const SRC = path.resolve(__dirname, '..', 'src');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
const LANGS = ['kk', 'ru', 'en'];
const SIZES = [{ name: 'desktop', width: 1280, height: 800 }, { name: 'mobile', width: 375, height: 800 }];
const KAZAKH_ONLY = /[әғқңөұүһі]/i;
const CYRILLIC = /[а-яё]/i;

// Expected values are written out here on purpose, so the tests do not just read the dictionary back.
const EXPECT = {
  ru: { edu: ['KBTU', 'Информационные системы', '3 курс', 'Гимназия №60'], heading: 'Образование' },
  kk: { edu: ['KBTU', 'Ақпараттық жүйелер', '3 курс', '№60 гимназия'], heading: 'Білім' },
  en: { edu: ['KBTU', 'Information Systems', '3rd year', 'Gymnasium No. 60'], heading: 'Education' },
};

let server, browser, base;
test.before(async () => {
  server = http.createServer((req, res) => {
    const file = path.join(SRC, req.url.split('?')[0] === '/' ? 'index.html' : req.url.split('?')[0]);
    if (!file.startsWith(SRC) || !fs.existsSync(file)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
test.after(async () => { await browser.close(); server.close(); });

async function open(size, query = '') {
  const context = await browser.newContext({ viewport: { width: size.width, height: size.height } });
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(base + query);
  return { context, page, errors };
}
const visibleText = page => page.evaluate(() =>
  [document.querySelector('header'), document.querySelector('main')].map(e => e.innerText).join('\n'));

for (const size of SIZES) {
  for (const lang of LANGS) {
    test(`AC-01/02/03 ${lang.toUpperCase()} switch: text, html lang, title [${size.name}]`, async () => {
      const { context, page, errors } = await open(size);
      await page.click(`[data-testid="lang-${lang}"]`);
      assert.equal(await page.getAttribute('html', 'lang'), lang);
      assert.ok((await page.title()).length > 5, 'meaningful title');
      assert.equal(await page.locator('#education-title').innerText(), EXPECT[lang].heading);
      const text = await visibleText(page);
      if (lang === 'en') assert.ok(!CYRILLIC.test(text), 'English page contains Cyrillic text');
      if (lang === 'ru') { assert.ok(CYRILLIC.test(text)); assert.ok(!KAZAKH_ONLY.test(text.replace(/[Іі]/g, '')), 'Russian page contains Kazakh letters'); }
      if (lang === 'kk') assert.ok(KAZAKH_ONLY.test(text), 'Kazakh page has no Kazakh letters');
      assert.deepEqual(errors, []);
      await context.close();
    });

    test(`AC-05 education facts in ${lang.toUpperCase()} [${size.name}]`, async () => {
      const { context, page } = await open(size);
      await page.click(`[data-testid="lang-${lang}"]`);
      const edu = await page.locator('[data-section="education"]').innerText();
      for (const fact of EXPECT[lang].edu) assert.ok(edu.includes(fact), `missing "${fact}" in ${lang}`);
      await context.close();
    });

    test(`AC-06 six subjects with descriptions in ${lang.toUpperCase()} [${size.name}]`, async () => {
      const { context, page } = await open(size);
      await page.click(`[data-testid="lang-${lang}"]`);
      const items = page.locator('[data-section="subjects"] .subjects li');
      assert.equal(await items.count(), 6);
      for (let i = 0; i < 6; i++) {
        assert.ok((await items.nth(i).locator('h3').innerText()).trim().length > 3);
        assert.ok((await items.nth(i).locator('p').innerText()).trim().length > 10);
      }
      await context.close();
    });
  }
}

test('AC-04 chosen language survives a reload (all languages)', async () => {
  for (const lang of LANGS) {
    const { context, page } = await open(SIZES[0]);
    await page.click(`[data-testid="lang-${lang}"]`);
    await page.reload();
    assert.equal(await page.getAttribute('html', 'lang'), lang);
    assert.equal(await page.locator('#education-title').innerText(), EXPECT[lang].heading);
    await context.close();
  }
});

for (const lang of LANGS) {
  test(`AC-07 no horizontal scrolling at 375 px in ${lang.toUpperCase()}`, async () => {
    const { context, page } = await open(SIZES[1]);
    await page.click(`[data-testid="lang-${lang}"]`);
    const w = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
    assert.ok(w.s <= w.c, `scrollWidth ${w.s} > clientWidth ${w.c}`);
    await context.close();
  });
}

test('AC-08 mobile menu opens, closes on link tap and on Escape (focus returns to the button)', async () => {
  const { context, page } = await open(SIZES[1]);
  const menu = page.locator('[data-testid="menu"]');
  const nav = page.locator('#nav');
  assert.ok(await menu.isVisible(), 'menu button visible at 375 px');
  assert.ok(!(await nav.isVisible()), 'nav hidden before tapping');
  await menu.click();
  assert.ok(await nav.isVisible(), 'nav visible after tapping');
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  assert.ok((await nav.locator('a').count()) >= 8);
  await nav.locator('a[href="#education"]').click();
  assert.ok(!(await nav.isVisible()), 'nav closes after a link tap');
  await menu.click(); await page.keyboard.press('Escape');
  assert.ok(!(await nav.isVisible()), 'nav closes on Escape');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('data-testid')), 'menu');
  await context.close();
});
