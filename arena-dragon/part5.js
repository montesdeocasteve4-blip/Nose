// ---------- vector icons (no emoji) ----------
function icoPath(pts){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();}
function drawIcon(k,x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s/20,s/20);ctx.lineJoin='round';ctx.lineCap='round';const ol='#140d0c';
 const F=(c)=>{ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=ol;ctx.lineWidth=2.6;ctx.stroke();};
 switch(k){
 case'fire':ctx.beginPath();ctx.moveTo(0,18);ctx.bezierCurveTo(-14,16,-15,2,-8,-6);ctx.bezierCurveTo(-6,0,-3,2,-2,2);ctx.bezierCurveTo(-4,-8,2,-14,4,-19);ctx.bezierCurveTo(8,-10,15,-4,12,8);ctx.bezierCurveTo(10,15,5,18,0,18);F('#ff7a2a');ctx.beginPath();ctx.moveTo(0,16);ctx.bezierCurveTo(-6,14,-7,7,-3,2);ctx.bezierCurveTo(-1,6,2,5,3,0);ctx.bezierCurveTo(7,6,6,14,0,16);ctx.fillStyle='#ffe36a';ctx.fill();break;
 case'snow':ctx.strokeStyle=ol;ctx.lineWidth=7;for(let i=0;i<3;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(0,17);ctx.stroke();}ctx.strokeStyle='#9fe6ff';ctx.lineWidth=3.4;for(let i=0;i<3;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(0,17);ctx.moveTo(-5,-12);ctx.lineTo(0,-8);ctx.lineTo(5,-12);ctx.moveTo(-5,12);ctx.lineTo(0,8);ctx.lineTo(5,12);ctx.stroke();}break;
 case'sword':ctx.rotate(-.78);icoPath([[-3,-19],[3,-19],[3,6],[-3,6]]);F('#d8dde6');icoPath([[-9,6],[9,6],[9,10],[-9,10]]);F('#d9b33c');icoPath([[-2.5,10],[2.5,10],[2.5,18],[-2.5,18]]);F('#7a4a2a');break;
 case'heart':ctx.beginPath();ctx.moveTo(0,16);ctx.bezierCurveTo(-22,2,-14,-18,0,-7);ctx.bezierCurveTo(14,-18,22,2,0,16);F('#ff4a6a');ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-7,-5,3,2,-.6,0,TAU);ctx.fill();break;
 case'wing':ctx.beginPath();ctx.moveTo(-16,10);ctx.quadraticCurveTo(-6,-18,18,-14);ctx.lineTo(10,-6);ctx.lineTo(14,0);ctx.lineTo(4,2);ctx.lineTo(6,9);ctx.closePath();F('#7bd65a');break;
 case'dash':for(const o of[-8,4]){icoPath([[o-6,-14],[o+4,0],[o-6,14],[o,14],[o+10,0],[o,-14]]);F('#5ac8ff');}break;
 case'sun':ctx.fillStyle=ol;for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);icoPath([[-4,-11],[0,-20],[4,-11]]);F('#ffb347');}ctx.beginPath();ctx.arc(0,0,10,0,TAU);F('#ffd34a');break;
 case'drop':ctx.beginPath();ctx.moveTo(0,-18);ctx.bezierCurveTo(6,-8,13,0,13,6);ctx.arc(0,6,13,0,Math.PI);ctx.bezierCurveTo(-13,0,-6,-8,0,-18);F('#d02a3a');ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-5,6,2.5,4,0,0,TAU);ctx.fill();break;
 case'bolt':icoPath([[4,-19],[-11,3],[-1,3],[-5,19],[11,-4],[1,-4]]);F('#ffe36a');break;
 case'crown':icoPath([[-16,12],[-17,-8],[-8,0],[0,-14],[8,0],[17,-8],[16,12]]);F('#ffd34a');ctx.fillStyle='#e8573c';ctx.beginPath();ctx.arc(0,4,3,0,TAU);ctx.fill();break;
 case'horn':icoPath([[-15,-5],[-6,-5],[10,-15],[10,15],[-6,5],[-15,5]]);F('#ffb347');ctx.strokeStyle='#ffe9b0';ctx.lineWidth=2.6;for(const r of[5,10]){ctx.beginPath();ctx.arc(10,0,r+4,-.8,.8);ctx.stroke();}break;
 case'shield':ctx.beginPath();ctx.moveTo(0,-18);ctx.lineTo(15,-12);ctx.quadraticCurveTo(15,8,0,18);ctx.quadraticCurveTo(-15,8,-15,-12);ctx.closePath();F(col||'#8aa0b8');ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(0,13);ctx.quadraticCurveTo(-10,6,-10,-9);ctx.closePath();ctx.fill();break;
 case'burst':{const p=[];for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?8:19;p.push([Math.cos(a)*r,Math.sin(a)*r]);}icoPath(p);F('#ff7a2a');ctx.beginPath();ctx.arc(0,0,6,0,TAU);ctx.fillStyle='#ffe36a';ctx.fill();break;}
 case'star':{const p=[];for(let i=0;i<8;i++){const a=i/8*TAU-Math.PI/2,r=i%2?6:19;p.push([Math.cos(a)*r,Math.sin(a)*r]);}icoPath(p);F('#ffe9b0');break;}
 case'comet':ctx.fillStyle='rgba(255,140,40,.8)';icoPath([[-18,14],[2,-6],[8,0]]);ctx.fill();ctx.beginPath();ctx.arc(6,-6,8,0,TAU);F('#ffb347');break;
 case'quake':icoPath([[-18,10],[-8,-2],[-3,6],[4,-12],[10,2],[18,-6],[18,14],[-18,14]]);F('#a86a3a');ctx.strokeStyle=ol;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-2,14);ctx.lineTo(1,6);ctx.lineTo(-2,0);ctx.stroke();break;
 case'ring':ctx.strokeStyle=ol;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,13,0,TAU);ctx.stroke();ctx.strokeStyle='#ff7a2a';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#ffe36a';for(let i=0;i<6;i++){const a=i/6*TAU;ctx.beginPath();ctx.arc(Math.cos(a)*13,Math.sin(a)*13,2,0,TAU);ctx.fill();}break;
 case'breath':ctx.scale(-1,1);ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(16,-14);ctx.quadraticCurveTo(22,0,16,14);ctx.closePath();F('#ff7a2a');ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(12,-7);ctx.quadraticCurveTo(15,0,12,7);ctx.closePath();ctx.fillStyle='#ffe36a';ctx.fill();break;
 case'plus':icoPath([[-5,-17],[5,-17],[5,-5],[17,-5],[17,5],[5,5],[5,17],[-5,17],[-5,5],[-17,5],[-17,-5],[-5,-5]]);F('#6dff8a');break;
 case'target':for(const[r,c]of[[17,'#ff5a4a'],[11,'#fff'],[5,'#ff5a4a']]){ctx.beginPath();ctx.arc(0,0,r,0,TAU);F(c);}break;
 case'coin':ctx.beginPath();ctx.arc(0,0,16,0,TAU);F('#ffc23a');ctx.strokeStyle='#c8861a';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,10,0,TAU);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-6,-7,3,2,-.6,0,TAU);ctx.fill();break;
 case'gem':icoPath([[0,-18],[14,-4],[0,18],[-14,-4]]);F('#5ac8ff');ctx.fillStyle='rgba(255,255,255,.6)';icoPath([[0,-14],[6,-4],[0,-4]]);ctx.fill();break;
 case'skull':ctx.beginPath();ctx.arc(0,-3,14,Math.PI*.85,Math.PI*.15);ctx.lineTo(8,14);ctx.lineTo(-8,14);ctx.closePath();F('#e8e0d0');ctx.fillStyle=ol;ctx.beginPath();ctx.arc(-5.5,-2,4,0,TAU);ctx.arc(5.5,-2,4,0,TAU);ctx.fill();break;
 case'tri':icoPath([[-8,-12],[12,0],[-8,12]]);F(col||'#9fd8ff');break;
 }ctx.restore();}
