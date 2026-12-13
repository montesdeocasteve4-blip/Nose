let newRec=false;
// ---------- player ----------
const SZ=1.25;
function newPlayer(){return{x:180,y:360,vx:0,vy:0,face:1,aim:0,hp:U.hp,max:U.hp,heat:0,over:0,furia:0,inv:0,dashT:0,dashCd:0,dd:[0,0],dashHit:[],tailT:0,tailStep:0,tailCd:0,comboWin:0,parryT:0,crit:0,rage:0,t:0,firing:false,stun:0,dead:false,perfCd:0,r:13,trail:[],fireTick:0,fireSfx:0,roarT:0,lowHpT:0};}
function dmgMult(){return(P.crit>0?1.5+U.crit*.25:1)*(P.rage>0?1.3:1);}
function nearestTarget(){const[mx,my]=moveVec();let best=null,bs=1e9;for(const e of E){if(e.dead||e.spawn>0)continue;let d=dist(P.x,P.y,e.x,e.y);let s=d;if(mx||my){const a=Math.atan2(e.y-P.y,e.x-P.x),b=Math.atan2(my,mx);s=d*(1+.9*(1-Math.cos(angDiff(a,b))));}if(e.boss)s*=.8;if(s<bs){bs=s;best=e;}}return best;}
function hurtPlayer(n,sx,sy,src){
 if(P.dead||scene!=="play"||window.__god)return false;
 if(P.dashT>0){if(P.perfCd<=0){perfect();}return false;}
 if(P.inv>0)return false;
 if(P.sh>0){P.sh--;P.inv=.8;ring(P.x,P.y-12,60,'#ffb04a',.45,8);burst(P.x,P.y-12,18,'#ffb04a',200,.5,4);ftxt(P.x,P.y-44,'¡ESCUDO!','#ffb04a',14,.9);SFX.parry();return false;}
 n=Math.round(n*(1-Math.min(.6,U.armor)));P.hp-=n;stats.hw=1;if(E.some(q=>q.aff==='ice'&&!q.dead&&Math.abs(q.x-sx)<1&&Math.abs(q.y-sy)<1)){P.chill=1.6;ftxt(P.x,P.y-58,'¡CONGELADO!','#9fe6ff',12,.9);tone(1800,.25,'sine',.06,-900);noise(.2,.08,6000);}stats.ps=0;style*=.35;P.inv=.7;combo=0;comboT=0;stats.hurt++;
 const a=Math.atan2(P.y-sy,P.x-sx);P.vx+=Math.cos(a)*260;P.vy+=Math.sin(a)*260;P.stun=.18;
 hitstop(.09);shk(10);flashRed=.45;vib(40);SFX.hurt();burst(P.x,P.y-12,14,'#ff4b3a',170,.5,3.5);ftxt(P.x,P.y-40,'-'+n,'#ff5a4a',16,1);
 if(P.hp<=0&&U.phoenix&&!P.revived){P.revived=1;P.hp=P.max*.6;P.inv=2;banner('¡FÉNIX!','renaces de tus cenizas',1.6);ring(P.x,P.y-12,180,'#ffb347',.7,10);burst(P.x,P.y-12,40,'#ffd34a',300,.8,5);SFX.roar();for(const q of E)if(!q.dead&&!q.boss&&dist(q.x,q.y,P.x,P.y)<150)dmgEnemy(q,60,{kx:(q.x-P.x)*5,ky:(q.y-P.y)*5});}
 if(P.hp<=0){P.hp=0;P.dead=true;SFX.boom();burst(P.x,P.y-12,50,'#5fd35f',260,1,5,200);hitstop(.3);tScale=.25;hintT=0;PR=[];setTimeout(()=>{if(scene!=='play'||!P.dead)return;scene='over';newRec=score>best;endRun();if(score>best){best=score;try{localStorage.setItem('dd_arena_best',best);}catch(_){}}},1400);}
 return true;}
