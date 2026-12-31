'use strict';

const el = id => document.getElementById(id);
const storageKey = 'es-itp-buy.language';
const stateKey = 'es-itp-buy.state.v1';
const language = el('language');
const regionSelect = el('region');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  price: 300000,
  regionId: 'madrid',
  purchaseType: 'resale',
  profile: 'general'
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

for (const r of REGIONS) {
  regionSelect.add(new Option(r.nameEn, r.id));
}

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  const num = Math.round(amount).toLocaleString('en-US');
  return currentLang() === 'es' ? num + ' €' : '€' + num;
}

function populateRegionOptions() {
  const code = currentLang();
  for (let i = 0; i < REGIONS.length; i++) {
    regionSelect.options[i].textContent = code === 'es' ? REGIONS[i].nameEs : REGIONS[i].nameEn;
  }
  regionSelect.value = state.regionId;
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  populateRegionOptions();
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'es-itp-buy', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderComparisonChart(res) {
  const svg = el('compareSvg');
  if (!svg) return;
  const t = messages[currentLang()];
  const W = 600;
  const H = 132;
  const labelW = 104;
  const valueW = 92;
  const barMaxW = W - labelW - valueW - 16;
  const maxTotal = Math.max(1, res.resale.totalClosing, res.newBuild.totalClosing);

  const rows = [
    { key: 'resale', label: t.chartBarResale, item: res.resale, y: 24 },
    { key: 'new', label: t.chartBarNew, item: res.newBuild, y: 74 }
  ];

  const nodes = [];
  for (const row of rows) {
    const isActive = res.config.purchaseType === row.key;
    nodes.push(svgEl('text', {
      x: 8, y: row.y + 21,
      fill: isActive ? '#222a2d' : '#566368',
      'font-size': 13,
      'font-weight': isActive ? 700 : 500
    }, row.label));

    const totalW = Math.max(8, (row.item.totalClosing / maxTotal) * barMaxW);
    const taxW = Math.max(4, (row.item.totalTaxes / row.item.totalClosing) * totalW);
    const feeW = Math.max(2, totalW - taxW);

    nodes.push(svgEl('rect', {
      x: labelW, y: row.y + 4, width: barMaxW, height: 26, rx: 6,
      fill: '#ebe8dd', opacity: 0.65
    }));
    nodes.push(svgEl('rect', {
      x: labelW, y: row.y + 4, width: taxW, height: 26, rx: 5,
      fill: '#244c5a', opacity: isActive ? 1 : 0.65
    }));
    nodes.push(svgEl('rect', {
      x: labelW + taxW, y: row.y + 4, width: feeW, height: 26, rx: 4,
      fill: '#b05638', opacity: isActive ? 1 : 0.65
    }));
    nodes.push(svgEl('text', {
      x: labelW + totalW + 8, y: row.y + 22,
      fill: isActive ? '#222a2d' : '#566368',
      'font-size': 13,
      'font-weight': isActive ? 700 : 600
    }, formatEur(row.item.totalClosing)));
  }

  svg.replaceChildren(...nodes);
}

function buildSummaryText(res) {
  const code = currentLang();
  const t = messages[code];
  const regionName = code === 'es' ? res.region.nameEs : res.region.nameEn;
  const profileName = res.config.profile === 'reduced' ? t.profileReduced : t.profileGeneral;
  const modeName = res.config.purchaseType === 'new' ? t.modeNew : t.modeResale;
  return t.summaryTemplate
    .replace('{region}', regionName)
    .replace('{profile}', profileName)
    .replace('{price}', Math.round(res.config.price).toLocaleString('en-US'))
    .replace('{mode}', modeName)
    .replace('{closing}', Math.round(res.active.totalClosing).toLocaleString('en-US'))
    .replace('{pct}', res.active.effectiveClosingPct.toFixed(2))
    .replace('{total}', Math.round(res.active.totalCash).toLocaleString('en-US'))
    .replace('{resale}', Math.round(res.resale.totalClosing).toLocaleString('en-US'))
    .replace('{newBuild}', Math.round(res.newBuild.totalClosing).toLocaleString('en-US'));
}

let lastResult = null;

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = evaluatePurchase(state);
  lastResult = res;

  el('heroLabel').textContent = res.config.purchaseType === 'new' ? t.heroLabelNew : t.heroLabelResale;
  el('totalClosingValue').textContent = formatEur(res.active.totalClosing);
  el('effectivePct').textContent = t.effectivePctSub.replace('{pct}', res.active.effectiveClosingPct.toFixed(2));
  el('totalAllInValue').textContent = formatEur(res.active.totalCash);

  const pill = el('deltaPill');
  pill.dataset.status = res.cheaperMode === 'new' ? 'new' : 'resale';
  const diffStr = Math.round(res.absDelta).toLocaleString('en-US');
  if (res.cheaperMode === 'resale') {
    pill.textContent = t.deltaResaleCheaper.replace('{diff}', diffStr);
  } else if (res.cheaperMode === 'new') {
    pill.textContent = t.deltaNewCheaper.replace('{diff}', diffStr);
  } else {
    pill.textContent = t.deltaTie;
  }

  el('modeResale').setAttribute('aria-pressed', String(res.config.purchaseType === 'resale'));
  el('modeNew').setAttribute('aria-pressed', String(res.config.purchaseType === 'new'));
  el('profileGeneral').setAttribute('aria-pressed', String(res.config.profile === 'general'));
  el('profileReduced').setAttribute('aria-pressed', String(res.config.profile === 'reduced'));

  const noteEl = el('rateNote');
  if (res.config.profile === 'reduced') {
    noteEl.textContent = code === 'es' ? res.region.itpReducedNoteEs : res.region.itpReducedNoteEn;
  } else {
    noteEl.textContent = 'ITP ' + res.resale.nominalRateLabel + ' · ' + res.newBuild.transferLabel + ' + AJD ' + res.newBuild.ajdRatePct + '%';
  }

  if (document.activeElement !== el('price')) el('price').value = String(res.config.price);
  el('priceRange').value = String(Math.min(1500000, Math.max(50000, res.config.price)));
  regionSelect.value = res.config.regionId;

  el('bdTransferLabel').textContent = res.config.purchaseType === 'new' ? t.bdTransferTaxNew : t.bdTransferTaxResale;
  el('bdTransferTax').textContent = formatEur(res.active.transferTax) + ' (' + res.active.nominalRateLabel + ')';
  el('bdAjd').textContent = res.config.purchaseType === 'new'
    ? formatEur(res.active.ajdTax) + ' (' + res.active.ajdRatePct + '%)'
    : '—';
  el('bdFees').textContent = formatEur(res.active.fees.totalFees);
  const deltaSign = res.deltaResaleMinusNew > 0 ? '+' : res.deltaResaleMinusNew < 0 ? '−' : '';
  el('bdDelta').textContent = deltaSign + formatEur(res.absDelta);

  renderComparisonChart(res);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

el('modeResale').onclick = () => updateState({ purchaseType: 'resale' });
el('modeNew').onclick = () => updateState({ purchaseType: 'new' });
el('profileGeneral').onclick = () => updateState({ profile: 'general' });
el('profileReduced').onclick = () => updateState({ profile: 'reduced' });
regionSelect.onchange = () => updateState({ regionId: regionSelect.value });

el('priceDown').onclick = () => updateState({ price: state.price - 10000 });
el('priceUp').onclick = () => updateState({ price: state.price + 10000 });
el('price').oninput = () => {
  const val = Number(el('price').value);
  if (Number.isFinite(val) && val > 0) updateState({ price: val });
};
el('price').onblur = () => {
  el('price').value = String(state.price);
};
el('priceRange').oninput = () => updateState({ price: Number(el('priceRange').value) });

async function copyText(text) {
  const t = messages[currentLang()];
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
    return ok;
  } catch {
    showToast(t.copyFallback);
    return false;
  }
}

el('copySummary').onclick = async () => {
  const res = lastResult || evaluatePurchase(state);
  await copyText(buildSummaryText(res));
};

el('shareBtn').onclick = async () => {
  const t = messages[currentLang()];
  const res = lastResult || evaluatePurchase(state);
  const text = buildSummaryText(res);
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appTitle, text });
      showToast(t.shared);
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  await copyText(text);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { canUndo: true, durationMs: 4200 });
};

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!lastUndoSnapshot) return;
    state = normalizeConfig(lastUndoSnapshot);
    lastUndoSnapshot = null;
    saveState();
    render();
    toast.classList.remove('show', 'has-action');
    undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  };
}

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
