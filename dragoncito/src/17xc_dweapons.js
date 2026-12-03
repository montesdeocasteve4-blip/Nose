  // ===== The weapons of the bosses: icons, the chest of the barracks and the equip buttons (you and each member of the guild) =====
  const dwImgs = {};
  function dwImg(id) { // a small picture of each weapon, drawn once
    if (dwImgs[id]) return dwImgs[id];
    const cv = document.createElement('canvas'); cv.width = cv.height = 72; const c = cv.getContext('2d'); c.translate(36, 36); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1c1208'; c.lineWidth = 2;
    if (id === 'gruk') { // two crossed curved goblin blades, rusty and chipped, with leather grips
      for (const s of [-1, 1]) { c.save(); c.rotate(s * .72); c.fillStyle = '#6a4a2a'; c.fillRect(-3, 8, 6, 17); c.strokeRect(-3, 8, 6, 17); c.strokeStyle = '#2a1a0a'; c.lineWidth = 1; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-3, 11 + i * 5); c.lineTo(3, 13 + i * 5); c.stroke(); } c.lineWidth = 2; c.strokeStyle = '#1c1208';
        c.fillStyle = '#8a7a52'; c.fillRect(-7, 5, 14, 4); c.strokeRect(-7, 5, 14, 4); c.fillStyle = '#b8c0b0'; c.beginPath(); c.moveTo(-4, 5); c.quadraticCurveTo(-9, -12, 2, -29); c.quadraticCurveTo(4, -12, 4, 5); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(-1, 2); c.quadraticCurveTo(-4, -12, 1, -24); c.lineTo(0, -10); c.closePath(); c.fill(); c.fillStyle = '#7a5a2a'; c.fillRect(-1, -14, 3, 2); c.fillRect(2, -6, 2, 2); c.restore(); } }
    else if (id === 'maldric') { // a heavy butcher's cleaver with a hanging hole, rust and a dark stain
      c.save(); c.rotate(-.62); c.fillStyle = '#5a3a1c'; c.fillRect(-4, 4, 8, 24); c.strokeRect(-4, 4, 8, 24); c.fillStyle = '#c8a050'; c.fillRect(-4.6, 10, 9.2, 2.4); c.fillRect(-4.6, 19, 9.2, 2.4);
      c.fillStyle = '#a8a8a0'; c.beginPath(); c.moveTo(-14, 4); c.lineTo(-14, -22); c.quadraticCurveTo(-14, -28, -8, -28); c.lineTo(10, -28); c.lineTo(14, 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#7a8088'; c.fillRect(-14, -2, 28, 6); c.strokeRect(-14, -2, 28, 6);
      c.fillStyle = '#1c1208'; c.beginPath(); c.arc(0, -20, 3.2, 0, 6.3); c.fill(); c.fillStyle = 'rgba(140,60,30,.7)'; c.beginPath(); c.ellipse(-6, -10, 4, 6, .3, 0, 6.3); c.fill(); c.fillStyle = 'rgba(150,40,40,.8)'; c.beginPath(); c.ellipse(8, -22, 2.4, 3, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-12, -26, 3, 20); c.restore(); }
    else if (id === 'crown') { // the crown of the Frog King: gold, three tall points, jewels and a green gem
      c.fillStyle = '#f2c63a'; c.strokeStyle = '#5a3a06'; c.lineWidth = 2; c.beginPath(); c.moveTo(-24, 14); c.lineTo(-27, -16); c.lineTo(-13, -4); c.lineTo(0, -24); c.lineTo(13, -4); c.lineTo(27, -16); c.lineTo(24, 14); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#c8962a'; c.fillRect(-24, 6, 48, 8); c.strokeRect(-24, 6, 48, 8); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(-20, 4); c.lineTo(-22, -10); c.lineTo(-14, -2); c.closePath(); c.fill();
      for (const [x, y, col] of [[-27, -16, '#e8504a'], [0, -24, '#3ae08a'], [27, -16, '#e8504a']]) { c.fillStyle = col; c.strokeStyle = '#3a2a06'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, 4, 0, 6.3); c.fill(); c.stroke(); }
      c.fillStyle = '#3ae08a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(6, 6); c.lineTo(0, 12); c.lineTo(-6, 6); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#4a9a3a'; c.beginPath(); c.ellipse(-16, 12, 5, 2.6, 0, 0, 6.3); c.ellipse(15, 13, 4, 2.4, 0, 0, 6.3); c.fill(); }
    else if (id === 'garras') { // the claws of the Super Mole: a big pink digging paw with three long cream claws
      c.fillStyle = '#f4b8aa'; c.strokeStyle = '#4a3a44'; c.lineWidth = 2; c.beginPath(); c.ellipse(-6, 12, 18, 13, -.3, 0, 6.3); c.fill(); c.stroke(); c.fillStyle = '#fff3dc';
      for (const [a, b, d] of [[-.5, 0, -16], [0, 0, -22], [.5, 0, -16]]) { c.save(); c.translate(-6 + a * 26 + 8, -2); c.rotate(a * .6 + .2); c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-5, d / 2, 2, d); c.quadraticCurveTo(4, d / 2, 4, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); } }
    else if (id === 'gota') { // the drop of the king: a green gel drop with a tiny crown
      c.fillStyle = '#5fd36f'; c.strokeStyle = '#1f7a34'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -26); c.bezierCurveTo(8, -12, 24, -2, 22, 12); c.bezierCurveTo(20, 28, -20, 28, -22, 12); c.bezierCurveTo(-24, -2, -8, -12, 0, -26); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-9, 4, 4, 8, .4, 0, 6.3); c.fill();
      c.fillStyle = '#ffd24a'; c.strokeStyle = '#6a4a08'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, 2); c.lineTo(-10, -8); c.lineTo(-4, -3); c.lineTo(0, -11); c.lineTo(4, -3); c.lineTo(10, -8); c.lineTo(9, 2); c.closePath(); c.fill(); c.stroke(); }
    else if (id === 'maillo') { // the hammer of Ferrox: a black iron head with a glowing face and a thick wooden handle
      c.save(); c.rotate(.55); c.fillStyle = '#6a4a2a'; c.fillRect(-3.5, -6, 7, 34); c.strokeRect(-3.5, -6, 7, 34); c.fillStyle = '#4a4a56'; c.fillRect(-17, -26, 34, 20); c.strokeRect(-17, -26, 34, 20);
      c.fillStyle = '#ff7a20'; c.fillRect(-17, -26, 6, 20); c.fillRect(11, -26, 6, 20); c.strokeRect(-17, -26, 6, 20); c.strokeRect(11, -26, 6, 20); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-9, -24, 18, 3); c.restore(); }
    else { // the fang of the snake: a curved ivory tooth, a leather-wrapped root and green venom
      c.save(); c.rotate(.5); c.fillStyle = '#6a4a2a'; c.fillRect(-5, 8, 10, 20); c.strokeRect(-5, 8, 10, 20); c.strokeStyle = '#2a1a0a'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-5, 10 + i * 5); c.lineTo(5, 13 + i * 5); c.stroke(); } c.strokeStyle = '#1c1208'; c.lineWidth = 2;
      c.fillStyle = '#4a8a3a'; c.beginPath(); c.moveTo(-8, 8); c.lineTo(8, 8); c.lineTo(5, 3); c.lineTo(-5, 3); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#f2ead0'; c.beginPath(); c.moveTo(-6, 3); c.quadraticCurveTo(-14, -14, 6, -32); c.quadraticCurveTo(0, -12, 6, 3); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(180,160,120,.5)'; c.beginPath(); c.moveTo(-2, 2); c.quadraticCurveTo(-8, -12, 4, -26); c.lineTo(1, -10); c.closePath(); c.fill();
      c.fillStyle = '#7ae04a'; c.strokeStyle = '#1c4a10'; c.lineWidth = 1; for (const [x, y, r] of [[5, -30, 2.2], [7, -23, 1.8], [8, -16, 1.5]]) { c.beginPath(); c.arc(x, y, r, 0, 6.3); c.fill(); c.stroke(); } c.restore(); }
    return dwImgs[id] = cv.toDataURL();
  }
  function dwHolderName(h) { if (h === 'dragon') return 'Tú'; const pt = DT_PATRONS.find(p => p.id === h); return pt ? pt.name : '?'; }
  function dwHolderOf(wid) { for (const k in DS.eq) if (DS.eq[k] === wid) return k; return null; }
  function dwEquip(holder, wid) { // one weapon, one holder
    for (const k in DS.eq) if (DS.eq[k] === wid) delete DS.eq[k];
    if (wid) DS.eq[holder] = wid; else delete DS.eq[holder]; dsSave(); dsSnd('chirp');
  }
  const dwChips = W => `<span class="wfx">${W.fx}</span>`;
  function dwDrop(cfg) { // a dungeon sometimes gives the weapon of its boss (you can have 4 at most)
    const W = cfg && DT_WEAPONS.find(w => w.id === cfg.weapon); if (!W || DS.wp[W.id] || Object.keys(DS.wp).length >= DT_WP_MAX || Math.random() > (W.chance || .5)) return '';
    DS.wp[W.id] = true; dsSave();
    return `<div style="margin-top:8px;padding:6px;border-radius:10px;background:#fbf3dc;border:2px solid #c8962a"><img src="${dwImg(W.id)}" width="44" height="44" style="vertical-align:middle"> <b>🎁 ¡Arma obtenida: ${W.name}!</b><br><small>${W.fx}. Está en el baúl del cuartel.</small></div>`;
  }
  function dwCardHtml(id) { // the section of a member's card (id = member id) or the dragon's ('dragon')
    const cur = DS.eq[id], W = DT_WEAPONS.find(w => w.id === cur), own = DT_WEAPONS.filter(w => DS.wp[w.id]);
    const head = W ? `<div class="sk"><img src="${dwImg(W.id)}" width="38" height="38"><div><b>${W.name}</b><small>${W.from}</small><span>${W.d}</span>${dwChips(W)}</div></div>` : '<div class="sk off"><i>✋</i><div><b>Sin arma</b><span>' + (own.length ? 'Elige una de las armas del baúl.' : 'Vence a los jefes de las mazmorras: a veces sueltan su arma.') + '</span></div></div>';
    const btns = own.map(w => { const h = dwHolderOf(w.id), mine = h === id; return `<button class="btn alt wbtn${mine ? ' on' : ''}" data-eq="${w.id}|${id}">${mine ? '✔ ' : ''}${w.name}${h && !mine ? ' <small>(la lleva ' + dwHolderName(h) + ')</small>' : ''}</button>`; }).join('') + (cur ? `<button class="btn alt wbtn" data-eq="|${id}">Quitar arma</button>` : '');
    return `<div class="msec">Arma</div>${head}<div class="wrow">${btns}</div>`;
  }
  function dwBind(root, refresh) { for (const b of root.querySelectorAll('[data-eq]')) b.addEventListener('click', () => { const [w, h] = b.dataset.eq.split('|'); dwEquip(h, w); refresh(); }); }
  let dwSel = null; // the weapon picked in the chest
  function dwChestPanel() { // the chest: a grid of squares with the picture of each weapon (room for many more); pick one to see it and to choose who carries it
    const holders = [{ id: 'dragon', n: 'Tú' }].concat(DS.guild.map(g => ({ id: g.id, n: dwHolderName(g.id) })));
    if (dwSel && !DS.wp[dwSel]) dwSel = null;
    const cells = []; for (let i = 0; i < DT_WP_MAX; i++) { const W = DT_WEAPONS[i];
      if (W && DS.wp[W.id]) { const h = dwHolderOf(W.id); cells.push(`<button class="cell on${dwSel === W.id ? ' sel' : ''}" data-pick="${W.id}" title="${W.name}"><img src="${dwImg(W.id)}">${h ? `<em>${h === 'dragon' ? '🐲' : dwHolderName(h)[0]}</em>` : ''}</button>`); }
      else cells.push(`<div class="cell"${W ? ' title="Arma de ' + W.boss + ' · ' + W.from + ' · ' + Math.round(W.chance * 100) + '%"' : ''}>${W ? '<b>?</b>' : ''}</div>`); }
    const W = DT_WEAPONS.find(w => w.id === dwSel), h = W && dwHolderOf(W.id);
    const detail = W ? `<div class="sk"><img src="${dwImg(W.id)}" width="46" height="46"><div><b>${W.name}</b><small>Arma de ${W.boss} · ${h ? 'la lleva ' + dwHolderName(h) : 'guardada en el baúl'}</small><span>${W.d}</span>${dwChips(W)}<div class="wrow">${holders.map(o => `<button class="btn alt wbtn${h === o.id ? ' on' : ''}" data-eq="${W.id}|${o.id}">${h === o.id ? '✔ ' : ''}${o.n}</button>`).join('')}${h ? `<button class="btn alt wbtn" data-eq="${W.id}|">Guardar</button>` : ''}</div></div></div>` : '<div class="sk off"><i>👆</i><div><b>Elige un arma</b><span>' + (Object.keys(DS.wp).length ? 'Toca una casilla para verla y equiparla.' : 'Aún no tienes ninguna: vence a los jefes de las mazmorras.') + '</span></div></div>';
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>🧰 El baúl de armas</h3><div class="sub">${Object.keys(DS.wp).length} / ${DT_WP_MAX} armas · cada una viene de un jefe de mazmorra</div><div class="wgrid">${cells.join('')}</div>${detail}</div>`;
    dvTav.querySelector('.dtX').addEventListener('click', dvClose);
    for (const b of dvTav.querySelectorAll('[data-pick]')) b.addEventListener('click', () => { dwSel = b.dataset.pick; dwChestPanel(); });
    for (const b of dvTav.querySelectorAll('[data-eq]')) b.addEventListener('click', () => { const [w, hh] = b.dataset.eq.split('|'); if (hh) dwEquip(hh, w); else { for (const k in DS.eq) if (DS.eq[k] === w) delete DS.eq[k]; dsSave(); } dwChestPanel(); });
  }
  const dwChestBtn = document.createElement('button'); dwChestBtn.id = 'dwChest'; dwChestBtn.hidden = true; document.body.appendChild(dwChestBtn);
  { const css = document.createElement('style'); css.textContent = `#dwChest { position: fixed; left: 50%; bottom: calc(232px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 10px 18px; border-radius: 999px; border: 2px solid #ffe0a0; background: linear-gradient(180deg, #a8742a, #5a3a10); color: #fff6dc; font: bold 14px system-ui, sans-serif; box-shadow: 0 4px 0 #2a1806, 0 0 16px rgba(255,200,90,.5); white-space: nowrap } #dwChest[hidden] { display: none }
    .dtBox .sk .wfx { color: #eaffea; display: inline-block; margin-top: 3px; padding: 1px 7px; border-radius: 999px; background: #2f6a3a; color: #eaffea; font: bold 10px system-ui, sans-serif } .dtBox .wrow { display: flex; flex-wrap: wrap; gap: 5px; margin: 5px 0 2px } .dtBox .wbtn { width: auto; display: inline-block; margin: 0; flex: 0 1 auto; padding: 5px 9px; font-size: 11.5px } .dtBox .wbtn.on { border-color: #2f7a2a; background: #cfe8c0; color: #1a4a14 } .dtBox .wgrid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin: 4px 0 10px } .dtBox .cell { position: relative; aspect-ratio: 1; border-radius: 10px; border: 2px dashed rgba(90,60,30,.35); background: rgba(0,0,0,.06); display: grid; place-items: center; padding: 0; color: rgba(90,60,30,.4); font-size: 18px } .dtBox .cell.on { border: 2px solid #8a5a2a; background: radial-gradient(circle at 50% 40%, #fff6dc, #d8c090); cursor: pointer } .dtBox .cell.sel { border-color: #2f7a2a; box-shadow: 0 0 0 2px #7ad86a } .dtBox .cell img { width: 86%; height: 86%; object-fit: contain } .dtBox .cell em { position: absolute; right: 2px; bottom: 1px; font: bold 10px system-ui, sans-serif; font-style: normal; padding: 0 4px; border-radius: 6px; background: #2f6a3a; color: #fff } .dtBox .sk img { flex: none; border-radius: 8px; background: rgba(0,0,0,.12) }`; document.head.appendChild(css); }
  const dwChestNear = () => mode === 'dbarracks' && !!city && !!city.db && Math.hypot(dragon.x - 14.5 * 32, dragon.y - 8.5 * 32) < 64;
  dwChestBtn.addEventListener('click', e => { e.stopPropagation(); if (dwChestNear() && !shopOpen && !city.db.sp) { resetJoy(); fireHeld = false; shopOpen = true; dwChestPanel(); dvTav.style.display = 'flex'; } });
  function dwUi() { const on = dwChestNear() && !shopOpen && !trans && !cine && !city.db.sp; if (dwChestBtn.hidden === on) dwChestBtn.hidden = !on; if (on) { const tx = '🧰 Abrir el baúl de armas (' + Object.keys(DS.wp).length + '/' + DT_WP_MAX + ')'; if (dwChestBtn.textContent !== tx) dwChestBtn.textContent = tx; } }
