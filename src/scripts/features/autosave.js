// ════════════════════════════════════════════════════════════════
//  4) حفظ تلقائي دوري (كل دقيقتين)
// ════════════════════════════════════════════════════════════════
const AUTOSAVE_KEY = 'prog_tarbawi_autosave_v1';
function autoSaveNow(){
  try{
    const snap = collectSnapshot();
    snap._name = '(حفظ تلقائي) ' + (snap._name||'');
    _safeStorage.setItem(AUTOSAVE_KEY, JSON.stringify(snap));
    const el = document.getElementById('autosave-indicator');
    if(el) el.textContent = '💾 آخر حفظ تلقائي: ' + new Date().toLocaleTimeString('ar-DZ',{hour:'2-digit',minute:'2-digit'}) + ' (اضغط للاسترجاع)';
  }catch(e){}
}
setInterval(autoSaveNow, 120000);
function restoreAutoSave(){
  try{
    const raw = _safeStorage.getItem(AUTOSAVE_KEY);
    if(!raw){ showToast('❌ لا يوجد حفظ تلقائي سابق بعد'); return; }
    if(!confirm('سيتم استرجاع آخر نسخة محفوظة تلقائياً، وسيُستبدل بها محتوى النموذج الحالي. متابعة؟')) return;
    restoreSnapshot(JSON.parse(raw));
    showToast('📂 تم استرجاع آخر حفظ تلقائي');
  }catch(e){ showToast('❌ تعذّر استرجاع الحفظ التلقائي'); }
}

