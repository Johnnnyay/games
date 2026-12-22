/* You Only Live Once: who you are and what you drive. Original designs, all boxes.
   To add one, add an entry to CHARS or CARS. The picker, the rooms and the road pick it up by themselves.
   Nobody picks clothes: everyone wears the same thing at the same stage of life (WEAR), in their own color.
   A look travels as text, "panda.0.racer.own": character, color set, car. The last word is left over from when clothes were picked. Never rename or reuse an id. An unknown one falls back to the first.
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
/* habits come and go: 0 at rest, 1 in the middle of one */
const habit=function(t,n){ const u=(t+n*1.9)%7.4; return Math.max(0,Math.min(1,u*5,(3.4-u)*5)); };
const blink=function(t){ return Math.sin(t*1.15)>.985; }, INK="#2e2742";
/* the birthday candle everyone carries. It's your color, it never goes out, and it gets shorter as you live */
const candle=function(l,x,y,z,s,col,t){ const h=[.42,.36,.3,.24,.17,.1][s]; l.box(x,y,z,.24,.06,.24,"#ffffff"); l.box(x,y+.05,z,.13,h,.13,col); l.box(x,y+.05+h*.45,z,.135,.05,.135,"#ffffff"); l.box(x,y+.06+h,z,.12,.15+Math.sin(t*9)*.02,.12,"#ffb02e",1); l.box(x,y+.2+h,z,.06,.08,.06,"#fff2a8",1); };
/* people. coat = [skin, hair] */
const SKIN=[["#ffdcbc","#2f4a78"],["#f3c39a","#d94a35"],["#c98d63","#e8b11c"],["#8d5a3c","#b9a3e3"],["#ffe2c8","#5d8a4a"]];
const hairOf=function(c,s){ return s===5?"#eef1f7":s===4?sh(c[1],1.22):c[1]; };
/* Mop: his hair covers his eyes. It lifts when he's happy. In the end it all moves to his lip */
const mop=function(l,y,s,c,t,joy){ const sk=c[0],hr=hairOf(c,s),up=joy?.26:.2*habit(t,0); l.box(0,y,0,1.06,.94,.96,sk); [-.58,.58].forEach(function(x){ l.box(x,y+.3,.05,.12,.24,.22,sh(sk,.94)); }); if(s===0||s===5||up>.05) eyes(l,y,s); cheeks(l,y); l.box(0,y+.16,-.54,.26,.2,.16,sh(sk,.86));
  if(s===0){ l.box(0,y+.92,0,.16,.22,.16,hr); l.box(.1,y+1.1,0,.2,.1,.16,hr); dummy(l,y-.04); return .94; } if(s<5){ l.box(.02,y+.06,-.49,.36,.05,.04,INK); l.box(.1,y,-.5,.1,.09,.04,"#ffffff"); }
  if(s===5){ [-.27,.27].forEach(function(x){ l.box(x,y+.6,-.52,.34,.13,.12,hr); }); [-.2,.2].forEach(function(x){ l.box(x,y+.03,-.56,.36,.16,.16,hr); l.box(x*2.1,y-.05,-.54,.14,.16,.14,hr); }); [-.6,.6].forEach(function(x){ l.box(x,y+.36,.16,.2,.36,.5,hr); }); return .94; }
  if(s>2) [-.17,.17].forEach(function(x){ l.box(x,y+.06,-.56,.3,.1,.12,hr); });
  const h=y+up; l.box(0,h+.62,.02,1.3,.46,1.2,hr); l.box(0,h+1.04,.02,1.04,.18,.96,sh(hr,1.08)); l.box(0,h+.14,.38,1.24,.6,.44,hr); [-.6,.6].forEach(function(x){ l.box(x,h+.24,.02,.14,.5,.9,hr); }); for(let i=0;i<5;i++) l.box((i-2)*.245,h+[.34,.27,.33,.25,.36][i],-.56,.235,.46,.14,i%2?sh(hr,1.1):hr); l.box(.16,h+1.2,.2,.12,.2,.12,hr); return 1.22+up; };
