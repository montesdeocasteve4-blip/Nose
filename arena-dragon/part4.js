let hbT=0;
// ---------- main update ----------
function startGame(){won=false;gold=0;rerollC=10;shopDone=false;bonusPick=false;setTheme(0);U=newU();P=newPlayer();P.furia=15*meta.start;E=[];CP=[];FR=[];BR=[];PR=[];ZN=[];BM=[];PT=[];FT=[];SL=[];PK=[];wave=gmode==='boss'?5:1;style=0;score=0;combo=0;comboT=0;bestCombo=0;kills=0;tScale=1;slowT=0;freeze=0;stats={kills:0,dmg:0,hurt:0,perfect:0,parry:0,roars:0};scene='play';paused=false;startWave();hint('mov','Joystick mueve · mantén FUEGO · toca COLA');}
function update(rdt){
 if(scene==='play'&&!paused){
  if(slowT>0){slowT-=rdt;if(slowT<=0)tScale=1;}else tScale=lerp(tScale,1,Math.min(1,rdt*4));
  let dt=rdt*tScale;if(freeze>0){freeze-=rdt;dt=0;}
  time+=dt;if(dt>0)step(dt);
 }
 if(hintT>0)hintT-=rdt;zoomK=Math.max(0,zoomK-rdt*.22);shake=Math.max(0,shake-rdt*40);flashRed=Math.max(0,flashRed-rdt);flashWhite=Math.max(0,flashWhite-rdt*1.6);if(bannerT>0)bannerT-=rdt;
 for(const k in edge)edge[k]=false;
}
function step(dt){
 P.t+=dt;if(P.perfCd>0)P.perfCd-=dt;if(P.inv>0)P.inv-=dt;if(P.stun>0)P.stun-=dt;if(P.crit>0)P.crit-=dt;if(P.parryT>0)P.parryT-=dt;if(P.roarT>0)P.roarT-=dt;if(P.rage>0){P.rage-=dt;if(rnd()<.5)part(P.x+R(-10,10),P.y-R(0,30),R(-10,10),R(-70,-30),.5,R(3,5),'#ff5a2a',1);}
 if(P.tailT>0)P.tailT-=dt;if(P.tailCd>0)P.tailCd-=dt;if(P.comboWin>0)P.comboWin-=dt;if(P.dashCd>0)P.dashCd-=dt;
 if(P.furia>=100&&!P.rdy){P.rdy=1;ftxt(P.x,P.y-60,'¡RUGIDO LISTO!','#ffd34a',15,1.4);SFX.pick();}else if(P.furia<100)P.rdy=0;
 style=Math.max(0,style-(3+style*.07)*dt);if(P.firing)P.fstreak=(P.fstreak||0)+dt;else P.fstreak=Math.max(0,(P.fstreak||0)-dt*2);
 if(comboT>0){comboT-=dt;if(comboT<=0){combo=0;}}
 if(P.hp<P.max*.3&&!P.dead){hbT=(hbT||0)-dt;if(hbT<=0){hbT=.75;tone(55,.12,'sine',.18,-10);setTimeout(()=>tone(48,.12,'sine',.14,-10),160);}}
 if(U.regen&&!P.dead&&P.hp<P.max)P.hp=Math.min(P.max,P.hp+U.regen*dt);
 if(P.dead){P.vx*=.9;P.vy*=.9;}
 else{
 if(P.over>0){P.over-=dt;P.heat=Math.max(0,P.heat-60*dt);if(P.over<=0)P.heat=0;}
 const wantFire=press.fire&&P.over<=0&&P.stun<=0;P.firing=wantFire;
 if(wantFire&&P.dashT<=0)fireTick(dt);else if(P.over<=0)P.heat=Math.max(0,P.heat-(P.heat>70?22:30)*dt*U.cool);
 if(edge.tail&&P.stun<=0)doTail();if(edge.dash&&P.stun<=0)doDash();if(edge.roar)doRoar();
 const[mx,my]=moveVec();if(P.chill>0)P.chill-=dt;let sp=130*U.spd*(P.chill>0?.6:1)*(P.firing?.62:1)*(P.tailT>0?.55:1)*(P.over>0?.8:1);
 if(P.dashT>0){P.dashT-=dt;if(P.dashT<=0)P.inv=Math.max(P.inv,.12);sp=0;P.x+=P.dd[0]*620*dt;P.y+=P.dd[1]*620*dt;if(rnd()<.8)part(P.x,P.y-10,0,0,.3,R(8,14),'rgba(120,255,140,.5)',2);if(U.dashFire&&(P.ft=(P.ft||0)-dt)<=0){P.ft=.03;FR.push({x:P.x,y:P.y,t:0});}
  for(const b of BR)if(!b.dead&&b.fuse===undefined&&dist(P.x,P.y,b.x,b.y)<26)b.fuse=.05;
  for(const e of E){if(e.dead||e.spawn>0||P.dashHit.includes(e))continue;if(dist(P.x,P.y,e.x,e.y)<e.r+P.r+8){P.dashHit.push(e);dmgEnemy(e,12*U.tail*dmgMult(),{kx:P.dd[0]*200,ky:P.dd[1]*200,src:[P.x,P.y],gb:e.guarding?1:0,tail:1});if(e.guarding){}}}}
 else if(P.stun<=0){P.vx=lerp(P.vx,mx*sp,Math.min(1,dt*14));P.vy=lerp(P.vy,my*sp,Math.min(1,dt*14));if(!P.firing&&P.tailT<=0&&Math.abs(mx)>.2)P.face=mx>0?1:-1;}
 P.x+=P.vx*dt;P.y+=P.vy*dt;P.x=clamp(P.x,AX0+P.r,AX1-P.r);P.y=clamp(P.y,AY0+10,AY1);
 if(P.dashT<=0&&P.hp<P.max*.3){P.lowHpT+=dt;}
 }
 for(const f of FR){f.t+=dt;f.tk=(f.tk||0)-dt;if(f.tk<=0){f.tk=.25;for(const e of E){if(e.dead||e.spawn>0||e.fireRes)continue;if(dist(e.x,e.y,f.x,f.y)<e.r+16){dmgEnemy(e,6*U.fire,{noKb:1,fire:1});e.burnT=Math.max(e.burnT,2*U.burn);}}}if(rnd()<.3)part(f.x+R(-8,8),f.y-R(0,8),0,-40,.4,R(4,7),'#ff7a2a',1);}FR=FR.filter(f=>f.t<2.2);
 P.tgt=P.dead?null:nearestTarget();
 for(const c of CP){c.dieT+=dt;c.x+=c.kx*dt;c.y+=c.ky*dt;c.kx*=Math.pow(.02,dt);c.ky*=Math.pow(.02,dt);c.vz+=420*dt;c.zz=(c.zz||0)+c.vz*dt;if(c.zz>0){c.zz=0;c.vz*=-.3;}c.rot=(c.rot||0)+c.rv*dt*(c.dieT<.5?1:.2);}
 CP=CP.filter(c=>c.dieT<1.1);
 for(const e of E)if(!e.dead)updEnemy(e,dt);
 E=E.filter(e=>!e.dead);
 for(const b of BR){if(b.fuse!==undefined&&!b.dead){b.fuse-=dt;if(rnd()<.6)part(b.x+R(-4,4),b.y-20,R(-20,20),-60,.3,3,'#ffd34a',1);if(b.fuse<=0)boom(b);}}BR=BR.filter(b=>!b.dead);
 updHazards(dt);updTraps(dt);updWaves(dt);
 for(const k of PK){k.t+=dt;k.vy+=300*dt;if(k.t<.5)k.y+=k.vy*dt*.5;const d=dist(P.x,P.y,k.x,k.y);if(k.t>.35&&d<70*(U.mag||1)){k.x+=(P.x-k.x)*dt*6;k.y+=(P.y-6-k.y)*dt*6;}
  if(d<22&&!P.dead){k.t=999;if(k.k==='coin'){addGold(k.v,P.x,P.y-10);tone(1400,.06,'square',.04,300);}else if(k.k==='gem'){meta.gems+=1;saveMeta();ftxt(P.x,P.y-50,'+1 ◆','#9fd8ff',13,.8);burst(P.x,P.y-10,8,'#5ac8ff',100,.4,3);}else if(k.k==='heart'){P.hp=Math.min(P.max,P.hp+14);ftxt(P.x,P.y-50,'+14','#6dff8a',13,.8);burst(P.x,P.y-10,8,'#6dff8a',100,.4,3);}else{P.furia=Math.min(100,P.furia+12);ftxt(P.x,P.y-50,'+furia','#ffd34a',11,.8);burst(P.x,P.y-10,8,'#ffd34a',100,.4,3);}SFX.pick();}}
 PK=PK.filter(k=>k.t<20&&k.t<999);
 for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.life-=dt;if(p.type===1){p.vy-=40*dt;p.vx*=.97;}}
 PT=PT.filter(p=>p.life>0);
 for(const f of FT){f.t+=dt;f.y-=28*dt;f.x+=f.vx*dt;}FT=FT.filter(f=>f.t<f.life);
 for(const s of SL)s.t+=dt;SL=SL.filter(s=>s.t<s.life);
 if(P.dashT>0){P.trail.push({x:P.x,y:P.y,t:0,f:P.face});}for(const g of P.trail)g.t+=dt;P.trail=P.trail.filter(g=>g.t<.22);
}
function trapState(t){const c=((time*1+t.ph)%4+4)%4;return c<2.4?0:c<3.3?1:2;}
function updTraps(dt){for(const t of TR){const s=trapState(t);if(t.cd>0)t.cd-=dt;if(s===2){if(!t.was){t.was=1;burst(t.x,t.y,6,'#ccc',90,.3,3);}
  if(t.cd<=0){if(dist(P.x,P.y,t.x,t.y)<t.r+4&&!P.dead){hurtPlayer(14,t.x,t.y);}}
  for(const e of E){if(e.dead||e.spawn>0||e.boss)continue;if(dist(e.x,e.y,t.x,t.y)<t.r+e.r*.5&&(e.trapT||0)<time-1.2){e.trapT=time;dmgEnemy(e,30,{noKb:1});e.stun=Math.max(e.stun,.7);ftxt(e.x,e.y-48,'¡PINCHOS!','#ffd34a',11,.8);}}}else t.was=0;}}
