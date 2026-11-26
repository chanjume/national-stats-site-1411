// Views for Vietnam in Numbers. Each view returns an HTML string for #app.
// All figures come from data.js; charts are drawn by charts.js.

import { COUNTRY, HEADLINE, YEARS, SERIES, PEOPLE, TRADE, GROWTH_SHARES, INDUSTRY, PROVINCES, REGIONS, REGION_NOTES, SOURCES, density, regionTotals, fmt, fmtCompact } from './data.js';
import { barChart, lineChart, hbarList, shareBar } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

function statCard(h) {
  return `<article class="stat"><p class="stat-label">${esc(h.label)}</p>`
    + `<p class="stat-value">${esc(h.value)}</p>`
    + `<p class="stat-note">${esc(h.note)}</p></article>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
}

function navCards() {
  const cards = [
    { href: '#/economy', title: 'Economy', text: 'GDP, growth, trade and industry — 2025 in full.' },
    { href: '#/people', title: 'People', text: 'Population, jobs, life expectancy and where people live.' },
    { href: '#/provinces', title: 'Provinces & cities', text: 'All 34 provinces and cities, searchable and sortable.' },
    { href: '#/regions', title: 'Regions', text: 'The seven regions, from the Red River Delta to the Mekong Delta.' },
    { href: '#/sources', title: 'Sources & methods', text: 'Where every figure comes from, and how it was checked.' },
  ];
  return `<nav class="cards">${cards.map((c) => `<a class="card" href="${c.href}"><strong>${esc(c.title)}</strong><span>${esc(c.text)}</span></a>`).join('')}</nav>`;
}

export function overview() {
  const top10 = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 10);
  const regions = REGIONS.map((r) => regionTotals(r)).sort((a, b) => b.population - a.population);
  return `
  <section class="hero">
    <p class="kicker">National statistics · Updated ${esc(COUNTRY.updated)}</p>
    <h1>Vietnam in numbers</h1>
    <p class="lede">The country at a glance: 101.6 million people, a $514.7 billion economy
    that grew 8.0% in 2025, and 34 provinces and cities after the 1 July 2025
    merger. Every figure on this site carries its source and its year.</p>
    <p class="hero-links"><a class="btn" href="#/provinces">Explore the 34 provinces</a>
    <a class="btn btn-ghost" href="#/economy">See the economy</a></p>
  </section>
  <section class="stats" aria-label="Headline indicators">
    ${HEADLINE.map(statCard).join('')}
  </section>
  ${sectionHead('Growth, year by year', 'Real GDP growth, 2020–2025 · World Bank')}
  <figure class="chart-box">${barChart({ labels: YEARS.map(String), values: SERIES.growth.values, format: (v) => `${v.toFixed(1)}%`, highlight: 5 })}
  <figcaption>Vietnam grew 8.0% in 2025 — the fastest year since the 8.5% rebound of 2022.</figcaption></figure>
  ${sectionHead('The economy keeps getting bigger', 'GDP in current US dollars, 2020–2025 · World Bank')}
  <figure class="chart-box">${lineChart({ labels: YEARS.map(String), values: SERIES.gdp.values, format: (v) => `$${v.toFixed(0)}bn` })}
  <figcaption>GDP rose from $346.6bn in 2020 to $514.7bn in 2025 — up 48% in five years.</figcaption></figure>
  ${sectionHead('Where people live', 'The ten largest provinces and cities · Resolution 202/2025/QH15')}
  <div class="chart-box">${hbarList(top10.map((p) => ({ label: p.name, value: p.population })), { format: (v) => fmtCompact(v) })}
  <p class="chart-note">Hồ Chí Minh City alone holds 14.0 million people — more than Hanoi and
  Hải Phòng combined. <a href="#/provinces">See all 34 →</a></p></div>
  ${sectionHead('Seven regions', 'Population by region · sums of the provinces in each region')}
  <div class="chart-box">${hbarList(regions.map((r) => ({ label: r.name, value: r.population })), { format: (v) => fmtCompact(v) })}
  <p class="chart-note">The Red River Delta is the most crowded region: 25.1 million people on
  16,207 km². <a href="#/regions">Compare the regions →</a></p></div>
  ${sectionHead('Inside this site', '')}
  ${navCards()}
  <p class="fineprint">Figures: World Bank World Development Indicators (2025), the National
  Statistics Office (GSO), and Resolution 202/2025/QH15. See <a href="#/sources">Sources &amp; methods</a>.</p>`;
}

export function economy() {
  const s = SERIES;
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / Economy</p>
  <h1>The economy</h1>
  <p class="lede">Vietnam's economy produced $514.7 billion of goods and services in 2025
  and grew 8.0% — the fastest growth in the region's large economies that year.</p>
  <section class="stats">${[
    { label: 'GDP', value: '$514.7bn', note: '2025 · World Bank · #32 in the world' },
    { label: 'GDP per person', value: '$5,066', note: '2025 · World Bank' },
    { label: 'GDP (PPP)', value: '$1.84 trillion', note: '2025 · World Bank · #23 in the world' },
    { label: 'Real GDP growth', value: '+8.0%', note: '2025 · World Bank' },
    { label: 'Inflation', value: '3.3%', note: '2025 · World Bank' },
    { label: 'Government debt', value: '30.5% of GDP', note: '2025 · IMF' },
  ].map(statCard).join('')}</section>
  ${sectionHead('GDP, 2020–2025', 'Current US dollars · World Bank')}
  <figure class="chart-box">${lineChart({ labels: YEARS.map(String), values: s.gdp.values, format: (v) => `$${v.toFixed(0)}bn` })}
  <figcaption>GDP grew every year of the series, from $346.6bn in 2020 to $514.7bn in 2025.</figcaption></figure>
  ${sectionHead('Growth and prices, 2020–2025', 'Annual % · World Bank')}
  <div class="table-wrap"><table class="data">
    <thead><tr><th>Indicator</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join('')}</tr></thead>
    <tbody>
      <tr><th scope="row">Real GDP growth (%)</th>${s.growth.values.map((v) => `<td class="num">${v.toFixed(1)}</td>`).join('')}</tr>
      <tr><th scope="row">GDP (US$ billion)</th>${s.gdp.values.map((v) => `<td class="num">${v.toFixed(1)}</td>`).join('')}</tr>
      <tr><th scope="row">Inflation, consumer prices (%)</th>${s.inflation.values.map((v) => `<td class="num">${v.toFixed(1)}</td>`).join('')}</tr>
      <tr><th scope="row">Unemployment, ILO modelled (%)</th>${s.unemployment.values.map((v) => `<td class="num">${v.toFixed(1)}</td>`).join('')}</tr>
    </tbody>
  </table></div>
  ${sectionHead('What drove growth in 2025', 'Share of the increase in value added · General Statistics Office')}
  <div class="chart-box">${shareBar([
    { name: 'Services', share: GROWTH_SHARES[0].share, color: '#0e5c46' },
    { name: 'Industry and construction', share: GROWTH_SHARES[1].share, color: '#c0392b' },
    { name: 'Agriculture, forestry and fisheries', share: GROWTH_SHARES[2].share, color: '#e8a317' },
  ])}
  <p class="chart-note">Services contributed just over half of 2025 growth; industry and
  construction contributed 43.62%; agriculture, forestry and fisheries 5.30%.</p></div>
  ${sectionHead('Industry and investment', 'General Statistics Office, 2025')}
  <ul class="fact-list">${INDUSTRY.map((i) => `<li><strong>${esc(i.label)}:</strong> ${esc(i.value)} <span class="muted">— ${esc(i.note)}</span></li>`).join('')}</ul>
  ${sectionHead('Foreign trade, 2025', 'National Statistics Office · press release 5 January 2026')}
  <section class="stats">${[
    { label: 'Exports', value: `$${TRADE.exports.value}bn`, note: `2025 · ${TRADE.exports.change} on 2024` },
    { label: 'Imports', value: `$${TRADE.imports.value}bn`, note: `2025 · ${TRADE.imports.change} on 2024` },
    { label: 'Total trade', value: `$${TRADE.total.value}bn`, note: `2025 · ${TRADE.total.change} — a record` },
    { label: 'Trade surplus', value: `$${TRADE.surplus.value}bn`, note: '2025 · 4th straight annual surplus' },
  ].map(statCard).join('')}</section>
  ${sectionHead('Top exports', 'Billion US$, 2025 · National Statistics Office')}
  <div class="chart-box">${hbarList(TRADE.topProducts.map((p) => ({ label: p.name, value: p.value })), { format: (v) => `$${v.toFixed(1)}bn` })}
  <p class="chart-note">Computers and electronics jumped 48.4% in a year to $107.5bn — nearly
  a quarter of everything Vietnam sold abroad.</p></div>
  ${sectionHead('What Vietnam sells', 'Share of exports by group, 2025')}
  <div class="table-wrap"><table class="data"><thead><tr><th>Group</th><th class="num">US$ billion</th><th class="num">Share</th></tr></thead>
  <tbody>${TRADE.exportStructure.map((g) => `<tr><th scope="row">${esc(g.name)}</th><td class="num">${g.value.toFixed(2)}</td><td class="num">${g.share}</td></tr>`).join('')}</tbody></table></div>
  ${sectionHead('Trading partners', '2025 · National Statistics Office')}
  <ul class="fact-list">${TRADE.partners.map((p) => `<li><strong>${esc(p.name)}:</strong> ${esc(p.detail)}</li>`).join('')}</ul>
  <p class="fineprint">Notes: ${TRADE.notes.map(esc).join(' ')}</p>
  <p><a href="#/provinces">How the economy is spread across provinces →</a></p>`;
}

