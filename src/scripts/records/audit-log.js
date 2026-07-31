// ════════════════════════════════════════════════════════════════
//  3) سجل تتبّع النشاط (Audit Trail)
// ════════════════════════════════════════════════════════════════
const AUDIT_KEY = 'prog_tarbawi_auditlog_v1';
function logAudit(action, detail){
  try{
    const log = JSON.parse(_safeStorage.getItem(AUDIT_KEY) || '[]');
    log.unshift({ t: new Date().toLocaleString('ar-DZ'), action, detail: detail||'' });
    if(log.length > 100) log.length = 100;
    _safeStorage.setItem(AUDIT_KEY, JSON.stringify(log));
  }catch(e){}
}
function openAuditLog(){
  const log = JSON.parse(_safeStorage.getItem(AUDIT_KEY) || '[]');
  const el = document.getElementById('audit-list-container');
  el.innerHTML = log.length ? log.map(l=>`
    <div class="rec-item" style="cursor:default">
      <div class="rec-item-info">
        <div class="rec-item-name">${escHTML(l.action)}</div>
        <div class="rec-item-meta">🕒 ${escHTML(l.t)}${l.detail ? ' — ' + escHTML(l.detail) : ''}</div>
      </div>
    </div>`).join('')
    : '<div class="empty-state"><div class="es-icon">📭</div><p>لا يوجد نشاط مسجَّل بعد.</p></div>';
  openModal('modal-audit');
}
function clearAuditLog(){
  if(!confirm('هل تريد مسح سجل النشاط بالكامل؟')) return;
  _safeStorage.setItem(AUDIT_KEY, '[]');
  openAuditLog();
  showToast('🗑 تم مسح سجل النشاط');
}
// Hook logging into the key existing actions (non-invasive wrapping)
const _origQuickSaveForAudit = quickSave;
window.quickSave = function(){ _origQuickSaveForAudit(); logAudit('💾 حفظ يدوي', dTxt('nom_inst')); };
const _origLoadRecordForAudit = loadRecord;
window.loadRecord = function(idx){ _origLoadRecordForAudit(idx); logAudit('📂 تحميل برنامج محفوظ'); };
const _origDoImportForAudit = doImport;
window.doImport = function(){ const wasArr = Array.isArray(_importData); _origDoImportForAudit(); logAudit(wasArr ? '📥 استيراد نسخة احتياطية شاملة' : '📥 استيراد ملف JSON'); };

