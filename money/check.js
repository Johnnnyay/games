/* From the games folder:  /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc money/check.js
   Plays the game thousands of times and prints how each way of playing ends. Run it after changing a number in rules.js. */
if(typeof MR==="undefined") load("money/rules.js");
const N=4000, say=typeof print==="function"?print:console.log; let bad=0;
for(const s of ["saver","assets","random","mix","biz"]){ let free=0,ages=0,closed=0,all=[],by={};
  for(const j of Object.keys(MR.JOBS)){ let f=0; for(let i=0;i<N;i++){ const g={dice:i*7919+j.length*31+s.length}; MR.use(g); const p=MR.newP({id:0,job:j,cpu:s}); for(let r=1;r<=MR.ROUNDS;r++){ MR.cpu(p,r);
      if([p.cash,p.fund,p.debt,p.cost,p.pay].some(function(x){ return !isFinite(x)||x<0; })||p.used<0) bad++; } if(p.free){ f++; ages+=MR.age(p.free); } if(p.closed) closed++; all.push(MR.cover(p)); } by[j]=Math.round(100*f/N); free+=f; }
  all.sort(function(a,b){ return a-b; }); const n=all.length; say(s.padEnd(7),"free",Math.round(100*free/n)+"%","age",free?Math.round(ages/free):"-","median cover",Math.round(100*all[n>>1])+"%","closed once",Math.round(100*closed/n)+"%",JSON.stringify(by)); }
say("impossible states:",bad);