function endRun(){clearRun();meta.kills=(meta.kills||0)+stats.kills;gemGain=Math.floor((Math.floor(score/220)+wave*3+stats.perfect+stats.parry)*(U.gemM||1));meta.gems+=gemGain;meta.runs++;meta.bestW=Math.max(meta.bestW,wave);saveMeta();}
function ringBlast(){if(!U.ringF)return;ring(P.x,P.y-8,140,'#ff7a2a',.5,8);burst(P.x,P.y-10,20,'#ff7a2a',240,.5,4);for(const e of E){if(e.dead||e.spawn>0)continue;if(dist(P.x,P.y,e.x,e.y)<145){dmgEnemy(e,80*U.fire,{noKb:1,fire:1});if(!e.fireRes)e.burnT=3*U.burn;}}}
function streak(){stats.ps=(stats.ps||0)+1;stats.pb=Math.max(stats.pb||0,stats.ps);if(stats.ps>=3&&stats.ps%3===0){P.furia=Math.min(100,P.furia+25);P.hp=Math.min(P.max,P.hp+8);banner('¡RACHA!','maestro del ritmo x'+stats.ps,1.2);ring(P.x,P.y-10,110,'#ffd34a',.6,8);SFX.pick();}else if(stats.ps>1)ftxt(P.x,P.y-70,'racha x'+stats.ps,'#ffd34a',13,1);}
function perfect(){streak();zoomK=Math.max(zoomK,.05);ringBlast();addStyle(18);P.perfCd=.5;tScale=.3;slowT=.7;P.crit=3.5;P.furia=Math.min(100,P.furia+22*U.furia);P.heat=Math.max(0,P.heat-35);stats.perfect++;
 ring(P.x,P.y-10,70,'#7fe3ff',.5,5);ftxt(P.x,P.y-52,'¡ESQUIVA PERFECTA!','#7fe3ff',14,1.2);SFX.parry();burst(P.x,P.y-10,16,'#9ff',200,.5,3);}
let slowT=0;
function parry(e){streak();zoomK=Math.max(zoomK,.035);ringBlast();addStyle(18);P.parryT=0;P.furia=Math.min(100,P.furia+20*U.furia);P.hp=Math.min(P.max,P.hp+3);stats.parry++;
 e.stun=e.boss?.9:1.6;e.state='move';e.st=0;e.kx=Math.cos(e.angP||0)*-160;e.ky=Math.sin(e.angP||0)*-160;e.cd=.8;
 hitstop(.14);shk(9);sparks((P.x+e.x)/2,(P.y+e.y)/2-14,22,'#fff3b0',R(0,TAU),3.2,420);ring(e.x,e.y-12,60,'#fff',.35,6);burst((P.x+e.x)/2,(P.y+e.y)/2-14,18,'#ffe9a0',230,.4,3);ftxt(e.x,e.y-48,'¡PARADA!','#ffe36a',15,1.1);SFX.parry();vib(18);P.crit=Math.max(P.crit,2.5);
 if(U.reflect){dmgEnemy(e,(e.boss?60:90)*U.tail,{noKb:1});e.stun=Math.max(e.stun,e.boss?1:2);}}
function boom(b){if(b.dead)return;b.dead=true;for(let i=0;i<2;i++)PK.push({x:b.x+R(-10,10),y:b.y,t:0,k:'coin',v:1,vy:-R(80,120)});ring(b.x,b.y-10,80,'#ff9a2a',.45,8);ring(b.x,b.y-10,50,'#fff',.3,5);burst(b.x,b.y-12,26,'#ff7a2a',260,.6,5,60);burst(b.x,b.y-12,10,'#ffd34a',320,.4,4);shk(14);hitstop(.07);SFX.boom();
 for(const e of E){if(e.dead||e.spawn>0)continue;const d=dist(b.x,b.y,e.x,e.y);if(d<82){const a=Math.atan2(e.y-b.y,e.x-b.x);dmgEnemy(e,(e.boss?40:62)*U.fire,{kx:Math.cos(a)*420,ky:Math.sin(a)*420,noKb:e.boss?1:0});if(!e.boss)e.stun=Math.max(e.stun,.9);if(!e.fireRes)e.burnT=Math.max(e.burnT,2.5);}}
 if(dist(b.x,b.y,P.x,P.y)<64&&!P.dead)hurtPlayer(12,b.x,b.y);
 for(const o of BR)if(!o.dead&&dist(o.x,o.y,b.x,b.y)<90)o.fuse=.18;ftxt(b.x,b.y-30,'¡BOOM!','#ffb347',14,.8);}
