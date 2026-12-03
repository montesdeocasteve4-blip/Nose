  // ---------- Input ----------
  const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0, active: false };
  const keys = {};
  let fireHeld = false, clawPressed = false;
  function hideHint() {}
  // ---------- Attack loadout: button 1 = base attack, 2 and 3 = skills, 4 = ultimate ----------
  const ATK = {
    fire: { ico: '🔥', name: 'Lanzallamas', cat: 'base', desc: 'Tu aliento de fuego. Mantén pulsado.' },
    storm: { ico: '⚡', name: 'Llama eléctrica', cat: 'base', desc: 'Una versión de tu aliento: en vez de llamas dispara rayos que se fijan en enemigos delante de ti, dentro de un cono (1 rayo, y 2 al mejorarla). +30% de daño. No empuja: solo vuelve lentos a quienes golpea mientras los atacas. Se cambia por el ataque base. Premio por vencer a Zeus.' },
    potion: { ico: '🧪', name: 'Vida en una botella', cat: 'skill', desc: 'Bebes de una botella y recuperas el 10% de tu vida máxima, incluso en pleno combate. Enfriamiento 25 s.' },
    bite: { ico: '🦈', name: 'Mordida del Mar', cat: 'skill', desc: 'Un tiburón de agua te envuelve y sales disparado a morder a tu enemigo más cercano. Lo repites 2 veces seguidas. Es la versión pequeña del ataque del Señor de las Mareas. Le pertenecía a él... hasta que Poseidón lo desterró: en el océano solo puede haber un señor.' },
    tail: { ico: '🌀', name: 'Cola', cat: 'skill', desc: 'Giras sobre ti mismo y azotas con la cola a todos los que tengas cerca: daño y los deja aturdidos un momento. Enfriamiento 8 s. Es la cola del Campeón del ring: el mercader la vende a quien tiene su trofeo.' },
    claw: { ico: '🐾', name: 'Garra', cat: 'skill', desc: 'Un zarpazo corto. Enfriamiento de 1 s.' },
    fly: { ico: '🪽', name: 'Vuelo', cat: 'skill', desc: 'Saltas sobre el enemigo más cercano y lo golpeas al caer.' },
    banner: { ico: '🚩', name: 'Estandarte del Dragón', cat: 'skill', desc: 'Planta un estandarte 15 s: cada 2 s sale un esqueleto (espadachín o arquero) al azar, máximo 3. Espadachín: 25% de tu vida y 20% de tu daño base. Arquero: 20% de tu vida y 25% de tu daño base. Enfriamiento 15 s (30 s desde que lo usas).' },
    awake: { ico: '🐉', name: 'Despertar', cat: 'ulti', desc: 'Tu ulti: una forma de dragón mucho más poderosa. Se carga golpeando.' },
  };
  let atkOwn = { banner: false, bite: false, potion: false, storm: false, tail: false }, LO = { s1: 'fire', s2: 'claw', s3: 'fly' };
  try { const o = JSON.parse(localStorage.getItem(SK('atk')) || 'null'); if (o) { atkOwn.banner = !!o.banner; atkOwn.bite = !!o.bite; atkOwn.potion = !!o.potion; atkOwn.storm = !!o.storm; atkOwn.tail = !!o.tail; if (o.s1 === 'storm' && o.storm) LO.s1 = 'storm'; const okS = ['claw', 'fly', 'banner', 'bite', 'potion', 'tail']; if (okS.includes(o.s2) && okS.includes(o.s3) && o.s2 !== o.s3) { LO.s2 = o.s2; LO.s3 = o.s3; } } } catch (e) {}
  for (const k of ['banner', 'bite', 'potion', 'tail']) if (!atkOwn[k]) { if (LO.s2 === k) LO.s2 = [LO.s3 === 'claw' ? 'fly' : 'claw'][0]; if (LO.s3 === k) LO.s3 = LO.s2 === 'claw' ? 'fly' : 'claw'; }
  // Attack levels (flamethrower and claw): each upgrade costs coins and needs a wave you have already reached. The stronger the skill, the more it costs (the shark bite is sold for 7000, so its levels cost more than that).
  const ATK_LV_COST = { fire: [0, 0, 4000, 12000], claw: [0, 0, 5000, 14000], banner: [0, 0, 6000, 16000], fly: [0, 0, 6500, 17000], storm: [0, 0, 8500, 21000], awake: [0, 0, 10000, 26000], bite: [0, 0, 12000, 24000], potion: [0, 0, 4500, 9500] }, ATK_LV_WAVE = { fire: [0, 0, 10, 20], claw: [0, 0, 15, 25], banner: [0, 0, 15, 30], bite: [0, 0, 15, 25], potion: [0, 0, 15, 25], fly: [0, 0, 15, 25], awake: [0, 0, 18, 30], storm: [0, 0, 15, 25] };
  const ATK_LV_TXT = { storm: ['Dispara 1 rayo a la vez', 'Dispara 2 rayos a la vez', '+20% de daño · a veces cae un mini rayo sobre alguien a la vista mientras disparas'], potion: ['Cura 10% de tu vida', '+10% de curación (cura 20%)', '+5% de curación (cura 25%) · recibes un 20% menos de daño durante 3 s'], fly: ['Base', '+20% daño · -5% enfriamiento', '+30% daño · +25% área · -10% enfriamiento · deja un cráter'], awake: ['35 golpes · 8 bolas de fuego', '25 golpes · 10 bolas de fuego', '22 golpes · bolas azules: +20% daño y dejan quemado 3 s'], fire: ['Base', '+35% daño · llama azul', 'hasta +150% daño al seguir quemando'], claw: ['Base', '-30% enfriamiento · +15% daño', '+40% daño · +20% área'], banner: ['Base', '+10% vida/daño espadachines · +2 s', 'Los esqueletos se quedan · +5% vida/daño · empuje'], bite: ['Base', '-15% enfriamiento · +40% daño', '3 mordidas más rápidas · -10% enfriamiento · +10% daño · tiburón eléctrico'] };
  let atkLv = { fire: 1, claw: 1, banner: 1, bite: 1, potion: 1, fly: 1, awake: 1, storm: 1 }, bestWave = 0, goldLast = -1;
  try { const o = JSON.parse(localStorage.getItem(SK('atk')) || 'null'); if (o && o.lv) { atkLv.fire = Math.max(1, Math.min(3, o.lv.fire | 0 || 1)); atkLv.claw = Math.max(1, Math.min(3, o.lv.claw | 0 || 1)); atkLv.banner = Math.max(1, Math.min(3, o.lv.banner | 0 || 1)); atkLv.bite = Math.max(1, Math.min(3, o.lv.bite | 0 || 1)); atkLv.potion = Math.max(1, Math.min(3, o.lv.potion | 0 || 1)); atkLv.fly = Math.max(1, Math.min(3, o.lv.fly | 0 || 1)); atkLv.awake = Math.max(1, Math.min(3, o.lv.awake | 0 || 1)); atkLv.storm = Math.max(1, Math.min(3, o.lv.storm | 0 || 1)); } } catch (e) {}
  try { bestWave = parseInt(localStorage.getItem(SK('best')) || '0') || 0; } catch (e) {} // (the dungeon also keeps it growing as you play: see the wave loop)
  function loadGold() { try { return Math.max(0, parseInt(localStorage.getItem(SK('gold')) || '0') || 0); } catch (e) { return 0; } }
  const plainAtk = () => !!(endless || arena || dsAny() || cmoOn()); // the base dragon (infinite mode, arena...) has level 1 attacks
  const fireLv = () => plainAtk() ? 1 : atkLv.fire, clawLv = () => plainAtk() ? 1 : atkLv.claw, bannerLv = () => plainAtk() ? 1 : atkLv.banner, biteLv = () => plainAtk() ? 1 : atkLv.bite, potionLv = () => plainAtk() ? 1 : atkLv.potion, flyLv = () => plainAtk() ? 1 : atkLv.fly, awakeLv = () => plainAtk() ? 1 : atkLv.awake, stormLv = () => plainAtk() ? 1 : atkLv.storm;
  const awakeHits = () => cmoOn() || finR2() ? 10 : [35, 25, 22][awakeLv() - 1], flyCdMax = () => 6 * [1, .95, .9][flyLv() - 1]; // hits that charge the ulti, and the cooldown of the flight, by level
  const clawCdMax = () => dsAny() ? 3.2 : CLAW_CD * (clawLv() >= 2 ? .7 : 1), clawRange = () => CLAW_RANGE * (clawLv() >= 3 ? 1.2 : 1) * (olyPw('claw') ? 1.55 : 1) * (cmoFree() ? 2.6 : 1), clawDmgMul = () => (clawLv() >= 3 ? 1.4 : clawLv() >= 2 ? 1.15 : 1);
  function fireDmgMul(h, dt) { if (h.fireSrc !== 'dragon') return 1; const L = fireLv(); if (L < 2) return 1; if (L < 3) return 1.35; h.fireT = (h.fireT || 0) + dt; return 1.35 + Math.min(1.15, h.fireT / 3 * 1.15); } // lv3: up to 2.5x the base damage the longer it keeps burning
  function saveAtk() { try { localStorage.setItem(SK('atk'), JSON.stringify({ banner: atkOwn.banner, bite: atkOwn.bite, potion: atkOwn.potion, storm: atkOwn.storm, tail: atkOwn.tail, s1: LO.s1, s2: LO.s2, s3: LO.s3, lv: atkLv })); } catch (e) {} }
  const stormOn = () => !plainAtk() && LO.s1 === 'storm' && atkOwn.storm; // the electric flame replaces the base attack
  const loSkill = sl => (arena || dsAny() || cmoOn()) ? (sl === 's2' ? 'claw' : 'fly') : LO[sl]; // (in Dungeon Story the only extra skill is the claw)
  const bootAt = performance.now(), inputReady = () => performance.now() - bootAt > 1200; // the tap that opened the page can land on a button as it loads: ignore the skill buttons for the first moment
  function pressSlot(sl) { if (!inputReady() || (dsAny() && !(dgOn() && DS.dl >= 5 && sl === 's2'))) return; const k = loSkill(sl); if (k === 'claw') clawPressed = true; else if (k === 'fly') flyPressed = true; else if (k === 'banner') bannerPressed = true; else if (k === 'bite') bitePressed = true; else if (k === 'potion') potionPressed = true; else if (k === 'tail') tailPressed = true; }

  const resetJoy = () => { joy.id = null; joy.active = false; joy.x = joy.y = 0; };
  cv.addEventListener('touchstart', e => {
    // if the finger that was steering is no longer on the screen (its "lift" got lost), free the stick
    if (joy.id !== null && ![...e.touches].some(t => t.identifier === joy.id)) resetJoy();
    for (const t of e.changedTouches) {
      if ((joy.id === null || Math.hypot(joy.x, joy.y) < 0.3) && t.clientX < W * 0.6) { // a resting finger (thumb, palm) gives the stick to the new one
        joy.id = t.identifier; joy.ox = t.clientX; joy.oy = t.clientY; joy.x = 0; joy.y = 0; joy.active = true;
        hideHint();
      }
    }
    e.preventDefault();
  }, { passive: false });
  cv.addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) {
        let dx = t.clientX - joy.ox, dy = t.clientY - joy.oy;
        const max = 50, d = Math.hypot(dx, dy);
        if (d > max) { dx = dx / d * max; dy = dy / d * max; }
        joy.x = dx / max; joy.y = dy / max;
      }
    }
    e.preventDefault();
  }, { passive: false });
  const endTouch = e => {
    for (const t of e.changedTouches) if (t.identifier === joy.id) { joy.id = null; joy.active = false; joy.x = joy.y = 0; }
  };
  cv.addEventListener('touchend', endTouch);
  cv.addEventListener('touchcancel', endTouch);
  window.addEventListener('touchend', e => { if (joy.id !== null && ![...e.touches].some(t => t.identifier === joy.id)) resetJoy(); });
  window.addEventListener('blur', () => { resetJoy(); fireHeld = false; for (const k in keys) keys[k] = false; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); } });

  const fireOn = e => { fireHeld = true; fireBtn.classList.add('on'); hideHint(); e.preventDefault(); if (navigator.vibrate) navigator.vibrate(15); };
  const fireOff = e => { fireHeld = false; fireBtn.classList.remove('on'); e.preventDefault(); };
  fireBtn.addEventListener('touchstart', fireOn, { passive: false });
  fireBtn.addEventListener('touchend', fireOff, { passive: false });
  fireBtn.addEventListener('touchcancel', fireOff, { passive: false });
  fireBtn.addEventListener('mousedown', fireOn);
  const clawBtn = document.getElementById('clawBtn');
  const clawCdEl = document.getElementById('clawCd');
  const awakeBtn = document.getElementById('awakeBtn');
  const upBtnEl = document.getElementById('upBtn'), minBtnEl = document.getElementById('minBtn'), quickSumEl = document.getElementById('quickSum');
  let awakePressed = false, flyPressed = false;
  const flyBtn = document.getElementById('flyBtn'), flyCdEl = document.getElementById('flyCd');
  const flyOn = e => { e.preventDefault(); pressSlot('s3'); };
  flyBtn.addEventListener('touchstart', flyOn, { passive: false });
  flyBtn.addEventListener('mousedown', flyOn);
  const awakeOn = e => { e.preventDefault(); if (inputReady() && !dsAny()) awakePressed = true; };
  awakeBtn.addEventListener('touchstart', awakeOn, { passive: false });
  awakeBtn.addEventListener('mousedown', awakeOn);
  const clawOn = e => { pressSlot('s2'); clawBtn.classList.add('on'); hideHint(); e.preventDefault(); };
  const clawOff = e => { clawBtn.classList.remove('on'); e.preventDefault(); };
  clawBtn.addEventListener('touchstart', clawOn, { passive: false });
  clawBtn.addEventListener('touchend', clawOff, { passive: false });
  clawBtn.addEventListener('mousedown', clawOn);
  clawBtn.addEventListener('mouseup', clawOff);
  window.addEventListener('mouseup', () => { fireHeld = false; fireBtn.classList.remove('on'); });
  window.addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key === ' ') { fireHeld = true; hideHint(); } if (e.key.toLowerCase() === 'x' && !e.repeat) pressSlot('s2'); if (e.key.toLowerCase() === 'c' && !e.repeat) awakePressed = true; if (e.key.toLowerCase() === 'v' && !e.repeat) pressSlot('s3'); });
  window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; if (e.key === ' ') fireHeld = false; });
  document.getElementById('again').addEventListener('click', () => reset()); // back home: from your last rest point
  // ---------- playing on a computer: every button has a key ----------
  const PC = window.matchMedia && matchMedia('(pointer: fine)').matches;
  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase(), $ = id => document.getElementById(id);
    if ([' ', 'tab', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
    if (e.repeat) return;
    const ok = el => el && !el.hidden && !el.disabled && el.offsetParent !== null;
    const md = el => { if (ok(el)) el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); };
    const cl = el => { if (ok(el)) el.click(); };
    if (k === 'escape') { // close whatever is open
      if (shopOpen) { closeShop(); return; }
      if (endless && endless.paused) { cl($('epGo')); return; }
      if (endless && !endless.picking) { openEndlessPause(); return; }
      return;
    }
    if (endless && endless.picking && /^[1-3]$/.test(k)) { const c = document.querySelectorAll('#epCards .ep-card')[+k - 1]; if (c) c.click(); return; }
    if (k === 'p' && endless) { if (endless.paused) cl($('epGo')); else openEndlessPause(); return; }
    if (shopOpen) return;
    if (/^[1-4]$/.test(k)) cl(qs[KINDS[+k - 1]]); // summon a minion
    else if (k === 'e') cl(document.getElementById('chestBtn'));
  });
  if (PC) setTimeout(() => say('⌨️ WASD o flechas: moverte · Espacio: fuego · X: rasguño · V: volar · C: despertar', '#9fe3c0', true), 1500);

  // ---------- Panels ----------
  const UPGRADES = [
    { id: 'hp', ico: '❤️', name: 'Más vida', desc: '+20 de vida máxima.', base: 4,
      apply: () => { dragon.maxHp += 20; dragon.hp += 20; } },
    { id: 'stamina', ico: '🔥', name: 'Más stamina', desc: 'Puedes mantener el fuego más tiempo.', base: 4, apply: () => {} },
    { id: 'dmg', ico: '⚔️', name: 'Daño+', desc: '+20% de daño de fuego y rasguño.', base: 5, apply: () => {} },
    { id: 'regen', ico: '💚', name: 'Regeneración', desc: 'Recuperas vida poco a poco.', base: 6, apply: () => {} },
  ];
  const MINION_KILL = 12; // test game: your damage against ordinary minions (never bosses or mini-bosses)
  const DMG_X_STEPS = [1, 2, 3, 5, 10, 25, 50, 100, 1000]; // test game: pick a multiplier for your base damage
  const UP_MAX = PROFILE === 'test' ? 45 : 10; // the test game goes up to level 45
  const UP_BASE = { hp: 8, stamina: 8, dmg: 10, regen: 12 }; // the original prices
  let topWave = 0; // highest dungeon wave reached in this run
  const upCap = () => 5 + topWave; // 5 upgrades to start, and 1 more for every wave
  const upTotal = () => up.hp + up.stamina + up.dmg + up.regen;
