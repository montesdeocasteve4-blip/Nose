  // ===== Minis: tiny companions you earn from bosses. One goes with you; they live in a cabinet at the Merchant's =====
  // Mini Monk (Shaolin Monk): always meditating, +10% resistance, a ball of Qi every 3-7 s (50% of the damage you took since the last one; 20% against bosses).
  // Mini Jester (the Jester's dungeon): +10% damage, a knife every 5-7 s (half of the damage you dealt meanwhile).
  // Mini Super (Cenit): +18% damage, an eye beam every 4-5 s at the nearest enemy in range (35% of your base attack).
  // Mini Mage (Castle of Magic): +5% life (as 5% less damage taken), a random spell every 7 s: heal 5%, +5% damage for 5 s, fills the ulti (rare), -30% of every cooldown, or a small bolt (25% of your base attack).
  const MN_DEF = {
    monk: { name: 'Mini Monje', ico: '🧘', from: 'Derrota al Monje Shaolin en el templo', tag: 'Meditación eterna', skills: ['🛡️ Resistencia +10%: recibes un 10% menos de daño.', '🔵 Bola de Qi: acumula el daño que recibes y cada 3 a 7 s dispara el 50% (contra bosses, el 20%) y se reinicia.'], quote: '«Respira... el mundo se rompe, pero el aliento sigue.»' },
    jester: { name: 'Mini Bufón', ico: '🃏', from: 'Derrota al Bufón en su mazmorra', tag: 'Risa afilada', skills: ['⚔️ Daño +10%: todos tus ataques pegan un poco más.', '🔪 Cuchillo: cada 5 a 7 s lanza uno con la mitad del daño que hiciste en ese tiempo.'], quote: '«¿Un cuchillo? No, no... es un chiste con punta.»' },
    mage: { name: 'Mini Mago', ico: '🧙', from: 'Derrota al Mago Prodigio en el castillo de magia', tag: 'Aprendiz con mucho que probar', skills: ['❤️ Vida +5%: aguantas un 5% más antes de caer.', '✨ Hechizo: cada 7 s lanza uno al azar: cura el 5% de tu vida, +5% de daño unos segundos, rellena tu ulti (rara vez), quita un 30% de recarga a tus habilidades o dispara un rayito con el 25% de tu ataque base.'], quote: '«Esta vez sí me sale... creo. ¡Abracadabra!»' },
    super: { name: 'Mini Super', ico: '🦸', from: 'Derrota a Cenit en la ciudad caída', tag: 'Un símbolo, en pequeño', skills: ['⚔️ Daño +18%: todos tus ataques pegan bastante más.', '👁️ Rayo ocular: cada 4 a 5 s dispara un rayo con los ojos al enemigo más cercano a su alcance, con el 35% de tu ataque base.'], quote: '«Un mundo no se corrige solo... pero tampoco se salva con miedo.»' }
  };
  const MN_IDS = ['monk', 'jester', 'super', 'mage'];
  const minis = { owned: { monk: false, jester: false, super: false, mage: false }, active: null, tutDone: false, tutPending: false };
  try { const o = JSON.parse(localStorage.getItem(SK('minis')) || 'null'); if (o) { for (const k of MN_IDS) minis.owned[k] = !!(o.owned && o.owned[k]); minis.active = o.active && minis.owned[o.active] ? o.active : null; minis.tutDone = !!o.tutDone; minis.tutPending = !!o.tutPending; } } catch (e) {}
  if (PROFILE === 'test') for (const k of MN_IDS) minis.owned[k] = true; // the test game owns every mini
  function miniSave() { try { localStorage.setItem(SK('minis'), JSON.stringify(minis)); } catch (e) {} }
  const miniOn = () => !!minis.active && !(typeof endless !== 'undefined' && endless) && !arena && !dsAny();
  const miniRes = () => (miniOn() && minis.active === 'monk' ? .9 : minis.active === 'mage' ? 1 / 1.05 : 1);
  const miniDmgMul = () => (miniOn() && minis.active === 'jester' ? 1.1 : minis.active === 'super' ? 1.18 : minis.active === 'mage' && MN.buffT > 0 ? 1.05 : 1);
  function miniGrant(map) {
    if (map === 'olympus' && !atkOwn.storm) { atkOwn.storm = true; saveAtk(); setTimeout(() => say('⚡ ¡Nueva habilidad: Llama eléctrica! Cámbiala por tu ataque base en Ataques', '#9ad8ff', true), 600); }
    const id = map === 'temple' ? 'monk' : map === 'jester' ? 'jester' : map === 'cenit' ? 'super' : map === 'school' ? 'mage' : null; if (!id || minis.owned[id]) return;
    minis.owned[id] = true; if (!minis.tutDone) minis.tutPending = true; miniSave(); setTimeout(() => say(`${MN_DEF[id].ico} ¡Nuevo mini: ${MN_DEF[id].name}!`, '#ffd34a', true), 600);
  }
  const mnBase = () => 45 * dmgMul(); // your base attack: a second of flames
  const mnDealt = r => { if (miniOn() && minis.active === 'jester' && !calm && !MN.skip) MN.acc += r; };
  const MN = { x: 0, skip: false, y: 0, t: 0, cd: 4, ready: false, beams: [], acc: 0, lastHp: -1, buffT: 0 };
  function miniUpdate(dt) {
    if (minis.tutPending && mode === 'dungeon' && calm && state === 'play' && !cine && !shopOpen && !trans) { minis.tutPending = false; minis.tutDone = true; miniSave(); mnTutorial(); }
    for (let i = MN.beams.length - 1; i >= 0; i--) { MN.beams[i].t += dt; if (MN.beams[i].t > .25) MN.beams.splice(i, 1); }
    MN.buffT = Math.max(0, MN.buffT - dt);
    if (!miniOn()) { MN.buffT = 0; MN.ready = false; MN.beams = []; MN.acc = 0; MN.lastHp = -1; return; } const d = dragon, tx = d.x - (d.face || 1) * 24, ty = d.y - 20;
    if (!MN.ready) { MN.x = tx; MN.y = ty; MN.ready = true; MN.cd = minis.active === 'mage' ? 7 : 3 + Math.random() * 3; }
    MN.x += (tx - MN.x) * Math.min(1, dt * 4); MN.y += (ty - MN.y) * Math.min(1, dt * 4); MN.t += dt;
    if (minis.active === 'monk') { if (MN.lastHp >= 0 && d.hp < MN.lastHp && !calm) MN.acc += MN.lastHp - d.hp; MN.lastHp = d.hp; }
    if (calm || cine || d.dead) return; MN.cd -= dt; if (MN.cd > 0) return;
    if (minis.active === 'mage') { mnSpell(d); return; }
    const sup = minis.active === 'super'; let tg = null, bd = sup ? 280 : 380; for (const h of heroes) { if (h.state === 'dead' || h.state === 'down' || h.watcher || h.untouchable || h.dormant || h.noHit) continue; const dd = Math.hypot(h.x - MN.x, h.y - MN.y); if (dd < bd) { bd = dd; tg = h; } }
    if (!tg) { MN.cd = .6; return; }
    if (sup) { const h = tg, ex = MN.x + (d.face || 1) * 3, ey = MN.y - 9; MN.beams.push({ x1: ex, y1: ey, x2: h.x, y2: h.y - 8, t: 0 }); h.hp -= taken(h, mnBase() * .35, true); h.hurtFlash = .2; if (h.hp <= 0) killHero(h); MN.cd = 4 + Math.random(); burst(h.x, h.y - 8, 6, [255, 120, 90]); sfx('claw'); return; }
    const monk = minis.active === 'monk', jes = minis.active === 'jester'; if ((monk || jes) && MN.acc <= 0) { MN.cd = .5; return; }
    const a = Math.atan2(tg.y - 4 - MN.y, tg.x - MN.x), sp = monk ? 210 : 260;
    arrows.push({ x: MN.x, y: MN.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, dmg: monk ? MN.acc * (tg.boss ? .2 : .5) : MN.acc * .5, friendly: true, [monk ? 'qi' : 'knife']: true, rot: 0 });
    MN.acc = 0;
    MN.cd = monk ? 3 + Math.random() * 4 : 5 + Math.random() * 2; burst(MN.x, MN.y, 6, monk ? [140, 200, 255] : [220, 150, 255]); sfx('claw');
  }
  function mnSpell(d) { // one random spell every 7 s
    MN.cd = 7; const r = Math.random(); let col = [190, 140, 255];
    if (r < .27) { d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .05); col = [120, 255, 150]; say('🧙 ¡Curación!', '#9fffb4'); }
    else if (r < .52) { MN.buffT = 5; col = [255, 200, 90]; say('🧙 ¡+5% de daño!', '#ffd34a'); }
    else if (r < .62) { if (!awake) d.hits = awakeHits(); col = [255, 120, 220]; say('🧙 ¡Ulti cargado!', '#ff9aee'); }
    else if (r < .82) { d.clawCd *= .7; d.flyCd = (d.flyCd || 0) * .7; d.biteCd = (d.biteCd || 0) * .7; d.tailCd = (d.tailCd || 0) * .7; if (d.bannerCd) d.bannerCd *= .7; col = [120, 210, 255]; say('🧙 ¡Recarga -30%!', '#9ad8ff'); }
    else { let tg = null, bd = 380; for (const h of heroes) { if (h.state === 'dead' || h.state === 'down' || h.watcher || h.untouchable || h.dormant || h.noHit) continue; const dd = Math.hypot(h.x - MN.x, h.y - MN.y); if (dd < bd) { bd = dd; tg = h; } } if (!tg) { MN.cd = .6; return; } MN.beams.push({ x1: MN.x, y1: MN.y - 9, x2: tg.x, y2: tg.y - 8, t: 0, mag: true }); tg.hp -= taken(tg, mnBase() * .25, true); tg.hurtFlash = .2; if (tg.hp <= 0) killHero(tg); burst(tg.x, tg.y - 8, 6, col); sfx('claw'); return; }
    burst(MN.x, MN.y - 6, 14, col); sfx('claw');
  }
  // ---------- drawing the minis (any context: in the world and in the cabinet) ----------
  function mnDrawMonk(c, x, y, t, o) { // the very same little monk that meditates in the temple (the citizen sprite), same size
    o = o || {}; const old = ctx; ctx = c; try { c.save(); c.translate(x, y + (o.still ? 0 : Math.sin(t * 2) * 1.2)); c.scale(o.s || 1, o.s || 1); drawCitizen({ x: 0, y: 0, vx: 0, vy: 0, t, face: o.face || 1, look: 0, say: 0, down: 0, monk: true, charred: false, cast: 0, burnT: 0 }); c.restore(); } finally { ctx = old; }
  }
  function mnDrawJester(c, x, y, t, o) { // the same little-citizen drawing as the temple monk, dressed as the Jester
    o = o || {}; c.save(); c.translate(x, y + (o.still ? 0 : Math.sin(t * 2.4) * 1.2)); c.scale(o.s || 1, o.s || 1); const f = o.face || 1, sw = Math.sin(t * 3) * 1.4;
    if (!o.noShadow) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 9, 6, 2, 0, 0, Math.PI * 2); c.fill(); }
    c.scale(f, 1); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = '#6a2aa0'; c.fillRect(-3 + sw * .3, 4, 2.4, 5); c.fillStyle = '#e8b84a'; c.fillRect(.6 - sw * .3, 4, 2.4, 5); c.fillStyle = '#2a1a3a'; c.fillRect(-3.4 + sw * .3, 8, 3.2, 1.6); c.fillRect(.4 - sw * .3, 8, 3.2, 1.6);
    c.fillStyle = '#7a3ab8'; c.beginPath(); c.roundRect(-4.5, -4, 9, 10, 3); c.fill(); c.fillStyle = '#e8b84a'; for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(0, -3 + k * 4.4); c.lineTo(2.2, -.8 + k * 4.4); c.lineTo(0, 1.4 + k * 4.4); c.lineTo(-2.2, -.8 + k * 4.4); c.closePath(); c.fill(); }
    c.fillStyle = '#f6f0e0'; c.fillRect(-5.4, -3.6, 10.8, 1.8); c.fillStyle = '#f2c8a0'; c.fillRect(-6 + sw * .2, -3, 2, 5); c.fillRect(4 - sw * .2, -3, 2, 5);
    c.fillStyle = '#f8f2ea'; c.beginPath(); c.arc(0, -8, 4.2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#1b1b1b'; c.fillRect(1.4, -8.6, 1, 1.4); c.fillStyle = '#e83a5a'; c.beginPath(); c.arc(3.6, -7, 1, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#c0304a'; c.lineWidth = .8; c.beginPath(); c.arc(1, -6.4, 1.8, .3, Math.PI - .5); c.stroke();
    c.fillStyle = '#7a3ab8'; c.beginPath(); c.moveTo(-4.4, -11); c.quadraticCurveTo(-8, -15 + sw * .3, -10, -11 + sw); c.quadraticCurveTo(-5, -11.4, -1, -12); c.quadraticCurveTo(1, -17, 2.5, -14.6 - sw * .3); c.quadraticCurveTo(6, -17.6 - sw * .3, 8.6, -15.4 + sw); c.quadraticCurveTo(5.4, -11.4, 4.4, -11); c.closePath(); c.fill(); c.fillStyle = '#e8b84a'; c.beginPath(); c.arc(-10, -11 + sw, 1.2, 0, Math.PI * 2); c.arc(8.6, -15.4 + sw, 1.2, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function mnDrawSuper(c, x, y, t, o) { // a tiny hero dressed like Cenit: white suit, gold shoulders and sun, indigo cape
    o = o || {}; c.save(); c.translate(x, y + (o.still ? 0 : Math.sin(t * 2.4) * 1.2)); c.scale(o.s || 1, o.s || 1); const f = o.face || 1, sw = Math.sin(t * 3) * 1.4;
    if (!o.noShadow) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 9, 6, 2, 0, 0, Math.PI * 2); c.fill(); }
    c.scale(f, 1); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = '#3a3ea0'; c.beginPath(); c.moveTo(-3, -4); c.quadraticCurveTo(-9 - sw * .4, 2, -8 - sw, 9); c.lineTo(-1, 8); c.closePath(); c.fill(); c.fillStyle = '#9c2236'; c.beginPath(); c.moveTo(-3, -3); c.quadraticCurveTo(-7, 2, -6.4 - sw * .6, 8); c.lineTo(-2, 7); c.closePath(); c.fill();
    c.fillStyle = '#eceef6'; c.fillRect(-3 + sw * .3, 4, 2.4, 4); c.fillRect(.6 - sw * .3, 4, 2.4, 4); c.fillStyle = '#d4a93a'; c.fillRect(-3.4 + sw * .3, 7.2, 3.2, 2.2); c.fillRect(.4 - sw * .3, 7.2, 3.2, 2.2);
    c.fillStyle = '#f4f5fa'; c.beginPath(); c.roundRect(-4.5, -4, 9, 10, 3); c.fill(); c.fillStyle = '#d4a93a'; c.fillRect(-4.5, 3, 9, 1.6); c.beginPath(); c.arc(0, -.5, 2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#c0283a'; c.beginPath(); c.arc(0, -.5, .9, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f4f5fa'; c.fillRect(-6.4 + sw * .2, -3, 2, 5); c.fillRect(4.4 - sw * .2, -3, 2, 5); c.fillStyle = '#d4a93a'; c.beginPath(); c.arc(-5, -3.4, 2, 0, Math.PI * 2); c.arc(5, -3.4, 2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f0c9a4'; c.beginPath(); c.arc(0, -8, 4.2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#e6c25a'; c.beginPath(); c.arc(0, -8.6, 4.5, Math.PI * 1.02, Math.PI * 1.98); c.fill(); c.fillRect(-4.4, -9, 2, 2.6);
    c.fillStyle = '#fff'; c.fillRect(1.2, -8.6, 1.8, 1.5); c.fillStyle = '#2a4a8a'; c.fillRect(2.1, -8.4, .9, 1.1); c.strokeStyle = '#7a3a30'; c.lineWidth = .6; c.beginPath(); c.arc(1.8, -6.6, 1.2, .2, Math.PI - .7); c.stroke();
    c.restore();
  }
  function mnDrawMage(c, x, y, t, o) { // a tiny student wizard: indigo robe, pointed hat with a star, a little wand
    o = o || {}; c.save(); c.translate(x, y + (o.still ? 0 : Math.sin(t * 2.4) * 1.2)); c.scale(o.s || 1, o.s || 1); const f = o.face || 1, sw = Math.sin(t * 3) * 1.4;
    if (!o.noShadow) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 9, 6, 2, 0, 0, Math.PI * 2); c.fill(); }
    c.scale(f, 1); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = '#2a1a3a'; c.fillRect(-3 + sw * .3, 7, 3, 2); c.fillRect(.2 - sw * .3, 7, 3, 2);
    c.fillStyle = '#3a3aa8'; c.beginPath(); c.moveTo(-4, -4); c.lineTo(4, -4); c.lineTo(6, 8); c.lineTo(-6, 8); c.closePath(); c.fill(); c.fillStyle = '#e8b84a'; c.fillRect(-4.6, 2, 9.2, 1.4);
    c.fillStyle = '#f2c8a0'; c.fillRect(-6.2 + sw * .2, -3, 2, 4); c.fillRect(4.2 - sw * .2, -3, 2, 4);
    c.strokeStyle = '#8a5a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(6, 1); c.lineTo(10, -6); c.stroke(); c.fillStyle = '#fff6a0'; c.beginPath(); c.arc(10, -6.4, 1.3 + Math.sin(t * 6) * .3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f2c8a0'; c.beginPath(); c.arc(0, -8, 4.2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#1b1b1b'; c.fillRect(1.4, -8.6, 1, 1.4); c.strokeStyle = '#7a3a30'; c.lineWidth = .6; c.beginPath(); c.arc(1.8, -6.4, 1.2, .2, Math.PI - .7); c.stroke();
    c.fillStyle = '#4a2a98'; c.beginPath(); c.ellipse(0, -10.6, 7, 1.8, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(-4.4, -11); c.quadraticCurveTo(-1, -16, 1 + sw * .3, -21); c.quadraticCurveTo(3, -15, 4.4, -11); c.closePath(); c.fill(); c.fillStyle = '#ffd34a'; c.beginPath(); c.arc(-.4, -13.4, 1, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  const mnDrawOf = id => id === 'monk' ? mnDrawMonk : id === 'mage' ? mnDrawMage : id === 'super' ? mnDrawSuper : mnDrawJester;
  function drawMiniWorld(time) {
    if (!miniOn() || !MN.ready) return; mnDrawOf(minis.active)(ctx, MN.x, MN.y, time, { s: 1, face: dragon.face || 1 });
    for (const b of MN.beams) { const a = 1 - b.t / .25; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = b.mag ? `rgba(170,110,255,${.55 * a})` : `rgba(255,60,40,${.5 * a})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke(); ctx.strokeStyle = `rgba(255,245,230,${a})`; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); }
  }
  function drawMiniShot(a) {
    ctx.save(); ctx.translate(a.x, a.y); a.rot = (a.rot || 0) + .3;
    if (a.qi) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 10); g.addColorStop(0, 'rgba(235,250,255,.95)'); g.addColorStop(.5, 'rgba(120,190,255,.6)'); g.addColorStop(1, 'rgba(80,140,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(160,215,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-a.vx * .06, -a.vy * .06); ctx.stroke(); }
    else { ctx.rotate(a.rot); ctx.fillStyle = '#e8e2f0'; ctx.strokeStyle = '#2a1a4a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-8, -1.4); ctx.lineTo(6, -1.4); ctx.lineTo(10, 0); ctx.lineTo(6, 1.4); ctx.lineTo(-8, 1.4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a2aa0'; ctx.fillRect(-12, -2, 4, 4); ctx.fillStyle = '#e8b84a'; ctx.fillRect(-9, -2.4, 1.4, 4.8); }
    ctx.restore();
  }
  // ---------- the cabinet ----------
  const mnCss = document.createElement('style');
  mnCss.textContent = `
    #mnPanel { position: fixed; inset: 0; z-index: 71; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(60,28,100,.82), rgba(4,2,10,.95)); font-family: Georgia, 'Times New Roman', serif; animation: mcFade .3s both }
    #mnBox { position: relative; width: min(392px, 98vw); max-height: 98vh; overflow: auto; padding: 14px 10px 12px; border-radius: 20px; color: #f3e9d4; background: linear-gradient(180deg, #2f1f52 0%, #1d1236 50%, #120a24 100%); border: 3px solid #c8962e; box-shadow: 0 0 0 2px #3a2208, 0 14px 60px rgba(0,0,0,.75), inset 0 0 50px rgba(130,90,220,.2); animation: mcRise .45s cubic-bezier(.2,.9,.3,1) both }
    #mnTitle { text-align: center; font-size: 20px; font-style: italic; letter-spacing: .05em; background: linear-gradient(180deg, #fff2c0, #e8b84a 55%, #b8791e); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 3px rgba(0,0,0,.8)) }
    #mnSub { text-align: center; font-size: 9.5px; opacity: .65; margin: 1px 0 10px; letter-spacing: .22em; color: #d8c0ff }
    #mnRow { display: flex; gap: 8px; align-items: stretch }
    #mnInfo { flex: 1; min-width: 0; padding: 10px 10px; border-radius: 12px; background: linear-gradient(180deg, #f0e4c4, #dccba0); color: #2a1a0a; font-size: 11.5px; line-height: 1.4; box-shadow: 0 4px 14px rgba(0,0,0,.5), inset 0 0 0 1.5px rgba(120,80,20,.4); position: relative }
    #mnInfo .nm { font-size: 14px; font-weight: bold; color: #5a2a0a } #mnInfo .tg { font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; color: #8a5a2a; margin-bottom: 5px }
    #mnInfo .sk { margin: 5px 0; padding: 5px 7px; border-radius: 8px; background: rgba(120,80,20,.12) } #mnInfo .qt { margin-top: 6px; font-style: italic; color: #6a4a2a; font-size: 10.5px } #mnInfo .hint { color: #7a3a1a; font-size: 11px }
    #mnCab { flex: none; width: 188px; height: 394px; border-radius: 10px; display: block; box-shadow: 0 6px 18px rgba(0,0,0,.6) }
    #mnFoot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 12px 4px 0 }
    #mnEq { position: relative; overflow: hidden; padding: 9px 16px; border-radius: 999px; border: 2px solid #ffd98a; background: linear-gradient(180deg, #e8a030, #a85a10); color: #fff6dc; font: bold 13px system-ui, sans-serif; cursor: pointer; box-shadow: 0 3px 0 #4a2606, 0 6px 14px rgba(0,0,0,.5); text-shadow: 0 1px 2px rgba(0,0,0,.6) }
    #mnEq:disabled { opacity: .45; filter: grayscale(.7); cursor: default }
    #mnBack { padding: 9px 14px; border-radius: 999px; border: 2px solid #9a86c8; background: linear-gradient(180deg, #3a2a5c, #241840); color: #e8dcff; font: bold 13px system-ui, sans-serif; cursor: pointer }`;
  document.head.appendChild(mnCss);
  const mnEl = document.createElement('div'); mnEl.id = 'mnPanel';
  mnEl.innerHTML = `<div id="mnBox"><div id="mnTitle">✦ Minis ✦</div><div id="mnSub">COMPAÑEROS QUE GANASTE EN TUS AVENTURAS</div><div id="mnRow"><div id="mnInfo"></div><canvas id="mnCab" width="376" height="788"></canvas></div><div id="mnFoot"><button id="mnBack">← Volver</button><button id="mnEq">Equipar</button></div></div>`;
  document.body.appendChild(mnEl);
  const mnInfo = mnEl.querySelector('#mnInfo'), mnCab = mnEl.querySelector('#mnCab'), mnCtx = mnCab.getContext('2d'), mnEq = mnEl.querySelector('#mnEq');
  let mnSel = 0, mnRaf = 0, mnOpenT = 0; const mnSlots = [{ id: 'monk', y: 62 }, { id: 'jester', y: 156 }, { id: 'super', y: 250 }, { id: 'mage', y: 344 }];
  function mnRender() {
    const it = mnSlots[mnSel], def = MN_DEF[it.id];
    if (!def) { mnInfo.innerHTML = `<div class="nm">???</div><div class="tg">Aún sin compañero</div><div class="sk">Un hueco vacío en el mueble. Algún jefe dejará algo aquí...</div><div class="hint">Vuelve cuando derrotes a más enemigos.</div>`; mnEq.disabled = true; mnEq.textContent = 'Equipar'; return; }
    const own = minis.owned[it.id];
    mnInfo.innerHTML = `<div class="nm">${def.ico} ${def.name}</div><div class="tg">${def.tag}</div>${own ? def.skills.map(s => `<div class="sk">${s}</div>`).join('') + `<div class="qt">${def.quote}</div>` : `<div class="sk">Todavía no lo tienes.</div><div class="hint">🔒 ${def.from}.</div>`}`;
    mnEq.disabled = !own; mnEq.textContent = !own ? 'Bloqueado' : minis.active === it.id ? 'Quitar' : 'Equipar';
  }
  function mnLoop(ts) {
    if (mnEl.style.display !== 'flex') return; const t = ts / 1000, c = mnCtx; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 188, 394);
    // the cabinet: dark walnut, a velvet back and three shelves with lamps
    c.fillStyle = '#3a2210'; c.fillRect(0, 0, 188, 394); const bk = c.createLinearGradient(0, 0, 0, 394); bk.addColorStop(0, '#4a1a5a'); bk.addColorStop(1, '#241038'); c.fillStyle = bk; c.fillRect(9, 9, 170, 376);
    c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 1; for (let x = 18; x < 180; x += 14) { c.beginPath(); c.moveTo(x, 9); c.lineTo(x - 5, 385); c.stroke(); }
    mnSlots.forEach((s, i) => { const y = s.y, own = MN_DEF[s.id] && minis.owned[s.id], sel = i === mnSel;
      const lg = c.createRadialGradient(94, y - 24, 4, 94, y - 24, 66); lg.addColorStop(0, own ? 'rgba(255,200,110,.38)' : 'rgba(180,150,230,.14)'); lg.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = lg; c.fillRect(9, y - 80, 170, 100);
      c.fillStyle = '#7a4a22'; c.fillRect(6, y + 16, 176, 9); c.fillStyle = '#a8703a'; c.fillRect(6, y + 16, 176, 3); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(9, y + 25, 170, 6);
      c.fillStyle = '#8a2a8a'; c.strokeStyle = '#e8b84a'; c.lineWidth = 1; c.beginPath(); c.ellipse(94, y + 14, 30, 7, 0, 0, 6.3); c.fill(); c.stroke();
      if (sel) { c.strokeStyle = `rgba(255,220,130,${.55 + .25 * Math.sin(t * 4)})`; c.lineWidth = 2; c.beginPath(); c.roundRect(24, y - 62, 140, 82, 10); c.stroke(); }
      if (own) { mnDrawOf(s.id)(c, 94, y - 4, t + i, { s: 2.1, noShadow: true }); if (minis.active === s.id) { c.fillStyle = '#9fffb4'; c.font = 'bold 9px system-ui'; c.textAlign = 'center'; c.fillText('✔ EQUIPADO', 94, y - 64); } }
      else { c.save(); c.globalAlpha = .55; c.fillStyle = '#0e0818'; c.beginPath(); c.ellipse(94, y - 4, 16, 20, 0, 0, 6.3); c.fill(); c.fillStyle = '#b8a0e8'; c.font = 'bold 22px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 94, y - 5 + Math.sin(t * 2 + i) * 2); c.restore(); } });
    c.strokeStyle = '#2a1608'; c.lineWidth = 6; c.strokeRect(3, 3, 182, 388); c.strokeStyle = '#c8962e'; c.lineWidth = 1.5; c.strokeRect(5.5, 5.5, 177, 383);
    mnRaf = requestAnimationFrame(mnLoop);
  }
  function mnOpen() { mnSel = Math.max(0, MN_IDS.findIndex(k => minis.owned[k])); resetJoy(); fireHeld = false; shopOpen = true; mnEl.style.display = 'flex'; mnRender(); mnRaf = requestAnimationFrame(mnLoop); }
  function mnClose(toMerchant) { mnEl.style.display = 'none'; cancelAnimationFrame(mnRaf); if (toMerchant) { shopOpen = false; mcOpen(); } else { shopOpen = false; MC.cool = true; } }
  mnCab.addEventListener('click', e => { const r = mnCab.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 394; let best = 0, bd = 1e9; mnSlots.forEach((s, i) => { const dd = Math.abs(y - (s.y - 20)); if (dd < bd) { bd = dd; best = i; } }); mnSel = best; mcSnd('hi'); mnRender(); });
  mnEq.addEventListener('click', () => { const it = mnSlots[mnSel]; if (!minis.owned[it.id]) return; minis.active = minis.active === it.id ? null : it.id; miniSave(); mcSnd('coin'); mnRender(); });
  mnEl.querySelector('#mnBack').addEventListener('click', () => mnClose(true));
  mnEl.addEventListener('click', e => { if (e.target === mnEl) mnClose(false); });
  // ---------- the little tutorial the first time you win a mini ----------
  const mnTutEl = document.createElement('div'); mnTutEl.style.cssText = 'position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(4,2,12,.8);font-family:Georgia,serif';
  mnTutEl.innerHTML = `<div style="width:min(340px,92vw);padding:16px;border-radius:18px;background:linear-gradient(180deg,#2f1f52,#160c2c);border:3px solid #c8962e;color:#f3e9d4;box-shadow:0 12px 50px rgba(0,0,0,.7);animation:mcRise .45s both"><div style="text-align:center;font-size:19px;font-style:italic;color:#ffd98a;margin-bottom:2px">✦ ¡Ganaste tu primer mini! ✦</div><div style="text-align:center;font-size:11px;opacity:.7;margin-bottom:10px">Así los encuentras y los equipas</div><canvas id="mnTutCv" width="240" height="96" style="display:block;margin:0 auto 8px;width:120px;height:48px"></canvas>
    <div style="font-size:13px;line-height:1.45;background:linear-gradient(180deg,#f0e4c4,#dccba0);color:#2a1a0a;border-radius:12px;padding:10px 12px;box-shadow:inset 0 0 0 1.5px rgba(120,80,20,.4)"><div>1️⃣ En la <b>mazmorra</b>, en calma, aparece el <b>Mercader</b> en la pared de arriba.</div><div style="margin-top:5px">2️⃣ Pisa su <b>alfombra roja</b> para abrir su mercado.</div><div style="margin-top:5px">3️⃣ Entra a <b>🗝️ Trastienda</b> y toca <b>🧸 Minis</b>.</div><div style="margin-top:5px">4️⃣ Toca a tu mini y pulsa <b>Equipar</b>. ¡Solo uno a la vez!</div></div>
    <button id="mnTutOk" style="display:block;margin:12px auto 0;padding:9px 26px;border-radius:999px;border:2px solid #ffd98a;background:linear-gradient(180deg,#e8a030,#a85a10);color:#fff6dc;font:bold 13px system-ui;cursor:pointer;box-shadow:0 3px 0 #4a2606">¡Entendido!</button></div>`;
  document.body.appendChild(mnTutEl);
  function mnTutorial() { resetJoy(); fireHeld = false; shopOpen = true; mnTutEl.style.display = 'flex'; const cv = mnTutEl.querySelector('#mnTutCv'), c = cv.getContext('2d'); let raf; const loop = ts => { if (mnTutEl.style.display !== 'flex') return; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 120, 48); let k = 0; for (const id of MN_IDS) if (minis.owned[id]) { mnDrawOf(id)(c, 60 + k * 30 - (MN_IDS.filter(i => minis.owned[i]).length - 1) * 15, 30, ts / 1000, { s: 1.5 }); k++; } raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); MC.hint = 14; }
  mnTutEl.querySelector('#mnTutOk').addEventListener('click', () => { mnTutEl.style.display = 'none'; shopOpen = false; });
