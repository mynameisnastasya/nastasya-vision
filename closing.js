/* The exit shot. Keep the camera, hinge, hand and sleeve in 1536 × 1024
   studio coordinates, then project them into the responsive photo frame. */
function createClosing(section,invalidate){
  'use strict';
  const english = document.documentElement.lang === 'en';
  const el=sel=>section.querySelector(sel);
  const desk=el('#desk'),ctx=desk.getContext('2d',{alpha:false});
  const photo=el('.studio-desk img'),metal=new Image();
  const invite=el('.invite'),heading=el('h2'),email=el('.email-action'),messengers=el('.messengers');
  const copy=el('.copy-email'),notice=el('.copy-state');
  const clamp=n=>Math.max(0,Math.min(1,n));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,n)=>{const x=clamp((n-a)/(b-a));return x*x*(3-2*x)};
  const size=1536,base=1024;
  let W,H,dpr,finalX,finalY,finalScale,last,clean,timer;
  if(navigator.clipboard?.writeText){
    copy.hidden=false;
    copy.onclick=async()=>{
      clearTimeout(timer);
      try{
        await navigator.clipboard.writeText(email.querySelector('a span').textContent);
        notice.textContent=(english ? "Copied" : 'Скопировано');
      }catch{
        const range=document.createRange(),selection=getSelection();
        range.selectNodeContents(email.querySelector('a span'));
        selection.removeAllRanges();selection.addRange(range);
        notice.textContent=(english ? "Address selected" : 'Адрес выделен');
      }
      timer=setTimeout(()=>notice.textContent='',2000);
    };
  }
  function ready(){last=null;invalidate()}
  // The desk is at the very end of the page and loads on approach; its lid
  // texture follows, so neither competes with the portrait.
  const texture=()=>{if(!metal.src)metal.src='assets/aluminum.webp'};
  photo.addEventListener('load',()=>{clean=null;texture();ready()});
  if(photo.complete&&photo.naturalWidth)texture();
  metal.onload=ready;
  metal.fetchPriority='low';
  function resize(){
    const r=section.getBoundingClientRect(),f=photo.getBoundingClientRect();
    W=r.width;H=r.height;
    dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(3500000/(W*H)));
    finalX=f.left-r.left;finalY=f.top-r.top;finalScale=f.width/size;
    last=null;
  }

  // A clean jacket behind the articulated arm. Reuse the weave directly
  // above the wrist. Only this small patch is needed behind the moving lid.
  function jacket(){
    if(clean)return clean;
    const a=document.createElement('canvas');
    a.width=340;a.height=162;
    const c=a.getContext('2d');
    c.drawImage(photo,781,775,340,162,0,0,340,162);
    c.save();
    c.beginPath();
    c.moveTo(5,119);c.lineTo(18,64);c.lineTo(103,16);
    c.lineTo(205,16);c.lineTo(330,62);c.lineTo(335,144);
    c.lineTo(270,126);c.lineTo(262,115);c.lineTo(5,115);c.closePath();
    c.clip();
    c.drawImage(photo,781,657,340,140,0,12,340,144);
    const shade=c.createLinearGradient(0,8,0,120);
    shade.addColorStop(0,'#08070600');shade.addColorStop(1,'#08070688');
    c.fillStyle=shade;c.fillRect(0,0,340,162);
    c.restore();
    clean=a;
    return a;
  }

  // Perspective along the lid's local depth axis. The hinge itself stays put.
  function hinge(angle){
    const cos=Math.cos(angle),sin=Math.sin(angle);
    return function point(u,v){
      const z=v*cos,k=1/(1+.134*z);
      return [776-9*z+(316-2*v)*u*k,957-(393*v*sin+76*z)*k];
    };
  }
  // Share the header artwork with the metallic inlay on the laptop lid.
  const mark=document.getElementById('mark');
  const outline=new Path2D(mark.querySelector('path').getAttribute('d'));
  const dot=mark.querySelector('circle');
  outline.moveTo(dot.cx.baseVal.value+dot.r.baseVal.value,dot.cy.baseVal.value);
  outline.arc(dot.cx.baseVal.value,dot.cy.baseVal.value,dot.r.baseVal.value,0,Math.PI*2);
  function emblem(point,light){
    const [x,y]=point(0,.5),[x1,y1]=point(.1,.5),[x2,y2]=point(0,.6);
    ctx.save();
    ctx.transform((x1-x)/31.6,(y1-y)/31.6,(x-x2)/39.3,(y-y2)/39.3,x,y);
    const sheen=ctx.createLinearGradient(-40,-36,36,40);
    sheen.addColorStop(0,'#e8e6e0');sheen.addColorStop(.4,'#92928e');
    sheen.addColorStop(.63,'#fffef9');sheen.addColorStop(1,'#bab9b7');
    ctx.globalAlpha*=light;
    ctx.fillStyle=sheen;
    ctx.scale(1.32,1.32);
    ctx.translate(-26,-26);
    ctx.fill(outline,'evenodd');
    ctx.restore();
  }
  function lid(point,t,angle){
    const [x,y]=point(-1,1),[r]=point(1,1);
    const height=957-y,rad=18*height/396;
    const panel=new Path2D();
    panel.moveTo(460,956);panel.lineTo(x,y+rad);
    panel.quadraticCurveTo(x,y,x+18,y);panel.lineTo(r-18,y);
    panel.quadraticCurveTo(r,y,r,y+rad);panel.lineTo(1092,956);
    panel.lineTo(1090,959);panel.lineTo(462,959);panel.closePath();
    ctx.save();
    ctx.lineWidth=2.4;ctx.strokeStyle='#141316';ctx.stroke(panel);
    ctx.clip(panel);
    ctx.fillStyle='#575659';ctx.fillRect(450,y,650,height+4);
    if(metal.naturalWidth)ctx.drawImage(metal,12,115,750,353,455,y,645,height+3);
    const glow=smooth(.055,.29,t),reflection=1-Math.sin(angle);
    const shadow=ctx.createLinearGradient(760,y,773,958);
    shadow.addColorStop(0,'rgba(23,22,24,'+(.1+reflection*.53)+')');
    shadow.addColorStop(.68,'rgba(185,183,181,'+(.06+reflection*.21)+')');
    shadow.addColorStop(1,'rgba(28,26,28,'+(.22*(1-reflection))+')');
    ctx.fillStyle=shadow;ctx.fillRect(450,y,650,height+4);
    const ray=lerp(190,1300,smooth(.06,.47,t));
    const shine=ctx.createLinearGradient(ray-264,y,ray+188,973);
    shine.addColorStop(0,'#fbf8ef00');shine.addColorStop(.47,'#fbf8ef23');
    shine.addColorStop(1,'#fbf8ef00');
    ctx.fillStyle=shine;ctx.fillRect(450,y,650,height+4);
    ctx.fillStyle='rgba(18,19,17,'+(1-glow)+')';ctx.fillRect(450,y,650,height+4);
    emblem(point,smooth(.045,.16,t)*smooth(.035,.43,angle)*.9);
    ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,252,'+(.86*glow)+')';ctx.stroke(panel);
    ctx.restore();
  }
  // The fingertips follow the upper rail. Rotate the wrist a little as
  // the lid tilts, then solve the sleeve angle back to the elbow on the desk.
  const hand=new Path2D(`M809 898 Q809 893 815 881 Q821 867 832 853
    Q846 828 855 825 L888 810 Q907 799 912 797 Q918 794 925 797 L931 801
    Q940 798 948 802 L1023 839 Q1045 849 1061 851
    C1101 853 1111 891 1083 899 L1055 902
    Q1046 891 1030 893 Q998 895 982 885 L952 864
    Q940 857 925 860 L900 882 Q884 902 873 902 Q866 902 863 898
    Q864 892 871 883 L860 896 Q852 907 831 903 L830 900
    Q822 904 809 898 Z`);
  const sleeve=new Path2D(`M1054 845 Q1047 834 1056 826 C1071 812 1096 800 1138 796
    C1269 770 1414 816 1425 866 L1425 897 Q1423 916 1402 921
    L1086 938 Q1069 937 1052 898
    C1093 894 1107 870 1054 845 Z`);
  function arm(point,angle,t){
    const lift=Math.sin(angle);
    const [tx,ty]=point(.263,1);
    const x=tx+21*lift,y=ty+13+34*lift;
    const rotation=-.19*lift;
    const wristX=x+232*Math.cos(rotation)+32*Math.sin(rotation);
    const wristY=y+232*Math.sin(rotation)-32*Math.cos(rotation);
    const dx=1350-13*lift-wristX,dy=859-44*lift-wristY;
    ctx.save();ctx.translate(wristX,wristY);
    ctx.rotate(Math.atan2(dy,dx)+.039);ctx.scale(Math.hypot(dx,dy)/278,1+.14*lift);
    ctx.translate(-1072,-870);
    ctx.clip(sleeve);ctx.drawImage(photo,983,778,450,178,983,778,450,178);
    ctx.restore();

    lid(point,t,angle);
    ctx.save();
    ctx.translate(x,y);ctx.rotate(rotation);ctx.translate(-840,-902);
    const shade=ctx.createRadialGradient(883,882,4,883,882,91);
    shade.addColorStop(0,'#0f0a0888');shade.addColorStop(1,'#0f0a0800');
    ctx.fillStyle=shade;
    ctx.save();ctx.translate(900,891);ctx.scale(1.58,.48);
    ctx.translate(-900,-891);ctx.fillRect(788,788,200,200);ctx.restore();
    ctx.clip(hand);
    ctx.drawImage(photo,803,790,305,121,803,790,305,121);
    ctx.restore();
  }
  function draw(t){
    const w=Math.round(W*dpr),h=Math.round(H*dpr);
    if(desk.width!==w||desk.height!==h){desk.width=w;desk.height=h}
    const pull=smooth(.055,.50,t),pan=smooth(W/H<.74 ? .555:.47,.882,t);
    // Logarithmic dolly from the monogram to a medium shot. Settle into
    // the same framing as the unanimated fallback, including on rotation.
    const near=Math.max(W/446,H/246);
    const mid=Math.min(W/612,H/1090);
    const s=Math.exp(lerp(lerp(Math.log(near),Math.log(mid),pull),Math.log(finalScale),pan));
    const cameraX=lerp(W/2,finalX+776*finalScale,pan);
    const cameraY=lerp(lerp(H/2,H-264*mid,pull),finalY+760*finalScale,pan);
    const left=cameraX-776*s,top=Math.max(H-base*s,cameraY-760*s);
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle='#fbfafa';ctx.fillRect(0,0,w,h);
    ctx.setTransform(dpr*s,0,0,dpr*s,left*dpr,top*dpr);
    if(left>0)ctx.drawImage(photo,0,0,5,base,-left/s-2,0,left/s+4,base);
    const more=(W-left)/s-size;
    if(more>0)ctx.drawImage(photo,size-5,0,5,base,size-2,0,more+4,base);
    ctx.drawImage(photo,0,0);
    const angle=1.554*(1-smooth(.372,.814,t));
    if(angle>.0001){
      ctx.save();
      ctx.globalAlpha=smooth(0,.010,angle);
      ctx.drawImage(jacket(),781,775);
      ctx.save();
      ctx.globalAlpha*=smooth(.035,.29,angle);
      ctx.save();
      ctx.beginPath();ctx.moveTo(1093,887);ctx.lineTo(1260,904);
      ctx.quadraticCurveTo(1190,931,1105,934);ctx.closePath();
      ctx.clip();ctx.drawImage(photo,1088,876,180,34,1088,885,180,50);
      ctx.restore();
      ctx.restore();
      arm(hinge(angle),angle,t);
      ctx.restore();
    }
  }
  function reveal(element,x){
    element.style.opacity=x;
    element.style.transform=x<1?'translateY('+((1-x)*34)+'px)':'';
  }
  function render(q,simple){
    const t=simple?1:q;
    if(t===last)return;
    last=t;
    section.classList.toggle('settled',t>.978);
    invite.inert=t<.87;
    reveal(heading,smooth(.742,.886,t));
    reveal(email,smooth(.802,.945,t));
    reveal(messengers,smooth(.845,.978,t));
    if(ctx&&photo.naturalWidth&&finalScale){
      draw(t);section.classList.add('rendered');
    }
  }
  return {resize,render};
}