/* Swish: calm, pretty, and always in her own breeze, even indoors. The flower in her hair is a bud when she's born and opens a little more every stage of life */
const lily=function(l,y,s,c,t,joy){ const sk=c[0],hr=hairOf(c,s),hi=sh(hr,s===5?.93:1.28),G=.16+.16*habit(t,1)+(joy?.14:0); l.box(0,y,0,1.06,.94,.96,sk);
  [-.25,.25].forEach(function(x){ const m=x<0?-1:1; if(joy||blink(t)){ l.box(x,y+.32,-.49,.2,.05,.05,INK); l.box(x-m*.11,y+.28,-.49,.05,.05,.05,INK); l.box(x+m*.11,y+.28,-.49,.05,.05,.05,INK); } else { l.box(x,y+.23,-.49,.19,.29,.05,INK); l.box(x-.035,y+.39,-.52,.08,.09,.03,"#ffffff",.6); l.box(x+.045,y+.27,-.52,.05,.05,.03,"#cfc6ea",.4); l.box(x+m*.13,y+.4,-.49,.07,.045,.05,INK); } }); cheeks(l,y);
  if(s===0) dummy(l,y); else { if(joy) l.box(0,y+.06,-.49,.18,.1,.04,"#e0637a"); else { l.box(0,y+.08,-.49,.12,.045,.04,"#d9566b"); [-.08,.08].forEach(function(x){ l.box(x,y+.115,-.49,.045,.045,.04,"#d9566b"); }); } [-.57,.57].forEach(function(x){ l.box(x,y+.06,-.2,.09,.1,.1,"#fffaf0",.25); }); }
  l.box(0,y+.66,.02,1.16,.44,1.08,hr); l.box(0,y+1.08,.04,.94,.1,.86,hr); if(s>0){ l.box(0,y+.1,.38,1.12,.64,.34,hr); [-.56,.56].forEach(function(x){ l.box(x,y+.3,.12,.12,.44,.7,hr); }); }
  [[-.48,.56],[-.33,.46],[-.17,.38],[0,.31],[.17,.26],[.33,.33],[.48,.5]].forEach(function(a,i){ l.box(a[0],y+1.02-a[1],-.53,.175,a[1],.12,i===2||i===5?hi:hr); }); /* swept to one side */
  if(s>0&&s<4) [-.53,.53].forEach(function(x,i){ const q=NE.qx(-Math.max(0,Math.sin(t*2.1+i))*G*.6); l.limb(x,y+.74,-.4,s===1?.62:.86,.13,.15,q,i?hi:hr); });
  if(s>0&&s<4){ const len=[0,.17,.25,.27][s]; [-.4,-.13,.13,.4].forEach(function(x,k){ let p=[x,y+.3,s===1?.62:.42]; for(let i=0;i<4;i++){ const q=NE.qm(NE.qz(Math.sin(t*1.5-i*.7+k*.3)*G*.45),NE.qx(-(.1+G*(i+.6)*.75+Math.sin(t*2.3-i*.9+k*.5)*G*.6*i))),d=NE.qr(q,[0,-len,0]); l.limb(p[0],p[1],p[2],len+.05,.285-i*.02,.24-i*.03,q,k%2?hi:hr); p=[p[0]+d[0],p[1]+d[1],p[2]+d[2]]; } }); }
  if(s>3){ l.box(0,y+.36,.66,.6,.5,.36,hr); l.box(0,y+.44,.74,.42,.34,.3,hi); l.limb(.42,y+1.0,.7,.95,.06,.06,NE.qz(-.95),"#ffd23f"); }
  const n=[.07,.09,.12,.14,.16,.18][s],pc=["#c9e7a0","#ffd3e0","#ffffff","#ffffff","#fff0f5","#ffe3ec"][s],fx=.5,fy=y+.76,fz=-.56; if(s>1) l.box(fx+n*1.3,fy-n*.9,fz+.03,n*1.5,n*.7,.06,"#7cc46a"); l.box(fx,fy,fz-.05,n*.8,n*.8,.08,s?"#ffd23f":pc); [[1,0],[-1,0],[0,1],[0,-1]].slice(0,s?4:0).forEach(function(a){ l.box(fx+a[0]*n*.85,fy+a[1]*n*.85,fz-.02,n,n,.07,pc); }); return 1.18; };
