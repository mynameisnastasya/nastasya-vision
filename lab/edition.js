(()=>{
const path=new URL('art/',document.currentScript.src), css=new URL('edition.css',document.currentScript.src)
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
class NVStudy extends HTMLElement{
connectedCallback(){
 if(this.shadowRoot)return
 const key=this.dataset.key,root=this.attachShadow({mode:'open'})
 root.innerHTML='<link rel="stylesheet" href="'+css+'"><section class="studio '+key+'"></section>'
 const panel=root.querySelector('section'), $=s=>panel.querySelector(s), all=s=>[...panel.querySelectorAll(s)]
 const show=h=>panel.innerHTML=h, act=(s,f)=>$(s).onclick=f
 const slide=(s,min,max,v,label)=>'<input type="range" class="'+s+'" min="'+min+'" max="'+max+'" value="'+v+'" aria-label="'+label+'">'
 const group=(name,opts)=>'<div class="opts '+name+'">'+opts.map((x,i)=>'<button aria-pressed="'+(!i)+'">'+x+'</button>').join('')+'</div>'
 const select=(name,fn)=>all('.'+name+' button').forEach((el,i,list)=>el.onclick=()=>{list.forEach(b=>b.setAttribute('aria-pressed',b===el));fn(i)})
 const pop=s=>{if(!reduce.matches)$(s)?.animate([{transform:'translateY(10px)',opacity:.3},{transform:'none',opacity:1}],{duration:320,easing:'ease-out'})}
 const num=n=>n.toLocaleString('ru-RU')
 const image=(cls='picture')=>'<img class="'+cls+'" alt="" src="'+new URL(key+'.webp',path)+'" draggable="false">'
 const flip=(s,update)=>{let el=$(s);if(reduce.matches){update();return}el.getAnimations().forEach(a=>a.cancel());let a=el.animate([{transform:'perspective(850px) rotateY(0deg)'},{transform:'perspective(850px) rotateY(90deg)'}],{duration:195,easing:'ease-in'});a.onfinish=()=>{update();el.animate([{transform:'perspective(850px) rotateY(-90deg)'},{transform:'perspective(850px) rotateY(0deg)'}],{duration:255,easing:'ease-out'})}}
 this.clean=[]
 const repeated=(fn,ms)=>{const handle=setInterval(fn,ms);this.clean.push(()=>clearInterval(handle));return handle}
 const pauseOnHide=fn=>{const f=()=>{if(document.hidden)fn()};document.addEventListener('visibilitychange',f);this.clean.push(()=>document.removeEventListener('visibilitychange',f))}
 this.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true})
 this.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation()})


 if(key==='noctil'){
 show(`<div class="row"><em>NOCTIL</em><small>МОРФО　 /　 × 2,8</small></div><div class="wing" tabindex="0" role="group" aria-label="Лупа, перемещайте стрелками">${image()}<div class="glass">${image()}</div></div>${group('spots',['Кромка','Жилки','Чешуйки'])}<p aria-live="polite" class="detail"></p>`)
 let x,y;const target=$('.wing'),lens=$('.glass'),points=[[16,26],[68,39],[38,68]],info=['Белые точки тянутся вдоль тёмного края.','На синем фоне видны тонкие тёмные линии.','Здесь хорошо видна зернистая фактура.']
 function aim(u,v,instant=false){x=Math.max(10,Math.min(90,u));y=Math.max(15,Math.min(85,v));lens.classList.toggle('smooth',!instant);lens.style.left=x+'%';lens.style.top=y+'%';lens.querySelector('img').style.left=(50-x*8.75)+'%';lens.querySelector('img').style.top=(50-y*8.75/1.5)+'%'}
 const go=i=>{aim(...points[i]);$('.detail').textContent=info[i];pop('.detail')}
 select('spots',go);go(0)
 function manual(a,b){aim(a,b,true);all('.spots button').forEach(b=>b.setAttribute('aria-pressed','false'));$('.detail').textContent='Свободный просмотр под лупой'}
 function move(e){const r=target.getBoundingClientRect();manual((e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height)}
 target.onpointerdown=e=>{target.setPointerCapture(e.pointerId);move(e)}
 target.onpointermove=e=>{if(target.hasPointerCapture(e.pointerId))move(e)}
 target.onkeydown=e=>{let d={ArrowDown:[0,4],ArrowUp:[0,-4],ArrowLeft:[-4,0],ArrowRight:[4,0]}[e.key];if(d){e.preventDefault();manual(x+d[0],y+d[1])}}
 }
 if(key==='rytm'){
 const patterns=['100010000010001010101010','100101000010001011011011','100100100010010110101101']
 show(`<div class="row"><b>RYTM 08</b><output>108 BPM</output></div><div class="pads">${Array.from({length:24},(_,i)=>`<button aria-label="${['Бочка','Малый барабан','Хай-хэт'][Math.floor(i/8)]}, шаг ${i%8+1}"></button>`).join('')}</div><div class="row"><small>Бочка / Малый / Хэт</small><button class="clear">Очистить</button></div>${slide('bpm',65,165,108,'Темп')}${group('pattern',['Пульс','Брейк','Синкопа'])}<button class="start main">▶　Играть</button>`)
 let ctx,timer,pos=0,playing=false
 const pads=all('.pads button')
 const paint=pattern=>pads.forEach((b,i)=>b.setAttribute('aria-pressed',pattern[i]==='1'))
 const unsel=()=>all('.pattern button').forEach(b=>b.setAttribute('aria-pressed','false'))
 paint(patterns[0]);select('pattern',i=>{paint(patterns[i]);pop('.pads')})
 act('.clear',()=>{unsel();paint('')})
 pads.forEach(b=>b.onclick=()=>{unsel();b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')})
 $('.bpm').oninput=e=>$('output').textContent=e.target.value+' BPM'
 function tone(i){let t=ctx.currentTime,g=ctx.createGain(),o
 if(i===0){o=ctx.createOscillator();o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(46,t+.12);o.connect(g)}
 else{let a=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.21),ctx.sampleRate),data=a.getChannelData(0);for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;o=ctx.createBufferSource();o.buffer=a;let f=ctx.createBiquadFilter();f.type=i===1?'bandpass':'highpass';f.frequency.value=i===1?1400:7300;o.connect(f);f.connect(g)}
 g.gain.setValueAtTime([.29,.18,.075][i],t);g.gain.exponentialRampToValueAtTime(.0001,t+[.2,.145,.065][i]);g.connect(ctx.destination);o.start(t);o.stop(t+.21)}
 function tick(){if(!playing)return;pads.forEach((b,i)=>{let hit=i%8===pos;b.classList.toggle('now',hit);if(hit&&b.getAttribute('aria-pressed')==='true')tone(Math.floor(i/8))});pos=(pos+1)%8;timer=setTimeout(tick,30000/Number($('.bpm').value))}
 function stop(){playing=false;clearTimeout(timer);$('.start').textContent='▶　Играть';pads.forEach(b=>b.classList.remove('now'))}
 act('.start',async()=>{if(playing){stop();return}ctx??=new AudioContext();playing=true;await ctx.resume();if(playing){$('.start').textContent='Ⅱ　Пауза';tick()}})
 pauseOnHide(stop);this.clean.push(()=>{stop();ctx?.close()})
 }


if(key==='ponzu'){
 show(`<header>${image()}<div><b>PONZU</b><br>Мисо-рамен　520 ₽</div></header><div class="cart">Острота${group('heat',['Без чили','Остро','Огонь'])}<div class="extras"><button aria-pressed="false">Яйцо　+70 ₽</button><button aria-pressed="false">Нори　+50 ₽</button></div><button class="main check"></button></div><div class="till" hidden><div class="bill"></div><button class="main edit">Изменить заказ</button></div>`)
 let hot=0,extras=all('.extras button'),price=520
 const active=b=>b.getAttribute('aria-pressed')==='true'
 function sum(){price=520+extras.reduce((n,b,i)=>n+(active(b)?[70,50][i]:0),0);$('.check').textContent='Проверить чек　'+price+' ₽';pop('.check')}
 select('heat',i=>{hot=i;pop('header img')});extras.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!active(b));sum()});sum()
 act('.check',()=>{$('.cart').hidden=true;$('.till').hidden=false;$('.bill').innerHTML=`ДЕМО　/　${['БЕЗ ЧИЛИ','ОСТРО','ОГОНЬ'][hot]}<hr>Мисо-рамен　520 ₽<br>${extras.filter(active).map(b=>b.textContent).join('<br>')}<hr>ИТОГО　${price} ₽`;if(!reduce.matches)$('.bill').animate([{transform:'translateY(-100%)'},{transform:'none'}],{duration:530,easing:'ease-out'})})
 act('.edit',()=>{$('.cart').hidden=false;$('.till').hidden=true;pop('.cart')})
}
if(key==='sirra'){
 show(`<div class="riad">${image()}<b>Май 2027</b></div><div class="days">${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(s=>`<small>${s}</small>`).join('')}${'<i></i>'.repeat(5)}${Array.from({length:31},(_,i)=>`<button aria-label="${i+1} мая">${i+1}</button>`).join('')}</div><div class="row"><span>140 € / ночь</span><output></output></div>`)
 let a=8,b=13
 const days=all('.days button')
 function draw(){days.forEach((d,i)=>{let day=i+1;d.disabled=!!b&&day===31;d.classList.toggle('mid',day>a&&day<b);d.setAttribute('aria-pressed',day===a||day===b);d.style.animationDelay=(day-a)*19+'ms'})
 $('output').textContent=b?`${a}–${b} мая　·　${num((b-a)*140)} €`:'Выберите выезд';pop('output')}
 days.forEach((d,i)=>d.onclick=()=>{if(i===30&&b)return;if(b||i+1<=a){a=i+1;b=0}else b=i+1;draw()});draw()
}
if(key==='flux'){
 show(`${group('date',['12 июня','13 июня'])}<article></article><button class="main turn"></button>`)
 let day=0,back=false
 function render(){
 $('article').innerHTML=`<div class="row"><b>FLUX</b><small>${day+12} / 06　·　${back?'B':'A'}</small></div>`+(back?`<div class="gigs"><small>${day?'ЗАЛ 02':'АНГАР 04'}　/　ВХОД ${day?'19:00':'20:00'}</small>${(day?['19:30　PANNO','21:20　PULSE','23:40　KRILL']:['20:30　NORI','22:15　SONAR','00:10　DUNE']).map(s=>`<strong>${s}</strong>`).join('')}</div>`:image())+`<div class="code"></div><small>ОБРАЗЕЦ　/　БЕЗ ПРАВА ВХОДА</small>`
 $('.turn').textContent=back?'↻　К обложке':'↻　Смотреть программу'}
 render();select('date',i=>{day=i;render();pop('article')});act('.turn',()=>flip('article',()=>{back=!back;render()}))
}
if(key==='puff'){
 show(`<div class="ring">${image()}</div><b></b><output></output>${group('dur',['10 сек','15 мин','25 мин'])}<div class="row"><button class="main run"></button><button class="reset">Сбросить</button></div>`)
 let total=10,left=10,start=0,running=false,id
 function tick(){
 if(running)left=Math.max(0,(start-Date.now())/1000)
 if(!left){running=false;clearInterval(id);if(!$('b').classList.contains('finished'))pop('b')}
 $('b').classList.toggle('finished',left===0);$('.ring').classList.toggle('moving',running)
 let t=Math.ceil(left);$('b').textContent=[Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0')).join(':')
 $('.ring').style.setProperty('--fill',(1-left/total)*360+'deg')
 $('output').textContent=!left?'Готово! Время отдохнуть':running?'Я рядом. Продолжайте':left===total?'С чего начнём?':'Пауза. Я подожду'
 $('.run').textContent=running?'Пауза':!left?'Ещё раз':left===total?'Начать':'Продолжить'}
 const reset=()=>{running=false;clearInterval(id);left=total;tick()};select('dur',i=>{total=[10,900,1500][i];reset();pop('b')})
 act('.reset',reset);act('.run',()=>{if(running){tick();running=false;clearInterval(id)}else{running=true;start=Date.now()+(left||total)*1000;id=setInterval(tick,90)}tick()})
 this.clean.push(()=>clearInterval(id));tick()
}
if(key==='kroma'){
 show(`<div class="row"><b>KROMA</b><output></output></div><div class="chair">${image()}${image('second')}<i>↔</i>${slide('split',0,100,48,'Доля красной обивки')}</div>${group('color',['Ультрамарин','Хвоя','Графит'])}`)
 select('color',i=>$('.second').style.filter=['hue-rotate(235deg)','hue-rotate(144deg) brightness(.75)','grayscale(1) brightness(.72)'][i])
 function update(){let v=$('.split').value;$('.chair').style.setProperty('--size',v+'%');$('output').textContent='Красный　'+v+'%'}
 $('.split').oninput=update;update()
}


if(key==='typeplay'){
 show(`<canvas width="1080" height="1350" aria-label="Предпросмотр плаката"></canvas><div class="row"><input maxlength="10" value="ВОЛНА" aria-label="Слово для постера"><button class="pause"></button></div>${group('tones',['Лайм','Кобальт','Роза'])}<div class="row"><span>Темп</span>${slide('rate',1,12,5,'Темп волны')}</div><button class="main save">Скачать PNG ↓</button>`)
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),palettes=[['#dcff38','#171811'],['#2029dc','#f6efe0'],['#ffc3dd','#9d092f']]
 let phase=0,index=0,playing=!reduce.matches,prev=0,frame,visible=true
 function draw(){
 const [paper,ink]=palettes[index],letters=Array.from($('input').value.trim().toUpperCase()||'!'),w=1040/letters.length
 ctx.fillStyle=paper;ctx.fillRect(0,0,1080,1350);ctx.fillStyle=ink;ctx.font='900 200px Arial, sans-serif';ctx.textAlign='center'
 for(let j=0;j<6;j++)letters.forEach((c,i)=>{
 let top=j=>20+j*218+(j===0||j===6?0:72*Math.sin(j*1.33+i*.85+phase))
 let m=ctx.measureText(c),h=top(j+1)-top(j)-9,hi=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 ctx.save();ctx.translate(20+(i+.5)*w,top(j));ctx.scale((w-6)/Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/(hi||146));ctx.fillText(c,0,m.actualBoundingBoxAscent);ctx.restore()})
 }
 function step(t){if(playing&&visible&&t-prev>26){phase+=Math.min(55,t-prev)*Number($('.rate').value)*.00048;prev=t;draw()}frame=requestAnimationFrame(step)}
 const obs=new IntersectionObserver(entries=>visible=entries[0].isIntersecting);obs.observe(canvas)
 function label(){$('.pause').textContent=playing?'Пауза':'Запуск'}
 act('.pause',()=>{playing=!playing;label()});select('tones',i=>{index=i;draw()});$('input').oninput=draw
 act('.save',()=>{const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='typeplay.png';a.click()})
 draw();label();frame=requestAnimationFrame(step);this.clean.push(()=>{cancelAnimationFrame(frame);obs.disconnect()})
}
if(key==='hoyde'){
 show(`<div class="peak">${image()}<b>HØYDE</b></div><div class="row"><strong></strong><output></output></div><svg viewBox="-6 -6 432 140" aria-label="Профиль маршрута"><path fill="currentColor" opacity=".12"/><polyline fill="none" stroke="#888" stroke-width="2"/><polyline class="trail" fill="none" stroke="#ff5037" stroke-width="4"/><circle r="6" fill="#ff5037" stroke="white" stroke-width="2"/></svg>${slide('km',0,420,175,'Положение на маршруте')}<button class="main tour">▶　Обзор маршрута</button>`)
 const heights=[119,97,100,74,60,69,63,38,39,19,3,35,30,64,84],points=heights.map((v,i)=>[i*30,v])
 $('polyline').setAttribute('points',points.join(' '));$('path').setAttribute('d','M0,128 L'+points.join(' ')+' L420,128 Z')
 let dist=175,timer
 const format=x=>x.toFixed(1).replace('.',',')
 function paint(){const i=Math.min(13,Math.floor(dist/30)),f=dist/30-i,y=heights[i]*(1-f)+heights[i+1]*f
 $('.trail').setAttribute('points',points.slice(0,i+1).join(' ')+` ${dist},${y}`);$('circle').setAttribute('cx',dist);$('circle').setAttribute('cy',y)
 $('strong').textContent=num(Math.round(2174-y*9))+' м';$('output').textContent='Осталось '+format((420-dist)/50)+' км';$('.km').value=dist}
 function stop(){clearInterval(timer);timer=0;$('.tour').textContent=dist>=420?'↻　Ещё раз':'▶　Обзор маршрута'}
 $('.km').oninput=e=>{dist=+e.target.value;stop();paint()};act('.tour',()=>{if(timer){stop();return}if(dist>=420)dist=0;$('.tour').textContent='Ⅱ　Пауза';timer=setInterval(()=>{dist++;paint();if(dist>=420)stop()},22)})
 paint();this.clean.push(stop);pauseOnHide(stop)
}
if(key==='orfe'){
 show(`<div class="jewel">${image()}<span></span></div><div class="row"><label for="letters">Инициалы</label><input id="letters" maxlength="3" autocomplete="off"><small></small></div>${group('serif',['Антиква','Курсив','Гротеск'])}<button class="main turn"></button>`)
 let side=0;const letters=['ND','AM'],style=[0,1],field=$('#letters')
 function engrave(){let t=$('.jewel span');t.textContent=letters[side];t.style.fontFamily=style[side]===2?'Onest,sans-serif':'Georgia,serif';t.style.fontStyle=style[side]===1?'italic':'normal';t.style.fontSize=letters[side].length>=3?'10cqw':'13cqw'}
 function update(){field.value=letters[side];all('.serif button').forEach((b,i)=>b.setAttribute('aria-pressed',i===style[side]));$('small').textContent=side?'Оборот':'Лицевая';$('.turn').textContent=side?'↻　На лицевую сторону':'↻　На оборот';engrave()}
 select('serif',i=>{style[side]=i;engrave()});field.oninput=()=>{letters[side]=field.value;engrave()};act('.turn',()=>flip('.jewel',()=>{side=1-side;update()}));update()
}


}
disconnectedCallback(){this.clean?.forEach(fn=>fn())}
}
customElements.define('nv-study',NVStudy)
})()
;(()=>{
const zoom=document.querySelector('.board #zoom'),modal=document.querySelector('dialog[aria-label="Экраны крупно"]')
if(!zoom||!modal)return
zoom.onclick=document.querySelector('.board .long').onclick=()=>{modal.showModal();modal.scrollTo(0,0)}
modal.querySelector('button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
})()
