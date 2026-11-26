// Template halaman Dompet Keluarga Mahesa. Setiap fungsi menerima state dan
// mengembalikan string HTML untuk satu halaman; main.js memasangnya ke #app,
// lalu menggambar grafik canvas dan memasang handler. Semua angka dihitung dari
// state, jadi perubahan pengguna langsung terlihat di semua halaman.

import { CATEGORIES, FAMILY, MONTHS, MONTH_LABELS, CURRENT_MONTH, categoryOf, esc, formatDate, monthTotals, rupiah, rupiahShort, spentByCategory } from './data.js';

export function progressBar(pct, color) {
  const safe = Math.max(0, Math.min(100, pct));
  const barColor = color || (pct > 100 ? '#c65d4a' : pct > 85 ? '#e9a13b' : '#2e7d5b');
  return '<div class="bar"><div class="bar-fill" style="width:' + safe + '%;background:' + barColor + '"></div></div>';
}

function statCard(label, value, sub, tone) {
  return '<div class="card stat ' + (tone || '') + '"><div class="stat-label">' + label + '</div>'
    + '<div class="stat-value">' + value + '</div><div class="stat-sub">' + sub + '</div></div>';
}

function categoryLegend(spent) {
  const rows = CATEGORIES.map((c) => {
    const v = spent[c.id] || 0;
    if (v <= 0) return '';
    return '<li><span class="dot" style="background:' + c.color + '"></span><span class="legend-name">' + c.label + '</span><span class="legend-value">' + rupiah(v) + '</span></li>';
  }).join('');
  return '<ul class="legend">' + rows + '</ul>';
}