// ---------- floor ----------
let FLOOR=null,VIG=null;
function buildFloor(th){const FL=document.createElement('canvas');FL.width=W;FL.height=H;const g=FL.getContext('2d');seed=11;
 g.fillStyle=th.bg;g.fillRect(0,0,W,H);
 const T=40;for(let y=118;y<FLOORB;y+=T)for(let x=0;x<W;x+=T){const r=sr(),l=15+r*7;g.fillStyle=`hsl(${th.h+r*14},${th.s+r*8}%,${l+th.dl}%)`;g.fillRect(x+1,y+1,T-2,T-2);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(x+1,y+1,T-2,2);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+1,y+T-3,T-2,2);
  if(sr()<.18){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.beginPath();let cx=x+sr()*T,cy=y+sr()*T;g.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=(sr()-.5)*16;cy+=(sr()-.3)*12;g.lineTo(cx,cy);}g.stroke();}
  if(sr()<.08){g.fillStyle='rgba(40,70,40,.25)';g.beginPath();g.ellipse(x+sr()*T,y+sr()*T,6,3,0,0,TAU);g.fill();}}
 // rune circle
 g.save();g.translate(180,330);g.strokeStyle='rgba(${th.rune},.5)';g.lineWidth=3;g.beginPath();g.arc(0,0,128,0,TAU);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,112,0,TAU);g.stroke();
 g.strokeStyle=`rgba(${th.rune},.38)`;g.lineWidth=2;for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*TAU*2/5+k*.0;g[i?'lineTo':'moveTo'](Math.cos(a)*112,Math.sin(a)*112);}g.closePath();g.stroke();}
 g.fillStyle=`rgba(${th.rune},.32)`;for(let i=0;i<12;i++){const a=i/12*TAU;g.save();g.rotate(a);g.fillRect(-2,-124,4,9);g.restore();}g.restore();
 if(th.lava){g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){let cx=sr()*W,cy=130+sr()*380;g.beginPath();g.moveTo(cx,cy);for(let k=0;k<6;k++){cx+=(sr()-.5)*46;cy+=(sr()-.4)*30;g.lineTo(cx,cy);}g.strokeStyle='rgba(255,90,20,.14)';g.lineWidth=8;g.stroke();g.strokeStyle='rgba(255,160,50,.55)';g.lineWidth=2;g.stroke();}g.globalCompositeOperation='source-over';}
 if(th.ice){for(let i=0;i<22;i++){const x=sr()*W,y=125+sr()*390;g.strokeStyle='rgba(220,250,255,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+(sr()-.5)*40,y+(sr()-.5)*30);g.stroke();}g.fillStyle='rgba(180,230,255,.07)';for(let i=0;i<10;i++)g.fillRect(sr()*W,130+sr()*380,40,24);}
 // bones & debris
 for(let i=0;i<14;i++){const x=sr()*W,y=125+sr()*390;g.fillStyle='rgba(220,210,180,.35)';g.save();g.translate(x,y);g.rotate(sr()*TAU);g.fillRect(-5,-1,10,2);g.restore();}
 // top wall
 const bw=36,bh=18;for(let y=0;y<118;y+=bh){const o=(y/bh|0)%2?bw/2:0;for(let x=-bw;x<W+bw;x+=bw){const r=sr();g.fillStyle=`hsl(${th.wh+r*12},${10+r*6}%,${th.wl+r*9-y/118*8}%)`;g.fillRect(x+o+1,y+1,bw-2,bh-2);g.fillStyle='rgba(255,230,200,.07)';g.fillRect(x+o+1,y+1,bw-2,2);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+o+1,y+bh-3,bw-2,2);}}
 g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,100,W,18);g.fillStyle='#0c0a0d';g.fillRect(0,116,W,4);
 for(const bx of[76,284]){g.fillStyle='#3a2a22';g.fillRect(bx-17,6,34,4);g.fillStyle=th.ban;g.beginPath();g.moveTo(bx-15,10);g.lineTo(bx+15,10);g.lineTo(bx+15,78);g.lineTo(bx,66);g.lineTo(bx-15,78);g.closePath();g.fill();g.strokeStyle='#140d0c';g.lineWidth=2;g.stroke();g.fillStyle='#e8b84a';g.beginPath();g.arc(bx,32,8,0,TAU);g.fill();g.fillStyle=th.ban;g.beginPath();g.arc(bx+2,32,5,0,TAU);g.fill();g.strokeStyle='#e8b84a';g.lineWidth=2;g.beginPath();g.moveTo(bx-15,16);g.lineTo(bx+15,16);g.stroke();}
 // gate
 g.fillStyle='#0a070c';g.beginPath();g.moveTo(138,118);g.lineTo(138,64);g.quadraticCurveTo(180,30,222,64);g.lineTo(222,118);g.closePath();g.fill();g.strokeStyle='#3a2f2a';g.lineWidth=5;g.stroke();
 g.strokeStyle='#26201e';g.lineWidth=3;for(let x=150;x<=210;x+=15){g.beginPath();g.moveTo(x,118);g.lineTo(x,50+Math.abs(x-180)*.35);g.stroke();}
 // side walls
 for(const sx of[0,W-AX0]){const gr=g.createLinearGradient(sx===0?0:W,0,sx===0?AX0+16:W-AX0-16,0);gr.addColorStop(0,'#05040a');gr.addColorStop(1,'rgba(5,4,10,0)');g.fillStyle=gr;g.fillRect(sx===0?0:W-AX0-16,118,AX0+16,FLOORB-118);}
 // front ledge + control panel
 g.fillStyle='#17110f';g.fillRect(0,FLOORB,W,H-FLOORB);g.fillStyle='#2b211c';g.fillRect(0,FLOORB,W,5);g.fillStyle='#4a3a2e';g.fillRect(0,FLOORB,W,2);
 for(let x=0;x<W;x+=30)for(let y=FLOORB+8;y<H;y+=24){g.fillStyle=`rgba(255,255,255,${.012+sr()*.02})`;g.fillRect(x+((y/24|0)%2?15:0),y,28,22);}
 return FL;}
