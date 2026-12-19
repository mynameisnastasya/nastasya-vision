(() => {
const $ = id => document.querySelector(id), toggle = $('.silk-toggle');
const silk = (() => {
  const cv = $('#silk');
  const flat = () => { toggle.hidden=true; return { start() {}, stop() {} }; };
  let gl = null;
  try { gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); } catch (e) {}
  if (!gl) return flat();
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
  float fold(vec2 p,float s){return sin(p.x*1.6+p.y*.7+s)+.6*sin(p.x*2.9-p.y*1.4+s*1.4)+.22*sin(p.x*4.4+p.y*2.6-s*.9);}
  void main(){
    vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*2.2;
    float s=t*.22;
    p+=vec2(m.x*.35,m.y*.25);
    p.y+=.35*sin(p.x*.8+s*.7);
    p.x+=.25*sin(p.y*1.1-s*.5);
    float h=fold(p,s);
    float e=.02;
    float hx=fold(p+vec2(e,0.),s)-h;float hy=fold(p+vec2(0.,e),s)-h;
    vec3 n=normalize(vec3(-hx/e*.26,-hy/e*.26,1.));
    vec3 L=normalize(vec3(-.5+m.x*.3,.6+m.y*.2,.75));
    float dif=max(dot(n,L),0.);
    float spec=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),26.);float rim=pow(1.-max(n.z,0.),2.);
    vec3 deep=vec3(.13,.03,.055);vec3 wine=vec3(.42,.105,.17);vec3 rose=vec3(.93,.72,.74);
    vec3 col=mix(deep,wine,smoothstep(.15,.95,dif));
    col+=rose*spec*.48;col+=vec3(.55,.2,.26)*rim*.3;
    col+=vec3(.06,.015,.02)*h;
    float v=1.-smoothstep(.2,1.35,length((uv-vec2(r.x>r.y?.62:.5,.55))*vec2(1.,1.2)));
    col*=.55+.55*v;
    gl_FragColor=vec4(col,1.);
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return flat();
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uM = gl.getUniformLocation(pr, 'm');
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = .5 - e.clientY / innerHeight; }, { passive: true });
  let raf = 0, run = false;
  let last=0, elapsed=0;
  const size = () => {
    const q = Math.min(devicePixelRatio || 1, 1.5) * .7;
    const w = Math.max(1, Math.round(cv.clientWidth * q)), hh = Math.max(1, Math.round(cv.clientHeight * q));
    if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; gl.viewport(0, 0, w, hh); }
  };
  const draw = now => {
    if(run && last)elapsed+=Math.min(50,now-last); last=now; size();
    mouse.x += (mouse.tx - mouse.x) * .04; mouse.y += (mouse.ty - mouse.y) * .04;
    gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, elapsed/1000+7.3); gl.uniform2f(uM, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = now => { if(now - last > 30)draw(now); if (run) raf = requestAnimationFrame(loop); };
  draw(performance.now());
  addEventListener('resize', () => draw(performance.now()));
  return {
    start() { if (run) return; run = true; raf = requestAnimationFrame(loop); },
    stop() { run = false; cancelAnimationFrame(raf); }
  };
})();

let visible=false, paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sync(){
  toggle.classList.toggle('still',paused);
  const en=document.documentElement.lang==='en';
  toggle.setAttribute('aria-label',paused ? (en?'Play animation':'Включить анимацию') : (en?'Pause animation':'Остановить анимацию'));
  if(visible&&!document.hidden&&!paused)silk.start();else silk.stop();
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe($('#silk'));
toggle.onclick=()=>{paused=!paused;sync()};
document.addEventListener('visibilitychange',sync);
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{paused=e.matches;sync()});
sync();
})();
