let hintY=0;
const TIPS=['Rompe escudos con el 3er golpe de cola','Golpea al Bombardero antes de que explote','Sal del círculo del Ogro con un DASH','Los jefes se aturden al chocar con el muro','Las cartas ÉPICAS cambian tu forma de jugar','Encadena paradas y esquivas para una RACHA','Limpia una oleada sin daño: puntos y gemas','Junta oro para el Mercader tras cada jefe','Usa oro para CAMBIAR CARTAS que no te gustan'];
let lightT=0;
// ---------- render ----------
function render(){
 ctx.setTransform(scale*dpr,0,0,scale*dpr,0,0);ctx.clearRect(0,0,W,H);
 let sx=0,sy=0;if(shake>0){sx=R(-1,1)*shake*.5;sy=R(-1,1)*shake*.5;}
 ctx.save();ctx.translate(sx,sy);if(zoomK>0&&scene==='play'){const z=1+zoomK;ctx.translate(180,300);ctx.scale(z,z);ctx.translate(-180,-300);}ctx.drawImage(FLOOR,0,0);drawTorches();
 if(scene==='menu'){drawMenu();ctx.restore();return;}
 if(scene==='forge'){drawForge();ctx.restore();return;}
 drawDust();drawTraps();for(const f of FR){ctx.fillStyle=`rgba(255,${100+f.t*40|0},30,${.4*(1-f.t/2.2)})`;ctx.beginPath();ctx.ellipse(f.x,f.y,15,9,0,0,TAU);ctx.fill();}drawTelegraphs();drawParticles(false);
 // depth sort
 const L=[];for(const b of BR)L.push([b.y,b]);for(const e of E)if(!e.dead)L.push([e.y,e]);L.push([P.y,P]);L.sort((a,b)=>a[0]-b[0]);for(const[,o]of L){if(o===P){drawDragon(P);if(P.chill>0){const a=Math.min(1,P.chill);ctx.save();ctx.globalAlpha=.55*a;ctx.fillStyle='#bfefff';ctx.beginPath();ctx.ellipse(P.x,P.y-14,22,20,0,0,TAU);ctx.fill();ctx.globalAlpha=a;for(let i=0;i<5;i++){const an=i/5*TAU+time*.6;drawIcon('snow',P.x+Math.cos(an)*20,P.y-14+Math.sin(an)*16,4);}ctx.restore();}}else if(o.bar)drawBarrel(o);else drawEnemy(o);}
 for(const c of CP){ctx.save();ctx.globalAlpha=Math.max(0,1-Math.max(0,c.dieT-.5)/.6);ctx.translate(c.x,c.y+(c.zz||0));ctx.rotate(Math.max(-1.6,Math.min(1.6,c.rot||0)));ctx.translate(-c.x,-c.y);drawEnemy(c);ctx.restore();}
 if(P.firing){ctx.save();ctx.globalCompositeOperation='lighter';const lx=P.x+Math.cos(P.aim)*70,ly=P.y-20+Math.sin(P.aim)*70;ctx.globalAlpha=.32;ctx.drawImage(glowFor('255,120,40'),lx-150,ly-150,300,300);ctx.restore();}
 if(P.tgt&&!P.tgt.dead&&P.tgt.spawn<=0&&scene==='play'){const t=P.tgt;ctx.save();ctx.translate(t.x,t.y+2);ctx.strokeStyle='rgba(255,225,130,.55)';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.lineDashOffset=-time*18;ctx.beginPath();ctx.ellipse(0,0,t.r*(t.boss?1.6:1)+6,(t.r*(t.boss?1.6:1)+6)*.4,0,0,TAU);ctx.stroke();ctx.restore();}
 drawFX();drawParticles(true);
 for(const f of FT){const k=f.t/f.life;ctx.globalAlpha=k>.7?(1-k)/.3:1;txt(f.s,f.x,f.y,f.sz,f.col);ctx.globalAlpha=1;}
 ctx.restore();
 ctx.drawImage(VIG,0,0);
 if(mut==='OSCURIDAD'&&scene==='play'&&P){const g=ctx.createRadialGradient(P.x,P.y-12,40,P.x,P.y-12,170);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,'rgba(4,2,10,.93)');ctx.fillStyle=g;ctx.fillRect(0,0,W,FLOORB);}
 if(themeIdx===1&&scene==='play'){if(lightT<=0&&Math.random()<.004){lightT=.35;SFX.boom&&Math.random()<.5&&SFX.boom();}if(lightT>0){lightT-=1/60;const a=Math.max(0,lightT)*(.9+.5*Math.sin(lightT*60));ctx.globalAlpha=Math.min(.3,a*.5);ctx.fillStyle='#cfe0ff';ctx.fillRect(0,0,W,FLOORB);ctx.globalAlpha=1;}}
 if(P&&P.hp<P.max*.3&&!P.dead){ctx.globalAlpha=.25+.2*Math.sin(time*8);ctx.fillStyle='#a00';ctx.fillRect(0,0,W,FLOORB);ctx.globalAlpha=1;}
 {const bs=E.find(e=>e.boss&&e.phase===2&&!e.dead);if(bs){ctx.globalAlpha=.08+.05*Math.sin(time*5);ctx.fillStyle='#c00';ctx.fillRect(0,0,W,FLOORB);ctx.globalAlpha=1;}}
 if(flashRed>0){ctx.globalAlpha=flashRed*.6;ctx.fillStyle='#d01010';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;}
 if(flashWhite>0){ctx.globalAlpha=Math.min(1,flashWhite);ctx.fillStyle='#fff3c0';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;}
 if(P.dashT>0||P.roarT>.4){ctx.strokeStyle=P.roarT>0?'rgba(255,220,120,.35)':'rgba(200,255,255,.28)';ctx.lineWidth=2;for(let i=0;i<16;i++){const a=i/16*TAU+time*.3,r0=120+((time*900+i*53)%120),r1=r0+50+R(0,40);ctx.beginPath();ctx.moveTo(P.x+Math.cos(a)*r0,P.y-12+Math.sin(a)*r0);ctx.lineTo(P.x+Math.cos(a)*r1,P.y-12+Math.sin(a)*r1);ctx.stroke();}}
 if(slowT>0){ctx.strokeStyle='rgba(120,230,255,.35)';ctx.lineWidth=14;ctx.strokeRect(0,0,W,FLOORB);}
 drawHUD();
 if(bannerT>0){const k=bannerT,a=Math.min(1,k*3);ctx.globalAlpha=a;const sc=1+Math.max(0,k-1.3)*.8;ctx.save();ctx.translate(W/2,230);ctx.scale(sc,sc);txt(bannerTxt,0,0,34,'#ffe36a');if(bannerSub)txt(bannerSub,0,30,15,'#fff');ctx.restore();ctx.globalAlpha=1;}
 if(hintT>0&&scene==='play'){const a=Math.min(1,hintT*2,(4.2-hintT)*4);const hy=(P&&P.y>400)?112:474;hintY=lerp(hintY||hy,hy,.15);ctx.globalAlpha=a*.92;panel(20,hintY,W-40,30,10);txt(hintTxt,W/2,hintY+15,11.5,'#ffe9b0');ctx.globalAlpha=1;}
 if(paused){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,W,H);txt('PAUSA',W/2,230,40,'#ffe36a');txt('Oleada '+wave+' · '+score+' pts · '+stats.kills+' kills',W/2,268,13,'#ffe9b0');txt('toca para seguir',W/2,300,14,'#fff');txt('Mejor racha: '+(stats.pb||0)+'  ·  combo '+bestCombo,W/2,322,11,'#9fd8ff');panel(110,350,140,44,12);txt(muted?'SONIDO: NO':'SONIDO: SÍ',180,372,15,muted?'#ff8a7a':'#9fe08a');panel(110,410,140,40,12);txt(wave>=2?'GUARDAR Y SALIR':'ABANDONAR',180,430,14,'#ff9a8a');}
 if(scene==='pick'){drawCards();drawRerollBtn();}if(scene==='shop')drawShop();if(scene==='win')drawWin();
 if(scene==='over')drawOver();
}
function drawMenu(){
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);
 const d={x:180,y:330,vx:0,vy:0,face:1,t:time,firing:Math.sin(time*1.6)>.3,inv:0,dashT:0,tailT:0,tailStep:0,crit:0,trail:[],roarT:0,parryT:0,dead:false};
 ctx.save();ctx.translate(180,330);ctx.scale(2.4,2.4);ctx.translate(-180,-330);drawDragon(d);ctx.restore();
 if(d.firing){ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const f=((time*3+i/14)%1);ctx.fillStyle=`rgba(255,${120+f*100|0},40,${.8*(1-f)})`;ctx.beginPath();ctx.arc(215+f*120,300+Math.sin(i+time*8)*8*f,6+f*16,0,TAU);ctx.fill();}ctx.globalCompositeOperation='source-over';}
 txt('DRAGO',W/2,120,52,'#7bd65a');txt('DUNGEON',W/2,166,44,'#ffd34a');txt('ARENA DE FUEGO',W/2,204,16,'#ffe9b0');panel(W/2-86,216,172,28,10);{const sk=SKINS[meta.skin|0];if(sk&&sk.pd)txt(sk.n+': '+sk.pd,W/2,258,10.5,'#c9e8a0');}txt('MODO: '+(gmode==='boss'?'SOLO JEFES':'OLEADAS')+' ▸',W/2,230,13,'#9fd8ff');
 {const r=getRun();if(r){const q=1+Math.sin(time*4)*.03;ctx.save();ctx.translate(W/2,393);ctx.scale(q,q);panel(-115,-20,230,40,12,'rgba(20,60,40,.95)');txt('CONTINUAR · OLEADA '+r.w,0,0,15,'#9fe8a8');ctx.restore();}}
 panel(30,420,300,92);txt('Fuego se sobrecalienta: ¡no lo spamees!',W/2,438,11,'#ffe9b0');txt('COLA cuando el aviso parpadea blanco = PARADA',W/2,456,11,'#7fe3ff');txt('DASH al ataque enemigo = ESQUIVA PERFECTA',W/2,474,11,'#7fe3ff');txt(TIPS[Math.floor(time/4)%TIPS.length],W/2,492,11,'#ffd34a');
 const p=1+Math.sin(time*5)*.05;ctx.save();ctx.translate(W/2,548);ctx.scale(p,p);panel(-100,-26,200,52,14,'rgba(80,30,10,.9)');txt('¡A LUCHAR!',0,0,24,'#ffe36a');ctx.restore();
 panel(W/2-70,584,140,34,10);txt('FORJA  ◆'+meta.gems,W/2,601,14,'#9fd8ff');
 txt('mejor: '+best+' · oleada '+meta.bestW+' · kills '+(meta.kills||0),W/2,630,11,'#c9a05a');}