export function dashboard(state) {
  const totals = monthTotals(state, CURRENT_MONTH);
  const spent = spentByCategory(state, CURRENT_MONTH);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const budgetUsed = totalBudget === 0 ? 0 : Math.round((totals.keluar / totalBudget) * 100);
  const recent = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const topGoal = state.goals.slice().sort((a, b) => (b.saved / b.target) - (a.saved / a.target))[0];

  const rows = recent.map((t) => {
    const cat = t.type === 'masuk' ? { label: 'Pemasukan', color: '#2e7d5b' } : categoryOf(t.cat);
    const sign = t.type === 'masuk' ? '+' : '−';
    const cls = t.type === 'masuk' ? 'in' : 'out';
    return '<tr><td>' + formatDate(t.date) + '</td><td>' + esc(t.desc) + '</td>'
      + '<td><span class="tag" style="background:' + cat.color + '1a;color:' + cat.color + '">' + cat.label + '</span></td>'
      + '<td class="num ' + cls + '">' + sign + ' ' + rupiah(t.amount) + '</td></tr>';
  }).join('');

  const billRows = unpaid.slice(0, 4).map((b) => {
    const overdue = b.due < '2026-11-26';
    return '<li class="bill-line"><span><strong>' + esc(b.name) + '</strong><br><span class="muted">Jatuh tempo ' + formatDate(b.due) + '</span></span>'
      + '<span class="num">' + rupiah(b.amount) + (overdue ? ' <span class="badge warn">Lewat</span>' : '') + '</span></li>';
  }).join('');

  return '<section class="hero"><div><p class="eyebrow">Anggaran keluarga · ' + MONTH_LABELS[CURRENT_MONTH] + '</p>'
    + '<h1>Uang keluarga terkendali,<br>tanpa drama akhir bulan.</h1>'
    + '<p class="lead">Dompet Keluarga Mahesa mencatat pemasukan dan pengeluaran ' + FAMILY.name
    + ' (' + FAMILY.city + '), membandingkannya dengan anggaran, dan mengingatkan tagihan sebelum jatuh tempo.</p>'
    + '<p><a class="btn" href="#/transaksi">Catat pengeluaran</a> <a class="btn ghost" href="#/kalkulator">Coba kalkulator 50/30/20</a></p></div>'
    + '<div class="card hero-card"><div class="stat-label">Sisa bulan ini</div>'
    + '<div class="stat-value big">' + rupiah(totals.sisa) + '</div>'
    + '<p class="muted">dari pemasukan ' + rupiah(totals.masuk) + ' dikurangi pengeluaran ' + rupiah(totals.keluar) + '.</p>'
    + progressBar(budgetUsed)
    + '<p class="muted">' + budgetUsed + '% dari total anggaran ' + rupiah(totalBudget) + ' sudah dipakai.</p>'
    + '<p><a href="#/anggaran">Lihat anggaran →</a></p></div></section>'
    + '<section class="grid stats">'
    + statCard('Pemasukan bulan ini', rupiah(totals.masuk), 'Gaji + komisi freelance', 'good')
    + statCard('Pengeluaran bulan ini', rupiah(totals.keluar), '26 November 2026 · ' + state.transactions.filter((t) => t.type === 'keluar' && t.date.startsWith(CURRENT_MONTH)).length + ' transaksi', 'bad')
    + statCard('Tabungan bulan ini', rupiah(spent.tabungan || 0), 'Target dana darurat ' + rupiahShort(topGoal.target), '')
    + statCard('Tagihan belum lunas', unpaid.length + ' tagihan', rupiah(unpaid.reduce((a, b) => a + b.amount, 0)) + ' menunggu dibayar', 'warn')
    + '</section>'
    + '<section class="grid two"><div class="card"><h2>Arus kas 3 bulan terakhir</h2>'
    + '<p class="muted">Pemasukan hijau, pengeluaran merah. November tercatat sampai 26 November.</p>'
    + '<canvas id="chart-flow" aria-label="Grafik garis arus kas September sampai November 2026"></canvas></div>'
    + '<div class="card"><h2>Pengeluaran November per kategori</h2>'
    + '<p class="muted">Belanja harian masih yang terbesar, seperti biasa.</p>'
    + '<canvas id="chart-donut" aria-label="Grafik donat pengeluaran per kategori bulan November 2026"></canvas>'
    + categoryLegend(spent) + '</div></section>'
    + '<section class="grid two"><div class="card"><h2>Transaksi terbaru</h2>'
    + '<table class="table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>' + rows + '</tbody></table>'
    + '<p><a href="#/transaksi">Semua transaksi →</a></p></div>'
    + '<div class="card"><h2>Tagihan yang menunggu</h2><ul class="list">' + billRows + '</ul>'
    + '<p><a href="#/tagihan">Kelola tagihan →</a></p>'
    + '<h2 class="spaced">Target terdekat: ' + esc(topGoal.name) + '</h2>'
    + progressBar(Math.round((topGoal.saved / topGoal.target) * 100))
    + '<p class="muted">' + rupiah(topGoal.saved) + ' dari ' + rupiah(topGoal.target) + ' (' + Math.round((topGoal.saved / topGoal.target) * 100) + '%) · tenggat ' + esc(topGoal.due) + '</p>'
    + '<p><a href="#/tujuan">Semua target tabungan →</a></p></div></section>'
    + '<section class="card links"><h2>Jelajahi situs ini</h2><div class="link-grid">'
    + '<a href="#/transaksi"><strong>Transaksi</strong><span>Semua pemasukan &amp; pengeluaran, bisa dicari dan difilter.</span></a>'
    + '<a href="#/anggaran"><strong>Anggaran</strong><span>Batas tiap kategori dan realisasinya bulan ini.</span></a>'
    + '<a href="#/laporan"><strong>Laporan</strong><span>Perbandingan bulan ke bulan dan anggaran vs realisasi.</span></a>'
    + '<a href="#/tujuan"><strong>Tujuan</strong><span>Target tabungan keluarga dan kemajuannya.</span></a>'
    + '<a href="#/tagihan"><strong>Tagihan</strong><span>Tagihan rutin dan status lunasnya.</span></a>'
    + '<a href="#/kalkulator"><strong>Kalkulator 50/30/20</strong><span>Bagi penghasilanmu jadi kebutuhan, keinginan, tabungan.</span></a>'
    + '</div></section>';
}

