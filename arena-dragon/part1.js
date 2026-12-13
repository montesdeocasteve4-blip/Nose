try{document.fonts&&document.fonts.load('20px Lilita');}catch(_){}
// ===== DRAGO DUNGEON · ARENA DE FUEGO =====
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(typeof r==='number'?r:(r&&r[0])||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();};
const W=360,H=640,AX0=20,AX1=340,AY0=138,AY1=506,FLOORB=520;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let scale=1,dpr=1,offX=0,offY=0;
let dprMax=2;function resize(){const iw=innerWidth,ih=innerHeight;scale=Math.min(iw/W,ih/H);dpr=Math.min(dprMax,devicePixelRatio||1);
 cv.style.width=W*scale+'px';cv.style.height=H*scale+'px';cv.width=Math.round(W*scale*dpr);cv.height=Math.round(H*scale*dpr);}
addEventListener('resize',resize);resize();
const TAU=Math.PI*2,rnd=Math.random,R=(a,b)=>a+rnd()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b,c,d)=>Math.hypot(c-a,d-b),angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;};
let seed=7;const sr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
// ---------- audio ----------
let AC=null,muted=false;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume();return;}try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='play')paused=true;});
function tone(f,d,type='square',v=.08,slide=0){if(!AC||muted)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d);}
let nbuf=null;function noise(d,v=.1,fq=1800){if(!AC||muted)return;if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const b=nbuf.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=rnd()*2-1;}
 const t=AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=nbuf;f.type='lowpass';f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+d);}
const SFX={hit:()=>{noise(.09,.16,2400);tone(160,.08,'square',.08,-80);},big:()=>{noise(.22,.25,1200);tone(90,.2,'sawtooth',.14,-50);},fire:()=>noise(.07,.05,900),tail:()=>{noise(.1,.1,3000);tone(300,.08,'triangle',.05,-150);},dash:()=>{noise(.16,.1,5000);tone(500,.14,'sine',.05,300);},
 parry:()=>{tone(1300,.14,'square',.09,500);tone(1900,.2,'triangle',.07,-400);},hurt:()=>{tone(120,.25,'sawtooth',.16,-70);noise(.15,.15,700);},roar:()=>{tone(70,.9,'sawtooth',.2,40);noise(.8,.22,500);},
 boom:()=>{noise(.35,.28,500);tone(60,.3,'sine',.2,-30);},pick:()=>{tone(660,.1,'triangle',.08);setTimeout(()=>tone(990,.14,'triangle',.08),70);},die:()=>{tone(300,.2,'square',.07,-200);noise(.2,.12,1500);},warn:()=>tone(520,.07,'square',.04)};
// ---------- input ----------
const keys={};let touches={};const stick={on:false,id:-1,ox:0,oy:0,dx:0,dy:0};
const BTN=[{id:'fire',x:306,y:580,r:38,l:'FUEGO',c:'#ff7a2a',hold:1},{id:'tail',x:232,y:586,r:32,l:'COLA',c:'#7bd65a'},{id:'dash',x:262,y:536,r:26,l:'DASH',c:'#5ac8ff'},{id:'roar',x:338,y:530,r:22,l:'RUGIDO',c:'#ffd34a'}];
const press={fire:false,tail:false,dash:false,roar:false},edge={tail:false,dash:false,roar:false};
function toLogical(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/scale,(e.clientY-r.top)/scale];}
function btnAt(x,y){for(const b of BTN)if(dist(x,y,b.x,b.y)<b.r+10)return b;return null;}
function recompute(){press.fire=false;for(const id in touches){const t=touches[id];if(t.btn&&t.btn.hold)press.fire=true;}if(keys.j||keys[' '])press.fire=true;}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();const[x,y]=toLogical(e);try{cv.setPointerCapture(e.pointerId);}catch(_){}
 if(scene!=='play'){uiTap(x,y);return;}
 if(x>W-44&&y<62&&y>6){paused=!paused;return;}
 if(paused){if(x>110&&x<250&&y>350&&y<394){muted=!muted;return;}if(x>110&&x<250&&y>410&&y<450){paused=false;if(wave>=2){scene='menu';return;}P.hp=0;P.dead=true;endRun();scene='over';return;}paused=false;return;}
 const b=btnAt(x,y);if(b){touches[e.pointerId]={btn:b};if(!b.hold)edge[b.id]=true;b.down=true;recompute();return;}
 if(!stick.on&&x<200&&y>250){stick.on=true;stick.id=e.pointerId;stick.ox=x;stick.oy=y;stick.dx=0;stick.dy=0;touches[e.pointerId]={stick:true};}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===stick.id){const[x,y]=toLogical(e);let dx=x-stick.ox,dy=y-stick.oy;const l=Math.hypot(dx,dy),m=46;if(l>m){stick.ox+=dx/l*(l-m);stick.oy+=dy/l*(l-m);dx=dx/l*m;dy=dy/l*m;}stick.dx=dx/m;stick.dy=dy/m;}});
