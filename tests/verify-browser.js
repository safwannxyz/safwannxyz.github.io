(async () => {
  const R = [];
  const ok = (name, pass, detail) => R.push({ name, pass: !!pass, detail: detail === undefined ? '' : String(detail) });
  const D = window.PORTFOLIO_DATA;
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const vis = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  ok('data loaded', !!(D && D.profile && D.projects), '');
  ok('title', /Safwan/.test(document.title), document.title);
  ['hero', 'about', 'projects', 'results', 'skills', 'experience', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    ok('section #' + id, el && el.getBoundingClientRect().height > 80, el ? Math.round(el.getBoundingClientRect().height) : 'missing');
  });
  ok('one h1', $$('h1').length === 1, $$('h1').length);

  const ap = $$('[data-approach]');
  ok('approach items', D && ap.length === D.profile.approach.length && ap.every((e, i) => e.textContent.trim() === D.profile.approach[i].trim()), ap.map((e) => e.textContent.slice(0, 18)).join(' | '));

  const cards = $$('#projects .project-card');
  ok('project cards', cards.length === D.projects.length, cards.length);
  ok('cards have data-category', cards.every((c) => c.dataset.category && c.dataset.category.trim()), cards.map((c) => c.dataset.category).join(','));

  const chips = $$('[data-filters] .chip');
  const cats = Array.from(new Set(D.projects.map((p) => p.category)));
  ok('chips', chips.length === cats.length + 1 && chips.every((c) => c.hasAttribute('aria-pressed')), chips.map((c) => c.textContent.trim()).join(' | '));
  for (const ch of chips) {
    ch.click(); await sleep(80);
    const cat = ch.dataset.cat;
    const want = cat === 'all' ? D.projects.length : D.projects.filter((p) => p.category === cat).length;
    const shown = cards.filter(vis).length;
    ok('filter ' + cat, shown === want && ch.getAttribute('aria-pressed') === 'true', 'visible ' + shown + ', expected ' + want);
  }
  if (chips[0]) { chips[0].click(); await sleep(80); }

  const blue = $$('a').filter((a) => ['rgb(0, 0, 238)', 'rgb(85, 26, 139)'].includes(getComputedStyle(a).color));
  ok('all links styled', blue.length === 0, blue.map((a) => a.textContent.trim().slice(0, 16)).join(' | '));
  ok('all card links are buttons', $$('#projects a').every((a) => a.className.indexOf('btn') !== -1), '');
  const badHash = $$('a[href^="#"]').filter((a) => a.getAttribute('href').length > 1 && !document.getElementById(a.getAttribute('href').slice(1)));
  ok('anchor targets exist', badHash.length === 0, badHash.length);
  for (const a of $$('a[href]')) {
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|#)/.test(href)) continue;
    const res = await fetch(href, { method: 'HEAD' }).catch(() => null);
    ok('asset ' + href, res && res.ok, res ? res.status : 'failed');
  }

  const canv = $$('.chart-box canvas');
  if (typeof window.Chart === 'function') {
    ok('two canvases', canv.length === 2, canv.length);
    ok('charts drawn', canv.every((c) => window.Chart.getChart(c) && window.Chart.getChart(c).data.datasets.length === 1), canv.map((c) => (window.Chart.getChart(c) ? 'ok' : 'none')).join(','));
    ok('chart height', canv.every((c) => c.parentElement.clientHeight >= 240 && c.clientHeight >= 240), canv.map((c) => c.parentElement.clientHeight + '/' + c.clientHeight).join(','));
  } else {
    ok('chart fallback text', /network connection/i.test(document.body.innerText), 'Chart missing');
  }
  const tables = $$('details table');
  ok('result tables', tables.length === 2 && tables[0].rows.length === D.results.chartA.labels.length + 1 && tables[1].rows.length === D.results.chartB.labels.length + 1, tables.map((t) => t.rows.length).join(','));

  const tgl = document.querySelector('.theme-toggle');
  if (tgl) {
    const t0 = document.documentElement.dataset.theme, l0 = tgl.getAttribute('aria-label');
    const tf0 = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    tgl.click(); await sleep(250);
    const t1 = document.documentElement.dataset.theme, l1 = tgl.getAttribute('aria-label');
    const tf1 = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    ok('theme toggles', t0 !== t1 && !!l0 && !!l1 && l0 !== l1, t0 + ' > ' + t1 + ' | ' + l0 + ' > ' + l1);
    ok('theme repaints tokens', tf0.trim() !== tf1.trim(), tf0.trim() + ' > ' + tf1.trim());
    if (typeof window.Chart === 'function') ok('charts alive after toggle', canv.every((c) => window.Chart.getChart(c)), canv.length);
    tgl.click(); await sleep(150);
  } else { ok('theme toggle', false, 'missing .theme-toggle'); }

  ok('no horizontal scroll', document.documentElement.scrollWidth <= window.innerWidth + 1, document.documentElement.scrollWidth + ' vs ' + window.innerWidth + ' at ' + window.innerWidth + 'px');
  const over = $$('body *').filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > window.innerWidth + 1; });
  ok('nothing past right edge', over.length === 0, over.slice(0, 3).map((e) => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]).join(' '));

  const txt = document.body.innerText;
  ok('no placeholders', !/\b(TODO|lorem|undefined|NaN|\[object Object\])\b/i.test(txt), '');
  ok('no em/en dashes', !/[\u2013\u2014]/.test(txt), '');
  const pub = document.querySelector('[data-public-repos]');
  ok('github line', !!pub && (/Public repositories on GitHub: \d+/.test(pub.textContent) || !!pub.querySelector('a[href*="github.com/safwannxyz"]')), pub ? pub.textContent.trim().slice(0, 48) : 'missing');
  const upd = document.querySelector('[data-last-updated]');
  ok('last updated', !!upd && upd.textContent.trim() === D.profile.lastUpdated, upd ? upd.textContent.trim() : 'missing');

  const fails = R.filter((r) => !r.pass);
  console.log(R.map((r) => (r.pass ? 'PASS ' : 'FAIL ') + r.name + (r.pass ? '' : '  [' + r.detail + ']')).join('\n'));
  console.log('SUMMARY ' + (R.length - fails.length) + '/' + R.length + ' passed');
  return { pass: fails.length === 0, total: R.length, fails };
})()