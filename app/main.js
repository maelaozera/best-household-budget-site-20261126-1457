// Dompet Keluarga Mahesa: router hash, state, dan pengendali halaman.
// Halaman-halamannya ada di views.js, datanya di data.js, grafiknya di charts.js.
// Semua perubahan pengguna disimpan ke localStorage lewat data.js, jadi dasbor,
// grafik, dan anggaran selalu dihitung dari data yang sama.
//
//   #/            dasbor
//   #/transaksi   daftar & tambah transaksi
//   #/anggaran    anggaran per kategori
//   #/laporan     laporan bulanan
//   #/tujuan      target tabungan
//   #/tagihan     tagihan rutin
//   #/kalkulator  kalkulator 50/30/20
//   #/tentang     cara memakai situs
//
// window.__shotReady bernilai false saat halaman dirender dan true begitu selesai,
// supaya skrip tangkapan layar tahu kapan halaman siap dipotret.

import { CATEGORIES, CURRENT_MONTH, MONTHS, MONTH_LABELS, loadState, saveState, resetState, monthTotals, rupiah, spentByCategory } from './data.js';
import { budgetPage, billsPage, calculatorPage, dashboard, goalsPage, missing, reportPage, transactionsPage, aboutPage } from './views.js';
import { drawBarChart, drawDonut, drawGroupedBars, drawLineChart } from './charts.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');
let state = loadState();
let txFilter = { q: '', cat: 'semua', sort: 'date-desc' };

const TITLES = {
  '/': 'Dompet Keluarga Mahesa',
  '/transaksi': 'Transaksi | Dompet Keluarga Mahesa',
  '/anggaran': 'Anggaran | Dompet Keluarga Mahesa',
  '/laporan': 'Laporan | Dompet Keluarga Mahesa',
  '/tujuan': 'Tujuan Tabungan | Dompet Keluarga Mahesa',
  '/tagihan': 'Tagihan | Dompet Keluarga Mahesa',
  '/kalkulator': 'Kalkulator 50/30/20 | Dompet Keluarga Mahesa',
  '/tentang': 'Tentang | Dompet Keluarga Mahesa',
};

function route() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  return path.split('?')[0];
}

function drawCharts(path) {
  if (path === '/') {
    const flow = document.getElementById('chart-flow');
    if (flow) {
      const labels = MONTHS.map((m) => MONTH_LABELS[m].replace(' 2026', ''));
      const masuk = MONTHS.map((m) => monthTotals(state, m).masuk);
      const keluar = MONTHS.map((m) => monthTotals(state, m).keluar);
      drawLineChart(flow, labels, masuk, keluar, 'Pemasukan', 'Pengeluaran');
    }
    const donut = document.getElementById('chart-donut');
    if (donut) {
      const spent = spentByCategory(state, CURRENT_MONTH);
      const slices = CATEGORIES.map((c) => ({ label: c.label, value: spent[c.id] || 0, color: c.color })).filter((s) => s.value > 0);
      drawDonut(donut, slices);
    }
  }
  if (path === '/laporan') {
    const monthly = document.getElementById('chart-monthly');
    if (monthly) {
      const labels = MONTHS.map((m) => MONTH_LABELS[m].replace(' 2026', ''));
      const values = MONTHS.map((m) => monthTotals(state, m).keluar);
      drawBarChart(monthly, labels, values, '#c65d4a');
    }
    const compare = document.getElementById('chart-compare');
    if (compare) {
      const spent = spentByCategory(state, CURRENT_MONTH);
      const top = CATEGORIES.slice().sort((a, b) => (spent[b.id] || 0) - (spent[a.id] || 0)).slice(0, 6);
      const labels = top.map((c) => c.label.replace(' & ', ' & ').split(' ')[0]);
      const planned = top.map((c) => state.budgets[c.id] || 0);
      const actual = top.map((c) => spent[c.id] || 0);
      drawGroupedBars(compare, labels, planned, actual, '#c9c2b2', '#2e7d5b');
    }
  }
}

