/* Ninety: rooms. Everyone plays on their own screen; this only shares how far each life has come.
   The room lives in diamond-hq/worker/ninety.js. If the connection drops, the game carries on and this reconnects by itself. */
"use strict";
const NNET = (function(){
const HOST="wss://diamond-hq.huangzheng0227.workers.dev/ninety-room/", ABC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
let ws=null, me=null, on=null, tries=0, timer=0, beat=0, heard=0, want=false, last=null;
const pick=function(s,n){ const a=new Uint32Array(n); crypto.getRandomValues(a); return Array.from(a,function(x){ return s[x%s.length]; }).join(""); };
function open(){ clearTimeout(timer); let s; try{ s=ws=new WebSocket(HOST+me.code); }catch(e){ return again(); }
  s.onopen=function(){ heard=Date.now(); s.send(JSON.stringify({t:"join",id:me.id,name:me.name,look:me.look,v:2,play:me.play,mode:me.mode,create:!!me.create,world:me.world})); };
  s.onmessage=function(e){ if(s!==ws) return; heard=Date.now(); if(e.data==="pong") return; let d; try{ d=JSON.parse(e.data); }catch(x){ return; } if(d.t==="room"){ tries=0; me.create=false; if(last) s.send(last); } if(d.t==="no") want=false; on(d); };
  s.onclose=function(){ if(s===ws) again(); }; }
function again(){ ws=null; if(!want) return; tries++; on({t:"lost",tries:tries}); timer=setTimeout(open,Math.min(8000,700*Math.pow(1.7,tries))); }
return {code:function(){ return pick(ABC,5); }, id:function(){ return pick("abcdefghijkmnpqrstuvwxyz23456789",16); }, ok:function(c){ return /^[A-HJ-NP-Z2-9]{5}$/.test(c); },
  join:function(o,fn){ this.leave(); me=o; on=fn; want=true; tries=0; last=null; open(); beat=setInterval(function(){ if(!ws||ws.readyState!==1) return; if(Date.now()-heard>45000){ const s=ws; ws=null; try{ s.close(); }catch(e){} again(); return; } ws.send("ping"); },15000); },
  send:function(o){ const t=JSON.stringify(o); if(o.t==="st") last=t; if(ws&&ws.readyState===1) ws.send(t); },
  quit:function(o){ try{ const s=new WebSocket(HOST+o.code); s.onopen=function(){ s.send(JSON.stringify({t:"join",v:2,id:o.id,name:o.name})); s.send('{"t":"bye"}'); }; setTimeout(function(){ s.close(); },5000); }catch(e){} },
  wear:function(s){ if(me) me.look=s; }, /* the room already knows */
  look:function(s){ if(me) me.look=s; this.send({t:"look",look:s}); },
  leave:function(){ want=false; clearTimeout(timer); clearInterval(beat); last=null; const s=ws; ws=null; if(s) try{ s.close(); }catch(e){} }};
})();
/* The leaderboard: finished lives that people chose to save. This device keeps the key to each one it saved, so it can change or delete it. Johnny can edit any of them, and the rooms, on HQ's games.html. */
const NHALL=(function(){ const URL="https://diamond-hq.huangzheng0227.workers.dev/ninety-hall", K="ninety-mine";
const mine=function(){ try{ return JSON.parse(localStorage.getItem(K))||{}; }catch(e){ return {}; } }, keep=function(m){ try{ localStorage.setItem(K,JSON.stringify(m)); }catch(e){} };
const call=async function(o,q){ const r=await fetch(URL+(q||""),o?{method:"POST",body:JSON.stringify(o)}:{cache:"no-store"}); if(!r.ok) throw new Error(r.status); return r.json(); };
return {mine:mine, rooms:function(){ return call(null,"?rooms=1"); }, list:function(){ return call(null,"?mine="+Object.keys(mine()).slice(-40).join(",")); },
  add:async function(e){ const key=NNET.id(), r=await call({op:"add",key:key,e:e}), m=mine(); m[r.id]=key; keep(m); return r; },
  edit:function(id,name,note){ return call({op:"edit",id:id,key:mine()[id],name:name,note:note}); },
  del:async function(id){ await call({op:"del",id:id,key:mine()[id]}); const m=mine(); delete m[id]; keep(m); }};
})();
