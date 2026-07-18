/**
 * ========================================================
 * Expense Tracker App — main.js
 * ========================================================
 * Tulis seluruh kode JavaScript kamu di sini.
 */

// TODO [Basic] Buat variabel array untuk menyimpan semua data transaksi, contoh: let transactions = []
let transactions = [];
let editingId = null;

// TODO [Basic] Buat fungsi untuk menghasilkan ID unik secara otomatis, contoh: gunakan +new Date()
const generateId = () => +new Date();


/**
 * ========================================================
 * Kriteria 1: Memanipulasi DOM untuk Form dan Daftar Transaksi
 * ========================================================
 */
// TODO [Basic] Ambil elemen kontainer incomeList dan expenseList dari DOM
const incomeList = document.getElementById('incomeList');
const expenseList = document.getElementById('expenseList');
const transactionForm = document.getElementById('transactionForm');
const titleInput = document.getElementById('transactionFormTitleInput');
const amountInput = document.getElementById('transactionFormAmountInput');
const dateInput = document.getElementById('transactionFormDateInput');
const typeSelect = document.getElementById('transactionFormTypeSelect');

const balanceDisplay = document.querySelector('.tracker-summary__balance-amount');
const incomeDisplay = document.querySelector('.tracker-summary__stat-amount--income');
const expenseDisplay = document.querySelector('.tracker-summary__stat-amount--expense');

const searchForm = document.getElementById('searchTransactionForm');
const searchInput = document.getElementById('searchTransactionFormTitleInput');
const filterMonthInput = document.getElementById('filterMonthInput');

const themeToggle = document.getElementById('themeToggle');
const THEME_KEY = 'EXPENSE_TRACKER_THEME';

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggle) themeToggle.checked = true;
  } else {
    document.body.classList.remove('dark-mode');
    if (themeToggle) themeToggle.checked = false;
  }
}

if (themeToggle) {
  themeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
      document.body.classList.add('dark-mode');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem(THEME_KEY, 'light');
    }
  });
}

// Profile Logic
const NAME_KEY = 'EXPENSE_TRACKER_NAME';
const profileBtn = document.getElementById('profileBtn');
const profileNotification = document.getElementById('profileNotification');
const profileTooltip = document.getElementById('profileTooltip');
const profileModal = document.getElementById('profileModal');
const editProfileForm = document.getElementById('editProfileForm');
const profileNameInput = document.getElementById('profileNameInput');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');
const greetingNameDisplay = document.querySelector('.tracker-header__greeting-name');

function initProfile() {
  const savedName = localStorage.getItem(NAME_KEY);
  if (savedName) {
    if (greetingNameDisplay) greetingNameDisplay.textContent = savedName;
    if (profileNotification) profileNotification.style.display = 'none';
    if (profileTooltip) profileTooltip.style.display = 'none';
  } else {
    if (greetingNameDisplay) greetingNameDisplay.textContent = 'User';
    if (profileNotification) profileNotification.style.display = 'block';
    if (profileTooltip) {
      profileTooltip.style.display = 'block';
      profileTooltip.style.animation = 'bounce 2s infinite';
    }
  }
}

if (profileBtn) {
  profileBtn.addEventListener('click', () => {
    const savedName = localStorage.getItem(NAME_KEY);
    profileNameInput.value = savedName || '';
    profileModal.classList.add('show');
    if (profileTooltip) profileTooltip.style.display = 'none';
  });
}

if (cancelProfileBtn) {
  cancelProfileBtn.addEventListener('click', () => {
    profileModal.classList.remove('show');
    initProfile();
  });
}

if (editProfileForm) {
  editProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newName = profileNameInput.value.trim();
    if (newName) {
      localStorage.setItem(NAME_KEY, newName);
      initProfile();
      profileModal.classList.remove('show');
      showToast('Profile updated successfully!', 'success');
    } else {
      showToast('Name cannot be empty!', 'error');
    }
  });
}


/**
 * TODO [Basic]:
 * Buat fungsi untuk menampilkan (render) semua transaksi ke layar:
 *  - Kosongkan kontainer terlebih dahulu sebelum mengisi ulang
 *  - Gunakan perulangan, buat setiap elemen kartu dengan document.createElement()
 *  - Pastikan setiap elemen memiliki atribut data-testid yang sesuai (lihat panduan di rubrik)
 *  - Masukkan kartu ke kontainer yang tepat: income → incomeList, expense → expenseList
 */
