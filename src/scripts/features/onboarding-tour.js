// ════════════════════════════════════════════════════════════════
//  15) جولة تعريفية تفاعلية (Onboarding Tour)
// ════════════════════════════════════════════════════════════════
const TOUR_STEPS = [
  { icon:'👋', text:'مرحبًا بك في محرر <strong>البرنامج التربوي</strong> لمؤسسة الشباب. هذه جولة سريعة من 6 خطوات تعرّفك على أهم الميزات.' },
  { icon:'🧭', text:'استخدم <strong>الشريط الجانبي</strong> للتنقل بين الأجزاء العشرة (من الإطار العام إلى التقييم). شريط تقدّم صغير بجانب كل عنوان يوضح نسبة اكتمال ذلك القسم.' },
  { icon:'🔍', text:'اضغط <strong>Ctrl+K</strong> أو زر "بحث سريع" للقفز مباشرة لأي حقل بالاسم، دون الحاجة للتنقل يدويًا بين الأقسام.' },
  { icon:'🗂', text:'احفظ برنامجك عبر "سجل البرامج المحفوظة"، صدّر نسخة احتياطية شاملة لكل برامجك، أو استخدم "قارن بالحالي" لمعرفة الفروقات بين نسخة محفوظة والنموذج الحالي.' },
  { icon:'📊', text:'اطّلع على <strong>لوحة الإحصائيات والتقارير</strong> (آخر خطوة في الشريط الجانبي) لمشاهدة مؤشر الجودة الإجمالي، التنبيهات الذكية، والرسوم البيانية المستخرجة تلقائيًا من بياناتك.' },
  { icon:'🔒', text:'بعد التوقيع النهائي، استخدم زر "قفل النموذج نهائيًا" لمنع أي تعديل عرضي على الوثيقة الموثَّقة. بالتوفيق! 🎉' },
];
let tourIdx = 0;
function startTour(){
  tourIdx = 0;
  renderTourStep();
  openModal('modal-tour');
}
function renderTourStep(){
  const step = TOUR_STEPS[tourIdx];
  document.getElementById('tour-step-badge').textContent = 'الخطوة ' + (tourIdx+1) + ' من ' + TOUR_STEPS.length;
  document.getElementById('tour-icon').textContent = step.icon;
  document.getElementById('tour-text').innerHTML = step.text;
  document.getElementById('tour-prev-btn').style.visibility = tourIdx===0 ? 'hidden' : 'visible';
  document.getElementById('tour-next-btn').textContent = tourIdx===TOUR_STEPS.length-1 ? '✅ إنهاء الجولة' : 'التالي ←';
}
function tourStep(dir){
  if(dir>0 && tourIdx===TOUR_STEPS.length-1){
    closeModal('modal-tour');
    _safeStorage.setItem('prog_tarbawi_tour_seen','1');
    return;
  }
  tourIdx = Math.max(0, Math.min(TOUR_STEPS.length-1, tourIdx+dir));
  renderTourStep();
}
function skipTour(){
  closeModal('modal-tour');
  _safeStorage.setItem('prog_tarbawi_tour_seen','1');
}

