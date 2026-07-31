function offlineAIResponse(userInput){
 const inp=userInput.trim().toLowerCase();
 // 1. FAQ
 for(const f of KB.faq){
  if(f.q.some(q=>inp.includes(q.toLowerCase())))
   return {text:f.a, sug:['أعطني مثالاً','طبّق على الحقل','اشرح أكثر']};
 }
 // 2. Definitions
 for(const[t,d] of Object.entries(KB.defs)){
  if(inp.includes(t.toLowerCase()))
   return {text:`**${t}**\n\n${d}`, sug:['أعطني مثالاً','ما علاقته بالبرنامج؟']};
 }
 // 3. Field patterns
 const pats=[
  {k:['هدف عام','objectif','هدف المؤسسة'],fn:sGeneral},
  {k:['هدف طويل','أهداف طويلة','long term'],fn:sLongTerm},
  {k:['هدف قصير','أهداف قصيرة','short term','ثلاثة أشهر'],fn:sShortTerm},
  {k:['آلية','آليات','ميكانيزم','تنفيذ البرنامج'],fn:sMechanism},
  {k:['نتائج منتظرة','نتيجة','resultats'],fn:sResults},
  {k:['تقييم قبلي','قبلي','تمهيدي','pre eval'],fn:sPreEval},
  {k:['تقييم مرحلي','مرحلي','تكويني','formatif'],fn:sFormEval},
  {k:['تقييم نهائي','بعدي','ختامي','sommatif'],fn:sSummEval},
  {k:['صعوبة','صعوبات','عرقلة','عراقيل','مشكلة'],fn:sDiff},
  {k:['توصية','توصيات','اقتراح','اقتراحات'],fn:sRec},
  {k:['نشاط دائم','نادي','club','ميدان نشاط'],fn:sActivity},
  {k:['مؤشر','مؤشرات','قياس','indicator'],fn:sIndicators},
  {k:['ميزانية','نفقة','نفقات','مصاريف','budget'],fn:sBudget},
  {k:['مناسبة','عيد وطني','ذكرى','احتفال'],fn:sNationalDays},
  {k:['رتبة','سلك','grade','مستشار شباب'],fn:sGrades},
  {k:['اقترح','مثال','نموذج','عطيني','ضع','اكتب لي'],fn:()=>sForField()},
 ];
 for(const p of pats){
  if(p.k.some(k=>inp.includes(k))) return p.fn();
 }
 // 4. Greeting
 if(/^(مرحبا|السلام|صباح|مساء|أهلا|bonjour|hello|hi)/.test(inp)){
  const inst=document.getElementById('nom_inst')?.value||'';
  return {text:`أهلاً وسهلاً! 👋\nأنا مساعدك المحلي للبرنامج التربوي${inst?' لـ'+inst:''}.\n\n✅ **أعمل بدون إنترنت** — أعرف كل ما يخص:\n• صياغة الأهداف والمحاور التربوية\n• الأنشطة والنوادي وفق المدونة\n• التشريعات الجزائرية لقطاع الشباب\n• الميزانية والتقييم والتنظيم البيداغوجي\n\nانقر على أي حقل أو اسألني مباشرة! 👇`,
   sug:['اقترح هدفاً عاماً','أعطني أمثلة على نوادٍ','ما هي المحاور التربوية الخمسة؟','كيف أملأ الميزانية؟']};
 }
 // 5. Default step help
 return sByStep(aiCurrentStep);
}

