// ── Initialization ──
document.addEventListener('DOMContentLoaded', function(){
  injectSectionProgressBars();
  updateAllSectionProgress();
  buildFieldIndex();
  checkBackupReminder();
  const autosaveEl = document.getElementById('autosave-indicator');
  if(autosaveEl) autosaveEl.addEventListener('click', restoreAutoSave);
  if(_safeStorage.getItem('prog_tarbawi_locked') === '1'){
    formLocked = true;
    applyLockUI();
  }

  // ── 4/5) إمكانية الوصول: أدوار ARIA وتسميات ووصف للعناصر التفاعلية ──
  document.querySelectorAll('.modal-overlay').forEach(ov=>{
    const box = ov.querySelector('.modal-box');
    if(box){ box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); }
    const heading = ov.querySelector('.modal-head h3');
    if(heading && box){ heading.id = heading.id || ('modal-title-' + ov.id); box.setAttribute('aria-labelledby', heading.id); }
  });
  document.querySelectorAll('.modal-close').forEach(b=>{ if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','إغلاق النافذة'); });
  document.querySelectorAll('.btn-del').forEach(b=>{ if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','حذف هذا الصف'); });
  document.querySelectorAll('.ai-close').forEach(b=>{ if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','إغلاق المساعد الذكي'); });
  const aiToggleBtn = document.getElementById('ai-toggle');
  if(aiToggleBtn) aiToggleBtn.setAttribute('aria-label','فتح المساعد الذكي');
  const dashAlertsEl = document.getElementById('dash-alerts');
  if(dashAlertsEl){ dashAlertsEl.setAttribute('role','status'); dashAlertsEl.setAttribute('aria-live','polite'); }
  document.querySelectorAll('.sidebar-steps').forEach(nav=>nav.setAttribute('role','navigation'));
  document.querySelectorAll('.section').forEach(sec=>sec.setAttribute('role','region'));

  // ── 15) تشغيل الجولة التعريفية تلقائيًا عند أول زيارة فقط ──
  if(!_safeStorage.getItem('prog_tarbawi_tour_seen')){
    setTimeout(()=>{ if(typeof startTour === 'function') startTour(); }, 900);
  }
});



window.onload = () => {
  loadLocal();
  calcTotal();
  if (typeof renderDashboard === 'function') renderDashboard();
  // Load saved API key if panel is visible
  const savedKey = getApiKey();
  if (savedKey) {
    // Pre-update status bar when panel opens
    const bar = document.getElementById('api-key-bar');
    const status = document.getElementById('api-key-status');
    const aiStatus = document.getElementById('ai-status');
    if (bar) bar.className = 'api-key-bar connected';
    if (status) status.textContent = '✅ محفوظ';
    if (aiStatus) aiStatus.textContent = '● متصل ويعمل';
  }
};