export function people() {
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / People</p>
  <h1>People</h1>
  <p class="lede">101.6 million people in 2025 — the world's 16th largest population —
  living longer, moving to cities, and working in one of Asia's tightest labour markets.</p>
  <div class="table-wrap"><table class="data"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
  <tbody>${PEOPLE.map((p) => `<tr><th scope="row">${esc(p.label)}</th><td>${esc(p.value)}</td><td>${esc(p.year)}</td><td>${esc(p.source)}</td></tr>`).join('')}</tbody></table></div>
  ${sectionHead('Population, 2020–2025', 'Million people · World Bank')}
  <figure class="chart-box">${lineChart({ labels: YEARS.map(String), values: SERIES.population.values, format: (v) => `${v.toFixed(1)}m` })}
  <figcaption>Population grew by about 600,000 people a year — 0.6% in 2025.</figcaption></figure>
  ${sectionHead('Unemployment, 2020–2025', '% of labour force, ILO modelled · World Bank')}
  <figure class="chart-box">${barChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, format: (v) => `${v.toFixed(1)}%`, highlight: 1 })}
  <figcaption>Unemployment peaked at 2.4% in the pandemic year 2021 and has sat at
  1.5–1.6% since 2022 — among the lowest rates in the world.</figcaption></figure>
  ${sectionHead('Where people live', 'The most crowded places in Vietnam')}
  <div class="chart-box">${hbarList([...PROVINCES].sort((a, b) => density(b) - density(a)).slice(0, 8).map((p) => ({ label: p.name, value: density(p) })), { format: (v) => `${fmt(v)} /km²` })}
  <p class="chart-note">Hanoi packs 2,621 people into each square kilometre; Hưng Yên, the
  smallest province, is nearly as dense at 1,418. Lai Châu, in the far northwest,
  has 56 people per km². <a href="#/provinces">See all 34 →</a></p></div>
  <p class="fineprint">38.8% of Vietnamese lived in urban areas in 2025 (World Bank) — up from
  about a third a decade ago, but still one of the lower urban shares in East Asia.</p>`;
}

// Compare without diacritics, so "hanoi" finds "Hà Nội" and "da nang" finds "Đà Nẵng".
function norm(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[\s-]+/g, '').toLowerCase();
}

export function provinces(state) {
  const q = norm(state.q || '');
  const region = state.region || 'All regions';
  const sort = state.sort || 'population';
  let list = PROVINCES.filter((p) => (region === 'All regions' || p.region === region)
    && (!q || norm(p.name).includes(q) || norm(p.capital).includes(q)));
  const sorts = {
    population: (a, b) => b.population - a.population,
    area: (a, b) => b.area - a.area,
    density: (a, b) => density(b) - density(a),
    name: (a, b) => a.name.localeCompare(b.name),
    grdp: (a, b) => b.grdp - a.grdp,
  };
  list = [...list].sort(sorts[sort] || sorts.population);
  const rows = list.map((p, i) => `<tr>
    <td class="num">${i + 1}</td>
    <td><a href="#/province/${p.slug}">${esc(p.name)}</a>${p.type === 'city' ? ' <span class="tag">city</span>' : ''}</td>
    <td>${esc(p.region)}</td>
    <td class="num">${fmt(p.population)}</td>
    <td class="num">${fmt(p.area)}</td>
    <td class="num">${fmt(density(p))}</td>
    <td class="num">${fmt(p.grdp)}</td>
  </tr>`).join('');
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / Provinces &amp; cities</p>
  <h1>Provinces &amp; cities</h1>
  <p class="lede">All 34 provincial-level units after the merger of 1 July 2025: 28 provinces
  and 6 centrally governed cities. Population and area are the figures stated in
  Resolution 202/2025/QH15; GRDP is billion VND (Decision 759/QD-TTg).</p>
  <form class="controls" id="province-controls" onsubmit="return false">
    <label>Search <input id="q" type="search" placeholder="Province or capital…" value="${esc(state.q || '')}" autocomplete="off"></label>
    <label>Region <select id="region">
      <option${region === 'All regions' ? ' selected' : ''}>All regions</option>
      ${REGIONS.map((r) => `<option${r === region ? ' selected' : ''}>${esc(r)}</option>`).join('')}
    </select></label>
    <label>Sort by <select id="sort">
      ${[['population', 'Population'], ['area', 'Area'], ['density', 'Density'], ['name', 'Name A–Z'], ['grdp', 'GRDP']].map(([v, l]) => `<option value="${v}"${sort === v ? ' selected' : ''}>${l}</option>`).join('')}
    </select></label>
  </form>
  <p class="result-count" id="result-count">${list.length} of 34 units shown</p>
  <div class="table-wrap"><table class="data" id="province-table">
    <thead><tr><th class="num">#</th><th>Province / city</th><th>Region</th><th class="num">Population</th><th class="num">Area (km²)</th><th class="num">Density (/km²)</th><th class="num">GRDP (bn VND)</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="7">No province matches that search.</td></tr>`}</tbody>
  </table></div>
  <p class="fineprint">A note on the numbers: the Resolution's province populations add up to
  more than the resident population the General Statistics Office counts
  (101.3 million at end-2024). The Resolution figures are the administrative
  figures the merger law itself states; the GSO figure is the resident count.
  See <a href="#/sources">Sources &amp; methods</a>.</p>`;
}

export function provinceDetail(slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) return `<h1>Not found</h1><p>No province with that address. <a href="#/provinces">Back to all 34 →</a></p>`;
  const byPop = [...PROVINCES].sort((a, b) => b.population - a.population);
  const byArea = [...PROVINCES].sort((a, b) => b.area - a.area);
  const byGrdp = [...PROVINCES].sort((a, b) => b.grdp - a.grdp);
  const rankPop = byPop.indexOf(p) + 1;
  const rankArea = byArea.indexOf(p) + 1;
  const rankGrdp = byGrdp.indexOf(p) + 1;
  const idx = PROVINCES.indexOf(p);
  const prev = PROVINCES[(idx - 1 + PROVINCES.length) % PROVINCES.length];
  const next = PROVINCES[(idx + 1) % PROVINCES.length];
  const largest = byPop[0];
  const regionList = regionTotals(p.region);
  const shareRegion = ((p.population / regionList.population) * 100).toFixed(1);
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / <a href="#/provinces">Provinces &amp; cities</a> / ${esc(p.name)}</p>
  <h1>${esc(p.name)}</h1>
  <p class="lede">${p.type === 'city' ? 'Centrally governed city' : 'Province'} in the ${esc(p.region)} region.
  Administrative centre: ${esc(p.capital)}.
  ${p.mergedFrom === 'Unchanged' ? 'Its borders were unchanged by the 2025 merger.' : `Formed on 1 July 2025 from ${esc(p.mergedFrom)}.`}</p>
  <section class="stats">${[
    { label: 'Population', value: fmt(p.population), note: `Rank #${rankPop} of 34 · Resolution 202/2025/QH15` },
    { label: 'Area', value: `${fmt(p.area)} km²`, note: `Rank #${rankArea} of 34 · Resolution 202/2025/QH15` },
    { label: 'Density', value: `${fmt(density(p))} /km²`, note: `${fmt(p.population)} people on ${fmt(p.area)} km²` },
    { label: 'GRDP', value: `${fmt(p.grdp)} bn VND`, note: `Rank #${rankGrdp} of 34 · Decision 759/QD-TTg` },
  ].map(statCard).join('')}</section>
  ${sectionHead('How it compares', '')}
  <div class="chart-box">
    ${hbarList([
      { label: p.name, value: p.population, color: '#c0392b' },
      { label: largest.name + ' (largest)', value: largest.population },
      { label: 'Middle of the list (18th of 34)', value: byPop[17].population },
      { label: 'Smallest (Lai Châu)', value: byPop[33].population },
    ], { format: (v) => fmtCompact(v) })}
    <p class="chart-note">${esc(p.name)} holds ${shareRegion}% of the ${esc(p.region)} region's
    population (${fmt(regionList.population)} people across ${regionList.count} units).</p>
  </div>
  ${sectionHead('Facts', '')}
  <ul class="fact-list">
    <li><strong>Type:</strong> ${p.type === 'city' ? 'Centrally governed city' : 'Province'}</li>
    <li><strong>Region:</strong> ${esc(p.region)} — ${esc(REGION_NOTES[p.region])}</li>
    <li><strong>Administrative centre:</strong> ${esc(p.capital)}</li>
    <li><strong>Formed from:</strong> ${p.mergedFrom === 'Unchanged' ? 'Unchanged in the 2025 merger' : esc(p.mergedFrom)}</li>
    <li><strong>GRDP per person:</strong> about ${(p.grdp * 1e9 / p.population / 1e6).toFixed(1)} million VND (GRDP ÷ population, Decision 759 figures)</li>
  </ul>
  <nav class="pager"><a href="#/province/${prev.slug}">← ${esc(prev.name)}</a><a href="#/provinces">All 34</a><a href="#/province/${next.slug}">${esc(next.name)} →</a></nav>`;
}

export function regions() {
  const list = REGIONS.map((r) => regionTotals(r)).sort((a, b) => b.population - a.population);
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / Regions</p>
  <h1>Regions</h1>
  <p class="lede">Vietnam's provinces are grouped into seven regions. The Red River Delta
  holds the most people on the least land; the Northwest holds the fewest on
  wide mountain country. Totals are sums of the provinces in each region.</p>
  <div class="chart-box">${hbarList(list.map((r) => ({ label: r.name, value: r.population })), { format: (v) => fmtCompact(v) })}</div>
  <div class="region-grid">${list.map((r) => `<article class="region-card">
    <h2>${esc(r.name)}</h2>
    <p class="muted">${esc(REGION_NOTES[r.name])}</p>
    <dl>
      <div><dt>Provinces &amp; cities</dt><dd>${r.count}</dd></div>
      <div><dt>Population</dt><dd>${fmt(r.population)}</dd></div>
      <div><dt>Area</dt><dd>${fmt(r.area)} km²</dd></div>
      <div><dt>Density</dt><dd>${fmt(r.density)} /km²</dd></div>
      <div><dt>GRDP</dt><dd>${fmt(r.grdp)} bn VND</dd></div>
    </dl>
    <p>${r.provinces.map((p) => `<a href="#/province/${p.slug}">${esc(p.name)}</a>`).join(' · ')}</p>
  </article>`).join('')}</div>`;
}

