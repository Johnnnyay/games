/* Ninety: small voxel renderer (WebGL2, no libraries). Every object is made of boxes. */
"use strict";
const NE = (function(){
const FL = 14; // floats per box: pos3 scale3 quat4 color3 glow1
const hexCache = {};
function rgb(h){ return hexCache[h] || (hexCache[h] = [parseInt(h.slice(1,3),16)/255, parseInt(h.slice(3,5),16)/255, parseInt(h.slice(5,7),16)/255]); }
function shade(h,f){ const c=rgb(h); return "#"+c.map(function(v){ return Math.max(0,Math.min(255,Math.round(v*255*f))).toString(16).padStart(2,"0"); }).join(""); }
const qy=function(a){ return [0,Math.sin(a/2),0,Math.cos(a/2)]; };
const qx=function(a){ return [Math.sin(a/2),0,0,Math.cos(a/2)]; };
const qz=function(a){ return [0,0,Math.sin(a/2),Math.cos(a/2)]; };
function qm(a,b){ return [a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1], a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0], a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3], a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]; }
function qr(q,v){ const x=q[0],y=q[1],z=q[2],w=q[3], tx=2*(y*v[2]-z*v[1]), ty=2*(z*v[0]-x*v[2]), tz=2*(x*v[1]-y*v[0]);
  return [v[0]+w*tx+y*tz-z*ty, v[1]+w*ty+z*tx-x*tz, v[2]+w*tz+x*ty-y*tx]; }
function slerp(a,b,t){ let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3], s=d<0?-1:1; const o=a.map(function(v,i){ return v*(1-t)+b[i]*s*t; }); const l=Math.hypot(o[0],o[1],o[2],o[3])||1; return o.map(function(v){ return v/l; }); }

/* A list of boxes with a movable frame. box(x,y,z,...) : x,z centre, y bottom, in the frame's space. */
function List(cap){ this.a=new Float32Array((cap||256)*FL); this.n=0; this.at(0,0,0); }
List.prototype={
  clear:function(){ this.n=0; return this; },
  at:function(x,y,z,yaw,s,tilt){ this.x=x;this.y=y;this.z=z;this.s=s==null?1:s;this.q=qy(yaw||0); if(tilt) this.q=qm(this.q,tilt); return this; },
  raw:function(px,py,pz,sx,sy,sz,q,col,glow){
    if((this.n+1)*FL>this.a.length){ const b=new Float32Array(this.a.length*2); b.set(this.a); this.a=b; }
    const c=typeof col==="string"?rgb(col):col, a=this.a; let i=this.n*FL; this.n++;
    a[i++]=px;a[i++]=py;a[i++]=pz;a[i++]=sx;a[i++]=sy;a[i++]=sz;a[i++]=q[0];a[i++]=q[1];a[i++]=q[2];a[i++]=q[3];a[i++]=c[0];a[i++]=c[1];a[i++]=c[2];a[i]=glow||0; },
  box:function(x,y,z,sx,sy,sz,col,glow){ const s=this.s,v=qr(this.q,[x*s,(y+sy/2)*s,z*s]);
    this.raw(this.x+v[0],this.y+v[1],this.z+v[2],sx*s,sy*s,sz*s,this.q,col,glow); return this; },
  /* a box hanging from a pivot, swung by an angle around x (limbs) or any quaternion */
  limb:function(px,py,pz,len,w,d,q,col){ const s=this.s,o=qr(q,[0,-len/2,0]),v=qr(this.q,[(px+o[0])*s,(py+o[1])*s,(pz+o[2])*s]);
    this.raw(this.x+v[0],this.y+v[1],this.z+v[2],w*s,len*s,d*s,qm(this.q,q),col,0); return this; }
};

