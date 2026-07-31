// ════════════════════════════════════════════════════════════════
//  5) مقارنة الموسم الحالي بالسابق
// ════════════════════════════════════════════════════════════════
function groupedHBarChart(data, width){
  width = width || 640;
  const rowH=20, rowGap=4, groupGap=26, topPad=4;
  const leftLabelW=170, rightValW=90;
  const chartW = width - leftLabelW - rightValW;
  const max = Math.max(1, ...data.flatMap(d=>[d.prev,d.cur]));
  let parts = [], y = topPad;
  data.forEach(d=>{
    const groupTop = y;
    const wPrev = d.prev>0 ? Math.max(3,(d.prev/max)*chartW) : 0;
    parts.push(`<rect x="${leftLabelW}" y="${y}" width="${chartW}" height="${rowH}" rx="5" fill="#f1f0ea"/>`);
    parts.push(`<rect x="${leftLabelW}" y="${y}" width="${wPrev}" height="${rowH}" rx="5" fill="#BA7517"/>`);
    parts.push(`<text x="${leftLabelW+chartW+8}" y="${y+rowH/2+4}" font-size="11" font-weight="700" fill="#BA7517" font-family="Tajawal,sans-serif">${d.prev.toLocaleString('fr-DZ')} (سابق)</text>`);
    y += rowH+rowGap;
    const wCur = d.cur>0 ? Math.max(3,(d.cur/max)*chartW) : 0;
    parts.push(`<rect x="${leftLabelW}" y="${y}" width="${chartW}" height="${rowH}" rx="5" fill="#f1f0ea"/>`);
    parts.push(`<rect x="${leftLabelW}" y="${y}" width="${wCur}" height="${rowH}" rx="5" fill="#1D9E75"/>`);
    const trend = d.prev>0 ? Math.round((d.cur-d.prev)/d.prev*100) : (d.cur>0?100:0);
    const trendColor = trend>0?'#1D9E75':trend<0?'#D85A30':'#888';
    const trendIcon = trend>0?'▲':trend<0?'▼':'—';
    parts.push(`<text x="${leftLabelW+chartW+8}" y="${y+rowH/2+4}" font-size="11" font-weight="700" fill="#1D9E75" font-family="Tajawal,sans-serif">${d.cur.toLocaleString('fr-DZ')} (حالي) <tspan fill="${trendColor}">${trendIcon}${Math.abs(trend)}%</tspan></text>`);
    const midY = groupTop + rowH + rowGap/2 + 4;
    parts.push(`<text x="${leftLabelW-10}" y="${midY}" text-anchor="end" font-size="12.5" font-weight="800" fill="#2c2c2a" font-family="Tajawal,sans-serif">${svgEscape(d.cat)}</text>`);
    y += rowH + groupGap;
  });
  const height = y;
  const legend = `<div class="chart-legend">
    <div class="chart-legend-item"><span class="chart-legend-swatch" style="background:#BA7517"></span>الموسم السابق</div>
    <div class="chart-legend-item"><span class="chart-legend-swatch" style="background:#1D9E75"></span>الموسم الحالي (المتوقع)</div>
  </div>`;
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}">${parts.join('')}</svg>${legend}`;
}
function renderSeasonComparison(s){
  const el = document.getElementById('chart-season-compare');
  if(!el) return;
  const data = [
    {cat:'عدد المنخرطين', prev: dNum('total_membres_prev'), cur: s.totalExpected},
    {cat:'عدد الأنشطة المبرمجة', prev: dRows('tbody-bilan-perm')+dRows('tbody-bilan-temp'), cur: s.activitiesTotal},
  ];
  const hasData = data.some(d=>d.prev>0 || d.cur>0);
  el.innerHTML = hasData ? groupedHBarChart(data) : '<div class="chart-empty">أدخل بيانات حصيلة الموسم السابق (الجزء الثالث) وأنشطة الموسم الجديد لعرض هذه المقارنة.</div>';
}

