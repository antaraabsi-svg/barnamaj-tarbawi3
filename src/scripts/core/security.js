// ─── 1) SECURITY: HTML SANITIZATION ───────────────────────────────────────
// Escapes any user-entered text before it is ever injected via innerHTML,
// preventing stored-XSS via crafted field values (e.g. <img onerror=...>).
function escHTML(s){
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}
// ─────────────────────────────────────────────────────────────────────────────