const VS=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
layout(location=2) in vec3 iP; layout(location=3) in vec3 iS; layout(location=4) in vec4 iQ; layout(location=5) in vec4 iC;
uniform mat4 uVP,uLVP; out vec3 vW,vN,vL,vLN; out vec4 vC; out vec4 vS; out float vH;
vec3 rot(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vec3 l=aP*iS; vW=rot(iQ,l)+iP; vN=rot(iQ,aN); vL=l; vLN=aN; vC=iC; vH=(aP.y+.5)*iS.y; vS=uLVP*vec4(vW+vN*.05,1.); gl_Position=uVP*vec4(vW,1.); }`;
const FS=`#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vW,vN,vL,vLN; in vec4 vC; in vec4 vS; in float vH; out vec4 o;
uniform sampler2DShadow uSh; uniform vec3 uSun,uSunC,uSkyC,uGndC,uFog,uEye; uniform vec2 uFogR;
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){ vec3 n=normalize(vN); float d=max(dot(n,uSun),0.);
  float sh=1.; vec3 s=vS.xyz/vS.w*.5+.5;
  if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){ sh=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) sh+=texture(uSh,vec3(s.xy+vec2(i,j)/2048.,s.z-.0012)); sh/=9.;
    vec2 e=abs(s.xy-.5)*2.; sh=mix(sh,1.,smoothstep(.85,1.,max(e.x,e.y))); }
  vec3 g=floor((vL+vLN*.01+40.)*5.); float tex=.95+.1*hash(g+floor(vC.rgb*9.));
  vec3 c=vC.rgb*tex; float ao=.8+.2*clamp(vH/.7,0.,1.);
  vec3 lit=c*(mix(uGndC,uSkyC,n.y*.5+.5)*ao+uSunC*d*sh);
  lit=mix(lit,vC.rgb*1.12,vC.a);
  float f=smoothstep(uFogR.x,uFogR.y,length(vW-uEye)); o=vec4(mix(lit,uFog,f),1.); }`;
const SVS=`#version 300 es
layout(location=0) in vec3 aP; layout(location=2) in vec3 iP; layout(location=3) in vec3 iS; layout(location=4) in vec4 iQ; uniform mat4 uLVP;
void main(){ vec3 v=aP*iS; v=v+2.*cross(iQ.xyz,cross(iQ.xyz,v)+iQ.w*v)+iP; gl_Position=uLVP*vec4(v,1.); }`;
const SFS=`#version 300 es
precision mediump float; void main(){}`;
const KVS=`#version 300 es
out vec2 u; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); u=p; gl_Position=vec4(p,.9999,1.); }`;
const KFS=`#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform vec3 uF,uR,uU,uTop,uFog,uSun,uSunC; uniform vec2 uT; uniform float uStars;
float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
void main(){ vec3 d=normalize(uF+uR*u.x*uT.x+uU*u.y*uT.y); vec3 c=mix(uFog,uTop,smoothstep(.0,.55,d.y));
  float s=max(dot(d,uSun),0.); c+=uSunC*(step(.9975,s)*.5+pow(s,24.)*.16);
  if(uStars>0.&&d.y>.05){ vec2 g=floor(vec2(atan(d.x,-d.z)*70.,d.y*90.)); c+=step(.988,h(g))*uStars*smoothstep(.05,.3,d.y); }
  o=vec4(c,1.); }`;

function mul(a,b){ const o=new Float32Array(16); for(let c=0;c<4;c++)for(let r=0;r<4;r++){ let s=0; for(let k=0;k<4;k++) s+=a[k*4+r]*b[c*4+k]; o[c*4+r]=s; } return o; }
const sub=function(a,b){ return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]; };
const nrm=function(a){ const l=Math.hypot(a[0],a[1],a[2])||1; return [a[0]/l,a[1]/l,a[2]/l]; };
const crs=function(a,b){ return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; };
const dot=function(a,b){ return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; };
function look(e,t){ const f=nrm(sub(t,e)), r=nrm(crs(f,[0,1,0])), u=crs(r,f); return {m:new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,e),-dot(u,e),dot(f,e),1]),f:f,r:r,u:u}; }

function Renderer(cv){
  const gl=cv.getContext("webgl2",{antialias:true,powerPreference:"high-performance"}); if(!gl) throw new Error("no webgl2");
  function prog(v,f){ const p=gl.createProgram(); [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(x){ const s=gl.createShader(x[0]); gl.shaderSource(s,x[1]); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p,s); }); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS); for(let i=0;i<n;i++){ const a=gl.getActiveUniform(p,i); u[a.name]=gl.getUniformLocation(p,a.name); } return {p:p,u:u}; }
  const main=prog(VS,FS), shp=prog(SVS,SFS), sky=prog(KVS,KFS), empty=gl.createVertexArray();
  const cube=[]; [[0,1,2],[1,2,0],[2,0,1]].forEach(function(ax){ [1,-1].forEach(function(s){ const n=[0,0,0]; n[ax[0]]=s; const q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]; if(s<0) q.reverse(); q.forEach(function(k){ const v=[0,0,0]; v[ax[0]]=s*.5; v[ax[1]]=k[0]*.5; v[ax[2]]=k[1]*.5; cube.push(v[0],v[1],v[2],n[0],n[1],n[2]); }); }); });
  const cb=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,cb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cube),gl.STATIC_DRAW);
  function layer(){ const vao=gl.createVertexArray(), b=gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER,cb);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
    gl.bindBuffer(gl.ARRAY_BUFFER,b); [[2,3,0],[3,3,12],[4,4,24],[5,4,40]].forEach(function(x){ gl.enableVertexAttribArray(x[0]); gl.vertexAttribPointer(x[0],x[1],gl.FLOAT,false,FL*4,x[2]); gl.vertexAttribDivisor(x[0],1); });
    gl.bindVertexArray(null); return {vao:vao,b:b,n:0}; }
  const stat=layer(), dyn=layer();
  function fill(l,list,use){ gl.bindBuffer(gl.ARRAY_BUFFER,l.b); gl.bufferData(gl.ARRAY_BUFFER,list.a.subarray(0,list.n*FL),use); l.n=list.n; }
  const SZ=2048, tex=gl.createTexture(), fb=gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D,tex); gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);
  [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]].forEach(function(x){ gl.texParameteri(gl.TEXTURE_2D,x[0],x[1]); });
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  const self=this; let vp=null; this.gl=gl; this.bare=false; /* bare: draw only the moving list, for the little pictures in the picker */
  this.setStatic=function(list){ fill(stat,list,gl.STATIC_DRAW); };
  function draw(){ (self.bare?[dyn]:[stat,dyn]).forEach(function(l){ if(!l.n) return; gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLES,0,36,l.n); }); }
  this.render=function(list,cam,th,focus){
    fill(dyn,list,gl.DYNAMIC_DRAW);
    const dpr=Math.min(devicePixelRatio||1,2)*(this.q||1), W=Math.max(1,Math.round(cv.clientWidth*dpr)), H=Math.max(1,Math.round(cv.clientHeight*dpr)); if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    const asp=W/H, ty=Math.tan(cam.fov/2), nr=.2, fr=160, P=new Float32Array([1/(ty*asp),0,0,0,0,1/ty,0,0,0,0,-(fr+nr)/(fr-nr),-1,0,0,-2*fr*nr/(fr-nr),0]);
    const V=look(cam.eye,cam.to); vp=mul(P,V.m);
    const sun=nrm(th.sun), R=26, st=2*R/SZ; let L=look([0,0,0],[-sun[0],-sun[1],-sun[2]]); // snap to texels so shadows do not shimmer
    const cx=Math.round(dot(L.r,focus)/st)*st, cy=Math.round(dot(L.u,focus)/st)*st, cz=dot(L.f,focus), le=[0,1,2].map(function(i){ return L.r[i]*cx+L.u[i]*cy+L.f[i]*(cz-45); }), lm=look(le,[le[0]+L.f[0],le[1]+L.f[1],le[2]+L.f[2]]).m;
    const lvp=mul(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-2/90,0,0,0,-1,1]),lm);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.viewport(0,0,SZ,SZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(shp.p); gl.uniformMatrix4fv(shp.u.uLVP,false,lvp); draw();
    gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,W,H); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(main.p); const u=main.u; gl.uniformMatrix4fv(u.uVP,false,vp); gl.uniformMatrix4fv(u.uLVP,false,lvp); gl.uniform1i(u.uSh,0);
    gl.uniform3fv(u.uSun,sun); gl.uniform3fv(u.uSunC,rgb(th.sunC).map(function(v){ return v*th.sunP; })); gl.uniform3fv(u.uSkyC,rgb(th.amb)); gl.uniform3fv(u.uGndC,rgb(th.amb2)); gl.uniform3fv(u.uFog,rgb(th.fog)); gl.uniform3fv(u.uEye,cam.eye); gl.uniform2f(u.uFogR,th.fogR[0],th.fogR[1]); draw();
    gl.useProgram(sky.p); gl.bindVertexArray(empty); gl.depthFunc(gl.LEQUAL); const k=sky.u; gl.uniform3fv(k.uF,V.f); gl.uniform3fv(k.uR,V.r); gl.uniform3fv(k.uU,V.u); gl.uniform2f(k.uT,ty*asp,ty); gl.uniform3fv(k.uTop,rgb(th.top)); gl.uniform3fv(k.uFog,rgb(th.fog)); gl.uniform3fv(k.uSun,sun); gl.uniform3fv(k.uSunC,rgb(th.sunC)); gl.uniform1f(k.uStars,th.stars||0); gl.drawArrays(gl.TRIANGLES,0,3); gl.depthFunc(gl.LESS); gl.bindVertexArray(null);
  };
  this.project=function(p){ if(!vp) return null; const q=[0,1,3].map(function(r){ return vp[r]*p[0]+vp[4+r]*p[1]+vp[8+r]*p[2]+vp[12+r]; }); return q[2]<=.1?null:[(q[0]/q[2]*.5+.5)*cv.clientWidth,(.5-q[1]/q[2]*.5)*cv.clientHeight]; };
}
return {List:List,Renderer:Renderer,qx:qx,qy:qy,qz:qz,qm:qm,qr:qr,slerp:slerp,shade:shade,rgb:rgb};
})();