function up(e){const t=touches[e.pointerId];if(t&&t.btn)t.btn.down=false;if(e.pointerId===stick.id){stick.on=false;stick.id=-1;stick.dx=stick.dy=0;}delete touches[e.pointerId];recompute();}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!keys[k]){if(k==='k')edge.tail=true;if(k==='l'||k==='shift')edge.dash=true;if(k==='e'||k==='u')edge.roar=true;if(k==='p')paused=!paused;if(scene==='menu'&&(k===' '||k==='enter'))startGame();if(scene==='over'&&(k==='enter'))startGame();}keys[k]=true;recompute();audioInit();});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;recompute();});
function moveVec(){let x=stick.dx,y=stick.dy;if(keys.a||keys.arrowleft)x-=1;if(keys.d||keys.arrowright)x+=1;if(keys.w||keys.arrowup)y-=1;if(keys.s||keys.arrowdown)y+=1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}if(l<.12)return[0,0];return[x,y];}
// ---------- world state ----------
let scene='menu',paused=false,time=0,tScale=1,freeze=0,shake=0,flashRed=0,flashWhite=0,bannerT=0,bannerTxt='',bannerSub='';
let gmode='wave',BR=[],style=0,FR=[],mut='',TR=[],CP=[],P,E=[],PR=[],ZN=[],BM=[],PT=[],FT=[],SL=[],PK=[],SPAWN=[],wave=1,queue=[],score=0,best=+(localStorage.getItem('dd_arena_best')||0),combo=0,comboT=0,bestCombo=0,kills=0,waveClearT=0,cards=[],U,intro=0,stats;
const newU=()=>{const u=newU0();const sk=SKINS[meta.skin|0];if(sk&&sk.ap)sk.ap(u);return u;};const newU0=()=>({fire:1+.06*meta.fire,tail:1+.06*meta.tail,hp:100+10*meta.hp,spd:1+.02*meta.spd,cool:1+.05*meta.cool,dashCd:1,burn:1,vamp:0,furia:1,armor:0,spread:0,dashFire:0,quake:0,ringF:0,wide:0,regen:0,boom:0,chain:0,reflect:0,crit:0,pierce:0,shield:0,thirst:0,tk:{}});
function vib(n){try{if(navigator.vibrate&&!muted)navigator.vibrate(n);}catch(e){}}
function banner(t,s,d=1.6){bannerTxt=t;bannerSub=s||'';bannerT=d;}
const META_K=[['hp','CORAZÓN','+10 vida máx',i=>`${100+10*i} > ${110+10*i}`],['fire','LLAMA','+6% daño de fuego',0],['tail','COLA','+6% daño de cola',0],['spd','ALAS','+2% velocidad',0],['cool','FRÍO','+5% aguante del fuego',0],['start','BRASAS','empiezas con +15 furia',0],['bag','BOLSA','empiezas con +10 oro',0]];
let meta=(()=>{try{return Object.assign({skin:0,own:[0],gems:0,hp:0,fire:0,tail:0,spd:0,cool:0,start:0,bag:0,runs:0,bestW:0},JSON.parse(localStorage.getItem('dd_meta')||'{}'));}catch(e){return{skin:0,own:[0],gems:0,hp:0,fire:0,tail:0,spd:0,cool:0,start:0,runs:0,bestW:0};}})();
const SKINS=[{n:'Verde clásico',g:'#4fbf5a',d:'#2f8a3f',b:'#f5d48a',bl:'#d9ad5a',w:'#3ea34c',sp:'#e8573c',c:0,pd:'+20 vida máx',ap:u=>{u.hp+=20;}},{n:'Azul glacial',g:'#4aa0e6',d:'#27609e',b:'#f2ead0',bl:'#c8b98a',w:'#3a86cc',sp:'#ffe27a',c:40,pd:'Dispara 25% más antes de sobrecalentar',ap:u=>{u.cool*=1.25;}},{n:'Rojo magma',g:'#e0584a',d:'#992a22',b:'#ffd9a0',bl:'#d9a05a',w:'#c8443a',sp:'#ffd34a',c:80,pd:'+15% fuego · quemadura +30%',ap:u=>{u.fire*=1.15;u.burn*=1.3;}},{n:'Violeta mística',g:'#a46ae6',d:'#6a3aa8',b:'#f5d6ff',bl:'#c89ae0',w:'#8a52c8',sp:'#7fffe0',c:150,pd:'Dash 15% más rápido · +15% furia',ap:u=>{u.dashCd*=.85;u.furia*=1.15;}},{n:'Dorado real',g:'#eab83a',d:'#a87a1a',b:'#fff0c8',bl:'#e0c070',w:'#d0a02a',sp:'#e8573c',c:250,pd:'+25% gemas · +8% todo el daño',ap:u=>{u.fire*=1.08;u.tail*=1.08;u.gemM=1.25;}}];
let drawSkin=meta.skin|0;
const saveMeta=()=>{try{localStorage.setItem('dd_meta',JSON.stringify(meta));}catch(e){}};const metaCost=k=>Math.round(12*(1+meta[k]*.9)*(1+meta[k]*.15));
let gemGain=0,hintT=0,hintTxt='',tut=(()=>{try{return JSON.parse(localStorage.getItem('dd_tut')||'{}');}catch(e){return{};}})();
function hint(k,s){if(tut[k])return;tut[k]=1;try{localStorage.setItem('dd_tut',JSON.stringify(tut));}catch(e){}hintTxt=s;hintT=4.2;}
const RANKS=[['D',12,'#9ab'],['C',30,'#7fd68a'],['B',50,'#5ac8ff'],['A',70,'#ffd34a'],['S',88,'#ff7a3a']];const SMUL=[1,1.05,1.2,1.4,1.8,2.4];
const rankIdx=()=>{let r=0;for(let i=0;i<RANKS.length;i++)if(style>=RANKS[i][1])r=i+1;return r;};const addStyle=n=>{style=Math.min(100,style+n);};
let zoomK=0;function shk(n){shake=Math.max(shake,n);if(n>=14)zoomK=Math.max(zoomK,n>=22?.07:.04);}
function hitstop(t){freeze=Math.max(freeze,t);}
function ftxt(x,y,s,col='#fff',sz=12,life=.8){if(FT.length<60)FT.push({x,y,s,col,sz,t:0,life,vx:R(-10,10)});}
function part(x,y,vx,vy,life,size,col,type=0,g=0){if(PT.length<420)PT.push({x,y,vx,vy,life,max:life,size,col,type,g});}
function burst(x,y,n,col,sp=120,life=.5,size=3,g=0){for(let i=0;i<n;i++){const a=rnd()*TAU,s=R(.3,1)*sp;part(x,y,Math.cos(a)*s,Math.sin(a)*s,R(.5,1)*life,R(.6,1)*size,col,0,g);}}
function sparks(x,y,n,col,a0,spread=1.2,sp=330){for(let i=0;i<n;i++){const a=a0+R(-spread,spread),s=R(.5,1)*sp;part(x,y,Math.cos(a)*s,Math.sin(a)*s,R(.12,.28),R(1.5,2.6),col,3);}}
function ring(x,y,r,col,life=.4,w=4){SL.push({k:'ring',x,y,r,col,t:0,life,w});}
