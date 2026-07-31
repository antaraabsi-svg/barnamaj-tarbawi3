// ─── EXPORT DOCUMENT ───
function exportDoc(silent) {
  const depTotal = document.getElementById('total-dep').textContent;
  const recTotal = document.getElementById('total-rec').textContent;
  const clubsTotal = (parseInt(v('clubs_f')) || 0) + (parseInt(v('clubs_m')) || 0);
  const docVersion = nextDocVersion();
  const verifyCode = genVerificationCode();
  const identiconSVG = genIdenticonSVG((document.getElementById('nom_inst').value||'')+(document.getElementById('saison').value||'')+(document.getElementById('dir_nom').value||''), 64);

  const doc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>البرنامج التربوي — ${v('nom_inst')} — ${v('saison')}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Tajawal',sans-serif;direction:rtl;background:#f4f3ef;color:#2c2c2a;font-size:14px}
.page{max-width:960px;margin:0 auto;padding:1.5rem 1rem 3rem}
.print-btn{position:fixed;top:1rem;left:1rem;background:#1D9E75;color:#fff;border:none;border-radius:10px;padding:10px 22px;font-family:'Tajawal',sans-serif;font-size:14px;font-weight:700;cursor:pointer;z-index:99;box-shadow:0 2px 10px rgba(0,0,0,0.2)}
.print-btn:hover{background:#085041}
@page{size:A4;margin:1.6cm 1.4cm 2.1cm}
@media print{.print-btn{display:none}body{background:#fff}.page{padding:.5rem}.part{break-inside:avoid;page-break-inside:avoid}.doc-footer{position:fixed;bottom:0;left:0;right:0;text-align:center;font-size:9px;color:#999;padding:5px 0;border-top:0.5px solid #eee;background:#fff}}
.doc-footer{display:none}
@media print{.doc-footer{display:block}}
.cover{background:linear-gradient(135deg,#1D9E75,#085041);border-radius:16px;padding:2.5rem 2.25rem;color:#fff;margin-bottom:1.25rem;-webkit-print-color-adjust:exact;print-color-adjust:exact;position:relative;overflow:hidden}
.cover::before{content:'';position:absolute;left:-60px;top:-60px;width:220px;height:220px;background:rgba(255,255,255,0.07);border-radius:50%}
.eye{font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:.7;margin-bottom:.5rem}
.cover h1{font-size:24px;font-weight:800;margin-bottom:.5rem}
.cover .sub{font-size:14px;opacity:.88;line-height:1.6}
.cover .meta{display:flex;flex-wrap:wrap;gap:1.25rem;margin-top:1.25rem;font-size:13px;opacity:.85}
.part{background:#fff;border-radius:14px;border:0.5px solid #e0dfd8;margin-bottom:1.1rem;overflow:hidden}
.ph{padding:.9rem 1.35rem;display:flex;align-items:center;gap:10px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ph h2{font-size:16px;font-weight:800;flex:1}
.pb{padding:1.1rem 1.35rem}
.sec{margin-bottom:1rem}
.sec:last-child{margin-bottom:0}
.stitle{font-size:13px;font-weight:700;margin-bottom:.55rem;padding-bottom:4px;border-bottom:2px solid #E1F5EE;display:flex;align-items:center;gap:7px}
.dot{width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.6rem}
@media(max-width:600px){.grid2,.grid3{grid-template-columns:1fr}}
.fi{background:#f9f9f7;border-radius:7px;padding:.55rem .8rem;border:0.5px solid #e8e8e2}
.fl{font-size:11px;font-weight:700;color:#888;margin-bottom:2px}
.fv{font-size:13.5px;color:#2c2c2a;font-weight:500;line-height:1.5}
.ff{background:#f9f9f7;border-radius:7px;padding:.55rem .8rem;border:0.5px solid #e8e8e2;margin-bottom:.5rem}
.badge{font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px}
.sign-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-top:1rem}
.sign-box{border:0.5px solid #e0dfd8;border-radius:10px;padding:1rem;text-align:center}
.sign-label{font-size:11.5px;font-weight:700;color:#888;margin-bottom:.5rem}
.sign-name{font-size:13.5px;font-weight:700;margin-bottom:.5rem;min-height:22px}
.sign-line{border-top:1px dashed #ccc;margin-top:3rem;padding-top:.4rem;font-size:11px;color:#aaa}
.verify-strip{display:flex;align-items:center;gap:12px;background:#f9f9f7;border:0.5px solid #e0dfd8;border-radius:10px;padding:.7rem 1rem;margin-bottom:1.25rem}
.verify-fingerprint{flex-shrink:0}
.verify-text{font-size:11.5px;color:#555;line-height:1.6}
<\/style>
</head>
<body>
<button class="print-btn" onclick="window.print()">🖨 طباعة / حفظ PDF</button>
<div class="page">

<div class="cover">
  <div class="eye">الجمهورية الجزائرية الديمقراطية الشعبية — وزارة الشباب — ديوان مؤسسات الشباب</div>
  <h1>البرنامج التربوي لمؤسسة الشباب</h1>
  <div class="sub">${v('type_institution')} — ${v('nom_inst')}</div>
  <div class="meta">
    <span>📅 الموسم النشطوي: ${v('saison')}</span>
    <span>📍 ${v('commune')} — ${v('daira')}</span>
    <span>👤 المدير: ${v('dir_nom')}</span>
    <span>📄 تاريخ الإعداد: ${v('date_sign')}</span>
  </div>
</div>
<div class="verify-strip">
  <div class="verify-fingerprint">${identiconSVG}</div>
  <div class="verify-text">
    <div><strong>النسخة رقم:</strong> ${docVersion}</div>
    <div><strong>رمز التحقق:</strong> ${verifyCode}</div>
    <div style="font-size:9.5px;color:#999">بصمة بصرية ورمز تحقق فريدان يُولَّدان آليًا من بيانات المؤسسة لتمييز هذه النسخة عن غيرها.</div>
  </div>
</div>

<div class="part">
  <div class="ph" style="background:#E1F5EE"><h2 style="color:#085041">الجزء الأول — الإطار العام للبرنامج التربوي</h2><span class="badge" style="background:#1D9E75;color:#fff">1</span></div>
  <div class="pb">
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>الهدف العام</div>
      <div class="ff"><div class="fv">${v('objectif_general')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>الأهداف الطويلة المدى (موسم كامل)</div>
      <div class="ff"><div class="fv">1. ${v('obj_long1')}</div></div>
      <div class="ff"><div class="fv">2. ${v('obj_long2')}</div></div>
      <div class="ff"><div class="fv">3. ${v('obj_long3')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>الأهداف القصيرة المدى (ثلاثة أشهر)</div>
      <div class="ff"><div class="fv">1. ${v('obj_short1')}</div></div>
      <div class="ff"><div class="fv">2. ${v('obj_short2')}</div></div>
      <div class="ff"><div class="fv">3. ${v('obj_short3')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>الأهداف التربوية التفصيلية</div>
      <div class="ff"><div class="fl">الإعلام وتوجيه الشباب</div><div class="fv">${v('obj_info')}</div></div>
      <div class="ff"><div class="fl">تنشيط الشباب وتنمية قدراتهم</div><div class="fv">${v('obj_animation')}</div></div>
      <div class="ff"><div class="fl">تعزيز المواطنة والمشاركة المجتمعية</div><div class="fv">${v('obj_citoyennete')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>المحاور التربوية المعتمدة</div>
      <div class="ff"><div class="fv">${getChecked('mahwar')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#1D9E75"><span class="dot" style="background:#1D9E75"></span>آليات التنفيذ والنتائج المنتظرة</div>
      <div class="ff"><div class="fl">آليات التنفيذ</div><div class="fv">${v('aliyat')}</div></div>
      <div class="ff"><div class="fl">النتائج المنتظرة</div><div class="fv">${v('resultats')}</div></div>
    </div>
  </div>
</div>

<div class="part">
  <div class="ph" style="background:#E6F1FB"><h2 style="color:#0C447C">الجزء الثاني — الإطار الخاص بالمؤسسة</h2><span class="badge" style="background:#185FA5;color:#fff">2</span></div>
  <div class="pb">
    <div class="sec">
      <div class="stitle" style="color:#185FA5"><span class="dot" style="background:#185FA5"></span>المحور الأول — تقديم المؤسسة</div>
      <div class="grid2">
        <div class="fi"><div class="fl">نوع المؤسسة</div><div class="fv">${v('type_institution')}</div></div>
        <div class="fi"><div class="fl">اسم المؤسسة</div><div class="fv">${v('nom_inst')}</div></div>
        <div class="fi"><div class="fl">البلدية</div><div class="fv">${v('commune')}</div></div>
        <div class="fi"><div class="fl">الدائرة الإدارية</div><div class="fv">${v('daira')}</div></div>
        <div class="fi"><div class="fl">رقم الهاتف</div><div class="fv">${v('tel_inst')}</div></div>
        <div class="fi"><div class="fl">رقم الفاكس</div><div class="fv">${v('fax')}</div></div>
        <div class="fi"><div class="fl">البريد الإلكتروني</div><div class="fv">${v('email_inst')}</div></div>
        <div class="fi"><div class="fl">الفيسبوك / الموقع</div><div class="fv">${v('facebook')}</div></div>
      </div>
      <div class="ff" style="margin-top:.5rem"><div class="fl">العنوان الكامل</div><div class="fv">${v('adresse')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#185FA5"><span class="dot" style="background:#185FA5"></span>وصف الهياكل والبنايات</div>
      <div class="grid3">
        <div class="fi"><div class="fl">المساحة الكلية</div><div class="fv">${v('surface_totale')} م²</div></div>
        <div class="fi"><div class="fl">المساحة المبنية</div><div class="fv">${v('surface_batie')} م²</div></div>
        <div class="fi"><div class="fl">نوع البناء</div><div class="fv">${v('type_construction')}</div></div>
        <div class="fi"><div class="fl">برنامج الإنجاز</div><div class="fv">${v('prog_realisation')}</div></div>
        <div class="fi"><div class="fl">الملكية</div><div class="fv">${v('propriete')}</div></div>
        <div class="fi"><div class="fl">تاريخ التسجيل</div><div class="fv">${v('date_enreg')}</div></div>
        <div class="fi"><div class="fl">تاريخ التدشين</div><div class="fv">${v('date_inauguration')}</div></div>
        <div class="fi"><div class="fl">آخر ترميم</div><div class="fv">${v('date_renovation')}</div></div>
        <div class="fi"><div class="fl">دخول حيز الخدمة</div><div class="fv">${v('date_service')}</div></div>
        <div class="fi"><div class="fl">رقم/تاريخ الإلحاق</div><div class="fv">${v('ref_ilhaq')}</div></div>
        <div class="fi"><div class="fl">عدد القاعات</div><div class="fv">${v('nb_salles')}</div></div>
        <div class="fi"><div class="fl">عدد المكاتب</div><div class="fv">${v('nb_bureaux')}</div></div>
        <div class="fi"><div class="fl">قاعات العروض</div><div class="fv">${v('nb_salles_show')}</div></div>
        <div class="fi"><div class="fl">عدد الأسرة</div><div class="fv">${v('nb_lits')}</div></div>
        <div class="fi"><div class="fl">المراحيض</div><div class="fv">${v('nb_wc')}</div></div>
        <div class="fi"><div class="fl">الفضاءات الرياضية</div><div class="fv">${v('espace_sport')}</div></div>
        <div class="fi"><div class="fl">الملاعب</div><div class="fv">${v('terrains')}</div></div>
        <div class="fi"><div class="fl">المساحات الخضراء</div><div class="fv">${v('espaces_verts')}</div></div>
        <div class="fi"><div class="fl">ساحات التخييم</div><div class="fv">${v('camping')}</div></div>
        <div class="fi"><div class="fl">الإنترنت/Wifi</div><div class="fv">${v('wifi')}</div></div>
        <div class="fi"><div class="fl">الوسط</div><div class="fv">${v('milieu')}</div></div>
        <div class="fi"><div class="fl">القرب من السكن</div><div class="fv">${v('proche_cite')}</div></div>
      </div>
      <div class="ff" style="margin-top:.5rem"><div class="fl">المحيط المدرسي والجامعي</div><div class="fv">${v('milieu_scolaire')}</div></div>
      <div class="ff"><div class="fl">ملاحظات المحيط</div><div class="fv">${v('milieu_note')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#185FA5"><span class="dot" style="background:#185FA5"></span>المحور الثاني — الإمكانيات البشرية</div>
      <div class="grid2">
        <div class="fi"><div class="fl">مدير المؤسسة</div><div class="fv">${v('dir_nom')}</div></div>
        <div class="fi"><div class="fl">الرتبة / الدرجة / المستخدم</div><div class="fv">${v('dir_grade')} / ${v('dir_echelon')} — ${v('dir_employeur')}</div></div>
        <div class="fi"><div class="fl">تاريخ التعيين في الرتبة</div><div class="fv">${v('dir_date_grade')}</div></div>
        <div class="fi"><div class="fl">تاريخ التعيين في المنصب</div><div class="fv">${v('dir_date_poste')}</div></div>
        <div class="fi"><div class="fl">هاتف المدير</div><div class="fv">${v('dir_tel')}</div></div>
        <div class="fi"><div class="fl">بريد المدير</div><div class="fv">${v('dir_email')}</div></div>
        <div class="fi"><div class="fl">الوكيل الفرعي</div><div class="fv">${v('vak_nom')} — ${v('vak_grade')} (${v('vak_type')})</div></div>
        <div class="fi"><div class="fl">المندوب المحلي للشباب</div><div class="fv">${v('del_nom')} — ${v('del_grade')} (${v('del_type')})</div></div>
        <div class="fi"><div class="fl">إجمالي الإطارات البيداغوجية</div><div class="fv">${v('nb_ped_total')} (ديوان: ${v('nb_ped_odej')} — مديرية: ${v('nb_ped_djs')})</div></div>
        <div class="fi"><div class="fl">الأسلاك المشتركة</div><div class="fv">${v('nb_comm_total')} (ديوان: ${v('nb_comm_odej')} — مديرية: ${v('nb_comm_djs')})</div></div>
        <div class="fi"><div class="fl">موظفو البلدية</div><div class="fv">إجمالي: ${v('nb_mun')} — منشطون: ${v('nb_mun_anim')} — آخرون: ${v('nb_mun_autres')}</div></div>
        <div class="fi"><div class="fl">المتعاقدون مع الجمعية</div><div class="fv">إجمالي: ${v('nb_conv_total')} — منشطون: ${v('nb_conv_anim')} — آخرون: ${v('nb_conv_autres')}</div></div>
      </div>
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>جدول (أ) — الإطارات البيداغوجية</div>
      ${tableToHTML('tbody-bida',['#','الاسم واللقب','الرتبة','الوظيفة','المستخدم','ميدان النشاط','النشاط'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>جدول (ب) — التأطير الإداري ومستخدمو المصلحة</div>
      ${tableToHTML('tbody-admin',['#','الاسم واللقب','الرتبة','الوظيفة','المستخدم','المهام'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>جدول (ج) — التأطير عن طريق التعاقد والتطوع</div>
      ${tableToHTML('tbody-benv',['#','الاسم واللقب','المؤهل','النوع','النشاط','المهام'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>جدول (د) — التأطير عن طريق الجمعيات الشريكة</div>
      ${tableToHTML('tbody-assoc',['#','الاسم واللقب','الجمعية','المؤهل','ميدان النشاط','الفئة العمرية'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>تشكيلة اللجنة البيداغوجية</div>
      ${tableToHTML('tbody-ljnbida',['#','الاسم واللقب','الصفة / العضوية','رقم وتاريخ مقرر التعيين'])}
    </div>
    <div class="sec">
      <div class="stitle" style="color:#185FA5"><span class="dot" style="background:#185FA5"></span>المحور الثالث — إمكانيات المؤسسة (البنية والتجهيزات)</div>
      <div class="grid3">
        <div class="fi"><div class="fl">المكاتب الإدارية</div><div class="fv">${v('etat_bureaux')}</div></div>
        <div class="fi"><div class="fl">الترتيب والاستعمال</div><div class="fv">${v('etat_rangement')}</div></div>
        <div class="fi"><div class="fl">الإنارة</div><div class="fv">${v('etat_eclairage')}</div></div>
        <div class="fi"><div class="fl">الطلاء الداخلي</div><div class="fv">${v('etat_peinture_int')}</div></div>
        <div class="fi"><div class="fl">الطلاء الخارجي</div><div class="fv">${v('etat_peinture_ext')}</div></div>
        <div class="fi"><div class="fl">الأثاث</div><div class="fv">${v('etat_mobilier')}</div></div>
        <div class="fi"><div class="fl">العتاد البيداغوجي</div><div class="fv">${v('etat_ped')}</div></div>
        <div class="fi"><div class="fl">التدفئة المائية</div><div class="fv">${v('chauffage_eau')}</div></div>
        <div class="fi"><div class="fl">التدفئة والمكيف</div><div class="fv">${v('chauffage_clim')}</div></div>
        <div class="fi"><div class="fl">الغاز والكهرباء</div><div class="fv">${v('gaz_elec')}</div></div>
        <div class="fi"><div class="fl">الماء</div><div class="fv">${v('eau')}</div></div>
        <div class="fi"><div class="fl">التهوية</div><div class="fv">${v('ventilation')}</div></div>
        <div class="fi"><div class="fl">النظافة (القاعات)</div><div class="fv">${v('proprete')}</div></div>
        <div class="fi"><div class="fl">مرشاة المياه</div><div class="fv">${v('fontaine')}</div></div>
        <div class="fi"><div class="fl">مصاعد آلية</div><div class="fv">${v('ascenseur')}</div></div>
        <div class="fi"><div class="fl">تجهيزات علمية وتكنولوجية</div><div class="fv">${v('eq_sci')}</div></div>
        <div class="fi"><div class="fl">تجهيزات فنية وثقافية</div><div class="fv">${v('eq_art')}</div></div>
        <div class="fi"><div class="fl">تجهيزات رياضية وترفيهية</div><div class="fv">${v('eq_sport')}</div></div>
        <div class="fi"><div class="fl">دعم نفسي ووقاية صحية</div><div class="fv">${v('eq_psy')}</div></div>
        <div class="fi"><div class="fl">أنشطة جوارية وتطوع</div><div class="fv">${v('eq_vol')}</div></div>
        <div class="fi"><div class="fl">تعزيز القدرات والتكوين</div><div class="fv">${v('eq_form')}</div></div>
        <div class="fi"><div class="fl">تجهيزات مكتبية</div><div class="fv">${v('eq_bur')}</div></div>
        <div class="fi"><div class="fl">إعلام رقمي وشاشات عرض</div><div class="fv">${v('eq_num')}</div></div>
        <div class="fi"><div class="fl">استقبال وراحة</div><div class="fv">${v('eq_acc')}</div></div>
        <div class="fi"><div class="fl">مخزن التنظيف</div><div class="fv">${v('eq_nettoyage')}</div></div>
        <div class="fi"><div class="fl">مخزن الوسائل والعتاد</div><div class="fv">${v('eq_stock')}</div></div>
        <div class="fi"><div class="fl">قاعات التسلية الداخلية</div><div class="fv">${v('eq_loisirs')}</div></div>
      </div>
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>أ — الوسائل المادية المطلوبة</div>
      ${tableToHTML('tbody-besoins-mat',['#','التجهيز المطلوب','الوصف','العدد','التخصيص','الغرض من الطلب'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>ب — التجهيزات البيداغوجية المطلوبة</div>
      ${tableToHTML('tbody-besoins-ped',['#','التجهيز المطلوب','الوصف','العدد','التخصيص','الغرض من الطلب'])}
      <div class="stitle" style="color:#185FA5;margin-top:.75rem"><span class="dot" style="background:#185FA5"></span>ج — التجهيز والعتاد الغير مستغَل</div>
      ${tableToHTML('tbody-inutilise',['#','العتاد الغير مستغَل','العدد','الحالة','العتاد المطلوب للتبديل','العدد','الغرض'])}
    </div>
  </div>
</div>

<div class="part">
  <div class="ph" style="background:#FAEEDA"><h2 style="color:#633806">الجزء الثالث — مخطط العمل السنوي والأنشطة المبرمجة</h2><span class="badge" style="background:#BA7517;color:#fff">3</span></div>
  <div class="pb">
    <div class="sec">
      <div class="stitle" style="color:#BA7517"><span class="dot" style="background:#BA7517"></span>حصيلة الموسم السابق — إجمالي المنخرطين: ${v('total_membres_prev')} (بتاريخ ${v('date_stat_prev')})</div>
      <div class="stitle" style="color:#BA7517;margin-top:.5rem"><span class="dot" style="background:#BA7517"></span>أ — حصيلة الأنشطة الدائمة</div>
      ${tableToHTML('tbody-bilan-perm',['#','النشاط','عدد النوادي','عدد المنخرطين','عدد المؤطرين','المجموع'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ب — حصيلة الأنشطة المؤقتة والترفيهية</div>
      ${tableToHTML('tbody-bilan-temp',['#','النشاط','عدد النوادي','عدد المنخرطين','عدد المؤطرين','المجموع'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ج — المشاركة في الفعاليات والمسابقات</div>
      ${tableToHTML('tbody-bilan-comp',['#','نوع التظاهرة','نوع النشاط','الجهة المنظمة','المستوى','النتائج المحققة'])}
    </div>
    <div class="sec">
      <div class="stitle" style="color:#BA7517"><span class="dot" style="background:#BA7517"></span>الأنشطة المفتوحة للموسم الجديد — المحور الأول: الأهداف</div>
      <div class="stitle" style="color:#BA7517;margin-top:.5rem"><span class="dot" style="background:#BA7517"></span>أ — الأنشطة الدائمة (طبقاً للمدونة المعتمدة)</div>
      ${tableToHTML('tbody-perm',['#','رقم الميدان','رقم النادي','اسم النادي','توقيت النشاط','شروط الانخراط','حقوق الانخراط (دج)'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ب — الأنشطة المؤقتة والحرة والترفيه والهواء الطلق</div>
      ${tableToHTML('tbody-temp',['#','تسمية النشاط','الفترة الزمنية','التاريخ المتوقع','شروط الاستفادة','مبلغ المشاركة (دج)'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ج — رزنامة الإعلام والاتصال والاستقبال</div>
      ${tableToHTML('tbody-info',['#','نوع العملية','الفترة الزمنية','التاريخ المتوقع','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>د — رزنامة خلية الإصغاء ووقاية صحة الشباب</div>
      ${tableToHTML('tbody-ecoute',['#','نوع العملية','الفترة الزمنية','التاريخ المتوقع','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>هـ — رزنامة برنامج الرحلات والتبادلات</div>
      ${tableToHTML('tbody-voyages',['#','نوع العملية','المكان','الفترة الزمنية','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>و — رزنامة النشاطات الرياضية والتسلية</div>
      ${tableToHTML('tbody-sport',['#','نوع العملية','الفترة الزمنية','التاريخ المتوقع','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ي — الاستعدادات للمشاركة في الفعاليات والمسابقات الشبابية</div>
      ${tableToHTML('tbody-compet',['#','الفعالية','الفترة الزمنية','التاريخ المتوقع','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ك — برنامج الاحتفال بالأعياد الوطنية والدينية والعالمية</div>
      ${tableToHTML('tbody-fetes',['#','المناسبة','التاريخ','العمليات المقترحة','أهداف العملية','الفئة المستهدفة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>م — الأنشطة المؤطَّرة من طرف الحركة الجمعوية (تعاقد)</div>
      ${tableToHTML('tbody-conv',['#','نوع النشاط','الجمعية المؤطِّرة','طابع الجمعية','المؤهلات المطلوبة','أسباب الشراكة'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>ن — الخدمات المقدمة خارج الميزانية (OHB) — القرار المؤرخ في 29 مارس 2022</div>
      ${tableToHTML('tbody-ohb',['#','نوع الخدمة','شروط الاستفادة','الفضاءات المخصصة','السعر (دج)','ملاحظات'])}
    </div>
    <div class="sec">
      <div class="stitle" style="color:#BA7517"><span class="dot" style="background:#BA7517"></span>المحور الثالث — التنظيم البيداغوجي</div>
      <div class="grid2">
        <div class="fi"><div class="fl">المشاريع البيداغوجية للمنشطين</div><div class="fv">${v('nb_proj_ped')} — ${v('etat_proj_ped')}</div></div>
        <div class="fi"><div class="fl">اللجنة البيداغوجية</div><div class="fv">${v('ljn_exist')} — ${v('ljn_active')} — تنصيب: ${v('ljn_date')} — مقرر: ${v('ljn_ref')}</div></div>
        <div class="fi"><div class="fl">نقطة إعلام الشباب PIJ</div><div class="fv">${v('pij_exist')} | تنظيم التظاهرات: ${v('pij_act1')} | تحيين المعطيات: ${v('pij_act2')} | الترويج: ${v('pij_act3')} | الدعائم: ${v('pij_act4')}</div></div>
        <div class="fi"><div class="fl">خلية الإصغاء والوقاية الصحية</div><div class="fv">${v('cel_exist')} | الأيام التحسيسية: ${v('cel_act')} (${v('cel_nb')}) | الدعائم الإعلامية: ${v('cel_dex')} (${v('cel_dex_nb')}) | تشخيص الحالات: ${v('cel_diag')} (${v('cel_diag_nb')})</div></div>
        <div class="fi"><div class="fl">نوادي الشباب</div><div class="fv">${v('clubs_exist')} — العدد: ${v('clubs_nb')} — إجمالي المنخرطين: ${clubsTotal} (ذ: ${v('clubs_m')} / إ: ${v('clubs_f')})</div></div>
        <div class="fi"><div class="fl">أوقات العمل / جلسات الحوار</div><div class="fv">${v('horaires')} | جلسات الحوار: ${v('dialogue_exist')} — العدد: ${v('dialogue_nb')}</div></div>
        <div class="fi"><div class="fl">الاتفاقيات مع الجمعيات</div><div class="fv">${v('clubs_conv')} — العدد: ${v('clubs_conv_nb')}</div></div>
      </div>
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>الجمعيات المتعاقدة مع الديوان</div>
      ${tableToHTML('tbody-assoc-conv',['#','تسمية الجمعية','الرئيس','الطابع','نوع النشاط','الاعتماد','الهيئة المانحة','الاتفاقية','النشاطات','المنخرطون','المؤهلات'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>الجمعيات الناشطة غير المتعاقدة</div>
      ${tableToHTML('tbody-assoc-libre',['#','اسم الجمعية','رقم/تاريخ الاعتماد','الطابع','الرئيس','نوع النشاط المؤطَّر'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>الفضاءات والعتاد المستغَل من طرف الجمعيات</div>
      ${tableToHTML('tbody-assoc-espace',['#','اسم الجمعية','تعيين الفضاءات','تاريخ البداية','تعيين العتاد','رقم الجرد'])}
      <div class="stitle" style="color:#BA7517;margin-top:.75rem"><span class="dot" style="background:#BA7517"></span>وضعية الفضاءات الرياضية</div>
      ${tableToHTML('tbody-assoc-sport',['#','اسم الجمعية','النشاط الرياضي','تعيين الفضاءات','اسم المؤطِّر','الحصص/الأسبوع'])}
    </div>
  </div>
</div>

<div class="part">
  <div class="ph" style="background:#FAECE7"><h2 style="color:#712B13">الجزء الرابع — الميزانية التقديرية للأنشطة</h2><span class="badge" style="background:#D85A30;color:#fff">4</span></div>
  <div class="pb">
    <div class="sec">
      <div class="stitle" style="color:#D85A30"><span class="dot" style="background:#D85A30"></span>جدول تقديري للمصاريف المطلوبة لتغطية الأنشطة</div>
      ${tableToHTML('tbody-depenses',['#','البند الرئيسي للنفقات','البند الفرعي للنفقات','وصف مختصر','المبلغ التقديري (دج)'])}
      <div style="text-align:left;margin-top:10px;padding:10px;background:#FAECE7;border-radius:8px;font-size:15px;font-weight:800;color:#D85A30">
        الإجمالي العام للميزانية التقديرية (النفقات): ${depTotal} دج
      </div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#D85A30"><span class="dot" style="background:#D85A30"></span>جدول يبيّن الإيرادات والمداخيل من الأنشطة والخدمات</div>
      ${tableToHTML('tbody-recettes',['#','البند الرئيسي','نوع النشاط أو الخدمة','وصف موجز','عدد المستفيدين','المبلغ المحصَّل (دج)'])}
      <div style="text-align:left;margin-top:10px;padding:10px;background:#E1F5EE;border-radius:8px;font-size:15px;font-weight:800;color:#1D9E75">
        المجموع العام للإيرادات: ${recTotal} دج
      </div>
    </div>
  </div>
</div>

<div class="part">
  <div class="ph" style="background:#EEEDFE"><h2 style="color:#3C3489">الجزء الخامس — التقييم ومؤشراته والملاحظات العامة</h2><span class="badge" style="background:#534AB7;color:#fff">5</span></div>
  <div class="pb">
    <div class="sec">
      <div class="stitle" style="color:#534AB7"><span class="dot" style="background:#534AB7"></span>المحور الأول — أنواع التقييم وآلياته</div>
      <div class="ff"><div class="fl">التقييم القبلي (التمهيدي) — قبل الانطلاق</div><div class="fv">${v('eval_pre')}</div></div>
      <div class="ff"><div class="fl">التقييم المرحلي (التكويني) — أثناء التنفيذ</div><div class="fv">${v('eval_form')}</div></div>
      <div class="ff"><div class="fl">التقييم النهائي (البعدي) — في الختام</div><div class="fv">${v('eval_post')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#534AB7"><span class="dot" style="background:#534AB7"></span>المحور الثاني — المؤشرات الكمية</div>
      <div class="grid3">
        <div class="fi"><div class="fl">عدد المشاركين المتوقع</div><div class="fv">${v('ind_participants')}</div></div>
        <div class="fi"><div class="fl">الأنشطة الدائمة المبرمجة</div><div class="fv">${v('ind_activites_perm')}</div></div>
        <div class="fi"><div class="fl">الأنشطة المؤقتة المبرمجة</div><div class="fv">${v('ind_activites_temp')}</div></div>
        <div class="fi"><div class="fl">الشراكات الجمعوية</div><div class="fv">${v('ind_partenariats')}</div></div>
        <div class="fi"><div class="fl">التظاهرات والمسابقات</div><div class="fv">${v('ind_evenements')}</div></div>
        <div class="fi"><div class="fl">برامج التوعية</div><div class="fv">${v('ind_sensibilisation')}</div></div>
        <div class="fi"><div class="fl">المشاريع الشبابية المدعومة</div><div class="fv">${v('ind_projets')}</div></div>
        <div class="fi"><div class="fl">زوار الفعاليات المفتوحة</div><div class="fv">${v('ind_visiteurs')}</div></div>
        <div class="fi"><div class="fl">نسبة الحضور المتوقعة</div><div class="fv">${v('ind_presence')}</div></div>
      </div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#534AB7"><span class="dot" style="background:#534AB7"></span>المحور الثاني — المؤشرات النوعية</div>
      <div class="ff"><div class="fl">قياس رضا الشباب عن الأنشطة</div><div class="fv">${v('qual_satisfaction')}</div></div>
      <div class="ff"><div class="fl">قياس تغيّر السلوكيات نحو الإيجابية</div><div class="fv">${v('qual_comportement')}</div></div>
      <div class="ff"><div class="fl">تقييم اكتساب المهارات الجديدة</div><div class="fv">${v('qual_competences')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#534AB7"><span class="dot" style="background:#534AB7"></span>ملاحظات عامة حول البرنامج التربوي</div>
      <div class="ff"><div class="fl">الصعوبات والعراقيل</div><div class="fv">${v('difficultes')}</div></div>
      <div class="ff"><div class="fl">التقدير العام لظروف تسيير المؤسسة</div><div class="fv">${v('appreciation')}</div></div>
      <div class="ff"><div class="fl">الاقتراحات والتوصيات لترقية النشاطات</div><div class="fv">${v('recommandations')}</div></div>
    </div>
    <div class="sec">
      <div class="stitle" style="color:#534AB7"><span class="dot" style="background:#534AB7"></span>التوقيعات والمصادقة</div>
      <div style="margin-bottom:.75rem;font-size:13px;color:#666">حُرِّر في: <strong>${v('lieu_sign')}</strong> — بتاريخ: <strong>${v('date_sign')}</strong></div>
      <div class="sign-row">
        <div class="sign-box">
          <div class="sign-label">توقيع مدير المؤسسة</div>
          <div class="sign-name">${v('dir_nom')}</div>
          <div class="sign-line">التوقيع والختم</div>
        </div>
        <div class="sign-box">
          <div class="sign-label">مصادقة مدير ديوان مؤسسات الشباب</div>
          <div class="sign-name">${v('dir_odej')}</div>
          <div class="sign-line">التوقيع والختم</div>
        </div>
        <div class="sign-box">
          <div class="sign-label">توقيع المفتش المنسق</div>
          <div class="sign-name">${v('inspecteur')}</div>
          <div class="sign-line">التوقيع</div>
        </div>
      </div>
    </div>
  </div>
</div>

</div>
<div class="doc-footer">${v('nom_inst')} — الموسم النشطوي ${v('saison')} — البرنامج التربوي — صدر بتاريخ ${new Date().toLocaleDateString('ar-DZ')}</div>
<\/body>
<\/html>`;

  window._lastOfficialDocHTML = doc;
  if (silent) return doc;

  const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'البرنامج_التربوي_' + (document.getElementById('nom_inst').value || 'مؤسسة') + '_' + (document.getElementById('saison').value || '2025') + '.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('✅ تم توليد الوثيقة الرسمية وتنزيلها!');
  return doc;
}