// ---------- tail / fire / dash / roar ----------
const TAIL=[{dmg:20,reach:58,arc:1.7,kb:230,dur:.2,hs:.05},{dmg:24,reach:62,arc:1.9,kb:260,dur:.2,hs:.06},{dmg:40,reach:74,arc:TAU,kb:420,dur:.3,hs:.12,gb:1}];
function doTail(){if(P.tailCd>0||P.over>0&&false)return;
 const tg=nearestTarget();if(tg&&dist(P.x,P.y,tg.x,tg.y)<230)P.aim=Math.atan2(tg.y-P.y,tg.x-P.x);else{const[mx,my]=moveVec();if(mx||my)P.aim=Math.atan2(my,mx);else P.aim=P.face>0?0:Math.PI;}
 if(Math.cos(P.aim)>.1)P.face=1;else if(Math.cos(P.aim)<-.1)P.face=-1;
 if(P.comboWin<=0)P.tailStep=0;const s=TAIL[P.tailStep],last=P.tailStep===2;
 P.tailT=s.dur;P.tailCd=(s.dur+(last?.28:.04))*(P.rage>0?.65:1);P.parryT=.2;P.comboWin=.55;P.vx+=Math.cos(P.aim)*(last?200:300);P.vy+=Math.sin(P.aim)*(last?200:300);
 SL.push({k:'slash',x:P.x,y:P.y-12,a:P.aim,r:s.reach,arc:s.arc,t:0,life:.22,step:P.tailStep});SFX.tail();
 let hit=0;for(const e of E){if(e.dead||e.spawn>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>s.reach+e.r)continue;if(s.arc<TAU&&Math.abs(angDiff(P.aim,Math.atan2(dy,dx)))>s.arc/2+.2&&d>e.r+14)continue;
  const dm=s.dmg*U.tail*dmgMult();if(dmgEnemy(e,dm,{kx:dx/d*s.kb,ky:dy/d*s.kb,gb:s.gb||(e.guarding&&P.tailStep>=1)?1:0,tail:1,src:[P.x,P.y]}))hit++;if(U.chain&&last)chainZap(e);}
 for(const b of BR){if(b.dead)continue;const dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d<s.reach+14&&(s.arc>=TAU||Math.abs(angDiff(P.aim,Math.atan2(dy,dx)))<s.arc/2+.3)){b.fuse=.05;hit++;}}
 for(const p of PR){if(p.fr||dist(P.x,P.y,p.x,p.y)>s.reach+10)continue;if(s.arc<TAU&&Math.abs(angDiff(P.aim,Math.atan2(p.y-P.y,p.x-P.x)))>s.arc/2)continue;p.fr=true;p.vx*=-1.5;p.vy*=-1.5;p.dmg*=3;p.life=2;SFX.parry();burst(p.x,p.y,8,'#ffe9a0',150,.3,2);}
 if(hit){hitstop(s.hs);shk(last?9:5);}
 if(last&&U.quake){ring(P.x,P.y-6,150,'#ffd34a',.5,8);shk(12);for(const e of E){if(e.dead||e.spawn>0)continue;const d=dist(P.x,P.y,e.x,e.y);if(d<150&&d>s.reach*.6){const a=Math.atan2(e.y-P.y,e.x-P.x);dmgEnemy(e,70*U.tail,{kx:Math.cos(a)*300,ky:Math.sin(a)*300});}}}
 P.tailStep=(P.tailStep+1)%3;if(last)P.comboWin=0;}
function chainZap(from){let n=0;for(const e of E){if(e===from||e.dead||n>=2+U.chain)continue;if(dist(from.x,from.y,e.x,e.y)<140){BM.push({k:'zap',x1:from.x,y1:from.y-14,x2:e.x,y2:e.y-14,t:0,life:.25});dmgEnemy(e,18*U.chain*U.tail,{noKb:1});n++;}}}
function doDash(){if(P.dashCd>0||P.dead)return;const[mx,my]=moveVec();let a;if(mx||my)a=Math.atan2(my,mx);else{const t=nearestTarget();a=t?Math.atan2(P.y-t.y,P.x-t.x):(P.face>0?0:Math.PI);}
 P.dd=[Math.cos(a),Math.sin(a)];P.dashT=.2;P.dashCd=1.15*U.dashCd;P.inv=Math.max(P.inv,.05);P.dashHit=[];if(Math.abs(P.dd[0])>.2)P.face=P.dd[0]>0?1:-1;SFX.dash();burst(P.x,P.y,8,'#bde',100,.3,3);}