/* Crumb: the original bear Johnny likes. Leave his face alone. His cheeks fill up when he's happy. coat = [fur, ears, muzzle] */
const crumb=function(l,y,s,c,t,joy){ const f=c[0],e=s<2?.86:1; l.box(0,y,0,1.12,.96,1,f); l.box(0,y+.86,0,.96,.18,.86,f); [-.48,.48].forEach(function(x){ l.box(x,y+.84,.05,.42*e,.42*e,.3,c[1]); l.box(x,y+.92,-.1,.22*e,.22*e,.06,sh(c[1],.8)); });
  eyes(l,y,s); l.box(0,y+.02,-.54,.5,.28,.14,s>3?"#ffffff":c[2]); l.box(0,y+.2,-.62,.18,.12,.06,"#3a3350"); cheeks(l,y); if(joy) [-.56,.56].forEach(function(x){ const p=.34+Math.sin(t*9+x)*.03; l.box(x,y+.04,-.26,p,p,p+.1,sh(f,1.06)); });
  if(s===0) dummy(l,y); if(s===1) l.box(0,y+1.02,-.3,.3,.14,.12,"#ffd23f"); if(s>3) glasses(l,y); if(s===5) [-.27,.27].forEach(function(x){ l.box(x,y+.62,-.52,.34,.1,.08,"#ffffff"); }); return 1.03; };
/* Boggle: sweet and slow. A fly sits on his nose. He goes cross-eyed, takes a swipe with his tongue, misses, and is still looking there after it has left. The face is the original frog. The tongue only comes out for the fly */
const boggle=function(l,y,s,c,t,joy){ const f=c[0],u=(t+3)%8.4,sit=u<4.4,cross=u>.8&&u<5.6; l.box(0,y,0,1.12,.96,1,f); l.box(0,y+.86,0,.96,.18,.86,f);
  [-.32,.32].forEach(function(x,i){ const m=x<0?-1:1,shut=joy||(i?Math.sin(t*1.15)>.98:Math.sin(t*1.15+.32)>.98); l.box(x,y+.92,-.1,.4,.38,.4,f); if(shut){ l.box(x,y+1.08,-.32,.28,.06,.04,INK); return; } l.box(x,y+.97,-.31,.29,.28,.05,"#ffffff"); l.box(x+(cross?-m*.07:m*.055),y+(cross?.98:1.03)+(i?0:.02),-.345,.14,.17,.04,INK); if(s===5) l.box(x,y+1.3,-.3,.34,.1,.1,"#ffffff"); });
  l.box(0,y+.22,-.51,.7,.07,.04,sh(f,.6)); cheeks(l,y+.1); [-.07,.07].forEach(function(x){ l.box(x,y+.5,-.505,.05,.05,.02,sh(f,.6)); }); if(s===0){ dummy(l,y+.08); return .94; }
  const go=u>=3.7&&u<4.5; if(go){ const k=Math.sin((u-3.7)/.8*Math.PI); l.box(0,y+.2,-.52-k*.4,.16,.08,k*.8+.04,"#ff7f9f"); l.box(0,y+.17,-.54-k*.8,.22,.14,.14,"#ff7f9f"); }
  const b=sit&&!go, a=t*2.6, fx=b?0:Math.sin(a)*.62, fy=b?y+.6:y+.95+Math.sin(a*1.7)*.28, fz=b?-.56:-.72-Math.cos(a)*.16, w=b?.02:Math.sin(t*50)*.05; l.box(fx,fy,fz,.13,.11,.14,"#3a3350"); [-1,1].forEach(function(m){ l.box(fx+m*.09,fy+.09+w,fz+.02,.13,.03,.1,"#e8f4ff",.4); }); return .94; };
