// ════════════════════════════════════════════════════════════════
//  2) مؤشرات تنبيه ذكية في لوحة الإحصائيات
// ════════════════════════════════════════════════════════════════
function computeDashboardAlerts(s){
  const alerts = [];
  if(s.balance < 0){
    alerts.push({level:'danger', icon:'💸', text:'عجز في الميزانية التقديرية: النفقات تفوق الإيرادات بمقدار ' + Math.abs(s.balance).toLocaleString('fr-DZ') + ' دج. راجع الجزء الرابع (الميزانية).'});
  }
  if(s.equipmentAdequacyPct < 40){
    alerts.push({level:'warning', icon:'🛠', text:'مؤشر كفاية التجهيزات منخفض (' + s.equipmentAdequacyPct + '%) — يُستحسن مراجعة طلبيات التجهيزات في المحور الثالث من الجزء الثاني.'});
  }
  if(dTxt('ljn_exist')==='موجودة' && dTxt('ljn_active')==='غير فعّالة'){
    alerts.push({level:'warning', icon:'👥', text:'اللجنة البيداغوجية موجودة لكنها غير فعّالة — يُستحسن معالجة أسباب عدم التفعيل.'});
  }
  if(dTxt('cel_exist')==='موجودة' && dTxt('cel_act')==='غير مفعَّلة'){
    alerts.push({level:'warning', icon:'🩺', text:'خلية الإصغاء ووقاية صحة الشباب موجودة لكن الأيام التحسيسية غير مفعَّلة.'});
  }
  if(dTxt('pij_exist')==='موجودة' && (dTxt('pij_act1')==='غير مفعَّل' || dTxt('pij_act3')==='غير مفعَّل')){
    alerts.push({level:'warning', icon:'📡', text:'نقطة إعلام الشباب (PIJ) موجودة لكن بعض خلاياها غير مفعَّلة (تنظيم التظاهرات أو الترويج).'});
  }
  if(s.activitiesTotal === 0){
    alerts.push({level:'warning', icon:'🗓', text:'لم تُدرَج بعد أي أنشطة للموسم الجديد في الجزء الثالث.'});
  }
  if(!alerts.length){
    alerts.push({level:'ok', icon:'✅', text:'الوضع العام جيد — لا توجد تنبيهات حرجة حالياً بناءً على المعطيات المدخلة.'});
  }
  return alerts;
}
function renderDashboardAlerts(s){
  const el = document.getElementById('dash-alerts');
  if(!el) return;
  const alerts = computeDashboardAlerts(s);
  el.innerHTML = alerts.map(a=>`<div class="alert-item alert-${a.level}"><span class="alert-icon">${a.icon}</span><span>${svgEscape(a.text)}</span></div>`).join('');
}

