  // ===== Real duels (the sparring of the barracks and the brawls of the tavern): your life and your damage in this mode against the life, damage and attack speed of the other one, with his skills =====
  function dlFoe(stats, keys) { return { max: stats.maxHp, hp: stats.maxHp, dmg: stats.dmg, cyc: DT_ATK_AVG / Math.max(.3, stats.sp), sk: new Set(keys), n: 0, frz: 0, bast: 0, gc: 0, used: false }; }
  function dlFoeDmg(f, dFrac) { // the damage of one of his blows, with his skills
    f.n++; let d = f.dmg; if (f.sk.has('edge')) d *= 1.15; if (f.sk.has('frenzy')) { f.frz = Math.min(4, f.frz + 1); d *= 1 + .1 * (f.frz - 1); } if (f.sk.has('exec') && dFrac < .3) d *= 1.5;
    if (f.sk.has('rage') && f.hp < f.max / 2) d *= 1.3; if (f.sk.has('luck') && Math.random() < .12) d *= 2; if (f.sk.has('burst') && f.n % 3 === 0) d *= 2; if (f.sk.has('pierce') && f.n % 4 === 0) d *= 1.6; return d;
  }
  function dlFoeTake(f, amt) { // what is left of a blow after his skills; returns {d, note, counter}
    f.frz = 0; if (f.sk.has('bastion') && f.bast <= 0) { f.bast = 6; return { d: 0, note: '¡bastión!' }; }
    let d = amt, note = ''; if (f.sk.has('tough')) d *= .85; if (f.sk.has('wall') && f.hp < f.max * .5) d *= .7; f.gc++; if (f.sk.has('guard') && f.gc % 3 === 0) { d *= .4; note = 'guardia'; }
    f.hp -= d; if (f.hp > 0 && f.sk.has('second') && !f.used && f.hp < f.max * .25) { f.used = true; f.hp = Math.min(f.max, f.hp + f.max * .4); note = '¡segundo aire!'; }
    return { d, note, counter: f.sk.has('counter') && Math.random() < .25 };
  }
  const dlFmt = v => +v.toFixed(1);
  function dlBegin(n, f, ring, limit) { n.ws = 'duel'; n.kind = 'stand'; n.say = null; return { n, f, ring, limit: limit || 0, t: 0, wt: 0, ws: 'approach', inv: 0, hitCd: 0, hits: 0, sd: 1 }; }
  function dlUpdate(D, dt) { // returns 'win' (he is down), 'lose' (you are down) or null
    const n = D.n, f = D.f, d = dragon, R = D.ring; D.t += dt; D.wt += dt; if (D.inv > 0) D.inv -= dt; if (D.hitCd > 0) D.hitCd -= dt; if (f.bast > 0) f.bast -= dt; n.t += dt; n.sw = 0; n.walk = false;
    { const cx = Math.max(R.x0, Math.min(R.x1, d.x)), cy = Math.max(R.y0, Math.min(R.y1, d.y)); if (cx !== d.x) { d.x = cx; d.vx = 0; } if (cy !== d.y) { d.y = cy; d.vy = 0; } } // (you cannot leave the ring)
    const dx = d.x - n.x, dy = d.y - n.y, dist = Math.hypot(dx, dy) || 1, rec = Math.max(.35, f.cyc - .8); n.face = dx < 0 ? -1 : 1;
    switch (D.ws) {
      case 'approach': n.x += dx / dist * 56 * dt; n.y += dy / dist * 56 * dt; n.walk = true; if (dist < 26) { D.ws = 'wind'; D.wt = 0; } break;
      case 'wind': n.sw = -1.1 * Math.min(1, D.wt / .5); if (D.wt > .55) { D.ws = 'swing'; D.wt = 0; D.hit = false; dsSnd('swish'); } break;
      case 'swing': n.sw = -1.1 + 2.2 * Math.min(1, D.wt / .15); if (!D.hit && D.wt > .08) { D.hit = true; if (dist < 32 && D.inv <= 0) { const amt = dlFoeDmg(f, d.hp / d.maxHp); d.hp -= amt; D.hits++; D.inv = .9; floatTxt(d.x, d.y - 24, '−' + dlFmt(amt) + ' ❤'); dsSnd('bonk'); shake = Math.max(shake, .2); } } if (D.wt > .25) { D.ws = 'recover'; D.wt = 0; } break;
      case 'recover': if (D.wt > rec) { D.ws = Math.random() < .4 ? 'step' : 'approach'; D.wt = 0; D.sd = Math.random() < .5 ? -1 : 1; } break;
      case 'step': n.x += -dy / dist * D.sd * 50 * dt; n.y += dx / dist * D.sd * 50 * dt; n.walk = true; if (D.wt > .5) { D.ws = 'approach'; D.wt = 0; } break;
    }
    n.x = Math.max(R.x0 - 6, Math.min(R.x1 + 6, n.x)); n.y = Math.max(R.y0 - 6, Math.min(R.y1 + 6, n.y));
    if (fireHeld && dist < 50 && D.hitCd <= 0 && D.ws !== 'swing') { const open = D.ws === 'recover', r = dlFoeTake(f, DSD.dmg * (open ? 1.5 : 1)); D.hitCd = DT_ATK_AVG / Math.max(.3, DSD.sp) * .8; floatTxt(n.x, n.y - 28, r.note || (open ? '¡bien! −' + dlFmt(r.d) : '−' + dlFmt(r.d))); dsSnd('bonk'); burst(n.x, n.y - 8, 6, [255, 220, 120]);
      if (r.counter && f.hp > 0 && D.inv <= 0) { const amt = dlFoeDmg(f, d.hp / d.maxHp); d.hp -= amt; D.hits++; D.inv = .6; floatTxt(d.x, d.y - 24, '¡contra! −' + dlFmt(amt)); } }
    if (f.hp <= 0) return 'win'; if (d.hp <= 0) { d.hp = 0; return 'lose'; }
    if (D.limit && D.t > D.limit) return f.hp / f.max < d.hp / d.maxHp ? 'win' : 'lose'; return null;
  }
  function dlWorld(D) { // the life of the other one, above his head, with the numbers
    const n = D.n, f = D.f, bw = 30; ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(n.x - bw / 2 - 1, n.y - 27, bw + 2, 6); ctx.fillStyle = '#ff6a4a'; ctx.fillRect(n.x - bw / 2, n.y - 26, bw * Math.max(0, f.hp / f.max), 4);
    ctx.save(); ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 2; const t = Math.max(0, Math.ceil(f.hp)) + '/' + Math.round(f.max); ctx.strokeText(t, n.x, n.y - 31); ctx.fillText(t, n.x, n.y - 31); ctx.restore();
  }
