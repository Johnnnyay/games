/* You Only Live Once: what a choice asks of you. Rules only: no events, no drawing, no screens.
   Every option in life.js says what it GIVES. This file works out what it TAKES, and whether this person has it today.

   What you have:  free hours a week, money, and your own Love, Passion, Adventure, Health, Impact.
   What it takes:  worked out from the effects, so a new event needs no extra work:
     - free hours, only when the thing itself takes hours: a trip, a promise (hl), or what HOURS in life.js says. Being kind, waiting for the rent or saying no takes none
     - money for fun has to be there. Bills, health and the big steps of a life can be borrowed for
     - giving up Health takes some Health to give
   To say it yourself, put ask:{...} in the option's extra:  t: free hours, ess: can be borrowed for, Health / Passion / Love / Adventure / Impact: at least this much */
"use strict";
const NR = (function(){
const LET={L:"Love",P:"Passion",A:"Adventure",H:"Health",G:"Impact",F:"Fame"}, AREA=Object.keys(LET).map(function(k){ return LET[k]; });
/* effects with the dice averaged in */
const mean=function(o,k){ const f=o.fx||{}, w=o.win&&o.win[1]||{}, l=o.lose&&o.lose[1]||{}, q=o.odds==null?0:o.odds; return (f[k]||0)+q*(w[k]||0)+(o.odds==null?0:(1-q)*(l[k]||0)); };
function need(o,icon){ const ask=o.ask||{}, n={t:0,m:Math.max(0,-((o.fx||{}).m||0)),ess:!!(ask.ess||o.after||icon==="bill"||icon==="Health"||icon==="Build"||icon==="Mentor"),pts:{}};
  AREA.forEach(function(a){ if(ask[a]) n.pts[a]=ask[a]; });
  const a=(o.fx||{}).A||0, h=(o.fx||{}).hl||0; n.t=ask.t!=null?ask.t:o.after?0:Math.max(NL.HOURS[o.label]||0,h?4+4*h:0,icon!=="Health"&&a>=2.5?24:a>=1.5?16:0);
  if(((o.fx||{}).H||0)<0) n.worn=1-o.fx.H; return n; }
/* all the options of one event together. There's always a small way to say yes: the lightest one asks for no hours, unless it's a real trip or it says so itself */
const LONG=24;
function needs(opts,icon){ const l=opts.map(function(o){ return need(o,icon); }), min=Math.min.apply(null,l.map(function(n){ return n.t; })); if(l.length>1&&min>0&&min<LONG){ const i=l.findIndex(function(n,k){ return n.t===min&&!(opts[k].ask&&opts[k].ask.t!=null)&&!Object.keys(n.pts).length; }); if(i>=0) l[i].t=0; } return l; }
/* s: what this person has. {ch, free, m, pay, pts, usd()} */
const spare=function(s,ess){ return s.ch===1?s.m:ess?s.m+80:Math.max(0,s.m)+Math.max(.6,.06*Math.max(0,s.pay)); };
function block(s,n){ // the first thing that's missing, in words, or ""
  if(n.t>s.free) return {k:"time",t:"Needs "+n.t+" free hours a week. You have "+Math.round(s.free)+"."};
  if(n.m>.001&&n.m>spare(s,n.ess)+.001) return {k:"money",t:"You need "+s.usd(n.m)+"."+(s.m<0?" You're in debt.":" You have "+s.usd(Math.max(0,s.m))+".")};
  for(const a in n.pts) if(s.pts[a]<n.pts[a]) return {k:"points",t:"Needs "+n.pts[a]+" "+a+". You have "+s.pts[a]+"."};
  if(n.worn&&s.ch>1&&s.pts.Health<n.worn) return {k:"worn",t:"You're too worn out. Needs "+n.worn+" Health."};
  return null; }
/* how likely an event is to come up for this person: what you never have time for stops being offered so often */
const weight=function(s,opts,icon){ if(!opts.length) return 1; const l=needs(opts,icon).filter(function(n){ return !!block(s,n); }).length; return l===opts.length?.12:l?.6:1; };

/* a business. b: an entry of NL.BIZ. Stage of life, a mentor and your free hours change what it costs, how fast it grows and what it pays */
const COST={1:1,2:1,3:1.25,4:1.25}, GROW={1:.3,2:1,3:1,4:.9,5:.6,6:.4};
const biz={
  cost:function(b,ch,how){ return +(b.m*(COST[ch]||1.25)*(how==="self"?2:1)).toFixed(2); },
  /* side: next to a job or school */
  hours:function(b,side,lvl,how,help){ const late=lvl>=5, h=b.h[(side?0:2)+(late?1:0)]+(late&&how!=="mentor"?(side?3:10):0); return Math.max(3,h-(lvl>=3&&how==="mentor"?side?2:4:0)-(help?(side?5:14):0)); },
  pay:function(b,lvl,how,ch,help){ return ch===1?lvl*lvl*.3*b.y:lvl*lvl*2.9*b.y*(help?.88:1)-(how==="self"?Math.min(8,b.m):0); },
  grow:function(b,how,ch,free){ return (how==="mentor"?.2:.09)*b.g*(GROW[ch]||1)*(free<8?.6:1); },
  /* what someone would pay for it, and what's left when a manager runs it: a few hours a week, and part of the money */
  price:function(pay,lvl){ return Math.round(Math.max(0,pay)*(4+.4*lvl)); }, MGR:5, MGRPAY:.7, RUNS:4,
  /* s also has exp, tech */
  block:function(s,b,how){ if(b.exp&&s.exp<b.exp) return {k:"skill",t:"Needs "+b.exp+" years in one job. You have "+s.exp+"."}; if(b.tech&&!s.tech) return {k:"skill",t:"You'd need to know how to build it."};
    const c=biz.cost(b,s.ch,how), h=biz.hours(b,s.side,2,how); if(h>s.free) return {k:"time",t:"Needs "+h+" free hours a week. You have "+Math.round(s.free)+"."};
    if(c>(s.ch===1?s.m:Math.max(0,s.m)+.1*Math.max(0,s.pay))+.001) return {k:"money",t:"You need "+s.usd(c)+"."+(s.m<0?" You're in debt.":" You have "+s.usd(Math.max(0,s.m))+".")};
    return block(s,{t:0,m:0,pts:b.ask||{}}); },
  /* what to put on the table: what fits you, and something that doesn't yet */
  offer:function(s,list,how,mix){ const l=mix(list.filter(function(b){ return s.ch===1?b.young:!b.young; })), ok=l.filter(function(b){ return !biz.block(s,b,how); }), no=l.filter(function(b){ return ok.indexOf(b)<0; }); return ok.slice(0,no.length?2:3).concat(no).slice(0,3).sort(function(a,b){ return a.m-b.m; }); }
};
/* Money you own can work for you: 5% a year. When what you own brings in as much as your life costs, work is a choice.
   std: what a year costs once you stop, from the life you were used to. It never asks for more than you have coming in */
const own={ RATE:.05,
  /* what a year costs. w: pay from a job or a pension, b: from a business */
  /* or enough put away to carry you to the pension at 62, with something left */
  bridge:function(m,need,age,has){ return age>=46&&m>=(62-age)*Math.max(0,need-has)+360; },
  cost:function(w,b,retired,debt){ return retired?8+.85*w+.55*b:(Math.max(w+b>30?0:14-.62*b,Math.min(11+.81*Math.min(w,150),3+.93*w))+.74*Math.max(0,w-150)+.62*b)*(debt?.94:1); },
  std:function(pay){ return Math.min(90,22+.2*Math.max(0,pay)); } };
/* A career. The ladders are in life.js (CAR). j: the job, w: where someone is on it: {rung, re: years on this step, exp: years in the job, skill, push: 0 just enough, 1 a steady week, 2 all in}
   Work is a vehicle. It isn't worth points itself: it brings money, and some Impact and Fame, and it takes hours. Long weeks take Health and Love (game.js, year).
   A step comes up when you've put in the years and have the Skill for it. The last one also wants you all in, and it's a gamble */
const TOPODDS=.35;
const career={
  step:function(j,n){ return j.r[Math.max(0,Math.min(j.r.length-1,n))]; },
  pay:function(j,rung,re){ const r=career.step(j,rung); return r[2]+(r[3]-r[2])*Math.min(1,re/8); },
  last:function(j,n){ return n===j.r.length-1; },
  /* what happens now: null, "auto" (school is over), "up" (they ask you), "top" (all in), "not" (they picked someone else) */
  next:function(j,w){ const r=j.r[w.rung+1]; if(!r||w.exp<r[1]) return null; if(r[6]==="auto"||j.r[w.rung][6]==="auto") return "auto"; if(w.re<3) return null; if(career.last(j,w.rung+1)) return w.push===2&&w.skill>=r[5]?"top":null; return w.skill>=r[5]?"up":w.exp>=r[1]+3?"not":null; },
  /* where nearly everyone is after y years, and what it pays: the later steps aren't a promise */
  normal:function(j,y){ let n=0; while(n+1<(j.star?2:j.r.length-1)&&y>=j.r[n+1][1]&&j.r[n+1][5]<9) n++; return {rung:n,pay:career.pay(j,n,y-j.r[n][1]),hours:j.r[n][4],t:j.r[n][0]}; },
  /* a year of work: Skill for you, Impact when the work helps people, Fame when you're high up in work that people see */
  hours:[-6,0,10],
  skill:function(push,h){ return [.11,.23,.42][push]+.003*Math.max(0,h-42); },
  gives:function(j,rung){ const up=rung/(j.r.length-1), g={Impact:Math.max(0,j.good-.7)*(.04+.05*up)+.14*up*up,Fame:j.fame*.2*up*up}; for(const k in j.gv) g[k]=(g[k]||0)+j.gv[k]; return g; },
  /* a new title gets noticed, the last one most of all */
  noticed:function(j,rung){ return rung===j.r.length-1?Math.min(5,1+Math.round(2*j.fame)):rung===j.r.length-2?Math.round(j.fame):0; },
  odds:TOPODDS,
  /* stars: a step up is an audition. top: the last step */
  shot:function(j,top){ return j.star?(top?.25:.35):TOPODDS; } };
/* Luck: the thing after every roll that nobody chose.
   tide: how likely it is to be a hard one. No stage has a number to hit. It's added up from the life this person has right now: what can go wrong, minus what protects them.
   A child is protected by the family. lean: which ones find you. Points in an area bring its good ones, low Health brings its bad ones. Says why, when there's a why */
const HPAR=[0,2,2.5,3.5,5,7,9], PAR=[0,2,5,8,11,14,15], ONE=function(x){ return Math.max(-1,Math.min(1,x)); };
const hard=function(fx){ return ["L","P","A","H","G","F","m","raise","pw","mo","mp","hv","rv","rr"].some(function(k){ return fx[k]<0; }); };
const risks=function(s){ if(s.ch===1) return {childhood:.15}; const q=s.two?.75:1, hp=HPAR[s.ch]*q, pp=2*PAR[s.ch]*q, work=s.ch<5; return {
  life:.42,                                                             /* things happen to everyone */
  body:-.13*ONE((s.pts.Health-hp)/hp),                                  /* tired bodies break, strong ones don't */
  hours:!work?0:s.free<14?.13:s.free<22?.07:s.free>36?-.04:0,           /* no slack in the week */
  money:s.m<0?.07:s.m>Math.max(10,s.pay*.5)?-.05:.02,                   /* savings turn a disaster into a bill */
  people:-.06*ONE((s.pts.Love+s.pts.Impact-pp)/pp*1.5),                 /* someone picks up the phone */
  job:!work||!s.job?0:(s.exp<3?.04:0)+(s.swing>=.25?.04:0)+.03*(s.job.cut-1)+.03*(s.job.hurt-1),              /* new people go first, and some work swings */
  business:!s.biz?0:s.alone?.07:.02,
  home:.015*(s.kids+s.homes),                                           /* more to love, more to fix */
  mentor:s.mentor?-.03:0,
  ties:s.ties&&s.ties.length?NB.luck(s.ties):0}; };                      /* a good marriage steadies you, a bad one doesn't */
const tide=function(s){ const r=risks(s); let b=0; for(const k in r) b+=r[k]; return Math.max(.05,Math.min(.32,b*.45)); }; /* most surprises are good ones. A bad life still gets more of the hard ones */
const lean=function(s,icon,bad){ if(s.ch===1) return {w:1,why:""}; const q=s.two?.75:1;
  if(bad){ if(icon!=="Health") return {w:1,why:""}; const low=s.pts.Health<HPAR[s.ch]*q, full=s.ch<5&&s.free<18; return {w:low&&full?2.4:low||full?1.7:.5,why:full?"Weeks this full make it more likely":low?"Low Health makes it more likely":""}; }
  if(AREA.indexOf(icon)<0) return {w:1,why:""}; const r=s.pts[icon]/((icon==="Health"?HPAR:PAR)[s.ch]*q); return {w:Math.max(.5,Math.min(2.2,.4+.7*r)),why:r>1.15?{Love:"You made time for people",Passion:"You kept doing what you love",Adventure:"You're someone who says yes",Health:"You took care of yourself",Impact:"What you gave comes back"}[icon]:""}; };
/* what the hours left over from work turn into, each year. Under 16 a week there is nothing left to give, and Love and Health slip */
const spareTime=function(ch,free){ return free<16?(free-16)*.012:ch===1?free/150:(free-16)/85; };
/* a full week: you do the same thing, with less of yourself. Every gain of 2 or more is 1 smaller. Shown on the choice before anyone takes it */
const TIGHT=22, tired=function(fx){ const o=Object.assign({},fx); Object.keys(LET).forEach(function(k){ if(k!=="F"&&o[k]>1) o[k]--; }); return o; };
/* how easy it is to meet someone, when your week is full */
const meet=function(free){ return free<10?.5:free<20?.8:1; };
return {own:own,TIGHT:TIGHT,tired:tired,spareTime:spareTime,career:career,hard:hard,risks:risks,tide:tide,lean:lean,need:need,needs:needs,block:block,weight:weight,biz:biz,meet:meet,LET:LET};
})();