/* Gulp: a crocodile with a bird in his mouth. It cleans his teeth. When he shuts up it hops onto his nose, and it brings friends as he gets older */
const gulp=function(l,y,s,c,t,joy){ const g=c[0],dk=c[1],o=s===0?0:joy?1:1-habit(t,6),q=NE.qx(Math.PI/2+.5*o),py=y+.42+.06*o,pz=-.08, up=function(x,from,z,w,len,d,k){ const v=NE.qr(q,[x,-from,z]); l.limb(x,py+v[1],pz+v[2],len,w,d,q,k); };
  l.box(0,y,.16,1.08,.84,.68,g); l.box(0,y,-.44,.94,.2,.76,g); l.box(0,y,-.44,.8,.03,.8,c[2]); if(o>.1){ l.box(0,y+.19,-.42,.8,.03,.7,"#8e2e4a"); l.box(0,y+.2,-.19,.86,.42*o+.04,.03,"#8e2e4a"); l.box(0,y+.21,-.46,.42,.05,.5,"#f07a8c"); }
  up(0,0,0,.94,.8,.2,g); [-.24,.24].forEach(function(x){ up(x,.62,-.12,.14,.13,.06,dk); }); [-.38,.38].forEach(function(x){ [.2,.42,.64].forEach(function(d,i){ up(x,d,.14,.09,.1,.1,"#ffffff"); }); }); [-.14,.14].forEach(function(x){ up(x,.69,.14,.1,.1,.1,"#ffffff"); }); [-.4,.4].forEach(function(x){ [-.34,-.56,-.76].forEach(function(z){ l.box(x,y+.18,z,.08,.09,.08,"#ffffff"); }); });
  [-.31,.31].forEach(function(x){ l.box(x,y+.8,-.02,.36,.46,.36,g); if(joy||blink(t)) l.box(x,y+1.06,-.21,.26,.06,.03,INK); else { l.box(x,y+.98,-.21,.26,.22,.04,"#ffffff"); l.box(x+(x<0?.03:-.03),y+.98,-.24,.13,.17,.03,INK); l.box(x,y+1.17,-.22,.34,.08,.08,s>3?"#ffffff":dk); } }); [-.5,.5].forEach(function(x){ l.box(x,y+.26,-.22,.1,.1,.12,"#ff9aa8"); });
  [.2,.5].forEach(function(h){ l.box(0,y+h,.54,.26,.18,.12,dk); }); l.box(0,y+.84,.3,.3,.12,.2,dk);
  if(s===0){ l.box(0,y+.14,-.87,.24,.18,.08,"#7fd0ff"); l.box(0,y+.18,-.93,.1,.1,.06,"#ffffff"); return .82; }
  for(let i=0;i<[0,1,1,2,3,3][s];i++){ const w=[.3,.22,.2][i],hop=Math.abs(Math.sin(t*(joy?8:4)+i*1.6))*.04,x=[0,-.29,.28][i],inn=o>.55,b=(inn?y+.25:y+.54+.2*o)+hop,z=inn?[-.52,-.6,-.62][i]:[-.5,-.42,-.42][i],k=["#ffd23f","#ff9a4a","#7fd0ff"][i]; l.box(x,b,z,w,w,w,k); l.box(x,b+w*.3,z+.02,w*1.24,w*.36,w*.5,sh(k,.86)); [-.24,.24].forEach(function(e){ l.box(x+e*w,b+w*.56,z-w*.52,.05,.06,.03,INK); }); l.box(x,b+w*.3,z-w*.6,w*.34,.06,.09,i===1?"#ffd23f":"#ff7a2e"); } return .92; };
/* Monday: a panda asleep before you finish the sentence. The bubble gives him away. His black turns silver */
const monday=function(l,y,s,c,t,joy){ const dk=s===5?"#a9a5b8":s===4?sh(c[1],1.7):c[1],u=(t+5.7)%7.4,nap=!joy&&s>0&&u<4.2; l.box(0,y,0,1.16,.92,1.02,c[0]); l.box(0,y+.86,0,.94,.16,.84,c[0]); [-.48,.48].forEach(function(x){ l.box(x,y+.84,.05,.4,.38,.3,dk); });
  [-.27,.27].forEach(function(x){ const m=x<0?-1:1; l.box(x,y+.26,-.5,.34,.34,.05,dk); l.box(x+m*.06,y+.18,-.5,.28,.2,.05,dk); if(joy||nap||blink(t)){ l.box(x,y+(joy?.42:.34),-.54,.2,.05,.03,"#ffffff"); [-.1,.1].forEach(function(k){ l.box(x+k,y+.38,-.54,.05,.05,.03,"#ffffff"); }); } else { l.box(x,y+.25,-.53,.19,.28,.03,INK); l.box(x-.03,y+.4,-.55,.09,.1,.03,"#ffffff",.6); } });
  l.box(0,y+.2,-.55,.17,.1,.1,INK); if(s===0) dummy(l,y-.04); else if(joy) l.box(0,y+.04,-.52,.16,.11,.04,"#a83246"); else [-.08,0,.08].forEach(function(x){ l.box(x,y+(x?.1:.06),-.52,.08,.05,.04,INK); }); cheeks(l,y-.04);
  if(nap&&u>.4){ const b=u>4?.36:.1+(1-Math.cos((u-.4)*2.62))*.09+(u-.4)*.03; l.box(-.12,y+.2-b*.6,-.6-b/2,b,b,b,"#a9defa",.35); l.box(-.12-b*.22,y+.2-b*.6+b*.62,-.62-b,b*.25,b*.25,.03,"#ffffff",1); } return 1.02; };
