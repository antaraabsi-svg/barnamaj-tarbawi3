// ════════════════════════════════════════════════════════════════
//  14) رسم بياني زمني (Timeline) لرزنامة الأعياد والمناسبات
// ════════════════════════════════════════════════════════════════
function timelineChart(){
  const tbody = document.getElementById('tbody-fetes');
  if(!tbody || !tbody.rows.length) return '<div class="chart-empty">أضف مناسبات في جدول "الاحتفال بالأعياد الوطنية والدينية والعالمية" (الجزء الثالث) لعرض الرزنامة الزمنية.</div>';
  const events = Array.from(tbody.rows).map(row=>{
    const nameInp = row.cells[1] ? row.cells[1].querySelector('input,select') : null;
    const dateInp = row.cells[2] ? row.cells[2].querySelector('input,select') : null;
    return { name: nameInp ? nameInp.value.trim() : '', date: dateInp ? dateInp.value.trim() : '' };
  }).filter(e=>e.name || e.date);
  if(!events.length) return '<div class="chart-empty">أضف مناسبات في جدول الأعياد والمناسبات لعرض الرزنامة الزمنية.</div>';
  const width = Math.max(560, events.length*130);
  const y = 60, height = 110;
  let parts = [`<line x1="30" y1="${y}" x2="${width-30}" y2="${y}" stroke="#ddd" stroke-width="3"/>`];
  const gap = (width-60) / Math.max(1, events.length-1 || 1);
  events.forEach((ev,i)=>{
    const x = events.length===1 ? width/2 : 30 + i*gap;
    const color = DASH_PALETTE[i % DASH_PALETTE.length];
    const above = i%2===0;
    parts.push(`<circle cx="${x}" cy="${y}" r="7" fill="${color}"/>`);
    parts.push(`<line x1="${x}" y1="${y}" x2="${x}" y2="${above? y-26 : y+26}" stroke="${color}" stroke-width="2"/>`);
    parts.push(`<text x="${x}" y="${above? y-32 : y+42}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2c2c2a" font-family="Tajawal,sans-serif">${svgEscape(ev.name||'—')}</text>`);
    parts.push(`<text x="${x}" y="${above? y-18 : y+56}" text-anchor="middle" font-size="10" fill="#888" font-family="Tajawal,sans-serif">${svgEscape(ev.date||'—')}</text>`);
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" style="min-width:${width}px">${parts.join('')}</svg>`;
}
const _origRenderDashboardForTimeline = renderDashboard;
window.renderDashboard = function(){
  _origRenderDashboardForTimeline();
  const tlEl = document.getElementById('chart-timeline');
  if(tlEl) tlEl.innerHTML = timelineChart();
};

