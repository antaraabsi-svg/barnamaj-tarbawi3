// ─── NAVIGATION ───
let currentStep = 0;
const TOTAL = 11;

function goStep(n) {
  document.getElementById('sec-' + currentStep).classList.remove('active');
  document.getElementById('sec-' + n).classList.add('active');
  document.querySelectorAll('.step-btn').forEach((b, i) => {
    b.classList.toggle('active', i === n);
    if (i === n) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current');
    if (i < n) b.classList.add('done'); else b.classList.remove('done');
  });
  document.getElementById('progress').style.width = ((n + 1) / TOTAL * 100) + '%';
  currentStep = n;
  window.scrollTo(0, 0);
  closeMobileMenu();
}

// ─── MOBILE DRAWER MENU ───
function toggleMobileMenu() {
  const sidebar = document.getElementById('main-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  if (!sidebar) return;
  const opening = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', opening);
  if (backdrop) backdrop.classList.toggle('open', opening);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
  document.body.style.overflow = opening ? 'hidden' : '';
}
function closeMobileMenu() {
  const sidebar = document.getElementById('main-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  if (!sidebar) return;
  sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeMobileMenu();
});
window.addEventListener('resize', function() {
  if (window.innerWidth > 820) closeMobileMenu();
});

// ─── CHECKBOX TOGGLE ───
function toggleCheck(el) {
  el.closest('.radio-item').classList.toggle('checked', el.checked);
}
document.querySelectorAll('.radio-item input[type=checkbox]').forEach(cb => {
  if (cb.checked) cb.closest('.radio-item').classList.add('checked');
});

