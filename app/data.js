// Data awal Dompet Keluarga Mahesa: keluarga fiktif beranggotakan empat orang di Yogyakarta.
// Semua angka buatan tapi realistis dan konsisten antar halaman: pemasukan, transaksi tiga bulan
// terakhir (Sep–Nov 2026), anggaran per kategori, target tabungan, dan tagihan rutin.
// Perubahan pengguna disimpan di localStorage; data awal dipulihkan lewat "Reset data contoh".

export const FAMILY = {
  name: 'Keluarga Mahesa',
  city: 'Yogyakarta',
  members: [
    { role: 'Ayah', name: 'Budi Mahesa', income: 11000000, job: 'Staf administrasi' },
    { role: 'Ibu', name: 'Sari Mahesa', income: 7500000, job: 'Guru honorer' },
    { role: 'Anak', name: 'Kirana Mahesa', age: 9, job: 'Kelas 4 SD' },
    { role: 'Anak', name: 'Bima Mahesa', age: 6, job: 'Kelas 1 SD' },
  ],
  monthlyIncome: 18500000,
};

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', color: '#2e7d5b' },
  { id: 'makan', label: 'Makan & Minum', color: '#e9a13b' },
  { id: 'transport', label: 'Transportasi', color: '#4a90a4' },
  { id: 'tagihan', label: 'Tagihan Rumah', color: '#7a5c9e' },
  { id: 'pendidikan', label: 'Pendidikan Anak', color: '#c65d4a' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#5b8c5a' },
  { id: 'hiburan', label: 'Hiburan', color: '#d97b9f' },
  { id: 'tabungan', label: 'Tabungan', color: '#3f6d8e' },
  { id: 'lainnya', label: 'Lainnya', color: '#8a8a7a' },
];

export const MONTHS = ['2026-09', '2026-10', '2026-11'];
export const CURRENT_MONTH = '2026-11';
export const MONTH_LABELS = { '2026-09': 'September 2026', '2026-10': 'Oktober 2026', '2026-11': 'November 2026' };

// Anggaran bulan November 2026. Total Rp 17.000.000 dari penghasilan Rp 18.500.000,
// menyisakan Rp 1.500.000 sebagai ruang gerak bila ada kebutuhan mendadak.
export const BUDGETS = {
  belanja: 3500000,
  makan: 2000000,
  transport: 1500000,
  tagihan: 2200000,
  pendidikan: 2800000,
  kesehatan: 800000,
  hiburan: 700000,
  tabungan: 3000000,
  lainnya: 500000,
};

export const GOALS = [
  { id: 'g1', name: 'Dana Darurat', note: 'Cadangan 3 bulan pengeluaran keluarga', target: 30000000, saved: 18750000, due: 'Desember 2027' },
  { id: 'g2', name: 'Liburan Keluarga ke Yogyakarta', note: 'Liburan akhir tahun: kereta, penginapan, dan wisata', target: 12000000, saved: 7200000, due: 'Juni 2027' },
  { id: 'g3', name: 'Dana Pendidikan Anak', note: 'Biaya masuk SMP Kirana dan tabungan sekolah Bima', target: 50000000, saved: 22400000, due: 'Desember 2028' },
];

export const BILLS = [
  { id: 'b1', name: 'Listrik PLN (token)', amount: 300000, due: '2026-11-20', paid: true },
  { id: 'b2', name: 'Air PDAM', amount: 168000, due: '2026-11-15', paid: true },
  { id: 'b3', name: 'Internet rumah', amount: 350000, due: '2026-11-10', paid: true },
  { id: 'b4', name: 'Iuran RT & kebersihan', amount: 75000, due: '2026-11-05', paid: true },
  { id: 'b5', name: 'Asuransi kesehatan keluarga', amount: 620000, due: '2026-11-25', paid: false },
  { id: 'b6', name: 'Cicilan motor', amount: 1250000, due: '2026-11-27', paid: false },
  { id: 'b7', name: 'Langganan streaming', amount: 99000, due: '2026-11-28', paid: false },
  { id: 'b8', name: 'SPP anak bulan Desember', amount: 1400000, due: '2026-12-01', paid: false },
];

