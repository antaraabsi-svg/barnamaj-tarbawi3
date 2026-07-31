// ════════════════════════════════════════════════════════════════
//  6) بحث سريع داخل النموذج
// ════════════════════════════════════════════════════════════════
let FIELD_INDEX = [];
function buildFieldIndex(){
  FIELD_INDEX = [];
  for(let i=0;i<=9;i++){
    const sec = document.getElementById('sec-'+i);
    if(!sec) continue;
    sec.querySelectorAll('label').forEach(lbl=>{
      const wrap = lbl.parentElement;
      const input = wrap ? wrap.querySelector('input[id],select[id],textarea[id]') : null;
      if(!input) return;
      FIELD_INDEX.push({label: lbl.textContent.trim(), id: input.id, step: i});
    });
  }
}
const DASH_STEP_NAMES = ['الإطار العام','التعريف بالمؤسسة','الإمكانيات البشرية','التجهيزات','الموسم السابق','الأنشطة الجديدة','التنظيم البيداغوجي','الجمعيات','الميزانية','التقييم'];
function openSearch(){
  if(!FIELD_INDEX.length) buildFieldIndex();
  openModal('modal-search');
  const inp = document.getElementById('search-input');
  document.getElementById('search-results').innerHTML = '';
  if(inp){ inp.value=''; setTimeout(()=>inp.focus(), 100); }
}
function runFieldSearch(){
  const q = (document.getElementById('search-input').value||'').trim().toLowerCase();
  const results = document.getElementById('search-results');
  if(!q){ results.innerHTML=''; return; }
  const matches = FIELD_INDEX.filter(f=>f.label.toLowerCase().includes(q)).slice(0,30);
  if(!matches.length){ results.innerHTML = '<div class="chart-empty">لا توجد نتائج مطابقة</div>'; return; }
  results.innerHTML = matches.map(m=>`
    <div class="search-result-item" onclick="jumpToField('${m.id}', ${m.step})">
      <span>${svgEscape(m.label)}</span><span class="search-result-step">${DASH_STEP_NAMES[m.step]||''}</span>
    </div>`).join('');
}
function jumpToField(id, step){
  closeModal('modal-search');
  goStep(step);
  setTimeout(()=>{
    const el = document.getElementById(id);
    if(el){
      el.scrollIntoView({behavior:'smooth', block:'center'});
      el.focus();
      el.style.transition = 'box-shadow .3s';
      el.style.boxShadow = '0 0 0 4px rgba(29,158,117,0.35)';
      setTimeout(()=>{ el.style.boxShadow=''; }, 1800);
    }
  }, 150);
}
document.addEventListener('keydown', function(e){
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); openSearch(); }
});

