'use strict';

// Loaded on demand. The browser builds the booklet locally, including the drawing.
window.saveMatrixPDF = async (result, chapters, arcana, drawing) => {
  const W = 450, H = 675, margin = 34, inner = W - margin*2;
  const {date, nodes} = result;
  const doc = new window.jspdf.jsPDF({unit:'pt',format:[W,H], compress:true, putOnlyUsedFonts:true});
  doc.setProperties({title:'Твоя матрица · ' + date, subject:'Демонстрационный разбор', author:'iamtattimua'});
  for (const [name, content] of Object.entries(window.matrixFonts)) {
    doc.addFileToVFS(name+'.ttf',content);
    doc.addFont(name+'.ttf',name,'normal');
  }
  const berry = '#882044', plum = '#341929', muted = '#634353', gold = '#9B5A29';
  const style = (font,size,color) => doc.setFont(font,'normal').setFontSize(size).setTextColor(color);
  function text(line,x,y,font='sans',size=13,color=plum,align='left') {
    style(font,size,color).text(line,x,y,{align});
  }
  function block(content,x,y,width,size=13,font='sans',color=plum,leading=1.44) {
    style(font,size,color);
    const lines = doc.splitTextToSize(content, width);
    doc.text(lines, x,y,{lineHeightFactor:leading});
    return y + lines.length*size*leading;
  }
  const rule = y => doc.setDrawColor('#DCB5B3').setLineWidth(.6).line(margin,y,W-margin,y);
  function sheet(index) {
    if (index > 1) doc.addPage([W,H]);
    doc.setFillColor(index===2 ? '#FFF9F4' : '#FFF2F1').rect(0,0,W,H,'F');
    doc.setLineWidth(.65).setDrawColor('#DCB5B3').roundedRect(13,13,W-26,H-26,14,14);
    text('iamtattimua',margin,46,'display',22);
    text(date,W-margin,44,'bold',11,berry,'right');
    rule(59);
    rule(618);
    text('Демо-разбор  ·  22 аркана',margin,641,'sans',10,muted);
    text('0' + index + '  /  03',W-margin,641,'bold',10,berry,'right');
  }

  const loadImage = src => new Promise((resolve,reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
  const svg = drawing.cloneNode(true);
  svg.querySelector('.m-petals').remove();
  svg.setAttribute('width','1050');
  svg.setAttribute('height','1050');
  const [chart, art] = await Promise.all([
    loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))),
    loadImage(window.matrixPrintArt).catch(() => null)
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1050;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFF2F1';
  ctx.fillRect(0,0,1050,1050);
  ctx.fillStyle = '#fff8ee';
  ctx.beginPath();
  ctx.arc(525,525,477,0,Math.PI*2);
  ctx.fill();
  ctx.drawImage(chart,0,0,1050,1050);
  const diagram = canvas.toDataURL('image/jpeg',.95);
  function jewel(i,x,y,w) {
    if (!art) return;
    const half = art.naturalWidth / 2;
    canvas.width = canvas.height = half;
    ctx.drawImage(art,(i%2)*half,Math.floor(i/2)*half,half,half,0,0,half,half);
    doc.addImage(canvas.toDataURL('image/png'),'PNG',x,y,w,w,'art'+i,'FAST');
  }

  sheet(1);
  text('Твоя матрица судьбы',W/2,114,'italic',39,berry,'center');
  doc.addImage(diagram,'JPEG',75,135,300,300);
  jewel(3,62,149,56);
  jewel(2,315,365,71);
  text('В ЦЕНТРЕ МАТРИЦЫ',margin,463,'bold',10,gold);
  text(nodes.center + ' · ' + arcana[nodes.center].name,margin,500,'display',32);
  block(arcana[nodes.center].portrait,margin,528,inner,13);

  sheet(2);
  text('Четыре темы',margin,112,'italic',39,berry);
  jewel(1,344,64,70);
  chapters.slice(0,4).forEach(([title,n,[copy]],i) => {
    const y = 167+i*116;
    text(title,margin,y,'display',24);
    text(n + ' · ' + arcana[n].name,W-margin,y-2,'bold',11,berry,'right');
    block(copy,margin,y+24,inner,12.3,'sans',plum,1.4);
    if (i < 3) rule(y+87);
  });

  sheet(3);
  text('Твой Reels',margin,112,'italic',39,berry);
  jewel(3,357,72,49);
  const [, n, [hook, script, delivery]] = chapters[4];
  text('ПЕРВАЯ ФРАЗА',margin,160,'bold',10,gold);
  let y = block(hook,margin,193,inner,23,'italic',berry,1.12)+23;
  text('КАК СНЯТЬ',margin,y,'bold',10,gold);
  y = block(script,margin,y+26,inner,13)+22;
  text('ТВОЯ ПОДАЧА   ·   ' + n + '  ' + arcana[n].name.toUpperCase(),margin,y,'bold',10,gold);
  block(delivery,margin,y+26,inner,13);
  rule(489);
  jewel(1,310,519,97);
  jewel(0,321,496,76);
  block('Подстрой слова под свою историю. Что бы ты рассказала об этом подруге?',margin,519,265,14,'bold',berry);
  block('Матрица — повод поразмышлять о себе. Оставь то, что тебе близко.',margin,580,263,11,'sans',muted);

  doc.save('iamtattimua-matrix.pdf');
};