// ── Generators ──
function sGeneral(){
 const e=KB.objectives.general[Math.floor(Math.random()*KB.objectives.general.length)];
 return {text:`**الهدف العام** يجب أن يعكس رؤية المؤسسة للموسم.\n\n[نص مقترح: ${e}]`,sug:['اقترح هدفاً آخر','طبّق النص على الحقل']};
}
function sLongTerm(){
 const p=KB.objectives.longTerm.slice().sort(()=>Math.random()-.5).slice(0,3);
 return {text:`**أهداف طويلة المدى مقترحة:**\n\n${p.map((x,i)=>`${i+1}. ${x}`).join('\n')}`,sug:['اقترح هدفاً آخر','ما هي الأهداف القصيرة؟']};
}
function sShortTerm(){
 const p=KB.objectives.shortTerm.slice().sort(()=>Math.random()-.5).slice(0,3);
 return {text:`**أهداف قصيرة المدى مقترحة (3 أشهر):**\n\n${p.map((x,i)=>`${i+1}. ${x}`).join('\n')}`,sug:['اقترح هدفاً آخر','ما الفرق بين الأهداف؟']};
}
function sMechanism(){
 const p=KB.mechanisms.slice().sort(()=>Math.random()-.5).slice(0,4);
 return {text:`**آليات التنفيذ المقترحة:**\n\n• ${p.join('\n• ')}`,sug:['اقترح آليات أخرى','طبّق على الحقل']};
}
function sResults(){
 return {text:`**النتائج المنتظرة:**\n\n• ${KB.results.join('\n• ')}`,sug:['طبّق على الحقل','صياغة أخرى']};
}
function sPreEval(){
 const p=KB.eval.pre[0];
 return {text:`**التقييم القبلي** — قبل انطلاق الأنشطة:\n\n• ${KB.eval.pre.join('\n• ')}\n\n[نص مقترح: ${p}]`,sug:['طبّق على الحقل','ما هو التقييم المرحلي؟']};
}
function sFormEval(){
 const p=KB.eval.form[0];
 return {text:`**التقييم المرحلي** — أثناء تنفيذ الأنشطة:\n\n• ${KB.eval.form.join('\n• ')}\n\n[نص مقترح: ${p}]`,sug:['طبّق على الحقل','ما هو التقييم النهائي؟']};
}
function sSummEval(){
 const p=KB.eval.summ[0];
 return {text:`**التقييم النهائي** — في ختام الموسم:\n\n• ${KB.eval.summ.join('\n• ')}\n\n[نص مقترح: ${p}]`,sug:['طبّق على الحقل','اقترح مؤشرات كمية']};
}
function sDiff(){
 return {text:`**صعوبات وعراقيل شائعة:**\n\n• ${KB.eval.diff.join('\n• ')}`,sug:['طبّق على الحقل','اقترح توصيات مقابلة']};
}
function sRec(){
 return {text:`**توصيات واقتراحات مقترحة:**\n\n• ${KB.eval.rec.join('\n• ')}`,sug:['طبّق على الحقل','اقترح توصيات أخرى']};
}
function sActivity(){
 const acts=KB.activities.permanent.slice().sort(()=>Math.random()-.5).slice(0,5);
 const text=acts.map(a=>`• **${a.n}** (م${a.d}) — ${a.s} — ${a.f} دج`).join('\n');
 return {text:`**أمثلة على الأنشطة الدائمة:**\n\n${text}`,sug:['أنشطة أخرى','الأنشطة المؤقتة؟','رسوم الانخراط المعقولة؟']};
}
function sIndicators(){
 return {text:`**المؤشرات الكمية:**\n• عدد المنخرطين الفعليين\n• نسبة الحضور %\n• عدد الأنشطة المنجزة/المبرمجة\n• عدد التظاهرات\n• عدد الشراكات\n• الإيرادات المحقَّقة\n\n**المؤشرات النوعية:**\n• مستوى رضا الشباب\n• تغيُّر السلوكيات\n• اكتساب مهارات جديدة`,sug:['كيف أقيس الرضا؟','ما معدل الحضور المقبول؟']};
}
function sBudget(){
 const items=KB.budget?KB.budget.expenses||[]:[];
 const def=[
  {sub:'فواتير الماء والكهرباء والغاز',amount:120000},
  {sub:'خدمات الاتصالات والإنترنت',amount:36000},
  {sub:'تكاليف ورشات العمل والنوادي',amount:150000},
  {sub:'تكاليف الرحلات والتبادلات',amount:200000},
  {sub:'شراء تجهيزات بيداغوجية',amount:180000},
 ];
 const list=(items.length?items:def).slice(0,5).map(e=>`• ${e.sub}: ~${(e.amount||0).toLocaleString('fr-DZ')} دج`).join('\n');
 return {text:`**نموذج ميزانية تقديرية:**\n\n${list}\n• ...\n\n(الأرقام تقديرية — تُعدَّل حسب حجم المؤسسة)`,sug:['كيف أحسب الإيرادات؟','ما بنود الإيرادات؟']};
}
function sNationalDays(){
 const text=KB.activities.nationalDays.map(d=>`• **${d.date} — ${d.name}**\n  ${d.act}`).join('\n\n');
 return {text:`**المناسبات الوطنية وأنشطتها:**\n\n${text}`,sug:['أنشطة لمناسبة محددة','الأعياد الدينية']};
}
function sGrades(){
 return {text:`**الرتب البيداغوجية:** ${KB.grades.ped.join('، ')}\n\n**الأسلاك الإدارية:** ${KB.grades.adm.join('، ')}\n\n(طبقاً للمرسوم التنفيذي 07-10)`,sug:['كيف أملأ جدول التأطير؟','مهام كل رتبة؟']};
}
function sForField(){
 const map={
  objectif_general:sGeneral, obj_long1:sLongTerm, obj_long2:sLongTerm, obj_long3:sLongTerm,
  obj_short1:sShortTerm, obj_short2:sShortTerm, obj_short3:sShortTerm,
  aliyat:sMechanism, resultats:sResults,
  obj_info:()=>({text:`[نص مقترح: ${KB.objectives.info[0]}]`,sug:['اقترح نصاً آخر']}),
  obj_animation:()=>({text:`[نص مقترح: ${KB.objectives.animation[0]}]`,sug:['اقترح نصاً آخر']}),
  obj_citoyennete:()=>({text:`[نص مقترح: ${KB.objectives.citizenship[0]}]`,sug:['اقترح نصاً آخر']}),
  eval_pre:sPreEval, eval_form:sFormEval, eval_post:sSummEval,
  difficultes:sDiff, recommandations:sRec,
 };
 const fn=aiCurrentField&&map[aiCurrentField];
 if(fn) return fn();
 return {text:'انقر على الحقل الذي تريد المساعدة فيه ثم اسألني وسأقترح لك نصاً مناسباً.',sug:['اقترح هدفاً عاماً','أعطني أمثلة على أنشطة','ما هي المحاور التربوية؟']};
}
function sByStep(step){
 const h=[
  {text:'**خطوة الإطار العام** — أساعدك في:\n• صياغة الهدف العام\n• الأهداف الطويلة والقصيرة\n• المحاور التربوية الخمسة\n• آليات التنفيذ والنتائج المنتظرة',sug:['اقترح هدفاً عاماً','أهداف طويلة المدى','ما هي المحاور التربوية الخمسة؟']},
  {text:'**خطوة التعريف بالمؤسسة** — أساعدك في:\n• الفرق بين أنواع المؤسسات\n• وصف المحيط الخارجي\n• بيانات البنايات والهياكل',sug:['ما الفرق بين دار الشباب وبيت الشباب؟','كيف أصف المحيط الخارجي؟']},
  {text:'**خطوة الإمكانيات البشرية** — أساعدك في:\n• رتب الإطارات البيداغوجية\n• ملء جداول التأطير\n• تشكيلة اللجنة البيداغوجية',sug:['ما هي رتب الإطارات؟','كيف أملأ جدول التأطير؟','ما تشكيلة اللجنة البيداغوجية؟']},
  {text:'**خطوة التجهيزات** — أساعدك في:\n• تقييم حالة التجهيزات\n• التجهيزات الضرورية لكل ميدان\n• ملء جداول الطلبيات',sug:['ما التجهيزات الضرورية لميدان الفنون؟','كيف أقيّم حالة المرافق؟']},
  {text:'**خطوة الموسم السابق** — أساعدك في:\n• تقديم الحصيلة باحترافية\n• المؤشرات المطلوبة',sug:['كيف أقدم الحصيلة؟','ما المؤشرات المطلوبة؟']},
  {text:'**خطوة الأنشطة** — أساعدك في:\n• أمثلة على الأنشطة الدائمة\n• شرح خدمات OHB\n• الأعياد الوطنية وأنشطتها',sug:['اقترح أنشطة دائمة','ما هي خدمات OHB؟','المناسبات الوطنية وأنشطتها']},
  {text:'**خطوة التنظيم البيداغوجي** — أساعدك في:\n• دور PIJ وخلاياها\n• مهام خلية الإصغاء\n• شروط إنشاء النوادي',sug:['ما دور PIJ؟','كيف تعمل خلية الإصغاء؟','كيف أبرمج يوماً تحسيسياً؟']},
  {text:'**خطوة الجمعيات الناشطة** — أساعدك في:\n• شروط التعاقد مع الجمعيات\n• الفرق بين المتعاقدة وغير المتعاقدة',sug:['ما شروط التعاقد مع الجمعية؟','الفرق بين المتعاقدة وغير المتعاقدة؟']},
  {text:'**خطوة الميزانية** — أساعدك في:\n• نموذج ميزانية تقديرية\n• البنود الرئيسية للنفقات\n• مصادر الإيرادات',sug:['اقترح ميزانية تقديرية','ما بنود النفقات؟','ما مصادر الإيرادات؟']},
  {text:'**خطوة التقييم والتوقيعات** — أساعدك في:\n• صياغة التقييم بأنواعه الثلاثة\n• المؤشرات الكمية والنوعية\n• الصعوبات والتوصيات',sug:['اقترح أدوات التقييم القبلي','اقترح صعوبات شائعة','اقترح توصيات واقعية']},
 ];
 return h[step]||h[0];
}