let forgeTab=0;function forgeRect(i){return{x:20,y:116+i*68,w:W-40,h:60};}
function drawForge(){ctx.fillStyle='rgba(8,4,10,.88)';ctx.fillRect(0,0,W,H);txt('FORJA DEL DRAGÓN',W/2,40,24,'#ffd34a');txt('◆ '+meta.gems+' gemas',W/2,70,15,'#9fd8ff');
 for(let t=0;t<2;t++){const x=20+t*160;panel(x,86,160,24,8,forgeTab===t?'rgba(90,60,24,.95)':'rgba(26,18,14,.95)');txt(t?'ASPECTOS':'MEJORAS',x+80,98,13,forgeTab===t?'#ffe36a':'#9a8a70');}
 if(forgeTab===1){SKINS.forEach((sk,i)=>{const r=forgeRect(i),own=meta.own.includes(i),on=meta.skin===i,ok=!own&&meta.gems>=sk.c;panel(r.x,r.y,r.w,r.h,10,on?'rgba(40,70,30,.95)':ok?'rgba(50,36,22,.95)':'rgba(26,18,14,.95)');const ps=drawSkin;drawSkin=i;ctx.save();ctx.translate(r.x+34,r.y+36);ctx.scale(1.15,1.15);drawDragon({x:0,y:13*SZ,vx:0,vy:0,face:1,t:time,firing:false,inv:0,dashT:0,tailT:0,tailStep:0,crit:0,rage:0,trail:[],roarT:0,parryT:0,dead:false});ctx.restore();drawSkin=ps;txt(sk.n,r.x+72,r.y+17,15,'#ffe9b0','left');txt(sk.pd,r.x+72,r.y+33,10.5,'#ffd34a','left');txt(own?(on?'EN USO':'toca para usar'):'◆'+sk.c,r.x+72,r.y+49,12,on?'#9fe08a':own?'#d8c8a8':ok?'#9fd8ff':'#7a6a60','left');});}
 else META_K.forEach((m,i)=>{const r=forgeRect(i),lv=meta[m[0]],c=metaCost(m[0]),ok=meta.gems>=c&&lv<10;panel(r.x,r.y,r.w,r.h,10,ok?'rgba(50,36,22,.95)':'rgba(26,18,14,.95)');txt(m[1],r.x+14,r.y+20,15,'#ffe9b0','left');txt(m[2],r.x+14,r.y+42,11,'#d8c8a8','left');for(let k=0;k<10;k++){ctx.fillStyle=k<lv?'#ffd34a':'#3a2a1a';ctx.fillRect(r.x+170+k*7.5,r.y+14,6,10);}
  txt(lv>=10?'MAX':'◆'+c,r.x+r.w-14,r.y+42,14,lv>=10?'#9fe08a':ok?'#9fd8ff':'#7a6a60','right');});
 panel(W/2-70,548,140,40,10,'rgba(80,30,10,.9)');txt('VOLVER',W/2,568,18,'#ffe36a');txt('Gana gemas jugando: cuanto más lejos, más.',W/2,606,11,'#c9a05a');}
