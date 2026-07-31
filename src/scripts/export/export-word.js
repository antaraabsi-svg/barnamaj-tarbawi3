// ─── EXPORT AS WORD (HTML with Word namespace) ───
function exportWord() {
  closeModal('modal-word');
  
  const inst = v('nom_inst') || 'مؤسسة الشباب';
  const saison = v('saison') || '';
  const commune = v('commune') || '';
  const daira = v('daira') || '';
  const docVersion = nextDocVersion();
  const verifyCode = genVerificationCode();
  
  // Helper: build a simple table for Word
  function wordTable(tbodyId, headers) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody || tbody.rows.length === 0) return '<p style="color:#888;font-style:italic">لا توجد بيانات.</p>';
    let t = '<table dir="rtl" align="right" border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:11pt;direction:rtl;text-align:right;mso-table-lspace:0;mso-table-rspace:0">';
    t += '<tr style="background:#1D9E75">' + headers.map(h => `<th style="color:#fff;font-weight:bold;text-align:right;padding:6px 8px;mso-bidi-font-family:Arial">${escHTML(h)}</th>`).join('') + '</tr>';
    Array.from(tbody.rows).forEach((row, ri) => {
      t += `<tr style="background:${ri%2===0?'#ffffff':'#f0faf6'}">`;
      Array.from(row.cells).forEach((cell, ci) => {
        if (ci < row.cells.length - 1) {
          const inp = cell.querySelector('input,select,textarea');
          const val = inp ? (inp.value || '—') : (cell.textContent.trim() || '—');
          t += `<td style="padding:6px 8px;border:1px solid #ccc;text-align:right;mso-bidi-font-family:Arial">${escHTML(val)}</td>`;
        }
      });
      t += '</tr>';
    });
    return t + '</table>';
  }

  function wv(id) { const el = document.getElementById(id); return el ? escHTML(el.value || '—') : '—'; }
  function wChecked() {
    return escHTML(Array.from(document.querySelectorAll('input[name="mahwar"]:checked')).map(c=>c.value).join(' — ') || '—');
  }
  
  function section(title, color, content) {
    return `<div dir="rtl" style="margin-bottom:20px;page-break-inside:avoid;text-align:right">
      <h2 style="background:${color};color:#fff;padding:8px 14px;font-size:13pt;margin:0 0 10px 0;border-radius:4px;text-align:right">${title}</h2>
      ${content}
    </div>`;
  }
  
  function field2(label, val) {
    return `<tr><td style="font-weight:bold;color:#555;padding:5px 10px;width:35%;border:1px solid #ddd;background:#f9f9f7;text-align:right;mso-bidi-font-family:Arial">${label}</td><td style="padding:5px 10px;border:1px solid #ddd;text-align:right;mso-bidi-font-family:Arial">${val}</td></tr>`;
  }
  function fields(...pairs) {
    let t = '<table dir="rtl" align="right" border="0" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:10px;direction:rtl;text-align:right">';
    for (let i=0;i<pairs.length;i+=2) t += field2(pairs[i], pairs[i+1]);
    return t + '</table>';
  }
  
  const depTotal = document.getElementById('total-dep').textContent;
  const recTotal = document.getElementById('total-rec').textContent;
  
  const wordHTML = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40" lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>البرنامج التربوي — ${inst}</title>
