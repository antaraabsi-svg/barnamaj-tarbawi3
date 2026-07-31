// ════════════════════════════════════════════════════════════════
//  13) مؤشر الجودة الإجمالي (Overall Quality Score /100)
// ════════════════════════════════════════════════════════════════
function computeQualityScore(s){
  const alerts = computeDashboardAlerts(s);
  const dangerCount = alerts.filter(a=>a.level==='danger').length;
  const warningCount = alerts.filter(a=>a.level==='warning').length;

  const eqScore = s.equipmentAdequacyPct;
  const budgetScore = s.totalDep > 0
    ? Math.max(0, Math.min(100, 100 - Math.abs(Math.min(0, s.balance))/s.totalDep*100))
    : (s.balance >= 0 ? 100 : 50);
  let staffScore = 50;
  if(s.totalEncadrants > 0 && s.totalExpected > 0){
    const ratio = s.totalExpected / s.totalEncadrants;
    staffScore = Math.max(0, Math.min(100, 100 - Math.abs(ratio-15)*3));
  }
  const goalScore = s.goalPct;
  const alertPenalty = dangerCount*20 + warningCount*8;
  const alertScore = Math.max(0, 100 - alertPenalty);

  const score = Math.max(0, Math.min(100, Math.round(
    eqScore*0.25 + budgetScore*0.25 + staffScore*0.2 + goalScore*0.2 + alertScore*0.1
  )));
  return { score, eqScore, budgetScore, staffScore, goalScore, alertScore };
}
function renderQualityScore(s){
  const el = document.getElementById('quality-score-card');
  if(!el) return;
  const q = computeQualityScore(s);
  const color = q.score>=70 ? '#1D9E75' : q.score>=45 ? '#BA7517' : '#D85A30';
  const label = q.score>=70 ? 'وضع جيد' : q.score>=45 ? 'يحتاج متابعة' : 'يحتاج تدخلاً عاجلاً';
  el.innerHTML = `
    ${gaugeChart(q.score, 'مؤشر الجودة', color)}
    <div class="quality-score-text">
      <div class="quality-score-title">🏆 مؤشر الجودة الإجمالي للبرنامج التربوي — ${label}</div>
      <div class="quality-score-desc">يُحسَب من: كفاية التجهيزات، التوازن المالي، نسبة التأطير، ونسبة تحقيق الأهداف، مع خصم نقاط عن كل تنبيه حرج.</div>
      <div class="quality-score-breakdown">
        <span class="qs-chip">🛠 التجهيزات: ${Math.round(q.eqScore)}%</span>
        <span class="qs-chip">💰 الميزانية: ${Math.round(q.budgetScore)}%</span>
        <span class="qs-chip">🧑‍🏫 التأطير: ${Math.round(q.staffScore)}%</span>
        <span class="qs-chip">🎯 الأهداف: ${Math.round(q.goalScore)}%</span>
      </div>
    </div>`;
}
const _origRenderDashboardForScore = renderDashboard;
window.renderDashboard = function(){
  _origRenderDashboardForScore();
  const s = computeDashboardStats();
  renderQualityScore(s);
};