/* Nope: a cat wider than anyone asked for. The answer is no */
const nope=function(l,y,s,c,t,joy){ const f=c[0],dk=c[1],e=c[3],side=habit(t,4)>.5?-1:1,br=s===5?"#ffffff":dk; l.box(0,y,0,1.5,.8,1,f); [-.52,.52].forEach(function(x){ const m=x<0?-1:1; l.box(x,y+.8,.05,.42,.16,.26,dk); l.box(x+m*.05,y+.94,.05,.28,.16,.24,dk); l.box(x+m*.09,y+1.08,.05,.14,.13,.22,dk); [0,1].forEach(function(i){ l.box(m*.76,y+.2+i*.2,-.2,.04,.08,.5,dk); l.box(m*.66,y+.2+i*.2,-.5,.18,.08,.04,dk); }); });
  [-.32,.32].forEach(function(x){ const m=x<0?-1:1; if(joy||blink(t)) l.box(x,y+.36,-.51,.32,.06,.04,INK); else { l.box(x,y+.26,-.51,.36,.24,.04,e); l.box(x+side*.08,y+.26,-.54,.09,.24,.03,INK); } l.box(x+m*.1,y+.56,-.54,.24,.1,.08,br); l.box(x-m*.1,y+.49,-.54,.24,.1,.08,br); }); l.box(0,y+.45,-.54,.26,.1,.08,br);
  l.box(0,y+.04,-.53,.44,.22,.1,c[2]); l.box(0,y+.21,-.59,.14,.09,.06,"#ff7f9f"); if(s===0) dummy(l,y-.06); else { l.box(0,y+.12,-.59,.14,.04,.03,INK); [-.1,.1].forEach(function(x){ l.box(x,y+.08,-.59,.07,.05,.03,INK); }); l.box(.15,y+.01,-.59,.07,.08+s*.012,.04,"#ffffff"); } return .8; };
/* Flop: a bunny whose ears grow faster than she does. When she's happy, they fly */
const flop=function(l,y,s,c,t,joy){ const f=c[0],e=joy?.8+Math.sin(t*13)*.2:habit(t,5)*(.8+Math.sin(t*11)*.2),L=[.18,.26,.36,.42,.47,.52][s]; l.box(0,y,0,1.1,.94,1,f); l.box(0,y+.86,0,.9,.16,.82,f);
  [-1,1].forEach(function(m){ let p=[m*.25,y+.92,-.02]; [[.12,-.1],[.75,.3],[1.45,.8],[2.0,1.15]].forEach(function(a,i){ const q=NE.qm(NE.qz(-m*.2),NE.qx(Math.PI+a[0]+(a[1]-a[0])*e)),h=i?L:.26,w=[.26,.32,.36,.3][i],v=NE.qr(q,[0,0,.1]),d=NE.qr(q,[0,-h,0]); l.limb(p[0],p[1],p[2],h+.08,w,.2,q,f); l.limb(p[0]+v[0],p[1]+v[1],p[2]+v[2],h+(i<3?.08:-.06),w*.5,.05,q,c[2]); p=[p[0]+d[0],p[1]+d[1],p[2]+d[2]]; }); }); /* swept back, like she's always running */
  if(joy||blink(t)) [-.25,.25].forEach(function(x){ l.box(x,y+.38,-.49,.22,.06,.05,INK); [-.1,.1].forEach(function(k){ l.box(x+k,y+.33,-.49,.05,.06,.05,INK); }); }); else eyes(l,y,s); cheeks(l,y);
  l.box(0,y+.04,-.53,.42,.2,.1,c[1]); l.box(0,y+.2,-.58,.14,.1,.06,"#ff8f7a"); if(s===0) dummy(l,y-.04); else [-.05,.05].forEach(function(x){ l.box(x,y-.03,-.57,.09,.12,.04,"#ffffff"); }); if(s>3) [-.27,.27].forEach(function(x){ l.box(x,y+.6,-.51,.26,.08,.06,"#ffffff"); }); return 1.02; };