/* =========================================================
   CHAT UI
   ========================================================= */
function initAIChat(){
 const msgs=document.getElementById('ai-messages');
 msgs.innerHTML='';
 addBotMsg('🤖 أهلاً! أنا مساعدك المحلي للبرنامج التربوي.\n\n✅ **يعمل بدون إنترنت** — أعرف كل ما يخص:\n• صياغة الأهداف والمحاور التربوية\n• الأنشطة والنوادي وفق المدونة\n• التشريعات الجزائرية لقطاع الشباب\n• الميزانية والتقييم والتنظيم البيداغوجي\n\nانقر على أي حقل أو اسألني مباشرة! 👇',
  ['اقترح هدفاً عاماً','أعطني أمثلة على نوادٍ','ما هي المحاور التربوية؟','كيف أملأ الميزانية؟']);
}

function addBotMsg(text,sug){
 const msgs=document.getElementById('ai-messages');
 msgs.querySelector('.ai-typing')?.remove();
 const div=document.createElement('div');
 div.className='ai-msg bot';
 div.innerHTML='<div class="msg-label">🤖 المساعد</div>'+fmtAI(text);
 msgs.appendChild(div);
 msgs.scrollTop=msgs.scrollHeight;
 const m=text.match(/\[نص مقترح:\s*([\s\S]+?)\]/);
 if(m&&aiCurrentField){
  const t=m[1].trim();
  setTimeout(()=>{
   const btn=document.createElement('button');
   btn.className='ai-sug-btn';
   btn.style.cssText='background:var(--green-light);border-color:var(--green);color:var(--green-dark);font-weight:700;margin-top:6px;width:100%';
   btn.innerHTML='✅ تطبيق النص على الحقل';
   btn.onclick=()=>{applyToField(t,aiCurrentField);btn.textContent='✅ تم!';btn.disabled=true;};
   div.appendChild(btn);
  },200);
 }
 if(sug&&sug.length) showSug(sug);
}