function cardRect(i){return{x:24,y:120+i*118,w:W-48,h:104};}
function drawCards(){ctx.fillStyle='rgba(8,4,10,.82)';ctx.fillRect(0,0,W,H);txt(bonusPick?'¡BOTÍN DE JEFE!':'¡OLEADA '+wave+' SUPERADA!',W/2,64,22,'#ffe36a');txt(bonusPick?'elige una mejora EXTRA':'elige una mejora',W/2,92,13,'#fff');
 cards.forEach((c,i)=>{const r=cardRect(i);const hv=Math.sin(time*3+i)*2;const rar=c.r===2?['ÉPICA','#c58bff','rgba(60,30,90,.96)','197,139,255']:c.r===1?['RARA','#5ac8ff','rgba(22,44,66,.96)','90,200,255']:['COMÚN','#d9b33c','rgba(40,26,18,.95)','255,200,100'];
  panel(r.x,r.y+hv,r.w,r.h,12,rar[2]);chamf(r.x,r.y+hv,r.w,r.h,8);ctx.strokeStyle=rar[1];ctx.lineWidth=2.2;ctx.stroke();
  const gg=ctx.createLinearGradient(r.x,0,r.x+r.w,0);gg.addColorStop(0,`rgba(${rar[3]},.22)`);gg.addColorStop(1,`rgba(${rar[3]},0)`);ctx.fillStyle=gg;ctx.fillRect(r.x+6,r.y+hv+6,r.w-12,r.h-12);
  txt(rar[0],r.x+r.w-14,r.y+hv+14,9.5,rar[1],'right');
  ctx.fillStyle='#140d0c';ctx.beginPath();ctx.arc(r.x+46,r.y+hv+52,32,0,TAU);ctx.fill();ctx.strokeStyle=rar[1];ctx.lineWidth=3;ctx.stroke();if(c.i==='shieldo')drawIcon('shield',r.x+46,r.y+hv+52,22,'#ffb04a');else drawIcon(c.i,r.x+46,r.y+hv+52,22);
  txt(c.n,r.x+92,r.y+hv+34,17,'#ffd34a','left');ctx.font='13px Lilita,"Trebuchet MS",sans-serif';wrapTxt(c.d,r.x+92,r.y+hv+62,r.w-106,16);});}
