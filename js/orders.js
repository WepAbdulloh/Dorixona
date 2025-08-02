// QIDIRUVNI ISHLATISH
const searchInput = document.querySelector('.search-input');
const tableRows = document.querySelectorAll('.orders-table tbody tr');

searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();

  tableRows.forEach(row => {
    const username = row.children[1].textContent.toLowerCase();
    if (username.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
});

// STATUSNI O'ZGARTIRISH (Tasdiqlash / Bekor qilish)
tableRows.forEach(row => {
  const confirmBtn = row.querySelector('.confirm');
  const cancelBtn = row.querySelector('.cancel');
  const statusBadge = row.querySelector('.badge');

  confirmBtn.addEventListener('click', () => {
    statusBadge.textContent = 'Tasdiqlandi';
    statusBadge.className = 'badge confirmed';
  });

  cancelBtn.addEventListener('click', () => {
    statusBadge.textContent = 'Bekor qilindi';
    statusBadge.className = 'badge cancelled';
  });
});
