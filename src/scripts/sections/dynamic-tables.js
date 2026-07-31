// ─── DYNAMIC TABLE ROWS ───
function addRow(tbodyId, fields) {
  const tbody = document.getElementById(tbodyId);
  const n = tbody.rows.length + 1;
  const tr = document.createElement('tr');
  let cells = '<td>' + n + '</td>';
  fields.forEach(f => {
    if (f.includes('|')) {
      const opts = f.split('|').map(o => '<option>' + o + '</option>').join('');
      cells += '<td><select style="font-family:Tajawal,sans-serif;font-size:13px;border:none;background:transparent;width:100%">' + opts + '</select></td>';
    } else {
      cells += '<td><input type="text" placeholder="..." style="width:100%"></td>';
    }
  });
  cells += '<td><button class="btn-del" onclick="delRow(this)">✕</button></td>';
  tr.innerHTML = cells;
  tbody.appendChild(tr);
}

let _lastDeletedRow = null;
function delRow(btn) {
  const tr = btn.closest('tr');
  const tbody = btn.closest('tbody');
  if (!tr || !tbody) return;
  const idx = Array.from(tbody.rows).indexOf(tr);
  if (tbody.id) {
    _lastDeletedRow = { tbodyId: tbody.id, html: tr.outerHTML, index: idx };
  } else {
    _lastDeletedRow = null;
  }
  tr.remove();
  tbody.querySelectorAll('tr').forEach((r, i) => {
    if (r.cells[0] && !r.cells[0].classList.contains('label-cell')) r.cells[0].textContent = i + 1;
  });
  if (_lastDeletedRow) showUndoToast();
}
function showUndoToast(){
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = 'تم حذف الصف <button id="undo-delete-btn" type="button">↩️ تراجع</button>';
  t.classList.add('show');
  const btn = document.getElementById('undo-delete-btn');
  if (btn) btn.onclick = undoDeleteRow;
  clearTimeout(window._undoToastTimer);
  window._undoToastTimer = setTimeout(() => { t.classList.remove('show'); }, 5000);
}
function undoDeleteRow(){
  if (!_lastDeletedRow) return;
  const tbody = document.getElementById(_lastDeletedRow.tbodyId);
  if (!tbody) { _lastDeletedRow = null; return; }
  const temp = document.createElement('tbody');
  temp.innerHTML = _lastDeletedRow.html;
  const restoredRow = temp.firstElementChild;
  const rows = tbody.rows;
  if (_lastDeletedRow.index >= rows.length) tbody.appendChild(restoredRow);
  else tbody.insertBefore(restoredRow, rows[_lastDeletedRow.index]);
  tbody.querySelectorAll('tr').forEach((r, i) => {
    if (r.cells[0] && !r.cells[0].classList.contains('label-cell')) r.cells[0].textContent = i + 1;
  });
  _lastDeletedRow = null;
  showToast('↩️ تم استرجاع الصف');
  if (typeof calcTotal === 'function') calcTotal();
}

function addDepRow() {
  const tbody = document.getElementById('tbody-depenses');
  const n = tbody.rows.length + 1;
  tbody.insertAdjacentHTML('beforeend',
    `<tr><td>${n}</td>
    <td><input type="text" placeholder="البند الرئيسي"></td>
    <td><input type="text" placeholder="البند الفرعي"></td>
    <td><input type="text" placeholder="وصف مختصر"></td>
    <td><input type="number" placeholder="0" class="montant-dep" oninput="calcTotal()"></td>
    <td><button class="btn-del" onclick="delRow(this);calcTotal()">✕</button></td></tr>`
  );
}

function addRecRow() {
  const tbody = document.getElementById('tbody-recettes');
  const n = tbody.rows.length + 1;
  tbody.insertAdjacentHTML('beforeend',
    `<tr><td>${n}</td>
    <td><input type="text" placeholder="البند الرئيسي"></td>
    <td><input type="text" placeholder="نوع النشاط أو الخدمة"></td>
    <td><input type="text" placeholder="وصف موجز"></td>
    <td><input type="number" placeholder="0"></td>
    <td><input type="number" placeholder="0" class="montant-rec" oninput="calcTotal()"></td>
    <td><button class="btn-del" onclick="delRow(this);calcTotal()">✕</button></td></tr>`
  );
}

// ─── BUDGET TOTALS ───
function calcTotal() {
  let dep = 0, rec = 0;
  document.querySelectorAll('.montant-dep').forEach(i => dep += parseFloat(i.value) || 0);
  document.querySelectorAll('.montant-rec').forEach(i => rec += parseFloat(i.value) || 0);
  document.getElementById('total-dep').textContent = dep.toLocaleString('fr-DZ');
  document.getElementById('total-rec').textContent = rec.toLocaleString('fr-DZ');
}