/* Toast: a toaster that became a person. It pops when it's happy, and comes out darker every decade */
const toast=function(l,y,s,c,t,joy){ const e=joy?.7+Math.abs(Math.sin(t*7))*.4:habit(t,7),br=["#fff0cc","#f7d99c","#ecbd74","#d99a4e","#b06c36","#74452a"][s],cr=sh(br,.74),up=y+.52+.34*e; [.17,-.17].forEach(function(z,i){ const yy=up+(i?0:.07*e); l.box(0,yy,z,.86,.6,.15,cr); l.box(0,yy+.42,z,.96,.2,.15,cr); [-1,1].forEach(function(m){ l.box(0,yy+.06,z+m*.07,.72,.5,.03,br); }); });
  l.box(0,y+.06,0,1.3,.84,.98,c[0]); l.box(0,y,0,1.36,.12,1.04,c[1]); [-.51,.51].forEach(function(z){ l.box(0,y+.88,z*.82,1.2,.07,.16,c[1]); }); l.box(0,y+.88,0,1.2,.07,.14,c[1]); [-.56,.56].forEach(function(x){ l.box(x,y+.88,0,.1,.07,.98,c[1]); }); l.box(-.68,y+.28+.34*e,0,.16,.12,.3,"#3a3350");
  l.box(.28,y+.32,-.5,.4,.4,.05,"#fff8e6"); [[0,.16],[0,-.16],[.16,0],[-.16,0]].forEach(function(a){ l.box(.28+a[0],y+.5+a[1],-.53,.04,.04,.03,INK); }); l.limb(.28,y+.52,-.54,.17,.05,.03,NE.qz(t*.6),"#ff4f6e"); if(joy||blink(t)) l.box(-.28,y+.48,-.5,.24,.06,.05,INK); else { l.box(-.28,y+.38,-.5,.19,.28,.05,INK); l.box(-.31,y+.52,-.53,.07,.08,.03,"#ffffff",.6); } if(s===5) l.box(-.28,y+.74,-.52,.3,.08,.06,"#ffffff");
  l.box(0,y+.16,-.5,.44,.08+(joy?.05:0),.04,INK); if(s===0) dummy(l,y+.02); else [[-.12,.05],[.08,.06]].forEach(function(q){ l.box(q[0],y+.16,-.52,q[1],q[1],.03,br); }); for(let i=0;i<5;i++) l.box(.3-i*.12,y+.1-[0,.1,.14,.1,0][i],.56,.13,.06,.06,"#3a3350"); l.box(-.32,y+.06,.57,.18,.14,.1,"#3a3350"); return .95; };
