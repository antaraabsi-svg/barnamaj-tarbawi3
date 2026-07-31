// ════════════════════════════════════════════════════════════════
//  12) تصدير كل رسم بياني كصورة PNG
// ════════════════════════════════════════════════════════════════
function injectChartDownloadButtons(){
  document.querySelectorAll('.chart-card').forEach(card=>{
    const title = card.querySelector('.chart-title');
    const body = card.querySelector('.chart-body');
    if(!title || !body || !body.id || title.querySelector('.chart-dl-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'chart-dl-btn';
    btn.type = 'button';
    btn.title = 'تحميل هذا الرسم كصورة PNG';
    btn.setAttribute('aria-label', 'تحميل الرسم البياني كصورة PNG');
    btn.textContent = '⬇️ PNG';
    btn.onclick = ()=>exportChartAsPNG(body.id);
    title.appendChild(btn);
  });
}
function exportChartAsPNG(containerId){
  const container = document.getElementById(containerId);
  const svg = container ? container.querySelector('svg') : null;
  if(!svg){ showToast('❌ لا يوجد رسم بياني بعد — اضغط "تحديث الإحصائيات" أولاً'); return; }
  const svgClone = svg.cloneNode(true);
  svgClone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : null;
  const w = vb ? vb.width : 500;
  const h = vb ? vb.height : 300;
  svgClone.setAttribute('width', w);
  svgClone.setAttribute('height', h);
  const scale = 2;
  const svgData = new XMLSerializer().serializeToString(svgClone);
  const svgBlob = new Blob([svgData], {type:'image/svg+xml;charset=utf-8'});
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = function(){
    const canvas = document.createElement('canvas');
    canvas.width = w*scale; canvas.height = h*scale;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob(function(blob){
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = containerId + '.png';
      a.click();
      showToast('⬇️ تم تحميل الرسم كصورة PNG');
    });
  };
  img.onerror = function(){ showToast('❌ تعذّر تحويل الرسم إلى صورة'); URL.revokeObjectURL(url); };
  img.src = url;
}
const _origRenderDashboardForPNG = renderDashboard;
window.renderDashboard = function(){
  _origRenderDashboardForPNG();
  injectChartDownloadButtons();
};