function doRoar(){if(P.furia<100||P.dead)return;P.furia=0;P.roarT=.9;P.rage=7+3*(U.rageT||0);P.rageMax=P.rage;hitstop(.2);shk(22);flashWhite=.6;SFX.roar();vib([60,40,90]);ring(P.x,P.y-10,230,'#ffd34a',.7,10);ring(P.x,P.y-10,150,'#ff7a2a',.5,8);stats.roars++;
 for(const e of E){if(e.dead||e.spawn>0)continue;const d=dist(P.x,P.y,e.x,e.y);if(d<260){const a=Math.atan2(e.y-P.y,e.x-P.x);dmgEnemy(e,(e.boss?70:120)*U.fire,{kx:Math.cos(a)*520,ky:Math.sin(a)*520,roar:1,burn:1});e.stun=Math.max(e.stun,e.boss?1.2:2.2);}}
 for(const p of PR)if(!p.fr&&dist(P.x,P.y,p.x,p.y)<260){p.life=0;burst(p.x,p.y,5,'#fa6',100,.3,2);}
 for(let i=0;i<40;i++){const a=rnd()*TAU;part(P.x,P.y-10,Math.cos(a)*R(150,420),Math.sin(a)*R(150,420),R(.4,.9),R(3,7),rnd()<.5?'#ff9a2a':'#ffd34a');}}
function fireTick(dt){const mt=nearestTarget();if(mt&&dist(P.x,P.y,mt.x,mt.y)<260){let a=Math.atan2(mt.y-P.y,mt.x-P.x);P.aim=P.aim+angDiff(P.aim,a)*Math.min(1,dt*14);}else{const[mx,my]=moveVec();if(mx||my)P.aim=Math.atan2(my,mx)}
 if(Math.cos(P.aim)>.15)P.face=1;else if(Math.cos(P.aim)<-.15)P.face=-1;
 const mx=P.x+P.face*18*SZ*.9,my=P.y-13*SZ-4*SZ;
 const wd=U.wide?1:0;for(let i=0;i<3+wd*2;i++){const a=P.aim+R(-.26-wd*.3,.26+wd*.3),sp=R(190,300)*(1+wd*.4);part(mx,my,Math.cos(a)*sp,Math.sin(a)*sp-8,R(.22,.4),R(4,9)*(1+wd*.35),rnd()<.4?'#ffe27a':rnd()<.5?'#ff9a2a':'#ff5a1a',1);}
 P.heat+=34*dt/U.cool*(P.crit>0?.3:1)*(P.rage>0?0:1);P.fireTick-=dt;P.fireSfx-=dt;if(P.fireSfx<=0){SFX.fire();P.fireSfx=.09;}
 if(P.fireTick<=0){P.fireTick=.1;const reach=U.wide?195:135;for(const e of E){if(e.dead||e.spawn>0)continue;const dx=e.x-P.x,dy=e.y-14-(P.y-14),d=Math.hypot(dx,dy);if(d>reach+e.r)continue;if(Math.abs(angDiff(P.aim,Math.atan2(dy,dx)))>(U.wide?.75:.42)+e.r/d)continue;
   dmgEnemy(e,4.6*U.fire*dmgMult(),{fire:1,kx:Math.cos(P.aim)*20,ky:Math.sin(P.aim)*20,src:[P.x,P.y]});if(!e.fireRes)e.burnT=Math.max(e.burnT,2.5*U.burn);}
  for(const b of BR){if(b.dead)continue;const dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d<reach+10&&Math.abs(angDiff(P.aim,Math.atan2(dy,dx)))<.45&&b.fuse===undefined)b.fuse=.35;}
  for(const p of PR){if(!p.fr&&dist(P.x,P.y,p.x,p.y)<reach&&Math.abs(angDiff(P.aim,Math.atan2(p.y-P.y,p.x-P.x)))<.4){p.life=0;burst(p.x,p.y,5,'#fa6',90,.3,2);}}}
 if(P.heat>=100){P.heat=100;P.over=2.2;ftxt(P.x,P.y-50,'¡SOBRECALENTADO!','#ff7a5a',13,1.2);SFX.hurt();}}
