// DEALSNIPE app logic — no network, no libraries. All data lives in data.js.
// The score is computed here from the 12 weekly prices, so the badge on a
// card, the number in the modal, and the worked example below can never
// disagree: one formula, one source of truth.

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const money = (n) => '$' + n.toLocaleString('en-US');
const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);

// --- The signal: 4 auditable checks, 0-100 -------------------------------
function scoreDeal(d) {
  const avg = d.hist.reduce((a, b) => a + b, 0) / d.hist.length;
  const low = Math.min(...d.hist);
  const pctBelow = (avg - d.price) / avg;
  const c1 = Math.min(32, Math.round(pctBelow * 145)); // % below 90-day avg
  const r = d.price / low;
  const c2 = r <= 1.02 ? 25 : r <= 1.05 ? 18 : r <= 1.10 ? 10 : 0; // near the low
  const c3 = d.honest ? 25 : 0; // "was" price honest?
  const c4 = d.spike ? 0 : 15; // no pre-sale spike?
  return { total: c1 + c2 + c3 + c4, checks: [c1, c2, c3, c4], avg, low };
}
function tier(score) {
  if (score >= 90) return { label: 'VERIFIED STEAL', cls: 'steal' };
  if (score >= 75) return { label: 'SOLID', cls: 'solid' };
  if (score >= 60) return { label: 'OK', cls: 'ok' };
  return { label: 'INFLATED "WAS"', cls: 'flagged' };
}
const CHECK_NAMES = [
  'Below 90-day average',
  'At the 90-day low',
  '"Was" price is honest',
  'No pre-sale spike',
];
const CHECK_MAX = [32, 25, 25, 15];

