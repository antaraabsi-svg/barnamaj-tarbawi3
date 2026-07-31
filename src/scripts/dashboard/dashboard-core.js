// ════════════════════════════════════════════════════════════════
//  ملحق — لوحة الإحصائيات والتقارير والمؤشرات (Dashboard Engine)
// ════════════════════════════════════════════════════════════════
const DASH_PALETTE = ['#1D9E75','#185FA5','#D85A30','#BA7517','#534AB7','#0f9b8e','#c2478a','#4a6fa5'];

// ── Data helpers ──
function dNum(id){ const el=document.getElementById(id); if(!el) return 0; const n=parseFloat(el.value); return isNaN(n)?0:n; }
function dTxt(id){ const el=document.getElementById(id); return el ? (el.value||'') : ''; }
function dRows(tbodyId){ const tb=document.getElementById(tbodyId); return tb ? tb.rows.length : 0; }
function dMoney(spanId){ const el=document.getElementById(spanId); if(!el) return 0; const n=parseFloat((el.textContent||'0').replace(/[^\d.-]/g,'')); return isNaN(n)?0:n; }

function dGroupSum(tbodyId, keyCol, valCol){
  const tbody=document.getElementById(tbodyId);
  const map={};
  if(!tbody) return map;
  Array.from(tbody.rows).forEach(row=>{
    const kEl = row.cells[keyCol] ? row.cells[keyCol].querySelector('input,select') : null;
    const vEl = row.cells[valCol] ? row.cells[valCol].querySelector('input,select') : null;
    const key = (kEl && kEl.value.trim()) ? kEl.value.trim() : 'غير مصنَّف';
    const val = vEl ? (parseFloat(vEl.value)||0) : 0;
    map[key] = (map[key]||0) + val;
  });
  return map;
}

function dSelectCounts(ids, buckets){
  const counts={}; buckets.forEach(b=>counts[b]=0);
  ids.forEach(id=>{
    const el=document.getElementById(id);
    if(!el) return;
    const v=el.value;
    if(counts.hasOwnProperty(v)) counts[v]++;
  });
  return counts;
}

