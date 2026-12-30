/* Calibrated camera in iris diameters. Each layer is registered to the same
   pupil. Only paint while the camera is moving, at the viewport resolution. */
function createLens(canvas, portrait, redraw) {
  const ctx = canvas.getContext('2d', {alpha:true});
  if (!ctx) return null;
  const clamp = v => Math.min(1,Math.max(0,v));
  const smooth = (a,b,x) => { const f=clamp((x-a)/(b-a));return f*f*(3-2*f) };
  const mix=(a,b,t)=>a+(b-a)*t;
  const eye = new Image(), iris = new Image();
  let macro, texture, w,h,diag,side,originX,originY,dpr;
  // Feather the edges of the two optical inserts. Their centre stays sharp.
  function feather(source, cx,cy,rx,ry,inner) {
    const c=document.createElement('canvas');
    c.width=source.naturalWidth;c.height=source.naturalHeight;
    const g=c.getContext('2d');
    if (!g) return null;
    g.drawImage(source,0,0);
    g.globalCompositeOperation='destination-in';
    g.translate(cx,cy);g.scale(rx,ry);
    const vignette=g.createRadialGradient(0,0,0,0,0,1);
    vignette.addColorStop(0,'#000');vignette.addColorStop(inner,'#000');
    vignette.addColorStop(inner+(1-inner)*.5,'#0008');vignette.addColorStop(1,'#0000');
    g.fillStyle=vignette;g.fillRect(-2,-2,4,4);
    return c;
  }
  eye.onload=()=>{macro=feather(eye,767,529,764,492,.56);redraw()};
  iris.onload=()=>{texture=feather(iris,622,600,616,590,.55);redraw()};
  portrait.addEventListener("load",redraw);
  eye.fetchPriority=iris.fetchPriority='low';
  // 400 KB of close-ups is needed only for the flight. The portrait goes first;
  // reduced motion has no flight and never downloads them.
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  function closeups(){
    if(eye.src || still.matches || !portrait.naturalWidth)return;
    eye.src="assets/eye.webp";iris.src="assets/iris.webp";
  }
  // Warm the lens for a scroll or an eye activation, not every tap or Tab.
  // Keyboard scrolling and restored positions are covered by render().
  function warm() {
    if (still.matches || scrollY > innerHeight) return;
    if (portrait.naturalWidth) closeups();
    else portrait.addEventListener('load', closeups, {once:true});
  }
  for (const type of ['wheel','touchmove']) {
    addEventListener(type, warm, {passive:true, once:true});
  }
  for (const target of document.querySelectorAll('.pupil-target, .seal')) {
    target.addEventListener('pointerenter', warm, {once:true});
    target.addEventListener('focus', warm, {once:true});
  }
  const pupil=[704.2,373.5], nativeDiameter=37.8;
  function resize(){
    const box=canvas.getBoundingClientRect(), face=portrait.getBoundingClientRect();
    w=box.width;h=box.height;diag=Math.hypot(w,h);side=face.width;
    originX=face.left-box.left+pupil[0]*side/1254;
    originY=face.top-box.top+pupil[1]*side/1254;
    dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(3100000/(w*h)));
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.imageSmoothingEnabled=true;
  }
  function layer(img,x,y,k,alpha=1,rot=0) {
    if(alpha<=0 || !img || !img.width) return;
    ctx.save();ctx.globalAlpha=alpha;ctx.rotate(rot);
    ctx.drawImage(img,-x*k,-y*k,(img.naturalWidth||img.width)*k,(img.naturalHeight||img.height)*k);
    ctx.restore();
  }
  function render(p){
    if (p > 0 && p < 1 && !eye.src) closeups();
    const near=smooth(0,.325,p);
    const start=side*nativeDiameter/1254;
    const progress=(p<.08?p*p/.16:p-.04)/.929;
    const d=start*Math.pow(diag*3.72/start,progress);
    const cx=mix(originX,w*.5,near),cy=mix(originY,h*.5,near);
    const sel=smooth(.16,.38,p), reveal=smooth(.49,.764,p);
    ctx.clearRect(0,0,w,h);
    ctx.save();ctx.translate(cx,cy);
    const angle=-.063*smooth(.12,.53,p)+.068*smooth(.53,.79,p);
    const onEye=macro && d>diag*.48;
    if(!onEye && portrait.naturalWidth)layer(portrait,pupil[0],pupil[1],d/nativeDiameter,1,angle);
    if(macro && sel>0 && d<diag*1.65){
      const roll=angle-.053*(1-near*.2)+.044*reveal;
      layer(onEye?eye:macro,767,529,d/298,onEye?1:sel,roll);
    }
    if(texture && reveal>0){
      const magnify=mix(.795,1,reveal);
      const k=d*magnify/1254;
      // The iris sits behind the cornea. Detail at the outer rim stays in
      // focus longer, as the camera crosses the plane of the pupil.
      layer(d>diag*1.5?iris:texture,622,600,k,reveal,.073*(1-reveal));
      const light=smooth(.47,.69,p)*(1-smooth(.69,.8,p));
      if(light>0) {
        const radius=d*magnify*.56;
        const glow=ctx.createRadialGradient(0,0,0,0,0,radius);
        glow.addColorStop(.28,'rgba(0,0,0,0)');
        glow.addColorStop(.38,'rgba(239,228,130,.11)');
        glow.addColorStop(.66,'rgba(54,135,110,.1)');
        glow.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=glow;ctx.globalAlpha=light;ctx.fillRect(-w,-h,w*2,h*2);
      }
    }
    ctx.restore();
    // Only the dark pupil becomes a window into the next scene.
    return Math.min(diag*.55,d*.16*smooth(.67,.819,p));
  }
  return {resize,render};
}