function renderTransactions(data = transactions) {
  incomeList.innerHTML = '';
  expenseList.innerHTML = '';

  data.forEach(transaction => {
    const card = document.createElement('div');
    card.classList.add('tracker-transaction-item');
    card.setAttribute('data-testid', 'transactionItem');

    // Icon
    const icon = document.createElement('div');
    icon.classList.add('tracker-transaction-item__icon');
    icon.classList.add(transaction.type === 'income' ? 'tracker-transaction-item__icon--income' : 'tracker-transaction-item__icon--expense');
    icon.innerHTML = transaction.type === 'income' ? '<i class="fa-solid fa-arrow-trend-up"></i>' : '<i class="fa-solid fa-arrow-trend-down"></i>';

    // Detail
    const detail = document.createElement('div');
    detail.classList.add('tracker-transaction-item__detail');

    const title = document.createElement('h4');
    title.classList.add('tracker-transaction-item__title');
    title.setAttribute('data-testid', 'transactionItemTitle');
    title.textContent = transaction.title;

    const date = document.createElement('p');
    date.classList.add('tracker-transaction-item__date');
    date.setAttribute('data-testid', 'transactionItemDate');
    date.textContent = transaction.date;

    const typeText = document.createElement('p');
    typeText.classList.add('tracker-transaction-item__date');
    typeText.setAttribute('data-testid', 'transactionItemType');
    typeText.textContent = transaction.type === 'income' ? 'Type: Income' : 'Type: Expense';

    detail.append(title, date, typeText);

    // Right Side
    const right = document.createElement('div');
    right.classList.add('tracker-transaction-item__right');

    const amount = document.createElement('p');
    amount.classList.add('tracker-transaction-item__amount');
    amount.classList.add(transaction.type === 'income' ? 'tracker-transaction-item__amount--income' : 'tracker-transaction-item__amount--expense');
    amount.setAttribute('data-testid', 'transactionItemAmount');
    const prefix = transaction.type === 'income' ? '+' : '-';
    amount.textContent = `${prefix} Rp ${transaction.amount.toLocaleString('id-ID')}`;

    // Actions
    const actions = document.createElement('div');
    actions.classList.add('tracker-transaction-item__actions');

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('tracker-transaction-item__btn');
    deleteBtn.setAttribute('data-testid', 'transactionItemDeleteButton');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTransaction(transaction.id);

    const editBtn = document.createElement('button');
    editBtn.classList.add('tracker-transaction-item__btn');
    editBtn.setAttribute('data-testid', 'transactionItemEditButton');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editTransaction(transaction);

    const typeBtn = document.createElement('button');
    typeBtn.classList.add('tracker-transaction-item__btn');
    typeBtn.setAttribute('data-testid', 'transactionItemEditTypeButton');
    typeBtn.textContent = 'Change Type';
    typeBtn.onclick = () => changeTransactionType(transaction.id);

    actions.append(editBtn, typeBtn, deleteBtn);
    right.append(amount, actions);

    card.append(icon, detail, right);

    if (transaction.type === 'income') {
      incomeList.append(card);
    } else {
      expenseList.append(card);
    }
  });
}

// TODO [Basic] Tambahkan event listener 'submit' pada form, panggil e.preventDefault() di dalamnya
// TODO [Basic] Di dalam handler submit, ambil nilai input lalu tambahkan sebagai objek transaksi baru ke array
transactionForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;
  const type = typeSelect.value;

  if (!title) {
    showToast('Description cannot be empty!', 'error');
    return;
  }
  if (!amount || amount < 1) {
    showToast('Amount must be greater than 0!', 'error');
    return;
  }

  const submitBtn = transactionForm.querySelector('button[type="submit"]');
  const submitText = submitBtn.querySelector('.submit-text');
  const submitSpinner = submitBtn.querySelector('.submit-spinner');
  const submitCheck = submitBtn.querySelector('.submit-check');

  submitText.style.display = 'none';
  submitSpinner.style.display = 'inline-block';

  setTimeout(() => {
    const newTransaction = {
      id: generateId(),
      title,
      amount,
      date,
      type
    };
    transactions.push(newTransaction);

    submitSpinner.style.display = 'none';
    submitCheck.style.display = 'inline-block';

    setTimeout(() => {
      submitCheck.style.display = 'none';
      submitText.style.display = 'inline-block';
      
      transactionForm.reset();
      document.dispatchEvent(new Event('transaction:updated'));
      showToast('Transaction added successfully!', 'success');
    }, 1000);

  }, 500);
});

/**
 * TODO [Advanced]:
 * Setiap kali data transaksi berubah, perbarui Panel Dasbor:
 *  - Hitung total pemasukan, total pengeluaran, dan saldo (pemasukan - pengeluaran)
 *  - Tampilkan hasilnya ke elemen yang sesuai di HTML
 */
let incomeCountUp, expenseCountUp, balanceCountUp;

