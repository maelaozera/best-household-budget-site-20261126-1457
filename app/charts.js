// Grafik canvas Dompet Keluarga Mahesa: digambar sendiri tanpa pustaka apa pun,
// jadi first load tetap kecil dan situs tidak butuh jaringan. Tiga jenis grafik:
// garis (arus kas bulanan), batang (pengeluaran per bulan / anggaran vs realisasi),
// dan donat (pengeluaran per kategori). Semua memakai skala devicePixelRatio agar
// tajam di layar ponsel maupun desktop.

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function niceMax(value) {
  if (value <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function moneyAxis(value) {
  if (value >= 1000000) return 'Rp ' + (value / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 0 }) + ' jt';
  if (value >= 1000) return 'Rp ' + Math.round(value / 1000) + ' rb';
  return 'Rp ' + value;
}

function drawLegend(ctx, items, x, y) {
  ctx.font = '12px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  let cx = x;
  for (const item of items) {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(cx + 5, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a6b62';
    ctx.textAlign = 'left';
    ctx.fillText(item.label, cx + 14, y);
    cx += 14 + ctx.measureText(item.label).width + 22;
  }
}

export function drawLineChart(canvas, labels, seriesA, seriesB, labelA, labelB) {
  const { ctx, width, height } = setupCanvas(canvas, 150);
  const padL = 64;
  const padR = 16;
  const padT = 30;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = niceMax(Math.max(...seriesA, ...seriesB) * 1.1);
  const yOf = (v) => padT + plotH - (v / max) * plotH;
  const xOf = (i) => padL + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);

  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = yOf(v);
    ctx.strokeStyle = '#e4ddd0';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillStyle = '#7a8a80';
    ctx.fillText(moneyAxis(v), padL - 8, y);
  }

  const lines = [
    { data: seriesA, color: '#2e7d5b' },
    { data: seriesB, color: '#c65d4a' },
  ];
  for (const line of lines) {
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    line.data.forEach((v, i) => {
      if (i === 0) ctx.moveTo(xOf(i), yOf(v));
      else ctx.lineTo(xOf(i), yOf(v));
    });
    ctx.stroke();
    ctx.fillStyle = line.color;
    line.data.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(xOf(i), yOf(v), 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.fillStyle = '#5a6b62';
  ctx.textBaseline = 'top';
  labels.forEach((label, i) => {
    if (i === 0) ctx.textAlign = 'left';
    else if (i === labels.length - 1) ctx.textAlign = 'right';
    else ctx.textAlign = 'center';
    ctx.fillText(label, xOf(i), height - padB + 10);
  });

  drawLegend(ctx, [
    { color: '#2e7d5b', label: labelA },
    { color: '#c65d4a', label: labelB },
  ], padL, 12);
}

export function drawBarChart(canvas, labels, values, color, valueLabel) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const padL = 64;
  const padR = 16;
  const padT = 16;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = niceMax(Math.max(...values) * 1.1);
  const yOf = (v) => padT + plotH - (v / max) * plotH;

  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = yOf(v);
    ctx.strokeStyle = '#e4ddd0';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillStyle = '#7a8a80';
    ctx.fillText(moneyAxis(v), padL - 8, y);
  }

  const slot = plotW / values.length;
  const barW = Math.min(64, slot * 0.55);
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = yOf(v);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, padT + plotH - y, [6, 6, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#24312b';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(valueLabel ? valueLabel(v) : moneyAxis(v), x + barW / 2, y - 6);
    ctx.fillStyle = '#5a6b62';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(labels[i], x + barW / 2, height - padB + 10);
  });
}

export function drawDonut(canvas, slices) {
  const { ctx, width, height } = setupCanvas(canvas, 165);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 14;
  const inner = outer * 0.58;
  const total = slices.reduce((s, x) => s + x.value, 0);
  let start = -Math.PI / 2;
  for (const slice of slices) {
    if (slice.value <= 0) continue;
    const angle = (slice.value / total) * Math.PI * 2;
    ctx.fillStyle = slice.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, start, start + angle);
    ctx.closePath();
    ctx.fill();
    start += angle;
  }
  ctx.fillStyle = '#faf6ee';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#24312b';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const top = slices.slice().sort((a, b) => b.value - a.value)[0];
  if (top) {
    ctx.fillText(moneyAxis(top.value), cx, cy - 10);
    ctx.fillStyle = '#5a6b62';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(top.label, cx, cy + 12);
  }
}

export function drawGroupedBars(canvas, labels, planned, actual, plannedColor, actualColor) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const padL = 64;
  const padR = 16;
  const padT = 30;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = niceMax(Math.max(...planned, ...actual) * 1.1);
  const yOf = (v) => padT + plotH - (v / max) * plotH;

  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = yOf(v);
    ctx.strokeStyle = '#e4ddd0';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillStyle = '#7a8a80';
    ctx.fillText(moneyAxis(v), padL - 8, y);
  }

  const slot = plotW / labels.length;
  const barW = Math.min(34, slot * 0.26);
  labels.forEach((label, i) => {
    const center = padL + slot * i + slot / 2;
    const pairs = [
      { value: planned[i], color: plannedColor },
      { value: actual[i], color: actualColor },
    ];
    pairs.forEach((bar, j) => {
      const x = center - barW - 3 + j * (barW + 6);
      const y = yOf(bar.value);
      ctx.fillStyle = bar.color;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, padT + plotH - y, [4, 4, 0, 0]);
      ctx.fill();
    });
    ctx.fillStyle = '#5a6b62';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, center, height - padB + 10);
  });

  drawLegend(ctx, [
    { color: plannedColor, label: 'Anggaran' },
    { color: actualColor, label: 'Realisasi' },
  ], padL, 12);
}
