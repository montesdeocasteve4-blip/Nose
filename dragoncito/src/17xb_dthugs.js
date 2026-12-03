  // ===== The back room of the tavern ("Salón de pleitos"): adventurers who will never join your guild and only look for trouble. They fight you only if you accept with the button. They learn from every defeat (they level up), the better they are the more you learn from beating them, and if they win they take some of your energy =====
  const DTH_RING = { x0: 19.8 * 32, x1: 27.4 * 32, y0: 3.1 * 32, y1: 9.3 * 32 };
  const DTH_DEF = [
    { id: 'rufo', skill: { k: 'rage', n: 'Furia', d: 'Con menos de la mitad de vida pega +30%' }, role: 'striker', bio: 'Pega primero y pregunta después.', name: 'Rufo', x: 19.6, y: 3.2, shirt: '#8a2a2a', pants: '#2a2a2a', hair: '#1a1a1a', hat: 'bandana', wp: 'axe', lines: ['¿Qué miras, sombrero?', 'Aquí mando yo.', 'Pareces un espantapájaros, detective.'] },
    { id: 'garra', skill: { k: 'luck', n: 'Golpe de suerte', d: '12% de que un golpe haga el doble' }, role: 'balanced', bio: 'Cree que es el mejor. Todavía.', name: 'Garra', x: 27.6, y: 3.4, shirt: '#3a3a4a', pants: '#4a2a2a', hair: '#8a4a1a', hat: 'none', wp: 'sword', lines: ['Dicen que eres un cobarde.', 'Acepta un combate, si te atreves.', 'Nadie me gana. Nadie.'] },
    { id: 'dacio', skill: { k: 'guard', n: 'Guardia', d: 'Cada 3.er golpe que recibe se reduce un 60%' }, role: 'tank', bio: 'Aguanta lo que le echen.', name: 'Dacio', x: 19.6, y: 9.1, shirt: '#5a4a2a', pants: '#2a2a3a', hair: '#2a1a10', hat: 'hood', wp: 'sword', lines: ['Me debes una pelea.', 'Este rincón es mío.', 'Te voy a quitar ese sombrero.'] },
    { id: 'vesna', skill: { k: 'counter', n: 'Contraataque', d: '25% de devolver el golpe que recibe' }, role: 'striker', bio: 'Rápida y orgullosa. No sigue a nadie.', name: 'Vesna', fem: true, hs: 'pony', skirt: '#4a2a4a', x: 27.6, y: 9.0, shirt: '#2a2a3a', pants: '#3a2a3a', hair: '#1a1a1a', hat: 'none', wp: 'sword', lines: ['Nadie me invita a su gremio... mejor.', 'Yo no sigo a nadie. Ni a ti.', 'Acércate y verás.'] },
  ];
  const dthLv = n => (DS.th[n.thug] || { lv: 1 }).lv;
  const dthNeed = lv => 6 + 3 * lv; // experience a troublemaker needs to improve
  const DTH_RANK_LV = [1, 5, 10, 15], dthRk = lv => lv >= 15 ? 3 : lv >= 10 ? 2 : lv >= 5 ? 1 : 0; // they rank up much sooner than the rest, and every rank brings a skill (the ladder of their role)
  const dthSkills = n => (DT_LADDER[n.role] || []).slice(0, dthRk(dthLv(n)));
  function dthAdd(V) { // the troublemakers are people of the tavern like the rest, but they never join: they pick fights
    for (const d of DTH_DEF) V.npcs.push({ x: d.x * 32, y: d.y * 32, kind: 'stand', shirt: d.shirt, pants: d.pants, hair: d.hair, hat: d.hat, wp: d.wp, fem: d.fem, hs: d.hs, skirt: d.skirt, name: d.name, thug: d.id, skill: d.skill, role: d.role, bio: d.bio, lines: d.lines, home: { x: d.x * 32, y: d.y * 32 }, path: [], pi: 1, face: -1, t: Math.random() * 9, say: null, cool: 3 + Math.random() * 4, walk: false, sw: 0, ws: 'idle', wt: 0, hp: 4 });
    V.fight = null;
  }
  function dthXp(v) { DS.dx = (DS.dx || 0) + v; while ((DS.dl || 1) < DT_MAXLV && DS.dx >= dtNeed(DS.dl || 1)) { DS.dx -= dtNeed(DS.dl || 1); DS.dl = (DS.dl || 1) + 1; say('⬆ ¡Subes a Nv ' + DS.dl + '!', '#ffe08a', true); } dsRankSync(); }
  const dthKeys = n => new Set([n.skill.k].concat(dthSkills(n).map(x => x.k)));
  function dthStats(n) { // his own life, damage and attack speed (like any other adventurer of his role and level)
    let S = dtAllyStats(n.role, dthLv(n), null), sk = dthKeys(n); if (sk.has('trained')) S = { ...S, maxHp: Math.round(S.maxHp * 1.1), dmg: +(S.dmg * 1.1).toFixed(1) }; if (sk.has('discipline')) S = { ...S, sp: S.sp * 1.1 }; return S;
  }
  const dthNear = () => { const V = mode === 'dtavern' && city && city.dv; if (!V || V.fight) return null; let best = null, bd = 60; for (const n of V.npcs) if (n.thug) { const dd = Math.hypot(dragon.x - n.x, dragon.y - n.y); if (dd < bd) { bd = dd; best = n; } } return best; };
  function dthStart(n) {
    const V = city.dv; dragon.hp = dragon.maxHp; V.fight = Object.assign(dlBegin(n, dlFoe(dthStats(n), [...dthKeys(n)]), DTH_RING, 0), { lv: dthLv(n) }); resetJoy(); dsSnd('warn'); burst(n.x, n.y - 8, 10, [255, 120, 90]);
    say('🥊 ¡Pelea! Con tu vida y tu daño: esquiva y responde cuando acabe de atacar', '#ffb89a', true); dtSay(n, '¡Vamos, detective!');
  }
  function dthEnd(win) {
    const V = city.dv, F = V.fight, n = F.n, lv = F.lv; V.fight = null; fireHeld = false; resetJoy(); n.ws = 'idle'; n.walk = false; n.sw = 0; dragon.hp = dragon.maxHp;
    if (win) { const gain = Math.max(1, Math.round(1 + lv / 2)), th = DS.th[n.thug] || (DS.th[n.thug] = { lv: 1, xp: 0 }), before = th.lv; th.xp += 4 + lv; while (th.lv < 30 && th.xp >= dthNeed(th.lv)) { th.xp -= dthNeed(th.lv); th.lv++; } dthXp(gain); dsSave(); dsSnd('chirp'); if (dthRk(th.lv) > dthRk(before)) { const sk = (DT_LADDER[n.role] || [])[dthRk(th.lv) - 1]; setTimeout(() => say('⭐ ' + n.name + ' subió a rango ' + DT_RANKS_M[dthRk(th.lv)] + (sk ? ' y aprendió ' + sk.n : ''), '#ffd98a', true), 2600); }
      say('🏆 ¡Ganaste! +' + gain + ' xp' + (th.lv > before ? ' · ' + n.name + ' aprendió de la derrota: Nv ' + th.lv : ' · ' + n.name + ' aprende de la derrota'), '#ffe08a', true); dtSay(n, ['Está bien, está bien... aprendo de esto.', 'Qué golpe. La próxima vez no te será tan fácil.'][Math.floor(Math.random() * 2)]); }
    else { const loss = Math.min(DS.orbs, 1 + lv); DS.orbs -= loss; dsSave(); dsSnd('bonk'); say(loss ? '💢 Perdiste: ' + n.name + ' te quitó ' + loss + ' ◆ de energía' : '💢 Perdiste... por suerte no llevabas energía', '#ffb89a', true); dtSay(n, ['Ja ja ja. ¡Gracias por la propina!', 'Te dije que nadie me gana.'][Math.floor(Math.random() * 2)]); }
  }
  function dthUpdate(dt) { // (called from the tavern's update)
    const V = city.dv, d = dragon, F = V.fight; if (!V.npcs.some(n => n.thug)) return;
    for (const n of V.npcs) { if (!n.thug || (F && F.n === n)) continue; n.sw = 0; n.walk = false; const hd = Math.hypot(n.home.x - n.x, n.home.y - n.y); if (hd > 4) { const dx = n.home.x - n.x, dy = n.home.y - n.y; n.x += dx / hd * 40 * dt; n.y += dy / hd * 40 * dt; n.face = dx < 0 ? -1 : 1; n.walk = true; } else n.face = d.x < n.x ? -1 : 1; }
    if (!F) return; const r = dlUpdate(F, dt); if (r) dthEnd(r === 'win');
  }
  function dthWorld() { // the rope while you fight, his life, and the name and level of each troublemaker
    const V = city && city.dv; if (!V) return; const F = V.fight;
    if (F) { const R = DTH_RING; ctx.save(); ctx.strokeStyle = 'rgba(255,90,70,.75)'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]); ctx.lineDashOffset = -F.t * 14; ctx.strokeRect(R.x0 - 8, R.y0 - 10, R.x1 - R.x0 + 16, R.y1 - R.y0 + 20); ctx.restore(); dlWorld(F); }
    ctx.save(); ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; for (const n of V.npcs) if (n.thug && !n.say) { const t = '⚔ ' + n.name + ' · Nv ' + dthLv(n), yy = n.y - 22 - (F && F.n === n ? 18 : 0); ctx.fillStyle = 'rgba(255,110,90,.9)'; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 2; ctx.strokeText(t, n.x, yy); ctx.fillText(t, n.x, yy); } ctx.restore();
  }
  function dthPaint(m) { // the back room: a sawdust ring with a rope, crates, a rack of old trophies and glowing lanterns
    const T = 32, cx = 23.6 * T, cy = 6.2 * T, rx = 4.3 * T, ry = 3.4 * T;
    m.fillStyle = '#9a7a48'; m.beginPath(); m.ellipse(cx, cy, rx, ry, 0, 0, 6.3); m.fill(); m.fillStyle = '#b08c56'; m.beginPath(); m.ellipse(cx, cy, rx - 10, ry - 9, 0, 0, 6.3); m.fill();
    m.strokeStyle = 'rgba(70,46,20,.4)'; m.lineWidth = 1; for (let i = 0; i < 80; i++) { const a = hash(i, 11) * 6.3, r = Math.sqrt(hash(i, 12)) * .92, sx = cx + Math.cos(a) * rx * r, sy = cy + Math.sin(a) * ry * r; m.beginPath(); m.moveTo(sx, sy); m.lineTo(sx + 4 + hash(i, 13) * 6, sy + (hash(i, 14) - .5) * 3); m.stroke(); }
    m.strokeStyle = '#a8321e'; m.lineWidth = 2.2; m.beginPath(); m.ellipse(cx, cy, rx - 2, ry - 2, 0, 0, 6.3); m.stroke();
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, px = cx + Math.cos(a) * (rx - 2), py = cy + Math.sin(a) * (ry - 2); m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px, py + 4, 4, 1.8, 0, 0, 6.3); m.fill(); m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1e1208'; m.lineWidth = 1; m.fillRect(px - 2, py - 9, 4, 12); m.strokeRect(px - 2, py - 9, 4, 12); m.fillStyle = '#d8402a'; m.fillRect(px - 2, py - 9, 4, 3); }
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(cx - 44, .35 * T, 88, 13, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 9px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('SALÓN DE PLEITOS', cx, .35 * T + 7);
    for (const [x, y] of [[18.6, 5.2], [18.6, 7.4], [28.3, 5.6]]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x * T - 9, y * T + 6, 20, 4); m.fillStyle = '#7a5a30'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; m.fillRect(x * T - 9, y * T - 8, 18, 16); m.strokeRect(x * T - 9, y * T - 8, 18, 16); m.beginPath(); m.moveTo(x * T - 9, y * T); m.lineTo(x * T + 9, y * T); m.moveTo(x * T, y * T - 8); m.lineTo(x * T, y * T + 8); m.stroke(); }
    for (const x of [20.4, 23.6, 26.8]) { m.fillStyle = '#4a4a56'; m.strokeStyle = '#14141a'; m.lineWidth = 1.2; m.fillRect(x * T - 7, 1.1 * T, 14, 10); m.strokeRect(x * T - 7, 1.1 * T, 14, 10); m.fillStyle = '#d8c070'; m.fillRect(x * T - 3, 1.1 * T + 2, 6, 6); } // old trophies on the shelf
  }
  const dthBtn = document.createElement('button'); dthBtn.id = 'dthBtn'; dthBtn.hidden = true; document.body.appendChild(dthBtn);
  { const css = document.createElement('style'); css.textContent = `#dthBtn { position: fixed; left: 50%; bottom: calc(176px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 10px 18px; border-radius: 999px; border: 2px solid #ffd0b0; background: linear-gradient(180deg, #c8402a, #7a1a10); color: #fff4ea; font: bold 14px system-ui, sans-serif; box-shadow: 0 4px 0 #3a0a06, 0 0 16px rgba(255,120,80,.5); white-space: nowrap } #dthBtn[hidden] { display: none }`; document.head.appendChild(css); }
  dthBtn.addEventListener('click', e => { e.stopPropagation(); const n = dthNear(); if (n && !shopOpen) dthStart(n); });
  function dthUi() { const n = !shopOpen && !trans && !cine ? dthNear() : null; if (dthBtn.hidden === !!n) dthBtn.hidden = !n; if (n) { const lv = dthLv(n), tx = '🥊 Aceptar pelea con ' + n.name + ' (Nv ' + lv + ')'; if (dthBtn.textContent !== tx) dthBtn.textContent = tx; } if (dthInfoBtn.hidden === !!n) dthInfoBtn.hidden = !n; if (n) { const tx2 = '👁️ Ver stats de ' + n.name; if (dthInfoBtn.textContent !== tx2) dthInfoBtn.textContent = tx2; } }

  function dthCard(n) { // the stats of a troublemaker, like the card of any other adventurer
    const lv = dthLv(n), th = DS.th[n.thug] || { lv: 1, xp: 0 }, rk = dthRk(lv), R = DT_ROLE[n.role], S = dthStats(n), B = dtAllyStats('balanced', lv, null), need = dthNeed(lv), xw = lv >= 30 ? 100 : Math.round(th.xp / need * 100), hit = +(DT_ATK_AVG / S.sp).toFixed(1);
    const bar = (lab, ico, txt, k, col) => `<div class="mb"><span>${ico} ${lab}</span><div class="bb"><i style="width:${Math.max(6, Math.min(100, Math.round(k * 50)))}%;background:${col}"></i></div><b>${txt}</b></div>`;
    const ladder = (DT_LADDER[n.role] || []).map((x, i) => ({ k: x.k, n: x.n, d: x.d, on: i < rk, tag: 'Rango ' + DT_RANKS_M[i + 1] + ' · Nv ' + DTH_RANK_LV[i + 1] }));
    const skills = [{ k: n.skill.k, n: n.skill.n, d: n.skill.d, on: true, tag: 'Habilidad propia' }].concat(ladder).map(x => `<div class="sk${x.on ? '' : ' off'}"><i>${x.on ? (DV_ICO[x.k] || '⭐') : '🔒'}</i><div><b>${x.n}</b><small>${x.tag}</small><span>${x.d}</span></div></div>`).join('');
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button>
      <div class="mhead"><canvas id="dvPort" width="110" height="130"></canvas><div class="mi"><h3 style="text-align:left">${n.name}</h3><div class="chip" style="background:${n.shirt}">${R.tag}</div><div class="chip dk">Rango ${DT_RANKS_M[rk]}</div><div class="mlv">Nv <b>${lv}</b></div><div class="xp"><i style="width:${xw}%"></i></div><small>${lv >= 30 ? 'Nivel máximo' : th.xp + ' / ' + need + ' xp'}</small></div></div>
      <div class="msec">Estadísticas</div>
      ${bar('Vida', '❤', S.maxHp, S.maxHp / B.maxHp, 'linear-gradient(90deg,#d8483a,#ff8a6a)')}
      ${bar('Daño', '⚔', S.dmg, S.dmg / B.dmg, 'linear-gradient(90deg,#d8a02a,#ffd86a)')}
      ${bar('Vel. de ataque', '⚡', 'cada ' + hit + ' s', S.sp / B.sp, 'linear-gradient(90deg,#3a8ad8,#7acaff)')}
      <div class="msec">Rasgo</div><div class="sk"><i>🎭</i><div><b>Busca-pleitos</b><span>Nunca se unirá a un gremio. Aprende de cada derrota: sube de nivel y de rango, y gana habilidades. Pelea con su vida y su daño.</span></div></div>
      <div class="msec">Habilidades</div>${skills}<div class="bio">“${n.bio}”</div></div>`;
    dvPortrait(dvTav.querySelector('#dvPort'), n); dvTav.querySelector('.dtX').addEventListener('click', dvClose);
  }
  const dthInfoBtn = document.createElement('button'); dthInfoBtn.id = 'dthInfo'; dthInfoBtn.hidden = true; document.body.appendChild(dthInfoBtn);
  { const css = document.createElement('style'); css.textContent = `#dthInfo { position: fixed; left: 50%; bottom: calc(228px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 8px 16px; border-radius: 999px; border: 2px solid #bfeaff; background: linear-gradient(180deg, #3a6aa8, #1a3a6a); color: #fff; font: bold 13px system-ui, sans-serif; box-shadow: 0 3px 0 #0a1a38; white-space: nowrap } #dthInfo[hidden] { display: none }`; document.head.appendChild(css); }
  dthInfoBtn.addEventListener('click', e => { e.stopPropagation(); const n = dthNear(); if (n && !shopOpen) { resetJoy(); fireHeld = false; shopOpen = true; dthCard(n); dvTav.style.display = 'flex'; } });
