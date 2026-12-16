const { open } = require('./lib');
const LV = +process.argv[2] || 800, KITE = +process.argv[3] || 190;
(async () => { const { page, browser } = await open();
 const r = await page.evaluate(([LV,KITE]) => { const B=window.__bot,G=B.G; B.dungeon(40,6000); G.setLevel(LV); for (const k of G.ROUTE.slice(0,G.ROUTE.indexOf('mount'))) G.beaten[k]=true; const o=[B.travelTo('mount')]; let res='';
  for (let i=0;i<30*400;i++){ const d=G.dragon, w=G.heroes.find(h=>h.type==='wukong'&&h.state!=='dead'); const P=G.city&&G.city.palm; if (P) { const dx=P.x-d.x, dy=P.y-d.y; if (Math.hypot(dx,dy)>40) B.steer(dx,dy); else B.stop(); B.kd(' '); B.tick(1); if(i%150==0)o.push('PALM H '+Math.round(P.H)+' hold '+P.hold.toFixed(1)); continue; }
   if (w && !w.lock && !w.hidden) { const dx=w.x-d.x, dy=w.y-d.y, dist=Math.hypot(dx,dy); const tired=w.ws==='tired'||w.ws==='kneel'||w.ws==='rest', giant=(w.giantK||0)>.3||w.ws==='giant'||w.ws==='grow';
     // humano: kite a distancia, acércate solo si está cansado
     if (giant && dist<260) { B.steer(-dx,-dy); B.ku(' '); } else { B.fightTick(); }
     if (tired && dist<46 && d.clawCd<=0) B.tap('x'); if (d.hp<d.maxHp*.35 && !d.fly && d.flyCd<=0) B.tap('v'); if (d.hits>=30) B.tap('c');
   } else { B.fightTick(); if(!B.foes().length){const [gx,gy]=B.eastGoal(),p=B.path(gx,gy); if(p&&p.length>1){const q=p[Math.min(p.length-1,3)];B.wsteer((q[0]+.5)*32-d.x,(q[1]+.5)*32-d.y);}} }
   B.tick(1); if (w&&i%150==0) o.push([i/30|0,'dragon',Math.round(d.hp),'wk',Math.round(w.hp),w.ws].join(' ')); if(G.beaten.mount){res='GANADO';break;} if(d.hp<=0){res='MUERTO';break;} if(G.mode!=='mount'){res='sale '+G.mode;break;} } o.push(res); return o; },[LV,KITE]);
 console.log(r.slice(-14).join('\n')); await browser.close(); })();