export function transactionsPage(state, filter) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.cat || 'semua';
  let list = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (cat !== 'semua') list = list.filter((t) => t.cat === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q) || formatDate(t.date).toLowerCase().includes(q));
  const sort = filter.sort || 'date-desc';
  if (sort === 'date-asc') list.sort((a, b) => a.date.localeCompare(b.date));
  if (sort === 'amount-desc') list.sort((a, b) => b.amount - a.amount);
  if (sort === 'amount-asc') list.sort((a, b) => a.amount - b.amount);
  const totalMasuk = list.filter((t) => t.type === 'masuk').reduce((a, t) => a + t.amount, 0);
  const totalKeluar = list.filter((t) => t.type === 'keluar').reduce((a, t) => a + t.amount, 0);

  const options = ['<option value="semua">Semua kategori</option>']
    .concat(CATEGORIES.map((c) => '<option value="' + c.id + '"' + (cat === c.id ? ' selected' : '') + '>' + c.label + '</option>'))
    .concat(['<option value="masuk"' + (cat === 'masuk' ? ' selected' : '') + '>Pemasukan</option>']).join('');

  const rows = list.map((t) => {
    const catInfo = t.type === 'masuk' ? { label: 'Pemasukan', color: '#2e7d5b' } : categoryOf(t.cat);
    const sign = t.type === 'masuk' ? '+' : '−';
    const cls = t.type === 'masuk' ? 'in' : 'out';
    return '<tr><td>' + formatDate(t.date) + '</td><td>' + esc(t.desc) + '</td>'
      + '<td><span class="tag" style="background:' + catInfo.color + '1a;color:' + catInfo.color + '">' + catInfo.label + '</span></td>'
      + '<td class="num ' + cls + '">' + sign + ' ' + rupiah(t.amount) + '</td>'
      + '<td><button class="btn small danger" data-action="delete-transaction" data-id="' + t.id + '">Hapus</button></td></tr>';
  }).join('');

  return '<h1>Transaksi</h1><p class="lead">' + list.length + ' transaksi tercatat · pemasukan ' + rupiah(totalMasuk)
    + ' · pengeluaran ' + rupiah(totalKeluar) + '.</p>'
    + '<section class="card"><h2>Tambah transaksi baru</h2>'
    + '<form id="form-transaction" class="form-grid">'
    + '<label>Tanggal<input type="date" name="date" value="2026-11-26" required></label>'
    + '<label>Keterangan<input type="text" name="desc" placeholder="cth. Belanja mingguan" required maxlength="80"></label>'
    + '<label>Kategori<select name="cat">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('') + '</select></label>'
    + '<label>Jenis<select name="type"><option value="keluar">Pengeluaran</option><option value="masuk">Pemasukan</option></select></label>'
    + '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>'
    + '<div class="form-actions"><button class="btn" type="submit">Simpan transaksi</button></div>'
    + '</form></section>'
    + '<section class="card"><h2>Cari &amp; filter</h2><div class="form-grid">'
    + '<label>Cari<input type="search" id="filter-q" placeholder="cth. listrik, bioskop…" value="' + esc(filter.q || '') + '"></label>'
    + '<label>Kategori<select id="filter-cat">' + options + '</select></label>'
    + '<label>Urutkan<select id="filter-sort">'
    + '<option value="date-desc"' + (sort === 'date-desc' ? ' selected' : '') + '>Tanggal terbaru</option>'
    + '<option value="date-asc"' + (sort === 'date-asc' ? ' selected' : '') + '>Tanggal terlama</option>'
    + '<option value="amount-desc"' + (sort === 'amount-desc' ? ' selected' : '') + '>Jumlah terbesar</option>'
    + '<option value="amount-asc"' + (sort === 'amount-asc' ? ' selected' : '') + '>Jumlah terkecil</option>'
    + '</select></label></div>'
    + '<table class="table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead>'
    + '<tbody>' + (rows || '<tr><td colspan="5" class="muted">Tidak ada transaksi yang cocok. Coba kata kunci atau kategori lain.</td></tr>') + '</tbody></table></section>';
}