/* w is how wide the head is, so two of them fit in one car.  */
const CHARS=[
 {id:"boy",name:"Mop",bio:"Nobody has seen his eyes since he was five.",coats:SKIN,head:mop,skin:0,w:1.3},
 {id:"girl",name:"Swish",bio:"Walks in her own breeze, even indoors.",coats:[["#ffe0c8","#3a2a35"],["#f7cba6","#7a4630"],["#c98d63","#2b2030"],["#8d5a3c","#241c2c"],["#ffe6d2","#d99a4e"]],head:lily,skin:0,w:1.16},
 {id:"bear",name:"Crumb",bio:"Saves things for later. In his cheeks.",coats:[["#a8713f","#8a5a30","#e8c79a"],["#f4f7fb","#dfe6ef","#ffffff"],["#5a4538","#46352a","#c9a27a"]],head:crumb,w:1.12,tail:"pom"},
 {id:"panda",name:"Monday",bio:"Asleep before you finish the sentence.",coats:[["#ffffff","#2f2b3d"],["#fff1e0","#a85a3a"]],head:monday,paws:1,w:1.16,tail:"pom"},
 {id:"cat",name:"Nope",bio:"You haven't asked yet. It's still no.",coats:[["#5a5573","#37324f","#a8a2c4","#c4f04a"],["#fff6ea","#e08a4a","#ffffff","#7fd0ff"],["#f7a64a","#d9731f","#fff1dc","#fff04a"]],head:nope,w:1.5,tail:"long"},
 {id:"bunny",name:"Flop",bio:"Her ears grow faster than she does. When she's happy, they fly.",coats:[["#fff4e4","#ffffff","#ffab91"],["#d9b48f","#fff3e2","#ffc3a8"],["#ffc9dc","#ffffff","#ff8fb3"]],head:flop,w:1.1,tail:"pom"},
 {id:"frog",name:"Boggle",bio:"There's a fly on his nose. He'll notice soon.",coats:[["#6cc94f"],["#4fb7c9"],["#f2c94c"]],head:boggle,w:1.12},
 {id:"croc",name:"Gulp",bio:"The bird does his teeth. They've been friends for years.",coats:[["#3fa56b","#2b7d4e","#e6efb4"],["#8d7fdb","#6758b8","#ffe0a0"],["#f0935a","#c96a35","#ffe9c4"]],head:gulp,w:1.08,tail:"croc"},
 {id:"robot",name:"Toast",bio:"Pops when happy. Darker every decade.",coats:[["#ff6a4d","#fff3dc"],["#4fc0b0","#fff3dc"],["#ffe08a","#d99a4e"]],head:toast,w:1.36}
];
/* what everyone wears, one per life stage: baby onesie, school bag, hoodie, suit, overalls, cardigan. Drawn over a plain body. b = bottom of the torso, c = your color */
const WEAR=[
 {id:"onesie",name:"Onesie",legs:"#fff",legc:1,draw:function(l,b,c){ l.box(0,b,0,.8,.3,.54,c); l.box(0,b+.06,-.25,.44,.44,.05,"#fff6e2"); [.12,.26,.4].forEach(function(y){ l.box(0,b+y,-.285,.06,.06,.03,sh(c,.8)); }); }},
 {id:"pack",name:"School bag",back:1,draw:function(l,b,c){ l.box(0,b,0,.74,.12,.48,"#ffffff"); l.box(0,b+.28,-.24,.74,.1,.03,"#ffffff"); [-.23,.23].forEach(function(x){ l.box(x,b+.1,-.25,.1,.52,.05,"#4a5580"); }); l.box(0,b+.02,.38,.66,.62,.32,"#4a5580"); l.box(0,b+.06,.56,.46,.26,.08,"#5d6a9c"); l.box(0,b+.42,.55,.68,.2,.04,"#3c4570"); l.box(0,b+.38,.58,.12,.12,.04,"#ffd23f"); }},
 {id:"hoodie",name:"Hoodie",draw:function(l,b,c){ l.box(0,b,0,.8,.14,.54,sh(c,.78)); l.box(0,b+.42,.28,.74,.3,.26,sh(c,.86)); l.box(0,b+.1,-.25,.42,.18,.05,sh(c,.86)); [-.1,.1].forEach(function(x){ l.box(x,b+.36,-.25,.05,.22,.04,"#ffffff"); }); }},
 {id:"suit",name:"Suit",torso:"#3b4266",legs:"#2f3553",draw:function(l,b,c){ l.box(0,b+.14,-.235,.26,.48,.03,"#ffffff"); l.box(0,b+.16,-.255,.1,.4,.03,c); l.box(0,b+.5,-.26,.18,.12,.04,c); l.box(0,b+.52,.22,.6,.12,.08,"#ffffff"); }},
 {id:"overalls",name:"Overalls",torso:"#fff3d8",legs:"#3f6fb5",draw:function(l,b,c){ l.box(0,b,0,.76,.34,.5,c); l.box(0,b+.3,-.24,.46,.2,.05,c); [-.2,.2].forEach(function(x){ l.box(x,b+.3,.235,.11,.34,.05,c); l.box(x,b+.48,-.25,.11,.14,.06,"#ffd23f"); }); },legc:1},
 {id:"cardigan",name:"Cardigan",draw:function(l,b,c){ l.box(0,b,-.02,.78,.1,.52,sh(c,.82)); l.box(0,b+.08,-.235,.26,.54,.03,"#fff6e2"); l.box(0,b+.48,-.265,.2,.1,.04,"#4a4560"); [-.17,.17].forEach(function(x){ l.box(x,b+.02,-.25,.08,.6,.04,sh(c,.82)); }); [.12,.28].forEach(function(y){ l.box(.17,b+y,-.28,.05,.05,.03,"#ffd23f"); }); [-.28,.28].forEach(function(x){ l.box(x,b+.12,-.245,.13,.13,.04,sh(c,.9)); }); }}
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
const read=function(s){ const a=String(s||"").split("."),c=find(CHARS,a[0]); return {c:c.id,v:(Math.abs(parseInt(a[1],10))||0)%c.coats.length,k:find(CARS,a[2]).id,o:"own"}; };
const random=function(){ const r=function(l){ return l[Math.floor(Math.random()*l.length)]; }, c=r(CHARS); return {c:c.id,v:Math.floor(Math.random()*c.coats.length),k:r(CARS).id,o:"own"}; };
/* the one you love and your kids: the same kind as you, each a little different */
const mate=function(k,name){ let h=0; String(name).split("").forEach(function(x){ h+=x.charCodeAt(0); }); const p=k.c==="boy"||k.c==="girl", c=p?(h%2?"boy":"girl"):k.c; return {c:c,v:(k.v+1+(p?h%4:0))%find(CHARS,c).coats.length,k:k.k,o:"own"}; };

/* one body. o: look, color, stage, sit, walk, cheer, moving, t */
function body(l,o){ const k=o.look, C=find(CHARS,k.c), s=o.stage, F=WEAR[s], c=C.coats[k.v%C.coats.length], z=SIZE[s], S=l.s; l.s=S*z; const col=o.color, tor=F.torso||col, t=o.t||0, w=o.walk?Math.sin(t*11)*.7:0, sit=o.sit, limb=C.paws?c[1]:c[0];
  if(!sit){ const lg=F.legs&&!F.legc?F.legs:F.legc?col:"#4a5580"; l.limb(-.19,.42,0,.42,.27,.3,NE.qx(w),lg); l.limb(.19,.42,0,.42,.27,.3,NE.qx(-w),lg); }
  const b=sit?0:.4; l.box(0,b,0,.72,.62,.46,tor); F.draw(l,b,col,{t:t,moving:o.moving});
  const a=o.cheer?Math.PI-.4+Math.sin(t*9)*.3:(sit?-1.15:-w*.8), a2=o.cheer?a:(sit?-1.15:w*.8); [[-.45,a],[.45,a2]].forEach(function(m){ const q=NE.qx(m[1]); l.limb(m[0],b+.56,0,.36,.2,.24,q,sh(tor,.92)); const e=NE.qr(q,[0,-.36,0]); l.limb(m[0]+e[0],b+.56+e[1],e[2],.13,.21,.25,q,limb); });
  if(C.tail==="pom"&&!F.back) l.box(0,b+.06,.3,.26,.26,.2,C.id==="panda"?c[0]:c[1]); if(C.tail==="long") for(let i=0;i<5;i++) l.box(Math.sin(t*2.4+i*.6)*.05*i+(i>3?.08:0),b+.06+i*.17,.4+(i<1?-.08:0),.15,.19,.15,i>3?c[2]:c[1]);
  if(C.tail==="croc"&&!F.back) [[.44,.3,.34],[.42,.56,.28],[.36,.8,.2]].forEach(function(a,i){ const x=Math.sin(t*2.4-i*.7)*.04*(i+1); l.box(x,b+.02,a[1],a[0]-.06*i,a[2],.28,c[0]); l.box(x,b+.02+a[2],a[1],.12,.09,.16,c[1]); });
  if(!o.headless){ const y=b+.6,top=C.head(l,y,s,c,t,o.cheer); candle(l,C.id==="robot"?-.5:0,y+top,C.id==="robot"?-.3:C.id==="croc"?.3:.12,s,col,t); } l.s=S; }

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
  const two=p.love===3, bob=Math.abs(Math.sin(t*(mv?14:3)))*(mv?.05:.02), fam=mate(p.look,p.partner), fit=Math.min(.8,.98/Math.max(find(CHARS,p.look.c).w,find(CHARS,fam.c).w));
  seat(two?-.47:0,y+.55+bob,.05,two?fit:.88,{look:p.look,color:c,stage:st});
  if(two) seat(.47,y+.55+bob*.8,.05,fit*.97,{look:fam,color:"#ffb43a",stage:st}); }
/* only someone you've made a home with rides beside you. Kids drive their own little cars behind you until they're 18 */
function kids(p,age){ const out=[]; for(let i=0;i<Math.min(2,p.kids||0);i++){ const a=p.born&&p.born[i]!=null?age-p.born[i]:age<54?8-i*3:18; if(a>=18) continue; const fam=mate(p.look,p.partner||"kid"); out.push({i:i,age:Math.max(0,a),size:.42+Math.max(0,a)*.011,p:{id:p.id,love:0,kids:0,color:["#5ecbb5","#c4a1ff"][i],look:{c:i?fam.c:p.look.c,v:i?fam.v:p.look.v,k:["duck","buggy","tub","rocket"][(p.id+i*3)%4],o:"own"}}}); } return out; }
return {CHARS:CHARS,CARS:CARS,stage:stage,read:read,write:write,random:random,body:body,car:car,kids:kids,find:find};
})();
