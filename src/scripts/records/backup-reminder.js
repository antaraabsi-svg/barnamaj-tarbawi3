// ════════════════════════════════════════════════════════════════
//  2) تذكير بالنسخ الاحتياطي خارج المتصفح
// ════════════════════════════════════════════════════════════════
const BACKUP_REMINDER_KEY = 'prog_tarbawi_last_backup_ts';
function dismissBackupReminder(){
  document.getElementById('backup-reminder').style.display = 'none';
  _safeStorage.setItem(BACKUP_REMINDER_KEY, String(Date.now()));
}
function checkBackupReminder(){
  const last = parseInt(_safeStorage.getItem(BACKUP_REMINDER_KEY) || '0', 10);
  const daysSince = (Date.now() - last) / 86400000;
  const hasRecords = getAllRecords().length > 0;
  const el = document.getElementById('backup-reminder');
  if(el) el.style.display = (hasRecords && daysSince > 3) ? 'flex' : 'none';
}
const _origExportAllRecordsBackupForReminder = exportAllRecordsBackup;
window.exportAllRecordsBackup = function(){
  _origExportAllRecordsBackupForReminder();
  _safeStorage.setItem(BACKUP_REMINDER_KEY, String(Date.now()));
  logAudit('⬇️ تصدير نسخة احتياطية شاملة');
};

