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
  lit=mix(lit,vC.rgb*1.12,vC.a>1.5?.4:vC.a);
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

/* ---- the richer picture, only for places whose sky has `fx` (gameworld.js). Everything else is drawn exactly as before.
   fx:{mid,midAt, low: three colors of sky and one under the horizon, neb:{c:[a,b],k,s,y} clouds or nebula, tw: twinkling stars,
       planet:{d:direction,r:size,k:"gas"|"sea",c:[3 colors],l:light from,rim,ring}, flare: a sun you can see, bloom, far, tilt: look up a little,
       mist:[color,top,depth] what the deep fades into, mirror: height of the water that reflects}
   A box's glow is also its material: 0 to 1 glows, 2 is a mirror, 3 is ice,
   4 to 4.9 is a wall full of windows (.1 round and tall ones, green and gold; .3 cold city; .5 long office strips; .7 white and gold), 5 is water that runs. */
const MIRROR=2, ICE=3, WALL=4, WATER=5;
const SKYF=`
uniform vec3 uSD,uTop,uMid,uFog,uLow,uSun,uSunC,uN1,uN2,uP1,uP2,uP3,uPD,uPL,uPR,uRing; uniform vec4 uNeb,uPl,uSk; uniform float uTime;
float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*8.7+1.)*.08; }
vec3 skyG(vec3 d){ float y=d.y; return y<0.?mix(uFog,uLow,smoothstep(0.,.32,-y)):y<uSk.x?mix(uFog,uMid,smoothstep(0.,uSk.x,y)):mix(uMid,uTop,smoothstep(uSk.x,uSk.x+.5,y)); }
vec3 skyC(vec3 d,out vec3 gl){ gl=vec3(0.); vec3 c=skyG(d); float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.)); vec2 cell=floor(vec2(az,el)*150.); vec2 qa=(cell+.5)/150.; vec3 q=vec3(sin(qa.x)*cos(qa.y),sin(qa.y),-cos(qa.x)*cos(qa.y));
  if(uNeb.x>0.){ vec3 p=q*uNeb.y*vec3(1.,uNeb.z,1.)+uNeb.w; float n=fbm(p),m=fbm(p*1.7+11.); float k=smoothstep(.42,.72,n)*uNeb.x*smoothstep(-.12,.1,d.y); vec3 nc=mix(uN1,uN2,smoothstep(.35,.65,m)); c=mix(c,nc,k); gl+=nc*k*k*.10; }
  float s=max(dot(d,uSD),0.);
  if(uSk.y>0.){ vec2 f=floor(vec2(az,el)*240.); float r=h1(f+17.); float t=step(.9945,r)*(.35+.65*h1(f+3.))*uSk.y*smoothstep(-.2,.12,d.y)*(.55+.45*sin(uTime*(1.+r*3.)+r*900.)); c+=t; gl+=t*.4; }
  if(uSk.z>0.){ float disc=smoothstep(.9992,.9995,s); c+=uSunC*(pow(s,18.)*.3+pow(s,220.)*.8)*uSk.z+disc; gl+=(uSunC*pow(s,400.)*1.2+disc)*uSk.z; }
  if(uPl.x>0.){ vec3 rx=normalize(cross(uPD,vec3(0.,1.,0.))),ry=cross(rx,uPD); float z0=dot(d,uPD); vec2 p=vec2(dot(d,rx),dot(d,ry))/sin(uPl.x); if(z0>0.){ float R=length(p); vec2 pq=(floor(p*uPl.z)+.5)/uPl.z; float R2=length(pq);
      vec3 ln=normalize(uPL); float side=dot(normalize(vec3(p,.35)),ln);
      if(R2<1.){ vec3 n=vec3(pq,sqrt(max(0.,1.-R2*R2))); float li=smoothstep(-.18,.75,dot(n,ln)); vec3 b; if(uPl.y<.5){ float w=n.y*5.5+fbm(n*3.+4.)*2.6; b=mix(uP1,uP2,smoothstep(.3,.7,.5+.5*sin(w*2.1))); b=mix(b,uP3,smoothstep(.55,.75,fbm(n*vec3(3.,7.,3.)+9.))); }
        else { vec3 m=n; float ca=cos(uTime*.008),sa=sin(uTime*.008); m.xz=mat2(ca,-sa,sa,ca)*m.xz; float ld=fbm(m*2.3+2.); b=mix(uP1,uP1*1.7,smoothstep(.3,.5,ld)); b=mix(b,uP2,smoothstep(.555,.585,ld)); float cl=smoothstep(.5,.66,fbm(m*vec3(3.2,5.,3.2)+20.)); b=mix(b,uP3,cl*.9); float ci=step(.9,h1(floor(pq*uPl.z)))*step(.555,ld)*(1.-li)*(1.-cl); gl+=vec3(1.,.7,.3)*ci*.8; b+=vec3(1.,.65,.25)*ci*4.; }
        float rim=pow(1.-n.z,2.6); c=b*(li*.95+.05)+(uPl.y<.5?c*(1.-li)*.62:vec3(0.))+uPR*rim*(li*1.1+.12); gl+=uPR*rim*li*.45+b*li*.04; }
      float o=max(0.,R-1.); float at=exp(-o*9.)*smoothstep(-.5,.8,side)*step(1.,R2); c+=uPR*at*.75; gl+=uPR*at*.3;
      if(uPl.w>0.){ float a=.38; vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*pq; v.y*=4.2; float r=length(v); float rg=step(1.35,r)*step(r,2.15)*(.35+.65*step(.4,vn(vec3(r*22.,1.,1.))))*(1.-step(1.74,r)*step(r,1.8)); if(v.y<0.||R2>=1.) { c=mix(c,uRing,rg*.75*uPl.w); gl+=uRing*rg*.12; } } } }
  return c; }`;
