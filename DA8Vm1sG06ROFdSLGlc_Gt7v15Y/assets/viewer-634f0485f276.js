(()=>{function Dh(i,e,t,n){return t>n?[i-60,e-86,t+60,n+168]:[i-86,e-60,t+168,n+60]}var hr="171",ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iu=0,sc=1,su=2;var rc=1,da=2,di=3,Ai=0,rn=1,Kt=2,Ci=0,cs=1,oc=2,ac=3,lc=4,ru=5,Hi=100,ou=101,au=102,lu=103,cu=104,hu=200,uu=201,fu=202,du=203,Vo=204,Ho=205,pu=206,mu=207,gu=208,_u=209,xu=210,yu=211,vu=212,bu=213,Mu=214,pa=0,ma=1,ga=2,hs=3,_a=4,xa=5,ya=6,va=7,cc=0,Su=1,wu=2,Ri=0,Tu=1,Au=2,Eu=3,ba=4,Cu=5,Ru=6,Pu=7;var hc=300,ys=301,vs=302,Ma=303,Sa=304,no=306,Gi=1e3,ai=1001,Qs=1002,Tn=1003,wa=1004;var bs=1005;var cn=1006,ur=1007;var pi=1008;var jn=1009,uc=1010,fc=1011,fr=1012,Ta=1013,$i=1014,mi=1015,Qi=1016,Aa=1017,Ea=1018,Ms=1020,dc=35902,pc=1021,mc=1022,fn=1023,gc=1024,_c=1025,ls=1026,us=1027,xc=1028,Ca=1029,yc=1030,Ra=1031;var Pa=1033,io=33776,so=33777,ro=33778,oo=33779,Ia=35840,Da=35841,La=35842,Ua=35843,Na=36196,Fa=37492,Ba=37496,Oa=37808,ka=37809,za=37810,Va=37811,Ha=37812,Ga=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,Ka=37818,Za=37819,ja=37820,Ja=37821,ao=36492,$a=36494,Qa=36495,vc=36283,el=36284,tl=36285,nl=36286;var fs=2300,er=2301,zo=2302,Kl=2400,Zl=2401,jl=2402;var Iu=3200,Du=3201;var bc=0,Lu=1,ri="",sn="srgb",ds="srgb-linear",Fr="linear",It="srgb";var as=7680;var Jl=519,Uu=512,Nu=513,Fu=514,Mc=515,Bu=516,Ou=517,ku=518,zu=519,$l=35044;var Sc="300 es",li=2e3,Br=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Dr=Math.PI/180,tr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function wc(i,e){return(i%e+e)%e}function Md(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sd(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function wd(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function Td(i,e=1){return e-Math.abs(wc(i,e*2)-e)}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rd(i,e){return i+Math.random()*(e-i)}function Pd(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dd(i){return i*Dr}function Ld(i){return i*tr}function Ud(i){return(i&i-1)===0&&i!==0}function Nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ss={DEG2RAD:Dr,RAD2DEG:tr,generateUUID:dr,clamp:ct,euclideanModulo:wc,mapLinear:Md,inverseLerp:Sd,lerp:Lr,damp:wd,pingpong:Td,smoothstep:Ad,smootherstep:Ed,randInt:Cd,randFloat:Rd,randFloatSpread:Pd,seededRandom:Id,degToRad:Dd,radToDeg:Ld,isPowerOfTwo:Ud,ceilPowerOfTwo:Nd,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Bd,normalize:_n,denormalize:Js},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],v=n[8],M=s[0],x=s[3],m=s[6],F=s[1],R=s[4],T=s[7],A=s[2],k=s[5],B=s[8];return r[0]=o*M+a*F+l*A,r[3]=o*x+a*R+l*k,r[6]=o*m+a*T+l*B,r[1]=c*M+h*F+u*A,r[4]=c*x+h*R+u*k,r[7]=c*m+h*T+u*B,r[2]=p*M+f*F+v*A,r[5]=p*x+f*R+v*k,r[8]=p*m+f*T+v*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,v=t*u+n*p+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=p*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new ht;function Tc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=nr("canvas");return i.style.display="block",i}var Uh={};function ws(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Nh=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Fr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var wt=Od();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Go=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=nr("canvas")),ks.width=e.width,ks.height=e.height;let n=ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,xn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=cn,o=pi,a=fn,l=jn,c=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=dr(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=hc;xn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],v=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+M)<.1&&Math.abs(v+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,T=(f+1)/2,A=(m+1)/2,k=(h+p)/4,B=(u+M)/4,K=(v+x)/4;return R>T&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=k/n,r=B/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=k/s,r=K/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=B/r,s=K/r),this.set(n,s,r,t),this}let F=Math.sqrt((x-v)*(x-v)+(u-M)*(u-M)+(p-h)*(p-h));return Math.abs(F)<.001&&(F=1),this.x=(x-v)/F,this.y=(u-M)/F,this.z=(p-h)/F,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ps(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ir=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],v=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=v,e[t+3]=M;return}if(u!==M||l!==p||c!==f||h!==v){let x=1-a,m=l*p+c*f+h*v+u*M,F=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let A=Math.sqrt(R),k=Math.atan2(A,m*F);x=Math.sin(x*k)/A,a=Math.sin(a*k)/A}let T=a*F;if(l=l*x+p*T,c=c*x+f*T,h=h*x+v*T,u=u*x+M*T,x===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],v=r[o+3];return e[t]=a*v+h*u+l*f-c*p,e[t+1]=l*v+h*p+c*u-a*f,e[t+2]=c*v+h*f+a*p-l*u,e[t+3]=h*v-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u-p*f*v;break;case"YXZ":this._x=p*h*u+c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u+p*f*v;break;case"ZXY":this._x=p*h*u-c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u-p*f*v;break;case"ZYX":this._x=p*h*u-c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u+p*f*v;break;case"YZX":this._x=p*h*u+c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u-p*f*v;break;case"XZY":this._x=p*h*u-c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new q,Bh=new hn,Yn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Mo.subVectors(this.max,Er),zs.subVectors(e.a,Er),Vs.subVectors(e.b,Er),Hs.subVectors(e.c,Er),Ni.subVectors(Vs,zs),Fi.subVectors(Hs,Vs),is.subVectors(zs,Hs);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return!Al(t,zs,Vs,Hs,Mo)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,zs,Vs,Hs,Mo))?!1:(So.crossVectors(Ni,Fi),t=[So.x,So.y,So.z],Al(t,zs,Vs,Hs,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new q,new q,new q,new q,new q,new q,new q,new q],ti=new q,bo=new Yn,zs=new q,Vs=new q,Hs=new q,Ni=new q,Fi=new q,is=new q,Er=new q,Mo=new q,So=new q,ss=new q;function Al(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vd=new Yn,Cr=new q,El=new q,sr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(El)),this.expandByPoint(Cr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new q,Cl=new q,wo=new q,Bi=new q,Rl=new q,To=new q,Pl=new q,ms=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=Bi.dot(this.direction),l=-Bi.dot(wo),c=Bi.lengthSq(),h=Math.abs(1-o*o),u,p,f,v;if(h>0)if(u=o*l-a,p=o*a-l,v=r*h,u>=0)if(p>=-v)if(p<=v){let M=1/h;u*=M,p*=M,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-v?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=v?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(wo,p),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){Rl.subVectors(t,e),To.subVectors(n,e),Pl.crossVectors(Rl,To);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(To.crossVectors(Bi,To));if(l<0)return null;let c=a*this.direction.dot(Rl.cross(Bi));if(c<0||l+c>o)return null;let h=-a*Bi.dot(Pl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,p,f,v,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,p,f,v,M,x)}set(e,t,n,s,r,o,a,l,c,h,u,p,f,v,M,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=v,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*u,v=a*h,M=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+v*c,t[5]=p-M*c,t[9]=-a*l,t[2]=M-p*c,t[6]=v+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,v=c*h,M=c*u;t[0]=p+M*a,t[4]=v*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-v,t[6]=M+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,v=c*h,M=c*u;t[0]=p-M*a,t[4]=-o*u,t[8]=v+f*a,t[1]=f+v*a,t[5]=o*h,t[9]=M-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*u,v=a*h,M=a*u;t[0]=l*h,t[4]=v*c-f,t[8]=p*c+M,t[1]=l*u,t[5]=M*c+p,t[9]=f*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,v=a*l,M=a*c;t[0]=l*h,t[4]=M-p*u,t[8]=v*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+v,t[10]=p-M*u}else if(e.order==="XZY"){let p=o*l,f=o*c,v=a*l,M=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+M,t[5]=o*h,t[9]=f*u-v,t[2]=v*u-f,t[6]=a*h,t[10]=M*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Gd)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Oi.crossVectors(n,Dn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Oi.crossVectors(n,Dn)),Oi.normalize(),Ao.crossVectors(Dn,Oi),s[0]=Oi.x,s[4]=Ao.x,s[8]=Dn.x,s[1]=Oi.y,s[5]=Ao.y,s[9]=Dn.y,s[2]=Oi.z,s[6]=Ao.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],v=n[2],M=n[6],x=n[10],m=n[14],F=n[3],R=n[7],T=n[11],A=n[15],k=s[0],B=s[4],K=s[8],P=s[12],I=s[1],W=s[5],J=s[9],Z=s[13],j=s[2],se=s[6],ne=s[10],$=s[14],X=s[3],de=s[7],we=s[11],Ie=s[15];return r[0]=o*k+a*I+l*j+c*X,r[4]=o*B+a*W+l*se+c*de,r[8]=o*K+a*J+l*ne+c*we,r[12]=o*P+a*Z+l*$+c*Ie,r[1]=h*k+u*I+p*j+f*X,r[5]=h*B+u*W+p*se+f*de,r[9]=h*K+u*J+p*ne+f*we,r[13]=h*P+u*Z+p*$+f*Ie,r[2]=v*k+M*I+x*j+m*X,r[6]=v*B+M*W+x*se+m*de,r[10]=v*K+M*J+x*ne+m*we,r[14]=v*P+M*Z+x*$+m*Ie,r[3]=F*k+R*I+T*j+A*X,r[7]=F*B+R*W+T*se+A*de,r[11]=F*K+R*J+T*ne+A*we,r[15]=F*P+R*Z+T*$+A*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],v=e[3],M=e[7],x=e[11],m=e[15];return v*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*f-n*l*f)+M*(+t*l*f-t*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+x*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],v=e[12],M=e[13],x=e[14],m=e[15],F=u*x*c-M*p*c+M*l*f-a*x*f-u*l*m+a*p*m,R=v*p*c-h*x*c-v*l*f+o*x*f+h*l*m-o*p*m,T=h*M*c-v*u*c+v*a*f-o*M*f-h*a*m+o*u*m,A=v*u*l-h*M*l-v*a*p+o*M*p+h*a*x-o*u*x,k=t*F+n*R+s*T+r*A;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return e[0]=F*B,e[1]=(M*p*r-u*x*r-M*s*f+n*x*f+u*s*m-n*p*m)*B,e[2]=(a*x*r-M*l*r+M*s*c-n*x*c-a*s*m+n*l*m)*B,e[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*f-n*l*f)*B,e[4]=R*B,e[5]=(h*x*r-v*p*r+v*s*f-t*x*f-h*s*m+t*p*m)*B,e[6]=(v*l*r-o*x*r-v*s*c+t*x*c+o*s*m-t*l*m)*B,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*f+t*l*f)*B,e[8]=T*B,e[9]=(v*u*r-h*M*r-v*n*f+t*M*f+h*n*m-t*u*m)*B,e[10]=(o*M*r-v*a*r+v*n*c-t*M*c-o*n*m+t*a*m)*B,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*B,e[12]=A*B,e[13]=(h*M*s-v*u*s+v*n*p-t*M*p-h*n*x+t*u*x)*B,e[14]=(v*a*s-o*M*s-v*n*l+t*M*l+o*n*x-t*a*x)*B,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*p+t*a*p)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,v=r*u,M=o*h,x=o*u,m=a*u,F=l*c,R=l*h,T=l*u,A=n.x,k=n.y,B=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+T)*A,s[2]=(v-R)*A,s[3]=0,s[4]=(f-T)*k,s[5]=(1-(p+m))*k,s[6]=(x+F)*k,s[7]=0,s[8]=(v+R)*B,s[9]=(x-F)*B,s[10]=(1-(p+M))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=li){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),f,v;if(a===li)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),p=(t+e)*c,f=(n+s)*h,v,M;if(a===li)v=(o+r)*u,M=-2*u;else if(a===Br)v=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new q,ni=new Tt,Hd=new q(0,0,0),Gd=new q(1,1,1),Oi=new q,Ao=new q,Dn=new q,Oh=new Tt,kh=new hn,si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,zh=new q,Ws=new hn,Mi=new Tt,Eo=new q,Rr=new q,Xd=new q,qd=new hn,Vh=new q(1,0,0),Hh=new q(0,1,0),Gh=new q(0,0,1),Wh={type:"added"},Yd={type:"removed"},Xs={type:"childadded",child:null},Il={type:"childremoved",child:null},un=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new si,n=new hn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ht}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Rr,Eo,this.up):Mi.lookAt(Eo,Rr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new q(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new q,Si=new q,Dl=new q,wi=new q,qs=new q,Ys=new q,Xh=new q,Ll=new q,Ul=new q,Nl=new q,Fl=new Et,Bl=new Et,Ol=new Et,Vi=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Si.subVectors(n,t),Dl.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Si),l=ii.dot(Dl),c=Si.dot(Si),h=Si.dot(Dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,v=(o*h-a*l)*p;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fl.setScalar(0),Bl.setScalar(0),Ol.setScalar(0),Fl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Si.subVectors(e,t),ii.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ii.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Ll.subVectors(e,n);let l=qs.dot(Ll),c=Ys.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Ul.subVectors(e,s);let h=qs.dot(Ul),u=Ys.dot(Ul);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qs,o);Nl.subVectors(e,r);let f=qs.dot(Nl),v=Ys.dot(Nl);if(v>=0&&f<=v)return t.copy(r);let M=f*c-l*v;if(M<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Ys,a);let x=h*v-f*u;if(x<=0&&u-h>=0&&f-v>=0)return Xh.subVectors(r,s),a=(u-h)/(u-h+(f-v)),t.copy(s).addScaledVector(Xh,a);let m=1/(x+M+p);return o=M*m,a=p*m,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Co={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=wc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kl(o,r,e+1/3),this.g=kl(o,r,e),this.b=kl(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return wt.fromWorkingColorSpace(an.copy(this),e),Math.round(ct(an.r*255,0,255))*65536+Math.round(ct(an.g*255,0,255))*256+Math.round(ct(an.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=sn){wt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Co);let n=Lr(ki.h,Co.h,t),s=Lr(ki.s,Co.s,t),r=Lr(ki.l,Co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new rt;rt.NAMES=Xu;var Kd=0,Wi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=cs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ei=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new q,Ro=new Fe,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var kr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zd=0,Xn=new Tt,zl=new un,Ks=new q,Ln=new Yn,Pr=new Yn,en=new q,Yt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tc(e)?zr:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Ln.min,Pr.min),Ln.expandByPoint(en),en.addVectors(Ln.max,Pr.max),Ln.expandByPoint(en)):(Ln.expandByPoint(Pr.min),Ln.expandByPoint(Pr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),en.add(Ks)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let K=0;K<n.count;K++)a[K]=new q,l[K]=new q;let c=new q,h=new q,u=new q,p=new Fe,f=new Fe,v=new Fe,M=new q,x=new q;function m(K,P,I){c.fromBufferAttribute(n,K),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),p.fromBufferAttribute(r,K),f.fromBufferAttribute(r,P),v.fromBufferAttribute(r,I),h.sub(c),u.sub(c),f.sub(p),v.sub(p);let W=1/(f.x*v.y-v.x*f.y);isFinite(W)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(W),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(W),a[K].add(M),a[P].add(M),a[I].add(M),l[K].add(x),l[P].add(x),l[I].add(x))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let K=0,P=F.length;K<P;++K){let I=F[K],W=I.start,J=I.count;for(let Z=W,j=W+J;Z<j;Z+=3)m(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let R=new q,T=new q,A=new q,k=new q;function B(K){A.fromBufferAttribute(s,K),k.copy(A);let P=a[K];R.copy(P),R.sub(A.multiplyScalar(A.dot(P))).normalize(),T.crossVectors(k,P);let W=T.dot(l[K])<0?-1:1;o.setXYZW(K,R.x,R.y,R.z,W)}for(let K=0,P=F.length;K<P;++K){let I=F[K],W=I.start,J=I.count;for(let Z=W,j=W+J;Z<j;Z+=3)B(e.getX(Z+0)),B(e.getX(Z+1)),B(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,u=new q;if(e)for(let p=0,f=e.count;p<f;p+=3){let v=e.getX(p+0),M=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,v=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let m=0;m<h;m++)p[v++]=c[f++]}return new Lt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new Tt,rs=new ms,Po=new sr,Yh=new q,Io=new q,Do=new q,Lo=new q,Vl=new q,Uo=new q,Kh=new q,No=new q,xt=class extends un{constructor(e=new Yt,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Vl.fromBufferAttribute(u,e),o?Uo.addScaledVector(Vl,h):Uo.addScaledVector(Vl.sub(t),h))}t.add(Uo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Po.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Po,Yh)===null||rs.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),rs.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){let x=p[v],m=o[x.materialIndex],F=Math.max(x.start,f.start),R=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let T=F,A=R;T<A;T+=3){let k=a.getX(T),B=a.getX(T+1),K=a.getX(T+2);s=Fo(this,m,e,n,c,h,u,k,B,K),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let x=v,m=M;x<m;x+=3){let F=a.getX(x),R=a.getX(x+1),T=a.getX(x+2);s=Fo(this,o,e,n,c,h,u,F,R,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){let x=p[v],m=o[x.materialIndex],F=Math.max(x.start,f.start),R=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let T=F,A=R;T<A;T+=3){let k=T,B=T+1,K=T+2;s=Fo(this,m,e,n,c,h,u,k,B,K),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let x=v,m=M;x<m;x+=3){let F=x,R=x+1,T=x+2;s=Fo(this,o,e,n,c,h,u,F,R,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function jd(i,e,t,n,s,r,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ai,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:i}}function Fo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Io),i.getVertexPosition(l,Do),i.getVertexPosition(c,Lo);let h=jd(i,e,t,n,Io,Do,Lo,Kh);if(h){let u=new q;Vi.getBarycoord(Kh,Io,Do,Lo,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,u,new Fe)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,u,new Fe)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new q,materialIndex:0};Vi.getNormal(Io,Do,Lo,p.normal),h.face=p,h.barycoord=u}return h}var Un=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function v(M,x,m,F,R,T,A,k,B,K,P){let I=T/B,W=A/K,J=T/2,Z=A/2,j=k/2,se=B+1,ne=K+1,$=0,X=0,de=new q;for(let we=0;we<ne;we++){let Ie=we*W-Z;for(let Ee=0;Ee<se;Ee++){let Qe=Ee*I-J;de[M]=Qe*F,de[x]=Ie*R,de[m]=j,c.push(de.x,de.y,de.z),de[M]=0,de[x]=0,de[m]=k>0?1:-1,h.push(de.x,de.y,de.z),u.push(Ee/B),u.push(1-we/K),$+=1}}for(let we=0;we<K;we++)for(let Ie=0;Ie<B;Ie++){let Ee=p+Ie+se*we,Qe=p+Ie+se*(we+1),le=p+(Ie+1)+se*(we+1),re=p+(Ie+1)+se*we;l.push(Ee,Qe,re),l.push(Qe,le,re),X+=6}a.addGroup(f,X,P),f+=X,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ts(i[t]);for(let s in n)e[s]=n[s]}return e}function Jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var il={clone:Ts,merge:dn},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new q,Zh=new Fe,jh=new Fe,qt=class extends Vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,jh),t.subVectors(jh,Zh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,js=1,Xo=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Zs,js,e,t);s.layers=this.layers,this.add(s);let r=new qt(Zs,js,e,t);r.layers=this.layers,this.add(r);let o=new qt(Zs,js,e,t);o.layers=this.layers,this.add(o);let a=new qt(Zs,js,e,t);a.layers=this.layers,this.add(a);let l=new qt(Zs,js,e,t);l.layers=this.layers,this.add(l);let c=new qt(Zs,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Hr=class extends xn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qo=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Un(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ci});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=cn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var hi=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hl=new q,ep=new q,tp=new ht,ln=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tp.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new sr,Bo=new q,Xi=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],v=s[9],M=s[10],x=s[11],m=s[12],F=s[13],R=s[14],T=s[15];if(n[0].setComponents(l-r,p-c,x-f,T-m).normalize(),n[1].setComponents(l+r,p+c,x+f,T+m).normalize(),n[2].setComponents(l+o,p+h,x+v,T+F).normalize(),n[3].setComponents(l-o,p-h,x-v,T-F).normalize(),n[4].setComponents(l-a,p-u,x-M,T-R).normalize(),t===li)n[5].setComponents(l+a,p+u,x+M,T+R).normalize();else if(t===Br)n[5].setComponents(a,u,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}};var gs=class extends xn{constructor(e,t,n,s,r,o,a,l,c,h,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Gr=class extends xn{constructor(e,t,n,s,r,o,a,l,c,h=ls){if(h!==ls&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=$i),n===void 0&&h===us&&(n=Ms),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new q,s=[],r=[],o=[],a=new q,l=new Tt;for(let f=0;f<=e;f++){let v=f/e;s[f]=this.getTangentAt(v,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oo=new q,Gl=new Ec,Wl=new Ec,Xl=new Ec,ui=class extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),c=Oo);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),Gl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,v,M,x),Wl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,v,M,x),Xl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,v,M,x)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Wl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Xl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Gl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function np(i,e){let t=1-i;return t*t*e}function ip(i,e){return 2*(1-i)*i*e}function sp(i,e){return i*i*e}function Ur(i,e,t,n){return np(i,e)+ip(i,t)+sp(i,n)}function rp(i,e){let t=1-i;return t*t*t*e}function op(i,e){let t=1-i;return 3*t*t*i*e}function ap(i,e){return 3*(1-i)*i*i*e}function lp(i,e){return i*i*i*e}function Nr(i,e,t,n,s){return rp(i,e)+op(i,t)+ap(i,n)+lp(i,s)}var Ko=class extends Kn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,s.x,r.x,o.x,a.x),Nr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Kn{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,s.x,r.x,o.x,a.x),Nr(e,s.y,r.y,o.y,a.y),Nr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Kn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Kn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Kn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Kn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jh(a,l.x,c.x,h.x,u.x),Jh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},cp=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:ui,CubicBezierCurve:Ko,CubicBezierCurve3:Zo,EllipseCurve:Wr,LineCurve:jo,LineCurve3:Jo,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Xr,SplineCurve:Qo});var qr=class i extends Yt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new q,p=new Fe,f=new q,v=new q,M=new q,x=0,m=0;for(let F=0;F<=e.length-1;F++)switch(F){case 0:x=e[F+1].x-e[F].x,m=e[F+1].y-e[F].y,f.x=m*1,f.y=-x,f.z=m*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:x=e[F+1].x-e[F].x,m=e[F+1].y-e[F].y,f.x=m*1,f.y=-x,f.z=m*0,v.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(v)}for(let F=0;F<=t;F++){let R=n+F*h*s,T=Math.sin(R),A=Math.cos(R);for(let k=0;k<=e.length-1;k++){u.x=e[k].x*T,u.y=e[k].y,u.z=e[k].x*A,o.push(u.x,u.y,u.z),p.x=F/t,p.y=k/(e.length-1),a.push(p.x,p.y);let B=l[3*k+0]*T,K=l[3*k+1],P=l[3*k+0]*A;c.push(B,K,P)}}for(let F=0;F<t;F++)for(let R=0;R<e.length-1;R++){let T=R+F*e.length,A=T,k=T+e.length,B=T+e.length+1,K=T+1;r.push(A,k,K),r.push(B,K,k)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yr=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],v=0,M=[],x=n/2,m=0;F(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(f,2));function F(){let T=new q,A=new q,k=0,B=(t-e)/n;for(let K=0;K<=r;K++){let P=[],I=K/r,W=I*(t-e)+e;for(let J=0;J<=s;J++){let Z=J/s,j=Z*l+a,se=Math.sin(j),ne=Math.cos(j);A.x=W*se,A.y=-I*n+x,A.z=W*ne,u.push(A.x,A.y,A.z),T.set(se,B,ne).normalize(),p.push(T.x,T.y,T.z),f.push(Z,1-I),P.push(v++)}M.push(P)}for(let K=0;K<s;K++)for(let P=0;P<r;P++){let I=M[P][K],W=M[P+1][K],J=M[P+1][K+1],Z=M[P][K+1];(e>0||P!==0)&&(h.push(I,W,Z),k+=3),(t>0||P!==r-1)&&(h.push(W,J,Z),k+=3)}c.addGroup(m,k,0),m+=k}function R(T){let A=v,k=new Fe,B=new q,K=0,P=T===!0?e:t,I=T===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,x*I,0),p.push(0,I,0),f.push(.5,.5),v++;let W=v;for(let J=0;J<=s;J++){let j=J/s*l+a,se=Math.cos(j),ne=Math.sin(j);B.x=P*ne,B.y=x*I,B.z=P*se,u.push(B.x,B.y,B.z),p.push(0,I,0),k.x=se*.5+.5,k.y=ne*.5*I+.5,f.push(k.x,k.y),v++}for(let J=0;J<s;J++){let Z=A+J,j=W+J;T===!0?h.push(j,j+1,Z):h.push(j+1,j,Z),K+=3}c.addGroup(m,K,T===!0?1:2),m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fi=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,f=[],v=[],M=[],x=[];for(let m=0;m<h;m++){let F=m*p-o;for(let R=0;R<c;R++){let T=R*u-r;v.push(T,-F,0),M.push(0,0,1),x.push(R/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let F=0;F<a;F++){let R=F+c*m,T=F+c*(m+1),A=F+1+c*(m+1),k=F+1+c*m;f.push(R,T,k),f.push(T,A,k)}this.setIndex(f),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Kr=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new q,p=new q,f=[],v=[],M=[],x=[];for(let m=0;m<=n;m++){let F=[],R=m/n,T=0;m===0&&o===0?T=.5/t:m===n&&l===Math.PI&&(T=-.5/t);for(let A=0;A<=t;A++){let k=A/t;u.x=-e*Math.cos(s+k*r)*Math.sin(o+R*a),u.y=e*Math.cos(o+R*a),u.z=e*Math.sin(s+k*r)*Math.sin(o+R*a),v.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),x.push(k+T,1-R),F.push(c++)}h.push(F)}for(let m=0;m<n;m++)for(let F=0;F<t;F++){let R=h[m][F+1],T=h[m][F],A=h[m+1][F],k=h[m+1][F+1];(m!==0||o>0)&&f.push(R,T,k),(m!==n-1||l<Math.PI)&&f.push(T,A,k)}this.setIndex(f),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qi=class i extends Yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new q,u=new q,p=new q;for(let f=0;f<=n;f++)for(let v=0;v<=s;v++){let M=v/s*r,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(M),u.y=(e+t*Math.cos(x))*Math.sin(M),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=s;v++){let M=(s+1)*f+v-1,x=(s+1)*(f-1)+v-1,m=(s+1)*(f-1)+v,F=(s+1)*f+v;o.push(M,x,F),o.push(x,m,F)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _s=class i extends Yt{constructor(e=new Xr(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Fe,h=new q,u=[],p=[],f=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(f,2));function M(){for(let R=0;R<t;R++)x(R);x(r===!1?t:0),F(),m()}function x(R){h=e.getPointAt(R/t,h);let T=o.normals[R],A=o.binormals[R];for(let k=0;k<=s;k++){let B=k/s*Math.PI*2,K=Math.sin(B),P=-Math.cos(B);l.x=P*T.x+K*A.x,l.y=P*T.y+K*A.y,l.z=P*T.z+K*A.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=t;R++)for(let T=1;T<=s;T++){let A=(s+1)*(R-1)+(T-1),k=(s+1)*R+(T-1),B=(s+1)*R+T,K=(s+1)*(R-1)+T;v.push(A,k,K),v.push(k,B,K)}}function F(){for(let R=0;R<=t;R++)for(let T=0;T<=s;T++)c.x=R/t,c.y=T/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var An=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zr=class extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ea=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},na=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),M=v*v,x=M*v,m=-p*x+2*p*M-p*v,F=(1+p)*x+(-1.5-2*p)*M+(-.5+p)*v+1,R=(-1-f)*x+(1.5+f)*M+.5*v,T=f*x-f*M;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+F*o[c+A]+R*o[l+A]+T*o[u+A];return r}},ia=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},sa=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let v=0;v!==n;++v){let M=t[u+v];if(M!==t[p+v]||M!==t[f+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=er;var Yi=class extends Zn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=fs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Zn{};ra.prototype.ValueTypeName="color";var oa=class extends Zn{};oa.prototype.ValueTypeName="number";var aa=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends Zn{InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Zn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=fs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Zn{};la.prototype.ValueTypeName="vector";var Ql={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ca=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},qu=new ca,or=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends or{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ql.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=nr("img");function l(){h(),Ql.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Jr=class extends or{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new ha(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ar=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$r=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new Tt,$h=new q,Qh=new q,ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eu=new Tt,Ir=new q,Yl=new q,ec=class extends ua{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}},Zi=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qr=class extends Vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends ua{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Cc="\\[\\]\\.:\\/",up=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",fp="[^"+Cc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Rc),pp=/(WCOD+)?/.source.replace("WCOD",fp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),_p=new RegExp("^"+dp+pp+mp+gp+"$"),xp=["material","materials","bones","map"],nc=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(up,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=nc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O2=new Float32Array(1);var tu=new Tt,lr=class{constructor(e,t,n=0,s=1/0){this.ray=new ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(e,t=!0,n=[]){return ic(e,this,n,t),n.sort(nu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ic(e[s],this,n,t);return n.sort(nu),n}};function nu(i,e){return i.distance-e.distance}function ic(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ic(r[o],e,t,!0)}}var cr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var to=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};function Pc(i,e,t,n){let s=yp(n);switch(t){case pc:return i*e;case gc:return i*e;case _c:return i*e*2;case xc:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case mc:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(e,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ao:case $a:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(i){switch(i){case jn:case uc:return{byteLength:1,components:1};case fr:case fc:case Qi:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case $i:case Ta:case mi:return{byteLength:4,components:1};case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hr);function _f(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ap(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let p=0;for(let f=1;f<u.length;f++){let v=u[p],M=u[f];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++p,u[p]=M)}u.length=p+1;for(let f=0,v=u.length;f<v;f++){let M=u[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$p=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,y0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,T0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,A0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,F0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Y1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,J1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:Ep,alphahash_pars_fragment:Cp,alphamap_fragment:Rp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:Bp,beginnormal_vertex:Op,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Kp,color_vertex:Zp,common:jp,cube_uv_reflection_fragment:Jp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Qp,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:x0,lights_toon_fragment:v0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:D0,map_fragment:L0,map_pars_fragment:U0,map_particle_fragment:N0,map_particle_pars_fragment:F0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphinstance_vertex:k0,morphcolor_vertex:z0,morphnormal_vertex:V0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:K0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Q0,opaque_fragment:e1,packing:t1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:s1,dithering_pars_fragment:r1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:c1,shadowmap_vertex:h1,shadowmask_pars_fragment:u1,skinbase_vertex:f1,skinning_pars_vertex:d1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:_1,tonemapping_fragment:x1,tonemapping_pars_fragment:y1,transmission_fragment:v1,transmission_pars_fragment:b1,uv_pars_fragment:M1,uv_pars_vertex:S1,uv_vertex:w1,worldpos_vertex:T1,background_vert:A1,background_frag:E1,backgroundCube_vert:C1,backgroundCube_frag:R1,cube_vert:P1,cube_frag:I1,depth_vert:D1,depth_frag:L1,distanceRGBA_vert:U1,distanceRGBA_frag:N1,equirect_vert:F1,equirect_frag:B1,linedashed_vert:O1,linedashed_frag:k1,meshbasic_vert:z1,meshbasic_frag:V1,meshlambert_vert:H1,meshlambert_frag:G1,meshmatcap_vert:W1,meshmatcap_frag:X1,meshnormal_vert:q1,meshnormal_frag:Y1,meshphong_vert:K1,meshphong_frag:Z1,meshphysical_vert:j1,meshphysical_frag:J1,meshtoon_vert:$1,meshtoon_frag:Q1,points_vert:em,points_frag:tm,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm},Ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},gi={basic:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:dn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:dn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:dn([Ue.points,Ue.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:dn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:dn([Ue.common,Ue.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:dn([Ue.sprite,Ue.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:dn([Ue.common,Ue.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:dn([Ue.lights,Ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};gi.physical={uniforms:dn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var sl={r:0,b:0,g:0},As=new si,om=new Tt;function am(i,e,t,n,s,r,o){let a=new rt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function v(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?t:e).get(T)),T}function M(R){let T=!1,A=v(R);A===null?m(a,l):A&&A.isColor&&(m(A,1),T=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,T){let A=v(T);A&&(A.isCubeTexture||A.mapping===no)?(h===void 0&&(h=new xt(new Un(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ts(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,B,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(T.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(As)),h.material.toneMapped=wt.getTransfer(A.colorSpace)!==It,(u!==A||p!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,p=A.version,f=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new xt(new fi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ts(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=wt.getTransfer(A.colorSpace)!==It,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,p=A.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function m(R,T){R.getRGB(sl,Ac(i)),n.buffers.color.setClear(sl.r,sl.g,sl.b,T,o)}function F(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),l=T,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,m(a,l)},render:M,addToRenderList:x,dispose:F}}function lm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(I,W,J,Z,j){let se=!1,ne=u(Z,J,W);r!==ne&&(r=ne,c(r.object)),se=f(I,Z,J,j),se&&v(I,Z,J,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,T(I,W,J,Z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,W,J){let Z=J.wireframe===!0,j=n[I.id];j===void 0&&(j={},n[I.id]=j);let se=j[W.id];se===void 0&&(se={},j[W.id]=se);let ne=se[Z];return ne===void 0&&(ne=p(l()),se[Z]=ne),ne}function p(I){let W=[],J=[],Z=[];for(let j=0;j<t;j++)W[j]=0,J[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:J,attributeDivisors:Z,object:I,attributes:{},index:null}}function f(I,W,J,Z){let j=r.attributes,se=W.attributes,ne=0,$=J.getAttributes();for(let X in $)if($[X].location>=0){let we=j[X],Ie=se[X];if(Ie===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Ie=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Ie=I.instanceColor)),we===void 0||we.attribute!==Ie||Ie&&we.data!==Ie.data)return!0;ne++}return r.attributesNum!==ne||r.index!==Z}function v(I,W,J,Z){let j={},se=W.attributes,ne=0,$=J.getAttributes();for(let X in $)if($[X].location>=0){let we=se[X];we===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(we=I.instanceColor));let Ie={};Ie.attribute=we,we&&we.data&&(Ie.data=we.data),j[X]=Ie,ne++}r.attributes=j,r.attributesNum=ne,r.index=Z}function M(){let I=r.newAttributes;for(let W=0,J=I.length;W<J;W++)I[W]=0}function x(I){m(I,0)}function m(I,W){let J=r.newAttributes,Z=r.enabledAttributes,j=r.attributeDivisors;J[I]=1,Z[I]===0&&(i.enableVertexAttribArray(I),Z[I]=1),j[I]!==W&&(i.vertexAttribDivisor(I,W),j[I]=W)}function F(){let I=r.newAttributes,W=r.enabledAttributes;for(let J=0,Z=W.length;J<Z;J++)W[J]!==I[J]&&(i.disableVertexAttribArray(J),W[J]=0)}function R(I,W,J,Z,j,se,ne){ne===!0?i.vertexAttribIPointer(I,W,J,j,se):i.vertexAttribPointer(I,W,J,Z,j,se)}function T(I,W,J,Z){M();let j=Z.attributes,se=J.getAttributes(),ne=W.defaultAttributeValues;for(let $ in se){let X=se[$];if(X.location>=0){let de=j[$];if(de===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),de!==void 0){let we=de.normalized,Ie=de.itemSize,Ee=e.get(de);if(Ee===void 0)continue;let Qe=Ee.buffer,le=Ee.type,re=Ee.bytesPerElement,pe=le===i.INT||le===i.UNSIGNED_INT||de.gpuType===Ta;if(de.isInterleavedBufferAttribute){let Me=de.data,ze=Me.stride,Ge=de.offset;if(Me.isInstancedInterleavedBuffer){for(let $e=0;$e<X.locationSize;$e++)m(X.location+$e,Me.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let $e=0;$e<X.locationSize;$e++)x(X.location+$e);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let $e=0;$e<X.locationSize;$e++)R(X.location+$e,Ie/X.locationSize,le,we,ze*re,(Ge+Ie/X.locationSize*$e)*re,pe)}else{if(de.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me,de.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<X.locationSize;Me++)x(X.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Me=0;Me<X.locationSize;Me++)R(X.location+Me,Ie/X.locationSize,le,we,Ie*re,Ie/X.locationSize*Me*re,pe)}}else if(ne!==void 0){let we=ne[$];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(X.location,we);break;case 3:i.vertexAttrib3fv(X.location,we);break;case 4:i.vertexAttrib4fv(X.location,we);break;default:i.vertexAttrib1fv(X.location,we)}}}}F()}function A(){K();for(let I in n){let W=n[I];for(let J in W){let Z=W[J];for(let j in Z)h(Z[j].object),delete Z[j];delete W[J]}delete n[I]}}function k(I){if(n[I.id]===void 0)return;let W=n[I.id];for(let J in W){let Z=W[J];for(let j in Z)h(Z[j].object),delete Z[j];delete W[J]}delete n[I.id]}function B(I){for(let W in n){let J=n[W];if(J[I.id]===void 0)continue;let Z=J[I.id];for(let j in Z)h(Z[j].object),delete Z[j];delete J[I.id]}}function K(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:K,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:k,releaseStatesOfProgram:B,initAttributes:M,enableAttribute:x,disableUnusedAttributes:F}}function cm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];t.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],p[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let v=0;for(let M=0;M<u;M++)v+=h[M]*p[M];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==fn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let K=B===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==jn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==mi&&!K)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),F=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:F,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:A,maxSamples:k}}function um(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let v=u.clippingPlanes,M=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!x)r?h(null):c();else{let F=r?0:n,R=F*4,T=m.clippingState||null;l.value=T,T=h(v,p,R,f);for(let A=0;A!==R;++A)T[A]=t[A];m.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=F}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,v){let M=u!==null?u.length:0,x=null;if(M!==0){if(x=l.value,v!==!0||x===null){let m=f+M*4,F=p.matrixWorldInverse;a.getNormalMatrix(F),(x===null||x.length<m)&&(x=new Float32Array(m));for(let R=0,T=f;R!==M;++R,T+=4)o.copy(u[R]).applyMatrix4(F,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function fm(i){let e=new WeakMap;function t(o,a){return a===Ma?o.mapping=ys:a===Sa&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ma||a===Sa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mr=4,Yu=[.125,.215,.35,.446,.526,.582],Rs=20,Ic=new Qr,Ku=new rt,Dc=null,Lc=0,Uc=0,Nc=!1,Cs=(1+Math.sqrt(5))/2,pr=1/Cs,Zu=[new q(-Cs,pr,0),new q(Cs,pr,0),new q(-pr,0,Cs),new q(pr,0,Cs),new q(0,Cs,-pr),new q(0,Cs,pr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Lc,Uc),this._renderer.xr.enabled=Nc,e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Qi,format:fn,colorSpace:ds,depthBuffer:!1},s=ju(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dm(r)),this._blurMaterial=pm(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,n,s){let a=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Ku),h.toneMapping=Ri,h.autoClear=!1;let f=new Ei({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),v=new xt(new Un,f),M=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,M=!0):(f.color.copy(Ku),M=!0);for(let m=0;m<6;m++){let F=m%3;F===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):F===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let R=this._cubeSize;rl(s,F*R,m>2?R:0,R,R),h.setRenderTarget(s),M&&h.render(v,a),h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;rl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(s-r-1)%Zu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),M=r/v,x=isFinite(r)?1+Math.floor(h*M):Rs;x>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Rs}`);let m=[],F=0;for(let B=0;B<Rs;++B){let K=B/M,P=Math.exp(-K*K/2);m.push(P),B===0?F+=P:B<x&&(F+=2*P)}for(let B=0;B<m.length;B++)m[B]=m[B]/F;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:R}=this;p.dTheta.value=v,p.mipInt.value=R-n;let T=this._sizeLods[s],A=3*T*(s>R-mr?s-R+mr:0),k=4*(this._cubeSize-T);rl(t,A,k,3*T,2*T),l.setRenderTarget(t),l.render(u,Ic)}};function dm(i){let e=[],t=[],n=[],s=i,r=i-mr+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-mr?l=Yu[o-i+mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,M=3,x=2,m=1,F=new Float32Array(M*v*f),R=new Float32Array(x*v*f),T=new Float32Array(m*v*f);for(let k=0;k<f;k++){let B=k%3*2/3-1,K=k>2?0:-1,P=[B,K,0,B+2/3,K,0,B+2/3,K+1,0,B,K,0,B+2/3,K+1,0,B,K+1,0];F.set(P,M*v*k),R.set(p,x*v*k);let I=[k,k,k,k,k,k];T.set(I,m*v*k)}let A=new Yt;A.setAttribute("position",new Lt(F,M)),A.setAttribute("uv",new Lt(R,x)),A.setAttribute("faceIndex",new Lt(T,m)),e.push(A),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ju(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pm(i,e,t){let n=new Float32Array(Rs),s=new q(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ju(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function $u(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function mm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ma||l===Sa,h=l===ys||l===vs;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new _r(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new _r(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,v=u.attributes.position,M=0;if(f!==null){let F=f.array;M=f.version;for(let R=0,T=F.length;R<T;R+=3){let A=F[R+0],k=F[R+1],B=F[R+2];p.push(A,k,k,B,B,A)}}else if(v!==void 0){let F=v.array;M=v.version;for(let R=0,T=F.length/3-1;R<T;R+=3){let A=R+0,k=R+1,B=R+2;p.push(A,k,k,B,B,A)}}else return;let x=new(Tc(p)?zr:kr)(p,1);x.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,x)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xm(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function c(p,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,p*o,v),t.update(f,n,v))}function h(p,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,v);let x=0;for(let m=0;m<v;m++)x+=f[m];t.update(x,n,1)}function u(p,f,v,M){if(v===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<p.length;m++)c(p[m]/o,f[m],M[m]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,M,0,v);let m=0;for(let F=0;F<v;F++)m+=f[F]*M[F];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ym(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let P=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],F=a.morphAttributes.color||[],R=0;f===!0&&(R=1),v===!0&&(R=2),M===!0&&(R=3);let T=a.attributes.position.count*R,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let k=new Float32Array(T*A*4*u),B=new Or(k,T,A,u);B.type=mi,B.needsUpdate=!0;let K=R*4;for(let I=0;I<u;I++){let W=x[I],J=m[I],Z=F[I],j=T*A*4*I;for(let se=0;se<W.count;se++){let ne=se*K;f===!0&&(s.fromBufferAttribute(W,se),k[j+ne+0]=s.x,k[j+ne+1]=s.y,k[j+ne+2]=s.z,k[j+ne+3]=0),v===!0&&(s.fromBufferAttribute(J,se),k[j+ne+4]=s.x,k[j+ne+5]=s.y,k[j+ne+6]=s.z,k[j+ne+7]=0),M===!0&&(s.fromBufferAttribute(Z,se),k[j+ne+8]=s.x,k[j+ne+9]=s.y,k[j+ne+10]=s.z,k[j+ne+11]=Z.itemSize===4?s.w:1)}}p={count:u,texture:B,size:new Fe(T,A)},n.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function bm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xf=new xn,Qu=new Gr(1,1),yf=new Or,vf=new ir,bf=new Hr,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),jt(t,n)}}function Em(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),jt(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),jt(t,n)}}function Rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Mc,r=Qu):r=xf,t.setTexture2D(e||r,s)}function Om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vf,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bf,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yf,s)}function Vm(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return wm;case 35666:return Tm;case 35674:return Am;case 35675:return Em;case 35676:return Cm;case 5124:case 35670:return Rm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Dm;case 5125:return Lm;case 36294:return Um;case 36295:return Nm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}function Hm(i,e){i.uniform1fv(this.addr,e)}function Gm(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wm(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xm(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function qm(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ym(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Km(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zm(i,e){i.uniform1iv(this.addr,e)}function jm(i,e){i.uniform2iv(this.addr,e)}function Jm(i,e){i.uniform3iv(this.addr,e)}function $m(i,e){i.uniform4iv(this.addr,e)}function Qm(i,e){i.uniform1uiv(this.addr,e)}function eg(i,e){i.uniform2uiv(this.addr,e)}function tg(i,e){i.uniform3uiv(this.addr,e)}function ng(i,e){i.uniform4uiv(this.addr,e)}function ig(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xf,r[o])}function sg(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vf,r[o])}function rg(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bf,r[o])}function og(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yf,r[o])}function ag(i){switch(i){case 5126:return Hm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return Jm;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}},kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function of(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),o=Fc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){of(t,c===void 0?new Bc(a,i,e):new Oc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kc(a),of(t,u)),t=u}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);lg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cg=37297,hg=0;function ug(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var lf=new ht;function fg(i){wt._getMatrix(lf,wt.workingColorSpace,i);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ug(i.getShaderSource(e),o)}else return s}function dg(i,e){let t=fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,e){let t;switch(e){case Tu:t="Linear";break;case Au:t="Reinhard";break;case Eu:t="Cineon";break;case ba:t="ACESFilmic";break;case Ru:t="AgX";break;case Pu:t="Neutral";break;case Cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new q;function mg(){wt.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function _g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lo(i){return i!==""}function hf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(yg,bg)}var vg=new Map;function bg(i,e){let t=ut[e];if(t===void 0){let n=vg.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(Mg,Sg)}function Sg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===da?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case vs:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Eg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:e="ENVMAP_BLENDING_MULTIPLY";break;case Su:e="ENVMAP_BLENDING_MIX";break;case wu:e="ENVMAP_BLENDING_ADD";break}return e}function Cg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Rg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wg(t),c=Tg(t),h=Ag(t),u=Eg(t),p=Cg(t),f=gg(t),v=_g(r),M=s.createProgram(),x,m,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(lo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(x=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ri?pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,dg("linearToOutputTexel",t.outputColorSpace),mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=zc(o),o=hf(o,t),o=uf(o,t),a=zc(a),a=hf(a,t),a=uf(a,t),o=ff(o),a=ff(a),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=F+x+o,T=F+m+a,A=af(s,s.VERTEX_SHADER,R),k=af(s,s.FRAGMENT_SHADER,T);s.attachShader(M,A),s.attachShader(M,k),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function B(W){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(M).trim(),Z=s.getShaderInfoLog(A).trim(),j=s.getShaderInfoLog(k).trim(),se=!0,ne=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,k);else{let $=cf(s,A,"vertex"),X=cf(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+J+`
`+$+`
`+X)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Z===""||j==="")&&(ne=!1);ne&&(W.diagnostics={runnable:se,programLog:J,vertexShader:{log:Z,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(A),s.deleteShader(k),K=new gr(s,M),P=xg(s,M)}let K;this.getUniforms=function(){return K===void 0&&B(this),K};let P;this.getAttributes=function(){return P===void 0&&B(this),P};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(M,cg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=k,this}var Pg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hc(e),t.set(e,n)),n}},Hc=class{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}};function Ig(i,e,t,n,s,r,o){let a=new rr,l=new Vc,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(P){return c.add(P),P===0?"uv":`uv${P}`}function x(P,I,W,J,Z){let j=J.fog,se=Z.geometry,ne=P.isMeshStandardMaterial?J.environment:null,$=(P.isMeshStandardMaterial?t:e).get(P.envMap||ne),X=$&&$.mapping===no?$.image.height:null,de=v[P.type];P.precision!==null&&(f=s.getMaxPrecision(P.precision),f!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",f,"instead."));let we=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ie=we!==void 0?we.length:0,Ee=0;se.morphAttributes.position!==void 0&&(Ee=1),se.morphAttributes.normal!==void 0&&(Ee=2),se.morphAttributes.color!==void 0&&(Ee=3);let Qe,le,re,pe;if(de){let S=gi[de];Qe=S.vertexShader,le=S.fragmentShader}else Qe=P.vertexShader,le=P.fragmentShader,l.update(P),re=l.getVertexShaderID(P),pe=l.getFragmentShaderID(P);let Me=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Ge=Z.isInstancedMesh===!0,$e=Z.isBatchedMesh===!0,vt=!!P.map,y=!!P.matcap,he=!!$,Q=!!P.aoMap,nn=!!P.lightMap,mt=!!P.bumpMap,at=!!P.normalMap,qe=!!P.displacementMap,Nt=!!P.emissiveMap,Ke=!!P.metalnessMap,H=!!P.roughnessMap,L=P.anisotropy>0,ce=P.clearcoat>0,me=P.dispersion>0,xe=P.iridescence>0,_e=P.sheen>0,Xe=P.transmission>0,Ne=L&&!!P.anisotropyMap,Ve=ce&&!!P.clearcoatMap,bt=ce&&!!P.clearcoatNormalMap,Ae=ce&&!!P.clearcoatRoughnessMap,Te=xe&&!!P.iridescenceMap,Ye=xe&&!!P.iridescenceThicknessMap,st=_e&&!!P.sheenColorMap,He=_e&&!!P.sheenRoughnessMap,_t=!!P.specularMap,lt=!!P.specularColorMap,Dt=!!P.specularIntensityMap,g=Xe&&!!P.transmissionMap,d=Xe&&!!P.thicknessMap,_=!!P.gradientMap,b=!!P.alphaMap,w=P.alphaTest>0,z=!!P.alphaHash,O=!!P.extensions,V=Ri;P.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(V=i.toneMapping);let E={shaderID:de,shaderType:P.type,shaderName:P.name,vertexShader:Qe,fragmentShader:le,defines:P.defines,customVertexShaderID:re,customFragmentShaderID:pe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:f,batching:$e,batchingColor:$e&&Z._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&Z.instanceColor!==null,instancingMorph:Ge&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ds,alphaToCoverage:!!P.alphaToCoverage,map:vt,matcap:y,envMap:he,envMapMode:he&&$.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:nn,bumpMap:mt,normalMap:at,displacementMap:p&&qe,emissiveMap:Nt,normalMapObjectSpace:at&&P.normalMapType===Lu,normalMapTangentSpace:at&&P.normalMapType===bc,metalnessMap:Ke,roughnessMap:H,anisotropy:L,anisotropyMap:Ne,clearcoat:ce,clearcoatMap:Ve,clearcoatNormalMap:bt,clearcoatRoughnessMap:Ae,dispersion:me,iridescence:xe,iridescenceMap:Te,iridescenceThicknessMap:Ye,sheen:_e,sheenColorMap:st,sheenRoughnessMap:He,specularMap:_t,specularColorMap:lt,specularIntensityMap:Dt,transmission:Xe,transmissionMap:g,thicknessMap:d,gradientMap:_,opaque:P.transparent===!1&&P.blending===cs&&P.alphaToCoverage===!1,alphaMap:b,alphaTest:w,alphaHash:z,combine:P.combine,mapUv:vt&&M(P.map.channel),aoMapUv:Q&&M(P.aoMap.channel),lightMapUv:nn&&M(P.lightMap.channel),bumpMapUv:mt&&M(P.bumpMap.channel),normalMapUv:at&&M(P.normalMap.channel),displacementMapUv:qe&&M(P.displacementMap.channel),emissiveMapUv:Nt&&M(P.emissiveMap.channel),metalnessMapUv:Ke&&M(P.metalnessMap.channel),roughnessMapUv:H&&M(P.roughnessMap.channel),anisotropyMapUv:Ne&&M(P.anisotropyMap.channel),clearcoatMapUv:Ve&&M(P.clearcoatMap.channel),clearcoatNormalMapUv:bt&&M(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&M(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&M(P.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&M(P.iridescenceThicknessMap.channel),sheenColorMapUv:st&&M(P.sheenColorMap.channel),sheenRoughnessMapUv:He&&M(P.sheenRoughnessMap.channel),specularMapUv:_t&&M(P.specularMap.channel),specularColorMapUv:lt&&M(P.specularColorMap.channel),specularIntensityMapUv:Dt&&M(P.specularIntensityMap.channel),transmissionMapUv:g&&M(P.transmissionMap.channel),thicknessMapUv:d&&M(P.thicknessMap.channel),alphaMapUv:b&&M(P.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(at||L),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!se.attributes.uv&&(vt||b),fog:!!j,useFog:P.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ze,skinning:Z.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ee,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:vt&&P.map.isVideoTexture===!0&&wt.getTransfer(P.map.colorSpace)===It,decodeVideoTextureEmissive:Nt&&P.emissiveMap.isVideoTexture===!0&&wt.getTransfer(P.emissiveMap.colorSpace)===It,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Kt,flipSided:P.side===rn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:O&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&P.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return E.vertexUv1s=c.has(1),E.vertexUv2s=c.has(2),E.vertexUv3s=c.has(3),c.clear(),E}function m(P){let I=[];if(P.shaderID?I.push(P.shaderID):(I.push(P.customVertexShaderID),I.push(P.customFragmentShaderID)),P.defines!==void 0)for(let W in P.defines)I.push(W),I.push(P.defines[W]);return P.isRawShaderMaterial===!1&&(F(I,P),R(I,P),I.push(i.outputColorSpace)),I.push(P.customProgramCacheKey),I.join()}function F(P,I){P.push(I.precision),P.push(I.outputColorSpace),P.push(I.envMapMode),P.push(I.envMapCubeUVHeight),P.push(I.mapUv),P.push(I.alphaMapUv),P.push(I.lightMapUv),P.push(I.aoMapUv),P.push(I.bumpMapUv),P.push(I.normalMapUv),P.push(I.displacementMapUv),P.push(I.emissiveMapUv),P.push(I.metalnessMapUv),P.push(I.roughnessMapUv),P.push(I.anisotropyMapUv),P.push(I.clearcoatMapUv),P.push(I.clearcoatNormalMapUv),P.push(I.clearcoatRoughnessMapUv),P.push(I.iridescenceMapUv),P.push(I.iridescenceThicknessMapUv),P.push(I.sheenColorMapUv),P.push(I.sheenRoughnessMapUv),P.push(I.specularMapUv),P.push(I.specularColorMapUv),P.push(I.specularIntensityMapUv),P.push(I.transmissionMapUv),P.push(I.thicknessMapUv),P.push(I.combine),P.push(I.fogExp2),P.push(I.sizeAttenuation),P.push(I.morphTargetsCount),P.push(I.morphAttributeCount),P.push(I.numDirLights),P.push(I.numPointLights),P.push(I.numSpotLights),P.push(I.numSpotLightMaps),P.push(I.numHemiLights),P.push(I.numRectAreaLights),P.push(I.numDirLightShadows),P.push(I.numPointLightShadows),P.push(I.numSpotLightShadows),P.push(I.numSpotLightShadowsWithMaps),P.push(I.numLightProbes),P.push(I.shadowMapType),P.push(I.toneMapping),P.push(I.numClippingPlanes),P.push(I.numClipIntersection),P.push(I.depthPacking)}function R(P,I){a.disableAll(),I.supportsVertexTextures&&a.enable(0),I.instancing&&a.enable(1),I.instancingColor&&a.enable(2),I.instancingMorph&&a.enable(3),I.matcap&&a.enable(4),I.envMap&&a.enable(5),I.normalMapObjectSpace&&a.enable(6),I.normalMapTangentSpace&&a.enable(7),I.clearcoat&&a.enable(8),I.iridescence&&a.enable(9),I.alphaTest&&a.enable(10),I.vertexColors&&a.enable(11),I.vertexAlphas&&a.enable(12),I.vertexUv1s&&a.enable(13),I.vertexUv2s&&a.enable(14),I.vertexUv3s&&a.enable(15),I.vertexTangents&&a.enable(16),I.anisotropy&&a.enable(17),I.alphaHash&&a.enable(18),I.batching&&a.enable(19),I.dispersion&&a.enable(20),I.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reverseDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),P.push(a.mask)}function T(P){let I=v[P.type],W;if(I){let J=gi[I];W=il.clone(J.uniforms)}else W=P.uniforms;return W}function A(P,I){let W;for(let J=0,Z=h.length;J<Z;J++){let j=h[J];if(j.cacheKey===I){W=j,++W.usedTimes;break}}return W===void 0&&(W=new Rg(i,I,P,r),h.push(W)),W}function k(P){if(--P.usedTimes===0){let I=h.indexOf(P);h[I]=h[h.length-1],h.pop(),P.destroy()}}function B(P){l.remove(P)}function K(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:T,acquireProgram:A,releaseProgram:k,releaseShaderCache:B,programs:h,dispose:K}}function Dg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,f,v,M,x){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:f,groupOrder:v,renderOrder:u.renderOrder,z:M,group:x},i[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=f,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=M,m.group=x),e++,m}function a(u,p,f,v,M,x){let m=o(u,p,f,v,M,x);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,p,f,v,M,x){let m=o(u,p,f,v,M,x);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,p){t.length>1&&t.sort(u||Lg),n.length>1&&n.sort(p||pf),s.length>1&&s.sort(p||pf)}function h(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ug(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new mf,i.set(n,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new rt};break;case"SpotLight":t={position:new q,direction:new q,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kg(i){let e=new Ng,t=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new Tt,o=new Tt;function a(c){let h=0,u=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,v=0,M=0,x=0,m=0,F=0,R=0,T=0,A=0,k=0,B=0;c.sort(Og);for(let P=0,I=c.length;P<I;P++){let W=c[P],J=W.color,Z=W.intensity,j=W.distance,se=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)h+=J.r*Z,u+=J.g*Z,p+=J.b*Z;else if(W.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(W.sh.coefficients[ne],Z);B++}else if(W.isDirectionalLight){let ne=e.get(W);if(ne.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let $=W.shadow,X=t.get(W);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=se,n.directionalShadowMatrix[f]=W.shadow.matrix,F++}n.directional[f]=ne,f++}else if(W.isSpotLight){let ne=e.get(W);ne.position.setFromMatrixPosition(W.matrixWorld),ne.color.copy(J).multiplyScalar(Z),ne.distance=j,ne.coneCos=Math.cos(W.angle),ne.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ne.decay=W.decay,n.spot[M]=ne;let $=W.shadow;if(W.map&&(n.spotLightMap[A]=W.map,A++,$.updateMatrices(W),W.castShadow&&k++),n.spotLightMatrix[M]=$.matrix,W.castShadow){let X=t.get(W);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=se,T++}M++}else if(W.isRectAreaLight){let ne=e.get(W);ne.color.copy(J).multiplyScalar(Z),ne.halfWidth.set(W.width*.5,0,0),ne.halfHeight.set(0,W.height*.5,0),n.rectArea[x]=ne,x++}else if(W.isPointLight){let ne=e.get(W);if(ne.color.copy(W.color).multiplyScalar(W.intensity),ne.distance=W.distance,ne.decay=W.decay,W.castShadow){let $=W.shadow,X=t.get(W);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[v]=X,n.pointShadowMap[v]=se,n.pointShadowMatrix[v]=W.shadow.matrix,R++}n.point[v]=ne,v++}else if(W.isHemisphereLight){let ne=e.get(W);ne.skyColor.copy(W.color).multiplyScalar(Z),ne.groundColor.copy(W.groundColor).multiplyScalar(Z),n.hemi[m]=ne,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let K=n.hash;(K.directionalLength!==f||K.pointLength!==v||K.spotLength!==M||K.rectAreaLength!==x||K.hemiLength!==m||K.numDirectionalShadows!==F||K.numPointShadows!==R||K.numSpotShadows!==T||K.numSpotMaps!==A||K.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=x,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=F,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=T+A-k,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=B,K.directionalLength=f,K.pointLength=v,K.spotLength=M,K.rectAreaLength=x,K.hemiLength=m,K.numDirectionalShadows=F,K.numPointShadows=R,K.numSpotShadows=T,K.numSpotMaps=A,K.numLightProbes=B,n.version=Bg++)}function l(c,h){let u=0,p=0,f=0,v=0,M=0,x=h.matrixWorldInverse;for(let m=0,F=c.length;m<F;m++){let R=c[m];if(R.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(R.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(R.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(R.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(x),p++}else if(R.isHemisphereLight){let T=n.hemi[M];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(x),M++}}}return{setup:a,setupView:l,state:n}}function gf(i){let e=new kg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gf(i),e.set(s,[a])):r>=o.length?(a=new gf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gg(i,e,t){let n=new Xi,s=new Fe,r=new Fe,o=new Et,a=new ea({depthPacking:Du}),l=new ta,c={},h=t.maxTextureSize,u={[Ai]:rn,[rn]:Ai,[Kt]:Kt},p=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Vg,fragmentShader:Hg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let v=new Yt;v.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new xt(v,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let m=this.type;this.render=function(k,B,K){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||k.length===0)return;let P=i.getRenderTarget(),I=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Ci),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Z=m!==di&&this.type===di,j=m===di&&this.type!==di;for(let se=0,ne=k.length;se<ne;se++){let $=k[se],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let de=X.getFrameExtents();if(s.multiply(de),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,X.mapSize.y=r.y)),X.map===null||Z===!0||j===!0){let Ie=this.type!==di?{minFilter:Tn,magFilter:Tn}:{};X.map!==null&&X.map.dispose(),X.map=new qn(s.x,s.y,Ie),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let we=X.getViewportCount();for(let Ie=0;Ie<we;Ie++){let Ee=X.getViewport(Ie);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),J.viewport(o),X.updateMatrices($,Ie),n=X.getFrustum(),T(B,K,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===di&&F(X,K),X.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(P,I,W)};function F(k,B){let K=e.update(M);p.defines.VSM_SAMPLES!==k.blurSamples&&(p.defines.VSM_SAMPLES=k.blurSamples,f.defines.VSM_SAMPLES=k.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new qn(s.x,s.y)),p.uniforms.shadow_pass.value=k.map.texture,p.uniforms.resolution.value=k.mapSize,p.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(B,null,K,p,M,null),f.uniforms.shadow_pass.value=k.mapPass.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(B,null,K,f,M,null)}function R(k,B,K,P){let I=null,W=K.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(W!==void 0)I=W;else if(I=K.isPointLight===!0?l:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let J=I.uuid,Z=B.uuid,j=c[J];j===void 0&&(j={},c[J]=j);let se=j[Z];se===void 0&&(se=I.clone(),j[Z]=se,B.addEventListener("dispose",A)),I=se}if(I.visible=B.visible,I.wireframe=B.wireframe,P===di?I.side=B.shadowSide!==null?B.shadowSide:B.side:I.side=B.shadowSide!==null?B.shadowSide:u[B.side],I.alphaMap=B.alphaMap,I.alphaTest=B.alphaTest,I.map=B.map,I.clipShadows=B.clipShadows,I.clippingPlanes=B.clippingPlanes,I.clipIntersection=B.clipIntersection,I.displacementMap=B.displacementMap,I.displacementScale=B.displacementScale,I.displacementBias=B.displacementBias,I.wireframeLinewidth=B.wireframeLinewidth,I.linewidth=B.linewidth,K.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let J=i.properties.get(I);J.light=K}return I}function T(k,B,K,P,I){if(k.visible===!1)return;if(k.layers.test(B.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&I===di)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,k.matrixWorld);let Z=e.update(k),j=k.material;if(Array.isArray(j)){let se=Z.groups;for(let ne=0,$=se.length;ne<$;ne++){let X=se[ne],de=j[X.materialIndex];if(de&&de.visible){let we=R(k,de,P,I);k.onBeforeShadow(i,k,B,K,Z,we,X),i.renderBufferDirect(K,null,Z,we,k,X),k.onAfterShadow(i,k,B,K,Z,we,X)}}}else if(j.visible){let se=R(k,j,P,I);k.onBeforeShadow(i,k,B,K,Z,se,null),i.renderBufferDirect(K,null,Z,se,k,null),k.onAfterShadow(i,k,B,K,Z,se,null)}}let J=k.children;for(let Z=0,j=J.length;Z<j;Z++)T(J[Z],B,K,P,I)}function A(k){k.target.removeEventListener("dispose",A);for(let K in c){let P=c[K],I=k.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}var Wg={[pa]:ma,[ga]:ya,[_a]:va,[hs]:xa,[ma]:pa,[ya]:ga,[va]:_a,[xa]:hs};function Xg(i,e){function t(){let g=!1,d=new Et,_=null,b=new Et(0,0,0,0);return{setMask:function(w){_!==w&&!g&&(i.colorMask(w,w,w,w),_=w)},setLocked:function(w){g=w},setClear:function(w,z,O,V,E){E===!0&&(w*=V,z*=V,O*=V),d.set(w,z,O,V),b.equals(d)===!1&&(i.clearColor(w,z,O,V),b.copy(d))},reset:function(){g=!1,_=null,b.set(-1,0,0,0)}}}function n(){let g=!1,d=!1,_=null,b=null,w=null;return{setReversed:function(z){if(d!==z){let O=e.get("EXT_clip_control");d?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT);let V=w;w=null,this.setClear(V)}d=z},getReversed:function(){return d},setTest:function(z){z?Me(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(z){_!==z&&!g&&(i.depthMask(z),_=z)},setFunc:function(z){if(d&&(z=Wg[z]),b!==z){switch(z){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=z}},setLocked:function(z){g=z},setClear:function(z){w!==z&&(d&&(z=1-z),i.clearDepth(z),w=z)},reset:function(){g=!1,_=null,b=null,w=null,d=!1}}}function s(){let g=!1,d=null,_=null,b=null,w=null,z=null,O=null,V=null,E=null;return{setTest:function(S){g||(S?Me(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(S){d!==S&&!g&&(i.stencilMask(S),d=S)},setFunc:function(S,D,C){(_!==S||b!==D||w!==C)&&(i.stencilFunc(S,D,C),_=S,b=D,w=C)},setOp:function(S,D,C){(z!==S||O!==D||V!==C)&&(i.stencilOp(S,D,C),z=S,O=D,V=C)},setLocked:function(S){g=S},setClear:function(S){E!==S&&(i.clearStencil(S),E=S)},reset:function(){g=!1,d=null,_=null,b=null,w=null,z=null,O=null,V=null,E=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],v=null,M=!1,x=null,m=null,F=null,R=null,T=null,A=null,k=null,B=new rt(0,0,0),K=0,P=!1,I=null,W=null,J=null,Z=null,j=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),ne=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ne=$>=2);let de=null,we={},Ie=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Qe=new Et().fromArray(Ie),le=new Et().fromArray(Ee);function re(g,d,_,b){let w=new Uint8Array(4),z=i.createTexture();i.bindTexture(g,z),i.texParameteri(g,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(g,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<_;O++)g===i.TEXTURE_3D||g===i.TEXTURE_2D_ARRAY?i.texImage3D(d,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,w):i.texImage2D(d+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,w);return z}let pe={};pe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(hs),mt(!1),at(sc),Me(i.CULL_FACE),Q(Ci);function Me(g){h[g]!==!0&&(i.enable(g),h[g]=!0)}function ze(g){h[g]!==!1&&(i.disable(g),h[g]=!1)}function Ge(g,d){return u[g]!==d?(i.bindFramebuffer(g,d),u[g]=d,g===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=d),g===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=d),!0):!1}function $e(g,d){let _=f,b=!1;if(g){_=p.get(d),_===void 0&&(_=[],p.set(d,_));let w=g.textures;if(_.length!==w.length||_[0]!==i.COLOR_ATTACHMENT0){for(let z=0,O=w.length;z<O;z++)_[z]=i.COLOR_ATTACHMENT0+z;_.length=w.length,b=!0}}else _[0]!==i.BACK&&(_[0]=i.BACK,b=!0);b&&i.drawBuffers(_)}function vt(g){return v!==g?(i.useProgram(g),v=g,!0):!1}let y={[Hi]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};y[lu]=i.MIN,y[cu]=i.MAX;let he={[hu]:i.ZERO,[uu]:i.ONE,[fu]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[vu]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(g,d,_,b,w,z,O,V,E,S){if(g===Ci){M===!0&&(ze(i.BLEND),M=!1);return}if(M===!1&&(Me(i.BLEND),M=!0),g!==ru){if(g!==x||S!==P){if((m!==Hi||T!==Hi)&&(i.blendEquation(i.FUNC_ADD),m=Hi,T=Hi),S)switch(g){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}F=null,R=null,A=null,k=null,B.set(0,0,0),K=0,x=g,P=S}return}w=w||d,z=z||_,O=O||b,(d!==m||w!==T)&&(i.blendEquationSeparate(y[d],y[w]),m=d,T=w),(_!==F||b!==R||z!==A||O!==k)&&(i.blendFuncSeparate(he[_],he[b],he[z],he[O]),F=_,R=b,A=z,k=O),(V.equals(B)===!1||E!==K)&&(i.blendColor(V.r,V.g,V.b,E),B.copy(V),K=E),x=g,P=!1}function nn(g,d){g.side===Kt?ze(i.CULL_FACE):Me(i.CULL_FACE);let _=g.side===rn;d&&(_=!_),mt(_),g.blending===cs&&g.transparent===!1?Q(Ci):Q(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),o.setFunc(g.depthFunc),o.setTest(g.depthTest),o.setMask(g.depthWrite),r.setMask(g.colorWrite);let b=g.stencilWrite;a.setTest(b),b&&(a.setMask(g.stencilWriteMask),a.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),a.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),Nt(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(g){I!==g&&(g?i.frontFace(i.CW):i.frontFace(i.CCW),I=g)}function at(g){g!==iu?(Me(i.CULL_FACE),g!==W&&(g===sc?i.cullFace(i.BACK):g===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),W=g}function qe(g){g!==J&&(ne&&i.lineWidth(g),J=g)}function Nt(g,d,_){g?(Me(i.POLYGON_OFFSET_FILL),(Z!==d||j!==_)&&(i.polygonOffset(d,_),Z=d,j=_)):ze(i.POLYGON_OFFSET_FILL)}function Ke(g){g?Me(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function H(g){g===void 0&&(g=i.TEXTURE0+se-1),de!==g&&(i.activeTexture(g),de=g)}function L(g,d,_){_===void 0&&(de===null?_=i.TEXTURE0+se-1:_=de);let b=we[_];b===void 0&&(b={type:void 0,texture:void 0},we[_]=b),(b.type!==g||b.texture!==d)&&(de!==_&&(i.activeTexture(_),de=_),i.bindTexture(g,d||pe[g]),b.type=g,b.texture=d)}function ce(){let g=we[de];g!==void 0&&g.type!==void 0&&(i.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function xe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function _e(){try{i.texSubImage2D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Xe(){try{i.texSubImage3D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function bt(){try{i.texStorage2D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function st(g){Qe.equals(g)===!1&&(i.scissor(g.x,g.y,g.z,g.w),Qe.copy(g))}function He(g){le.equals(g)===!1&&(i.viewport(g.x,g.y,g.z,g.w),le.copy(g))}function _t(g,d){let _=c.get(d);_===void 0&&(_=new WeakMap,c.set(d,_));let b=_.get(g);b===void 0&&(b=i.getUniformBlockIndex(d,g.name),_.set(g,b))}function lt(g,d){let b=c.get(d).get(g);l.get(d)!==b&&(i.uniformBlockBinding(d,b,g.__bindingPointIndex),l.set(d,b))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,we={},u={},p=new WeakMap,f=[],v=null,M=!1,x=null,m=null,F=null,R=null,T=null,A=null,k=null,B=new rt(0,0,0),K=0,P=!1,I=null,W=null,J=null,Z=null,j=null,Qe.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ze,bindFramebuffer:Ge,drawBuffers:$e,useProgram:vt,setBlending:Q,setMaterial:nn,setFlipSided:mt,setCullFace:at,setLineWidth:qe,setPolygonOffset:Nt,setScissorTest:Ke,activeTexture:H,bindTexture:L,unbindTexture:ce,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:Te,texImage3D:Ye,updateUBOMapping:_t,uniformBlockBinding:lt,texStorage2D:bt,texStorage3D:Ae,texSubImage2D:_e,texSubImage3D:Xe,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ve,scissor:st,viewport:He,reset:Dt}}function qg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,L){return f?new OffscreenCanvas(H,L):nr("canvas")}function M(H,L,ce){let me=1,xe=Ke(H);if((xe.width>ce||xe.height>ce)&&(me=ce/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let _e=Math.floor(me*xe.width),Xe=Math.floor(me*xe.height);u===void 0&&(u=v(_e,Xe));let Ne=L?v(_e,Xe):u;return Ne.width=_e,Ne.height=Xe,Ne.getContext("2d").drawImage(H,0,0,_e,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+_e+"x"+Xe+")."),Ne}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),H;return H}function x(H){return H.generateMipmaps}function m(H){i.generateMipmap(H)}function F(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(H,L,ce,me,xe=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let _e=L;if(L===i.RED&&(ce===i.FLOAT&&(_e=i.R32F),ce===i.HALF_FLOAT&&(_e=i.R16F),ce===i.UNSIGNED_BYTE&&(_e=i.R8)),L===i.RED_INTEGER&&(ce===i.UNSIGNED_BYTE&&(_e=i.R8UI),ce===i.UNSIGNED_SHORT&&(_e=i.R16UI),ce===i.UNSIGNED_INT&&(_e=i.R32UI),ce===i.BYTE&&(_e=i.R8I),ce===i.SHORT&&(_e=i.R16I),ce===i.INT&&(_e=i.R32I)),L===i.RG&&(ce===i.FLOAT&&(_e=i.RG32F),ce===i.HALF_FLOAT&&(_e=i.RG16F),ce===i.UNSIGNED_BYTE&&(_e=i.RG8)),L===i.RG_INTEGER&&(ce===i.UNSIGNED_BYTE&&(_e=i.RG8UI),ce===i.UNSIGNED_SHORT&&(_e=i.RG16UI),ce===i.UNSIGNED_INT&&(_e=i.RG32UI),ce===i.BYTE&&(_e=i.RG8I),ce===i.SHORT&&(_e=i.RG16I),ce===i.INT&&(_e=i.RG32I)),L===i.RGB_INTEGER&&(ce===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),ce===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),ce===i.UNSIGNED_INT&&(_e=i.RGB32UI),ce===i.BYTE&&(_e=i.RGB8I),ce===i.SHORT&&(_e=i.RGB16I),ce===i.INT&&(_e=i.RGB32I)),L===i.RGBA_INTEGER&&(ce===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),ce===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),ce===i.UNSIGNED_INT&&(_e=i.RGBA32UI),ce===i.BYTE&&(_e=i.RGBA8I),ce===i.SHORT&&(_e=i.RGBA16I),ce===i.INT&&(_e=i.RGBA32I)),L===i.RGB&&ce===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),L===i.RGBA){let Xe=xe?Fr:wt.getTransfer(me);ce===i.FLOAT&&(_e=i.RGBA32F),ce===i.HALF_FLOAT&&(_e=i.RGBA16F),ce===i.UNSIGNED_BYTE&&(_e=Xe===It?i.SRGB8_ALPHA8:i.RGBA8),ce===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),ce===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function T(H,L){let ce;return H?L===null||L===$i||L===Ms?ce=i.DEPTH24_STENCIL8:L===mi?ce=i.DEPTH32F_STENCIL8:L===fr&&(ce=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===$i||L===Ms?ce=i.DEPTH_COMPONENT24:L===mi?ce=i.DEPTH_COMPONENT32F:L===fr&&(ce=i.DEPTH_COMPONENT16),ce}function A(H,L){return x(H)===!0||H.isFramebufferTexture&&H.minFilter!==Tn&&H.minFilter!==cn?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function k(H){let L=H.target;L.removeEventListener("dispose",k),K(L),L.isVideoTexture&&h.delete(L)}function B(H){let L=H.target;L.removeEventListener("dispose",B),I(L)}function K(H){let L=n.get(H);if(L.__webglInit===void 0)return;let ce=H.source,me=p.get(ce);if(me){let xe=me[L.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(H),Object.keys(me).length===0&&p.delete(ce)}n.remove(H)}function P(H){let L=n.get(H);i.deleteTexture(L.__webglTexture);let ce=H.source,me=p.get(ce);delete me[L.__cacheKey],o.memory.textures--}function I(H){let L=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(L.__webglFramebuffer[me]))for(let xe=0;xe<L.__webglFramebuffer[me].length;xe++)i.deleteFramebuffer(L.__webglFramebuffer[me][xe]);else i.deleteFramebuffer(L.__webglFramebuffer[me]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[me])}else{if(Array.isArray(L.__webglFramebuffer))for(let me=0;me<L.__webglFramebuffer.length;me++)i.deleteFramebuffer(L.__webglFramebuffer[me]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let me=0;me<L.__webglColorRenderbuffer.length;me++)L.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[me]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ce=H.textures;for(let me=0,xe=ce.length;me<xe;me++){let _e=n.get(ce[me]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(ce[me])}n.remove(H)}let W=0;function J(){W=0}function Z(){let H=W;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),W+=1,H}function j(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function se(H,L){let ce=n.get(H);if(H.isVideoTexture&&qe(H),H.isRenderTargetTexture===!1&&H.version>0&&ce.__version!==H.version){let me=H.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(ce,H,L);return}}t.bindTexture(i.TEXTURE_2D,ce.__webglTexture,i.TEXTURE0+L)}function ne(H,L){let ce=n.get(H);if(H.version>0&&ce.__version!==H.version){le(ce,H,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ce.__webglTexture,i.TEXTURE0+L)}function $(H,L){let ce=n.get(H);if(H.version>0&&ce.__version!==H.version){le(ce,H,L);return}t.bindTexture(i.TEXTURE_3D,ce.__webglTexture,i.TEXTURE0+L)}function X(H,L){let ce=n.get(H);if(H.version>0&&ce.__version!==H.version){re(ce,H,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture,i.TEXTURE0+L)}let de={[Gi]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Qs]:i.MIRRORED_REPEAT},we={[Tn]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ur]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Ie={[Uu]:i.NEVER,[zu]:i.ALWAYS,[Nu]:i.LESS,[Mc]:i.LEQUAL,[Fu]:i.EQUAL,[ku]:i.GEQUAL,[Bu]:i.GREATER,[Ou]:i.NOTEQUAL};function Ee(H,L){if(L.type===mi&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===cn||L.magFilter===ur||L.magFilter===bs||L.magFilter===pi||L.minFilter===cn||L.minFilter===ur||L.minFilter===bs||L.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,de[L.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,de[L.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,de[L.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,we[L.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,we[L.minFilter]),L.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,Ie[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Tn||L.minFilter!==bs&&L.minFilter!==pi||L.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Qe(H,L){let ce=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",k));let me=L.source,xe=p.get(me);xe===void 0&&(xe={},p.set(me,xe));let _e=j(L);if(_e!==H.__cacheKey){xe[_e]===void 0&&(xe[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ce=!0),xe[_e].usedTimes++;let Xe=xe[H.__cacheKey];Xe!==void 0&&(xe[H.__cacheKey].usedTimes--,Xe.usedTimes===0&&P(L)),H.__cacheKey=_e,H.__webglTexture=xe[_e].texture}return ce}function le(H,L,ce){let me=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(me=i.TEXTURE_3D);let xe=Qe(H,L),_e=L.source;t.bindTexture(me,H.__webglTexture,i.TEXTURE0+ce);let Xe=n.get(_e);if(_e.version!==Xe.__version||xe===!0){t.activeTexture(i.TEXTURE0+ce);let Ne=wt.getPrimaries(wt.workingColorSpace),Ve=L.colorSpace===ri?null:wt.getPrimaries(L.colorSpace),bt=L.colorSpace===ri||Ne===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ae=M(L.image,!1,s.maxTextureSize);Ae=Nt(L,Ae);let Te=r.convert(L.format,L.colorSpace),Ye=r.convert(L.type),st=R(L.internalFormat,Te,Ye,L.colorSpace,L.isVideoTexture);Ee(me,L);let He,_t=L.mipmaps,lt=L.isVideoTexture!==!0,Dt=Xe.__version===void 0||xe===!0,g=_e.dataReady,d=A(L,Ae);if(L.isDepthTexture)st=T(L.format===us,L.type),Dt&&(lt?t.texStorage2D(i.TEXTURE_2D,1,st,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Te,Ye,null));else if(L.isDataTexture)if(_t.length>0){lt&&Dt&&t.texStorage2D(i.TEXTURE_2D,d,st,_t[0].width,_t[0].height);for(let _=0,b=_t.length;_<b;_++)He=_t[_],lt?g&&t.texSubImage2D(i.TEXTURE_2D,_,0,0,He.width,He.height,Te,Ye,He.data):t.texImage2D(i.TEXTURE_2D,_,st,He.width,He.height,0,Te,Ye,He.data);L.generateMipmaps=!1}else lt?(Dt&&t.texStorage2D(i.TEXTURE_2D,d,st,Ae.width,Ae.height),g&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Te,Ye,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Te,Ye,Ae.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){lt&&Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,d,st,_t[0].width,_t[0].height,Ae.depth);for(let _=0,b=_t.length;_<b;_++)if(He=_t[_],L.format!==fn)if(Te!==null)if(lt){if(g)if(L.layerUpdates.size>0){let w=Pc(He.width,He.height,L.format,L.type);for(let z of L.layerUpdates){let O=He.data.subarray(z*w/He.data.BYTES_PER_ELEMENT,(z+1)*w/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_,0,0,z,He.width,He.height,1,Te,O)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_,0,0,0,He.width,He.height,Ae.depth,Te,He.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_,st,He.width,He.height,Ae.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?g&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_,0,0,0,He.width,He.height,Ae.depth,Te,Ye,He.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_,st,He.width,He.height,Ae.depth,0,Te,Ye,He.data)}else{lt&&Dt&&t.texStorage2D(i.TEXTURE_2D,d,st,_t[0].width,_t[0].height);for(let _=0,b=_t.length;_<b;_++)He=_t[_],L.format!==fn?Te!==null?lt?g&&t.compressedTexSubImage2D(i.TEXTURE_2D,_,0,0,He.width,He.height,Te,He.data):t.compressedTexImage2D(i.TEXTURE_2D,_,st,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?g&&t.texSubImage2D(i.TEXTURE_2D,_,0,0,He.width,He.height,Te,Ye,He.data):t.texImage2D(i.TEXTURE_2D,_,st,He.width,He.height,0,Te,Ye,He.data)}else if(L.isDataArrayTexture)if(lt){if(Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,d,st,Ae.width,Ae.height,Ae.depth),g)if(L.layerUpdates.size>0){let _=Pc(Ae.width,Ae.height,L.format,L.type);for(let b of L.layerUpdates){let w=Ae.data.subarray(b*_/Ae.data.BYTES_PER_ELEMENT,(b+1)*_/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,b,Ae.width,Ae.height,1,Te,Ye,w)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Te,Ye,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,st,Ae.width,Ae.height,Ae.depth,0,Te,Ye,Ae.data);else if(L.isData3DTexture)lt?(Dt&&t.texStorage3D(i.TEXTURE_3D,d,st,Ae.width,Ae.height,Ae.depth),g&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Te,Ye,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,st,Ae.width,Ae.height,Ae.depth,0,Te,Ye,Ae.data);else if(L.isFramebufferTexture){if(Dt)if(lt)t.texStorage2D(i.TEXTURE_2D,d,st,Ae.width,Ae.height);else{let _=Ae.width,b=Ae.height;for(let w=0;w<d;w++)t.texImage2D(i.TEXTURE_2D,w,st,_,b,0,Te,Ye,null),_>>=1,b>>=1}}else if(_t.length>0){if(lt&&Dt){let _=Ke(_t[0]);t.texStorage2D(i.TEXTURE_2D,d,st,_.width,_.height)}for(let _=0,b=_t.length;_<b;_++)He=_t[_],lt?g&&t.texSubImage2D(i.TEXTURE_2D,_,0,0,Te,Ye,He):t.texImage2D(i.TEXTURE_2D,_,st,Te,Ye,He);L.generateMipmaps=!1}else if(lt){if(Dt){let _=Ke(Ae);t.texStorage2D(i.TEXTURE_2D,d,st,_.width,_.height)}g&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ye,Ae)}else t.texImage2D(i.TEXTURE_2D,0,st,Te,Ye,Ae);x(L)&&m(me),Xe.__version=_e.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function re(H,L,ce){if(L.image.length!==6)return;let me=Qe(H,L),xe=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+ce);let _e=n.get(xe);if(xe.version!==_e.__version||me===!0){t.activeTexture(i.TEXTURE0+ce);let Xe=wt.getPrimaries(wt.workingColorSpace),Ne=L.colorSpace===ri?null:wt.getPrimaries(L.colorSpace),Ve=L.colorSpace===ri||Xe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let bt=L.isCompressedTexture||L.image[0].isCompressedTexture,Ae=L.image[0]&&L.image[0].isDataTexture,Te=[];for(let b=0;b<6;b++)!bt&&!Ae?Te[b]=M(L.image[b],!0,s.maxCubemapSize):Te[b]=Ae?L.image[b].image:L.image[b],Te[b]=Nt(L,Te[b]);let Ye=Te[0],st=r.convert(L.format,L.colorSpace),He=r.convert(L.type),_t=R(L.internalFormat,st,He,L.colorSpace),lt=L.isVideoTexture!==!0,Dt=_e.__version===void 0||me===!0,g=xe.dataReady,d=A(L,Ye);Ee(i.TEXTURE_CUBE_MAP,L);let _;if(bt){lt&&Dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,d,_t,Ye.width,Ye.height);for(let b=0;b<6;b++){_=Te[b].mipmaps;for(let w=0;w<_.length;w++){let z=_[w];L.format!==fn?st!==null?lt?g&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w,0,0,z.width,z.height,st,z.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w,_t,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?g&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w,0,0,z.width,z.height,st,He,z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w,_t,z.width,z.height,0,st,He,z.data)}}}else{if(_=L.mipmaps,lt&&Dt){_.length>0&&d++;let b=Ke(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,d,_t,b.width,b.height)}for(let b=0;b<6;b++)if(Ae){lt?g&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,Te[b].width,Te[b].height,st,He,Te[b].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,_t,Te[b].width,Te[b].height,0,st,He,Te[b].data);for(let w=0;w<_.length;w++){let O=_[w].image[b].image;lt?g&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w+1,0,0,O.width,O.height,st,He,O.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w+1,_t,O.width,O.height,0,st,He,O.data)}}else{lt?g&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,st,He,Te[b]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,_t,st,He,Te[b]);for(let w=0;w<_.length;w++){let z=_[w];lt?g&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w+1,0,0,st,He,z.image[b]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,w+1,_t,st,He,z.image[b])}}}x(L)&&m(i.TEXTURE_CUBE_MAP),_e.__version=xe.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function pe(H,L,ce,me,xe,_e){let Xe=r.convert(ce.format,ce.colorSpace),Ne=r.convert(ce.type),Ve=R(ce.internalFormat,Xe,Ne,ce.colorSpace),bt=n.get(L),Ae=n.get(ce);if(Ae.__renderTarget=L,!bt.__hasExternalTextures){let Te=Math.max(1,L.width>>_e),Ye=Math.max(1,L.height>>_e);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,_e,Ve,Te,Ye,L.depth,0,Xe,Ne,null):t.texImage2D(xe,_e,Ve,Te,Ye,0,Xe,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),at(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,xe,Ae.__webglTexture,0,mt(L)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,xe,Ae.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(H,L,ce){if(i.bindRenderbuffer(i.RENDERBUFFER,H),L.depthBuffer){let me=L.depthTexture,xe=me&&me.isDepthTexture?me.type:null,_e=T(L.stencilBuffer,xe),Xe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=mt(L);at(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,_e,L.width,L.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,_e,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,_e,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xe,i.RENDERBUFFER,H)}else{let me=L.textures;for(let xe=0;xe<me.length;xe++){let _e=me[xe],Xe=r.convert(_e.format,_e.colorSpace),Ne=r.convert(_e.type),Ve=R(_e.internalFormat,Xe,Ne,_e.colorSpace),bt=mt(L);ce&&at(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ve,L.width,L.height):at(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Ve,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=n.get(L.depthTexture);me.__renderTarget=L,(!me.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),se(L.depthTexture,0);let xe=me.__webglTexture,_e=mt(L);if(L.depthTexture.format===ls)at(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(L.depthTexture.format===us)at(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ge(H){let L=n.get(H),ce=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let me=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),me){let xe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),L.__depthDisposeCallback=xe}L.__boundDepthTexture=me}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(ce)throw new Error("target.depthTexture not supported in Cube render targets");ze(L.__webglFramebuffer,H)}else if(ce){L.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[me]),L.__webglDepthbuffer[me]===void 0)L.__webglDepthbuffer[me]=i.createRenderbuffer(),Me(L.__webglDepthbuffer[me],H,!1);else{let xe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=L.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Me(L.__webglDepthbuffer,H,!1);else{let me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(H,L,ce){let me=n.get(H);L!==void 0&&pe(me.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ce!==void 0&&Ge(H)}function vt(H){let L=H.texture,ce=n.get(H),me=n.get(L);H.addEventListener("dispose",B);let xe=H.textures,_e=H.isWebGLCubeRenderTarget===!0,Xe=xe.length>1;if(Xe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=L.version,o.memory.textures++),_e){ce.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(L.mipmaps&&L.mipmaps.length>0){ce.__webglFramebuffer[Ne]=[];for(let Ve=0;Ve<L.mipmaps.length;Ve++)ce.__webglFramebuffer[Ne][Ve]=i.createFramebuffer()}else ce.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ce.__webglFramebuffer=[];for(let Ne=0;Ne<L.mipmaps.length;Ne++)ce.__webglFramebuffer[Ne]=i.createFramebuffer()}else ce.__webglFramebuffer=i.createFramebuffer();if(Xe)for(let Ne=0,Ve=xe.length;Ne<Ve;Ne++){let bt=n.get(xe[Ne]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&at(H)===!1){ce.__webglMultisampledFramebuffer=i.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let Ne=0;Ne<xe.length;Ne++){let Ve=xe[Ne];ce.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ce.__webglColorRenderbuffer[Ne]);let bt=r.convert(Ve.format,Ve.colorSpace),Ae=r.convert(Ve.type),Te=R(Ve.internalFormat,bt,Ae,Ve.colorSpace,H.isXRRenderTarget===!0),Ye=mt(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Te,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(ce.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(ce.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,L);for(let Ne=0;Ne<6;Ne++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ve=0;Ve<L.mipmaps.length;Ve++)pe(ce.__webglFramebuffer[Ne][Ve],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve);else pe(ce.__webglFramebuffer[Ne],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);x(L)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Ne=0,Ve=xe.length;Ne<Ve;Ne++){let bt=xe[Ne],Ae=n.get(bt);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),Ee(i.TEXTURE_2D,bt),pe(ce.__webglFramebuffer,H,bt,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),x(bt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ne=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,me.__webglTexture),Ee(Ne,L),L.mipmaps&&L.mipmaps.length>0)for(let Ve=0;Ve<L.mipmaps.length;Ve++)pe(ce.__webglFramebuffer[Ve],H,L,i.COLOR_ATTACHMENT0,Ne,Ve);else pe(ce.__webglFramebuffer,H,L,i.COLOR_ATTACHMENT0,Ne,0);x(L)&&m(Ne),t.unbindTexture()}H.depthBuffer&&Ge(H)}function y(H){let L=H.textures;for(let ce=0,me=L.length;ce<me;ce++){let xe=L[ce];if(x(xe)){let _e=F(H),Xe=n.get(xe).__webglTexture;t.bindTexture(_e,Xe),m(_e),t.unbindTexture()}}}let he=[],Q=[];function nn(H){if(H.samples>0){if(at(H)===!1){let L=H.textures,ce=H.width,me=H.height,xe=i.COLOR_BUFFER_BIT,_e=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=n.get(H),Ne=L.length>1;if(Ne)for(let Ve=0;Ve<L.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Ve=0;Ve<L.length;Ve++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);let bt=n.get(L[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,ce,me,0,0,ce,me,xe,i.NEAREST),l===!0&&(he.length=0,Q.length=0,he.push(i.COLOR_ATTACHMENT0+Ve),H.depthBuffer&&H.resolveDepthBuffer===!1&&(he.push(_e),Q.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let Ve=0;Ve<L.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);let bt=n.get(L[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,bt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let L=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function mt(H){return Math.min(s.maxSamples,H.samples)}function at(H){let L=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function qe(H){let L=o.render.frame;h.get(H)!==L&&(h.set(H,L),H.update())}function Nt(H,L){let ce=H.colorSpace,me=H.format,xe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ce!==ds&&ce!==ri&&(wt.getTransfer(ce)===It?(me!==fn||xe!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ce)),L}function Ke(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.setTexture2D=se,this.setTexture2DArray=ne,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=at}function Yg(i,e){function t(n,s=ri){let r,o=wt.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.BYTE;if(n===fc)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===pc)return i.ALPHA;if(n===mc)return i.RGB;if(n===fn)return i.RGBA;if(n===gc)return i.LUMINANCE;if(n===_c)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===yc)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Da||n===La||n===Ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Fa||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Fa)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===ka||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===ja||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===$a||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kg={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,n),m=this._getHandJoint(c,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&p>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new xn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:Zg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,v=null,M=new Gc,x=t.getContextAttributes(),m=null,F=null,R=[],T=[],A=new Fe,k=null,B=new qt;B.viewport=new Et;let K=new qt;K.viewport=new Et;let P=[B,K],I=new fa,W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let re=R[le];return re===void 0&&(re=new co,R[le]=re),re.getTargetRaySpace()},this.getControllerGrip=function(le){let re=R[le];return re===void 0&&(re=new co,R[le]=re),re.getGripSpace()},this.getHand=function(le){let re=R[le];return re===void 0&&(re=new co,R[le]=re),re.getHandSpace()};function Z(le){let re=T.indexOf(le.inputSource);if(re===-1)return;let pe=R[re];pe!==void 0&&(pe.update(le.inputSource,le.frame,c||o),pe.dispatchEvent({type:le.type,data:le.inputSource}))}function j(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",se);for(let le=0;le<R.length;le++){let re=T[le];re!==null&&(T[le]=null,R[le].disconnect(re))}W=null,J=null,M.reset(),e.setRenderTarget(m),f=null,p=null,u=null,s=null,F=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),F=new qn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let re=null,pe=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?us:ls,pe=x.stencil?Ms:$i);let ze={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(ze),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),F=new qn(p.textureWidth,p.textureHeight,{format:fn,type:jn,depthTexture:new Gr(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function se(le){for(let re=0;re<le.removed.length;re++){let pe=le.removed[re],Me=T.indexOf(pe);Me>=0&&(T[Me]=null,R[Me].disconnect(pe))}for(let re=0;re<le.added.length;re++){let pe=le.added[re],Me=T.indexOf(pe);if(Me===-1){for(let Ge=0;Ge<R.length;Ge++)if(Ge>=T.length){T.push(pe),Me=Ge;break}else if(T[Ge]===null){T[Ge]=pe,Me=Ge;break}if(Me===-1)break}let ze=R[Me];ze&&ze.connect(pe)}}let ne=new q,$=new q;function X(le,re,pe){ne.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(pe.matrixWorld);let Me=ne.distanceTo($),ze=re.projectionMatrix.elements,Ge=pe.projectionMatrix.elements,$e=ze[14]/(ze[10]-1),vt=ze[14]/(ze[10]+1),y=(ze[9]+1)/ze[5],he=(ze[9]-1)/ze[5],Q=(ze[8]-1)/ze[0],nn=(Ge[8]+1)/Ge[0],mt=$e*Q,at=$e*nn,qe=Me/(-Q+nn),Nt=qe*-Q;if(re.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Nt),le.translateZ(qe),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),ze[10]===-1)le.projectionMatrix.copy(re.projectionMatrix),le.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ke=$e+qe,H=vt+qe,L=mt-Nt,ce=at+(Me-Nt),me=y*vt/H*Ke,xe=he*vt/H*Ke;le.projectionMatrix.makePerspective(L,ce,me,xe,Ke,H),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function de(le,re){re===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(re.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let re=le.near,pe=le.far;M.texture!==null&&(M.depthNear>0&&(re=M.depthNear),M.depthFar>0&&(pe=M.depthFar)),I.near=K.near=B.near=re,I.far=K.far=B.far=pe,(W!==I.near||J!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,J=I.far),B.layers.mask=le.layers.mask|2,K.layers.mask=le.layers.mask|4,I.layers.mask=B.layers.mask|K.layers.mask;let Me=le.parent,ze=I.cameras;de(I,Me);for(let Ge=0;Ge<ze.length;Ge++)de(ze[Ge],Me);ze.length===2?X(I,B,K):I.projectionMatrix.copy(B.projectionMatrix),we(le,I,Me)};function we(le,re,pe){pe===null?le.matrix.copy(re.matrixWorld):(le.matrix.copy(pe.matrixWorld),le.matrix.invert(),le.matrix.multiply(re.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(re.projectionMatrix),le.projectionMatrixInverse.copy(re.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=tr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(le){l=le,p!==null&&(p.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(I)};let Ie=null;function Ee(le,re){if(h=re.getViewerPose(c||o),v=re,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(F,f.framebuffer),e.setRenderTarget(F));let Me=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,Me=!0);for(let Ge=0;Ge<pe.length;Ge++){let $e=pe[Ge],vt=null;if(f!==null)vt=f.getViewport($e);else{let he=u.getViewSubImage(p,$e);vt=he.viewport,Ge===0&&(e.setRenderTargetTextures(F,he.colorTexture,p.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(F))}let y=P[Ge];y===void 0&&(y=new qt,y.layers.enable(Ge),y.viewport=new Et,P[Ge]=y),y.matrix.fromArray($e.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.projectionMatrix.fromArray($e.projectionMatrix),y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),y.viewport.set(vt.x,vt.y,vt.width,vt.height),Ge===0&&(I.matrix.copy(y.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Me===!0&&I.cameras.push(y)}let ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")){let Ge=u.getDepthInformation(pe[0]);Ge&&Ge.isValid&&Ge.texture&&M.init(e,Ge,s.renderState)}}for(let pe=0;pe<R.length;pe++){let Me=T[pe],ze=R[pe];Me!==null&&ze!==void 0&&ze.update(Me,re,c||o)}Ie&&Ie(le,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),v=null}let Qe=new _f;Qe.setAnimationLoop(Ee),this.setAnimationLoop=function(le){Ie=le},this.dispose=function(){}}},Es=new si,Jg=new Tt;function $g(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Ac(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,F,R,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),p(x,m),m.isMeshPhysicalMaterial&&f(x,m,T)):m.isMeshMatcapMaterial?(r(x,m),v(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),M(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,F,R):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===rn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===rn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let F=e.get(m),R=F.envMap,T=F.envMapRotation;R&&(x.envMap.value=R,Es.copy(T),Es.x*=-1,Es.y*=-1,Es.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),x.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Es)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,F,R){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*F,x.scale.value=R*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function p(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,F){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=F.texture,x.transmissionSamplerSize.value.set(F.width,F.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let F=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(F.matrixWorld),x.nearDistance.value=F.shadow.camera.near,x.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(F,R){let T=R.program;n.uniformBlockBinding(F,T)}function c(F,R){let T=s[F.id];T===void 0&&(v(F),T=h(F),s[F.id]=T,F.addEventListener("dispose",x));let A=R.program;n.updateUBOMapping(F,A);let k=e.render.frame;r[F.id]!==k&&(p(F),r[F.id]=k)}function h(F){let R=u();F.__bindingPointIndex=R;let T=i.createBuffer(),A=F.__size,k=F.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,A,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function u(){for(let F=0;F<a;F++)if(o.indexOf(F)===-1)return o.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(F){let R=s[F.id],T=F.uniforms,A=F.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let k=0,B=T.length;k<B;k++){let K=Array.isArray(T[k])?T[k]:[T[k]];for(let P=0,I=K.length;P<I;P++){let W=K[P];if(f(W,k,P,A)===!0){let J=W.__offset,Z=Array.isArray(W.value)?W.value:[W.value],j=0;for(let se=0;se<Z.length;se++){let ne=Z[se],$=M(ne);typeof ne=="number"||typeof ne=="boolean"?(W.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,J+j,W.__data)):ne.isMatrix3?(W.__data[0]=ne.elements[0],W.__data[1]=ne.elements[1],W.__data[2]=ne.elements[2],W.__data[3]=0,W.__data[4]=ne.elements[3],W.__data[5]=ne.elements[4],W.__data[6]=ne.elements[5],W.__data[7]=0,W.__data[8]=ne.elements[6],W.__data[9]=ne.elements[7],W.__data[10]=ne.elements[8],W.__data[11]=0):(ne.toArray(W.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,W.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(F,R,T,A){let k=F.value,B=R+"_"+T;if(A[B]===void 0)return typeof k=="number"||typeof k=="boolean"?A[B]=k:A[B]=k.clone(),!0;{let K=A[B];if(typeof k=="number"||typeof k=="boolean"){if(K!==k)return A[B]=k,!0}else if(K.equals(k)===!1)return K.copy(k),!0}return!1}function v(F){let R=F.uniforms,T=0,A=16;for(let B=0,K=R.length;B<K;B++){let P=Array.isArray(R[B])?R[B]:[R[B]];for(let I=0,W=P.length;I<W;I++){let J=P[I],Z=Array.isArray(J.value)?J.value:[J.value];for(let j=0,se=Z.length;j<se;j++){let ne=Z[j],$=M(ne),X=T%A,de=X%$.boundary,we=X+de;T+=de,we!==0&&A-we<$.storage&&(T+=A-we),J.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=T,T+=$.storage}}}let k=T%A;return k>0&&(T+=A-k),F.__size=T,F.__cache={},this}function M(F){let R={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(R.boundary=4,R.storage=4):F.isVector2?(R.boundary=8,R.storage=8):F.isVector3||F.isColor?(R.boundary=16,R.storage=12):F.isVector4?(R.boundary=16,R.storage=16):F.isMatrix3?(R.boundary=48,R.storage=48):F.isMatrix4?(R.boundary=64,R.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),R}function x(F){let R=F.target;R.removeEventListener("dispose",x);let T=o.indexOf(R.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let F in s)i.deleteBuffer(s[F]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var al=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let v=new Uint32Array(4),M=new Int32Array(4),x=null,m=null,F=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Ri,this.toneMappingExposure=1;let T=this,A=!1,k=0,B=0,K=null,P=-1,I=null,W=new Et,J=new Et,Z=null,j=new rt(0),se=0,ne=t.width,$=t.height,X=1,de=null,we=null,Ie=new Et(0,0,ne,$),Ee=new Et(0,0,ne,$),Qe=!1,le=new Xi,re=!1,pe=!1,Me=new Tt,ze=new Tt,Ge=new q,$e=new Et,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},y=!1;function he(){return K===null?X:1}let Q=n;function nn(U,te){return t.getContext(U,te)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hr}`),t.addEventListener("webglcontextlost",b,!1),t.addEventListener("webglcontextrestored",w,!1),t.addEventListener("webglcontextcreationerror",z,!1),Q===null){let te="webgl2";if(Q=nn(te,U),Q===null)throw nn(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let mt,at,qe,Nt,Ke,H,L,ce,me,xe,_e,Xe,Ne,Ve,bt,Ae,Te,Ye,st,He,_t,lt,Dt,g;function d(){mt=new gm(Q),mt.init(),lt=new Yg(Q,mt),at=new hm(Q,mt,e,lt),qe=new Xg(Q,mt),at.reverseDepthBuffer&&p&&qe.buffers.depth.setReversed(!0),Nt=new ym(Q),Ke=new Dg,H=new qg(Q,mt,qe,Ke,at,lt,Nt),L=new fm(T),ce=new mm(T),me=new Ap(Q),Dt=new lm(Q,me),xe=new _m(Q,me,Nt,Dt),_e=new bm(Q,xe,me,Nt),st=new vm(Q,at,H),Ae=new um(Ke),Xe=new Ig(T,L,ce,mt,at,Dt,Ae),Ne=new $g(T,Ke),Ve=new Ug,bt=new zg(mt),Ye=new am(T,L,ce,qe,_e,f,l),Te=new Gg(T,_e,at),g=new Qg(Q,Nt,at,qe),He=new cm(Q,mt,Nt),_t=new xm(Q,mt,Nt),Nt.programs=Xe.programs,T.capabilities=at,T.extensions=mt,T.properties=Ke,T.renderLists=Ve,T.shadowMap=Te,T.state=qe,T.info=Nt}d();let _=new Wc(T,Q);this.xr=_,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let U=mt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=mt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(U){U!==void 0&&(X=U,this.setSize(ne,$,!1))},this.getSize=function(U){return U.set(ne,$)},this.setSize=function(U,te,ae=!0){if(_.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=U,$=te,t.width=Math.floor(U*X),t.height=Math.floor(te*X),ae===!0&&(t.style.width=U+"px",t.style.height=te+"px"),this.setViewport(0,0,U,te)},this.getDrawingBufferSize=function(U){return U.set(ne*X,$*X).floor()},this.setDrawingBufferSize=function(U,te,ae){ne=U,$=te,X=ae,t.width=Math.floor(U*ae),t.height=Math.floor(te*ae),this.setViewport(0,0,U,te)},this.getCurrentViewport=function(U){return U.copy(W)},this.getViewport=function(U){return U.copy(Ie)},this.setViewport=function(U,te,ae,ue){U.isVector4?Ie.set(U.x,U.y,U.z,U.w):Ie.set(U,te,ae,ue),qe.viewport(W.copy(Ie).multiplyScalar(X).round())},this.getScissor=function(U){return U.copy(Ee)},this.setScissor=function(U,te,ae,ue){U.isVector4?Ee.set(U.x,U.y,U.z,U.w):Ee.set(U,te,ae,ue),qe.scissor(J.copy(Ee).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(U){qe.setScissorTest(Qe=U)},this.setOpaqueSort=function(U){de=U},this.setTransparentSort=function(U){we=U},this.getClearColor=function(U){return U.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(U=!0,te=!0,ae=!0){let ue=0;if(U){let ie=!1;if(K!==null){let ye=K.texture.format;ie=ye===Pa||ye===Ra||ye===Ca}if(ie){let ye=K.texture.type,De=ye===jn||ye===$i||ye===fr||ye===Ms||ye===Aa||ye===Ea,Be=Ye.getClearColor(),Oe=Ye.getClearAlpha(),et=Be.r,Ze=Be.g,We=Be.b;De?(v[0]=et,v[1]=Ze,v[2]=We,v[3]=Oe,Q.clearBufferuiv(Q.COLOR,0,v)):(M[0]=et,M[1]=Ze,M[2]=We,M[3]=Oe,Q.clearBufferiv(Q.COLOR,0,M))}else ue|=Q.COLOR_BUFFER_BIT}te&&(ue|=Q.DEPTH_BUFFER_BIT),ae&&(ue|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",b,!1),t.removeEventListener("webglcontextrestored",w,!1),t.removeEventListener("webglcontextcreationerror",z,!1),Ye.dispose(),Ve.dispose(),bt.dispose(),Ke.dispose(),L.dispose(),ce.dispose(),_e.dispose(),Dt.dispose(),g.dispose(),Xe.dispose(),_.dispose(),_.removeEventListener("sessionstart",N),_.removeEventListener("sessionend",G),Y.stop()};function b(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function w(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let U=Nt.autoReset,te=Te.enabled,ae=Te.autoUpdate,ue=Te.needsUpdate,ie=Te.type;d(),Nt.autoReset=U,Te.enabled=te,Te.autoUpdate=ae,Te.needsUpdate=ue,Te.type=ie}function z(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function O(U){let te=U.target;te.removeEventListener("dispose",O),V(te)}function V(U){E(U),Ke.remove(U)}function E(U){let te=Ke.get(U).programs;te!==void 0&&(te.forEach(function(ae){Xe.releaseProgram(ae)}),U.isShaderMaterial&&Xe.releaseShaderCache(U))}this.renderBufferDirect=function(U,te,ae,ue,ie,ye){te===null&&(te=vt);let De=ie.isMesh&&ie.matrixWorld.determinant()<0,Be=it(U,te,ae,ue,ie);qe.setMaterial(ue,De);let Oe=ae.index,et=1;if(ue.wireframe===!0){if(Oe=xe.getWireframeAttribute(ae),Oe===void 0)return;et=2}let Ze=ae.drawRange,We=ae.attributes.position,ot=Ze.start*et,ft=(Ze.start+Ze.count)*et;ye!==null&&(ot=Math.max(ot,ye.start*et),ft=Math.min(ft,(ye.start+ye.count)*et)),Oe!==null?(ot=Math.max(ot,0),ft=Math.min(ft,Oe.count)):We!=null&&(ot=Math.max(ot,0),ft=Math.min(ft,We.count));let Bt=ft-ot;if(Bt<0||Bt===1/0)return;Dt.setup(ie,ue,Be,ae,Oe);let Ft,Mt=He;if(Oe!==null&&(Ft=me.get(Oe),Mt=_t,Mt.setIndex(Ft)),ie.isMesh)ue.wireframe===!0?(qe.setLineWidth(ue.wireframeLinewidth*he()),Mt.setMode(Q.LINES)):Mt.setMode(Q.TRIANGLES);else if(ie.isLine){let je=ue.linewidth;je===void 0&&(je=1),qe.setLineWidth(je*he()),ie.isLineSegments?Mt.setMode(Q.LINES):ie.isLineLoop?Mt.setMode(Q.LINE_LOOP):Mt.setMode(Q.LINE_STRIP)}else ie.isPoints?Mt.setMode(Q.POINTS):ie.isSprite&&Mt.setMode(Q.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Mt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let je=ie._multiDrawStarts,Vt=ie._multiDrawCounts,Rt=ie._multiDrawCount,ei=Oe?me.get(Oe).bytesPerElement:1,Os=Ke.get(ue).currentProgram.getUniforms();for(let In=0;In<Rt;In++)Os.setValue(Q,"_gl_DrawID",In),Mt.render(je[In]/ei,Vt[In])}else if(ie.isInstancedMesh)Mt.renderInstances(ot,Bt,ie.count);else if(ae.isInstancedBufferGeometry){let je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Vt=Math.min(ae.instanceCount,je);Mt.renderInstances(ot,Bt,Vt)}else Mt.render(ot,Bt)};function S(U,te,ae){U.transparent===!0&&U.side===Kt&&U.forceSinglePass===!1?(U.side=rn,U.needsUpdate=!0,Le(U,te,ae),U.side=Ai,U.needsUpdate=!0,Le(U,te,ae),U.side=Kt):Le(U,te,ae)}this.compile=function(U,te,ae=null){ae===null&&(ae=U),m=bt.get(ae),m.init(te),R.push(m),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),U!==ae&&U.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),m.setupLights();let ue=new Set;return U.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ye=ie.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let Be=ye[De];S(Be,ae,ie),ue.add(Be)}else S(ye,ae,ie),ue.add(ye)}),R.pop(),m=null,ue},this.compileAsync=function(U,te,ae=null){let ue=this.compile(U,te,ae);return new Promise(ie=>{function ye(){if(ue.forEach(function(De){Ke.get(De).currentProgram.isReady()&&ue.delete(De)}),ue.size===0){ie(U);return}setTimeout(ye,10)}mt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let D=null;function C(U){D&&D(U)}function N(){Y.stop()}function G(){Y.start()}let Y=new _f;Y.setAnimationLoop(C),typeof self<"u"&&Y.setContext(self),this.setAnimationLoop=function(U){D=U,_.setAnimationLoop(U),U===null?Y.stop():Y.start()},_.addEventListener("sessionstart",N),_.addEventListener("sessionend",G),this.render=function(U,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),_.enabled===!0&&_.isPresenting===!0&&(_.cameraAutoUpdate===!0&&_.updateCamera(te),te=_.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,te,K),m=bt.get(U,R.length),m.init(te),R.push(m),ze.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),le.setFromProjectionMatrix(ze),pe=this.localClippingEnabled,re=Ae.init(this.clippingPlanes,pe),x=Ve.get(U,F.length),x.init(),F.push(x),_.enabled===!0&&_.isPresenting===!0){let ye=T.xr.getDepthSensingMesh();ye!==null&&ee(ye,te,-1/0,T.sortObjects)}ee(U,te,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(de,we),y=_.enabled===!1||_.isPresenting===!1||_.hasDepthSensing()===!1,y&&Ye.addToRenderList(x,U),this.info.render.frame++,re===!0&&Ae.beginShadows();let ae=m.state.shadowsArray;Te.render(ae,U,te),re===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=x.opaque,ie=x.transmissive;if(m.setupLights(),te.isArrayCamera){let ye=te.cameras;if(ie.length>0)for(let De=0,Be=ye.length;De<Be;De++){let Oe=ye[De];Pe(ue,ie,U,Oe)}y&&Ye.render(U);for(let De=0,Be=ye.length;De<Be;De++){let Oe=ye[De];fe(x,U,Oe,Oe.viewport)}}else ie.length>0&&Pe(ue,ie,U,te),y&&Ye.render(U),fe(x,U,te);K!==null&&(H.updateMultisampleRenderTarget(K),H.updateRenderTargetMipmap(K)),U.isScene===!0&&U.onAfterRender(T,U,te),Dt.resetDefaultState(),P=-1,I=null,R.pop(),R.length>0?(m=R[R.length-1],re===!0&&Ae.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,F.pop(),F.length>0?x=F[F.length-1]:x=null};function ee(U,te,ae,ue){if(U.visible===!1)return;if(U.layers.test(te.layers)){if(U.isGroup)ae=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(te);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||le.intersectsSprite(U)){ue&&$e.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ze);let De=_e.update(U),Be=U.material;Be.visible&&x.push(U,De,Be,ae,$e.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||le.intersectsObject(U))){let De=_e.update(U),Be=U.material;if(ue&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$e.copy(U.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),$e.copy(De.boundingSphere.center)),$e.applyMatrix4(U.matrixWorld).applyMatrix4(ze)),Array.isArray(Be)){let Oe=De.groups;for(let et=0,Ze=Oe.length;et<Ze;et++){let We=Oe[et],ot=Be[We.materialIndex];ot&&ot.visible&&x.push(U,De,ot,ae,$e.z,We)}}else Be.visible&&x.push(U,De,Be,ae,$e.z,null)}}let ye=U.children;for(let De=0,Be=ye.length;De<Be;De++)ee(ye[De],te,ae,ue)}function fe(U,te,ae,ue){let ie=U.opaque,ye=U.transmissive,De=U.transparent;m.setupLightsView(ae),re===!0&&Ae.setGlobalState(T.clippingPlanes,ae),ue&&qe.viewport(W.copy(ue)),ie.length>0&&ve(ie,te,ae),ye.length>0&&ve(ye,te,ae),De.length>0&&ve(De,te,ae),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Pe(U,te,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ue.id]===void 0&&(m.state.transmissionRenderTarget[ue.id]=new qn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Qi:jn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let ye=m.state.transmissionRenderTarget[ue.id],De=ue.viewport||W;ye.setSize(De.z,De.w);let Be=T.getRenderTarget();T.setRenderTarget(ye),T.getClearColor(j),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),y&&Ye.render(ae);let Oe=T.toneMapping;T.toneMapping=Ri;let et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),m.setupLightsView(ue),re===!0&&Ae.setGlobalState(T.clippingPlanes,ue),ve(U,ae,ue),H.updateMultisampleRenderTarget(ye),H.updateRenderTargetMipmap(ye),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let We=0,ot=te.length;We<ot;We++){let ft=te[We],Bt=ft.object,Ft=ft.geometry,Mt=ft.material,je=ft.group;if(Mt.side===Kt&&Bt.layers.test(ue.layers)){let Vt=Mt.side;Mt.side=rn,Mt.needsUpdate=!0,be(Bt,ae,ue,Ft,Mt,je),Mt.side=Vt,Mt.needsUpdate=!0,Ze=!0}}Ze===!0&&(H.updateMultisampleRenderTarget(ye),H.updateRenderTargetMipmap(ye))}T.setRenderTarget(Be),T.setClearColor(j,se),et!==void 0&&(ue.viewport=et),T.toneMapping=Oe}function ve(U,te,ae){let ue=te.isScene===!0?te.overrideMaterial:null;for(let ie=0,ye=U.length;ie<ye;ie++){let De=U[ie],Be=De.object,Oe=De.geometry,et=ue===null?De.material:ue,Ze=De.group;Be.layers.test(ae.layers)&&be(Be,te,ae,Oe,et,Ze)}}function be(U,te,ae,ue,ie,ye){U.onBeforeRender(T,te,ae,ue,ie,ye),U.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ie.onBeforeRender(T,te,ae,ue,U,ye),ie.transparent===!0&&ie.side===Kt&&ie.forceSinglePass===!1?(ie.side=rn,ie.needsUpdate=!0,T.renderBufferDirect(ae,te,ue,ie,U,ye),ie.side=Ai,ie.needsUpdate=!0,T.renderBufferDirect(ae,te,ue,ie,U,ye),ie.side=Kt):T.renderBufferDirect(ae,te,ue,ie,U,ye),U.onAfterRender(T,te,ae,ue,ie,ye)}function Le(U,te,ae){te.isScene!==!0&&(te=vt);let ue=Ke.get(U),ie=m.state.lights,ye=m.state.shadowsArray,De=ie.state.version,Be=Xe.getParameters(U,ie.state,ye,te,ae),Oe=Xe.getProgramCacheKey(Be),et=ue.programs;ue.environment=U.isMeshStandardMaterial?te.environment:null,ue.fog=te.fog,ue.envMap=(U.isMeshStandardMaterial?ce:L).get(U.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&U.envMap===null?te.environmentRotation:U.envMapRotation,et===void 0&&(U.addEventListener("dispose",O),et=new Map,ue.programs=et);let Ze=et.get(Oe);if(Ze!==void 0){if(ue.currentProgram===Ze&&ue.lightsStateVersion===De)return St(U,Be),Ze}else Be.uniforms=Xe.getUniforms(U),U.onBeforeCompile(Be,T),Ze=Xe.acquireProgram(Be,Oe),et.set(Oe,Ze),ue.uniforms=Be.uniforms;let We=ue.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(We.clippingPlanes=Ae.uniform),St(U,Be),ue.needsLights=nt(U),ue.lightsStateVersion=De,ue.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.directionalShadowMap.value=ie.state.directionalShadowMap,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotShadowMap.value=ie.state.spotShadowMap,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMap.value=ie.state.pointShadowMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),ue.currentProgram=Ze,ue.uniformsList=null,Ze}function Je(U){if(U.uniformsList===null){let te=U.currentProgram.getUniforms();U.uniformsList=gr.seqWithValue(te.seq,U.uniforms)}return U.uniformsList}function St(U,te){let ae=Ke.get(U);ae.outputColorSpace=te.outputColorSpace,ae.batching=te.batching,ae.batchingColor=te.batchingColor,ae.instancing=te.instancing,ae.instancingColor=te.instancingColor,ae.instancingMorph=te.instancingMorph,ae.skinning=te.skinning,ae.morphTargets=te.morphTargets,ae.morphNormals=te.morphNormals,ae.morphColors=te.morphColors,ae.morphTargetsCount=te.morphTargetsCount,ae.numClippingPlanes=te.numClippingPlanes,ae.numIntersection=te.numClipIntersection,ae.vertexAlphas=te.vertexAlphas,ae.vertexTangents=te.vertexTangents,ae.toneMapping=te.toneMapping}function it(U,te,ae,ue,ie){te.isScene!==!0&&(te=vt),H.resetTextureUnits();let ye=te.fog,De=ue.isMeshStandardMaterial?te.environment:null,Be=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ds,Oe=(ue.isMeshStandardMaterial?ce:L).get(ue.envMap||De),et=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ze=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),We=!!ae.morphAttributes.position,ot=!!ae.morphAttributes.normal,ft=!!ae.morphAttributes.color,Bt=Ri;ue.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Bt=T.toneMapping);let Ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Mt=Ft!==void 0?Ft.length:0,je=Ke.get(ue),Vt=m.state.lights;if(re===!0&&(pe===!0||U!==I)){let gn=U===I&&ue.id===P;Ae.setState(ue,U,gn)}let Rt=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Vt.state.version||je.outputColorSpace!==Be||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isBatchedMesh&&je.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&je.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&je.instancingMorph===!1&&ie.morphTexture!==null||je.envMap!==Oe||ue.fog===!0&&je.fog!==ye||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Ae.numPlanes||je.numIntersection!==Ae.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==Ze||je.morphTargets!==We||je.morphNormals!==ot||je.morphColors!==ft||je.toneMapping!==Bt||je.morphTargetsCount!==Mt)&&(Rt=!0):(Rt=!0,je.__version=ue.version);let ei=je.currentProgram;Rt===!0&&(ei=Le(ue,te,ie));let Os=!1,In=!1,Ar=!1,Ot=ei.getUniforms(),Gn=je.uniforms;if(qe.useProgram(ei.program)&&(Os=!0,In=!0,Ar=!0),ue.id!==P&&(P=ue.id,In=!0),Os||I!==U){qe.buffers.depth.getReversed()?(Me.copy(U.projectionMatrix),Gu(Me),Wu(Me),Ot.setValue(Q,"projectionMatrix",Me)):Ot.setValue(Q,"projectionMatrix",U.projectionMatrix),Ot.setValue(Q,"viewMatrix",U.matrixWorldInverse);let wn=Ot.map.cameraPosition;wn!==void 0&&wn.setValue(Q,Ge.setFromMatrixPosition(U.matrixWorld)),at.logarithmicDepthBuffer&&Ot.setValue(Q,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ot.setValue(Q,"isOrthographic",U.isOrthographicCamera===!0),I!==U&&(I=U,In=!0,Ar=!0)}if(ie.isSkinnedMesh){Ot.setOptional(Q,ie,"bindMatrix"),Ot.setOptional(Q,ie,"bindMatrixInverse");let gn=ie.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ot.setValue(Q,"boneTexture",gn.boneTexture,H))}ie.isBatchedMesh&&(Ot.setOptional(Q,ie,"batchingTexture"),Ot.setValue(Q,"batchingTexture",ie._matricesTexture,H),Ot.setOptional(Q,ie,"batchingIdTexture"),Ot.setValue(Q,"batchingIdTexture",ie._indirectTexture,H),Ot.setOptional(Q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ot.setValue(Q,"batchingColorTexture",ie._colorsTexture,H));let Wn=ae.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&st.update(ie,ae,ei),(In||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,Ot.setValue(Q,"receiveShadow",ie.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Gn.envMap.value=Oe,Gn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&te.environment!==null&&(Gn.envMapIntensity.value=te.environmentIntensity),In&&(Ot.setValue(Q,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&kt(Gn,Ar),ye&&ue.fog===!0&&Ne.refreshFogUniforms(Gn,ye),Ne.refreshMaterialUniforms(Gn,ue,X,$,m.state.transmissionRenderTarget[U.id]),gr.upload(Q,Je(je),Gn,H)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(gr.upload(Q,Je(je),Gn,H),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ot.setValue(Q,"center",ie.center),Ot.setValue(Q,"modelViewMatrix",ie.modelViewMatrix),Ot.setValue(Q,"normalMatrix",ie.normalMatrix),Ot.setValue(Q,"modelMatrix",ie.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let gn=ue.uniformsGroups;for(let wn=0,Ml=gn.length;wn<Ml;wn++){let ns=gn[wn];g.update(ns,ei),g.bind(ns,ei)}}return ei}function kt(U,te){U.ambientLightColor.needsUpdate=te,U.lightProbe.needsUpdate=te,U.directionalLights.needsUpdate=te,U.directionalLightShadows.needsUpdate=te,U.pointLights.needsUpdate=te,U.pointLightShadows.needsUpdate=te,U.spotLights.needsUpdate=te,U.spotLightShadows.needsUpdate=te,U.rectAreaLights.needsUpdate=te,U.hemisphereLights.needsUpdate=te}function nt(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(U,te,ae){Ke.get(U.texture).__webglTexture=te,Ke.get(U.depthTexture).__webglTexture=ae;let ue=Ke.get(U);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,te){let ae=Ke.get(U);ae.__webglFramebuffer=te,ae.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(U,te=0,ae=0){K=U,k=te,B=ae;let ue=!0,ie=null,ye=!1,De=!1;if(U){let Oe=Ke.get(U);if(Oe.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(Q.FRAMEBUFFER,null),ue=!1;else if(Oe.__webglFramebuffer===void 0)H.setupRenderTarget(U);else if(Oe.__hasExternalTextures)H.rebindTextures(U,Ke.get(U.texture).__webglTexture,Ke.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let We=U.depthTexture;if(Oe.__boundDepthTexture!==We){if(We!==null&&Ke.has(We)&&(U.width!==We.image.width||U.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(U)}}let et=U.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(De=!0);let Ze=Ke.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ze[te])?ie=Ze[te][ae]:ie=Ze[te],ye=!0):U.samples>0&&H.useMultisampledRTT(U)===!1?ie=Ke.get(U).__webglMultisampledFramebuffer:Array.isArray(Ze)?ie=Ze[ae]:ie=Ze,W.copy(U.viewport),J.copy(U.scissor),Z=U.scissorTest}else W.copy(Ie).multiplyScalar(X).floor(),J.copy(Ee).multiplyScalar(X).floor(),Z=Qe;if(qe.bindFramebuffer(Q.FRAMEBUFFER,ie)&&ue&&qe.drawBuffers(U,ie),qe.viewport(W),qe.scissor(J),qe.setScissorTest(Z),ye){let Oe=Ke.get(U.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe.__webglTexture,ae)}else if(De){let Oe=Ke.get(U.texture),et=te||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Oe.__webglTexture,ae||0,et)}P=-1},this.readRenderTargetPixels=function(U,te,ae,ue,ie,ye,De){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ke.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){qe.bindFramebuffer(Q.FRAMEBUFFER,Be);try{let Oe=U.texture,et=Oe.format,Ze=Oe.type;if(!at.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=U.width-ue&&ae>=0&&ae<=U.height-ie&&Q.readPixels(te,ae,ue,ie,lt.convert(et),lt.convert(Ze),ye)}finally{let Oe=K!==null?Ke.get(K).__webglFramebuffer:null;qe.bindFramebuffer(Q.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(U,te,ae,ue,ie,ye,De){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ke.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){let Oe=U.texture,et=Oe.format,Ze=Oe.type;if(!at.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=U.width-ue&&ae>=0&&ae<=U.height-ie){qe.bindFramebuffer(Q.FRAMEBUFFER,Be);let We=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,We),Q.bufferData(Q.PIXEL_PACK_BUFFER,ye.byteLength,Q.STREAM_READ),Q.readPixels(te,ae,ue,ie,lt.convert(et),lt.convert(Ze),0);let ot=K!==null?Ke.get(K).__webglFramebuffer:null;qe.bindFramebuffer(Q.FRAMEBUFFER,ot);let ft=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Hu(Q,ft,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,We),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ye),Q.deleteBuffer(We),Q.deleteSync(ft),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,te=null,ae=0){U.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,U=arguments[1]);let ue=Math.pow(2,-ae),ie=Math.floor(U.image.width*ue),ye=Math.floor(U.image.height*ue),De=te!==null?te.x:0,Be=te!==null?te.y:0;H.setTexture2D(U,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ae,0,0,De,Be,ie,ye),qe.unbindTexture()};let pt=Q.createFramebuffer(),zt=Q.createFramebuffer();this.copyTextureToTexture=function(U,te,ae=null,ue=null,ie=0,ye=null){U.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,U=arguments[1],te=arguments[2],ye=arguments[3]||0,ae=null),ye===null&&(ie!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=ie,ie=0):ye=0);let De,Be,Oe,et,Ze,We,ot,ft,Bt,Ft=U.isCompressedTexture?U.mipmaps[ye]:U.image;if(ae!==null)De=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,et=ae.min.x,Ze=ae.min.y,We=ae.isBox3?ae.min.z:0;else{let Wn=Math.pow(2,-ie);De=Math.floor(Ft.width*Wn),Be=Math.floor(Ft.height*Wn),U.isDataArrayTexture?Oe=Ft.depth:U.isData3DTexture?Oe=Math.floor(Ft.depth*Wn):Oe=1,et=0,Ze=0,We=0}ue!==null?(ot=ue.x,ft=ue.y,Bt=ue.z):(ot=0,ft=0,Bt=0);let Mt=lt.convert(te.format),je=lt.convert(te.type),Vt;te.isData3DTexture?(H.setTexture3D(te,0),Vt=Q.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(H.setTexture2DArray(te,0),Vt=Q.TEXTURE_2D_ARRAY):(H.setTexture2D(te,0),Vt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,te.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,te.unpackAlignment);let Rt=Q.getParameter(Q.UNPACK_ROW_LENGTH),ei=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Os=Q.getParameter(Q.UNPACK_SKIP_PIXELS),In=Q.getParameter(Q.UNPACK_SKIP_ROWS),Ar=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Ft.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ft.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,et),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ze),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,We);let Ot=U.isDataArrayTexture||U.isData3DTexture,Gn=te.isDataArrayTexture||te.isData3DTexture;if(U.isDepthTexture){let Wn=Ke.get(U),gn=Ke.get(te),wn=Ke.get(Wn.__renderTarget),Ml=Ke.get(gn.__renderTarget);qe.bindFramebuffer(Q.READ_FRAMEBUFFER,wn.__webglFramebuffer),qe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let ns=0;ns<Oe;ns++)Ot&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ke.get(U).__webglTexture,ie,We+ns),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ke.get(te).__webglTexture,ye,Bt+ns)),Q.blitFramebuffer(et,Ze,De,Be,ot,ft,De,Be,Q.DEPTH_BUFFER_BIT,Q.NEAREST);qe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),qe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||U.isRenderTargetTexture||Ke.has(U)){let Wn=Ke.get(U),gn=Ke.get(te);qe.bindFramebuffer(Q.READ_FRAMEBUFFER,pt),qe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,zt);for(let wn=0;wn<Oe;wn++)Ot?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Wn.__webglTexture,ie,We+wn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Wn.__webglTexture,ie),Gn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,gn.__webglTexture,ye,Bt+wn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,gn.__webglTexture,ye),ie!==0?Q.blitFramebuffer(et,Ze,De,Be,ot,ft,De,Be,Q.COLOR_BUFFER_BIT,Q.NEAREST):Gn?Q.copyTexSubImage3D(Vt,ye,ot,ft,Bt+wn,et,Ze,De,Be):Q.copyTexSubImage2D(Vt,ye,ot,ft,et,Ze,De,Be);qe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),qe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Gn?U.isDataTexture||U.isData3DTexture?Q.texSubImage3D(Vt,ye,ot,ft,Bt,De,Be,Oe,Mt,je,Ft.data):te.isCompressedArrayTexture?Q.compressedTexSubImage3D(Vt,ye,ot,ft,Bt,De,Be,Oe,Mt,Ft.data):Q.texSubImage3D(Vt,ye,ot,ft,Bt,De,Be,Oe,Mt,je,Ft):U.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ye,ot,ft,De,Be,Mt,je,Ft.data):U.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ye,ot,ft,Ft.width,Ft.height,Mt,Ft.data):Q.texSubImage2D(Q.TEXTURE_2D,ye,ot,ft,De,Be,Mt,je,Ft);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Rt),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ei),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Os),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,In),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ar),ye===0&&te.generateMipmaps&&Q.generateMipmap(Vt),qe.unbindTexture()},this.copyTextureToTexture3D=function(U,te,ae=null,ue=null,ie=0){return U.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,ue=arguments[1]||null,U=arguments[2],te=arguments[3],ie=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,te,ae,ue,ie)},this.initRenderTarget=function(U){Ke.get(U).__webglFramebuffer===void 0&&H.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?H.setTextureCube(U,0):U.isData3DTexture?H.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?H.setTexture2DArray(U,0):H.setTexture2D(U,0),qe.unbindTexture()},this.resetState=function(){k=0,B=0,K=null,qe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var ho=new q;function Jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(e),ho[n]=0,ho.normalize();let c=.5*o/(o+a),h=1-ho.angleTo(i)/l;return Math.sign(ho[t])===1?h*c:a/(o+a)+c+c*(1-h)}var yr=class extends Un{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new q,l=new q,c=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,v=new q,M=.5/s;for(let x=0,m=0;x<h.length;x+=3,m+=2)switch(a.fromArray(h,x),l.copy(a),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[x+0]=c.x*Math.sign(a.x)+l.x*r,h[x+1]=c.y*Math.sign(a.y)+l.y*r,h[x+2]=c.z*Math.sign(a.z)+l.z*r,u[x+0]=l.x,u[x+1]=l.y,u[x+2]=l.z,Math.floor(x/f)){case 0:v.set(1,0,0),p[m+0]=Jn(v,l,"z","y",r,n),p[m+1]=1-Jn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),p[m+0]=1-Jn(v,l,"z","y",r,n),p[m+1]=1-Jn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),p[m+0]=1-Jn(v,l,"x","z",r,e),p[m+1]=Jn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[m+0]=1-Jn(v,l,"x","z",r,e),p[m+1]=1-Jn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[m+0]=1-Jn(v,l,"x","y",r,e),p[m+1]=1-Jn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),p[m+0]=Jn(v,l,"x","y",r,e),p[m+1]=1-Jn(v,l,"y","x",r,t);break}}};var qc=[[{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[468,-82],sign:1,dir:1,travel:[[1066,-82],[1065.8,-66.3],[1065.2,-50.7],[1064.2,-35.1],[1062.7,-19.5],[1060.9,-3.9],[1058.6,11.5],[1056,27],[1052.9,42.3],[1049.5,57.6],[1045.6,72.8],[1041.4,87.8],[1036.7,102.8],[1031.7,117.6],[1026.3,132.3],[1020.5,146.8],[1014.3,161.2],[1007.7,175.4],[1000.8,189.5],[993.5,203.3],[985.9,217],[977.9,230.5],[969.5,243.7],[960.8,256.7],[951.8,269.5],[942.4,282],[932.7,294.3],[922.7,306.4],[912.4,318.1],[901.8,329.6],[890.8,340.8],[879.6,351.8],[868.1,362.4],[856.4,372.7],[844.3,382.7],[832,392.4],[819.5,401.8],[806.7,410.8],[793.7,419.5],[780.5,427.9],[767,435.9],[753.3,443.5],[739.5,450.8],[725.4,457.7],[711.2,464.3],[696.8,470.5],[682.3,476.3],[667.6,481.7],[652.8,486.7],[637.8,491.4],[622.8,495.6],[607.6,499.5],[592.3,502.9],[577,506],[561.5,508.6],[546.1,510.9],[530.5,512.7],[514.9,514.2],[499.3,515.2],[483.7,515.8],[468,516]],len:598,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[10,90],"Kitchen | Pleat":[13.5,90],"Kitchen | Countertop":[51,90],"Kitchen | Sill scribe":[56.5,86],"Kitchen | Laundry front":[64.5,88],"Kitchen | Nickel pull":[71,85],"Kitchen | Faceplate":[79,90],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Washer":[82,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},stowed:{"Kitchen | Countertop":[51,90],"Kitchen | Sill scribe":[56.5,86],"Kitchen | Laundry front":[64.5,88],"Kitchen | Nickel pull":[71,85],"Kitchen | Faceplate":[79,90],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Washer":[82,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},high:{"Kitchen | Stainless surround":[81,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},cleared:{},edgeGap:19.9},{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[1712,-82],sign:-1,dir:1,travel:[[1147,-82],[1147.2,-67.2],[1147.8,-52.4],[1148.7,-37.7],[1150.1,-22.9],[1151.8,-8.3],[1154,6.4],[1156.5,21],[1159.3,35.5],[1162.6,49.9],[1166.3,64.2],[1170.3,78.5],[1174.7,92.6],[1179.4,106.6],[1184.5,120.5],[1190,134.2],[1195.8,147.8],[1202,161.2],[1208.6,174.5],[1215.5,187.6],[1222.7,200.5],[1230.3,213.2],[1238.2,225.7],[1246.4,238],[1254.9,250.1],[1263.8,262],[1272.9,273.6],[1282.4,284.9],[1292.1,296.1],[1302.2,306.9],[1312.5,317.5],[1323.1,327.8],[1333.9,337.9],[1345.1,347.6],[1356.4,357.1],[1368,366.2],[1379.9,375.1],[1392,383.6],[1404.3,391.8],[1416.8,399.7],[1429.5,407.3],[1442.4,414.5],[1455.5,421.4],[1468.8,428],[1482.2,434.2],[1495.8,440],[1509.5,445.5],[1523.4,450.6],[1537.4,455.3],[1551.5,459.7],[1565.8,463.7],[1580.1,467.4],[1594.5,470.7],[1609,473.5],[1623.6,476],[1638.3,478.2],[1652.9,479.9],[1667.7,481.3],[1682.4,482.2],[1697.2,482.8],[1712,483]],len:565,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[11,90],"Kitchen | Pleat":[14,90]},stowed:{},high:{},cleared:{},edgeGap:4.7},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[3308,-82],sign:1,dir:1,travel:[[3856,-82],[3855.8,-67.7],[3855.2,-53.3],[3854.3,-39],[3853,-24.7],[3851.3,-10.5],[3849.3,3.7],[3846.8,17.9],[3844,31.9],[3840.9,45.9],[3837.3,59.8],[3833.4,73.6],[3829.2,87.3],[3824.6,100.9],[3819.6,114.4],[3814.3,127.7],[3808.6,140.9],[3802.6,153.9],[3796.3,166.8],[3789.6,179.5],[3782.6,192],[3775.2,204.3],[3767.6,216.5],[3759.6,228.4],[3751.3,240.1],[3742.8,251.6],[3733.9,262.9],[3724.7,273.9],[3715.2,284.7],[3705.5,295.2],[3695.5,305.5],[3685.2,315.5],[3674.7,325.2],[3663.9,334.7],[3652.9,343.9],[3641.6,352.8],[3630.1,361.3],[3618.4,369.6],[3606.5,377.6],[3594.3,385.2],[3582,392.6],[3569.5,399.6],[3556.8,406.3],[3543.9,412.6],[3530.9,418.6],[3517.7,424.3],[3504.4,429.6],[3490.9,434.6],[3477.3,439.2],[3463.6,443.4],[3449.8,447.3],[3435.9,450.9],[3421.9,454],[3407.9,456.8],[3393.7,459.3],[3379.5,461.3],[3365.3,463],[3351,464.3],[3336.7,465.2],[3322.3,465.8],[3308,466]],len:548,height:[827,2253],thick:70,raw:{"Living | Washable pad":[17,79.5]},stowed:{},high:{},cleared:{},edgeGap:19.5},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[4452,-82],sign:-1,dir:1,travel:[[3937,-82],[3937.2,-68.5],[3937.7,-55],[3938.6,-41.6],[3939.8,-28.2],[3941.4,-14.8],[3943.3,-1.4],[3945.6,11.9],[3948.3,25.1],[3951.2,38.2],[3954.5,51.3],[3958.2,64.3],[3962.2,77.1],[3966.5,89.9],[3971.2,102.6],[3976.2,115.1],[3981.5,127.5],[3987.2,139.7],[3993.1,151.8],[3999.4,163.7],[4006,175.5],[4012.9,187.1],[4020.1,198.5],[4027.6,209.7],[4035.4,220.7],[4043.4,231.5],[4051.8,242.1],[4060.4,252.5],[4069.3,262.6],[4078.4,272.5],[4087.8,282.2],[4097.5,291.6],[4107.4,300.7],[4117.5,309.6],[4127.9,318.2],[4138.5,326.6],[4149.3,334.6],[4160.3,342.4],[4171.5,349.9],[4182.9,357.1],[4194.5,364],[4206.3,370.6],[4218.2,376.9],[4230.3,382.8],[4242.5,388.5],[4254.9,393.8],[4267.4,398.8],[4280.1,403.5],[4292.9,407.8],[4305.7,411.8],[4318.7,415.5],[4331.8,418.8],[4344.9,421.7],[4358.1,424.4],[4371.4,426.7],[4384.8,428.6],[4398.2,430.2],[4411.6,431.4],[4425,432.3],[4438.5,432.8],[4452,433]],len:515,height:[827,2253],thick:70,raw:{"Living | Washable pad":[18,71.5],"Shell | Double pleat drape":[89.5,90]},stowed:{},high:{},cleared:{},edgeGap:4.3},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[6478,1208],sign:1,dir:1,travel:[[6986,1208],[6985.8,1221.3],[6985.3,1234.6],[6984.4,1247.9],[6983.2,1261.1],[6981.7,1274.3],[6979.7,1287.5],[6977.5,1300.6],[6974.9,1313.6],[6972,1326.6],[6968.7,1339.5],[6965.1,1352.3],[6961.1,1365],[6956.9,1377.6],[6952.3,1390.1],[6947.3,1402.4],[6942.1,1414.6],[6936.5,1426.7],[6930.6,1438.6],[6924.4,1450.4],[6917.9,1462],[6911.1,1473.4],[6904,1484.7],[6896.7,1495.7],[6889,1506.6],[6881,1517.3],[6872.8,1527.7],[6864.3,1537.9],[6855.5,1547.9],[6846.5,1557.7],[6837.2,1567.2],[6827.7,1576.5],[6817.9,1585.5],[6807.9,1594.3],[6797.7,1602.8],[6787.3,1611],[6776.6,1619],[6765.7,1626.7],[6754.7,1634],[6743.4,1641.1],[6732,1647.9],[6720.4,1654.4],[6708.6,1660.6],[6696.7,1666.5],[6684.6,1672.1],[6672.4,1677.3],[6660.1,1682.3],[6647.6,1686.9],[6635,1691.1],[6622.3,1695.1],[6609.5,1698.7],[6596.6,1702],[6583.6,1704.9],[6570.6,1707.5],[6557.5,1709.7],[6544.3,1711.7],[6531.1,1713.2],[6517.9,1714.4],[6504.6,1715.3],[6491.3,1715.8],[6478,1716]],len:508,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:19.2},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[7542,1208],sign:-1,dir:1,travel:[[7067,1208],[7067.2,1220.4],[7067.7,1232.9],[7068.5,1245.3],[7069.6,1257.7],[7071.1,1270],[7072.8,1282.3],[7075,1294.6],[7077.4,1306.8],[7080.1,1318.9],[7083.2,1330.9],[7086.6,1342.9],[7090.2,1354.8],[7094.2,1366.6],[7098.5,1378.2],[7103.2,1389.8],[7108.1,1401.2],[7113.3,1412.5],[7118.8,1423.6],[7124.6,1434.7],[7130.6,1445.5],[7137,1456.2],[7143.6,1466.7],[7150.5,1477],[7157.7,1487.2],[7165.2,1497.2],[7172.9,1506.9],[7180.8,1516.5],[7189,1525.8],[7197.4,1535],[7206.1,1543.9],[7215,1552.6],[7224.2,1561],[7233.5,1569.2],[7243.1,1577.1],[7252.8,1584.8],[7262.8,1592.3],[7273,1599.5],[7283.3,1606.4],[7293.8,1613],[7304.5,1619.4],[7315.3,1625.4],[7326.4,1631.2],[7337.5,1636.7],[7348.8,1641.9],[7360.2,1646.8],[7371.8,1651.5],[7383.4,1655.8],[7395.2,1659.8],[7407.1,1663.4],[7419.1,1666.8],[7431.1,1669.9],[7443.2,1672.6],[7455.4,1675],[7467.7,1677.2],[7480,1678.9],[7492.3,1680.4],[7504.7,1681.5],[7517.1,1682.3],[7529.6,1682.8],[7542,1683]],len:475,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.9},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043B\u0435\u0432\u0430",axis:[2978,5540],sign:1,dir:-1,travel:[[3544,5540],[3543.8,5525.2],[3543.2,5510.4],[3542.3,5495.6],[3540.9,5480.8],[3539.2,5466.1],[3537,5451.5],[3534.5,5436.9],[3531.6,5422.3],[3528.4,5407.9],[3524.7,5393.5],[3520.7,5379.2],[3516.3,5365.1],[3511.5,5351.1],[3506.4,5337.2],[3500.9,5323.4],[3495.1,5309.8],[3488.9,5296.3],[3482.3,5283],[3475.4,5269.9],[3468.2,5257],[3460.6,5244.3],[3452.7,5231.7],[3444.5,5219.4],[3435.9,5207.3],[3427,5195.4],[3417.9,5183.8],[3408.4,5172.4],[3398.6,5161.3],[3388.6,5150.4],[3378.2,5139.8],[3367.6,5129.4],[3356.7,5119.4],[3345.6,5109.6],[3334.2,5100.1],[3322.6,5091],[3310.7,5082.1],[3298.6,5073.5],[3286.3,5065.3],[3273.7,5057.4],[3261,5049.8],[3248.1,5042.6],[3235,5035.7],[3221.7,5029.1],[3208.2,5022.9],[3194.6,5017.1],[3180.8,5011.6],[3166.9,5006.5],[3152.9,5001.7],[3138.8,4997.3],[3124.5,4993.3],[3110.1,4989.6],[3095.7,4986.4],[3081.1,4983.5],[3066.5,4981],[3051.9,4978.8],[3037.2,4977.1],[3022.4,4975.7],[3007.6,4974.8],[2992.8,4974.2],[2978,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[3552,5540],sign:-1,dir:-1,travel:[[2986,5540],[2986.2,5525.2],[2986.8,5510.4],[2987.7,5495.6],[2989.1,5480.8],[2990.8,5466.1],[2993,5451.5],[2995.5,5436.9],[2998.4,5422.3],[3001.6,5407.9],[3005.3,5393.5],[3009.3,5379.2],[3013.7,5365.1],[3018.5,5351.1],[3023.6,5337.2],[3029.1,5323.4],[3034.9,5309.8],[3041.1,5296.3],[3047.7,5283],[3054.6,5269.9],[3061.8,5257],[3069.4,5244.3],[3077.3,5231.7],[3085.5,5219.4],[3094.1,5207.3],[3103,5195.4],[3112.1,5183.8],[3121.6,5172.4],[3131.4,5161.3],[3141.4,5150.4],[3151.8,5139.8],[3162.4,5129.4],[3173.3,5119.4],[3184.4,5109.6],[3195.8,5100.1],[3207.4,5091],[3219.3,5082.1],[3231.4,5073.5],[3243.7,5065.3],[3256.3,5057.4],[3269,5049.8],[3281.9,5042.6],[3295,5035.7],[3308.3,5029.1],[3321.8,5022.9],[3335.4,5017.1],[3349.2,5011.6],[3363.1,5006.5],[3377.1,5001.7],[3391.2,4997.3],[3405.5,4993.3],[3419.9,4989.6],[3434.3,4986.4],[3448.9,4983.5],[3463.5,4981],[3478.1,4978.8],[3492.8,4977.1],[3507.6,4975.7],[3522.4,4974.8],[3537.2,4974.2],[3552,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2}],[{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[468,-82],sign:1,dir:1,travel:[[1066,-82],[1065.8,-66.3],[1065.2,-50.7],[1064.2,-35.1],[1062.7,-19.5],[1060.9,-3.9],[1058.6,11.5],[1056,27],[1052.9,42.3],[1049.5,57.6],[1045.6,72.8],[1041.4,87.8],[1036.7,102.8],[1031.7,117.6],[1026.3,132.3],[1020.5,146.8],[1014.3,161.2],[1007.7,175.4],[1000.8,189.5],[993.5,203.3],[985.9,217],[977.9,230.5],[969.5,243.7],[960.8,256.7],[951.8,269.5],[942.4,282],[932.7,294.3],[922.7,306.4],[912.4,318.1],[901.8,329.6],[890.8,340.8],[879.6,351.8],[868.1,362.4],[856.4,372.7],[844.3,382.7],[832,392.4],[819.5,401.8],[806.7,410.8],[793.7,419.5],[780.5,427.9],[767,435.9],[753.3,443.5],[739.5,450.8],[725.4,457.7],[711.2,464.3],[696.8,470.5],[682.3,476.3],[667.6,481.7],[652.8,486.7],[637.8,491.4],[622.8,495.6],[607.6,499.5],[592.3,502.9],[577,506],[561.5,508.6],[546.1,510.9],[530.5,512.7],[514.9,514.2],[499.3,515.2],[483.7,515.8],[468,516]],len:598,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[10,90],"Kitchen | Pleat":[13.5,90],"Kitchen | Countertop":[52.5,90],"Kitchen | Radiator scribe":[55.5,86.5],"Kitchen | Case":[65,90],"Kitchen | Drawer fascia":[66,88],"Kitchen | Edge pull":[69,85.5],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},stowed:{"Kitchen | Countertop":[52.5,90],"Kitchen | Radiator scribe":[55.5,86.5],"Kitchen | Case":[65,90],"Kitchen | Drawer fascia":[66,88],"Kitchen | Edge pull":[69,85.5],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},high:{"Kitchen | Stainless surround":[81,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},cleared:{},edgeGap:19.9},{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[1712,-82],sign:-1,dir:1,travel:[[1147,-82],[1147.2,-67.2],[1147.8,-52.4],[1148.7,-37.7],[1150.1,-22.9],[1151.8,-8.3],[1154,6.4],[1156.5,21],[1159.3,35.5],[1162.6,49.9],[1166.3,64.2],[1170.3,78.5],[1174.7,92.6],[1179.4,106.6],[1184.5,120.5],[1190,134.2],[1195.8,147.8],[1202,161.2],[1208.6,174.5],[1215.5,187.6],[1222.7,200.5],[1230.3,213.2],[1238.2,225.7],[1246.4,238],[1254.9,250.1],[1263.8,262],[1272.9,273.6],[1282.4,284.9],[1292.1,296.1],[1302.2,306.9],[1312.5,317.5],[1323.1,327.8],[1333.9,337.9],[1345.1,347.6],[1356.4,357.1],[1368,366.2],[1379.9,375.1],[1392,383.6],[1404.3,391.8],[1416.8,399.7],[1429.5,407.3],[1442.4,414.5],[1455.5,421.4],[1468.8,428],[1482.2,434.2],[1495.8,440],[1509.5,445.5],[1523.4,450.6],[1537.4,455.3],[1551.5,459.7],[1565.8,463.7],[1580.1,467.4],[1594.5,470.7],[1609,473.5],[1623.6,476],[1638.3,478.2],[1652.9,479.9],[1667.7,481.3],[1682.4,482.2],[1697.2,482.8],[1712,483]],len:565,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[11,90],"Kitchen | Pleat":[14,90]},stowed:{},high:{},cleared:{},edgeGap:4.7},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[3308,-82],sign:1,dir:1,travel:[[3856,-82],[3855.8,-67.7],[3855.2,-53.3],[3854.3,-39],[3853,-24.7],[3851.3,-10.5],[3849.3,3.7],[3846.8,17.9],[3844,31.9],[3840.9,45.9],[3837.3,59.8],[3833.4,73.6],[3829.2,87.3],[3824.6,100.9],[3819.6,114.4],[3814.3,127.7],[3808.6,140.9],[3802.6,153.9],[3796.3,166.8],[3789.6,179.5],[3782.6,192],[3775.2,204.3],[3767.6,216.5],[3759.6,228.4],[3751.3,240.1],[3742.8,251.6],[3733.9,262.9],[3724.7,273.9],[3715.2,284.7],[3705.5,295.2],[3695.5,305.5],[3685.2,315.5],[3674.7,325.2],[3663.9,334.7],[3652.9,343.9],[3641.6,352.8],[3630.1,361.3],[3618.4,369.6],[3606.5,377.6],[3594.3,385.2],[3582,392.6],[3569.5,399.6],[3556.8,406.3],[3543.9,412.6],[3530.9,418.6],[3517.7,424.3],[3504.4,429.6],[3490.9,434.6],[3477.3,439.2],[3463.6,443.4],[3449.8,447.3],[3435.9,450.9],[3421.9,454],[3407.9,456.8],[3393.7,459.3],[3379.5,461.3],[3365.3,463],[3351,464.3],[3336.7,465.2],[3322.3,465.8],[3308,466]],len:548,height:[827,2253],thick:70,raw:{"Living | Washable pad":[17,79.5]},stowed:{},high:{},cleared:{},edgeGap:19.5},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[4452,-82],sign:-1,dir:1,travel:[[3937,-82],[3937.2,-68.5],[3937.7,-55],[3938.6,-41.6],[3939.8,-28.2],[3941.4,-14.8],[3943.3,-1.4],[3945.6,11.9],[3948.3,25.1],[3951.2,38.2],[3954.5,51.3],[3958.2,64.3],[3962.2,77.1],[3966.5,89.9],[3971.2,102.6],[3976.2,115.1],[3981.5,127.5],[3987.2,139.7],[3993.1,151.8],[3999.4,163.7],[4006,175.5],[4012.9,187.1],[4020.1,198.5],[4027.6,209.7],[4035.4,220.7],[4043.4,231.5],[4051.8,242.1],[4060.4,252.5],[4069.3,262.6],[4078.4,272.5],[4087.8,282.2],[4097.5,291.6],[4107.4,300.7],[4117.5,309.6],[4127.9,318.2],[4138.5,326.6],[4149.3,334.6],[4160.3,342.4],[4171.5,349.9],[4182.9,357.1],[4194.5,364],[4206.3,370.6],[4218.2,376.9],[4230.3,382.8],[4242.5,388.5],[4254.9,393.8],[4267.4,398.8],[4280.1,403.5],[4292.9,407.8],[4305.7,411.8],[4318.7,415.5],[4331.8,418.8],[4344.9,421.7],[4358.1,424.4],[4371.4,426.7],[4384.8,428.6],[4398.2,430.2],[4411.6,431.4],[4425,432.3],[4438.5,432.8],[4452,433]],len:515,height:[827,2253],thick:70,raw:{"Living | Washable pad":[18,71.5],"Shell | Double pleat drape":[89.5,90]},stowed:{},high:{},cleared:{},edgeGap:4.3},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[6478,1208],sign:1,dir:1,travel:[[6986,1208],[6985.8,1221.3],[6985.3,1234.6],[6984.4,1247.9],[6983.2,1261.1],[6981.7,1274.3],[6979.7,1287.5],[6977.5,1300.6],[6974.9,1313.6],[6972,1326.6],[6968.7,1339.5],[6965.1,1352.3],[6961.1,1365],[6956.9,1377.6],[6952.3,1390.1],[6947.3,1402.4],[6942.1,1414.6],[6936.5,1426.7],[6930.6,1438.6],[6924.4,1450.4],[6917.9,1462],[6911.1,1473.4],[6904,1484.7],[6896.7,1495.7],[6889,1506.6],[6881,1517.3],[6872.8,1527.7],[6864.3,1537.9],[6855.5,1547.9],[6846.5,1557.7],[6837.2,1567.2],[6827.7,1576.5],[6817.9,1585.5],[6807.9,1594.3],[6797.7,1602.8],[6787.3,1611],[6776.6,1619],[6765.7,1626.7],[6754.7,1634],[6743.4,1641.1],[6732,1647.9],[6720.4,1654.4],[6708.6,1660.6],[6696.7,1666.5],[6684.6,1672.1],[6672.4,1677.3],[6660.1,1682.3],[6647.6,1686.9],[6635,1691.1],[6622.3,1695.1],[6609.5,1698.7],[6596.6,1702],[6583.6,1704.9],[6570.6,1707.5],[6557.5,1709.7],[6544.3,1711.7],[6531.1,1713.2],[6517.9,1714.4],[6504.6,1715.3],[6491.3,1715.8],[6478,1716]],len:508,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:19.2},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[7542,1208],sign:-1,dir:1,travel:[[7067,1208],[7067.2,1220.4],[7067.7,1232.9],[7068.5,1245.3],[7069.6,1257.7],[7071.1,1270],[7072.8,1282.3],[7075,1294.6],[7077.4,1306.8],[7080.1,1318.9],[7083.2,1330.9],[7086.6,1342.9],[7090.2,1354.8],[7094.2,1366.6],[7098.5,1378.2],[7103.2,1389.8],[7108.1,1401.2],[7113.3,1412.5],[7118.8,1423.6],[7124.6,1434.7],[7130.6,1445.5],[7137,1456.2],[7143.6,1466.7],[7150.5,1477],[7157.7,1487.2],[7165.2,1497.2],[7172.9,1506.9],[7180.8,1516.5],[7189,1525.8],[7197.4,1535],[7206.1,1543.9],[7215,1552.6],[7224.2,1561],[7233.5,1569.2],[7243.1,1577.1],[7252.8,1584.8],[7262.8,1592.3],[7273,1599.5],[7283.3,1606.4],[7293.8,1613],[7304.5,1619.4],[7315.3,1625.4],[7326.4,1631.2],[7337.5,1636.7],[7348.8,1641.9],[7360.2,1646.8],[7371.8,1651.5],[7383.4,1655.8],[7395.2,1659.8],[7407.1,1663.4],[7419.1,1666.8],[7431.1,1669.9],[7443.2,1672.6],[7455.4,1675],[7467.7,1677.2],[7480,1678.9],[7492.3,1680.4],[7504.7,1681.5],[7517.1,1682.3],[7529.6,1682.8],[7542,1683]],len:475,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.9},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043B\u0435\u0432\u0430",axis:[2978,5540],sign:1,dir:-1,travel:[[3544,5540],[3543.8,5525.2],[3543.2,5510.4],[3542.3,5495.6],[3540.9,5480.8],[3539.2,5466.1],[3537,5451.5],[3534.5,5436.9],[3531.6,5422.3],[3528.4,5407.9],[3524.7,5393.5],[3520.7,5379.2],[3516.3,5365.1],[3511.5,5351.1],[3506.4,5337.2],[3500.9,5323.4],[3495.1,5309.8],[3488.9,5296.3],[3482.3,5283],[3475.4,5269.9],[3468.2,5257],[3460.6,5244.3],[3452.7,5231.7],[3444.5,5219.4],[3435.9,5207.3],[3427,5195.4],[3417.9,5183.8],[3408.4,5172.4],[3398.6,5161.3],[3388.6,5150.4],[3378.2,5139.8],[3367.6,5129.4],[3356.7,5119.4],[3345.6,5109.6],[3334.2,5100.1],[3322.6,5091],[3310.7,5082.1],[3298.6,5073.5],[3286.3,5065.3],[3273.7,5057.4],[3261,5049.8],[3248.1,5042.6],[3235,5035.7],[3221.7,5029.1],[3208.2,5022.9],[3194.6,5017.1],[3180.8,5011.6],[3166.9,5006.5],[3152.9,5001.7],[3138.8,4997.3],[3124.5,4993.3],[3110.1,4989.6],[3095.7,4986.4],[3081.1,4983.5],[3066.5,4981],[3051.9,4978.8],[3037.2,4977.1],[3022.4,4975.7],[3007.6,4974.8],[2992.8,4974.2],[2978,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[3552,5540],sign:-1,dir:-1,travel:[[2986,5540],[2986.2,5525.2],[2986.8,5510.4],[2987.7,5495.6],[2989.1,5480.8],[2990.8,5466.1],[2993,5451.5],[2995.5,5436.9],[2998.4,5422.3],[3001.6,5407.9],[3005.3,5393.5],[3009.3,5379.2],[3013.7,5365.1],[3018.5,5351.1],[3023.6,5337.2],[3029.1,5323.4],[3034.9,5309.8],[3041.1,5296.3],[3047.7,5283],[3054.6,5269.9],[3061.8,5257],[3069.4,5244.3],[3077.3,5231.7],[3085.5,5219.4],[3094.1,5207.3],[3103,5195.4],[3112.1,5183.8],[3121.6,5172.4],[3131.4,5161.3],[3141.4,5150.4],[3151.8,5139.8],[3162.4,5129.4],[3173.3,5119.4],[3184.4,5109.6],[3195.8,5100.1],[3207.4,5091],[3219.3,5082.1],[3231.4,5073.5],[3243.7,5065.3],[3256.3,5057.4],[3269,5049.8],[3281.9,5042.6],[3295,5035.7],[3308.3,5029.1],[3321.8,5022.9],[3335.4,5017.1],[3349.2,5011.6],[3363.1,5006.5],[3377.1,5001.7],[3391.2,4997.3],[3405.5,4993.3],[3419.9,4989.6],[3434.3,4986.4],[3448.9,4983.5],[3463.5,4981],[3478.1,4978.8],[3492.8,4977.1],[3507.6,4975.7],[3522.4,4974.8],[3537.2,4974.2],[3552,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2}],[{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[468,-82],sign:1,dir:1,travel:[[1066,-82],[1065.8,-66.3],[1065.2,-50.7],[1064.2,-35.1],[1062.7,-19.5],[1060.9,-3.9],[1058.6,11.5],[1056,27],[1052.9,42.3],[1049.5,57.6],[1045.6,72.8],[1041.4,87.8],[1036.7,102.8],[1031.7,117.6],[1026.3,132.3],[1020.5,146.8],[1014.3,161.2],[1007.7,175.4],[1000.8,189.5],[993.5,203.3],[985.9,217],[977.9,230.5],[969.5,243.7],[960.8,256.7],[951.8,269.5],[942.4,282],[932.7,294.3],[922.7,306.4],[912.4,318.1],[901.8,329.6],[890.8,340.8],[879.6,351.8],[868.1,362.4],[856.4,372.7],[844.3,382.7],[832,392.4],[819.5,401.8],[806.7,410.8],[793.7,419.5],[780.5,427.9],[767,435.9],[753.3,443.5],[739.5,450.8],[725.4,457.7],[711.2,464.3],[696.8,470.5],[682.3,476.3],[667.6,481.7],[652.8,486.7],[637.8,491.4],[622.8,495.6],[607.6,499.5],[592.3,502.9],[577,506],[561.5,508.6],[546.1,510.9],[530.5,512.7],[514.9,514.2],[499.3,515.2],[483.7,515.8],[468,516]],len:598,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[10,90],"Kitchen | Pleat":[13.5,90],"Kitchen | Countertop":[51,90],"Kitchen | Sill scribe":[56.5,86],"Kitchen | Laundry front":[64.5,88],"Kitchen | Nickel pull":[71,85],"Kitchen | Faceplate":[79,90],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Washer":[82,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},stowed:{"Kitchen | Countertop":[51,90],"Kitchen | Sill scribe":[56.5,86],"Kitchen | Laundry front":[64.5,88],"Kitchen | Nickel pull":[71,85],"Kitchen | Faceplate":[79,90],"Kitchen | Drip tray":[80,90],"Kitchen | Stainless surround":[81,90],"Kitchen | Washer":[82,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},high:{"Kitchen | Stainless surround":[81,90],"Kitchen | Removable grating":[82,90],"Kitchen | Tray rib":[83,90],"Kitchen | Handle":[83.5,90],"Kitchen | Control glass":[85.5,90],"Kitchen | Dispensing head":[86,90],"Kitchen | Edge cap":[86,90],"Kitchen | Heat setting":[86,90],"Kitchen | Polished shoe":[87,90],"Kitchen | Ceramic espresso":[87.5,90],"Kitchen | Coffee":[88.5,90],"Kitchen | Crema":[88.5,90],"Kitchen | Foam trace":[88.5,90],"Kitchen | Bubble":[89.5,90]},cleared:{},edgeGap:19.9},{title:"\u041A\u0443\u0445\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[1712,-82],sign:-1,dir:1,travel:[[1147,-82],[1147.2,-67.2],[1147.8,-52.4],[1148.7,-37.7],[1150.1,-22.9],[1151.8,-8.3],[1154,6.4],[1156.5,21],[1159.3,35.5],[1162.6,49.9],[1166.3,64.2],[1170.3,78.5],[1174.7,92.6],[1179.4,106.6],[1184.5,120.5],[1190,134.2],[1195.8,147.8],[1202,161.2],[1208.6,174.5],[1215.5,187.6],[1222.7,200.5],[1230.3,213.2],[1238.2,225.7],[1246.4,238],[1254.9,250.1],[1263.8,262],[1272.9,273.6],[1282.4,284.9],[1292.1,296.1],[1302.2,306.9],[1312.5,317.5],[1323.1,327.8],[1333.9,337.9],[1345.1,347.6],[1356.4,357.1],[1368,366.2],[1379.9,375.1],[1392,383.6],[1404.3,391.8],[1416.8,399.7],[1429.5,407.3],[1442.4,414.5],[1455.5,421.4],[1468.8,428],[1482.2,434.2],[1495.8,440],[1509.5,445.5],[1523.4,450.6],[1537.4,455.3],[1551.5,459.7],[1565.8,463.7],[1580.1,467.4],[1594.5,470.7],[1609,473.5],[1623.6,476],[1638.3,478.2],[1652.9,479.9],[1667.7,481.3],[1682.4,482.2],[1697.2,482.8],[1712,483]],len:565,height:[827,2253],thick:70,raw:{"Kitchen | Roman shade":[11,90],"Kitchen | Pleat":[14,90]},stowed:{},high:{},cleared:{},edgeGap:4.7},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[3308,-82],sign:1,dir:1,travel:[[3856,-82],[3855.8,-67.7],[3855.2,-53.3],[3854.3,-39],[3853,-24.7],[3851.3,-10.5],[3849.3,3.7],[3846.8,17.9],[3844,31.9],[3840.9,45.9],[3837.3,59.8],[3833.4,73.6],[3829.2,87.3],[3824.6,100.9],[3819.6,114.4],[3814.3,127.7],[3808.6,140.9],[3802.6,153.9],[3796.3,166.8],[3789.6,179.5],[3782.6,192],[3775.2,204.3],[3767.6,216.5],[3759.6,228.4],[3751.3,240.1],[3742.8,251.6],[3733.9,262.9],[3724.7,273.9],[3715.2,284.7],[3705.5,295.2],[3695.5,305.5],[3685.2,315.5],[3674.7,325.2],[3663.9,334.7],[3652.9,343.9],[3641.6,352.8],[3630.1,361.3],[3618.4,369.6],[3606.5,377.6],[3594.3,385.2],[3582,392.6],[3569.5,399.6],[3556.8,406.3],[3543.9,412.6],[3530.9,418.6],[3517.7,424.3],[3504.4,429.6],[3490.9,434.6],[3477.3,439.2],[3463.6,443.4],[3449.8,447.3],[3435.9,450.9],[3421.9,454],[3407.9,456.8],[3393.7,459.3],[3379.5,461.3],[3365.3,463],[3351,464.3],[3336.7,465.2],[3322.3,465.8],[3308,466]],len:548,height:[827,2253],thick:70,raw:{"Living | Washable pad":[17,79.5],"Living | Cat shelf":[18,90],"Living | Perch plate":[37.5,90],"Living | Perch brace":[40.5,88.5]},stowed:{},high:{},cleared:{},edgeGap:19.5},{title:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[4452,-82],sign:-1,dir:1,travel:[[3937,-82],[3937.2,-68.5],[3937.7,-55],[3938.6,-41.6],[3939.8,-28.2],[3941.4,-14.8],[3943.3,-1.4],[3945.6,11.9],[3948.3,25.1],[3951.2,38.2],[3954.5,51.3],[3958.2,64.3],[3962.2,77.1],[3966.5,89.9],[3971.2,102.6],[3976.2,115.1],[3981.5,127.5],[3987.2,139.7],[3993.1,151.8],[3999.4,163.7],[4006,175.5],[4012.9,187.1],[4020.1,198.5],[4027.6,209.7],[4035.4,220.7],[4043.4,231.5],[4051.8,242.1],[4060.4,252.5],[4069.3,262.6],[4078.4,272.5],[4087.8,282.2],[4097.5,291.6],[4107.4,300.7],[4117.5,309.6],[4127.9,318.2],[4138.5,326.6],[4149.3,334.6],[4160.3,342.4],[4171.5,349.9],[4182.9,357.1],[4194.5,364],[4206.3,370.6],[4218.2,376.9],[4230.3,382.8],[4242.5,388.5],[4254.9,393.8],[4267.4,398.8],[4280.1,403.5],[4292.9,407.8],[4305.7,411.8],[4318.7,415.5],[4331.8,418.8],[4344.9,421.7],[4358.1,424.4],[4371.4,426.7],[4384.8,428.6],[4398.2,430.2],[4411.6,431.4],[4425,432.3],[4438.5,432.8],[4452,433]],len:515,height:[827,2253],thick:70,raw:{"Living | Washable pad":[18,71.5],"Living | Cat shelf":[19.5,85],"Living | Perch plate":[25,60.5],"Living | Perch brace":[26.5,79],"Shell | Double pleat drape":[89.5,90]},stowed:{},high:{},cleared:{},edgeGap:4.3},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043B\u0435\u0432\u0430",axis:[6478,1208],sign:1,dir:1,travel:[[6986,1208],[6985.8,1221.3],[6985.3,1234.6],[6984.4,1247.9],[6983.2,1261.1],[6981.7,1274.3],[6979.7,1287.5],[6977.5,1300.6],[6974.9,1313.6],[6972,1326.6],[6968.7,1339.5],[6965.1,1352.3],[6961.1,1365],[6956.9,1377.6],[6952.3,1390.1],[6947.3,1402.4],[6942.1,1414.6],[6936.5,1426.7],[6930.6,1438.6],[6924.4,1450.4],[6917.9,1462],[6911.1,1473.4],[6904,1484.7],[6896.7,1495.7],[6889,1506.6],[6881,1517.3],[6872.8,1527.7],[6864.3,1537.9],[6855.5,1547.9],[6846.5,1557.7],[6837.2,1567.2],[6827.7,1576.5],[6817.9,1585.5],[6807.9,1594.3],[6797.7,1602.8],[6787.3,1611],[6776.6,1619],[6765.7,1626.7],[6754.7,1634],[6743.4,1641.1],[6732,1647.9],[6720.4,1654.4],[6708.6,1660.6],[6696.7,1666.5],[6684.6,1672.1],[6672.4,1677.3],[6660.1,1682.3],[6647.6,1686.9],[6635,1691.1],[6622.3,1695.1],[6609.5,1698.7],[6596.6,1702],[6583.6,1704.9],[6570.6,1707.5],[6557.5,1709.7],[6544.3,1711.7],[6531.1,1713.2],[6517.9,1714.4],[6504.6,1715.3],[6491.3,1715.8],[6478,1716]],len:508,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:19.2},{title:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[7542,1208],sign:-1,dir:1,travel:[[7067,1208],[7067.2,1220.4],[7067.7,1232.9],[7068.5,1245.3],[7069.6,1257.7],[7071.1,1270],[7072.8,1282.3],[7075,1294.6],[7077.4,1306.8],[7080.1,1318.9],[7083.2,1330.9],[7086.6,1342.9],[7090.2,1354.8],[7094.2,1366.6],[7098.5,1378.2],[7103.2,1389.8],[7108.1,1401.2],[7113.3,1412.5],[7118.8,1423.6],[7124.6,1434.7],[7130.6,1445.5],[7137,1456.2],[7143.6,1466.7],[7150.5,1477],[7157.7,1487.2],[7165.2,1497.2],[7172.9,1506.9],[7180.8,1516.5],[7189,1525.8],[7197.4,1535],[7206.1,1543.9],[7215,1552.6],[7224.2,1561],[7233.5,1569.2],[7243.1,1577.1],[7252.8,1584.8],[7262.8,1592.3],[7273,1599.5],[7283.3,1606.4],[7293.8,1613],[7304.5,1619.4],[7315.3,1625.4],[7326.4,1631.2],[7337.5,1636.7],[7348.8,1641.9],[7360.2,1646.8],[7371.8,1651.5],[7383.4,1655.8],[7395.2,1659.8],[7407.1,1663.4],[7419.1,1666.8],[7431.1,1669.9],[7443.2,1672.6],[7455.4,1675],[7467.7,1677.2],[7480,1678.9],[7492.3,1680.4],[7504.7,1681.5],[7517.1,1682.3],[7529.6,1682.8],[7542,1683]],len:475,height:[827,2253],thick:70,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.9},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043B\u0435\u0432\u0430",axis:[2978,5540],sign:1,dir:-1,travel:[[3544,5540],[3543.8,5525.2],[3543.2,5510.4],[3542.3,5495.6],[3540.9,5480.8],[3539.2,5466.1],[3537,5451.5],[3534.5,5436.9],[3531.6,5422.3],[3528.4,5407.9],[3524.7,5393.5],[3520.7,5379.2],[3516.3,5365.1],[3511.5,5351.1],[3506.4,5337.2],[3500.9,5323.4],[3495.1,5309.8],[3488.9,5296.3],[3482.3,5283],[3475.4,5269.9],[3468.2,5257],[3460.6,5244.3],[3452.7,5231.7],[3444.5,5219.4],[3435.9,5207.3],[3427,5195.4],[3417.9,5183.8],[3408.4,5172.4],[3398.6,5161.3],[3388.6,5150.4],[3378.2,5139.8],[3367.6,5129.4],[3356.7,5119.4],[3345.6,5109.6],[3334.2,5100.1],[3322.6,5091],[3310.7,5082.1],[3298.6,5073.5],[3286.3,5065.3],[3273.7,5057.4],[3261,5049.8],[3248.1,5042.6],[3235,5035.7],[3221.7,5029.1],[3208.2,5022.9],[3194.6,5017.1],[3180.8,5011.6],[3166.9,5006.5],[3152.9,5001.7],[3138.8,4997.3],[3124.5,4993.3],[3110.1,4989.6],[3095.7,4986.4],[3081.1,4983.5],[3066.5,4981],[3051.9,4978.8],[3037.2,4977.1],[3022.4,4975.7],[3007.6,4974.8],[2992.8,4974.2],[2978,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2},{title:"\u0412\u0445\u043E\u0434 \xB7 \u043F\u0435\u0442\u043B\u0438 \u0441\u043F\u0440\u0430\u0432\u0430",axis:[3552,5540],sign:-1,dir:-1,travel:[[2986,5540],[2986.2,5525.2],[2986.8,5510.4],[2987.7,5495.6],[2989.1,5480.8],[2990.8,5466.1],[2993,5451.5],[2995.5,5436.9],[2998.4,5422.3],[3001.6,5407.9],[3005.3,5393.5],[3009.3,5379.2],[3013.7,5365.1],[3018.5,5351.1],[3023.6,5337.2],[3029.1,5323.4],[3034.9,5309.8],[3041.1,5296.3],[3047.7,5283],[3054.6,5269.9],[3061.8,5257],[3069.4,5244.3],[3077.3,5231.7],[3085.5,5219.4],[3094.1,5207.3],[3103,5195.4],[3112.1,5183.8],[3121.6,5172.4],[3131.4,5161.3],[3141.4,5150.4],[3151.8,5139.8],[3162.4,5129.4],[3173.3,5119.4],[3184.4,5109.6],[3195.8,5100.1],[3207.4,5091],[3219.3,5082.1],[3231.4,5073.5],[3243.7,5065.3],[3256.3,5057.4],[3269,5049.8],[3281.9,5042.6],[3295,5035.7],[3308.3,5029.1],[3321.8,5022.9],[3335.4,5017.1],[3349.2,5011.6],[3363.1,5006.5],[3377.1,5001.7],[3391.2,4997.3],[3405.5,4993.3],[3419.9,4989.6],[3434.3,4986.4],[3448.9,4983.5],[3463.5,4981],[3478.1,4978.8],[3492.8,4977.1],[3507.6,4975.7],[3522.4,4974.8],[3537.2,4974.2],[3552,4974]],len:566,height:[12,2140],thick:74,raw:{},stowed:{},high:{},cleared:{},edgeGap:3.2}]];function Mf(i,e){let{sign:t,dir:n,len:s,thick:r,axis:[o,a],height:[l,c]}=e,h=n<0,u=new yn,p=new yn;u.name="\u0417\u0430\u043C\u0435\u0440 \u2022 "+e.title,p.name="\u041F\u0440\u043E\u0432\u0435\u0440\u043E\u0447\u043D\u0430\u044F \u0434\u0443\u0433\u0430",i.add(u,p),u.position.set(o*.001,0,a*.001);let f=(F,R,T=.08)=>new An({color:F,roughness:R,metalness:T}),v=f(h?6440249:16774632,.45),M=f(13079131,.31,.74),x=new An({color:11126991,roughness:.052,metalness:.07,transparent:!0,opacity:.32,depthWrite:!1}),m=(F,R,T,A,k,B,K,P=2)=>{let I=new yr((T-R)/1e3,(K-B)/1e3,(k-A)/1e3,1,P/1e3),W=new xt(I,F);W.position.set(t*(R+T)*5e-4,(B+K)*5e-4,n*(A+k)*5e-4),W.castShadow=F!==x,W.receiveShadow=!0,u.add(W)};if(h)m(v,0,s,-r,0,l,c,4),m(M,s-112,s-82,0,70,960,1370,10),m(M,s-132,s-65,-1,22,808,884,5),m(M,276,296,-1,13,1510,1530,5);else{for(let F of[0,s-29])m(v,F,F+29,-r,0,l,c);for(let F of[l,c-29])m(v,29,s-29,-r,0,F,F+29);m(x,29,s-29,-42,-31,l+29,c-29),m(M,s-47,s-32,-1,36,1210,1245),m(M,s-103,s-32,32,48,1212,1236,6)}for(let F=0;F<2;F++){let R=[];for(let T=0;T<e.travel.length;T++){if(F?T*1.5+1.5<e.first:T*1.5>e.first)continue;let[A,k]=e.travel[T];R.push(new q(A*.001,h?.032:.846,k*.001))}R.length>1&&p.add(new xt(new _s(new ui(R),R.length,.0047,6,!1),new Ei({color:F?13526071:2590584})))}return F=>{u.rotation.y=-t*n*F*Math.PI/180}}var pn=i=>document.getElementById(i),Yc=i=>String(i).replace(".",","),t2=[[3,[1.513,1.688,2.212],[.895,1.073,.092]],[3,[.955,1.688,2.207],[1.376,1.073,.065]],[4,[4.205,1.691,2.337],[3.742,1.054,.111]],[4,[3.858,1.691,2.337],[4.083,1.054,.111]],[5,[7.601,1.668,3.465],[6.794,1.063,1.362]],[5,[6.23,1.668,3.365],[7.126,1.063,1.362]],[7,[3.807,1.589,3.398],[3.22,.765,5.525]],[7,[2.932,1.565,3.723],[3.311,.82,5.525]]];function Sf({layout:i,start:e,change:t,draw:n,end:s}){let r=pn("leafDial"),o=pn("leafAngle"),a=pn("liftShade"),l={data:null,pose:null,reset(){this.data=null,this.pose=null,pn("accessTest").hidden=!0,pn("stage").classList.remove("testing"),document.querySelectorAll("[data-leaf]").forEach(c=>c.setAttribute("aria-pressed","false"))},step(){!this.data||!this.pose||(o.textContent=Yc(r.value)+"\xB0",this.pose(+r.value),n())},view(c,h=!1){let u=c<4&&a.checked,p=qc[i()][c],f=Math.min(999,...Object.values(u?p.stowed:p.raw).map(v=>v[0]));this.data={...p,first:f,n:c,prep:u},pn("accessTest").hidden=!1,pn("stage").classList.add("testing"),pn("prepLeaf").hidden=c>3,pn("prepText").textContent=c<2?"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0448\u0442\u043E\u0440\u0443":"\u0423\u0431\u0440\u0430\u0442\u044C \u043B\u0435\u0436\u0430\u043D\u043A\u0443 \u0438 \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0448\u0442\u043E\u0440\u044B",r.max=f>90?90:Math.max(0,f-.5),r.value=r.max,o.textContent=Yc(r.value)+"\xB0",pn("testLimit").textContent=(f>90?"\u0414\u043E 90\xB0 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u0432 \u043C\u043E\u0434\u0435\u043B\u0438":"\u0420\u0438\u0441\u043A \u0441 "+Yc(f)+"\xB0 \xB7 "+(c<2?u?"\u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430":"\u0448\u0442\u043E\u0440\u0430":"\u043B\u0435\u0436\u0430\u043D\u043A\u0430"))+"  /  "+p.len+" \u043C\u043C",pn("testLimit").dataset.clear=f>90?"yes":"no",pn("testLabel").textContent="\u041F\u0440\u043E\u0431\u0430 \xB7 "+p.title,pn("testTip").textContent=c>=6?"\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 \u0432\u043D\u0443\u0442\u0440\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0443\u0441\u043B\u043E\u0432\u043D\u043E. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u0435\u0442\u0435\u043B\u044C \u0438 \u043F\u0440\u043E\u0451\u043C.":c===0&&u?"\u0421\u043B\u0435\u0432\u0430 \u043D\u0443\u0436\u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0432\u044B\u0441\u043E\u0442\u044B \u0441\u0442\u0432\u043E\u0440\u043A\u0438. \u0412 \u043C\u043E\u0434\u0435\u043B\u0438 \u0443\u0434\u043E\u0431\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F.":"\u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0441\u0442\u0432\u043E\u0440\u043E\u043A \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u041D\u0443\u0436\u043D\u0430 \u0437\u0430\u0449\u0438\u0442\u043D\u0430\u044F \u0441\u0435\u0442\u043A\u0430 \u0434\u043B\u044F \u043A\u043E\u0442\u0430.";for(let v of document.querySelectorAll("[data-leaf]"))v.setAttribute("aria-pressed",+v.dataset.leaf===c);if(h)t();else{let[v,M,x]=t2[c];c===2&&i()===2&&(M=[3.345,1.672,2.223]),c===3&&i()===2&&(M=[3.279,1.672,2.223]),c===4&&i()!==1&&(M=[7.453,1.672,3.399]),e(v,M,x)}this.step()}};for(let c=0;c<8;c++){let h=document.createElement("button");h.dataset.leaf=c,h.textContent=c<6?c%2?"\u041F\u0440\u0430\u0432\u0430\u044F":"\u041B\u0435\u0432\u0430\u044F":c%2?"\u041F\u0435\u0442\u043B\u0438 \u0441\u043F\u0440\u0430\u0432\u0430":"\u041F\u0435\u0442\u043B\u0438 \u0441\u043B\u0435\u0432\u0430",h.setAttribute("aria-label",qc[0][c].title),h.onclick=()=>{a.checked=!1,l.view(c)},pn("leaves"+(c>>1)).append(h)}return pn("leaveTest").onclick=s,pn("otherLeaf").onclick=()=>l.view(l.data.n^1),r.oninput=()=>l.step(),a.onchange=()=>l.view(l.data.n,!0),l.reset(),l}var wf=[{\u0420\u043E\u0431\u043E\u0442:{dia:350,paths:{\u043A\u0443\u0445\u043D\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[2062.5,4072.5],[2112.5,2872.5],[1912.5,2152.5],[1212.5,1602.5],[1102.5,1212.5]],length:4828,radius:212},\u0434\u0438\u0432\u0430\u043D:{line:[[3272.5,5032.5],[3762.5,4272.5],[4302.5,3562.5],[4402.5,2412.5],[4182.5,2342.5]],length:3181,radius:304},\u0438\u0437\u043D\u043E\u0436\u044C\u0435:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,4602.5]],length:2543,radius:234},\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5692.5,5302.5],[6022.5,5932.5]],length:3708,radius:222},"\u043F\u0435\u0440\u0435\u0434 \u043B\u043E\u0434\u0436\u0438\u0435\u0439":{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,3812.5],[5702.5,2582.5],[6032.5,1852.5]],length:5033,radius:217},"\u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043D\u043D\u043E\u0439":{line:[[3272.5,5032.5],[2452.5,4602.5],[2032.5,4502.5]],length:1358,radius:316},\u0432\u0430\u043D\u043D\u0430\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[1372.5,4692.5],[922.5,4962.5]],length:2534,radius:237},\u0442\u0443\u0430\u043B\u0435\u0442:{line:[[3272.5,5032.5],[2452.5,4602.5],[2052.5,4082.5],[1762.5,3622.5],[1102.5,3592.5]],length:2786,radius:218}},worker:[]},\u041A\u043E\u0442:{dia:250,paths:{\u0435\u0434\u0430:{line:[[3272.5,5032.5],[2452.5,4602.5],[2062.5,3862.5],[2092.5,2642.5],[1692.5,2122.5],[1402.5,1162.5],[1782.5,412.5],[2012.5,192.5]],length:5801,radius:151},\u0432\u043E\u0434\u0430:{line:[[3272.5,5032.5],[3762.5,4272.5],[4502.5,3772.5]],length:1797,radius:251},\u043B\u043E\u0442\u043E\u043A:{line:[[3272.5,5032.5],[2442.5,4612.5],[2072.5,4732.5]],length:1319,radius:161},\u043A\u043E\u0433\u0442\u0435\u0442\u043E\u0447\u043A\u0430:{line:[[3272.5,5032.5],[3762.5,4272.5],[4302.5,3562.5],[4272.5,2422.5],[4272.5,1172.5],[4362.5,592.5]],length:4774,radius:221}},worker:[]},"\u0431\u0435\u0437 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:{line:[[3272.5,5032.5],[2542.5,4632.5],[2432.5,4602.5],[2422.5,4592.5],[2392.5,4592.5],[2382.5,4582.5],[2292.5,4562.5],[2052.5,4342.5],[2062.5,3222.5],[2062.5,3032.5],[2082.5,2282.5],[1832.5,2152.5],[1712.5,2152.5],[1462.5,2022.5],[1382.5,1722.5],[1102.5,1112.5],[1082.5,942.5]],length:5319,radius:301}},worker:[],fits:{"400":!0,"450":!0,"500":!0,"550":!0,"600":!0}},"\u043F\u0435\u0440\u0435\u0434 \u0434\u0432\u0435\u0440\u0446\u0435\u0439":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[615,1415,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0431\u043E\u043A\u0443 \u0443 \u043C\u043E\u0439\u043A\u0438":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[1090,1960,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u043E\u0442\u043E\u0434\u0432\u0438\u043D\u0443\u0442":{dia:600,worker:[],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0441\u0431\u043E\u043A\u0443":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[1090,1960,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}}},{\u0420\u043E\u0431\u043E\u0442:{dia:350,paths:{\u043A\u0443\u0445\u043D\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[2052.5,4082.5],[1952.5,2932.5],[1232.5,2402.5],[1172.5,1212.5],[1102.5,1212.5]],length:4892,radius:211},\u0434\u0438\u0432\u0430\u043D:{line:[[3272.5,5032.5],[3742.5,4252.5],[4182.5,3442.5],[4182.5,2342.5]],length:2932,radius:306},\u0438\u0437\u043D\u043E\u0436\u044C\u0435:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,4602.5]],length:2543,radius:234},\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5702.5,5412.5],[6022.5,5932.5]],length:3711,radius:211},"\u043F\u0435\u0440\u0435\u0434 \u043B\u043E\u0434\u0436\u0438\u0435\u0439":{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,3812.5],[5762.5,2642.5],[6032.5,1852.5]],length:5009,radius:217},"\u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043D\u043D\u043E\u0439":{line:[[3272.5,5032.5],[2452.5,4602.5],[2032.5,4502.5]],length:1358,radius:316},\u0432\u0430\u043D\u043D\u0430\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[1372.5,4692.5],[922.5,4962.5]],length:2534,radius:237},\u0442\u0443\u0430\u043B\u0435\u0442:{line:[[3272.5,5032.5],[2452.5,4602.5],[2052.5,4082.5],[1762.5,3622.5],[1102.5,3592.5]],length:2786,radius:218}},worker:[]},\u041A\u043E\u0442:{dia:250,paths:{\u0435\u0434\u0430:{line:[[3272.5,5032.5],[2452.5,4602.5],[2052.5,3872.5],[2042.5,2742.5]],length:2888,radius:177},\u0432\u043E\u0434\u0430:{line:[[3272.5,5032.5],[3742.5,4252.5],[4502.5,3772.5]],length:1810,radius:251},\u043B\u043E\u0442\u043E\u043A:{line:[[3272.5,5032.5],[2442.5,4612.5],[2072.5,4732.5]],length:1319,radius:161},\u043A\u043E\u0433\u0442\u0435\u0442\u043E\u0447\u043A\u0430:{line:[[3272.5,5032.5],[3742.5,4252.5],[4212.5,3472.5],[4242.5,2252.5],[4492.5,1252.5],[4362.5,592.5]],length:4745,radius:178}},worker:[]},"\u0431\u0435\u0437 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[],fits:{"400":!0,"450":!0,"500":!1,"550":!1,"600":!1}},"\u043F\u0435\u0440\u0435\u0434 \u0434\u0432\u0435\u0440\u0446\u0435\u0439":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[1215,2003,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0431\u043E\u043A\u0443 \u0443 \u043C\u043E\u0439\u043A\u0438":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[620,2510,600,500]],fits:{"400":!0,"450":!0,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u043E\u0442\u043E\u0434\u0432\u0438\u043D\u0443\u0442":{dia:600,worker:[],fits:{"400":!0,"450":!0,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0441\u0431\u043E\u043A\u0443":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[620,2510,600,500]],fits:{"400":!0,"450":!0,"500":!1,"550":!1,"600":!1}}},{\u0420\u043E\u0431\u043E\u0442:{dia:350,paths:{\u043A\u0443\u0445\u043D\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[2062.5,4072.5],[2112.5,2872.5],[1952.5,2202.5],[1202.5,1822.5],[1102.5,1212.5]],length:4933,radius:212},\u0434\u0438\u0432\u0430\u043D:{line:[[3272.5,5032.5],[3432.5,3942.5],[3432.5,2692.5],[3492.5,2342.5]],length:2707,radius:317},\u0438\u0437\u043D\u043E\u0436\u044C\u0435:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,4602.5]],length:2543,radius:234},\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F:{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5882.5,5232.5],[6022.5,5932.5]],length:3761,radius:234},"\u043F\u0435\u0440\u0435\u0434 \u043B\u043E\u0434\u0436\u0438\u0435\u0439":{line:[[3272.5,5032.5],[4052.5,4562.5],[5302.5,4562.5],[5682.5,3812.5],[5682.5,2562.5],[6032.5,1852.5]],length:5043,radius:217},"\u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043D\u043D\u043E\u0439":{line:[[3272.5,5032.5],[2452.5,4602.5],[2032.5,4502.5]],length:1358,radius:316},\u0432\u0430\u043D\u043D\u0430\u044F:{line:[[3272.5,5032.5],[2452.5,4602.5],[1372.5,4692.5],[922.5,4962.5]],length:2534,radius:237},\u0442\u0443\u0430\u043B\u0435\u0442:{line:[[3272.5,5032.5],[2452.5,4602.5],[2052.5,4082.5],[1762.5,3622.5],[1102.5,3592.5]],length:2786,radius:218}},worker:[]},\u041A\u043E\u0442:{dia:250,paths:{\u0435\u0434\u0430:{line:[[3272.5,5032.5],[2452.5,4602.5],[2062.5,3862.5],[2092.5,2642.5],[1732.5,2172.5],[1372.5,1282.5],[1672.5,452.5],[2012.5,192.5]],length:5845,radius:151},\u0432\u043E\u0434\u0430:{line:[[3272.5,5032.5],[3272.5,3782.5],[3092.5,3772.5]],length:1430,radius:221},\u043B\u043E\u0442\u043E\u043A:{line:[[3272.5,5032.5],[2442.5,4612.5],[2072.5,4732.5]],length:1319,radius:161},\u043A\u043E\u0433\u0442\u0435\u0442\u043E\u0447\u043A\u0430:{line:[[3272.5,5032.5],[3462.5,3972.5],[3462.5,2722.5],[3642.5,1652.5],[3782.5,1332.5],[3782.5,872.5],[3782.5,772.5],[3962.5,592.5],[4362.5,592.5]],length:4976,radius:136}},worker:[]},"\u0431\u0435\u0437 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[],fits:{"400":!0,"450":!0,"500":!0,"550":!0,"600":!1}},"\u043F\u0435\u0440\u0435\u0434 \u0434\u0432\u0435\u0440\u0446\u0435\u0439":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[615,1415,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0431\u043E\u043A\u0443 \u0443 \u043C\u043E\u0439\u043A\u0438":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[1090,1960,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u043E\u0442\u043E\u0434\u0432\u0438\u043D\u0443\u0442":{dia:600,worker:[],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}},"\u0441\u0442\u0443\u043B \u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0441\u0431\u043E\u043A\u0443":{dia:600,paths:{\u043F\u043B\u0438\u0442\u0430:null},worker:[[1090,1960,600,500]],fits:{"400":!1,"450":!1,"500":!1,"550":!1,"600":!1}}}];var _i=[[["wall",-320,-320,740,320,0,2700,"",""],["sill",420,-180,1340,130,0,780,"",""],["glass",420,-180,1340,100,780,1520,"",""],["lintel",420,-180,1340,130,2300,400,"",""],["wall",1760,-320,1500,320,0,2700,"",""],["sill",3260,-180,1240,130,0,780,"",""],["glass",3260,-180,1240,100,780,1520,"",""],["lintel",3260,-180,1240,130,2300,400,"",""],["wall",4500,-320,900,320,0,2700,"",""],["wall",-320,0,320,2270,0,2700,"",""],["wall",-320,2270,130,3370,0,2700,"",""],["wall",-190,3130,1940,110,0,2700,"",""],["wall",2370,3130,110,110,0,2700,"",""],["wall",2480,0,130,4270,0,2700,"",""],["wall",-190,4010,1700,105,0,2700,"",""],["wall",1510,3240,115,120,0,2700,"",""],["wall",1510,3880,115,530,0,2700,"",""],["wall",1510,4930,115,590,0,2700,"",""],["wall",1625,5050,160,110,0,2700,"",""],["wall",2350,5050,260,110,0,2700,"",""],["wall",2480,5160,130,360,0,2700,"",""],["wall",-190,5520,3150,120,0,2700,"",""],["wall",3570,5520,1510,120,0,2700,"",""],["wall",5080,0,120,4270,0,2700,"",""],["wall",5080,4860,120,2190,0,2700,"",""],["wall",5200,6930,3190,120,0,2700,"",""],["wall",8270,1330,120,5600,0,2700,"",""],["wall",5200,1010,450,320,0,2700,"",""],["glass",5650,1110,780,100,0,2300,"",""],["lintel",5650,1110,780,130,2300,400,"",""],["sill",6430,1110,1160,130,0,780,"",""],["glass",6430,1110,1160,100,780,1520,"",""],["lintel",6430,1110,1160,130,2300,400,"",""],["wall",7590,1010,800,320,0,2700,"",""],["wall",5200,0,200,1010,0,2700,"",""],["rail",5400,-320,2990,75,0,1050,"",""],["rail",8315,-245,75,1255,0,1050,"",""],["bath",-110,4170,670,1290,0,555,"\u0412\u0430\u043D\u043D\u0430",""],["basin",640,4180,510,315,0,860,"\u0423\u043C\u044B\u0432.",""],["wc",-100,3340,760,460,0,410,"WC",""],["closet",4010,5120,1070,400,0,2470,"\u0428\u043A\u0430\u0444 1070","hall"],["bench",3580,5130,420,390,0,440,"\u0421\u0435\u0441\u0442\u044C","hall"],["tray",1840,4900,450,600,0,170,"\u041B\u043E\u0442\u043E\u043A","hall"],["top",0,80,600,688,0,910,"\u0421\u041C","k"],["hob",0,768,600,600,0,910,"2 \u0437\u043E\u043D\u044B","k"],["drawers",0,1368,600,332,0,910,"\u042F\u0449\u0438\u043A\u0438","k"],["waste",0,1700,600,200,0,910,"\u0411\u0430\u043A\u0438","k"],["sink",0,1900,600,548,0,910,"\u041C\u043E\u0439\u043A\u0430","k"],["return",0,2448,600,682,0,910,"\u0423\u0433\u043E\u043B","k"],["dw",631,2530,450,600,0,910,"\u041F\u041C\u041C","k"],["fridge",1110,2480,620,650,0,2649,"\u0425\u043E\u043B\u043E\u0434.","k"],["table",1600,845,840,840,718,32,"\xD8840","k"],["chair",1810,710,420,410,0,455,"","k"],["chair",1810,1410,420,410,0,455,"","k"],["bowl",2170,48,200,200,0,65,"","k"],["sofa",2700,875,950,2550,45,405,"\u0414\u0438\u0432\u0430\u043D 2550","g"],["console",4800,1220,280,2320,225,230,"","g"],["tv",4890,1530,55,1230,810,700,"","g"],["round",3660,2900,320,320,0,475,"","g"],["perch",3350,0,990,350,775,45,"\u041A\u043E\u0442","g"],["post",4590,500,230,230,0,700,"","g"],["bowl",4760,3670,200,200,0,70,"","g"],["partition",6160,5280,2110,100,0,2700,"","d"],["closet",5210,6330,3050,600,0,2460,"\u041E\u0434\u0435\u0436\u0434\u0430 3050","d"],["shelf",7910,5380,360,950,0,2240,"\u0421\u0443\u043C\u043A\u0438","d"],["bed",6170,2780,2100,1680,0,540,"1600 \xD7 2000","d"],["desk",7820,1590,450,1100,720,45,"\u041C\u0430\u043A\u0438\u044F\u0436","d"],["chair",7380,1840,420,420,0,455,"","d"]],[["wall",-320,-320,740,320,0,2700,"",""],["sill",420,-180,1340,130,0,780,"",""],["glass",420,-180,1340,100,780,1520,"",""],["lintel",420,-180,1340,130,2300,400,"",""],["wall",1760,-320,1500,320,0,2700,"",""],["sill",3260,-180,1240,130,0,780,"",""],["glass",3260,-180,1240,100,780,1520,"",""],["lintel",3260,-180,1240,130,2300,400,"",""],["wall",4500,-320,900,320,0,2700,"",""],["wall",-320,0,320,2270,0,2700,"",""],["wall",-320,2270,130,3370,0,2700,"",""],["wall",-190,3130,1940,110,0,2700,"",""],["wall",2370,3130,110,110,0,2700,"",""],["wall",2480,0,130,4270,0,2700,"",""],["wall",-190,4010,1700,105,0,2700,"",""],["wall",1510,3240,115,120,0,2700,"",""],["wall",1510,3880,115,530,0,2700,"",""],["wall",1510,4930,115,590,0,2700,"",""],["wall",1625,5050,160,110,0,2700,"",""],["wall",2350,5050,260,110,0,2700,"",""],["wall",2480,5160,130,360,0,2700,"",""],["wall",-190,5520,3150,120,0,2700,"",""],["wall",3570,5520,1510,120,0,2700,"",""],["wall",5080,0,120,4270,0,2700,"",""],["wall",5080,4860,120,2190,0,2700,"",""],["wall",5200,6930,3190,120,0,2700,"",""],["wall",8270,1330,120,5600,0,2700,"",""],["wall",5200,1010,450,320,0,2700,"",""],["glass",5650,1110,780,100,0,2300,"",""],["lintel",5650,1110,780,130,2300,400,"",""],["sill",6430,1110,1160,130,0,780,"",""],["glass",6430,1110,1160,100,780,1520,"",""],["lintel",6430,1110,1160,130,2300,400,"",""],["wall",7590,1010,800,320,0,2700,"",""],["wall",5200,0,200,1010,0,2700,"",""],["rail",5400,-320,2990,75,0,1050,"",""],["rail",8315,-245,75,1255,0,1050,"",""],["bath",-110,4170,670,1290,0,555,"\u0412\u0430\u043D\u043D\u0430",""],["basin",640,4180,510,315,0,860,"\u0423\u043C\u044B\u0432.",""],["wc",-100,3340,760,460,0,410,"WC",""],["closet",4010,5120,1070,400,0,2470,"\u0428\u043A\u0430\u0444 1070","hall"],["bench",3580,5130,420,390,0,440,"\u0421\u0435\u0441\u0442\u044C","hall"],["tray",1840,4900,450,600,0,170,"\u041B\u043E\u0442\u043E\u043A","hall"],["sink",0,2480,600,630,0,910,"\u041C\u043E\u0439\u043A\u0430","k"],["dw",0,2030,600,450,0,900,"\u041F\u041C\u041C","k"],["top",0,1260,600,770,0,910,"770","k"],["hob",0,660,600,600,0,910,"2 \u0437\u043E\u043D\u044B","k"],["top",0,90,600,570,0,910,"570","k"],["fridge",1830,70,650,620,0,2649,"\u0425\u043E\u043B\u043E\u0434.","k"],["table",1640,1310,800,800,718,32,"\xD8800","k"],["chair",1830,1155,420,410,0,455,"","k"],["chair",1830,1855,420,410,0,455,"","k"],["bowl",2240,2700,200,200,0,65,"","k"],["sofa",2700,775,950,2600,45,405,"\u0414\u0438\u0432\u0430\u043D 2600","g"],["sofa",3650,775,540,920,45,405,"","g"],["console",4800,1220,280,2320,225,230,"","g"],["tv",4890,1530,55,1230,810,700,"","g"],["perch",3350,0,990,350,775,45,"\u041A\u043E\u0442","g"],["post",4590,500,230,230,0,700,"","g"],["bowl",4760,3670,200,200,0,70,"","g"],["partition",6160,5130,2110,100,0,2700,"","d"],["closet",5210,6330,3050,600,0,2460,"\u041E\u0434\u0435\u0436\u0434\u0430 3050","d"],["shelf",7900,5230,370,1100,0,2290,"\u0421\u0443\u043C\u043A\u0438","d"],["bed",6160,3030,1680,2100,0,540,"1600 \xD7 2000","d"],["desk",7670,1590,600,1220,720,45,"\u0421\u0442\u043E\u043B","d"],["chair",7220,2e3,420,420,0,455,"","d"]],[["wall",-320,-320,740,320,0,2700,"",""],["sill",420,-180,1340,130,0,780,"",""],["glass",420,-180,1340,100,780,1520,"",""],["lintel",420,-180,1340,130,2300,400,"",""],["wall",1760,-320,1500,320,0,2700,"",""],["sill",3260,-180,1240,130,0,780,"",""],["glass",3260,-180,1240,100,780,1520,"",""],["lintel",3260,-180,1240,130,2300,400,"",""],["wall",4500,-320,900,320,0,2700,"",""],["wall",-320,0,320,2270,0,2700,"",""],["wall",-320,2270,130,3370,0,2700,"",""],["wall",-190,3130,1940,110,0,2700,"",""],["wall",2370,3130,110,110,0,2700,"",""],["wall",2480,0,130,4270,0,2700,"",""],["wall",-190,4010,1700,105,0,2700,"",""],["wall",1510,3240,115,120,0,2700,"",""],["wall",1510,3880,115,530,0,2700,"",""],["wall",1510,4930,115,590,0,2700,"",""],["wall",1625,5050,160,110,0,2700,"",""],["wall",2350,5050,260,110,0,2700,"",""],["wall",2480,5160,130,360,0,2700,"",""],["wall",-190,5520,3150,120,0,2700,"",""],["wall",3570,5520,1510,120,0,2700,"",""],["wall",5080,0,120,4270,0,2700,"",""],["wall",5080,4860,120,2190,0,2700,"",""],["wall",5200,6930,3190,120,0,2700,"",""],["wall",8270,1330,120,5600,0,2700,"",""],["wall",5200,1010,450,320,0,2700,"",""],["glass",5650,1110,780,100,0,2300,"",""],["lintel",5650,1110,780,130,2300,400,"",""],["sill",6430,1110,1160,130,0,780,"",""],["glass",6430,1110,1160,100,780,1520,"",""],["lintel",6430,1110,1160,130,2300,400,"",""],["wall",7590,1010,800,320,0,2700,"",""],["wall",5200,0,200,1010,0,2700,"",""],["rail",5400,-320,2990,75,0,1050,"",""],["rail",8315,-245,75,1255,0,1050,"",""],["bath",-110,4170,670,1290,0,555,"\u0412\u0430\u043D\u043D\u0430",""],["basin",640,4180,510,315,0,860,"\u0423\u043C\u044B\u0432.",""],["wc",-100,3340,760,460,0,410,"WC",""],["closet",4010,5120,1070,400,0,2470,"\u0428\u043A\u0430\u0444 1070","hall"],["bench",3580,5130,420,390,0,440,"\u0421\u0435\u0441\u0442\u044C","hall"],["tray",1840,4900,450,600,0,170,"\u041B\u043E\u0442\u043E\u043A","hall"],["top",0,80,600,688,0,910,"\u0421\u041C","k"],["hob",0,768,600,600,0,910,"2 \u0437\u043E\u043D\u044B","k"],["drawers",0,1368,600,332,0,910,"\u042F\u0449\u0438\u043A\u0438","k"],["waste",0,1700,600,200,0,910,"\u0411\u0430\u043A\u0438","k"],["sink",0,1900,600,548,0,910,"\u041C\u043E\u0439\u043A\u0430","k"],["return",0,2448,600,682,0,910,"\u0423\u0433\u043E\u043B","k"],["dw",631,2530,450,600,0,910,"\u041F\u041C\u041C","k"],["fridge",1110,2480,620,650,0,2649,"\u0425\u043E\u043B\u043E\u0434.","k"],["table",1540,860,900,900,718,32,"\xD8900","k"],["chair",1780,725,420,410,0,455,"","k"],["chair",1780,1485,420,410,0,455,"","k"],["bowl",2170,48,200,200,0,65,"","k"],["sofa",4040,925,950,2450,45,405,"\u0414\u0438\u0432\u0430\u043D 2450","g"],["console",2610,1220,280,2320,225,230,"","g"],["tv",2710,1530,55,1230,810,700,"","g"],["table",2910,240,1250,590,720,40,"\u0421\u0442\u043E\u043B","g"],["chair",3112,860,400,420,0,455,"","g"],["chair",3595,860,400,420,0,455,"","g"],["perch",3350,0,990,350,1030,45,"\u041A\u043E\u0442","g"],["post",4590,500,230,230,0,700,"","g"],["bowl",2665,3670,200,200,0,70,"","g"],["partition",6160,4930,2110,100,0,2700,"","d"],["closet",5210,6330,3050,600,0,2460,"\u041E\u0434\u0435\u0436\u0434\u0430 3050","d"],["shelf",7670,5030,600,1300,0,2300,"\u041E\u0434\u0435\u0436\u0434\u0430","d"],["shelf",5200,5240,330,1090,0,2200,"\u0421\u0443\u043C\u043A\u0438","d"],["bed",6170,2490,2100,1680,0,540,"1600 \xD7 2000","d"],["desk",7860,1530,410,850,720,40,"\u0421\u0442\u043E\u043B\u0438\u043A","d"],["chair",7420,1740,420,420,0,450,"","d"]]];function Tf(){let i=J=>document.getElementById(J),e=i("routeCanvas"),t=i("routeDetails"),n=i("save"),s=["\u0427\u0435\u0440\u0442\u0451\u0436","\u041A\u043E\u0442","\u0423\u0431\u043E\u0440\u043A\u0430","\u041F\u043E\u0441\u0443\u0434\u043E\u043C\u043E\u0439\u043A\u0430","\u041B\u0438\u043D\u0435\u0439\u043A\u0430"],r=["\u0431\u0435\u0437 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430","\u0441\u0431\u043E\u043A\u0443 \u0443 \u043C\u043E\u0439\u043A\u0438","\u043F\u0435\u0440\u0435\u0434 \u0434\u0432\u0435\u0440\u0446\u0435\u0439","\u0441\u0442\u0443\u043B \u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0441\u0431\u043E\u043A\u0443"],o=0,a=0,l=0,c=[],h="#245449",u="#436783",p="#984f34",f="#393531",v="#c0a58e",M="#a48c73",x={closet:"#d7bca2",partition:"#50443c",shelf:v,sofa:"#cec3b4",tv:"#413836",perch:"#c7d8ca",post:"#cab598",glass:"#e1ecec",sill:"#cae1e2",bowl:"#738981",tray:"#b5c8c4",basin:"#fffcf6",wc:"#fffcf6",bath:"#fffdfa",table:"#f7f3ed",hob:"#efeeea",dw:"#c2cfc7",fridge:"#cec7bd",top:"#efe7dd",sink:"#dce2df",desk:"#cdb49b",console:"#c3a385",round:"#f6f0e4",bench:v,chair:v,bed:"#f8f4ee",wall:f,rail:f};function m(J,Z,j,se,ne,$="none",X=0,de=12){return'<rect x="'+J+'" y="'+Z+'" width="'+j+'" height="'+se+'" fill="'+ne+'" stroke="'+$+'" stroke-width="'+de+'" rx="'+X+'"/>'}function F(J,Z,j,se,ne="none",$=15){return'<circle cx="'+J+'" cy="'+Z+'" r="'+j+'" fill="'+se+'" stroke="'+ne+'" stroke-width="'+$+'"/>'}function R(J,Z,j,se=f,ne=140){return'<text x="'+J+'" y="'+Z+'" font-size="'+ne+'" font-weight="500" text-anchor="middle" fill="'+se+'">'+j+"</text>"}let T=J=>J.join(","),A=(J,Z,j,se="none")=>'<polyline points="'+J.map(T).join(" ")+'" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="'+Z+'" stroke-width="'+j+'" stroke-dasharray="'+se+'"/>';function k(){let J=m(-320,0,5400,5520,"#faf7f0")+m(5200,1330,3070,5600,"#f8efe3")+m(5400,-320,2925,1330,"#e2e9e6")+m(-190,3240,1700,2280,"#e4eceb")+m(0,0,2480,3130,"#f6efe4");for(let[Z,j,se,ne,$,X,de,we,Ie]of _i[o]){if(Z==="lintel")continue;let Ee=Z==="chair",Qe=x[Z]||"#ddc9b4",le=j,re=Ee&&Ie==="k"&&a===3&&l===3?(o===1?312:360)*(se<1200?-1:1):0;if(Z==="table"&&Ie==="k"){J+=F(j+ne/2,se+$/2,ne/2,Qe,M,10)+F(j+ne/2,se+$/2,208,"#d7cbbb","none",0)+R(j+ne/2,se+$/2+33,"\xD8"+ne,f,103);continue}if(Z==="bowl"||Z==="post"||Z==="round"){J+=F(j+ne/2,se+$/2,Math.min(ne,$)/2,Qe,M);continue}if(J+=m(le,se+re,ne,$,Qe,["wall","rail","glass"].includes(Z)?"none":M,Ee||["bed","bedside","bath","wc","sofa"].includes(Z)?80:0),Z==="hob"){J+=m(j+45,se+150,510,300,"#353536","#656765",12);for(let pe of[168,382])J+=F(j+pe,se+300,pe===168?92:76,"none","#dfded8",7)}if(Z==="sink"&&(J+=m(j+80,se+54,ne-160,$-122,"none","#958e7f",43)),Z==="bed")for(let pe of[0,1])J+=o===1?m(j+130+pe*745,se+$-505,684,358,"#e7d9c6",M,80):m(j+ne-505,se+140+pe*718,358,664,"#e7d9c6",M,80);if(Z==="sofa"&&$>2100){for(let pe of[1,2])J+=A([[j+40,se+pe*$/3],[j+ne-40,se+pe*$/3]],"#a69985",14);J+=m(o===2?j+ne-203:j+44,se+62,159,$-124,"#aba190","none",54)}if(Z==="closet"&&ne===3050)for(let pe=1;pe<=4;pe++)J+=A([[j+pe*610,se],[j+pe*610,se+$]],M,12)}if(a===1)for(let[Z,j,se,ne]of[[1477,3376,41,481],[5021,4253,46,624],[1636,4405,49,524],[5212,5194-[0,150,350][o],982,66]])J+=m(Z,j,se,ne,p);if(a!==3){J+=R(3300,6010,"\u0412\u0445\u043E\u0434",h,180)+A([[3300,5760],[3300,5350]],h,22)+A([[3170,5490],[3300,5350],[3430,5490]],h,22),J+=A([[0,6740],[1e3,6740]],f,24)+R(500,6625,"1 \u043C",f,168);for(let Z of[0,1e3])J+=A([[Z,6650],[Z,6840]],f,19)}return J}function B(J,Z,j,se=h,ne=180){let $=ne*(j.length*.55+1.48);return m(J-$/2,Z-ne*.78,$,ne*1.56,se,"none",ne*.73)+R(J,Z+ne*.32,j,"white",ne)}function K(J,Z,j,se,ne){let $="M"+J.map(T).join(" L"),X=ne&&!matchMedia("(prefers-reduced-motion: reduce)").matches,de=J.at(-1),we=a===3,Ie='<g opacity=".18">'+A(J,j,Z)+"</g>"+A(J,j,we?18:33,we?"39,43":"68,66");return X&&(Ie+='<circle fill="'+j+'" stroke="#fffaf4" stroke-width="'+(we?13:27)+'" r="'+(we?45:62)+'"><animateMotion dur="'+(we?9:6)+'s" path="'+$+'" repeatCount="indefinite"/></circle>'),we?Ie+B(de[0],de[1]-210,"\xD8600",j,103):Ie+F(...de,123,"#fffaf4",j,22)+R(de[0],de[1]+58,se,j,163)}function P(J,Z){let j=document.createElement("button");j.textContent=J,j.dataset.destination=Z,j.setAttribute("aria-pressed",String(l===Z)),j.onclick=()=>{l=Z,W()},i("routeCases").append(j)}function I(){if(!c.length)return"";let J=c.map(X=>F(...X,53,p,"#fff",15)).join("");if(c.length<2)return J;let[Z,j]=c,se=Math.round(Math.hypot(j[0]-Z[0],j[1]-Z[1])),ne=Math.max(500,Math.min(7460,(Z[0]+j[0])/2)),$=Math.max(-90,Math.min(6880,(Z[1]+j[1])/2-254));return A([Z,j],"#fffaf1",67)+A([Z,j],p,32)+J+B(ne,$,se.toLocaleString("ru-RU")+" \u043C\u043C",p,220)}function W(){let J=wf[o],Z="",j="",se=a>0;t.hidden=!se,e.toggleAttribute("hidden",!se),n.hidden=se,i("routeCases").replaceChildren();for(let X=0;X<s.length;X++)i("planNav").children[X].setAttribute("aria-pressed",String(X===a));if(!se)return;let ne=a===3,$=a===4;if(e.setAttribute("viewBox",ne?"-560 -420 3390 4220":"-635 -628 9350 8058"),e.classList.toggle("tape",$),a===1||a===2){let X=J[a===1?"\u041A\u043E\u0442":"\u0420\u043E\u0431\u043E\u0442"],de=Object.entries(X.paths);P("\u0412\u0441\u0435 \u043F\u0443\u0442\u0438",0);let we=a===1?h:u;de.forEach(([Ie,Ee],Qe)=>{P(Qe+1+" \xB7 "+Ie,Qe+1),(!l||l===Qe+1)&&(Z+=K(Ee.line,X.dia,we,Qe+1,!!l))}),j=a===1?"\u0414\u0438\u0441\u043A \xD8250 \u043C\u043C. \u0414\u0432\u0435\u0440\u0438 \u0441\u043F\u0430\u043B\u044C\u043D\u0438, \u0432\u0430\u043D\u043D\u043E\u0439, \u0442\u0443\u0430\u043B\u0435\u0442\u0430 \u0438 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u0439 \u0437\u0430\u043A\u0440\u044B\u0442\u044B. \u0412\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0442\u043E\u0447\u043A\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.":"\u0414\u0438\u0441\u043A \xD8350 \u043C\u043C. \u0414\u0432\u0435\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D \u043F\u0443\u0442\u044C \u0434\u043E \u0442\u043E\u0447\u0435\u043A, \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0440\u043E\u0433\u043E\u0432 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",l&&(j="\u041F\u0443\u0442\u044C \u043E\u0442 \u0432\u0445\u043E\u0434\u0430 \u2248 "+(de[l-1][1].length/1e3).toFixed(2).replace(".",",")+" \u043C. "+j)}else if(ne){P("\u041F\u041C\u041C \u043E\u0442\u043A\u0440\u044B\u0442\u0430",0),P("\u0427\u0435\u043B\u043E\u0432\u0435\u043A \u0441\u0431\u043E\u043A\u0443",1),P("\u041F\u0435\u0440\u0435\u0434 \u0434\u0432\u0435\u0440\u0446\u0435\u0439",2),P("\u0415\u0449\u0451 \u0438 \u0441\u0442\u0443\u043B\u044C\u044F",3);let X=J[r[l]],de=X.fits[600]&&X.paths?.\u043F\u043B\u0438\u0442\u0430,we=de?h:p;o===1?Z+=m(600,2030,610,445,"#bbcecc","#44766e",12,13)+R(898,2283,"\u041F\u041C\u041C",h,96):Z+=m(631,1921,445,610,"#bbcecc","#44766e",12,13)+R(855,2253,"\u041F\u041C\u041C",h,96);for(let[Ee,Qe,le,re]of X.worker)le===600&&(Z+=m(Ee,Qe,le,re,"#977d69","#7d6859",108,12)+R(Ee+le/2,Qe+re/2+30,"600 \xD7 500","#fff",86));de&&(Z+=K(X.paths.\u043F\u043B\u0438\u0442\u0430.line,600,we,1,!0));let Ie=Object.entries(X.fits).filter(([Ee,Qe])=>Qe).map(([Ee])=>Number(Ee));j=de?"\u041A \u043F\u043B\u0438\u0442\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0434\u0438\u0441\u043A \xD8600 \u043C\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u0430 \u0441\u0435\u0442\u043A\u0435 5 \u043C\u043C, \u0431\u044B\u0442\u043E\u0432\u043E\u0439 \u0437\u0430\u043F\u0430\u0441 \u043C\u0430\u043B.":Ie.length?"\u041F\u0443\u0442\u044C \u0434\u043B\u044F \u0434\u0438\u0441\u043A\u0430 \xD8600 \u043C\u043C \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442. \u041D\u0430\u0438\u0431\u043E\u043B\u044C\u0448\u0438\u0439 \u043F\u0440\u043E\u0448\u0435\u0434\u0448\u0438\u0439 \u0438\u0437 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0434\u0438\u0430\u043C\u0435\u0442\u0440\u043E\u0432 \u2014 "+Math.max(...Ie)+" \u043C\u043C.":"\u041F\u0443\u0442\u044C \u043A \u043F\u043B\u0438\u0442\u0435 \u0437\u0430\u043D\u044F\u0442. \u041F\u0440\u0438 \u0442\u0430\u043A\u043E\u043C \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0434\u0430\u0436\u0435 \u0434\u0438\u0441\u043A \xD8400 \u043C\u043C \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442. \u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0438\u043B\u0438 \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0445\u043E\u0434."}else Z+=I(),j=["\u041E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0434\u0432\u0435 \u0442\u043E\u0447\u043A\u0438 \u043D\u0430 \u043F\u043B\u0430\u043D\u0435. \u0414\u043B\u0438\u043D\u0430 \u0432\u044B\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u043C \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0430\u043C.","\u041E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0432\u0442\u043E\u0440\u0443\u044E \u0442\u043E\u0447\u043A\u0443.","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u0435 \u043D\u0430\u0447\u043D\u0451\u0442 \u043D\u043E\u0432\u044B\u0439 \u0437\u0430\u043C\u0435\u0440. \u0417\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u043E\u0447\u043D\u044B\u0435."][c.length];e.innerHTML=k()+Z,i("routeResult").textContent=j}e.addEventListener("click",J=>{if(a!==4)return;let Z=new DOMPoint(J.clientX,J.clientY).matrixTransform(e.getScreenCTM().inverse());c.length===2&&(c=[]),c.push([Z.x,Z.y]),W()});for(let J=0;J<s.length;J++){let Z=document.createElement("button");Z.textContent=s[J],Z.dataset.diagram=J,Z.onclick=()=>{a=J,l=0,c=[],W()},i("planNav").append(Z)}return(J,Z)=>{i("flatStudy").hidden=!Z,Z&&(J!==o&&(c=[],o=J),W())}}var Af={Bags:[6.5830002,1.41,5.8699999,-1.5571735,-.0408453,46,0,null],Balcony:[5.6399999,1.25,.47,-1.5628136,0,25,-.08,null],Bath:[1.478,1.4400001,4.9099998,1.2673832,-.3116376,24,-.045,null],BathShelf:[1.388,1.25,5.2610002,.5226307,-.5983753,32,.006,"washCare"],BathTowels:[.709,1.1720001,4.7010002,-2.7453414,-.1985557,33,-.024,null],BathroomTap:[1.2460001,1.071,4.9970002,.4209049,-.2380372,43,0,null],"Bed detail":[7.1799998,1.17,5.0689998,-.5291215,-.3525197,42,0,null],Bedroom:[5.52,1.3099999,5.1199999,-.6110216,-1e-7,25,-.07,null],Bench:[4.46,1.063,4.178,2.5820062,-.3426807,37,0,null],Bowl:[1.674,.446,.73,-.7914066,-.4321948,49,.017,null],Breakfast:[1.008,1.3609999,2.402,-.7009314,1e-7,26,-.098,null],Cat:[4.6880002,1.086,1.739,.4546966,-.1548681,35,-.02,null],Chair:[.634,1.202,2.4230001,-.8469277,-3e-7,23.8999996,-.194,null],Coats:[4.118,1.294,3.6670001,-3.0508249,-.1281035,24,.018,"hallCoats"],CoffeeCup:[.929,1.2819999,.648,.9987671,-.3617864,50,-.025,null],Counter:[1.881,1.327,.24,2.6062393,1e-7,25,-.095,null],Cups:[4.2189999,.712,3.362,.9029849,-.3393815,62,0,null],Curve:[1.0779999,.769,1.923,-.9012158,-.1366695,40,-.066,null],Dining:[.751,1.443,1.4960001,-1.3769426,-.4026488,29,-.032,"dining"],Dishwasher:[1.479,1.347,1.149,2.625875,-.5521636,32,-.019,"dw"],Drape:[3.5699999,1.402,1.181,.4601858,-.050271,52,0,null],Drawer:[1.523,1.492,2.135,.89706,-.6900666,37,.008,"drawer"],Entry:[2.8199999,1.3099999,3.52,-2.5336397,0,26,-.04,null],Fan:[.677,1.28,2.3510001,-.8826513,1e-7,26,-.17,null],Flame:[.966,1.4450001,1.635,.8436855,-.4508844,46,-.009,null],Fridge:[1.613,1.298,.595,3.0973568,1e-7,25,-.056,"fridge"],Gowns:[5.7309999,1.36,5.46,-2.3755243,-.0826437,27,-.03,null],Hall:[4.8499999,1.34,4.5900002,1.6283598,0,27,-.07,null],Hearth:[2.277,1.3940001,2.3369999,1.0718625,0,24,-.082,null],Hooks:[5.71,1.376,5.698,-2.2439336,.1434987,52,.03,null],Jewels:[5.7870002,1.221,5.4920001,-2.6727489,-.6936044,50,-.01,"trinkets"],Keys:[3.3139999,1.027,4.6989999,-2.5924847,-.4130621,52,0,null],Kitchen:[1.924,1.376,2.4230001,.581202,0,24,-.145,null],KitchenShelves:[1.115,1.6849999,1.558,2.8704176,.2336743,31,-.036,"dry"],Lamp:[3.671,1.6,3.904,.6729595,-.020739,52,0,null],Laundry:[1.7539999,1.077,1.164,1.0464984,-.3679211,31,-.04,"washer"],Linen:[5.4169998,1.482,5.5609999,-2.3830383,-.3049547,29,-.01,"wardrobe"],Lounge:[3.8699999,1.3099999,5.1399999,.0106948,-0,28,-.055,null],Marble:[1.559,1.416,.711,-2.3932147,-.732518,54,.01,null],Media:[4.4439998,1.199,3.052,-2.166502,-1.1840532,42,-.02,"media3"],Mirror:[7.6230001,1.461,6.1399999,.9595525,-.1195794,26,-.07,null],Niche:[2.0669999,1.249,3.3429999,3.1321731,-.2406475,28,-.05,null],PanoBalcony:[6.4629998,1.285,.51,-0,4e-7,30,0,null],PanoBath:[1.124,1.425,4.9120002,-0,4e-7,30,0,null],PanoBedroom:[5.7620001,1.462,3.4649999,-0,4e-7,30,0,null],PanoCloset:[6.5209999,1.45,5.849,-0,4e-7,30,0,null],PanoHall:[3.3280001,1.46,4.5289998,-0,4e-7,30,0,null],PanoKitchen:[1.178,1.46,2.036,-0,4e-7,30,0,null],PanoLounge:[4.21,1.413,2.3469999,-0,4e-7,30,0,null],PanoWC:[1.104,1.438,3.628,-0,4e-7,30,0,null],Pantry:[1.6569999,1.6,1.516,1.943627,.2941138,36,.009,"pantry"],Pearl:[1.25,1.628,1.877,-.9822924,-.0298264,44,0,null],Plinth:[.671,.48,1.494,-1.395065,-.0314439,37,-.049,null],Powder:[6.8829999,1.649,2.8410001,-.8121436,-.6944921,35,-.034,"makeup"],Rail:[6.7709999,1.194,.791,-1.1268068,-.4719804,40,0,null],Reading:[3.7550001,1.461,2.5769999,2.2797543,-.0213922,43,-.07,null],Return:[1.0930001,1.39,.322,3.0988016,-0,24,-.083,null],Shower:[1.2460001,1.527,5.0840001,.9806364,.1252069,28,0,null],Sink:[1.323,1.46,5.27,.3991509,-.1128702,27,-.11,null],Sisal:[4.1259999,.79,.866,-1.1614133,-.5653174,45,0,null],Sleep:[5.5799999,1.3099999,1.9299999,-2.4463604,-1e-7,27,-.063,null],Slide:[5.5869999,1.3660001,2.3299999,-2.8114741,1e-7,28,-.044,"screen"],Sofa:[4.3099999,.95,3.6900001,.8670347,-.2388136,48,0,null],Sorting:[1.534,1.095,1.212,2.1618843,-.4801925,37,-.036,"sorting"],Tap:[1.2130001,1.59,1.919,1.7352923,-.4996519,40,.01,null],Threads:[3.823,.572,2.79,1.0757358,-.5782886,68,0,null],TwoSeats:[.732,1.272,1.601,-1.3210294,-1e-7,24,-.257,null],Utility:[4.8670001,1.3279999,3.5050001,3.0825455,-.1489039,24,-.063,"hall"],Vanity:[6.48,1.3200001,2.8399999,-1.1193434,0,33,-.04,null],Vestibule:[3.21,1.45,5.2989998,-.1765685,1e-7,25,-.06,null],View:[4.5700002,1.29,.59,2.544477,-1e-7,27,-.05,null],WC:[1.719,1.204,3.618,1.5544141,-.1383543,24,-.086,null],WC2:[1.438,1.243,3.671,1.4926947,-.4781187,25,-.069,null],Wake:[5.6659999,1.3710001,4.1240001,-.2690783,1e-7,27,-.074,null],Walnut:[3.293,1.511,2.9790001,2.3772359,-.2626813,47,0,null],Wardrobe:[5.3969998,1.45,5.5900002,-1.8197956,1e-7,25,-.08,null],Water:[4.605,.337,3.967,-.907065,-.726617,54,0,null],WindowSeat:[4.2680001,1.291,1.837,.2805567,-.2220494,31,-.066,null],Wool:[3.3670001,.769,3.845,.2569806,-.484478,57,0,null]};function Ef(i,e){let t=e.filter(([u,p,f,v,M,x,m])=>["wall","partition"].includes(u)&&m>=2690).map(([,u,p,f,v])=>v>=f?[0,(u+f/2)/1e3,p/1e3,(p+v)/1e3]:[1,(p+v/2)/1e3,u/1e3,(u+f)/1e3]),n=[],s=new Yn;for(let u of i.children){if(!u.visible||!u.isMesh&&!u.isGroup||u.name==="Ceiling"||u.material?.name==="sky"||(s.setFromObject(u),s.isEmpty()||s.max.y>2.708||s.min.y<-.04))continue;let{min:p,max:f}=s,v={o:u,v:[p.x,p.z,f.x,f.z]};u.isGroup&&(v.live=!0),n.push(v)}let r=([u,p],f)=>{let v=[u,p];for(let[M,x,m,F]of t){let R=v[M],T=v[1-M],A=f[M],k=f[M+2],B=f[1-M],K=f[3-M];if(!(R<x-.003&&A>x+.003||R>x+.003&&k<x-.003))continue;let P=(x-R)/(A-R),I=(x-R)/(k-R);if(T+(B-T)*P>m+.002&&T+(B-T)*I>m+.002&&T+(K-T)*P<F-.002&&T+(K-T)*I<F-.002)return!1}return!0},o=new q,a=new q,l=new hn,c=new Xi,h=new Tt;return(u,p)=>{let{x:f,z:v}=u.position,M=[[f,v]];p.length&&(u.updateMatrixWorld(),c.setFromProjectionMatrix(h.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)));for(let x of p){if(!x.visible)continue;if(x.updateMatrixWorld(),!c.intersectsObject(x)){x.visible=!1;continue}let m=.51*(x.geometry.parameters?.width||.16);x.getWorldQuaternion(l),o.set(m,0,0).applyQuaternion(l),a.set(0,0,.016).applyQuaternion(l).add(x.position),M.push([a.x+o.x,a.z+o.z],[a.x-o.x,a.z-o.z])}for(let x of n)x.live&&(s.setFromObject(x.o),x.v[0]=s.min.x,x.v[1]=s.min.z,x.v[2]=s.max.x,x.v[3]=s.max.z),x.o.visible=M.some(m=>r(m,x.v))}}var Pi=class i extends xt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new qt;let n=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ln,u=new q,p=new q,f=new q,v=new Tt,M=new q(0,0,-1),x=new Et,m=new q,F=new q,R=new Et,T=new Tt,A=this.camera,k=new qn(r,o,{samples:c,type:Qi}),B=new Nn({name:l.name!==void 0?l.name:"unspecified",uniforms:il.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});B.uniforms.tDiffuse.value=k.texture,B.uniforms.color.value=s,B.uniforms.textureMatrix.value=T,this.material=B,this.onBeforeRender=function(K,P,I){if(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),v.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(v),m.subVectors(p,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(p),v.extractRotation(I.matrixWorld),M.set(0,0,-1),M.applyMatrix4(v),M.add(f),F.subVectors(p,M),F.reflect(u).negate(),F.add(p),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(v),A.up.reflect(u),A.lookAt(F),A.far=I.far,A.updateMatrixWorld(),A.projectionMatrix.copy(I.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(A.projectionMatrix),T.multiply(A.matrixWorldInverse),T.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,p),h.applyMatrix4(A.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let W=A.projectionMatrix;R.x=(Math.sign(x.x)+W.elements[8])/W.elements[0],R.y=(Math.sign(x.y)+W.elements[9])/W.elements[5],R.z=-1,R.w=(1+W.elements[10])/W.elements[14],x.multiplyScalar(2/x.dot(R)),W.elements[2]=x.x,W.elements[6]=x.y,W.elements[10]=x.z+1-a,W.elements[14]=x.w,n.visible=!1;let J=K.getRenderTarget(),Z=K.xr.enabled,j=K.shadowMap.autoUpdate;K.xr.enabled=!1,K.shadowMap.autoUpdate=!1,K.setRenderTarget(k),K.state.buffers.depth.setMask(!0),K.autoClear===!1&&K.clear(),K.render(P,A),K.xr.enabled=Z,K.shadowMap.autoUpdate=j,K.setRenderTarget(J);let se=I.viewport;se!==void 0&&K.state.viewport(se),n.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),n.material.dispose()}}};Pi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Cf(i){let e=Pi.ReflectorShader,t=e.vertexShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec3 vNormalAt; varying vec3 vDir;").replace("#include <logdepthbuf_vertex>",`
  vNormalAt=normalize(normalMatrix*normal);
  vDir=normalize(-(modelViewMatrix * vec4(position,1.)).xyz);
  #include <logdepthbuf_vertex>
 `),n=`varying vec4 vUv;
 varying vec3 vNormalAt;
 varying vec3 vDir;
 vec3 sampleAt(vec2 q){return texture2D(tDiffuse,clamp(q,vec2(.001),vec2(.999))).rgb;}
 `,s=i?`
  vec2 uv=vUv.xy/vUv.w;
  float f=pow(1.0-max(0.,dot(normalize(vNormalAt),normalize(vDir))),4.);
  vec2 e=vec2(.0068,.0056);
  vec3 b=.20*sampleAt(uv);
  b+=.12*(sampleAt(uv+e.xy)+sampleAt(uv-e.xy)+sampleAt(uv+vec2(-e.x,e.y))+sampleAt(uv+vec2(e.x,-e.y)));
  b+=.08*(sampleAt(uv+vec2(e.x*.6,0.))+sampleAt(uv-vec2(e.x*.6,0.))+sampleAt(uv+vec2(0.,e.y*.6))+sampleAt(uv-vec2(0.,e.y*.6)));
  gl_FragColor=vec4(vec3(.009,.011,.012)+min(b,vec3(2.7))*(.043+.13*f),1.);
 `:`
  vec3 n=normalize(vNormalAt);
  float front=max(.001,dot(n,normalize(vDir)));
  float f=pow(1.-min(front,1.),5.);
  vec2 d=n.xy/max(.5,abs(n.z));
  vec2 uv=vUv.xy/vUv.w;
  vec3 b=sampleAt(uv+d*.092);
  float spec=clamp((b.r+b.g+b.b)*.22,.0,.63);
  gl_FragColor=vec4(vec3(.96,.983,1.)*b,.083+.28*f+.22*spec);
 `,r=e.fragmentShader.replace("varying vec4 vUv;",n),o=r.indexOf("vec4 base ="),a=r.indexOf("#include <tonemapping_fragment>");if(o<0||a<=o)throw new Error("Unsupported Reflector shader");return{...e,vertexShader:t,fragmentShader:r.slice(0,o)+s+r.slice(a)}}function Rf(i,e){let t=[],n=new Pi(new fi(1.205,.676),{textureWidth:384,textureHeight:288,clipBias:.002,multisample:0,shader:Cf(!0)});n.name="Television reflection",n.rotation.y=e===2?Math.PI/2:-Math.PI/2,n.position.set(e===2?2.772:4.884,1.1595,2.145),n.userData.range=3.8,n.userData.zone="lounge",t.push(n);let s=i.children.find(r=>r.material?.name==="water");if(s){let r=s.geometry.clone();r.translate(0,-.04481,0),r.rotateX(Math.PI/2);let o=new Pi(r,{textureWidth:384,textureHeight:384,clipBias:.002,multisample:0,shader:Cf(!1)});o.name="Water reflection",o.rotation.x=-Math.PI/2,o.position.set(s.position.x,.04491,s.position.z),o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=3,o.userData.range=1.57,s.material.opacity=.215,t.push(o)}return t}var Zc=176,Uf=56,Nf=144,cl=Zc*Uf*Nf,Ff=()=>new ir(new Uint8Array(4),1,1,1),jc=Ff(),Jc=Ff();for(let i of[jc,Jc])i.format=fn,i.type=jn,i.magFilter=cn,i.minFilter=cn,i.unpackAlignment=1,i.needsUpdate=!0;var uo={probeAO:{value:jc},probeGI:{value:Jc},fieldReady:{value:0}},Pf=null,Kc=-1,If=-1;function Df(i,e,t,n){let s=cl/(t*t*t),r=new Uint8Array(4*s);for(let o=0;o<4;o++){let a=n+o*s;for(let l=0,c=o;l<s;l++,c+=4)r[c]=e[a+l]}i.image.width!==Zc/t&&i.dispose(),i.image={data:r,width:Zc/t,height:Uf/t,depth:Nf/t},i.needsUpdate=!0}async function Lf(i){let e=atob(window.probes[i]),t=new Uint8Array(e.length);for(let r=0;r<t.length;r++)t[r]=e.charCodeAt(r);let n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Uint8Array(await new Response(n).arrayBuffer());if(s.length!==4*(cl+cl/8))throw Error("Dimension mismatch");return s}let lightingDownload;
async function Bf(i,e){
  If=i;
  if(Sn&&!window.probes){uo.fieldReady.value=0;return}
  if (!window.probes && typeof DecompressionStream!=="undefined" && !new URLSearchParams(location.search).has("basic")) {
    try {
      lightingDownload ||= new Promise(done=>setTimeout(done,650)).then(()=>fetch("light-276fa2b0.json",{priority:"low"})).then(r=>{if(!r.ok)throw Error("lighting");return r.json()});
      window.probes=await lightingDownload;
      if (If!==i) return;
    } catch {lightingDownload=null}
  }
  if(If=i,i===Kc){uo.fieldReady.value=1;return}if(uo.fieldReady.value=0,!(!window.probes?.[i]||typeof DecompressionStream>"u"||new URLSearchParams(location.search).has("basic")))try{let t=await(Pf||(Pf=Lf(0))),n=i?await Lf(i):t;if(If!==i||Kc===i)return;if(i)for(let s=0;s<n.length;s++)n[s]+=t[s];Df(jc,n,1,0),Df(Jc,n,2,cl*4),Kc=i,uo.fieldReady.value=1,document.getElementById("space").dataset.indirect=String(i+1),e()}catch{console.warn("\u0420\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0431\u0430\u0437\u043E\u0432\u044B\u0439 \u0440\u0435\u0436\u0438\u043C.")}}function Of({room:i,walkTo:e,canWalk:t,onView:n,download:s}){let r=re=>document.getElementById(re),o=window.records||[],a=r("lightbox"),l=r("plate"),c=r("large");if(!o.length){r("seePhotos").hidden=!0;return}r("gallery").hidden=!1;let h=["\u041E\u0431\u0449\u0438\u0435 \u0432\u0438\u0434\u044B","\u0423 \u0432\u0445\u043E\u0434\u0430","\u041A\u0443\u0445\u043D\u044F","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u0422\u0443\u0430\u043B\u0435\u0442","\u041B\u043E\u0434\u0436\u0438\u044F"],u={1:["Overhead","Axon","Overhead2","Axon2","Overhead3","Axon3"],2:["Vestibule"],3:["Plinth","Pearl","Marble","Return","Breakfast","TwoSeats","Hearth","Curve","Fan","Kitchen","KitchenShelves","CoffeeCup","Chair","Counter","Tap","Flame","Drawer","Dining","Fridge","Sorting","Pantry","Dishwasher","Laundry","Bowl"],4:["Lounge","Media","WindowSeat","Sofa","Threads","Water","Cat","View","Drape","Sisal","Wool","Cups","Walnut","Reading","Lamp"],5:["Bedroom","Powder","Sleep","Vanity","Bed detail","Wake","Slide"],6:["Wardrobe","Jewels","Gowns","Bags","Linen","Mirror","Hooks"],7:["Entry","Utility","Coats","Hall","Bench","Keys","Niche"],8:["Bath","BathTowels","BathShelf","BathroomTap","Sink","Shower"],9:["WC","WC2"],10:["Balcony","Rail"]},p=re=>+Object.keys(u).find(pe=>u[pe].includes(re[3]))||1,f=r("byRoom"),v=o,M=o,x=o[0],m=0,F=1,R=0,T=0,A=new Map,k=null,B=0,K=1,P=0,I=null,W=null,J=0,Z=!1,j=document.createElement("span");j.setAttribute("role","status"),j.id="detailLevel",j.hidden=!0,l.append(j);async function se(){if(F<1.22||Z||!s.has?.(x)||!a.open)return;Z=!0;let re=J,pe=x;j.hidden=!1,j.textContent="\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u2026";try{let Me=await s.high(pe);if(re!==J||!Me)return;let ze=new Image;if(ze.src=Me,await ze.decode(),re!==J||!a.open)return;c.src=Me,j.textContent=ze.naturalWidth+" \xD7 "+ze.naturalHeight,requestAnimationFrame($)}catch{if(re!==J)return;j.textContent="\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F \u043A\u043E\u043F\u0438\u044F",Z=!1}setTimeout(()=>{re===J&&(j.hidden=!0)},2700)}function ne(){F=1,R=T=0,B=0,A.clear(),k=null,$()}function $(){let re=c.width*(F-1)*.5,pe=c.height*(F-1)*.5;R=Math.max(-re,Math.min(re,R)),T=Math.max(-pe,Math.min(pe,T)),c.style.transform="translate("+R+"px,"+T+"px) scale("+F+")",r("magnification").textContent=Math.round(F*100)+"%",r("less").disabled=F<=1.001,r("more").disabled=F>=3.99,l.classList.toggle("grip",F>1)}function X(re,pe,Me){let ze=Math.max(1,Math.min(4,re)),Ge=ze/F,$e=l.getBoundingClientRect();R=R*Ge-(Ge-1)*(pe===void 0?0:pe-$e.left-$e.width*.5),T=T*Ge-(Ge-1)*(Me===void 0?0:Me-$e.top-$e.height*.5),F=ze,$(),se()}function de(re,pe=!1,Me=null){m=(re+M.length)%M.length,x=Me||M[m];let[ze,Ge,$e,vt]=x;J++,Z=!1,j.hidden=!0,c.alt=ze,c.src=$e;let y=p(x);r("photoName").textContent=ze+" \xB7 "+Ge,r("counter").textContent=m+1+" / "+M.length,r("walkHere").hidden=!t(),r("walkHere").textContent=y===1?"\u041A \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0435":"\u0412\u043E\u0439\u0442\u0438 \u0432 3D",r("prevPhoto").disabled=r("nextPhoto").disabled=M.length<2;let he=x[4];I=he==="palette"?null:o.find(Q=>Q[3]===vt&&Q[4]===(he==="day"?"pm":"day")),r("match").hidden=!I,I&&(r("match").textContent=I[4]==="pm"?"\u0412\u0435\u0447\u0435\u0440":"\u0414\u0435\u043D\u044C"),W=he==="pm"?null:o.find(Q=>Q[3]===vt&&Q[4]===(he==="palette"?"day":"palette")),r("matchFinish").hidden=!W,W&&(r("matchFinish").textContent=he==="palette"?"\u0416\u0435\u043C\u0447\u0443\u0433 \u0438 \u0434\u0443\u0431":"\u041E\u0440\u0435\u0445 \u0438 \u0448\u0430\u043B\u0444\u0435\u0439"),he==="day"&&W&&(r("photoName").textContent=ze+" \xB7 \u0414\u0435\u043D\u044C \xB7 \u0411"),pe||ne(),a.open||(n(),a.showModal()),pe&&se()}function we(re){de(m+re)}r("more").onclick=()=>X(F*1.4),r("less").onclick=()=>X(F/1.4),r("magnification").onclick=ne,r("prevPhoto").onclick=()=>we(-1),r("nextPhoto").onclick=()=>we(1),r("quit").onclick=()=>a.close(),r("walkHere").onclick=()=>{a.close(),e(p(x),/^(Overhead|Axon)[23]$/.test(x[3])?Number(x[3].slice(-1))-1:0,x)},r("matchFinish").onclick=()=>{W&&de(m,!0,W)},r("match").onclick=()=>{I&&de(m,!0,I)},r("savePic").onclick=()=>s(x,r("savePic")),a.onkeydown=re=>{re.stopPropagation(),re.key==="ArrowLeft"&&we(-1),re.key==="ArrowRight"&&we(1),(re.key==="+"||re.key==="=")&&X(F*1.35),re.key==="-"&&X(F/1.35),re.key==="0"&&ne()},a.onclose=()=>{if(J++,j.hidden=!0,ne(),location.search.includes("photo")||location.search.includes("shot"))try{history.replaceState(null,"",location.pathname+location.hash)}catch{}},l.onwheel=re=>{re.preventDefault(),X(F*Math.exp(-re.deltaY*.00174),re.clientX,re.clientY)};let Ie=()=>{let[re,pe]=[...A.values()];return Math.hypot(re.x-pe.x,re.y-pe.y)};l.onpointerdown=re=>{if(!re.isPrimary&&re.pointerType==="mouse")return;let pe={x:re.clientX,y:re.clientY};l.setPointerCapture(re.pointerId),A.set(re.pointerId,pe),A.size===2?(B=Ie(),K=F,k=null):A.size===1&&(k=pe)},l.onpointermove=re=>{let pe=A.get(re.pointerId);if(!pe)return;let Me={x:re.clientX,y:re.clientY};if(A.set(re.pointerId,Me),A.size===2&&B>0){let[ze,Ge]=[...A.values()];X(K*Ie()/B,(ze.x+Ge.x)/2,(ze.y+Ge.y)/2)}else F>1&&A.size===1&&(R+=Me.x-pe.x,T+=Me.y-pe.y,$())},l.onpointerup=l.onpointercancel=l.onlostpointercapture=re=>{if(A.delete(re.pointerId)){if(k&&re.type==="pointerup"){let pe=re.clientX-k.x,Me=re.clientY-k.y;if(Math.hypot(pe,Me)<7){let ze=performance.now();P&&ze-P<340?(X(F>1?1:2.3,re.clientX,re.clientY),P=0):P=ze}else F===1&&Math.abs(pe)>46&&Math.abs(pe)>Math.abs(Me)*1.6&&we(pe>0?-1:1)}k=null}},new ResizeObserver($).observe(l),f.add(new Option("\u0412\u0441\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B","0"));for(let re=1;re<h.length;re++)o.some(pe=>p(pe)===re)&&f.add(new Option(h[re],re));let Ee="\u0412\u0441\u0435";function Qe(){let re=o.filter(pe=>!+f.value||p(pe)===+f.value);re.some(pe=>pe[1]===Ee)||(Ee="\u0412\u0441\u0435");for(let pe of r("filters").children)pe.hidden=pe.textContent!=="\u0412\u0441\u0435"&&!re.some(Me=>Me[1]===pe.textContent),pe.setAttribute("aria-pressed",String(pe.textContent===Ee));v=re.filter(pe=>Ee==="\u0412\u0441\u0435"||pe[1]===Ee),r("photos").replaceChildren(),v.forEach(([pe,Me,ze],Ge)=>{let $e=document.createElement("button"),vt=new Image;vt.alt=pe,vt.loading="lazy",vt.decoding="async",vt.src=v[Ge][5]||ze,$e.append(vt,document.createTextNode(pe+" \xB7 "+Me)),$e.onclick=()=>{M=v,de(Ge)},r("photos").append($e)}),r("photoAmount").textContent=v.length+" / "+o.length}for(let re of["\u0412\u0441\u0435",...new Set(o.map(pe=>pe[1]))]){let pe=document.createElement("button");pe.textContent=re,pe.onclick=()=>{Ee=re,Qe()},r("filters").append(pe)}f.onchange=()=>{Ee="\u0412\u0441\u0435",Qe()},r("roomLens").onclick=()=>{let re=i(),pe=o.filter(Me=>p(Me)===re);!pe.length&&re===2&&(pe=o.filter(Me=>p(Me)===7)),M=pe.length?pe:o,de(0)},Qe();let le=new URLSearchParams(location.search);le.has("photo")&&de(Math.max(0,(Number(le.get("photo"))||1)-1)),le.has("shot")&&de(Math.max(0,o.findIndex(re=>re[3].toLowerCase()===le.get("shot").toLowerCase()&&(!le.has("dusk")||re[4]==="pm")&&(!le.has("walnut")||re[4]==="palette"))))}function kf(){let i=R=>document.getElementById(R),e=window.library;function t(R,T){let A=document.createElement("a");A.href=R,A.download=T,document.body.append(A),A.click(),A.remove()}let n=([R,T,A,k,B])=>t(A,k+"-"+B+".webp");if(!e&&window.localLibrary){let R=A=>window.localLibrary[A[4]+"/"+A[3]],T=A=>{let k=R(A);if(!k)return n(A);t(encodeURI(k),k.replaceAll("/","-"))};return T.has=A=>!!R(A),T.high=async A=>encodeURI(R(A)),T}if(!e||!e.files?.length)return n;i("resources").hidden=!1;let s=document.querySelector("header .links a");s.hidden=!0;let r=document.createElement("button");r.id="jumpFiles",r.textContent="\u0424\u0430\u0439\u043B\u044B \u2193",r.onclick=()=>i("resources").scrollIntoView({behavior:"smooth",block:"start"}),s.after(r);let o,a,l;async function c(){let R=location.hash.slice(1);if(!/^[A-Za-z0-9_-]{43}$/.test(R))throw Error("Incomplete URL");let T=Uint8Array.from(atob(R.replaceAll("-","+").replaceAll("_","/")+"="),A=>A.charCodeAt(0));return crypto.subtle.importKey("raw",T,"AES-GCM",!1,["decrypt"])}async function h(R){if(a===R.p&&l)return l;if(!/^[a-f0-9]{32}\.bin$/.test(R.p))throw Error("Asset");let T=await fetch(R.p,{cache:"default",referrerPolicy:"no-referrer",credentials:"same-origin"});if(!T.ok)throw Error("Fetch");let A=new Uint8Array(await T.arrayBuffer());if(A.byteLength!==R.n+28)throw Error("Size");let k=await(o||(o=c())),B=await crypto.subtle.decrypt({name:"AES-GCM",iv:A.subarray(0,12),additionalData:new TextEncoder().encode(R.p)},k,A.subarray(12));return a=R.p,l=new Uint8Array(B)}async function u(R,T=0,A=R.bytes,k=()=>{},B=R.mime){let K=0,P=[],I=0;for(let J of R.parts){let Z=K+J.n;if(Z>T&&K<T+A){let se=(await h(J)).subarray(Math.max(0,T-K),Math.min(J.n,T+A-K));P.push(se),I+=se.length,k(I/A)}K=Z}if(I!==A)throw Error("Incomplete file");let W=URL.createObjectURL(new Blob(P,{type:B}));return setTimeout(()=>URL.revokeObjectURL(W),18e4),W}let p=i("downloadState"),f=e.files;for(let R of f){let T=document.createElement("button"),A=document.createElement("span"),k=document.createElement("small"),B=document.createElement("b"),K=document.createElement("progress");T.dataset.file=R.id,B.textContent="\u2193",A.textContent=R.title;let I=R.name.split(".").pop().toUpperCase()+"  \xB7  "+(R.bytes/1048576).toLocaleString("ru-RU",{maximumFractionDigits:1})+" \u041C\u0411";k.textContent=I,A.append(k),T.append(A,B),i("bundles").append(T),T.onclick=async()=>{T.disabled=!0,K.max=1,K.removeAttribute("value"),B.replaceWith(K),p.textContent="\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u0444\u0430\u0439\u043B \xAB"+R.title+"\xBB\u2026";try{let W=await u(R,0,R.bytes,Z=>{k.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 "+Math.round(Z*100)+" %",K.value=Z});t(W,R.name),p.textContent="\u0424\u0430\u0439\u043B \xAB"+R.name+"\xBB \u0433\u043E\u0442\u043E\u0432. ";let J=document.createElement("a");J.href=W,J.download=R.name,J.textContent="\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437",p.append(J)}catch{p.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u043E\u043B\u043D\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437."}finally{T.disabled=!1,K.replaceWith(B),k.textContent=I}}}new URLSearchParams(location.search).has("files")&&requestAnimationFrame(()=>i("resources").scrollIntoView({block:"start"}));let v=e.shots||{},M=new Map;function x(R){return R[4]+"/"+R[3]}async function m(R){let T=x(R),A=v[T];if(!A)return null;let k=M.get(T);if(k&&Date.now()-k.since<138e3)return await k.promise;let B=f.find(P=>P.id===A.id),K=u(B,A.lo,A.n,()=>{},"image/jpeg");M.set(T,{since:Date.now(),promise:K});try{return await K}catch(P){throw M.delete(T),P}}let F=async(R,T)=>{let A=v[x(R)];if(!A){n(R);return}T.disabled=!0,T.textContent="\u2026";try{t(await m(R),A.name)}catch{n(R)}finally{T.textContent="\u2193",T.disabled=!1}};return F.has=R=>!!v[x(R)],F.high=m,F}function Vf(i){let e=i===2;return[[0,3.24,5.214,-.15,-.16,2],[1.03,3.328,4.812,-.19,-.18,2],[3,e?3.48:4.17,3.93,e?-.28:.28,-.24,4],[6,e?3.47:4.44,2.54,e?-1.02:1.08,-.43,4],[8,e?3.52:4.31,3.82,e?-1.84:1.85,-.29,4],[11,3.53,4.57,3.6,-.36,7],[13,2.125,4.61,1.68,-.2,8],[14.5,1.89,4.723,1.32,-.36,8],[15.46,1.56,4.7,1.19,-.37,8],[17,1.171,4.866,1.02,-.39,8],[17.9,1.56,4.7,.719,-.35,8],[19,2.082,4.707,.13,-.26,7],[21,2.068,3.622,1.49,-.28,9],[23,2.063,3.392,.35,-.29,3],[24,2.056,3.009,.26,-.26,3],...i===1?[[24.81,2.047,2.672,.12,-.25,3],[25.95,1.186,2.639,.72,-.46,3],[27,1.063,1.976,-1.051,-.56,3],[27.87,1.154,2.663,-.732,-.38,3],[28.6,2.041,2.663,.61,-.28,3]]:[[25,2.04,2.222,.88,-.29,3],[26,1.367,2.159,.469,-.46,3],[27.06,1.049,1.868,-.991,-.488,3],[27.91,1.425,2.162,-.71,-.355,3],[28.67,2.054,2.22,.61,-.28,3]],[29.5,2.06,3.017,.31,-.2,3],[30.27,2.062,3.554,.09,-.23,3],[32,2.105,4.55,4.97,-.19,7],[36,4.54,4.565,4.71,-.21,7],[38,5.65,4.565,5.51,-.29,5],[41,5.73,3.01,4.81,-.47,5],[43,e?5.964:6.04,2.118,6.17,-.21,5],[45,6.04,1.434,6.19,-.13,10],[47,6.04,.593,4.97,-.24,10],[49,6.04,.593,3.39,-.24,10],[51,6.04,1.492,3.16,-.16,5],[53,e?5.895:5.941,2.27,4.29,-.32,5],[56,5.74,4.19,3.96,-.26,5],[59,e?5.839:5.726,5.87,3.47,-.18,6],[63,6.41,5.86,4.69,-.18,6]]}var hl=63;function zf(i,e){e=Math.max(0,Math.min(e,hl));let t=i.findIndex(c=>c[0]>=e);t<1&&(t=1);let n=i[t-1],s=i[t],r=(e-n[0])/(s[0]-n[0]),o=.59*r*r*(3-2*r)+.41*r,a=s[3]-n[3],l=n[3]+Math.atan2(Math.sin(a),Math.cos(a))*o;return[n[1]+(s[1]-n[1])*r,n[2]+(s[2]-n[2])*r,l,n[4]+(s[4]-n[4])*o,r<.4?n[5]:s[5]]}function Hf(i,e){let t=zf(i,e),n=0,s=0,r=0,o=0,a=0,l=Math.min(.38,Math.max(0,e),Math.max(0,hl-e));for(let c=-6;c<=6;c++){let h=7-Math.abs(c),u=zf(i,e+l*c/6),p=u[2]-t[2];a+=h,n+=h*u[0],s+=h*u[1],o+=h*u[3],r+=h*Math.atan2(Math.sin(p),Math.cos(p))}return[n/a,s/a,t[2]+r/a,o/a,t[4]]}function Gf({onEnter:i=()=>{},room:e=()=>0,download:t=null,walkTo:n=null}={}){let s=$=>document.getElementById($),r=window.panos||[],o=s("panobox"),a=s("sphere"),l=s("panoSelect");if(!r.length)return;s("seePano").hidden=!1;let c,h=!1,u,p,f=new Map,v=0,M=0,x=0,m=-.1,F=78,R=!1,T=0;function A(){if(c)return!0;if(c=a.getContext("webgl",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),!c)return!1;function $(we,Ie){let Ee=c.createShader(we);if(c.shaderSource(Ee,Ie),c.compileShader(Ee),!c.getShaderParameter(Ee,c.COMPILE_STATUS))throw new Error(c.getShaderInfoLog(Ee));return Ee}if(p=c.createProgram(),c.attachShader(p,$(c.VERTEX_SHADER,"attribute vec2 pos;varying vec2 v;void main(){v=pos;gl_Position=vec4(pos,.0,1.);}")),c.attachShader(p,$(c.FRAGMENT_SHADER,`precision highp float;
   varying vec2 v;
   uniform sampler2D uImage;
   uniform vec4 u;
   void main(){
    vec3 d=normalize(vec3(v.x*u.x*u.y,v.y*u.y,1.));
    d.yz=mat2(cos(u.z),-sin(u.z),sin(u.z),cos(u.z))*d.yz;
    float t=.5+(atan(d.x,d.z)+u.w)/6.2831853072;
    float y=.5-asin(clamp(d.y,-1.,1.))/3.1415926536;
    gl_FragColor=texture2D(uImage,vec2(fract(t),y));
   }`)),c.linkProgram(p),!c.getProgramParameter(p,c.LINK_STATUS))throw new Error("Panorama shader");c.useProgram(p);let X=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,X),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let de=c.getAttribLocation(p,"pos");c.vertexAttribPointer(de,2,c.FLOAT,!1,0,0),c.enableVertexAttribArray(de),u=c.createTexture(),c.bindTexture(c.TEXTURE_2D,u);for(let we of[c.TEXTURE_WRAP_S,c.TEXTURE_WRAP_T])c.texParameteri(c.TEXTURE_2D,we,c.CLAMP_TO_EDGE);return c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),!0}function k(){if(!h||!o.open||!c)return;let $=a.width/a.height;c.uniform4f(c.getUniformLocation(p,"u"),$,Math.tan(F*.5*Math.PI/180),m,x),c.drawArrays(c.TRIANGLES,0,3)}function B(){if(!c||!o.open||!a.clientWidth)return;let $=Math.min(2,devicePixelRatio);a.width=Math.floor(a.clientWidth*$),a.height=Math.floor(a.clientHeight*$),c.viewport(0,0,a.width,a.height),k()}function K(){m=-.11,x=r[M][2]||0,F=a.clientHeight>a.clientWidth?83:70,k()}let P=()=>[r[M][0],"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430",r[M][1],r[M][3],"360"];function I($){let X=c.getParameter(c.MAX_TEXTURE_SIZE);if($.naturalWidth>X){let de=document.createElement("canvas");de.width=X,de.height=Math.floor(X*.5),de.getContext("2d").drawImage($,0,0,X,de.height),$=de}c.texImage2D(c.TEXTURE_2D,0,c.RGB,c.RGB,c.UNSIGNED_BYTE,$)}let W=!1;async function J(){if(W||!c||!t?.has?.(P())||!o.open||!h||c.getParameter(c.MAX_TEXTURE_SIZE)<4096)return;W=!0;let $=T;try{let X=new Image;if(X.src=await t.high(P()),await X.decode(),$!==T||!o.open)return;I(X),k(),s("panoNote").textContent="\u041F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B "+X.naturalWidth+" \xD7 "+X.naturalHeight+"."}catch{$===T&&(W=!1)}}function Z($){i(),M=($+r.length)%r.length,l.value=M,h=!1,W=!1,o.open||o.showModal(),s("panoNote").textContent="\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0443\u2026",s("savePano").href=r[M][1],s("savePano").download="Panorama-"+(M+1)+".webp",s("savePano").onclick=we=>{let Ie=P();t?.has?.(Ie)&&(we.preventDefault(),t(Ie,s("savePano")))};let X=++T,de=new Image;de.onload=()=>{if(X===T)try{if(!A()||!c)throw new Error("WebGL");s("panoFallback").hidden=!0,a.hidden=!1,I(de),h=!0,B(),K(),s("panoNote").textContent="\u041F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043E\u043B\u0435\u0441\u043E\u043C."}catch{a.hidden=!0,s("panoFallback").hidden=!1,s("panoFallback").src=de.src,s("panoNote").textContent="\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u044B. \u0414\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL."}},de.src=r[M][1]}r.forEach(([$],X)=>l.add(new Option($,X))),l.onchange=()=>Z(+l.value),s("panoWalk").hidden=!n,s("panoWalk").onclick=()=>{n&&(o.close(),n(r[M][3],x,m,F))},s("panoClose").onclick=()=>o.close(),s("panoReset").onclick=K,s("panoPrev").onclick=()=>Z(M-1),s("panoNext").onclick=()=>Z(M+1),s("seePano").onclick=()=>{let $={2:"Hall",3:"Kitchen",4:"Lounge",5:"Bedroom",6:"Closet",7:"Hall",8:"Bath",9:"WC",10:"Balcony"},X=r.findIndex(de=>de[3]==="Pano"+$[e()]);Z(X>=0?X:M)};function j($){F=Math.min(106,Math.max(29,F*$)),k(),F<65&&J()}function se(){let[[$,X],[de,we]]=[...f.values()];return Math.hypot($-de,X-we)}a.onpointerdown=$=>{a.setPointerCapture($.pointerId),f.set($.pointerId,[$.clientX,$.clientY]),f.size>=2&&(v=se())},a.onpointerup=a.onpointercancel=a.onlostpointercapture=$=>f.delete($.pointerId),a.onpointermove=$=>{let X=f.get($.pointerId);if(!X)return;let de=[$.clientX,$.clientY];if(f.set($.pointerId,de),f.size>1){let Ie=se();v>0&&Ie>0&&j(v/Ie),v=Ie;return}let we=F*.0174533/a.clientHeight;x-=(de[0]-X[0])*we,m=Math.min(1.56,Math.max(-1.56,m+(de[1]-X[1])*we)),k()},a.onwheel=$=>{$.preventDefault(),j(Math.exp($.deltaY*.0014))},o.onkeydown=$=>{$.stopPropagation(),$.target.tagName!=="SELECT"&&($.key.startsWith("Arrow")&&($.preventDefault(),$.key==="ArrowLeft"&&(x-=.14),$.key==="ArrowRight"&&(x+=.14),$.key==="ArrowUp"&&(m+=.12),$.key==="ArrowDown"&&(m-=.12),m=Math.min(1.56,Math.max(-1.56,m)),k()),($.key==="+"||$.key==="=")&&j(.85),$.key==="-"&&j(1.17))},new ResizeObserver(B).observe(a),o.addEventListener("close",()=>{if(++T,f.clear(),location.search.includes("pano"))try{history.replaceState(null,"",location.pathname+location.hash)}catch{}});let ne=new URLSearchParams(location.search);ne.has("pano")&&Z(Math.min(r.length-1,Math.max(0,(Number(ne.get("pano"))||1)-1)))}function Wf(i,e,t,n){if(i.userData.shaded||["water","glass","sky","smoke","mirror","led"].includes(i.name))return;i.userData.shaded=!0;let s=t===1?.18:t===3?.06:t===2?.73:.96,r=t===1?1:t===3?.35:t===2?.36:.23,o=e===2?1:0,a=["ocean","cream","flax","bedding","rust","moss","suede"].includes(i.userData.originalMaterial||i.name);i.customProgramCacheKey=()=>a?"textile-shade-v4":"roomshade-v4",i.onBeforeCompile=l=>{Object.assign(l.uniforms,uo,{windowPower:{value:s},interior:{value:n?1:0},lamps:{value:r},sidewall:{value:o}}),l.vertexShader=`varying vec3 place;varying vec3 faceN;
`+l.vertexShader.replace("#include <project_vertex>",`
   place=(modelMatrix*vec4(transformed,1.)).xyz;
   faceN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>
  `),l.fragmentShader=`
   varying vec3 place;
   varying vec3 faceN;
   uniform highp sampler3D probeAO;
   uniform highp sampler3D probeGI;
   uniform float fieldReady;
   uniform float windowPower;
   uniform float lamps;
   uniform float sidewall;
   uniform float interior;
   float softDistance(vec2 p, vec2 center,vec2 extent){
    vec2 d=abs(p-center)-extent;
    return length(max(d,0.));
   }
   float attenuation(float d,float width){return exp(-max(0.,d)/width);}
  `+l.fragmentShader.replace("#include <opaque_fragment>",`
   float x=place.x;
   float y=place.y;
   float z=place.z;
   vec3 n=normalize(faceN);
   if(!gl_FrontFacing)n=-n;
   // Select the window plane and two bounding side walls in the current room.
   float X= x < 2.54 ? 1.13 : x < 5.15 ? 3.85 : 6.71;
   float Z = x < 5.15 ? 0. : 1.35;
   float leftWall=x < 2.54 ? 0. : x < 5.15 ? 2.61 : 5.20;
   float rightWall=x < 2.54 ? 2.48 : x < 5.15 ? 5.08 : 8.27;
   float sideGaps=max(.0,min(x-leftWall,rightWall-x));
   float skyDist=distance(place,vec3(X,1.55,Z));
   float nearWall=attenuation(sideGaps,.24)*(1.-abs(n.x))*(z>4.15&&z<4.9?.2:1.);
   float topShadow=attenuation(2.70-y,.36)*(1.-abs(n.y));
   float edgeWall=attenuation(abs(z-Z),.18)*(1.-abs(n.z));
   float foot=attenuation(y,.30)*(1.-abs(n.y));
   float ao=1.-.24*nearWall-.21*topShadow-.22*foot-.25*edgeWall;
   float footLight=.0;
   float sofaX=mix(3.175,4.515,sidewall);
   float tvX=mix(4.95,2.75,sidewall);
   float shade=1.;
   if(y<.22){
    float nearSofa=softDistance(place.xz,vec2(sofaX,2.15),vec2(.441,1.23));
    float nearTv=softDistance(place.xz,vec2(tvX,2.38),vec2(.156,1.10));
    float nearBed=softDistance(place.xz,vec2(7.2,3.62),vec2(.971,.815));
    float nearDesk=softDistance(place.xz,vec2(2.24,1.4),vec2(.274,.5));
    float nearWC=softDistance(place.xz,vec2(.23,3.57),vec2(.24,.15));
    float nearBench=softDistance(place.xz,vec2(3.93,5.37),vec2(.39,.13));
    float nearSink=softDistance(place.xz,vec2(1.01,4.35),vec2(.3,.172));
    float nearK=softDistance(place.xz,vec2(.24,1.6),vec2(.35,1.5));
    float nearRight=softDistance(place.xz,vec2(8.02,2.13),vec2(.21,.5));
    float furniture=min(min(nearSofa,nearK),min(nearTv,min(nearBed,min(nearWC,nearBench))));
    shade*=1.-.60*attenuation(furniture,.135)*smoothstep(0.,.2,.22-y);
    shade*=1.-.33*attenuation(min(nearDesk,min(nearSink,nearRight)),.21);
    footLight=.48*attenuation(nearTv,.22)+.24*attenuation(nearK,.14);
   }
   vec3 toWindow=normalize(vec3(X-x,1.7-y,Z-z));
   float windowFactor=.54+.46*max(.0,dot(n,toWindow));
   float fromDay=windowFactor*attenuation(max(.0,skyDist-.67),2.)*windowPower;
   if(x<2.5 && z>3.14)fromDay*=.03;
   vec3 warm=vec3(1.,.813,.672);
   float roomShade=interior>.5?.59:.9;
   float kitchenLight=exp(-abs(y-1.46)*2.35)*(1.-smoothstep(.16,.68,x))*(z<3.11?1.:0.);
   float lamp=0.;
   if(x>2.55 && x<5.1 && z<4.12){
    lamp+=.59*attenuation(abs(x-sofaX)+abs(y-1.31)+min(abs(z-1.16),abs(z-3.13)),.61);
    lamp+=.77*attenuation(abs(x-tvX)+abs(z-1.85),.31);
   }
   lamp+=.94*attenuation(abs(x-8.19)+abs(y-1.33)+max(.0,abs(z-3.63)-.92),.52);
   lamp+=.77*attenuation(abs(x-1.03)+abs(y-1.49)+abs(z-4.21),.49);
   lamp+=.37*attenuation(abs(x-6.65)+abs(y-1.87)+abs(z-6.32),.59);
   vec3 bounce=vec3(roomShade) + vec3(.88,.936,1.)*fromDay*.93 + warm*(lamp+kitchenLight*.7+footLight)*lamps;
   float cover=max(.32,ao*shade);
   if(fieldReady>.5){
    vec3 box=vec3(x+.30,y,z+.10);
    vec3 size=vec3(8.80,2.80,7.20);
    vec4 probe=texture(probeAO,(box+n*.044)/size)*(255./48.);
    float hemi=clamp(probe.x+dot(probe.yzw-.5,n)*.96,.0,.95);
    vec4 radiance=texture(probeGI,(box+n*.082)/size)*(255./63.);
    float daylight=radiance.x;
    float direct=radiance.y;
    float indirectSky=radiance.z;
    float indirectLamp=radiance.w;
    float localOcclusion=exp(-max(.0,hemi-.035)*1.82);
    float weight=interior>.5?1.:.74;
    vec3 reflected=vec3(.98,.945,.907);
    vec3 directDay=vec3(.92,.971,1.03)*fromDay*(.14+1.03*daylight);
    vec3 diffuse=reflected*(.367+.322*indirectSky*windowPower+.172*indirectLamp+.105*direct);
    if(interior<.5)diffuse+=.27;
    vec3 warmLamps=warm*((lamp*.96+kitchenLight*.82+footLight*.78)*lamps+(.23*direct+.26*indirectLamp)*lamps);
    vec3 lit=diffuse+directDay+warmLamps;
    bounce=mix(bounce,lit,weight);
    cover=mix(cover,localOcclusion,weight*.86);
   }
   ${a?`
   float edge=pow(1.-clamp(dot(normalize(cameraPosition-place),n),0.,1.),3.1);
   outgoingLight+=vec3(.59,.505,.42)*edge*(.018+.058*windowPower+.028*lamps);
   `:""}
   outgoingLight*=mix(vec3(1.),bounce,.96)*cover;
   #include <opaque_fragment>
  `)}}function Xf(i,e,t){if(i.hidden)return;let n=i.offsetWidth,s=i.offsetHeight,r=Math.min(devicePixelRatio,2);if(n<1||s<1)return;i.width=n*r,i.height=s*r;let o=i.getContext("2d");o.scale(r,r);let a=([v,M,x])=>{let m=new q(v,M,x).project(e);return[(.5+.5*m.x)*n,(.5-.5*m.y)*s,m.z]},l=[],c=n<500;function h(v,M,x){let[m,F,R]=a(v),[T,A,k]=a(M);if(R<0||R>1||k<0||k>1)return;let B=T-m,K=A-F,P=Math.hypot(B,K);if(P<26)return;let I=(m+T)/2,W=(F+A)/2,J=K/P*4,Z=-B/P*4;o.beginPath(),o.strokeStyle="#274139f2",o.lineWidth=1,o.moveTo(m,F),o.lineTo(T,A);for(let[se,ne]of[[m,F],[T,A]])o.moveTo(se-J,ne-Z),o.lineTo(se+J,ne+Z);o.stroke(),o.font=(c?"600 10px":"600 12px")+" system-ui",o.textAlign="center",o.textBaseline="middle";let j=o.measureText(x).width+(c?10:16);I<j*.5||I>n-j*.5||W<10||W>s-11||l.some(([se,ne,$])=>Math.abs(W-ne)<23&&Math.abs(I-se)<(j+$)/2+2)||(l.push([I,W,j]),o.fillStyle="#274139ed",o.beginPath(),o.roundRect(I-j*.5,W-10,j,20,5),o.fill(),o.fillStyle="#fffef8",o.fillText(x,I,W))}h([0,.73,.07],[2.48,.73,.07],"2 480"),h([2.61,.73,.07],[5.08,.73,.07],"2 470"),h([5.2,.73,1.35],[8.27,.73,1.35],"3 070"),h([.15,.54,0],[.15,.54,3.13],"3 130"),h([4.91,.54,0],[4.91,.54,4.15],"4 150"),h([8.15,.73,1.33],[8.15,.73,6.93],"5 600");let u=[1.265,1.71,1.31][t],p=[.84,.8,.9][t],f=2.44-p;if(h([f,.767,u],[2.44,.767,u],"\xD8"+[840,800,900][t]),!c){h([.6,.758,u],[f,.758,u],["1 000","1 040","940"][t]),h([5.2,.58,t===1?4.09:3.77],[t===1?6.16:6.17,.58,t===1?4.09:3.77],t===1?"960 \u0443 \u043A\u0440\u043E\u0432\u0430\u0442\u0438":"970 \u0443 \u043A\u0440\u043E\u0432\u0430\u0442\u0438"),h([6.22,1,[5.38,5.23,5.03][t]],[6.22,1,6.33],[950,1100,1300][t]+"");let v=t===2?4.52:3.15,M=[.875,.775,.925][t];h([v,.93,M],[v,.93,M+[2.55,2.6,2.45][t]],"\u0414\u0438\u0432\u0430\u043D "+[2550,2600,2450][t])}}function qf(i,e){let t=i.target.getBoundingClientRect(),n=((i.clientX-t.left)*270/t.width-18)/27,s=((i.clientY-t.top)*234/t.height-16)/27,r=n>5.14?s<1.32?10:s>5.3?6:5:n<1.64&&s>3.2?s<4.1?9:8:n<2.52&&s<3.16?3:s<4.1?4:7;e(r)}var $c={title:"\u0416\u0435\u043C\u0447\u0443\u0436\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",palette:[["perla","\u0416\u0435\u043C\u0447\u0443\u0433","#F3F0EA","\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0435 \u0444\u0430\u0441\u0430\u0434\u044B, \u043F\u043E\u0434\u0432\u0435\u0441 \u0438 \u0431\u0435\u043B\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"],["cloud","\u041E\u0431\u043B\u0430\u043A\u043E","#C6CFD4","\u0414\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u043E\u0440\u0442\u044C\u0435\u0440\u044B \u0443 \u043E\u043A\u043D\u0430"],["water","\u0422\u0438\u0445\u0430\u044F \u0432\u043E\u0434\u0430","#94A7A4","\u041E\u0431\u0438\u0432\u043A\u0430 \u0434\u0438\u0432\u0430\u043D\u0430 \u0438 \u043F\u043E\u043A\u0440\u044B\u0432\u0430\u043B\u043E"],["cape","\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u043C\u044B\u0441","#728583","\u0421\u0442\u0443\u043B\u044C\u044F \u0438 \u043F\u043E\u0434\u0443\u0448\u043A\u0438 \u043D\u0430 \u043B\u043E\u0434\u0436\u0438\u0438"],["sand","\u041C\u043E\u043A\u0440\u044B\u0439 \u043F\u0435\u0441\u043E\u043A","#AF9882","\u0414\u0443\u0431 \u0451\u043B\u043A\u043E\u0439, \u043A\u043E\u0432\u0451\u0440 \u0438 \u043C\u044F\u0433\u043A\u043E\u0435 \u0438\u0437\u0433\u043E\u043B\u043E\u0432\u044C\u0435"],["trunk","\u041A\u043E\u0440\u0430","#59463C","\u041E\u043F\u043E\u0440\u0430 \u0441\u0442\u043E\u043B\u0430 \u0438 \u0442\u043E\u043D\u043A\u0438\u0435 \u043B\u0438\u043D\u0438\u0438 \u0434\u0435\u0440\u0435\u0432\u0430"],["palm","\u0422\u0435\u043D\u044C \u043F\u0430\u043B\u044C\u043C\u044B","#293932","\u041F\u043E\u0434\u0443\u0448\u043A\u0430, \u043A\u0440\u043E\u043C\u043A\u0430 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044F \u0438 \u0440\u0435\u043B\u044C\u0435\u0444"]],mats:{shoreWater:["cream","91A8A7"],shoreHaze:["flax","C4CFD5"],shoreSand:["flax","B5A08D"],shoreSandRug:["rug","E8D8C1"],shoreSeaWool:["rust","83A4A4"],shorePalm:["rust","293D33"],shoreReef:["flax","687F7A"],shoreFog:["flax","A2B6B9"],shoreDrift:["walnut","B7AAA4"],shoreWhite:["bedding","FCFAF6"],shoreLacquer:["nacre","F6FBFE"],shoreSoftDoor:["ivory","D8E0DE"],shorePeak:["oak","CDC1B1"],shoreMat:["taupe","708C87"],shoreShell:["flax","D4C3B1"],shoreGlass:["rust","66827F"],shoreEdge:["rugEdge","A2A79A"],shoreEcru:["cream","E6D7BF"],shoreBone:["porcelain","E0EAE8"],shoreCliff:["flax","495F5B"],shoreMetal:["aged","535C59"],shoreSleeve:["flax","8D9D9A"],shoreSolid:["taupe","364E45"],shoreCanvas:["cream","C5D5D9"],shoreMarble:["stone","FAFCFA"],shoreLinen:["flax","E6D6C3"],shoreLand:["oak","A59484"],shoreNacre:["nacre","EBF6F8"]},rules:[["Living","cream","Upholstered rail|Seat|Welting|Upper piping|Back|Arm|Modular|Seam|Daybed|Mattress|Bolster|Backrest","shoreWater"],["Living","flax","Stitch","shoreReef"],["Living","flax","Linen pillow|Slipcover cord","shoreSand"],["Living","rust","Cushion","shorePalm"],["Living","flax","Cashmere throw|Overlocked hem|Tassel|Woven border","shoreLinen"],["Living","cream","Woven border","shoreCliff"],["Living","rug","Rug","shoreSandRug"],["Living","rugEdge","Tufted contour","shoreEdge"],["Living","flax","Washable pad|Step cover","shoreFog"],["Living","taupe","Silicone mat","shoreMat"],["Living","oak","Pedestal","shoreDrift"],["Living","moss","Branch|Leaf","shoreSolid"],["Living","oak","Floating cabinet","shorePeak"],["Living","flax","Sisal","shoreSand"],["Living","porcelain","Ceramic dish","shoreBone"],["Kitchen","nacre","*","shoreLacquer"],["Kitchen","walnut","Reeded trumpet plinth|Solid mounting cap|Turned ash leg|Curbed ash frame","shoreDrift"],["Kitchen","cream","Oyster cushion|Padded welt","shoreEcru"],["Kitchen","flax","Wraparound linen back|Rounded back return|End cap|Back cap|Seat piping","shoreReef"],["Kitchen","cream","Unbleached linen","shoreCanvas"],["Kitchen","rust","Folded mother of pearl","shorePalm"],["Kitchen","oak","Art frame","shoreDrift"],["Kitchen","flax","Crescent back|Welt|Seat","shoreReef"],["Kitchen","cream","Roman shade|Pleat","shoreHaze"],["Kitchen","moss","Branch|Leaf","shoreSolid"],["Kitchen","aged","Tap base|Lever|Tap","shoreMetal"],["Suite","flax","Frame|Bed seam|Upholstered headboard|Headboard seam","shoreSand"],["Suite","flax","Throw|Knotted fringe|Fringe knot|Tone-on-tone border","shoreFog"],["Suite","cream","Tone-on-tone border","shoreCliff"],["Suite","cream","Cushion|Slipcover cord","shoreReef"],["Suite","oak","Nightstand","shoreDrift"],["Suite","ivory","Pearl lacquer","shoreSoftDoor"],["Suite","flax","Linen box|Seasonal box|Seasonal storage","shoreSleeve"],["Suite","rust","Hand-stitched bag|Leather flap","shorePalm"],["Suite","oak","Back panel","shorePeak"],["Suite","flax","Tailored clothing|Knitwear|Fold edge","shoreHaze"],["Shell","flax","Double pleat drape","shoreHaze"],["Shell","oak","Loggia fluting","shoreLand"],["Loggia","cream","Bench cushion","shoreWater"],["Loggia","flax","Pillow","shoreEcru"],["Loggia","rust","Pillow","shorePalm"],["Loggia","aged","Tea pedestal|Sconce","shoreMetal"],["Bath","oak","Basin drawer|Waterproof panel|Concealed tank","shoreDrift"],["Bath","flax","Hand towel|Towel|Double hem|Turned edge|Jacquard edge","shoreReef"],["Bath","cream","Towel|Double hem|Turned edge|Jacquard edge","shoreHaze"],["Bath","aged","Mixer|Rosette|Thermostat","shoreMetal"],["Bath","taupe","Rounded vessel|Basin floor","shoreMat"],["Entrance","taupe","Litter mat","shoreMat"],["Entrance","oak","Key shelf|Boot shelf","shoreDrift"],["Interior doors","flax","Welcome mat","shoreSleeve"]]};function Kf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Yt,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][p]);let v=Yf(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Yf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=h.count;p<f;p++)for(let v=0;v<t;v++){let M=h.getComponent(p,v);a.setComponent(p+u,v,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ce=Math.PI,{cos:Se,sin:ge,abs:xi,exp:mn}=Math,vr=(i,e,t)=>new q(i/1e3,t/1e3,e/1e3),Qc=new Map;function Is(i,e){let{at:t,offset:n,angles:s,interval:r}=i.userData.joint;r&&(e=Math.max(0,Math.min(1,(e-r[0])/(r[1]-r[0])))),i.position.set(...t.map((o,a)=>o+e*n[a])),i.rotation.set(...s.map(o=>o*e))}function bayPlantList(plan){
  // Name, X, Z, floor elevation, height, full canopy diameter, seed (mm).
  const pots=[
    ["Kitchen",1440,8,780,401,268,19],
    ["Loggia",5820,220,0,1740,830,257],
    plan===2?["Living",4660,3770,0,1460,780,636]:
    ["Living",3090,plan===1?507:553,0,1560,850,98]
  ];
  // In plan 02 the refrigerator occupies the window corner.
  if(plan!==1)pots.push(["Kitchen",1928,183,0,1190,640,35]);
  return pots;
}

function eh(i,e,{style:t=1,cut:n=!1,night:s=!1,opened:r=!1,idx:o=0,redraw:a=()=>{},offline:l=!1,parts:c={},fabric:h=null,veneer:u=null,finish:p=null,lite:f=!1,exportMode:v=!1,overhead:M=!1,inspection:x=null,hidden:m=new Set}={}){let F=111,R=()=>(F=F*16807%2147483647)/2147483647,T={},A=u==="bayWood"?"oak":u||(t?"oak":"walnut"),k=h||(t===3?"bayWater":t===2?"shoreWater":t?"cream":"moss"),B=n;function K(g){if(l||!window.art?.[g])return null;if(!Qc.has(g)){let d=new Jr().load(window.art[g],a);d.wrapS=d.wrapT=Gi,d.anisotropy=6,g.endsWith("_bump")||(d.colorSpace=sn),Qc.set(g,d)}return Qc.get(g)}function P(g,d,_=.55,b=0,w=null,z=1,O=5e-4,V=0){let E=g==="nacre"&&!l&&!f?new Zr({color:d,roughness:_,metalness:b,clearcoat:.38,clearcoatRoughness:.24,iridescence:.14,iridescenceIOR:1.35,iridescenceThicknessRange:[210,382]}):new An({color:d,roughness:_,metalness:b});return E.name=g,E.userData.span=z,w&&(E.map=K(w),E.bumpMap=f?null:K(w+"_bump"),E.bumpScale=O,E.userData.tex=w),V&&(E.emissive=new rt(d),E.emissiveIntensity=V),T[g]=E,E}P("nacre",16448250,.32,.048,"nacre",1.03,115e-6),P("ivory",15328990,.4),P("porcelain",16775666,.2),P("coal",2368291,.45),P("nickel",12896459,.32,.84),P("steel",12239043,.28,.82),P("aged",7698553,.38,.68),P("walnut",16777215,.41,0,"walnut",1.8,37e-5),P("oak",16777215,.44,0,"oak",1.8,34e-5),P("boards",t?16775925:14604243,.46,0,"boards",2.55,4e-4),P("plaster",t?16447989:15921131,.82,0,"plaster",1.9,35e-5);let I=p==="bayCrete"||(!p&&t===3)?"plaster":p||(t?"stone":"patagonia");P("patagonia",I==="wash"?16382197:16710649,{stone:.27,wash:.51,patagonia:.31,plaster:.81}[I],0,I,{stone:2.3,wash:1.6,patagonia:2.44,plaster:1.6}[I],I==="wash"?56e-5:25e-5),P("stone",16777215,.27,0,"stone",2.3,21e-5),P("wash",16382197,.51,0,"wash",1.6,56e-5),P("suede",15524566,.62,0,"leather",.65),P("ocean",6847881,.88,0,"wool",.39,.0011),P("cream",15460062,.9,0,"linen",.52,9e-4),P("rug",16250094,.94,0,"wool",.87,.00144),P("rugEdge",14272948,.91,0,"wool",.95,.0015),P("flax",13814207,.91,0,"linen",.59,.001),P("bedding",16776954,.86,0,"linen",.61,8e-4),P("rust",11903636,.84,0,"wool",.48),P("moss",7701630,.8,0,"wool",.36,.001),P("paper",16184301,.84),P("taupe",11511968,.48),P("umber",4997694,.42),P("coffee",3744021,.095),P("crema",11825721,.38),P("foam",14793858,.69),P("mirror",13029843,.035,.96),P("screen",1579293,.16,.34),P("led",16773336,.38,0,null,1,0,s?2.8:1.5),P("sky",s?3753054:15988735,.48,0,null,1,0,s?.2:1.58),P("water",11386562,.06,.12).transparent=!0,T.water.opacity=f?.44:.36,P("glass",9018789,.085,.22).transparent=!0,T.glass.opacity=.18,T.glass.depthWrite=!1,P("smoke",5851193,.16,.28).transparent=!0,T.smoke.opacity=.33;let W=null;if(t===2||h==="shoreWater"){let g=$c.mats;for(let[d,[_,b]]of Object.entries(g)){if(t!==2&&d!=="shoreWater")continue;let w=T[_].clone();w.color.set("#"+b),w.userData.originalMaterial=_,w.name=d,w.isMeshPhysicalMaterial&&_==="nacre"&&(w.clearcoat=.4,w.clearcoatRoughness=.224,w.iridescence=.155),T[d]=w}if(t===2){W=new Map;for(let[d,_,b,w]of $c.rules)if(!(d==="Living"&&_==="cream"&&w==="shoreWater"))for(let z of b.split("|"))W.set(d+"|"+_+"|"+z,w)}}
// Palm Bay. Matte textiles use reference colours in sRGB. Texture-backed finishes
// are tinted separately so the original grain and bump maps survive in GLB.
if (t===3 || h==="bayWater") {
  P("bayWater",0xA7B9BB,.9,0,"linen",.52,.0009);
}
if (t===3) {
  P("baySand",0xECE3D2,.55);
  P("bayBeach",0xF9F4EE,.48,0,"wash",1.9,.0003);
  P("bayDune",0xDACBB4,.91,0,"linen",.59,.001);
  P("bayFlax",0xECE3D2,.91,0,"linen",.59,.001);
  P("bayIvory",0xF9F4EE,.91,0,"wool",.84,.001);
  P("bayOlive",0x5D6951,.84,0,"wool",.36,.001);
  P("bayEdge",0x84917D,.84,0,"wool",.48);
  P("bayMist",0xA7B9BB,.48);
  P("bayConcrete",0xCAC8C1,.81,0,"plaster",1.36,.00076);
  P("bayGraphite",0x3B4346,.49,.36);
  P("bayWalnut",0xE4D9D4,.46,0,"walnut",1.8,.00037);
  P("bayPot",0xD8D3C9,.87,0,"plaster",.44,.00048);
  P("baySoil",0x44372F,.94);
  P("bayStem",0x788450,.76);
  for(const [key,color] of [["bayLeaf",0x5D6951],["bayLightLeaf",0x84916F],["bayShadowLeaf",0x3F4C45]]){
    const mat=P(key,color,.62);
    mat.side=Kt;
    mat.emissive.copy(mat.color);
    mat.emissiveIntensity=.11;
  }
  W=new Map;
  const tint=(room,base,parts,finish)=>{
    for(const item of parts.split("|")) W.set(room+"|"+base+"|"+item,finish);
  };
  tint("Shell","plaster","wall|sill|lintel|partition|Header","bayWall");
  P("bayWall",0xF7F0E4,.84,0,"plaster",1.9,.00035);
  tint("Shell","wash","Stone|Balcony","bayBeach");
  tint("Shell","flax","Double pleat drape","bayDune");
  tint("Shell","stone","Sill","bayBeach");
  tint("Shell","aged","Lever|Entrance grip","bayGraphite");
  tint("Kitchen","nacre","Drawer fascia|Dishwasher|Laundry front|Sill scribe|Removable service panel|Waste front|Under sink|Pull-out","bayMist");
  tint("Kitchen","ivory","Corner apron|Return filler|Radiator scribe","bayMist");
  tint("Kitchen","nacre","Fridge front|Top cab front|Insulated front|Pearl end panel|Spice pull","baySand");
  tint("Kitchen","stone","Marble • continuous round edge|Countertop|Stone bend|Stone return","bayBeach");
  tint("Kitchen","stone","Backsplash|Corner splash|Veined return","bayConcrete");
  tint("Kitchen","flax","Wraparound linen back|Rounded back return|End cap|Back cap|Seat piping|Crescent back|Welt|Seat","bayWater");
  tint("Kitchen","cream","Oyster cushion|Padded welt","bayWater");
  tint("Kitchen","cream","Roman shade|Pleat","bayDune");
  tint("Kitchen","cream","Unbleached linen","bayFlax");
  tint("Kitchen","rust","Folded mother of pearl","baySand");
  tint("Kitchen","nacre","Folded mother of pearl","bayMist");
  tint("Kitchen","moss","Leaf|Branch","bayOlive");
  tint("Kitchen","aged","Tap base|Lever|Tap|Short return|Weighted sole","bayGraphite");
  tint("Kitchen","nickel","Hardware|Edge reveal|Handle","bayGraphite");
  tint("Kitchen","walnut","Reeded trumpet plinth|Solid mounting cap|Turned ash leg|Curbed ash frame","bayWalnut");
  tint("Living","flax","Stitch|Woven border|Washable pad|Step cover","bayEdge");
  tint("Living","flax","Linen pillow|Slipcover cord|Cashmere throw|Overlocked hem|Tassel|Sisal","bayDune");
  tint("Living","rust","Cushion","bayOlive");
  tint("Living","rug","Rug","bayIvory");
  tint("Living","rugEdge","Tufted contour","bayDune");
  tint("Living","taupe","Fluted rail","bayDune");
  tint("Living","aged","Fingerpull","bayGraphite");
  tint("Living","moss","Branch|Leaf","bayOlive");
  tint("Suite","flax","Frame|Bed seam|Upholstered headboard|Headboard seam","bayDune");
  tint("Suite","flax","Throw|Knotted fringe|Fringe knot|Tone-on-tone border","bayWater");
  tint("Suite","cream","Cushion|Slipcover cord","bayOlive");
  tint("Suite","cream","Tone-on-tone border","bayEdge");
  tint("Suite","ivory","Pearl lacquer","baySand");
  tint("Suite","flax","Seasonal storage|Linen box|Seasonal box","bayFlax");
  tint("Suite","rust","Leather flap|Hand-stitched bag","bayOlive");
  tint("Loggia","cream","Bench cushion","bayWater");
  tint("Loggia","flax","Pillow","bayFlax");
  tint("Loggia","rust","Pillow","bayOlive");
  tint("Loggia","aged","Tea pedestal|Sconce","bayGraphite");
  tint("Bath","flax","Hand towel|Towel|Double hem|Turned edge|Jacquard edge","bayWater");
  tint("Bath","aged","Mixer|Rosette|Thermostat","bayGraphite");
  tint("Entrance","flax","Welcome mat","bayDune");
  tint("Interior doors","flax","Welcome mat","bayDune");
  if(!p || p==="bayCrete") {
    // The live selector still controls the concrete panel and bathroom stone.
    T.patagonia.color.set(0xCAC8C1);
    T.patagonia.roughness=.8;
  }
  if(!u||u==="bayWood"){
    tint("Kitchen",A,"Door|Wall unit|Corner upper|Corner face|Kitchen filler|Tea cabinet|Blind side return|Service cover|Internal shelf|Wall end|Hinge door","baySand");
    tint("Kitchen",A,"Board|Makeup drawer|Writing desk apron|Table|Art frame","bayWalnut");
    tint("Living",A,"Floating cabinet|Battens|Pedestal","bayWalnut");
    tint("Shell",A,"Loggia fluting","bayWalnut");
    tint("Entrance",A,"Key shelf|Boot shelf","bayWalnut");
    tint("Suite",A,"Nightstand","bayWalnut");
    tint("Bath",A,"Basin drawer|Concealed tank","bayWalnut");
  }
}

if(t===3||h==="bayWater"){for(const mat of Object.values(T)) if(mat.name.startsWith("bay")&&["linen","wool"].includes(mat.userData.tex))mat.userData.originalMaterial="flax";}
function plantBayPalm(x,z,y,height,spread,seed=1){
  // Input dimensions in plan millimetres. The local Y axis is up.
  const H=height*.001, R=spread*.0005, radius=Math.min(.125*H,.38*R), rim=.22*H;
  const parts=new Map(), up=new q(0,1,0);
  let state=(seed>>>0)||1;
  const rnd=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
  function batch(mat){
    if(!parts.has(mat)) parts.set(mat,{pos:[],idx:[]});
    return parts.get(mat);
  }
  function point(b,v){return b.pos.push(v.x,v.y,v.z)/3-1}
  function ring(b,prev,center,u,v,r,n){
    const row=[];
    if(!r) row.push(point(b,center));
    else for(let k=0;k<n;k++){
      const angle=k*2*Math.PI/n;
      row.push(point(b,center.clone().addScaledVector(u,r*Math.cos(angle)).addScaledVector(v,r*Math.sin(angle))));
    }
    if(prev)for(let k=0;k<n;k++){
      const next=(k+1)%n, p=prev[k]??prev[0], s=row[next]??row[0];
      if(row.length>1)b.idx.push(p,row[k],s);
      if(prev.length>1)b.idx.push(p,s,prev[next]);
    }
    return row;
  }
  // A slightly tapered cast pot, with a recessed foot, a rolled rim and a hollow interior.
  function revolve(mat,profile){
    const b=batch(mat), u=new q(1,0,0), v=new q(0,0,1);
    let prev;
    for(const [r,h] of profile)prev=ring(b,prev,new q(0,h*rim,0),u,v,r*radius,28);
  }
  revolve('bayPot',[[0,0],[.72,0],[.73,.027],[.82,.03],[.86,.065],[.997,.95],[1,.989],[.98,1],[.90,1],[.885,.98],[.76,.12],[0,.12]]);
  revolve('baySoil',[[.887,.895],[0,.909]]);
  const stems=batch('bayStem'), spin=rnd()*2*Math.PI;
  // Mature, intermediate and young fronds form successively higher arches.
  for(let k=0;k<11;k++){
    const a=spin+2.39996323*k+.24*(rnd()-.5), dir=new q(Math.cos(a),0,Math.sin(a)), side=new q(-dir.z,0,dir.x);
    const age=k/10, start=dir.clone().multiplyScalar(radius*(.1+.35*(1-age))).addScaledVector(side,radius*(rnd()-.5)*.34);
    const reach=R*(.79-.59*age*age+.08*rnd()), sway=R*(rnd()-.5)*.23;
    const endH=.362+.531*age+.06*rnd(), bow=.259-.212*age+.02*rnd();
    const nodes=[];
    for(let m=0;m<=10;m++){
      const t=m/10;
      nodes.push(start.clone().lerp(new q(),t).addScaledVector(dir,reach*t*(.16+.84*t))
        .addScaledVector(side,sway*t*t).addScaledVector(up,H*(.193+(endH-.193)*t+4*bow*t*(1-t))));
    }
    let prev;
    for(let m=0;m<nodes.length;m++){
      const tangent=nodes[Math.min(m+1,10)].clone().sub(nodes[Math.max(m-1,0)]).normalize();
      prev=ring(stems,prev,nodes[m],side,side.clone().cross(tangent).normalize(),H*(.0049-.00040*m),4);
    }
    // Each pointed, folded leaflet grows from the actual piecewise-linear midrib.
    const count=k<7?9:8;
    for(let n=0;n<=count;n++)for(const sign of n===count?[0]:[-1,1]){
      const f=n/count, along=sign?(.36+.61*f+.024*rnd()+.016*sign):1;
      const index=Math.min(9,Math.floor(10*along));
      const root=nodes[index].clone().lerp(nodes[index+1],10*along-index);
      const tangent=nodes[index+1].clone().sub(nodes[index]).normalize();
      const normal=side.clone().cross(tangent).normalize();
      const s=sign*(.88-.44*f+.04*rnd()), c=Math.sqrt(1-s*s);
      const blade=tangent.clone().multiplyScalar(c).addScaledVector(side,s);
      const across=side.clone().multiplyScalar(c).addScaledVector(tangent,-s)
        .addScaledVector(normal,sign*(rnd()-.25)*.56).normalize();
      const size=sign?(.69+.36*Math.sin(Math.PI*f)-.20*f):.41;
      const length=size*(.34+.08*rnd())*R, width=R*(.026+.012*rnd())*(.75+.25*size);
      const weight=.35+.31*rnd()-.21*age, bend=.24+.22*rnd();
      const tone=.42*age+.27*f+.77*rnd();
      const b=batch(tone<.46?'bayShadowLeaf':tone>1.03?'bayLightLeaf':'bayLeaf');
      const first=point(b,root);
      for(const [t,w] of [[.25,.82],[.56,1],[.815,.59],[1,0]]){
        const mid=root.clone().addScaledVector(blade,t*length).addScaledVector(normal,bend*t*(1-t)*length)
          .addScaledVector(up,-weight*t*t*t*length).addScaledVector(side,sign*t*t*length*.085);
        if(!w){point(b,mid);continue}
        point(b,mid.clone().addScaledVector(across,-w*width));
        point(b,mid.clone().addScaledVector(normal,.32*w*width));
        point(b,mid.clone().addScaledVector(across,w*width));
      }
      b.idx.push(first,first+1,first+2,first,first+2,first+3);
      for(const i of [first+1,first+2,first+4,first+5]) b.idx.push(i,i+3,i+4,i,i+4,i+1);
      b.idx.push(first+7,first+10,first+8,first+8,first+10,first+9);
    }
  }
  let maxH=0,maxR=0;
  for(const [mat,{pos}] of parts)if(mat!=='bayPot'&&mat!=='baySoil')
    for(let i=0;i<pos.length;i+=3){maxR=Math.max(maxR,Math.hypot(pos[i],pos[i+2]));maxH=Math.max(maxH,pos[i+1])}
  for(const [mat,{pos,idx}] of parts){
    if(mat!=='bayPot'&&mat!=='baySoil')for(let i=0;i<pos.length;i+=3){
      pos[i]*=R/maxR;pos[i+2]*=R/maxR;
      pos[i+1]=.193*H+(pos[i+1]-.193*H)*(H-.193*H)/(maxH-.193*H);
    }
    const mesh=new Yt;
    mesh.setAttribute('position',new At(pos,3));
    mesh.setIndex(idx);
    mesh.computeVertexNormals();
    j(mesh,x,z,y,mat,'Kentia '+mat.slice(3));
  }
}

let J="Shell",Z=new Map;function j(g,d,_,b,w,z,O=0){if(W){let S=J+"|"+w+"|",D=W.get(S+z)||W.get(S+"*");D&&(T[w].side===Kt&&(T[D].side=Kt),w=D)}let V=T[w];if(!V)throw Error("material "+w);if(V.userData.tex&&!g.userData.mapped){let S=g.attributes.position,D=g.attributes.normal,C=g.attributes.uv,N=V.userData.span;C||(C=new Lt(new Float32Array(S.count*2),2),g.setAttribute("uv",C));for(let G=0;G<S.count;G++){let Y=xi(D.getX(G)),ee=xi(D.getY(G)),fe=xi(D.getZ(G)),Pe=S.getX(G)+d*.001,ve=S.getY(G)+b*.001,be=S.getZ(G)+_*.001;C.setXY(G,(Y>fe&&Y>ee?be:Pe)/N,(ee>fe&&ee>Y?-be:ve)/N)}g.userData.mapped=!0}let E=new xt(g,V);return E.position.copy(vr(d,_,b)),E.rotation.y=O,E.name=J+" | "+z,E.castShadow=!V.transparent&&w!=="led"&&w!=="sky",E.receiveShadow=w!=="sky",i.add(E),E}function se(g,d,_,b,w,z,O,V,E=0,S=0){let D=[w,z,O,E].join(),C=Z.get(D);return C||(C=E?new yr(w*.001,O*.001,z*.001,E>15&&!f?3:1,E*.001):new Un(w*.001,O*.001,z*.001),T[V]?.userData.tex||Z.set(D,C)),j(T[V]?.userData.tex&&Z.has(D)?C.clone():C,d+w/2,_+z/2,b+O/2,V,g,S)}function ne(g,d,_,b,w,z,O,V=w,E=32){return j(new Yr(V/1e3,w/1e3,z/1e3,E),d,_,b+z/2,O,g)}function $(g,d,_,b,w,z){let O=new qr(w.map(([V,E])=>new Fe(V*.001,E*.001)),l?108:56);return j(O,d,_,b,z,g)}function X(g,d,_,b,w=!0){let z=new ui(d.map(V=>vr(...V))),O=new _s(z,w?Math.max(_>=8?l?58:36:16,d.length*2):d.length-1,_*.001,_>=8?l?20:12:8,!1);return j(O,0,0,0,b,g)}function de(g,d,_,b,w,z,O,V){let E=new Kr(.5,l?w>80?40:18:w>80?24:10,l?w>80?28:14:w>80?15:7);return E.scale(w/1e3,O/1e3,z/1e3),j(E,d,_,b,V,g)}function we(g,d,_,b,w,z,O,V,E,S){let D=Math.min(w,z)>O,C=w>z&&!D,N=D?z:C?w:z,G=D?w:O,Y=D?O:C?z:w,ee=(d+2*_)*.035,fe=l?71:f?19:33,Pe=[],ve=[],be=[];function Le(nt,pt,zt){let U=1-nt*nt,te=1-pt*pt,ae=Math.max(0,U*te),ue=ae**.41,ie=nt*N*.5*(.959+.052*pt*pt+.009*ge(4*pt+ee)),ye=pt*G*.5*(.966+.061*nt*nt+.008*ge(7*nt+ee)),De=nt+.09*ge(pt*4+ee)+.14*pt,Be=pt+.15*nt-.05*Se(4*nt),Oe=(Bt,Ft)=>Math.exp(-Math.pow(ge(8*Bt+ee+Ft)/.25,2)),et=mn(-te*4)*(.42*Oe(De,pt)+.21*Oe(De*1.7,1.27*pt))+mn(-U*4.7)*(.41*Oe(Be,nt)+.27*Oe(Be*1.92,2*nt)),Ze=mn(-Math.pow(ae/.035,2)),We=mn(-Math.pow((ae-.083)/.036,2)),ot=Y*.5*(.029+1.076*ue*(1-et)+.032*Ze-.036*We);ot+=ue*(2.8*Se(nt*6+5*pt+ee)+2.5*ge(pt*7-nt*4));let ft=zt*ot+3.7*ge(pt*7+ee)*Se(nt*5)+2*nt*pt;return ie+=1.9*Se(7*pt+ee)+1.3*ge(16*pt+ee),ye+=1.5*Se(7*nt+ee)+.9*ge(23*nt+ee),D?[ye,ft,ie]:C?[ie,ye,ft]:[ft,ye,ie]}for(let nt of[-1,1])for(let pt=0;pt<=fe;pt++)for(let zt=0;zt<=fe;zt++){let U=ge(Ce*(pt/fe-.5)),te=ge(Ce*(zt/fe-.5)),ae=Pe.length/3;Pe.push(...Le(U,te,nt).map(ie=>ie/1e3));let ue=T[V].userData.span*1e3;if(ve.push((U*N*.5+d)/ue,(te*G*.5+b)/ue),pt*zt){let ie=ae-fe-1,ye=[ie-1,ie,ae,ie-1,ae,ae-1];be.push(...(D||C?nt<0:nt>0)?ye.reverse():ye)}}let Je=(fe+1)**2;function St(nt,pt){let zt=[nt,pt,pt+Je,nt,pt+Je,nt+Je];be.push(...D||C?zt:zt.reverse())}for(let nt=0;nt<fe;nt++)St(nt,nt+1),St(Je-fe+nt,Je-fe+nt-1),St((nt+1)*(fe+1),nt*(fe+1)),St(nt*(fe+1)+fe,(nt+1)*(fe+1)+fe);let it=new Yt;it.setAttribute("position",new At(Pe,3)),it.setAttribute("uv",new At(ve,2)),it.setIndex(be),it.computeVertexNormals(),it.userData.mapped=!0,T[V].side=Kt;let kt=j(it,d,_,b,V,g,S);if(kt.rotation.z=E,!f&&w>175&&z>132){let nt=[];for(let zt=0;zt<4;zt++)for(let U=0;U<35;U++){let te=2*U/35-1,ae=Le(...[[te,-1],[1,te],[-te,1],[-1,-te]][zt],0);nt.push([ae[0],ae[2],ae[1]])}nt.push(nt[0]);let pt=X("Slipcover cord",nt,1.81,V,!1);pt.position.copy(kt.position),pt.rotation.copy(kt.rotation)}return kt}function Ie(g,d,_,b){let w=l?31:f?8:15,z=new Un(g,d,_,w,w,w),O=z.attributes.position,V=new q,E=new q,S=new q(-g*.5+b,-d*.5+b,-_*.5+b),D=S.clone().negate();for(let C=0;C<O.count;C++){V.fromBufferAttribute(O,C);let N=(G,Y)=>ge(G*Ce/Y)*Y*.5;V.set(N(V.x,g),N(V.y,d),N(V.z,_)),E.copy(V).clamp(S,D),V.sub(E).normalize().multiplyScalar(b).add(E),O.setXYZ(C,V.x,V.y,V.z)}return z.computeVertexNormals(),z}function Ee(g,d,_,b,w,z,O,V,E,S=0,D=0){if(/Pillow|Cushion|pillow/.test(g))return we(g,d,_,b,w,z,O,V,S,D);let C=Ie(w/1e3,O/1e3,z/1e3,Math.min(E,w*.48,O*.48,z*.48)/1e3),N=C.attributes.position;for(let Y=0;Y<N.count;Y++){let ee=N.getX(Y)*2e3/w,fe=N.getY(Y)*2e3/O,Pe=N.getZ(Y)*2e3/z,ve=1+.082*(1-ee*ee)*(1-Pe*Pe),Le=.0055*(ge(23*Pe+3*fe+2*ee)*mn(-12*(1-xi(fe)))+Se(27*ee+4*Pe)*mn(-14*(1-xi(Pe))))+.002*ge(Pe*6+2*fe);N.setXYZ(Y,N.getX(Y)*(1+.052*(1-fe*fe)*(1-Pe*Pe)+Le),N.getY(Y)*(ve+Le),N.getZ(Y)*(1+.02*(1-ee*ee)*(1-fe*fe)))}C.computeVertexNormals();let G=j(C,d,_,b,V,g,D);return G.rotation.z=S,G}function Qe(g,d,_,b,w,z,O,V){let E=[];for(let S=0;S<4;S++)for(let D=0;D<=7;D++){let C=S*Ce/2+D*Ce/14;E.push([d+(S==0||S==3?1:-1)*(w*.5-O)+O*Se(C),_+(S<2?1:-1)*(z*.5-O)+O*ge(C),b])}E.push(E[0]),X(g,E,2.3,V)}function le(g,d,_,b,w){let z=[],O=[],V=[],E={"Cashmere throw":[.358,.897],"Double pleat drape":[.875,2.66],Towel:[.313,.55],Duvet:[1.788,2.174],Throw:[.642,2.203]}[g];for(let D=0;D<=d;D++)for(let C=0;C<=_;C++){let N=b(D/d,C/_);if(z.push(...vr(...N).toArray()),E&&V.push(E[0]*(D/d)/T[w].userData.span,E[1]*(1-C/_)/T[w].userData.span),D*C){let G=D*(_+1)+C;O.push(G-_-2,G-1,G,G-_-2,G,G-_-1)}}let S=new Yt;return S.setAttribute("position",new At(z,3)),S.setIndex(O),S.computeVertexNormals(),E&&(S.userData.mapped=!0,S.setAttribute("uv",new At(V,2))),T[w].side=Kt,j(S,0,0,0,w,g)}function re(g,d,_){le("Double pleat drape",120,24,(b,w)=>{let z=b*2*Ce*Math.round(_/115)+.3*ge(9*b+2*w);return[g+b*_+14*w*w*ge(10*b+3*w),d+ge(z)*(36+w*20)+ge(2*z)*12,2660*(1-w)+12+w*w*9*Se(z)]},"flax")}function pe(g,d,_,b,w,z){let O=R()*.24-.12;se("Pages",g,d,_+2,b,w,24,"paper",2,O);for(let V of[0,26])se("Binding",g-2,d-3,_+V,b+5,w+6,3,z,1,O);if(z==="ivory"||z==="umber"&&_===460){let V=(S,D)=>[g+b/2+S*Se(O)+D*ge(O),d+w/2-S*ge(O)+D*Se(O),_+29.19],E=Math.min(b,w)/160;for(let S of[27,33,39]){let D=[V(-S*E,28*E)];for(let C=0;C<=24;C++){let N=Ce*C/24;D.push(V(-S*E*Se(N),(-3-S*ge(N))*E))}D.push(V(S*E,28*E)),X("Foil stamp",D,.63,"aged",!1)}for(let S=0;S<2;S++)X("Engraved rule",[V(-39*E,(28+4*S)*E),V(39*E,(28+4*S)*E)],.54,"nickel",!1)}}function Me(g,d,_,b=1){$("Hand-thrown vase",g,d,_,[[0,0],[62,0],[81,36],[86,94],[81,152],[55,180],[39,197],[38,237],[32,237],[32,208],[44,183],[0,117]].map(w=>w.map(z=>z*b)),"umber");for(let w=0;w<5;w++){let z=360+R()*240,O=R()*210-105,V=R()*210-105;X("Branch",[[g,d,_+190*b],[g+O*.37,d+V*.37,_+b*z*.76],[g+O,d+V,_+b*z]],2,"moss");for(let E=0;E<5;E++){let S=.48+.12*E,D=de("Leaf",g+O*S,d+V*S,_+b*z*(.61+S*.39),50*b,17,7,"moss");D.rotation.z=R()*1.7,D.rotation.y=R()*Ce}}}function ze(g,d,_,b,w,z,O=0){$("Ceramic bottle",g,d,_,[[0,0],[.82,0],[.92,.006],[.975,.017],[1,.034],[1,.835],[.987,.878],[.91,.921],[.68,.955],[.48,.965],[.444,.979],[.444,1],[0,1]].map(([S,D])=>[S*b,D*w]),z),ne("Turn collar",g,d,_+w-2,b*.5,5,"nickel",b*.5,40),ne("Cap",g,d,_+w+3,b*.55,27,"aged",b*.55,40);for(let S of[6,24,26])ne("Cap seam",g,d,_+w+S,b*.56,.9,"nickel",b*.56,40);for(let[S,D,C]of[[.17,.516,O?"taupe":"flax"],[.193,.009,"nickel"],[.652,.007,"aged"]])le("Debossed label",44,2,(N,G)=>[g+(b+.36+(C==="nickel"||C==="aged"?.21:0))*Se(N*4.66-2.33),d+(b+.36+(C==="nickel"||C==="aged"?.21:0))*ge(N*4.66-2.33),_+(S+G*D)*w],C);let E=de("Metallic seal",g+b+.88,d,_+w*.49,1.5,b*.43,b*.43,"aged");for(let S=0;S<4;S++){let D=S===0?.49:S===3?.32:.53;le("Embossing",10,1,(C,N)=>[g+(b+.79)*Se((C-.5)*D),d+(b+.79)*ge((C-.5)*D),_+w*.376-3*S+N*(S===0?1.75:.85)],S===0?"nickel":"umber")}}function Ge(g,d,_,b=!0){if($("Ceramic espresso",g,d,_,[[0,1],[18,1],[23,0],[27,0],[29,1],[30,3],[30,5],[32,6],[34,11],[35,15],[41,63],[42,73],[42,76],[41,77.6],[39.9,78.2],[38.5,78.1],[37.7,77.1],[37.4,74],[36.2,63],[30.1,22],[28.7,16],[25,12],[20,11],[0,11]],"porcelain"),X("Handle",[[g+38,d,_+64],[g+54,d,_+64],[g+65,d,_+58],[g+68,d,_+47],[g+63,d,_+32],[g+51,d,_+23],[g+33,d,_+19]],5.1,"porcelain"),b){$("Coffee",g,d,_+62,[[0,0],[36.3,0],[36.6,2.1],[36,2.4],[34,1.4],[23,1.25],[0,1.25]],"coffee"),le("Crema",l?112:55,4,(O,V)=>{let E=O*Ce*2,S=23.1+4.5*ge(3*E)+3*ge(7*E+d)+1.55*Se(17*E),D=S+(35.6-S)*V;return[g+D*Se(E),d+D*ge(E),_+63.46+.45*V**6+.08*Se(9*E+V)]},"crema");let z=[];for(let O=0;O<36;O++){let V=O*.158,E=28.9-O*.51;z.push([g+6+E*Se(V),d-2+E*ge(V),_+63.62+.21*Se(6*V)])}if(X("Foam trace",z,.61,"crema",!1),!f)for(let O=0;O<14;O++){let V=O*1.972,E=30+3.9*ge(O*5),S=.73+.52*Se(3.27*O);de("Bubble",g+E*Se(V),d+E*ge(V),_+63.73,S,S,.43,O%4?"foam":"coffee")}}}function $e(g,d,_=2698){ne("Recess",g,d,_-9,41,9,"aged"),ne("Reflector",g,d,_-11,32,4,"led")}function vt(g,d,_){ne("Ceiling rose",g,d,2674,44,26,"nickel"),ne("Cable",g,d,_+164,3,2510-_,"umber"),$("Spun nickel",g,d,_,[[0,0],[39,0],[43,2],[44,7],[44,162],[43,165],[34,167],[34,176],[23,181],[0,181]],"nickel");for(let b=0;b<4;b++)ne("Turned detail",g,d,_+133+b*6,44.3,1.8,"aged",44.2,48);ne("Diffuser",g,d,_-7,38,7,"led"),ne("Cord support",g,d,_+175,9,31,"aged");for(let b=0;b<22;b++){let w=Ce*b/11;ne("Knurling",g+43.97*Se(w),d+43.97*ge(w),_+9,.7,38,"aged",.7,6)}}let y=se,he=ne,Q=e.some(g=>g[0]==="return"),nn=e.find(g=>g[0]==="table"&&g[8]==="k"),mt=nn[1]+nn[3]/2,at=nn[2]+nn[4]/2;function qe(g,d,_,b){let w=i.children.length;b();let z=new q(0,1,0),O=vr(g,d,0),V=E=>{E.position.applyAxisAngle(z,_),E.rotateOnWorldAxis(z,_)};for(let E of i.children.slice(w)){let S=E.userData.joint;if(!S){V(E),E.position.add(O);continue}S.at=new q(...S.at).applyAxisAngle(z,_).add(O).toArray(),S.offset=new q(...S.offset).applyAxisAngle(z,_).toArray(),S.angles=new q(...S.angles).applyAxisAngle(z,_).toArray();for(let D of E.children)V(D);Is(E,c[S.key]?1:0)}}function Nt(g,d,_){let b=_/2;$("Weighted sole",g,d,0,[[0,0],[179,0],[189,3],[191,8],[191,14],[188,17],[0,17]],"aged");let w=[[0,198],[.008,206],[.024,208],[.05,206],[.15,183],[.32,151],[.55,126],[.68,119],[.8,124],[.9,137],[.96,153],[.996,157],[1,155]].map(([V,E])=>new q(V,E,0)),z=new ui(w,!1,"catmullrom",.42),O=Array.from({length:53},(V,E)=>z.getPoint(E/52));le("Reeded trumpet plinth",l?384:f?144:240,52,(V,E)=>{let S=V*2*Ce,D=O[Math.round(E*52)],C=Math.min(1,E*41,(1-E)*42),N=D.y-C*4.5*Math.pow(.5+.5*Se(48*S),1.6);return[g+N*Se(S),d+N*ge(S),15+685*D.x]},"walnut"),he("Solid mounting cap",g,d,696,157,7,"walnut"),$("Collar in satin steel",g,d,702,[[0,0],[150,0],[155,3],[155,7],[151,10],[0,10]],"nickel"),he("Subtop",g,d,712,222,7,"umber",224,96),$("Marble \u2022 continuous round edge",g,d,718,[[0,0],[b-28,0],[b-21,.6],[b-15,3],[b-8,7],[b-4,12],[b-1,17],[b,23],[b,27],[b-.7,29],[b-2,31],[b-5,32],[0,32]],"stone");for(let V of[-1,1]){let E=g+V*26,S=d+V*(b-167);if($("Ripple plate",E,S,750,[[0,1],[42,1],[45,0],[51,0],[54,2],[75,4],[96,10],[113,18],[114,20],[113,22],[110,22],[92,13],[74,8],[0,6]],"porcelain"),V<0)he("Short cup foot",E,S,756,28,2,"porcelain",29),Ge(E,S,758);else{let C=(N,G)=>[E+(N-.5)*(47+32*Math.abs(G-.57))+3*ge(5*G),S-65+129*G,769+2.6*ge(Ce*5*N+.37*G)+3*Se(2*Ce*G)];le("Hemmed linen",30,35,C,"flax");for(let N of[0,1])X("Edge stitch",Array.from({length:27},(G,Y)=>C(N,Y/26)),1,"flax");for(let N of[0,1])X("Rolled hem",Array.from({length:26},(G,Y)=>C(Y/25,N)),1.5,"flax");X("Napkin ring",Array.from({length:49},(N,G)=>[E+1+33*Se(G*Ce/24),S+3,769+10*ge(G*Ce/24)]),2.7,"nacre")}let D=E-144*V;y("Small spoon",D,S-55,751,8,102,3,"nickel",1.1),de("Satin spoon bowl",D+4,S-V*59,754,26,40,5,"nickel")}Me(g+195,d-9,750,.568),$("Demitasse",g-113,d+22,750,[[0,1],[28,0],[32,3],[35,74],[32,74],[29,6],[0,6]],"glass"),$("Water line",g-113,d+22,750,[[0,7],[28,7],[30,42],[29,43],[28,42],[0,41]],"water")}function Ke(g,d,_,b){let w=d+b/2>at?1:-1,z=g+_/2,O=d+b/2;me("dining",[0,w*(o===1?312:360),0],()=>{Ee("Oyster cushion",z,O,415,_,b,78,"cream",35),Qe("Seat piping",z,O,422,_-16,b-14,49,"flax");for(let E of[-1,1])for(let S of[-1,1])X("Turned ash leg",[[z+E*172,O+S*161,7],[z+E*152,O+S*138,237],[z+E*140,O+S*125,391]],14,"walnut"),he("Felt pad",z+E*172,O+S*161,0,12,7,"aged");function V(E,S,D=0){let C=2.59*(E-.5);return[z+(207+D)*ge(C),O+w*(54+(122+D)*Se(C)+16*S),572+201*S+21*Se(2*C)]}for(let E of[-13,13])le("Wraparound linen back",52,9,(S,D)=>V(S,D,E),"flax");for(let E of[0,1])le("Rounded back return",52,8,(S,D)=>{let C=V(S,E,-13*Se(Ce*D));return C[2]+=(E===1?1:-1)*13*ge(Ce*D),C},"flax"),X("Padded welt",Array.from({length:39},(S,D)=>V(D/38,E,13)),2,"cream",!1);for(let E of[0,1]){le("End cap",8,20,(C,N)=>{let G=V(E,N,-13*Se(Ce*C));return G[1]-=w*13*ge(Ce*C),G},"flax");for(let C of[0,1]){let N=V(E,C,0);de("Back cap",N[0],N[1],N[2],25,26,25,"flax")}let S=E===0?-1:1;X("Curbed ash frame",[[z+S*151,O+w*136,245],[z+S*153,O+w*157,411],[z+S*155,O+w*167,525],[z+S*154,O+w*157,639]],12,"walnut");let D=he("Domed fastener",z+S*155,O+w*168,613,6,9,"nickel");D.rotation.x=Ce/2}})}function H(g,d){he("Ceiling ferrule",g,d,2678,52,22,"nickel",49),he("Silk cord",g,d,1677,2.5,1001,"taupe"),he("Stem",g,d,1603,12,92,"nickel",9),$("Opal diffuser",g,d,1505,[[0,0],[35,1],[69,8],[100,18],[124,34],[139,48],[141,63],[135,73],[113,86],[61,91],[0,92]],"led"),$("Nacre shade",g,d,1505,[[23,82],[80,68],[149,53],[212,41],[231,43],[237,48],[237,54],[221,66],[183,82],[123,101],[74,110],[45,112],[34,116],[26,133],[18,139],[0,139],[0,83]],"nacre"),$("Edge reveal",g,d,1505,[[232,44],[236,46],[237,49],[237,51],[234,51],[232,44]],"nickel")}function L(){y("Blind corner toe",0,2448,0,521,682,99,"umber"),y("Sealed corner",0,2448,102,597,682,767,"ivory",3),y("Corner apron",600,2540,97,30,590,772,"ivory",3),y("Return filler",1082,2540,97,28,590,772,"ivory",3),y("Stone bend",0,2448,870,600,682,40,"stone",2),y("Stone return",600,2530,870,510,600,40,"stone",3),qe(631,3130,Ce/2,()=>{y("Return base",0,0,0,500,450,100,"umber"),_e("Dishwasher ends",0,0,102,499,450,768,"ivory"),Ve(0,450)}),!B&&(y("Corner splash",0,2448,910,21,661,607,"stone"),y("Veined return",0,3109,910,1108,21,607,"stone"),y("Corner upper",0,2449,1517,321,680,1150,A,3),y("Corner face",321,2810,1517,318,320,1150,A,3),y("Kitchen filler",1050,2810,1517,59,320,1150,A,3),qe(640,3130,Ce/2,()=>{_e("Tea cabinet",0,0,1517,292,409,1150,A);for(let g of[1804,2089,2374]){y("Glass shelf",18,17,g,271,375,12,"glass",3);for(let d=0;d<3;d++)Ge(115,84+121*d,g+12,!1)}for(let g=0;g<2;g++)$("Tea tin",147,111+171*g,1534,[[0,0],[54,0],[57,4],[57,137],[55,144],[0,144]],"ivory");xe("dry",[312,15,0],[0,1.475,0],()=>{y("Tea door",300,2,1519,20,405,1145,A,4),y("Underpull",320,274,1521,4,112,10,"nickel",2)})}),y("Return strip",340,2820,1508,751,23,9,"led",2),$("Pour over",806,2849,910,[[0,0],[73,1],[82,16],[82,104],[65,143],[49,165],[34,178],[0,179]],"porcelain"),he("Tea lid",806,2849,1087,32,8,"nickel"),he("Grip",806,2849,1095,13,15,"walnut"),X("Tea handle",[[876,2849,948],[926,2849,938],[964,2849,1010],[931,2849,1057],[867,2849,1037]],9,"walnut"),X("Tea spout",[[739,2849,955],[702,2849,970],[669,2849,1023],[632,2849,1047]],14,"porcelain"))}function ce(g,d,_,b,w){let z=i.children.length;w();let O=i.children.slice(z),V=new yn;V.name=J+" | hinge \xB7 "+g;let E=vr(...d);V.position.copy(E),V.userData.joint={key:g,at:E.toArray(),offset:vr(..._).toArray(),angles:b};for(let S of O)S.position.sub(E),V.add(S);return i.add(V),Is(V,+!!c[g]),V}function me(g,d,_){return ce(g,[0,0,0],d,[0,0,0],_)}function xe(g,d,_,b){return ce(g,d,[0,0,0],_,b)}function _e(g,d,_,b,w,z,O,V,E=2){for(let S of[_,_+z-16])y(g,d,S,b,w,16,O,V,E);for(let S of[b,b+O-16])y(g,d,_+16,S,w,z-32,16,V,E);y(g,d,_+16,b+16,16,z-32,O-32,V,E)}function Xe(g,d,_,b,w){let z=104+b*253;me(g,[w,0,0],()=>{y("Drawer fascia",556,d,z,34,_-4,244,"nacre",4),y("Edge pull",584,d+65,z+229,15,_-130,12,"nickel",4),y("Drawer liner",61,d+27,z+26,495,_-56,15,A,3);for(let O of[24,_-47])y("Birch side",61,d+O,z+32,495,18,118,A,2),y("Runner",61,d+O-3,z+24,495,24,14,"steel",3);if(y("Rear",61,d+31,z+32,18,_-62,118,A,3),b==2){let O=(_-104)/5;for(let V=0;V<6;V++)y("Organiser",94,d+50+V*O,z+42,454,7,47,"taupe",2);for(let V=0;V<5;V++)for(let E=0;E<2;E++){let S=d+50+(V+.32+E*.37)*O,D=[96,141,117,147,107][V],C=442-E*12-(V===4?28:0);for(let N=0;N<(V===4?1:2);N++){let G=z+43+N*5,Y=N*7,ee=N*1.6;if(y("Cutlery",C-D+Y,S-4+ee,G,D+1,8,3.5,"steel",1.5),y("Rounded heel",C-D+Y-2,S-6+ee,G-1,39,12,4.7,"steel",2),V<2){let fe=V===0?22:28,Pe=V===0?10.9:12.9;le("Spoon bowl",l?32:15,8,(ve,be)=>{let Le=2*Ce*ve,Je=.018+be*.982;return[C+Y+fe-3+fe*Je*Se(Le),S+ee+Pe*Je*ge(Le)*(1+.12*Se(Le)),G-.32+5.5*Je*Je+2*Se(Le)]},"steel")}else if(V<4){y("Fork neck",C-3+Y,S-10+ee,G,17,20,3,"steel",1);for(let fe=0;fe<4;fe++)X("Tine",[[C+10+Y,S-9+fe*6+ee,G+1.5],[C+30+Y,S-9+fe*6+ee,G+1.2],[C+51+Y,S-8.4+fe*5.6+ee,G+5.4]],1.17,"steel")}else y("Knife bolster",C-52,S-5,G-1,58,12,7,"aged",2),y("Blade",C,S-6,G+.4,111,13,2.7,"steel",1),y("Knife spine",C-1,S-6,G+2,107,3,1.5,"steel",.6)}}}else if(b==1)for(let O=0;O<2;O++)for(let V=0;V<4;V++){let E=407,S=d+_*(O?.708:.292);$("Stacked bowl",E,S,z+41+15*V,[[0,0],[35,0],[64,21],[83,59],[78,59],[59,24],[33,6],[0,6]].map(([D,C])=>[D*(_<350?.715:1),C]),"porcelain")}else for(let O=0;O<6;O++)$("Dinner plate",340,d+_/2,z+42+11*O,[[0,0],[77,0],[119,17],[119,21],[77,4],[0,4]],"porcelain")})}function Ne(g,d,_,b){let w=g+_-44;B&&y("Cooling top",g+1,d,1300,_-1,b,24,A,4);for(let E of[d,d+b-18])y("Freezer case",g+44,E,61,_-45,17,657,"taupe",4);for(let E of[61,696])y("Freezer sill",g+44,d+18,E,_-45,b-37,17,"taupe",3);y("Freezer case",g+_-29,d+18,78,28,b-37,616,"taupe"),y("Kickplate",g+74,d,1,_-74,b-6,61,"umber",2),y("Freezer scribe",g+2,d,65,36,55,648,A,4);let z=xe("freezer",[g+21,d+b-7,66],[0,Q?1.571:1.76,0],()=>{y("Insulated front",g+1,d+60,65,40,b-65,648,"nacre",5),y("Freezer seal",g+41,d+62,83,26,b-94,602,"porcelain",5)});z.userData.joint.interval=[0,.57];let O=me("freezer",[-428,0,0],()=>{for(let E=0;E<2;E++){let S=101+305*E;y("Freezer bottom",g+82,d+111,S,498,b-171,23,"porcelain",4),y("Rear",g+564,d+111,S+23,15,b-171,205,"glass",5);for(let D of[d+111,d+b-78])y("Transparent freezer bin",g+82,D,S+21,488,14,205,"glass",2),y("Freezer trim",g+82,D,S+225,490,14,12,"ivory",2),y("Pull-out hardware",g+81,D,S+30,488,16,22,"steel",3);for(let D=0;D<3;D++){let C=g+99+D%2*24,N=d+128+D*137;y("Freezer insert",C,N,S+23,216,121,79,E?"flax":"moss",13),y("Container lid",C-2,N-3,S+99,220,127,17,"ivory",6)}}});if(O.userData.joint.interval=[.6,1],!B){for(let E of[d,d+b-20])y("Cap return",g+45,E,2112,_-50,18,538,A,3);for(let E of[2112,2374,2629])y("Cap shelf",g+45,d+18,E,_-50,b-38,20,A,3);y("Cap back",g+_-26,d+18,2132,17,b-38,494,"taupe",4);for(let E=0;E<2;E++)y("Spare goods",g+116,d+74,2132+E*262,294,429,188,"flax",9),y("Label holder",g+111,d+218,2194+E*262,5,123,45,"nickel",4),y("Label",g+110,d+223,2199+E*262,2,113,35,"paper");y("Cap scribe",g+2,d,2116,36,55,530,A,4),xe("aboveFridge",[g+18,d+b-14,2116],[0,1.64,0],()=>{y("Top cab front",g+1,d+60,2116,40,b-64,530,"nacre",4),y("Recessed pull",g-1,d+93,2121,6,193,12,"aged",2)})}for(let E of[d,d+b-30])y("Insulated wall",g+42,E,720,_-42,30,B?580:1390,"ivory",4);if(y("Refrigerator back",w,d+30,720,44,b-60,B?580:1390,"porcelain",4),!B){y("Upper seal",g+42,d,2056,_-42,b,54,"ivory",3),y("Cool light",w-36,d+45,2035,27,b-90,18,"led",6),y("LED",w-22,d+37,1064,17,12,913,"led");for(let E=0;E<5;E++){let S=841+E*228;if(y("Glass shelf",g+147,d+32,S,w-g-146,b-64,9,"glass",3),y("Shelf edge",g+144,d+32,S-6,13,b-64,18,"steel",4),E<2){let D=me("fridge",[-575,0,0],()=>{y("Frosted bottom",g+161,d+76,S+15,392,b-136,6,"glass",3),y("Front",g+159,d+76,S+20,7,b-136,159,"glass",3),y("Back",g+548,d+76,S+20,7,b-136,159,"glass",3);for(let C of[81,b-71])y("Frosted side",g+166,d+C,S+19,382,6,160,"glass",3),y("Edge",g+162,d+C-1,S+177,392,8,8,"porcelain",3);y("Handle",g+141,d+118,S+166,21,b-236,15,"ivory",4),y("Label",g+155,d+100,S+53,4,86,37,"flax",2),y("Seal",g+153,d+115,S+68,2,54,4,"taupe");for(let C=0;C<(E?6:4);C++){let N=g+238+94*(C%3),G=d+156+135*Math.floor(C/3)+10*Se(C);if(E)de("Fruit",N,G,S+57,67+4*Se(C),69,72,C%2?"moss":"rust"),X("Stem",[[N,G,S+84],[N+2,G,S+92],[N+5,G+2,S+97]],1.6,"umber");else{let Y=g+258+21*(C%2),ee=d+149+C*103,fe=["paper","taupe","ivory","flax"][C];y("Wrapped portion",Y,ee-38,S+21,196,84,43,fe,9),y("Paper belly band",Y+84,ee-40,S+23,57,88,42,C%2?"moss":"umber",7)}}});D.userData.joint.interval=[.61,1]}else if(E==2){$("Dish",g+341,d+183,S+9,[[0,0],[55,0],[116,49],[122,78],[116,78],[63,11],[0,11]],"porcelain");for(let D=0;D<5;D++){let C=g+340+61*Se(D*1.257),N=d+181+61*ge(D*1.257);$("Pear",C,N,S+49,[[0,2],[12,0],[23,4],[31,15],[33,29],[29,43],[22,56],[14,73],[9,77],[0,76]],D%2?"moss":"rust"),X("Fruit stem",[[C,N,S+122],[C+2,N,S+130],[C+6,N+1,S+136]],1.7,"umber")}for(let D=0;D<2;D++){let C=g+253+119*D,N=d+433;$("Covered pot",C,N,S+9,[[0,0],[46,0],[51,6],[51,74],[49,77],[0,77]],"porcelain"),he("Stoneware lid",C,N,S+85,53,11,D?"aged":"taupe"),he("Knob",C,N,S+96,16,7,"nickel")}}else for(let D=0;D<(E===3?3:4);D++){let C=d+129+D*120,N=g+265+22*ge(D*3.32+E),G=D+(E-3)*3,Y=G<3?94+9*(G===1):134+18*Se(D*2),ee=["porcelain","porcelain","porcelain","moss","rust","moss","umber"][G];$("Glass pot",N,C,S+9,[[0,0],[34,0],[40,5],[40,Y-18],[37,Y-12],[34,Y-11],[34,Y],[0,Y]],ee),he("Jar lid",N,C,S+Y+9,36,11,G%2?"steel":"taupe"),he("Wrap",N,C,S+26,40.45,48,"paper"),he("Fine print",N,C,S+30,40.75,3,ee==="porcelain"?"aged":ee),he("Foil seal",N,C,S+Y+20,29,1.6,G<3?"paper":"aged"),y("Origin stamp",N-41.4,C-7,S+48,1.3,14,11,G<3?"taupe":"umber",.6)}}}y("Fridge scribe",g+2,d,720,37,55,B?580:1390,A,4);let V=xe("fridge",[g+21,d+b-7,720],[0,Q?1.665:1.76,0],()=>{if(y("Fridge front",g+1,d+60,720,40,b-65,B?580:1390,"nacre",4),!B){y("Insulated door",g+42,d+58,750,24,b-90,1302,"porcelain",4);for(let E=0;E<3;E++){let S=1298+E*257;y("Door shelf",g+64,d+96,S,69,b-159,23,"porcelain",4),y("Door rack",g+124,d+96,S+23,9,b-159,79,"glass",4);for(let D=0;D<(E===0?4:E===1?3:2);D++){let C=g+95,N=d+148+D*83+4*Se(D+4),G=["moss","umber","porcelain","rust","umber"][(E+D)%5],Y=132+16*Se(D+E*2);$("Bottle",C,N,S+23,[[0,1],[18,0],[23,3],[25,10],[25,Y-42],[23,Y-36],[14,Y-26],[13,Y-11],[15,Y-10],[15,Y],[0,Y]],G),he("Cap",C,N,S+23+Y,16,14,E===1?"aged":"steel"),he("Bottle label",C,N,S+42,25.4,44,D%2?"taupe":"paper"),he("Edge of label",C,N,S+46,25.6,2,"aged")}}}});V.userData.joint.interval=[0,.58]}function Ve(g,d){y("Machine lining",21,g+20,131,22,d-42,714,"steel"),y("Reservoir",22,g+24,125,518,d-48,18,"steel");for(let w of[g+17,g+d-25]){y("Dishwasher lining",44,w,147,463,6,677,"steel",2);for(let z of[217,539])y("Basket runners",63,w+2,z,437,5,15,"coal",1)}y("Top lining",43,g+23,826,481,d-48,12,"steel",2),he("Filter",176,g+157,146,47,22,"coal"),he("Arm base",279,g+229,146,32,49,"aged"),y("Spray arm",105,g+209,189,334,34,13,"steel",6);for(let w=0;w<8;w++)he("Jet",118+37*w,g+221,201,3,2,"coal");for(let w of[g+43,g+d-46]){for(let z of[544,553,648])y("Top basket",79,w,z,427,4,5,"steel",2);for(let z=90;z<507;z+=40)y("Wire post",z,w,545,4,4,104,"aged",2)}for(let w=79;w<508;w+=24)y("Upper lattice",w,g+41,550,4,d-79,4,"steel",2);for(let w=0;w<4;w++){let z=g+94+w*87;$("Glass in top rack",422,z,554,[[39,0],[39,82],[32,130],[0,130],[0,123],[26,123],[36,78],[36,0]],"smoke"),$("Inverted cup",286,z,554,[[41,0],[34,84],[31,97],[0,97],[0,93],[27,93],[37,0]],w%2?"porcelain":"moss")}let _=xe("dw",[556,g,204],[0,0,-Ce/2],()=>{y("Dishwasher",556,g,162,36,d-5,695,"nacre",5),y("Inner door",547,g+20,171,9,d-44,655,"steel",4),y("Seal",543,g+36,184,5,d-82,617,"coal",2),y("Grip",589,g+50,795,10,d-100,17,"aged",2),y("Control strip",550,g+16,841,38,d-34,12,"steel",4),y("Status",558,g+58,853,21,69,2,"screen",1);for(let z=0;z<5;z++)he("Dishwasher button",567,g+190+z*41,853,7,1,"coal");y("Inner steel",541,g+44,216,4,d-92,562,"steel",6),y("Detergent recess",534,g+75,621,7,205,92,"coal",6),y("Tablet lid",529,g+81,627,6,121,81,"taupe",3);let w=he("Rinse aid cap",531,g+241,666,28,10,"umber");w.rotation.z=Ce*.5,y("Rinse pull",524,g+219,663,6,44,5,"ivory",2)});_.userData.joint.interval=[0,.56];let b=me("dw",[443,0,0],()=>{for(let w=91;w<532;w+=29)y("Wire rack",w,g+32,233,4,d-66,4,"steel",2);for(let w of[32,d-40]){for(let z of[221,325])y("Basket rail",80,g+w,z,448,5,5,"steel",2);for(let z=84;z<522;z+=35)y("Rack post",z,g+w,221,5,5,107,"steel",2)}for(let w of[93,487])for(let z of[g+45,g+d-47]){let O=he("Runner wheel",w,z,234,10,11,"coal");O.rotation.x=Ce/2}for(let w=0;w<7;w++)for(let z of[g+108,g+228]){let O=137+58*w;X("Plate support",[[O,z,235],[O,z+5,287],[O-14,z,397]],2.4,"aged",!1)}for(let w=0;w<6;w++){let z=$("Plate",115+w*58,g+175,352,[[0,0],[73,0],[114,17],[114,21],[76,4],[0,4]],"porcelain");z.rotation.z=1.46}for(let w=0;w<4;w++)$("Ramekin",159+w*96,g+349,245,[[0,0],[37,0],[42,65],[38,65],[34,5],[0,5]],"porcelain")});b.userData.joint.interval=[.56,1]}function bt(g,d){let _=g+d-600;y("Plinth",29,_,3,463,595,44,"umber",6),y("Washer",56,_+3,34,448,593,810,"porcelain",11),y("Faceplate",504,_+12,34,17,577,805,"ivory",5),y("Controls",518,_+18,689,7,564,135,"porcelain",3),y("Display",525,_+367,723,7,182,62,"screen",4),y("Time",533,_+441,746,3,53,11,"led",2);let b=he("Program",533,_+290,735,44,31,"steel");b.rotation.z=Ce/2,y("Detergent",523,_+32,713,12,161,81,"ivory",4),y("Detergent pull",535,_+52,739,8,120,9,"aged",4);let w=(S,D,C,N,G)=>{let Y=new qi(D*.001,C*.001,10,54);Y.rotateY(Ce/2),j(Y,S,_+301,412,N,G)},z=he("Drum",521,_+301,402,172,19,"coal",172,55);z.rotation.z=Ce/2,w(522,163,9,"steel","Drum liner"),w(526,141,6,"aged","Seal"),w(531,132,7,"umber","Rubber lip"),w(529,105,3,"steel","Barrel depth"),w(532,64,4,"aged","Rear rim");let O=he("Drum hub",528,_+301,412,58,19,"steel",54,44);O.rotation.z=Ce/2;for(let S of[78,94,117])for(let D=0;D<(f?8:16);D++){let C=D*2*Ce/(f?8:16)+S*.04;de("Drum dimple",531,_+301+S*ge(C),412+S*Se(C),7,11,11,"aged")}y("Program marker",549,_+288,752,2,4,20,"coal",1);for(let S=0;S<11;S++){let D=2*Ce*S/13+.3;de("Selector position",526,_+290+57*ge(D),750+54*Se(D),4,5,5,"coal")}for(let S=0;S<3;S++)y("Control key",529,_+378+S*56,701,5,43,12,"taupe",3);let V=xe("washer",[589,_+25,21],[0,Ce/2,0],()=>{y("Laundry front",557,_+3,104,33,591,754,"nacre",4),y("Nickel pull",586,_+132,833,14,335,12,"nickel",4)});V.userData.joint.interval=[0,.54];let E=xe("washer",[546,_+98,410],[0,Ce/2,0],()=>{w(546,183,9,"steel","Wash door");let S=he("Dark glass",546,_+301,408,174,9,"smoke",174,58);S.rotation.z=Ce/2,w(545,170,6,"ivory","Gasket")});if(E.userData.joint.interval=[.54,1],Q){y("Sill scribe",555,g+19,105,35,65,749,"nacre",3),y("Spice bottom",648,2812,1337,392,295,15,A,3);for(let S of[648,1025])y("Spice gable",S,2812,1352,15,295,155,A,2);y("Band under tea cabinet",648,2812,1494,392,295,14,A,3),me("coffee",[0,-237,0],()=>{y("Spice pull",650,2787,1347,387,24,151,"nacre",3),y("Drawer lip",736,2782,1350,216,7,11,"nickel",2),y("Tray",665,2812,1364,356,266,14,"walnut",3);for(let S of[669,1006])y("Tray trim",S,2812,1368,10,266,47,"walnut",2);for(let S=0;S<4;S++)for(let D=0;D<3;D++){let C=721+S*81,N=2864+D*82;he("Glass jar",C,N,1378,33,91,"smoke"),he("Spice",C,N,1380,31,47+(S+D)*5,S===1?"coffee":D?"moss":"crema"),he("Cover",C,N,1469,34,14,"nickel")}});return}me("coffee",[380,0,0],()=>{y("Pull-out",555,g,104,35,d-606,754,"nacre",4),y("Hardware",585,g+12,824,14,d-629,13,"nickel",3);for(let S of[201,548]){y("Spice tray",75,g+12,S,480,d-627,25,A,5);for(let D=0;D<3;D++)he("Spice jar",435-111*D,g+(d-604)/2,S+25,Q?23:41,127,D===1?"moss":"umber"),he("Lid",435-111*D,g+(d-604)/2,S+152,Q?24:43,14,"nickel")}})}function Ae(g,d){y("Oven back",18,g+16,118,26,d-35,697,"coal",5);for(let _ of[18,d-41])y("Oven liner",17,g+_,133,522,23,551,"coal");y("Oven floor",17,g+18,126,522,d-38,23,"coal");for(let _ of[274,469]){for(let b=66;b<529;b+=26)y("Rack",b,g+35,_,4,d-78,4,"steel");for(let b of[37,d-54])y("Oven rail",61,g+b,_,476,7,8,"steel")}y("Control panel",553,g,689,46,d-3,161,"screen",6),xe("oven",[578,g,141],[0,0,-1.57],()=>{y("Oven door",555,g,145,41,d-3,538,"screen",8),y("Oven glass",596,g+38,192,5,d-77,390,"smoke",4),y("Pull",612,g+38,637,32,d-76,24,"steel",6);for(let _ of[51,d-84])y("Bracket",594,g+_,634,25,33,29,"steel",5)})}y("Oak floor",2480,-200,-95,2600,5720,95,"boards"),y("Oak floor",5080,1090,-95,3190,5840,95,"boards"),y("Stone",-190,-200,-95,2670,5720,95,"wash"),y("Balcony",5200,-360,-115,3190,1690,90,"wash");for(let g of[0,1,2]){let d=[-320,2480,5080][g],_=g===2?1330:-320;if(!n){let b=y("Ceiling",d,_,2700,[2800,2600,3310][g],g===2?5720:5960,100,"plaster");b.castShadow=!1,l||(b.visible=!1)}}for(let[g,d,_,b,w,z,O]of e)if(g==="wall"||g==="partition"||g==="rail")y(g,d,_,0,b,w,B?Math.min(O,455):O,"plaster",2),g!=="rail"&&y("Shadow skirting",d-6,_-6,4,b+12,w+12,63,"taupe",2);else if(g==="glass"){let S=function(D,C,N,G){let Y=!B&&x?.dir===1&&x.axis[1]===_+98&&x.axis[0]>D&&x.axis[0]<D+C;if(Y){let ee=x.axis[0],fe=ee+x.len*x.sign,Pe=Math.min(fe,ee),ve=Math.max(fe,ee);y("Window",D,_+42,N,Pe-D,12,G,"glass"),y("Window",ve,_+42,N,D+C-ve,12,G,"glass")}else y("Window",D,_+42,N,C,12,G,"glass");for(let ee of[0,C-48,...C>1e3?[C*.5]:[]])y("Mullion",D+ee,_,N,48,98,G,"ivory",5);for(let ee of[N,N+G-47])y("Frame",D,_,ee,C,98,47,"ivory",4);z&&!B&&y("Sill",D===6430?D+2:D-45,_,N-42,D===6430?C+43:C+90,264,42,"stone",7),!B&&!Y&&(y("Window latch",D+C-56,_+98,1220,18,42,164,"nickel",5),y("Lever",D+C-53,_+133,1229,13,17,101,"aged",5),C>850&&y("Handle second leaf",D+C*.5-21,_+95,1296,15,33,142,"nickel",4))},V=B?50:z,E=B?230:O;!B&&d===5650?xe("balconyDoor",[d+25,_+100,0],[0,-Ce/2,0],()=>S(d+13,b-34,11,E-44)):S(d,b,V,E),B||(y("Seal",d,_,2279,b,177,35,"ivory"),y("Header",d,_,2293,b,230,436,"plaster"))}else!B&&["sill","lintel"].includes(g)&&y(g,d,_,z,b,w,O,"plaster");if(!B){if(!m.has("ext")){y("Threshold",2958,5518,-8,614,82,12,"aged",3),x?.dir===-1?y("Opening background",2955,5749,-80,630,10,2440,"taupe"):y("Entry door",2960,5540,0,610,74,2160,"umber",3),y("Transom",2960,5520,2160,610,120,540,"plaster"),x?.dir!==-1&&y("Entrance grip",3440,5470,960,30,78,410,"nickel",11);for(let[g,d,_]of[[0,0,2480],[2610,0,2470],[5200,1330,3070]])y("Drapery track",g+45,d+156,2668,_-90,48,32,A),g===2610&&x?.prep&&(x.n>=2||x.n===-1)?(re(g+14,d+178,327),re(g+_-364,d+178,340)):g!==0&&(re(g+16,d+178,g===5200?340:613),re(g+_-(g===5200?470:630),d+178,g===5200?440:600))}for(let g of[1350,3850,5620,7630])for(let d of[560,2280,4130])(g>1500||d<3130)&&$e(g,d);for(let g of[2200,3580,4620])$e(g,4650);for(let g of[5740,6960,7890])$e(g,5800);if(!v&&!M&&(y("Outer sky",-2200,-1550,-2600,14500,10,8400,"sky").castShadow=!1),M||(y("Loggia ceiling",5200,-320,2700,3190,1650,106,"plaster").castShadow=!1),!m.has("ext")){y("Loggia end",8270,-320,0,120,1560,2700,"plaster");for(let g=0;g<30;g++)y("Loggia fluting",8219,-190+g*42,0,51,30,2695,A,4);y("Loggia exterior",5380,-220,1020,2870,24,1670,"glass");for(let g=0;g<5;g++)y("Exterior frame",5400+710*g,-238,990,35,56,1710,"umber");y("Handrail",5370,-253,1048,2945,62,33,"aged",7)}}J="Loggia";for(let g=0;g<10;g++)y("Deck board",5399,-248+g*126,-25,2870,123,25,"oak",4);y("Storage bench",7750,-176,0,446,1147,371,A,12),Ee("Bench cushion",7965,399,409,405,1100,88,"cream",41),Ee("Pillow",8059,216,632,148,419,395,"rust",73,-.19,.33),Ee("Pillow",8080,658,610,143,373,382,"flax",69,-.13,.22),he("Tea pedestal",7380,255,0,103,518,"aged",73),he("Tea table",7380,255,518,238,30,"stone"),Ge(7370,263,548),pe(7790,725,460,193,151,"umber"),B||(y("Sconce",8180,432,1390,74,81,117,"aged",14),de("Globe",8113,472,1456,141,142,140,"led")),J="Living";let Te=o===2,Ye=o===2?910:0;if(y("Rug",2920,815+Ye,1,1770,2790-Ye,17,"rug",7),!B)for(let g=0;g<3;g++){let d=[];for(let _=0;_<=91;_++){let b=_/91,w=3965+313*ge(5.45*b-.096)+173*b+16*g,z=823+Ye+(2773-Ye)*b;d.push([w,z,16.91+1.05*ge(13*b+3)])}X("Tufted contour",d,g===1?4.8:3.1,"rugEdge",!1)}for(let g of[2970,4610])y("Binding",g,870+Ye,18,10,2680-Ye,2,"flax");for(let[g,d,_,b,w]of e)if(g==="sofa")if(y("Recessed base",d+72,_+64,42,b-144,w-128,91,"umber",23),y("Upholstered rail",d+12,_+12,111,b-24,w-24,136,k,49),w>1500){for(let z of[0,1]){let O=(w-300)/2,V=_+150+O*(z+.5),E=d+(Te?346:604),S=d+(Te?811:139);Ee("Seat",E,V,347,684,O-12,191,k,78),Qe("Welting",E,V,394,687,O-15,87,k),Qe("Upper piping",E,V,425,655,O-39,90,k);for(let C=0;C<22;C++){let N=E+(Te?-343:343),G=V-O*.5+104+40*C;y("Stitch",N,G,390,1.3,10,1.3,"flax")}Ee("Back",S,V,563,243,O-14,585,k,111,Te?-.115:.115);let D=Ee("Linen pillow",d+(Te?555:387),_+(z?w-449:417),644,183,470,447,z?"flax":"bedding",65,Te?-.26:.26,z?.18:-.13);if(D.rotation.x=z?.16:-.22,z===1){let C=Ee("Cushion",d+(Te?372:592),_+w-510,595,145,502,301,"rust",64,Te?-.12:.12,-.21);C.rotation.x=.11}Ee("Arm",d+480,_+(z?w-75:75),378,901,150,461,k,72)}if(o===0){let z=new ui([[-313,457],[-263,462],[-216,482],[-171,541],[-145,587],[-117,616],[-94,628],[-73,632],[-48,627],[-23,610],[-4,576],[5,538],[11,474],[17,390],[22,259],[33,124]].map(([E,S])=>new q(0,E,S)));z.arcLengthDivisions=720;let O=new Map,V=(E,S)=>{O.has(S)||O.set(S,[z.getPointAt(S),z.getTangentAt(S)]);let[D,C]=O.get(S),N=Math.max(0,(S-.46)/.54),G=ge(Ce*S),Y=d+399+336*E+8*ge(5.3*E+3.6*S)+9*ge(2.9*S)+43*S+5*ge(8.3*S+2*E),ee=Se(14.43*E+2*S+.53*ge(S*5))+.48*ge(30.2*E+4.1*S)+.18*ge(48*E-2*S),fe=3.05+1.93*ee+.85*ge(39*E+7*S)+N*(12+12*ee+4*ge(25*E+4*S)),Pe=_+w+D.y-C.z*fe+N*6.2*ge(9.4*E+2*S),ve=D.z+C.y*fe+N*N*(13.1*Se(14.6*E+2*S)+3.5*Se(29*E)-6.7*E);return ve-=6.5*((Y-(d+480))/450)**2*G,[Y,Pe,ve]};le("Cashmere throw",l?104:48,l?114:50,V,"flax");for(let E of[.009,.991])X("Overlocked hem",Array.from({length:76},(S,D)=>V(E,D/75)),1.6,"flax");for(let E of[.973,.981,.996])X("Woven border",Array.from({length:69},(S,D)=>{let[C,N,G]=V(D/68,E);return[C,N+.51,G]}),1.15,E===.996?"flax":"cream");if(!f)for(let E=0;E<47;E++){let[S,D,C]=V(E/46,1);X("Tassel",[[S,D,C],[S-1,D-2,C-16],[S+4*ge(E*6),D+6,C-38+8*ge(E*3)]],1.2,"flax",!1)}}}else Ee("Chaise",d+b/2,_+w/2,347,b-9,w-15,193,k,79);else if(g==="console"){for(let z=0;z<4;z++){let O=_+z*w/4;for(let E of[O+2,O+559])y("Console side",d+(Te?6:25),E,227,b-31,16,201,A,3);y("Back",Te?d+6:d+b-20,O+18,227,14,541,202,A,3),y("Base",d+(Te?21:25),O+18,227,b-47,541,17,A,3);let V=Te?1:-1;me("media"+z,[191*V,0,0],()=>{y("Floating cabinet",Te?d+b-24:d,O,227,24,w/4-4,201,A,5),y("Fingerpull",Te?d+b:d-5,O+32,401,5,w/4-64,10,"aged"),y("Media drawer",d+36,O+25,263,b-72,527,16,A,3);for(let E of[O+25,O+537])y("Guide",d+36,E,274,b-72,16,92,A,3);for(let E of[O+32,O+541])y("Runner",d+38,E,267,b-78,10,24,"steel",3);if(y("Rear",Te?d+32:d+b-48,O+30,276,16,512,88,A,4),z===3)for(let E=0;E<3;E++){let S=d+131+7*Se(E),D=O+123+E*149,C=["ivory","coal","umber"][E],N=[],G=2.3+E*.38;for(let ee=0;ee<=72;ee++){let fe=ee/72,Pe=G*Ce*2*fe+.27*E,ve=32+16*fe;N.push([S+ve*Se(Pe),D+(ve+7)*ge(Pe),282+4*fe])}X("Braided cable",N,2.43,C),y("Leather keeper",S-51,D-9,285,27,17,8,E===1?"taupe":"suede",2),he("Stud",S-41,D,293,3.2,2,"nickel");let Y=N.at(-1);X("Cable tail",[Y,[S+43,D+21,289],[S+37,D+39,289],[S+14,D+41,289]],2.36,C),y("Adapter",S-3,D+33,284,21,16,10,C,3),y("USB plug",S-12,D+35,286,12,12,6,"steel",1),y("USB socket",S-13,D+37,287,3,8,3,"coal",.9)}else if(z===2){y("Spare remote",d+61,O+118,281,52,226,23,"coal",6);for(let E=0;E<7;E++)y("Key",d+76,O+139+E*17,304,25,7,2,"taupe",1);y("USB hub",d+126,O+256,281,71,119,47,"ivory",5)}else for(let E=0;E<3;E++)pe(d+64,O+112+E*6,279+E*29,156-E*10,240+E*3,E===1?"umber":"flax")})}y("Cap",d,_,429,b,w,23,"stone",4),y("Remote",d+65,2540,452,48,166,17,"coal",8,.081);for(let z=0;z<4;z++)for(let O=0;O<2;O++)he("Key",d+80+O*18,2574+z*25,469,5,2,"taupe");y("Bottom reveal",d+46,_+16,220,b-94,w-32,6,"led");for(let z=0;z<3;z++)pe(d+38,3040+z*7,452+z*29,185-z*6,260-z*9,["coal","rust","ivory"][z]);Me(d+140,1480,452,.67)}else if(g==="tv")y("TV frame",d,_,810,b,w,700,"coal",12),y("Display",Te?d+b:d-4,_+11,820,5,w-22,679,"screen",2);else if(g==="round")he("Pedestal",d+b/2,_+b/2,18,111,434,A,97,64),he("Nickel inlay",d+160,_+160,436,106,18,"nickel"),$("Marble top",d+160,_+160,450,[[0,0],[151,0],[159,6],[160,19],[156,26],[0,26]],"stone"),Ge(d+139,_+155,476);else if(g==="perch"){if(x?.prep&&(x.n>=2||x.n===-1))continue;y("Cat shelf",d,_+86,Te?1030:776,b,w-25,37,A,10);for(let z of[d+46,d+b-46])y("Perch brace",z-9,0,Te?979:726,18,332,51,"aged",5),y("Perch plate",z-19,0,Te?898:646,38,24,115,"aged",4);Ee("Washable pad",d+b/2,_+237,Te?1110:854,724,316,72,"flax",34)}else if(g==="post"){he("Cat tree",d+115,_+115,0,113,37,A),he("Sisal",d+115,_+115,37,66,621,"flax");let z=[];for(let O=0;O<=810;O++){let V=2*Ce*O/15;z.push([d+115+66*Se(V),_+115+66*ge(V),41+O*.751])}if(X("Rope",z,5.2,"cream",!1),$("Step",d+115,_+115,657,[[0,0],[142,0],[147,1],[149,4],[149,28],[147,33],[142,34],[0,34]],A),he("Step cover",d+115,_+115,691,133,5,"flax",133,64),!B){de("Felt ball",d+269,_+126,31,60,60,60,"rust");let O=[];for(let V=0;V<=186;V++){let E=V*Ce/186,S=V*Ce/9;O.push([d+269+30*ge(E)*Se(S),_+126+30*ge(E)*ge(S),31+30*Se(E)])}X("Braided thread",O,1.4,"cream",!1)}}else if(g==="bowl"){let z=d+b/2,O=_+w/2;if($("Silicone mat",z,O,1,[[0,0],[98,0],[99,1],[99,3],[98,5],[96,5],[95,4],[90,4],[89,5],[0,5]],"taupe"),$("Ceramic dish",z,O,6,[[0,0],[70,0],[76,6],[87,47],[86,53],[81,54],[77,48],[66,16],[57,12],[0,12]],"porcelain"),d>2500){let V=l?81:37,E=l?106:48,S=new Yt,D=[],C=[],N=[];for(let G=0;G<=V+2;G++)for(let Y=0;Y<=E;Y++){let ee=2*Ce*Y/E,fe=G===0?.01:G===1?67:74.96*(1-(G-2)/V)+.01,Pe=Se(ee)*fe,ve=ge(ee)*fe,be=Math.sqrt((Pe-9.2)**2+(ve+7.2)**2),Le=44.81+2.1*mn(-(75-fe)*.416)+.35*Se(.343*be-.273)*mn(-be/44)+.086*ge(.23*ve+.12*Pe);D.push(Pe*.001,.001*(G<2?18.3:Le),ve*.001),N.push(Pe/150+.5,ve/150+.5);let Je=G*(E+1)+Y;G*Y&&C.push(Je-E-2,Je-1,Je,Je-E-2,Je,Je-E-1)}S.setAttribute("position",new At(D,3)),S.setAttribute("uv",new At(N,2)),S.setIndex(C),S.computeVertexNormals(),j(S,z,O,0,"water","Drinking water")}else for(let V=0;V<86;V++){let E=R()*2*Ce,S=61*Math.sqrt(R());de("Food",z+Se(E)*S,O+ge(E)*S,25+R()*12,13,11,9,R()<.3?"suede":"umber")}}if(!B){let g=Te?5032:2610,d=Te?2610:4960;for(let _=0;_<7;_++)y("Wall sections",g,396+_*520,0,48,517,2700,_<2||_===6?A:"plaster",3);for(let _=0;_<19;_++)y("Battens",Te?g-16:g+48,3520+_*26,0,16,14,2700,A,3);y("Veined slab",d,895,453,120,938,2247,"patagonia",4),y("Cove",Te?d+66:d+25,1834,453,26,12,2234,"led"),y("Edge light",Te?g-23:g+60,380,2640,13,3640,17,"led");for(let _ of[1160,3130])vt(Te?4640:3030,_,1480);for(let _=0;_<4;_++)y("Fluted rail",Te?5015:2660,1510+_*435,0,16,10,2700,"taupe")}J="Kitchen",Q&&L();let st=Q?e.filter(g=>!["drawers","waste","dw"].includes(g[0])).concat([["serviceBase",0,1368,600,532,0,910,"","k"]]):e;for(let[g,d,_,b,w,z,O,V,E]of st){if(E==="k"&&["sink","dw","top","hob","serviceBase"].includes(g)){if((g!=="top"||![688,770].includes(w))&&y("Recessed toe kick",0,_,3,500,w,99,"umber"),g==="sink"?_e("Case",0,_,102,550,w-3,599,"taupe"):g==="top"&&[688,770].includes(w)||_e("Case",0,_,102,g==="dw"&&!Q?499:550,w-3,768,"taupe"),g!=="sink"&&y("Countertop",0,_,870,600,w,40,"stone",4),g==="top")if([688,770].includes(w))bt(_,w);else{y("Radiator scribe",554,_,109,34,91,746,"ivory",3);for(let S=0;S<3;S++)Xe(S===2?"drawer":S===1?"plates":"pans",_+96,w-96,S,443)}else if(g==="hob"){Ae(_,w);for(let D of[137,447]){let C=he("Dial",617,_+D,745,34,30,"steel");C.rotation.z=Ce/2}y("Panel",600,_+249,753,3,109,14,"led");let S=_+300;y("Induction \u2022 2",45,S-150,910,510,300,6,"screen",3),y("Edge profile",45,S-151,910,511,302,2,"aged",1);for(let[D,C]of[[168,92],[382,76]]){for(let N of[0,2]){let G=new qi((C-N)*.001,43e-5,5,96);G.rotateX(Ce/2),j(G,D,S,916.2,"steel","Induction zone")}for(let N=0;N<2;N++)y("Crosshair",D-9,S-.4,916.1,18,.7,.3,"steel",0,N*Ce/2)}$("Pot",168,S,917,[[0,0],[74,0],[82,7],[85,19],[85,97],[84,99],[80,98],[80,18],[0,13]],"steel"),$("Glass lid",168,S,1015,[[0,0],[86,0],[85,5],[70,11],[42,18],[0,19]],"smoke"),he("Knob",168,S,1032,12,23,"walnut",21,36);for(let D of[-1,1])X("Loop handle",[[144,S+D*83,992],[141,S+D*108,999],[193,S+D*108,999],[191,S+D*83,992]],6,"nickel");for(let D of[-1,1]){let C=S+D*60;y("Power control",478,C-11,916,28,22,1,"coal",1);for(let N=0;N<3;N++)y("Seven segment",485,C-3,917+N*.04,12,1,1,"ivory");for(let N=0;N<5;N++)he("Level",521,C-19+10*N,916,1.4,.7,"steel")}}else if(g==="dw")Ve(_,w);else if(g==="serviceBase"){y("Divider between runners",0,1693,102,551,14,768,"ivory");for(let S=0;S<3;S++)Xe(S===2?"drawer":S===1?"plates":"pans",_+3,326,S,434)}else{if(X("Drain connection",[[249,_+298,731],[249,_+298,676],[85,_+298,645]],19,"steel"),Q){let S=_-200;y("Removable service panel",556,_+2,104,34,w-6,754,"nacre",4),me("sorting",[405,0,0],()=>{y("Waste front",556,S+1,104,34,196,754,"nacre",4),y("Sink grip",584,S+28,829,14,144,12,"nickel",4),y("Waste tray",136,S+20,154,420,160,24,"taupe",5);for(let D of[14,168])y("Runner",138,S+D,150,418,10,36,"steel",3);for(let D=0;D<2;D++){let C=147+201*D;y("Bin",C+5,S+30,178,180,140,385,D?"taupe":"moss",14),y("Raised rim",C,S+25,558,190,150,13,"aged",5),y("Lid",C+1,S+26,571,188,148,11,"ivory",4),y("Grip",C+136,S+50,582,16,100,8,"nickel",3)}})}else me("sorting",[405,0,0],()=>{y("Under sink",556,_,104,34,w-5,754,"nacre",5),y("Sink grip",584,_+78,829,14,w-156,12,"nickel",4),y("Sorting base",161,_+37,156,395,551,26,"taupe",6);for(let S of[32,w-54])y("Sorting rail",167,_+S,159,382,13,72,"steel",4);for(let[S,D]of["taupe","moss"].entries()){let C=_+55+268*S;y("Sorting bucket",175,C,182,354,249,345,D,22),y("Flanged rim",169,C-6,508,366,261,23,"coal",9),y("Cover",172,C-3,529,360,255,12,"ivory",6),y("Cover lever",435,C+74,541,26,101,8,"aged",3);for(let N of[45,83])y("Sorting mark",220,C+N,541,76,6,2,D,1)}});for(let[S,D,C,N]of[[0,_,106,w],[536,_,64,w],[106,_,430,57],[106,_+w-57,430,57]])y("Countertop",S,D,870,C,N,40,"stone",1);for(let[S,D,C,N]of[[94,_+45,19,w-90],[526,_+45,19,w-90],[108,_+45,419,17],[108,_+w-62,419,17]])y("Sink rim",S,D,907,C,N,7,"steel",3);for(let[S,D,C,N]of[[105,_+56,8,w-112],[526,_+56,8,w-112],[107,_+55,425,8],[107,_+w-63,425,8]])y("Sink bowl",S,D,730,C,N,182,"steel",3);y("Sink floor",106,_+56,728,427,w-110,14,"steel",5),he("Drain rim",249,_+298,741,42,4,"aged"),he("Drain",249,_+298,745,35,3,"coal");for(let S=0;S<10;S++)y("Strainer",247,_+265,748,3,66,2,"steel",0,S*.314);he("Tap base",69,_+216,910,26,47,"aged"),X("Lever",[[76,_+216,962],[84,_+266,962],[84,_+280,1036]],6,"aged"),y("Dispenser stem",80,_+446,1081,10,57,6,"nickel",2),X("Tap",[[69,_+216,910],[69,_+216,1210],[100,_+216,1290],[225,_+216,1290],[255,_+216,1190]],14,"aged"),he("Hand wash",85,_+448,910,33,143,"umber"),he("Label",85,_+448,939,33.5,62,"flax"),he("Pump",85,_+448,1053,10,35,"nickel")}if(!B){if(y("Backsplash",0,_,910,21,w,607,"stone"),g!=="sink"){let S=g==="hob"?"hood":g==="dw"||g==="serviceBase"?"cups":w===770?"dry":"beans",D=S==="beans"?_+122:_+1;S==="beans"&&y("Blind side return",0,_,1517,321,118,1150,A,4);let C=_+w-D-4-(g==="serviceBase"?82:0);_e("Wall unit",0,D,1517,292,C,1150,A);let N=(C-7)*.5;for(let G of[0,1]){let Y=D+2+G*(N+3),ee=Y+(G?N-12:12);xe(S,[315,ee,0],[0,G?-1.472:1.472,0],()=>{y("Door",301,Y,1519,20,N,1146,A,3),y("Short return",320,Y+(G?12:N-65),1531,3,53,7,"aged",2);for(let fe of[1625,2090,2556])y("Mounting plate",296,Y+(G?N-41:5),fe,5,36,65,"steel",2),he("Pivot",297,ee,fe+5,4,54,"aged")})}if(S==="hood"){y("Hood casing",26,D+24,1533,244,C-48,189,"steel",6),he("Duct",131,D+C*.5,1722,79,928,"steel"),y("Service cover",215,D+C*.5-124,1723,16,248,920,A,3);for(let G of[0,1])for(let Y of[1830,2455])de("Captive screw",231,D+C*.5-109+218*G,Y,5,8,8,"aged")}else{for(let Y of[1812,2093,2373])y("Internal shelf",19,D+16,Y,266,C-32,18,A,3);let G=Math.floor((C-47)/121);for(let Y=0;Y<G;Y++){let ee=D+21+(C-42)*(Y+.5)/G;S==="cups"||S==="beans"?Ge(123,ee,1533,!1):$("Lidded pot",143,ee,1533,[[0,0],[45,0],[49,12],[49,165],[50,173],[0,173]],Y%2?"cream":"porcelain");for(let fe=0;fe<2;fe++){let Pe=1830+281*fe,ve=114+28*((Y+fe)%4);$("Jar",146,ee,Pe,[[0,0],[43,0],[49,6],[49,ve-11],[45,ve],[42,ve+3],[0,ve+3]],(Y+fe)%2?"porcelain":"umber"),he("Wooden cap",146,ee,Pe+ve,50,17,A),y("Folded label",194,ee-17,Pe+ve*.5,1,34,23,"paper",.5)}}y("Upper storage",51,D+44,2391,209,C-88,174,"taupe",7),y("High shelf cover",48,D+41,2562,214,C-82,19,"ivory",3)}}else{let S=Q?_-82:_;_e("Wall case",0,S+1,1517,292,624,1150,A);for(let D of[1800,2070,2350])y("Adjustable shelf",17,S+18,D,267,589,18,A,3);for(let D=0;D<3;D++){let C=S+101+159*D;if($("Pantry glass",147,C,2088,[[0,0],[56,0],[61,6],[61,145],[57,153],[49,156],[49,170],[45,170],[45,153],[55,144],[55,8],[0,8]],"smoke"),he("Coffee and tea",147,C,2097,54,88+13*D,D===1?"moss":"umber"),he("Cork lid",147,C,2252,52,16,"suede"),he("Canister",148,C,2368,57,152+D*21,D%2?"taupe":"porcelain"),he("Lid",148,C,2520+D*21,57,16,"walnut"),D<2)for(let N=0;N<2;N++)Ge(73+133*N,C+7,1535,!1)}for(let D of[0,1]){for(let N=0;N<4;N++)$("Stoneware",155,S+159+290*D,1818+N*17,[[0,0],[73,0],[105,11],[111,32],[109,34],[107,32],[101,14],[72,5],[0,5]],"porcelain");let C=S+(D?610:16);xe("pantry",[315,C,0],[0,D?-1.49:1.49,0],()=>{let N=S+(D?316:2);y("Door above sink",301,N,1519,20,308,1146,A,3),y("Edge pull",321,N+(D?10:235),1531,3,63,7,"aged",2);for(let G of[1625,2090,2556])y("Hinge plate",296,N+(D?262:8),G,5,36,65,"steel",2),he("Pivot",297,N+(D?297:11),G+6,4,51,"aged")})}}if(g==="hob"){y("Extractor",39,_+42,1489,248,w-88,29,"steel",6),y("Filter frame",51,_+53,1488,211,w-109,6,"coal",3);for(let S=0;S<28;S++)y("Filter",61,_+61+S*17,1482,190,9,7,"steel",2)}y("Task light",269,_,1509,22,w-5,9,"led")}}if(g==="fridge"&&(Q?(qe(d+b,_,-Ce/2,()=>Ne(0,0,w,b)),B||(y("Pearl end panel",d+b,_,0,17,w,2667,"nacre",3),y("Filler",d-28,_+58,0,28,23,2668,"taupe",3))):Ne(d,_,b,w)),g==="table"&&E==="k"){Nt(mt,at,b);continue}if(g==="chair"&&E==="k"){Ke(d,_,b,w);continue}if(["desk","table","bench","chair"].includes(g)){let S=()=>{let D=z||O-55;if(g==="chair"||g==="bench"){if(Ee("Seat",d+b/2,_+w/2,D+18,b,w,72,"flax",34),g==="chair"){let N=function(Y,ee){let fe=.5+.473*Math.sin(2.37*(Y-.5)),Pe=.073+(E==="k"?.17:.195)*(1-Se(2.6*(Y-.5)));return C?[d+fe*b,_+w-Pe*w,D+154+ee*166+19*Se(2.3*(Y-.5))]:[d+Pe*b,_+fe*w,D+154+ee*166+19*Se(2.3*(Y-.5))]},C=E==="g",G=le("Crescent back",44,12,N,"flax");for(let Y of[0,1]){let ee=[];for(let fe=0;fe<=36;fe++)ee.push(N(fe/36,Y));X("Welt",ee,8,"flax",!1)}for(let Y of[.106,.894]){let[ee,fe]=N(Y,.1);X("Support",[[ee,fe,D-101],[ee,fe,D+99],[ee,fe,D+263]],8,"aged")}}}else y("Table",d,_,D,b,w,O,g==="desk"?A:"stone",17);if(g==="table")he("Dining pedestal",d+b/2,_+w/2,0,124,D,A,93,48);else for(let C of[28,b-52])for(let N of[28,w-52])he("Leg",d+C,_+N,0,10,D,"aged",14);if(g==="table"&&(Ge(d+203,_+234,760),Me(d+b-134,_+w-151,E==="k"?764:760,.45),he("Saucer",d+b-214,_+430,760,91,10,"porcelain")),g==="desk"){for(let N of[0,1])y("Writing desk apron",d+64,_+70+N*(w-153),616,b-84,12,104,A,4);let C=me("makeup",[-313,0,0],()=>{y("Makeup drawer",d+25,_+88,612,27,w-176,105,A,5),y("Handle",d+13,_+w*.5-101,674,19,202,8,"nickel",4),y("Drawer base",d+52,_+99,617,b-95,w-200,11,A,3);for(let N of[_+99,_+w-111])y("Edge",d+52,N,628,b-95,11,64,A,2),y("Guide",d+56,N+1,630,b-105,9,17,"steel",2);y("Back",d+b-51,_+101,628,10,w-203,64,A,3),y("Ring tray",d+68,_+125,628,211,181,12,"flax",5);for(let N=0;N<2;N++)for(let G=0;G<2;G++)he("Powder compact",d+124+G*93,_+177+N*79,640,36,14,"nickel"),he("Pressed powder",d+124+G*93,_+177+N*79,654,33,4,["suede","rust","flax","cream"][N*2+G]);for(let N=0;N<5;N++){let G=_+351+28*N;y("Lipstick",d+92,G,630,87,19,19,N%2?"umber":"coal",3),y("Lipstick ring",d+128,G,630,6,19.4,19.4,"nickel",1)}y("Silicone sleeve",d+80,_+527,629,271,66,35,"taupe",12);for(let N=0;N<3;N++)y("Comb detail",d+113,_+532+15*N,664,153,6,6,"cream",2)});C.userData.joint.interval=[.49,1],he("Cosmetic tray",d+235,_+w-364,D+O,94,12,"stone"),he("Brush pot",d+235,_+w-361,777,43,99,"nickel");for(let N=0;N<5;N++){let G=2*Ce*N/5,Y=d+235+28*Se(G),ee=_+w-361+28*ge(G);he("Brush",Y,ee,835,4,98+8*N,"umber"),he("Tip",Y,ee,925+8*N,8,17,"nickel",10),de("Brush head",Y,ee,954+8*N,24,24,34,"suede")}for(let N=0;N<5;N++){let G=d+143+R()*158,Y=_+90+R()*148;he("Perfume",G,Y,765,20,68,N%2?"smoke":"porcelain"),he("Stopper",G,Y,833,13,18,"nickel")}B||(y("Vanity light",8240,_+87,873,30,w-242,1120,"led",10),y("Mirror",8224,_+104,891,18,w-276,1084,"mirror",8))}};if(g==="chair"&&(E==="g"||E==="k"))me("dining",E==="k"?[-460,0,0]:[0,355,0],S);else if(g==="chair"&&E==="d"){let D=me("makeup",[-420,0,0],S);D.userData.joint.interval=[0,.46]}else S()}}if(!B){let g=x?.prep&&x.n<2;y("Roman shade",386,21,g?2330:2180,1410,63,g?215:365,"cream",21);for(let d=0;d<4;d++)y("Pleat",386,54,g?2346+d*49:2210+d*82,1410,52,45,"cream",21);y("Plinth",101,222,910,286,197,14,"coal",7),y("Coffee machine",96,214,921,285,208,294,"steel",25),y("Water tank",93,218,951,95,201,259,"smoke",15),y("Water vessel trim",92,217,1185,98,203,14,"aged",6),y("Heater jacket",184,217,928,180,202,270,"coal",14),y("Brushed return",191,214,934,170,208,256,"steel",13);for(let d=0;d<8;d++)y("Vent slot",209+d*8,420,978,3,3,112,"coal",1);y("Bean hopper lid",125,236,1206,146,165,14,"coal",6),y("Grinding selector",284,233,1205,64,166,9,"screen",4),y("Top trim",101,220,1201,264,196,3,"aged",1),y("Coffee fascia",371,222,920,19,192,273,"coal",8),y("Power panel",386,228,1150,9,181,43,"screen",4);for(let d=0;d<4;d++){let _=249+43*d;de("On off",395,_,1171,3,20,20,d===0?"nickel":"steel"),de("Button",396,_,1171,2,17,17,"coal"),y("Status",397,_-3,1170,1,6,2,d===2?"led":"ivory",.4)}y("Spout track",387,265,990,13,104,156,"steel",6),y("Spout reveal",398,272,996,7,90,141,"coal",5),y("Dispensing head",396,257,1071,97,118,74,"coal",13),y("Polished shoe",403,262,1070,84,108,11,"steel",5),y("Edge cap",475,257,1080,18,118,56,"steel",7),y("Control glass",490,263,1086,6,105,44,"screen",5);for(let d=0;d<3;d++)y("Heat setting",496,302+d*10,1104,1,5,7+4*d,"led",.5);y("Drip tray",379,218,910,143,201,19,"coal",8),y("Stainless surround",381,222,926,137,191,5,"steel",2),y("Removable grating",385,226,929,127,183,3,"coal",1);for(let d=0;d<12;d++)y("Tray rib",390,231+d*15,931,118,7,2,"steel",1);for(let d of[0,1]){let _=302+27*d;$("Spout",441,_,1030,[[4.4,0],[7.75,0],[8.7,2],[8.7,26],[10.7,28],[10.7,38],[13,39],[13,44],[4,44],[4.4,0]],"steel"),he("Spout gasket",441,_,1055,10.2,3,"coal"),he("Inside spout",441,_,1031,4.2,5,"coffee")}Ge(443,316,933);for(let d=0;d<2;d++)y("Board",36+d*38,(Q?1405:1530)+d*146,910,35,262,362-d*70,A,17);H(mt,at),y("Art frame",2448,at-344,1100,29,688,799,A,6),y("Deckled paper",2443,at-331,1113,9,662,773,"paper",2),y("Unbleached linen",2441,at-275,1161,4,550,672,"cream");for(let d=0;d<3;d++){let _=1465+d*43,b=at-41+d*35;le("Folded mother of pearl",60,40,(w,z)=>{let O=2*Ce*w,V=.002+.998*z,E=1+.049*Se(3*O+d*.42)+.032*ge(2*O);return[2421-12*d-4*z*ge(O*2)-3*Se(O*31)*z,b+(226-27*d)*E*V*Se(O),_+(251-32*d)*E*V*ge(O)]},d===0?"rust":d===1?"stone":"nacre")}}if(!B){y("Divider",2790,5500,0,146,20,2570,"taupe"),y("Key hooks",2826,5484,1136,92,19,602,A,7);for(let g=0;g<3;g++)y("Coat hook",2863,5412,1206+g*215,19,83,32,"aged",9);y("Plug",17,Q?489:1870,1155,13,185,81,"coal",4);for(let g=0;g<2;g++)de("Outlet",29,(Q?535:1916)+g*89,1196,10,54,54,"umber")}J="Suite";for(let[g,d,_,b,w,z,O,V,E]of e){if(g==="bed"){let D=function(C,N,G){let Y=C?129+N*592+78*G+16*ge(6*G-.6):-66+N*1488+9*ge(11*G+.43)*N*N,ee=-47+G*1774,fe=Y,Pe=ee,ve=(Y+Se(G*9)*17)*.01,be=(ee+ge(ve*2)*7)*.01,Le=(Ze,We)=>mn(-((Ze/We)**2));function Je(Ze,We,ot,ft,Bt){if(Ze>=We)return[Ze,0,0];let Ft=We-Ze,Mt=Math.min(1,Ft/ot),je=Mt*(ot/ft+(Ce*.5-ot/ft)*Mt),Vt=Math.max(0,Ft-ot);return[We-ft*ge(je)-Vt*Vt*.0021,Bt*(1-Se(je))+Vt*Bt*(Ce-ot/ft)/ot,ge(je)]}let St=ee>840?1:-1,[it,kt,nt]=Je(Y,74,89,116,108),[pt,zt,U]=Je(840-xi(ee-840),94,89,137,121),te=nt*U,ae=Math.pow(kt**4+zt**4,.25),ue=ge(ve*1.99+be*.46)*3+Se(be*2.94-ve*.77)*3.6,ye=550+(9*Se(ve*.47+be*.35)+10*ge(be*2.32+ve*1.44)*Le(ve-9.4,4.2))+ue+21*Le(ve+be*.38-11,1.42)+15*Le(ve-be*.3-2.1,.87);ye+=21*Le(Y-1309+25*Se(be*.7),54)-17*Le(Y-1247+25*Se(be*.7),18),ye-=27*Le(Y-1423,63),ye+=10*Le(Y-1147-42*ge(G*2*Ce),22)*Le(ee-800,489),ye-=12*Le(ee-1038-(Y-821)*.81,39)*Le(Y-930,267),ye+=14*Le(ee-1e3-(Y-821)*.81,59)*Le(Y-903,250),ye+=8*Le(Y-693+ee*.37,27)-6*Le(Y-654+ee*.37,25);let De=(.46*ge(ve*5.1+.6*Se(be))+.29*ge(ve*8.6+be*.45)+.24*ge(9*ve+3*be))*Math.min(1,zt*.019),Be=(.56*Se(be*3.1+ge(ve*2))+.37*ge(be*6.4+ve)+.17*Se(be*12.1+ve*.61))*Math.min(1,kt*.018),Oe=ye-ae+4.3*De+5.8*Be,et=te*te;if(Oe+=et*(15+8*Se(ve*.87-be)),Y=it+Be*10.1+et*(17+5*Se(1.73*be+ve*.75)),ee=840+St*(840-pt+De*10-et*(18+5*ge(1.9*ve-be*.37))),C){let Ze=ge(N*47+3*G)*2.36+Se(N*15+4*G)*3.2+ge(N*19+G*9)*2.7+7*Le(N-.919,.054)+4.8*Le(N-.85,.02),We=17+Ze;Oe+=We*Math.sqrt(Math.max(0,1-U*U))-19*Math.pow(Math.min(1,zt/275),2),ee+=St*U*(20+Ze*.49)}return S?[d+Y,_+ee,Oe]:[d+ee,_+Y,Oe]},S=b>w;y("Bed plinth",d+85,_+85,12,b-170,w-170,177,"umber",38),y("Frame",d,_,140,b,w,188,"flax",61),y("Mattress",d+(S?0:40),_+(S?40:0),328,S?2e3:1600,S?1600:2e3,155,"bedding",52),Qe("Mattress binding",d+(S?1e3:840),_+(S?840:1e3),419,S?2001:1601,S?1601:2001,56,"bedding"),Qe("Bed seam",d+b*.5,_+w*.5,287,b-9,w-9,57,"flax");for(let C=0;C<5;C++){let N=(S?w:b)/5;y("Upholstered headboard",S?d+b-100:d+C*N,S?_+C*N:_+w-100,328,S?100:N-4,S?N-4:100,B?352:787,"flax",42);let G=[];for(let Y=0;Y<=20;Y++){let ee=5+Y*(N-15)/20;G.push(S?[d+b-82,_+C*N+ee,1107]:[d+C*N+ee,_+w-82,1107])}X("Headboard seam",G,1.55,"flax",!1)}for(let C=0;C<2;C++){let N=S?d+b-378:d+430+C*820,G=S?_+430+C*820:_+w-378;Ee("Pillow",N,G,588,S?486:755,S?755:486,213,"bedding",105,S?-.18:0,.037),Ee("Cushion",N-(S?291:0),G-(S?0:300),625,S?248:644,S?644:248,297,C||t===2||t===3?"cream":k,107,S?-.23:0)}for(let C=0;C<2;C++){let N=C?"flax":"bedding";le(C?"Throw":"Duvet",l?C?108:184:C?58:88,l?204:93,(G,Y)=>D(C,G,Y),N);for(let G of C?[.004,.015,.028,.951,.968,.992]:[.002,.989,.997]){let Y=[];for(let ee=0;ee<=112;ee++){let fe=D(C,G,ee/112);fe[2]+=.7,Y.push(fe)}X(C?"Tone-on-tone border":"Rolled hem",Y,C?1.91:2.57,C&&(G>.93||G<.014)?"cream":N,!1)}if(C)for(let G of[0,1]){let Y=f?23:66;for(let ee=0;ee<Y;ee++){let[fe,Pe,ve]=D(C,(ee+.5)/Y,G),be=32+17*ge(ee*.4+9*G)+6*Se(ee*.7),Le=G?1:-1;X("Knotted fringe",[[fe,Pe,ve],[fe+Le,Pe+Le,ve-7],[fe+4*ge(ee),Pe+3*Se(ee),ve-be]],1.7,N,!1),(l||!f)&&de("Fringe knot",fe,Pe,ve-7,4.7,5.1,6,N)}}else for(let G of[.004,.996])X("Return hem",Array.from({length:87},(Y,ee)=>D(C,ee/86,G)),2.3,"bedding",!1)}if(!B&&S){y("Headboard light",8170,_-53,1154,30,w+276,14,"led"),y("Shelf reveal",8155,_-62,1166,50,w+296,20,"aged");for(let C of[_-190,_+w+190]){let N=C<_,G=N?_-64:C,Y=N?8242:8173;y("Reading control",Y,G-44,N?907:765,28,90,66,"aged",4),y("Dimmer",Y-6,G-12,N?924:782,8,32,32,"umber",6)}for(let C=0;C<8;C++){if(!C){y("Head wall",8200,_-246,1230,70,266,1470,"stone",3);continue}y("Head wall",8200,_-246+270*C,C===7?0:1120,70,266,C===7?2700:1580,C===7?"stone":A,3)}for(let C of[_-199,_+w+195])C>_?(he("Nightstand",7950,C,0,165,453,A,130,40),he("Cap",7950,C,453,179,30,"stone"),y("Notebook",7881,C-87,483,122,174,19,"flax",5,.097),y("Bookmark",7903,C-39,502,9,132,1,"rust",0,.097)):(y("Charging pad",d+1713,C-62,o===2?760:765,112,139,6,"umber",13),y("Mobile",d+1728,C-72,o===2?766:771,78,158,9,"aged",8),y("Dark screen",d+1730,C-69,o===2?775:780,74,151,2,"screen",6)),vt(7950,C,1190),de("Globe",7950,C,1120,148,148,148,"led"),C>_?y("Socket",8173,C-46,644,28,90,90,"coal",6):y("Socket",8242,_-107,795,28,90,90,"coal",6)}}(g==="closet"||g==="shelf")&&Dt(d,_,b,w,O,E)}function He(g,d,_,b,w,z=1595,O=7){let V=w+z-112,E=d+b*.5;X("Rail",[[g+17,E,V],[g+_-17,E,V]],12,"aged",!1);for(let S=0;S<O;S++){let D=g+66+(_-127)*S/(O-1),C=z*(.65+.204*(.55+.45*ge(S*8.477))),N=Se(S*4.63)*17,G=["bedding","flax","umber","ocean","cream","plaster","rust","bedding"][S%8],Y=b-106;X("Hook",[[D,E+21,V-5],[D,E+13,V+16],[D,E-15,V+17],[D,E-18,V+1],[D,E,V-16],[D,E,V-53]],3,"nickel"),X("Hanger",[[D,E-Y*.47,V-161],[D,E-Y*.3,V-125],[D,E,V-51],[D,E+Y*.3,V-125],[D,E+Y*.47,V-161]],9,A);let ee=(ve,be)=>{let Le=ve*2*Ce,Je=Math.max(0,ge(Ce*be)),St=1-.12*(1-be)*Se(8*be),it=1.2+.68*Se(S),kt=V-61-C*be-92*mn(-12*be)*xi(ge(Le))+9.1*Se(4*Le+5*be)*be*be,nt=.38+.61*(1-mn(-34*be))-.09*Je,pt=E+ge(Le)*Y*.502*nt+13*ge(6*be+S)*be;return[D+N*be+Se(Le)*(21+St*6+4*Se(4*Le))+(3+4*be)*ge(9*Le+be*it+S),pt,kt]};le("Tailored clothing",l?40:20,l?36:13,ee,G);let fe=(ve,be)=>{let[Le,Je,St]=ee(ve,.088+be*.55);return[Le,Je,St]},Pe=[];for(let ve=0;ve<=12;ve++){let be=ee(.79,.076+.58*ve/12);be[1]-=4,Pe.push(be)}if(X("Sleeve seam",Pe,1.9,"taupe",!1),S%3===1)for(let ve=0;ve<4;ve++){let be=ee(.752,.177+.064*ve);de("Button",be[0],be[1]-3,be[2],9,5,9,"nickel")}}}function _t(g,d,_,b,w=-1){let z=["suede","cream","umber","coal","rust","taupe"][(b+9+2*Math.floor(b/4))%6],O=252+(b+3)*41%67,V=127+9*(b%4),E=154+11*(b%4);if(b%4===0){y("Linen box",g-104,d-148,_,208,296,175,"flax",10),y("Lift lid",g-109,d-152,_+161,218,304,26,"cream",6),y("Index",g+105*w-2,d-46,_+87,4,92,41,"aged",3),y("Label",g+107*w-2,d-42,_+93,4,84,30,"paper",2);return}let S=(C,N)=>{let G=2*Ce*C,Y=Le=>Math.sign(Le)*Math.pow(xi(Le),.29),ee=(.96-.16*N+.024*Se(N*5+G*3))*V*.5,fe=(.91+(b%3===0?-.16:.13)*N)*O*.5,Pe=g+ee*Y(Se(G))*(1-N*.15*ge(G)**2),ve=d+fe*Y(ge(G)),be=_+3+N*E+9*N*N*ge(G)**2;return[Pe,ve,be]};le("Hand-stitched bag",l?56:32,12,S,z),y("Base",g-V*.45,d-O*.415,_,V*.9,O*.83,11,"umber",4);let D=[];for(let C=0;C<=45;C++)D.push(S(C/45,1));X("Leather trim",D,3.3,"umber",!1);for(let C of[w===1?.134:.366,w===1?.866:.634]){let N=[];for(let G=0;G<=16;G++)N.push(S(C,G/16));X("Saddle piping",N,2.6,"umber",!1)}if(b%3===0){let C=(N,G)=>{let Y=.14+.86*G,ee=N-.5,fe=E*(1-.359*Y)+30*ee*ee;return[g+w*(V*(.446+.072*G)+6*Se(N*Ce)),d+O*.707*ee,_+fe]};le("Leather flap",18,8,C,z),X("Flap welting",Array.from({length:31},(N,G)=>C(G/30,1)),1.9,"aged",!1)}else if(b%3===1){let C=d+O*.27;X("Purse strap",[[g+w*58,C,_+E],[g+w*86,C-4,_+E-21],[g+w*91,C-1,_+E-59]],2.6,"aged"),y("Hanging luggage tag",g+w*91-4,C-14,_+E-118,7,29,61,"suede",3),de("Small pin",g+w*95,C,_+E-59,5,7,7,"nickel")}for(let C of[-1,1]){let N=g+V*.327*C,G=(Y,ee)=>[N,d+Y,_+E+ee];X("Rolled handle",[G(-O*.27,-17),G(-O*.22,47),G(-O*.12,85),G(O*.12,85),G(O*.22,47),G(O*.27,-17)],6,"umber");for(let Y of[-1,1])y("Keeper",N-7,d+Y*O*.26-9,_+E-34,14,18,44,"umber",5),de("Rivet",N+9*C,d+Y*O*.26,_+E-24,6,8,8,"nickel")}y("Clasp",g+V*.436*w-6,d-19,_+E*.62,13,38,24,"nickel",4),y("Lock",g+V*.48*w-4,d-6,_+E*.65,9,12,13,"aged",3)}function lt(g,d,_,b,w,z){let O=Math.round(b/478),V=b/O,E=g<6e3?1:-1;z==="k"&&(E=-1,O=2,V=b/2);let S=g+(E===1?_-54:55),D=B?995:w;y("Back",E===1?g:g+_-24,d,0,24,b,D,A);for(let C=0;C<O;C++){let N=d+V*C;for(let G of[0,1])y("Upright",g,N+G*(V-16),0,_,16,D,A);for(let G=65;G<D;G+=364){if(y("Shelf",g,N,G,_,V,21,A,3),y("Linear light",S,N+21,G-5,11,V-42,6,"led"),G+303>D)continue;let Y=g+_/2,ee=N+V/2;if(z==="k")for(let fe=0;fe<3;fe++)he("Pantry jar",Y,ee-115+fe*115,G+22,49,142,"smoke"),he("Lid",Y,ee-115+fe*115,G+164,51,17,A);else if(_>500)for(let fe=0;fe<3;fe++)Ee("Fold",Y,ee,G+58+fe*63,382,305,64,fe===0?"flax":"bedding",30);else _t(Y,ee,G+21,C+Math.floor(G/364)*3,E)}}}function Dt(g,d,_,b,w,z){if(_<b)return lt(g,d,_,b,w,z);let O=z==="d",V=O?5:2,E=_/V,S=B?995:w;y("Back panel",g,d+b-24,61,_,24,S-61,A);for(let D=0;D<=V;D++)y("Gable",g+Math.min(D*E,_-16),d+(O?0:61),41,16,b-(O?0:61),S-41,A);for(let D of B?[43,970]:[43,2040,S-29])y("Shelf",g,d+(O?0:61),D,_,b-(O?0:61),24,A,2);if(y("Shadow",g+14,d+65,0,_-28,b-96,44,"umber"),O){B||y("Line of light",g+16,d+27,2028,_-32,14,12,"led");for(let D=0;D<V;D++){let C=g+D*E+20,N=E-41;if(B||(y("Seasonal storage",C+45,d+94,2064,N-97,b-181,274,"flax",15),y("Leather loop",C+N/2-42,d+85,2200,84,19,24,"umber",5)),(D===0||D===2)&&(B?y("Clothes",C+37,d+71,93,N-74,b-142,841,"flax",9):He(C,d,N,b,81,1895,7)),D===1||D===3){for(let G=0;G<4;G++){let Y=69+G*202;me((D===1?["knits","belts","trinkets","wardrobe"]:["linenBase","linenSecond","linenDrawer","linenTop"])[G],[0,-383,0],()=>{y("Drawer front",C,d,Y,N,25,198,A,4),y("Pull",C+N/2-61,d-14,Y+138,122,18,10,"nickel",3),y("Bottom",C+15,d+26,Y+17,N-30,b-115,16,"taupe");for(let ee of[C+10,C+N-24])y("Runner",ee,d+26,Y+17,16,b-115,125,"taupe");if(y("Back",C+15,d+b-89,Y+17,N-30,16,126,"taupe"),D===1&&G===2&&!B){y("Felt insert",C+30,d+49,Y+35,N-64,391,9,"moss",7);for(let ee=0;ee<=3;ee++)y("Velvet separator",C+33+ee*(N-84)/3,d+46,Y+41,7,390,32,"taupe",3);for(let ee=0;ee<3;ee++)y("Cross rail",C+35,d+42+191*ee,Y+41,N-88,9,32,"taupe",3);for(let ee=0;ee<6;ee++){let fe=C+114+ee%3*161,Pe=d+139+188*Math.floor(ee/3);if(ee===5)y("Leather watch strap",fe-9,Pe-77,Y+45,18,153,6,"suede",3),he("Watch case",fe,Pe,Y+50,21,8,"nickel"),he("Dial enamel",fe,Pe,Y+58,18,2,"porcelain"),y("Minute hand",fe-1,Pe-13,Y+60,1,14,1,"coal",0,.075),y("Hour hand",fe-9,Pe-1,Y+60,10,1,1,"coal");else{let ve=new qi(ee===3?.043:.029,.0026,8,39);ve.rotateX(Ce/2),j(ve,fe,Pe,Y+47,ee%2?"steel":"nickel","Bracelet"),de("Gemstone",fe,Pe+(ee===3?43:29),Y+52,14,11,9,ee%2?"ocean":"porcelain")}}}else if(D===1&&G===1&&!B)for(let ee=0;ee<6;ee++){let fe=C+114+ee%3*161,Pe=d+142+186*Math.floor(ee/3),ve=["coal","suede","umber","cream","umber","coal"][ee];$("Rolled belt",fe,Pe,Y+33,[[51,0],[67,0],[67,38],[51,38],[51,0]],ve);for(let be=51;be<68;be+=5)$("Leather edge",fe,Pe,Y+71,[[be,0],[be+1,0],[be+1,1],[be,1]],"aged");y("Buckle",fe-21,Pe+67,Y+35,42,5,34,"nickel",3)}else if(!B)for(let ee=0;ee<4;ee++){let fe=C+80+(N-48)*ee/4,Pe=(D===1?["flax","rust","ocean","bedding"]:["bedding","cream","flax","cream"])[ee];Ee(D===1?"Knitwear":"Rolled linen",fe,d+226,Y+87,111,347,103,Pe,43),f||(Ee("Fold edge",fe,d+84,Y+97,96,70,52,Pe,22),X("Hem",[[fe-42,d+72,Y+125],[fe,d+67,Y+132],[fe+41,d+72,Y+125]],1.6,"taupe"))}})}if(y("Shelf",C,d,886,N,b,22,A),!B&&D===1&&He(C,d,N,b,906,1120,6),!B&&D===3)for(let G=0;G<3;G++){y("Shelf",C,d,1240+358*G,N,b,22,A);for(let Y=0;Y<3;Y++)Ee("Folded linen",C+296,d+256,954+358*G+Y*81,372,373,89,Y===0?"flax":"bedding",37)}}if(D===4)for(let G=0;G<(B?2:4);G++)y("Return shelf",C,d,494+G*471,N,b,20,A),y("Travel case",C+31,d+133,72+G*471,N-68,330,374,"flax",21),y("Leather loop",C+N/2-47,d+123,342+G*471,94,19,18,"umber",4)}}else{for(let D=0;D<2;D++){let C=g+D*E+25;if(D===0){for(let N=0;N<2;N++){y("Removable shoe rack",C,d+79,225+N*170,E-51,b-114,16,A,3);for(let G=0;G<2;G++){let Y=C+159+G*143,ee=242+170*N,fe=N?"umber":"suede";if(Ee("Shoe sole",Y,d+222,ee+11,111,264,22,"coal",10),Ee("Vamp",Y,d+186,ee+41,109,196,64,fe,31),Ee("Counter",Y,d+292,ee+53,98,112,94,fe,31),Ee("Insole",Y,d+297,ee+97,73,82,14,"umber",7),!f)for(let Pe=0;Pe<4;Pe++){let ve=d+163+Pe*20,be=ee+72+Math.max(0,Pe-2)*10;X("Lacing",[[Y-29,ve-14,be-6],[Y,ve,be+1],[Y+29,ve+7,be-6]],2,N?"suede":"cream")}}}if(!B){X("Pull-out rod",[[C+230,d+94,1834],[C+230,d+365,1834]],12,"steel",!1),y("Rod end",C+213,d+90,1815,34,15,41,"aged",6);for(let N=0;N<3;N++){let G=d+134+88*N,Y=C+230,ee=1799,fe=["flax","suede","ocean"][N];X("Jacket hook",[[Y-17,G,ee+28],[Y-4,G,ee+51],[Y+17,G,ee+31],[Y,G,ee-12],[Y,G,ee-34]],3,"aged"),X("Hanger",[[Y-202,G,ee-121],[Y,G,ee-32],[Y+202,G,ee-121]],9,A);let Pe=(be,Le)=>{let Je=2*Ce*be;return[Y+(195-121*mn(-24*Le)+9*ge(Je*5+Le*6))*ge(Je),G+(28+7*Se(6*Je+6*Le))*Se(Je)+4*ge(Je*9+4*Le),ee-47-(912+N*87)*Le-91*mn(-24*Le)*xi(ge(Je))+Le*Le*7*ge(8*Je)]};le("Winter coat",l?50:23,l?48:16,Pe,fe);for(let be of[-1,1]){let Le=function(St,it){let kt=2*Ce*St,nt=151+22*ge(4.22*it+.12)-14*it+6*ge(8.1*it+be),pt=4.6*ge(13*it+kt*4+N)*Math.max(0,ge(Ce*it))+.9*ge(31*it+3*kt),zt=46-13*it+pt+5*Se(6*it),U=Math.exp(-((it-.619)**2)/.02);return[Y+be*(nt+zt*Se(kt)),G-15-8*ge(1.8*it)+(31-11*it+.68*pt)*ge(kt)-4*U,ee-91-(542+21*N)*it-37*mn(-14*it)*(1+Se(kt))+3*Se(4*kt)+3*U*ge(29*it)]};le("Shaped sleeve",l?34:18,l?52:21,Le,fe);for(let St of[0,.92,.989])X("Cuff stitch",Array.from({length:30},(it,kt)=>Le(kt/29,St)),St===0?2:1.62,fe,!1);if(!f){X("Sleeve welt",Array.from({length:26},(St,it)=>Le(.665,it/25)),1.35,"taupe",!1);for(let St of[.901,.931,.961]){let it=Le(.78,St);de("Cuff button",it[0],it[1]-3,it[2],9,4,9,"aged")}}let Je=(St,it)=>[Y+be*(65+57*St),G-36+7*St-2*Se(it*Ce),ee-554+33*St+17*it];le("Pocket welt",10,4,Je,fe),X("Pocket",Array.from({length:10},(St,it)=>Je(it/9,0)),1.55,"taupe",!1),le("Turned collar",10,14,(St,it)=>[Y+be*((.818+.207*St)*(66-60*it)+23*ge(Ce*it)),G-39+17*mn(-9*it)-6*ge(it*Ce)+8*St,ee-49-203*it-28*ge(Ce*it)*St],fe)}X("Coat hem",Array.from({length:45},(be,Le)=>Pe(Le/44,.985)),1.62,fe,!1);let ve=[];for(let be=0;be<13;be++){let Le=be/12,Je=Pe(.51,.091+Le*.888);Je[1]-=2,ve.push(Je),be%2===1&&be<9&&de("Horn button",Je[0]+13,Je[1]-2,Je[2],15,5,15,"aged")}X("Button stand",ve,2.9,"taupe",!1);for(let be of[-1,1])X("Lapel",[[Y+be*53,G-26,ee-52],[Y+be*69,G-30,ee-143],[Y,G-32,ee-260]],6,fe)}}}else{y("Cleaning drip tray",C+8,d+78,68,465,283,14,"taupe",4),y("Vacuum head",C+14,d+118,83,242,153,52,"coal",18),y("Soft brush",C+19,d+111,90,228,64,27,"aged",7),he("Pivot",C+142,d+235,133,31,92,"umber",21),he("Stick vacuum",C+142,d+235,190,15,697,"steel"),he("Cyclone",C+142,d+235,873,59,195,"smoke",74),he("HEPA filter",C+142,d+235,930,31,128,"taupe");for(let N=0;N<5;N++)he("Rib",C+142,d+235,1017+11*N,64+2*N,5,"aged");if(B||(he("Vacuum motor",C+142,d+235,1064,78,116,"coal",73),he("Air outlet",C+142,d+235,1174,74,28,"nickel"),y("Charging dock",C+71,d+317,1008,143,49,185,"coal",7),X("Handle",[[C+148,d+227,1186],[C+224,d+222,1244],[C+269,d+224,1089],[C+220,d+218,1077]],13,"umber"),y("Power",C+402,d+356,1297,61,17,61,"ivory",4),X("Charger cable",[[C+423,d+355,1324],[C+321,d+343,1244],[C+185,d+343,1168]],4,"coal")),y("Folding mop",C+281,d+117,84,53,223,250,"ivory",21),he("Mop",C+311,d+196,330,13,B?646:1128,"steel"),he("Mop grip",C+311,d+196,B?887:1320,17,134,"moss"),y("Compact folded board",C+365,d+89,87,71,273,B?880:975,"flax",35),y("Legs",C+355,d+143,107,16,165,856,"aged",8),!B){for(let N of[1539,1782])y("Utility shelf",C,d+79,N,E-55,b-114,21,A,3);for(let N=0;N<2;N++)y("Brushes and bags",C+26+N*221,d+96,1561,201,224,163,N?"flax":"moss",13)}}B||(y("Upper shelf",C,d+79,2040,E-53,b-114,19,A,3),y("Seasonal box",C+18,d+118,2060,439,218,302,"flax",19),y("Pull tab",C+214,d+102,2241,63,21,33,"umber",7))}for(let D=0;D<2;D++)me(D===1?"hall":"hallCoats",[D===1?-E+18:E-19,0,0],()=>{let C=g+E*D,N=d+33-D*33;y("Pearl lacquer",C+1,N,48,E-(D?13:2),24,S-47,"ivory",4),y("Inset pull",C+(D?E-47:32),N-2,512,13,5,B?330:833,"aged",4)})}}if(J="Interior doors",!B){let g=function(_,b,w,z){y("Transom wall",_,b,2170,w,z,530,"plaster"),y("Reveal",_,b,2152,w,z,18,"taupe");for(let O of[b,b+z-12])y("Door stop",_,O,0,w,12,2154,"taupe")};g(5080,4270,120,590),g(1510,4410,115,520),g(1510,3360,115,520);let d=(_,b,w,z,O,V,E)=>{y("Sliding track",b-5,w,2190,64,O+V,37,"aged",5),me(_,[0,V,0],()=>{y("Door",b,w,9,z,O,2177,E,6);for(let S of[-3,z-4])y("Inset",b+S,w+O-66,860,6,41,198,"aged",4),y("Latch",b+S-1,w+O-59,869,8,25,180,"umber",3);for(let S of[43,O-103])y("Roller",b+4,w+S,2186,24,59,4,"steel");y("Kick",b-1,w+5,30,z+2,O-9,15,"nickel",2)})};d("roomDoor",o===2?4944:5025,3620,39,624,633,A),d("bathDoor",1640,3884,42,524,521,"ivory"),xe("wcDoor",[1495,3857,0],[0,-Ce/2,0],()=>{y("Door",1014,3838,10,481,34,2132,"ivory",5);for(let _ of[3834,3870])y("Catch",1057,_,919,59,5,95,"aged",2)}),y("Latch",1519,3369,849,20,21,157,"aged",3);for(let[_,b]of[[2215,3120],[1860,3120]])y("Reveal",_,b,2200,27,90,22,"taupe");y("Kitchen transom",1750,3130,2190,620,110,510,"plaster"),y("Entry cornice",1840,5050,2240,530,110,460,"plaster"),y("Storage side panel",1802,5152,1190,31,321,1220,A);for(let _ of[2960,3552])y("Jamb",_,5515,0,18,78,2165,"aged",4);x?.dir!==-1&&y("Entry lock",3439,5525,812,45,17,78,"coal",5),x?.dir!==-1&&y("Viewer",3260,5530,1510,20,20,20,"aged",9),y("Welcome mat",2974,4934,0,576,510,8,"flax",4)}if(J="Entrance",!B){y("Mirror",3595,5501,536,398,15,1650,"mirror",6),y("Key shelf",3595,5355,585,392,166,26,A,6),$("Key tray",3750,5430,611,[[0,0],[50,0],[70,27],[66,27],[46,5],[0,5]],"nickel"),y("Light",3585,5493,640,11,9,1512,"led");let g=new qi(.017,.002,7,28);g.rotateX(Ce*.5),j(g,3731,5426,618,"steel","Key ring");for(let w=0;w<2;w++)y("Key",3745+w*6,5413+16*w,618,40,7,3,"steel",1,.18+w*.41),y("Tooth",3774+w*6,5409+13*w,619,8,6,3,"steel",1);y("Boot shelf",3619,5173,99,336,317,19,A,6);for(let w of[0,1]){let z=3728+w*129;Ee("Slipper",z,5310,137,109,237,38,"flax",16),le("Slipper upper",16,11,(O,V)=>[z+51*Se(O*Ce),5208+121*V,141+59*ge(O*Ce)*(.67+.39*V)],"cream")}y("Upper shelf",1800,5110,1199,539,386,46,A,6),y("Cat supplies",1790,5180,1245,548,337,1140,"ivory",7),y("Cat supplies handle",2038,5168,1340,12,22,414,"nickel",5),y("Litter liner",1810,5498,0,510,18,1240,"wash"),y("Litter mat",1852,4679,1,428,226,8,"taupe",4),y("Scoop hook",1833,5391,723,19,101,11,"nickel",5),he("Scoop grip",1842,5421,518,14,211,"umber"),y("Scoop",1828,5372,361,25,101,161,"taupe",11);for(let w=0;w<5;w++)y("Scoop rib",1852,5379+w*18,389,3,9,73,"umber",1);let d=[5212,5258,4782][o],_=[5380,5230,5030][o];y("Dressing mirror",6422,_+.2,171,751,3.5,1982,"mirror",1);for(let w of[6412,7173])y("Inset nickel trim",w,_,162,10,5,2e3,"aged",2);for(let w of[162,2153])y("Inset nickel trim",6413,_,w,767,5,9,"aged",2);y("Dressing lantern",6391,_,248,11,6,1826,"led",2),y("Dressing lantern",7193,_,248,11,6,1826,"led",2),y("Mirror rocker",7271,_,1023,65,10,63,"aged",3);let b=_-100;for(let w of[0,1]){let z=he("Night robe hook",7795+187*w,b-28,1490+116*w,18,48,"aged",27);z.rotation.x=Ce/2,y("Hook plate",7765+187*w,b-6,1509+116*w,60,7,53,"aged",2)}y("Track",5200,d,2261,2150,63,17,"nickel");for(let w of[0,54])y("Track profile",5200,d+w,2250,2150,8,12,"nickel");me("screen",[-978,0,0],()=>{y("Slider",6190,d,0,982,48,2249,A,5),y("Pull",6231,d-18,895,15,23,520,"nickel",5),y("Steel foot",6190,d-3,17,982,6,9,"aged",2);for(let w of[6230,6970])y("Carrier",w,d+12,2249,61,21,10,"aged",2)});for(let w of[3510,4950])y("Switch",o===2&&w===3510?4994:5056,w,908,24,63,84,"coal",5);y("Switch",2456,4151,908,24,63,84,"coal",5),y("Switch",2400,3240,908,60,24,84,"coal",5)}J="Bath";for(let[g,d,_,b,w,z,O]of e){if(g==="bath"||g==="basin"||g==="tray"){let V=g==="tray",E=g==="basin",S=E?53:V?42:110;if(E){y("Counter",d-8,_-10,710,b+16,w+20,32,"stone",8);for(let N of[d,d+b-18])y("Waterproof panel",N,_,242,18,w-26,468,A,6);for(let N of[242,695])y("Waterproof shelf",d+18,_,N,b-36,w-26,15,A,2);y("Drain guard",d+21,_,257,b-42,18,436,"umber",4),he("Trap",d+255,_+130,491,28,223,"steel"),X("Waste pipe",[[d+255,_+135,555],[d+255,_+109,490],[d+255,_+28,491]],20,"steel");for(let N=0;N<2;N++)me(N?"washCare":"washTowels",[0,225,0],()=>{let G=N?454:246;y("Basin drawer",d+2,_+w-24,G,b-4,24,N?253:203,A,7),y("Recessed lip",d+64,_+w-2,G+(N?237:187),b-128,6,7,"aged",3);for(let Y of[d+28,d+b-42])y("Slide",Y,_+37,G+31,12,247,77,"steel",3);for(let Y=0;Y<2;Y++){let ee=d+41+Y*264;if(y("Tray",ee,_+41,G+25,161,246,16,A,2),N)for(let fe=0;fe<2;fe++)he("Daily care",ee+68,_+117+96*fe,G+41,32,115+14*fe,Y?"flax":"porcelain"),he("Closure",ee+68,_+117+96*fe,G+156+14*fe,21,17,"nickel");else for(let fe=0;fe<2;fe++)Ee("Hand towel",ee+83,_+170,G+73+fe*49,148,213,55,fe?"bedding":"flax",23)}})}V||y("Base",d+37,_+37,E?740:0,b-74,w-74,E?18:144,"porcelain",8);let D=V?31:E?765:174,C=[[32,V?0:E?740:10],[17,V?3:E?742:20],[8,V?11:E?751:40],[2,O-18],[1,O-7],[3,O-3],[6,O-1.2],[10,O],[15,O-1],[18,O-3],[19,O-6],[20,O-13],[23,D+33],[24,D+18],[29,D+9],[38,D+2],[52,D],[61,D-.5]];if(le("Rounded vessel",128,C.length-1,(N,G)=>{let[Y,ee]=C[Math.round(G*(C.length-1))],fe=b*.5-Y,Pe=w*.5-Y,ve=Math.min(fe,Pe,S-Y*.42),be=N*4,Le=be%1,Je=Math.floor(be)%4,St=(Je+Le)*Ce*.5,it=d+b*.5+(Je===3||Je===0?1:-1)*(fe-ve)+Se(St)*ve,kt=_+w*.5+(Je<2?1:-1)*(Pe-ve)+ge(St)*ve;return[it,kt,ee]},V?"taupe":"porcelain"),y("Basin floor",d+44,_+44,D-17,b-88,w-88,17,V?"taupe":"porcelain",7),!V){E?y("Mixer shelf",d+51,_+11,O-22,b-102,61,21,"porcelain",9):y("Mixer shelf",d+7,_+132,O-26,66,338,25,"porcelain",11);let N=d+b/2,G=_+w*(E?.48:.246);if(he("Plug surround",N,G,D,33,2,"aged",33,64),he("Waste seal",N,G,D+2,29,2,"umber",29,64),$("Popup plug",N,G,D+4,[[0,0],[26,0],[27,2],[26,3],[15,4],[0,4]],"nickel"),E){let Y=he("Overflow",d+b*.5-90,_+25,O-44,11,5,"aged");Y.rotation.x=Ce*.5;let ee=he("Slot",d+b*.5-90,_+28,O-44,8,2,"umber");ee.rotation.x=Ce*.5}}if(V&&(y("Litter",d+36,_+31,33,b-72,w-62,35,"wash",15),l))for(let N=0;N<282;N++)de("Granule",d+47+R()*(b-94),_+43+R()*(w-86),68,7,6,4,"flax");if(!V){let N=E?d+b/2+104:d+37,G=E?_+39:_+380;he("Mixer",N,G,O-16,18,45,"aged"),he("Trim ring",N,G,O+2,21,3,"nickel"),y("Lever",N-6,G-5,O+29,13,60,9,"nickel",4);let Y=E?d+b/2:d+34,ee=E?_+39:_+273;he("Faucet base",Y,ee,O-35,21,72,"nickel"),X("Steel fittings",[[Y,ee,O+24],[Y,ee,O+217],[Y+(E?0:152),ee+(E?112:0),O+221],[Y+(E?0:165),ee+(E?130:0),O+179]],11,"nickel");let fe=Y+(E?0:165),Pe=ee+(E?130:0);for(let[ve,be,Le,Je]of[["aged",14,174,15],["nickel",14.5,171,3],["steel",11,170,1.9],["coal",9,169,1]])he("Aerator",fe,Pe,O+Le,be,Je,ve,be,36);if(he("Rosette",Y,ee,O-1,25,6,"aged"),he("Line",Y,ee,O+33,21.2,1.5,"aged"),!B&&E){y("Light",d+16,4124,995,b-32,42,1100,"led",18),y("Mirror",d+31,4167,1010,b-62,18,1070,"mirror",8),y("Soap tray",d+20,_+2,O-4,147,84,12,A,6),he("Bottle",d+100,_+46,O+8,33,143,"umber"),he("Dispenser",d+100,_+46,O+151,12,24,"nickel"),y("Pump spout",d+97,_+46,O+169,8,39,7,"nickel",3),he("Ceramic pump collar",d+100,_+46,O+151,25,4,"aged"),he("Frosted band",d+100,_+46,O+45,33.3,69,"flax",33.3,56),he("Trim",d+100,_+46,O+51,33.6,1,"nickel",33.6,56);let ve=de("Stamp",d+100,_+79.4,O+92,13,2,13,"aged")}else if(!B){X("Rain shower",[[d+235,4186,911],[d+235,4186,2080],[d+235,4231,2160],[d+235,4560,2160]],12,"nickel"),he("Rain head",d+235,4560,2130,126,25,"nickel"),he("Rose",d+235,4560,2125,119,7,"steel");for(let ve=0;ve<4;ve++)for(let be=0;be<9+5*ve;be++){let Le=be*2*Ce/(9+5*ve);he("Nozzle",d+235+(26+25*ve)*ge(Le),4560+(26+25*ve)*Se(Le),2121,3,5,"coal",3,10)}y("Thermostat",d+147,4159,935,186,49,45,"aged",18);for(let ve of[d+165,d+300]){let be=he("Mixer tap",ve,4206,936,22,43,"nickel");be.rotation.x=1.57}y("Screen",d+b-53,4200,552,10,559,1620,"glass"),y("Trim",d+b-54,4759,552,14,12,1620,"nickel"),y("Bottom shoe",d+b-56,4197,548,19,576,13,"nickel",2);for(let ve of[692,1954])y("Shower hinge",d+b-64,4149,ve,36,75,81,"aged",4)}}}if(g==="wc"){y("Concealed tank",-189,3250,0,155,746,B?563:2580,A,7);let V=(E,S,D)=>le(E,l?128:68,S.length-1,(C,N)=>{let[G,Y,ee,fe]=S[Math.round(N*(S.length-1))],Pe=2*Ce*C,ve=Se(Pe),be=ge(Pe),Le=Y-ee+ee*ve,Je=ee*be;return ve<0&&(Le=Y-ee-(Y-ee-G)*(-ve)**.295,Je=ee*Math.sign(be)*xi(be)**.295),[Le,3577+Je,fe]},D);V("Ceramic pedestal",[[-13,285,1,133],[-27,337,92,134],[-33,377,133,141],[-34,414,151,155],[-34,457,164,203],[-34,484,177,255],[-34,497,183,316],[-34,500,183,374],[-34,499,182,391],[-33,494,179,398],[-31,483,170,401],[38,421,104,398]],"porcelain"),y("Pan fixture",-34,3430,220,114,290,171,"porcelain",31),V("Seat",[[22,473,173,405],[22,483,177,408],[22,484,177,416],[22,480,175,420],[63,391,128,420]],"porcelain"),V("Cover",[[-7,489,185,420],[-8,495,188,423],[-8,496,188,437],[-7,494,186,441],[-4,489,182,443],[51,405,135,445],[212,278,23,446],[238,239,.5,446.2]],"porcelain");for(let E of[3466,3688])he("Attachment",21,E,398,18,9,"steel"),y("Hinge",5,E-11,403,46,22,18,"steel",7);if(!B){y("Flush",-35,3477,910,20,201,113,"nickel",5);for(let E of[0,1]){let S=he("Flush button",-13,3530+E*92,964,E?22:34,6,"aged");S.rotation.z=1.57}y("Frame",-40,3271,66,8,9,2480,"led")}}}if(!B){y("Towel niche",-145,4630,1185,49,764,520,A,8),y("Towel niche glass",-96,4651,1213,35,721,469,"stone",4);for(let b=0;b<2;b++)y("Shelf",-66,4651,1210+b*466,118,724,16,"nickel");for(let b=0;b<3;b++)ze(-5+(b===1?8:0),4790+100*b,1227,[36,39,35][b],136+35*b,b%2?"porcelain":"umber",b===1);y("Light",-18,4654,1671,13,703,7,"led"),y("Veined wall",-189,4115,0,1690,37,2700,"patagonia"),y("Wall",-190,4146,0,52,1344,2700,"wash"),y("Light",-137,4152,10,14,21,2650,"led");for(let b of[3650,4840])$e(944,b);y("Accent",-31,3250,0,1540,29,2640,"patagonia");for(let b=0;b<3;b++)y("Shelf",-16,3320,1480+b*365,187,607,31,A,4);for(let b=0;b<3;b++){let w=he("Roll",87,3660+b*109,1510,51,111,"cream");w.rotation.z=Ce*.5;let z=he("Core",142,3660+b*109,1565,15,3,"taupe");z.rotation.z=Ce*.5;let O=he("Core light",142,3660+b*109,1566,12,3,"umber");O.rotation.z=Ce*.5}y("Wash light",8,3307,2176,13,619,18,"led"),y("Mount",573,3282,675,37,79,42,"nickel",8),y("Bar",550,3353,686,152,12,12,"aged",6);let g=he("Tissue",634,3366,627,56,121,"bedding");g.rotation.z=Ce/2;let d=he("Roll core",693,3366,682,15,4,"taupe");d.rotation.z=Ce*.5;let _=he("Roll pin",695,3366,686,10,4,"aged");_.rotation.z=Ce*.5,le("Paper",7,16,(b,w)=>[582+105*b,3423+3*ge(4*b+w),688-137*w-1.5*Se(21*b)],"paper"),he("Brush",211,3880,0,52,242,"umber"),he("Brush rod",211,3880,242,9,180,"nickel"),X("Towel rail",[[709,5443,1218],[1349,5443,1218]],10.5,"nickel",!1);for(let b of[716,1321])y("Rail mount",b,5442,1207,22,78,21,"nickel",5);for(let b of[0,1]){let O=function(V,E,S=!0,D=0){let C=S?-1:1,N=ge(E*2.17+b*3),G=z+256*V+3*ge(7*E+V)-4*E*N,Y=8.4+4.46*ge(18.77*V+1.4*E+b)+5*Se(20*V-1.3*E+b)+4*Se(43*V+2*E+b),ee=ge(Ce*V+.7*E)**2;return[G,5443+C*(16+(Y+7*ee)*(1-mn(-9*E))+D),1218-E*((S?483:442)+b*46)+E*4*Se(14*V+3*E)+E*(b?7:-4)*V]},w=b?"cream":"flax",z=749+282*b;for(let V of[!0,!1]){le("Towel",64,34,(E,S)=>O(E,S,V),w);for(let E of[.005,.995])X("Double hem",Array.from({length:41},(S,D)=>O(E,D/40,V)),1.67,w,!1);X("Turned edge",Array.from({length:74},(E,S)=>O(S/73,.997,V)),2.35,w,!1)}le("Towel",62,11,(V,E)=>[z+256*V+3*ge(V),5443-16*Se(Ce*E),1218+16*ge(Ce*E)],w);for(let V of[.846,.858,.892,.904,.971])X("Jacquard edge",Array.from({length:81},(E,S)=>O(S/80,V,!0,1.2)),1.66,b?"flax":"cream",!1);if(l)for(let V=0;V<34;V++){let[E,S,D]=O((V+.5)/34,.966,!0,2);X("Binding",[[E-1.7,S,D],[E+.8,S-.58,D+1],[E+2.8,S,D]],.55,"bedding",!1)}}}J="Light";for(let[g,d]of[[1140,510],[3780,498],[7e3,1800]])if(!B){y("Radiator",g-406,d-465,82,840,106,525,"ivory",12);for(let _=0;_<18;_++)y("Convector",g-398+_*46,d-363,108,28,9,469,"ivory",4)}
// No plan coordinates, door axes or walk paths are moved by this finish.
if(t===3) {
  for(const [room,x0,z0,y0,H,D,seed] of bayPlantList(o)){
    if(y0 && (B || x || m.has("ext")))continue;
    J=room;
    plantBayPalm(x0,z0,y0,H,D,seed);
  }
  if(!B && (!u||u==="bayWood")){
    J="Living";
    // A return of thin, warm walnut fins at the end of the concrete TV panel.
    const x0=Te?2730:4939;
    for(let j0=0;j0<10;j0++) y("Walnut rib",x0,903+j0*31,455,21,18,2244,"bayWalnut",3);
    J="Suite";
    const vanity=e.find(row=>row[0]==="desk");
    if(vanity){
      for(let j0=0;j0<6;j0++) y("Walnut rib",8246,vanity[2]+j0*29,770,24,18,1929,"bayWalnut",3);
    }
  }
}

if(!l&&!v)for(let g of[i,...i.children.filter(d=>d.isGroup)]){let d=new Map,_=new Yn,b=new q;for(let w of[...g.children]){if(!w.material||w.material.transparent||w.material.name==="mirror"||!w.visible)continue;let z=w.material.name;if(g===i){_.setFromObject(w).getCenter(b);let O=b.x,V=b.z,E=O<2.54?V<3.16?"kitchen":V<4.03?"wc":"bath":O<5.15?V<4.15?"lounge":"hall":V<1.32?"loggia":V>5.11?"closet":"bed";z+="@"+E}d.has(z)||d.set(z,[]),d.get(z).push(w)}for(let[w,z]of d){let[O,V]=w.split("@");if(z.length<2)continue;let E=z.map(C=>{C.updateMatrix();let N=C.geometry.clone();if(!N.index){let G=N.attributes.position.count,Y=G<65535?new Uint16Array(G):new Uint32Array(G);for(let ee=0;ee<G;ee++)Y[ee]=ee;N.setIndex(new Lt(Y,1))}return N.applyMatrix4(C.matrix),N.attributes.uv||N.setAttribute("uv",new Lt(new Float32Array(N.attributes.position.count*2),2)),N}),S=Kf(E);if(!S)continue;for(let C of z)g.remove(C),C.geometry.dispose();for(let C of E)C.dispose();let D=new xt(S,T[O]);D.name=O,D.userData.section=V,D.castShadow=!["sky","led"].includes(O),D.receiveShadow=!0,g.add(D)}}}var ul=class extends hi{constructor(){super();let e=new Un;e.deleteAttribute("uv");let t=new An({side:rn}),n=new An,s=new Zi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new xt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new xt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new xt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new xt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new xt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new xt(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new xt(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new xt(e,br(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let f=new xt(e,br(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let v=new xt(e,br(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let M=new xt(e,br(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);let x=new xt(e,br(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let m=new xt(e,br(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function br(i){let e=new Ei;return e.color.setScalar(i),e}var Zf={type:"change"},nh={type:"start"},Jf={type:"end"},fl=new ms,jf=new ln,o2=Math.cos(70*Ss.DEG2RAD),Jt=new q,En=2*Math.PI,Ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6,dl=class extends to{constructor(e,t=null){super(e,t),this.state=Ut.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new hn,this._lastTargetPosition=new q,this._quat=new hn().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new q,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new q,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l2.bind(this),this._onPointerDown=a2.bind(this),this._onPointerUp=c2.bind(this),this._onContextMenu=g2.bind(this),this._onMouseWheel=f2.bind(this),this._onKeyDown=d2.bind(this),this._onTouchStart=p2.bind(this),this._onTouchMove=m2.bind(this),this._onMouseDown=h2.bind(this),this._onMouseMove=u2.bind(this),this._interceptControlDown=_2.bind(this),this._interceptControlUp=x2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Ut.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===Ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Jt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<o2?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function a2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function l2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function c2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=Ut.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function h2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ut.DOLLY;break;case ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ut.ROTATE}break;case ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ut.PAN}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(nh)}function u2(i){switch(this.state){case Ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function f2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ut.NONE||(i.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jf))}function d2(i){this.enabled!==!1&&this._handleKeyDown(i)}function p2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ut.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ut.TOUCH_PAN;break;default:this.state=Ut.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ut.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ut.TOUCH_DOLLY_ROTATE;break;default:this.state=Ut.NONE}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(nh)}function m2(i){switch(this._trackPointer(i),this.state){case Ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ut.NONE}}function g2(i){this.enabled!==!1&&i.preventDefault()}function _2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $f={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Ds=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new oh(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new uh(e)}),this.register(function(e){return new fh(e)}),this.register(function(e){return new dh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new mh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new xh(e)}),this.register(function(e){return new yh(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new rh,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},gt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},ih="KHR_mesh_quantization",Fn={};Fn[Tn]=gt.NEAREST;Fn[wa]=gt.NEAREST_MIPMAP_NEAREST;Fn[bs]=gt.NEAREST_MIPMAP_LINEAR;Fn[cn]=gt.LINEAR;Fn[ur]=gt.LINEAR_MIPMAP_NEAREST;Fn[pi]=gt.LINEAR_MIPMAP_LINEAR;Fn[ai]=gt.CLAMP_TO_EDGE;Fn[Gi]=gt.REPEAT;Fn[Qs]=gt.MIRRORED_REPEAT;var Qf={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},y2=new rt,ed=12,v2=1179937895,b2=2,td=8,M2=1313821514,S2=5130562;function fo(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function w2(i){return new TextEncoder().encode(i).buffer}function T2(i){return fo(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function A2(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=Ss.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function sd(i){return Math.ceil(i/4)*4}function sh(i,e=0){let t=sd(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function nd(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function id(i,e){if(i.toBlob!==void 0)return new Promise(n=>i.toBlob(n,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}var rh=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+hr}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let p=new FileReader;p.readAsArrayBuffer(c),p.onloadend=function(){let f=sh(p.result),v=new DataView(new ArrayBuffer(td));v.setUint32(0,f.byteLength,!0),v.setUint32(4,S2,!0);let M=sh(w2(JSON.stringify(o)),32),x=new DataView(new ArrayBuffer(td));x.setUint32(0,M.byteLength,!0),x.setUint32(4,M2,!0);let m=new ArrayBuffer(ed),F=new DataView(m);F.setUint32(0,v2,!0),F.setUint32(4,b2,!0);let R=ed+x.byteLength+M.byteLength+v.byteLength+f.byteLength;F.setUint32(8,R,!0);let T=new Blob([m,x,M,v,f],{type:"application/octet-stream"}),A=new FileReader;A.readAsArrayBuffer(T),A.onloadend=function(){t(A.result)}}}else if(o.buffers&&o.buffers.length>0){let p=new FileReader;p.readAsDataURL(c),p.onloadend=function(){let f=p.result;o.buffers[0].uri=f,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new q;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new q;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===sn?function(M){return M<.04045?M*.0773993808:Math.pow(M*.9478672986+.0521327014,2.4)}:function(M){return M}}e instanceof gs&&(e=await this.decompressTextureAsync(e)),t instanceof gs&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),l=nd();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(s){c.drawImage(s,0,0,o,a);let f=n(e),v=c.getImageData(0,0,o,a).data;for(let M=2;M<v.length;M+=4)h.data[M]=f(v[M]/256)*256}if(r){c.drawImage(r,0,0,o,a);let f=n(t),v=c.getImageData(0,0,o,a).data;for(let M=1;M<v.length;M+=4)h.data[M]=f(v[M]/256)*256}c.putImageData(h,0,0);let p=(e||t).clone();return p.source=new ps(l),p.colorSpace=ri,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case gt.BYTE:case gt.UNSIGNED_BYTE:a=1;break;case gt.SHORT:case gt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===gt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=sd(s*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let v=n;v<n+s;v++){for(let M=0;M<e.itemSize;M++){let x;e.itemSize>4?x=e.array[v*e.itemSize+M]:(M===0?x=e.getX(v):M===1?x=e.getY(v):M===2?x=e.getZ(v):M===3&&(x=e.getW(v)),e.normalized===!0&&(x=Ss.normalize(x,e.array))),t===gt.FLOAT?h.setFloat32(u,x,!0):t===gt.INT?h.setInt32(u,x,!0):t===gt.UNSIGNED_INT?h.setUint32(u,x,!0):t===gt.SHORT?h.setInt16(u,x,!0):t===gt.UNSIGNED_SHORT?h.setUint16(u,x,!0):t===gt.BYTE?h.setInt8(u,x):t===gt.UNSIGNED_BYTE&&h.setUint8(u,x),u+=a}u%l!==0&&(u+=l-u%l)}let p={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(p.target=r),r===gt.ARRAY_BUFFER&&(p.byteStride=l),this.byteOffset+=c,o.bufferViews.push(p),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=sh(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=gt.FLOAT;else if(e.array.constructor===Int32Array)a=gt.INT;else if(e.array.constructor===Uint32Array)a=gt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=gt.SHORT;else if(e.array.constructor===Uint16Array)a=gt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=gt.BYTE;else if(e.array.constructor===Uint8Array)a=gt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=A2(e,n,s),c;t!==void 0&&(c=e===t.index?gt.ELEMENT_ARRAY_BUFFER:gt.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,s,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let p={mimeType:s},f=nd();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let v=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(v.translate(0,f.height),v.scale(1,-1)),e.data!==void 0){t!==fn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let x=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<x.length;m+=4)x[m+0]=e.data[m+0],x[m+1]=e.data[m+1],x[m+2]=e.data[m+2],x[m+3]=e.data[m+3];v.putImageData(new ImageData(x,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)v.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(id(f,s).then(x=>r.processBufferViewImage(x)).then(x=>{p.bufferView=x})):f.toDataURL!==void 0?p.uri=f.toDataURL(s):c.push(id(f,s).then(x=>new FileReader().readAsDataURL(x)).then(x=>{p.uri=x}));let M=a.images.push(p)-1;return h[u]=M,M}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Fn[e.magFilter],minFilter:Fn[e.minFilter],wrapS:Fn[e.wrapS],wrapT:Fn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof gs&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=r.textures.push(a)-1;return s.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(fo(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),s.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),s.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===Kt&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=n.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let T=0,A=e.material.length;T<A;T++)s.push(e.material[T].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=gt.LINES:e.isLineLoop?a=gt.LINE_LOOP:e.isLine?a=gt.LINE_STRIP:e.isPoints?a=gt.POINTS:a=e.material.wireframe?gt.LINES:gt.TRIANGLES;let l={},c={},h=[],u=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let v=null;for(let T in o.attributes){if(T.slice(0,5)==="morph")continue;let A=o.attributes[T];if(T=p[T]||T.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(T)||(T="_"+T),t.attributes.has(this.getUID(A))){c[T]=t.attributes.get(this.getUID(A));continue}v=null;let B=A.array;T==="JOINTS_0"&&!(B instanceof Uint16Array)&&!(B instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),v=new Lt(new Uint16Array(B),A.itemSize,A.normalized)):(B instanceof Uint32Array||B instanceof Int32Array)&&!T.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${T}" converted to type FLOAT.`),v=Ds.Utils.toFloat32BufferAttribute(A));let K=this.processAccessor(v||A,o);K!==null&&(T.startsWith("_")||this.detectMeshQuantization(T,A),c[T]=K,t.attributes.set(this.getUID(A),K))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let T=[],A=[],k={};if(e.morphTargetDictionary!==void 0)for(let B in e.morphTargetDictionary)k[e.morphTargetDictionary[B]]=B;for(let B=0;B<e.morphTargetInfluences.length;++B){let K={},P=!1;for(let I in o.morphAttributes){if(I!=="position"&&I!=="normal"){P||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),P=!0);continue}let W=o.morphAttributes[I][B],J=I.toUpperCase(),Z=o.attributes[I];if(t.attributes.has(this.getUID(W,!0))){K[J]=t.attributes.get(this.getUID(W,!0));continue}let j=W.clone();if(!o.morphTargetsRelative)for(let se=0,ne=W.count;se<ne;se++)for(let $=0;$<W.itemSize;$++)$===0&&j.setX(se,W.getX(se)-Z.getX(se)),$===1&&j.setY(se,W.getY(se)-Z.getY(se)),$===2&&j.setZ(se,W.getZ(se)-Z.getZ(se)),$===3&&j.setW(se,W.getW(se)-Z.getW(se));K[J]=this.processAccessor(j,o),t.attributes.set(this.getUID(Z,!0),K[J])}u.push(K),T.push(e.morphTargetInfluences[B]),e.morphTargetDictionary!==void 0&&A.push(k[B])}l.weights=T,A.length>0&&(l.extras={},l.extras.targetNames=A)}let M=Array.isArray(e.material);if(M&&o.groups.length===0)return null;let x=!1;if(M&&o.index===null){let T=[];for(let A=0,k=o.attributes.position.count;A<k;A++)T[A]=A;o.setIndex(T),x=!0}let m=M?e.material:[e.material],F=M?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let T=0,A=F.length;T<A;T++){let k={mode:a,attributes:c};if(this.serializeUserData(o,k),u.length>0&&(k.targets=u),o.index!==null){let K=this.getUID(o.index);(F[T].start!==void 0||F[T].count!==void 0)&&(K+=":"+F[T].start+":"+F[T].count),t.attributes.has(K)?k.indices=t.attributes.get(K):(k.indices=this.processAccessor(o.index,o,F[T].start,F[T].count),t.attributes.set(K,k.indices)),k.indices===null&&delete k.indices}let B=await this.processMaterialAsync(m[F[T].materialIndex]);B!==null&&(k.material=B),h.push(k)}x===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(T){T.writeMesh&&T.writeMesh(e,l)});let R=n.meshes.push(l)-1;return t.meshes.set(r,R),R}detectMeshQuantization(e,t){if(this.extensionsUsed[ih])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];$f[s]&&$f[s].includes(n)&&(this.extensionsUsed[ih]=!0,this.extensionsRequired[ih]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Ss.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=Ds.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let c=r[l],h=Pt.parseTrackName(c.name),u=Pt.findNode(t,h.nodeName),p=Qf[h.propertyName];if(h.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(h.objectIndex):u=void 0),!u||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',c.name);continue}let f=1,v=c.values.length/c.times.length;p===Qf.morphTargetInfluences&&(v/=u.morphTargetInfluences.length);let M;c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(M="CUBICSPLINE",v/=3):c.getInterpolation()===fs?M="STEP":M="LINEAR",a.push({input:this.processAccessor(new Lt(c.times,f)),output:this.processAccessor(new Lt(c.values,v)),interpolation:M}),o.push({sampler:a.length-1,target:{node:s.get(u),path:p}})}return n.animations.push({name:e.name||"clip_"+n.animations.length,samplers:a,channels:o}),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new Tt;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Lt(l,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();fo(a,[0,0,0,1])||(r.rotation=a),fo(l,[0,0,0])||(r.translation=l),fo(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),T2(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)});let o=t.nodes.push(r)-1;return s.set(e,o),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new hi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof hi?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},oh=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},ah=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},lh=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ch=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},hh=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},uh=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},fh=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},dh=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ph=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(y2)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},mh=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},gh=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},_h=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},xh=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},yh=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),l=new Tt,c=new q,h=new hn,u=new q;for(let f=0;f<s.count;f++)s.getMatrixAt(f,l),l.decompose(c,h,u),c.toArray(r,f*3),h.toArray(o,f*4),u.toArray(a,f*3);let p={TRANSLATION:n.processAccessor(new Lt(r,3)),ROTATION:n.processAccessor(new Lt(o,4)),SCALE:n.processAccessor(new Lt(a,3))};s.instanceColor&&(p._COLOR_0=n.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:p},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Ds.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){s.set(i.times.slice(0,l+1),0),s[l+1]=e,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Pt.parseTrackName(o.name),l=Pt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(er)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let f=new u.ValueBufferType(c*u.times.length);for(let v=0;v<u.times.length;v++)f[v*c+h]=u.values[v];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,t.push(u);continue}let p=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=p.evaluate(u.times[f]);for(let f=0;f<o.times.length;f++){let v=this.insertKeyframe(u,o.times[f]);u.values[v*c+h]=o.values[f]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new Lt(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let s=0;s<i.itemSize;s++)e.setComponent(t,s,i.getComponent(t,s));return e}};var oe=i=>document.getElementById(i),E2=Tf(),Ls=new hi,Re=new qt(36,1,.03,75),$t=new yn;Ls.add($t);var Di=new eo(16774890,2.15),Mh=new $r(16775930,14933978,1.78);Di.position.set(-4,11,-6);Di.castShadow=!0;Object.assign(Di.shadow.camera,{left:-8,right:8,top:8,bottom:-8});Di.shadow.mapSize.set(2048,2048);Di.shadow.bias=-25e-5;Di.shadow.normalBias=.012;Ls.add(Di,Mh);var dt,bn,ke=0,Ct=new URLSearchParams(location.search).has("bay")?3:new URLSearchParams(location.search).has("shore")?2:1,Sr=!0,po=!1;var tt=!1;var Pn=0,Vn=0,Bn=oe("space"),Mn=oe("stage"),pl=!1,Sn=!1,yt={},On=null,kn=null,zn=null,$n=null,Sh=null;function Gt(){if(!(pl||!dt||!Mn.clientWidth)){for(let i of yi)i.visible=Re.position.distanceTo(i.position)<(i.userData.range||3.14)&&(!i.userData.zone||Re.position.x>2.5&&Re.position.x<5.14);tt&&Sh&&Sh(Re,yi),dt.render(Ls,Re),R2(),Xf(oe("metrics"),Re,ke)}}function cd(){dt.setPixelRatio(Sn?Math.min(devicePixelRatio,1.15):Math.min(devicePixelRatio,1.65)),dt.shadowMap.enabled=!Sn,oe("quality").setAttribute("aria-pressed",!Sn),oe("quality").textContent=Sn?"\u041B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C":"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C"}oe("quality").onclick=()=>{dt&&(Sn=!Sn,cd(),Ui(),gl(),Ns(Sn?"\u041C\u0435\u043D\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E":"\u0420\u0435\u043B\u044C\u0435\u0444 \u0438 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u0430\u0445"))};function C2(){if(dt)return;dt=new al({canvas:Bn,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});let i=dt.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");Sn=Boolean(window.matchMedia?.("(max-width: 940px), (pointer: coarse)").matches || navigator.connection?.saveData) || !!(e&&/swiftshader|llvmpipe/i.test(i.getParameter(e.UNMASKED_RENDERER_WEBGL)));let t=new URLSearchParams(location.search);t.has("hq")&&(Sn=!1),t.has("eco")&&(Sn=!0),cd(),dt.shadowMap.autoUpdate=!1,dt.shadowMap.type=da;let n=new _r(dt),s=new ul;Ls.environment=n.fromScene(s,.042).texture,n.dispose(),s.dispose(),dt.toneMapping=ba,dt.toneMappingExposure=1.05,bn=new dl(Re,Bn),bn.maxPolarAngle=1.5,bn.minDistance=1.5,bn.maxDistance=32,bn.addEventListener("change",Ah),new ResizeObserver(gl).observe(Mn);let r=null;Bn.addEventListener("pointerdown",u=>{tt||Xt!==1||u.button!==0||(r=u.isPrimary?[u.clientX,u.clientY,u.pointerId]:null)}),Bn.addEventListener("pointerup",u=>{if(!r||tt||Xt!==1||u.pointerId!==r[2])return;let[p,f]=r;if(r=null,Math.hypot(p-u.clientX,f-u.clientY)>4)return;let v=Bn.getBoundingClientRect(),M=new lr;M.setFromCamera(new Fe((p-v.left)*2/v.width-1,1-2*(f-v.top)/v.height),Re);let x=M.ray.intersectPlane(new ln(new q(0,1,0),-.32),new q);!x||x.x<-.18||x.x>8.28||x.z<-.21||x.z>(x.x>5.12?6.93:5.52)||Qt(ud(x.x,x.z))});let o,a,l=0,c=new Map,h=()=>{let[u,p]=[...c.values()];return Math.hypot(u[0]-p[0],u[1]-p[1])};Bn.onpointerdown=u=>{tt&&(Li(),Bn.setPointerCapture(u.pointerId),o=[u.clientX,u.clientY],a=o,c.set(u.pointerId,o),c.size>=2&&(l=h(),a=null))},Bn.onpointerup=Bn.onpointercancel=u=>{u.type==="pointerup"&&tt&&!Rn.data&&a&&Math.hypot(u.clientX-a[0],u.clientY-a[1])<5&&L2(u),a=o=null,c.delete(u.pointerId)},Bn.onpointermove=u=>{if(!tt||!c.has(u.pointerId))return;let p=[u.clientX,u.clientY];if(c.set(u.pointerId,p),c.size>=2){let f=h();l>0&&f>0&&(oe("zoom").value*=f/l,oe("zoom").oninput()),l=f}else o&&(Pn-=(u.clientX-o[0])*.005,Vn=Math.min(1.25,Math.max(-1.25,Vn-(u.clientY-o[1])*.004)),Fs());o=p},Bn.addEventListener("wheel",u=>{tt&&(u.ctrlKey||document.body.classList.contains("expanded"))&&(u.preventDefault(),oe("zoom").value=Number(oe("zoom").value)*Math.exp(-u.deltaY*.0015),oe("zoom").oninput())},{passive:!1})}var Us=null;function _o(){if(Us){let i=Math.min(1.3333333333333333,Math.max(1.04,Re.aspect)),e=Number(oe("zoom").value);Re.fov=2*Math.atan(18/(Us[5]*i*e))*180/Math.PI,Re.updateProjectionMatrix(),Re.projectionMatrix.elements[9]=2*Us[6]*i*e,Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert()}else Re.updateProjectionMatrix()}function gl(){!dt||!Mn.clientWidth||(Re.aspect=Mn.clientWidth/Mn.clientHeight,_o(),dt.setSize(Mn.clientWidth,Mn.clientHeight,!1),Gt())}function Fs(){Re.rotation.order="YXZ",Re.rotation.set(Vn,Pn,0),Gt()}function hd(i){if(tt=Number(i)>0,Re.fov=tt?Re.aspect<1?68:53:36,Re.updateProjectionMatrix(),bn.enabled=!tt,oe("motion").hidden=!tt,tt){let[e,t,n]=[[0,0,0],[3.39,5.32,-.15],[2.03,3.24,.58],[3.93,4.7,0],[5.64,4.85,-.8],[5.82,5.73,-1.84],[3.16,3.92,-2.35],[1.47,4.86,1.26],[1.84,3.61,1.56],[5.69,.53,-1.57]][+i];new URLSearchParams(location.search).has("archivecam")&&([e,t,n]={1:[3.3,5.32,0],5:[5.36,5.73,-1.84],7:[1.66,4.77,1.44]}[i]||[e,t,n]),+i==2&&([e,t,n]=ke===1?[.788,2.865,-.828]:[.788,2.256,-.897],Re.aspect<.86&&([e,t,n]=ke===1?[.78,2.866,-.865]:[.772,2.288,-.911])),Re.position.set(e,+i==2?1.256:1.53,t),Pn=n,Vn=[0,-.19,-.294,-.21,-.32,-.17,-.36,-.69,-.66,-.16][i],Fs()}else{let e=Math.max(1,1.03/Re.aspect);Re.position.set(4+2.5*e,11.4*e,3.35+10.95*e),bn.target.set(4,0,3.35),bn.update()}Gt()}var wr=["\u0412\u0445\u043E\u0434","\u041A\u0443\u0445\u043D\u044F","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u0422\u0443\u0430\u043B\u0435\u0442","\u041B\u043E\u0434\u0436\u0438\u044F"],Mr=!1,Xt=1,vn=!1,mo=null,Ch,ts=new Set,wh,Th,oi=[],Ht=oe("overview").getContext("2d");function R2(){if(!(!tt||!dt)){Ht.clearRect(0,0,270,234),Ht.save(),Ht.translate(18,16),Ht.scale(.027,.027);for(let[i,e,t,n,s]of _i[ke])Ht.fillStyle=["wall","partition","rail","glass"].includes(i)?"#54493f":"#cbb8a5",i==="table"&&e<2480?(Ht.beginPath(),Ht.arc(e+n/2,t+s/2,n/2,0,Math.PI*2),Ht.fill()):i!="lintel"&&Ht.fillRect(e,t,n,s);Ht.translate(Re.position.x*1e3,Re.position.z*1e3),Ht.rotate(-Pn),Ht.fillStyle="#10615c55",Ht.beginPath(),Ht.moveTo(0,0),Ht.arc(0,0,1630,-2.16,-1),Ht.fill(),Ht.fillStyle="#0c5556",Ht.beginPath(),Ht.arc(0,0,290,0,Math.PI*2),Ht.fill(),Ht.restore()}}function vh(i,e){return i<0||e<0||i>8.2||e>(i>5.18?6.85:5.45)?!1:!oi.some(([t,n,s,r,o])=>o?Math.hypot(i-t,e-n)<o+.135:Math.hypot(Math.max(0,t-i,i-t-s),Math.max(0,n-e,e-n-r))<.135)}function ud(i,e){return i>5.14?e<1.32?10:e>[5.33,5.18,4.98][ke]?6:5:i<1.64&&e>3.2?e<4.07?9:8:i<2.54&&e<3.19?3:i>2.54&&e<4.15?4:e>5.04&&i<3.6&&i>2.85?2:7}function Rh(i,e){if(!tt||Rn.data)return;Us&&(Us=null,oe("zoom").value=1,Re.fov=Re.aspect<1?68:53,_o()),vh(Re.position.x,Re.position.z)||hd(Xt-1);let t=Pn+i*Math.PI/2,n=Re.position;n.y+=(1.53-n.y)*Math.min(1,e*7);let s=n.x-e*Math.sin(t),r=n.z-e*Math.cos(t);if(!yt.balconyDoor&&s>5.66&&s<6.43&&r<1.784&&r>.68&&yo("balconyDoor",!1),!yt.balconyDoor&&s>5.66&&s<6.43&&Math.abs(r-1.18)<.14)return;vh(s,n.z)&&(n.x=s),vh(n.x,r)&&(n.z=r);let o=ud(n.x,n.z);if(Xt!==o){Xt=o,yl(),oe("state").textContent=wr[o-2],oe("quickrooms").value=o;for(let a of document.querySelectorAll("[data-room]"))a.setAttribute("aria-pressed",+a.dataset.room===o)}Fs()}function fd(i){if(!ts.size||!tt){wh=!1;return}let e=Math.min(.08,(i-Th)/1e3);Th=i;for(let t of ts)Rh(t,e*1.32);requestAnimationFrame(fd)}function dd(i){!tt||ts.has(i)||(Li(),ts.add(i),Rh(i,.052),wh||(wh=!0,Th=performance.now(),requestAnimationFrame(fd)))}var pd=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"];window.addEventListener("keydown",i=>{if(oe("lightbox").open||oe("panobox")?.open)return;if(i.code==="Escape"){if(Rn.data){Qt(Xt);return}if(document.body.classList.contains("settings")){Hn(!1);return}_l(!1)}let e=pd.indexOf(i.code);e>=0&&tt&&!Rn.data&&!["INPUT","SELECT"].includes(i.target.tagName)&&(i.preventDefault(),dd(e%4))});window.addEventListener("keyup",i=>ts.delete(pd.indexOf(i.code)%4));window.addEventListener("blur",()=>ts.clear());document.querySelectorAll("[data-move]").forEach(i=>{i.onpointerdown=e=>{i.setPointerCapture(e.pointerId),dd(+i.dataset.move)},i.onlostpointercapture=i.onpointerup=i.onpointercancel=()=>ts.delete(+i.dataset.move),i.onclick=e=>{e.detail||Rh(+i.dataset.move,.2)},i.oncontextmenu=e=>e.preventDefault()});oe("dims").onclick=()=>{Mr=!Mr,oe("metrics").hidden=!Mr,oe("dims").setAttribute("aria-pressed",Mr),Gt()};oe("overview").onclick=i=>qf(i,Qt);var P2=oe("expand").innerHTML;function Hn(i){document.body.classList.toggle("settings",i),oe("adjust").setAttribute("aria-expanded",i),i&&Li()}oe("adjust").onclick=()=>Hn(!document.body.classList.contains("settings"));oe("closeSettings").onclick=()=>Hn(!1);Bn.addEventListener("pointerdown",()=>{document.body.classList.contains("settings")&&Hn(!1)});function _l(i){Hn(!1),oe("adjust").hidden=!i,document.body.classList.toggle("expanded",i),oe("expand").innerHTML=i?"\xD7":P2,oe("expand").title=i?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D",oe("expand").setAttribute("aria-label",i?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D"),gl()}oe("expand").onclick=()=>_l(!document.body.classList.contains("expanded"));function Li(){cancelAnimationFrame(Ch),mo=null,oe("tour").textContent="\u25B7 \u0410\u0432\u0442\u043E\u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430",oe("state").textContent=tt?wr[Xt-2]:"\u0412\u0430\u0440\u0438\u0430\u043D\u0442 0"+(ke+1)}var I2=[0,1,2].map(Vf);function D2(i){let[e,t,n,s,r]=Hf(I2[ke],i);Re.position.set(e,1.51,t),Pn=n,Vn=s,Xt=r,yl(),oe("state").textContent=wr[r-2],oe("quickrooms").value=r;for(let o of document.querySelectorAll("[data-room]"))o.setAttribute("aria-pressed",+o.dataset.room===r);Fs()}function md(i){if(mo===null)return;let e=(i-mo)/1e3;if(D2(e),e>=hl){Li(),oe("state").textContent="\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F";return}Ch=requestAnimationFrame(md)}oe("tour").onclick=()=>{if(Hn(!1),mo!==null){Li();return}if(Bs(),Qt(2),!!dt){yt.balconyDoor=!0,vo(),xo();for(let i of $t.children)i.userData.joint?.key==="balconyDoor"&&Is(i,1);dt.shadowMap.needsUpdate=!0,mo=performance.now(),oe("tour").textContent="\u2161 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Ch=requestAnimationFrame(md)}};var Rn=Sf({layout:()=>ke,draw:Gt,start:(i,e,t)=>{if(Hn(!1),Bs(),Qt(i,!0),!dt||vn){Rn.reset();return}Re.fov=Re.aspect<1?76:66,Re.position.set(...e),Re.lookAt(...t),Pn=Re.rotation.y,Vn=Re.rotation.x,_o(),Fs(),innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})},change:Ui,end:()=>Qt(Xt)}),Qn=new Set;function gd(){return tt||!Qn.size?_i[ke]:_i[ke].filter(([i,e,t])=>{if(!["partition","wall","glass","rail","lintel","sill"].includes(i))return!0;let n=i==="partition"?"robe":e===2480?"kitchen":e===5080?"suite":e<=2350&&t>=3130&&t<5520?"bath":"ext";return!Qn.has(n)})}function _d(){for(let i of document.querySelectorAll("[data-hide-wall]"))i.setAttribute("aria-pressed",Qn.has(i.dataset.hideWall));oe("wallReset").disabled=!Qn.size,Ui()}for(let i of document.querySelectorAll("[data-hide-wall]"))i.onclick=()=>{let e=i.dataset.hideWall;Qn.has(e)?Qn.delete(e):Qn.add(e),_d()};oe("wallReset").onclick=()=>{Qn.clear(),_d()};var Ii=-1,rd="",Cn=0,yi=[],od=0;function Ah(){cancelAnimationFrame(od),od=requestAnimationFrame(Gt)}function Ui(){Bf(ke,Ah),vo();let i=[Rn.data?.n,Rn.data?.prep,ke,Ct,Sr&&!tt,tt,Cn,On,kn,zn,Sn,tt?"":[...Qn].join("/")].join(",");if(i!==rd){for(let e of yi)Ls.remove(e),e.dispose(),e.geometry.dispose();if(yi=[],$t.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.dispose())}),$t.clear(),eh($t,gd(),{idx:ke,style:Ct,inspection:Rn.data,cut:Sr&&!tt,night:po,parts:yt,redraw:Ah,veneer:kn,fabric:On,finish:zn,lite:Sn,overhead:!tt,hidden:tt?new Set:Qn}),Rn.data&&(Rn.pose=Mf($t,Rn.data),Rn.pose(+oe("leafDial").value)),$t.traverse(e=>{e.material?.isMeshStandardMaterial&&Wf(e.material,ke,Cn,tt)}),Di.intensity=[1.68,.11,.7,.03][Cn],Di.color.set([16775150,16768966,16771030,9939919][Cn]),Mh.intensity=[1.28,.54,.95,.23][Cn],Mh.color.set([16775664,16112324,16642014,11647965][Cn]),Ls.environmentIntensity=[.49,.19,.34,.105][Cn],tt){let e=new xt(new fi(11,10),new An({color:16380393,side:Kt}));e.position.set(4,2.7,3),e.rotation.x=1.570796,e.name="Ceiling",$t.add(e);let t=[[6.797,1.162,[5.385,5.235,5.035][ke],0,.749,1.982],[3.794,1.36,5.491,Math.PI,.398,1.65],[.895,1.545,4.19,0,.446,1.07],[8.221,1.433,[2.106,2.166,1.921][ke],-Math.PI/2,[.821,.941,.571][ke],1.079]];for(let[n,s,r,o,a,l]of Sn?[]:t){let c=new Pi(new fi(a,l),{clipBias:.003,color:14802648,textureWidth:512,textureHeight:512,multisample:0});c.rotation.y=o,c.position.set(n,s,r),n>8.2&&(c.userData.range=4.77),yi.push(c)}Sn||yi.push(...Rf($t,ke));for(let n of yi){let s=n.onBeforeRender.bind(n);n.onBeforeRender=(...r)=>{if(r[2]!==Re)return;let o=yi.map(a=>a.visible);for(let a of yi)a.visible=!1;try{s(...r)}finally{yi.forEach((a,l)=>a.visible=o[l])}},Ls.add(n)}}if(!Sn||po)for(let[e,t]of[[3.83,2.34],[6.7,3.76],[1.28,1.65],[3.62,4.76],[.84,4.83],[6.75,5.91],[.89,3.63]]){let n=new Zi([16774635,16769475,16772314,16765104][Cn],[.78,3.3,1.9,.56][Cn],3.75);n.position.set(e,Cn===3?.38:2.32,t),$t.add(n)}Sh=tt&&!new URLSearchParams(location.search).has("nocull")?Ef($t,_i[ke]):null,bl(),dt.shadowMap.needsUpdate=!0,rd=i,Gt()}}function xl(){oe("plan").src=window.images[ke+1],oe("save").href=oe("plan").src,oe("info").textContent=["\u0421\u0442\u043E\u043B \xD8840 \u0443 \u0441\u0442\u0435\u043D\u044B. \u041F\u0440\u043E\u0445\u043E\u0434 1000 \u043C\u043C. \u0425\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A \u0438 \u043F\u043E\u0441\u0443\u0434\u043E\u043C\u043E\u0439\u043A\u0430 \u0443 \u0432\u0445\u043E\u0434\u0430. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0434\u0438\u0432\u0430\u043D 2550, \u0432 \u0441\u043F\u0430\u043B\u044C\u043D\u0435 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430\u044F 4,76 \u043C\xB2.","\u0421\u0442\u043E\u043B \xD8800. \u041C\u043E\u0439\u043A\u0430 \u0432 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u0437\u043E\u043D\u0435, \u0445\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0443 \u043E\u043A\u043D\u0430. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0434\u0438\u0432\u0430\u043D \u0441 \u043E\u0442\u0442\u043E\u043C\u0430\u043D\u043A\u043E\u0439.","\u0421\u0442\u043E\u043B \xD8900. \u0412 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043A\u0443\u0445\u043D\u0438 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F 940 \u043C\u043C. \u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u0443 \u043E\u043A\u043D\u0430 \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439."][ke],document.querySelectorAll("[data-plan]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.plan===ke)),document.querySelectorAll("[data-focus]").forEach(i=>i.hidden=ke!==0&&["\u0421\u0442\u043E\u043B\u0438\u043A","\u041F\u043B\u0435\u0434","\u0418\u0437\u0433\u043E\u043B\u043E\u0432\u044C\u0435"].includes(i.dataset.focus)||ke===2&&i.dataset.focus==="\u0428\u043F\u043E\u043D"),oe("title").textContent=["\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u043A\u0443\u0445\u043D\u044F \xB7 \xD8840","\u041F\u0440\u044F\u043C\u0430\u044F \u043A\u0443\u0445\u043D\u044F \xB7 \xD8800","\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u043A\u0443\u0445\u043D\u044F \xB7 \xD8900"][ke]}function Qt(i,e=!1){if(!e&&Rn.data&&Rn.reset(),Us=null,i===0&&_l(!1),Li(),ts.clear(),Xt=i,tt=i>=2,yl(),oe("zoom").value=1,oe("flat").hidden=i!==0,E2(ke,i===0),Mn.hidden=!i||vn,oe("rooms").hidden=!tt,oe("overview").hidden=!tt,oe("cut").hidden=tt,oe("wallMenu").hidden=tt,oe("dims").hidden=tt,oe("metrics").hidden=tt||!Mr,oe("quick").hidden=!tt,oe("inFrame").hidden=!tt,oe("returnPlan").hidden=!tt,oe("returnWalk").hidden=tt,oe("quickrooms").value=i,oe("roomLens").hidden=!tt||ke!==0||!window.records.length,document.querySelector(".pearlSwitch").hidden=!i||vn,oe("tools").hidden=oe("tour").hidden=!i||vn,oe("studioPanel").hidden=!i||vn,oe("message").textContent="",oe("state").textContent=tt?wr[i-2]:"\u0412\u0430\u0440\u0438\u0430\u043D\u0442 0"+(ke+1),oe("tip").textContent=tt?"\u0412\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E \u0434\u043B\u044F \u043E\u0441\u043C\u043E\u0442\u0440\u0430, \u0438\u0434\u0438\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 WASD. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043C\u0438\u043D\u0438-\u043F\u043B\u0430\u043D, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443.":"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438. \u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u0414\u0432\u0430 \u043F\u0430\u043B\u044C\u0446\u0430 \u0438\u043B\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u044E\u0442 \u043C\u0430\u0441\u0448\u0442\u0430\u0431. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0432 \u043C\u043C.",i||(oe("tip").textContent="\u041D\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u0427\u0435\u0440\u0442\u0451\u0436\xBB \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u043F\u043B\u0430\u043D. \u041D\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u041F\u043E\u0441\u0443\u0434\u043E\u043C\u043E\u0439\u043A\u0430\xBB \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0434."),document.querySelectorAll("[data-mode]").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.mode===Math.min(i,2))),document.querySelectorAll("[data-room]").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.room===i)),i&&!vn)try{pl=!0,C2(),gl(),hd(i-1),Ui(),pl=!1,Gt()}catch(t){pl=!1,console.error(t),vn=!0,Mn.hidden=!0,oe("studioPanel").hidden=!0}oe("still").hidden=!vn||!i,vn&&i&&(oe("studioPanel").hidden=!0,oe("roomLens").hidden=!0,oe("fallback").src=window.images[6+ke],oe("tools").hidden=oe("tour").hidden=oe("rooms").hidden=!0,oe("message").textContent="\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B WebGL 2. \u041F\u043E\u043A\u0430\u0437\u0430\u043D \u0447\u0435\u0440\u0442\u0451\u0436. \u0414\u043B\u044F \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u043E\u043B\u043D\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 Safari \u0438\u043B\u0438 Chrome \u0441 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u044B\u043C \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435\u043C.",oe("tip").textContent="\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u0432\u0438\u0434 \xB7 0"+(ke+1));bayViews?.refresh()}oe("home").onclick=()=>Qt(Xt);wr.forEach((i,e)=>{let t=document.createElement("button");t.dataset.room=e+2,t.textContent=i,oe("quickrooms").add(new Option(i,e+2)),t.onclick=()=>{Qt(e+2),innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})},oe("rooms").append(t)});document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>Qt(+i.dataset.mode));document.querySelectorAll("[data-plan]").forEach(i=>i.onclick=()=>{Bs(),ke=+i.dataset.plan,xl(),Qt(Xt)});oe("quickrooms").onchange=()=>Qt(+oe("quickrooms").value);oe("returnPlan").onclick=()=>{Hn(!1),Qt(1)};oe("returnWalk").onclick=()=>{Hn(!1),Qt(2)};oe("quicklight").onclick=()=>go(Cn===1?0:1);oe("quickTour").onclick=()=>oe("tour").click();for(let[i,e]of[["cut",()=>Sr=!Sr],["color",()=>(On=kn=zn=null,Ct=(Ct+1)%4,Tr(),Ct)]])oe(i).onclick=()=>{let t=e();oe(i).setAttribute("aria-pressed",!!t),Ui()};for(let i of document.querySelectorAll("[data-scheme]"))i.onclick=()=>{!dt||vn||(On=zn=kn=null,Ct=+i.dataset.scheme,Tr(),Ui(),Gt())};function yl(){let i=document.querySelector("header .links a.mood"),t={2:7,3:3,4:4,5:5,6:6,7:7,8:8,9:8,10:9}[typeof Xt<"u"?Xt:0]||1;i&&(i.href=Ct===3?"#bayBook":Ct===2?"mood/shore/#"+String(t).padStart(2,"0"):"mood/");let n=document.querySelector("#viewer h1");n&&(n.textContent=Ct===3?"Пальмовый залив":Ct===2?"\u0416\u0435\u043C\u0447\u0443\u0436\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433":"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0432 \u0436\u0435\u043C\u0447\u0443\u0436\u043D\u044B\u0445 \u0442\u043E\u043D\u0430\u0445");let s=oe("shoreStudy");s&&(s.hidden=Ct!==2,s.href="mood/shore/?compare#"+String(t).padStart(2,"0"));if(location.protocol==="file:"){for(const link of [s,i])if(link&&link.getAttribute("href").startsWith("mood/"))link.href="https://nastasya.space/DA8Vm1sG06ROFdSLGlc_Gt7v15Y/"+link.getAttribute("href")}let r=oe("compare");r&&(r.title=Ct===3?"Сравнить с исходной палитрой":Ct===2?"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u043B\u0438\u0442\u0440\u043E\u0439":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0438 \u043A\u0443\u0445\u043D\u0438")}function Tr(){yl();for(const button of document.querySelectorAll("[data-bay-only]"))button.hidden=Ct!==3;bayViews?.refresh();for(let i of document.querySelectorAll("[data-scheme]"))i.setAttribute("aria-pressed",Ct===+i.dataset.scheme&&(!zn||zn===(Ct===3?"bayCrete":Ct?"stone":"patagonia"))&&(!kn||kn===(Ct===3?"bayWood":Ct?"oak":"walnut"))&&(!On||On===(Ct===3?"bayWater":Ct===2?"shoreWater":Ct?"cream":"moss"))?"true":"false");oe("color").setAttribute("aria-pressed",!!Ct);for(let i of document.querySelectorAll("[data-finish]"))i.setAttribute("aria-pressed",i.dataset.finish===(zn||(Ct===3?"bayCrete":Ct?"stone":"patagonia")));for(let i of document.querySelectorAll("[data-fabric]"))i.setAttribute("aria-pressed",i.dataset.fabric===(On||(Ct===3?"bayWater":Ct===2?"shoreWater":Ct?"cream":"moss")));for(let i of document.querySelectorAll("[data-wood]"))i.setAttribute("aria-pressed",i.dataset.wood===(kn||(Ct===3?"bayWood":Ct?"oak":"walnut")))}var bh=(i,e)=>Array.from(document.querySelectorAll("[data-"+i+"]")).find(t=>t.dataset[i]===e).textContent;function Ph(){return{style:Ct,fabric:On||(Ct===3?"bayWater":Ct===2?"shoreWater":Ct?"cream":"moss"),veneer:kn||(Ct===3?"bayWood":Ct?"oak":"walnut"),finish:zn||(Ct===3?"bayCrete":Ct?"stone":"patagonia")}}function vl(){oe("swapFinish").disabled=!$n,oe("heldName").textContent=$n?"\u0412 \u043F\u0430\u043C\u044F\u0442\u0438 \xB7 "+($n.style===3?"Залив / ":$n.style===2?"\u0411\u0435\u0440\u0435\u0433 / ":"")+[bh("fabric",$n.fabric),bh("wood",$n.veneer),bh("finish",$n.finish)].join(" / "):"\u0417\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0435. \u041A\u0430\u043C\u0435\u0440\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435."}oe("holdFinish").onclick=()=>{$n=Ph(),vl(),Ns("\u0421\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0434\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438")};oe("swapFinish").onclick=()=>{if(!$n)return;let i=Ph();({style:Ct,fabric:On,veneer:kn,finish:zn}=$n),$n=i,Tr(),Ui(),vl()};for(let i of document.querySelectorAll("[data-fabric],[data-wood],[data-finish]")){let e=i.dataset.wood||i.dataset.finish||(["cream","shoreWater","bayWater"].includes(i.dataset.fabric)?"linen":"wool");window.art[e]&&i.style.setProperty("--map",'url("'+window.art[e]+'")'),i.onclick=()=>{i.dataset.fabric?On=i.dataset.fabric:i.dataset.wood?kn=i.dataset.wood:zn=i.dataset.finish,Tr(),Ui()}}Tr();vl();var ml={sorting:[3,[1.202,1.632,2.491],[.798,.535,2.748]],pantry:[3,[1.804,1.522,2.311],[.364,2.011,2.788]],dining:[3,[.94,1.271,2.838],[1.944,.689,1.341]],fridge:[3,[.543,1.554,.246],[1.933,1.207,.426]],freezer:[3,[.89,1.049,.302],[1.83,.381,.404]],aboveFridge:[3,[.744,1.645,.411],[1.916,2.286,.401]],hood:[3,[1.731,1.58,1.293],[.262,1.967,.951]],dry:[3,[1.675,1.477,2.014],[.221,1.966,1.651]],beans:[3,[1.311,1.587,.37],[.298,1.94,.432]],cups:[3,[1.476,1.605,2.509],[.278,1.891,2.256]],hallCoats:[7,[3.908,1.39,3.669],[4.263,1.157,5.384]],makeup:[5,[6.769,1.476,2.898],[7.636,.711,2.091]],washCare:[8,[1.322,1.142,5.249],[.874,.52,4.474]],washTowels:[8,[1.287,.88,5.345],[.896,.343,4.493]],knits:[6,[5.56,.791,5.566],[6.09,.191,6.177]],belts:[6,[5.487,1.02,5.559],[6.068,.388,6.133]],trinkets:[6,[5.742,1.222,5.529],[6.148,.537,6.142]],linenTop:[6,[6.55,1.282,5.649],[7.303,.737,6.179]],linenSecond:[6,[6.497,.984,5.683],[7.349,.383,6.142]],linenBase:[6,[6.55,.757,5.688],[7.364,.168,6.177]],media0:[4,[4.363,1.181,1.782],[4.741,.336,1.501]],media1:[4,[4.387,1.178,2.388],[4.737,.333,2.111]],media2:[4,[4.39,1.144,2.37],[4.728,.31,2.671]],media3:[4,[4.444,1.199,3.052],[4.742,.315,3.254]],drawer:[3,[1.31,1.42,1.303],[.722,.67,.384]],plates:[3,[1.389,1.138,1.332],[.729,.489,.416]],coffee:[3,[1.513,1.208,2.265],[.733,.563,1.37]],pans:[3,[1.451,.937,1.254],[.7,.29,.396]],washer:[3,[1.795,1.117,2.639],[.707,.513,1.82]],balconyDoor:[5,[5.972,1.397,3.811],[6.086,1.303,1.248]],oven:[3,[1.32,1.12,1.872],[.706,.451,.912]],dw:[3,[1.88,1.208,2.807],[.811,.372,2.261]],wardrobe:[6,[5.486,1.35,5.614],[6.403,.932,6.509]],linenDrawer:[6,[6.489,1.368,5.714],[7.35,.706,6.451]],screen:[5,[5.606,1.472,3.016],[6.086,1.172,5.276]],hall:[7,[4.186,1.39,3.607],[4.725,1.173,5.384]],wcDoor:[9,[2.407,1.423,3.616],[1.509,1.137,3.599]],roomDoor:[5,[3.411,1.49,4.514],[5.494,1.133,4.292]],bathDoor:[8,[3.386,1.42,4.584],[1.574,1.148,4.712]]},es={},Ih=0,ad=0;function Ns(i){oe("notice").hidden=!1,oe("notice").textContent=i,clearTimeout(ad),ad=setTimeout(()=>oe("notice").hidden=!0,2200)}function xo(){document.querySelectorAll("[data-part]").forEach(i=>i.setAttribute("aria-pressed",!!yt[i.dataset.part])),oe("resetParts").disabled=!Object.values(yt).some(Boolean),oe("actionReturn").disabled=oe("resetParts").disabled;for(let i of oe("actionFinder").options)i.value&&(i.textContent=(yt[i.value]?"\u2713  ":"")+i.dataset.name)}function Bs(){yt={},es={},cancelAnimationFrame(Ih);for(let i of $t.children)i.userData.joint&&Is(i,0);xo(),vo(),dt&&(dt.shadowMap.needsUpdate=!0,Gt())}function xd(){let i=!1,e=performance.now();for(let t of $t.children){let n=t.userData.joint;if(!n||!es[n.key])continue;let{start:s,v0:r,v1:o,delay:a}=es[n.key],l=Math.min(1,Math.max(0,(e-s-a)/780));l<1&&(i=!0);let c=r+(o-r)*l*l*(3-2*l);Is(t,c)}i||(dt.shadowMap.needsUpdate=!0),Gt(),i&&(Ih=requestAnimationFrame(xd))}var ld={sorting:[[1.434,1.091,1.125],[.793,.562,1.76]],pantry:[[1.3,1.57,1.48],[.305,1.995,2.144]],fridge:[[1.31,1.395,.734],[1.39,1.329,2.675]],aboveFridge:[[1.361,1.792,1.172],[1.391,2.337,2.587]],freezer:[[1.409,1.194,.908],[1.365,.489,2.435]],drawer:[[1.502,1.45,2.13],[.838,.69,1.53]],plates:[[1.45,1.244,2.02],[.779,.493,1.557]],pans:[[1.47,.916,1.977],[.777,.254,1.525]],coffee:[[1.25,1.748,1.99],[.798,1.427,2.746]],dry:[[1.203,1.67,1.598],[.827,2.048,2.94]],cups:[[1.248,1.617,2.175],[.21,1.937,1.598]],washer:[[1.402,1.042,1.083],[.665,.443,.402]],oven:[[1.419,1.234,1.75],[.738,.426,1.088]],dw:[[1.479,1.347,1.149],[.801,.5,2.345]]};function yo(i,e=!0){if(!ml[i]||vn)return;let n=document.querySelector('[data-part="'+i+'"]').closest("[data-mech]").dataset.mech,s=oe("placePicker");if(n!==s.value&&(s.value=n,s.onchange()),Li(),e){innerWidth<941&&Hn(!1);let[a,l,c]=ml[i];i==="dining"&&(l=ke===1?[.7,1.537,2.56]:[.683,1.499,1.699],c=ke===1?[2.04,.635,1.71]:[2.02,.61,1.265]),ke!==1&&Object.hasOwn(ld,i)&&([l,c]=ld[i]),i.startsWith("media")&&ke===2&&(l=[7.69-l[0],l[1],l[2]],c=[7.69-c[0],c[1],c[2]]),i==="makeup"&&ke===1&&(c=[7.566,.709,2.246]),i==="makeup"&&ke===2&&(c=[7.669,.71,1.974]),["knits","belts","trinkets"].includes(i)&&ke===2&&(l=[5.819,l[1],5.388]),Qt(a),i==="wcDoor"&&(Re.fov=77,Re.updateProjectionMatrix()),i==="screen"&&ke===2&&(l=[5.51,1.434,2.94]),i==="wardrobe"&&ke===2&&(l=[5.802,1.36,5.394]),Re.position.set(...l),Re.lookAt(...c),Pn=Re.rotation.y,Vn=Re.rotation.x,innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})}for(let a of[["hall","hallCoats"],["pans","plates","drawer"],["knits","belts","trinkets","wardrobe"],["linenTop","linenDrawer","linenSecond","linenBase"],["washCare","washTowels"]])if(!(!a.includes(i)||yt[i]))for(let l of a)l!==i&&yt[l]&&(yt[l]=!1,es[l]={start:performance.now(),v0:1,v1:0,delay:0});let r=+!!yt[i];if(es[i]){let a=es[i],l=Math.min(1,Math.max(0,(performance.now()-a.start-a.delay)/780));r=a.v0+(a.v1-a.v0)*l*l*(3-2*l)}yt[i]=!yt[i],es[i]={start:performance.now(),v0:r,v1:yt[i]?1:0,delay:0},matchMedia("(prefers-reduced-motion: reduce)").matches&&(es[i].start-=900),cancelAnimationFrame(Ih),vo(),xo(),xd();let o=document.querySelector('[data-part="'+i+'"]');i==="dining"?Ns(yt[i]?"\u0421\u0442\u0443\u043B\u044C\u044F \u043E\u0442\u043E\u0434\u0432\u0438\u043D\u0443\u0442\u044B":"\u0421\u0442\u0443\u043B\u044C\u044F \u0443 \u0441\u0442\u043E\u043B\u0430"):o&&Ns(o.textContent+"  \xB7  "+(yt[i]?/wcDoor|bathDoor|roomDoor|screen/.test(i)?"\u0437\u0430\u043A\u0440\u044B\u0442\u043E":"\u043E\u0442\u043A\u0440\u044B\u0442\u043E":/wcDoor|bathDoor|roomDoor|screen/.test(i)?"\u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0437\u0430\u043A\u0440\u044B\u0442\u043E"))}for(let i of document.querySelectorAll("[data-part]"))i.onclick=()=>yo(i.dataset.part);oe("placePicker").onchange=()=>{for(let i of document.querySelectorAll("[data-mech]"))i.hidden=i.dataset.mech!==oe("placePicker").value};for(let i of document.querySelectorAll("[data-mech]")){let e=document.createElement("optgroup");e.label=oe("placePicker").options[+i.dataset.mech].textContent;for(let t of i.children){let n=new Option(t.textContent,t.dataset.part);n.dataset.name=t.textContent,e.append(n)}oe("actionFinder").append(e)}oe("actionFinder").onchange=()=>{let i=oe("actionFinder").value;i&&(yo(i),oe("actionFinder").value="")};oe("actionReturn").onclick=Bs;oe("resetParts").onclick=Bs;xo();function vo(){oi=_i[ke].filter(([e,t,n,s,r,o,a])=>e!=="lintel"&&o<=1550&&e!=="bowl"&&!(e==="glass"&&t===5650)).map(([e,t,n,s,r,,,,o])=>{if(e==="bed")return Dh(t,n,s,r).map(a=>a/1e3);if(o==="k"){if(e==="table")return[(t+s/2)/1e3,(n+r/2)/1e3,0,0,s/2e3];e==="chair"&&(t-=11,s+=22,n-=5,r+=10,yt.dining&&(n+=(ke===1?312:360)*(n<1200?-1:1))),e==="fridge"&&ke!==1&&(s+=17),e==="dw"&&ke!==1&&(t=600,s=510)}return e==="chair"&&o==="g"&&yt.dining&&(r+=355),[t/1e3,n/1e3,s/1e3,r/1e3]}),yt.balconyDoor&&oi.push([5.655,1.15,.085,.824]);if(Ct===3)for(const [,x,z,y,h,d] of bayPlantList(ke))if(!y)oi.push([x/1000,z/1000,0,0,Math.min(.125*h,.19*d)/1000]);for(let e=0;e<4;e++)yt["media"+e]&&oi.push([ke===2?2.889:4.602,1.22+e*.58,.2,.58]);if(yt.makeup){let e=_i[ke].find(n=>n[0]==="desk"),t=_i[ke].find(n=>n[0]==="chair"&&n.at(-1)==="d");e&&oi.push([(e[1]-313)/1e3,e[2]/1e3,.313,e[4]/1e3]),t&&oi.push([(t[1]-420)/1e3,t[2]/1e3,.42,.42])}(yt.washCare||yt.washTowels)&&oi.push([.64,4.48,.51,.25]),yt.freezer&&oi.push(ke===1?[1.296,.128,.552,.679]:[1.096,1.945,.58,.542]),(yt.knits||yt.belts||yt.trinkets)&&oi.push([5.84,5.947,.57,.383]),(yt.linenTop||yt.linenBase||yt.linenSecond)&&oi.push([7.06,5.947,.57,.383]);let i={sorting:[.563,2.48,.456,.63],screen:[5.2,[5.212,5.258,4.782][ke],1,.05],dw:[.592,2.03,.619,.45],oven:[.6,.66,.539,.6],drawer:[.6,.186,.442,.474],coffee:[.6,1.26,.38,.17],washer:[.6,1.439,.602,.135],wardrobe:[5.84,5.947,.57,.383],linenDrawer:[7.06,5.947,.57,.383],fridge:[1.265,.094,.609,.728],wcDoor:[1.51,3.36,.115,.52],bathDoor:[1.63,4.41,.064,.52],roomDoor:[ke===2?4.941:5.02,4.27,.055,.59]};ke!==1?Object.assign(i,{sorting:[.556,1.701,.45,.196],dw:[.631,1.92,.445,.614],oven:[.555,.768,.566,.6],drawer:[.555,1.371,.48,.322],coffee:[.65,2.545,.387,.43],washer:[.536,.171,.623,.595],fridge:[1.045,1.944,.631,.55]}):Object.assign(i,{fridge:[1.294,.126,.56,.681],washer:[.537,1.433,.622,.593]});for(let e in i)(yt[e]||e==="drawer"&&(yt.pans||yt.plates))&&oi.push(i[e])}function L2(i){if(!tt||!dt)return;let e=Bn.getBoundingClientRect(),t=new lr;t.setFromCamera(new Fe((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2),Re);let s=t.intersectObjects($t.children,!0).find(o=>o.object.material.name!=="glass");if(!s||s.distance>3)return;let r=s.object.parent?.userData?.joint?.key;r&&ml[r]&&yo(r,!1)}var U2=[["\u041E\u043F\u043E\u0440\u0430",[.694,.474,1.52],[2.02,.372,1.26]],["\u041C\u0440\u0430\u043C\u043E\u0440",[1.508,1.329,.655],[1.92,.754,1.188]],["\u041F\u043E\u0434\u0432\u0435\u0441",[1.337,1.703,1.88],[2.02,1.532,1.264]],["\u0414\u043E\u043C\u0438\u043D\u043E",[1.127,1.539,1.682],[.305,.938,1.069]],["\u041E\u0431\u0438\u0432\u043A\u0430",[3.883,.649,2.69],[3.557,.419,2.586]],["\u0412\u043E\u0434\u0430",[4.61,.335,3.955],[4.864,.049,3.766]],["\u0421\u0442\u043E\u043B\u0438\u043A",[4.28,.82,3.64],[3.82,.48,3.06]],["\u041B\u0451\u043D",[3.93,1.47,1.38],[3.14,1.25,.167]],["\u0420\u0443\u0447\u043A\u0438",[4.027,1.323,4.39],[4.061,1.07,5.117]],["\u0428\u043F\u043E\u043D",[3.327,1.3,2.828],[2.657,1.238,3.644]],["\u0421\u0443\u043C\u043A\u0438",[6.894,1.374,5.864],[8.03,1.318,5.896]],["\u0421\u043C\u0435\u0441\u0438\u0442\u0435\u043B\u044C",[1.131,1.498,2.239],[.222,1.098,2.727]],["\u0418\u0437\u0433\u043E\u043B\u043E\u0432\u044C\u0435",[7.091,1.36,4.875],[7.906,.948,3.728]],["\u041D\u0438\u0448\u0430",[1.216,1.51,4.822],[-.067,1.447,4.979]],["\u041B\u043E\u0434\u0436\u0438\u044F",[6.41,1.31,.445],[7.884,.865,.53]],["\u041A\u043E\u0444\u0435",[1.026,1.34,.798],[.388,1.067,.298]],["\u041A\u043E\u0440\u043C",[1.859,.311,2.931],[2.348,.031,2.59]],["\u041F\u043B\u0435\u0434",[3.81,.95,3.911],[3.304,.518,3.395]]];for(let i of document.querySelectorAll("[data-kview]"))i.onclick=()=>{if(Hn(!1),Bs(),Qt(3),!dt||vn)return;let e=[null,ke===1?[[1.635,1.402,2.99],[.417,1.06,.856]]:[[1.119,1.383,.39],[.96,1.151,2.853]],ke===1?[[1.36,1.569,1.827],[.31,.99,.96]]:[[1.368,1.581,1.888],[.303,.973,1.058]],ke===1?[[1.127,1.512,.831],[2.04,.672,1.718]]:[[1.176,1.531,.648],[2.016,.712,1.253]]][+i.dataset.kview];e&&(Re.position.set(...e[0]),Re.lookAt(...e[1]),Pn=Re.rotation.y,Vn=Re.rotation.x,Gt()),innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})};for(let[i,e,t]of U2){let n=document.createElement("button");n.textContent=i,n.dataset.focus=i,n.onclick=()=>{Hn(!1),Qt({\u041E\u043F\u043E\u0440\u0430:3,\u041C\u0440\u0430\u043C\u043E\u0440:3,\u041F\u043E\u0434\u0432\u0435\u0441:3,\u0414\u043E\u043C\u0438\u043D\u043E:3,\u0420\u0443\u0447\u043A\u0438:7,\u0421\u0443\u043C\u043A\u0438:6,\u0421\u043C\u0435\u0441\u0438\u0442\u0435\u043B\u044C:3,\u041D\u0438\u0448\u0430:8,\u0418\u0437\u0433\u043E\u043B\u043E\u0432\u044C\u0435:5,\u041B\u043E\u0434\u0436\u0438\u044F:10,\u041A\u043E\u0444\u0435:3,\u041A\u043E\u0440\u043C:3,\u041F\u043B\u0435\u0434:4}[i]||4);let s=[...e],r=[...t];if(["\u041C\u0440\u0430\u043C\u043E\u0440","\u041E\u043F\u043E\u0440\u0430","\u041F\u043E\u0434\u0432\u0435\u0441"].includes(i)){let o=ke===1?.445:ke===2?.045:0;s[2]+=o,r[2]+=o}ke===1&&i==="\u0414\u043E\u043C\u0438\u043D\u043E"&&(s[2]-=.108,r[2]-=.108),ke!==1&&i==="\u0421\u043C\u0435\u0441\u0438\u0442\u0435\u043B\u044C"&&(s=[1.112,1.404,1.666],r=[.2,1.156,2.128]),i==="\u041A\u043E\u0440\u043C"&&([s,r]=ke===1?[[1.643,.326,3.048],[2.347,.055,2.781]]:[[1.773,.343,.288],[2.269,.043,.151]]),i==="\u041A\u043E\u0444\u0435"&&([s,r]=ke===1?[[1.581,1.28,1.09],[2.04,.793,1.513]]:[[1.438,1.28,.752],[2.02,.799,1.047]]),ke===2&&["\u041E\u0431\u0438\u0432\u043A\u0430","\u0412\u043E\u0434\u0430","\u0428\u043F\u043E\u043D"].includes(i)&&(s[0]=7.69-e[0],r[0]=7.69-t[0]),Re.position.set(...s),Re.lookAt(...r),Re.fov=Re.aspect<1?56:37,Re.updateProjectionMatrix(),Pn=Re.rotation.y,Vn=Re.rotation.x,oe("zoom").value=(Re.aspect<1?68:53)/Re.fov,oe("state").textContent=i,Gt(),innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})},oe("closeups").append(n)}var Eh=[["\u0420\u0430\u0431\u043E\u0442\u0430",0,5,[[8.01,1.93,2.226,4.4,1.76,16773594],[6.574,2.45,2.13,1.8,2.29,16772042]]],["\u041C\u0430\u043A\u0438\u044F\u0436",2,5,[[8.04,1.575,1.788,4.7,1.47,16775405],[8.042,1.575,2.48,4.7,1.47,16775405]]],["\u0413\u043E\u0442\u043E\u0432\u043A\u0430",1,3,[[.405,1.487,.653,3.07,2.05,16773848],[.405,1.487,1.756,3.07,1.96,16772563],[.405,1.487,2.65,3.07,2.06,16774371]]],["\u0417\u0430\u0432\u0442\u0440\u0430\u043A",2,3,[[2.053,1.589,1.175,2.14,1.94,16773339]]],["\u0413\u043E\u0441\u0442\u0438",1,4,[[3.14,1.587,1.19,1.97,2.48,16771787],[3.14,1.477,3.14,1.97,2.48,16772315],[4.667,1.337,1.512,1.3,2.286,16769992]]],["\u0422\u0438\u0445\u0438\u0439 \u0432\u0435\u0447\u0435\u0440",1,5,[[7.937,1.015,2.63,1.32,1.78,16765354],[7.937,1.015,4.691,1.32,1.78,16766642]]],["\u041A\u0438\u043D\u043E",3,4,[[4.948,1.19,2.71,1.394,1.96,16768712],[4.773,.196,2.229,.88,1.337,16769219]]],["\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430",3,8,[[.716,1.51,4.23,1.47,1.31,16768453],[1.338,1.51,4.23,1.47,1.31,16768453],[-.025,1.54,4.86,1.58,1.22,16766116]]]];function bl(){for(let i of[...$t.children])i.isLight&&i.userData.accent&&$t.remove(i);if(Ii>=0)for(let[i,e,t,n,s,r]of Eh[Ii][3]){let o=new Zi(r,n,s,1.6);Ii===3&&(t=[1.265,1.71,1.31][ke]),ke===2&&Eh[Ii][2]===4&&(i=7.69-i),o.position.set(i,e,t),o.userData.accent=!0,$t.add(o)}for(let i of $t.children)i.isLight&&!i.userData.accent&&(i.userData.power===void 0&&(i.userData.power=i.intensity),i.intensity=i.userData.power*([5,6,7].includes(Ii)?.52:1));for(let i of oe("presets").children)i.setAttribute("aria-pressed",+i.dataset.scenario===Ii)}function go(i,e=-1){Cn=i,Ii=e,po=i===1||i===3,document.querySelectorAll("[data-phase]").forEach(t=>t.setAttribute("aria-pressed",Number(t.dataset.phase)===i)),Ui(),bl(),Gt()}Eh.forEach(([i,e,t,n],s)=>{let r=document.createElement("button");r.dataset.scenario=s,r.textContent=i,r.setAttribute("aria-pressed",!1),r.onclick=()=>{if(Ii===s){go(e);return}Qt(t),go(e,s),t===5&&[0,1].includes(s)&&(Re.position.set(6.474,1.398,2.673),Re.lookAt(8.094,1.203,2.072),Pn=Re.rotation.y,Vn=Re.rotation.x,Gt()),s===6&&(Re.position.set(ke===2?4.577:3.129,1.103,2.455),Re.lookAt(ke===2?2.703:4.887,1.129,2.198),Pn=Re.rotation.y,Vn=Re.rotation.x,Gt()),oe("state").textContent=i,innerWidth<940&&!document.body.classList.contains("expanded")&&Mn.scrollIntoView({block:"center",behavior:"smooth"})},oe("presets").append(r)});oe("exposure").oninput=()=>{let i=Number(oe("exposure").value);oe("exposureValue").textContent=i+" %",dt&&(dt.toneMappingExposure=1.05*i*.01,Gt())};document.querySelectorAll("[data-phase]").forEach(i=>i.onclick=()=>go(+i.dataset.phase));oe("zoom").oninput=()=>{if(tt)Re.fov=(Re.aspect<1?68:53)/Number(oe("zoom").value),_o(),Gt();else{let i=Re.position.clone().sub(bn.target).normalize().multiplyScalar(15.96*Math.max(1,1.03/Re.aspect)/Number(oe("zoom").value));Re.position.copy(bn.target).add(i),bn.update(),Gt()}};oe("export").onclick=async()=>{if(!dt)return;let i=oe("export");i.disabled=!0,i.textContent="\u0421\u043E\u0431\u0438\u0440\u0430\u044E GLB\u2026";let e=new yn;try{eh(e,gd(),{idx:ke,style:Ct,cut:Sr&&!tt,night:po,parts:yt,veneer:kn,fabric:On,finish:zn,lite:!0,exportMode:!0,overhead:!tt,hidden:tt?new Set:Qn});let t=await new Ds().parseAsync(e,{binary:!0,maxTextureSize:1024}),n=document.createElement("a");n.download=(Ct===3?"Palm-Bay-0":Ct===2?"Shore-0":"Plan-0")+(ke+1)+".glb",n.href=URL.createObjectURL(new Blob([t])),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4),Ns("\u041C\u043E\u0434\u0435\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430")}catch(t){Ns("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u0433\u0440\u0443\u0437\u0438\u0442\u044C GLB"),console.error(t)}finally{e.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.dispose())}),i.disabled=!1,i.textContent="\u0421\u043A\u0430\u0447\u0430\u0442\u044C GLB"}};oe("slide").oninput=i=>{oe("overlay").style.clipPath="inset(0 "+(100-i.target.value)+"% 0 0)",oe("pair").style.setProperty("--line",i.target.value+"%")};oe("pa").src=window.images[4];oe("pb").src=window.images[5];xl();
function installBayBook(pictures){
  const buttons=[...document.querySelectorAll("[data-scheme]")];
  const still=oe("still"), fallback=oe("fallback"), book=oe("bayBook");
  const views=[
    ["У стола",3,"Круглый стол сохранил рельефную опору. Тёплый орех подчёркивает её изгиб, а обивка стульев повторяет серо-голубой цвет воды."],
    ["Кухня",3,"Нижние фасады цвета залива, песочный верх и светлый микроцемент на фартуке. Графит остаётся на тонких ручках и розетках."],
    ["Гостиная",4,"Диван цвета воды, песочные шторы и оливковая подушка. Полоса ореховых реек у телевизора оттеняет светлую стену под бетон."],
    ["Спальня",5,"Песочное изголовье и покрывало цвета воды. Пальма стоит на лоджии, у туалетного столика повторяются ореховые рейки."]
  ];
  const tones=[
    ["Сухой песок","#ECE3D2","Верхние фасады и льняные шторы"],
    ["Дюна","#DACBB4","Изголовье и подушки"],
    ["Залив","#A7B9BB","Обивка, покрывало и нижние фасады"],
    ["Пальма","#5D6951","Листья и акцентный текстиль"],
    ["Лист в тени","#3F4C45","Глубокий зелёный в кроне"],
    ["Бетон","#A7A9A8","Образец с фасада. Для интерьера осветлён до #CAC8C1"],
    ["Дерево","#65584F","Образец реек. В интерьере использован шпон ореха"],
    ["Графит","#3B4346","Смеситель, ручки и тонкая кромка подвеса"]
  ];
  const slide=oe("baySlide"), line=oe("bayLine"), before=oe("bayOld"), after=oe("bayNew");
  let view=0, compare=false;
  function reveal(){
    const value=slide.value+"%";
    before.style.clipPath="inset(0 calc(100% - "+value+") 0 0)";
    line.style.setProperty("--baySplit",value)
  }
  function setComparison(on){
    compare=on;if(on)before.src=pictures[view][1];
    oe("bayCompare").setAttribute("aria-pressed",String(on));
    oe("bayCompare").textContent=on?"Новый вид":"До и после";
    slide.hidden=line.hidden=before.hidden=!on;
    oe("bayNote").textContent=on?"Слева исходный интерьер, справа новая отделка. Сдвинь разделитель для сравнения.":"Визуализация отделки. Вид из окна условный.";
    slide.value=45;reveal()
  }
  function select(which){
    view=which;
    const [title,,description]=views[view];
    after.src=pictures[view][0];if(compare)before.src=pictures[view][1];
    after.alt=title+" · Пальмовый залив";before.alt=title+" · Жемчуг и дуб";
    oe("baySave").href=after.src;
    oe("baySave").download="Palm-Bay-0"+(view+1)+".webp";
    oe("bayDescription").textContent=description;
    document.querySelectorAll("[data-bay-view]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.bayView===which)));
    if(still.classList.contains("bayStill")){fallback.src=after.src;fallback.alt=after.alt;oe("tip").textContent=title+" · Визуализация отделки, план 01"}
  }
  function setRoom(){
    if(Xt===4)select(2);
    else if(Xt===5||Xt===6||Xt===10)select(3);
    else if(Xt===3&&view>1)select(0);
  }
  function show(diff){
    setRoom();setComparison(diff);
    book.hidden=false;
    book.scrollIntoView({behavior:"smooth",block:"start"})
  }
  for(const nav of [book.querySelector(".bayTabs"),oe("bayFallbackNav")])views.forEach(([name],index)=>{
    const b=document.createElement("button");b.textContent=name;b.dataset.bayView=index;
    b.onclick=()=>select(index);nav.appendChild(b)
  });
  for(const [label,hex,role] of tones){
    const btn=document.createElement("button"),chip=document.createElement("i"),code=document.createElement("code");
    chip.style.setProperty("--ink",hex);code.textContent=hex;
    btn.title=role;btn.setAttribute("aria-label",label+" "+hex+". "+role+". Скопировать");
    btn.append(chip,document.createTextNode(label),code);
    btn.onclick=async()=>{
      const text=oe("bayCaption");text.textContent=role+" · "+hex;
      try{await navigator.clipboard.writeText(hex);text.textContent=role+". Скопировано "+hex}
      catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r)}
    };
    book.querySelector(".bayTones").appendChild(btn);
  }
  oe("bayStudy").onclick=e=>{e.preventDefault();show(false)};
  oe("bayCompare").onclick=()=>setComparison(!compare);slide.oninput=reveal;
  oe("bayEnter").onclick=()=>{
    Ct=3;On=kn=zn=null;Tr();vd(views[view][1],0);
    if(view===1&&dt&&!vn){
      Re.position.set(1.623,1.394,2.094);Re.lookAt(.617,1.136,.492);Pn=Re.rotation.y;Vn=Re.rotation.x;Gt()
    }
  };
  function refresh(){
    const active=Ct===3;
    const fallbackBay=active&&vn&&Xt>0&&ke===0;
    book.hidden=!active;oe("bayStudy").hidden=!active;
    oe("bayEnter").hidden=vn;
    oe("bayOffer").hidden=!vn||!Xt||active;
    oe("bayFallbackNav").hidden=!fallbackBay;
    document.querySelector(".nacreNav").hidden=vn;
    document.querySelector(".pearlSwitch").hidden=!Xt||vn;
    still.classList.toggle("bayStill",fallbackBay);
    if(vn&&Xt){
      if(fallbackBay){
        setRoom();select(view);
        oe("message").textContent="3D недоступно в этом браузере. Можно посмотреть четыре ракурса или открыть план 2D.";
      }else{
        fallback.src=window.images[6+ke];fallback.alt="Планировка 0"+(ke+1);
        oe("tip").textContent="План квартиры · 0"+(ke+1);
        oe("message").textContent="Для прогулки нужен WebGL 2. Доступны чертёж и галерея.";
      }
    }
    if(active&&!after.hasAttribute("src")){select(0);setRoom()}
    if(active&&vn&&ke!==0)oe("bayStudy").textContent="Визуализации на примере плана 01 ↓";
    else oe("bayStudy").textContent="Четыре ракурса и цвета ↓";
  }
  oe("bayOffer").onclick=()=>{Ct=3;On=kn=zn=null;Tr();refresh();if(ke!==0)show(false)};
  setComparison(false);return {show,refresh}
}

var bayViews=installBayBook([["mood/bay/chair.webp","mood/bay/chair.jpg"],["mood/bay/kitchen.webp","mood/bay/kitchen.jpg"],["mood/bay/lounge.webp","mood/bay/lounge.jpg"],["mood/bay/bedroom.webp","mood/bay/bedroom.jpg"]]);
var tn=new URLSearchParams(location.search);ke=Math.min(2,Math.max(0,(parseInt(tn.get("plan"))||1)-1));xl();Qt(tn.has("room")?Math.min(10,Math.max(2,Number(tn.get("room"))||2)):tn.has("walk")?2:tn.has("flat")?0:tn.has("overview")?1:3);tn.has("flat")&&tn.has("layer")&&document.querySelector('[data-diagram="'+Number(tn.get("layer"))+'"]')?.click();if(tn.has("detail")&&dt){let i=oe("closeups").children[(Number(tn.get("detail"))||1)-1];i&&!i.hidden&&i.click()}tn.has("part")&&Object.hasOwn(ml,tn.get("part"))&&dt&&(oe("placePicker").closest("details").open=!0,yo(tn.get("part")));tn.has("dusk")&&dt&&go(1);tn.has("dims")&&dt&&!tt&&oe("dims").click();tn.has("tour")&&dt&&oe("tour").click();if(Ct===3&&(location.hash==="#bayBook"||tn.has("album")))bayViews.show(tn.has("compare"));tn.has("full")&&dt&&Xt&&_l(!0);for(let i=0;i<3;i++){let e=document.createElement("button");e.textContent=["\u0421\u0442\u043E\u043B","\u041A\u0443\u0445\u043D\u044F","\u0423\u0433\u043E\u043B"][i],e.onclick=()=>{let[t,n]=window.historyPics[i];oe("old").src=t,oe("fresh").src=n;for(let s of oe("comparison").children)s.setAttribute("aria-pressed",e===s)},oe("comparison").append(e)}oe("comparison").children[0].click();oe("reveal").oninput=()=>{oe("old").style.clipPath="inset(0 "+(100-oe("reveal").value)+"% 0 0)",oe("split").style.setProperty("--line",oe("reveal").value+"%")};for(let[i,e]of[["seePhotos","gallery"],["compare","versions"],["toTop","viewer"]])oe(i).onclick=()=>{if(Ct===3&&i!=="toTop"){bayViews.show(i==="compare");return}if(Ct===2&&(i==="compare"||i==="seePhotos")){let t=new URL(oe("shoreStudy").href);i==="seePhotos"&&(t.search="?scene"),location.assign(t);return}oe(e).scrollIntoView({behavior:"smooth",block:"start"})};function yd(i=0,e=1){!$n&&(On||kn||zn||Ct!==e)&&($n=Ph(),vl()),Ct=e,On=kn=zn=null,Tr(),Cn=i,po=i===1,Ii=-1,document.querySelectorAll("[data-phase]").forEach(t=>t.setAttribute("aria-pressed",Number(t.dataset.phase)===Cn))}function vd(i,e=0,t=null){Hn(!1),Qn.clear();for(let n of document.querySelectorAll("[data-hide-wall]"))n.setAttribute("aria-pressed","false");if(oe("wallReset").disabled=!0,t&&yd(t[4]==="pm"?1:0,t[4]==="palette"?0:1),i===1&&(Sr=!0,oe("cut").setAttribute("aria-pressed","true")),ke=e,Bs(),xl(),Qt(i),dt&&!vn&&t){bl();let n=t[3],s=Af[n];if(s&&tt){Us=s;let[r,o,a,l,c,h,u,p]=s;if(Re.position.set(r,o,a),Pn=l,Vn=c,p){yt[p]=!0,vo(),xo();for(let f of $t.children)f.userData.joint?.key===p&&Is(f,1);dt.shadowMap.needsUpdate=!0}oe("state").textContent=t[0],_o(),Fs()}else if(i===1){let r=Math.max(1,1.15/Re.aspect);if(bn.target.set(4.03,.217,3.3),n.startsWith("Overhead"))bn.minPolarAngle=1e-4,Re.position.set(4.03,13.95*r,3.302);else{let o=new q(4.123,15.28,12.56).normalize().multiplyScalar(16.21*r);Re.position.copy(bn.target).add(o)}bn.update(),Gt()}}document.body.classList.contains("expanded")||oe("viewer").scrollIntoView({behavior:"smooth",block:"start"})}oe("snap").onclick=()=>{if(!dt||!Xt)return;Gt();let i=document.createElement("a");i.download="Interior-0"+(ke+1)+"-"+(Xt===1?"view":wr[Xt-2])+"-"+Date.now()+".png";let e=oe("space"),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.fillStyle="#f0ebe2",n.fillRect(0,0,t.width,t.height),n.drawImage(e,0,0),!tt&&Mr&&n.drawImage(oe("metrics"),0,0,t.width,t.height),i.href=t.toDataURL("image/png"),i.click(),Ns("\u041A\u0430\u0434\u0440 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u0431\u0435\u0437 \u043F\u0430\u043D\u0435\u043B\u0438")};document.querySelector("header .links a.mood").addEventListener("click",ev=>{if(Ct===3){ev.preventDefault();bayViews.show(false)}});var bd=kf();Of({room:()=>Xt,walkTo:vd,canWalk:()=>!vn,onView:Li,download:bd});var N2={PanoLounge:[4,4.21,1.413,2.347],PanoBedroom:[5,5.762,1.462,3.465],PanoKitchen:[3,1.178,1.46,2.036],PanoHall:[7,3.328,1.46,4.529],PanoCloset:[6,6.521,1.45,5.849],PanoBath:[8,1.124,1.425,4.912],PanoBalcony:[10,6.463,1.285,.51],PanoWC:[9,1.104,1.438,3.628]};function F2(i,e,t,n){let[s,r,o,a]=N2[i];if(yd(),vd(s),!dt)return;bl(),Re.position.set(r,o,a),Pn=-e,Vn=Math.max(-1.25,Math.min(1.25,t));let l=Re.aspect<1?68:53;Re.fov=Math.max(l/3.4,Math.min(l,n)),oe("zoom").value=l/Re.fov,Re.updateProjectionMatrix(),Fs()}Gf({onEnter:Li,room:()=>Xt,download:bd,walkTo:vn?null:F2});})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

;document.getElementById("bayLoading").hidden=true;
(() => {
  const byId = id => document.getElementById(id);
  const viewer = byId('viewer');
  const extra = viewer?.querySelector('#sidebar .extra');
  if (!extra || byId('mobileSections')) return;
  const stage = byId('stage'), flat = byId('flat'), still = byId('still');
  const panels = document.createElement('div'), hint = document.createElement('p');
  panels.id = 'mobileSections';
  panels.setAttribute('role', 'group');
  panels.setAttribute('aria-label', 'Управление интерьером');
  hint.id = 'mobileHint';
  byId('tip').after(hint);
  extra.prepend(panels);
  viewer.querySelector('.plans').setAttribute('role','group');
  viewer.querySelector('.plans').setAttribute('aria-label','Вариант планировки');
  const select = id => {
    viewer.dataset.mobilePanel = id;
    for(const button of panels.children)
      button.setAttribute('aria-pressed', String(button.dataset.panel === id));
  };
  for (const [id, name, targets] of [
    ['colour','Палитры','cabinetIntro'], ['views','Ракурсы','cabinetIntro rooms'], ['edit','Настройки','studioPanel tools']
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.dataset.panel = id;
    button.setAttribute('aria-controls', targets);
    button.addEventListener('click', () => select(id));
    panels.appendChild(button);
  }
  select(viewer.querySelector('#studioPanel details[open]') ? 'edit' : 'colour');
  function sync() {
    viewer.dataset.pano = byId('seePano').hidden ? 'off' : 'on';
    const view = !flat.hidden ? 'plan' : !still.hidden ? 'still' :
      stage.hidden ? 'pending' : byId('modes').querySelector('[data-mode="2"][aria-pressed=true]') ? 'walk' : 'orbit';
    if (viewer.dataset.mobileView === view) return;
    viewer.dataset.mobileView = view;
    hint.textContent = view === 'walk'
      ? 'Осмотр — пальцем, движение — стрелками.'
      : 'Вращайте пальцем. Для входа нажмите на комнату.';
  }
  const observer = new MutationObserver(sync);
  for (const part of [stage, flat, still, byId('seePano')]) observer.observe(part, {attributeFilter:['hidden']});
  observer.observe(byId('modes'), {subtree:true, attributeFilter:['aria-pressed']});
  sync();
})();
