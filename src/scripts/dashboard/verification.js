// ════════════════════════════════════════════════════════════════
//  7 و 8) رقم الإصدار وبصمة/رمز التحقق من الوثيقة
// ════════════════════════════════════════════════════════════════
function nextDocVersion(){
  let n = parseInt(_safeStorage.getItem('prog_tarbawi_doc_version') || '0', 10) + 1;
  _safeStorage.setItem('prog_tarbawi_doc_version', String(n));
  return n;
}
function simpleHash32(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function genVerificationCode(){
  const seed = dTxt('nom_inst')+'|'+dTxt('saison')+'|'+dTxt('dir_nom')+'|'+dTxt('commune')+'|'+new Date().toISOString().slice(0,10);
  const h = simpleHash32(seed).toString(36).toUpperCase();
  const padded = (h + '0000000000').slice(0, 10);
  return padded.match(/.{1,5}/g).join('-');
}
function genIdenticonSVG(seedStr, size){
  size = size || 64;
  const hash = simpleHash32(seedStr || 'default-seed');
  const cell = size/5;
  const hue = hash % 360;
  const color = `hsl(${hue},55%,42%)`;
  let cells = '';
  for(let row=0; row<5; row++){
    for(let col=0; col<3; col++){
      const bitIndex = (row*3+col) % 30;
      const bit = (hash >>> bitIndex) & 1;
      if(bit){
        cells += `<rect x="${col*cell}" y="${row*cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
        if(col<2){
          const mirrorCol = 4-col;
          cells += `<rect x="${mirrorCol*cell}" y="${row*cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
        }
      }
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="border-radius:8px;background:#f4f3ef" role="img" aria-label="بصمة تحقق بصرية فريدة لهذه الوثيقة">${cells}</svg>`;
}

