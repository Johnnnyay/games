/* You Only Live Once: the language on the screen. The game is written in English and everything it keeps or sends stays English,
   so two people in one room can each read it in their own language. When Chinese is on, every line is looked up in zh.js
   the moment it appears on the page. To add a language, copy zh.js. */
"use strict";
const NT=(function(){
let on="en", pack=null, low={}, forms=[], seen=new Map(), eye=null, names=function(){ return []; }; const miss=new Set(), ATTR=["title","placeholder","aria-label"];
const esc=function(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }, cap=function(s){ return s.charAt(0).toUpperCase()+s.slice(1); };
function load(p){ pack=p; low={}; seen.clear(); Object.keys(p.lines).forEach(function(k){ const l=k.toLowerCase(); if(low[l]==null) low[l]=p.lines[k]; });
  forms=p.forms.map(function(f){ return [new RegExp("^(?:"+f[0]+")$"),f[1]]; });
  Object.keys(p.lines).forEach(function(k){ if(!/\bTA\b/.test(k)) return; let n=0; forms.push([new RegExp("^"+esc(k).replace(/\bTA\b/g,function(){ return n++?"\\1":"([^.?!]+?)"; })+"$"),function(m){ return p.lines[k].replace(/\{TA\}/g,p.names[m[1]]||m[1]); }]); }); }
const all=function(l,j){ if(l.length<2) return null; const a=l.map(find); return a.every(function(x){ return x!=null; })?a.join(j):null; };
/* the line in the other language, or null */
function find(s){ if(!/[A-Za-z]/.test(s)) return s; const L=pack.lines, l=s.toLowerCase(); if(L[s]!=null&&!/\{TA\}/.test(L[s])) return L[s]; if(low[l]!=null) return low[l]; if(pack.names[s]) return pack.names[s];
  /* "What happened: what you chose". Long ones arrive cut off at 60 letters */
  for(let i=s.search(/[?.!:] /);i>0&&i<s.length;){ const a=s.slice(0,s[i]===":"?i:i+1), b=s.slice(i+2), x=find1(a); if(x!=null){ const y=find1(b)||(s.length>=58?cut(b):null); if(y!=null) return x+(s[i]===":"?"：":"")+y; } const n=s.slice(i+2).search(/[?.!:] /); if(n<0) break; i+=2+n; }
  for(let i=0;i<forms.length;i++){ const m=forms[i][0].exec(s); if(!m) continue; const f=forms[i][1]; if(typeof f==="function"){ const r=f(m); if(r!=null) return r; continue; } let ok=true; const r=f.replace(/([$#@])(\d)/g,function(_,k,n){ const x=m[+n]; if(k==="#") return x; if(k==="@") return pack.names[x]||x; const y=find(x); if(y==null) ok=false; return y; }); if(ok) return r; }
  const an=/^an? (.+)$/.exec(s); if(an&&low[an[1].toLowerCase()]!=null) return low[an[1].toLowerCase()];
  if(/[^.]\.$/.test(s)&&low[l.slice(0,-1)]!=null) return low[l.slice(0,-1)]+"。";
  let r=all(s.replace(/([.?!]["”]?)\s+(?=["A-Z0-9+-])/g,"$1\u0001").split("\u0001"),""); if(r!=null) return r;
  if(s.indexOf(" · ")>0) return s.split(" · ").map(function(x){ const y=find(x); return y==null?x:y; }).join(" · ");
  r=all(s.split(", "),"，"); return r; }
const find1=function(s){ const l=s.toLowerCase(); if(low[l]!=null&&!/\{TA\}/.test(low[l])) return low[l]; for(let i=0;i<forms.length;i++){ const m=forms[i][0].exec(s); if(m&&/^(You meet|You start)/.test(s)) return find(s); } return null; };
const cut=function(b){ const l=b.toLowerCase(); if(l.length<3) return ""; const k=Object.keys(low).filter(function(x){ return x.indexOf(l)===0; })[0]; return k?low[k]:null; };
/* $12k is written $1.2万 */
const money=function(s){ return s.replace(/\$([\d.]+)(k|M)(?![A-Za-z])/g,function(_,n,u){ const v=+n*(u==="M"?1e6:1e3); return v>=1e8?"$"+ +(v/1e8).toFixed(1)+"亿":v>=1e4?"$"+ +(v/1e4).toFixed(1)+"万":"$"+Math.round(v); }); };
function t(s){ if(on==="en"||!pack||s==null) return s; s=String(s); if(seen.has(s)) return seen.get(s); const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s), x=m[2]; let r=s; if(x){ const f=find(x); if(f==null){ if(/[A-Za-z]{2}/.test(x)&&miss.size<400) miss.add(x); r=m[1]+money(x)+m[3]; } else r=(m[1]&&!/^[\u4e00-\u9fff，。]/.test(f)?m[1]:"")+money(f)+(m[3]&&/[A-Za-z0-9]$/.test(f)?m[3]:""); } if(seen.size>4000) seen.clear(); seen.set(s,r); return r; }
function text(n){ const p=n.parentNode, d=n.data; if(!p||n._zh===d||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)||!/[A-Za-z$.]/.test(d)) return; const w=d.trim(); if(w!=="You"&&names().indexOf(w)>=0) return; const z=t(d); if(z!==d){ n._en=d; n._zh=z; n.data=z; } }
function attrs(e){ ATTR.forEach(function(a){ const v=e.getAttribute&&e.getAttribute(a); if(!v||e._at&&e._at[a]&&e._at[a][1]===v) return; const z=t(v); if(z!==v){ (e._at=e._at||{})[a]=[v,z]; e.setAttribute(a,z); } }); }
function walk(root,f,g){ if(root.nodeType===3) return f(root); if(root.nodeType!==1) return; g(root); const w=document.createTreeWalker(root,5); while(w.nextNode()) (w.currentNode.nodeType===3?f:g)(w.currentNode); }
function start(){ document.documentElement.lang=pack.html; walk(document.body,text,attrs); eye=eye||new MutationObserver(function(l){ l.forEach(function(m){ if(m.type==="characterData") text(m.target); else m.addedNodes.forEach(function(n){ walk(n,text,attrs); }); }); }); eye.observe(document.body,{childList:true,subtree:true,characterData:true}); }
function stop(){ if(eye) eye.disconnect(); document.documentElement.lang="en"; walk(document.body,function(n){ if(n._zh!=null&&n._zh===n.data) n.data=n._en; n._zh=null; },function(e){ if(e._at){ Object.keys(e._at).forEach(function(a){ if(e.getAttribute(a)===e._at[a][1]) e.setAttribute(a,e._at[a][0]); }); e._at=null; } }); }
/* resolves to false when the words can't be fetched; the game then stays in English */
function set(l){ if(l!=="zh"){ on="en"; seen.clear(); stop(); return Promise.resolve(true); } const go=function(){ on="zh"; seen.clear(); start(); return true; }; if(pack) return Promise.resolve(go()); return new Promise(function(r){ const s=document.createElement("script"); s.src="ninety/zh.js?v="+encodeURIComponent(typeof BUILD==="string"?BUILD:""); s.onload=function(){ r(pack?go():false); }; s.onerror=function(){ s.remove(); r(false); }; document.head.appendChild(s); }); }
return {set:set, t:t, load:load, miss:miss, find:function(s){ return find(s); }, force:function(l){ on=l; }, lang:function(){ return on; }, names:function(f){ names=f; }};
})();
