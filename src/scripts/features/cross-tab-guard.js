// ════════════════════════════════════════════════════════════════
//  2) حماية من تعارض العمل على تبويبين في نفس الوقت
// ════════════════════════════════════════════════════════════════
const CROSS_TAB_WATCHED_KEYS = ['prog_tarbawi_records_v1', 'prog_tarbawi_autosave_v1', 'prog_tarbawi_v3'];

window.addEventListener('storage', function(e){
  if (!e.key || !CROSS_TAB_WATCHED_KEYS.includes(e.key)) return;
  showCrossTabWarning();
});

function showCrossTabWarning(){
  if (document.getElementById('cross-tab-banner')) return; // تفادي التكرار
  const main = document.querySelector('.main');
  if (!main) return;
  const banner = document.createElement('div');
  banner.id = 'cross-tab-banner';
  banner.className = 'backup-reminder cross-tab-danger';
  banner.style.display = 'flex';
  banner.setAttribute('role', 'alert');
  banner.innerHTML =
    '<span>⚠️ تم تعديل البيانات المحفوظة من تبويب أو نافذة أخرى لهذا التطبيق — راجع بياناتك الحالية قبل المتابعة لتفادي فقدان أي تعديل، أو أعد تحميل الصفحة لجلب آخر نسخة.</span>' +
    '<button type="button" onclick="location.reload()">🔄 إعادة التحميل</button>' +
    '<button type="button" onclick="document.getElementById(\'cross-tab-banner\').remove()">✕</button>';
  main.insertBefore(banner, main.firstChild);
}