// ── SVG chart builders (vanilla, no external library — works fully offline) ──
function svgEscape(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function hBarChart(data, opts){
  opts = opts||{};
  const width = opts.width || 480;
  const rowH = 26, gap = 12, topPad = 6;
  const validData = data.filter(d=>d.value>0);
  if(!validData.length) return '<div class="chart-empty">لا توجد بيانات مدخَلة بعد لعرض هذا الرسم.</div>';
  const max = Math.max(...data.map(d=>d.value), 1);
  const height = data.length*(rowH+gap)+topPad;
  const leftLabelW = opts.labelW || 150;
  const rightValW = 46;
  const chartW = width - leftLabelW - rightValW;
  let bars='';
  data.forEach((d,i)=>{
    const y = topPad + i*(rowH+gap);
    const w = Math.max(d.value>0?4:0, (d.value/max)*chartW);
    const barX = leftLabelW;
    bars += `
      <text x="${leftLabelW-8}" y="${y+rowH/2+4}" text-anchor="end" font-size="12" font-weight="700" fill="#2c2c2a" font-family="Tajawal,sans-serif">${svgEscape(d.label)}</text>
      <rect x="${barX}" y="${y}" width="${chartW}" height="${rowH}" rx="6" fill="#eeeee7"/>
      <rect x="${barX}" y="${y}" width="${w}" height="${rowH}" rx="6" fill="${d.color}"/>
      <text x="${barX+chartW+8}" y="${y+rowH/2+4}" text-anchor="start" font-size="12" font-weight="700" fill="${d.color}" font-family="Tajawal,sans-serif">${d.value.toLocaleString('fr-DZ')}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" style="max-width:100%">${bars}</svg>`;
}

function donutChart(data, opts){
  opts = opts||{};
  const size = opts.size || 170, thick = opts.thick || 26;
  const total = data.reduce((s,d)=>s+d.value,0);
  const r = (size-thick)/2, cx=size/2, cy=size/2, circ=2*Math.PI*r;
  if(total<=0){
    return `<div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eeeee7" stroke-width="${thick}"/>
        <text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="12" fill="#aaa" font-family="Tajawal,sans-serif">لا بيانات</text>
      </svg></div>`;
  }
  let offset=0, arcs='';
  data.forEach(d=>{
    if(d.value<=0) return;
    const frac = d.value/total;
    const dash = frac*circ;
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${thick}" stroke-dasharray="${dash} ${circ-dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += dash;
  });
  const svg = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
    ${arcs}
    <circle cx="${cx}" cy="${cy}" r="${r-thick/2-3}" fill="#fbfbf9"/>
    <text x="${cx}" y="${cy-3}" text-anchor="middle" font-size="19" font-weight="800" fill="#2c2c2a" font-family="Tajawal,sans-serif">${total.toLocaleString('fr-DZ')}</text>
    <text x="${cx}" y="${cy+15}" text-anchor="middle" font-size="9.5" fill="#888" font-family="Tajawal,sans-serif">المجموع</text>
  </svg>`;
  const legend = `<div class="chart-legend">${data.filter(d=>d.value>0).map(d=>{
    const pct = total>0 ? Math.round(d.value/total*100) : 0;
    return `<div class="chart-legend-item"><span class="chart-legend-swatch" style="background:${d.color}"></span>${svgEscape(d.label)}: <strong>${d.value.toLocaleString('fr-DZ')}</strong> (${pct}%)</div>`;
  }).join('')}</div>`;
  return `<div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><div>${svg}</div><div style="flex:1;min-width:140px">${legend}</div></div>`;
}

function gaugeChart(pct, label, color){
  pct = Math.max(0, Math.min(100, Math.round(pct)));
  const size=170, thick=26, r=(size-thick)/2, cx=size/2, cy=size/2, circ=2*Math.PI*r;
  const dash = pct/100*circ;
  return `<div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eeeee7" stroke-width="${thick}"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${thick}" stroke-dasharray="${dash} ${circ-dash}" stroke-dashoffset="0" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>
      <text x="${cx}" y="${cy-3}" text-anchor="middle" font-size="24" font-weight="800" fill="${color}" font-family="Tajawal,sans-serif">${pct}%</text>
      <text x="${cx}" y="${cy+16}" text-anchor="middle" font-size="9.5" fill="#888" font-family="Tajawal,sans-serif">${svgEscape(label)}</text>
    </svg>
  </div>`;
}

// ── Stat computation ──
function computeDashboardStats(){
  const s = {};

  // Staff (part 2 — الإمكانيات البشرية)
  s.staff = [
    {label:'الإطارات البيداغوجية', value:dNum('nb_ped_total'), color:DASH_PALETTE[0]},
    {label:'الأسلاك المشتركة', value:dNum('nb_comm_total'), color:DASH_PALETTE[1]},
    {label:'موظفو البلدية', value:dNum('nb_mun'), color:DASH_PALETTE[2]},
    {label:'المتعاقدون مع الجمعية', value:dNum('nb_conv_total'), color:DASH_PALETTE[3]},
  ];
  s.staffTotal = s.staff.reduce((a,b)=>a+b.value,0);

  // Budget
  s.totalDep = dMoney('total-dep');
  s.totalRec = dMoney('total-rec');
  s.balance = s.totalRec - s.totalDep;
  s.depByCategory = dGroupSum('tbody-depenses',1,4);
  s.depChart = Object.entries(s.depByCategory).map(([k,v],i)=>({label:k,value:v,color:DASH_PALETTE[i%DASH_PALETTE.length]})).sort((a,b)=>b.value-a.value).slice(0,8);

  // Gender
  s.genderF = dNum('clubs_f');
  s.genderM = dNum('clubs_m');

  // Activities count per axis (الجزء الثالث — الأنشطة الجديدة)
  s.activities = [
    {label:'الأنشطة الدائمة', value:dRows('tbody-perm'), color:DASH_PALETTE[0]},
    {label:'الأنشطة المؤقتة/الترفيهية', value:dRows('tbody-temp'), color:DASH_PALETTE[1]},
    {label:'الإعلام والاتصال', value:dRows('tbody-info'), color:DASH_PALETTE[2]},
    {label:'خلية الإصغاء', value:dRows('tbody-ecoute'), color:DASH_PALETTE[3]},
    {label:'الرحلات والتبادلات', value:dRows('tbody-voyages'), color:DASH_PALETTE[4]},
    {label:'الأنشطة الرياضية', value:dRows('tbody-sport'), color:DASH_PALETTE[5]},
    {label:'المسابقات والفعاليات', value:dRows('tbody-compet'), color:DASH_PALETTE[6]},
    {label:'الأعياد والمناسبات', value:dRows('tbody-fetes'), color:DASH_PALETTE[7]},
    {label:'الأنشطة الجمعوية (تعاقد)', value:dRows('tbody-conv'), color:DASH_PALETTE[0]},
    {label:'خدمات OHB', value:dRows('tbody-ohb'), color:DASH_PALETTE[1]},
  ];
  s.activitiesTotal = s.activities.reduce((a,b)=>a+b.value,0);

  // Equipment adequacy (3-state selects)
  const eqIds = ['eq_sci','eq_art','eq_sport','eq_psy','eq_vol','eq_form','eq_bur','eq_num','eq_acc'];
  const eqCounts = dSelectCounts(eqIds, ['موجودة وكافية','موجودة وغير كافية','غير موجودة']);
  s.equipment = [
    {label:'كافية', value:eqCounts['موجودة وكافية']||0, color:DASH_PALETTE[0]},
    {label:'غير كافية', value:eqCounts['موجودة وغير كافية']||0, color:DASH_PALETTE[3]},
    {label:'غير موجودة', value:eqCounts['غير موجودة']||0, color:DASH_PALETTE[2]},
  ];
  const eqAnswered = eqIds.filter(id=>dTxt(id)).length || eqIds.length;
  s.equipmentAdequacyPct = eqAnswered ? Math.round((eqCounts['موجودة وكافية']||0)/eqAnswered*100) : 0;

  // Associations
  s.assocConv = dRows('tbody-assoc-conv');
  s.assocLibre = dRows('tbody-assoc-libre');

  // Evaluation indicators (part 5)
  s.indicators = [
    {label:'المشاركون المتوقعون', value:dNum('ind_participants'), color:DASH_PALETTE[0]},
    {label:'الأنشطة الدائمة (مؤشر)', value:dNum('ind_activites_perm'), color:DASH_PALETTE[1]},
    {label:'الأنشطة المؤقتة (مؤشر)', value:dNum('ind_activites_temp'), color:DASH_PALETTE[2]},
    {label:'الشراكات الجمعوية', value:dNum('ind_partenariats'), color:DASH_PALETTE[3]},
    {label:'التظاهرات والمسابقات', value:dNum('ind_evenements'), color:DASH_PALETTE[4]},
    {label:'برامج التوعية', value:dNum('ind_sensibilisation'), color:DASH_PALETTE[5]},
    {label:'المشاريع الشبابية المدعومة', value:dNum('ind_projets'), color:DASH_PALETTE[6]},
    {label:'زوار الفعاليات المفتوحة', value:dNum('ind_visiteurs'), color:DASH_PALETTE[7]},
  ];

  // Goals achievement average (from comparison table, column index 5 = نسبة التحقق %)
  const compTbody = document.getElementById('tbody-comparaison');
  let goalPct = 0;
  if(compTbody && compTbody.rows.length){
    let sum=0, n=0;
    Array.from(compTbody.rows).forEach(row=>{
      const inp = row.cells[5] ? row.cells[5].querySelector('input') : null;
      if(inp && inp.value!==''){ sum += parseFloat(inp.value)||0; n++; }
    });
    goalPct = n ? Math.round(sum/n) : 0;
  }
  s.goalPct = goalPct;

  // Staff (encadrement ratio) & expected participants
  s.totalExpected = dNum('total_expected') || dNum('ind_participants') || dNum('total_membres_prev');
  s.totalEncadrants = dNum('total_encadrants') || s.staffTotal;
  s.ratioTxt = dTxt('ratio_encadrement') || '—';

  return s;
}

// ── Renderers ──
function renderKPICards(s){
  const cards = [
    {icon:'💰', v: s.totalDep.toLocaleString('fr-DZ')+' دج', l:'إجمالي النفقات التقديرية', c:'kpi-c2'},
    {icon:'📈', v: s.totalRec.toLocaleString('fr-DZ')+' دج', l:'إجمالي الإيرادات المقدَّرة', c:'kpi-c1'},
    {icon: s.balance>=0?'✅':'⚠️', v: (s.balance>=0?'+':'')+s.balance.toLocaleString('fr-DZ')+' دج', l:'الرصيد الصافي التقديري', c: s.balance>=0?'kpi-c1':'kpi-c2'},
    {icon:'🗓', v: s.activitiesTotal, l:'إجمالي الأنشطة المبرمجة', c:'kpi-c3'},
    {icon:'🧑‍🏫', v: s.staffTotal, l:'إجمالي الموارد البشرية', c:'kpi-c5'},
    {icon:'👥', v: s.totalExpected||0, l:'عدد المنخرطين المتوقع', c:'kpi-c6'},
    {icon:'⚖️', v: s.ratioTxt, l:'نسبة التأطير (مؤطر/منخرط)', c:'kpi-c4'},
    {icon:'🤝', v: s.assocConv+s.assocLibre, l:'الجمعيات الشريكة بالمؤسسة', c:'kpi-c7'},
  ];
  document.getElementById('kpi-grid').innerHTML = cards.map(c=>`
    <div class="kpi-card ${c.c}">
      <div class="kpi-icon">${c.icon}</div>
      <div class="kpi-value">${escHTML(c.v)}</div>
      <div class="kpi-label">${escHTML(c.l)}</div>
    </div>`).join('');
}

function renderDashboard(){
  if(!document.getElementById('kpi-grid')) return;
  const s = computeDashboardStats();

  renderKPICards(s);

  document.getElementById('chart-staff').innerHTML = hBarChart(s.staff, {labelW:150});
  document.getElementById('chart-budget-balance').innerHTML = donutChart([
    {label:'النفقات', value:s.totalDep, color:DASH_PALETTE[2]},
    {label:'الإيرادات', value:s.totalRec, color:DASH_PALETTE[0]},
  ]);
  document.getElementById('chart-budget-dep').innerHTML = s.depChart.length
    ? hBarChart(s.depChart, {labelW:150})
    : '<div class="chart-empty">أدخل بنود النفقات في الجزء الرابع لعرض هذا الرسم.</div>';
  document.getElementById('chart-gender').innerHTML = donutChart([
    {label:'ذكور', value:s.genderM, color:DASH_PALETTE[1]},
    {label:'إناث', value:s.genderF, color:DASH_PALETTE[6]},
  ]);

  document.getElementById('chart-activities').innerHTML = hBarChart(s.activities, {labelW:180, width:640});
  document.getElementById('chart-equipment').innerHTML = donutChart(s.equipment) + `<div style="text-align:center;margin-top:8px;font-size:11.5px;color:var(--muted)">مؤشر الكفاية العام: <strong style="color:${s.equipmentAdequacyPct>=60?'#1D9E75':s.equipmentAdequacyPct>=30?'#BA7517':'#D85A30'}">${s.equipmentAdequacyPct}%</strong></div>`;
  document.getElementById('chart-assoc').innerHTML = donutChart([
    {label:'متعاقدة مع الديوان', value:s.assocConv, color:DASH_PALETTE[0]},
    {label:'غير متعاقدة', value:s.assocLibre, color:DASH_PALETTE[4]},
  ]);

  document.getElementById('chart-indicators').innerHTML = hBarChart(s.indicators, {labelW:190, width:640});
  document.getElementById('chart-goals').innerHTML = gaugeChart(s.goalPct, 'نسبة تحقيق الأهداف', s.goalPct>=70?'#1D9E75':s.goalPct>=40?'#BA7517':'#D85A30');

  // Summary table
  const rows = [
    ['الإطار العام','المحاور التربوية المعتمدة', getChecked('mahwar').split(' — ').filter(x=>x!=='—').length, 'عدد المحاور المفعَّلة'],
    ['الإمكانيات البشرية','إجمالي الموارد البشرية', s.staffTotal, 'بيداغوجيون + مشتركون + بلدية + متعاقدون'],
    ['التجهيزات','مؤشر كفاية التجهيزات', s.equipmentAdequacyPct+'%', 'نسبة التجهيزات الموصوفة بأنها كافية'],
    ['مخطط العمل','إجمالي الأنشطة المبرمجة (الموسم الجديد)', s.activitiesTotal, 'مجموع كل جداول الأنشطة'],
    ['التنظيم البيداغوجي','منخرطو النوادي (ذكور/إناث)', s.genderM+' / '+s.genderF, 'المجموع: '+(s.genderM+s.genderF)],
    ['التنظيم البيداغوجي','نسبة التأطير', s.ratioTxt, 'مؤطر لكل عدد من المنخرطين'],
    ['الجمعيات','الجمعيات المتعاقدة', s.assocConv, 'مع ديوان مؤسسات الشباب'],
    ['الجمعيات','الجمعيات غير المتعاقدة', s.assocLibre, 'ناشطة بشكل حر بالمؤسسة'],
    ['الميزانية','إجمالي النفقات التقديرية', s.totalDep.toLocaleString('fr-DZ')+' دج', ''],
    ['الميزانية','إجمالي الإيرادات المقدَّرة', s.totalRec.toLocaleString('fr-DZ')+' دج', ''],
    ['الميزانية','الرصيد الصافي', s.balance.toLocaleString('fr-DZ')+' دج', s.balance>=0?'متوازن/فائض':'عجز تقديري'],
    ['التقييم','متوسط نسبة تحقيق الأهداف', s.goalPct+'%', 'من جدول مقارنة الأهداف بالنتائج'],
  ];
  document.getElementById('tbody-dashboard-summary').innerHTML = rows.map((r,i)=>`
    <tr><td>${i+1}</td><td>${svgEscape(r[0])}</td><td>${svgEscape(r[1])}</td><td style="font-weight:700">${svgEscape(String(r[2]))}</td><td style="color:#888;font-size:12px">${svgEscape(r[3])}</td></tr>
  `).join('');
}

// ── Print (isolated, uses same colors/charts already rendered on page) ──
function printDashboard(){
  renderDashboard();
  document.body.classList.add('print-dashboard');
  setTimeout(()=>{
    window.print();
    setTimeout(()=>document.body.classList.remove('print-dashboard'), 400);
  }, 80);
}

// ── Export standalone statistics report as a downloadable HTML file ──
function exportDashboardHTML(silent){
  renderDashboard();
  const s = computeDashboardStats();
  const inst = dTxt('nom_inst') || 'مؤسسة الشباب';
  const saison = dTxt('saison') || '';
  const kpiHTML = document.getElementById('kpi-grid').innerHTML;
  const summaryHTML = document.getElementById('table-dashboard-summary').outerHTML;
  const alertsHTML = document.getElementById('dash-alerts').innerHTML;
  const verifyCode = genVerificationCode();

  const doc = `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8">
<title>التقرير الإحصائي — ${inst} — ${saison}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Tajawal',sans-serif;direction:rtl;background:#f4f3ef;color:#2c2c2a;padding:1.5rem}
.print-btn{position:fixed;top:1rem;left:1rem;background:#534AB7;color:#fff;border:none;border-radius:10px;padding:10px 22px;font-family:'Tajawal',sans-serif;font-size:14px;font-weight:700;cursor:pointer;z-index:99;box-shadow:0 2px 10px rgba(0,0,0,.2)}
@page{size:A4;margin:1.6cm 1.4cm 2.1cm}
@media print{.print-btn{display:none}body{background:#fff;padding:.5rem}.doc-footer{position:fixed;bottom:0;left:0;right:0;text-align:center;font-size:9px;color:#999;padding:5px 0;border-top:0.5px solid #eee;background:#fff}}
.doc-footer{display:none}
@media print{.doc-footer{display:block}}
.cover{background:linear-gradient(135deg,#534AB7,#37307d);border-radius:16px;padding:2rem;color:#fff;margin-bottom:1.25rem}
.cover h1{font-size:22px;font-weight:800;margin-bottom:.4rem}
.cover p{font-size:13px;opacity:.85}
.kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:1.5rem}
.kpi-card{border-radius:14px;padding:1rem 1.1rem;color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.kpi-icon{font-size:20px;margin-bottom:6px}.kpi-value{font-size:20px;font-weight:800}.kpi-label{font-size:11px;opacity:.9;margin-top:4px}
.kpi-c1{background:linear-gradient(135deg,#1D9E75,#085041)}.kpi-c2{background:linear-gradient(135deg,#D85A30,#8c3a1c)}
.kpi-c3{background:linear-gradient(135deg,#185FA5,#0C447C)}.kpi-c4{background:linear-gradient(135deg,#BA7517,#7d4e0d)}
.kpi-c5{background:linear-gradient(135deg,#534AB7,#37307d)}.kpi-c6{background:linear-gradient(135deg,#0f9b8e,#0a685f)}
.kpi-c7{background:linear-gradient(135deg,#c2478a,#832f5c)}.kpi-c8{background:linear-gradient(135deg,#4a6fa5,#2f4970)}
.dash-alerts{display:flex;flex-direction:column;gap:8px;margin-bottom:1.5rem}
.alert-item{border-radius:10px;padding:.7rem 1rem;font-size:13px;line-height:1.6;display:flex;gap:8px}
.alert-danger{background:#FEF2F2;color:#991B1B;border-right:4px solid #EF4444}
.alert-warning{background:#FAEEDA;color:#633806;border-right:4px solid #BA7517}
.alert-ok{background:#E1F5EE;color:#085041;border-right:4px solid #1D9E75}
table{width:100%;border-collapse:collapse;font-size:13px;background:#fff;border-radius:10px;overflow:hidden}
th{background:#EEEDFE;color:#3C3489;padding:8px 10px;text-align:right;border:0.5px solid #ddd}
td{padding:7px 10px;border:0.5px solid #e5e5e0}
tr:nth-child(even) td{background:#fafaf8}
h2{font-size:15px;margin:1.25rem 0 .6rem;color:#3C3489}
@media(max-width:700px){.kpi-grid{grid-template-columns:1fr 1fr}}
</style></head><body>
<button class="print-btn" onclick="window.print()">🖨 طباعة / حفظ PDF</button>
<div class="cover">
  <h1>📊 التقرير الإحصائي — البرنامج التربوي لمؤسسة الشباب</h1>
  <p>${inst} — الموسم النشطوي: ${saison} — تاريخ التوليد: ${new Date().toLocaleDateString('ar-DZ')}</p>
  <p style="font-size:10.5px;opacity:.8;margin-top:6px">🔑 رمز التحقق: ${verifyCode}</p>
</div>
<div class="dash-alerts">${alertsHTML}</div>
<div class="kpi-grid">${kpiHTML}</div>
<h2>جدول ملخص شامل للمؤشرات والإحصائيات</h2>
${summaryHTML}
<div class="doc-footer">${inst} — التقرير الإحصائي — صدر بتاريخ ${new Date().toLocaleDateString('ar-DZ')}</div>
</body></html>`;

  window._lastDashboardDocHTML = doc;
  if (silent) return doc;

  const blob = new Blob([doc], {type:'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'التقرير_الإحصائي_' + (inst||'مؤسسة').replace(/[\/:*?"<>|]/g,'_') + '_' + (saison||'') + '.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('📤 تم تصدير التقرير الإحصائي بنجاح!');
  return doc;
}

// Recompute dashboard whenever a saved/imported record is loaded, so the
// statistics always reflect the currently displayed data (retrieval support).
const _origRestoreSnapshot = restoreSnapshot;
window.restoreSnapshot = function(snap){
  _origRestoreSnapshot(snap);
  formLocked = !!(snap && snap._locked);
  applyLockUI();
  if(document.getElementById('kpi-grid')) renderDashboard();
  updateAllSectionProgress();
};

