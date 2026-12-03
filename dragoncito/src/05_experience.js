  // ---------- Experience: the dragon's stats come from its level ----------
  // Every level improves all four stats a little: +10 life, +3.3% damage, +0.075 s of stamina and +0.1 life/s of regeneration.
  const LV_MAX = 1000;
  const lvNeed = L => Math.round(10 * Math.pow(L, 1.45)); // XP needed to go from level L to L+1
  const XP_BASE = { knight: 10, axeman: 14, lancer: 14, squire: 14, archer: 12, healer: 14, mage: 60, goblin: 4, goblinElite: 80, boss: 150, flecha: 260, royal: 420 };
  const XP_WAVE = .12; // every wave deeper, each enemy gives 12% more XP
  // Recommended level for each travel = the level you reach after wave 10 / 20 / 30 (boss included). Computed with the wave lists (see the XP table in the notes).
  // BOSS_LV / REC_LV (the level each travel boss is tuned for / recommended) come from the map registry (01b_maps.js)
  const BOSS_XP = [150, 260, 420, 600, 800, 1020, 1260, 1520, 1800, 2100, 2260, 2340, 2420]; // base XP of the boss at wave 10, 20, 30...
  function lvStats(L) { const n = Math.max(0, L - 1); return { hp: n * .5, dmg: n / 6, stamina: n / 6, regen: n / 6 }; } // in 'upgrade levels': 1 life level = +20, 1 damage level = +20%, 1 stamina level = +0.45 s, 1 regen level = +0.6/s
  function lvView(s) { return { hp: Math.round(100 + 20 * s.hp), dmg: Math.round(20 * s.dmg * 10) / 10, fire: +(0.9 + 0.45 * s.stamina).toFixed(2), regen: +(0.6 * s.regen).toFixed(1) }; }
  function refreshGoblins() { for (const m of minions) if (m.kind === 'gob' && m.state !== 'dead') { const r = m.hp / Math.max(1, m.maxHp); gobStats(m); m.hp = m.maxHp * r; } }
  function syncLevelStats() { const s = lvStats(Math.max(1, up.lv || 1)); const before = dragon.maxHp; Object.assign(up, s); dragon.maxHp = Math.round((((typeof cfg !== "undefined" && cfg.bigHp) ? BIG_HP : 100) + 20 * up.hp) * rankHpMul()); dragon.hp = Math.min(dragon.maxHp, dragon.hp + Math.max(0, dragon.maxHp - before)); refreshGoblins(); }
  const lvPanel = document.createElement('div'); lvPanel.id = 'lvPanel'; lvPanel.style.cssText = 'position:fixed;left:10px;top:21%;width:158px;padding:6px 9px;border-radius:12px;background:rgba(20,14,36,.35);border:1.5px solid rgba(255,211,74,.5);text-shadow:0 1px 2px rgba(0,0,0,.9);color:#fff;font:11px/1.4 system-ui,sans-serif;pointer-events:none;z-index:4;opacity:0;backdrop-filter:blur(2px)'; document.body.appendChild(lvPanel);
  let lvPanelT = 0;
  function showLevelUp(L0, L1, a, b) { const row = (ico, name, x, y, unit) => `<div style="display:flex;justify-content:space-between;${x === y ? 'opacity:.5' : 'color:#9fffb4;font-weight:bold'}"><span>${ico} ${name}</span><span>${x}${unit} → ${y}${unit}</span></div>`; lvPanel.innerHTML = `<div style="font:bold 14px system-ui;color:#ffd34a;margin-bottom:3px">⬆️ ¡Nivel ${L1}!</div>` + row('❤️', 'Vida', a.hp, b.hp, '') + row('⚔️', 'Daño', '+' + a.dmg.toFixed(1), '+' + b.dmg.toFixed(1), '%') + row('🔥', 'Stamina', a.fire, b.fire, 's') + row('💚', 'Regen', a.regen, b.regen, '/s'); lvPanel.style.opacity = '.8'; lvPanelT = 4.5; sfx('pick'); }
  function addXp(amt) { if ((up.lv || 1) >= LV_MAX) return; up.lv = Math.max(1, up.lv || 1); up.xp = (up.xp || 0) + amt; const L0 = up.lv, a = lvView(lvStats(L0)); while (up.lv < LV_MAX && up.xp >= lvNeed(up.lv)) { up.xp -= lvNeed(up.lv); up.lv++; } if (up.lv > L0) { syncLevelStats(); dragon.hp = dragon.maxHp; showLevelUp(L0, up.lv, a, lvView(lvStats(up.lv))); } saveXp(); }
  const TB_SHARE = { golden: 1 / 3, trident: 1, sage: 1, shaolin: 1, darkness: 1, shinobi: 1, kraken: 1, elder: 1, maiden: 1, ra: 1, wukong: .5, budaAv: .5, jester: 1, herc: .6, achil: .4, ares: .55, apollo: .45, athena: 1, zeus: 1 }; // each unit's share of its travel boss's XP
  function giveXp(h) {
    if (endless || arena || h.clone || h.fake || h.mclone) return;
    if (mode === 'dungeon' && h.xpAmt !== undefined) { addXp(h.xpAmt); return; } // (a boss that pays a fixed amount)
    if (mode === 'dungeon') { const bi = Math.floor(wave / 10) - 1, base = h.boss && wave % 10 === 0 && BOSS_XP[bi] ? BOSS_XP[bi] : XP_BASE[h.type] !== undefined ? XP_BASE[h.type] : h.boss ? 150 : h.mini ? 60 : 10; addXp(Math.round(base * (1 + XP_WAVE * (Math.max(1, wave) - 1)))); return; }
    if (mode === 'wild') { if (h.xpAmt !== undefined) { addXp(h.xpAmt); return; } addXp(Math.round((XP_BASE[h.type] !== undefined ? XP_BASE[h.type] : 12) * (1 + XP_WAVE * ((h.wl || 1) - 1)) * 2)); return; } // (the wild lands: the XP follows the level of each enemy)
    const idx = ROUTE.indexOf(mode); if (idx < 0 || h.type === 'krakenArm' || (h.type === 'golem' && h.big)) return; // travels: the enemies and the boss give XP too
    const D = TRAVEL[mode], bossU = TB_SHARE[h.type] !== undefined || (!!D && h.maxHp >= bossPool(BOSS_LV[mode] || 1, 20)); // a travel boss: one of the known fighters, or any unit with a boss-sized pool of life (the custom ones are knights underneath)
    if (bossU) addXp(Math.round((D ? D.xp : BOSS_XP[idx]) * (1 + XP_WAVE * (10 * (idx + 1) - 1)) * (TB_SHARE[h.type] !== undefined ? TB_SHARE[h.type] : 1) * (beaten[mode] ? 1 : 3))); // the first time a boss falls it gives triple XP
    else addXp(Math.round((XP_BASE[h.type] !== undefined ? XP_BASE[h.type] : h.mini ? 60 : 12) * (1 + XP_WAVE * (Math.max(1, wave) - 1))));
  }
  // Your experience is saved by itself (per profile): dying, restarting or reloading keeps your level
  function saveXp() { if (realBackup) return; try { localStorage.setItem(SK('xp'), JSON.stringify({ lv: up.lv, xp: up.xp })); } catch (e) {} }
  function applySavedXp() { let o = null; try { o = JSON.parse(localStorage.getItem(SK('xp')) || 'null'); } catch (e) {} up.lv = o && o.lv >= 1 ? Math.min(LV_MAX, Math.floor(o.lv)) : 1; up.xp = o && o.xp > 0 ? o.xp : 0; if (typeof dragon !== 'undefined' && dragon) syncLevelStats(); }
  function resetXp() { up.lv = 1; up.xp = 0; try { localStorage.removeItem(SK('xp')); } catch (e) {} syncLevelStats(); dragon.hp = Math.min(dragon.hp, dragon.maxHp); }
  function setLevel(L) { up.lv = Math.max(1, Math.min(LV_MAX, L)); up.xp = 0; syncLevelStats(); }
  // boss tuning from a recommended level: its life = (the dragon's effective damage per second at that level) x (seconds it should take), its hit = 8% of the dragon's life
  function playerAt(L) { const s = lvStats(L); return { hp: 100 + 20 * s.hp, mul: 1 + .2 * s.dmg }; }
  function bossPool(L, secs) { return Math.round(36 * playerAt(L).mul * secs); }
  function bossDmgAt(L) { return Math.round(playerAt(L).hp * .08 * 10) / 10; }
  // The other travel bosses: life = effective damage per second at the recommended level x seconds the fight should last; their hits grow with the dragon's life, keeping each boss's own style
  const GOD_DMG = new Set(['herc', 'achil', 'ares', 'apollo', 'athena', 'zeus']);
  const TRAVEL_T = { shaolin: 45, darkness: 45, shinobi: 45, kraken: 40, krakenArm: 8, elder: 60, maiden: 55, ra: 60, wukong: 75, budaAv: 125, jester: 70, tudi: 20, herc: 36, achil: 24, ares: 34, apollo: 26, athena: 50, zeus: 110 };
  function travelTune(h) { const secs = TRAVEL_T[h.type], L = BOSS_LV[city.map]; if (!secs || !L) return; h.maxHp = h.hp = bossPool(L, secs); h.dmg = Math.round((GOD_DMG.has(h.type) ? bossDmgAt(L) * (h.type === 'zeus' ? 1.35 : 1) : h.dmg / 20 * bossDmgAt(L)) * 10) / 10; } // fixed-style bosses keep their own ratio to a 20-damage boss; the gods' base grows with the wave, so they use the plain hit
  // The player keeps getting stronger than his level says (better attacks, minis, intensity, gear), so the common enemies of the travel maps get tougher along the road: x1.3 life at the first map up to x2.5 at the last (and x1.1 to x1.5 damage)
  const foeK = () => Math.max(0, ROUTE.indexOf(mode)) / Math.max(1, ROUTE.length - 1), foeDmgK = () => TRAVEL[mode] && !TRAVEL[mode].challenge ? 1.1 + .4 * foeK() : 1; // how much tougher the common enemies are on this map
  function foeTune(h) {
    const D = TRAVEL[mode]; if (!D || D.challenge || h.clone || h.fake || h.mclone || h.watcher || h.boss || h.dth || h.dsk || TB_SHARE[h.type] !== undefined) return;
    if (h.maxHp >= bossPool(BOSS_LV[mode] || 1, 20)) return; // a boss-sized pool of life: leave it as it is
    const hp = 1.3 + 1.2 * foeK(), dm = foeDmgK();
    h.maxHp *= hp; h.hp *= hp; if (h.dmg) h.dmg *= dm;
  }
  let panelMode = 'up';
  const panelTitle = document.getElementById('panelTitle');
  function renderUpgrades() {
    shopGold.textContent = '🪙 ' + gold;
    shopItems.innerHTML = '';
    const test = PROFILE === 'test', capped = !test && upTotal() >= upCap();
    if (!test) { const n = document.createElement('div'); n.className = 'desc'; n.style.cssText = 'text-align:center;padding:2px 0 8px'; n.innerHTML = `Mejoras usadas: <b>${upTotal()} / ${upCap()}</b> · 1 mejora más por cada oleada`; shopItems.appendChild(n); }
    for (const it of UPGRADES) {
      const lvl = up[it.id], price = test ? Math.ceil(it.base * (1 + lvl * 0.6)) : UP_BASE[it.id] * (lvl + 1), maxed = lvl >= UP_MAX;
      let extra = '';
      if (it.id === 'regen') extra = lvl ? ` Ahora: ${(lvl * 0.6).toFixed(1)} vida/seg.` : '';
      if (it.id === 'dmg') extra = lvl ? ` Ahora: +${lvl * 20}%.` : '';
      if (it.id === 'stamina') extra = ` Ahora: ${(0.9 + 0.45 * lvl).toFixed(1)} seg de fuego.`;
      if (it.id === 'hp') extra = ` Ahora: ${dragon.maxHp}.`;
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = `<div class="ico">${it.ico}</div><div class="info"><div class="name">${it.name} <span style="opacity:.7;font-weight:normal">Nv ${lvl}/${UP_MAX}</span></div><div class="desc">${it.desc}${extra}</div></div>`;
      const b = document.createElement('button');
      b.textContent = maxed ? 'Máximo' : capped ? '🔒' : '🪙 ' + price;
      b.disabled = maxed || capped || gold < price;
      b.addEventListener('click', () => {
        if (up[it.id] >= UP_MAX || gold < price || (PROFILE !== 'test' && upTotal() >= upCap())) return;
        gold -= price; up[it.id]++; it.apply();
        if (navigator.vibrate) navigator.vibrate(20);
        renderUpgrades();
      });
      row.appendChild(b);
      shopItems.appendChild(row);
    }
  }
  const shopEl = document.getElementById('shop');
  const shopItems = document.getElementById('shopItems');
  const shopGold = document.getElementById('shopGold');
  let shopOpen = false;
  const minBadge = document.getElementById('minBadge');
  function itemStats(t) { const p = []; if (t.hp) p.push(`❤️+${t.hp}`); if (t.fdmg) p.push(`⚔️+${t.fdmg}`); if (t.healPct) p.push(`💚+${t.healPct}%`); return p.join(' '); }
  function renderMinions() { // spend magic crystals to level up each kind of minion, for good
    shopItems.innerHTML = '';
    shopGold.innerHTML = `💎 ${crystals}`;
    const NAMES = { sword: 'Esqueleto espadachín', bow: 'Esqueleto arquero', shield: 'Esqueleto escudero', heal: 'Sanador oscuro', gob: 'Duende' };
    const EVO = { sword: 'Ataques más fuertes y rápidos', bow: 'Flechas más dañinas', shield: 'Provoca más tiempo a los héroes', heal: 'Se cura solo todavía más rápido (y cura un poco más con cada nivel)', gob: 'Se guarda una moneda de cada enemigo que ayuda a vencer' };
    const note = document.createElement('div'); note.className = 'desc'; note.style.cssText = 'text-align:center;padding:2px 0 10px';
    note.innerHTML = `Cada jefe suelta un <b>💎 cristal mágico</b>. Con 1 cristal subes un nivel a un tipo de esbirro, para siempre.`;
    shopItems.appendChild(note);
    for (const k of ['sword', 'bow', 'shield', 'heal', 'gob']) {
      const L = mlv[k], st = minionStats(k, L), nx = L < MLV_MAX ? minionStats(k, L + 1) : null;
      const have = k === 'gob' ? goblinUnlocked : minionStore[k] > 0;
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = `<div class="ico"><img src="${almIcon(k)}" alt="" style="width:40px;height:40px"></div><div class="info"><div class="name">${NAMES[k]} <span style="opacity:.7;font-weight:normal">Nv ${L}/${MLV_MAX}</span></div>
        <div class="desc">❤️ ${st.maxHp}${st.dmg ? ` · ⚔️ ${Math.round(st.dmg)}` : ''}${nx ? ` <span style="color:#9fe3c0">→ ❤️ ${nx.maxHp}${nx.dmg ? ` · ⚔️ ${Math.round(nx.dmg)}` : ''}</span>` : ''}</div>
        <div class="desc" style="opacity:.8">${L >= 2 ? '✨ ' : '🔒 Nv 2: '}${EVO[k]}${have ? '' : ' · <i>aún no lo desbloqueas en esta partida</i>'}</div></div>`;
      const b = document.createElement('button');
      b.textContent = L >= MLV_MAX ? 'Máximo' : '💎 Subir'; b.disabled = L >= MLV_MAX || crystals < 1;
      b.addEventListener('click', () => {
        if (mlv[k] >= MLV_MAX || crystals < 1) return;
        crystals--; mlv[k]++; minionLevel[k] = mlv[k]; saveCrys();
        for (const o of minions) if (o.kind === k && o.state !== 'dead' && !o.noGear) { applyLevel(o); burst(o.x, o.y - 8, 24, [180, 140, 255]); }
        if (navigator.vibrate) navigator.vibrate(20);
        renderMinions();
      });
      row.appendChild(b); shopItems.appendChild(row);
    }
  }
  // Pictures for the almanac, drawn once with the game's own drawing code
  const almIcons = {};
  function almIcon(key) {
    if (almIcons[key]) return almIcons[key];
    const c = document.createElement('canvas'); c.width = c.height = 112;
    const prev = ctx; ctx = c.getContext('2d');
    const base = { x: 0, y: 0, vx: 0, vy: 0, face: 1, state: 'walk', st: 0, t: 0.4, hurt: 0, hurtFlash: 0, rise: 0, deadT: 0, hp: 1, maxHp: 1, icon: true, level: 1 };
    const conf = {
      knight: [{ type: 'knight' }, 2.6, 22, 30], squire: [{ type: 'squire' }, 2.6, 20, 30], axeman: [{ type: 'axeman', drawFn: drawAxeman }, 2.6, 22, 30], archer: [{ type: 'archer' }, 2.6, 22, 30], healer: [{ type: 'healer' }, 2.6, 20, 30],
      mage: [{ type: 'mage', mini: true }, 2.0, 24, 40], boss: [{ type: 'boss', boss: true }, 1.65, 30, 50], royal: [{ type: 'royal', boss: true }, 1.65, 30, 50], wolf: [{ type: 'wolf' }, 2.4, 20, 32], beast: [{ type: 'beast', boss: true }, .62, 70, 120], royalGuard: [{ type: 'royalGuard' }, 2.2, 22, 34], spawnling: [{ type: 'spawnling' }, 3, 18, 28], shadow: [{ type: 'shadow' }, 2.4, 22, 36], darkness: [{ type: 'darkness', boss: true }, 1.0, 28, 70], flecha: [{ type: 'flecha', boss: true }, 1.65, 28, 50], trident: [{ type: 'trident', boss: true }, 1.6, 26, 50], monkAir: [{ type: 'monkAir', state: 'sit' }, 2.6, 20, 32], monkFist: [{ type: 'monkFist', pumpT: 1 }, 2.2, 22, 36], shaolin: [{ type: 'shaolin', boss: true }, 1.8, 24, 46], sage: [{ type: 'sage', boss: true, orbs: 0 }, 1.5, 26, 62], apprentice: [{ type: 'apprentice' }, 2.6, 20, 32], golem: [{ type: 'golem' }, 2.4, 22, 32], golden: [{ type: 'golden', mini: true, gv: 'thrust' }, 2.0, 24, 40],
      goblin: [{ type: 'goblin' }, 2.8, 20, 30], gob: [{ kind: 'gob', level: 1 }, 2.8, 20, 30],
      shield: [{ kind: 'shield' }, 2.6, 20, 30], goblinElite: [{ type: 'goblinElite', mini: true }, 1.7, 30, 52],
      sword: [{ kind: 'sword' }, 2.6, 20, 30], bow: [{ kind: 'bow' }, 2.6, 20, 30], pirate: [{ type: 'pirate' }, 2.4, 20, 32], brute: [{ type: 'brute' }, 1.6, 26, 42], cannon: [{ type: 'cannon' }, 2.2, 22, 30], herc: [{ type: 'herc' }, 1.5, 20, 47], ra: [{ type: 'ra', boss: true, pose: 'cross', flyH: 0 }, 1.5, 28, 50], athena: [{ type: 'athena', ph: 5 }, 1.8, 28, 38], ares: [{ type: 'ares' }, 1.3, 20, 42], maiden: [{ type: 'maiden', boss: true, phase: 0, form: 0 }, 2.1, 28, 40], zeus: [{ type: 'zeus', state: 'stand', eyes: 'look' }, 1.35, 28, 44], kraken: [{ type: 'kraken', icon: true }, .3, 187, 262], elder: [{ type: 'elder', boss: true, small: true, face: 1 }, .72, 84, 124], ninja: [{ type: 'ninja' }, 2.6, 20, 32], ninjaElite: [{ type: 'ninjaElite' }, 2.4, 21, 33], shinobi: [{ type: 'shinobi', boss: true }, 1.9, 24, 42], heal: [{ kind: 'heal', type: 'healer', evil: true }, 2.6, 20, 30],
    }[key];
    ctx.scale(conf[1], conf[1]);
    const f = Object.assign({}, base, conf[0], { x: conf[2], y: conf[3] });
    if (key === 'elder') drawElderDragon(f, 0); else if (key === 'axeman') drawAxeman(f); else if (key === 'herc') { drawHerc(f); drawAchil(Object.assign({}, f, { type: 'achil', x: f.x + 34, y: f.y + 2, face: -1 })); } else if (key === 'ra') drawRa(f, 0); else if (key === 'athena') drawAthena(f); else if (key === 'ares') { drawAres(f); drawApollo(Object.assign({}, f, { type: 'apollo', x: f.x + 34, y: f.y + 2, face: -1 })); } else if (key === 'maiden') drawMaiden(f, 0); else if (key === 'zeus') drawZeus(f); else if (key === 'kraken') drawKraken(f); else if (key === 'pirate' || key === 'brute' || key === 'cannon') drawPirate(f); else if (NINJAS.has(key)) drawNinja(f); else if (key === 'beast') drawBeast(f); else if (key === 'spawnling') drawSpawnling(f); else if (FOREST_FOES.has(key)) drawForestFoe(f); else if (MONKS.has(key)) drawMonk(f); else if (key === 'golem') drawGolem(f); else if (key === 'sword' || key === 'bow' || key === 'shield') drawSkeleton(f); else if (key === 'goblin' || key === 'gob' || key === 'goblinElite') drawGoblin(f); else drawHero(f);
    ctx = prev;
    return (almIcons[key] = c.toDataURL());
  }
  const ALMANAC = [
    ['knight', 'Caballero', [['Vida', '70 (+12 por oleada)'], ['Daño', '12 (+1,5 por oleada)']],
      ['Espadazo: levanta la espada ("!") y golpea de cerca.']],
    ['axeman', 'Leñador', [['Vida', '49 (+8 por oleada)'], ['Daño', '18 (+2 por oleada)']],
      ['Hachazo: golpea de cerca con mucho daño.', 'Giro de hacha: cada 6 s gira el hacha a su alrededor 1,5 s y daña a todo lo cercano.', 'Aparece desde la oleada 31.']],
    ['archer', 'Arquero', [['Vida', '45 (+8 por oleada)'], ['Daño', '8 (+1 por oleada)']],
      ['Flecha: tensa el arco y dispara de lejos.', 'Se mueve muy lento mientras carga.', 'Se aleja si te acercas.']],
    ['squire', 'Escudero', [['Vida', '120 (+18 por oleada)'], ['Daño', '9 (+1 por oleada)']],
      ['Espadazo corto: golpea de cerca, con menos daño que el caballero.',
       'Provocar: levanta su gran escudo y obliga a tus esbirros cercanos a atacarlo durante 4 s. Se recarga cada 9 s.',
       'Mientras provoca recibe 20% menos de daño.',
       'El duende también cae en la provocación, pero al terminar vuelve a buscar sanadores y arqueros.']],
    ['healer', 'Sanador', [['Vida', '50 (+8 por oleada)'], ['Daño', '0']],
      ['Curación: cura 50% de vida a un compañero en 3 s sin moverse. Espera 3 s.', 'No puede curar a otros sanadores.', 'Teletransporte junto a un compañero cada 7 s.']],
    ['goblin', 'Duende', [['Vida', '20'], ['Daño', '5']],
      ['Ataque duende: llegan en grupo desde el otro lado de la mazmorra.', 'Roba 1 moneda de tu cofre y corre por todas partes.',
       'Apuñala con su daga a lo que se le acerque.', 'Si no lo eliminas en 30 s, tu moneda desaparece.', 'Al vencerlos a todos, un duende se une a ti.']],
    ['apprentice', 'Aprendiz de mago', [['Vida', '40 (+6 por oleada)'], ['Daño', '9 (+1 por oleada)']],
      ['Vive en la escuela de magia.', 'Como un arquero, pero dispara bolas de magia morada desde lejos.', 'Se aleja si te acercas.']],
    ['golem', 'Golem de piedra', [['Vida', '150'], ['Daño', '16']], // also throws rocks
      ['Lo invocan los estudiantes de la escuela, solo uno o dos en ciertos lugares.', 'Lento pero golpea fuerte con su brazo de roca.']],
    ['monkAir', 'Monje del viento', [['Vida', '45 (+6 por oleada)'], ['Daño', '8 (+1 por oleada)']],
      ['Vive en el templo. Medita sentado sin moverse.', 'Golpe de aire: lanza ráfagas de aire a distancia.']],
    ['monkFist', 'Monje de hierro', [['Vida', '75 (+12 por oleada)'], ['Daño', '11 (+1 por oleada)']],
      ['Medita hasta que te acercas.', 'Fuerza interior: infla sus músculos por un rato; crece, corre más y sus puñetazos pegan 60% más fuerte.']],
    ['shaolin', 'El Monje Shaolin', [['Vida', '3240'], ['Daño', '32']],
      ['Jefe del templo. Pelea con kung fu: patadas que empujan.', 'Salto: brinca sobre el enemigo más cercano que esté a la vista y golpea el suelo.',
       'Meditación: aparece un Buda sobre él que lanza esferas de Qi durante unos segundos.',
       'Mientras medita con el Buda pequeño recibe 60% menos de daño, y sus esferas de Qi te empujan hacia atrás.',
       'Con menos de 30% de vida medita y es inmortal 10 s, sin que nada lo mueva: una estatua gigante de Buda enciende sus ojos, lanza rayos de luz y hace caer meteoros (marcas rojas en el suelo). Luego desaparece poco a poco y el monje ataca 30% más rápido.',
       'Al caer suelta un cristal mágico.']],
    ['sage', 'El Sabio', [['Vida', '1590 (su golem: 1272)'], ['Daño', '26']],
      ['Jefe de la escuela de magia. Baja levitando del cielo y aparta todo lo que esté donde aterriza.',
       'Esferas: cada 2 s crea una esfera de energía que gira a su alrededor. Con 4, lanza 4 rayos en medio segundo (una línea fina avisa antes).',
       'Gran golem: invoca un solo golem grande y resistente por pelea. Mientras el golem siga en pie, el Sabio no puede caer.', 'Rayo: su ataque básico es un rayo dorado que sale de su bastón.',
       'Si lo arrinconan, vuelve flotando al centro del salón.', 'Al caer suelta un cristal mágico.']],
    ['trident', 'El Señor de las Mareas', [['Vida', '2208'], ['Daño', '21']],
      ['Sale del lago junto a la cabaña de la isla.',
       'Esfera de agua: si te alcanza, apaga tu fuego unos segundos.',
       'Tiburón: aparece un charco bajo su objetivo y un tiburón salta de él y muerde.',
       'Surf: monta una ola que él controla y se lanza hacia ti. Una línea azul avisa antes.',
       'Estocadas: su ataque básico son tres estocadas rápidas con el tridente.',
       'Forma de tiburón: un tiburón fantasma lo envuelve, surfea hacia ti y te muerde dos veces seguidas.',
       'Marea: levanta su tridente, se cura bastante rápido y llena el suelo de charcos de los que saltan tiburones. Luego el agua desaparece.', 'Al caer suelta un cristal mágico.']],
    ['golden', 'Los Caballeros Dorados', [['Vida', '624 cada uno'], ['Daño', '15']],
      ['Caballero de la Vigilia: también lanza su espada como un bumerán; hace buen daño a la ida y a la vuelta a todo lo que encuentra.', 'Defienden el castillo de la ciudad. Son tres y todos llevan espada.',
       'Estoque (pluma roja): se lanza seguido en una estocada rápida, larga y fuerte (40 de daño). Una línea roja avisa antes.',
       'Vigilia (pluma verde): de vez en cuando se cura un buen pedazo de su vida, y a los otros dos la mitad de eso.',
       'Fortuna (pluma morada): cada 6 s bendice a los tres con una mejora al azar: +5% de vida máxima, +5% de daño o +5% de velocidad de ataque (se acumulan).',
       'Al vencerlos ganas un cristal mágico.']],
    ['goblinElite', 'Duende élite', [['Vida', '3000'], ['Daño', '35']],
      ['Minijefe. Llega con un gran grupo de duendes.', 'Golpe al suelo: daña a todos a su alrededor, más mientras más cerca estés.',
       'Puñetazo: golpe fuerte que lanza lejos a quien tenga cerca.', 'Rugido: llama a más duendes.',
       'Camina lento hacia tu cofre mientras pelea. Nada lo empuja ni lo detiene.', 'Si toma tu oro, se va hacia la salida de la derecha: si escapa, se lleva TODO.', 'Mientras viva, los duendes no dejan de llegar.', 'Si lo vences recuperas el 80% del oro que se llevó.']],
    ['mage', 'El Mago', [['Vida', '1300'], ['Daño', '34']],
      ['Bola de energía: lanza una esfera azul a distancia.', 'Potenciar: +20% de daño a todos los héroes por 5 s.']],
    ['boss', 'El Campeón', [['Vida', '800'], ['Daño', '18']],
      ['Dash: se lanza muy lejos hacia ti (24 de daño) y atraviesa a tus esbirros lanzándolos lejos.',
       'Espadazo letal: tajo mágico de gran alcance. Hace hasta 38 de daño de cerca y menos mientras más lejos estés.', 'Invocación: llama a 2 caballeros.',
       'Robo de vida: se cura 3% del daño que hace.',
       'Solo en la arena — ¡Bendición!: los creadores del juego lo bendijeron. Levanta su espada, atrae a todos con un tornado y da un espadazo brutal. Con su furia se recarga al instante y la hace más rápido.',
       'Furia: con 10% de vida levanta la espada, es inmortal unos segundos, se cura 40%, ataca 70% más rápido y sus habilidades se recargan 1 s antes.',
       'Al caer suelta un cristal mágico.']],
    ['pirate', 'Pirata', [['Vida', '70 (+12 por oleada)'], ['Daño', '12 (+1,5 por oleada)']], ['Marinero con alfanje del barco pirata. Ataca de cerca.']],
    ['brute', 'Pirata grandote', [['Vida', 'el triple que un pirata'], ['Daño', '80% más que un pirata']], ['Enorme y gordo: lento, muy resistente, y sus espadazos pegan muy fuerte.']],
    ['cannon', 'Cañón pirata', [['Vida', '60 (+8 por oleada)'], ['Daño', '10 (+1 por oleada)']], ['No se mueve, pero dispara balas de cañón desde la borda.']],
    ['kraken', 'El Kraken', [['Vida', '3840 la cabeza, 768 cada brazo (arena: 2400, brazos inmortales)'], ['Daño', '58']],
      ['Vive bajo el barco pirata. Rompe la borda, se lleva al capitán y ataca con sus brazos.',
       'En el barco cada brazo tiene su propia vida. Puedes dañar la cabeza desde el principio, pero al llegar a 30% se cubre con un escudo de agua hasta que caigan todos sus brazos. En la arena los brazos son inmortales y solo cuenta la cabeza.',
       'Golpe de brazo: levanta un tentáculo y lo azota donde estás.',
       'Aplastamiento: un tentáculo gigante cae sobre ti; mira la sombra para esquivarlo.',
       'Definitiva: sus ojos brillan y hunde el barco unos segundos; el agua te hace daño (volando te salvas). En la arena, abre un remolino bajo su rival.',
       'Su sola presencia trae la tormenta: el cielo se oscurece, llueve y caen rayos.',
       'En la arena sale de un charco y no puede moverse de ahí.']],
    ['ninja', 'Ninja', [['Vida', '55 (+9 por oleada)'], ['Daño', '8 (+1,1 por oleada)']],
      ['Unos atacan con dagas y corren hacia ti con los brazos hacia atrás.', 'Otros se quedan lejos y lanzan kunais.']],
    ['ninjaElite', 'Ninja de élite', [['Vida', '40% más que un ninja'], ['Daño', '30% más que un ninja']],
      ['Lanza una bomba de humo y aparece en otro lado, siempre a la vista.', 'Desde ahí lanza un kunai explosivo.', 'De cerca ataca con dagas.']],
    ['shinobi', 'El Maestro de las Sombras', [['Vida', '3942'], ['Daño', '42']],
      ['Espera sentado en la aldea ninja. Primero manda a un señuelo con su aspecto.',
       'Dagas que te lanzan lejos, y abanicos de 3 kunais: cada 5 lanzamientos, uno explota con mucha fuerza.',
       'Si lo acorralas, se mueve de lado con una bomba de humo.',
       'Crea un clon de sí mismo (con la vida de un ninja normal).',
       'Definitiva — Danza del Dragón Azul: se envuelve en un dragón chino de energía azul y te persigue 6 segundos embistiendo todo a su paso. En forma de dragón recibe 20% menos daño.',
       'Con menos de 30% de vida se aleja, saca una katana enorme y carga contra ti con cortes de largo alcance. Así recibe 20% menos daño, y sus clones también usan katana.',
       'En la arena: cuando su clon cae, él aparece detrás de su rival.']],
    ['beast', 'Mordrak, el Terror Encadenado', [['Vida', '2200'], ['Daño', '40']],
      ['Un monstruo encadenado de los calabozos de un reino lejano. Solo aparece en la Arena.',
       'Zarpazo: un golpe enorme de sus garras que lanza lejos.',
       'Torbellino de cadenas: gira sus cadenas rotas y golpea a todos a su alrededor.',
       'Salto: se lanza sobre su presa y hace temblar el suelo.',
       'Crías del calabozo: saca criaturas débiles.',
       'Con 40% de vida rompe sus cadenas: se enfurece, corre más y ataca más seguido.']],
    ['royalGuard', 'Guardia Real', [['Vida', '230'], ['Daño', '26']], ['Los soldados del rey: la armadura de su caballero, sin sus trucos, pero mucho más fuertes.']],
    ['spawnling', 'Cría del calabozo', [['Vida', '45'], ['Daño', '6']], ['Criaturas que Mordrak saca de la oscuridad. Rápidas pero débiles.']],
    ['darkness', 'La Oscuridad', [['Vida', '3564'], ['Daño', '41']],
      ['Te espera en el claro del Bosque oscuro, rodeada de 4 antorchas apagadas.',
       'Rayo de oscuridad: su ataque básico.',
       'Abrazo de sombra: su sombra te atrapa, te arrastra hacia ella y te da un golpe fuerte que te lanza hacia atrás.',
       'Lazos de sombra: hace salir lazos del suelo junto a sus enemigos que dan latigazos.',
       'Eclipse: hace temblar todo, se vuelve sombra (recibe la mitad de daño) y daña a todos, curándose con la vida que les quita.',
       'Antorchas: enciéndelas con tu fuego. Por cada antorcha apagada resiste 5% más de daño, y su sombra las apaga cada cierto tiempo.',
       'Al caer suelta un cristal mágico.']],
    ['wolf', 'Lobo', [['Vida', '55 (+10 por oleada)'], ['Daño', '9 (+1,3 por oleada)']],
      ['Vive en el Bosque oscuro.', 'Rápido. Ataca de cerca con sus garras.']],
    ['shadow', 'Sombra', [['Vida', '45 (+8 por oleada)'], ['Daño', '8 (+1,2 por oleada)']],
      ['Vive en el Bosque oscuro.', 'Lanza bolas de oscuridad con borde blanco desde lejos.']],
    ['royal', 'El Caballero del Rey', [['Vida', '2600'], ['Daño', '22']],
      ['Llega en la oleada 30. Un soldado con armadura que aguanta mucho.',
       'Espadazos: su ataque básico.',
       'Carga con escudo: se lanza tras su escudo empujando a todos y es inmortal durante 1 segundo.',
       'Tornado: gira con la espada y recorre el campo muy rápido haciendo mucho daño.',
       'Espada del Rey: su espada se ilumina; durante 5 segundos ataca y corre muchísimo más rápido.',
       'Último aliento: la primera vez que cae recupera el 100% de su vida y lanza estocadas rápidas a todos lados; cada una le quita 5% de vida.']],
    ['flecha', 'La Flecha', [['Vida', '1500'], ['Daño', '18']],
      ['Flechas mágicas: más rápidas, atraviesan a todos los enemigos.',
       'Súper flecha: de vez en cuando lanza una flecha enorme que empuja a quienes golpea.',
       'Escape: si la rodean, se teletransporta al otro lado del mapa y suelta una pequeña bomba que casi no hace daño pero lanza lejos a todos.',
       'Lluvia de flechas: lanza flechas al aire que caen donde estaban sus enemigos al dispararse. Las marcas rojas avisan: ¡muévete!',
       'Capa: con menos de 30% de vida se envuelve en su capa y recibe 70% menos de daño a distancia y 10% menos de daño cuerpo a cuerpo. Se vuelve transparente y solo brillan sus ojos.',
       'Al caer suelta un cristal mágico.']],
  ];
  function minionAlmanac() {
    const st = k => minionStats(k, minionLevel[k]);
    return [
      ['sword', 'Esqueleto espadachín', [['Vida', st('sword').maxHp], ['Daño', st('sword').dmg]],
        ['Pelea cuerpo a cuerpo.', 'Con la Espada del Campeón roba el 15% del daño que hace como vida.', 'Lo consigues venciendo 5 caballeros.']],
      ['bow', 'Esqueleto arquero', [['Vida', st('bow').maxHp], ['Daño', st('bow').dmg]],
        ['Dispara flechas de lejos y se aleja si lo atacan de cerca.', 'Lo consigues venciendo 5 arqueros.']],
      ['heal', 'Sanador oscuro', [['Vida', st('heal').maxHp], ['Cura', '50% esbirros · 18% dragón']],
        ['Cura con magia roja en 3 s. Primero a tus esbirros, a ti solo si tienes menos de 40% de vida (o si nadie más lo necesita).', 'Se teletransporta junto a quien necesita curación cada 7 s.', 'Lo consigues venciendo 5 sanadores.']],
      ['shield', 'Esqueleto escudero', [['Vida', st('shield').maxHp], ['Daño', st('shield').dmg]],
        ['Provocar: cada 9 s obliga a los héroes cercanos a atacarlo durante 4 s. No funciona con jefes ni minijefes.', 'Mientras provoca recibe 20% menos de daño.', 'Lo consigues venciendo 5 escuderos.']],
      ['gob', 'Duende', [['Vida', st('gob').maxHp], ['Daño', st('gob').dmg]],
        ['Ataca primero a sanadores, arqueros y magos.', 'Reaparece solo 10 s después de caer.', 'Se une a ti al vencer el Ataque duende.']],
    ];
  }
  let almTab = 'heroes';
  function renderAlmanac(sel) {
    shopGold.textContent = '📖';
    shopItems.innerHTML = '';
    const BOSSES = ['boss', 'flecha', 'royal', 'golden', 'trident', 'sage', 'shaolin', 'darkness', 'beast', 'shinobi', 'kraken'], MINIS = ['mage', 'goblinElite'];
    const list = almTab === 'heroes' ? ALMANAC.filter(a => !BOSSES.includes(a[0])) : almTab === 'bosses' ? BOSSES.map(k => ALMANAC.find(a => a[0] === k)).filter(Boolean) : minionAlmanac();
    if (!sel) {
      const tabs = document.createElement('div'); tabs.className = 'alm-tabs';
      for (const [k, label] of [['heroes', '⚔️ Héroes'], ['bosses', '👑 Jefes'], ['minions', '💀 Esbirros']]) {
        const b = document.createElement('button'); b.textContent = label; if (almTab === k) b.className = 'on';
        b.addEventListener('click', () => { almTab = k; renderAlmanac(); });
        tabs.appendChild(b);
      }
      shopItems.appendChild(tabs);
    }
    const e = sel && list.find(a => a[0] === sel);
    if (e) {
      const [key, name, stats, abil] = e;
      const d = document.createElement('div'); d.className = 'alm-detail';
      d.innerHTML = `<img src="${almIcon(key)}" alt=""><div class="name">${name}</div>` +
        `<div class="alm-stats">${stats.map(([k, v]) => `<span>${k}: <b>${v}</b></span>`).join('')}</div>` +
        `<div class="alm-sec">Habilidades</div><ul class="alm-abil">${abil.map(a => `<li>${a}</li>`).join('')}</ul>`;
      const back = document.createElement('button'); back.className = 'alm-back'; back.textContent = '← Volver al almanaque';
      back.addEventListener('click', () => renderAlmanac());
      d.appendChild(back);
      shopItems.appendChild(d);
      return;
    }
    const grid = document.createElement('div'); grid.className = 'alm-grid';
    for (const [key, name] of list) {
      const b = document.createElement('button'); b.className = 'alm-tile' + (MINIS.includes(key) ? ' mini' : almTab === 'bosses' ? ' bossy' : '');
      b.innerHTML = `<img src="${almIcon(key)}" alt=""><span>${name}</span>` + (MINIS.includes(key) ? '<i class="tag">Minijefe</i>' : '');
      b.addEventListener('click', () => renderAlmanac(key));
      grid.appendChild(b);
    }
    shopItems.appendChild(grid);
  }
  // Settings are remembered on this device when possible
  const cfg = { bigHp: false, gift: true, startWave: 5, allMaps: false };
  // Locations unlock in order: beat one to reveal the next
  // ROUTE and PLACES come from the map registry (01b_maps.js): the order of the road is MAP_ORDER there
  let beaten = {};
  try { beaten = JSON.parse(localStorage.getItem(SK('maps')) || '{}'); } catch (e) {}
  function beatMap(id) { if (!ROUTE.includes(id)) return; beaten[id] = true; try { localStorage.setItem(SK('maps'), JSON.stringify(beaten)); } catch (e) {} }
  function isOpen(id) { const i = ROUTE.indexOf(id), D = TRAVEL[id]; return cfg.allMaps || i === 0 || !!beaten[ROUTE[i - 1]] || !!(D && D.alsoOpenWith && D.alsoOpenWith.some(k => beaten[k])); }
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(SK('cfg')) || '{}')); } catch (e) {}
  if (PROFILE !== 'test') { cfg.bigHp = false; cfg.allMaps = false; cfg.minionKill = false; cfg.dmgX = 1; cfg.skipMobs = false; cfg.realistic = false; } // cheats only exist in the test game
  if (PROFILE === 'test') { cfg.allMaps = true; for (const k in atkOwn) atkOwn[k] = true; } // the test game opens everything: every place, and every ability
