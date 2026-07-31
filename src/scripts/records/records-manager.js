// ═══════════════════════════════════════════════════════════
// RECORDS MANAGER — Save / Load / Edit / Delete / Export JSON
// ═══════════════════════════════════════════════════════════
const DB_KEY = 'prog_tarbawi_records_v1';

// ── 3) ترقيم إصدار بنية البيانات المحفوظة (Schema Version) ──
// يسمح لأي تحديث مستقبلي في هيكلة البيانات بالتعامل بأمان مع الملفات
// القديمة المحفوظة أو المُصدَّرة بإصدار سابق، بدل فشل الاستيراد بصمت.
const SCHEMA_VERSION = 1;
function migrateSnapshot(snap){
  if (!snap || typeof snap !== 'object') return snap;
  const v = snap._schemaVersion || 0;
  if (v < SCHEMA_VERSION) {
    // نقطة توسّع مستقبلية: أي تحويلات ضرورية بين إصدارات البيانات تُضاف هنا حسب v
    if (v === 0 && typeof showToast === 'function') {
      showToast('ℹ️ تم تحميل بيانات من إصدار سابق — تم التوافق معها تلقائيًا');
    }
  }
  snap._schemaVersion = SCHEMA_VERSION;
  return snap;
}

// ── Storage helpers ──
function getAllRecords() {
  try { return JSON.parse(_safeStorage.getItem(DB_KEY)) || []; }
  catch(e) { return []; }
}
function saveAllRecords(records) {
  _safeStorage.setItem(DB_KEY, JSON.stringify(records));
}

// ── Collect all form data into a snapshot object ──
function collectSnapshot() {
  const snap = { _id: Date.now(), _name: '', _savedAt: new Date().toLocaleString('ar-DZ'), _tables: {}, _checks: {}, _locked: (typeof formLocked!=='undefined' ? formLocked : false), _schemaVersion: SCHEMA_VERSION };
  document.querySelectorAll('input,select,textarea').forEach(el => {
    if (el.id) {
      if (el.type === 'checkbox') snap._checks[el.id] = el.checked;
      else snap[el.id] = el.value;
    }
  });
  // Save dynamic table rows
  document.querySelectorAll('tbody[id]').forEach(tbody => {
    snap._tables[tbody.id] = [];
    Array.from(tbody.rows).forEach(row => {
      const cells = [];
      Array.from(row.cells).forEach((cell, ci) => {
        if (ci < row.cells.length - 1) {
          const inp = cell.querySelector('input,select,textarea');
          cells.push(inp ? inp.value : cell.textContent.trim());
        }
      });
      snap._tables[tbody.id].push(cells);
    });
  });
  // Special handling: weekly schedule table (تجهيزات كل الخلايا بلا استثناء — لا يوجد عمود حذف بآخر الصف)
  const etTbody = document.getElementById('tbody-emploi-temps');
  if (etTbody) {
    snap._tables['tbody-emploi-temps'] = Array.from(etTbody.rows).map(row =>
      Array.from(row.cells).map(cell => {
        const inp = cell.querySelector('input,select,textarea');
        return inp ? inp.value : cell.textContent.trim();
      })
    );
    const etHeaderRow = document.getElementById('emploi-temps-header-row');
    snap._emploiTempsHeaders = etHeaderRow
      ? Array.from(etHeaderRow.querySelectorAll('th.et-time-col input.et-col-input')).map(i => i.value)
      : [];
  }
  // Auto-name from institution name + season
  const nom = snap['nom_inst'] || '';
  const saison = snap['saison'] || '';
  snap._name = [nom, saison].filter(Boolean).join(' — ') || 'برنامج بدون اسم';
  return snap;
}