export function budgetPage(state) {
  const spent = spentByCategory(state, CURRENT_MONTH);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  const rows = CATEGORIES.map((c) => {
    const limit = state.budgets[c.id] || 0;
    const used = spent[c.id] || 0;
    const pct = limit === 0 ? 0 : Math.round((used / limit) * 100);
    const left = limit - used;
    const status = left < 0 ? '<span class="badge danger">Lewat ' + rupiah(-left) + '</span>' : pct > 85 ? '<span class="badge warn">Hampir habis</span>' : '<span class="badge ok">Aman</span>';
    return '<article class="card budget-row"><div class="budget-head"><span class="dot" style="background:' + c.color + '"></span><h3>' + c.label + '</h3>' + status + '</div>'
      + '<p class="muted">' + rupiah(used) + ' dari ' + rupiah(limit) + ' · sisa ' + rupiah(Math.max(0, left)) + '</p>'
      + progressBar(pct, c.color)
      + '<form class="budget-form" data-cat="' + c.id + '"><label>Ubah batas<input type="number" name="limit" min="0" step="50000" value="' + limit + '" required></label><button class="btn small" type="submit">Simpan</button></form></article>';
  }).join('');

  return '<h1>Anggaran ' + MONTH_LABELS[CURRENT_MONTH] + '</h1>'
    + '<p class="lead">Total anggaran ' + rupiah(totalBudget) + ' dari penghasilan ' + rupiah(FAMILY.monthlyIncome)
    + '. Terpakai ' + rupiah(totalSpent) + ' (' + Math.round((totalSpent / totalBudget) * 100) + '%). '
    + 'Sisa ruang anggaran ' + rupiah(FAMILY.monthlyIncome - totalBudget) + ' sengaja tidak dianggarkan, untuk kebutuhan mendadak.</p>'
    + '<section class="grid budget-grid">' + rows + '</section>'
    + '<section class="card"><h2>Cara kami menyusun anggaran</h2>'
    + '<p>Anggaran disusun tiap awal bulan dari penghasilan tetap ' + rupiah(FAMILY.monthlyIncome)
    + ' (gaji Ayah ' + rupiah(11000000) + ' + gaji Ibu ' + rupiah(7500000) + '). Komisi freelance tidak dianggarkan — begitu masuk, langsung dialihkan ke dana darurat.</p>'
    + '<p>Belanja harian mendapat porsi terbesar karena keluarga empat orang makan di rumah hampir setiap hari. Tabungan diperlakukan seperti tagihan: dipindah di awal bulan, bukan dari sisa.</p></section>';
}

