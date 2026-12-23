/* You Only Live Once: relationships that need looking after. Rules only: no drawing, no screens.
   Used by the "Real marriage" game. The simple game never makes a tie, so nothing in here runs.

   A tie is one person in your life with a heart of their own, 0 to 20:
     {k: kind, name, v: the heart, acc: part of a point still building up, lv: how much time you give, likes: two areas they care about,
      why: what has been hurting it lately, fights, last: your age at the last talk or fight, at: your age when it began}

   What moves it, every kind the same way:
     1. every year        step()   the hours you give, minus what your life does to it (kind.year)
     2. every choice      care()   an option they'd love +1, one that takes you away from them -2, passing up something they'd love -1
     3. their own events  due()    small ones now and then, a fight when the heart is low, the end when it's nearly empty and you were warned
     4. what it gives     reward(), luck()

   To add a relationship (your kids, a parent, a best friend): NB.add({...}) with the same fields as the spouse below, write its events,
   then call tieUp(p, "kid", name) in game.js where it begins, and give KINDS an `end` name that game.js knows in ENDS. */
"use strict";
const NB=(function(){
const MAX=20, KINDS={}, LET={L:"Love",P:"Passion",A:"Adventure",H:"Health",G:"Giving"}, clamp=function(v){ return Math.max(0,Math.min(MAX,v)); };
const add=function(k){ KINDS[k.id]=k; return k; }, kind=function(t){ return KINDS[t.k]; };

add({id:"spouse", icon:"Us", fx:"us", more:"ut",       /* fx: the name events use for this heart. more: "give more time from now on" */
  start:11, low:7, end:3, rest:2,                      /* below low you fight. At end it's over, if you've been warned. rest: years between fights */
  hours:[4,9,15], level:["A little","Real time","A lot"], note:["It fades fast","It fades slowly","It almost holds by itself"],
  likes:["Passion","Adventure","Health","Giving"],
  /* Tuned by simulation: people who pay attention divorce about 1 time in 30, average ones 1 in 3, careless ones nearly always, after about 12 years.
     s: {two: playing with two dice, h: hours of work, debt, kids: little ones at home, vals: what you said matters most} */
  year:function(t,s){ return {time:[-.75,-.42,-.12][t.lv], hours:-.025*Math.max(0,s.h-50), money:s.debt?-.3:0, kids:-.2*s.kids, shared:.06*s.vals.filter(function(a){ return t.likes.indexOf(a)>=0; }).length}; },
  often:[.2,.34],                                      /* how often one of their own events comes up after a roll, with one die and with two */
  reward:{from:14,fx:{H:1},need:3}, hurt:{fx:{H:-1}}, luck:{good:-.03,bad:.05},
  causes:["time","hours","money","things"], ends:"divorce"});

const make=function(k,name,age,rnd){ const K=KINDS[k], l=K.likes.slice(), a=l.splice(rnd(l.length),1)[0], b=l[rnd(l.length)]; return {k:k,name:name,v:K.start,acc:0,lv:1,likes:[a,b],why:{},fights:0,last:age,at:age}; };
const blame=function(t,c,n){ if(n>0) t.why[c]=(t.why[c]||0)+n; };
/* one year. Returns how much the heart moved, in whole points */
function step(t,s){ const K=kind(t), y=K.year(t,s); let x=0; Object.keys(y).forEach(function(c){ if(s.two) y[c]*=.85; /* fewer turns to make up for it */ x+=y[c]; t.why[c]=(t.why[c]||0)*.85; blame(t,c,-y[c]); }); t.why.things=(t.why.things||0)*.85; t.acc+=x; const w=Math.trunc(t.acc); if(!w) return 0; t.acc-=w; return move(t,w); }
function move(t,n){ const b=t.v; t.v=clamp(b+n); return t.v-b; }
/* what each option of an ordinary event would do to them. text: with their name in it, it's about the two of you, and Love counts too.
   can: can this person pick it today? Nobody blames you for what you couldn't do */
const mean=function(o,k){ const q=o.odds; return ((o.fx||{})[k]||0)+(q==null?0:q*((o.win&&o.win[1]||{})[k]||0)+(1-q)*((o.lose&&o.lose[1]||{})[k]||0)); };
function care(t,opts,text,can){ const ours=/\bTA\b/.test(text||""), likes=Object.keys(LET).filter(function(k){ return t.likes.indexOf(LET[k])>=0||ours&&k==="L"; });
  const good=opts.map(function(o){ return likes.reduce(function(s,k){ return s+mean(o,k); },0); }), top=Math.max.apply(null,good.map(function(g,i){ return can(i)?g:-9; }));
  return opts.map(function(o,i){ const f=o.fx||{}, away=f.raise>0||f.hl>0||f.start; if(good[i]>=.9&&good[i]>=top-.5) return away?0:1; if(away) return -2; return top>=.9&&good[i]<.5?-1:0; }); }
/* what should happen now: "end", "fight", "event" or nothing */
function due(t,age,two,here,roll){ const K=kind(t); if(t.v<=K.end&&t.fights>0&&age-t.last>=1) return "end"; if(t.v<=K.low&&(!t.fights||age-t.last>=K.rest)) return "fight"; return roll<(here?.6:K.often[two?1:0])?"event":null; }
/* the biggest reason they're unhappy */
const why=function(t){ return kind(t).causes.slice().sort(function(a,b){ return (t.why[b]||0)-(t.why[a]||0); })[0]; };
const hours=function(t){ return kind(t).hours[t.lv]; }, low=function(t){ return t.v<=kind(t).low; }, happy=function(t){ return t.v>=kind(t).reward.from; };
const luck=function(l){ return (l||[]).reduce(function(s,t){ const u=kind(t).luck; return s+(happy(t)?u.good:low(t)?u.bad:0); },0); };
return {KINDS:KINDS,add:add,kind:kind,make:make,step:step,move:move,care:care,due:due,why:why,blame:blame,hours:hours,low:low,happy:happy,luck:luck,MAX:MAX};
})();
