#!/usr/bin/env node
/**
 * build.js — يجمع كل الأجزاء المصدرية (src/) في ملف واحد جاهز للتشغيل:
 *            dist/index.html
 *
 * الاستخدام:  node build.js
 *
 * لا حاجة لأي تنصيب أو حزمة خارجية — سكريبت Node.js بسيط بدون أي اعتمادية.
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf-8");

// ── ترتيب أوراق الأنماط (CSS) — الترتيب غير حسّاس هنا لكن نحافظ عليه لتسهيل القراءة ──
const CSS_FILES = [
  "src/styles/base.css",
  "src/styles/dashboard.css",
  "src/styles/records-manager.css",
  "src/styles/ai-panel.css",
];

// ── ترتيب الأقسام (الأجزاء) داخل <main> ──
const SECTION_FILES = [
  "src/partials/sections/sec-0.html",
  "src/partials/sections/sec-1.html",
  "src/partials/sections/sec-2.html",
  "src/partials/sections/sec-3.html",
  "src/partials/sections/sec-4.html",
  "src/partials/sections/sec-5.html",
  "src/partials/sections/sec-6.html",
  "src/partials/sections/sec-7.html",
  "src/partials/sections/sec-8.html",
  "src/partials/sections/sec-9.html",
  "src/partials/sections/sec-10.html",
];

// ── ترتيب وحدات الجافاسكريبت — الترتيب هنا حسّاس جدًا (تبعيات وتهيئة) ──
// ملاحظة: يطابق تمامًا القائمة الموجودة في MODULE_MANIFEST.txt
const JS_FILES = [
  "src/scripts/core/security.js",
  "src/scripts/core/storage.js",
  "src/scripts/core/navigation.js",
  "src/scripts/sections/dynamic-tables.js",
  "src/scripts/core/local-cache.js",
  "src/scripts/export/doc-helpers.js",
  "src/scripts/export/export-doc.js",
  "src/scripts/records/records-manager.js",
  "src/scripts/export/export-word.js",
  "src/scripts/core/api-key.js",
  "src/scripts/ai-assistant/knowledge-base.js",
  "src/scripts/ai-assistant/chat-engine.js",
  "src/scripts/sections/extra-tables.js",
  "src/scripts/dashboard/dashboard-core.js",
  "src/scripts/features/validation.js",
  "src/scripts/dashboard/dashboard-alerts.js",
  "src/scripts/features/section-progress.js",
  "src/scripts/features/autosave.js",
  "src/scripts/dashboard/season-comparison.js",
  "src/scripts/features/quick-search.js",
  "src/scripts/export/export-pdf.js",
  "src/scripts/export/export-csv.js",
  "src/scripts/features/lock-mode.js",
  "src/scripts/records/audit-log.js",
  "src/scripts/records/diff-compare.js",
  "src/scripts/records/backup-reminder.js",
  "src/scripts/dashboard/verification.js",
  "src/scripts/dashboard/chart-png-export.js",
  "src/scripts/dashboard/quality-score.js",
  "src/scripts/dashboard/timeline-chart.js",
  "src/scripts/features/onboarding-tour.js",
  "src/scripts/features/demo-data.js",
  "src/scripts/features/unsaved-changes.js",
  "src/scripts/features/cross-tab-guard.js",
  "src/scripts/core/init.js",
];

function build() {
  let out = "";

  out += read("src/head-meta.html");            // <!DOCTYPE> ... <link fonts>
  out += "<style>\n";
  for (const f of CSS_FILES) out += read(f);
  out += "</style>\n";
  out += "</head>\n<body>\n<div class=\"layout\">\n\n";

  out += read("src/partials/sidebar.html");
  out += "\n<main class=\"main\">\n";

  out += read("src/partials/page-header.html");
  for (const f of SECTION_FILES) out += read(f);

  out += "</main>\n</div>\n\n";
  out += read("src/partials/modals.html");
  out += "\n";
  out += read("src/partials/ai-panel.html");
  out += "\n";
  out += read("src/partials/toast.html");

  out += "<script>\n";
  for (const f of JS_FILES) out += read(f);
  out += "</script>\n</body>\n</html>\n";

  const distDir = path.join(ROOT, "dist");
  if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(path.join(distDir, "index.html"), out, "utf-8");

  console.log("✅ تم البناء بنجاح:  dist/index.html  (" + out.length + " حرف)");
}

build();
