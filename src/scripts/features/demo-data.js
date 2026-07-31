// ════════════════════════════════════════════════════════════════
//  16) تعبئة ببيانات تجريبية (Demo Data) — للتدريب فقط
// ════════════════════════════════════════════════════════════════
function fillDemoData(){
  if(!confirm('سيتم تعبئة النموذج ببيانات تجريبية توضيحية للتدريب. سيُستبدل أي محتوى حالي غير محفوظ في الحقول المعنية. هل تريد المتابعة؟')) return;
  const demo = {
    saison: '2025-2026', date_start: '2025-09-01',
    objectif_general: 'تعزيز الدور التربوي لمؤسسة الشباب من خلال أنشطة متنوعة تُكرّس القيم وتُنمّي المهارات وتُعزّز روح المبادرة والانتماء الوطني لدى الشباب.',
    obj_long1: 'رفع عدد المنخرطين النشطين بنسبة 30% مقارنة بالموسم السابق.',
    obj_long2: 'تنويع عروض الأنشطة البيداغوجية وإطلاق ثلاثة نوادٍ جديدة خلال الموسم.',
    obj_long3: 'تعزيز شراكات المؤسسة مع الجمعيات المحلية والمؤسسات التربوية.',
    obj_short1: 'تنظيم يوم مفتوح لتعريف الشباب بخدمات المؤسسة خلال شهر سبتمبر.',
    obj_short2: 'انطلاق جميع النوادي الدائمة المبرمجة وفق الجدول الزمني خلال الثلاثي الأول.',
    obj_short3: 'إنجاز حملة توعوية حول آفة المخدرات بالتنسيق مع الجهات الصحية المحلية.',
    type_institution: 'دار الشباب', nom_inst: 'دار الشباب — نموذج تجريبي للتدريب',
    tel_inst: '025 00 00 00', commune: 'البليدة', daira: 'البليدة',
    adresse: 'حي تجريبي، البليدة', email_inst: 'demo@odej.dz',
    surface_totale: 1200, surface_batie: 600, nb_salles: 8, nb_bureaux: 3, nb_lits: 0,
    dir_nom: 'أحمد بن علي (اسم تجريبي)', dir_grade: 'مستشار للشباب', dir_tel: '0550 00 00 00',
    nb_ped_total: 6, nb_ped_djs: 2, nb_ped_odej: 4, nb_comm_total: 3,
    nb_mun: 2, nb_mun_anim: 1, nb_mun_autres: 1, nb_conv_total: 4, nb_conv_anim: 3, nb_conv_autres: 1,
    total_membres_prev: 320, total_expected: 420, total_encadrants: 15,
    clubs_f: 180, clubs_m: 200,
    ind_participants: 420, ind_activites_perm: 12, ind_activites_temp: 8, ind_partenariats: 5,
    ind_evenements: 4, ind_sensibilisation: 6, ind_projets: 3, ind_visiteurs: 900, ind_presence: '78%',
    difficultes: 'محدودية الموارد المالية المخصصة للأنشطة مقارنة بحجم الطلب المتزايد، ونقص في بعض الإطارات البيداغوجية المتخصصة.',
    recommandations: 'رفع الاعتمادات المالية المخصصة للأنشطة، تعزيز برامج التكوين المستمر للمنشطين، وتطوير منصة رقمية للتواصل مع الشباب.',
    lieu_sign: 'البليدة', date_sign: '2025-09-05',
  };
  Object.entries(demo).forEach(([id,val])=>{
    const el = document.getElementById(id);
    if(el){ el.value = val; el.dispatchEvent(new Event('input')); }
  });
  calcTotal();
  if(typeof calcRatioEnc === 'function') calcRatioEnc();
  updateAllSectionProgress();
  if(document.getElementById('kpi-grid')) renderDashboard();
  showToast('🧪 تم تعبئة بيانات تجريبية للتوضيح والتدريب');
  logAudit('🧪 تعبئة بيانات تجريبية (Demo)');
}