function buildVig(){VIG=document.createElement('canvas');VIG.width=W;VIG.height=H;const v=VIG.getContext('2d');const rg=v.createRadialGradient(180,320,120,180,320,420);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(4,2,8,.72)');v.fillStyle=rg;v.fillRect(0,0,W,H);}
const THEMES=[
 {n:'MAZMORRA',bg:'#120e14',h:262,s:9,dl:0,rune:'150,40,40',wh:20,wl:20,ban:'#8a1c26',f1:'#ff6a1a',f2:'#ffd34a',glow:'255,130,40',dust:'rgba(255,210,160,.35)'},
 {n:'CRIPTA',bg:'#0a1210',h:160,s:12,dl:-1,rune:'60,170,140',wh:150,wl:17,ban:'#1c5a66',f1:'#3ad6c0',f2:'#c8fff2',glow:'60,220,190',dust:'rgba(160,255,230,.3)'},
 {n:'VOLCÁN',bg:'#140806',h:10,s:14,dl:-2,rune:'255,90,30',wh:8,wl:15,ban:'#aa2a10',f1:'#ff4a10',f2:'#ffd04a',glow:'255,90,30',dust:'rgba(255,140,50,.55)',lava:1},
 {n:'PICO HELADO',bg:'#0a1018',h:205,s:22,dl:4,rune:'110,190,255',wh:210,wl:24,ban:'#2a5ab0',f1:'#7ad0ff',f2:'#f0fbff',glow:'110,190,255',dust:'rgba(230,250,255,.5)',ice:1}];
const FLOORS=[];let TH=THEMES[0],themeIdx=0;function setTheme(i){themeIdx=i%THEMES.length;TH=THEMES[themeIdx];if(!FLOORS[themeIdx])FLOORS[themeIdx]=buildFloor(TH);FLOOR=FLOORS[themeIdx];}
THEMES.forEach((t,i)=>setTimeout(()=>{if(!FLOORS[i])FLOORS[i]=buildFloor(t);},1500+i*700));
buildVig();setTheme(0);
const TORCH=[[40,92],[320,92],[110,92],[250,92]];
let GLOW=null;function mkGlow(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return c;}
const GLOWT={};function glowFor(col){if(!GLOW)GLOW=mkGlow();if(GLOWT[col])return GLOWT[col];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.drawImage(GLOW,0,0);g.globalCompositeOperation='source-in';g.fillStyle=`rgb(${col})`;g.fillRect(0,0,128,128);return GLOWT[col]=c;}
function drawTorches(){for(const[x,y]of TORCH){ctx.fillStyle='#2a1d14';ctx.fillRect(x-3,y-4,6,22);ctx.fillStyle='#4a3524';ctx.fillRect(x-6,y-6,12,5);
  const f=Math.sin(time*13+x)*1.5,f2=Math.sin(time*9+x*3)*1.2;ctx.fillStyle=TH.f1;ctx.beginPath();ctx.moveTo(x-5,y-6);ctx.quadraticCurveTo(x-6+f,y-18,x+f2,y-27);ctx.quadraticCurveTo(x+6-f,y-18,x+5,y-6);ctx.fill();ctx.fillStyle=TH.f2;ctx.beginPath();ctx.moveTo(x-3,y-6);ctx.quadraticCurveTo(x-3,y-14,x+f2*.5,y-20);ctx.quadraticCurveTo(x+3,y-14,x+3,y-6);ctx.fill();
  }
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.2;const gs=glowFor(TH.glow);for(const[x,y]of TORCH){const f=Math.sin(time*13+x)*4,r=120+f;ctx.drawImage(gs,x-r,y+30-r,r*2,r*2);}ctx.restore();}
// ---------- drawing characters ----------
function outline(w=2){ctx.strokeStyle='#140d0c';ctx.lineWidth=w;ctx.lineJoin='round';ctx.lineCap='round';}
function shadow(x,y,rx,ry){ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fill();}
function drawDragon(d){
 const moving=Math.hypot(d.vx,d.vy)>10||d.dashT>0,bob=moving?Math.abs(Math.sin(d.t*9))*2.5:Math.sin(d.t*2.5),breath=Math.sin(d.t*2.5)*.6,firing=d.firing||d.roarT>0;
 for(const g of d.trail){ctx.save();ctx.globalAlpha=(1-g.t/.22)*.35;ctx.translate(g.x,g.y-13*SZ);ctx.scale(g.f*SZ,SZ);ctx.fillStyle='#7dff9a';ctx.beginPath();ctx.ellipse(0,2,13,11,0,0,TAU);ctx.fill();ctx.restore();}
 ctx.save();ctx.translate(d.x,d.y-13*SZ);
 const ringA=.55+Math.sin(d.t*4)*.2;ctx.fillStyle='rgba(90,255,140,.16)';ctx.strokeStyle=`rgba(110,255,150,${ringA})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,13*SZ,18*SZ,6.5*SZ,0,0,TAU);ctx.fill();ctx.stroke();
 shadow(0,13*SZ,14*SZ,4.5*SZ);
 if(d.inv>0&&Math.floor(d.inv*20)%2===0)ctx.globalAlpha=.45;
 if(d.rage>0){ctx.fillStyle=`rgba(255,70,30,${.16+.08*Math.sin(d.t*16)})`;ctx.beginPath();ctx.arc(0,0,30+Math.sin(d.t*12)*3,0,TAU);ctx.fill();}
 if(d.crit>0){ctx.fillStyle='rgba(255,230,120,.18)';ctx.beginPath();ctx.arc(0,0,26+Math.sin(d.t*14)*2,0,TAU);ctx.fill();}
 ctx.scale(d.face*SZ,SZ);if(d.dead){ctx.translate(0,10);ctx.rotate(-Math.PI/2*.9);ctx.translate(0,-10);}ctx.translate(0,-bob);
 if(d.roarT>0){const k=Math.sin(Math.min(1,d.roarT/.9)*Math.PI);ctx.scale(1+.28*k,1+.28*k);ctx.rotate(-.12*k);}
 if(d.dashT>0)ctx.scale(1.18,.86);else if(d.tailT>0){ctx.rotate(-.18);ctx.scale(1.12,.94);}
 const SKc=SKINS[drawSkin]||SKINS[0],green=SKc.g,dark=SKc.d,belly=SKc.b,bl=SKc.bl;ctx.lineJoin='round';ctx.lineCap='round';
 const spin=d.tailT>0?(1-d.tailT/(d.tailStep===0?.3:.2))*TAU:0;const tw=Math.sin(d.t*5)*3+(d.tailT>0?Math.sin(spin)*9:0);
 ctx.fillStyle=green;ctx.strokeStyle=dark;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-8,4);ctx.quadraticCurveTo(-18,6+tw*.3,-21,0+tw);ctx.lineTo(-17,2+tw*.6);ctx.quadraticCurveTo(-13,9,-6,9);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle=SKc.sp;ctx.beginPath();ctx.moveTo(-21,tw);ctx.lineTo(-26,-3+tw);ctx.lineTo(-23,3+tw);ctx.closePath();ctx.fill();
 const flap=Math.sin(d.t*(moving?14:4))*(moving?5:2);
 ctx.fillStyle=SKc.w;ctx.strokeStyle=dark;ctx.lineWidth=1.3;{const s=1.1,ox=-1,oy=-3;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox-6*s,oy-9*s-flap);ctx.lineTo(ox-2*s,oy-6*s-flap*.6);ctx.lineTo(ox-9*s,oy-5*s-flap*.5);ctx.lineTo(ox-3*s,oy-2*s);ctx.lineTo(ox-7*s,oy+1*s-flap*.2);ctx.lineTo(ox-1,oy+2);ctx.closePath();ctx.fill();ctx.stroke();}
 const step=moving?Math.sin(d.t*9)*2:0;ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(-5+step,11,4,3,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(5-step,11,4,3,0,0,TAU);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(-8+step,12,1.5,1.5);ctx.fillRect(-5.5+step,12.5,1.5,1.5);ctx.fillRect(2-step,12,1.5,1.5);ctx.fillRect(4.5-step,12.5,1.5,1.5);
 ctx.fillStyle=green;ctx.strokeStyle=dark;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,2,12+breath,11+breath*.5,0,0,TAU);ctx.fill();ctx.stroke();
 ctx.fillStyle=belly;ctx.beginPath();ctx.ellipse(3,4,8+breath,7.5+breath*.5,0,0,TAU);ctx.fill();ctx.strokeStyle=bl;ctx.lineWidth=1;for(let i=-1;i<=2;i++){ctx.beginPath();ctx.moveTo(-3,2+i*3);ctx.quadraticCurveTo(3,3.5+i*3,9,2+i*3);ctx.stroke();}
 ctx.fillStyle=bl;ctx.beginPath();ctx.arc(4,6,.9,0,TAU);ctx.fill();
 ctx.fillStyle=SKc.sp;for(let i=0;i<3;i++){const sx=-9+i*4,sy=-6-i*1.6;ctx.beginPath();ctx.moveTo(sx-2,sy+2);ctx.lineTo(sx-1,sy-3);ctx.lineTo(sx+2,sy+1);ctx.closePath();ctx.fill();}
 ctx.fillStyle=green;ctx.strokeStyle=dark;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(8,3,3,2.3,.5,0,TAU);ctx.fill();ctx.stroke();
 const hx=9,hy=-8;ctx.fillStyle=green;ctx.strokeStyle=dark;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(hx,hy,8.5,7.5,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(hx+7,hy+2,5,4,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(hx+2,hy+1,4.5,5.5,0,0,TAU);ctx.fill();
 ctx.fillStyle=dark;ctx.beginPath();ctx.arc(hx+10,hy+.5,.9,0,TAU);ctx.fill();
 if(firing){ctx.fillStyle='#7a1d1d';ctx.beginPath();ctx.ellipse(hx+9,hy+4.5,3.5,2.6,0,0,TAU);ctx.fill();ctx.fillStyle='#ffcf4a';ctx.beginPath();ctx.ellipse(hx+10,hy+4.5,2,1.4,0,0,TAU);ctx.fill();}
 else{ctx.strokeStyle=dark;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx+6,hy+4);ctx.quadraticCurveTo(hx+9,hy+5.5,hx+11.5,hy+3.5);ctx.stroke();}
 ctx.fillStyle='#f1e6c8';ctx.strokeStyle='#b9a77a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx-5,hy-5);ctx.quadraticCurveTo(hx-9,hy-10,hx-8,hy-13);ctx.quadraticCurveTo(hx-4,hy-9,hx-2,hy-6);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(hx,hy-7);ctx.quadraticCurveTo(hx-1,hy-12,hx+1,hy-14);ctx.quadraticCurveTo(hx+3,hy-10,hx+3,hy-7);ctx.closePath();ctx.fill();ctx.stroke();
 const blink=(d.t%4)>3.85||d.dead,hurt=d.inv>.45;
 if(firing||hurt||d.parryT>0){ctx.strokeStyle='#1b1b1b';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(hx+1,hy-3);ctx.lineTo(hx+4,hy-1.5);ctx.lineTo(hx+1,hy);ctx.stroke();}
 else if(blink){ctx.strokeStyle='#1b1b1b';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(hx,hy-1.5);ctx.lineTo(hx+5,hy-1.5);ctx.stroke();}
 else{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(hx+2.5,hy-2,3.4,3.8,0,0,TAU);ctx.fill();ctx.fillStyle='#1b1b1b';ctx.beginPath();ctx.ellipse(hx+3.3,hy-1.6,2,2.5,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx+2.6,hy-2.8,.9,0,TAU);ctx.fill();}
 ctx.restore();}