export function reportPage(state) {
  const months = MONTHS;
  const totals = months.map((m) => monthTotals(state, m));
  const spent = spentByCategory(state, CURRENT_MONTH);
  const summaryRows = months.map((m, i) => {
    const t = totals[i];
    return '<tr><td>' + MONTH_LABELS[m] + '</td><td class="num in">' + rupiah(t.masuk) + '</td><td class="num out">' + rupiah(t.keluar) + '</td><td class="num">' + rupiah(t.sisa) + '</td><td class="num">' + Math.round((t.sisa / t.masuk) * 100) + '%</td></tr>';
  }).join('');

  const compareRows = CATEGORIES.map((c) => {
    const limit = state.budgets[c.id] || 0;
    const used = spent[c.id] || 0;
    const diff = limit - used;
    return '<tr><td><span class="dot" style="background:' + c.color + '"></span> ' + c.label + '</td>'
      + '<td class="num">' + rupiah(limit) + '</td><td class="num">' + rupiah(used) + '</td>'
      + '<td class="num ' + (diff < 0 ? 'out' : 'in') + '">' + (diff < 0 ? '− ' : '+ ') + rupiah(Math.abs(diff)) + '</td></tr>';
  }).join('');

  const trend = totals[2].keluar - totals[1].keluar;
  return '<h1>Laporan keuangan keluarga</h1>'
    + '<p class="lead">Tiga bulan terakhir: pemasukan stabil di ' + rupiah(FAMILY.monthlyIncome)
    + ' per bulan, pengeluaran ' + (trend > 0 ? 'naik ' : 'turun ') + rupiah(Math.abs(trend))
    + ' dari Oktober ke November. Rasio tabungan November ' + Math.round(((totals[2].sisa) / totals[2].masuk) * 100) + '% dari pemasukan.</p>'
    + '<section class="grid two"><div class="card"><h2>Pengeluaran per bulan</h2>'
    + '<canvas id="chart-monthly" aria-label="Grafik batang pengeluaran September sampai November 2026"></canvas></div>'
    + '<div class="card"><h2>Anggaran vs realisasi — November</h2>'
    + '<canvas id="chart-compare" aria-label="Grafik batang anggaran dibanding realisasi per kategori bulan November 2026"></canvas></div></section>'
    + '<section class="card"><h2>Ringkasan bulanan</h2>'
    + '<table class="table"><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th><th class="num">Sisa (%)</th></tr></thead><tbody>' + summaryRows + '</tbody></table>'
    + '<p class="muted">Sisa bulan September dan Oktober sudah dialihkan ke dana darurat dan dana pendidikan anak.</p></section>'
    + '<section class="card"><h2>Anggaran vs realisasi per kategori — November</h2>'
    + '<table class="table"><thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Realisasi</th><th class="num">Selisih</th></tr></thead><tbody>' + compareRows + '</tbody></table>'
    + '<p class="muted">Selisih positif berarti masih di bawah anggaran; selisih negatif berarti kategori itu melewati batasnya.</p></section>';
}

export function goalsPage(state) {
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    return '<article class="card"><h2>' + esc(g.name) + '</h2><p class="muted">' + esc(g.note) + ' · tenggat ' + esc(g.due) + '</p>'
      + '<div class="stat-value">' + rupiah(g.saved) + '</div>'
      + '<p class="muted">dari target ' + rupiah(g.target) + ' · kurang ' + rupiah(left) + '</p>'
      + progressBar(pct)
      + '<p><strong>' + pct + '% tercapai</strong></p>'
      + '<form class="add-funds" data-goal="' + g.id + '"><label>Tambah dana (Rp)<input type="number" name="amount" min="10000" step="10000" placeholder="250000" required></label><button class="btn small" type="submit">Tambah</button></form></article>';
  }).join('');

  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);

  return '<h1>Tujuan tabungan keluarga</h1>'
    + '<p class="lead">Total terkumpul ' + rupiah(totalSaved) + ' dari target ' + rupiah(totalTarget)
    + ' (' + Math.round((totalSaved / totalTarget) * 100) + '%). Setiap tujuan punya tenggat sendiri, dan dana ditambah dari sisa bulanan atau komisi freelance.</p>'
    + '<section class="grid three">' + cards + '</section>'
    + '<section class="card"><h2>Buat tujuan baru</h2>'
    + '<form id="form-goal" class="form-grid">'
    + '<label>Nama tujuan<input type="text" name="name" placeholder="cth. Renovasi dapur" required maxlength="60"></label>'
    + '<label>Target (Rp)<input type="number" name="target" min="100000" step="50000" placeholder="5000000" required></label>'
    + '<label>Tenggat<input type="text" name="due" placeholder="cth. Desember 2027" required maxlength="30"></label>'
    + '<label>Catatan<input type="text" name="note" placeholder="cth. Ganti keramik dan cat ulang" maxlength="100"></label>'
    + '<div class="form-actions"><button class="btn" type="submit">Simpan tujuan</button></div>'
    + '</form></section>';
}

