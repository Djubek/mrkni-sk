import{D as L,H as P,L as Y,N as q,Q as F,T as j,e as M,f as V,g as T,h as d,j as k,m as I,o as A,s as C}from"./chunk-TSVSQQIC.js";import"./chunk-O2XFH626.js";var K=`
uniform float uVel;      // r\xFDchlos\u0165 skrolovania -1..1
uniform float uAxis;     // 0 = zvisl\xFD pohyb, 1 = vodorovn\xFD p\xE1s
uniform float uHover;
uniform vec2  uMouse;
uniform float uTime;
uniform vec2  uViewport;
uniform float uCurl;
varying vec2 vUv;
varying float vShade;
void main(){
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  float PI = 3.14159265;
  // ohyb: stred pl\xE1tna zaost\xE1va za okrajmi, ako list papiera vo vetre
  float bowY = sin(uv.x * PI);
  float bowX = sin(uv.y * PI);
  float v = uVel;
  w.y += mix(-bowY * v * 70.0, 0.0, uAxis);
  w.x += mix(0.0, -bowX * v * 90.0, uAxis);
  w.z += mix(bowY, bowX, uAxis) * abs(v) * 110.0;
  // valec: pri okraji obrazovky sa pl\xE1tno st\xE1\u010Da dozadu
  float ny = clamp(w.y / (uViewport.y * 0.5), -1.15, 1.15);
  float nx = clamp(w.x / (uViewport.x * 0.5), -1.15, 1.15);
  float edge = mix(ny * ny * ny * ny, nx * nx * nx * nx, uAxis);
  w.z -= edge * uCurl;
  // vlnka pod kurzorom
  float d = distance(uv, uMouse);
  w.z += uHover * sin(d * 22.0 - uTime * 5.0) * exp(-d * 5.0) * 10.0;
  vShade = clamp(-w.z / 400.0, 0.0, 0.45) - clamp(w.z / 600.0, 0.0, 0.1);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Q=`
