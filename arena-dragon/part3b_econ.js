// ---------- economía en partida: oro, reroll y mercader ----------
let keyChest=false,gold=0,rerollC=10,shopDone=false,SHOP=[];
let coinStreak=0,coinT=0;function addGold(n,x,y){coinStreak=(performance.now()-coinT<600)?Math.min(12,coinStreak+1):0;coinT=performance.now();tone(1200+coinStreak*90,.06,'square',.04,300);gold+=n;stats.goldT=(stats.goldT||0)+n;ftxt(x,y-40,'+'+n+' oro','#ffd34a',11,.8);}
function dropCoins(e){if(e.type==='chest'){for(let i=0;i<6;i++)PK.push({x:e.x+R(-16,16),y:e.y+R(-8,8),t:0,k:'coin',v:4,vy:-R(100,160)});PK.push({x:e.x,y:e.y,t:0,k:rnd()<.5?'heart':'gem',vy:-140});[880,1100,1320,1760].forEach((f,i)=>setTimeout(()=>tone(f,.12,'triangle',.07),i*70));ftxt(e.x,e.y-40,'¡COFRE!','#ffd34a',14,1.1);return;}if(e.type==='thief'){for(let i=0;i<8;i++)PK.push({x:e.x+R(-20,20),y:e.y+R(-8,8),t:0,k:'coin',v:5,vy:-R(100,160)});banner('¡ATRAPADO!','saqueador · +40 oro',1.2);return;}const v=e.boss?40:Math.max(1,Math.round((e.d.cost||1)*(e.aff?2:1)));const n=e.boss?6:Math.min(3,1+(v>2?1:0));for(let i=0;i<n;i++)PK.push({x:e.x+R(-14,14),y:e.y+R(-6,6),t:0,k:'coin',v:Math.max(1,Math.round(v/n)),vy:-R(80,130)});}
function rerollCards(){if(gold<rerollC)return;gold-=rerollC;rerollC+=5;SFX.pick();const keep=bonusPick;openCards();bonusPick=keep;}
const SHOP_ITEMS=[
 {n:'POCIÓN MAYOR',d:'Cura 60% de vida',i:'heart',c:20,f:()=>{P.hp=Math.min(P.max,P.hp+P.max*.6);}},
 {n:'CARTA ÉPICA',d:'Una mejora épica al azar',i:'star',c:70,ok:()=>UPG.some(c=>c.r===2&&((U.tk||{})[c.n]||0)<(c.max||99)),f:()=>{const p=UPG.filter(c=>c.r===2&&((U.tk||{})[c.n]||0)<(c.max||99));const c=p[(rnd()*p.length)|0];c.f();U.tk=U.tk||{};U.tk[c.n]=(U.tk[c.n]||0)+1;banner(c.n,'¡comprada!',1.4);}},
 {n:'TÓNICO DE FURIA',d:'Empiezas la oleada con furia llena',i:'bolt',c:25,f:()=>{P.furia=100;}},
 {n:'ESCAMA DE ORO',d:'+15 vida máx permanente',i:'shield',c:35,f:()=>{U.hp+=15;P.max+=15;P.hp+=15;}},
 {n:'CAMBIO A GEMAS',d:'Convierte 30 oro en 6 gemas',i:'gem',c:30,f:()=>{meta.gems+=6;saveMeta();}},
 {n:'LLAVE DORADA',d:'La próxima oleada trae un cofre',i:'crown',c:18,f:()=>{keyChest=true;}},
 {n:'PERGAMINO',d:'Cambiar cartas vuelve a costar 10',i:'plus',c:15,ok:()=>rerollC>10,f:()=>{rerollC=10;}},
 {n:'AFILADOR',d:'+12% daño de fuego y cola',i:'sword',c:40,f:()=>{U.fire*=1.12;U.tail*=1.12;}}];
