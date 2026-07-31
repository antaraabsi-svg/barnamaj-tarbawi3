// ════════════════════════════════════════════════════════════════
//  1) التحقق من صحة الإدخال (Validation)
// ════════════════════════════════════════════════════════════════
const REQUIRED_FIELDS = [
  {id:'nom_inst', label:'اسم المؤسسة', step:1},
  {id:'saison', label:'سنة الموسم النشطوي', step:0},
  {id:'type_institution', label:'نوع المؤسسة', step:1},
  {id:'commune', label:'البلدية', step:1},
  {id:'dir_nom', label:'اسم مدير المؤسسة', step:2},
];

function fieldWrapper(el){ return el ? (el.closest('.field') || el.closest('.form-group')) : null; }

function markFieldValidity(el){
  const wrap = fieldWrapper(el);
  if(wrap) wrap.classList.toggle('field-invalid', !el.value.trim());
}

function validateBeforeExport(){
  const missing = [];
  REQUIRED_FIELDS.forEach(f=>{
    const el = document.getElementById(f.id);
    const val = el ? el.value.trim() : '';
    if(el) markFieldValidity(el);
    if(!val) missing.push(f);
  });
  if(missing.length){
    const stepOfFirst = missing[0].step;
    goStep(stepOfFirst);
    setTimeout(()=>{
      const first = document.getElementById(missing[0].id);
      if(first){ first.scrollIntoView({behavior:'smooth', block:'center'}); first.focus(); }
    }, 150);
    alert('⚠️ لا يمكن توليد الوثيقة الرسمية قبل ملء الحقول الإلزامية التالية:\n\n' + missing.map(f=>'• '+f.label).join('\n'));
    showToast('❌ يوجد حقول إلزامية فارغة');
    return false;
  }
  return true;
}

// Live-validation feedback while typing
REQUIRED_FIELDS.forEach(f=>{
  const el = document.getElementById(f.id);
  if(!el) return;
  el.addEventListener('blur', ()=>markFieldValidity(el));
  el.addEventListener('input', ()=>markFieldValidity(el));
});

// Guard the official export functions with validation (skipped when called silently for PDF)
const _origExportDocForValidation = exportDoc;
window.exportDoc = function(silent){
  if(!silent && !validateBeforeExport()) return;
  return _origExportDocForValidation(silent);
};
const _origExportWordForValidation = exportWord;
window.exportWord = function(){
  if(!validateBeforeExport()) return;
  return _origExportWordForValidation();
};

// Soft (non-blocking) date-logic and capacity hints
function checkDateLogic(){
  const start = dTxt('date_start'), sign = dTxt('date_sign');
  if(start && sign && new Date(sign) < new Date(start)){
    showToast('⚠️ تاريخ التحرير أقدم من تاريخ انطلاق البرنامج — تحقق من التواريخ');
  }
  const enreg = dTxt('date_enreg'), inaug = dTxt('date_inauguration');
  if(enreg && inaug && new Date(inaug) < new Date(enreg)){
    showToast('⚠️ تاريخ التدشين أقدم من تاريخ التسجيل — تحقق من التواريخ');
  }
}
['date_start','date_sign','date_enreg','date_inauguration'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener('change', checkDateLogic);
});
function checkCapacityHint(){
  const expected = dNum('total_expected') || dNum('ind_participants');
  const salles = dNum('nb_salles');
  if(expected>0 && salles>0 && expected > salles*25){
    showToast('⚠️ عدد المنخرطين المتوقع (' + expected + ') قد يتجاوز الطاقة الاستيعابية التقديرية لعدد القاعات (' + salles + ')');
  }
}
['total_expected','ind_participants','nb_salles'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener('change', checkCapacityHint);
});

// ════════════════════════════════════════════════════════════════
//  2) تحقق أعمق: البريد الإلكتروني، الهاتف، النسب المئوية، الأرقام السالبة
// ════════════════════════════════════════════════════════════════

// ── البريد الإلكتروني ──
const EMAIL_FIELDS = ['email_inst','dir_email','vak_email','del_email'];
function validateEmailField(el){
  const wrap = fieldWrapper(el);
  const val = el.value.trim();
  if(!val){ if(wrap) wrap.classList.remove('field-invalid'); return; }
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  if(wrap) wrap.classList.toggle('field-invalid', !ok);
  if(!ok) showToast('⚠️ صيغة البريد الإلكتروني تبدو غير صحيحة');
}
EMAIL_FIELDS.forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener('blur', ()=>validateEmailField(el));
});

// ── أرقام الهاتف ──
const PHONE_FIELDS = ['tel_inst','dir_tel','vak_tel','del_tel'];
function validatePhoneField(el){
  const wrap = fieldWrapper(el);
  const val = el.value.trim();
  if(!val){ if(wrap) wrap.classList.remove('field-invalid'); return; }
  const digits = val.replace(/[^\d]/g,'');
  const ok = digits.length >= 8 && digits.length <= 14;
  if(wrap) wrap.classList.toggle('field-invalid', !ok);
  if(!ok) showToast('⚠️ رقم الهاتف يبدو غير صحيح (يجب أن يحتوي على 8 أرقام على الأقل)');
}
PHONE_FIELDS.forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener('blur', ()=>validatePhoneField(el));
});

// ── النسب المئوية: تقييد جدول مقارنة الأهداف بين 0 و100 ──
function clampPercentInput(el){
  if(el.value === '') return;
  let v = parseFloat(el.value);
  if(isNaN(v)) return;
  const clamped = Math.max(0, Math.min(100, v));
  if(clamped !== v){
    el.value = clamped;
    showToast('⚠️ النسبة المئوية يجب أن تكون بين 0 و100 — تم التصحيح تلقائيًا');
  }
}
document.addEventListener('focusout', function(e){
  const el = e.target;
  if(el && el.matches && el.matches('#table-comparaison input[type="number"]')){
    clampPercentInput(el);
  }
});

// ── منع الأرقام السالبة في كل حقول العدد بالنموذج بأكمله ──
document.addEventListener('input', function(e){
  const el = e.target;
  if(el && el.tagName === 'INPUT' && el.type === 'number'){
    if(el.value !== '' && parseFloat(el.value) < 0){
      el.value = 0;
      showToast('⚠️ لا يمكن إدخال قيمة سالبة — تم التصحيح تلقائيًا إلى 0');
    }
  }
});

