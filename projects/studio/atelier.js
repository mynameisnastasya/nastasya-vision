/* Shared, local-only controls. Each collection supplies its own calculations and drawings. */
(() => {
  'use strict';
  const id = name => document.getElementById(name);
  const slug = document.body.dataset.project;
  const fields = Array.from(document.querySelectorAll('[data-control]'));
  const inputs = i => Array.from(fields[i].querySelectorAll('input'));
  const fmt = n => Number(n).toLocaleString('ru-RU',{maximumFractionDigits:2});
  const rub = n => fmt(n) + ' ₽';
  const pad = n => String(n).padStart(2,'0');
  const minutes = s => s.split(':').reduce((h,m) => 60 * Number(h) + Number(m));
  const time = n => {
    const t = Math.round(n + 1440) % 1440;
    return pad(Math.floor(t / 60)) + ':' + pad(t % 60) + (n >= 1440 ? ' (+1 день)' : n < 0 ? ' (накануне)' : '');
  };
  const duration = m => (m >= 60 ? Math.floor(m / 60) + ' ч ' : '') + ((m % 60 || !m) ? (m % 60) + ' мин' : '');
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
  const word = (n,a,b,c) => n % 100 >= 11 && n % 100 <= 14 ? c : n % 10 === 1 ? a : n % 10 >= 2 && n % 10 <= 4 ? b : c;
  const read = (f,i) => {
    const all=inputs(i);
    switch(f.dataset.control) {
      case 'radio': case 'color': return all.findIndex(x => x.checked);
      case 'range': return all[0].valueAsNumber;
      case 'check': return all.flatMap((x,j)=>x.checked?[j]:[]);
      default: return all[0].value.trim();
    }
  };
  const radio = (i,value) => inputs(i).forEach((input,j) => input.checked = value === j);
  const set = (i,v) => {
    const [el] = inputs(i);
    el.value = v;
    const output=fields[i].querySelector('output');
    if(output) {
      output.value = fmt(v) + output.dataset.unit;
      el.style.setProperty('--fill', (v - Number(el.min)) * 100 / (el.max - el.min) + '%');
      el.setAttribute('aria-valuetext',output.value);
    }
  };
  const option = (i,n) => inputs(i)[n].nextElementSibling.textContent;
  const show = (i,on) => { fields[i].hidden = !on; };
  const shot = n => {
    const frame=document.querySelector('.visual-opt');
    if (!frame) return;
    frame.hidden = n < 0;
    Array.from(frame.children).forEach((child,i)=> child.hidden = n !== i);
  };
  // SVG primitives take static paths or bounded numeric parameters. Dynamic labels are escaped.
  const accent='var(--accent)', ink='var(--ink)', fg='currentColor';
  const svg = (data,h=128,w=340) => '<svg viewBox="0 0 '+w+' '+h+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+data+'</svg>';
  const path = (d,attrs='') => '<path d="'+d+'" '+attrs+'/>';
  const rect = (x,y,w,h,r=0,fill='none',attrs='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+attrs+'/>';
  const dot = (x,y,r=4,fill=accent,attrs='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attrs+'/>';
  const label = (x,y,txt,cls='',anchor='middle') => '<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="'+anchor+'">'+escape(txt)+'</text>';
  const group = (data,attr) => '<g '+attr+'>'+data+'</g>';
  const loop = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  let rebuild, chosen;
  const button = (name,fn) => {
    const b=document.createElement('button');
    b.type='button';
    b.textContent=name;
    b.onclick=()=>{fn();rebuild(-2);};
    id('extra').append(b);
    return b;
  };
  const save = id('save');
  const render = (name,description,stats,visual='',opts={}) => {
    id('answer').textContent=name;
    id('explain').textContent=description;
    id('stats').replaceChildren(...stats.map(([l,v])=>{
      const div=document.createElement('div');
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=l;
      dd.textContent=v;
      div.append(dt,dd);
      return div;
    }));
    id('picture').setAttribute('aria-hidden','true');
    id('picture').innerHTML=visual;
    save.disabled=!!opts.invalid;
    chosen={name,description,stats,...opts};
  };
  // Native buttons over chart segments mirror the labelled controls on the page.
  const zones = items => {
    const chart=id('picture');
    const drawing=chart.firstElementChild;
    if(!drawing || !items.length)return;
    chart.removeAttribute('aria-hidden');
    drawing.setAttribute('aria-hidden','true');
    const wrap=document.createElement('div');
    wrap.className='chart';
    wrap.append(drawing);
    items.forEach(([name,left,top,w,h,active,select],i)=>{
      const hit=document.createElement('button');
      hit.type='button';hit.className='segment';
      hit.setAttribute('aria-label',name);
      if(active!=null) hit.setAttribute('aria-pressed',!!active);
      Object.assign(hit.style,{left:left+'%',top:top+'%',width:w+'%',height:h+'%'});
      hit.onclick=()=>{
        const focused=document.activeElement===hit;
        select();
        if(focused) chart.querySelectorAll('.segment')[i]?.focus({preventScroll:true});
      };
      wrap.append(hit);
    });
    chart.append(wrap);
  };
  const choose=(field,value)=>inputs(field)[value].click();
  const bands = (field,vertical=false) => {
    const all=inputs(field), span=100/all.length;
    zones(all.map((input,i)=>[option(field,i),vertical?0:span*i,vertical?span*i:0,
      vertical?100:span,vertical?span:100,input.checked,()=>choose(field,i)]));
  };
  const download = (content,extension,type) => {
    const url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;a.download=slug+'.'+extension;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  };
  const table = rows => {
    let csv=id('csv');
    if(!csv) {
      csv=document.createElement('button');
      csv.type='button';csv.id='csv';
      csv.textContent='Таблица CSV ↓';
      save.after(csv);
    }
    csv.onclick=()=>download('\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n'),'csv','text/csv');
  };
  const mount = handlers => {
    const state=Object.create(null);
    const handler = handlers[slug];
    if (!handler) return;
    rebuild = changed => {
      fields.forEach((f,i)=>{if(f.dataset.control==='range')set(i,inputs(i)[0].value);});
      if (fields.some((f,i)=>f.dataset.control==='time' && !inputs(i)[0].validity.valid)) {
        render('Уточните время','Для расчёта укажите часы и минуты.',[],'',{invalid:true});
        return;
      }
      handler(fields.map(read),state,changed,rebuild);
    };
    document.querySelector('.inputs').addEventListener('input',e=>{
      const f=e.target.closest('fieldset');
      if(f) rebuild(fields.indexOf(f));
    });
    document.querySelectorAll('[data-pick]').forEach(a=>{
      a.addEventListener('click',e=>{
        if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return;
        const [field,value]=a.dataset.pick.split(',').map(Number);
        choose(field,value);
      });
    });
    rebuild(-1);
    save.addEventListener('click',()=>{
      if(!chosen || save.disabled)return;
      const settings=fields.flatMap((f,i)=>{
        if(f.hidden) return [];
        const value=read(f,i), type=f.dataset.control;
        let text = value;
        if(type==='range')text=f.querySelector('output').value;
        if(type==='radio'||type==='color')text=value<0?'':option(i,value);
        if(type==='check')text=value.map(j=>option(i,j)).join(', ');
        return text?[f.querySelector('legend').textContent+' — '+text]:[];
      });
      const notes = chosen.file || [
        document.querySelector('.wordmark span').textContent,
        document.querySelector('#use h2').textContent,'',
        ...settings,'',chosen.name,chosen.description,'',
        ...chosen.stats.map(([l,v])=>l+' — '+v),
        chosen.more || ''
      ].join('\n');
      download(notes,chosen.file?'svg':'txt',chosen.file?'image/svg+xml':'text/plain');
    });
  };
  window.atelier={id,fields,inputs,fmt,rub,pad,minutes,time,duration,escape,word,radio,set,option,show,shot,accent,ink,fg,svg,path,rect,dot,label,group,loop,button,render,zones,bands,choose,table,mount};
})();

// Keep the credit linked to the same edition of the portfolio. No storage.
(() => {
  if(!document.referrer)return;
  const from=new URL(document.referrer);
  if(from.origin!==location.origin || !/\/en(?:\.html|\/[a-z0-9-]+\.html|\/(?:guides|services)\/[^/]+\.html)$/.test(from.pathname))return;
  const credit=document.querySelector('footer a[href*="/lab/"]');
  if(!credit)return;
  const dest=new URL(credit.href);
  if(dest.origin!==location.origin)return;
  dest.pathname=dest.pathname.replace('/lab/','/en/');
  credit.href=dest.href;
  credit.textContent='Design · Nastasya';
  credit.lang='en';
  credit.hreflang='en';
})();