function wrapTxt(s,x,y,w,lh){ctx.font='13.5px Lilita,"Trebuchet MS",Arial,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';const words=s.split(' ');let line='';for(const wd of words){const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){ctx.fillStyle='#e8d8c0';ctx.fillText(line,x,y);y+=lh;line=wd;}else line=t;}ctx.fillStyle='#e8d8c0';ctx.fillText(line,x,y);}
function drawOver(){ctx.fillStyle='rgba(30,0,0,.78)';ctx.fillRect(0,0,W,H);{const fy=58+Math.sin(time*2)*5;ctx.save();ctx.globalAlpha=.85;ctx.translate(W/2,fy);ctx.rotate(Math.sin(time*1.3)*.15);ctx.scale(1.3,1.3);ctx.translate(-180,-330);drawDragon({x:180,y:330,vx:0,vy:0,face:1,t:time,firing:false,inv:0,dashT:0,tailT:0,tailStep:0,crit:0,rage:0,trail:[],roarT:0,parryT:0,dead:false});ctx.restore();ctx.save();ctx.strokeStyle='#ffe36a';ctx.lineWidth=3;ctx.shadowColor='#ffe36a';ctx.shadowBlur=8;ctx.beginPath();ctx.ellipse(W/2+18,fy-50,12,4,0,0,TAU);ctx.stroke();ctx.restore();}txt('HAS CAÍDO',W/2,110,40,'#ff5a4a');if(newRec){const q=1+Math.sin(time*6)*.06;ctx.save();ctx.translate(W/2,140);ctx.scale(q,q);txt('¡NUEVO RÉCORD!',0,0,16,'#ffd34a');ctx.restore();}
 panel(30,160,300,260,14);const rows=[['Oleada',wave],['Puntos',score],['Récord',Math.max(best,score)],['Enemigos',stats.kills],['Mejor combo',bestCombo],['Paradas',stats.parry],['Esquivas perfectas',stats.perfect],['Oro ganado',stats.goldT||0]];
 rows.forEach((r,i)=>{txt(r[0],50,186+i*29,14,'#e8d8c0','left');txt(String(r[1]),310,186+i*29,15,'#ffe36a','right');});
 txt('+'+gemGain+' ◆ gemas',W/2,432,18,'#9fd8ff');const p=1+Math.sin(time*5)*.05;ctx.save();ctx.translate(W/2,500);ctx.scale(p,p);panel(-110,-28,220,56,14,'rgba(80,30,10,.9)');txt('OTRA VEZ',0,0,26,'#ffe36a');ctx.restore();panel(W/2-60,570,120,34,10);txt('MENÚ',W/2,587,16,'#e8d8c0');}