function addUserMsg(text){
 const msgs=document.getElementById('ai-messages');
 const div=document.createElement('div');
 div.className='ai-msg user';
 div.textContent=text;
 msgs.appendChild(div);
 msgs.scrollTop=msgs.scrollHeight;
}

function addSysMsg(text){
 const msgs=document.getElementById('ai-messages');
 const div=document.createElement('div');
 div.className='ai-msg system';
 div.textContent=text;
 msgs.appendChild(div);
 msgs.scrollTop=msgs.scrollHeight;
}

function addTyping(){
 const msgs=document.getElementById('ai-messages');
 const div=document.createElement('div');
 div.className='ai-typing';
 div.innerHTML='<span></span><span></span><span></span>';
 msgs.appendChild(div);
 msgs.scrollTop=msgs.scrollHeight;
 return div;
}

function fmtAI(t){
 return t.replace(/\[نص مقترح:[^\]]+\]/g,'')
         .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
         .replace(/\n/g,'<br>')
         ;
}

function applyToField(text,fieldId){
 const el=document.getElementById(fieldId);
 if(!el) return;
 el.value=text; el.focus();
 el.dispatchEvent(new Event('input'));
 showToast('✅ تم تطبيق النص على الحقل');
 addSysMsg('✅ تم تطبيق النص');
}

function showSug(items){
 const panel=document.getElementById('ai-suggestions');
 const list=document.getElementById('ai-sug-list');
 list.innerHTML='';
 items.slice(0,4).forEach(item=>{
  const btn=document.createElement('button');
  btn.className='ai-sug-btn'; btn.textContent=item;
  btn.onclick=()=>{hideSug();sendAIMessage(item);};
  list.appendChild(btn);
 });
 panel.style.display='block';
}
function hideSug(){document.getElementById('ai-suggestions').style.display='none';}

function showStepSuggestions(n){showSug(sByStep(n).sug);}

function attachFieldListeners(){
 document.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>{
  el.addEventListener('focus',()=>{
   aiCurrentField=el.id;
   if(aiOpen) showSug(['اقترح لي نصاً لهذا الحقل','ما المطلوب في هذا الحقل؟','أعطني مثالاً للملء']);
  });
 });
}

const _origGoStep=goStep;
window.goStep=function(n){
 _origGoStep(n); aiCurrentStep=n; aiCurrentField=null;
 if(n===10 && typeof renderDashboard==='function') renderDashboard();
 if(aiOpen){
  const lbl=['الإطار العام','التعريف بالمؤسسة','الإمكانيات البشرية','التجهيزات','الموسم السابق','الأنشطة','التنظيم البيداغوجي','الجمعيات','الميزانية','التقييم','لوحة الإحصائيات'];
  addSysMsg('📍 '+(lbl[n]||''));
  if(n<10) showStepSuggestions(n);
 }
};

function sendAIMessage(overrideText){
 const input=document.getElementById('ai-input');
 const text=(overrideText||input.value).trim();
 if(!text) return;
 if(!overrideText){input.value='';autoResize(input);}
 hideSug(); addUserMsg(text);
 const typing=addTyping();
 setTimeout(()=>{
  typing.remove();
  const r=offlineAIResponse(text);
  addBotMsg(r.text,r.sug);
 },300+Math.random()*300);
}

function aiInputKey(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendAIMessage();}}
function autoResize(el){el.style.height='auto';el.style.height=Math.min(el.scrollHeight,80)+'px';}

document.addEventListener('DOMContentLoaded',()=>{attachFieldListeners();});


