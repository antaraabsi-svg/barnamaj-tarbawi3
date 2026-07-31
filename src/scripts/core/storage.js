// ─── SAFE STORAGE SHIM (يعمل مع file:// و http://) ───────────────────────
const _safeStorage = (() => {
  // Try real localStorage first
  try {
    localStorage.setItem('__test__', '1');
    localStorage.removeItem('__test__');
    return localStorage;
  } catch(e) {
    // Fallback: in-memory storage (works with file:// protocol)
    console.warn('localStorage غير متاح — تم التحويل إلى الذاكرة المؤقتة');
    const _mem = {};
    return {
      getItem:    (k)    => _mem[k] !== undefined ? _mem[k] : null,
      setItem:    (k, v) => { _mem[k] = String(v); },
      removeItem: (k)    => { delete _mem[k]; },
      clear:      ()     => { Object.keys(_mem).forEach(k => delete _mem[k]); },
      key:        (i)    => Object.keys(_mem)[i] || null,
      get length()        { return Object.keys(_mem).length; }
    };
  }
})();
// ─────────────────────────────────────────────────────────────────────────────