// Transaksi: { id, date, desc, cat, amount, type } — type "masuk" atau "keluar".
// Kategori "masuk" dipakai untuk pemasukan; pengeluaran memakai salah satu dari sembilan kategori.
export const SEED_TRANSACTIONS = [
  { id: 't001', date: '2026-09-01', desc: 'Gaji Ayah (Budi Mahesa)', cat: 'masuk', amount: 11000000, type: 'masuk' },
  { id: 't002', date: '2026-09-01', desc: 'Gaji Ibu (Sari Mahesa)', cat: 'masuk', amount: 7500000, type: 'masuk' },
  { id: 't003', date: '2026-09-02', desc: 'Belanja mingguan Pasar Minggu', cat: 'belanja', amount: 425000, type: 'keluar' },
  { id: 't004', date: '2026-09-03', desc: 'Bensin motor', cat: 'transport', amount: 60000, type: 'keluar' },
  { id: 't005', date: '2026-09-04', desc: 'Makan siang keluarga di warteg', cat: 'makan', amount: 85000, type: 'keluar' },
  { id: 't006', date: '2026-09-05', desc: 'Token listrik', cat: 'tagihan', amount: 300000, type: 'keluar' },
  { id: 't007', date: '2026-09-06', desc: 'SPP bulan September', cat: 'pendidikan', amount: 1400000, type: 'keluar' },
  { id: 't008', date: '2026-09-07', desc: 'Belanja bulanan supermarket', cat: 'belanja', amount: 1150000, type: 'keluar' },
  { id: 't009', date: '2026-09-08', desc: 'Ojek online ke kantor', cat: 'transport', amount: 45000, type: 'keluar' },
  { id: 't010', date: '2026-09-09', desc: 'Kopi & camilan', cat: 'makan', amount: 62000, type: 'keluar' },
  { id: 't011', date: '2026-09-10', desc: 'Internet rumah', cat: 'tagihan', amount: 350000, type: 'keluar' },
  { id: 't012', date: '2026-09-11', desc: 'Buku & alat tulis anak', cat: 'pendidikan', amount: 320000, type: 'keluar' },
  { id: 't013', date: '2026-09-12', desc: 'Belanja mingguan', cat: 'belanja', amount: 390000, type: 'keluar' },
  { id: 't014', date: '2026-09-13', desc: 'Nonton bioskop keluarga', cat: 'hiburan', amount: 240000, type: 'keluar' },
  { id: 't015', date: '2026-09-14', desc: 'Air PDAM', cat: 'tagihan', amount: 158000, type: 'keluar' },
  { id: 't016', date: '2026-09-15', desc: 'Vitamin & obat', cat: 'kesehatan', amount: 145000, type: 'keluar' },
  { id: 't017', date: '2026-09-15', desc: 'Komisi freelance desain', cat: 'masuk', amount: 850000, type: 'masuk' },
  { id: 't018', date: '2026-09-16', desc: 'Makan malam di luar', cat: 'makan', amount: 210000, type: 'keluar' },
  { id: 't019', date: '2026-09-17', desc: 'Servis motor', cat: 'transport', amount: 275000, type: 'keluar' },
  { id: 't020', date: '2026-09-18', desc: 'Belanja mingguan', cat: 'belanja', amount: 410000, type: 'keluar' },
  { id: 't021', date: '2026-09-19', desc: 'Les piano anak', cat: 'pendidikan', amount: 450000, type: 'keluar' },
  { id: 't022', date: '2026-09-20', desc: 'Iuran RT & kebersihan', cat: 'tagihan', amount: 75000, type: 'keluar' },
  { id: 't023', date: '2026-09-21', desc: 'Parkir & tol', cat: 'transport', amount: 120000, type: 'keluar' },
  { id: 't024', date: '2026-09-22', desc: 'Belanja mingguan', cat: 'belanja', amount: 380000, type: 'keluar' },
  { id: 't025', date: '2026-09-23', desc: 'Periksa gigi anak', cat: 'kesehatan', amount: 350000, type: 'keluar' },
  { id: 't026', date: '2026-09-24', desc: 'Beli mainan edukasi', cat: 'hiburan', amount: 180000, type: 'keluar' },
  { id: 't027', date: '2026-09-25', desc: 'Makan siang kantor', cat: 'makan', amount: 95000, type: 'keluar' },
  { id: 't028', date: '2026-09-26', desc: 'Belanja mingguan', cat: 'belanja', amount: 405000, type: 'keluar' },
  { id: 't029', date: '2026-09-27', desc: 'Langganan streaming', cat: 'hiburan', amount: 99000, type: 'keluar' },
  { id: 't030', date: '2026-09-28', desc: 'Cicilan motor', cat: 'tagihan', amount: 1250000, type: 'keluar' },
  { id: 't031', date: '2026-09-29', desc: 'Tabungan dana darurat', cat: 'tabungan', amount: 3000000, type: 'keluar' },
  { id: 't032', date: '2026-09-30', desc: 'Beli baju anak', cat: 'lainnya', amount: 260000, type: 'keluar' },
];