export function billsPage(state) {
  const sorted = state.bills.slice().sort((a, b) => a.due.localeCompare(b.due));
  const unpaid = sorted.filter((b) => !b.paid);
  const paid = sorted.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const paidTotal = paid.reduce((a, b) => a + b.amount, 0);

  const billCard = (b) => {
    const overdue = !b.paid && b.due < '2026-11-26';
    return '<article class="card bill-card"><div class="budget-head"><h3>' + esc(b.name) + '</h3>'
      + (b.paid ? '<span class="badge ok">Lunas</span>' : overdue ? '<span class="badge danger">Lewat jatuh tempo</span>' : '<span class="badge warn">Belum lunas</span>') + '</div>'
      + '<div class="stat-value">' + rupiah(b.amount) + '</div>'
      + '<p class="muted">Jatuh tempo ' + formatDate(b.due) + '</p>'
      + (b.paid
        ? '<p class="muted">Sudah dibayar bulan ini.</p>'
        : '<button class="btn small" data-action="pay-bill" data-id="' + b.id + '">Tandai lunas</button>') + '</article>';
  };

  return '<h1>Tagihan rutin</h1>'
    + '<p class="lead">' + unpaid.length + ' tagihan belum lunas senilai ' + rupiah(unpaidTotal)
    + ' · ' + paid.length + ' tagihan sudah lunas senilai ' + rupiah(paidTotal) + '. Tandai lunas begitu dibayar, supaya pengingatnya berhenti.</p>'
    + '<section class="grid three">' + unpaid.map(billCard).join('') + '</section>'
    + '<h2 class="spaced">Sudah lunas bulan ini</h2>'
    + '<section class="grid three">' + paid.map(billCard).join('') + '</section>'
    + '<section class="card"><h2>Tambah tagihan baru</h2>'
    + '<form id="form-bill" class="form-grid">'
    + '<label>Nama tagihan<input type="text" name="name" placeholder="cth. Langganan air galon" required maxlength="60"></label>'
    + '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="120000" required></label>'
    + '<label>Jatuh tempo<input type="date" name="due" value="2026-12-05" required></label>'
    + '<div class="form-actions"><button class="btn" type="submit">Simpan tagihan</button></div>'
    + '</form></section>';
}

