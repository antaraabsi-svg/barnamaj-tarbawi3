// ─── HELPERS ───
function v(id) {
  const el = document.getElementById(id);
  return el ? escHTML(el.value || '—') : '—';
}

function getChecked(name) {
  return escHTML(Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
    .map(c => c.value).join(' — ') || '—');
}

function tableToHTML(tbodyId, headers) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody || tbody.rows.length === 0)
    return '<p style="color:#999;font-size:13px;font-style:italic;padding:6px 0">لا توجد بيانات مدخَلة.</p>';
  let h = '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:5px">';
  h += '<tr>' + headers.map(hh =>
    `<th style="background:#E1F5EE;color:#085041;padding:7px 9px;border:0.5px solid #c5e8da;text-align:right;font-weight:700;font-size:12px">${escHTML(hh)}</th>`
  ).join('') + '</tr>';
  Array.from(tbody.rows).forEach((row, ri) => {
    h += `<tr style="background:${ri % 2 === 0 ? '#fff' : '#fafaf8'}">`;
    Array.from(row.cells).forEach((cell, ci) => {
      if (ci < row.cells.length - 1) {
        const inp = cell.querySelector('input,select,textarea');
        const val = inp ? inp.value : cell.textContent;
        h += `<td style="padding:7px 9px;border:0.5px solid #e0dfd8;vertical-align:top">${escHTML(val) || '—'}</td>`;
      }
    });
    h += '</tr>';
  });
  return h + '</table>';
}