SEED_TRANSACTIONS.push(
  { id: 't033', date: '2026-10-01', desc: 'Gaji Ayah (Budi Mahesa)', cat: 'masuk', amount: 11000000, type: 'masuk' },
  { id: 't034', date: '2026-10-01', desc: 'Gaji Ibu (Sari Mahesa)', cat: 'masuk', amount: 7500000, type: 'masuk' },
  { id: 't035', date: '2026-10-02', desc: 'Belanja bulanan supermarket', cat: 'belanja', amount: 1220000, type: 'keluar' },
  { id: 't036', date: '2026-10-03', desc: 'SPP bulan Oktober', cat: 'pendidikan', amount: 1400000, type: 'keluar' },
  { id: 't037', date: '2026-10-03', desc: 'Bensin motor', cat: 'transport', amount: 60000, type: 'keluar' },
  { id: 't038', date: '2026-10-04', desc: 'Makan siang keluarga', cat: 'makan', amount: 110000, type: 'keluar' },
  { id: 't039', date: '2026-10-05', desc: 'Token listrik', cat: 'tagihan', amount: 300000, type: 'keluar' },
  { id: 't040', date: '2026-10-06', desc: 'Belanja mingguan', cat: 'belanja', amount: 430000, type: 'keluar' },
  { id: 't041', date: '2026-10-07', desc: 'Ojek online', cat: 'transport', amount: 52000, type: 'keluar' },
  { id: 't042', date: '2026-10-08', desc: 'Les piano anak', cat: 'pendidikan', amount: 450000, type: 'keluar' },
  { id: 't043', date: '2026-10-09', desc: 'Internet rumah', cat: 'tagihan', amount: 350000, type: 'keluar' },
  { id: 't044', date: '2026-10-10', desc: 'Belanja mingguan', cat: 'belanja', amount: 395000, type: 'keluar' },
  { id: 't045', date: '2026-10-11', desc: 'Beli sepatu sekolah anak', cat: 'pendidikan', amount: 385000, type: 'keluar' },
  { id: 't046', date: '2026-10-12', desc: 'Air PDAM', cat: 'tagihan', amount: 172000, type: 'keluar' },
  { id: 't047', date: '2026-10-13', desc: 'Makan malam di luar', cat: 'makan', amount: 235000, type: 'keluar' },
  { id: 't048', date: '2026-10-14', desc: 'Servis AC rumah', cat: 'tagihan', amount: 250000, type: 'keluar' },
  { id: 't049', date: '2026-10-15', desc: 'Belanja mingguan', cat: 'belanja', amount: 415000, type: 'keluar' },
  { id: 't050', date: '2026-10-16', desc: 'Periksa kesehatan ibu', cat: 'kesehatan', amount: 420000, type: 'keluar' },
  { id: 't051', date: '2026-10-17', desc: 'Komisi freelance desain', cat: 'masuk', amount: 1200000, type: 'masuk' },
  { id: 't052', date: '2026-10-18', desc: 'Parkir & tol', cat: 'transport', amount: 135000, type: 'keluar' },
  { id: 't053', date: '2026-10-19', desc: 'Belanja mingguan', cat: 'belanja', amount: 400000, type: 'keluar' },
  { id: 't054', date: '2026-10-20', desc: 'Iuran RT & kebersihan', cat: 'tagihan', amount: 75000, type: 'keluar' },
  { id: 't055', date: '2026-10-21', desc: 'Nonton bioskop', cat: 'hiburan', amount: 260000, type: 'keluar' },
  { id: 't056', date: '2026-10-22', desc: 'Kopi & camilan', cat: 'makan', amount: 78000, type: 'keluar' },
  { id: 't057', date: '2026-10-23', desc: 'Belanja mingguan', cat: 'belanja', amount: 388000, type: 'keluar' },
  { id: 't058', date: '2026-10-24', desc: 'Beli buku cerita anak', cat: 'hiburan', amount: 165000, type: 'keluar' },
  { id: 't059', date: '2026-10-25', desc: 'Langganan streaming', cat: 'hiburan', amount: 99000, type: 'keluar' },
  { id: 't060', date: '2026-10-26', desc: 'Cicilan motor', cat: 'tagihan', amount: 1250000, type: 'keluar' },
  { id: 't061', date: '2026-10-27', desc: 'Vitamin keluarga', cat: 'kesehatan', amount: 180000, type: 'keluar' },
  { id: 't062', date: '2026-10-28', desc: 'Makan siang kantor', cat: 'makan', amount: 88000, type: 'keluar' },
  { id: 't063', date: '2026-10-29', desc: 'Tabungan dana darurat', cat: 'tabungan', amount: 3000000, type: 'keluar' },
  { id: 't064', date: '2026-10-30', desc: 'Beli perlengkapan dapur', cat: 'lainnya', amount: 310000, type: 'keluar' },
  { id: 't065', date: '2026-10-31', desc: 'Belanja mingguan', cat: 'belanja', amount: 402000, type: 'keluar' },
);

