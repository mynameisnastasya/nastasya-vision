/* A portable result for the person configuring a project. No remote storage. */
window.Paper = (() => {
  // Preserve the language of the linking portfolio without changing the public URLs.
  const from = document.referrer ? new URL(document.referrer) : null;
  const englishPortfolio = !!(from && from.origin === location.origin &&
    /\/en(?:\.html|\/[\w-]+\.html)$/.test(from.pathname));
  if (englishPortfolio) {
    document.addEventListener('DOMContentLoaded', () => {
      for (const link of document.querySelectorAll('a[href]')) {
        const url = new URL(link.href);
        if (url.origin !== location.origin) continue;
        if (url.hash.startsWith('#case-') && url.pathname.endsWith('/index.html')) {
          url.pathname = url.pathname.replace(/\/index\.html$/, '/en.html');
          link.href = url.href;
        } else if (/\/cases\/[\w-]+\.html$/.test(url.pathname)) {
          url.pathname = url.pathname.replace('/cases/', '/en/');
          link.href = url.href;
        }
      }
    }, {once:true});
  }
  const element = (tag, value, parent, css) => {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (css) node.className = css;
    if (parent) parent.append(node);
    return node;
  };
  function download(file, body, type = 'text/plain;charset=utf-8') {
    const link = element('a', '', document.body);
    link.href = URL.createObjectURL(body instanceof Blob ? body : new Blob([body], {type}));
    link.download = file;
    try { link.click(); }
    finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }
  }
  async function copy(text, status, english = false) {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = english ? 'Copied' : 'Текст скопирован';
    } catch {
      status.textContent = english ? 'Select and copy the text below.' : 'Скопируйте выделенный текст.';
      const field = element('textarea', '', status);
      field.setAttribute('aria-label', english ? 'Text to copy' : 'Текст для копирования');
      field.value = text;
      field.readOnly = true;
      field.select();
      field.focus();
    }
  }
  async function vector(svg, width, height) {
    const source = svg.cloneNode(true);
    source.setAttribute('width', width);
    source.setAttribute('height', height);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(source));
    await img.decode();
    return img;
  }
  function fillPhoto(ctx, image, x, y, w, h, cx=.5, cy=.5) {
    const width=image.naturalWidth, height=image.naturalHeight;
    const scale=Math.max(w/width,h/height);
    ctx.drawImage(image,(width-w/scale)*cx,(height-h/scale)*cy,w/scale,h/scale,x,y,w,h);
  }
  function wrapped(ctx, words, width) {
    const lines = [];
    let line = '';
    for (const word of String(words).split(/\s+/)) {
      const next = line ? line + ' ' + word : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    return [...lines, line];
  }
  async function render(canvas, dialog, {brand,title,rows,art,height=420,footer}) {
    await document.fonts.ready;
    const v = (key, fallback) => getComputedStyle(dialog).getPropertyValue(key).trim() || fallback;
    const ctx = canvas.getContext('2d');
    const ink = v('--print','#19211e'), accent = v('--stamp',ink), bg = v('--page','#fffaf0');
    const body = getComputedStyle(dialog).fontFamily;
    const font = '500 34px ' + body;
    ctx.font = font;
    const lines = rows.map(([key,val]) => [wrapped(ctx,key,322),wrapped(ctx,val,586)]);
    const count = lines.reduce((total,[a,b])=>total + Math.max(a.length,b.length),0);
    canvas.width = 1080;
    canvas.height = height + 360 + count*47 + lines.length*40;
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,1080,canvas.height);
    ctx.fillStyle = accent;
    ctx.font = '650 30px ' + body;
    ctx.fillText(brand.toUpperCase(),60,76,960);
    ctx.font = v('--title-weight','400') + ' 96px ' + v('--title-face',body);
    ctx.fillStyle = ink;
    ctx.fillText(title,56,192,960);
    if (art) {
      ctx.save();
      ctx.translate(60,240);
      ctx.beginPath();
      ctx.rect(0,0,960,height);
      ctx.clip();
      try { await art(ctx,960,height); }
      finally { ctx.restore(); }
    }
    let top = height + 276;
    ctx.fillStyle = ink;
    for (const [labels, values] of lines) {
      ctx.globalAlpha = .36;
      ctx.fillRect(60,top,960,2);
      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';
      ctx.font = font;
      labels.forEach((text,i)=>ctx.fillText(text,60,top+54+i*47,322));
      ctx.textAlign = 'right';
      ctx.font = '650 34px ' + body;
      values.forEach((text,i)=>ctx.fillText(text,1020,top+54+i*47,586));
      top += 40 + 47*Math.max(labels.length,values.length);
    }
    ctx.fillStyle = accent;
    ctx.textAlign = 'left';
    ctx.font = '600 28px ' + body;
    ctx.fillText(footer || brand,60,canvas.height-40,960);
  }
  function open(options) {
    const {brand,title,rows,tip,file,actions=[],english=false} = options;
    const text = options.text || [brand + ' · ' + title, '', ...rows.map(r=>r.join(' — ')), '', options.footer || tip].join('\n');
    const dialog = element('dialog', '', document.body,'paper');
    dialog.setAttribute('aria-labelledby','paper-heading');
    const pad = element('div','',dialog,'paper-pad');
    const preview = element('div','',pad,'sheet-view');
    const canvas = element('canvas','',preview);
    canvas.setAttribute('aria-hidden','true');
    const content = element('div','',pad,'copy-block');
    const close = element('button','×',content,'exit-paper');
    close.setAttribute('aria-label', english ? 'Close' : 'Закрыть');
    close.onclick = () => dialog.close();
    element('small',brand,content);
    const head = element('h2',title,content);
    head.id = 'paper-heading';
    const dl = element('dl','',content);
    for (const [label,value] of rows) {
      const item = element('div','',dl);
      element('dt',label,item);
      element('dd',String(value),item);
    }
    if (tip) element('p',tip,content);
    const bar = element('div','',content,'paper-actions');
    const status = element('div','',content,'status');
    status.setAttribute('role','status');
    const action = (label,run) => {
      const node = element('button',label,bar);
      node.type = 'button';
      node.onclick = () => run(status);
      return node;
    };
    actions.forEach(([label,run])=>action(label,run));
    const save = action(english ? 'Save PNG' : 'Скачать PNG', () => {
      canvas.toBlob(blob => {
        if (blob) download(file+'.png',blob);
        else download(file+'.txt',text);
      });
    });
    save.disabled = true;
    action(options.copyLabel || (english ? 'Copy text' : 'Скопировать текст'), () => copy(text,status,english));
    dialog.onclose = () => dialog.remove();
    dialog.onclick = event => { if (event.target===dialog) dialog.close(); };
    dialog.showModal();
    render(canvas,dialog,options).then(()=>save.disabled=false).catch(()=>{
      preview.hidden = true;
      preview.style.display='none';
      pad.style.display='block';
      save.disabled=false;
      save.textContent=english ? 'Save TXT' : 'Скачать TXT';
      save.onclick=()=>download(file+'.txt',text);
    });
  }
  const dateKey = date => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const dateLabel = date => date.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long',year:'numeric'});
  function calendar(file, start, end, title, details, allDay=false) {
    const format = date => dateKey(date).replaceAll('-','') + (allDay ? '' : 'T' + date.toTimeString().slice(0,8).replaceAll(':',''));
    const kind = allDay ? ';VALUE=DATE:' : ':';
    const clean = str => str.replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
    const lines = [
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nastasya Space//Planner//RU','BEGIN:VEVENT',
      'UID:'+file+'-'+format(start)+'-'+format(end)+'@nastasya.space',
      'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
      'DTSTART'+kind+format(start),'DTEND'+kind+format(end),
      'SUMMARY:'+clean(title),'DESCRIPTION:'+clean(details),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''
    ];
    const enc=new TextEncoder();
    const folded=lines.flatMap(line => {
      const parts=[]; let chunk='';
      for(const char of line){
        if(enc.encode(chunk+char).length>75){parts.push(chunk);chunk=' ';}
        chunk+=char;
      }
      return [...parts,chunk];
    });
    download(file+'.ics',folded.join('\r\n'),'text/calendar;charset=utf-8');
  }
  return {englishPortfolio,open,download,copy,vector,fillPhoto,calendar,dateKey,dateLabel};
})();