function updateDashboard(data = transactions) {
  const income = data
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = data
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  const countUpOptions = {
    duration: 2.5,
    separator: '.',
    decimal: ',',
    startVal: 0,
    useGrouping: true,
    prefix: 'Rp '
  };

  // Gunakan animasi countUp.js untuk income
  if (!incomeCountUp) {
    incomeCountUp = new countUp.CountUp(incomeDisplay, income, countUpOptions);
    if (!incomeCountUp.error) {
      incomeCountUp.start();
    } else {
      console.error(incomeCountUp.error);
      incomeDisplay.textContent = `Rp ${income.toLocaleString('id-ID')}`;
    }
  } else {
    incomeCountUp.update(income);
  }

  // Gunakan animasi countUp.js untuk expense
  if (!expenseCountUp) {
    expenseCountUp = new countUp.CountUp(expenseDisplay, expense, countUpOptions);
    if (!expenseCountUp.error) {
      expenseCountUp.start();
    } else {
      console.error(expenseCountUp.error);
      expenseDisplay.textContent = `Rp ${expense.toLocaleString('id-ID')}`;
    }
  } else {
    expenseCountUp.update(expense);
  }

  // Gunakan animasi countUp.js untuk balance
  if (!balanceCountUp) {
    balanceCountUp = new countUp.CountUp(balanceDisplay, balance, countUpOptions);
    if (!balanceCountUp.error) {
      balanceCountUp.start();
    } else {
      console.error(balanceCountUp.error);
      balanceDisplay.textContent = `Rp ${balance.toLocaleString('id-ID')}`;
    }
  } else {
    balanceCountUp.update(balance);
  }
}

/**
 * ========================================================
 * Kriteria 2: Mengelola Penyimpanan Data (Web Storage API)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Data transaksi disimpan ke localStorage menggunakan JSON.stringify(), dan dimuat kembali saat halaman dibuka menggunakan JSON.parse().
 *  - Tombol "Hapus" berfungsi: transaksi yang dihapus langsung hilang dari layar dan dari localStorage.
 */
const STORAGE_KEY = 'EXPENSE_TRACKER_DATA';

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function loadData() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  if (serializedData !== null) {
    transactions = JSON.parse(serializedData);
  } else {
    transactions = [];
  }
  document.dispatchEvent(new Event('transaction:updated'));
}

const confirmModal = document.getElementById('confirmModal');
const confirmModalTitle = document.getElementById('confirmModalTitle');
const confirmModalMessage = document.getElementById('confirmModalMessage');

function showConfirmModal(title, message, confirmText, type, onConfirm) {
  const confirmBtn = document.getElementById('confirmModalConfirm');
  const cancelBtn = document.getElementById('confirmModalCancel');
  const icon = document.querySelector('.confirm-modal-icon');
  
  confirmModalTitle.textContent = title;
  confirmModalMessage.textContent = message;
  
  // Setup styling based on type
  if (type === 'danger') {
    icon.className = 'confirm-modal-icon confirm-modal-icon--danger';
    icon.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
  } else {
    icon.className = 'confirm-modal-icon confirm-modal-icon--info';
    icon.innerHTML = '<i class="fa-solid fa-circle-question"></i>';
  }

  // Clone buttons to clear previous event listeners
  const newConfirmBtn = confirmBtn.cloneNode(true);
  newConfirmBtn.textContent = confirmText;
  if (type === 'danger') {
    newConfirmBtn.style.background = 'var(--color-expense)';
  } else {
    newConfirmBtn.style.background = 'var(--color-primary)';
  }
  confirmBtn.replaceWith(newConfirmBtn);
  
  const newCancelBtn = cancelBtn.cloneNode(true);
  cancelBtn.replaceWith(newCancelBtn);

  newConfirmBtn.addEventListener('click', () => {
    confirmModal.classList.remove('show');
    if (onConfirm) onConfirm();
  });
  
  newCancelBtn.addEventListener('click', () => {
    confirmModal.classList.remove('show');
  });

  confirmModal.classList.add('show');
}

// Close confirm modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === confirmModal) {
    confirmModal.classList.remove('show');
  }
});

function deleteTransaction(id) {
  showConfirmModal(
    "Delete Transaction",
    "Are you sure you want to delete this transaction? Deleted data cannot be recovered.",
    "Yes, Delete",
    "danger",
    () => {
      transactions = transactions.filter(t => t.id !== id);
      document.dispatchEvent(new Event('transaction:updated'));
      showToast('Transaction deleted successfully!', 'success');
    }
  );
}

/**
 * TODO [Skilled]:
 * Tombol "Edit" berfungsi: saat ditekan, formulir (#transactionForm) secara otomatis terisi dengan data transaksi yang dipilih.
 *  - Pengguna dapat mengubah data lalu menyimpan perubahan.
 *  - Formulir kembali ke mode "Tambah" setelah pembaruan selesai.
 */
