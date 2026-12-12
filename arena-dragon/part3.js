// ---------- hazards ----------
function addZone(x,y,r,delay,dmg,owner,o={}){ZN.push(Object.assign({x,y,r,t:0,delay,dmg,owner,dead:false},o));SFX.warn();}
function addBeam(x,y,a,len,w,delay,dur,dmg,owner){BM.push({k:'beam',x,y,a,len,w,t:0,delay,dur,dmg,owner,hit:false});SFX.warn();}
function shoot(x,y,a,sp,dmg,k='arrow',r=6,life=3){PR.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg,k,r,life,fr:false});}
function segDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=l?((px-x1)*dx+(py-y1)*dy)/l:0;t=clamp(t,0,1);return Math.hypot(px-(x1+dx*t),py-(y1+dy*t));}
function inCone(e,reach,arc){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy);return d<reach+P.r&&Math.abs(angDiff(e.ang,Math.atan2(dy,dx)))<arc/2+.1;}
function attackers(){let n=0;for(const e of E)if(!e.dead&&(e.state==='wind'||e.state==='charge')&&!e.boss&&(e.type==='soldier'||e.type==='shield'||e.type==='berserk'||e.type==='lancer'||e.type==='knight'||e.type==='assassin'))n++;return n;}
const maxAtk=()=>Math.min(5,2+Math.floor(wave/5));const windF=()=>Math.max(.72,1-.011*wave);
function moveE(e,dt,tx,ty,sp){const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy)||1;e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;}
function updEnemy(e,dt){
 e.t+=dt;e.flash-=dt;if(e.vuln>0)e.vuln-=dt;if(e.guardBreak>0){e.guardBreak-=dt;if(e.guardBreak<=0&&e.d.guard)e.guarding=true;}
 if(e.spawn>0){e.spawn-=dt;if(e.boss){if(rnd()<.6)part(e.x+R(-40,40),e.y-R(0,60),R(-20,20),R(-120,-40),.7,R(3,6),'#c58bff',1);if(e.spawn<=0){shk(26);hitstop(.15);ring(e.x,e.y-20,200,'#ff3a3a',.8,10);ring(e.x,e.y-20,120,'#fff',.5,6);SFX.roar();flashWhite=.35;}}return;}
 if(e.burnT>0){e.burnT-=dt;e.burnTick-=dt;if(e.burnTick<=0){e.burnTick=.3;const b=(e.boss?5:9)*U.burn;e.hp-=b;stats.dmg+=b;if(e.hp<=0){killEnemy(e,{});return;}}if(U.spread&&e.burnTick>.28){for(const o of E){if(o!==e&&!o.dead&&o.burnT<1&&!o.fireRes&&dist(e.x,e.y,o.x,o.y)<62)o.burnT=2;}}if(rnd()<.5)part(e.x+R(-8,8),e.y-R(4,26),R(-8,8),R(-50,-20),.4,R(2,4),rnd()<.5?'#ff7a2a':'#ffd34a',1);}
 e.x+=e.kx*dt;e.y+=e.ky*dt;const fr=Math.pow(.0009,dt);e.kx*=fr;e.ky*=fr;
 const wasX=e.x,wasY=e.y;e.x=clamp(e.x,AX0+e.r,AX1-e.r);e.y=clamp(e.y,e.boss?AY0+62:AY0+6,AY1);
 if((wasX!==e.x||wasY!==e.y)&&Math.hypot(e.kx,e.ky)>330&&!e.boss){e.stun=Math.max(e.stun,.9);dmgEnemy(e,18,{noKb:1});shk(5);burst(e.x,e.y-14,8,'#aaa',120,.3,3);ftxt(e.x,e.y-48,'¡CONTRA EL MURO!','#ffd34a',11,.9);}
 if(e.stun>0){e.stun-=dt;return;}
 const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,ap=Math.atan2(dy,dx);
 if(e.boss){bossAI(e,dt,d,ap);return;}
 if(e.state==='move'||e.state==='rec'){e.ang=ap;e.face=dx>=0?1:-1;}
 e.cd-=dt;
 switch(e.type){
 case'soldier':case'shield':case'knight':case'lancer':{
  if(e.state==='move'){const rng=e.d.reach-8;if(d>rng){let sp=e.spd;if(d>rng+60||attackers()>=maxAtk()===false)sp=e.spd;moveE(e,dt,P.x,P.y,sp*(attackers()>=maxAtk()&&d<120?.0:1));
    if(attackers()>=maxAtk()&&d<130){const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.7);if(d<95)moveE(e,dt,e.x-dx/d*40,e.y-dy/d*40,e.spd*.6);}}
   if(d<e.d.reach+10&&e.cd<=0&&attackers()<maxAtk()){e.state='wind';e.st=e.d.wind*(e.type==='shield'?1:Math.max(.55,1-wave*.015));e.ang=ap;SFX.warn();}}
  else if(e.state==='wind'){e.st-=dt;if(e.st>.18)e.ang=ap;e.face=Math.cos(e.ang)>=0?1:-1;if(e.st<=0){e.angP=e.ang;e.x+=Math.cos(e.ang)*10;e.y+=Math.sin(e.ang)*10;
    ring(e.x+Math.cos(e.ang)*22,e.y-14+Math.sin(e.ang)*22,22,'#fff',.15,2);
    const big=e.type==='knight'&&e.cmb===2;if(inCone(e,e.d.reach+(big?16:8),big?2.7:e.d.arc)){if(P.parryT>0&&!P.dashT){parry(e);e.cmb=0;e.stun=2.1;e.vuln=2.4;e.swing=.2;break;}else hurtPlayer(e.d.dmg*e.dm*(big?1.6:1),e.x,e.y);}e.swing=.2;if(e.type==='knight'&&e.cmb<2){e.cmb++;e.state='wind';e.st=e.cmb===2?.6:.36;e.ang=ap;SFX.warn();}else{e.cmb=0;e.state='rec';e.st=e.d.rec;e.cd=R(.5,1.1);}}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'assassin':{
  if(e.state==='move'){const pa=ap+Math.PI/2*e.cw;if(d>170)moveE(e,dt,P.x,P.y,e.spd);else moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.8);
   if(e.cd<=0&&attackers()<maxAtk()){burst(e.x,e.y-14,10,'#7a6aa8',120,.4,3);e.x=clamp(P.x-P.face*46+R(-10,10),AX0+14,AX1-14);e.y=clamp(P.y+R(-26,26),AY0+10,AY1-2);burst(e.x,e.y-14,10,'#7a6aa8',120,.4,3);e.state='wind';e.st=e.d.wind*windF();e.ang=Math.atan2(P.y-e.y,P.x-e.x);SFX.warn();}}
  else if(e.state==='wind'){e.st-=dt;if(e.st>.15)e.ang=ap;e.face=Math.cos(e.ang)>=0?1:-1;if(e.st<=0){e.angP=e.ang;e.x+=Math.cos(e.ang)*14;e.y+=Math.sin(e.ang)*14;if(inCone(e,e.d.reach+6,e.d.arc)){if(P.parryT>0&&!P.dashT){parry(e);e.stun=2.4;e.vuln=2.4;}else hurtPlayer(e.d.dmg*e.dm,e.x,e.y);}e.swing=.2;e.state='rec';e.st=e.d.rec;e.cd=R(2.2,3.4);}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'healer':{
  if(e.state==='move'){if(d<150)moveE(e,dt,e.x-dx/d*100,e.y-dy/d*100,e.spd*1.4);else if(d>e.d.keep+30)moveE(e,dt,P.x,P.y,e.spd);else{const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.5);}
   if(e.cd<=0){let t=null,bh=.88;for(const o of E){if(o===e||o.dead||o.spawn>0)continue;const f=o.hp/o.max;if(f<bh&&dist(e.x,e.y,o.x,o.y)<340){bh=f;t=o;}}if(t){e.tgt=t;e.state='wind';e.st=e.d.wind*windF();SFX.warn();}else e.cd=.6;}}
  else if(e.state==='wind'){e.st-=dt;e.face=dx>=0?1:-1;if(e.tgt&&e.tgt.dead)e.tgt=null;if(e.st<=0){const t=e.tgt;if(t){t.hp=Math.min(t.max,t.hp+t.max*.25);BM.push({k:'zap',x1:e.x,y1:e.y-24,x2:t.x,y2:t.y-16,t:0,life:.35,col:'#7fff9f'});ftxt(t.x,t.y-48,'+'+Math.round(t.max*.25),'#6dff8a',12,.9);burst(t.x,t.y-14,10,'#6dff8a',100,.5,3);}e.state='rec';e.st=e.d.rec;e.cd=R(2.2,3.2);}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'chest':{e.state='move';e.x=e.cx||(e.cx=e.x);e.y=e.cy||(e.cy=e.y);break;}
 case'thief':{
  e.life=(e.life||0)+dt;if(e.life>9){e.dead=true;burst(e.x,e.y-12,14,'#8a7a6a',160,.5,4);ftxt(e.x,e.y-40,'¡ESCAPÓ!','#c9a05a',12,1);break;}
  if(d<170)moveE(e,dt,e.x-dx/d*100+Math.sin(e.t*4)*40,e.y-dy/d*100+Math.cos(e.t*3)*40,e.spd);else moveE(e,dt,e.x+Math.cos(e.t*1.3)*60,e.y+Math.sin(e.t*1.7)*60,e.spd*.5);
  if(rnd()<.15)part(e.x,e.y-6,R(-20,20),-30,.4,R(2,3),'#ffd34a',1);e.ct=(e.ct||0)+dt;if(e.ct>1.6){e.ct=0;PK.push({x:e.x,y:e.y,t:0,k:'coin',v:1,vy:-60});}
  break;}
 case'ogre':{
  if(e.state==='move'){moveE(e,dt,P.x,P.y,e.spd);if(d<100&&e.cd<=0&&e.spawn<=0){e.state='wind';e.st=e.d.wind*windF()+.3;e.face=dx>=0?1:-1;addZone(e.x,e.y,92,e.st,e.d.dmg*e.dm,e,{big:1});}}
  else if(e.state==='wind'){e.st-=dt;if(e.st<=0){e.state='rec';e.st=e.d.rec*(e.hp<e.max*.4?.6:1);e.vuln=e.st;e.cd=e.hp<e.max*.4?R(.6,1.1):R(1.4,2.4);shk(12);SFX.boom();burst(e.x,e.y-4,16,'#bbb',200,.5,4);if(wave>=15)for(let i=0;i<8;i++)shoot(e.x,e.y-10,i/8*TAU+.2,150,e.d.dmg*.4*e.dm,'orb',7);}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'bomber':{
  if(e.state==='move'){moveE(e,dt,P.x+Math.sin(e.t*3)*40,P.y+Math.cos(e.t*3)*30,e.spd);if(d<64&&e.spawn<=0){e.state='wind';e.st=e.d.wind*windF();SFX.warn();}}
  else if(e.state==='wind'){e.st-=dt;if(e.st<=0){const hit=dist(e.x,e.y,P.x,P.y)<74&&!P.dead;ring(e.x,e.y-10,76,'#ff9a2a',.4,8);ring(e.x,e.y-10,46,'#fff',.25,5);burst(e.x,e.y-12,22,'#ff7a2a',240,.5,5,60);shk(12);SFX.boom();
    if(hit){if(P.parryT>0&&!P.dashT)parry(e);else hurtPlayer(e.d.dmg*e.dm,e.x,e.y);}
    for(const q of E){if(q!==e&&!q.dead&&q.spawn<=0&&!q.boss&&dist(q.x,q.y,e.x,e.y)<70)dmgEnemy(q,30,{kx:0,ky:0,noKb:1});}
    e.hp=0;e.selfBoom=1;killEnemy(e,{kx:0,ky:0});}}
  break;}
 case'berserk':{
  if(e.hp<e.max*.5&&!e.enr){e.enr=1;e.spd*=1.3;ftxt(e.x,e.y-50,'¡FURIA!','#ff4a3a',12,.9);tone(140,.25,'sawtooth',.08,-40);}
  if(e.state==='move'){const want=e.cw>0?150:110;if(d>want)moveE(e,dt,P.x,P.y,e.spd);else{const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*50,e.y+Math.sin(pa)*50,e.spd*.8);}
   if(e.cd<=0&&d<260&&attackers()<maxAtk()){e.state='wind';e.st=e.d.wind*windF();e.ang=ap;SFX.warn();}}
  else if(e.state==='wind'){e.st-=dt;if(e.st>.2)e.ang=ap;e.face=Math.cos(e.ang)>=0?1:-1;if(e.st<=0){e.state='charge';e.st=.55;e.angP=e.ang;e.hit=false;}}
  else if(e.state==='charge'){e.st-=dt;e.x+=Math.cos(e.ang)*430*dt;e.y+=Math.sin(e.ang)*430*dt;if(rnd()<.6)part(e.x,e.y-2,R(-30,30),R(-30,10),.35,R(3,5),'#aaa',0);
   if(!e.hit&&dist(e.x,e.y,P.x,P.y)<e.r+P.r+6){e.hit=true;if(P.parryT>0&&!P.dashT){parry(e);e.stun=2.4;}else hurtPlayer(e.d.dmg*e.dm,e.x,e.y);}
   if(e.x<=AX0+e.r+2||e.x>=AX1-e.r-2||e.y<=AY0+8||e.y>=AY1-1){e.state='rec';e.st=1.4;e.stun=1.1;e.vuln=2;shk(8);burst(e.x,e.y-14,10,'#ccc',150,.4,3);ftxt(e.x,e.y-48,'¡ATURDIDO!','#ffd34a',12,.9);}
   if(e.st<=0){e.state='rec';e.st=e.d.rec;e.vuln=e.st;e.cd=R(1.2,2.2);}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'archer':{
  if(e.state==='move'){if(d<120)moveE(e,dt,e.x-dx/d*100,e.y-dy/d*100,e.spd*1.5);else if(d>e.d.keep+20)moveE(e,dt,P.x,P.y,e.spd);else{const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.6);}
   if(e.cd<=0&&d>90){e.state='wind';e.st=e.d.wind*windF();e.ang=ap;SFX.warn();}}
  else if(e.state==='wind'){e.st-=dt;if(e.st>.3)e.ang=ap;e.face=Math.cos(e.ang)>=0?1:-1;if(e.st<=0){for(const o of(wave>=12?[-.22,0,.22]:[0]))shoot(e.x+Math.cos(e.ang)*14,e.y-16+Math.sin(e.ang)*14,e.ang+o,270+wave*4,e.d.dmg*e.dm*(o?.7:1));e.state='rec';e.st=e.d.rec;e.cd=R(1.4,2.4);SFX.tail();}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}
 case'mage':{
  e.bc=(e.bc||0)-dt;if(wave>=6&&d<55&&e.bc<=0&&e.stun<=0){e.bc=4;burst(e.x,e.y-14,14,'#b78aff',160,.4,4);e.x=clamp(P.x+R(-1,1)*160,AX0+20,AX1-20);e.y=clamp(P.y+R(-1,1)*140,AY0+20,AY1-10);ring(e.x,e.y-14,30,'#b78aff',.3,4);tone(1200,.1,'sine',.05,-600);}
  if(e.state==='move'){if(d<150)moveE(e,dt,e.x-dx/d*100,e.y-dy/d*100,e.spd*1.4);else if(d>e.d.keep+30)moveE(e,dt,P.x,P.y,e.spd);else{const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.5);}
   if(e.cd<=0){e.state='wind';e.st=e.d.wind+.2;const n=wave>=8?3:1;for(let i=0;i<n;i++){const ox=i?R(-70,70):P.vx*.25,oy=i?R(-70,70):P.vy*.25;addZone(clamp(P.x+ox,AX0+10,AX1-10),clamp(P.y+oy,AY0+10,AY1-4),48,1.15,e.d.dmg*e.dm,e);}}}
  else if(e.state==='wind'){e.st-=dt;e.face=dx>=0?1:-1;if(e.st<=0){e.state='rec';e.st=e.d.rec;e.cd=R(2.2,3.2);}}
  else if(e.state==='rec'){e.st-=dt;if(e.st<=0)e.state='move';}
  break;}}
 // soft separation
 for(const o of E){if(o===e||o.dead||o.spawn>0)continue;const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy),m=e.r+o.r;if(od<m&&od>.01){const p=(m-od)*.5;e.x+=ox/od*p*Math.min(1,dt*8);e.y+=oy/od*p*Math.min(1,dt*8);}}
 if(e.swing>0)e.swing-=dt;}
// ---------- bosses ----------
function bossAI(e,dt,d,ap){
 const hpf=e.hp/e.max;e.phase=hpf<.55?2:1;e.cd-=dt;e.face=P.x>=e.x?1:-1;
 if(hpf<.3&&!e.ph3){e.ph3=true;{const ad={boss1:'knight',boss2:'mage',boss3:'berserk',boss4:'shield',boss5:'bomber'}[e.type];if(ad)for(let i=0;i<2;i++)setTimeout(()=>{if(scene==='play'&&!e.dead)spawnEnemy(ad,clamp(e.x+(i?-70:70),AX0+20,AX1-20),clamp(e.y+40,AY0+20,AY1-20));},600+i*300);}for(let i=0;i<4;i++)setTimeout(()=>tone(i%2?660:880,.14,'square',.07),i*160);e.spd*=1.2;banner('¡FURIA FINAL!','sin piedad',1.4);shk(22);ring(e.x,e.y-20,190,'#ffffff',.6,12);ring(e.x,e.y-20,120,'#ff2a2a',.8,10);SFX.roar();for(let i=0;i<16;i++)shoot(e.x,e.y-14,i/16*TAU,140,e.d.dmg*.4*e.dm,'orb',7);}
 if(e.phase===2&&!e.enr){e.enr=true;banner('¡FASE FINAL!',e.d.name,1.6);shk(18);ring(e.x,e.y-20,150,'#ff3a3a',.7,10);SFX.roar();e.stun=0;}
 const hold=e.state==='move';
 if(e.state==='move'){const want=e.type==='boss2'?210:70;e.ang=ap;
   if(e.type==='boss2'){e.hover=Math.sin(e.t*2)*5;if(d<want-30)moveE(e,dt,e.x-(P.x-e.x)/d*100,e.y-(P.y-e.y)/d*100,e.spd*1.2);else if(d>want+40)moveE(e,dt,P.x,P.y,e.spd);else{const pa=ap+Math.PI/2*e.cw;moveE(e,dt,e.x+Math.cos(pa)*40,e.y+Math.sin(pa)*40,e.spd*.6);}}
   else if(d>want)moveE(e,dt,P.x,P.y,e.spd*(e.phase===2?1.3:1));
   if(e.cd<=0){const o=e.type==='boss5'?(e.phase===2?['nova','meteors','quake','charge','roarwave','beam','summon']:['stomp','orbs','charge','beam','meteors']):e.type==='boss4'?(e.phase===2?['stomp','rocks','quake','beam','charge']:['stomp','charge','rocks','beam']):e.type==='boss1'?(e.phase===2?['slam','charge','summon','cross','nova']:['slam','charge','summon']):e.type==='boss2'?(e.phase===2?['orbs','meteors','beam','blink','orbs']:['orbs','meteors','beam','blink']):(e.phase===2?['stomp','charge','spin','roarwave','charge']:['stomp','charge','spin']);
     let a;do{a=o[(rnd()*o.length)|0];}while(a===e.atk&&o.length>1);e.atk=a;e.state='wind';e.attacks++;e.st=0;e.t2=0;e.ang=ap;beginBoss(e,ap);}}
 else if(e.state==='wind'){e.t2+=dt;runBoss(e,dt,ap,d);}
 else if(e.state==='charge'){e.st-=dt;e.x+=Math.cos(e.ang)*(e.type==='boss3'?560:500)*dt;e.y+=Math.sin(e.ang)*(e.type==='boss3'?560:500)*dt;if(rnd()<.8)part(e.x,e.y-2,R(-40,40),R(-30,10),.4,R(4,7),'#999',0);
   if(!e.hit&&dist(e.x,e.y,P.x,P.y)<e.r+P.r+4){e.hit=true;if(P.parryT>0&&!P.dashT){parry(e);e.state='rec';e.st=1.6;e.stun=1.4;e.vuln=2;return;}hurtPlayer(e.d.dmg*1.2*e.dm,e.x,e.y);}
   if(e.x<=AX0+e.r+2||e.x>=AX1-e.r-2||e.y<=AY0+8||e.y>=AY1-1||e.st<=0){const wall=e.st>0;e.state='rec';e.st=wall?1.8:1.1;e.vuln=e.st;if(wall){e.stun=1.2;shk(18);hitstop(.1);dmgEnemy(e,30,{noKb:1});ftxt(e.x,e.y-70,'¡CONTRA EL MURO!','#ffd34a',13,1);}e.cd=1.2;}}
 else if(e.state==='rec'){e.st-=dt;if(e.st<=0){e.state='move';e.cd=(e.phase===2?.8:1.5)+R(0,.6);}}}
function beginBoss(e,ap){const a=e.atk,p2=e.phase===2;
 if(a==='slam'){addZone(e.x,e.y,p2?125:105,1.05,e.d.dmg*e.dm,e,{big:1});e.dur=1.2;}
 else if(a==='stomp'){addZone(e.x,e.y,115,.95,e.d.dmg*e.dm,e,{big:1});e.dur=1.1;}
 else if(a==='charge'){e.dur=.85;}
 else if(a==='summon'){e.dur=1;}
 else if(a==='cross'){const b=R(0,TAU);for(let k=0;k<4;k++){addBeam(e.x,e.y-10,b+k*Math.PI/2,430,30,1.0,.45,e.d.dmg*e.dm,e);addBeam(e.x,e.y-10,b+Math.PI/4+k*Math.PI/2,430,30,2.0,.45,e.d.dmg*e.dm,e);}e.dur=2.9;}
 else if(a==='nova'){e.dur=1;}
 else if(a==='rocks'){const n=p2?7:5;for(let i=0;i<n;i++){const t=i===0?[P.x,P.y]:[clamp(P.x+R(-110,110),AX0+20,AX1-20),clamp(P.y+R(-100,100),AY0+10,AY1-6)];addZone(t[0],t[1],46,.95+i*.2,e.d.dmg*.8*e.dm,e,{rock:1});}e.dur=.95+n*.2+.3;}
 else if(a==='quake'){addZone(e.x,e.y,75,.9,e.d.dmg*e.dm,e,{big:1});addZone(e.x,e.y,140,1.35,e.d.dmg*e.dm,e,{inner:75,big:1});addZone(e.x,e.y,205,1.8,e.d.dmg*e.dm,e,{inner:140,big:1});e.dur=2.3;}
 else if(a==='spin'){e.dur=1.6;addZone(e.x,e.y,86,.8,e.d.dmg*e.dm,e,{});}
 else if(a==='roarwave'){e.dur=1.2;ring(e.x,e.y-20,200,'#ff4a2a',1,8);}
 else if(a==='orbs'){e.dur=2.2;}
 else if(a==='meteors'){const n=p2?9:6;for(let i=0;i<n;i++){const t=i===0?[P.x,P.y]:[clamp(P.x+R(-120,120),AX0+20,AX1-20),clamp(P.y+R(-110,110),AY0+10,AY1-6)];addZone(t[0],t[1],52,1.0+i*.22,e.d.dmg*e.dm,e,{meteor:1});}e.dur=1.0+n*.22+.3;}
 else if(a==='beam'){e.dur=2.0;e.ang=ap;}
 else if(a==='blink'){e.dur=1.5;burst(e.x,e.y-20,24,'#c58bff',200,.5,4);}}
function runBoss(e,dt,ap,d){const a=e.atk,t=e.t2,p2=e.phase===2;
 if(a==='slam'||a==='stomp'){if(e.type==='boss4'&&t>.95&&!e.did){e.did=1;for(let i=0;i<8;i++)shoot(e.x,e.y-14,i/8*TAU+.3,150,e.d.dmg*.45*e.dm,'orb',7);}if(t>1.0&&!e.did){e.did=1;shk(20);if(p2&&a==='slam'){for(let i=0;i<10;i++)shoot(e.x,e.y-14,i/10*TAU,170,e.d.dmg*.5*e.dm,'orb',7);}}}
 else if(a==='charge'){if(t<.8)e.ang=ap;if(t>=.8){e.state='charge';e.st=.7;e.hit=false;e.did=0;return;}}
 else if(a==='summon'){if(t>.9&&!e.did){e.did=1;const alive=E.filter(q=>!q.dead&&!q.boss).length;if(alive<6){for(let i=0;i<(p2?3:2);i++){spawnEnemy(i===2?'shield':'soldier',clamp(e.x+R(-70,70),AX0+20,AX1-20),clamp(e.y+R(20,70),AY0+20,AY1-4));}}ring(e.x,e.y-20,100,'#c58bff',.5,6);}}
 else if(a==='nova'){if(t>.7&&!e.did){e.did=1;const o=R(0,TAU);for(let i=0;i<16;i++)shoot(e.x,e.y-14,o+i/16*TAU,140,e.d.dmg*.5*e.dm,'orb',7);ring(e.x,e.y-14,80,'#ff7a2a',.4,6);}}
 else if(a==='spin'){if(t>.8){const k=Math.floor((t-.8)/.3);if(k!==e.spk&&k<4){e.spk=k;addZone(e.x,e.y,86+k*14,.01,e.d.dmg*.6*e.dm,e,{});shk(6);}}if(t>.8&&t<1.5){const sp=e.spd*1.6;moveE(e,dt,P.x,P.y,sp);}}
 else if(a==='roarwave'){if(t>.6&&!e.did){e.did=1;shk(20);for(let i=0;i<14;i++)shoot(e.x,e.y-14,i/14*TAU,150,e.d.dmg*.55*e.dm,'orb',7);P.vx+=(P.x-e.x)/d*200;P.vy+=(P.y-e.y)/d*200;}}
 else if(a==='orbs'){if(t<1.8){e.oc=(e.oc||0)-dt;if(e.oc<=0){e.oc=p2?.07:.11;const sp=t*(p2?5:3.6);shoot(e.x,e.y-20,sp,150,e.d.dmg*.5*e.dm,'orb',7);if(p2)shoot(e.x,e.y-20,sp+Math.PI,150,e.d.dmg*.5*e.dm,'orb',7);}}}
 else if(a==='beam'){if(t<1.0)e.ang=ap;if(t>=1.0&&!e.did){e.did=1;const n=p2?2:1;for(let i=0;i<n;i++)addBeam(e.x,e.y-20,e.ang+(n===2?(i?.4:-.4):0),520,36,.1,.5,e.d.dmg*1.3*e.dm,e);}}
 else if(a==='blink'){if(t>.5&&!e.did){e.did=1;burst(e.x,e.y-20,18,'#c58bff',180,.4,4);const an=R(0,TAU);e.x=clamp(P.x+Math.cos(an)*130,AX0+30,AX1-30);e.y=clamp(P.y+Math.sin(an)*100,AY0+20,AY1-6);burst(e.x,e.y-20,18,'#c58bff',180,.4,4);addZone(e.x,e.y,90,.8,e.d.dmg*e.dm,e,{});for(let i=0;i<(p2?8:5);i++)shoot(e.x,e.y-20,i/(p2?8:5)*TAU,135,e.d.dmg*.5*e.dm,'orb',7);}}
 if(t>=e.dur){e.state='rec';e.st=(a==='orbs'||a==='meteors'||a==='cross')?.9:1.1;e.vuln=a==='slam'||a==='stomp'||a==='spin'?e.st:0;e.did=0;e.spk=-1;e.oc=0;e.cd=1;}}
// ---------- zones, beams, projectiles ----------
function updHazards(dt){
 for(const z of ZN){z.t+=dt;if(z.t>=z.delay&&!z.done){z.done=true;const big=z.big;ring(z.x,z.y,z.r,z.meteor?'#ff7a2a':z.rock?'#b8a890':'#c58bff',.4,6);burst(z.x,z.y-6,big?26:16,z.meteor?'#ff9a2a':z.rock?'#b8a890':'#c58bff',z.r*3.2,.5,5);shk(big?14:8);SFX.boom();
   {const dz=dist(P.x,P.y,z.x,z.y);if(dz<z.r+P.r*.5&&dz>(z.inner||0)-P.r*.3)hurtPlayer(z.dmg,z.x,z.y);}}if(z.t>z.delay+.25)z.dead=true;}
 ZN=ZN.filter(z=>!z.dead);
 for(const b of BM){b.t+=dt;if(b.k==='zap'){continue;}const act=b.t>=b.delay&&b.t<b.delay+b.dur;
   if(act&&!b.hit){const x2=b.x+Math.cos(b.a)*b.len,y2=b.y+Math.sin(b.a)*b.len;if(segDist(P.x,P.y-8,b.x,b.y,x2,y2)<b.w/2+P.r*.6){b.hit=true;hurtPlayer(b.dmg,b.x,b.y);}if(!b.sh){b.sh=1;shk(7);SFX.boom();}}}
 BM=BM.filter(b=>b.k==='zap'?b.t<b.life:b.t<b.delay+b.dur);
 for(const p of PR){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.x<AX0-20||p.x>AX1+20||p.y<AY0-30||p.y>AY1+20)p.life=0;
  if(p.fr){for(const e of E){if(e.dead||e.spawn>0)continue;if(dist(p.x,p.y-10,e.x,e.y-12)<e.r+p.r){dmgEnemy(e,p.dmg*U.tail,{noKb:1});p.life=0;burst(p.x,p.y,8,'#ffe9a0',150,.3,3);break;}}}
  else if(p.life>0&&dist(p.x,p.y,P.x,P.y-10)<P.r+p.r){if(P.parryT>0&&p.k==='arrow'){p.fr=true;p.vx*=-1.4;p.vy*=-1.4;p.dmg*=3;p.life=2;SFX.parry();ftxt(P.x,P.y-50,'¡REBOTADA!','#ffe36a',12,.8);P.furia=Math.min(100,P.furia+8);}else{if(hurtPlayer(p.dmg,p.x-p.vx,p.y-p.vy))p.life=0;else if(P.dashT>0){}}}}
 PR=PR.filter(p=>p.life>0);}
// ---------- waves ----------
const BOSSL=['boss1','boss2','boss3','boss4','boss5'];function planWave(w){const q=[];if(gmode==='boss'){q.push(BOSSL[(w/5-1)%5|0]);return q;}const boss=w%5===0;let budget=4+w*2.1;const pool=[['soldier',0,1],['archer',2,1.6],['shield',3,2],['berserk',4,2.8],['bomber',6,2.2],['ogre',9,3.8],['mage',5,2.4],['knight',8,3.6],['lancer',6,2],['healer',7,2.2],['assassin',10,2.6]];
 if(boss){const b=BOSSL[(w/5-1)%5|0];q.push(b);budget*=.45;}
 const av=pool.filter(p=>w>=p[1]||p[1]===0);let guard=0;while(budget>0&&guard++<60){const p=av[(rnd()*av.length)|0];if(p[2]>budget+.5&&p[0]!=='soldier')continue;q.push(p[0]);budget-=p[2];}
 return q;}
function makeBarrels(){BR=[];if(wave<2)return;const n=Math.min(3,1+Math.floor(wave/3));for(let i=0;i<n;i++){let x,y,k=0;do{x=R(AX0+30,AX1-30);y=R(AY0+40,AY1-30);k++;}while((dist(x,y,P.x,P.y)<80||TR.some(t=>dist(t.x,t.y,x,y)<50))&&k<30);BR.push({x,y,bar:1,r:13});}}
function makeTraps(){TR=[];if(wave<3){makeBarrels();return;}const n=Math.min(4,1+Math.floor(wave/3));for(let i=0;i<n;i++){let x,y,ok;do{x=R(AX0+40,AX1-40);y=R(AY0+50,AY1-30);ok=dist(x,y,P.x,P.y)>90;}while(!ok);TR.push({x,y,r:22,ph:i*1.3,cd:0});}makeBarrels();}
function saveRun(){try{if(wave<2||P.dead)return;localStorage.setItem('dd_run',JSON.stringify({g:gold,rc:rerollC,w:wave,U,hp:P.hp,max:P.max,sc:score,st:stats,bc:bestCombo,k:kills,gm:gmode,won}));}catch(_){}}
function clearRun(){try{localStorage.removeItem('dd_run');}catch(_){}}
function getRun(){try{const r=JSON.parse(localStorage.getItem('dd_run')||'null');return r&&r.w>1?r:null;}catch(_){return null;}}
function loadRun(){const r=getRun();if(!r){startGame();return;}gmode=r.gm;startGame();U=Object.assign(newU(),r.U);P.max=r.max;P.hp=Math.min(r.max,r.hp);wave=r.w;score=r.sc;stats=Object.assign(stats,r.st);bestCombo=r.bc;kills=r.k;gold=r.g||0;rerollC=r.rc||10;won=r.won;E=[];PR=[];ZN=[];BM=[];FR=[];hintT=0;startWave();}
function startWave(){interest();if(gmode==='wave'&&((wave>=4&&wave%5!==0&&rnd()<.25)||keyChest))setTimeout(()=>{if(scene==='play'&&!P.dead){keyChest=false;const c=spawnEnemy('chest',R(AX0+50,AX1-50),R(AY0+60,AY1-60));}},1500);if(gmode==='wave'&&wave>=3&&wave%5!==0&&rnd()<.3)setTimeout(()=>{if(scene==='play'&&!P.dead){spawnEnemy('thief',R(AX0+40,AX1-40),AY0+30);thiefLaugh();ftxt(W/2,AY0+60,'¡UN SAQUEADOR!','#ffd34a',14,1.4);}},R(4000,9000));saveRun();if(wave===26&&gmode==='wave')setTimeout(()=>banner('¡MODO INFINITO!','sobrevive todo lo que puedas',2),2200);stats.hw=0;P.sh=U.shield;const ti=Math.floor((wave-1)/5)%THEMES.length;if(ti!==themeIdx||(wave>1&&(wave-1)%5===0)){if(ti!==themeIdx)setTheme(ti);if(wave>1&&(wave-1)%5===0)setTimeout(()=>banner('ZONA: '+THEMES[ti].n,'¡nuevos peligros!',2.2),1900);}mut=(wave>=3&&wave%5!==0&&rnd()<.65)?['RÁPIDOS','BLINDADOS','METEOROS','OSCURIDAD','EXPLOSIVOS'][(rnd()*(wave>=8?5:4))|0]:'';makeTraps();mtT=3;queue=planWave(wave);waveClearT=0;P.hp=Math.min(P.max,P.hp+P.max*.12);const boss=wave%5===0;banner(boss?'¡JEFE!':'OLEADA '+wave,boss?DEF[queue[0]].name:(mut?'¡'+mut+'!':'prepárate...'),1.8);spawnT=1.2;}
let spawnT=0,mtT=3;
function updWaves(dt){if(scene!=='play')return;for(const e of E){if(e.dead||e.spawn>0)continue;if(e.state==='wind'||e.state==='charge'){const t=e.type;if(t==='soldier'||t==='knight')hint('par','Aviso en BLANCO: toca COLA = PARADA');else if(t==='archer')hint('arc','DASH atraviesa flechas · la COLA las rebota');else if(t==='shield')hint('shl','El escudo frena el fuego: rómpelo con COLA x3');else if(t==='berserk')hint('ber','¡DASH justo al embestir = ESQUIVA PERFECTA!');else if(t==='mage')hint('mag','Sal del círculo morado antes de que explote');}if(e.boss)hint('bos','Los jefes se aturden si chocan contra el muro');}if(mut==='METEOROS'&&!P.dead){mtT-=dt;if(mtT<=0){mtT=R(2.2,3.4);addZone(clamp(P.x+R(-90,90),AX0+14,AX1-14),clamp(P.y+R(-80,80),AY0+10,AY1-4),46,1.1,14,null,{meteor:1});}}spawnT-=dt;const alive=E.filter(e=>!e.dead&&e.type!=='chest').length,cap=Math.min(5+Math.floor(wave/2),12);
 if(queue.length&&spawnT<=0&&alive<cap&&!P.dead){const t=queue.shift();spawnEnemy(t);spawnT=t.startsWith('boss')?.1:Math.max(.5,1.4-wave*.04);}
 if(!queue.length&&!alive&&!P.dead){waveClearT+=dt;if(waveClearT>1.4){for(const q of E)if(q.type==='chest'&&!q.dead){q.dead=true;burst(q.x,q.y-10,10,'#8a6a3a',120,.4,3);}[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.18,'triangle',.08),i*90));if(P.hp<P.max*.6)PK.push({x:P.x+R(-30,30),y:P.y-20,t:0,k:'heart',vy:-90});if(stats.hw===0&&wave>1){const b=150*wave;score+=b;ftxt(P.x,P.y-60,'¡SIN DAÑO! +'+b,'#9fe8a8',16,1.6);meta.gems+=2;saveMeta();ftxt(P.x,P.y-82,'+2 ◆','#9fd8ff',14,1.6);}openCards();}}}
const UPG=[
 {n:'LLAMA VIVA',r:0,d:'+18% daño de fuego',i:'fire',f:()=>U.fire*=1.18},
 {n:'ENFRIAMIENTO',r:0,max:4,d:'El fuego aguanta 20% más antes de sobrecalentar',i:'snow',f:()=>U.cool*=1.2},
 {n:'COLA DE ACERO',r:0,d:'+18% daño de cola',i:'sword',f:()=>U.tail*=1.18},
 {n:'CORAZÓN DE DRAGÓN',r:0,d:'+20 vida máx y cura 30%',i:'heart',f:()=>{U.hp+=20;P.max+=20;P.hp=Math.min(P.max,P.hp+P.max*.3);}},
 {n:'ALAS VELOCES',r:0,max:4,d:'+8% velocidad',i:'wing',f:()=>U.spd*=1.08},
 {n:'BRASAS ETERNAS',r:0,d:'Quemadura +35% daño',i:'sun',f:()=>U.burn*=1.35},
 {n:'IMÁN',r:0,max:2,d:'Atraes corazones y botín desde el doble de lejos',i:'gem',f:()=>U.mag=(U.mag||1)+1},
 {n:'BOTÍN',r:1,max:2,d:'+30% gemas al terminar la partida',i:'crown',f:()=>U.gemM=(U.gemM||1)*1.3},
 {n:'DASH RÁPIDO',r:1,max:3,d:'Dash recarga 25% más rápido',i:'dash',f:()=>U.dashCd*=.75},
 {n:'SED DE SANGRE',r:1,max:3,d:'Robas vida con la cola',i:'drop',f:()=>U.vamp+=.4},
 {n:'FURIA INTERNA',r:1,max:3,d:'+40% furia ganada',i:'bolt',f:()=>U.furia*=1.4},
 {n:'CAZADOR DE JEFES',r:1,max:3,d:'+25% daño contra jefes',i:'crown',f:()=>U.bossD=(U.bossD||0)+1},
 {n:'RUGIDO ETERNO',r:1,max:3,d:'La furia dura 3s más',i:'horn',f:()=>U.rageT=(U.rageT||0)+1},
 {n:'ESCUDO DE BRASAS',r:1,max:3,d:'Absorbe 1 golpe por oleada',i:'shieldo',f:()=>U.shield++},
 {n:'SED DE MUERTE',r:1,max:3,d:'Cada muerte llena la furia',i:'drop',f:()=>U.thirst++},
 {n:'ESCAMAS DE ACERO',r:1,max:3,d:'-15% daño recibido',i:'shield',f:()=>U.armor+=.15},
 {n:'COLA ELÉCTRICA',r:1,max:3,d:'El golpe final lanza rayos',i:'bolt',f:()=>U.chain++},
 {n:'PIEL DE DRAGÓN',r:1,max:3,d:'Regeneras vida poco a poco',i:'plus',f:()=>U.regen+=.9},
 {n:'OJO CRÍTICO',r:1,max:3,d:'Esquiva/parada: crítico más fuerte',i:'target',f:()=>U.crit++},
 {n:'FÉNIX',r:2,max:1,d:'Al morir renaces una vez con 60% de vida',i:'sun',f:()=>U.phoenix=1},
 {n:'ALIENTO EXPLOSIVO',r:2,max:1,d:'Los enemigos estallan al morir y dañan a los cercanos',i:'burst',f:()=>U.boom=1},
 {n:'PARADA MORTAL',r:2,max:1,d:'Parar inflige daño enorme y aturde 2s',i:'star',f:()=>U.reflect=1},
 {n:'CONTAGIO',r:2,max:1,d:'Las llamas saltan entre enemigos · quemadura +40%',i:'fire',f:()=>{U.spread=1;U.burn*=1.4;}},
 {n:'DASH ARDIENTE',r:2,max:1,d:'El dash deja fuego y recarga 20% más rápido',i:'comet',f:()=>{U.dashFire=1;U.dashCd*=.8;}},
 {n:'GOLPE SÍSMICO',r:2,max:1,d:'El 3er golpe de cola lanza una onda de choque brutal',i:'quake',f:()=>U.quake=1},
 {n:'ANILLO DE LLAMAS',r:2,max:1,d:'Parar o esquivar desata una nova de fuego',i:'ring',f:()=>U.ringF=1},
 {n:'ALIENTO AMPLIO',r:2,max:1,d:'Fuego mucho más ancho y largo · +25% daño de fuego',i:'breath',f:()=>{U.wide=1;U.fire*=1.25;}}];
let won=false,winGems=0;function openCards(){if(wave===25&&gmode==='wave'&&!won){won=true;winGems=200+Math.floor(score/300);meta.gems+=winGems;saveMeta();scene='win';SFX.roar();return;}scene='pick';const pool=UPG.filter(c=>!c.max||((U.tk||{})[c.n]||0)<c.max);cards=[];const WG=[12,5,3];while(cards.length<3&&pool.length){let tot=0;for(const c of pool)tot+=WG[c.r];let k=rnd()*tot,ix=0;for(;ix<pool.length-1;ix++){k-=WG[pool[ix].r];if(k<0)break;}cards.push(pool.splice(ix,1)[0]);}SFX.pick();}
let bonusPick=false;
function chooseCard(i){const c0=cards[i];c0.f();U.tk=U.tk||{};U.tk[c0.n]=(U.tk[c0.n]||0)+1;SFX.pick();if(wave%5===0&&!bonusPick){bonusPick=true;openCards();return;}if(wave%5===0&&!shopDone){shopDone=true;openShop();return;}nextWave();}
