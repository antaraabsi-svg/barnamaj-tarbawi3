// ════════════════════════════════════════════════════════════════
//  9) مقارنة نسختين (Diff Viewer) — يقارن برنامجاً محفوظاً بالنموذج الحالي
// ════════════════════════════════════════════════════════════════
function compareRecordWithCurrent(idx){
  const records = getAllRecords();
  const rec = records[idx];
  if(!rec) return;
  if(!FIELD_INDEX.length) buildFieldIndex();
  const labelMap = {};
  FIELD_INDEX.forEach(f=>{ labelMap[f.id] = f.label; });
  const current = collectSnapshot();
  const diffs = [];
  const skipKeys = new Set(['_id','_name','_savedAt','_tables','_checks','_locked']);
  const allKeys = new Set([...Object.keys(rec), ...Object.keys(current)]);
  allKeys.forEach(key=>{
    if(skipKeys.has(key)) return;
    const oldVal = (rec[key]!==undefined && rec[key]!==null) ? String(rec[key]) : '';
    const newVal = (current[key]!==undefined && current[key]!==null) ? String(current[key]) : '';
    if(oldVal !== newVal){
      diffs.push({ label: labelMap[key] || key, oldVal, newVal });
    }
  });
  if(rec._tables && current._tables){
    const tableNames = {
      'tbody-perm':'الأنشطة الدائمة','tbody-temp':'الأنشطة المؤقتة','tbody-bida':'الإطارات البيداغوجية',
      'tbody-depenses':'بنود النفقات','tbody-recettes':'بنود الإيرادات','tbody-assoc-conv':'الجمعيات المتعاقدة',
      'tbody-assoc-libre':'الجمعيات غير المتعاقدة','tbody-comparaison':'مقارنة الأهداف'
    };
    Object.keys(current._tables).forEach(tid=>{
      const oldRows = (rec._tables[tid]||[]).length;
      const newRows = (current._tables[tid]||[]).length;
      if(oldRows !== newRows){
        diffs.push({ label:'عدد صفوف — ' + (tableNames[tid]||tid), oldVal:String(oldRows), newVal:String(newRows) });
      }
    });
  }
  const container = document.getElementById('diff-list-container');
  if(!diffs.length){
    container.innerHTML = '<div class="empty-state"><div class="es-icon">✅</div><p>لا توجد فروقات — البرنامج المحفوظ مطابق تمامًا للنموذج الحالي.</p></div>';
  } else {
    container.innerHTML = '<div class="diff-head-row"><span>الحقل</span><span>القيمة المحفوظة (سابقة)</span><span>القيمة الحالية</span></div>' +
      diffs.map(d=>`<div class="diff-row"><span class="diff-label">${escHTML(d.label)}</span><span class="diff-old">${escHTML(d.oldVal||'(فارغ)')}</span><span class="diff-new">${escHTML(d.newVal||'(فارغ)')}</span></div>`).join('');
  }
  const titleEl = document.querySelector('#modal-diff .modal-head h3');
  if(titleEl) titleEl.textContent = '🔍 مقارنة: "' + (rec._name||'بدون اسم') + '" ↔ الحالي (' + diffs.length + ' فرق)';
  openModal('modal-diff');
}