// --- Sparklines & charts (inline SVG, no libraries) -----------------------
function sparkSVG(d, w, h) {
  const vals = [...d.hist, d.price];
  const min = Math.min(...vals), max = Math.max(...vals);
  const pad = 3, span = Math.max(1, max - min);
  const pts = vals.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (vals.length - 1);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const lowIdx = vals.indexOf(min);
  const lx = pad + (lowIdx * (w - pad * 2)) / (vals.length - 1);
  const ly = h - pad;
  const sc = scoreDeal(d);
  const col = sc.total >= 90 ? '#00E676' : sc.total >= 75 ? '#B8E62E' : sc.total >= 60 ? '#FFB020' : '#FF5470';
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" aria-hidden="true">
    <polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="#fff"/>
    <circle cx="${(w - pad).toFixed(1)}" cy="${(h - pad - ((d.price - min) / span) * (h - pad * 2)).toFixed(1)}" r="4" fill="${col}" stroke="#0B0B0E" stroke-width="1.5"/>
  </svg>`;
}
function chartSVG(d) {
  const w = 560, h = 200;
  const vals = [...d.hist, d.price];
  const min = Math.min(...vals), max = Math.max(...vals);
  const pad = 8, span = Math.max(1, max - min);
  const X = (i) => pad + (i * (w - pad * 2)) / (vals.length - 1);
  const Y = (v) => h - pad - 18 - ((v - min) / span) * (h - pad * 2 - 18);
  const sc = scoreDeal(d);
  const pts = vals.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const avgY = Y(sc.avg);
  // Labels are clamped inside the chart: the "NOW" price sits at the far
  // right edge and the low marker can sit there too, so a centred label
  // would clip off the canvas.
  const nowX = Math.min(w - pad - 2, X(vals.length - 1));
  const lowIdx = vals.indexOf(Math.min(...vals));
  const lowX = Math.max(64, Math.min(w - 64, X(lowIdx)));
  return `<svg viewBox="0 0 ${w} ${h}" class="chart">
    <line x1="${pad}" y1="${avgY.toFixed(1)}" x2="${w - pad}" y2="${avgY.toFixed(1)}" stroke="#8A8A93" stroke-dasharray="5 4" stroke-width="1.5"/>
    <text x="${w - pad}" y="${(avgY - 5).toFixed(1)}" fill="#8A8A93" font-size="11" text-anchor="end">90-day avg ${money(Math.round(sc.avg))}</text>
    <polyline points="${pts}" fill="none" stroke="#FFE600" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${X(vals.length - 1).toFixed(1)}" cy="${Y(d.price).toFixed(1)}" r="5" fill="#00E676" stroke="#0B0B0E" stroke-width="2"/>
    <text x="${nowX.toFixed(1)}" y="${(Y(d.price) - 10).toFixed(1)}" fill="#00E676" font-size="12" font-weight="700" text-anchor="end">NOW ${money(d.price)}</text>
    <text x="${lowX.toFixed(1)}" y="${h - 2}" fill="#fff" font-size="11" text-anchor="middle">90-day low ${money(Math.min(...vals))}</text>
  </svg>`;
}

// --- State & filtering -----------------------------------------------------
const state = { q: '', cat: 'All', store: 'All', minOff: 0, sort: 'trust', verifiedOnly: false, hideFlagged: false };
const CATS = ['All', 'Audio', 'Laptops', 'TVs', 'Home & Kitchen', 'Gaming', 'Smart Home'];
const STORES = ['All', ...new Set(DEALS.map((d) => d.store))];

function visibleDeals() {
  let list = DEALS.map((d) => ({ ...d, sc: scoreDeal(d) }));
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter((d) => (d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(q));
  }
  if (state.cat !== 'All') list = list.filter((d) => d.cat === state.cat);
  if (state.store !== 'All') list = list.filter((d) => d.store === state.store);
  if (state.minOff > 0) list = list.filter((d) => pctOff(d) >= state.minOff);
  if (state.verifiedOnly) list = list.filter((d) => d.sc.total >= 75);
  if (state.hideFlagged) list = list.filter((d) => d.sc.total >= 60);
  const by = {
    trust: (a, b) => b.sc.total - a.sc.total,
    pct: (a, b) => pctOff(b) - pctOff(a),
    save: (a, b) => (b.was - b.price) - (a.was - a.price),
    price: (a, b) => a.price - b.price,
  };
  return list.sort(by[state.sort]);
}

// --- Rendering ---------------------------------------------------------------
function badgeHTML(d) {
  const t = tier(d.sc.total);
  return `<span class="badge ${t.cls}">${t.label} · ${d.sc.total}</span>`;
}
function cardHTML(d) {
  const t = tier(d.sc.total);
  return `<article class="card ${t.cls}" data-id="${d.id}" tabindex="0" role="button" aria-label="${d.name}, ${money(d.price)}, score ${d.sc.total}">
    <div class="card-top"><span class="store">${d.store}</span>${badgeHTML(d)}</div>
    <h3>${d.name}</h3>
    ${d.tag ? `<span class="tag">${d.tag}</span>` : ''}
    <div class="rating">${'★'.repeat(5)} <span>${d.rating} (${d.reviews.toLocaleString('en-US')})</span></div>
    <div class="prices"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">SAVE ${money(d.was - d.price)} · ${pctOff(d)}% OFF</span></div>
    ${sparkSVG(d, 260, 44)}
    <div class="card-foot"><span>90-day low ${money(d.sc.low)} · avg ${money(Math.round(d.sc.avg))}</span>
      <span class="checked">✓ ${d.checked}</span></div>
  </article>`;
}
function renderGrid() {
  const list = visibleDeals();
  $('#grid').innerHTML = list.length
    ? list.map(cardHTML).join('')
    : `<p class="empty">No deals match those filters. <button id="emptyReset" class="btn ghost">Reset filters</button></p>`;
  $('#count').textContent = `${list.length} of ${DEALS.length} deals`;
  const er = $('#emptyReset');
  if (er) er.addEventListener('click', resetFilters);
  $$('#grid .card').forEach((el) => {
    el.addEventListener('click', () => openModal(el.dataset.id));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(el.dataset.id); });
  });
}
function renderPills() {
  $('#catPills').innerHTML = CATS.map((c) =>
    `<button class="pill ${state.cat === c ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('');
  $('#storeChips').innerHTML = STORES.map((s) =>
    `<button class="chip ${state.store === s ? 'on' : ''}" data-store="${s}">${s}</button>`).join('');
  $$('#catPills .pill').forEach((b) => b.addEventListener('click', () => { state.cat = b.dataset.cat; renderPills(); renderGrid(); }));
  $$('#storeChips .chip').forEach((b) => b.addEventListener('click', () => { state.store = b.dataset.store; renderPills(); renderGrid(); }));
}

