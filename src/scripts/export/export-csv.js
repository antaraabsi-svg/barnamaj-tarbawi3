// ════════════════════════════════════════════════════════════════
//  4) تصدير جدول فردي كملف CSV (يفتح مباشرة في Excel)
// ════════════════════════════════════════════════════════════════
function exportTableCSV(tbodyId, headers, filename){
  const tbody = document.getElementById(tbodyId);
  if(!tbody || !tbody.rows.length){
    showToast('❌ لا توجد بيانات في هذا الجدول لتصديرها بعد');
    return;
  }
  const rows = [headers];
  Array.from(tbody.rows).forEach(row=>{
    const rowData = [];
    Array.from(row.cells).forEach((cell, ci)=>{
      if(ci < row.cells.length - 1){ // تجاهل عمود زر الحذف الأخير
        const inp = cell.querySelector('input,select,textarea');
        const val = inp ? inp.value : cell.textContent.trim();
        rowData.push(val || '');
      }
    });
    rows.push(rowData);
  });
  const csvEscape = (v) => {
    const s = String(v).replace(/"/g,'""');
    return /[",\n]/.test(s) ? `"${s}"` : s;
  };
  const csv = '\uFEFF' + rows.map(r=>r.map(csvEscape).join(',')).join('\r\n'); // BOM لدعم العربية في Excel
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = (filename || tbodyId) + '.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast('⬇️ تم تصدير الجدول بصيغة CSV (يفتح مباشرة في Excel)');
  if(typeof logAudit === 'function') logAudit('⬇️ تصدير جدول CSV', filename || tbodyId);
}