function drawWin(){ctx.fillStyle='rgba(18,10,0,.84)';ctx.fillRect(0,0,W,H);for(let i=0;i<14;i++){const a=time*.6+i*.45;ctx.fillStyle=`rgba(255,${180+i*5},60,${.5+.3*Math.sin(time*3+i)})`;ctx.beginPath();ctx.arc(W/2+Math.cos(a*1.3+i)*150,120+Math.sin(a+i*2)*60,2+(i%3),0,TAU);ctx.fill();}
 const p=1+Math.sin(time*3)*.04;ctx.save();ctx.translate(W/2,100);ctx.scale(p,p);txt('¡VICTORIA!',0,0,44,'#ffd54a');ctx.restore();txt('La arena es tuya, Gran Dragón',W/2,148,14,'#f3dfb0');
 panel(30,176,300,240,14);const rows=[['Oleada',wave],['Puntos',score],['Enemigos',stats.kills],['Mejor combo',bestCombo],['Paradas',stats.parry],['Esquivas perfectas',stats.perfect],['Rugidos',stats.roars]];
 rows.forEach((r,i)=>{txt(r[0],50,204+i*29,14,'#e8d8c0','left');txt(String(r[1]),310,204+i*29,15,'#ffe36a','right');});
 txt('+'+winGems+' ◆ gemas de victoria',W/2,436,16,'#9fd8ff');panel(W/2-120,466,240,52,14,'rgba(80,50,10,.92)');txt('SEGUIR (INFINITO)',W/2,492,20,'#ffe36a');panel(W/2-60,545,120,34,10);txt('MENÚ',W/2,562,16,'#e8d8c0');}