uniform sampler2D uTex;
uniform vec2 uSize;     // ve\u013Ekos\u0165 pl\xE1tna v px
uniform vec2 uImg;      // ve\u013Ekos\u0165 obr\xE1zka v px
uniform float uRadius;
uniform float uHover;
uniform float uVel;
uniform float uAxis;
uniform vec3 uTint;
uniform float uScroll;  // 0 = vrch str\xE1nky, 1 = spodok (cel\xE1 sn\xEDmka webu)
varying vec2 vUv;
varying float vShade;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  // object-fit: cover, ukotven\xE9 hore (sn\xEDmky webov za\u010D\xEDnaj\xFA hlavi\u010Dkou)
  float rs = uSize.x / uSize.y, ri = uImg.x / uImg.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  vec2 uv = vec2((vUv.x - 0.5) * s.x + 0.5, 1.0 - (1.0 - vUv.y) * s.y - uScroll * (1.0 - s.y));
  float z = 1.0 - uHover * 0.035;
  uv = (uv - vec2(0.5, 1.0)) * z + vec2(0.5, 1.0);
  vec2 shift = mix(vec2(0.0, uVel * 0.012), vec2(uVel * 0.012, 0.0), uAxis);
  vec3 col;
  col.r = texture2D(uTex, uv + shift).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - shift).b;
  col = mix(col, col * uTint, vShade);
  float dist = sdRound((vUv - 0.5) * uSize, uSize * 0.5, uRadius);
  float a = 1.0 - smoothstep(-1.0, 0.5, dist);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`;function te({selector:B="[data-bend]",axis:U=0,curl:D=160,radius:G=14,zIndex:X=1,small:$=!1,full:_=!1}={}){let s=document.createElement("canvas");s.className="bend-canvas",s.setAttribute("aria-hidden","true"),Object.assign(s.style,{position:"fixed",inset:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:String(X)});let u;try{u=new j({canvas:s,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return null}document.body.appendChild(s),u.setPixelRatio(Math.min(devicePixelRatio,1.5)),u.setClearColor(0,0);let S=new A,c=new q(45,1,10,4e3),y=1200;c.position.z=y;let O=new L(1,1,40,40),W=new Y,b="createImageBitmap"in window?new F().setOptions({imageOrientation:"flipY"}):null,R=[],h={uVel:{value:0},uTime:{value:0},uViewport:{value:new d},uAxis:{value:U},uCurl:{value:D}};document.querySelectorAll(B).forEach(o=>{let r=new P({vertexShader:K,fragmentShader:Q,transparent:!0,uniforms:{...h,uTex:{value:null},uSize:{value:new d(1,1)},uImg:{value:new d(16,10)},uRadius:{value:G},uHover:{value:0},uMouse:{value:new d(.5,.5)},uTint:{value:new I(.55,.42,.36)},uScroll:{value:0}}}),f=new C(O,r);f.visible=!1,S.add(f);let a={img:o,mesh:f,mat:r,hover:0,hoverT:0,ready:!1,scroll:0,speed:0,fullState:0,base:null,full:null};R.push(a),o.loading="eager";let m=()=>W.load(o.currentSrc||o.src,t=>{t.colorSpace=T,t.minFilter=V,t.anisotropy=4,a.base=t,a.full||(r.uniforms.uTex.value=t,r.uniforms.uImg.value.set(t.image.width,t.image.height)),a.ready=!0,o.classList.add("gl-hidden")});o.complete&&o.currentSrc?m():o.addEventListener("load",m,{once:!0});let e=o.closest("[data-bend-host]")||o.parentElement;e.addEventListener("pointerenter",()=>{a.hoverT=1;let t=_&&b&&o.dataset.full;t&&!a.fullState&&(a.fullState=1,b.load(t,n=>{if(a.fullState!==1){n.close?.();return}let l=new k(n);l.flipY=!1,l.colorSpace=T,l.generateMipmaps=!1,l.minFilter=M,l.needsUpdate=!0,u.initTexture(l),a.full=l,r.uniforms.uTex.value=l,r.uniforms.uImg.value.set(n.width,n.height),a.fullState=2},void 0,()=>{a.fullState=0}))}),e.addEventListener("pointerleave",()=>{a.hoverT=0}),e.addEventListener("pointermove",t=>{let n=o.getBoundingClientRect();r.uniforms.uMouse.value.set((t.clientX-n.left)/n.width,1-(t.clientY-n.top)/n.height)})});let v=0,i=0;function z(){v=innerWidth,i=innerHeight,u.setSize(v,i,!1),c.aspect=v/i,c.fov=2*Math.atan(i/2/y)*180/Math.PI,c.updateProjectionMatrix(),h.uViewport.value.set(v,i)}z(),addEventListener("resize",z);let H=scrollY,x=0,w=null,p=!0,g=performance.now();function E(o){if(!p)return;let r=Math.min((o-g)/1e3,.05);g=o,h.uTime.value+=r;let f=w!=null?w():scrollY-H;H=scrollY;let a=Math.max(-1,Math.min(1,f/45));x+=(a-x)*Math.min(1,r*7),h.uVel.value=x;let m=!1;for(let e of R){let t=e.img.getBoundingClientRect(),n=e.ready&&t.bottom>-200&&t.top<i+200&&t.right>-200&&t.left<v+200&&t.width>0;if(e.mesh.visible=n,e.full&&!e.hoverT&&(t.bottom<-i||t.top>i*2)&&(e.full.image.close?.(),e.full.dispose(),e.full=null,e.fullState=0,e.scroll=0,e.speed=0,e.mat.uniforms.uScroll.value=0,e.base&&(e.mat.uniforms.uTex.value=e.base,e.mat.uniforms.uImg.value.set(e.base.image.width,e.base.image.height))),e.fullState===1&&!e.hoverT&&(e.fullState=0),!!n){if(m=!0,e.hover+=(e.hoverT-e.hover)*Math.min(1,r*6),e.mat.uniforms.uHover.value=e.hover,e.fullState===2){let l=e.mat.uniforms.uImg.value,N=Math.min(l.y,l.x*(t.height/t.width)),Z=Math.max(1,l.y-N),J=e.hoverT?520:-2600;e.speed+=(J-e.speed)*Math.min(1,r*(e.hoverT?2.5:8)),e.scroll=Math.min(1,Math.max(0,e.scroll+e.speed*r/Z)),e.scroll===0&&!e.hoverT&&(e.speed=0),e.mat.uniforms.uScroll.value=e.scroll}e.mat.uniforms.uSize.value.set(t.width,t.height),e.mesh.scale.set(t.width,t.height,1),e.mesh.position.set(t.left+t.width/2-v/2,i/2-t.top-t.height/2,0)}}m?u.render(S,c):u.clear(),requestAnimationFrame(E)}return requestAnimationFrame(E),document.addEventListener("visibilitychange",()=>{document.hidden?p=!1:p||(p=!0,g=performance.now(),requestAnimationFrame(E))}),{canvas:s,useVelocity(o){w=o}}}export{te as createBend};
