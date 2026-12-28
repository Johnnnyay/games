/* Put Your Money to Work: the line to the room. The room itself lives in diamond-hq/worker/money.js.
   If the connection drops, this comes back by itself and lands on the same screen. */
"use strict";
const MNET = (function(){
const HOST="wss://diamond-hq.huangzheng0227.workers.dev/money-room/", ABC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
let ws=null, me=null, on=null, tries=0, timer=0, beat=0, heard=0, want=false;
const pick=function(s,n){ const a=new Uint32Array(n); crypto.getRandomValues(a); return Array.from(a,function(x){ return s[x%s.length]; }).join(""); };
function open(){ clearTimeout(timer); let s; try{ s=ws=new WebSocket(HOST+me.code); }catch(e){ return again(); }
  s.onopen=function(){ heard=Date.now(); s.send(JSON.stringify(Object.assign({t:"join"},me,{create:!!me.create}))); };
  s.onmessage=function(e){ if(s!==ws) return; heard=Date.now(); if(e.data==="pong") return; let d; try{ d=JSON.parse(e.data); }catch(x){ return; } if(d.t==="room"){ tries=0; me.create=false; } if(d.t==="no") want=false; on(d); };
  s.onclose=function(){ if(s===ws) again(); }; }
function again(){ ws=null; if(!want) return; tries++; on({t:"lost",tries:tries}); timer=setTimeout(open,Math.min(8000,700*Math.pow(1.7,tries))); }
return {code:function(){ return pick(ABC,5); }, id:function(){ return pick("abcdefghijkmnpqrstuvwxyz23456789",16); }, ok:function(c){ return /^[A-HJ-NP-Z2-9]{5}$/.test(c); },
  join:function(o,fn){ this.leave(); me=o; on=fn; want=true; tries=0; open(); beat=setInterval(function(){ if(!ws||ws.readyState!==1) return; if(Date.now()-heard>40000){ const s=ws; ws=null; try{ s.close(); }catch(e){} again(); return; } ws.send("ping"); },13000); },
  send:function(o){ if(ws&&ws.readyState===1){ ws.send(JSON.stringify(o)); return true; } return false; },
  wear:function(o){ if(me) Object.assign(me,o); }, /* what the room should hear if we have to join again */
  /* is that room there, and who is in it? Answers once: {names,n,started,mode} or {no:"gone"} or {no:"net"} */
  peek:function(code){ return new Promise(function(done){ let s, over=false; const end=function(o){ if(over) return; over=true; clearTimeout(t); try{ s.close(); }catch(e){} done(o); }, t=setTimeout(function(){ end({no:"net"}); },9000); try{ s=new WebSocket(HOST+code); }catch(e){ end({no:"net"}); return; } s.onopen=function(){ s.send('{"t":"peek"}'); }; s.onmessage=function(e){ let d; try{ d=JSON.parse(e.data); }catch(x){ return; } end(d.t==="peek"?d:{no:d.why||"gone"}); }; s.onerror=s.onclose=function(){ end({no:"net"}); }; }); },
  leave:function(){ want=false; clearTimeout(timer); clearInterval(beat); const s=ws; ws=null; if(s) try{ s.close(); }catch(e){} }};
})();
