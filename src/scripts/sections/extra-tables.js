// ─── NEW TABLE FUNCTIONS ───────────────────────────────────────────

function addFormationRow(){
  const tb=document.getElementById('tbody-formation');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><input type="text"></td><td><input type="date"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addRegistreRow(){
  const tb=document.getElementById('tbody-registres');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><select><option>محدَّث</option><option>غير محدَّث</option><option>مفقود</option></select></td><td><input type="date"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addMaintenanceRow(){
  const tb=document.getElementById('tbody-maintenance');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><select><option>شهري</option><option>ثلاثي</option><option>سنوي</option></select></td><td><input type="date"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addVisiteRow(){
  const tb=document.getElementById('tbody-visite');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><select><option>زيارة تربوية</option><option>يوم مفتوح</option><option>شراكة ميدانية</option><option>تبادل شبابي</option></select></td><td><input type="text"></td><td><input type="text"></td><td><input type="number"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addBesSpecRow(){
  const tb=document.getElementById('tbody-besoins-spec');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><input type="text"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addCreditRow(){
  const tb=document.getElementById('tbody-credits');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><select><option>ديوان مؤسسات الشباب (ODEJ)</option><option>مديرية الشباب والرياضة (DJS)</option><option>البلدية</option><option>الولاية</option></select></td><td><input type="text"></td><td><input type="number" class="cr-val" value="0" oninput="calcCredits()"></td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this);calcCredits()">✕</button></td>`;
  tb.appendChild(tr);
}

function calcCredits(){
  let t=0;
  document.querySelectorAll('.cr-val').forEach(i=>t+=parseFloat(i.value)||0);
  const el=document.getElementById('total-credits');
  if(el) el.textContent=t.toLocaleString('fr-DZ')+' دج';
}

function calcConso(inp){
  const tr=inp.closest('tr');
  const q=parseFloat(tr.querySelector('.cq')?.value)||0;
  const p=parseFloat(tr.querySelector('.cp')?.value)||0;
  const cm=tr.querySelector('.cm');
  if(cm) cm.textContent=(q*p).toLocaleString('fr-DZ');
}

function addConsoRow(){
  const tb=document.getElementById('tbody-consommable');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><input type="number" class="cq" value="0" oninput="calcConso(this)"></td><td><input type="number" class="cp" value="0" oninput="calcConso(this)"></td><td class="cm">0</td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addComparaisonRow(){
  const tb=document.getElementById('tbody-comparaison');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><input type="text"></td><td><input type="text"></td><td><input type="number" min="0" max="100" style="width:60px">%</td><td><input type="text"></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

function addSuiviProjRow(){
  const tb=document.getElementById('tbody-suivi-proj');
  const n=tb.rows.length+1;
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${n}</td><td><input type="text"></td><td><input type="text"></td><td><select><option>جاري التنفيذ</option><option>منجز بالكامل</option><option>منجز جزئياً</option><option>لم يُنجز</option></select></td><td><input type="number"></td><td><input type="number"></td><td><select><option>ممتاز</option><option>جيد جداً</option><option>جيد</option><option>متوسط</option><option>ضعيف</option></select></td><td><button class="btn-del" onclick="delRow(this)">✕</button></td>`;
  tb.appendChild(tr);
}

// ─── RATIO ENCADREMENT AUTO-CALC ──────────────────────────────────
function calcRatioEnc(){
  const t=parseInt(document.getElementById('total_expected')?.value)||0;
  const e=parseInt(document.getElementById('total_encadrants')?.value)||0;
  const ratio=document.getElementById('ratio_encadrement');
  if(ratio && t>0 && e>0) ratio.value='1 / '+Math.round(t/e);
  else if(ratio) ratio.value='—';
}
['total_expected','total_encadrants'].forEach(id=>{
  const el=document.getElementById(id);
  if(el) el.addEventListener('input', calcRatioEnc);
});

// ─── جدول التوزيع الزمني الأسبوعي: إضافة/حذف أعمدة توقيت ديناميكيًا ──
function addEmploiTempsColumn(defaultLabel){
  const headerRow = document.getElementById('emploi-temps-header-row');
  const tbody = document.getElementById('tbody-emploi-temps');
  if(!headerRow || !tbody) return;
  const ths = headerRow.querySelectorAll('th');
  if(ths.length < 2) return;
  const lastTh = ths[ths.length - 1]; // عمود "المؤطر المسؤول" يبقى دائمًا آخر عمود
  const newTh = document.createElement('th');
  newTh.className = 'et-time-col';
  newTh.innerHTML = '<div class="et-col-wrap"><input type="text" class="et-col-input" placeholder="مثال: فترة إضافية (21:00-22:00)" value="' + (defaultLabel ? defaultLabel.replace(/"/g,'&quot;') : '') + '"><button type="button" class="et-col-del" onclick="removeEmploiTempsColumn(this)" title="حذف هذا العمود">✕</button></div>';
  headerRow.insertBefore(newTh, lastTh);

  Array.from(tbody.rows).forEach(row=>{
    const cells = row.cells;
    if(!cells.length) return;
    const lastTd = cells[cells.length - 1];
    const newTd = document.createElement('td');
    newTd.innerHTML = '<input type="text">';
    row.insertBefore(newTd, lastTd);
  });
  return newTh;
}
function removeEmploiTempsColumn(btn){
  const headerRow = document.getElementById('emploi-temps-header-row');
  const tbody = document.getElementById('tbody-emploi-temps');
  if(!headerRow || !tbody) return;
  const timeCols = headerRow.querySelectorAll('th.et-time-col');
  if(timeCols.length <= 1){ showToast('⚠️ يجب الإبقاء على عمود توقيت واحد على الأقل'); return; }
  const th = btn.closest('th');
  const allThs = Array.from(headerRow.querySelectorAll('th'));
  const idx = allThs.indexOf(th);
  if(idx < 0) return;
  th.remove();
  Array.from(tbody.rows).forEach(row=>{
    if(row.cells[idx]) row.cells[idx].remove();
  });
}

