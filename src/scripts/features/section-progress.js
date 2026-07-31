// ════════════════════════════════════════════════════════════════
//  3) شريط تقدّم لكل قسم على حدة
// ════════════════════════════════════════════════════════════════
function injectSectionProgressBars(){
  for(let i=0;i<10;i++){
    const sec = document.getElementById('sec-'+i);
    if(!sec) continue;
    const head = sec.querySelector('.sec-head');
    if(!head || head.querySelector('.sec-progress-wrap')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'sec-progress-wrap';
    wrap.innerHTML = `<div class="sec-progress-track"><div class="sec-progress-fill" id="sec-progress-fill-${i}" style="width:0%"></div></div><span class="sec-progress-pct" id="sec-progress-pct-${i}">0%</span>`;
    head.appendChild(wrap);
  }
}
function calcSectionProgress(idx){
  const sec = document.getElementById('sec-'+idx);
  if(!sec) return 0;
  const fields = sec.querySelectorAll('input[type=text],input[type=number],input[type=date],input[type=email],input[type=tel],textarea');
  if(!fields.length) return 100;
  let filled = 0;
  fields.forEach(f=>{ if(f.value && f.value.trim()!=='') filled++; });
  return Math.round(filled/fields.length*100);
}
function updateSectionProgress(idx){
  const pct = calcSectionProgress(idx);
  const fill = document.getElementById('sec-progress-fill-'+idx);
  const txt = document.getElementById('sec-progress-pct-'+idx);
  const color = pct>=80 ? '#1D9E75' : pct>=40 ? '#BA7517' : '#D85A30';
  if(fill){ fill.style.width = pct+'%'; const wrap = fill.parentElement.parentElement; if(wrap) wrap.style.color = color; }
  if(txt) txt.textContent = pct+'%';

  // 6) مؤشر بصري (✓) عند اكتمال القسم 100% في الشريط الجانبي
  const btn = document.querySelectorAll('.step-btn')[idx];
  if(btn){
    const numEl = btn.querySelector('.step-num');
    if(numEl){
      if(!numEl.dataset.orig) numEl.dataset.orig = numEl.textContent;
      if(pct === 100){
        btn.classList.add('step-complete');
        numEl.textContent = '✓';
      } else {
        btn.classList.remove('step-complete');
        numEl.textContent = numEl.dataset.orig;
      }
    }
  }
}
function updateAllSectionProgress(){ for(let i=0;i<10;i++) updateSectionProgress(i); }

// ── 10) الأداء: دالة debounce عامة لتفادي إعادة الحساب مع كل ضغطة مفتاح ──
function debounce(fn, wait){
  let t;
  return function(...args){
    clearTimeout(t);
    t = setTimeout(()=>fn.apply(this,args), wait);
  };
}
const debouncedUpdateSectionProgress = debounce(updateSectionProgress, 250);
document.addEventListener('input', function(e){
  const sec = e.target.closest && e.target.closest('.section');
  if(sec && /^sec-\d+$/.test(sec.id)){
    const idx = parseInt(sec.id.split('-')[1]);
    if(idx <= 9) debouncedUpdateSectionProgress(idx);
  }
});