function render() {
  window.__shotReady = false;
  const path = route();
  document.title = TITLES[path] || 'Dompet Keluarga Mahesa';
  const pages = {
    '/': () => dashboard(state),
    '/transaksi': () => transactionsPage(state, txFilter),
    '/anggaran': () => budgetPage(state),
    '/laporan': () => reportPage(state),
    '/tujuan': () => goalsPage(state),
    '/tagihan': () => billsPage(state),
    '/kalkulator': () => calculatorPage(state),
    '/tentang': () => aboutPage(),
  };
  const page = pages[path];
  app.innerHTML = page ? page() : missing();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  });
  drawCharts(path);
  wirePage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerender() {
  saveState(state);
  render();
}

function nextId(prefix) {
  return prefix + Date.now().toString(36);
}

function bindForm(form, onSubmit) {
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    onSubmit(new FormData(form));
    rerender();
  });
}

function wirePage(path) {
  const txForm = document.getElementById('form-transaction');
  bindForm(txForm, (data) => {
    state.transactions.push({
      id: nextId('u'),
      date: String(data.get('date') || CURRENT_MONTH + '-26'),
      desc: String(data.get('desc') || '').trim(),
      cat: String(data.get('cat') || 'lainnya'),
      amount: Math.max(0, Number(data.get('amount') || 0)),
      type: String(data.get('type') || 'keluar'),
    });
  });

  const goalForm = document.getElementById('form-goal');
  bindForm(goalForm, (data) => {
    state.goals.push({
      id: nextId('g'),
      name: String(data.get('name') || '').trim(),
      note: String(data.get('note') || '').trim(),
      target: Math.max(0, Number(data.get('target') || 0)),
      saved: 0,
      due: String(data.get('due') || '').trim(),
    });
  });

  const billForm = document.getElementById('form-bill');
  bindForm(billForm, (data) => {
    state.bills.push({
      id: nextId('b'),
      name: String(data.get('name') || '').trim(),
      amount: Math.max(0, Number(data.get('amount') || 0)),
      due: String(data.get('due') || CURRENT_MONTH + '-28'),
      paid: false,
    });
  });

  document.querySelectorAll('.budget-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const cat = form.getAttribute('data-cat');
      const value = Math.max(0, Number(new FormData(form).get('limit') || 0));
      state.budgets[cat] = value;
      rerender();
    });
  });

  document.querySelectorAll('.add-funds').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const goal = state.goals.find((g) => g.id === form.getAttribute('data-goal'));
      if (goal) goal.saved += Math.max(0, Number(new FormData(form).get('amount') || 0));
      rerender();
    });
  });

  const qInput = document.getElementById('filter-q');
  if (qInput) {
    qInput.addEventListener('input', () => {
      const pos = qInput.selectionStart || 0;
      txFilter.q = qInput.value;
      render();
      const fresh = document.getElementById('filter-q');
      if (fresh) {
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      }
    });
  }
  const catSelect = document.getElementById('filter-cat');
  if (catSelect) catSelect.addEventListener('change', () => { txFilter.cat = catSelect.value; render(); });
  const sortSelect = document.getElementById('filter-sort');
  if (sortSelect) sortSelect.addEventListener('change', () => { txFilter.sort = sortSelect.value; render(); });

  const calcInput = document.getElementById('calc-income');
  if (calcInput) {
    calcInput.addEventListener('input', () => {
      const income = Math.max(0, Number(calcInput.value || 0));
      const set = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = rupiah(value);
      };
      set('calc-need', Math.round(income * 0.5));
      set('calc-want', Math.round(income * 0.3));
      set('calc-save', Math.round(income * 0.2));
    });
  }
}

app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.getAttribute('data-action');
  const id = target.getAttribute('data-id');
  if (action === 'delete-transaction') {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    rerender();
  } else if (action === 'pay-bill') {
    const bill = state.bills.find((b) => b.id === id);
    if (bill) bill.paid = true;
    rerender();
  } else if (action === 'reset-data') {
    if (window.confirm('Kembalikan semua data ke contoh awal? Perubahan Anda akan hilang.')) {
      state = resetState();
      txFilter = { q: '', cat: 'semua', sort: 'date-desc' };
      rerender();
    }
  }
});

const navToggle = document.getElementById('nav-toggle');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) nav.classList.remove('open');
  });
}

window.addEventListener('hashchange', () => {
  render();
});

render();