function uiTap(x,y){if(scene==='shop'){for(let i=0;i<SHOP.length;i++){const r=shopRect(i);if(x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h){buyShop(i);return;}}if(y>450&&y<500)nextWave();return;}if(scene==='pick'&&y>476&&y<510&&Math.abs(x-W/2)<95){rerollCards();return;}if(scene==='menu'&&getRun()&&y>372&&y<414&&Math.abs(x-W/2)<115){loadRun();return;}if(scene==='win'){if(y>530){P.hp=0;P.dead=true;endRun();scene='menu';}else if(y>455)openCards();return;}if(scene==='menu'){if(y>212&&y<248&&Math.abs(x-W/2)<90){gmode=gmode==='boss'?'wave':'boss';SFX.pick();return;}if(y>580&&y<625){scene='forge';return;}startGame();return;}
 if(scene==='forge'){if(y>540&&y<590&&Math.abs(x-W/2)<80){scene='menu';return;}if(y>84&&y<112){forgeTab=x<180?0:1;SFX.pick();return;}if(forgeTab===1){SKINS.forEach((sk,i)=>{const r=forgeRect(i);if(x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h){if(meta.own.includes(i)){meta.skin=i;drawSkin=i;saveMeta();SFX.pick();}else if(meta.gems>=sk.c){meta.gems-=sk.c;meta.own.push(i);meta.skin=i;drawSkin=i;saveMeta();SFX.pick();}}});return;}META_K.forEach((m,i)=>{const r=forgeRect(i);if(x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h){const c=metaCost(m[0]);if(meta.gems>=c&&meta[m[0]]<10){meta.gems-=c;meta[m[0]]++;saveMeta();SFX.pick();}}});return;}
 if(scene==='over'){if(y>560)scene='menu';else if(y>440)startGame();}
 else if(scene==='pick'){cards.forEach((c,i)=>{const r=cardRect(i);if(x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h)chooseCard(i);});}}
// ---------- loop ----------
let last=performance.now(),fpsA=60;
let tU=0,tR=0,qT=0;function frame(now){const rdt=Math.min(.05,(now-last)/1000);last=now;fpsA=lerp(fpsA,1/Math.max(.001,rdt),.05);qT+=rdt;if(qT>2.5&&scene==='play'){qT=0;if(fpsA<44&&dpr>1){dprMax=Math.max(1,dpr-.35);resize();fpsA=60;}}time+=scene==='play'?0:rdt;const t0=performance.now();update(rdt);musicTick();const t1=performance.now();render();const t2=performance.now();tU=lerp(tU,t1-t0,.05);tR=lerp(tR,t2-t1,.05);requestAnimationFrame(frame);}
if(!P){U=newU();P=newPlayer();stats={kills:0,dmg:0,hurt:0,perfect:0,parry:0,roars:0};}
requestAnimationFrame(frame);
window.__dbg={killAll(){for(const e of E.slice())if(!e.dead){e.spawn=0;e.hp=0;killEnemy(e,{kx:0,ky:0});}},get tS(){return[tScale,slowT,typeof hs!=="undefined"?hs:0]},get P(){return P},get U(){return U},get cards(){return cards},get PK(){return PK},get gold(){return gold},set gold(v){gold=v},get SHOP(){return SHOP},buyShop,nextWave,get mut(){return mut},set mut(v){mut=v},get E(){return E},get scene(){return scene},startGame,press,edge,get wave(){return wave},get fps(){return fpsA},get tU(){return tU},get tR(){return tR},get dpr(){return dpr},get U(){return U},keys,spawnEnemy,get PT(){return PT.length},openCards,chooseCard,setWave:n=>{wave=n;E=[];PR=[];ZN=[];BM=[];scene="play";startWave();},god:v=>{window.__god=v;}};