// ── Restore snapshot into form ──
function restoreSnapshot(snap) {
  if (!snap) return;
  snap = migrateSnapshot(snap);
  const presets = ['tbody-depenses','tbody-recettes','tbody-ljnbida'];
  Object.entries(snap).forEach(([key, val]) => {
    if (key.startsWith('_')) return;
    const el = document.getElementById(key);
    if (el) { if (el.type === 'checkbox') el.checked = val; else el.value = val; }
  });
  if (snap._checks) {
    Object.entries(snap._checks).forEach(([id, checked]) => {
      const el = document.getElementById(id);
      if (el) {
        el.checked = checked;
        el.closest('.radio-item')?.classList.toggle('checked', checked);
      }
    });
  }
  if (snap._tables) {
    Object.entries(snap._tables).forEach(([tbodyId, rows]) => {
      if (tbodyId === 'tbody-emploi-temps') return; // handled separately below
      const tbody = document.getElementById(tbodyId);
      if (!tbody) return;
      if (!presets.includes(tbodyId)) tbody.innerHTML = '';
      rows.forEach((cells, ri) => {
        if (presets.includes(tbodyId) && ri < tbody.rows.length) {
          Array.from(tbody.rows[ri].cells).forEach((cell, ci) => {
            if (ci < cells.length) {
              const inp = cell.querySelector('input,select,textarea');
              if (inp) inp.value = cells[ci];
            }
          });
        } else {
          const tr = document.createElement('tr');
          let h = '<td>' + (ri + 1) + '</td>';
          cells.forEach(val => {
            h += '<td><input type="text" value="' + (val||'').replace(/"/g,'&quot;') + '" style="width:100%"></td>';
          });
          h += '<td><button class="btn-del" onclick="delRow(this)">✕</button></td>';
          tr.innerHTML = h;
          tbody.appendChild(tr);
        }
      });
    });
    // Special handling: weekly schedule table — rebuild column count to match saved headers, then fill values
    if (snap._tables['tbody-emploi-temps']) {
      const headerRow = document.getElementById('emploi-temps-header-row');
      const etTbody = document.getElementById('tbody-emploi-temps');
      if (headerRow && etTbody) {
        const savedHeaders = snap._emploiTempsHeaders || [];
        let timeCols = headerRow.querySelectorAll('th.et-time-col');
        while (timeCols.length > Math.max(1, savedHeaders.length)) {
          const delBtn = timeCols[timeCols.length - 1].querySelector('.et-col-del');
          if (delBtn && typeof removeEmploiTempsColumn === 'function') removeEmploiTempsColumn(delBtn); else break;
          timeCols = headerRow.querySelectorAll('th.et-time-col');
        }
        while (timeCols.length < savedHeaders.length) {
          if (typeof addEmploiTempsColumn === 'function') addEmploiTempsColumn(savedHeaders[timeCols.length]);
          timeCols = headerRow.querySelectorAll('th.et-time-col');
        }
        headerRow.querySelectorAll('th.et-time-col input.et-col-input').forEach((inp, i) => {
          if (savedHeaders[i] !== undefined) inp.value = savedHeaders[i];
        });
        const rows = snap._tables['tbody-emploi-temps'];
        rows.forEach((cells, ri) => {
          if (ri < etTbody.rows.length) {
            Array.from(etTbody.rows[ri].cells).forEach((cell, ci) => {
              if (ci < cells.length) {
                const inp = cell.querySelector('input,select,textarea');
                if (inp) inp.value = cells[ci];
              }
            });
          }
        });
      }
    }
  }
  calcTotal();
}

// ── Quick Save (add new record) ──
function quickSave() {
  const snap = collectSnapshot();
  const records = getAllRecords();

  // 4) كشف التكرار: تنبيه إن وُجد بالفعل برنامج بنفس اسم المؤسسة ونفس الموسم
  const curName = (snap['nom_inst'] || '').trim().toLowerCase();
  const curSaison = (snap['saison'] || '').trim();
  if (curName) {
    const dupe = records.find(r =>
      (r['nom_inst'] || '').trim().toLowerCase() === curName &&
      (r['saison'] || '').trim() === curSaison
    );
    if (dupe) {
      const proceed = confirm(
        '⚠️ يوجد بالفعل برنامج محفوظ بنفس اسم المؤسسة ونفس الموسم:\n"' + dupe._name + '"\n(بتاريخ ' + (dupe._savedAt || '—') + ')\n\nهل تريد حفظ نسخة إضافية على أي حال؟'
      );
      if (!proceed) { showToast('❌ تم إلغاء الحفظ'); return; }
    }
  }

  records.unshift(snap);
  saveAllRecords(records);
  showToast('✅ تم الحفظ: ' + snap._name);
}

// ── Override old saveLocal ──
window.saveLocal = quickSave;

// ── Modal helpers ──
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(ov => {
  ov.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

// ── MANAGER MODAL ──
function openManager() {
  renderRecordsList();
  openModal('modal-manager');
}

function renderRecordsList() {
  const records = getAllRecords();
  const container = document.getElementById('rec-list-container');
  if (!records.length) {
    container.innerHTML = '<div class="empty-state"><div class="es-icon">📭</div><p>لا توجد برامج محفوظة بعد.<br>انقر على "حفظ البرنامج الحالي" لإضافة أول برنامج.</p></div>';
    return;
  }
  let html = '<div class="rec-list">';
  records.forEach((rec, idx) => {
    html += `
      <div class="rec-item">
        <div class="rec-item-info">
          <div class="rec-item-name" title="${escHTML(rec._name)}">${escHTML(rec._name)}</div>
          <div class="rec-item-meta">📅 ${escHTML(rec._savedAt || '—')}</div>
        </div>
        <div class="rec-actions">
          <button class="btn-rec load" onclick="loadRecord(${idx})">📂 تحميل</button>
          <button class="btn-rec edit" onclick="editRecord(${idx})">✏️ تعديل الاسم</button>
          <button class="btn-rec export-json" onclick="exportRecord(${idx})">📤 تصدير</button>
          <button class="btn-rec" style="background:var(--purple-light);color:#3C3489" onclick="compareRecordWithCurrent(${idx})">🔍 قارن بالحالي</button>
          <button class="btn-rec del" onclick="askDelete(${idx})">🗑 حذف</button>
        </div>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

// ── Load a record ──
function loadRecord(idx) {
  const records = getAllRecords();
  if (!records[idx]) return;
  restoreSnapshot(records[idx]);
  closeModal('modal-manager');
  showToast('📂 تم تحميل: ' + records[idx]._name);
}

// ── Edit record name ──
let _editIdx = -1;
function editRecord(idx) {
  const records = getAllRecords();
  if (!records[idx]) return;
  _editIdx = idx;
  document.getElementById('rename-input').value = records[idx]._name;
  openModal('modal-rename');
}
function confirmRename() {
  if (_editIdx < 0) return;
  const records = getAllRecords();
  const newName = document.getElementById('rename-input').value.trim();
  if (!newName) { showToast('❌ الاسم لا يمكن أن يكون فارغاً'); return; }
  records[_editIdx]._name = newName;
  saveAllRecords(records);
  closeModal('modal-rename');
  renderRecordsList();
  showToast('✅ تم تعديل الاسم');
  _editIdx = -1;
}
document.getElementById('rename-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') confirmRename();
  if (e.key === 'Escape') closeModal('modal-rename');
});

// ── Delete record ──
let _delIdx = -1;
function askDelete(idx) {
  const records = getAllRecords();
  if (!records[idx]) return;
  _delIdx = idx;
  document.getElementById('confirm-msg').textContent = 'هل تريد حذف البرنامج: "' + records[idx]._name + '"؟ لا يمكن التراجع عن هذا الإجراء.';
  openModal('modal-confirm');
}
function confirmDelete() {
  if (_delIdx < 0) return;
  const records = getAllRecords();
  const name = records[_delIdx]._name;
  records.splice(_delIdx, 1);
  saveAllRecords(records);
  closeModal('modal-confirm');
  renderRecordsList();
  showToast('🗑 تم الحذف: ' + name);
  _delIdx = -1;
}

// ── Export single record as JSON file ──
function exportRecord(idx) {
  const records = getAllRecords();
  if (!records[idx]) return;
  const rec = records[idx];
  const json = JSON.stringify(rec, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'برنامج_' + rec._name.replace(/[\/:*?"<>|]/g,'_') + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('📤 تم تصدير: ' + rec._name);
}

// ── IMPORT MODAL ──
let _importData = null;

function openImport() {
  _importData = null;
  document.getElementById('import-preview').style.display = 'none';
  document.getElementById('file-input-json').value = '';
  document.getElementById('btn-do-import').disabled = true;
  document.getElementById('btn-do-import').style.opacity = '.5';
  document.getElementById('btn-do-import').textContent = '📥 استيراد';
  openModal('modal-import');
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('drop-zone').classList.add('dragover');
}
function handleDragLeave(e) {
  document.getElementById('drop-zone').classList.remove('dragover');
}
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('drop-zone').classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file) readImportFile(file);
}
function handleFileInput(e) {
  const file = e.target.files[0];
  if (file) readImportFile(file);
}

function readImportFile(file) {
  if (!file.name.endsWith('.json')) {
    showToast('❌ يجب أن يكون الملف بصيغة JSON');
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      _importData = data;
      const isBulk = Array.isArray(data);
      document.getElementById('import-preview-name').textContent = isBulk
        ? `📦 نسخة احتياطية شاملة — ${data.length} برنامج محفوظ`
        : (data._name || file.name);
      document.getElementById('import-preview').style.display = 'block';
      const btn = document.getElementById('btn-do-import');
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.textContent = isBulk ? '📥 استيراد الكل (' + data.length + ')' : '📥 استيراد';
    } catch(err) {
      showToast('❌ الملف غير صالح أو تالف');
    }
  };
  reader.readAsText(file, 'utf-8');
}

function doImport() {
  if (!_importData) return;
  const records = getAllRecords();
  if (Array.isArray(_importData)) {
    // Bulk backup restore — append every record, load the most recent one
    let count = 0;
    _importData.forEach(rec => {
      if (!rec || typeof rec !== 'object') return;
      rec._id = Date.now() + count;
      rec._savedAt = new Date().toLocaleString('ar-DZ');
      records.unshift(rec);
      count++;
    });
    saveAllRecords(records);
    if (count) restoreSnapshot(records[0]);
    closeModal('modal-import');
    showToast('✅ تم استيراد ' + count + ' برنامج من النسخة الاحتياطية');
    document.getElementById('btn-do-import').textContent = '📥 استيراد';
  } else {
    // Save to records library first
    _importData._id = Date.now();
    _importData._savedAt = new Date().toLocaleString('ar-DZ');
    records.unshift(_importData);
    saveAllRecords(records);
    restoreSnapshot(_importData);
    closeModal('modal-import');
    showToast('✅ تم الاستيراد والتحميل: ' + _importData._name);
  }
  _importData = null;
}

// ── Bulk backup export of ALL saved records ──
function exportAllRecordsBackup() {
  const records = getAllRecords();
  if (!records.length) { showToast('❌ لا توجد برامج محفوظة للتصدير'); return; }
  const json = JSON.stringify(records, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'نسخة_احتياطية_شاملة_' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('⬇️ تم تصدير نسخة احتياطية شاملة (' + records.length + ' برنامج)');
}

// ── Keyboard shortcuts ──
document.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    quickSave();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
    e.preventDefault();
    openImport();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
    e.preventDefault();
    openManager();
  }
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});


