  // ===== Skins: accessories you take from bosses. They live in the Mesa de reparaciones (panel "Skins"); one can be worn at a time =====
  // Cuerpo de unicornio (Reina de las Hadas): 5% chance of evading an attack while it is equipped.
  const SKIN_DEF = {
    unicorn: { name: 'Cuerpo de unicornio', ico: '🦄', from: 'Derrota a la Reina de las Hadas', tag: 'Un botín que no era nuestro', skills: ['🦄 Se pega con magia.', '🍀 Evasión: mientras lo llevas, tienes un 5% de probabilidad de esquivar un ataque (el cuerno brilla cuando esquivas).'], quote: '«Nunca fuimos los buenos.»' },
    detective: { name: 'Traje de detective', ico: '🕵️', from: 'Regístrate como aventurero en el gremio del pueblo', tag: 'Licencia de Héroe', skills: ['🕵️ Traje negro y sombrero.', '🎯 Golpe certero: 5% de probabilidad de eliminar de un golpe a un esbirro.', '💥 Contra jefes y minijefes, ese golpe hace el triple de daño.'], quote: '«Elemental.»' },
  };
  const SKIN_IDS = ['unicorn', 'detective'];
  const skins = { owned: { unicorn: false, detective: false }, active: null };
  try { const o = JSON.parse(localStorage.getItem(SK('skins')) || 'null'); if (o) { for (const k of SKIN_IDS) skins.owned[k] = !!(o.owned && o.owned[k]); skins.active = o.active && skins.owned[o.active] ? o.active : null; } } catch (e) {}
  try { if (typeof DS !== 'undefined' && DS && DS.hero) skins.owned.detective = true; } catch (e) {} // already registered: the suit is yours
  if (PROFILE === 'test') for (const k of SKIN_IDS) skins.owned[k] = true; // the test game owns every skin
  function skSave() { try { localStorage.setItem(SK('skins'), JSON.stringify(skins)); } catch (e) {} }
  function skGrant(id) { if (skins.owned[id]) return false; skins.owned[id] = true; skSave(); return true; }
  const skDodge = () => { if (skins.active === 'unicorn' && Math.random() < .05) { skins.dodgeT = performance.now(); return true; } return false; }; // (used by hurtDragon)
  const skSuit = () => skins.active === 'detective' && !arena; // wearing the detective suit (the town always wears it, see dsDisg)
  function skHit(h, amt) { // the detective: 5% on a hit: a minion dies at once, a boss or mini boss takes triple
    if (!skSuit() || !h || h.watcher || h.dying || Math.random() >= .05) return amt;
    floatTxt(h.x, h.y - 40, '¡Golpe certero!');
    return h.boss || h.mini ? amt * 3 : Math.max(amt, (h.hp || 0) + 1);
  }
  // The horn on the dragon: it has to look like it was always yours, so it grows out of the forehead from BEHIND the head (no band, no seam) and stays clear of the eye. It flashes when you dodge.
  function skDrawHorn(d, hx, hy) {
    const now = performance.now(), fl = Math.max(0, 1 - (now - (skins.dodgeT || -1e9)) / 650), t = d.t || 0, L = 11, W = 2.3;
    ctx.save(); ctx.translate(hx + 6.2, hy - 4.4); ctx.rotate(-.82 + Math.sin(t * 2.5) * .02); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(L * .6, 0, 1, L * .6, 0, 16); g.addColorStop(0, `rgba(255,240,200,${.8 * fl})`); g.addColorStop(1, 'rgba(255,190,240,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(L * .6, 0, 16, 0, 6.3); ctx.fill(); ctx.restore(); }
    const body = () => { ctx.beginPath(); ctx.moveTo(-3, -W); ctx.lineTo(L, 0); ctx.lineTo(-3, W); ctx.closePath(); };
    const gr = ctx.createLinearGradient(0, -W, 0, W); gr.addColorStop(0, '#fffbe8'); gr.addColorStop(.55, '#ffe08e'); gr.addColorStop(1, '#e0b060');
    body(); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = '#c9a050'; ctx.lineWidth = .9; ctx.stroke();
    ctx.save(); body(); ctx.clip(); ctx.strokeStyle = 'rgba(205,150,70,.7)'; ctx.lineWidth = .55; for (let k = 0; k < 4; k++) { const x = 2.6 + k * 2.2; ctx.beginPath(); ctx.moveTo(x - 1, -W); ctx.lineTo(x + 1, W); ctx.stroke(); } ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(1, -W * .4); ctx.lineTo(L * .85, -.1); ctx.stroke(); ctx.restore();
    { // a little twinkle that shows up anywhere along the horn, slowly (a new spot each time); on a dodge it flares at a random spot too
      const cyc = t / 3.2, idx = Math.floor(cyc), ph = cyc - idx, seed = fl > 0 ? Math.floor(skins.dodgeT) : idx, env = fl > 0 ? fl : ph < .5 ? Math.pow(Math.sin(ph / .5 * Math.PI), 2) : 0;
      if (env > .02) { const u = .1 + .8 * hash(seed, 17), x = u * L, hw = W * (L - x) / (L + 3), y = (hash(seed, 5) - .5) * hw * 1.2, sz = (fl > 0 ? 3.2 : 2.6) * env;
        ctx.save(); ctx.translate(x, y); ctx.rotate(t * .8); ctx.globalAlpha = Math.min(1, env * 1.4); ctx.fillStyle = '#fff'; ctx.shadowColor = '#ffd6f0'; ctx.shadowBlur = 5; ctx.beginPath(); for (let q = 0; q < 8; q++) { const r = q % 2 ? sz * .32 : sz; ctx.lineTo(Math.cos(q * Math.PI / 4) * r, Math.sin(q * Math.PI / 4) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    ctx.restore();
  }
  const skCss = document.createElement('style');
  skCss.textContent = `
    #skPanel { position: fixed; inset: 0; z-index: 71; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(70,40,18,.82), rgba(6,4,2,.95)); font-family: Georgia, 'Times New Roman', serif }
    #skBox { width: min(330px, 94vw); max-height: 92vh; overflow-y: auto; padding: 16px 14px 14px; border-radius: 18px; color: #f3e6cc; background: linear-gradient(180deg, #4a3220, #2a1c12 60%, #1c120a); border: 3px solid #9a7a4a; box-shadow: 0 12px 40px rgba(0,0,0,.6), inset 0 0 0 2px rgba(0,0,0,.35) }
    #skBox h2 { margin: 0; text-align: center; font-size: 19px; font-style: italic; letter-spacing: .06em; color: #f0d090; text-shadow: 0 1px 0 #000 } #skBox > p { margin: 2px 0 12px; text-align: center; font-size: 10px; letter-spacing: .22em; text-transform: uppercase; opacity: .6 }
    .skCard { padding: 12px; margin-bottom: 9px; border-radius: 13px; background: linear-gradient(180deg, #6a4a2a, #3a2614); border: 2px solid #b8924a; box-shadow: 0 3px 0 #120a04, inset 0 1px 0 rgba(255,255,255,.12) } .skCard.on { border-color: #ffd98a; box-shadow: 0 0 14px rgba(255,217,138,.45), 0 3px 0 #120a04 } .skCard.lock { filter: grayscale(.8) brightness(.7) }
    .skHead { display: flex; align-items: center; gap: 10px } .skIc { font-size: 34px; line-height: 1 } .skHead b { display: block; font-size: 14px } .skHead small { display: block; font-size: 10px; opacity: .7 } .skTxt { margin-top: 8px; font-size: 12px; line-height: 1.4 } .skQ { margin-top: 6px; font-size: 11px; font-style: italic; opacity: .75 }
    .skBtn, #skBack { display: block; width: 100%; margin-top: 9px; padding: 9px; border-radius: 12px; border: 2px solid #b8924a; background: linear-gradient(180deg, #5a3e22, #321f10); color: #f3e6cc; font: bold 13px Georgia, serif; cursor: pointer } .skBtn.eq { background: linear-gradient(180deg, #e8a030, #a85a10); color: #fff6dc; border-color: #ffd98a } #skBack { margin-top: 4px; font-size: 14px }
  `;
  document.head.appendChild(skCss);
  const skEl = document.createElement('div'); skEl.id = 'skPanel'; document.body.appendChild(skEl);
  function skRender() {
    skEl.innerHTML = '<div id="skBox"><h2>🎭 Skins</h2><p>Accesorios</p><div id="skList"></div><button id="skBack">Volver</button></div>';
    const list = skEl.querySelector('#skList');
    for (const id of SKIN_IDS) {
      const D = SKIN_DEF[id], own = skins.owned[id], on = skins.active === id, c = document.createElement('div'); c.className = 'skCard' + (on ? ' on' : '') + (own ? '' : ' lock');
      c.innerHTML = own ? `<div class="skHead"><span class="skIc">${D.ico}</span><div><b>${D.name}</b><small>${D.tag}${on ? ' · equipado' : ''}</small></div></div><div class="skTxt">${D.skills.join('<br>')}</div><div class="skQ">${D.quote}</div><button class="skBtn${on ? '' : ' eq'}">${on ? 'Quitar' : 'Equipar'}</button>`
        : `<div class="skHead"><span class="skIc">🔒</span><div><b>???</b><small>Skin bloqueada</small></div></div><div class="skTxt">${D.from}</div>`;
      const b = c.querySelector('.skBtn'); if (b) b.addEventListener('click', () => { skins.active = on ? null : id; skSave(); skRender(); });
      list.appendChild(c);
    }
    skEl.querySelector('#skBack').addEventListener('click', () => skClose(true));
  }
  function skOpen() { resetJoy(); fireHeld = false; shopOpen = true; skEl.style.display = 'flex'; skRender(); }
  function skClose(toBench) { skEl.style.display = 'none'; shopOpen = false; if (toBench) wbOpen(); else WB.cool = true; }
  skEl.addEventListener('click', e => { if (e.target === skEl) skClose(false); });