SEED_TRANSACTIONS.push(
  { id: 't066', date: '2026-11-01', desc: 'Gaji Ayah (Budi Mahesa)', cat: 'masuk', amount: 11000000, type: 'masuk' },
  { id: 't067', date: '2026-11-01', desc: 'Gaji Ibu (Sari Mahesa)', cat: 'masuk', amount: 7500000, type: 'masuk' },
  { id: 't068', date: '2026-11-02', desc: 'Belanja bulanan supermarket', cat: 'belanja', amount: 1180000, type: 'keluar' },
  { id: 't069', date: '2026-11-02', desc: 'SPP bulan November', cat: 'pendidikan', amount: 1400000, type: 'keluar' },
  { id: 't070', date: '2026-11-03', desc: 'Bensin motor', cat: 'transport', amount: 60000, type: 'keluar' },
  { id: 't071', date: '2026-11-04', desc: 'Makan siang keluarga', cat: 'makan', amount: 95000, type: 'keluar' },
  { id: 't072', date: '2026-11-05', desc: 'Token listrik', cat: 'tagihan', amount: 300000, type: 'keluar' },
  { id: 't073', date: '2026-11-06', desc: 'Belanja mingguan', cat: 'belanja', amount: 440000, type: 'keluar' },
  { id: 't074', date: '2026-11-07', desc: 'Ojek online', cat: 'transport', amount: 48000, type: 'keluar' },
  { id: 't075', date: '2026-11-08', desc: 'Les piano anak', cat: 'pendidikan', amount: 450000, type: 'keluar' },
  { id: 't076', date: '2026-11-09', desc: 'Internet rumah', cat: 'tagihan', amount: 350000, type: 'keluar' },
  { id: 't077', date: '2026-11-10', desc: 'Belanja mingguan', cat: 'belanja', amount: 398000, type: 'keluar' },
  { id: 't078', date: '2026-11-11', desc: 'Beli seragam olahraga anak', cat: 'pendidikan', amount: 275000, type: 'keluar' },
  { id: 't079', date: '2026-11-12', desc: 'Air PDAM', cat: 'tagihan', amount: 168000, type: 'keluar' },
  { id: 't080', date: '2026-11-13', desc: 'Makan malam di luar', cat: 'makan', amount: 225000, type: 'keluar' },
  { id: 't081', date: '2026-11-14', desc: 'Periksa gigi anak', cat: 'kesehatan', amount: 320000, type: 'keluar' },
  { id: 't082', date: '2026-11-15', desc: 'Belanja mingguan', cat: 'belanja', amount: 412000, type: 'keluar' },
  { id: 't083', date: '2026-11-16', desc: 'Parkir & tol', cat: 'transport', amount: 118000, type: 'keluar' },
  { id: 't084', date: '2026-11-17', desc: 'Komisi freelance desain', cat: 'masuk', amount: 950000, type: 'masuk' },
  { id: 't085', date: '2026-11-18', desc: 'Belanja mingguan', cat: 'belanja', amount: 385000, type: 'keluar' },
  { id: 't086', date: '2026-11-19', desc: 'Nonton bioskop keluarga', cat: 'hiburan', amount: 250000, type: 'keluar' },
  { id: 't087', date: '2026-11-20', desc: 'Iuran RT & kebersihan', cat: 'tagihan', amount: 75000, type: 'keluar' },
  { id: 't088', date: '2026-11-21', desc: 'Kopi & camilan', cat: 'makan', amount: 70000, type: 'keluar' },
  { id: 't089', date: '2026-11-22', desc: 'Belanja mingguan', cat: 'belanja', amount: 405000, type: 'keluar' },
  { id: 't090', date: '2026-11-23', desc: 'Vitamin keluarga', cat: 'kesehatan', amount: 165000, type: 'keluar' },
  { id: 't091', date: '2026-11-24', desc: 'Langganan streaming', cat: 'hiburan', amount: 99000, type: 'keluar' },
  { id: 't092', date: '2026-11-25', desc: 'Cicilan motor', cat: 'tagihan', amount: 1250000, type: 'keluar' },
  { id: 't093', date: '2026-11-26', desc: 'Tabungan dana darurat', cat: 'tabungan', amount: 3000000, type: 'keluar' },
);

// ---- Penyimpanan dan hitungan ----

const STORAGE_KEY = 'dompet-mahesa-v1';

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...BUDGETS },
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau tidak tersedia: situs tetap jalan dengan data di memori.
  }
}

export function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export function rupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function rupiahShort(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: 'Lainnya', color: '#8a8a7a' };
}

export function monthOf(date) {
  return date.slice(0, 7);
}

export function monthTotals(state, month) {
  let masuk = 0;
  let keluar = 0;
  for (const t of state.transactions) {
    if (monthOf(t.date) !== month) continue;
    if (t.type === 'masuk') masuk += t.amount;
    else keluar += t.amount;
  }
  return { masuk, keluar, sisa: masuk - keluar };
}

export function spentByCategory(state, month) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (t.type !== 'keluar' || monthOf(t.date) !== month) continue;
    if (out[t.cat] === undefined) out[t.cat] = 0;
    out[t.cat] += t.amount;
  }
  return out;
}

export function formatDate(date) {
  const [y, m, d] = date.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d + ' ' + names[m - 1] + ' ' + y;
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
