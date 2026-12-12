const DUST=Array.from({length:26},(_,i)=>({x:(i*47.3)%360,y:130+(i*83.7)%380,s:R(.6,1.8),p:R(0,9)}));
function drawDust(){ctx.fillStyle='rgba(255,210,160,.35)';for(const d of DUST){const x=(d.x+Math.sin(time*.4+d.p)*18+time*4*d.s)%360,y=d.y+Math.cos(time*.5+d.p)*12;ctx.fillRect(x,y,d.s,d.s);}}
// ---------- música procedural (oscilador, sin archivos) ----------
const MUS={step:0,next:0,bass:[55,0,55,0,55,65.4,0,55, 49,0,49,0,49,58.3,0,49, 43.7,0,43.7,0,43.7,51.9,0,43.7, 49,0,49,58.3,0,65.4,73.4,0],lead:[220,0,261.6,0,329.6,0,261.6,0, 196,0,246.9,0,293.7,0,246.9,0, 174.6,0,220,0,261.6,0,220,0, 196,246.9,293.7,392,293.7,246.9,196,0]};
function tAt(f,t,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02);}
function nAt(t,d,v,fq){if(!nbuf)return;const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=nbuf;f.type='highpass';f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+d+.02);}
function musicTick(){if(!AC||muted||scene!=='play'||paused)return;if(!nbuf)noise(.01,0);const now=AC.currentTime;if(MUS.next<now)MUS.next=now+.05;
 const boss=E.some(e=>e.boss&&!e.dead),bpm=Math.min(158,104+wave*2.4+(boss?14:0)),sd=60/bpm/4,inten=boss?2:wave>=6?1:0;
 while(MUS.next<now+.25){const s=MUS.step++,t=MUS.next,i=s%32;
  if(s%4===0)tAt(110,t,.16,'sine',.16),tAt(48,t,.2,'sine',.14);
  if(i%8===4)nAt(t,.14,.1,1500);if(i%2===1)nAt(t,.04,.035,6000);
  const bn=MUS.bass[i];if(bn)tAt(bn,t,sd*1.6,'sawtooth',.075);
  if(inten>=1){const ln=MUS.lead[i];if(ln)tAt(ln*(boss?1:.5),t,sd*1.4,'square',.03);}
  if(inten>=2&&i%4===2)tAt(MUS.bass[i]?MUS.bass[i]*4:440,t,sd,'triangle',.04);
  MUS.next+=sd;}}