export function sources() {
  return `
  <p class="crumb"><a href="#/">Vietnam in Numbers</a> / Sources &amp; methods</p>
  <h1>Sources &amp; methods</h1>
  <p class="lede">A statistics site is only as good as its sources. Every figure on this
  site comes from one of the five sources below, and each page names the source
  and year beside the figure.</p>
  <ol class="source-list">${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong><br>${esc(s.what)}<br><span class="muted">${esc(s.url)}</span></li>`).join('')}</ol>
  ${sectionHead('How the figures were checked', '')}
  <ul class="fact-list">
    <li><strong>National figures (2025):</strong> taken from the World Bank's World Development Indicators as published in November 2026, cross-checked against the IMF World Economic Outlook and the GSO's own releases. Where sources disagreed (GDP $514.7bn World Bank vs $494.05bn IMF), the World Bank figure is used and the IMF figure is not shown.</li>
    <li><strong>Trade (2025):</strong> the National Statistics Office's press release of 5 January 2026 — exports $475.04bn, imports $455.01bn, surplus $20.03bn.</li>
    <li><strong>Provinces:</strong> population and area are exactly the figures Resolution 202/2025/QH15 states for each new unit. Density is population ÷ area, computed here. GRDP is from the earlier merger plan, Decision 759/QD-TTg (April 2025), and is labelled as such wherever it appears.</li>
    <li><strong>A known discrepancy, stated openly:</strong> the Resolution's province populations sum to about 113.6 million, more than the 101.3 million residents the GSO counted at end-2024. The Resolution figures are the administrative populations the merger law used; the GSO figure is the resident count. Both are shown with their own labels, and no share-of-country percentage is computed from mixing them.</li>
    <li><strong>What is not here:</strong> no figure is estimated or rounded into existence. Where a number could not be verified from a named source, it was left out.</li>
  </ul>
  <p class="fineprint">Site compiled 26 November 2026. Figures are as published by their sources;
  later revisions by the World Bank or GSO may change them.</p>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>That page does not exist on this site. <a href="#/">Back to the overview →</a></p>`;
}