const GLYPH={'◆':'gem','☠':'skull','▸':'tri'};
// ---------- enemy art (estilo Drago Dungeons: contorno grueso, formas chunky) ----------
function limb(x1,y1,x2,y2,w,col){ctx.strokeStyle='#140d0c';ctx.lineWidth=w+3;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function blob(x,y,rx,ry,col,rot=0){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,TAU);ctx.fill();outline(2);ctx.stroke();}
function box(x,y,w,h,col,rd=3){ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,w,h,rd);ctx.fill();outline(2);ctx.stroke();}
function weapon(type,ang,sc){ctx.save();ctx.rotate(ang);ctx.scale(sc,sc);
 if(type==='sword'){box(-1.8,-3,3.6,8,'#6b3b1c',1);box(-5,-5,10,3,'#c9a24a',1);ctx.fillStyle='#e8eef5';ctx.beginPath();ctx.moveTo(-2.4,-5);ctx.lineTo(0,-24);ctx.lineTo(2.4,-5);ctx.closePath();ctx.fill();outline(1.8);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(-.5,-20,1,13);}
 else if(type==='axe'){box(-1.5,-24,3,30,'#6b3b1c',1);ctx.fillStyle='#b8c0cc';ctx.beginPath();ctx.moveTo(1,-24);ctx.quadraticCurveTo(15,-24,13,-10);ctx.lineTo(1,-12);ctx.closePath();ctx.fill();outline(2);ctx.stroke();ctx.beginPath();ctx.moveTo(-1,-24);ctx.quadraticCurveTo(-13,-24,-11,-12);ctx.lineTo(-1,-14);ctx.closePath();ctx.fill();ctx.stroke();}
 else if(type==='spear'){box(-1.4,-34,2.8,52,'#6b3b1c',1);ctx.fillStyle='#e8eef5';ctx.beginPath();ctx.moveTo(-3.4,-34);ctx.lineTo(0,-48);ctx.lineTo(3.4,-34);ctx.closePath();ctx.fill();outline(1.8);ctx.stroke();ctx.fillStyle='#c33';ctx.fillRect(-1.5,-33,3,5);}
 else if(type==='great'){box(-2.5,-3,5,12,'#6b3b1c',1);box(-8,-6,16,4,'#e0b84a',1);ctx.fillStyle='#f2f6ff';ctx.beginPath();ctx.moveTo(-4,-6);ctx.lineTo(0,-40);ctx.lineTo(4,-6);ctx.closePath();ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#bcd';ctx.fillRect(-.7,-34,1.4,26);}
 ctx.restore();}
function drawEnemy(e){
 const t=e.t,moving=e.state==='move'&&e.stun<=0,bob=moving?Math.abs(Math.sin(t*9))*2:Math.sin(t*3)*.8,wind=e.state==='wind',ch=e.state==='charge';
 if(e.spawn>0){if(e.boss){const k=1-e.spawn/1.7;ctx.save();ctx.globalAlpha=.25+.5*k;const gr=ctx.createLinearGradient(0,e.y-260,0,e.y);gr.addColorStop(0,'rgba(200,140,255,0)');gr.addColorStop(1,'rgba(200,140,255,.8)');ctx.fillStyle=gr;ctx.fillRect(e.x-30*k-6,e.y-260,60*k+12,260);ctx.globalAlpha=1;ctx.fillStyle='rgba(120,30,200,.5)';ctx.beginPath();ctx.ellipse(e.x,e.y,60*k,24*k,0,0,TAU);ctx.fill();ctx.restore();return;}ctx.save();ctx.globalAlpha=.5*(1-e.spawn/.7);ctx.fillStyle='#c58bff';ctx.beginPath();ctx.ellipse(e.x,e.y,18*(1-e.spawn/.7)+4,8,0,0,TAU);ctx.fill();ctx.restore();return;}
 const S=e.boss?(e.type==='boss1'?1.9:e.type==='boss2'?1.7:e.type==='boss4'?2.2:e.type==='boss5'?2.3:2.1):1;
 ctx.save();ctx.translate(e.x,e.y);shadow(0,0,e.r*1.05,e.r*.38);
 if(e.aff){const ac=e.aff==='rap'?'90,200,255':e.aff==='tank'?'255,210,70':e.aff==='ice'?'170,240,255':'255,80,60';ctx.strokeStyle=`rgba(${ac},${.6+.3*Math.sin(e.t*6)})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,0,e.r+5,(e.r+5)*.42,0,0,TAU);ctx.stroke();ctx.fillStyle=`rgba(${ac},.18)`;ctx.fill();}
 if(e.aff==='tank')ctx.scale(1.14,1.14);
 if(e.type==='boss2')ctx.translate(0,-16-(e.hover||0));
 if(e.vuln>0&&!e.stun){ctx.fillStyle='rgba(255,230,90,.25)';ctx.beginPath();ctx.arc(0,-16*S,e.r+8+Math.sin(t*18)*2,0,TAU);ctx.fill();}
 ctx.scale(e.face*S,S);if(e.stun>0)ctx.rotate(Math.sin(t*30)*.06);
 const fl=e.flash>0;const A=fl?'#fff':null;
 const swing=e.swing>0?(1-e.swing/.2):0;
 switch(e.type){
 case'assassin':{ctx.globalAlpha=wind?.55+.3*Math.sin(t*30):.95;}
 case'soldier':case'shield':case'knight':case'lancer':{
  const sh=e.type==='shield',kn=e.type==='knight',ln=e.type==='lancer',as=e.type==='assassin',arm=kn?'#4a1a24':ln?'#4f7a52':as?'#2c2a3e':sh?'#6f87a6':'#a24a3a',arm2=kn?'#7a2a36':ln?'#78a87a':as?'#4a4666':sh?'#8ea6c4':'#c46a54';if(kn)ctx.scale(1.18,1.18);
  limb(-4,-8,-4+Math.sin(t*9)*3*moving,0,5,A||'#3a2a22');limb(4,-8,4-Math.sin(t*9)*3*moving,0,5,A||'#3a2a22');
  ctx.translate(0,-bob);blob(0,-16,9,10,A||arm);box(-9,-12,18,4,A||'#4a3322',2);ctx.fillStyle=A||arm2;ctx.beginPath();ctx.ellipse(-3,-19,3,4,0,0,TAU);ctx.fill();
  blob(0,-29,7.5,7.5,A||'#c9ccd2');ctx.fillStyle='#111';ctx.fillRect(1,-31,7,2.4);ctx.fillStyle=wind?'#ff3b30':'#f3a;';ctx.fillStyle=A||(kn?'#ff3b3b':as?'#8a5ad0':sh?'#4a78d0':'#d33a2c');ctx.beginPath();ctx.moveTo(-2,-36);ctx.quadraticCurveTo(-8-Math.sin(t*6)*2,-42,-10,-34);ctx.quadraticCurveTo(-5,-37,-2,-36);ctx.fill();
  const wa=wind?-2.3-Math.sin(t*40)*.05:swing?lerp(-2.3,.9,swing):-.5;limb(5,-18,10,-14,4,A||arm2);ctx.save();ctx.translate(10,-14);if(ln){const th=wind?lerp(-.2,0,0):e.swing?lerp(-.3,0,e.swing/.2):-.2;ctx.rotate(wind?0:th);ctx.rotate(Math.PI/2);weapon('spear',e.swing>0?0:wind?-.05:0,1);}else weapon('sword',wa,sh?.85:.95);ctx.restore();
  if(sh){const g=e.guarding;ctx.save();ctx.translate(g?10:6,-14);if(!g)ctx.rotate(.6);blob(0,0,9,12,A||'#3b5fa8');ctx.fillStyle='#d9b33c';ctx.beginPath();ctx.arc(0,0,3.4,0,TAU);ctx.fill();ctx.fillRect(-1,-9,2,18);ctx.restore();}
  break;}
 case'archer':{
  limb(-3,-8,-3+Math.sin(t*9)*3*moving,0,4,A||'#3a2a22');limb(3,-8,3-Math.sin(t*9)*3*moving,0,4,A||'#3a2a22');
  ctx.translate(0,-bob);blob(0,-15,8,9.5,A||'#3f8a4a');blob(0,-28,7,7,A||'#d9b48a');ctx.fillStyle=A||'#2b6a38';ctx.beginPath();ctx.moveTo(-9,-27);ctx.quadraticCurveTo(0,-42,9,-27);ctx.lineTo(7,-24);ctx.lineTo(-7,-24);ctx.closePath();ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#111';ctx.fillRect(3,-28,2,2.4);
  const pull=wind?1-e.st/e.d.wind:0;ctx.save();ctx.translate(9,-17);ctx.rotate(wind?e.ang*e.face-(e.face<0?Math.PI:0)*0:0);ctx.strokeStyle='#140d0c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,11,-1.3,1.3);ctx.stroke();ctx.strokeStyle='#8a5a2a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,11,-1.3,1.3);ctx.stroke();ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(Math.cos(1.3)*11,Math.sin(-1.3)*11);ctx.lineTo(-pull*8,0);ctx.lineTo(Math.cos(1.3)*11,Math.sin(1.3)*11);ctx.stroke();if(wind){ctx.fillStyle='#ddd';ctx.fillRect(-pull*8,-.8,16,1.6);}ctx.restore();
  break;}
 case'healer':{
  limb(-3,-8,-3,0,4,A||'#3a2a22');limb(3,-8,3,0,4,A||'#3a2a22');ctx.translate(0,-bob-2);
  ctx.fillStyle=A||'#f0f0e8';ctx.beginPath();ctx.moveTo(-9,-2);ctx.quadraticCurveTo(-11,-20,-5,-24);ctx.lineTo(5,-24);ctx.quadraticCurveTo(11,-20,9,-2);ctx.closePath();ctx.fill();outline(2);ctx.stroke();ctx.fillStyle=A||'#e0b84a';ctx.fillRect(-9,-12,18,3);ctx.fillRect(-1.5,-24,3,22);
  blob(0,-29,6.5,6.5,A||'#e0c29a');ctx.fillStyle=A||'#f0f0e8';ctx.beginPath();ctx.ellipse(0,-33,8,5,0,Math.PI,TAU);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#e0b84a';ctx.fillRect(-1,-40,2,7);ctx.fillRect(-3.5,-37.5,7,2);ctx.fillStyle='#111';ctx.fillRect(2,-30,2,2.2);
  limb(8,-12,11,-18,3.5,A||'#e0c29a');ctx.save();ctx.translate(11,-18);box(-1.3,-18,2.6,30,'#6b3b1c',1);const gl2=e.state==='wind'?1:.5;ctx.fillStyle=`rgba(110,255,150,${.5+.4*Math.sin(t*10)*gl2})`;ctx.beginPath();ctx.arc(0,-20,6+gl2*2,0,TAU);ctx.fill();ctx.fillStyle='#e8ffe8';ctx.beginPath();ctx.arc(0,-20,3,0,TAU);ctx.fill();ctx.restore();
  break;}
 case'mage':{
  limb(-3,-8,-3,0,4,A||'#3a2a22');limb(3,-8,3,0,4,A||'#3a2a22');ctx.translate(0,-bob-2);
  ctx.fillStyle=A||'#6a3fb0';ctx.beginPath();ctx.moveTo(-9,-2);ctx.quadraticCurveTo(-11,-20,-5,-24);ctx.lineTo(5,-24);ctx.quadraticCurveTo(11,-20,9,-2);ctx.closePath();ctx.fill();outline(2);ctx.stroke();
  blob(0,-29,6.5,6.5,A||'#e0c29a');ctx.fillStyle=A||'#4a2a8a';ctx.beginPath();ctx.moveTo(-10,-31);ctx.lineTo(0,-52);ctx.lineTo(10,-31);ctx.quadraticCurveTo(0,-34,-10,-31);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#ffe36a';ctx.beginPath();ctx.arc(0,-34,1.6,0,TAU);ctx.fill();ctx.fillStyle='#111';ctx.fillRect(2,-30,2,2.2);
  ctx.fillStyle=A||'#e8d8b8';ctx.beginPath();ctx.moveTo(-5,-23);ctx.lineTo(0,-19);ctx.lineTo(5,-23);ctx.lineTo(0,-14);ctx.closePath();ctx.fill();
  limb(8,-12,11,-18,3.5,A||'#e0c29a');ctx.save();ctx.translate(11,-18);box(-1.3,-22,2.6,34,'#6b3b1c',1);const gl=wind?1:.5;ctx.fillStyle=`rgba(190,120,255,${.5+.4*Math.sin(t*10)*gl})`;ctx.beginPath();ctx.arc(0,-24,6+gl*2,0,TAU);ctx.fill();ctx.fillStyle='#e8d0ff';ctx.beginPath();ctx.arc(0,-24,3.2,0,TAU);ctx.fill();ctx.restore();
  break;}
 case'chest':{
  const sh=e.flash>0?Math.sin(t*60)*1.5:0;ctx.translate(sh,0);box(-14,-18,28,18,A||'#8a5a2a',1);ctx.fillStyle=A||'#a8703a';ctx.beginPath();ctx.moveTo(-14,-18);ctx.quadraticCurveTo(0,-30,14,-18);ctx.closePath();ctx.fill();outline(2);ctx.stroke();
  ctx.fillStyle=A||'#d9b33c';ctx.fillRect(-15,-19,30,3);ctx.fillRect(-2,-22,4,12);ctx.fillStyle='#140d0c';ctx.fillRect(-1,-15,2,3);
  if(Math.sin(t*3)>.7){ctx.fillStyle='rgba(255,240,160,.9)';ctx.fillRect(8,-26,2,6);ctx.fillRect(6,-24,6,2);}
  break;}
 case'thief':{
  limb(-3,-6,-4+Math.sin(t*18)*4*moving,0,4,A||'#3a2a22');limb(3,-6,4-Math.sin(t*18)*4*moving,0,4,A||'#3a2a22');ctx.translate(0,-bob);
  blob(-9,-16,8,9,A||'#b08a50');ctx.fillStyle='#ffd34a';ctx.fillRect(-11,-26,4,3);
  blob(0,-14,8,8,A||'#4a3a5a');blob(0,-26,7,7,A||'#7ab04a');ctx.fillStyle=A||'#2a1a2a';ctx.beginPath();ctx.ellipse(0,-29,8,4,0,Math.PI,TAU);ctx.fill();ctx.fillRect(-8,-30,16,3);
  ctx.fillStyle='#111';ctx.fillRect(2,-27,3,2.2);ctx.fillStyle='#ffd34a';ctx.fillRect(-1,-23,4,1.5);
  break;}
 case'ogre':{
  limb(-6,-8,-7+Math.sin(t*7)*3*moving,0,8,A||'#4a3a2a');limb(6,-8,7-Math.sin(t*7)*3*moving,0,8,A||'#4a3a2a');ctx.translate(0,-bob);
  const up=wind?Math.min(1,(e.d.wind-e.st+.3)/.8):0;blob(0,-18,14,13,A||'#7a9a5a');ctx.fillStyle=A||'#5a3a22';ctx.fillRect(-13,-12,26,5);ctx.fillStyle=A||'#8a6a3a';ctx.fillRect(-2,-12,4,5);
  blob(0,-33,9,8,A||'#8aaa6a');ctx.fillStyle=A||'#e8e0c0';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*3,-27);ctx.lineTo(s*5,-22);ctx.lineTo(s*1,-26);ctx.fill();}
  ctx.fillStyle=wind?'#ff3b30':'#111';ctx.fillRect(1,-36,3,2.6);ctx.fillRect(-4,-36,3,2.6);
  limb(-12,-20,-15,-8,6,A||'#7a9a5a');limb(11,-22,13,-28-up*14,6,A||'#7a9a5a');ctx.save();ctx.translate(13,-28-up*14);ctx.rotate(wind?-.4-up*1.6:.5);box(-3,-38,6,44,'#6b3b1c',1);blob(0,-40,8,8,A||'#8a8f99');ctx.restore();
  break;}
 case'bomber':{
  limb(-4,-6,-5+Math.sin(t*16)*4*moving,0,5,A||'#3a2a22');limb(4,-6,5-Math.sin(t*16)*4*moving,0,5,A||'#3a2a22');ctx.translate(0,-bob);
  const fz=wind?1:0,pu=1+(fz?.12*Math.sin(t*40):0);blob(0,-16,10*pu,10*pu,fz&&Math.sin(t*30)>0?'#fff':(A||'#4a3a46'));ctx.fillStyle=A||'#d94a2a';ctx.fillRect(-9,-14,18,3);
  blob(0,-30,7,7,A||'#7ab04a');ctx.fillStyle=fz?'#ff3b30':'#111';ctx.fillRect(2,-32,3,2.4);ctx.fillStyle='#111';ctx.beginPath();ctx.moveTo(-6,-34);ctx.lineTo(-9,-42);ctx.lineTo(-2,-36);ctx.fill();ctx.beginPath();ctx.moveTo(6,-34);ctx.lineTo(9,-42);ctx.lineTo(2,-36);ctx.fill();
  ctx.strokeStyle='#d9b05a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-26);ctx.quadraticCurveTo(-4,-34,-1,-38);ctx.stroke();ctx.fillStyle=`rgba(255,${160+Math.sin(t*30)*60|0},40,1)`;ctx.beginPath();ctx.arc(-1,-39,2.5+fz*1.5,0,TAU);ctx.fill();
  break;}
 case'berserk':{
  limb(-4,-8,-4+Math.sin(t*11)*4*moving,0,6,A||'#3a2a22');limb(4,-8,4-Math.sin(t*11)*4*moving,0,6,A||'#3a2a22');
  ctx.translate(0,-bob);blob(0,-16,11,11,A||'#c98a62');ctx.fillStyle=A||'#7a4a2a';ctx.beginPath();ctx.moveTo(-11,-8);ctx.lineTo(11,-8);ctx.lineTo(8,-3);ctx.lineTo(-8,-3);ctx.fill();blob(0,-30,8,8,A||'#d9a07a');ctx.fillStyle=A||'#c0432b';ctx.beginPath();ctx.moveTo(-8,-26);ctx.quadraticCurveTo(0,-14,8,-26);ctx.lineTo(8,-22);ctx.lineTo(-8,-22);ctx.fill();
  ctx.fillStyle=A||'#8a8f99';ctx.beginPath();ctx.ellipse(0,-35,8.5,5,0,Math.PI,TAU);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#eee';ctx.beginPath();ctx.moveTo(-8,-35);ctx.lineTo(-13,-44);ctx.lineTo(-5,-38);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(8,-35);ctx.lineTo(13,-44);ctx.lineTo(5,-38);ctx.fill();ctx.stroke();
  ctx.fillStyle=wind||ch?'#ff3b30':'#111';ctx.fillRect(2,-31,3,2.4);
  const wa=wind?-2.6+Math.sin(t*50)*.08:ch?1.2:-.6;limb(6,-18,11,-14,5,A||'#c98a62');ctx.save();ctx.translate(11,-14);weapon('axe',wa,1.1);ctx.restore();
  break;}
 case'boss1':{
  limb(-5,-8,-5,0,6,A||'#3a2a22');limb(5,-8,5,0,6,A||'#3a2a22');ctx.translate(0,-bob*.6);
  ctx.fillStyle=A||'#7a1c24';ctx.beginPath();ctx.moveTo(-9,-22);ctx.lineTo(-18-Math.sin(t*4)*2,2);ctx.lineTo(14,2);ctx.lineTo(9,-22);ctx.fill();outline(2);ctx.stroke();
  blob(0,-16,11,11,A||'#e0b84a');box(-8,-16,16,4,A||'#b98a28',2);ctx.fillStyle=A||'#fff3c0';ctx.beginPath();ctx.arc(0,-19,3,0,TAU);ctx.fill();blob(-11,-23,5.5,4,A||'#f1d070');blob(11,-23,5.5,4,A||'#f1d070');
  blob(0,-31,8,8.5,A||'#d8dde6');ctx.fillStyle='#111';ctx.fillRect(1,-33,8,2.6);ctx.fillStyle=A||'#ffd34a';ctx.beginPath();ctx.moveTo(-7,-37);ctx.lineTo(-7,-45);ctx.lineTo(-3,-40);ctx.lineTo(0,-47);ctx.lineTo(3,-40);ctx.lineTo(7,-45);ctx.lineTo(7,-37);ctx.closePath();ctx.fill();outline(2);ctx.stroke();
  const raise=e.state==='wind'&&(e.atk==='slam'||e.atk==='cross');const wa=raise?-2.9:e.swing?1:-.7;limb(8,-18,13,-14,5,A||'#e0b84a');ctx.save();ctx.translate(13,-14);weapon('great',raise?-3.1+Math.sin(t*30)*.04:-.5,1);ctx.restore();
  break;}
 case'boss2':{
  ctx.fillStyle=A||'#3a2a7a';ctx.beginPath();ctx.moveTo(-12,0);ctx.quadraticCurveTo(-16,-24,-6,-28);ctx.lineTo(6,-28);ctx.quadraticCurveTo(16,-24,12,0);ctx.quadraticCurveTo(0,6+Math.sin(t*5)*2,-12,0);ctx.fill();outline(2);ctx.stroke();
  ctx.fillStyle=A||'#7a4ad0';ctx.fillRect(-11,-14,22,3);blob(0,-34,7.5,7.5,A||'#e6cfae');ctx.fillStyle='#eee';ctx.beginPath();ctx.moveTo(1,-32);ctx.quadraticCurveTo(6,-22,0,-18);ctx.quadraticCurveTo(-3,-24,-4,-30);ctx.fill();
  ctx.fillStyle=A||'#2a1a66';ctx.beginPath();ctx.moveTo(-13,-37);ctx.lineTo(-2,-62);ctx.lineTo(13,-37);ctx.quadraticCurveTo(0,-41,-13,-37);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#ffe36a';ctx.beginPath();ctx.arc(0,-41,2,0,TAU);ctx.fill();ctx.fillStyle=e.phase===2?'#ff3b30':'#8ff';ctx.fillRect(1,-35,3,2.4);
  limb(10,-18,16,-24,4,A||'#e6cfae');ctx.save();ctx.translate(17,-24);box(-1.5,-24,3,46,'#6b3b1c',1);ctx.fillStyle=`rgba(200,120,255,${.55+.35*Math.sin(t*9)})`;ctx.beginPath();ctx.arc(0,-28,9,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-28,4,0,TAU);ctx.fill();ctx.restore();
  for(let i=0;i<3;i++){const a=t*2+i*TAU/3;ctx.fillStyle='#c58bff';ctx.beginPath();ctx.arc(Math.cos(a)*22,-20+Math.sin(a)*8,3,0,TAU);ctx.fill();}
  break;}
 case'boss5':{
  const gl=.6+.4*Math.sin(t*4)+(e.state==='wind'?.4:0),rd=A||'#8a1c1c',rd2=A||'#b52a22',dk=A||'#3a0c0c';
  const fl=Math.sin(t*5)*.25;ctx.save();ctx.fillStyle=A||'#4a0f12';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*8,-24);ctx.quadraticCurveTo(s*34,-48+fl*20,s*40,-20);ctx.lineTo(s*30,-26);ctx.lineTo(s*26,-12);ctx.lineTo(s*18,-20);ctx.lineTo(s*10,-8);ctx.closePath();ctx.fill();outline(2);ctx.stroke();}ctx.restore();
  limb(-7,-8,-7+Math.sin(t*6)*3*moving,0,8,dk);limb(7,-8,7-Math.sin(t*6)*3*moving,0,8,dk);ctx.translate(0,-bob*.6);
  ctx.fillStyle=dk;ctx.beginPath();ctx.moveTo(-10,-10);ctx.quadraticCurveTo(-26,-6+Math.sin(t*3)*3,-30,-14);ctx.quadraticCurveTo(-20,-2,-8,-4);ctx.fill();outline(2);ctx.stroke();
  blob(0,-17,13.5,13,rd);ctx.fillStyle=A||'#e0a050';ctx.beginPath();ctx.ellipse(1,-14,8,10,0,0,TAU);ctx.fill();
  blob(0,-34,10,9,rd2);ctx.fillStyle=A||'#e0a050';ctx.beginPath();ctx.ellipse(5,-31,6,4,0,0,TAU);ctx.fill();
  ctx.fillStyle=`rgba(255,${200+gl*40|0},60,1)`;ctx.fillRect(2,-37,4,3);ctx.fillRect(-5,-37,3,3);
  ctx.fillStyle=A||'#e8dcc0';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*7,-40);ctx.quadraticCurveTo(s*16,-50,s*14,-62);ctx.lineTo(s*7,-46);ctx.fill();outline(2);ctx.stroke();}
  ctx.fillStyle=`rgba(255,120,30,${.18+gl*.15})`;ctx.beginPath();ctx.arc(0,-20,24,0,TAU);ctx.fill();
  break;}
 case'boss4':{
  const gl=.55+.35*Math.sin(t*3)+(e.state==='wind'?.3:0),rk=A||'#4a4650',rk2=A||'#6a6670';
  blob(-7,-6,6,8,rk);blob(7,-6,6,8,rk);ctx.translate(0,-bob*.5);
  blob(0,-17,13,13,rk);ctx.fillStyle=rk2;ctx.beginPath();ctx.ellipse(-3,-21,6,5,0,0,TAU);ctx.fill();
  ctx.strokeStyle=`rgba(255,${110+gl*60|0},30,${gl})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,-22);ctx.lineTo(-2,-16);ctx.lineTo(-6,-10);ctx.moveTo(5,-24);ctx.lineTo(8,-17);ctx.lineTo(4,-12);ctx.moveTo(-1,-10);ctx.lineTo(2,-6);ctx.stroke();
  blob(-15,-16+Math.sin(t*2)*1.5,7,9,rk);blob(15,-16-Math.sin(t*2)*1.5,7,9,rk);
  blob(0,-33,8,7,rk2);ctx.fillStyle=`rgba(255,${120+gl*60|0},40,1)`;ctx.fillRect(1,-35,3.4,2.6);ctx.fillRect(-5,-35,3,2.6);ctx.fillStyle=A||'#5a5660';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*6,-39);ctx.lineTo(s*10,-48);ctx.lineTo(s*2,-40);ctx.fill();outline(2);ctx.stroke();}
  break;}
 case'boss3':{
  limb(-6,-8,-6+Math.sin(t*8)*4*moving,0,8,A||'#3a2a22');limb(6,-8,6-Math.sin(t*8)*4*moving,0,8,A||'#3a2a22');ctx.translate(0,-bob);
  blob(0,-17,13,12,A||'#b8794e');ctx.fillStyle=A||'#6a3a22';ctx.beginPath();ctx.moveTo(-13,-8);ctx.lineTo(13,-8);ctx.lineTo(10,-2);ctx.lineTo(-10,-2);ctx.fill();blob(-14,-22,6,5,A||'#b8794e');blob(14,-22,6,5,A||'#b8794e');
  blob(0,-33,9,9,A||'#c98a62');ctx.fillStyle=A||'#8a2a1a';ctx.beginPath();ctx.moveTo(-9,-28);ctx.quadraticCurveTo(0,-14,9,-28);ctx.lineTo(9,-23);ctx.lineTo(-9,-23);ctx.fill();
  ctx.fillStyle=A||'#8a8f99';ctx.beginPath();ctx.ellipse(0,-38,9.5,6,0,Math.PI,TAU);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#f0f0f0';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*9,-38);ctx.lineTo(s*16,-50);ctx.lineTo(s*6,-42);ctx.fill();ctx.stroke();}
  ctx.fillStyle=e.phase===2||e.state==='charge'?'#ff3b30':'#111';ctx.fillRect(2,-34,3.4,2.6);
  const wa=e.state==='wind'&&e.atk==='spin'?e.t2*18:e.state==='charge'?1.2:-.6;limb(8,-20,14,-14,7,A||'#b8794e');ctx.save();ctx.translate(14,-14);weapon('axe',wa,1.45);ctx.restore();
  break;}}
 if(e.burnT>0){ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,90,20,${.22+.08*Math.sin(t*20)})`;ctx.beginPath();ctx.ellipse(0,-16,11,17,0,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';}
 ctx.restore();
 if(e.dead)return;
 if(e.stun>0){ctx.save();ctx.translate(e.x,e.y-(e.boss?64*S/1.9:46));for(let i=0;i<3;i++){const a=e.t*7+i*TAU/3;ctx.fillStyle='#ffe36a';ctx.beginPath();ctx.arc(Math.cos(a)*11,Math.sin(a)*4,2.6,0,TAU);ctx.fill();}ctx.restore();}
 if(!e.boss&&e.hp<e.max){const w=24;if(e.aff){drawIcon(e.aff==='rap'?'dash':e.aff==='tank'?'shield':e.aff==='ice'?'snow':'burst',e.x,e.y-61,6,'#ffd34a');}ctx.fillStyle='#140d0c';ctx.fillRect(e.x-w/2-1,e.y-52,w+2,6);ctx.fillStyle='#4a1010';ctx.fillRect(e.x-w/2,e.y-51,w,4);ctx.fillStyle=e.burnT>0?'#ff8a2a':'#e04a3a';ctx.fillRect(e.x-w/2,e.y-51,w*Math.max(0,e.hp/e.max),4);}
}
function drawBarrel(b){const f=b.fuse!==undefined,sh=f?Math.sin(time*50)*1.2:0;ctx.save();ctx.translate(b.x+sh,b.y);shadow(0,0,14,5);
 ctx.fillStyle='#7a4a24';ctx.beginPath();ctx.roundRect(-11,-30,22,30,6);ctx.fill();outline(2);ctx.stroke();ctx.fillStyle='#9a6234';ctx.fillRect(-9,-28,5,26);ctx.fillStyle='#3a2a22';ctx.fillRect(-11,-24,22,3);ctx.fillRect(-11,-9,22,3);
 ctx.fillStyle=f&&Math.floor(time*20)%2?'#fff':'#c9302c';ctx.beginPath();ctx.arc(0,-16,5,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-2,-18,1.8,2.4);ctx.fillRect(1,-18,1.8,2.4);ctx.fillRect(-1.5,-14,3,1.6);
 ctx.strokeStyle='#d9b33c';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-30);ctx.quadraticCurveTo(4,-36,8,-33);ctx.stroke();ctx.fillStyle='#ffd34a';ctx.beginPath();ctx.arc(8,-33,2+Math.sin(time*14),0,TAU);ctx.fill();ctx.restore();}
function drawTraps(){for(const t of TR){const s=trapState(t);ctx.save();ctx.translate(t.x,t.y);ctx.fillStyle='#0c090c';ctx.beginPath();ctx.ellipse(0,0,t.r,t.r*.7,0,0,TAU);ctx.fill();ctx.strokeStyle='#3a2f2a';ctx.lineWidth=3;ctx.stroke();
  if(s===1){ctx.fillStyle=`rgba(255,60,40,${.25+.25*Math.sin(time*30)})`;ctx.fill();}
  const h=s===2?14:s===1?5:0;for(let i=0;i<5;i++){const a=i/5*TAU+.3,rx=Math.cos(a)*t.r*.5,ry=Math.sin(a)*t.r*.35;ctx.fillStyle=s===2?'#e8eef5':'#6a6670';ctx.beginPath();ctx.moveTo(rx-3,ry);ctx.lineTo(rx,ry-h-3);ctx.lineTo(rx+3,ry);ctx.fill();}ctx.fillStyle='#8a8f99';ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(0,-h-5);ctx.lineTo(3,0);ctx.fill();ctx.restore();}}
function drawTelegraphs(){
 for(const e of E){if(e.dead||e.spawn>0)continue;
  if(e.state==='wind'&&!e.boss){const k=1-e.st/Math.max(.1,(e.d.wind||1));const a=.18+.3*k;const flash=e.st<.2&&e.type!=='archer'&&e.type!=='mage';ctx.fillStyle=flash?`rgba(255,255,255,${.35+.3*Math.sin(time*60)})`:`rgba(255,50,40,${a})`;ctx.strokeStyle=`rgba(255,120,90,${.4+.4*k})`;ctx.lineWidth=2;
   if(e.type==='soldier'||e.type==='shield'||e.type==='knight'||e.type==='lancer'||e.type==='assassin'){const bg=e.type==='knight'&&e.cmb===2,ar=bg?2.7:e.d.arc;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,e.d.reach+(bg?16:8),e.ang-ar/2,e.ang+ar/2);ctx.closePath();ctx.fill();ctx.stroke();}
   else if(e.type==='berserk'||e.type==='archer'){const L=e.type==='archer'?330:280,w=e.type==='archer'?4:28;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.ang);ctx.fillRect(0,-w/2,L,w);ctx.restore();}
   ctx.fillStyle='#ff3b30';ctx.font='16px Lilita,"Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.strokeStyle='#140d0c';ctx.lineWidth=3;ctx.strokeText('!',e.x,e.y-58);ctx.fillText('!',e.x,e.y-58);}
  if(e.boss&&e.state==='wind'&&e.atk==='charge'){ctx.fillStyle=`rgba(255,50,40,${.2+.25*Math.min(1,e.t2/.8)})`;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.ang);ctx.fillRect(0,-e.r,360,e.r*2);ctx.restore();}
  if(e.boss&&e.state==='wind'&&e.atk==='beam'&&!e.did){ctx.fillStyle='rgba(255,60,200,.25)';ctx.save();ctx.translate(e.x,e.y-20);ctx.rotate(e.ang);ctx.fillRect(0,-18,520,36);ctx.restore();}}
 for(const z of ZN){const k=clamp(z.t/z.delay,0,1);if(z.done)continue;ctx.fillStyle=z.meteor?`rgba(255,110,30,${.15+.3*k})`:z.rock?`rgba(200,170,120,${.15+.3*k})`:`rgba(190,90,255,${.14+.3*k})`;ctx.strokeStyle=z.meteor?'rgba(255,170,60,.9)':z.rock?'rgba(230,210,170,.9)':'rgba(220,150,255,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.78,0,0,TAU);if(z.inner){ctx.ellipse(z.x,z.y,z.inner,z.inner*.78,0,0,TAU);ctx.fill('evenodd');ctx.stroke();ctx.beginPath();ctx.ellipse(z.x,z.y,z.inner,z.inner*.78,0,0,TAU);ctx.stroke();}else{ctx.fill();ctx.stroke();}ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*k,z.r*k*.78,0,0,TAU);ctx.stroke();
  if((z.meteor||z.rock)&&k>.3){const my=z.y-(1-k)*260;ctx.fillStyle=z.rock?'#8a8070':'#ff7a1a';ctx.beginPath();ctx.arc(z.x,my,10,0,TAU);ctx.fill();ctx.fillStyle=z.rock?'#b8a890':'#ffe27a';ctx.beginPath();ctx.arc(z.x,my,5,0,TAU);ctx.fill();}}
 for(const b of BM){if(b.k==='zap')continue;const x2=b.x+Math.cos(b.a)*b.len,y2=b.y+Math.sin(b.a)*b.len;
  if(b.t<b.delay){const k=b.t/b.delay;ctx.strokeStyle=`rgba(255,60,60,${.2+.5*k})`;ctx.lineWidth=b.w*(.25+.5*k);ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(x2,y2);ctx.stroke();}
  else{ctx.strokeStyle='#fff';ctx.lineWidth=b.w;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle='rgba(255,90,60,.8)';ctx.lineWidth=b.w*1.6;ctx.globalAlpha=.5;ctx.stroke();ctx.globalAlpha=1;}}}
function drawFX(){
 for(const b of BM)if(b.k==='zap'){ctx.strokeStyle=b.col||'#bff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x1,b.y1);const n=5;for(let i=1;i<n;i++){const t=i/n;ctx.lineTo(lerp(b.x1,b.x2,t)+R(-8,8),lerp(b.y1,b.y2,t)+R(-8,8));}ctx.lineTo(b.x2,b.y2);ctx.stroke();}
 for(const s of SL){const k=s.t/s.life;
  if(s.k==='slash'){ctx.save();ctx.translate(s.x,s.y);ctx.globalAlpha=1-k;const full=s.arc>=TAU,r=s.r*(.75+.35*k);ctx.strokeStyle=s.step===2?'#ffd34a':'#fff';ctx.lineWidth=(s.step===2?12:9)*(1-k*.6);ctx.lineCap='round';ctx.beginPath();if(full)ctx.arc(0,0,r,s.a+k*TAU*1.2,s.a+k*TAU*1.2+TAU*.75);else ctx.arc(0,0,r,s.a-s.arc/2+k*s.arc*.5,s.a+s.arc/2*(.5+k));ctx.stroke();ctx.strokeStyle='rgba(120,255,140,.7)';ctx.lineWidth=4;ctx.stroke();ctx.restore();}
  else if(s.k==='ring'){ctx.strokeStyle=s.col;ctx.globalAlpha=1-k;ctx.lineWidth=s.w*(1-k);ctx.beginPath();ctx.ellipse(s.x,s.y,s.r*(.2+.8*k),s.r*(.2+.8*k)*.78,0,0,TAU);ctx.stroke();ctx.globalAlpha=1;}}
 for(const p of PR){ctx.save();ctx.translate(p.x,p.y-10);if(p.k==='orb'){ctx.fillStyle='rgba(255,90,200,.35)';ctx.beginPath();ctx.arc(0,0,p.r+4,0,TAU);ctx.fill();ctx.fillStyle='#ff8ad8';ctx.beginPath();ctx.arc(0,0,p.r,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,p.r*.45,0,TAU);ctx.fill();}
  else{ctx.rotate(Math.atan2(p.vy,p.vx));ctx.strokeStyle=p.fr?'#ffe36a':'#140d0c';ctx.lineWidth=p.fr?4:3;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(8,0);ctx.stroke();ctx.fillStyle=p.fr?'#fff':'#ddd';ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(6,-3.4);ctx.lineTo(6,3.4);ctx.fill();}ctx.restore();}
 for(const k of PK){const bob=Math.sin(time*6+k.x)*2;ctx.save();ctx.translate(k.x,k.y-8+bob);if(k.k==='coin'){ctx.scale(Math.max(.15,Math.abs(Math.cos(time*5+k.x))),1);drawIcon('coin',0,0,6);if(Math.sin(time*7+k.y)>.92){ctx.fillStyle='#fff';ctx.fillRect(-1,-8,2,6);ctx.fillRect(-3,-6,6,2);}}else if(k.k==='gem'){drawIcon('gem',0,0,8);}else if(k.k==='heart'){ctx.fillStyle='#ff4a6a';ctx.strokeStyle='#140d0c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,5);ctx.bezierCurveTo(-12,-3,-7,-11,0,-5);ctx.bezierCurveTo(7,-11,12,-3,0,5);ctx.fill();ctx.stroke();}else{ctx.fillStyle='#ffd34a';ctx.strokeStyle='#140d0c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(6,0);ctx.lineTo(0,8);ctx.lineTo(-6,0);ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();}}
function drawParticles(top){
 if(top){ctx.globalCompositeOperation='lighter';for(const p of PT){if(p.type!==1)continue;const k=p.life/p.max;ctx.fillStyle=p.col;ctx.globalAlpha=Math.min(1,k*1.4)*.8;ctx.beginPath();ctx.arc(p.x,p.y,p.size*(.5+k*.7),0,TAU);ctx.fill();}ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;return;}
 for(const p of PT){const k=p.life/p.max;if(p.type===1)continue;
  if(p.type===2){ctx.globalAlpha=k*.5;ctx.fillStyle='#8f8';ctx.beginPath();ctx.arc(p.x,p.y,p.size*k,0,TAU);ctx.fill();ctx.globalAlpha=1;}
  else if(p.type===3){ctx.globalAlpha=Math.min(1,k*2.5);ctx.strokeStyle=p.col;ctx.lineWidth=p.size;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);ctx.stroke();ctx.globalAlpha=1;}
  else{ctx.globalAlpha=Math.min(1,k*2);ctx.fillStyle=p.col;ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size);ctx.globalAlpha=1;}}}
// ---------- HUD ----------
function txt(s,x,y,sz,fill,al='center',st='#140d0c'){s=String(s);if(/[◆☠▸]/.test(s))return gtxt(s,x,y,sz,fill,al,st);txt0(s,x,y,sz,fill,al,st);}
function gtxt(s,x,y,sz,fill,al,st){ctx.font=`${sz}px Lilita,"Trebuchet MS",Arial,sans-serif`;const parts=s.split(/([◆☠▸])/);const iw=sz*1.05;let tw=0;for(const p of parts)tw+=GLYPH[p]?iw:ctx.measureText(p).width;let cx=al==='center'?x-tw/2:al==='right'?x-tw:x;
 for(const p of parts){if(!p)continue;if(GLYPH[p]){drawIcon(GLYPH[p],cx+iw/2,y,sz*.5,fill);cx+=iw;}else{txt0(p,cx,y,sz,fill,'left',st);cx+=ctx.measureText(p).width;}}}
function txt0(s,x,y,sz,fill,al='center',st='#140d0c'){ctx.font=`${sz}px Lilita,"Trebuchet MS",Arial,sans-serif`;ctx.textAlign=al;ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle=st;ctx.lineWidth=Math.max(3,sz/3.4);ctx.strokeText(s,x,y);ctx.fillStyle=fill;ctx.fillText(s,x,y);}
function chamf(x,y,w,h,c){ctx.beginPath();ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x+c,y+h);ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath();}
function panel(x,y,w,h,r=8,fill){const c=Math.min(9,Math.max(4,r*.7));const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(40,30,34,.93)');g.addColorStop(1,'rgba(14,9,12,.93)');
 chamf(x,y,w,h,c);ctx.fillStyle=fill||g;ctx.fill();ctx.lineJoin='miter';ctx.strokeStyle='#0a0607';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle='#a07a3c';ctx.lineWidth=1.6;ctx.stroke();
 chamf(x+4,y+4,w-8,h-8,Math.max(2,c-3));ctx.strokeStyle='rgba(255,215,140,.16)';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle='#d9b05a';for(const[px,py]of[[x+c*.45,y+c*.45],[x+w-c*.45,y+c*.45],[x+c*.45,y+h-c*.45],[x+w-c*.45,y+h-c*.45]]){ctx.beginPath();ctx.arc(px,py,1.6,0,TAU);ctx.fill();}
 ctx.fillStyle='rgba(255,225,160,.5)';ctx.fillRect(x+c+4,y+1,Math.max(0,w-2*c-8),1.2);}
function bar(x,y,w,h,k,c1,c2,back='#2a1010'){ctx.fillStyle='#140d0c';ctx.beginPath();ctx.roundRect(x-2,y-2,w+4,h+4,h/2+2);ctx.fill();ctx.fillStyle=back;ctx.beginPath();ctx.roundRect(x,y,w,h,h/2);ctx.fill();k=clamp(k,0,1);if(k>0){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,Math.max(h,w*k),h,h/2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x+4,y+2,Math.max(0,w*k-8),2);}}
function drawHUD(){
 panel(8,8,196,50);
 ctx.save();ctx.translate(26,34);ctx.scale(.8,.8);ctx.fillStyle='#4fbf5a';ctx.strokeStyle='#2f8a3f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,13,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#f1e6c8';ctx.beginPath();ctx.moveTo(-8,-8);ctx.lineTo(-10,-18);ctx.lineTo(-2,-11);ctx.fill();ctx.beginPath();ctx.moveTo(4,-9);ctx.lineTo(8,-18);ctx.lineTo(9,-8);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(3,-2,4,0,TAU);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(4,-1,2,0,TAU);ctx.fill();ctx.restore();
 const lo=P.hp<P.max*.3&&Math.floor(time*6)%2;bar(46,15,150,14,P.hp/P.max,lo?'#ff7a7a':'#ff5a4a',lo?'#cc3030':'#b82a2a');txt(Math.ceil(P.hp)+'/'+P.max,121,22,10,'#fff');
 bar(46,34,150,9,P.heat/100,P.over>0?'#ff3b30':'#ffb347',P.over>0?'#a01010':'#e0661a','#2a1d10');if(P.over>0)txt('SOBRECALENTADO',121,39,8,'#ffd0c0');
 bar(46,47,150,6,P.rage>0?P.rage/(P.rageMax||7):P.furia/100,P.furia>=100&&Math.floor(time*8)%2?'#fff3a0':'#ffd34a','#d49a1a','#2a2210');
 panel(W-150,8,100,28,8);txt('OLEADA '+wave,W-100,22,13,'#ffe9b0');
 {const left=E.filter(q=>!q.dead&&!q.boss).length+queue.length;if(left>0)txt('☠ '+left,14,72,12,'#e8d8c0','left');}
 drawIcon('coin',20,106,6);txt(String(gold),30,106,12,'#ffe36a','left');
 panel(W-150,40,100,20,8);txt(String(score).padStart(6,'0'),W-100,50,12,'#fff');
 ctx.fillStyle='rgba(20,13,12,.82)';ctx.beginPath();ctx.roundRect(W-42,8,34,52,8);ctx.fill();ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe9b0';if(paused){ctx.beginPath();ctx.moveTo(W-30,22);ctx.lineTo(W-18,34);ctx.lineTo(W-30,46);ctx.fill();}else{ctx.fillRect(W-32,22,6,24);ctx.fillRect(W-22,22,6,24);}
 const boss=E.find(e=>e.boss&&!e.dead);if(boss&&boss.spawn<=0){panel(40,66,W-80,26,8);drawIcon('skull',56,79,8);bar(68,74,W-116,10,boss.hp/boss.max,boss.phase===2?'#ff5a3a':'#d9b33c',boss.phase===2?'#a01010':'#a07a1c');ctx.fillStyle='rgba(20,10,8,.9)';for(const m of[.55,.3])ctx.fillRect(68+(W-116)*m-1,73,2,12);{const pl=.5+.5*Math.sin(time*6);ctx.fillStyle=`rgba(255,255,255,${.15+.2*pl})`;ctx.fillRect(68,74,(W-116)*boss.hp/boss.max,3);}txt(boss.d.name,W/2,100,11,'#ffe9b0');}
 if(combo>=3){const c=combo|0,k=comboT/2.8,sz=18+Math.min(14,c/6);ctx.save();ctx.translate(W-24,150);ctx.rotate(.06);txt(c+' HITS',0,0,sz,c>=45?'#ff7a3a':c>=25?'#ffd34a':'#fff','right');ctx.fillStyle='#140d0c';ctx.fillRect(-90,sz/2+4,92,6);ctx.fillStyle='#ffd34a';ctx.fillRect(-89,sz/2+5,90*k,4);ctx.restore();}
 {const ri=rankIdx();if(ri>0){const R2=RANKS[ri-1],nx=RANKS[ri]?RANKS[ri][1]:100,pv=R2[1];ctx.save();ctx.translate(30,124);txt(R2[0],0,0,30+ri*2.5,R2[2]);ctx.fillStyle='#140d0c';ctx.fillRect(-18,20,36,6);ctx.fillStyle=R2[2];ctx.fillRect(-17,21,34*clamp((style-pv)/(nx-pv),0,1),4);if(ri>=3)txt('x'+SMUL[ri],24,0,11,'#fff','left');ctx.restore();}}
 // controls
 for(const b of BTN){let ready=true,k=1,lab=b.l;if(b.id==='dash'){k=1-clamp(P.dashCd/(1.15*U.dashCd),0,1);ready=k>=1;}if(b.id==='roar'){k=P.furia/100;ready=k>=1;}if(b.id==='fire'&&P.over>0){ready=false;k=0;}
  ctx.save();ctx.translate(b.x,b.y);const dn=b.down||(b.id==='fire'&&press.fire);const sc=dn?.92:1;ctx.scale(sc,sc);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(0,3,b.r+2,0,TAU);ctx.fill();ctx.fillStyle=ready?'#2a1c14':'#1a1210';ctx.beginPath();ctx.arc(0,0,b.r,0,TAU);ctx.fill();
  ctx.strokeStyle='#140d0c';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,b.r-3,0,TAU);ctx.stroke();ctx.strokeStyle=ready?b.c:'#5a4a40';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,b.r-3,-Math.PI/2,-Math.PI/2+TAU*(b.id==='fire'?1-P.heat/100:k));ctx.stroke();
  if(ready&&(b.id==='roar')){ctx.globalAlpha=.4+.3*Math.sin(time*10);ctx.fillStyle=b.c;ctx.beginPath();ctx.arc(0,0,b.r-6,0,TAU);ctx.fill();ctx.globalAlpha=1;}
  ctx.fillStyle=ready?b.c:'#6a5a50';ctx.globalAlpha=ready?1:.8;
  if(b.id==='fire'){ctx.beginPath();ctx.moveTo(0,-20);ctx.quadraticCurveTo(14,-4,10,8);ctx.quadraticCurveTo(0,18,-10,8);ctx.quadraticCurveTo(-14,-4,0,-20);ctx.fill();ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(0,-6);ctx.quadraticCurveTo(6,2,4,8);ctx.quadraticCurveTo(0,12,-4,8);ctx.quadraticCurveTo(-6,2,0,-6);ctx.fill();}
  else if(b.id==='tail'){ctx.lineWidth=7;ctx.lineCap='round';ctx.strokeStyle=ready?b.c:'#6a5a50';ctx.beginPath();ctx.arc(0,0,13,-2.4,1.2);ctx.stroke();ctx.fillStyle='#e8573c';ctx.beginPath();ctx.moveTo(8,10);ctx.lineTo(18,8);ctx.lineTo(10,19);ctx.fill();}
  else if(b.id==='dash'){for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-10+i*7,-8);ctx.lineTo(-3+i*7,0);ctx.lineTo(-10+i*7,8);ctx.lineTo(-7+i*7,8);ctx.lineTo(0+i*7,0);ctx.lineTo(-7+i*7,-8);ctx.fill();}}
  else{ctx.beginPath();ctx.arc(0,-2,8,0,TAU);ctx.fill();ctx.fillStyle='#140d0c';ctx.beginPath();ctx.ellipse(0,0,4,5,0,0,TAU);ctx.fill();}
  ctx.globalAlpha=1;ctx.restore();txt(lab,b.x,b.y+b.r+(b.id==='roar'?7:b.id==='dash'?7:8),b.id==='roar'?8:9,'#e8d4b0');}
 if(stick.on||true){const cx=stick.on?stick.ox:70,cy=stick.on?stick.oy:572;ctx.globalAlpha=stick.on?.8:.35;ctx.fillStyle='rgba(30,20,14,.7)';ctx.beginPath();ctx.arc(cx,cy,46,0,TAU);ctx.fill();ctx.strokeStyle='#8a6a3a';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#c9a05a';ctx.beginPath();ctx.arc(cx+stick.dx*40,cy+stick.dy*40,19,0,TAU);ctx.fill();ctx.strokeStyle='#140d0c';ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1;}
}
