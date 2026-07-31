// ─── LOCAL STORAGE ───
function saveLocal() {
  const data = {};
  document.querySelectorAll('input,select,textarea').forEach(el => {
    if (el.id) data[el.id] = el.type === 'checkbox' ? el.checked : el.value;
  });
  _safeStorage.setItem('prog_tarbawi_v3', JSON.stringify(data));
  showToast('✅ تم الحفظ المؤقت في المتصفح');
}

function loadLocal() {
  const raw = _safeStorage.getItem('prog_tarbawi_v3');
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    Object.entries(data).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) { if (el.type === 'checkbox') el.checked = val; else el.value = val; }
    });
    calcTotal();
    showToast('📂 تم استرجاع البيانات المحفوظة');
  } catch(e) {}
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