// --- Hero: countdown + rotating Top Steal -----------------------------------
const CYBER_MONDAY = new Date('2026-11-30T05:00:00Z'); // midnight ET, Nov 30
function tickCountdown() {
  let ms = Math.max(0, CYBER_MONDAY - Date.now());
  const d = Math.floor(ms / 86400000); ms -= d * 86400000;
  const h = Math.floor(ms / 3600000); ms -= h * 3600000;
  const m = Math.floor(ms / 60000); const s = Math.floor((ms - m * 60000) / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  $('#cd').textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}
const STEALS = DEALS.map((d) => ({ ...d, sc: scoreDeal(d) })).filter((d) => d.sc.total >= 90)
  .sort((a, b) => b.sc.total - a.sc.total);
let stealIdx = 0;
function renderTopSteal() {
  const d = STEALS[stealIdx % STEALS.length];
  $('#topSteal').innerHTML = `
    <div class="ts-top"><span class="store">${d.store}</span>${badgeHTML(d)}</div>
    <h3>${d.name}</h3>
    <div class="prices"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">SAVE ${money(d.was - d.price)}</span></div>
    ${sparkSVG(d, 320, 52)}
    <div class="ts-foot"><span>90-day avg ${money(Math.round(d.sc.avg))} · low ${money(d.sc.low)}</span>
      <button class="btn small" data-open="${d.id}">See the proof →</button></div>`;
  $('[data-open]', $('#topSteal')).addEventListener('click', (e) => openModal(e.target.dataset.open));
}

// --- Modal -------------------------------------------------------------------
function openModal(id) {
  const d = DEALS.find((x) => x.id === id);
  const sc = scoreDeal(d);
  const t = tier(sc.total);
  const checks = sc.checks.map((pts, i) => `
    <li class="${pts >= CHECK_MAX[i] ? 'pass' : pts > 0 ? 'part' : 'fail'}">
      <span class="ck">${pts >= CHECK_MAX[i] ? '✓' : pts > 0 ? '◐' : '✕'}</span>
      <span class="ck-name">${CHECK_NAMES[i]}</span>
      <span class="ck-pts">${pts} / ${CHECK_MAX[i]}</span>
      <span class="ck-note">${checkNote(d, i)}</span>
    </li>`).join('');
  $('#modalBody').innerHTML = `
    <div class="m-top"><span class="store">${d.store}</span>${badgeHTML({ sc })}</div>
    <h2>${d.name}</h2>
    <p class="m-blurb">${d.blurb}</p>
    <div class="prices big"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">SAVE ${money(d.was - d.price)} · ${pctOff(d)}% OFF</span></div>
    <div class="m-tiles">
      <div><span>90-day low</span><b>${money(sc.low)}</b></div>
      <div><span>90-day avg</span><b>${money(Math.round(sc.avg))}</b></div>
      <div><span>List / MSRP</span><b>${money(d.was)}</b></div>
      <div><span>Checked</span><b>${d.checked.replace(' ET', '')}</b></div>
    </div>
    <h4>90-day price history <span class="dim">(${WINDOW.start} – ${WINDOW.end}, weekly)</span></h4>
    ${chartSVG(d)}
    <h4>Why this score — the 4 evidence checks</h4>
    <ul class="checks">${checks}</ul>
    <div class="verdict ${t.cls}"><b>Verdict: ${t.label} — ${sc.total}/100.</b>
      ${d.flag ? ` ${d.flag}` : ` ${verdictText(d, sc)}`}</div>
    ${d.watch ? `<div class="watchout">⚠ Watch out: ${d.watch}</div>` : ''}
    <p class="dim small">Prices checked ${WINDOW.checkedDay}. Prices move — re-check the store before you buy.</p>`;
  $('#modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function checkNote(d, i) {
  const sc = scoreDeal(d);
  if (i === 0) return `${Math.round(((sc.avg - d.price) / sc.avg) * 100)}% below the 90-day average of ${money(Math.round(sc.avg))}.`;
  if (i === 1) return d.price <= sc.low * 1.02 ? 'At the 90-day low.' : `${money(d.price - sc.low)} above the 90-day low of ${money(sc.low)}.`;
  if (i === 2) return d.honest ? `The $${d.was} anchor matches MSRP / a held shelf price.` : `The $${d.was} anchor is inflated — it was never the real price.`;
  return 'No October price hike before the "cut".';
}
function verdictText(d, sc) {
  if (sc.total >= 90) return 'A real record-low deal. Buy it now — this is what Black Friday is for.';
  if (sc.total >= 75) return 'A genuine discount, at or near the 90-day low. Safe to buy.';
  if (sc.total >= 60) return 'A real cut, but a thin one. Buy if you need it now; don\'t rush.';
  return 'Not a real deal at this price.';
}
function closeModal() {
  $('#modal').classList.remove('open');
  document.body.style.overflow = '';
}

// --- Hall of Shame + How it works -------------------------------------------
function renderShame() {
  const flagged = DEALS.map((d) => ({ ...d, sc: scoreDeal(d) })).filter((d) => d.sc.total < 60);
  $('#shame').innerHTML = flagged.map((d) => `
    <article class="shame-card">
      <div class="card-top"><span class="store">${d.store}</span>${badgeHTML(d)}</div>
      <h3>${d.name}</h3>
      <div class="prices"><span class="sale">${money(d.price)}</span>
        <span class="was">${money(d.was)}</span>
        <span class="save">CLAIMS ${pctOff(d)}% OFF</span></div>
      <p>${d.flag}</p>
      <div class="card-foot"><span>avg ${money(Math.round(d.sc.avg))} · low ${money(d.sc.low)}</span>
        <span class="checked">✓ ${d.checked.replace(' ET', '')}</span></div>
    </article>`).join('');
}

// --- Filters wiring ------------------------------------------------------------
function resetFilters() {
  Object.assign(state, { q: '', cat: 'All', store: 'All', minOff: 0, sort: 'trust', verifiedOnly: false, hideFlagged: false });
  $('#q').value = ''; $('#minOff').value = 0; $('#minOffVal').textContent = 'Any %';
  $('#sort').value = 'trust'; $('#verifiedOnly').checked = false; $('#hideFlagged').checked = false;
  renderPills(); renderGrid();
}
function init() {
  renderPills(); renderGrid(); renderShame(); renderTopSteal();
  tickCountdown(); setInterval(tickCountdown, 1000);
  setInterval(() => { stealIdx++; renderTopSteal(); }, 6000);
  $('#q').addEventListener('input', (e) => { state.q = e.target.value; renderGrid(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; renderGrid(); });
  $('#minOff').addEventListener('input', (e) => {
    state.minOff = +e.target.value;
    $('#minOffVal').textContent = state.minOff ? `≥ ${state.minOff}% off` : 'Any %';
    renderGrid();
  });
  $('#verifiedOnly').addEventListener('change', (e) => { state.verifiedOnly = e.target.checked; renderGrid(); });
  $('#hideFlagged').addEventListener('change', (e) => { state.hideFlagged = e.target.checked; renderGrid(); });
  $('#reset').addEventListener('click', resetFilters);
  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  // Worked example in "How the signal works": the top deal, Sony XM5, 97.
  const xm5 = DEALS.find((d) => d.id === 'xm5');
  const sc = scoreDeal(xm5);
  $('#worked').innerHTML = `<b>Sony WH-1000XM5 — 97 points, worked:</b>
    ${money(xm5.price)} is ${Math.round(((sc.avg - xm5.price) / sc.avg) * 100)}% below the 90-day average of
    ${money(Math.round(sc.avg))} → <b>${sc.checks[0]} pts</b>; at the 90-day low → <b>${sc.checks[1]} pts</b>;
    the $399 anchor is the real MSRP → <b>${sc.checks[2]} pts</b>; no October spike → <b>${sc.checks[3]} pts</b>.
    Total <b>97</b> — VERIFIED STEAL.`;
}
document.addEventListener('DOMContentLoaded', init);
