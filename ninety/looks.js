/* Ninety: who you are, what you drive, what you wear. Original designs, all boxes.
   To add one, add an entry to CHARS, CARS or OUTFITS. The picker, the rooms and the road pick it up by themselves.
   A look travels as text, "panda.0.racer.suit": character, color set, car, outfit. Never rename or reuse an id. An unknown one falls back to the first.
   Life stages: 0 baby (0 to 5), 1 kid (to 17), 2 young (to 35), 3 grown (to 53), 4 older (to 71), 5 old. Every head gets the stage and can change with it. */
"use strict";
const NK = (function(){
const sh=NE.shade, SIZE=[.74,.86,.98,1.02,1,.95], AGES=[6,18,36,54,72];
const stage=function(age){ let s=0; while(s<5&&age>=AGES[s]) s++; return s; };
/* parts shared by heads. y is the bottom of the head; the face looks toward -z */
const eyes=function(l,y,s,c){ const big=s<2?1.18:1; [-.25,.25].forEach(function(x){ l.box(x,y+.24,-.49,.17*big,(s===5?.2:.28)*big,.05,c||"#2e2742"); l.box(x-.03,y+.38,-.52,.07,.08,.03,"#ffffff",.6); }); };
const cheeks=function(l,y,c){ [-.4,.4].forEach(function(x){ l.box(x,y+.12,-.49,.16,.1,.04,c||"#ff9aa8"); }); };
const glasses=function(l,y){ [-.25,.25].forEach(function(x){ l.box(x,y+.52,-.53,.36,.05,.05,"#3a3350"); l.box(x,y+.17,-.53,.36,.05,.05,"#3a3350"); l.box(x-.17,y+.17,-.53,.05,.4,.05,"#3a3350"); l.box(x+.17,y+.17,-.53,.05,.4,.05,"#3a3350"); }); l.box(0,y+.36,-.53,.16,.05,.05,"#3a3350"); };
const dummy=function(l,y){ l.box(0,y+.05,-.56,.24,.18,.08,"#7fd0ff"); l.box(0,y+.09,-.62,.1,.1,.06,"#ffffff"); };
/* people. coat = [skin, hair] */
const SKIN=[["#ffdcbc","#4a2f27"],["#f3c39a","#2b2438"],["#c98d63","#1f1b2e"],["#8d5a3c","#1f1b2e"],["#ffe2c8","#c9743a"]];
const human=function(girl){ return function(l,y,s,c,t){ const sk=c[0], hr=s===5?"#eef1f7":s===4?"#9a96a8":c[1];
  l.box(0,y,0,1.06,.94,.96,sk); eyes(l,y,s); cheeks(l,y);
  if(s===0){ l.box(0,y+.8,.04,1.1,.22,1,hr); l.box(0,y+1,-.1,.16,.26,.16,hr); l.box(.1,y+1.2,-.1,.16,.1,.16,hr); dummy(l,y); if(girl){ l.box(-.3,y+1,-.2,.3,.18,.14,"#ff7fb0"); } return; }
  l.box(0,y+.62,.02,1.18,.5,1.1,hr); l.box(0,y+.12,.36,1.16,.62,.36,hr);
  if(girl){ [-.55,.55].forEach(function(x){ l.box(x,y+.16,.06,.12,.58,.72,hr); });
    if(s===1) [-.72,.72].forEach(function(x){ l.box(x,y+.5,.2,.3,.3,.3,"#ff7fb0"); l.box(x,y-.05,.2,.36,.6,.36,hr); });
    else if(s===5){ l.box(0,y+1.08,.2,.6,.42,.6,hr); } else if(s===4) l.box(0,y-.05,.42,1.14,.3,.28,hr); else l.box(0,y-.42,.42,1.12,.6,.26,hr);
    if(s===2) l.box(.42,y+.95,-.3,.26,.24,.2,"#ff7fb0"); }
  else { [-.55,.55].forEach(function(x){ l.box(x,y+.36,.06,.12,.38,.72,hr); }); if(s<4) [-.3,.05,.35].forEach(function(x,i){ l.box(x,y+1.08,-.1+i*.12,.28,s===1?.32:.22,.28,hr); });
    if(s===3) l.box(0,y-.02,-.46,.7,.14,.1,hr); if(s>3) l.box(0,y+.12,-.52,.42,.1,.08,hr); }
  if(s>3) glasses(l,y); }; };
/* animals, from a few settings. coat = [fur, ears, muzzle, eye patch or 0] */
const animal=function(a){ return function(l,y,s,c,t){ const old=s===5, f=c[0], mz=s>3?"#ffffff":c[2], e=s<2?.86:1;
  l.box(0,y,0,1.12,.96,1,f); l.box(0,y+.86,0,.96,.18,.86,f);
  if(a.ears==="round") [-.48,.48].forEach(function(x){ l.box(x,y+.84,.05,.42*e,.42*e,.3,c[1]); l.box(x,y+.92,-.1,.22*e,.22*e,.06,sh(c[1],.8)); });
  if(a.ears==="point") [-.38,.38].forEach(function(x){ l.box(x,y+.95,.05,.36*e,.24*e,.24,c[1]); l.box(x*1.08,y+1.15,.05,.2*e,.22*e,.2,c[1]); });
  if(a.ears==="long") [-.28,.28].forEach(function(x,i){ const h=(s<2?.7:1.05); l.box(x,y+.95,.05,.26,h,.2,c[1]); l.box(x,y+1.02,-.06,.12,h-.2,.04,"#ffb3c8"); if(old&&i) l.box(x+.16,y+.9+h,.05,.4,.2,.2,c[1]); });
  if(a.ears==="eyes"){ [-.32,.32].forEach(function(x){ l.box(x,y+.92,-.1,.4,.38,.4,f); l.box(x,y+.98,-.31,.26,.26,.05,"#ffffff"); l.box(x,y+1.02,-.34,.13,.17,.04,"#2e2742"); }); l.box(0,y+.22,-.51,.7,.07,.04,sh(f,.6)); cheeks(l,y+.1); }
  else { if(c[3]) [-.25,.25].forEach(function(x){ l.box(x,y+.18,-.49,.36,.44,.04,c[3]); }); eyes(l,y,s,c[3]?"#ffffff":0); if(c[3]) [-.25,.25].forEach(function(x){ l.box(x,y+.28,-.53,.1,.16,.03,"#2e2742"); });
    l.box(0,y+.02,-.54,.5,.28,.14,mz); l.box(0,y+.2,-.62,.18,.12,.06,"#3a3350"); if(!c[3]) cheeks(l,y); if(a.whisk) [-.42,.42].forEach(function(x){ l.box(x,y+.16,-.52,.3,.03,.03,"#ffffff"); }); }
  if(a.tuft&&s>0&&s<5) l.box(0,y+1.02,-.1,.2,.2,.3,c[1]);
  if(s===0) dummy(l,y); if(s===1) l.box(0,y+1.02,-.3,.3,.14,.12,"#ffd23f"); if(s>3&&a.ears!=="eyes") glasses(l,y); if(old) [-.27,.27].forEach(function(x){ l.box(x,y+(a.ears==="eyes"?1.3:.62),-.52,.34,.1,.08,"#ffffff"); }); }; };
const robot=function(l,y,s,c,t){ const f=c[0]; l.box(0,y,0,1.14,.96,1,f); l.box(0,y+.14,-.5,.9,.62,.06,"#2b2f4a"); const on=s===5?.5:1; [-.22,.22].forEach(function(x){ l.box(x,y+.34,-.54,s<2?.24:.18,(s===5?.1:s<2?.26:.2),.04,"#7ff0ff",on); }); l.box(0,y+.2,-.54,s===0?.12:.34,.05,.04,"#7ff0ff",on);
  [-.62,.62].forEach(function(x){ l.box(x,y+.28,0,.14,.36,.4,c[1]); }); l.box(0,y+.96,0,.1,s===0?.16:.36,.1,c[1]); l.box(0,y+(s===0?1.1:1.3),0,.22,.22,.22,["#ff9ec4","#ffd23f","#4cc35a","#3aa7e8","#f0a020","#c9d3e0"][s],1); if(s>3){ l.box(.36,y+.74,-.51,.24,.18,.04,"#c9803f"); l.box(-.57,y+.05,.2,.04,.3,.3,"#c9803f"); } if(s===3) l.box(0,y+.02,-.52,.3,.1,.05,c[1]); };
const CHARS=[
 {id:"boy",name:"Boy",coats:SKIN,head:human(false),skin:0},
 {id:"girl",name:"Girl",coats:SKIN,head:human(true),skin:0},
 {id:"bear",name:"Bear",coats:[["#a8713f","#8a5a30","#e8c79a",0],["#f4f7fb","#dfe6ef","#ffffff",0],["#5a4538","#46352a","#c9a27a",0]],head:animal({ears:"round"})},
 {id:"panda",name:"Panda",coats:[["#ffffff","#2f2b3d","#ffffff","#2f2b3d"],["#fff1e0","#a85a3a","#ffffff","#a85a3a"]],head:animal({ears:"round"}),paws:1},
 {id:"cat",name:"Cat",coats:[["#f7a64a","#e88a2c","#fff1dc",0],["#8a8fa3","#6f7489","#ffffff",0],["#fff6ea","#f0b98a","#ffffff",0]],head:animal({ears:"point",whisk:1})},
 {id:"bunny",name:"Bunny",coats:[["#ffffff","#f2eef8","#ffffff",0],["#d9b48f","#c79f78","#fff3e2",0],["#ffc9dc","#ffb3cd","#ffffff",0]],head:animal({ears:"long"})},
 {id:"frog",name:"Frog",coats:[["#6cc94f","#58b33e","#d9f5b8",0],["#4fb7c9","#3a9fb3","#d6f4f8",0]],head:animal({ears:"eyes"})},
 {id:"robot",name:"Robot",coats:[["#c9d3e0","#8a96ab"],["#ffb0c4","#d97a96"],["#a8e0c8","#6fb39a"]],head:robot}
];
/* outfits draw over a plain body. b = bottom of the torso, c = your color */
const OUTFITS=[
 {id:"tee",name:"T-shirt",draw:function(l,b,c){ l.box(0,b,0,.74,.12,.48,sh(c,.8)); l.box(0,b+.3,-.24,.26,.2,.03,"#ffffff"); }},
 {id:"hoodie",name:"Hoodie",back:1,draw:function(l,b,c){ l.box(0,b,0,.8,.14,.54,sh(c,.78)); l.box(0,b+.42,.28,.74,.3,.26,sh(c,.86)); l.box(0,b+.1,-.25,.42,.18,.05,sh(c,.86)); [-.1,.1].forEach(function(x){ l.box(x,b+.36,-.25,.05,.22,.04,"#ffffff"); }); }},
 {id:"overalls",name:"Overalls",torso:"#fff3d8",legs:"#3f6fb5",draw:function(l,b,c){ l.box(0,b,0,.76,.34,.5,c); l.box(0,b+.3,-.24,.46,.2,.05,c); [-.2,.2].forEach(function(x){ l.box(x,b+.3,.235,.11,.34,.05,c); l.box(x,b+.48,-.25,.11,.14,.06,"#ffd23f"); }); },legc:1},
 {id:"suit",name:"Suit",torso:"#3b4266",legs:"#2f3553",draw:function(l,b,c){ l.box(0,b+.14,-.235,.26,.48,.03,"#ffffff"); l.box(0,b+.16,-.255,.1,.4,.03,c); l.box(0,b+.5,-.26,.18,.12,.04,c); l.box(0,b+.52,.22,.6,.12,.08,"#ffffff"); }},
 {id:"dress",name:"Dress",draw:function(l,b,c){ l.box(0,b-.14,0,.98,.3,.7,c); l.box(0,b-.14,0,1.02,.08,.74,"#ffffff"); l.box(0,b+.22,.25,.5,.2,.1,"#ffffff"); l.box(0,b+.24,.3,.14,.16,.08,sh(c,.75)); }},
 {id:"sport",name:"Jersey",torso:"#ffffff",draw:function(l,b,c){ l.box(0,b,0,.75,.14,.49,c); l.box(0,b+.5,0,.75,.13,.49,c); l.box(0,b+.17,.235,.1,.28,.03,c); l.box(.14,b+.17,.235,.1,.28,.03,c); l.box(0,b+.17,-.24,.12,.28,.03,c); }},
 {id:"cape",name:"Cape",back:1,draw:function(l,b,c,o){ const f=o.moving?.24:.1+Math.sin((o.t||0)*2)*.03; l.box(0,b+.44,.28,.86,.2,.08,"#ffd23f"); l.box(0,b+.2,.31+f*.4,.92,.28,.07,"#7b4bd6"); l.box(0,b-.08,.33+f,1.02,.3,.07,"#6a3cc4"); l.box(0,b+.24,-.25,.26,.24,.04,"#ffd23f"); }},
 {id:"space",name:"Astronaut",back:1,torso:"#f2f5fa",legs:"#e3e8f0",draw:function(l,b,c){ l.box(0,b+.54,0,.86,.14,.62,"#c9d3e0"); l.box(0,b+.08,.36,.62,.5,.26,"#d5dce8"); l.box(-.16,b+.4,.5,.12,.12,.04,"#ff5b5b",.6); l.box(.16,b+.4,.5,.12,.12,.04,"#4cc35a",.6); l.box(0,b+.2,-.25,.4,.26,.05,c); }}
];
/* cars. everyone rides on top, so keep the middle open. w wide, n long, y the floor */
const CARS=[
 {id:"buggy",name:"Buggy",draw:function(l,c,d,w,n,y){ l.box(0,y,0,w,.5,n,c); l.box(0,y-.06,0,w+.12,.16,n+.12,d); l.box(0,y+.5,-n/2+.42,w-.2,.22,.8,c); l.box(0,y+.5,n/2-.14,w,.34,.28,d); l.box(0,y+.7,-n/2+.85,w-.3,.42,.08,"#bfeaff",.25); }},
 {id:"racer",name:"Racer",wing:1,back:.54,draw:function(l,c,d,w,n,y){ l.box(0,y-.06,0,w-.5,.4,n+.5,c); l.box(0,y,.35,w,.46,n-1.1,c); l.box(0,y+.32,-n/2-.05,.3,.05,1,"#ffffff"); l.box(0,y-.08,-n/2-.3,w+.1,.1,.45,d); l.box(0,y+.46,n/2-.35,w-.5,.34,.5,d); [-.5,.5].forEach(function(x){ l.box(x,y+.5,n/2,.12,.5,.2,d); }); l.box(0,y+.98,n/2+.02,w+.3,.12,.5,c); [-.35,.35].forEach(function(x){ l.box(x,y+.1,n/2+.02,.24,.24,.3,"#8a8fa3"); }); }},
 {id:"pickup",name:"Pickup",wheel:.54,draw:function(l,c,d,w,n,y){ l.box(0,y+.1,0,w,.42,n+.3,c); l.box(0,y,0,w+.16,.16,n+.4,"#4a4560"); l.box(0,y+.5,-n/2+.3,w,.32,.9,c); l.box(0,y+.8,-n/2+.78,w-.2,.46,.08,"#bfeaff",.25); [-w/2+.07,w/2-.07].forEach(function(x){ l.box(x,y+.5,n/2-.42,.14,.3,1,d); }); l.box(0,y+.5,n/2+.08,w,.3,.14,d); [-.5,.5].forEach(function(x){ l.box(x,y+1.26,-n/2+.86,.3,.2,.2,"#ffe9a0",.8); }); }},
 {id:"tub",name:"Bathtub",draw:function(l,c,d,w,n,y,t){ l.box(0,y,0,w-.1,.62,n-.1,"#ffffff"); l.box(0,y+.56,0,w+.16,.14,n+.16,"#f1f4fa"); l.box(0,y+.2,0,w-.04,.14,n-.04,c); l.box(0,y+.66,0,w-.3,.06,n-.3,"#9fe0f7"); l.box(0,y+.66,-n/2+.1,.16,.6,.16,"#ffd23f"); l.box(0,y+1.16,-n/2+.28,.16,.14,.44,"#ffd23f"); [[-.55,-.7,.3],[.6,-.5,.24],[-.6,.9,.26],[.55,1,.32]].forEach(function(b,i){ l.box(b[0],y+.7+Math.sin(t*2+i)*.05,b[1],b[2],b[2],b[2],"#ffffff",.3); }); }},
 {id:"rocket",name:"Rocket",draw:function(l,c,d,w,n,y,t,mv){ l.box(0,y,0,w-.2,.56,n-.1,"#f4f7fb"); l.box(0,y+.06,-n/2-.15,w-.6,.44,.5,c); l.box(0,y+.14,-n/2-.5,w-1.1,.28,.3,c); [-1,1].forEach(function(s){ l.box(s*(w/2+.12),y+.1,n/2-.45,.4,.16,.8,c); l.box(s*(w/2+.12),y+.2,n/2-.2,.16,.9,.34,c); }); l.box(0,y+.5,n/2-.16,w-.4,.4,.26,d); [-.36,.36].forEach(function(x){ l.box(x,y+.12,n/2+.05,.4,.34,.3,"#8a8fa3"); const f=(mv?.8:.2)+Math.abs(Math.sin(t*17+x*9))*.2; l.box(x,y+.17,n/2+.2+f/2,.26,.24,f,"#ffb43a",1); }); l.box(0,y+.52,-n/2+.5,w-.5,.3,.08,"#bfeaff",.25); }},
 {id:"duck",name:"Duck boat",draw:function(l,c,d,w,n,y,t,mv){ const g="#ffd84a",b=Math.sin(t*(mv?9:2))*.04; l.box(0,y,0,w,.56,n-.2,g); l.box(0,y+.1,0,w+.14,.18,n-.1,c); l.box(0,y+.5,n/2-.2,w-.6,.36,.34,g); l.box(0,y+.8,n/2,w-1,.2,.3,g); l.box(0,y+.4+b,-n/2+.05,.9,1,.8,g); l.box(0,y+.72+b,-n/2-.45,.56,.2,.36,"#ff9a3c"); [-.46,.46].forEach(function(x){ l.box(x,y+.95+b,-n/2-.1,.05,.2,.18,"#2e2742"); }); [-1,1].forEach(function(s){ l.box(s*(w/2+.1),y+.4,.35,.16,.36,1,sh(g,.92)); }); }}
];
const find=function(list,id){ return list.filter(function(x){ return x.id===id; })[0]||list[0]; };
const write=function(k){ return [k.c,k.v,k.k,k.o].join("."); };
const read=function(s){ const a=String(s||"").split("."),c=find(CHARS,a[0]); return {c:c.id,v:(Math.abs(parseInt(a[1],10))||0)%c.coats.length,k:find(CARS,a[2]).id,o:find(OUTFITS,a[3]).id}; };
const random=function(){ const r=function(l){ return l[Math.floor(Math.random()*l.length)]; }, c=r(CHARS); return {c:c.id,v:Math.floor(Math.random()*c.coats.length),k:r(CARS).id,o:r(OUTFITS).id}; };
/* the one you love and your kids: the same kind as you, each a little different */
const mate=function(k,name){ let h=0; String(name).split("").forEach(function(x){ h+=x.charCodeAt(0); }); const p=k.c==="boy"||k.c==="girl", c=p?(h%2?"boy":"girl"):k.c; return {c:c,v:(k.v+1+(p?h%4:0))%find(CHARS,c).coats.length,k:k.k,o:OUTFITS[h%5].id}; };

/* one body. o: look, color, stage, sit, walk, cheer, moving, t */
function body(l,o){ const k=o.look, C=find(CHARS,k.c), F=find(OUTFITS,k.o), c=C.coats[k.v%C.coats.length], s=o.stage, z=SIZE[s], S=l.s; l.s=S*z; const col=o.color, tor=F.torso||col, t=o.t||0, w=o.walk?Math.sin(t*11)*.7:0, sit=o.sit, limb=C.paws?c[1]:c[0];
  if(!sit){ const lg=F.legs&&!F.legc?F.legs:F.legc?col:"#4a5580"; l.limb(-.19,.42,0,.42,.27,.3,NE.qx(w),lg); l.limb(.19,.42,0,.42,.27,.3,NE.qx(-w),lg); }
  const b=sit?0:.4; l.box(0,b,0,.72,.62,.46,tor); F.draw(l,b,col,{t:t,moving:o.moving});
  const a=o.cheer?Math.PI-.4+Math.sin(t*9)*.3:(sit?-1.15:-w*.8), a2=o.cheer?a:(sit?-1.15:w*.8); [[-.45,a],[.45,a2]].forEach(function(m){ const q=NE.qx(m[1]); l.limb(m[0],b+.56,0,.36,.2,.24,q,sh(tor,.92)); const e=NE.qr(q,[0,-.36,0]); l.limb(m[0]+e[0],b+.56+e[1],e[2],.13,.21,.25,q,limb); });
  if(!o.headless) C.head(l,b+.6,s,c,t); l.s=S; }

/* a car with its people. faces -z. small things change with every chapter of life */
function car(l,p,ch,t,o){ const V=find(CARS,p.look.k), c=p.color,d=sh(c,.78),roll=o.roll||0, w=1.8,n=2.8,y=.36+(V.wheel?.14:0), st=stage(o.age), mv=o.moving;
  const wheel=function(x,z,r){ const q=NE.qx(roll), s=l.s,v=NE.qr(l.q,[x*s,r*s,z*s]); [0,Math.PI/4].forEach(function(a){ l.raw(l.x+v[0],l.y+v[1],l.z+v[2],.34*s,r*1.72*s,r*1.72*s,NE.qm(l.q,NE.qm(q,NE.qx(a))),"#3a3350",0); }); l.raw(l.x+v[0],l.y+v[1],l.z+v[2],.4*s,r*.8*s,r*.8*s,NE.qm(l.q,q),"#f1f4fa",0); };
  V.draw(l,c,d,w,n,y,t,mv); l.box(0,y+.52,.1,w-.34,.06,n-1.2,"#5a4a5f"); const z=n/2;
  if(V.id!=="rocket"&&V.id!=="tub") [-w/2+.26,w/2-.26].forEach(function(x){ l.box(x,y+.12,z+(V.id==="pickup"?.17:.03),.32,.2,.08,"#ff5151",mv?.2:.8); if(V.id!=="duck"&&V.id!=="racer") l.box(x,y+.12,-z-(V.id==="pickup"?.18:.03),.34,.24,.08,"#fff6c9",.8); });
  if(ch===0){ l.box(w/2-.12,y+.6,z-.1,.08,1.3,.08,"#ffffff"); l.box(w/2+.24,y+1.5,z-.1,.7,.42,.06,"#ffd23f"); }
  if(ch===1&&!V.wing){ [-.55,.55].forEach(function(x){ l.box(x,y+.7,z-.05,.12,.36,.2,d); }); l.box(0,y+1.02,z-.05,w+.2,.1,.4,d); }
  if(ch===2) [-.4,.35].forEach(function(x,i){ l.box(x,y+.8,z-.12,.7,.5,.4,i?"#e0a35a":"#5aa9d8"); }); if(ch===3) l.box(-.75,y+.6,z-.2,.22,1.9,.12,"#ffd23f");
  if(ch>3&&ch<9) ["#ff7f9f","#ffd23f","#7fd0ff"].forEach(function(k,i){ const x=(i-1)*.55,yy=2.6+Math.sin(t*1.6+i)*.12+(i===1?.4:0); l.box(x,y+.7,z-.1,.04,yy-.7,.04,"#ffffff"); l.box(x,y+yy,z-.1,.5,.58,.5,k); });
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(a){ wheel(a[0]*(w/2+.06),a[1]*(z-.5),a[1]>0&&V.back?V.back:V.wheel||.42); });
  if(o.empty) return; const sx=l.x,sy=l.y,sz=l.z,ss=l.s,sq=l.q, seat=function(x,yy,zz,k,b){ const v=NE.qr(sq,[x*ss,yy*ss,zz*ss]); l.x=sx+v[0];l.y=sy+v[1];l.z=sz+v[2];l.s=ss*k; b.sit=1; b.t=t; b.cheer=o.cheer; b.moving=mv; body(l,b); l.x=sx;l.y=sy;l.z=sz;l.s=ss; };
  const two=ch>0&&(p.love>=2||(p.pts&&p.pts.Love>=6)), bob=Math.abs(Math.sin(t*(mv?14:3)))*(mv?.05:.02), fam=mate(p.look,p.partner||"friend"+p.id);
  seat(two?-.42:0,y+.55+bob,.05,.88,{look:p.look,color:c,stage:st});
  if(two) seat(.42,y+.55+bob*.8,.05,.84,{look:fam,color:p.love>=2?"#ffb43a":"#7fd0ff",stage:st});
  if(ch>0&&ch<4) for(let i=0;i<Math.min(2,p.kids||0);i++) seat(i?.42:-.42,y+.55+bob*1.4,.92,.7,{look:{c:i?fam.c:p.look.c,v:i?fam.v:p.look.v,o:i?"hoodie":"tee"},color:i?"#b98cff":"#5ecbb5",stage:ch>2?1:0}); }
return {CHARS:CHARS,OUTFITS:OUTFITS,CARS:CARS,stage:stage,read:read,write:write,random:random,body:body,car:car,find:find};
})();
