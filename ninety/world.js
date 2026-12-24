/* Ninety: the road, the five worlds, the cars, the people and the homes. Original art, all boxes. */
"use strict";
const NW = (function(){
const L=NE.List, sh=NE.shade, STEP=5, END=94, PLAZA=112;
const PAL={r:"#ff4f6e",w:"#ffffff",p:"#a368ff",y:"#ffd23f",o:"#f0a020",g:"#4cc35a",b:"#3aa7e8",n:"#8a5a3a",t:"#ffe0b0",k:"#3a3350",c:"#2fc4c9",m:"#ff9ec4",s:"#c9d3e0",R:"#c92b4c",O:"#ff7f2a",Y:"#fff3a6",G:"#2f9444",P:"#7d45d6",B:"#2467b8",N:"#5f3b25",e:"#8b93a5",l:"#9be86f"};
/* ten by ten. On the page they also get a dark outline (ic in game.js) */
const ICON={Home:"....rr....|...rrrr...|..rrrrrr..|.rrrrrrrr.|rrrrrrrrrr|.tttttttt.|.tbbttnnt.|.tbbttnnt.|.tttttnnt.|.tttttnnt.".split("|"),
 Love:".rrr..rrr.|rwwrrrrrrr|rwrrrrrrrr|rrrrrrrrrr|rrrrrrrrrR|.rrrrrrrR.|..rrrrrR..|...rrrR...|....rR....|..........".split("|"),
 Fame:"..yyyyyy..|yyywwyyoyy|y.ywwyyo.y|y.ywyyyo.y|yyyyyyyoyy|..yyyyyo..|...yyyo...|....yo....|...nnnn...|..NNNNNN..".split("|"),
 Us:".mm.mm....|mwmmmmm...|mmmmmrr.rr|.mmmrwrrrr|..mmrrrrrr|...mrrrrrr|....rrrrrR|.....rrrR.|......rR..|..........".split("|"),
 Passion:"....O.....|....OO....|...OOO..O.|..OOOO.OO.|.OOOOOOOO.|OOOOyOOOOO|OOOyyyOOOO|OOyyYyyOOO|.OyyYYyOO.|..OyyyOO..".split("|"),
 Adventure:"....cccc....|..ccwwwwcc..|.cwwwwwwwwc.|.cwwwwwwrwc.|cwwwwwrrwwwc|cwwwwrrrwwwc|cwwwbbrwwwwc|cwwwbbwwwwwc|.cwbwwwwwwc.|.cwwwwwwwwc.|..ccwwwwcc..|....cccc....".split("|"),
 Health:".......lgggg|.....llggGgg|...llgggGggg|..llgggGgggg|..lgggGggggg|.lgGgGgggggg|.lggGggggGG.|.lgGgGGGGgg.|.lGggggggg..|..Gggggggg..|.GG.gggg....|GG..........".split("|"),
 Impact:"....wsss....|...wsesee...|...sesese...|...wsesee...|...sesese...|e..krkkkk..e|e..ssssse..e|e..ssssse..e|ee..ssse..ee|.eeeeeeeeee.|.....ee.....|...eeeeee...".split("|"),
 coin:"..yyyyyy..|.yYYYYYYo.|yYyyyyyyyo|yYyyooyyyo|yYyyooyyyo|yYyyooyyyo|yYyyooyyyo|yyyyyyyyyo|.yyyyyyoo.|..oooooo..".split("|"),
 bill:".wwwwwwww.|.weeeewww.|.wwwwwwww.|.weeewwew.|.wwwwwwww.|.weeewwew.|.wwwwwwww.|.wrrrrrrw.|.wwwwwwww.|.ww.ww.ww.".split("|"),
 card:".bbbbbbbb.|bbbwwwwbbb|bbwwbbwwbb|bbbbbbwwbb|bbbbbwwbbb|bbbbwwbbbb|bbbbbbbbbb|bbbbwwbbbb|BBBBwwBBBB|.BBBBBBBB.".split("|"),
 bell:"rr.bbbb.rr|r.bwwwwb.r|.bwwkwwwb.|bwwwkwwwwb|bwwwkwwwwb|bwwwkkkwwb|bwwwwwwwwb|.bwwwwwwb.|..bbbbbb..|.bb....bb.".split("|"),
 cake:"....r.....|....y.....|....w.....|.mmmmmmmm.|mmmmmmmmmm|mwmmwmmwmm|tttttttttt|trttrttrtt|tttttttttt|ssssssssss".split("|"),
 star:"....yy....|....yy....|...yyyy...|yyyyyyyyyy|.yyyyyyyo.|..yyyyyo..|..yyyyyo..|.yyyooyyo.|.yyo..yyo.|.y......o.".split("|"),
 Work:"...NNNN...|...N..N...|nnnnnnnnnn|nnnnnnnnnn|nnnnyynnnn|NNNNyyNNNN|nnnnnnnnnn|nnnnnnnnnn|nnnnnnnnnn|NNNNNNNNNN".split("|"),
 Build:"rrwwrrwwrr|rrwwrrwwrr|rrwwrrwwrr|.tttttttt.|.tttttttt.|.tbbbtnnt.|.tbbbtnnt.|.tbbbtnnt.|.tttttnnt.|.tttttnnt.".split("|"),
 Mentor:"..wwwwww..|.wwwwwwww.|.wttttttw.|.tkkttkkt.|.tkkttkkt.|.tttttttt.|.wwttttww.|..wwwwww..|.bbwwwwbb.|bbbbwwbbbb".split("|"),
 grad:"..........|....BB....|..BBBBBB..|BBBBwwBBBB|..BBBBBB.y|...bbbb..y|..bbbbbb.y|..bbbbbb.y|...bbbb..o|..........".split("|"),
 True:"...yyyyyy...|.yyYYyyyyyy.|.yYyyyyyyyy.|yyykyyyykyyy|yyykyyyykyyy|ymyyyyyyyymy|ymykyyyykymy|yyykkyykkyyy|yyyykkkkyyyy|.yyyyyyyyyo.|.yyyyyyyyoo.|...oooooo...".split("|")};
let SPACES=NL.LAY.full[1], GAP=5;
const PADC={Love:"#ffc2cd",Us:"#ffd6e6",Fame:"#d9d4ff",Passion:"#ffd3ad",Adventure:"#b4edef",Health:"#c4f0c0",Impact:"#dbe1ec",coin:"#fff0a8",bill:"#d5dbe8",card:"#bfe0ff",bell:"#ffd98a",cake:"#ffd0e4",star:"#fff3b8",Mentor:"#fff0a8",grad:"#cfe3ff",Work:"#ead2bd"};
const CLASSIC=[
 {top:"#4fb4f5",fog:"#c9ecff",sun:[.5,.85,.8],sunC:"#fff2cf",sunP:.62,amb:"#b9cfe8",amb2:"#bdb8b0",fogR:[45,95],grass:["#7ed957","#74cf4e","#8be364"],dirt:"#b07a4a",road:"#e9c98f",edge:"#d3a866"},
 {top:"#463a8f",fog:"#ff9f8a",sun:[-.6,.5,-.62],sunC:"#ffb27a",sunP:.62,amb:"#c4b6ee",amb2:"#d6b2cc",fogR:[42,92],grass:["#6fae7a","#66a372","#79b985"],dirt:"#77617e",road:"#5b5670",edge:"#f4e3b0",stars:.5,night:1},
 {top:"#3f9ff0",fog:"#d8f1ff",sun:[.5,.85,.75],sunC:"#fff4d8",sunP:.64,amb:"#b8cbe4",amb2:"#b9b9b4",fogR:[45,95],grass:["#6fcf63","#63c257","#7edb70"],dirt:"#a3744b",road:"#8b93a5",edge:"#ffffff"},
 {top:"#5c9fe0",fog:"#ffdcae",sun:[-.6,.7,.7],sunC:"#ffd9a0",sunP:.66,amb:"#c2bcd4",amb2:"#c4ab98",fogR:[45,95],grass:["#e0b24f","#d8a645","#ecc062"],dirt:"#a8683f",road:"#c98f6a",edge:"#fff0d2"},
 {top:"#1c2a63",fog:"#8fa5e0",sun:[.45,.8,.5],sunC:"#cfdcff",sunP:.42,amb:"#97a6dc",amb2:"#97a0cf",fogR:[42,92],grass:["#f1f6ff","#e6eefc","#fafcff"],dirt:"#9fb0d6",road:"#a9b8de",edge:"#ffe9a8",stars:.9,night:1},
 {top:"#7fc3ff",fog:"#fff0d6",sun:[.2,.9,-.5],sunC:"#fff0c0",sunP:.55,amb:"#d3d6ea",amb2:"#c9bcc4",fogR:[40,90],grass:["#ffffff","#f6f9ff","#fdf6ff"],dirt:"#e4e9fb",road:"#ffe7a3",edge:"#ffffff"},
 {top:"#ff9fb8",fog:"#ffe3b8",sun:[-.35,.5,-.8],sunC:"#ffdf9e",sunP:.62,amb:"#dcc6e0",amb2:"#e2c0b4",fogR:[45,95],grass:["#b7dd6b","#abd45f","#c6e67c"],dirt:"#b98263",road:"#f3d3a4",edge:"#fff6dc"}]; /* 6: the bonus stage, a long sunrise */
/* the world you ride through. themes.js adds the others; `use` picks one. Only this screen changes, so people in one room can each see their own */
[1,4].forEach(function(i){ CLASSIC[i].cloud=i===1?"#d98fb0":"#6f84cf"; }); CLASSIC[4].fall=["#ffffff"]; CLASSIC[4].sp=1; [0,3,6].forEach(function(i){ CLASSIC[i].fall=[i===3?"#f08a3c":"#ffb3d3"]; CLASSIC[i].sp=.8; }); CLASSIC[3].water=["#8fe0f5","#4fb9e6"];
const themes=[{id:"classic",name:"Four seasons",line:"The world as it is, spring to winter",places:["Spring","City lights","Green suburbs","Autumn by the sea","First snow","Above the clouds","A long sunrise"],th:CLASSIC}];
let TV=themes[0]; const use=function(id){ TV=themes.filter(function(x){ return x.id===id; })[0]||themes[0]; };
const sm=function(a,b,x){ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
let ph=0;
/* most places have a road. A place with a `way` goes wherever its own path goes: under the sea, round a tree, down a slide (ways.js) */
let cs=0; const wayNow=function(){ return (TV.th[cs]||{}).way; };
function road(u){ const W=wayNow(); return W?W.path(u):base(u); }
const hop=function(u){ const W=wayNow(); return W&&W.hop&&u>0&&u<94?W.hop*Math.abs(Math.sin(Math.PI*(u-4)/GAP)):0; };
function base(u){ const w=1-sm(86,100,u), a=sm(-6,8,u)*w; return [ (5*Math.sin(u/12+ph)+1.6*Math.sin(u/6.1+ph*2))*a, (.9*Math.sin(u/9+ph)+.6*Math.sin(u/15))*a, -u ]; }
function heading(u){ const a=road(u-.4), b=road(u+.4); return Math.atan2(a[0]-b[0],a[2]-b[2]); }
function pitch(u){ const a=road(u-.8), b=road(u+.8); return Math.atan2(b[1]-a[1],wayNow()?Math.hypot(b[0]-a[0],b[2]-a[2]):1.6); }
const spaceU=function(k){ return k<=0?-3:4+k*GAP; };
function side(u,d){ const p=road(u),h=heading(u); return [p[0]+Math.cos(h)*d,p[1],p[2]-Math.sin(h)*d]; }
function rng(seed){ let s=seed>>>0; return function(){ s=(s+0x6D2B79F5)>>>0; let t=s; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }

function icon(l,name,px,depth,glow){ const m=ICON[name], N=m.length; px*=8/N; for(let r=0;r<N;r++)for(let c=0;c<N;){ const k=m[r][c]; if(k==="."){ c++; continue; } let e=c; while(e<N&&m[r][e]===k) e++; l.box((c+(e-c)/2-N/2)*px,(N-1-r)*px,0,(e-c)*px,px,depth,PAL[k],glow); c=e; } }
function flat(l,name,px){ const m=ICON[name], N=m.length; px*=8/N; for(let r=0;r<N;r++)for(let c=0;c<N;){ const k=m[r][c]; if(k==="."){ c++; continue; } let e=c; while(e<N&&m[r][e]===k) e++; l.box((c+(e-c)/2-N/2)*px,0,(r-(N-1)/2)*px,(e-c)*px,.05,px,PAL[k],.25); c=e; } }

/* scenery */
function tree(l,R,kind){ const h=1.3+R()*1.1;
  if(kind==="pine"){ l.box(0,0,0,.45,1,.45,"#7a5a4a"); [[2.6,.8],[2,1.6],[1.4,2.4],[.8,3.2]].forEach(function(a){ l.box(0,a[1],0,a[0],.8,a[0],"#4f8f86"); l.box(0,a[1]+.78,0,a[0]*.94,.16,a[0]*.94,"#ffffff"); }); return; }
  if(kind==="palm"){ for(let i=0;i<5;i++) l.box(i*.12,i*.7,0,.42,.72,.42,i%2?"#b98652":"#a87546"); [0,1,2,3].forEach(function(i){ const a=i*Math.PI/2; l.box(.5+Math.cos(a)*.9,3.4,Math.sin(a)*.9,Math.abs(Math.cos(a))*1.8+.5,.25,Math.abs(Math.sin(a))*1.8+.5,"#4fb55a"); l.box(.5+Math.cos(a)*1.8,3.05,Math.sin(a)*1.8,.6,.4,.6,"#45a550"); }); l.box(.5,3.15,.3,.35,.35,.35,"#8a5a3a"); return; }
  const c=kind==="pink"?["#ffa9cf","#ff92c1","#ffc3de"]:kind==="autumn"?["#f08a3c","#e8632f","#f7b13f"]:kind==="cloud"?["#ffffff","#f2f6ff","#ffeaf4"]:["#4fbf4a","#43ad45","#66d056"];
  l.box(0,0,0,.5,h,.5,kind==="cloud"?"#ffe6a0":"#94633f"); l.box(0,h-.2,0,2.4,1.2,2.4,c[0]); l.box(.15,h+.9,-.1,1.7,.9,1.7,c[1]); l.box(-.1,h+1.7,.1,.9,.5,.9,c[2]); l.box(-1.1,h+.1,.6,.7,.6,.7,c[2]); }
function house(l,wall,roof,night,big){ const w=big?4:3.2,h=big?3:2; l.box(0,0,0,w,h,3,wall); l.box(0,0,0,w+.2,.35,3.2,sh(wall,.8)); for(let i=0;i<4;i++) l.box(0,h+i*.42,0,w+.7-i*.0,.44,3.7-i*1.02,i%2?sh(roof,.93):roof);
  l.box(-.5,0,1.52,.8,1.35,.1,"#8a5a3a"); l.box(-.25,.6,1.6,.12,.12,.08,"#ffd23f"); [[.8,.75]].concat(big?[[.8,1.9],[-.8,1.9]]:[]).forEach(function(a){ l.box(a[0],a[1],1.52,.8,.7,.08,"#ffffff"); l.box(a[0],a[1]+.08,1.56,.62,.54,.08,night?"#ffe08a":"#8fd6ff",night?1:0); }); l.box(w*.3,h+.6,-.5,.5,1.7,.5,"#c9705a"); l.box(.8,.55,1.65,.9,.2,.25,"#ff7f9f"); }
function tower(l,R,c,night){ const w=3+R()*1.6,h=6+R()*9; l.box(0,0,0,w,h,w,c); l.box(0,h,0,w+.3,.4,w+.3,sh(c,.75)); l.box(w*.2,h+.4,0,.9,.9,.9,sh(c,.9)); for(let y=1;y<h-1;y+=1.4) for(let i=-1;i<=1;i++){ const on=R()<.7, k=on?(R()<.5?"#ffe28a":"#8fe6ff"):sh(c,.6); l.box(i*w*.29,y,w/2+.03,w*.2,.8,.08,k,on&&night?1:0); l.box(w/2+.03,y,i*w*.29,.08,.8,w*.2,k,on&&night?1:0); l.box(-w/2-.03,y,i*w*.29,.08,.8,w*.2,k,on&&night?1:0); } }
function lamp(l){ l.box(0,0,0,.18,2.6,.18,"#4a4560"); l.box(0,2.5,0,.55,.55,.55,"#ffe9a0",1); l.box(0,3.05,0,.7,.15,.7,"#4a4560"); }
function flowers(l,R){ const c=["#ff7f9f","#ffd23f","#ffffff","#b98cff"][Math.floor(R()*4)]; for(let i=0;i<4;i++){ const x=(R()-.5)*1.6,z=(R()-.5)*1.6; l.box(x,0,z,.1,.4,.1,"#4a9f45"); l.box(x,.38,z,.3,.2,.3,c); } }
function mush(l,c){ l.box(0,0,0,.6,.8,.6,"#fff0da"); l.box(0,.75,0,1.7,.6,1.7,c); l.box(0,1.3,0,1.1,.4,1.1,c); l.box(.5,1.05,.7,.35,.35,.35,"#ffffff"); l.box(-.45,1.45,.35,.35,.3,.35,"#ffffff"); }
function rock(l,R,c){ l.box(0,0,0,1+R(),.7+R()*.5,1+R(),c); l.box(.5,0,.4,.7,.5,.7,sh(c,.9)); }
function swing(l){ [-1.4,1.4].forEach(function(x){ l.box(x,0,0,.18,2.4,.18,"#ff7f5c"); }); l.box(0,2.3,0,3,.18,.18,"#ff7f5c"); [-.6,.6].forEach(function(x){ l.box(x-.2,.7,0,.05,1.6,.05,"#ddd8e8"); l.box(x+.2,.7,0,.05,1.6,.05,"#ddd8e8"); l.box(x,.6,0,.6,.12,.35,"#3aa7e8"); }); }
function snowman(l){ l.box(0,0,0,1.3,1.1,1.3,"#ffffff"); l.box(0,1.1,0,.95,.85,.95,"#ffffff"); l.box(0,1.95,0,.7,.15,.7,"#3a3350"); l.box(0,2.1,0,.5,.5,.5,"#3a3350"); l.box(0,1.45,.55,.15,.15,.4,"#ff9a3c"); [-.2,.2].forEach(function(x){ l.box(x,1.65,.48,.1,.1,.05,"#3a3350"); }); l.box(0,1,0,1,.18,1,"#ff4f6e"); }
function light(l){ for(let i=0;i<7;i++) l.box(0,i*1.1,0,2.2-i*.14,1.1,2.2-i*.14,i%2?"#ff5d5d":"#ffffff"); l.box(0,7.7,0,1.8,.2,1.8,"#4a4560"); l.box(0,7.9,0,1.1,.9,1.1,"#ffe9a0",1); l.box(0,8.8,0,1.5,.5,1.5,"#ff5d5d"); }

function build(ch){ // ch 0..5, on the spaces set by setLayout
  const t=TV.th[ch],l=new L(12000),R=rng(77+ch*991); ph=ch*1.7+.6; cs=ch; const W=t.way, rd=W?base:road;
  const C=1.7; for(let i=W?56:-9;i<82;i++) for(let j=-15;j<=15;j++){ const u=i*C,cx=j*C+Math.round(rd(Math.max(0,Math.min(95,u)))[0]/C)*C, p=rd(u), d=Math.abs(cx-p[0]); const flatP=u>97&&u<128&&d<14; let h=p[1]-(d<4.4&&!flatP?.85:.35); if(!flatP&&d>4.4&&!t.flat) h+=Math.max(0,Math.floor((Math.sin(cx*.35+ch)+Math.sin(u*.21+ch*2)+1.1)*Math.min(3,(d-4)*.22)*2)/2);
      if(t.water&&!W&&cx-p[0]>9&&!flatP){ l.box(cx,-4.6,-u,C,3.6,C,R()<.12?t.water[0]:t.water[1],t.neon?.2:0); continue; }
      l.box(cx,h-3,-u,C,3,C,t.dirt); l.box(cx,h-.02,-u,C,.34,C,t.grass[Math.floor(R()*3)]); if(t.neon&&d>4.4&&R()<.07) l.box(cx,h+.31,-u,C*.8,.03,.1,R()<.5?t.a:t.b,1); }
  const RD=1.05; if(W) W.build(l,R); else for(let u=-10;u<PLAZA-10;u+=1){ const p=road(u),h=heading(u); l.at(p[0],p[1]-.28,p[2],h,1,NE.qx(pitch(u))); l.box(0,0,0,5,.3,RD,t.road); [-2.55,2.55].forEach(function(x){ l.box(x,0,0,.32,.42,RD,(u&1)?t.edge:t.edge2||sh(t.edge,.86)); if(t.neon){ const k=x>0?t.a:t.b; l.box(x,.42,0,.14,.07,RD,k,1); l.box(x*.86,.3,0,.36,.012,RD,sh(k,.45),.6); } }); if((u%4+4)%4<2) l.box(0,.29,0,.16,.03,RD,t.neon?"#ffffff":t.edge,t.neon?.7:0); }
  l.at(0,-.28,-PLAZA,0); l.box(0,0,0,23,.3,27,sh(t.road,1.06)); l.box(0,.29,0,19,.03,23,t.road);
  SPACES.forEach(function(k,i){ const u=spaceU(i+1),p=road(u); l.at(p[0],p[1]+.02,p[2],heading(u),1,NE.qx(pitch(u))); if(W&&W.pad){ W.pad(l,PADC[k],i); return; } if(t.neon){ l.box(0,0,0,4.3,.06,3.2,PADC[k],.75); l.box(0,.03,0,3.9,.06,2.8,"#2b2750"); l.box(0,.05,0,3.5,.06,2.4,sh(PADC[k],.8),.5); return; } l.box(0,0,0,4.5,.06,3.4,sh(PADC[k],.82)); l.box(0,.03,0,4.1,.06,3,PADC[k]); });
  // birthday arch at the end, wake-up arch in the middle
  const AC=TV.arch?TV.arch(ch):[["#3aa7e8","#ffffff"],["#ff7fb0","#ffffff"]], AG=t.neon?.7:0;
  [[SPACES.indexOf("grad")+1].concat(AC[0]),[SPACES.length].concat(AC[1])].forEach(function(a){ if(ch===5||!a[0]) return; const u=spaceU(a[0])+1.9,p=road(u); l.at(p[0],p[1]-.2,p[2],heading(u)); const AY=W?13:9, AX=W?4.2:3.3; for(let y=0;y<AY;y++) [-AX,AX].forEach(function(x){ l.box(x,y*.55,0,.7,.55,.7,y%2?a[1]:a[2],y%2?AG:0); }); for(let x=W?-7:-6;x<=(W?7:6);x++) l.box(x*.6,AY*.55,0,.6,.75,.7,(x&1)?a[1]:a[2],(x&1)?AG:0); });
  // scenery, both sides, never on the road
  const put=function(u,d,yaw,fn,s){ const p=rd(u); l.at(p[0]+d,p[1]-.1+(Math.abs(d)>5?0:0),p[2],yaw||0,s||1); const hh=ground(ch,p[0]+d,u); l.y=hh; fn(l); };
  const MARKS=[[20,-1],[46,1],[74,-1]]; const face=function(d){ return d>0?-Math.PI/2:Math.PI/2; };
  if(TV.scene){ /* a theme's own scenery */
    const pk=function(a){ return a[Math.floor(R()*a.length)]; }; let i=0; for(let u=W?(W.town===false?999:98):-8;u<134;u+=2.6,i++) [-1,1].forEach(function(s){ const plaza=u>95&&u<129, near=plaza?14.5:5.2, big=!plaza&&MARKS.some(function(m){ return m[1]===s&&Math.abs(m[0]-u)<8; }), c={l:l,R:R,ch:ch,t:t,u:u,s:s,i:i,plaza:plaza,near:near,wet:!!t.water&&s>0&&!plaza,d:s*(near+R()*1.4),far:s*(near+5+R()*8),face:face(s),r:R(),pk:pk,k:0,put:function(d,yaw,fn,z){ if(big&&Math.abs(d)>7.4||Math.abs(d)>27) return; put(u,d,yaw,fn,z); }}; (W&&W.scene||TV.scene)(c); }); if(W) return l;
    if(TV.marks&&TV.marks[ch]) MARKS.forEach(function(m){ const wet=t.water&&m[1]>0; put(m[0],m[1]*(wet?17:14.5),face(m[1]),function(){ if(wet) l.y=-1.6; TV.marks[ch](l,{l:l,R:R,ch:ch,t:t,s:m[1],k:1,pk:pk}); }); });
    if(TV.after) TV.after(l,R,ch); return l; }
  const kinds=["pink","green","green","palm","pine","cloud","pink"][ch];
  for(let u=W?98:-8;u<134;u+=2.6) [-1,1].forEach(function(s){ const plaza=u>95&&u<129, near=plaza?14.5:5.2, d=s*(near+R()*2), far=s*(near+5+R()*9); if(ch===3&&s>0&&!plaza){ if(R()<.45) put(u,s*(5.5+R()),R()*6,function(){ tree(l,R,"palm"); }); return; }
    const r=R();
    if(ch===0){ if(r<.4) put(u,d,R()*6,function(){ flowers(l,R); }); else if(r<.55) put(u,d,0,function(){ mush(l,R()<.5?"#ff6b6b":"#ff9d3c"); },.8); else if(r<.62) put(u,s*(near+2),face(s),function(){ swing(l); }); if(R()<.55) put(u,far,R()*6,function(){ tree(l,R,R()<.5?"pink":"green"); },1+R()*.5); if(R()<.17) put(u,s*(near+7),face(s),function(){ house(l,["#fff1d6","#ffe0e8","#dff3ff"][Math.floor(R()*3)],["#ff7f6b","#5aa9ff","#ff9ec4"][Math.floor(R()*3)],0); }); }
    if(ch===1){ if(Math.round((u+8)/2.6)%3===0) put(u,s*(plaza?14:4.2),0,function(){ lamp(l); }); if(R()<.62) put(u,s*(near+4+R()*8),0,function(){ tower(l,R,["#5a5f9e","#8a5fa8","#4d7bb0","#a8627f"][Math.floor(R()*4)],1); }); else put(u,d,R()*6,function(){ tree(l,R,"green"); }); }
    if(ch===2){ if(r<.3) put(u,d,R()*6,function(){ flowers(l,R); }); if(R()<.36) put(u,s*(near+5.5+R()*2),face(s),function(){ house(l,["#ffffff","#ffe9c9","#e0f0ff","#ffe1e1"][Math.floor(R()*4)],["#e8604c","#4f7fd0","#58a86b","#8a63c9"][Math.floor(R()*4)],0,R()<.5); }); else if(R()<.6) put(u,far,R()*6,function(){ tree(l,R,"green"); },1.1+R()*.4); }
    if(ch===3){ if(R()<.55) put(u,far,R()*6,function(){ tree(l,R,"autumn"); },1+R()*.5); if(r<.2) put(u,d,R()*6,function(){ rock(l,R,"#c9b8a8"); }); if(r>.88) put(u,s*(near+6),face(s),function(){ house(l,"#fff6e6","#3f8fb5",0); }); }
    if(ch===4){ if(R()<.6) put(u,far,R()*6,function(){ tree(l,R,"pine"); },1+R()*.5); if(r<.1) put(u,d,face(s)*.7,function(){ snowman(l); }); else if(r<.35) put(u,s*(plaza?14:4.3),0,function(){ lamp(l); }); if(r>.86) put(u,s*(near+6.5),face(s),function(){ house(l,"#b98a6a","#f4f8ff",1); }); }
    if(ch===6){ if(r<.55) put(u,d,R()*6,function(){ flowers(l,R); }); if(R()<.5) put(u,far,R()*6,function(){ tree(l,R,"pink"); },1.1+R()*.6); if(R()<.16) put(u,s*(near+8),face(s),function(){ l.box(0,5+R()*3,0,1.1,.8,1.1,"#a8713f"); const y=l.y; l.y+=6.8*l.s; const c=["#ff7f9f","#ffd23f","#7fd0ff"][Math.floor(R()*3)]; [[2,.7],[3.2,1.1],[3.8,1.7],[3,1]].forEach(function(b,i){ l.box(0,[1,1.6,2.6,4.2][i],0,b[0],b[1],b[0],i%2?"#ffffff":c); }); l.y=y; }); }
    if(ch===5){ if(R()<.5) put(u,far,R()*6,function(){ tree(l,R,"cloud"); },1+R()*.6); else if(r<.4) put(u,d,0,function(){ l.box(0,0,0,.5,3+R()*2,.5,"#ffe9b0"); l.box(0,3.6,0,.9,.9,.9,"#fff6cf",1); }); } });
  if(ch===3&&!W){ l.at(15,-1.6,-60,0); rock(l,R,"#c9b8a8"); light(l); }
  if(ch===5){ l.at(0,0,-PLAZA-12); for(let i=0;i<9;i++) l.box(0,0,-i*1.1,8-i*.3,.4+i*.45,1.1,i%2?"#fff6df":"#ffe9b0"); [-4,4].forEach(function(x){ l.box(x,0,-9.5,1.2,11,1.2,"#ffffff"); }); l.box(0,11,-9.5,10,1.2,1.3,"#ffe08a",.4); l.box(0,4,-10,6.6,7,.3,"#fffbe6",1); }
  return l; }
function ground(ch,cx,u){ const p=TV.th[ch].way?base(u):road(u),d=Math.abs(cx-p[0]); let h=p[1]; if(u>97&&u<128&&d<14) return h; if(d>4.4&&!TV.th[ch].flat) h+=Math.max(0,Math.floor((Math.sin(cx*.35+ch)+Math.sin(u*.21+ch*2)+1.1)*Math.min(3,(d-4)*.22)*2)/2); return h-.1; }

const PLOT=[[-6.4,-7],[6.4,-7],[-6.4,5],[6.4,5]];
function plot(l,p,i,ch,t,pop){ const o=PLOT[i],x0=o[0],z0=-PLAZA+o[1],N=TV.th[ch].night, s=function(x,z,k,yaw){ l.at(x0+x,.06,z0+z,yaw||0,k*pop); };
  s(0,0,1); l.box(0,0,0,8.4,.16,8.4,p.color); l.box(0,.1,0,7.8,.12,7.8,TV.th[ch].grass[0]);
  const v={}; for(const k in p.pts) v[k]=Math.round(12*Math.pow(Math.min(1,p.pts[k]/50),.75)); // home grows with Love, shop with Business, tree with Health, balloon with Adventure, flowers with Impact, stage with Passion
  s(-2,-1.8,v.Love>=8?.92:v.Love>=4?.8:.6); l.y=.25; house(l,"#fff4e0",p.color,N,v.Love>=8); if(TV.home) TV.home(l,p.color,v.Love>=8,ch);
  if(p.biz>0){ s(2,-2,.9); l.y=.25; const f=Math.min(4,Math.ceil(p.biz/2.5)); for(let k=0;k<f;k++){ l.box(0,k*1.5,0,2.6,1.5,2.2,k%2?"#ffe9c9":"#fff6e6"); [-.75,0,.75].forEach(function(x){ if(k||x) l.box(x,k*1.5+.5,1.1,.5,.6,.08,N?"#ffe08a":"#8fd6ff",N?1:0); }); } for(let x=-2;x<=2;x++) l.box(x*.52,1.35,1.3,.52,.2,.7,x&1?"#ffffff":p.color); l.box(0,0,1.1,.6,1.1,.08,"#8a5a3a"); l.box(0,f*1.5,0,2.8,.25,2.4,p.color); l.box(0,f*1.5+.25,.6,1.4,.6,.2,"#ffd23f",.5); }
  s(-2.7,2.3,.35+v.Health*.075); l.y=.25; l.box(0,0,0,.5,1.5,.5,"#94633f"); l.box(0,1.3,0,2.3,1.2,2.3,"#5ecb5a"); l.box(0,2.4,0,1.5,.8,1.5,"#7ade6f"); if(v.Health>5) [[.9,1.6,1.16],[-.6,1.9,1.16],[.2,2.7,.76]].forEach(function(a){ l.box(a[0],a[1],a[2],.35,.35,.2,"#ff4f6e"); });
  s(1.9,1.9,.6+v.Passion*.04); l.y=.25; l.box(0,0,0,2.6,.35,2,"#b98cff"); l.box(0,.35,0,2.3,.08,1.7,"#e6d6ff"); for(let k=0;k<Math.floor(v.Passion/3);k++) l.box(-.95+k*.62,.4,-.7,.3,1+k*.25,.2,["#ff7f9f","#ffd23f","#7fd0ff","#8be364"][k],.35); l.box(-.5,1.1,.1,.06,.0,.06,"#ffffff"); const y=l.y; l.y=y+.5*l.s+Math.sin(t*2)*.06; l.s*=.9; icon(l,"Passion",.16,.2,.2);
  for(let k=0;k<v.Impact;k++){ s(-3.5+(k%6)*.62,3.6-Math.floor(k/6)*.5,1); l.y=.25; l.box(0,0,0,.08,.35,.08,"#4a9f45"); l.box(0,.32,0,.28,.2,.28,["#ffb43a","#ff7f9f","#ffffff"][k%3]); }
  if(v.Adventure>=3){ const h=1.6+v.Adventure*.32+Math.sin(t*1.2+i)*.25; s(3.4,-.2,.8); l.y=h; const c="#2fc4c9"; l.box(0,0,0,.7,.5,.7,"#a8713f"); [-.3,.3].forEach(function(x){ l.box(x,.5,.3,.05,.8,.05,"#ffffff"); l.box(x,.5,-.3,.05,.8,.05,"#ffffff"); }); l.box(0,1.2,0,1,.4,1,c); l.box(0,1.6,0,1.8,1.2,1.8,"#ffffff"); l.box(0,1.9,0,1.9,.5,1.9,c); l.box(0,2.8,0,1.2,.4,1.2,c); }
}
/* the number block: seven numbers, 0 to 6. The face toward the driver (+z) is always the number rolled, so what you see is what you move. */
const DIG=["111101101101111","010110010010111","111001111100111","111001011001111","101101111001001","111100111001111","111100111101111"];
const DF=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]]; /* normal, right, up */
function die(l,x,y,z,q,s,faces){ l.raw(x,y,z,s,s,s,q,"#ffffff",.3);
  DF.forEach(function(f,k){ const g=DIG[faces[k]]; for(let i=0;i<15;i++){ if(g[i]!=="1") continue; const a=(i%3-1)*.2,b=(2-Math.floor(i/3))*.155; const c=[0,1,2].map(function(t){ return (f[0][t]*.5+f[1][t]*a+f[2][t]*b)*s; }),w=NE.qr(q,c),d=[0,1,2].map(function(t){ return (Math.abs(f[0][t])*.06+Math.abs(f[1][t])*.201+Math.abs(f[2][t])*.156)*s; }); l.raw(x+w[0],y+w[1],z+w[2],d[0],d[1],d[2],q,k?"#6b6390":"#ff3f63",.25); } }); }
return {ICON:ICON,PAL:PAL,PADC:PADC,get SPACES(){ return SPACES; },setLayout:function(list){ SPACES=list; GAP=90/list.length; },get TH(){ return TV.th; },get theme(){ return TV; },themes:themes,use:use,live:function(l,t,u,ch){ const W=TV.th[ch].way; if(W){ if(W.live) W.live(l,t,Math.max(0,Math.min(95,u))); } else if(TV.live) TV.live(l,t,u,ch); },hop:hop,get way(){ return wayNow(); },mount:function(l,t,p,moving){ const W=wayNow(); return W&&W.mount?W.mount(l,t,p,moving)||0:0; },kit:{icon:icon,tree:tree,house:house,tower:tower,lamp:lamp,flowers:flowers,mush:mush,rock:rock,snowman:snowman},road:road,heading:heading,pitch:pitch,spaceU:spaceU,side:side,build:build,plot:plot,PLOT:PLOT,PLAZA:PLAZA,die:die,icon:icon,setPhase:function(ch){ ph=ch*1.7+.6; cs=ch; }};
})();