const editModal = document.getElementById('editModal');
const editTransactionForm = document.getElementById('editTransactionForm');
const editTitleInput = document.getElementById('editTitleInput');
const editAmountInput = document.getElementById('editAmountInput');
const editDateInput = document.getElementById('editDateInput');
const editTypeSelect = document.getElementById('editTypeSelect');
const cancelEditBtn = document.getElementById('cancelEditBtn');

function editTransaction(transaction) {
  editTitleInput.value = transaction.title;
  editAmountInput.value = transaction.amount;
  editDateInput.value = transaction.date;
  editTypeSelect.value = transaction.type;
  editingId = transaction.id;

  editModal.classList.add('show');
}

if (cancelEditBtn) {
  cancelEditBtn.addEventListener('click', () => {
    editModal.classList.remove('show');
    editingId = null;
  });
}

if (editTransactionForm) {
  editTransactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    showConfirmModal(
      "Save Changes",
      "Are you sure you want to save these changes?",
      "Yes, Save",
      "info",
      () => {
        const title = editTitleInput.value.trim();
        const amount = Number(editAmountInput.value);
        const date = editDateInput.value;
        const type = editTypeSelect.value;

        if (!title) {
          showToast('Description cannot be empty!', 'error');
          return;
        }
        if (!amount || amount < 1) {
          showToast('Amount must be greater than 0!', 'error');
          return;
        }

        const index = transactions.findIndex(t => t.id === editingId);
        if (index !== -1) {
          transactions[index] = { ...transactions[index], title, amount, date, type };
          document.dispatchEvent(new Event('transaction:updated'));
          showToast('Transaction updated successfully!', 'success');
        }
        
        editModal.classList.remove('show');
        editingId = null;
      }
    );
  });
}

/**
 * TODO [Advanced]:
 * Gunakan Custom Event sebagai penghubung antara perubahan data dan pembaruan tampilan:
 *  - Kirim sinyal dengan document.dispatchEvent(new Event('transaction:updated')) setiap kali data berubah
 *  - Pasang satu listener untuk event tersebut yang memanggil fungsi render dan update dasbor
 */
function applyFilters() {
  const keyword = searchInput.value.toLowerCase().trim();
  const selectedMonth = filterMonthInput.value;

  let filtered = transactions;

  if (keyword) {
    filtered = filtered.filter(t => t.title.toLowerCase().includes(keyword));
  }

  if (selectedMonth) {
    filtered = filtered.filter(t => t.date.startsWith(selectedMonth));
  }

  renderTransactions(filtered);
  updateDashboard(filtered);
}

document.addEventListener('transaction:updated', () => {
  saveData();
  applyFilters();
});


/**
 * ========================================================
 * Kriteria 3: Fitur Interaktif (Pindah Kategori dan Pencarian)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Tambahkan tombol "Ubah Tipe" pada setiap kartu transaksi:
 *  - Saat diklik, ubah tipe transaksi: 'income' → 'expense' atau 'expense' → 'income'
 *  - Simpan perubahan ke localStorage dan perbarui tampilan
 */
function changeTransactionType(id) {
  showConfirmModal(
    "Change Transaction Type",
    "Are you sure you want to change the type of this transaction (Income ↔ Expense)?",
    "Yes, Change",
    "info",
    () => {
      const index = transactions.findIndex(t => t.id === id);
      if (index !== -1) {
        transactions[index].type = transactions[index].type === 'income' ? 'expense' : 'income';
        document.dispatchEvent(new Event('transaction:updated'));
        showToast('Transaction type changed!', 'info');
      }
    }
  );
}

/**
 * TODO [Skilled]:
 * Tambahkan event listener 'input' pada kolom pencarian:
 *  - Filter array transaksi berdasarkan kecocokan kata kunci dengan judul transaksi
 *  - Tampilkan hanya transaksi yang judulnya mengandung kata kunci tersebut
 */
searchInput.addEventListener('input', applyFilters);
filterMonthInput.addEventListener('change', applyFilters);

// Menghindari reload halaman jika user menekan enter di input search form
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
});


function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.classList.add('toast', `toast--${type}`);

  let iconClass = 'fa-solid fa-circle-check';
  if (type === 'error') iconClass = 'fa-solid fa-circle-exclamation';
  else if (type === 'info') iconClass = 'fa-solid fa-circle-info';

  toast.innerHTML = `<i class="${iconClass}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast--fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// Export CSV Feature
const exportBtn = document.getElementById('exportCsvBtn');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    if (transactions.length === 0) {
      showToast('No transactions to export!', 'error');
      return;
    }
    
    let csvContent = "data:text/csv;charset=utf-8,ID,Date,Description,Type,Amount\n";
    
    transactions.forEach(t => {
      const row = `${t.id},${t.date},"${t.title.replace(/"/g, '""')}",${t.type},${t.amount}`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions_report.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Export successful!', 'success');
  });
}

// Load data saat halaman pertama kali dibuka
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProfile();
  loadData();
});