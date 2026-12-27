/* Test player, not loaded by the game. Open money.html?test=1, load this file in the console and run:  RES=await AUTO(5)
   It clicks through whole games at random and reports errors, impossible numbers, leftover {0}s and panels that need scrolling. */
window.AUTO=async function(games,stop){
  const out={games:0,free:0,steps:{},over:{},bad:[],err:[],ends:[]}, h=function(e){ out.err.push(String(e.message||e.reason).slice(0,160)); }; addEventListener("error",h); addEventListener("unhandledrejection",h);
  const S=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }, q=function(s){ return document.querySelector(s); }, ck=function(s){ const b=q(s); if(b&&!b.disabled){ b.click(); return true; } return false; }, any=function(l){ return l[Math.floor(Math.random()*l.length)]; };
  window.RES=out;
  for(let g=0;g<games;g++){
    if(MONEY.peek().mode!=="title"){ ck("[data-act=menu]"); await S(5); ck("#mpanel [data-act=title]"); await S(5); }
    ck("#title [data-act=new]"); await S(5); ck("#mpanel [data-act=new2]"); await S(5); any(document.querySelectorAll("[data-act=job]")).click(); await S(5); ck("[data-act=begin]"); let n=0;
    while(n++<600){ await S(6); const k=MONEY.peek(), G=k.G; if(!G){ out.bad.push("no game"); break; } if(k.busy) continue; const st=G.step, p=q("#panel"), key=st+(G.res?"+":""), m=G.players[0];
      out.steps[key]=(out.steps[key]||0)+1; const fit=function(name){ if(!q("#shade").hidden&&p.scrollHeight>p.clientHeight+2) out.over[name]=Math.max(out.over[name]||0,p.scrollHeight-p.clientHeight); if(/undefined|NaN|\{\d\}/.test(p.textContent)) out.bad.push(name+": "+p.textContent.slice(0,160)); }; fit(key);
      G.players.forEach(function(x){ if(!isFinite(x.cash)||x.cash<-.01||x.fund<-.01||MR.hours(x)<0||x.debt<-.01) out.bad.push(st+" "+[x.cash,x.fund,x.debt,MR.hours(x)].join("/")); });
      if(window.RESUME&&Math.random()<RESUME&&st!=="end"&&!(st==="pick"&&q("[aria-pressed=true]"))){ const a=p.textContent, j=JSON.stringify(G), cl=p.className; ck("[data-act=menu]"); await S(4); ck("#mpanel [data-act=title]"); await S(4); if(JSON.stringify(JSON.parse(localStorage.getItem("money-v1")))!==j) out.bad.push("not saved at "+key); ck("#title [data-act=cont]"); await S(4); out.resumed=(out.resumed||0)+1; if(p.textContent!==a) out.bad.push("resume differs at "+key+": "+a.slice(0,60)+" // "+p.textContent.slice(0,60)); continue; }
      if(stop&&stop(G,st)) return out;
      if(st==="end"){ out.ends.push((m.free?"free "+MR.age(m.free):Math.floor(MR.cover(m)*100)+"%")+" "+m.photos.length+"ph $"+Math.round(m.cash)); if(m.free) out.free++; break; }
      if(st==="pay") ck("[data-act=toluck]"); else if(st==="luck") ck("[data-act=flip]")||ck("[data-act=afterluck]"); else if(st==="grow") ck("[data-act=topick]")||ck("[data-act=spin]"); else if(st==="won") ck("[data-act=toleft]")||ck("[data-act=reveal]"); else if(st==="half") ck("[data-act=on]");
      else if(st==="left"){ ck(any(["[data-v=cash]",'[data-act=sp][data-v="5000"]',"[data-act=sp][data-v=fund]","#none"])); await S(3); fit("left"); ck("[data-act=two]"); }
      else if(st==="quit") ck(any(["[data-act=leave]","[data-act=leave]","[data-act=stay]"])); else if(st==="free"){ if(q("[data-act=dream]")) any(document.querySelectorAll("[data-act=dream]")).click(); else ck(any(["#panel [data-act=leave]","#panel [data-act=stay]"]))||ck("#panel [data-act=stay]"); }
      else if(st==="pick"){ if(q("[data-act=dream]")){ any(document.querySelectorAll("[data-act=dream]")).click(); continue; } if(q("[data-act=hand]")&&Math.random()<(G.r>8?1:.55)){ ck("[data-act=hand]"); await S(4); ck("[data-act=hand2]"); continue; }
        const c=[...document.querySelectorAll(".crd[data-act=sel]")].filter(function(b){ return !b.disabled; }), b=c.length&&Math.random()>.06?any(c):null; if(!b){ ck("[data-act=none]"); await S(3); if(MONEY.peek().G.step==="pick") ck("[data-act=none]"); continue; } if(b.getAttribute("aria-pressed")!=="true") b.click(); await S(4); fit("pick sel"); ck("[data-act=take]"); }
    }
    if(n>=600) out.bad.push("stuck at "+MONEY.peek().G.step); out.games++;
  }
  out.done=true; removeEventListener("error",h); removeEventListener("unhandledrejection",h); return out; };