const VS2=VS.replace("out float vH;","out float vH; flat out vec3 vB; uniform float uFlip;").replace("vH=(aP.y+.5)*iS.y;","vH=(aP.y+.5)*iS.y; vB=iS;").replace("gl_Position=uVP*vec4(vW,1.);","vec3 q=vW; if(uFlip>-9e3) q.y=2.*uFlip-q.y; gl_Position=uVP*vec4(q,1.);");
const FS2=`#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vW,vN,vL,vLN; in vec4 vC; in vec4 vS; in float vH; flat in vec3 vB; layout(location=0) out vec4 o; layout(location=1) out vec4 gO;
uniform sampler2DShadow uSh; uniform sampler2D uRef; uniform vec3 uSkyC,uGndC,uEye,uMistC,uSunD; uniform vec2 uFogR,uRes,uMist; uniform float uFlip,uPlane;
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`+SKYF+`
void main(){ if(uFlip>-9e3&&vW.y<uFlip+.02) discard; vec3 n=normalize(vN),e=vW-uEye; if(uFlip>-9e3) e.y=2.*uFlip-vW.y-uEye.y; float D=length(e); vec3 v=e/D; float d=max(dot(n,uSun),0.); float a=vC.a;
  float sh=1.; vec3 s=vS.xyz/vS.w*.5+.5;
  if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){ sh=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) sh+=texture(uSh,vec3(s.xy+vec2(i,j)/2048.,s.z-.0012)); sh/=9.;
    vec2 q=abs(s.xy-.5)*2.; sh=mix(sh,1.,smoothstep(.85,1.,max(q.x,q.y))); }
  vec3 c=vC.rgb*(.93+.14*hash(floor((vL+vLN*.01+40.)*5.)+floor(vC.rgb*9.)));
  vec3 lit=c*(mix(uGndC,uSkyC,n.y*.5+.5)*(.72+.28*clamp(vH/1.2,0.,1.))+uSunD*d*sh), g=vec3(0.); float al=1.;
  vec3 ed=vB*.5-abs(vL)+abs(vLN)*99.; float edge=min(min(ed.x,ed.y),ed.z);
  if(a>4.95){ vec3 x; float fl=step(abs(vLN.y),.5); vec2 w=fl>.5?vec2(abs(vLN.x)>.5?vW.z:vW.x,vW.y+uTime*9.):vW.xz; vec2 c0=floor(w*(fl>.5?vec2(3.2,1.1):vec2(2.4)))/2.4; float q=fl>.5?vn(vec3(c0.x*2.2,c0.y*.55,2.)):vn(vec3(c0*.7,uTime*.45))*.6+vn(vec3(c0*1.9+4.,uTime*.7))*.4; float w1=fl>.5?smoothstep(.32,.62,q):smoothstep(.64,.7,q); vec3 deep=vC.rgb*(uSkyC*.75+uSunD*.35*(.4+.6*sh)); lit=fl>.5?mix(deep*1.25,vec3(.93,.97,1.),w1*.85):mix(deep,vec3(.9,.97,1.),w1*.5); if(fl<.5){ float F=.12+.6*pow(1.-max(dot(-v,n),0.),3.); lit=mix(lit,skyC(reflect(v,normalize(n+vec3(q-.5,0.,q-.5)*.12)),x),F); g=x*F*.3; } g+=vec3(.6,.75,1.)*w1*fl*.10; }
  else if(a>3.5){ if(abs(vLN.y)<.5){ float st=fract(a), cw=st<.2?.62:st<.4?.72:st<.6?.5:.42, ch=st<.2?1.15:st<.4?.95:st<.6?1.3:.7; vec2 p=vec2(abs(vLN.x)>.5?vL.z:vL.x,vL.y+vB.y*.5); vec2 id=floor(p/vec2(cw,ch)), f0=p/vec2(cw,ch)-id-.5; float sd=floor(dot(vC.rgb,vec3(91.,57.,133.)))+floor(vB.y*3.)+vLN.x*3.+vLN.z*7.; float row=h1(vec2(id.y,sd)), rw=h1(id+sd*1.37), rc=h1(id*1.7+sd+9.), on, mk; vec3 wc;
      if(st<.2){ on=step(rw,.72); float rd=step(length(f0*vec2(cw,ch)),.24); mk=row<.33?rd:row<.7?step(abs(f0.x),.27)*step(abs(f0.y),.4):(rc<.4?rd:step(abs(f0.x),.16)*step(abs(f0.y),.4)); wc=rc<.5?vec3(.72,1.,.42):rc<.85?vec3(1.,.84,.36):vec3(.35,1.,.85); }
      else if(st<.4){ on=step(rw,.18+.42*step(row,.55)); mk=step(abs(f0.x),row<.3?.5:.3)*step(abs(f0.y),row<.3?.14:.32); wc=rc<.45?vec3(.35,.75,1.):rc<.7?vec3(1.,.4,.85):rc<.88?vec3(.6,.45,1.):vec3(1.,.8,.45); }
      else if(st<.6){ on=step(h1(vec2(floor(id.x/6.),id.y)+sd),.62); mk=step(abs(f0.y),.2); wc=row<.5?vec3(.3,.85,1.):row<.8?vec3(1.,.35,.75):vec3(1.,.75,.4); }
      else { on=step(rw,.4); mk=step(abs(f0.x),.3)*step(abs(f0.y),.3); wc=rc<.7?vec3(1.,.78,.4):vec3(.6,.9,1.); }
      float px=max(fwidth(p.x)/cw,fwidth(p.y)/ch), far=smoothstep(.35,.9,px); float av=st<.2?.26:st<.4?.13:st<.6?.22:.13; float in0=step(.12,min(p.x+(abs(vLN.x)>.5?vB.z:vB.x)*.5,(abs(vLN.x)>.5?vB.z:vB.x)*.5-p.x)); float W=mix(on*mk,av,far)*in0; float br=.55+.6*rc; lit*=1.-.25*mk*in0*(1.-far)*(1.-on); lit=mix(lit,wc*br*1.05,W); g=wc*W*br*(st>.6?.55:.62); } }
  else if(a>2.5){ float th=.05+.05*min(vB.x,min(vB.y,vB.z)), E=1.-smoothstep(th*.4,th*1.6,edge), F=pow(1.-abs(dot(v,n)),2.); vec3 x; vec3 r=skyC(refract(v,n,.8),x); float up=n.y*.5+.5; lit=vC.rgb*vC.rgb*(.30+.5*up+.35*d*sh)+r*.25+vec3(.5,.85,1.)*(E*.34+F*.34); g=vC.rgb*(E*.22+F*.24+.05); al=clamp(.66+E*.25+F*.25,0.,1.); }
  else if(a>1.5){ vec3 x=vec3(0.),r; if(n.y>.9&&uPlane>-9e3&&uFlip<-9e3){ vec2 w=vec2(vn(vec3(floor(vW.xz*3.)/3.*1.3,uTime*.7)),vn(vec3(floor(vW.zx*3.)/3.*1.3+9.,uTime*.7)))-.5; vec4 t=texture(uRef,gl_FragCoord.xy/uRes+w*vec2(.02,.035)*min(1.,14./D)); r=t.rgb; x=t.rgb*t.a; } else { r=skyC(reflect(v,n),x); x*=.5; }
    float F=n.y>.9?.42+.5*pow(1.-max(dot(-v,n),0.),2.):.86; lit=mix(lit,r,F); if(n.y<.9){ float E=1.-smoothstep(.03,.12,edge); lit+=E*.6; x+=vec3(.7,.8,1.)*E*.5; } g=x*F*.7; }
  else { lit=mix(lit,vC.rgb*1.08+a*a*.10,a); g=vC.rgb*smoothstep(.5,1.,a); }
  float m=clamp((uMist.x-vW.y)/uMist.y,0.,1.); m=m*(2.-m); lit=mix(lit,uMistC,m*.97); float f=smoothstep(uFogR.x,uFogR.y,D); lit=mix(lit,skyG(v),f);
  g*=(1.-f)*(1.-m*.85); o=vec4(lit,uFlip>-9e3?clamp(max(g.r,max(g.g,g.b)),0.,1.):al); gO=vec4(g,al); }`;
