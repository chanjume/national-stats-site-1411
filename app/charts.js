// Small hand-drawn SVG charts. No library: each function returns an SVG
// string for a labelled chart, sized for the page and readable on a phone.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Vertical bars with a value label on each bar.
export function barChart({ labels, values, format, height = 220, color = '#0e5c46', highlight = null }) {
  const w = 640;
  const h = height;
  const padL = 8;
  const padR = 8;
  const padT = 30;
  const padB = 28;
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const bw = (w - padL - padR) / values.length;
  const barW = Math.min(52, bw * 0.62);
  const y = (v) => padT + (max - v) * (h - padT - padB) / span;
  let parts = [`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">`];
  parts.push(`<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="#c9c2b2" stroke-width="1"/>`);
  values.forEach((v, i) => {
    const x = padL + i * bw + (bw - barW) / 2;
    const top = y(Math.max(v, 0));
    const bottom = y(Math.min(v, 0));
    const fill = i === highlight ? '#c0392b' : color;
    parts.push(`<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${fill}"/>`);
    parts.push(`<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 8).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#1d2b26">${esc(format(v))}</text>`);
    parts.push(`<text x="${(x + barW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#5a6b63">${esc(labels[i])}</text>`);
  });
  parts.push('</svg>');
  return parts.join('');
}

// A line chart with dots and value labels.
export function lineChart({ labels, values, format, height = 220, color = '#0e5c46' }) {
  const w = 640;
  const h = height;
  const padL = 12;
  const padR = 24;
  const padT = 30;
  const padB = 28;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  let parts = [`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" preserveAspectRatio="xMidYMid meet">`];
  parts.push(`<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);
  values.forEach((v, i) => {
    parts.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="#f7f4ec" stroke="${color}" stroke-width="3"/>`);
    parts.push(`<text x="${x(i).toFixed(1)}" y="${(y(v) - 12).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#1d2b26">${esc(format(v))}</text>`);
    parts.push(`<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#5a6b63">${esc(labels[i])}</text>`);
  });
  parts.push('</svg>');
  return parts.join('');
}

// Horizontal bars for ranked lists: label, bar, value.
export function hbarList(rows, { format, maxValue = null, color = '#0e5c46' }) {
  const max = maxValue || Math.max(...rows.map((r) => r.value));
  return rows.map((r) => {
    const pct = Math.max(2, (r.value / max) * 100);
    return `<div class="hbar-row"><span class="hbar-label">${esc(r.label)}</span>`
      + `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${r.color || color}"></span></span>`
      + `<span class="hbar-value">${esc(format(r.value))}</span></div>`;
  }).join('');
}

// A thin stacked bar showing shares that add to 100.
export function shareBar(segments) {
  const total = segments.reduce((s, x) => s + x.share, 0);
  let offset = 0;
  const bars = segments.map((s) => {
    const w = (s.share / total) * 100;
    const el = `<span class="share-seg" style="left:${offset.toFixed(2)}%;width:${w.toFixed(2)}%;background:${s.color}"></span>`;
    offset += w;
    return el;
  }).join('');
  const legend = segments.map((s) => `<span class="share-legend-item"><span class="share-dot" style="background:${s.color}"></span>${esc(s.name)} — ${s.share.toFixed(2)}%</span>`).join('');
  return `<div class="share-bar" role="img" aria-label="Shares of 2025 growth">${bars}</div><div class="share-legend">${legend}</div>`;
}
