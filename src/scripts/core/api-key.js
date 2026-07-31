// ─── API KEY MANAGEMENT ───
const API_KEY_STORAGE = 'prog_tarbawi_apikey';

function getApiKey() {
  return _safeStorage.getItem(API_KEY_STORAGE) || '';
}

function saveApiKey() {
  const val = document.getElementById('api-key-input').value.trim();
  if (!val) { showToast('❌ أدخل مفتاح API أولاً'); return; }
  if (!val.startsWith('sk-ant-')) {
    showToast('❌ المفتاح غير صحيح — يجب أن يبدأ بـ sk-ant-');
    return;
  }
  _safeStorage.setItem(API_KEY_STORAGE, val);
  updateApiKeyUI(val);
  showToast('✅ تم حفظ مفتاح API بنجاح');
  // Test connection
  testApiKey(val);
}

function onApiKeyInput() {
  const val = document.getElementById('api-key-input').value.trim();
  const btn = document.getElementById('api-key-btn');
  btn.textContent = val ? 'حفظ' : 'مسح';
  if (!val) { clearApiKey(); }
}

function clearApiKey() {
  _safeStorage.removeItem(API_KEY_STORAGE);
  updateApiKeyUI('');
}

function updateApiKeyUI(key) {
  const bar   = document.getElementById('api-key-bar');
  const input = document.getElementById('api-key-input');
  const btn   = document.getElementById('api-key-btn');
  const status = document.getElementById('api-key-status');
  const aiStatus = document.getElementById('ai-status');
  if (key) {
    bar.className   = 'api-key-bar connected';
    input.className = 'api-key-input ok';
    btn.className   = 'api-key-btn ok';
    btn.textContent = 'تغيير';
    status.textContent = '✅ محفوظ';
    if (aiStatus) aiStatus.textContent = '● متصل ويعمل';
    // Mask display
    input.value = key.substring(0, 10) + '••••••••••••';
    input.dataset.saved = key;
    input.addEventListener('focus', function onFocus() {
      if (this.dataset.saved) {
        this.value = this.dataset.saved;
        delete this.dataset.saved;
      }
      this.removeEventListener('focus', onFocus);
    }, { once: true });
  } else {
    bar.className   = 'api-key-bar';
    input.className = 'api-key-input';
    btn.className   = 'api-key-btn';
    btn.textContent = 'حفظ';
    status.textContent = '⚠️ غير مُعيَّن';
    input.value     = '';
    if (aiStatus) aiStatus.textContent = '● بحاجة إلى مفتاح API';
  }
}

async function testApiKey(key) {
  const status = document.getElementById('api-key-status');
  const aiStatus = document.getElementById('ai-status');
  status.textContent = '🔄 جاري الاختبار...';
  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 10,
        messages: [{ role: 'user', content: 'مرحبا' }]
      })
    });
    if (resp.ok) {
      status.textContent = '✅ متصل';
      if (aiStatus) aiStatus.textContent = '● متصل ويعمل';
      showToast('✅ تم التحقق من مفتاح API بنجاح!');
    } else {
      const err = await resp.json();
      status.textContent = '❌ خطأ ' + resp.status;
      showToast('❌ ' + (err.error?.message || 'مفتاح غير صحيح'));
    }
  } catch(e) {
    status.textContent = '⚠️ لا يوجد اتصال';
    showToast('⚠️ تعذّر الاتصال بالإنترنت');
  }
}