const KFS2=`#version 300 es
precision highp float; in vec2 u; layout(location=0) out vec4 o; layout(location=1) out vec4 gO; uniform vec3 uF,uR,uU; uniform vec2 uT; uniform float uFl;`+SKYF+`
void main(){ vec3 d=normalize(uF+uR*u.x*uT.x+uU*u.y*uT.y),g; if(uFl>.5) d.y=-d.y; vec3 c=skyC(d,g); o=vec4(c,uFl>.5?clamp(max(g.r,max(g.g,g.b)),0.,1.):1.); gO=vec4(g,1.); }`;
const BLUR=`#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D uA; uniform vec2 uD;
void main(){ vec2 p=u*.5+.5; vec3 c=texture(uA,p).rgb*.227; c+=(texture(uA,p+uD*1.385).rgb+texture(uA,p-uD*1.385).rgb)*.316; c+=(texture(uA,p+uD*3.231).rgb+texture(uA,p-uD*3.231).rgb)*.0703; o=vec4(c,1.); }`;
const POST=`#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D uA,uB,uC; uniform float uK;
void main(){ vec2 p=u*.5+.5; vec3 c=texture(uA,p).rgb+(texture(uB,p).rgb*.85+texture(uC,p).rgb*1.25)*uK; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.1); vec3 x=max(c-.8,0.); c=min(c,vec3(.8))+x/(1.+x*2.2)*1.; c*=1.-.22*dot(u,u)*.5; o=vec4(c,1.); }`;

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
  /* ice is drawn after everything else, so you can see through it */
  const statS=layer(), dynS=layer(), iceS=layer(), iceD=layer(), part=[new List(8),new List(8)]; let F=null, off=false, stList=null, split0=null;
  function split(list,a,b,use){ const n=list.n*FL, s=list.a; let any=false; for(let i=FL-1;i<n;i+=FL) if(s[i]>2.5&&s[i]<3.5){ any=true; break; } if(!any){ fill(a,list,use); b.n=0; return; }
    part.forEach(function(p){ p.clear(); if(p.a.length<n) p.a=new Float32Array(n); }); for(let i=0;i<n;i+=FL){ const p=part[s[i+FL-1]>2.5&&s[i+FL-1]<3.5?1:0], o=p.n*FL; for(let k=0;k<FL;k++) p.a[o+k]=s[i+k]; p.n++; } fill(a,part[0],use); fill(b,part[1],use); }
  this.setStatic=function(list){ fill(stat,list,gl.STATIC_DRAW); stList=list; split0=null; };
  function target(w,h,f,depth){ const t=gl.createTexture(), b=gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h); [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(x){ gl.texParameteri(gl.TEXTURE_2D,x[0],x[1]); }); gl.bindFramebuffer(gl.FRAMEBUFFER,b); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); f.tex.push(t); f.fbs.push(b); if(depth){ const d=gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,d); gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d); f.rbs.push(d); } if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) f.bad=true; return {t:t,b:b,w:w,h:h}; }
  function drop(){ if(!F||!F.tex) return; F.tex.forEach(function(t){ gl.deleteTexture(t); }); F.fbs.forEach(function(b){ gl.deleteFramebuffer(b); }); F.rbs.forEach(function(b){ gl.deleteRenderbuffer(b); }); }
  /* the surfaces the rich picture is painted on. False when this device can't, and then it gets the plain one */
  function ready(W,H,mir){ if(off) return false; try{ if(!ready.p) ready.p={main:prog(VS2,FS2),sky:prog(KVS,KFS2),blur:prog(KVS,BLUR),post:prog(KVS,POST)}; }catch(e){ off=true; return false; }
    if(!F||F.W!==W||F.H!==H||mir&&!F.ref){ drop(); const f=F={W:W,H:H,tex:[],fbs:[],rbs:[]}, n=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)); f.ms=gl.createFramebuffer(); f.fbs.push(f.ms); gl.bindFramebuffer(gl.FRAMEBUFFER,f.ms); [[gl.COLOR_ATTACHMENT0,gl.RGBA8],[gl.COLOR_ATTACHMENT1,gl.RGBA8],[gl.DEPTH_ATTACHMENT,gl.DEPTH_COMPONENT24]].forEach(function(x){ const b=gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,x[1],W,H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,x[0],gl.RENDERBUFFER,b); f.rbs.push(b); }); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]); if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) f.bad=true;
      f.a=target(W,H,f); f.g=target(W,H,f); const w=Math.max(1,W>>2),h=Math.max(1,H>>2),w2=Math.max(1,W>>4),h2=Math.max(1,H>>4); f.b1=target(w,h,f); f.b2=target(w,h,f); f.c1=target(w2,h2,f); f.c2=target(w2,h2,f); if(mir) f.ref=target(Math.max(1,W>>1),Math.max(1,H>>1),f,true); gl.bindFramebuffer(gl.FRAMEBUFFER,null); if(f.bad||gl.getError()){ drop(); F=null; off=true; gl.bindTexture(gl.TEXTURE_2D,tex); return false; } }
    return true; }
  function rich(list,cam,th,focus,W,H){ gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex); const fx=th.fx, P0=ready.p, dir=function(a){ return nrm(a); }, t0=performance.now()/1000%3600;
    if(split0!==stList){ split(stList,statS,iceS,gl.STATIC_DRAW); split0=stList; } split(list,dynS,iceD,gl.DYNAMIC_DRAW);
    const asp=W/H, ty=Math.tan(cam.fov/2), nr=.25, fr=fx.far||160, P=new Float32Array([1/(ty*asp),0,0,0,0,1/ty,0,0,0,0,-(fr+nr)/(fr-nr),-1,0,0,-2*fr*nr/(fr-nr),0]), up=(fx.tilt||0)*Math.hypot(cam.to[0]-cam.eye[0],cam.to[2]-cam.eye[2]);
    const V=look(cam.eye,[cam.to[0],cam.to[1]+up,cam.to[2]]); vp=mul(P,V.m); const sun=nrm(th.sun), lvp=shadow(sun,focus,[statS,dynS,iceS,iceD]);
    const pl=fx.planet, nb=fx.neb||{c:["#000000","#000000"],k:0,s:1,y:1}, v3=function(k,n,a){ if(k[n]) gl.uniform3fv(k[n],a); };
    const skyU=function(k){ v3(k,"uTop",rgb(th.top)); v3(k,"uMid",rgb(fx.mid||th.top)); v3(k,"uFog",rgb(th.fog)); v3(k,"uLow",rgb(fx.low||th.fog)); v3(k,"uSun",sun); v3(k,"uSD",fx.sun?dir(fx.sun):sun); v3(k,"uSunC",rgb(th.sunC)); v3(k,"uN1",rgb(nb.c[0])); v3(k,"uN2",rgb(nb.c[1])); gl.uniform4f(k.uNeb,nb.k,nb.s,nb.y||1,nb.o||0); gl.uniform4f(k.uSk,fx.midAt||.25,fx.tw||0,fx.flare||0,0); gl.uniform1f(k.uTime,t0);
      if(pl){ v3(k,"uP1",rgb(pl.c[0])); v3(k,"uP2",rgb(pl.c[1])); v3(k,"uP3",rgb(pl.c[2])); v3(k,"uPD",dir(pl.d)); v3(k,"uPL",dir(pl.l)); v3(k,"uPR",rgb(pl.rim)); v3(k,"uRing",rgb(pl.ring||"#000000")); } gl.uniform4f(k.uPl,pl?pl.r:0,pl&&pl.k==="sea"?1:0,pl&&pl.px||46,pl&&pl.ring?1:0); };
    const world=function(flip){ gl.useProgram(P0.main.p); const u=P0.main.u; gl.uniformMatrix4fv(u.uVP,false,vp); gl.uniformMatrix4fv(u.uLVP,false,lvp); gl.uniform1i(u.uSh,0); gl.uniform1i(u.uRef,1); skyU(u); v3(u,"uSunD",rgb(th.sunC).map(function(x){ return x*th.sunP; })); v3(u,"uSkyC",rgb(th.amb)); v3(u,"uGndC",rgb(th.amb2)); gl.uniform3fv(u.uEye,cam.eye); gl.uniform2f(u.uFogR,th.fogR[0],th.fogR[1]); gl.uniform2f(u.uRes,W,H); gl.uniform1f(u.uFlip,flip==null?-1e4:flip); gl.uniform1f(u.uPlane,fx.mirror==null?-1e4:fx.mirror); const m=fx.mist||["#000000",-1e4,1]; v3(u,"uMistC",rgb(m[0])); gl.uniform2f(u.uMist,m[1],m[2]);
      [statS,dynS].forEach(each1); if(iceS.n||iceD.n){ if(flip==null){ gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA); } [iceD,iceS].forEach(each1); }
      };
    const heaven=function(fl){ gl.disable(gl.BLEND); gl.useProgram(P0.sky.p); gl.bindVertexArray(empty); gl.depthFunc(gl.LEQUAL); const k=P0.sky.u; gl.uniform3fv(k.uF,V.f); gl.uniform3fv(k.uR,V.r); gl.uniform3fv(k.uU,V.u); gl.uniform2f(k.uT,ty*asp,ty); gl.uniform1f(k.uFl,fl); skyU(k); gl.drawArrays(gl.TRIANGLES,0,3); gl.depthFunc(gl.LESS); };
    const each1=function(l){ if(l.n){ gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLES,0,36,l.n); } };
    if(fx.mirror!=null){ gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,null); gl.activeTexture(gl.TEXTURE0); gl.bindFramebuffer(gl.FRAMEBUFFER,F.ref.b); gl.viewport(0,0,F.ref.w,F.ref.h); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.cullFace(gl.FRONT); world(fx.mirror); gl.cullFace(gl.BACK); heaven(1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,F.ref.t); gl.activeTexture(gl.TEXTURE0); }
    gl.bindFramebuffer(gl.FRAMEBUFFER,F.ms); gl.viewport(0,0,W,H); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    /* sky before ice, so the ice has something behind it */
    const i0=iceS.n,i1=iceD.n; iceS.n=iceD.n=0; world(null); heaven(0); iceS.n=i0; iceD.n=i1; if(i0||i1){ const a=statS.n,b=dynS.n; statS.n=dynS.n=0; world(null); statS.n=a; dynS.n=b; gl.disable(gl.BLEND); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F.ms); [[gl.COLOR_ATTACHMENT0,F.a],[gl.COLOR_ATTACHMENT1,F.g]].forEach(function(x){ gl.readBuffer(x[0]); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,x[1].b); gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST); });
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(empty); const pass=function(from,to,x,y){ gl.bindFramebuffer(gl.FRAMEBUFFER,to.b); gl.viewport(0,0,to.w,to.h); gl.bindTexture(gl.TEXTURE_2D,from.t); gl.uniform2f(P0.blur.u.uD,x,y); gl.drawArrays(gl.TRIANGLES,0,3); };
    gl.useProgram(P0.blur.p); gl.uniform1i(P0.blur.u.uA,0); pass(F.g,F.b2,1.2/W,1.2/H); pass(F.b2,F.b1,1/F.b1.w,0); pass(F.b1,F.b2,0,1/F.b1.h); pass(F.b2,F.c1,1/F.c1.w,0); pass(F.c1,F.c2,0,1/F.c1.h); pass(F.c2,F.c1,2/F.c1.w,0); pass(F.c1,F.c2,0,2/F.c1.h);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,W,H); gl.useProgram(P0.post.p); [["uA",F.a],["uB",F.b2],["uC",F.c2]].forEach(function(x,i){ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,x[1].t); gl.uniform1i(P0.post.u[x[0]],i); }); gl.uniform1f(P0.post.u.uK,fx.bloom==null?.8:fx.bloom); gl.drawArrays(gl.TRIANGLES,0,3);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,null); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null); }
  function draw(){ (self.bare?[dyn]:[stat,dyn]).forEach(function(l){ if(!l.n) return; gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLES,0,36,l.n); }); }
  /* the shadow map. Snap to texels so shadows do not shimmer */
  function shadow(sun,focus,ls){ const R=26, st=2*R/SZ, L=look([0,0,0],[-sun[0],-sun[1],-sun[2]]);
    const cx=Math.round(dot(L.r,focus)/st)*st, cy=Math.round(dot(L.u,focus)/st)*st, cz=dot(L.f,focus), le=[0,1,2].map(function(i){ return L.r[i]*cx+L.u[i]*cy+L.f[i]*(cz-45); }), lm=look(le,[le[0]+L.f[0],le[1]+L.f[1],le[2]+L.f[2]]).m;
    const lvp=mul(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-2/90,0,0,0,-1,1]),lm);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.viewport(0,0,SZ,SZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(shp.p); gl.uniformMatrix4fv(shp.u.uLVP,false,lvp); ls.forEach(function(l){ if(!l.n) return; gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLES,0,36,l.n); }); return lvp; }
  this.rich=function(){ return !off; };
  this.render=function(list,cam,th,focus){
    const fx=th.fx&&!this.bare&&!off&&stList&&(this.q||1)>.5, dpr=Math.min(devicePixelRatio||1,fx?1.5:2)*(this.q||1); let W=Math.max(1,Math.round(cv.clientWidth*dpr)), H=Math.max(1,Math.round(cv.clientHeight*dpr)); if(fx&&W*H>2.4e6){ const k=Math.sqrt(2.4e6/(W*H)); W=Math.round(W*k); H=Math.round(H*k); } if(this.bare&&F&&cv.width===F.W&&cv.height===F.H&&Math.abs(W/H-F.W/F.H)<.02){ W=cv.width; H=cv.height; } if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    if(fx&&ready(W,H,th.fx.mirror!=null)) return rich(list,cam,th,focus,W,H);
    fill(dyn,list,gl.DYNAMIC_DRAW);
    const asp=W/H, ty=Math.tan(cam.fov/2), nr=.2, fr=160, P=new Float32Array([1/(ty*asp),0,0,0,0,1/ty,0,0,0,0,-(fr+nr)/(fr-nr),-1,0,0,-2*fr*nr/(fr-nr),0]);
    const V=look(cam.eye,cam.to); vp=mul(P,V.m);
    const sun=nrm(th.sun), lvp=shadow(sun,focus,self.bare?[dyn]:[stat,dyn]);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,W,H); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(main.p); const u=main.u; gl.uniformMatrix4fv(u.uVP,false,vp); gl.uniformMatrix4fv(u.uLVP,false,lvp); gl.uniform1i(u.uSh,0);
    gl.uniform3fv(u.uSun,sun); gl.uniform3fv(u.uSunC,rgb(th.sunC).map(function(v){ return v*th.sunP; })); gl.uniform3fv(u.uSkyC,rgb(th.amb)); gl.uniform3fv(u.uGndC,rgb(th.amb2)); gl.uniform3fv(u.uFog,rgb(th.fog)); gl.uniform3fv(u.uEye,cam.eye); gl.uniform2f(u.uFogR,th.fogR[0],th.fogR[1]); draw();
    gl.useProgram(sky.p); gl.bindVertexArray(empty); gl.depthFunc(gl.LEQUAL); const k=sky.u; gl.uniform3fv(k.uF,V.f); gl.uniform3fv(k.uR,V.r); gl.uniform3fv(k.uU,V.u); gl.uniform2f(k.uT,ty*asp,ty); gl.uniform3fv(k.uTop,rgb(th.top)); gl.uniform3fv(k.uFog,rgb(th.fog)); gl.uniform3fv(k.uSun,sun); gl.uniform3fv(k.uSunC,rgb(th.sunC)); gl.uniform1f(k.uStars,th.stars||0); gl.drawArrays(gl.TRIANGLES,0,3); gl.depthFunc(gl.LESS); gl.bindVertexArray(null);
  };
  this.project=function(p){ if(!vp) return null; const q=[0,1,3].map(function(r){ return vp[r]*p[0]+vp[4+r]*p[1]+vp[8+r]*p[2]+vp[12+r]; }); return q[2]<=.1?null:[(q[0]/q[2]*.5+.5)*cv.clientWidth,(.5-q[1]/q[2]*.5)*cv.clientHeight]; };
}
return {MIRROR:MIRROR,ICE:ICE,WALL:WALL,WATER:WATER,List:List,Renderer:Renderer,qx:qx,qy:qy,qz:qz,qm:qm,qr:qr,slerp:slerp,shade:shade,rgb:rgb};
})();