function openShop(){scene='shop';const pool=SHOP_ITEMS.filter(s=>!s.ok||s.ok());SHOP=[];while(SHOP.length<3&&pool.length)SHOP.push(Object.assign({sold:false},pool.splice((rnd()*pool.length)|0,1)[0]));[392,494,587,784,587].forEach((f,i)=>setTimeout(()=>tone(f,.16,'triangle',.06),i*110));}
function shopRect(i){return{x:24,y:150+i*96,w:W-48,h:84};}
function buyShop(i){const s=SHOP[i];if(!s||s.sold||gold<s.c)return;gold-=s.c;s.sold=true;s.f();SFX.pick();burst(W/2,shopRect(i).y+40,16,'#ffd34a',200,.5,4);}
function nextWave(){bonusPick=false;shopDone=false;wave+=gmode==='boss'?5:1;PR=[];ZN=[];BM=[];FR=[];scene='play';startWave();}
function drawMerchant(x,y){const b=Math.sin(time*2)*1.5;ctx.save();ctx.translate(x,y+b);ctx.scale(1.4,1.4);ctx.lineJoin='round';
 ctx.fillStyle='#4a2a5a';ctx.beginPath();ctx.moveTo(-16,0);ctx.quadraticCurveTo(-18,-30,0,-40);ctx.quadraticCurveTo(18,-30,16,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#140d0c';ctx.lineWidth=2.5;ctx.stroke();
 ctx.fillStyle='#2a1a30';ctx.beginPath();ctx.arc(0,-28,9,0,TAU);ctx.fill();ctx.fillStyle='#ffd34a';ctx.fillRect(-5,-30,3,2.5);ctx.fillRect(2,-30,3,2.5);
 ctx.fillStyle='#7a5a2a';ctx.beginPath();ctx.ellipse(14,-6,9,8,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#d9b33c';ctx.fillRect(11,-15,6,3);
 drawIcon('coin',-14,-10+Math.sin(time*4)*2,5);ctx.restore();}
function drawShop(){ctx.fillStyle='rgba(10,6,4,.88)';ctx.fillRect(0,0,W,H);drawMerchant(W-46,138);txt('MERCADER ERRANTE',W/2,70,24,'#ffd34a');
 drawIcon('coin',W/2-34,108,10);txt(String(gold),W/2-18,108,20,'#ffe9b0','left');
 SHOP.forEach((s,i)=>{const r=shopRect(i),can=!s.sold&&gold>=s.c;panel(r.x,r.y,r.w,r.h,12,s.sold?'rgba(20,20,20,.9)':can?'rgba(50,36,18,.95)':'rgba(30,20,16,.95)');ctx.save();ctx.globalAlpha=s.sold?.35:1;
  ctx.fillStyle='#140d0c';ctx.beginPath();ctx.arc(r.x+42,r.y+42,26,0,TAU);ctx.fill();ctx.strokeStyle='#d9b33c';ctx.lineWidth=3;ctx.stroke();drawIcon(s.i,r.x+42,r.y+42,17);
  txt(s.n,r.x+80,r.y+28,16,'#ffd34a','left');txt(s.d,r.x+80,r.y+52,11.5,'#e8d8c0','left');
  if(s.sold)txt('VENDIDO',r.x+r.w-16,r.y+42,14,'#9a8a70','right');else{drawIcon('coin',r.x+r.w-52,r.y+42,8);txt(String(s.c),r.x+r.w-40,r.y+42,16,can?'#ffe36a':'#8a6a5a','left');}ctx.restore();});
 const p=1+Math.sin(time*4)*.03;ctx.save();ctx.translate(W/2,476);ctx.scale(p,p);panel(-90,-22,180,44,12,'rgba(80,30,10,.92)');txt('SEGUIR',0,0,20,'#ffe36a');ctx.restore();
 txt('El oro se gana derrotando enemigos',W/2,520,11,'#c9a05a');}
function drawRerollBtn(){const can=gold>=rerollC;panel(W/2-95,476,190,34,10,can?'rgba(60,44,14,.95)':'rgba(30,22,16,.92)');txt('CAMBIAR CARTAS',W/2-22,493,13,can?'#ffe9b0':'#8a7a6a');drawIcon('coin',W/2+50,493,7);txt(String(rerollC),W/2+60,493,13,can?'#ffe36a':'#8a6a5a','left');}
function thiefLaugh(){[700,900,650,880].forEach((f,i)=>setTimeout(()=>tone(f,.08,'square',.05),i*70));}
function interest(){if(wave<2)return;const n=Math.min(Math.min(20,5+Math.floor(wave/2)),Math.floor(gold*.1));if(n>0){gold+=n;setTimeout(()=>ftxt(P.x,P.y-70,'+'+n+' oro de interés','#ffd34a',12,1.4),800);}}
