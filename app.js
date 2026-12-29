/* Dyson-Mills World Factbook 2026 – app logic. No third-party code, no cookies. */
(function () {
  'use strict';
  const VERSION = '2.0.2';
  const POLICY = 'https://ndovu.org.uk/soundbrief/privacy.html';
  const REPO = 'https://github.com/ndovu09/worldfactbook';
  const D = window.WFB_DATA, I = window.WFB_I18N;
  const BY = Object.fromEntries(D.map(c => [c.iso, c]));
  const LANGS = ['en', 'fr', 'de', 'lb'];
  const VIEWS = ['country', 'compare', 'quiz', 'glossary', 'about'];
  const TAB_ICONS = { country: '🌍', compare: '⚖️', quiz: '❓', glossary: '📖', about: 'ℹ️' };
  const CHIPS = ['all', 'eu', 'EUR', 'AF', 'AS', 'NA', 'SA', 'OC'];
  const store = {
    get(k) { try { return localStorage.getItem('wfb.' + k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('wfb.' + k, v); } catch (e) { /* storage unavailable */ } }
  };
  const S = { lang: 'en', view: 'country', iso: 'LU', cmp: ['LU', 'FR'], term: null, filter: 'all', q: '', quiz: null };

  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const dig = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  function t(path, vars) {
    let v = dig(I[S.lang], path); if (v == null) v = dig(I.en, path);
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return v;
  }
  const nm = c => c.n[S.lang] || c.n.en;
  const cap = c => c.cap[S.lang] || c.cap.en;
  const fold = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const NUMLOC = { en: 'en-GB', fr: 'fr-LU', de: 'de-LU', lb: 'lb' };
  const nfCache = {};
  function fmt(v, dec = 0) {
    if (v == null || isNaN(v)) return '–';
    let loc = NUMLOC[S.lang];
    if (S.lang === 'lb' && !Intl.NumberFormat.supportedLocalesOf(['lb']).length) loc = 'de-LU';
    const key = loc + dec;
    if (!nfCache[key]) nfCache[key] = new Intl.NumberFormat(loc, { maximumFractionDigits: dec });
    return nfCache[key].format(v);
  }
  const fmtPop = p => p >= 1e6 ? fmt(p / 1e6, p >= 1e8 ? 0 : 1) + ' ' + t('million') : fmt(p, 0);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, k) => shuffle(arr.slice()).slice(0, k);

  // Windows has no colour flag emoji: detect support and fall back to a country-code badge.
  const FLAG_OK = (() => {
    try {
      const cv = document.createElement('canvas'); cv.width = cv.height = 24;
      const x = cv.getContext('2d'); x.font = '20px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textBaseline = 'top';
      x.fillText('\u{1F1EB}\u{1F1F7}', 0, 0);
      const d = x.getImageData(0, 0, 24, 24).data;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 100 && (Math.abs(d[i] - d[i + 1]) > 40 || Math.abs(d[i + 1] - d[i + 2]) > 40)) return true;
      return false;
    } catch (e) { return true; }
  })();
  const flag = (c, cls = '') => FLAG_OK
    ? `<span class="flag ${cls}" role="img" aria-label="${esc(nm(c))}">${c.f}</span>`
    : `<span class="flag-code ${cls}" aria-hidden="true">${c.iso}</span>`;

  function leader(p) {
    if (!p) return null;
    const [key, name, f] = p;
    const title = (f && dig(I[S.lang], 'titleF.' + key)) || t('title.' + key) || key;
    return { title, name: name || (key === 'pres' ? t('vacant') : '') };
  }
  const qBtn = term => `<button type="button" class="q" data-term="${term}" aria-label="${esc(t('terms.' + term)[0])}">?</button>`;

  /* ---------- routing ---------- */
  function hashFor(view, param) {
    return '#/' + S.lang + '/' + view + (param ? '/' + param : '');
  }
  function go(view, param) {
    const h = hashFor(view, param);
    if (location.hash === h) route(); else location.hash = h;
  }
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (LANGS.includes(parts[0])) { setLang(parts.shift(), false); }
    const view = VIEWS.includes(parts[0]) ? parts[0] : 'country';
    const param = parts[1];
    S.view = view;
    if (view === 'country' && param && BY[param.toUpperCase()]) S.iso = param.toUpperCase();
    if (view === 'compare' && param) {
      const [a, b] = param.toUpperCase().split('-');
      if (BY[a] && BY[b]) S.cmp = [a, b];
    }
    S.term = view === 'glossary' ? param : null;
    render();
  }

  function setLang(l, rerender = true) {
    if (!LANGS.includes(l) || l === S.lang && !rerender) { S.lang = LANGS.includes(l) ? l : S.lang; return; }
    S.lang = l; store.set('lang', l);
    if (rerender) {
      const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      if (LANGS.includes(parts[0])) parts.shift();
      location.hash = '#/' + l + '/' + (parts.join('/') || 'country/' + S.iso);
    }
  }

  /* ---------- chrome (sidebar, tabs, list) ---------- */
  function renderChrome() {
    document.documentElement.lang = S.lang;
    $('#lang').value = S.lang;
    $('#t-app').textContent = t('appTitle');
    $('#t-sub').textContent = t('subtitle');
    $('#skip').textContent = t('skip');
    $('#open-menu').setAttribute('aria-label', t('menu'));
    $('#close-menu').setAttribute('aria-label', t('close'));
    $('#search').placeholder = t('search', { n: D.length });
    $('#search').setAttribute('aria-label', t('search', { n: D.length }));
    $('#tabs').innerHTML = VIEWS.map(v => `<button type="button" data-view="${v}" ${S.view === v ? 'aria-current="page"' : ''}><span class="ic" aria-hidden="true">${TAB_ICONS[v]}</span>${esc(t('nav.' + v))}</button>`).join('');
    $('#chips').innerHTML = CHIPS.map(k => {
      const label = k === 'all' ? t('all') : k === 'eu' ? '★ ' + t('euShort') : t('regions.' + k);
      return `<button type="button" class="chip ${k === 'eu' ? 'eu' : ''}" data-filter="${k}" aria-pressed="${S.filter === k}">${esc(label)}</button>`;
    }).join('');
    $('#gloss-all').textContent = t('gl.openAll');
    $('#gloss-close').textContent = 'OK';
    $('#site-foot').innerHTML = `${esc(t('foot.pub'))} <a href="mailto:j.dyson@orange.fr">j.dyson@orange.fr</a> · <a href="${POLICY}" target="_blank" rel="noopener">${esc(t('foot.policy'))}</a> · <a href="${POLICY}#legal-notice" target="_blank" rel="noopener">${esc(t('foot.legal'))}</a> · <a href="${REPO}" target="_blank" rel="noopener">${esc(t('foot.source'))}</a>`;
    renderList();
  }

  function filtered() {
    const q = fold(S.q.trim());
    return D.filter(c => {
      if (S.filter === 'eu' && !c.eu) return false;
      if (S.filter !== 'all' && S.filter !== 'eu' && c.r !== S.filter) return false;
      if (!q) return true;
      return fold(nm(c)).includes(q) || fold(c.n.en).includes(q) || fold(cap(c)).includes(q) || c.iso.toLowerCase() === q;
    }).sort((a, b) => nm(a).localeCompare(nm(b), S.lang));
  }

  function renderList() {
    const rows = filtered();
    $('#count').textContent = rows.length === 1 ? t('countOne') : t('count', { n: rows.length });
    $('#list').innerHTML = rows.map(c => `<li><button type="button" data-iso="${c.iso}" ${S.view === 'country' && S.iso === c.iso ? 'aria-current="true"' : ''}>
      <span class="reg r-${c.r}" title="${esc(t('regions.' + c.r))}">${c.r}</span>
      <span class="nm">${esc(nm(c))}</span>${c.eu ? `<span class="eu-star" title="${esc(t('euMember'))}">★</span>` : ''}${flag(c)}</button></li>`).join('');
  }

  /* ---------- views ---------- */
  function render() {
    renderChrome();
    const v = $('#view');
    let title = t('nav.' + S.view);
    if (S.view === 'country') { const c = BY[S.iso]; v.innerHTML = viewCountry(c); title = nm(c); }
    else if (S.view === 'compare') v.innerHTML = viewCompare();
    else if (S.view === 'quiz') v.innerHTML = viewQuiz();
    else if (S.view === 'glossary') v.innerHTML = viewGlossary();
    else v.innerHTML = viewAbout();
    $('#topbar-title').textContent = title;
    document.title = title + ' · ' + t('appTitle') + ' 2026';
    if (S.view === 'glossary' && S.term) { const el = document.getElementById('term-' + S.term); if (el) el.scrollIntoView(); }
    else $('#main').scrollTop = 0;
  }

  const meterColor = (v, good, bad, higherBetter) => {
    if (higherBetter ? v >= good : v <= good) return 'var(--good)';
    if (higherBetter ? v < bad : v > bad) return 'var(--bad)';
    return 'var(--warn)';
  };
  function tile(label, value, unit, term, meter) {
    return `<div class="tile"><div class="k"><span>${esc(label)}</span>${term ? qBtn(term) : ''}</div>
      <div class="v">${value}${unit ? ` <small>${esc(unit)}</small>` : ''}</div>
      ${meter ? `<div class="meter" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, meter[0]))}%;background:${meter[1]}"></i></div>` : ''}</div>`;
  }
  function fact(label, value, term, sub) {
    return `<div class="fact"><div class="k">${esc(label)}${term ? qBtn(term) : ''}</div><div class="v">${sub ? `<span class="t">${esc(sub)}</span>` : ''}${value}</div></div>`;
  }
  function mixBlock(c, heading) {
    const src = t('mixSrc');
    return `<div class="mix"><div class="mix-h"><span>${esc(heading || t('lbl.mix'))}</span>${qBtn('mix')}</div>
      <div class="track" role="img" aria-label="${esc(c.mix.map((v, i) => src[i] + ' ' + fmt(v, 1) + ' %').join(', '))}">${c.mix.map((v, i) => v > 0 ? `<span class="c${i}" style="width:${v}%"></span>` : '').join('')}</div>
      <div class="legend">${c.mix.map((v, i) => `<span><span class="dot c${i}"></span>${esc(src[i])} ${fmt(v, 1)} %</span>`).join('')}</div></div>`;
  }

  function viewCountry(c) {
    const hs = leader(c.hs), hg = leader(c.hg);
    const other = c.iso === 'LU' ? 'FR' : 'LU';
    const cpi = c.cpi == null ? t('notRanked') : c.cpi + '<small>/100</small>';
    return `<article class="card">
      <div class="card-head"><div><h2>${esc(nm(c))}</h2><div class="badges">
        <span class="badge">${esc(t('regions.' + c.r))}</span>
        ${c.eu ? `<span class="badge eu">★ ${esc(t('euMember'))}</span>` : `<span class="badge">${esc(t('notEu'))}</span>`}
        <span class="badge">${esc(t('gov.' + c.gov))}</span></div>
        <div class="actions"><button type="button" class="btn small" data-act="compare" data-a="${c.iso}" data-b="${other}">⚖️ ${esc(t('compareWith'))}</button></div></div>
        <div class="bigflag">${flag(c)}</div></div>
      <div class="card-body">
        <div class="facts">
          ${fact(t('lbl.capital'), esc(cap(c)))}
          ${fact(t('lbl.area'), fmt(c.area, c.area < 10 ? 2 : 0) + ' <small>km²</small>')}
          ${fact(t('lbl.pop'), fmtPop(c.pop))}
          ${fact(t('lbl.density'), fmt(c.pop / c.area, 0) + ' <small>' + esc(t('perKm2')) + '</small>', 'density')}
          ${hg ? fact(t('lbl.hs'), esc(hs.name), 'hs', hs.title) + fact(t('lbl.hg'), esc(hg.name || '–'), 'hs', hg.title)
               : fact(t('lbl.hsg'), esc(hs.name), 'hs', hs.title)}
        </div>
        <div class="map-box" id="map-box"><div class="map-ph"><span>${esc(t('mapNote'))}</span><button type="button" class="btn small" data-act="map">🗺️ ${esc(t('showMap'))}</button></div></div>

        <h3 class="sect">${esc(t('sec.gov'))}</h3>
        <div class="tiles">
          ${tile(t('lbl.cpi'), cpi, '', 'cpi', c.cpi != null ? [c.cpi, meterColor(c.cpi, 60, 40, true)] : null)}
          ${tile(t('lbl.gini'), c.gini ? fmt(c.gini, 1) : '–', '', 'gini', c.gini ? [(c.gini - 20) / 45 * 100, meterColor(c.gini, 32, 42, false)] : null)}
          ${tile(t('lbl.gpg'), c.gpg != null ? fmt(c.gpg, 1) : '–', '%', 'gpg')}
          ${tile(t('lbl.eu'), c.eu ? t('cmp.yes') : t('cmp.no'), '', 'eu')}
        </div>

        <h3 class="sect">${esc(t('sec.env'))}</h3>
        <div class="tiles">
          ${tile(t('lbl.co2pc'), fmt(c.co2pc, 1), 't', 'co2pc')}
          ${tile(t('lbl.co2'), fmt(c.co2, c.co2 < 10 ? 1 : 0), 'Mt', 'co2')}
          ${tile(t('lbl.pe'), fmt(c.pe, c.pe < 10 ? 1 : 0), 'Mtoe', 'pe')}
          ${tile(t('lbl.forest'), fmt(c.forest, 1), '%', 'forest', [c.forest, 'var(--good)'])}
          ${tile(t('lbl.ws'), esc(t('ws.' + c.ws)), '', 'ws')}
        </div>
        ${mixBlock(c)}

        <h3 class="sect">${esc(t('sec.mar'))}</h3>
        <div class="tiles">
          ${tile(t('lbl.ns'), fmt(c.ns), '', 'naval')}
          ${tile(t('lbl.nt'), fmt(c.nt, 1), 'kt', 'tonnage')}
          ${tile(t('lbl.ms'), fmt(c.ms), '', 'merchant')}
          ${tile(t('lbl.mt'), fmt(c.mt), 'kt', 'tonnage')}
        </div>

        <h3 class="sect">${esc(t('sec.ani'))}</h3>
        <div class="tiles">
          ${tile(t('lbl.chickens'), fmt(c.chickens, c.chickens < 1 ? 2 : 0), t('million'))}
          ${tile(t('lbl.cats'), fmt(c.cats, c.cats < 1 ? 2 : 1), t('million'))}
          ${tile(t('lbl.poultry'), fmt(c.chickens * 1e6 / c.area, 0), '')}
        </div>
        <p class="note">${esc(t('dataNote'))}</p>
      </div></article>`;
  }

  function loadMap() {
    const c = BY[S.iso], box = $('#map-box'); if (!box) return;
    if (!navigator.onLine) { box.querySelector('span').textContent = t('mapOffline'); return; }
    const span = Math.max(0.06, Math.sqrt(c.area) / 111 * 0.9);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const bbox = [clamp(c.lon - span * 1.4, -180, 180), clamp(c.lat - span, -85, 85), clamp(c.lon + span * 1.4, -180, 180), clamp(c.lat + span, -85, 85)].map(v => v.toFixed(3)).join(',');
    box.innerHTML = `<iframe title="${esc(t('showMap') + ': ' + nm(c))}" loading="lazy" referrerpolicy="no-referrer" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${c.lat},${c.lon}"></iframe>`;
  }

  /* ---------- compare ---------- */
  const METRICS = [
    ['pop', c => c.pop, v => fmtPop(v)],
    ['area', c => c.area, v => fmt(v, v < 10 ? 2 : 0) + ' km²'],
    ['density', c => c.pop / c.area, v => fmt(v, 0) + ' /km²', 'density'],
    ['cpi', c => c.cpi, v => v + '/100', 'cpi'],
    ['gini', c => c.gini, v => fmt(v, 1), 'gini'],
    ['gpg', c => c.gpg, v => fmt(v, 1) + ' %', 'gpg'],
    ['co2pc', c => c.co2pc, v => fmt(v, 1) + ' t', 'co2pc'],
    ['co2', c => c.co2, v => fmt(v, v < 10 ? 1 : 0) + ' Mt', 'co2'],
    ['pe', c => c.pe, v => fmt(v, v < 10 ? 1 : 0) + ' Mtoe', 'pe'],
    ['forest', c => c.forest, v => fmt(v, 1) + ' %', 'forest'],
    ['ns', c => c.ns, v => fmt(v), 'naval'],
    ['nt', c => c.nt, v => fmt(v, 1) + ' kt', 'tonnage'],
    ['ms', c => c.ms, v => fmt(v), 'merchant'],
    ['mt', c => c.mt, v => fmt(v) + ' kt', 'tonnage'],
    ['chickens', c => c.chickens, v => fmt(v, v < 1 ? 2 : 0) + ' ' + t('million')],
    ['cats', c => c.cats, v => fmt(v, v < 1 ? 2 : 1) + ' ' + t('million')]
  ];
  function viewCompare() {
    const [A, B] = S.cmp.map(i => BY[i]);
    const opts = sel => D.slice().sort((a, b) => nm(a).localeCompare(nm(b), S.lang)).map(c => `<option value="${c.iso}" ${c.iso === sel ? 'selected' : ''}>${esc(nm(c))}</option>`).join('');
    const sug = [['LU', 'FR'], ['LU', 'DE'], ['LU', 'BE'], ['FR', 'DE'], ['US', 'CN'], ['IN', 'CN']];
    const ldr = c => { const hs = leader(c.hs), hg = leader(c.hg); return `${esc(hs.name)} <small>(${esc(hs.title)})</small>` + (hg ? `<br>${esc(hg.name || '–')} <small>(${esc(hg.title)})</small>` : ''); };
    const textRow = (label, va, vb, term) => `<div class="cmp-row"><div class="k">${esc(label)}${term ? qBtn(term) : ''}</div><div class="cmp-cell a">${va}</div><div class="cmp-cell b">${vb}</div></div>`;
    let rows = textRow(t('lbl.capital'), esc(cap(A)), esc(cap(B)))
      + textRow(t('lbl.region'), esc(t('regions.' + A.r)), esc(t('regions.' + B.r)))
      + textRow(t('lbl.eu'), A.eu ? '★ ' + t('cmp.yes') : t('cmp.no'), B.eu ? '★ ' + t('cmp.yes') : t('cmp.no'), 'eu')
      + textRow(t('lbl.gov'), esc(t('gov.' + A.gov)), esc(t('gov.' + B.gov)))
      + textRow(t('lbl.hs') + ' / ' + t('lbl.hg'), ldr(A), ldr(B), 'hs')
      + textRow(t('lbl.ws'), esc(t('ws.' + A.ws)), esc(t('ws.' + B.ws)), 'ws');
    rows += METRICS.map(([k, get, f, term]) => {
      const va = get(A), vb = get(B);
      const max = Math.max(va || 0, vb || 0) || 1;
      const cell = (v, side, win) => `<div class="cmp-cell ${side} ${win ? 'win' : ''}">${v == null ? `<small>${esc(t('notRanked'))}</small>` : f(v)}<div class="bar" aria-hidden="true"><i style="width:${v == null ? 0 : Math.max(1, v / max * 100)}%"></i></div></div>`;
      return `<div class="cmp-row"><div class="k">${esc(t('lbl.' + k))}${term ? qBtn(term) : ''}</div>${cell(va, 'a', va > vb)}${cell(vb, 'b', vb > va)}</div>`;
    }).join('');
    return `<article class="card"><div class="card-body">
      <h2 style="margin-top:0">⚖️ ${esc(t('cmp.title'))}</h2>
      <div class="pickers">
        <label>${esc(t('cmp.a'))}<select id="cmp-a">${opts(A.iso)}</select></label>
        <button type="button" class="btn ghost" data-act="swap" aria-label="${esc(t('cmp.swap'))}" title="${esc(t('cmp.swap'))}">⇄</button>
        <label>${esc(t('cmp.b'))}<select id="cmp-b">${opts(B.iso)}</select></label>
      </div>
      <div class="suggest">${esc(t('cmp.try'))} ${sug.map(([a, b]) => `<button type="button" class="btn ghost small" data-act="compare" data-a="${a}" data-b="${b}">${esc(nm(BY[a]))} – ${esc(nm(BY[b]))}</button>`).join('')}</div>
      <div class="cmp-head"><div class="sp"></div>
        <button type="button" class="side btn ghost" data-iso-open="${A.iso}">${flag(A)} ${esc(nm(A))}</button>
        <button type="button" class="side btn ghost" data-iso-open="${B.iso}">${flag(B)} ${esc(nm(B))}</button></div>
      ${rows}
      ${mixBlock(A, t('lbl.mix') + ' – ' + nm(A))}${mixBlock(B, t('lbl.mix') + ' – ' + nm(B))}
      <p class="note">${esc(t('dataNote'))}</p>
    </div></article>`;
  }

  /* ---------- quiz ---------- */
  function quizPool(scope) {
    return scope === 'eu' ? D.filter(c => c.eu) : scope === 'europe' ? D.filter(c => c.r === 'EUR') : D;
  }
  function makeQuiz(scope, n) {
    const pool = quizPool(scope);
    let types = ['capital', 'capital', 'flag', 'flag', 'pop', 'area', 'forest', 'cpi', 'eu', 'region'];
    if (!FLAG_OK) types = types.filter(x => x !== 'flag');
    if (scope === 'eu') types = types.filter(x => x !== 'eu');
    if (scope !== 'world') types = types.filter(x => x !== 'region');
    // In "whole world" mode, ask single-country questions mostly about countries with 1m+ people.
    const subjects = scope === 'world' ? D.filter(c => c.pop >= 1e6) : pool;
    const used = new Set(), qs = [];
    const fresh = arr => { const free = arr.filter(c => !used.has(c.iso)); const c = free[Math.floor(Math.random() * free.length)] || arr[0]; used.add(c.iso); return c; };
    const pair = (get, ok) => {
      for (let k = 0; k < 200; k++) {
        const [a, b] = sample(pool, 2); const va = get(a), vb = get(b);
        if (va != null && vb != null && ok(va, vb)) return [a, b];
      }
      return sample(pool, 2);
    };
    let guard = 0;
    while (qs.length < n && guard++ < 500) {
      const type = types[Math.floor(Math.random() * types.length)];
      let q;
      if (type === 'capital' || type === 'flag') {
        const c = fresh(subjects);
        const others = sample(pool.filter(x => x.iso !== c.iso && x.cap.en !== c.cap.en), 3);
        q = { type, subject: c.iso, opts: shuffle([c, ...others].map(x => ({ key: x.iso, ok: x.iso === c.iso }))) };
      } else if (type === 'region') {
        const c = fresh(subjects);
        const regs = shuffle(['EUR', 'AF', 'AS', 'NA', 'SA', 'OC'].filter(r => r !== c.r)).slice(0, 3);
        q = { type, subject: c.iso, opts: shuffle([c.r, ...regs].map(r => ({ key: r, ok: r === c.r }))) };
      } else if (type === 'eu') {
        const europe = D.filter(c => c.r === 'EUR' && !used.has(c.iso));
        const wantEu = Math.random() < 0.5;
        const cands = europe.filter(c => !!c.eu === wantEu);
        const c = cands[Math.floor(Math.random() * cands.length)]; if (!c) continue; used.add(c.iso);
        q = { type, subject: c.iso, opts: [{ key: 'yes', ok: !!c.eu }, { key: 'no', ok: !c.eu }] };
      } else {
        const get = { pop: c => c.pop, area: c => c.area, forest: c => c.forest, cpi: c => c.cpi }[type];
        const ok = type === 'pop' || type === 'area' ? (a, b) => Math.max(a, b) / Math.min(a, b) >= 1.25 : (a, b) => Math.abs(a - b) >= 6;
        const [a, b] = pair(get, ok);
        q = { type, opts: shuffle([a, b]).map(x => ({ key: x.iso, ok: get(x) === Math.max(get(a), get(b)) })) };
      }
      qs.push(q);
    }
    return { scope, n: qs.length, i: 0, score: 0, qs, answered: null, done: false };
  }
  function qLabel(q, key) {
    if (q.type === 'capital') return cap(BY[key]);
    if (q.type === 'region') return t('regions.' + key);
    if (q.type === 'eu') return t('cmp.' + key);
    return nm(BY[key]);
  }
  function qPrompt(q) {
    const c = q.subject && BY[q.subject];
    const map = { capital: 'qCapital', flag: 'qFlag', pop: 'qPop', area: 'qArea', forest: 'qForest', cpi: 'qCpi', eu: 'qEU', region: 'qRegion' };
    return t('quiz.' + map[q.type], c ? { c: nm(c) } : null);
  }
  function qExplain(q) {
    const right = q.opts.find(o => o.ok);
    let s = t('quiz.answer', { a: qLabel(q, right.key) });
    const two = { pop: [c => fmtPop(c.pop)], area: [c => fmt(c.area) + ' km²'], forest: [c => fmt(c.forest, 1) + ' %'], cpi: [c => c.cpi + '/100'] }[q.type];
    if (two) s += ' ' + q.opts.map(o => `${nm(BY[o.key])}: ${two[0](BY[o.key])}`).join(' · ');
    if (q.type === 'capital' || q.type === 'flag') s += ' ' + nm(BY[q.subject]) + ' – ' + t('lbl.capital') + ': ' + cap(BY[q.subject]) + '.';
    return s;
  }
  function viewQuiz() {
    const Q = S.quiz;
    if (!Q) {
      const scope = store.get('quizScope') || 'europe', n = +(store.get('quizN') || 10);
      const radio = (name, val, label, cur) => `<label><input type="radio" name="${name}" value="${val}" ${String(cur) === String(val) ? 'checked' : ''}> ${esc(label)}</label>`;
      const best = store.get('best.' + scope + '.' + n);
      return `<article class="card"><div class="card-body">
        <h2 style="margin-top:0">❓ ${esc(t('quiz.title'))}</h2><p>${esc(t('quiz.intro'))}</p>
        <div class="quiz-setup">
          <fieldset><legend>${esc(t('quiz.scope'))}</legend>${radio('scope', 'world', t('quiz.world'), scope)}${radio('scope', 'europe', t('quiz.europe'), scope)}${radio('scope', 'eu', '★ ' + t('quiz.eu'), scope)}</fieldset>
          <fieldset><legend>${esc(t('quiz.length'))}</legend>${radio('qn', 5, '5', n)}${radio('qn', 10, '10', n)}${radio('qn', 20, '20', n)}</fieldset>
        </div>
        ${best ? `<p>🏆 ${esc(t('quiz.best', { b: best + '/' + n }))}</p>` : ''}
        <button type="button" class="btn" data-act="quiz-start">${esc(t('quiz.start'))} →</button>
      </div></article>`;
    }
    if (Q.done) {
      const pct = Q.score / Q.n;
      const key = 'best.' + Q.scope + '.' + Q.n, best = Math.max(+(store.get(key) || 0), Q.score); store.set(key, best);
      return `<article class="card"><div class="card-body" style="text-align:center">
        <h2 style="margin-top:0">${esc(t('quiz.title'))}</h2>
        <div class="score-big">${Q.score} / ${Q.n}</div>
        <p><strong>${esc(t('quiz.result', { s: Q.score, n: Q.n }))}</strong><br>${esc(pct >= 0.8 ? t('quiz.great') : pct >= 0.5 ? t('quiz.good') : t('quiz.keep'))}</p>
        <p>🏆 ${esc(t('quiz.best', { b: best + '/' + Q.n }))}</p>
        <div class="actions" style="justify-content:center"><button type="button" class="btn" data-act="quiz-again">${esc(t('quiz.again'))}</button><button type="button" class="btn ghost" data-act="quiz-reset">⚙️ ${esc(t('quiz.title'))}</button></div>
      </div></article>`;
    }
    const q = Q.qs[Q.i], a = Q.answered;
    const subj = q.subject && BY[q.subject];
    return `<article class="card"><div class="card-body">
      <div class="q-top"><span>${esc(t('quiz.q', { i: Q.i + 1, n: Q.n }))}</span><span>${esc(t('quiz.score', { s: Q.score }))}</span></div>
      <div class="progress" aria-hidden="true"><i style="width:${(Q.i + (a ? 1 : 0)) / Q.n * 100}%"></i></div>
      <h2 class="q-prompt" id="q-prompt" tabindex="-1">${esc(qPrompt(q))}</h2>
      ${q.type === 'flag' ? `<div class="q-flag">${subj.f}</div>` : ''}
      <div class="options" role="group" aria-labelledby="q-prompt">${q.opts.map((o, i) => {
        let cls = ''; if (a) { if (o.ok) cls = 'right'; else if (a.key === o.key) cls = 'wrong'; }
        const lead = (q.type === 'pop' || q.type === 'area' || q.type === 'forest' || q.type === 'cpi') ? flag(BY[o.key]) : String.fromCharCode(65 + i);
        return `<button type="button" class="opt ${cls}" data-act="answer" data-key="${o.key}" ${a ? 'disabled' : ''}><span aria-hidden="true">${lead}</span> ${esc(qLabel(q, o.key))}${a && o.ok ? ' ✓' : ''}</button>`;
      }).join('')}</div>
      <div aria-live="polite">${a ? `<div class="feedback ${a.ok ? 'ok' : 'no'}"><strong>${esc(a.ok ? t('quiz.correct') : t('quiz.wrong'))}</strong> ${esc(qExplain(q))}</div>
        <div class="actions"><button type="button" class="btn" data-act="quiz-next" id="q-next">${esc(Q.i + 1 < Q.n ? t('quiz.next') : t('quiz.finish'))} →</button>
        ${subj ? `<button type="button" class="btn ghost" data-iso-open="${subj.iso}">${esc(t('quiz.open', { c: nm(subj) }))}</button>` : ''}</div>` : ''}</div>
    </div></article>`;
  }

  /* ---------- glossary & about ---------- */
  function viewGlossary() {
    const terms = t('terms');
    return `<article class="card"><div class="card-body">
      <h2 style="margin-top:0">📖 ${esc(t('gl.title'))}</h2><p>${esc(t('gl.intro'))}</p>
      ${Object.keys(terms).map(k => `<div class="gl-item" id="term-${k}"><h3>${esc(terms[k][0])}</h3><p>${esc(terms[k][1])}</p></div>`).join('')}
    </div></article>`;
  }
  function viewAbout() {
    const A = t('about'), li = arr => '<ul>' + arr.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
    return `<article class="card about"><div class="card-body">
      <h2 style="margin-top:0">ℹ️ ${esc(A.title)}</h2>
      <div class="actions"><button type="button" class="btn" data-act="csv">⬇️ ${esc(A.csv)}</button>${deferredInstall ? `<button type="button" class="btn ghost" data-act="install">📲 ${esc(A.install)}</button>` : ''}</div>
      <h3>${esc(A.whyH)}</h3><p>${esc(A.why)}</p>
      <h3>${esc(A.srcH)}</h3>${li(A.src)}
      <h3>${esc(A.privH)}</h3>${li(A.priv)}
      <h3>${esc(A.a11yH)}</h3><p>${esc(A.a11y)}</p>
      <h3>${esc(A.lawH)}</h3>${li(A.law)}<p class="note">${esc(A.lawNote)}</p>
      <h3>${esc(A.openH)}</h3><p>${esc(A.open)} <a href="${REPO}" target="_blank" rel="noopener">${esc(A.openLink)}</a></p>
      <p class="note">${esc(A.version)} ${VERSION} · 29.12.2026</p>
    </div></article>`;
  }

  function exportCSV() {
    const head = ['ISO', 'Name (EN)', 'Name (' + S.lang.toUpperCase() + ')', 'Continent', 'EU member', 'Capital', 'Area km2', 'Population', 'Government', 'Head of state', 'Head of government',
      'CPI 2025', 'Gini', 'Gender pay gap %', 'CO2 t per person', 'CO2 total Mt', 'Primary energy Mtoe', 'Forest %', 'Water stress',
      'Solar %', 'Wind %', 'Hydro %', 'Bio & other %', 'Nuclear %', 'Fossil %', 'Naval vessels', 'Naval tonnage kt', 'Merchant ships', 'Merchant tonnage kt', 'Chickens m', 'Cats m'];
    const q = v => { const s = v == null ? '' : String(v); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const L = p => p ? (I.en.title[p[0]] + ' ' + (p[1] || '')).trim() : '';
    const rows = D.map(c => [c.iso, c.n.en, nm(c), c.r, c.eu ? 'yes' : 'no', c.cap.en, c.area, c.pop, c.gov, L(c.hs), L(c.hg), c.cpi, c.gini, c.gpg, c.co2pc, c.co2, c.pe, c.forest, c.ws, ...c.mix, c.ns, c.nt, c.ms, c.mt, c.chickens, c.cats].map(q).join(','));
    const csv = '﻿' + head.join(',') + '\n' + rows.join('\n') + '\n';
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'World_Factbook_2026.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- glossary dialog, menu, toast ---------- */
  function openTerm(k) {
    const d = $('#gloss'), term = t('terms.' + k); if (!term) return;
    $('#gloss-h').textContent = term[0]; $('#gloss-p').textContent = term[1]; d.dataset.term = k;
    if (d.showModal) d.showModal(); else go('glossary', k);
  }
  function menu(open) {
    document.body.classList.toggle('menu-open', open);
    $('#scrim').hidden = !open;
    $('#open-menu').setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => $('#search').focus(), 50);
  }
  let toastTimer;
  function toast(msg, actionLabel, action, ms) {
    const el = $('#toast'); clearTimeout(toastTimer);
    el.innerHTML = `<span>${esc(msg)}</span>` + (actionLabel ? `<button type="button" class="btn small">${esc(actionLabel)}</button>` : '');
    if (actionLabel) el.querySelector('button').onclick = () => { el.hidden = true; action(); };
    el.hidden = false;
    if (ms) toastTimer = setTimeout(() => { el.hidden = true; }, ms);
  }

  /* ---------- events ---------- */
  $('#lang').addEventListener('change', e => setLang(e.target.value));
  $('#search').addEventListener('input', e => { S.q = e.target.value; renderList(); });
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    const v = b.dataset.view;
    menu(false);
    go(v, v === 'country' ? S.iso : v === 'compare' ? S.cmp.join('-') : null);
  });
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    S.filter = b.dataset.filter; store.set('filter', S.filter); renderChrome();
  });
  $('#list').addEventListener('click', e => {
    const b = e.target.closest('[data-iso]'); if (!b) return;
    menu(false); go('country', b.dataset.iso); $('#main').focus({ preventScroll: true });
  });
  $('#open-menu').addEventListener('click', () => menu(true));
  $('#close-menu').addEventListener('click', () => menu(false));
  $('#scrim').addEventListener('click', () => menu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) menu(false); });
  $('#gloss-all').addEventListener('click', () => { const k = $('#gloss').dataset.term; $('#gloss').close(); go('glossary', k); });

  $('#view').addEventListener('change', e => {
    if (e.target.id === 'cmp-a' || e.target.id === 'cmp-b') go('compare', $('#cmp-a').value + '-' + $('#cmp-b').value);
    if (e.target.name === 'scope') store.set('quizScope', e.target.value);
    if (e.target.name === 'qn') store.set('quizN', e.target.value);
    if (e.target.name === 'scope' || e.target.name === 'qn') render();
  });
  $('#view').addEventListener('click', e => {
    const term = e.target.closest('[data-term]'); if (term) { openTerm(term.dataset.term); return; }
    const open = e.target.closest('[data-iso-open]'); if (open) { go('country', open.dataset.isoOpen); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const act = b.dataset.act, Q = S.quiz;
    if (act === 'map') loadMap();
    else if (act === 'compare') go('compare', b.dataset.a + '-' + b.dataset.b);
    else if (act === 'swap') go('compare', S.cmp[1] + '-' + S.cmp[0]);
    else if (act === 'csv') exportCSV();
    else if (act === 'install' && deferredInstall) { deferredInstall.prompt(); deferredInstall = null; }
    else if (act === 'quiz-start' || act === 'quiz-again') {
      const scope = store.get('quizScope') || (Q && Q.scope) || 'europe', n = +(store.get('quizN') || 10);
      S.quiz = makeQuiz(scope, n); render(); focusPrompt();
    } else if (act === 'quiz-reset') { S.quiz = null; render(); }
    else if (act === 'answer' && Q && !Q.answered) {
      const q = Q.qs[Q.i], opt = q.opts.find(o => o.key === b.dataset.key);
      Q.answered = { key: opt.key, ok: opt.ok }; if (opt.ok) Q.score++;
      render(); const nx = $('#q-next'); if (nx) nx.focus();
    } else if (act === 'quiz-next' && Q) {
      Q.i++; Q.answered = null; if (Q.i >= Q.n) Q.done = true; render(); focusPrompt();
    }
  });
  const focusPrompt = () => { const p = $('#q-prompt'); if (p) p.focus(); };

  /* ---------- PWA: service worker, updates, install ---------- */
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (S.view === 'about') render(); });
  window.addEventListener('offline', () => toast(t('pwa.offline'), null, null, 4000));
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        const ask = w => toast(t('pwa.update'), t('pwa.reload'), () => w.postMessage('skipWaiting'));
        if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          w.addEventListener('statechange', () => {
            if (w.state === 'installed') { if (navigator.serviceWorker.controller) ask(w); else toast(t('pwa.ready'), null, null, 3000); }
          });
        });
        setInterval(() => reg.update(), 60 * 60 * 1000);
      }).catch(() => { /* not fatal: site works without offline mode */ });
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; location.reload(); } });
    });
  }

  /* ---------- start ---------- */
  const saved = store.get('lang');
  if (LANGS.includes(saved)) S.lang = saved;
  const f = store.get('filter'); if (CHIPS.includes(f)) S.filter = f;
  window.addEventListener('hashchange', route);
  if (!location.hash) history.replaceState(null, '', hashFor('country', 'LU'));
  route();
})();
