// ════════════════════════════════════════════════════════════════
//  1) تحذير عند مغادرة الصفحة ببيانات غير محفوظة
// ════════════════════════════════════════════════════════════════
let hasUnsavedChanges = false;

function markUnsaved(){
  hasUnsavedChanges = true;
}
function markSaved(){
  hasUnsavedChanges = false;
}

// أي تعديل على أي حقل في النموذج (خارج نوافذ البحث/الإدارة) يُعتبر تغييرًا غير محفوظ
document.addEventListener('input', function(e){
  const el = e.target;
  if(!el || !el.matches) return;
  if(el.matches('input, select, textarea') && !el.closest('.modal-box')){
    markUnsaved();
  }
});

window.addEventListener('beforeunload', function(e){
  if(hasUnsavedChanges && !(typeof formLocked !== 'undefined' && formLocked)){
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
});

// كل عمليات الحفظ الفعلي تُصفّر علامة "غير محفوظ"
const _origQuickSaveForUnsaved = quickSave;
window.quickSave = function(){
  _origQuickSaveForUnsaved();
  markSaved();
};
const _origAutoSaveNowForUnsaved = autoSaveNow;
window.autoSaveNow = function(){
  _origAutoSaveNowForUnsaved();
  markSaved();
};
const _origRestoreSnapshotForUnsaved = restoreSnapshot;
window.restoreSnapshot = function(snap){
  _origRestoreSnapshotForUnsaved(snap);
  markSaved();
};