// ---------- enemies ----------
const DEF={
 soldier:{hp:46,spd:70,r:12,reach:42,arc:1.9,wind:.55,rec:.75,dmg:10,cost:1,sc:100},
 shield:{hp:90,spd:54,r:13,reach:44,arc:1.7,wind:.72,rec:.95,dmg:14,cost:2,sc:180,guard:1},
 archer:{hp:30,spd:64,r:11,keep:200,wind:1.0,rec:.9,dmg:9,cost:1.6,sc:150},
 mage:{hp:42,spd:48,r:11,keep:225,wind:.9,rec:1.3,dmg:16,cost:2.4,sc:220},
 healer:{hp:40,spd:58,r:11,keep:210,wind:.8,rec:1,dmg:0,cost:2.2,sc:240},
 assassin:{hp:44,spd:80,r:11,reach:42,arc:1.7,wind:.5,rec:.85,dmg:15,cost:2.6,sc:280},
 lancer:{hp:58,spd:62,r:12,reach:116,arc:.5,wind:.8,rec:.95,dmg:13,cost:2,sc:200},
 knight:{hp:175,spd:66,r:14,reach:50,arc:2.0,wind:.5,rec:1.0,dmg:15,cost:3.6,sc:420},
 chest:{hp:70,spd:0,r:14,reach:0,wind:1,rec:1,dmg:0,cost:0,sc:200,name:'Cofre'},
 thief:{hp:40,spd:150,r:11,reach:0,wind:1,rec:1,dmg:0,cost:0,sc:500,name:'Saqueador'},
 ogre:{hp:170,spd:46,r:18,reach:60,wind:1.0,rec:1.6,dmg:26,cost:3.8,sc:380,name:'Ogro'},
 bomber:{hp:30,spd:112,r:11,reach:20,wind:.9,rec:1,dmg:24,cost:2.2,sc:160,name:'Bombardero'},
 berserk:{hp:78,spd:86,r:14,reach:30,wind:.75,rec:1.1,dmg:20,cost:2.8,sc:260},
 boss1:{hp:760,spd:46,r:25,reach:60,dmg:22,sc:2500,boss:1,name:'REY PALADÍN'},
 boss2:{hp:640,spd:50,r:21,dmg:18,sc:3000,boss:1,name:'ARCHIMAGO VAEL'},
 boss5:{hp:1500,spd:46,r:29,dmg:28,sc:12000,boss:1,name:'REY DRAGÓN INFERNAL'},
 boss4:{hp:900,spd:42,r:27,dmg:24,sc:5000,boss:1,name:'GÓLEM DE OBSIDIANA'},
 boss3:{hp:980,spd:60,r:28,dmg:26,sc:4000,boss:1,name:'TITÁN BERSERKER'}};
function mkEnemy(type,x,y,lv){const d=DEF[type],sc=d.boss?1+.05*(wave-1):1+.09*(wave-1);const mh=mut==='BLINDADOS'?1.35:1,ms=mut==='RÁPIDOS'?1.22:1;const e={type,d,x,y,hp:d.hp*sc*mh,max:d.hp*sc*mh,r:d.r,spd:d.spd*ms*(1+.012*(wave-1)),cmb:0,state:'move',st:0,cd:R(.4,1.4),face:-1,stun:0,kx:0,ky:0,flash:0,burnT:0,burnTick:0,t:rnd()*9,dead:false,cw:rnd()<.5?1:-1,boss:!!d.boss,fireRes:type==='boss4',dm:1+.04*(wave-1)+.06*Math.max(0,wave-10),ang:0,angP:0,guarding:!!d.guard,spawn:d.boss?1.7:.7,vuln:0,numAcc:0,numT:0,atk:'',phase:1,hover:0,attacks:0};return e;}
function spawnEnemy(type,x,y){if(x===undefined){const s=(rnd()*3)|0;if(s===0){x=AX0+14;y=R(AY0+10,AY1-30);}else if(s===1){x=AX1-14;y=R(AY0+10,AY1-30);}else{x=R(AX0+40,AX1-40);y=AY0+16;}}
 const e=mkEnemy(type,x,y);if(type==='thief')e.spd*=1+wave*.012;if(wave>=4&&!e.boss&&type!=='chest'&&type!=='thief'&&rnd()<Math.min(.34,.08+wave*.018)){const a=['rap','tank','boom','ice'][(rnd()*(wave>=7?4:3))|0];e.aff=a;if(a==='rap'){e.spd*=1.35;e.hp*=.9;e.max*=.9;}else if(a==='tank'){e.hp*=1.8;e.max*=1.8;e.d=Object.assign({},e.d,{sc:e.d.sc*2});}}E.push(e);ring(x,y-8,28,'#c58bff',.7,4);return e;}