export function calculatorPage(state) {
  const income = FAMILY.monthlyIncome;
  const need = Math.round(income * 0.5);
  const want = Math.round(income * 0.3);
  const save = Math.round(income * 0.2);
  const spent = spentByCategory(state, CURRENT_MONTH);
  const realNeed = (spent.belanja || 0) + (spent.tagihan || 0) + (spent.transport || 0) + (spent.pendidikan || 0) + (spent.kesehatan || 0);
  const realWant = (spent.makan || 0) + (spent.hiburan || 0) + (spent.lainnya || 0);
  const realSave = spent.tabungan || 0;

  return '<h1>Kalkulator 50/30/20</h1>'
    + '<p class="lead">Aturan sederhana membagi penghasilan: 50% kebutuhan, 30% keinginan, 20% tabungan. Ubah penghasilan di bawah dan lihat pembagiannya berubah langsung — lalu bandingkan dengan kondisi nyata ' + FAMILY.name + ' bulan ini.</p>'
    + '<section class="card"><label class="calc-income">Penghasilan bulanan (Rp)<input type="number" id="calc-income" min="0" step="100000" value="' + income + '"></label>'
    + '<div class="grid three" id="calc-results">'
    + '<div class="card stat"><div class="stat-label">50% · Kebutuhan</div><div class="stat-value" id="calc-need">' + rupiah(need) + '</div><p class="muted">Makan di rumah, tagihan, transport, sekolah, kesehatan.</p></div>'
    + '<div class="card stat"><div class="stat-label">30% · Keinginan</div><div class="stat-value" id="calc-want">' + rupiah(want) + '</div><p class="muted">Makan di luar, hiburan, langganan, belanja non-esensial.</p></div>'
    + '<div class="card stat"><div class="stat-label">20% · Tabungan</div><div class="stat-value" id="calc-save">' + rupiah(save) + '</div><p class="muted">Dana darurat, pendidikan, dan tujuan lain.</p></div>'
    + '</div></section>'
    + '<section class="card"><h2>Bandingkan dengan November 2026</h2>'
    + '<table class="table"><thead><tr><th>Kelompok</th><th class="num">Aturan 50/30/20</th><th class="num">Nyata bulan ini</th><th class="num">Selisih</th></tr></thead><tbody>'
    + '<tr><td>Kebutuhan (50%)</td><td class="num">' + rupiah(need) + '</td><td class="num">' + rupiah(realNeed) + '</td><td class="num ' + (realNeed <= need ? 'in' : 'out') + '">' + (realNeed <= need ? 'Di bawah ' : 'Di atas ') + rupiah(Math.abs(need - realNeed)) + '</td></tr>'
    + '<tr><td>Keinginan (30%)</td><td class="num">' + rupiah(want) + '</td><td class="num">' + rupiah(realWant) + '</td><td class="num ' + (realWant <= want ? 'in' : 'out') + '">' + (realWant <= want ? 'Di bawah ' : 'Di atas ') + rupiah(Math.abs(want - realWant)) + '</td></tr>'
    + '<tr><td>Tabungan (20%)</td><td class="num">' + rupiah(save) + '</td><td class="num">' + rupiah(realSave) + '</td><td class="num ' + (realSave >= save ? 'in' : 'out') + '">' + (realSave >= save ? 'Di atas ' : 'Di bawah ') + rupiah(Math.abs(save - realSave)) + '</td></tr>'
    + '</tbody></table>'
    + '<p class="muted">Keluarga Mahesa bulan ini: kebutuhan masih di bawah 50%, keinginan jauh di bawah 30%, dan tabungan sudah melewati 20% — karena tabungan dipindah di awal bulan, sebelum uang sempat terpakai.</p></section>'
    + '<section class="card"><h2>Tips memakai aturan ini</h2>'
    + '<ul class="tips"><li><strong>Hitung dari penghasilan bersih</strong> — uang yang benar-benar masuk ke rekening, bukan gaji kotor.</li>'
    + '<li><strong>Kebutuhan di atas 50%?</strong> Turunkan yang paling fleksibel dulu: makan di luar dan langganan yang jarang dipakai.</li>'
    + '<li><strong>Tabungan di bawah 20%?</strong> Pindahkan tabungan di tanggal gajian, jangan menunggu sisa akhir bulan.</li>'
    + '<li><strong>Penghasilan tidak tetap?</strong> Pakai penghasilan bulan terendah tiga bulan terakhir sebagai dasar hitung.</li></ul></section>';
}

