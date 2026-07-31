// ════════════════════════════════════════════════════════════════
//  10) وضع "قراءة فقط" / قفل بعد التوقيع النهائي
// ════════════════════════════════════════════════════════════════
let formLocked = false;
function applyLockUI(){
  document.body.classList.toggle('form-locked', formLocked);
  const btn = document.getElementById('btn-lock-toggle');
  if(btn) btn.textContent = formLocked ? '🔓 إلغاء القفل' : '🔒 قفل النموذج نهائيًا';
}
function toggleLock(){
  if(!formLocked){
    if(!confirm('هل أنت متأكد من قفل النموذج نهائيًا بعد المصادقة والتوقيع؟ لن تتمكن من تعديل أي حقل حتى تُلغي القفل لاحقاً.')) return;
    formLocked = true;
  } else {
    if(!confirm('سيتم إلغاء القفل والسماح بتعديل البيانات من جديد. هل تريد المتابعة؟')) return;
    formLocked = false;
  }
  _safeStorage.setItem('prog_tarbawi_locked', formLocked ? '1' : '0');
  applyLockUI();
  showToast(formLocked ? '🔒 تم قفل النموذج نهائيًا' : '🔓 تم إلغاء قفل النموذج');
  logAudit(formLocked ? '🔒 قفل النموذج' : '🔓 إلغاء القفل', dTxt('nom_inst'));
}

// ── Wire the "chart-goals" / alerts / season-comparison into the main render ──
const _origRenderDashboard = renderDashboard;
window.renderDashboard = function(){
  _origRenderDashboard();
  const s = computeDashboardStats();
  renderDashboardAlerts(s);
  renderSeasonComparison(s);
};