function dmgEnemy(e,n,o={}){if(e.dead||e.spawn>0)return 0;if(e.boss&&U.bossD)n*=1+.25*U.bossD;
 if(e.guarding&&e.type==='shield'&&o.src&&!o.roar){const a=Math.atan2(o.src[1]-e.y,o.src[0]-e.x);if(Math.abs(angDiff(e.ang||0,a))<1.35){
   if(o.gb){e.guarding=false;e.stun=1.7;e.guardBreak=3.5;n*=1.8;ring(e.x,e.y-14,48,'#ffd34a',.4,5);ftxt(e.x,e.y-52,'¡GUARDIA ROTA!','#ffd34a',13,1);hitstop(.1);shk(8);SFX.big();}
   else{n*=o.fire?.08:.3;if(!o.fire&&(e.numT-=1)<0){e.numT=.15;burst(e.x+Math.cos(a)*14,e.y-14+Math.sin(a)*14,4,'#fff',120,.2,2);SFX.parry();}o.noKb=1;}}}
 if(e.fireRes&&o.fire){n*=.1;if(rnd()<.3)burst(e.x,e.y-20,2,'#999',80,.2,2);}if(e.vuln>0)n*=1.4;if(e.stun>0&&!o.fire)n*=1.15;
 e.hp-=n;if(!o.fire)e.flash=.08;stats.dmg+=n;
 if(!o.noKb&&o.kx!==undefined){const m=e.boss?.15:e.type==='shield'?.6:1;e.kx+=o.kx*m;e.ky+=o.ky*m;}
 if(o.fire){e.numAcc+=n;e.numT-=.1;if(e.numT<=0){e.numT=.45;ftxt(e.x+R(-8,8),e.y-38,Math.round(e.numAcc),'#ffb347',11,.6);e.numAcc=0;}if(rnd()<.25)part(e.x+R(-8,8),e.y-R(8,28),R(-20,20),R(-60,-20),.4,R(3,6),'#ff9a2a',1);}
 else{ftxt(e.x+R(-8,8),e.y-38,Math.round(n),P.crit>0?'#ffe36a':'#fff',P.crit>0?15:12,.7);burst(e.x,e.y-14,o.tail?6:4,'#ffd9a0',140,.3,2.5);if(o.src)sparks(e.x,e.y-14,o.tail?9:5,P.crit>0?'#ffe36a':'#fff',Math.atan2(e.y-o.src[1],e.x-o.src[0]));SFX.hit();}
 if(U.vamp&&!o.fire)P.hp=Math.min(P.max,P.hp+n*U.vamp*.1);else if(U.vamp&&o.fire)P.hp=Math.min(P.max,P.hp+n*U.vamp*.03);
 gainCombo(o.fire?.25:1);addStyle(o.fire?(P.fstreak>2?.02:.07):1.3);P.furia=Math.min(100,P.furia+(o.fire?.14:1.4)*U.furia*(e.boss?.7:1));
 if(e.hp<=0){killEnemy(e,o);return 2;}return 1;}