export function aboutPage() {
  return '<h1>Tentang Dompet Keluarga Mahesa</h1>'
    + '<p class="lead">Situs ini dibuat untuk satu keluarga fiktif — ' + FAMILY.name + ' di ' + FAMILY.city
    + ', dua orang tua dan dua anak — sebagai contoh anggaran rumah tangga yang lengkap, nyata, dan bisa dipakai langsung. Semua data tersimpan di peramban Anda sendiri (localStorage), tanpa akun dan tanpa dikirim ke mana pun.</p>'
    + '<section class="grid two"><div class="card"><h2>Cara memakai situs ini</h2>'
    + '<ol class="steps"><li>Buka <a href="#/">Dasbor</a> untuk melihat kondisi bulan ini sekilas: sisa uang, anggaran, dan tagihan yang menunggu.</li>'
    + '<li>Catat setiap pengeluaran di <a href="#/transaksi">Transaksi</a> — cukup tanggal, keterangan, kategori, dan jumlah.</li>'
    + '<li>Cek <a href="#/anggaran">Anggaran</a> tiap minggu: kategori yang hampir habis ditandai kuning, yang lewat batas ditandai merah.</li>'
    + '<li>Tandai tagihan lunas di <a href="#/tagihan">Tagihan</a> begitu dibayar, dan tambah dana ke <a href="#/tujuan">Tujuan</a> tiap gajian.</li>'
    + '<li>Akhir bulan, buka <a href="#/laporan">Laporan</a> dan bandingkan dengan bulan sebelumnya sebelum menyusun anggaran baru.</li></ol></div>'
    + '<div class="card"><h2>Metode pencatatan</h2>'
    + '<p>Semua transaksi dicatat saat terjadi, bukan diingat-ingat akhir bulan. Kategori sengaja dibuat sembilan saja — cukup rinci untuk tahu ke mana uang pergi, cukup sederhana untuk diingat.</p>'
    + '<p>Tabungan dicatat sebagai pengeluaran ke kategori Tabungan di awal bulan, jadi uangnya “hilang” dari yang bisa dibelanjakan. Komisi atau penghasilan tambahan tidak masuk anggaran: langsung dialihkan ke dana darurat.</p>'
    + '<p>Anggaran bulan ini total ' + rupiah(17000000) + ' dari penghasilan ' + rupiah(FAMILY.monthlyIncome)
    + '; selisih ' + rupiah(1500000) + ' dibiarkan tidak dianggarkan sebagai ruang gerak.</p></div></section>'
    + '<section class="card"><h2>Lima tips hemat keluarga</h2><ul class="tips">'
    + '<li><strong>Belanja mingguan, bukan harian.</strong> Sekali ke pasar dengan daftar belanja menghemat ongkos dan godaan jajan.</li>'
    + '<li><strong>Masak bekal tiga hari sekali.</strong> Makan siang kantor keluarga Mahesa turun dari Rp 210.000 menjadi Rp 95.000 per kali sejak membawa bekal.</li>'
    + '<li><strong>Satu langganan hiburan saja.</strong> Streaming, gim, dan majalah yang jarang dibuka diputus tiap awal bulan.</li>'
    + '<li><strong>Bayar tagihan di tanggal gajian.</strong> Listrik, air, dan internet dibayar tanggal 1–10 supaya tidak menumpuk di akhir bulan.</li>'
    + '<li><strong>Rapat uang lima menit tiap Minggu.</strong> Ayah dan Ibu mengecek dasbor bersama anak-anak — Kirana (9) sudah mencatat uang jajannya sendiri.</li>'
    + '</ul></section>'
    + '<section class="card"><h2>Keluarga Mahesa</h2><ul class="list">'
    + FAMILY.members.map((m) => '<li><strong>' + m.role + ' · ' + esc(m.name) + '</strong> — ' + esc(m.job) + (m.income ? ' · ' + rupiah(m.income) + '/bulan' : m.age ? ' · ' + m.age + ' tahun' : '') + '</li>').join('')
    + '</ul><p class="muted">Penghasilan gabungan ' + rupiah(FAMILY.monthlyIncome) + ' per bulan. Data contoh bisa dikembalikan kapan saja dari tombol di bawah.</p>'
    + '<p><button class="btn danger" data-action="reset-data">Reset data contoh</button></p></section>';
}

export function missing() {
  return '<h1>Halaman tidak ditemukan</h1><p class="lead">Alamat yang Anda buka tidak ada di situs ini.</p><p><a class="btn" href="#/">Kembali ke dasbor</a></p>';
}
