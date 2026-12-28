/* Put Your Money to Work: the rules and every number in the game. No drawing and no words here, so check.js can play
   thousands of games with it and print how often each way of playing gets free.
   One round is two years. Ten rounds, from 25 to 45. All the numbers are game numbers. */
"use strict";
const MR = (function(){
const START=25, YEARS=2, ROUNDS=10, MONTHS=24, CASH0=3000, FUND=.004, CARD=.02, KEEP=.5, UP=.40, DOWN=.20, TOP=.85;
const JOBS={
 cafe:{pay:3400,cost:3000,h:16,good:"brunch"}, teacher:{pay:4200,cost:3700,h:16,good:"tutor"}, designer:{pay:4200,cost:3650,h:12,good:"photo"},
 electrician:{pay:4400,cost:3750,h:12,good:"repair"}, nurse:{pay:5900,cost:5000,h:10,good:"online"}, engineer:{pay:8000,cost:6400,h:10,good:"web"}};
/* cost, income a month, hours a week. luck: better business odds for good. rest: better odds for the next two years of business only. gift: money once. odds: [chance, income if it works, income if not]. once: busy for one round only */
const ASSETS={room:{cost:2000,inc:500,h:2}, vending:{cost:7000,inc:150,h:3}, parking:{cost:25000,inc:130,h:0}, flat:{cost:50000,inc:300,h:2,many:5}, shop:{cost:15000,h:0,odds:[.6,250,0]}, templ:{cost:500,h:8,once:1,odds:[.5,200,20]}};
const BIZ={tutor:{cost:500,h:6,x:.8}, web:{cost:500,h:8,x:1}, photo:{cost:3000,h:8,x:.9}, online:{cost:4000,h:8,x:1.1}, brunch:{cost:6000,h:10,x:1.1}, repair:{cost:8000,h:10,x:1.25}};
const LV=[0,300,900,2000,3300];
const LIFE={parents:{cost:6000,rest:.2,photo:1}, learn:{h:4,gift:4000,photo:1}, dog:{bill:150,h:3,luck:.1,photo:1}, car:{bill:500,photo:1}, small:{bill:-450}, cert:{cost:4000,h:6,once:1,pay:400}};
const LUCK=["bonus","raise","raise","mentor","client","market","refund","friend","tooth","carfix"];
const DREAMS=["home","away","little","book","teach","corner"];

/* one dice for the whole game, kept in the save, so a refresh never rolls again */
let G=null; const use=function(g){ G=g; };
const rand=function(){ let t=G.dice=(G.dice+0x6D2B79F5)|0; t=Math.imul(t^t>>>15,1|t); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
const pickOf=function(l){ return l[Math.floor(rand()*l.length)]; };
const shuffle=function(l){ const a=l.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(rand()*(i+1)), x=a[i]; a[i]=a[j]; a[j]=x; } return a; };

function newP(o){ const J=JOBS[o.job]; return {id:o.id,name:o.name,cpu:o.cpu||"",look:o.look,hue:o.hue,job:o.job,cash:CASH0,fund:0,debt:0,pay:J.pay,cost:J.cost,h:J.h,used:0,
  items:[],biz:null,shops:[],bonus:0,rest:0,quit:false,free:0,luck:shuffle(LUCK),had:[],photos:[],dreams:[],closed:0,keep:null,small:false,car:false,dog:false,guitar:false,gone:0}; }
const age=function(r){ return START+YEARS*r; };
const bizInc=function(p){ return p.biz?Math.round(LV[p.biz.lv]*BIZ[p.biz.k].x):0; };
const things=function(p){ return p.items.reduce(function(s,i){ return s+i.inc; },0)+p.shops.reduce(function(s,i){ return s+i.inc; },0); };
const fundInc=function(p){ return Math.round(p.fund*FUND); };
const passive=function(p){ return things(p)+fundInc(p); };
const wage=function(p){ return p.quit?0:p.pay; };
const interest=function(p){ return Math.round(p.debt*CARD); };
const monthIn=function(p){ return wage(p)+bizInc(p)+passive(p); }, monthOut=function(p){ return p.cost+interest(p); };
const hours=function(p){ return p.h+(p.quit?40:0)-p.used; };
const cover=function(p){ return passive(p)/p.cost; };
const freeNow=function(p){ return passive(p)>=p.cost&&p.debt<=0; };
const canQuit=function(p){ return !p.quit&&p.debt<=0&&passive(p)+bizInc(p)>=p.cost; };

/* money you can't cover: the fund goes first, then the card */
function pay(p,n){ const o={fund:0,debt:0}; p.cash-=n; if(p.cash<0){ o.fund=Math.min(p.fund,-p.cash); p.fund-=o.fund; p.cash+=o.fund; if(p.cash<0){ o.debt=-p.cash; p.debt+=o.debt; p.cash=0; } } return o; }
function collect(p){ const a=monthIn(p)*MONTHS, b=monthOut(p)*MONTHS, r={in:a,out:b,net:a-b,wage:wage(p)*MONTHS,biz:bizInc(p)*MONTHS,passive:passive(p)*MONTHS,had:p.cash,off:0,fund:0,debt:0};
  if(r.net>=0){ p.cash+=r.net; r.off=Math.min(p.cash,p.debt); p.cash-=r.off; p.debt-=r.off; } else { const o=pay(p,-r.net); r.fund=o.fund; r.debt=o.debt; } return r; }
function luck(p,r){ const k=p.luck[r-1], o={k:k,cash:0}; const get=function(n){ p.cash+=n; o.cash=n; }, lose=function(n){ const w=pay(p,n); o.cash=-n; o.fund=w.fund; o.debt=w.debt; };
  if(k==="bonus"){ if(p.quit){ o.alt=1; get(3000); } else get(3000); }
  if(k==="raise"){ if(p.quit){ o.alt=1; photo(p,"dinner",r); } else { p.pay+=250; p.cost+=100; } }
  if(k==="mentor") p.bonus+=.15; if(k==="client"){ o.alt=p.biz?0:1; get(p.biz?4000:1000); }
  if(k==="market"){ if(things(p)>0){ const was=things(p); p.items.concat(p.shops).forEach(function(i){ i.inc=Math.round(i.inc*1.1); }); o.more=things(p)-was; } else { o.alt=1; get(1500); } }
  if(k==="refund") get(1500); if(k==="friend") photo(p,"friend",r); if(k==="tooth") lose(4000); if(k==="carfix") lose(2500); return o; }
const chance=function(p,k){ return Math.min(TOP,UP+p.bonus+(p.rest||0)+(JOBS[p.job].good===k?.1:0)+(p.quit?.1:0)); };
/* two years of business: up a level, the same, or back one. From the first level, back means it closes */
function grow(p){ const b=p.biz, up=chance(p,b.k), x=rand(), o={k:b.k,from:b.lv,up:up,x:x}; if(x<up) b.lv=Math.min(4,b.lv+1); else if(x>1-DOWN) b.lv--; o.to=b.lv; p.rest=0; if(b.lv===0) shut(p); return o; }
function shut(p){ p.used-=BIZ[p.biz.k].h; p.biz=null; p.closed++; p.bonus=Math.round((p.bonus+.1)*100)/100; }
function hand(p){ const b=p.biz; p.shops.push({k:b.k,lv:b.lv,inc:Math.round(bizInc(p)*KEEP)}); p.used-=BIZ[b.k].h; p.biz=null; }
const photo=function(p,k,r){ p.photos.push({k:k,at:age(r)}); };

const has=function(p,k){ return p.items.filter(function(i){ return i.k===k; }).length; };
function offers(p){ const a=Object.keys(ASSETS).filter(function(k){ return !p.had.includes("a-"+k)&&has(p,k)<(ASSETS[k].many||1); }), l=Object.keys(LIFE).filter(function(k){ return !p.had.includes(k)&&!(k==="cert"&&p.quit); });
  return {a:pickOf(a),b:pickOf(Object.keys(BIZ)),l:l.length?pickOf(l):"parents"}; }
/* why you can't take a card right now, or "" */
function why(p,kind,k){ const c=kind==="a"?ASSETS[k]:kind==="b"?BIZ[k]:LIFE[k]; if(kind==="b"&&p.biz) return "one"; if((c.cost||0)>p.cash+p.fund) return "money"; if((c.h||0)>hours(p)) return "hours"; return ""; }
function take(p,kind,k,r){ const o={kind:kind,k:k}; 
  if(kind==="a"){ const c=ASSETS[k]; o.pay=pay(p,c.cost); let inc=c.inc; if(c.odds){ o.x=rand(); o.win=o.x<c.odds[0]; inc=o.win?c.odds[1]:c.odds[2]; } if(!c.many) p.had.push("a-"+k); o.inc=inc; if(inc) p.items.push({k:k,inc:inc}); else p.gone++; if(!c.once) p.used+=c.h; }
  if(kind==="b"){ o.pay=pay(p,BIZ[k].cost); p.biz={k:k,lv:1}; p.used+=BIZ[k].h; }
  if(kind==="l"){ const c=LIFE[k]; if(!p.had.includes(k)) p.had.push(k); if(c.cost) o.pay=pay(p,c.cost); if(c.bill) p.cost+=c.bill; if(c.h&&!c.once) p.used+=c.h; if(c.pay) p.pay+=c.pay; if(c.luck) p.bonus=Math.round((p.bonus+c.luck)*100)/100; if(c.rest) p.rest=c.rest; if(c.gift) p.cash+=c.gift; if(c.photo) photo(p,k,r); if(k==="small") p.small=true; if(k==="dog") p.dog=true; if(k==="car") p.car=true; if(k==="learn") p.guitar=true; }
  return o; }
function dream(p,k,r){ p.dreams.push(k); photo(p,"d-"+k,r); }
function quit(p){ p.quit=true; } function back(p){ p.quit=false; } const canBack=function(p){ return p.quit&&hours(p)-40>=0; };
function sellCar(p){ p.car=false; p.cost-=LIFE.car.bill; }
function split(p,cash){ const all=p.cash+p.fund; cash=Math.max(0,Math.min(all,cash)); p.cash=cash; p.fund=all-cash; }
function endRound(p,r){ if(!p.free&&freeNow(p)){ p.free=r; return true; } return false; }

/* a neighbor's two years. Styles: mix, biz, assets, saver, random. at: how much of it is already played, when the computer steps in for someone (1 paid, 2 luck, 3 business, 4 card, 5 savings) */
function cpu(p,r,at,off){ at=at||0; const news=[]; if(at<1) collect(p); if(at<2) luck(p,r);
  if(p.biz&&at<3){ const g=grow(p); if(g.to===0) news.push(["shut",g.k]); else if(p.biz&&(p.biz.lv===4||p.biz.lv===3&&(rand()<.4||r===ROUNDS))){ news.push(["hand",g.k]); hand(p); } else if(g.to>g.from) news.push(["up",g.k,g.to]); }
  if(at<4){ const o=at===3&&off||offers(p), A=!why(p,"a",o.a), B=!why(p,"b",o.b), Lf=!why(p,"l",o.l), s=p.cpu; let c="";
  if(s==="saver") c=""; else if(s==="assets") c=A?"a":""; else if(s==="biz") c=B?"b":A?"a":""; else if(s==="random") c=pickOf(["l",""].concat(A?["a"]:[],B?["b"]:[])); else c=B&&rand()<.8?"b":rand()<.4?"l":A?"a":"l";
  if(c==="l"&&p.free&&rand()<.7){ const d=DREAMS.filter(function(k){ return !p.dreams.includes(k); }); if(d.length){ const k=pickOf(d); dream(p,k,r); news.push(["dream",k]); c=""; } }
  if(c==="l"&&!Lf) c=""; if(c){ const w=take(p,c,o[c],r); news.push([c,o[c],w.inc]); } }
  if(p.cash>5000&&at<5) split(p,5000); if(endRound(p,r)) news.unshift(["free"]); if(canQuit(p)){ quit(p); if(!p.free) news.unshift(["quit"]); } if(p.free===r&&!p.dreams.length){ dream(p,pickOf(DREAMS),r); } return news; }
return {START:START,YEARS:YEARS,ROUNDS:ROUNDS,MONTHS:MONTHS,FUND:FUND,CARD:CARD,DOWN:DOWN,JOBS:JOBS,ASSETS:ASSETS,BIZ:BIZ,LV:LV,LIFE:LIFE,LUCK:LUCK,DREAMS:DREAMS,use:use,rand:rand,pickOf:pickOf,shuffle:shuffle,newP:newP,age:age,bizInc:bizInc,things:things,fundInc:fundInc,passive:passive,wage:wage,interest:interest,monthIn:monthIn,monthOut:monthOut,hours:hours,cover:cover,freeNow:freeNow,canQuit:canQuit,collect:collect,luck:luck,chance:chance,grow:grow,shut:shut,hand:hand,offers:offers,why:why,take:take,dream:dream,quit:quit,back:back,canBack:canBack,sellCar:sellCar,split:split,endRound:endRound,cpu:cpu};
})();