<!--[if gte mso 9]>
<xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml>
<![endif]-->
<style>
  @page { size: A4; margin: 2cm; }
  body { font-family: 'Arial', sans-serif; font-size: 12pt; direction: rtl; text-align: right; color: #1a1a1a; mso-bidi-language: AR-DZ; }
  h1 { font-size: 18pt; color: #085041; text-align: center; border-bottom: 3px solid #1D9E75; padding-bottom: 8px; }
  h2 { font-size: 13pt; margin-bottom: 10px; text-align: right; }
  h3 { font-size: 11pt; color: #185FA5; margin: 12px 0 6px; border-right: 4px solid #185FA5; padding-right: 8px; text-align: right; }
  p { margin: 4px 0; line-height: 1.6; text-align: right; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 10.5pt; direction: rtl; text-align: right; }
  th, td { text-align: right; mso-bidi-font-family: Arial; }
  .cover { text-align: center; padding: 20px; background: #E1F5EE; border-radius: 6px; margin-bottom: 20px; }
  .meta { font-size: 10pt; color: #555; margin-top: 8px; }
  .sign-table td { border: 1px solid #ccc; padding: 30px 20px; text-align: center; font-weight: bold; }
<\/style>
</head>
<body dir="rtl" style="direction:rtl;text-align:right">

<div class="cover" dir="rtl">
  <h1>البرنامج التربوي لمؤسسة الشباب</h1>
  <p style="font-size:14pt;font-weight:bold;color:#085041">${v('type_institution')} — ${inst}</p>
  <p class="meta">الموسم النشطوي: ${saison} | ${commune} — ${daira}</p>
  <p class="meta">تاريخ الإعداد: ${wv('date_sign')} | المدير: ${wv('dir_nom')}</p>
  <p class="meta">📄 النسخة رقم: ${docVersion} — 🔑 رمز التحقق: ${verifyCode}</p>
  <p style="font-size:9pt;color:#888;margin-top:8px">الجمهورية الجزائرية الديمقراطية الشعبية — وزارة الشباب — ديوان مؤسسات الشباب</p>
</div>

${section('الجزء الأول — الإطار العام للبرنامج التربوي', '#1D9E75', `
  <h3>الهدف العام</h3>
  <p>${wv('objectif_general')}</p>
  <h3>الأهداف الطويلة المدى</h3>
  <p>1. ${wv('obj_long1')}</p>
  <p>2. ${wv('obj_long2')}</p>
  <p>3. ${wv('obj_long3')}</p>
  <h3>الأهداف القصيرة المدى</h3>
  <p>1. ${wv('obj_short1')}</p>
  <p>2. ${wv('obj_short2')}</p>
  <p>3. ${wv('obj_short3')}</p>
  <h3>المحاور التربوية المعتمدة</h3>
  <p>${wChecked()}</p>
  <h3>الأهداف التربوية التفصيلية</h3>
  ${fields('الإعلام وتوجيه الشباب', wv('obj_info'), 'تنشيط الشباب وتنمية قدراتهم', wv('obj_animation'), 'تعزيز المواطنة والمشاركة المجتمعية', wv('obj_citoyennete'))}
  <h3>آليات التنفيذ والنتائج المنتظرة</h3>
  ${fields('آليات التنفيذ', wv('aliyat'), 'النتائج المنتظرة', wv('resultats'))}
`)}

${section('الجزء الثاني — الإطار الخاص بالمؤسسة', '#185FA5', `
  <h3>بيانات التعريف الأساسية</h3>
  ${fields('نوع المؤسسة', wv('type_institution'), 'اسم المؤسسة', wv('nom_inst'), 'البلدية', wv('commune'), 'الدائرة الإدارية', wv('daira'), 'العنوان الكامل', wv('adresse'), 'رقم الهاتف', wv('tel_inst'), 'البريد الإلكتروني', wv('email_inst'), 'الإنترنت/Wifi', wv('wifi'))}
  <h3>البنايات والهياكل</h3>
  ${fields('المساحة الكلية', wv('surface_totale')+' م²', 'المساحة المبنية', wv('surface_batie')+' م²', 'نوع البناء', wv('type_construction'), 'برنامج الإنجاز', wv('prog_realisation'), 'تاريخ التدشين', wv('date_inauguration'), 'دخول حيز الخدمة', wv('date_service'), 'عدد القاعات', wv('nb_salles'), 'عدد المكاتب', wv('nb_bureaux'), 'عدد الأسرة', wv('nb_lits'), 'الوسط', wv('milieu'))}
  <h3>المدير والوكيل الفرعي والمندوب المحلي</h3>
  ${fields('مدير المؤسسة', wv('dir_nom'), 'الرتبة / الدرجة', wv('dir_grade')+' / '+wv('dir_echelon'), 'المستخدم', wv('dir_employeur'), 'تاريخ التعيين في المنصب', wv('dir_date_poste'), 'هاتف المدير', wv('dir_tel'), 'الوكيل الفرعي', wv('vak_nom')+' — '+wv('vak_grade'), 'المندوب المحلي للشباب', wv('del_nom')+' — '+wv('del_grade'))}
  <h3>وضعية المستخدمين حسب الرتب والأسلاك</h3>
  ${fields('إجمالي الإطارات البيداغوجية', wv('nb_ped_total')+' (ديوان: '+wv('nb_ped_odej')+' — مديرية: '+wv('nb_ped_djs')+')', 'الأسلاك المشتركة', wv('nb_comm_total')+' (ديوان: '+wv('nb_comm_odej')+' — مديرية: '+wv('nb_comm_djs')+')', 'موظفو البلدية', wv('nb_mun')+' (منشطون: '+wv('nb_mun_anim')+')', 'المتعاقدون مع الجمعية', wv('nb_conv_total')+' (منشطون: '+wv('nb_conv_anim')+')')}
  <h3>جدول (أ) — الإطارات البيداغوجية</h3>${wordTable('tbody-bida',['#','الاسم واللقب','الرتبة','الوظيفة','المستخدم','ميدان النشاط','النشاط'])}
  <h3>جدول (ب) — التأطير الإداري</h3>${wordTable('tbody-admin',['#','الاسم واللقب','الرتبة','الوظيفة','المستخدم','المهام'])}
  <h3>جدول (ج) — المتعاقدون والمتطوعون</h3>${wordTable('tbody-benv',['#','الاسم واللقب','المؤهل','النوع','النشاط','المهام'])}
  <h3>جدول (د) — تأطير الجمعيات الشريكة</h3>${wordTable('tbody-assoc',['#','الاسم واللقب','الجمعية','المؤهل','ميدان النشاط','الفئة العمرية'])}
  <h3>تشكيلة اللجنة البيداغوجية</h3>${wordTable('tbody-ljnbida',['#','الاسم واللقب','الصفة / العضوية','رقم وتاريخ مقرر التعيين'])}
  <h3>التجهيزات والبنية التحتية</h3>
  ${fields('المكاتب الإدارية', wv('etat_bureaux'), 'الإنارة', wv('etat_eclairage'), 'الأثاث', wv('etat_mobilier'), 'العتاد البيداغوجي', wv('etat_ped'), 'التدفئة والمكيف', wv('chauffage_clim'), 'الغاز والكهرباء', wv('gaz_elec'), 'الماء', wv('eau'), 'النظافة', wv('proprete'), 'تجهيزات علمية', wv('eq_sci'), 'تجهيزات فنية وثقافية', wv('eq_art'), 'تجهيزات رياضية', wv('eq_sport'), 'إعلام رقمي', wv('eq_num'))}
  <h3>الوسائل المادية المطلوبة</h3>${wordTable('tbody-besoins-mat',['#','التجهيز المطلوب','الوصف','العدد','التخصيص','الغرض'])}
  <h3>التجهيزات البيداغوجية المطلوبة</h3>${wordTable('tbody-besoins-ped',['#','التجهيز المطلوب','الوصف','العدد','التخصيص','الغرض'])}
`)}

${section('الجزء الثالث — مخطط العمل السنوي', '#BA7517', `
  <h3>حصيلة الموسم السابق — إجمالي المنخرطين: ${wv('total_membres_prev')}</h3>
  <h3>أ — حصيلة الأنشطة الدائمة</h3>${wordTable('tbody-bilan-perm',['#','النشاط','عدد النوادي','عدد المنخرطين','عدد المؤطرين','المجموع'])}
  <h3>ب — حصيلة الأنشطة المؤقتة</h3>${wordTable('tbody-bilan-temp',['#','النشاط','عدد النوادي','عدد المنخرطين','عدد المؤطرين','المجموع'])}
  <h3>ج — المشاركة في الفعاليات والمسابقات</h3>${wordTable('tbody-bilan-comp',['#','نوع التظاهرة','نوع النشاط','الجهة المنظمة','المستوى','النتائج'])}
  <h3>أ — الأنشطة الدائمة المبرمجة</h3>${wordTable('tbody-perm',['#','رقم الميدان','رقم النادي','اسم النادي','التوقيت','شروط الانخراط','الحقوق (دج)'])}
  <h3>ب — الأنشطة المؤقتة والترفيهية</h3>${wordTable('tbody-temp',['#','تسمية النشاط','الفترة الزمنية','التاريخ المتوقع','الشروط','المبلغ (دج)'])}
  <h3>ج — رزنامة الإعلام والاستقبال</h3>${wordTable('tbody-info',['#','نوع العملية','الفترة','التاريخ','الأهداف','الفئة'])}
  <h3>د — خلية الإصغاء ووقاية الصحة</h3>${wordTable('tbody-ecoute',['#','نوع العملية','الفترة','التاريخ','الأهداف','الفئة'])}
  <h3>هـ — برنامج الرحلات والتبادلات</h3>${wordTable('tbody-voyages',['#','نوع العملية','المكان','الفترة','الأهداف','الفئة'])}
  <h3>و — النشاطات الرياضية والتسلية</h3>${wordTable('tbody-sport',['#','نوع العملية','الفترة','التاريخ','الأهداف','الفئة'])}
  <h3>ي — الاستعدادات للمسابقات</h3>${wordTable('tbody-compet',['#','الفعالية','الفترة','التاريخ','الأهداف','الفئة'])}
  <h3>ك — برنامج الاحتفال بالأعياد</h3>${wordTable('tbody-fetes',['#','المناسبة','التاريخ','العمليات','الأهداف','الفئة'])}
  <h3>م — الأنشطة المؤطَّرة من طرف الجمعيات</h3>${wordTable('tbody-conv',['#','نوع النشاط','الجمعية','الطابع','المؤهلات','أسباب الشراكة'])}
  <h3>ن — الخدمات خارج الميزانية (OHB)</h3>${wordTable('tbody-ohb',['#','نوع الخدمة','الشروط','الفضاءات','السعر (دج)','ملاحظات'])}
  <h3>التنظيم البيداغوجي</h3>
  ${fields('المشاريع البيداغوجية', wv('nb_proj_ped')+' — '+wv('etat_proj_ped'), 'اللجنة البيداغوجية', wv('ljn_exist')+' — '+wv('ljn_active'), 'نقطة إعلام الشباب (PIJ)', wv('pij_exist'), 'خلية الإصغاء والوقاية الصحية', wv('cel_exist')+' — أيام تحسيسية: '+wv('cel_nb'), 'نوادي الشباب', wv('clubs_exist')+' — العدد: '+wv('clubs_nb'), 'جلسات الحوار', wv('dialogue_exist')+' — العدد: '+wv('dialogue_nb'))}
  <h3>الجمعيات المتعاقدة مع الديوان</h3>${wordTable('tbody-assoc-conv',['#','تسمية الجمعية','الرئيس','الطابع','نوع النشاط','الاعتماد','الاتفاقية','النشاطات','المنخرطون','المؤهلات'])}
  <h3>الجمعيات غير المتعاقدة</h3>${wordTable('tbody-assoc-libre',['#','اسم الجمعية','الاعتماد','الطابع','الرئيس','نوع النشاط'])}
`)}

${section('الجزء الرابع — الميزانية التقديرية للأنشطة', '#D85A30', `
  <h3>جدول النفقات التقديرية</h3>
  ${wordTable('tbody-depenses',['#','البند الرئيسي','البند الفرعي','وصف مختصر','المبلغ التقديري (دج)'])}
  <p style="font-weight:bold;font-size:12pt;color:#D85A30;text-align:left;margin-top:8px">الإجمالي العام للنفقات: ${depTotal} دج</p>
  <h3>جدول الإيرادات والمداخيل</h3>
  ${wordTable('tbody-recettes',['#','البند الرئيسي','نوع النشاط','وصف موجز','عدد المستفيدين','المبلغ المحصَّل (دج)'])}
  <p style="font-weight:bold;font-size:12pt;color:#1D9E75;text-align:left;margin-top:8px">المجموع العام للإيرادات: ${recTotal} دج</p>
`)}

${section('الجزء الخامس — التقييم والملاحظات', '#534AB7', `
  <h3>آلية التقييم — الأنواع الثلاثة</h3>
  ${fields('التقييم القبلي (التمهيدي)', wv('eval_pre'), 'التقييم المرحلي (التكويني)', wv('eval_form'), 'التقييم النهائي (البعدي)', wv('eval_post'))}
  <h3>المؤشرات الكمية</h3>
  ${fields('عدد المشاركين المتوقع', wv('ind_participants'), 'الأنشطة الدائمة', wv('ind_activites_perm'), 'الأنشطة المؤقتة', wv('ind_activites_temp'), 'الشراكات الجمعوية', wv('ind_partenariats'), 'التظاهرات والمسابقات', wv('ind_evenements'), 'برامج التوعية', wv('ind_sensibilisation'))}
  <h3>الملاحظات العامة</h3>
  ${fields('الصعوبات والعراقيل', wv('difficultes'), 'التقدير العام لظروف التسيير', wv('appreciation'), 'الاقتراحات والتوصيات', wv('recommandations'))}
`)}

<div dir="rtl" style="page-break-inside:avoid;margin-top:30px;text-align:right">
  <h2 style="color:#085041;border-bottom:2px solid #1D9E75;padding-bottom:6px">التوقيعات والمصادقة</h2>
  <p style="margin-bottom:15px">حُرِّر في: <strong>${wv('lieu_sign')}</strong> — بتاريخ: <strong>${wv('date_sign')}</strong></p>
  <table dir="rtl" class="sign-table" style="width:100%;border-collapse:collapse;direction:rtl">
    <tr>
      <td style="border:1px solid #ccc;padding:50px 20px;text-align:center;width:33%">
        <strong>توقيع مدير المؤسسة</strong><br><br>${wv('dir_nom')}
        <br><br><br>التوقيع والختم
      </td>
      <td style="border:1px solid #ccc;padding:50px 20px;text-align:center;width:33%">
        <strong>مصادقة مدير الديوان</strong><br><br>${wv('dir_odej')}
        <br><br><br>التوقيع والختم
      </td>
      <td style="border:1px solid #ccc;padding:50px 20px;text-align:center;width:33%">
        <strong>توقيع المفتش المنسق</strong><br><br>${wv('inspecteur')}
        <br><br><br>التوقيع
      </td>
    </tr>
  </table>
</div>

<\/body>
<\/html>`;

  const blob = new Blob([wordHTML], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'البرنامج_التربوي_' + (inst || 'مؤسسة').replace(/[\/:*?"<>|]/g,'_') + '_' + (saison || '') + '.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('📝 تم توليد ملف Word وتنزيله!');
}