function gainCombo(n){combo+=n;comboT=2.8;if(combo>bestCombo)bestCombo=combo|0;const c=combo|0;const th=[[10,'¡BIEN!'],[25,'¡GENIAL!'],[45,'¡ÉPICO!'],[70,'¡INCREÍBLE!'],[100,'¡LEGENDARIO!']];for(const[k,t]of th){if(c>=k&&(P.lastRank||0)<k){P.lastRank=k;banner(t,'combo x'+k,1.1);SFX.pick();}}if(c<5)P.lastRank=0;if(c>=50&&Math.floor(c/50)>(P.c50||0)){P.c50=Math.floor(c/50);P.hp=Math.min(P.max,P.hp+10);ftxt(P.x,P.y-64,'+10 VIDA · COMBO','#6dff8a',14,1.2);}if(c<5)P.c50=0;}
function killEnemy(e,o){e.dead=true;if(!queue.length&&!E.some(q=>!q.dead&&q!==e)){slowT=1;tScale=.28;hitstop(.12);zoomK=Math.max(zoomK,.05);ftxt(e.x,e.y-70,'¡OLEADA LIMPIA!','#ffe36a',16,1.4);}if(e.type==='bomber'&&!e.selfBoom){ring(e.x,e.y-10,50,'#ffb04a',.3,5);burst(e.x,e.y-12,12,'#ff7a2a',200,.4,4);for(const q of E){if(q!==e&&!q.dead&&q.spawn<=0&&!q.boss&&dist(q.x,q.y,e.x,e.y)<55)dmgEnemy(q,34,{kx:0,ky:0,noKb:1});}}if(mut==='EXPLOSIVOS'&&!e.boss&&!e.selfBoom)addZone(e.x,e.y,52,.8,12*e.dm,null,{meteor:1});e.dieT=0;e.rv=(e.kx>=0?1:-1)*R(3,7);e.kx*=1.6;e.ky*=1.6;e.vz=-R(90,160);if(CP.length<14)CP.push(e);kills++;stats.kills++;if(U.thirst)P.furia=Math.min(100,P.furia+U.thirst*(e.boss?25:3));const m=(1+Math.floor(combo/10)*.25)*SMUL[rankIdx()];score+=Math.round(e.d.sc*m);addStyle(5);SFX.die();
 burst(e.x,e.y-14,e.boss?60:22,e.burnT>0?'#ff7a2a':'#ffd9a0',e.boss?330:210,.7,e.boss?6:4,120);ring(e.x,e.y-10,e.boss?120:46,'#fff',.35,5);
 hitstop(e.boss?.35:.07);shk(e.boss?26:7);if(e.boss){tScale=.2;slowT=1.2;flashWhite=.8;banner('¡JEFE DERROTADO!',e.d.name,2.4);meta.gems+=12;saveMeta();ftxt(e.x,e.y-90,'+12 ◆','#9fd8ff',18,1.8);queue.length=0;for(let i=0;i<9;i++)setTimeout(()=>{if(scene!=='play')return;const x=e.x+R(-40,40),y=e.y+R(-60,10);ring(x,y,R(40,80),i%2?'#ffd34a':'#ff7a2a',.4,6);burst(x,y,16,i%2?'#ffe9a0':'#ff6a2a',230,.6,5,60);shk(10+i);SFX.boom();},i*130);for(const q of E.slice())if(!q.dead&&q!==e){q.dead=true;kills++;score+=q.d.sc;burst(q.x,q.y-14,12,'#fff',200,.6,3);CP.length<14&&CP.push(Object.assign(q,{dieT:0,rv:R(-6,6),vz:-R(80,160)}));}}
 if(U.boom&&!e.boss){ring(e.x,e.y-10,92,'#ff7a2a',.4,6);burst(e.x,e.y-10,14,'#ff7a2a',200,.4,4);for(const q of E)if(!q.dead&&q!==e&&dist(e.x,e.y,q.x,q.y)<95)dmgEnemy(q,55*U.fire,{kx:(q.x-e.x)*4,ky:(q.y-e.y)*4,fire:0});}
 if(e.aff==='boom'){addZone(e.x,e.y,64,.75,16*e.dm,null,{meteor:1});ftxt(e.x,e.y-52,'¡CUIDADO!','#ff6a4a',12,.9);}
 if(e.aff&&rnd()<.35)PK.push({x:e.x,y:e.y,t:0,k:'gem',vy:-110});dropCoins(e);const dr=e.boss?4:(e.aff==='tank'?3:rnd()<.17?1:0);for(let i=0;i<dr;i++)PK.push({x:e.x+R(-16,16),y:e.y+R(-8,8),t:0,k:rnd()<.78?'heart':'ember',vy:-90});
 for(const z of ZN)if(z.owner===e)z.dead=true;}
