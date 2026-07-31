// ════════════════════════════════════════════════════════════════
//  7) تصدير PDF مباشر (عبر نافذة طباعة المتصفح)
// ════════════════════════════════════════════════════════════════
function openHTMLInPrintWindow(html, failMsg){
  const w = window.open('', '_blank');
  if(!w){ showToast(failMsg || '❌ يرجى السماح بالنوافذ المنبثقة (Popups) لهذا الموقع لتصدير PDF'); return; }
  w.document.open();
  w.document.write(html);
  w.document.close();
  setTimeout(()=>{ try{ w.focus(); w.print(); }catch(err){} }, 600);
}
function exportPDF(){
  if(!validateBeforeExport()) return;
  const html = exportDoc(true);
  showToast('📕 يتم فتح نافذة الطباعة — اختر "حفظ كـ PDF" من الوجهة');
  openHTMLInPrintWindow(html);
}
function exportDashboardPDF(){
  const html = exportDashboardHTML(true);
  showToast('📕 يتم فتح نافذة الطباعة — اختر "حفظ كـ PDF" من الوجهة');
  openHTMLInPrintWindow(html);
}

