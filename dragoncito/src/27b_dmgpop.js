  // ---------- damage numbers: every hit on a hero shows what it took off (small, steady hits like fire are added up and shown twice a second) ----------
  function popDmg(h, r, ranged) {
    if (arena || h.team || !isFinite(r) || h.state === 'dead') return;
    if (r < 4) { h.dpSmall = (h.dpSmall || 0) + r; h.dpFire = h.dpFire || ranged === true; if (!h.dpT) h.dpT = .5; }
    else { h.dpBig = (h.dpBig || 0) + r; if (!h.dpTb) h.dpTb = .09; }
  }
  function dmgPopTick(h, dt) {
    const show = (v, col) => { if (v >= (dsAny() ? .1 : .5)) vfx.push({ kind: 'dmg', x: h.x + (Math.random() - .5) * 12, y: h.y - (h.boss ? 34 : 24) - Math.random() * 4, v, col, t: 0, max: .85 }); };
    if (h.dpT) { h.dpT -= dt; if (h.dpT <= 0) { show(h.dpSmall, h.dpFire ? '255,160,70' : '255,240,200'); h.dpSmall = 0; h.dpFire = false; h.dpT = 0; } }
    if (h.dpTb) { h.dpTb -= dt; if (h.dpTb <= 0) { show(h.dpBig, h.dpBig >= 40 ? '255,225,90' : '255,255,255'); h.dpBig = 0; h.dpTb = 0; } }
  }
