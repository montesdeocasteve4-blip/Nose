  // ---------- Sound effects ----------
  const sfxLast = {};
  function fxTone(type, f0, f1, t, dur, vol) {
    const ac = music.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(music.fx); o.start(t); o.stop(t + dur + 0.05);
  }
  function fxNoise(t, dur, vol, type, f0, f1) {
    const ac = music.ac, b = ac.createBuffer(1, Math.max(1, Math.floor(ac.sampleRate * dur)), ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = b; f.type = type; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.value = vol; src.connect(f); f.connect(g); g.connect(music.fx); src.start(t);
  }
  function sfx(name) {
    if (cfg.sfx === false || !music.ac || music.ac.state !== 'running') return;
    const now = music.ac.currentTime, gap = { fire: .11, hit: .06, coin: .045, claw: .1, kill: .05, hurt: .15, portal: .3, pick: .1, cheer: .25 }[name] || .05;
    if (sfxLast[name] && now - sfxLast[name] < gap) return;
    sfxLast[name] = now;
    const t = now + 0.005;
    try {
      switch (name) {
        case 'fire': fxNoise(t, .16, .07, 'bandpass', 700 + Math.random() * 400, 400); break;
        case 'claw': fxNoise(t, .09, .16, 'highpass', 2500, 5000); fxTone('square', 900, 380, t, .06, .04); break;
        case 'hit': fxTone('sine', 190, 70, t, .09, .28); fxNoise(t, .04, .08, 'lowpass', 1600); break;
        case 'hurt': fxTone('square', 420, 140, t, .18, .1); fxNoise(t, .08, .1, 'lowpass', 900); break;
        case 'kill': fxTone('triangle', 520, 110, t, .26, .14); fxNoise(t, .16, .07, 'lowpass', 1400, 300); break;
        case 'coin': fxTone('square', 1320, 1320, t, .05, .045); fxTone('square', 1760, 1760, t + .05, .08, .045); break;
        case 'pick': fxTone('triangle', 880, 1320, t, .14, .12); break;
        case 'summon': fxTone('sine', 200, 620, t, .42, .12); fxTone('triangle', 300, 900, t, .42, .05); break;
        case 'fly': fxNoise(t, .38, .14, 'bandpass', 400, 1700); break;
        case 'portal': fxTone('sine', 80, 170, t, .6, .18); fxNoise(t, .5, .05, 'lowpass', 500, 1200); break;
        case 'brazier': fxNoise(t, .7, .2, 'lowpass', 500, 2400); fxTone('sine', 90, 60, t, .5, .2); break;
        case 'chest':
          fxTone('sawtooth', 110, 190, t, .25, .05);
          [660, 880, 1320, 1760].forEach((f, i) => fxTone('triangle', f, f, t + .28 + i * .07, .2, .1));
          fxNoise(t + .3, .5, .04, 'highpass', 6000); break;
        case 'cheer':
          for (let i = 0; i < 3; i++) fxNoise(t + i * .07, .35, .07, 'bandpass', 900 + Math.random() * 700);
          fxTone('sine', 1800, 2700, t + .1, .3, .04); break;
      }
    } catch (e) {}
  }
  let townArm = false, resetArm = false; // "Reiniciar juego" asks for a second tap before wiping everything
  let realBackup = null; // your real upgrades, while the realistic dragon travels
  function saveCfg() { try { localStorage.setItem(SK('cfg'), JSON.stringify(cfg)); } catch (e) {} }
  const BIG_HP = 10000;
  function applyBigHp(on) { // practice mode: the dragon gets 900 life (upgrades still add on top)
    const base = 100 + 20 * up.hp, big = BIG_HP + 20 * up.hp;
    dragon.maxHp = on ? big : base;
    dragon.hp = on ? dragon.maxHp : Math.min(dragon.hp, dragon.maxHp);
  }
  let runSkipped = false;
  function startAtWave(n) {
    reset(); runSkipped = true;
    calm = false; brazier.lit = true; brazier.heat = 1;
    wave = n - 1; nextHeroIn = 2;
    if (n > 5) goblinUnlocked = true;
    if (cfg.gift) { minionStore = { sword: 1, bow: 1, heal: 1, shield: 1 }; updateBadge(); }
    // catch up: 1 upgrade every 3 skipped waves, +1 minion level every 4
    const skipped = n - 1, ups = Math.floor(skipped / 3), lv = Math.floor(skipped / 4);
    const order = ['hp', 'stamina', 'dmg', 'regen'];
    let given = 0;
    for (let i = 0; given < ups && i < 40; i++) { const k = order[i % 4]; if (up[k] < UP_MAX) { up[k]++; given++; } }
    dragon.maxHp = (cfg.bigHp ? BIG_HP : 100) + 20 * up.hp; dragon.hp = dragon.maxHp;
    say(`Empiezas en la oleada ${n}` + (given ? ` · +${given} mejoras` : '') );
  }
  let incArmAt = -1e9, incResetAt = -1e9; // (when the Incursions were last reset: the button shows it for a moment)
  let cfgTab = 'partida'; // (which tab of the settings is open: it is remembered while you play)
  function renderConfig() {
    shopGold.textContent = '';
    shopItems.innerHTML = ''; shopEl.classList.add('cfgmode');
    const row = (ico, name, desc, btnText, onClick, extra) => {
      const r = document.createElement('div'); r.className = 'item';
      r.innerHTML = `<div class="ico">${ico}</div><div class="info"><div class="name">${name}</div><div class="desc">${desc}</div></div>`;
      if (extra) r.querySelector('.info').appendChild(extra);
      if (btnText) { const b = document.createElement('button'); b.textContent = btnText; b.addEventListener('click', onClick); r.appendChild(b); }
      shopItems.appendChild(r); return r;
    };
    const sec = t => { const h = document.createElement('div'); h.className = 'cfg-sec'; h.textContent = t; shopItems.appendChild(h); };
    const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
    // ----- the tabs, like the menu of a game -----
    const TABS = [['partida', '🎮', 'Partida'], ['sonido', '🔊', 'Sonido'], ['controles', '🕹️', 'Teclas'], ['extras', '🎓', 'Extras'], ['datos', '💾', 'Datos']].concat(PROFILE === 'test' ? [['trucos', '🛠️', 'Trucos']] : []);
    if (!TABS.some(t => t[0] === cfgTab)) cfgTab = 'partida';
    const tb = el('div', 'cfg-tabs'); for (const [id, ico, name] of TABS) { const b = el('button', 'cfg-tab' + (cfgTab === id ? ' on' : ''), `<span>${ico}</span><b>${name}</b>`); b.addEventListener('click', () => { if (cfgTab === id) return; cfgTab = id; try { sfx('pick'); } catch (e) {} renderConfig(); const pn = shopEl.querySelector('.panel'); if (pn) pn.scrollTop = 0; }); tb.appendChild(b); } shopItems.appendChild(tb);
    const tog = (ico, name, desc, on, fn) => { const r = row(ico, name, desc); r.classList.add('cfg-togrow'); const b = el('button', 'cfg-sw' + (on ? ' on' : ''), '<i></i>'); b.setAttribute('aria-label', name); b.addEventListener('click', fn); r.appendChild(b); return r; };
    const slider = (r, val, fn) => { const w = el('div', 'cfg-slide'), i = el('input'); i.type = 'range'; i.min = 0; i.max = 100; i.value = Math.round(val * 100); const n = el('b', '', i.value + '%'); i.addEventListener('input', () => { n.textContent = i.value + '%'; fn(i.value / 100); }); w.append(i, n); r.querySelector('.info').appendChild(w); };
    if (cfgTab === 'partida') {
      const lv = Math.max(1, up.lv || 1), need = lv >= LV_MAX ? 0 : lvNeed(lv), xp = Math.floor(up.xp || 0), pct = need ? Math.min(100, xp / need * 100) : 100;
      const PN = { normal: 'Partida principal', slot2: 'Partida 2', fresh: 'Normal de prueba', test: 'Modo test' };
      const hero = el('div', 'cfg-hero', `<div class="cfg-badge"><small>NV</small><b>${lv}</b></div><div class="cfg-hinfo"><div class="cfg-hname">🐉 Dragoncito</div><div class="cfg-hprof">${PN[PROFILE] || PROFILE}</div><div class="cfg-xp"><div style="width:${pct}%"></div></div><div class="cfg-hxp">${need ? `${xp} / ${need} XP` : 'Nivel máximo'}${BR.wave > 0 ? ` · 🚩 Oleada ${BR.wave}` : ''}</div></div>`);
      shopItems.appendChild(hero);
      sec('Progreso');
    { let arm = 0; const lv = Math.max(1, up.lv || 1);
      row('⭐', 'Tu experiencia', 'Se guarda sola: al morir o recargar sigues con tu nivel. Aquí puedes volver a empezar desde el nivel 1.', 'Reiniciar a nivel 1', function () { if (Date.now() - arm < 2000) { resetXp(); renderConfig(); return; } arm = Date.now(); this.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (this.isConnected && Date.now() - arm >= 1950) this.textContent = 'Reiniciar a nivel 1'; }, 2100); }); }
    { let arm = 0; row('🚩', 'Oleada guardada', BR.wave > 0 ? `Tu último punto de descanso: oleada ${BR.wave}. Se conserva aunque recargues la página.` : 'Todavía no hay ninguna. Se guarda al superar cada 5 oleadas.', BR.wave > 0 ? 'Borrar' : '', function () { if (Date.now() - arm < 2000) { BR.wave = 0; brSave(); renderConfig(); return; } arm = Date.now(); this.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (this.isConnected && Date.now() - arm >= 1950) this.textContent = 'Borrar'; }, 2100); }); }
    sec('Ranuras de partida');
    const prof = document.createElement('div'); prof.className = 'prof-grid';
    for (const [id, ico, name, desc] of [['normal', '🎮', 'Normal', 'Tu partida de siempre: aquí se guardan tus cosas.'], ['slot2', '💾', 'Partida 2', 'Una segunda partida normal, guardada aparte de la tuya.'], ['fresh', '🌱', 'Normal de prueba', 'Se juega normal, pero siempre empieza desde cero. No toca tus cosas.'], ['test', '🛠️', 'Test', 'Con trucos para probar. Guardado aparte.']].filter(([id]) => CHEATS || id !== 'test')) {
      const b = document.createElement('button'); b.className = 'prof' + (PROFILE === id ? ' on' : '');
      b.innerHTML = `<span class="pi">${ico}</span><b>${name}</b><small>${desc}</small>`;
      b.addEventListener('click', () => { if (PROFILE === id) return; try { localStorage.setItem('dragon-profile', id); } catch (e) {} location.reload(); });
      prof.appendChild(b);
    }
    shopItems.appendChild(prof);
    } else if (cfgTab === 'sonido') {
      sec('Audio');
      const mr = tog('🎵', 'Música', cfg.music === false ? 'Apagada.' : 'Encendida.', cfg.music !== false, () => {
        cfg.music = cfg.music === false; saveCfg();
        musicStart();
        if (music.ac) { const t = music.ac.currentTime; music.out.gain.cancelScheduledValues(t); music.out.gain.setValueAtTime(cfg.music ? 0.35 : 0, t); music.next = t + 0.1; }
        renderConfig();
      });
      slider(mr, cfg.musV === undefined ? 1 : cfg.musV, v => { cfg.musV = v; saveCfg(); if (music.mv) music.mv.gain.setTargetAtTime(v, music.ac.currentTime, .05); });
      const sr = tog('💥', 'Efectos de sonido', cfg.sfx === false ? 'Apagados.' : 'Encendidos.', cfg.sfx !== false, () => { cfg.sfx = cfg.sfx === false; saveCfg(); renderConfig(); });
      slider(sr, cfg.sfxV === undefined ? 1 : cfg.sfxV, v => { cfg.sfxV = v; saveCfg(); if (music.fx) music.fx.gain.setTargetAtTime(.6 * v, music.ac.currentTime, .05); });
    } else if (cfgTab === 'controles') {
      sec('Teclado (PC)');
      const keys = (ks, what) => { const r = el('div', 'cfg-key'), k = el('div', 'cfg-caps'); for (const c of ks) k.appendChild(el('kbd', c.length > 3 ? 'wide' : '', c)); r.append(k, el('span', '', what)); shopItems.appendChild(r); };
      keys(['W', 'A', 'S', 'D'], 'Moverse (o flechas)'); keys(['Espacio'], 'Fuego (mantén)'); keys(['X'], 'Rasguño'); keys(['V'], 'Volar'); keys(['C'], 'Despertar'); keys(['1', '2', '3', '4'], 'Invocar esbirros'); keys(['E'], 'Abrir cofres'); keys(['Esc'], 'Cerrar paneles');
      sec('Modo infinito'); keys(['P'], 'Pausa y mejoras'); keys(['1', '2', '3'], 'Elegir una mejora');
      sec('Pantalla táctil'); shopItems.appendChild(el('div', 'cfg-note', 'Joystick a la izquierda para moverte. 🔥 fuego (mantén), 🐾 rasguño y 🪽 volar a la derecha.'));
    } else if (cfgTab === 'extras') {
      sec('Práctica y espectáculo');
    row('🎓', 'Tutorial', 'Practica tus 4 ataques básicos contra un caballero muy débil que aguanta todo lo que quieras.', 'Empezar', () => startTutorial());
    row('🏟️', 'Modo Arena', 'Elige 2 jefes y míralos pelear entre ellos en una arena grande, con sus entradas.', 'Elegir', () => openShop('arena'));
    } else if (cfgTab === 'datos') {
    sec('Zona de peligro');
    { const done = Date.now() - incResetAt < 4000; row('🌀', 'Reiniciar Incursiones', done ? '✅ ¡Listo! Incursiones reiniciadas: la historia empieza otra vez desde la primera animación.' : 'Borra el progreso de Incursiones (historia, prisión y misión final): la historia empieza otra vez desde la primera animación.', done ? '✅ Reiniciado' : 'Reiniciar', function () { if (!done && Date.now() - incArmAt > 2000) { incArmAt = Date.now(); this.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (this.isConnected && Date.now() - incArmAt >= 1950) this.textContent = 'Reiniciar'; }, 2100); return; } if (done) return; incArmAt = -1e9; incResetAll(); incResetAt = Date.now(); sfx('claw'); say('🌀 Incursiones reiniciadas', '#7ef0ff', true); try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) {} renderConfig(); setTimeout(() => { if (shopOpen) renderConfig(); }, 4100); }); }
    row('🏘️', 'Reiniciar solo el pueblo', townArm ? '¿Seguro? Se borra todo lo del pueblo (gremio, compañeros, armas, nivel y exp de ese modo). El resto del juego no se toca.' : 'Borra únicamente el progreso del pueblo: gremio, compañeros, armas, pociones, exp y rango de ese modo. El juego principal se queda como está.',
      townArm ? '¡Sí, reiniciar el pueblo!' : 'Reiniciar pueblo', () => {
        if (!townArm) { townArm = true; renderConfig(); setTimeout(() => { if (townArm) { townArm = false; if (shopOpen) renderConfig(); } }, 6000); return; }
        wipeTown();
      });
    row('🗑️', 'Borrar todo el progreso', resetArm ? '¿Seguro? Se borra absolutamente todo y el juego empieza desde cero. No hay vuelta atrás.' : 'Borra TODO lo ganado, en todos los perfiles: nivel, experiencia, oro, rango de mazmorra, decoraciones, ataques, minis, objetos, mapas conquistados y opciones.',
      resetArm ? '¡Sí, borrar TODO!' : 'Borrar todo', () => {
        if (!resetArm) { resetArm = true; renderConfig(); setTimeout(() => { if (resetArm) { resetArm = false; if (shopOpen) renderConfig(); } }, 6000); return; }
        wipeEverything();
      });      for (const it of shopItems.querySelectorAll('.item')) it.classList.add('cfg-danger');
    } else if (cfgTab === 'trucos') {
      row('💪', 'Daño contra esbirros', `Tu daño contra los esbirros se multiplica por ${MINION_KILL}: caen casi de un golpe. Los jefes y minijefes reciben el daño normal. ${cfg.minionKill ? 'Activado.' : 'Desactivado.'}`, cfg.minionKill ? 'Quitar' : 'Activar', () => {
        cfg.minionKill = !cfg.minionKill; saveCfg(); renderConfig();
      });
      row('✖️', 'Multiplicar mi daño', `Multiplica todo tu daño base (también contra jefes). Ahora: ×${cfg.dmgX > 1 ? cfg.dmgX : 1}. Toca para pasar al siguiente número.`, '×' + (cfg.dmgX > 1 ? cfg.dmgX : 1) + ' → ×' + DMG_X_STEPS[(DMG_X_STEPS.indexOf(cfg.dmgX > 1 ? cfg.dmgX : 1) + 1) % DMG_X_STEPS.length], () => {
        cfg.dmgX = DMG_X_STEPS[(DMG_X_STEPS.indexOf(cfg.dmgX > 1 ? cfg.dmgX : 1) + 1) % DMG_X_STEPS.length]; saveCfg(); renderConfig();
      });
      row('❤️', 'Vida de prueba', `El dragón tiene ${BIG_HP} de vida. ${cfg.bigHp ? 'Activada.' : 'Desactivada.'}`,
        cfg.bigHp ? 'Quitar' : 'Activar', () => { cfg.bigHp = !cfg.bigHp; saveCfg(); applyBigHp(cfg.bigHp); renderConfig(); });
      row('🧪', 'Dragón realista en Viajes', `En cada mapa de Viajes tu dragón tiene las mejoras que tendría un jugador normal al llegar ahí (el nivel recomendado de ese mapa). Al volver a la mazmorra recuperas las tuyas. ${cfg.realistic ? 'Activado.' : 'Desactivado.'}`,
        cfg.realistic ? 'Quitar' : 'Activar', () => { cfg.realistic = !cfg.realistic; saveCfg(); renderConfig(); });
      row('⏩', 'Ir directo al jefe', `En los mapas de Viajes empiezas cerca del jefe, sin esbirros en el camino. ${cfg.skipMobs ? 'Activado.' : 'Desactivado.'}`,
        cfg.skipMobs ? 'Quitar' : 'Activar', () => { cfg.skipMobs = !cfg.skipMobs; saveCfg(); renderConfig(); });
      row('🎁', 'Esbirros de regalo', `Al saltar de oleada empiezas con todos los esbirros desbloqueados. ${cfg.gift ? 'Activado.' : 'Desactivado.'}`,
        cfg.gift ? 'Quitar' : 'Activar', () => { cfg.gift = !cfg.gift; saveCfg(); renderConfig(); });
      row('🏘️', 'Desbloquear el pueblo', 'Historia del pueblo: licencia de héroe, examen aprobado, rango S (nivel 90), carreta y campamento hechos, Lía, Nuria y Sol reclutadas a nivel 90 y 500 ◆. Así se prueba todo sin rangos ni niveles.', 'Desbloquear', () => { dsTestUnlock(); renderConfig(); });
      const rkStep = document.createElement('div'); rkStep.className = 'cfg-step';
      const rkM = document.createElement('button'); rkM.textContent = '−'; const rkN = document.createElement('b'); rkN.textContent = DT_RANKS_M[dsRealRk]; const rkP = document.createElement('button'); rkP.textContent = '+';
      rkM.addEventListener('click', () => { dsRealRk = Math.max(0, dsRealRk - 1); rkN.textContent = DT_RANKS_M[dsRealRk]; });
      rkP.addEventListener('click', () => { dsRealRk = Math.min(6, dsRealRk + 1); rkN.textContent = DT_RANKS_M[dsRealRk]; });
      rkStep.append(rkM, rkN, rkP);
      row('🧪', 'Pueblo realista', 'Elige el rango (F a S) y aplica: pone la historia, el dragón y los compañeros como un jugador normal que acaba de llegar a ese rango, para probar las mazmorras con fuerzas parejas.', 'Aplicar', () => { dsTestRealistic(dsRealRk); renderConfig(); }, rkStep);
      const step = document.createElement('div'); step.className = 'cfg-step';
      const minus = document.createElement('button'); minus.textContent = '−';
      const num = document.createElement('b'); num.textContent = cfg.startWave;
      const plus = document.createElement('button'); plus.textContent = '+';
      minus.addEventListener('click', () => { cfg.startWave = Math.max(1, cfg.startWave - 1); num.textContent = cfg.startWave; saveCfg(); });
      plus.addEventListener('click', () => { cfg.startWave = Math.min(30, cfg.startWave + 1); num.textContent = cfg.startWave; saveCfg(); });
      step.append(minus, num, plus);
      row('⏩', 'Saltar a una oleada', 'Reinicia la partida y empieza en la oleada que elijas. Ganas 1 mejora por cada 3 oleadas saltadas.', 'Jugar', () => startAtWave(cfg.startWave), step);
    
    }
  }
  function wipeTown() { // only the Dungeon Story save goes
    try { const keys = Object.keys(localStorage); Storage.prototype.setItem = function () {}; for (const k of keys) if (k.startsWith(SAVE_PREFIX) && /dstory/i.test(k)) Storage.prototype.removeItem.call(localStorage, k); } catch (e) {}
    location.reload();
  }
  function wipeEverything() { // every save of the game you are playing goes (the other games and which profile you play are kept), and nothing can write while the page reloads
    try {
      const keys = Object.keys(localStorage);
      Storage.prototype.setItem = function () {}; // (a save on its way out would bring the old progress back)
      for (const k of keys) if (k.startsWith(SAVE_PREFIX) && k !== 'dragon-profile') Storage.prototype.removeItem.call(localStorage, k);
    } catch (e) {}
    location.reload();
  }
  function renderArenaPick() {
    shopGold.textContent = '🏟️';
    shopItems.innerHTML = '';
    const grid = document.createElement('div'); grid.className = 'alm-grid';
    for (const [k, name] of ARENA_LIST) {
      const b = document.createElement('button'); b.className = 'alm-tile arena-tile';
      const i = arenaPick.indexOf(k), j = arenaPick.lastIndexOf(k);
      const tag = i < 0 ? '' : i !== j ? '<b style="background:#7a3aa0">Ambos</b>' : `<b style="background:${i ? '#3f8cff' : '#e8402e'}">${i ? 'Azul' : 'Rojo'}</b>`;
      if (i >= 0) b.style.borderColor = i !== j ? '#b86aff' : i ? '#3f8cff' : '#e8402e';
      b.innerHTML = `<img src="${almIcon(k)}" alt=""><span>${name}</span>${tag}`;
      b.addEventListener('click', () => { arenaPick.push(k); if (arenaPick.length > 2) arenaPick.shift(); renderArenaPick(); });
      grid.appendChild(b);
    }
    shopItems.appendChild(grid);
    const vs = document.createElement('div'); vs.className = 'arena-vs';
    vs.textContent = `${arenaPick[0] ? ARENA_NAME[arenaPick[0]] : '?'}  ⚔️  ${arenaPick[1] ? ARENA_NAME[arenaPick[1]] : '?'}`;
    shopItems.appendChild(vs);
    const go = document.createElement('button'); go.className = 'arena-btn'; go.textContent = '🏟️ ¡A la arena!';
    go.disabled = arenaPick.length < 2;
    go.addEventListener('click', () => { closeShop(); travel('arena'); });
    shopItems.appendChild(go);
  }
  // the world map: a winding road through the TIERS of 01b_maps.js, laid out by itself. A new map only needs its id in a tier (and an entry in MAP_TUNE)
  const TIER_LOOK = [
    { a: '#dff2bd', b: '#a9d484', deco: ['🌾', '🌳', '🏠', '🌼', '🌲'], ink: '#3a2a14' },
    { a: '#e6d9f6', b: '#b29ddb', deco: ['✨', '🔮', '🌙', '🍄', '⭐'], ink: '#2e2046' },
    { a: '#f3dab0', b: '#d19a62', deco: ['🌋', '❄️', '🌵', '🦖', '🔥'], ink: '#3a2414' },
    { a: '#d9dee8', b: '#97a1b5', deco: ['🏢', '🚁', '🌆', '🛰️', '🚓'], ink: '#222a38' },
    { a: '#cdeee3', b: '#72bfae', deco: ['🐉', '🏯', '🌸', '⛰️', '🐒'], ink: '#16382f' },
    { a: '#eef4ff', b: '#9db9f2', deco: ['☁️', '⚡', '🔱', '🌊', '🏛️'], ink: '#1c2f5a' },
    { a: '#6a5486', b: '#241833', deco: ['💀', '🌑', '✨', '🕯️', '👁️'], ink: '#f0e0ff' },
  ];
  const TIER_NUM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  function renderMap() {
    shopGold.textContent = '🗺️';
    const VW = 300, COLX = [52, 150, 248], ROWH = 126, HEAD = 70, GAP = 46, mine = Math.max(1, up.lv || 1);
    const nodes = [], bands = [], pts = [{ x: 150, y: 58 }], gates = []; let y = 98;
    TIERS.forEach((T, ti) => {
      const bd = { T, ti, y0: y, head: y + 8, y1: 0, look: TIER_LOOK[ti % TIER_LOOK.length], reals: T.maps.filter(m => typeof m === 'string') }; y += HEAD;
      let row = [], rowN = 0;
      const flush = () => { if (!row.length) return; const rev = rowN % 2 === 1; row.forEach((m, k) => { const nd = { m, id: typeof m === 'string' ? m : '__p', x: COLX[rev ? 2 - k : k], y: y + 34, ti }; nodes.push(nd); pts.push({ x: nd.x, y: nd.y, nd }); }); y += ROWH; rowN++; row = []; };
      for (const m of T.maps) { row.push(m); if (row.length === 3) flush(); }
      flush(); bd.y1 = y - 8; bands.push(bd);
      if (ti < TIERS.length - 1) { const g = { x: 150, y: y + GAP / 2 - 12 }; gates.push(g); pts.push(g); y += GAP; }
    });
    const VH = y + 20; let cn = 0; for (const nd of nodes) if (typeof nd.m === 'string') nd.n = ++cn;
    const reals = nodes.filter(nd => typeof nd.m === 'string'), openN = reals.filter(nd => isOpen(nd.id)), doneN = reals.filter(nd => beaten[nd.id]).length;
    const front = reals.find(nd => isOpen(nd.id) && !beaten[nd.id]) || openN[openN.length - 1] || reals[0], lastOpen = openN.length ? openN[openN.length - 1] : reals[0];
    const seg = (a, b) => Math.abs(a.y - b.y) < 12 ? `Q${(a.x + b.x) / 2},${a.y - 16} ${b.x},${b.y}` : `C${a.x + (a.x > 150 ? 34 : a.x < 150 ? -34 : 0)},${a.y + 18} ${b.x + (b.x > 150 ? 34 : b.x < 150 ? -34 : 0)},${b.y - 18} ${b.x},${b.y}`;
    const road = (from, to) => { let d = `M${pts[from].x},${pts[from].y}`; for (let i = from + 1; i <= to; i++) d += seg(pts[i - 1], pts[i]); return d; };
    const solidTo = pts.findIndex(p => p.nd === lastOpen), dashTo = Math.min(pts.length - 1, solidTo + 3);
    const roadSvg = `<path d="${road(0, pts.length - 1)}" stroke="rgba(60,40,20,.28)" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${road(solidTo, dashTo)}" stroke="#6a5a48" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/><path d="${road(0, solidTo)}" stroke="#5a3a18" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${road(0, solidTo)}" stroke="#f6e7b8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${road(0, solidTo)}" stroke="#d6a850" stroke-width="1.8" stroke-dasharray="3 6" fill="none" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.6s" repeatCount="indefinite"/></path>`;
    const defs = bands.map(bd => `<linearGradient id="tg${bd.ti}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bd.look.a}"/><stop offset="1" stop-color="${bd.look.b}"/></linearGradient>`).join('');
    const bandSvg = bands.map(bd => { const lk = bd.look, locked = !bd.reals.some(isOpen); let deco = ''; for (let k = 0; k < 12; k++) { const dx = 16 + hash(bd.ti * 13 + k, 3) * 268, dy = bd.head + 54 + hash(k, bd.ti * 7 + 5) * Math.max(10, bd.y1 - bd.head - 70); deco += `<text x="${dx.toFixed(0)}" y="${dy.toFixed(0)}" font-size="${13 + hash(k, bd.ti) * 9 | 0}" opacity="${locked ? .18 : .38}" text-anchor="middle">${lk.deco[k % lk.deco.length]}</text>`; }
      return `<rect x="6" y="${bd.y0}" width="288" height="${bd.y1 - bd.y0}" rx="22" fill="url(#tg${bd.ti})" stroke="rgba(60,40,20,.55)" stroke-width="1.8"/>${deco}${locked ? `<rect x="6" y="${bd.y0}" width="288" height="${bd.y1 - bd.y0}" rx="22" fill="rgba(25,20,45,.42)"/><text x="40" y="${bd.y1 - 14}" font-size="22" opacity=".55">☁️</text><text x="258" y="${bd.y0 + HEAD + 30}" font-size="26" opacity=".5">☁️</text>` : ''}`; }).join('');
    const gateSvg = gates.map(g => `<circle cx="${g.x}" cy="${g.y}" r="15" fill="rgba(255,244,214,.92)" stroke="#6b4524" stroke-width="2"/><text x="${g.x}" y="${g.y + 7}" font-size="19" text-anchor="middle">⛩️</text>`).join('');
    const banners = bands.map(bd => { const T = bd.T, lv = bd.reals.map(id => REC_LV[id]).filter(Boolean), done = bd.reals.filter(id => beaten[id]).length, rng = lv.length ? `⭐ Nv ${Math.min(...lv)}${lv.length > 1 ? '–' + Math.max(...lv) : ''}` : '⭐ ???'; return `<div class="wm-ban" style="top:${((bd.y0 + 8) / VH * 100).toFixed(2)}%;color:${bd.look.ink}"><i>ESCALÓN ${TIER_NUM[bd.ti]}</i><b>${T.ico} ${T.name}</b><small>${T.sub} · ${rng}${bd.reals.length ? ` · ${done}/${bd.reals.length}` : ''}</small></div>`; }).join('');
    const pins = nodes.map(nd => {
      const st = `left:${(nd.x / VW * 100).toFixed(2)}%;top:${(nd.y / VH * 100).toFixed(2)}%`;
      if (typeof nd.m !== 'string') return `<div class="wn soon" style="${st}"><b class="wnc">${nd.m.ico}</b><span class="wnt">${nd.m.p}</span><small>🔒 Próximamente</small></div>`;
      const p = PLACES[nd.id], o = isOpen(nd.id), idx = ROUTE.indexOf(nd.id), nxt = !o && (idx === 0 || isOpen(ROUTE[idx - 1]));
      if (o) { const rec = REC_LV[nd.id], okLv = !rec || mine >= rec, tag = rec ? `<em style="color:${okLv ? '#1f7a36' : '#b8501a'}">⭐ Nv ${rec}${okLv ? '' : ' · tú ' + mine}</em>` : ''; return `<button class="wn ${beaten[nd.id] ? 'done' : 'open'}" data-go="${nd.id}" style="${st}"><b class="wnc">${p.ico}</b><i class="wnn">${nd.n}</i>${beaten[nd.id] ? '<u class="wnk">✔</u>' : ''}<span class="wnt">${p.name}</span><small>${p.boss}</small>${tag}</button>`; }
      if (nxt) return `<div class="wn lock" style="${st}"><b class="wnc">🔒</b><i class="wnn">${nd.n}</i><span class="wnt">???</span><small>Vence al jefe anterior</small></div>`;
      return `<div class="wn far" style="${st}"><b class="wnc">?</b><i class="wnn">${nd.n}</i></div>`;
    }).join('');
    const drg = front ? `<div class="wm-drg" style="left:${((front.x + 24) / VW * 100).toFixed(2)}%;top:${((front.y + 2) / VH * 100).toFixed(2)}%">🐉</div>` : '';
    shopItems.innerHTML = `
      <div class="wm-top"><div class="wm-prog"><span>🗺️ ${doneN} / ${reals.length} lugares conquistados</span><div class="wm-bar"><i style="width:${Math.round(doneN / reals.length * 100)}%"></i></div></div><div class="wm-lv">⭐ Tu nivel<br><b>${mine}</b></div></div>
      <div class="wm2" style="padding-top:${(VH / VW * 100).toFixed(2)}%">
        <svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><defs>${defs}</defs><rect width="${VW}" height="${VH}" fill="#7fb4d0"/><rect x="2" y="2" width="${VW - 4}" height="${VH - 4}" rx="22" fill="none" stroke="#5a96b6" stroke-width="3"/>${bandSvg}${roadSvg}${gateSvg}<circle cx="150" cy="58" r="3" fill="#7a5026"/></svg>
        <div class="wn home" style="left:50%;top:${(46 / VH * 100).toFixed(2)}%"><b class="wnc">🏠</b><span class="wnt">Tu mazmorra</span></div>
        ${banners}${pins}${drg}
      </div>
      <div class="desc" style="padding-top:8px;text-align:center">Vence al jefe de cada lugar para abrir el siguiente. ⭐ es el nivel recomendado. Desliza hacia abajo para seguir el camino.</div>
`;
    for (const b of shopItems.querySelectorAll('[data-go]')) b.addEventListener('click', () => { const id = b.dataset.go, rec = REC_LV[id], mine = Math.max(1, up.lv || 1); closeShop(); travel(id); if (rec && mine < rec) setTimeout(() => say(`⚠️ Nivel recomendado ${rec} · tú tienes el ${mine}`, '#ffb27a', true), 1800); });
    requestAnimationFrame(() => { const cur = shopItems.querySelector('.wm-drg'); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'center' }); });
  }
  function openShop(mode) {
    resetJoy(); fireHeld = false; fireBtn.classList.remove('on');
    if (typeof chestBtnEl !== 'undefined') { chestBtnOn = false; chestBtnEl.hidden = true; }
    if (state !== 'play') return;
    panelMode = mode;
    panelTitle.textContent = mode === 'v2' ? 'Viajes 2.0' : mode === 'chal' ? 'Desafíos' : mode === 'endless' ? 'Modo infinito' : mode === 'arena' ? 'Arena de jefes' : mode === 'barena' ? 'Boss Arena' : mode === 'map' ? 'Mapa' : mode === 'up' ? 'Mejoras del dragón' : mode === 'alm' ? 'Almanaque' : mode === 'cfg' ? 'Configuración' : mode === 'inv' ? 'Inventario' : 'Esbirros';
    shopEl.querySelector('.sub').textContent = mode === 'v2' ? 'Los mapas recorridos hasta ahora, en el orden del viaje.' : mode === 'chal' ? 'Retos sueltos, distintos a todo lo demás.' : mode === 'endless' ? 'Oleadas sin fin con el dragón base. Cada 3 oleadas, un jefe y una mejora.' : mode === 'arena' ? 'Elige 2 jefes y míralos pelear, con todo y sus entradas.' : mode === 'barena' ? 'Dos jefes se enfrentan en un pueblo que se puede destruir.' : mode === 'map' ? 'Toca un lugar para atacarlo.' : mode === 'min' ? 'Sube de nivel a tus esbirros con cristales mágicos.' : mode === 'alm' ? 'Todo lo que sabes de quienes entran a tu mazmorra.' : mode === 'cfg' ? 'Opciones para practicar. El juego está en pausa.' : mode === 'inv' ? 'Tus armas y armaduras. Equípalas a tus esbirros.' : 'El juego está en pausa mientras compras.';
    if (mode === 'atk') { panelTitle.textContent = 'Ataques'; shopEl.querySelector('.sub').textContent = 'Cambia tus ataques. El juego está en pausa.'; }
    shopOpen = true; fireHeld = false; fireBtn.classList.remove('on'); shopEl.classList.toggle('v2mode', mode === 'v2'); shopEl.classList.toggle('cfgmode', mode === 'cfg');
    joy.id = null; joy.active = false; joy.x = joy.y = 0;
    ({ atk: renderAttacks, up: renderUpgrades, min: renderMinions, alm: () => renderAlmanac(), cfg: renderConfig, map: renderMap, chal: renderChallenges, arena: renderArenaPick, barena: renderBossArenaPick, endless: renderEndless, v2: renderViajes2 })[mode](); shopEl.style.display = 'flex'; hideHint();
  }
  function closeShop() { shopOpen = false; shopEl.style.display = 'none'; }
  document.getElementById('upBtn').addEventListener('click', () => openShop('up'));
  document.getElementById('minBtn').addEventListener('click', () => openShop('min'));
  document.getElementById('almBtn').addEventListener('click', () => openShop('alm'));
  document.getElementById('atkBtn').addEventListener('click', () => openShop('atk'));
