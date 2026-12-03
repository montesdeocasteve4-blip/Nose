  // ===== Reino de las Hadas · la escena del unicornio =====
  // The unicorn waits on its pedestal. When you cross the arch, a fairy flies in, pets it... and then takes it by the horn, drags it down, breaks the horn and drinks its magic.
  // Everything is drawn by hand, with articulated parts (body, legs, neck, head, horn; wings, arms, hair, petals) driven by keyframe tracks. The boss fight itself is not here yet.
  const FAE_U0X = FAI_BX + 2, FAE_U0Y = FAI_BY - 5, FAE_U1X = FAI_BX - 34, FAE_U1Y = FAI_BY + 30, FAE_HL = 16, FAE_BRK = .36, FAE_END = 18.8;
  const faeMul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
  const faeTr = (x, y) => [1, 0, 0, 1, x, y];
  const faeRo = a => [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0];
  const faeSc = (x, y) => [x, 0, 0, y, 0, 0];
  const faeRotAt = (x, y, a) => faeMul(faeTr(x, y), faeMul(faeRo(a), faeTr(-x, -y)));
  const faeAp = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
  const faeInv = M => { const d = M[0] * M[3] - M[1] * M[2]; return [M[3] / d, -M[1] / d, -M[2] / d, M[0] / d, (M[2] * M[5] - M[3] * M[4]) / d, (M[1] * M[4] - M[0] * M[5]) / d]; };
  const faeSm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const faeK = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const faeL = (a, b, k) => a + (b - a) * k;
  const faeC = (a, b, k, al) => faiRgb(faiMix(a, b, Math.max(0, Math.min(1, k))), al);
  function faeTrk(keys, T) { // a keyframe track: [[time, value], ...], eased between keys
    if (T <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (T <= keys[i][0]) { const a = keys[i - 1], b = keys[i]; return a[1] + (b[1] - a[1]) * faeSm((T - a[0]) / (b[0] - a[0])); }
    return keys[keys.length - 1][1];
  }
  // ---------- the script (seconds from the moment you cross the arch) ----------
  const FAE_DIP = [[0, 0], [1, 0], [1.5, -.35], [1.9, -.3], [2.5, .42], [3.55, .42], [3.75, -.15], [4.95, -.12], [5.2, -.6], [5.85, -.55], [6.4, .5], [9.95, .7], [10.15, 1.05], [14.3, 1.05], [15.3, 1.3]];
  const FAE_EAR = [[0, 0], [1, 0], [1.3, -.35], [1.9, -.2], [2.4, .35], [3.55, .35], [3.7, 1], [14.3, 1], [15.3, .55]];
  const FAE_COR = [[0, .18], [4.5, .18], [6.6, .32], [10.4, .36], [14.3, 1]];
  const FAE_GLITCH = [[3.05, 3.15], [4.24, 4.34], [4.5, 4.57]];
  const FAE_LINES = [[1.9, 'Shh... tranquilo, precioso.', 2.3, 0], [5.65, 'Quieto.', 1.2, 1], [8.1, 'No te resistas...', 1.5, 1], [16.2, 'Ahora... juguemos, dragoncito.', 2.6, 2]];
  function faeNew() {
    return { ph: 0, T: 0, wt: 0, stop: 0, dark: 0, pulse: 0, said: 0, bub: null, snapP: null, pa: 0, pk: 1, crushed: false, snd: {},
      U: { x: FAE_U0X, y: FAE_U0Y, f: -1, rear: 0, kick: 0, kneel: 0, lie: 0, dip: 0, ear: 0, shk: 0, scr: 0, drain: 0, crack: 0, broken: false, bend: 0, eye: 'open', lid: 1, tear: -1 },
      F: { x: FAI_BX + 190, y: FAI_BY - 150, f: -1, tilt: 0, cor: .18, show: false, eye: 'open', mouth: 'smile', nT: null, fT: null, flap: 7, amp: 1, gy: FAI_BY + 30, glitch: false, hold: false },
      motes: [], dust: [], spk: [], shards: [] };
  }
  function faeSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl, vib) => { const o = ac.createOscillator(), g = ac.createGain(), s = t + (dl || 0); o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), s + dur); if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = vib[0]; lg.gain.value = vib[1]; l.connect(lg); lg.connect(o.frequency); l.start(s); l.stop(s + dur + .05); } g.gain.setValueAtTime(.001, s); g.gain.linearRampToValueAtTime(vol, s + Math.min(.06, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, s + dur); o.connect(g); g.connect(out); o.start(s); o.stop(s + dur + .05); };
      const noise = (dur, vol, f0, f1, type, dl) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t + (dl || 0)); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + (dl || 0) + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t + (dl || 0)); };
      if (kind === 'chime') { for (const [f, d] of [[1568, 0], [2093, .09], [2637, .18], [3136, .27]]) tone('sine', f, f * 1.002, .9, .05, d); }
      else if (kind === 'giggle') { for (let i = 0; i < 4; i++) tone('triangle', 1200 - i * 60, 900 - i * 60, .09, .05, i * .11); }
      else if (kind === 'neigh') { tone('sawtooth', 520, 880, .35, .07, 0, [24, 60]); tone('sawtooth', 880, 420, .6, .07, .3, [26, 70]); noise(.8, .08, 1400, 700); }
      else if (kind === 'thud') { tone('sine', 90, 40, .35, .35); noise(.4, .25, 300, 120, 'lowpass'); }
      else if (kind === 'creak') { tone('sawtooth', 70 + Math.random() * 30, 60, .38, .09, 0, [30, 12]); noise(.3, .12, 2600, 1800); }
      else if (kind === 'whimper') tone('sine', 760, 430, .55, .07, 0, [9, 30]);
      else if (kind === 'snap') { noise(.25, .7, 5200, 2200, 'highpass'); tone('triangle', 2400, 300, .3, .2); tone('sine', 120, 40, .5, .45); }
      else if (kind === 'cry') { tone('sawtooth', 900, 520, .9, .06, 0, [20, 90]); tone('sine', 640, 300, 1.2, .05, .15, [7, 25]); }
      else if (kind === 'drink') { tone('sine', 110, 220, 3.6, .12); tone('sine', 165, 330, 3.6, .07); noise(3.6, .12, 300, 1600, 'bandpass'); }
      else if (kind === 'crumble') noise(.9, .3, 900, 300, 'lowpass');
      else if (kind === 'pop') { tone('sine', 520, 980, .12, .07); tone('triangle', 1040, 1500, .1, .04, .05); }
      else if (kind === 'zap') { tone('triangle', 2200, 900, .2, .05); noise(.12, .06, 5000, 2500, 'highpass'); }
      else if (kind === 'bloom') { for (const [f, d] of [[784, 0], [988, .07], [1319, .14]]) tone('sine', f, f * 1.003, .5, .05, d); noise(.25, .08, 3000, 1200); }
      else if (kind === 'spore') { noise(.5, .14, 900, 300, 'lowpass'); tone('sine', 300, 180, .35, .08); }
      else if (kind === 'thorn') { noise(.3, .3, 1500, 300); tone('sawtooth', 95, 48, .3, .14); }
      else if (kind === 'ult') { tone('sawtooth', 58, 40, 2.4, .16, 0, [5, 6]); tone('sawtooth', 87, 60, 2.4, .08); noise(2.4, .16, 260, 90, 'lowpass'); for (const f of [1568, 1480]) tone('sine', f, f * .5, 1.6, .05, .1); }
      else if (kind === 'hurt') { tone('sine', 700, 330, .5, .08, 0, [8, 28]); }
      else if (kind === 'screech') { tone('sawtooth', 1200, 300, .7, .1, 0, [34, 140]); tone('square', 640, 180, .6, .05); noise(.7, .15, 3000, 600); }
      else if (kind === 'low') { tone('sine', 82, 80, 2.4, .2); tone('triangle', 123, 121, 2.4, .06); }
    } catch (e) {}
  }
  // ---------- the unicorn: geometry (everything in one frame that faces right; f = -1 mirrors it) ----------
  function faeUniMats(U) {
    const S = 1.2, Mb = faeMul(faeMul(faeTr(U.x, U.y), faeSc(U.f * S, S)), faeMul(faeTr(0, U.lie * 6.5 + U.kneel * 1.2), faeRotAt(-10, 0, -U.rear * .78 + U.kneel * .3 - U.lie * .26)));
    const na = -1.05 + U.dip * .5 - U.rear * .25 + U.shk * .12, nb = [11, -22], ne = [nb[0] + Math.cos(na) * 13, nb[1] + Math.sin(na) * 13];
    const Mh = faeMul(Mb, faeMul(faeTr(ne[0], ne[1]), faeRo(na + 1.05 + U.dip * .4 + U.shk * .25)));
    const Mhorn = faeMul(Mh, faeMul(faeTr(3.4, -5.4), faeRo(-1.22 + U.bend)));
    return { Mb, Mh, Mhorn, na, nb, ne };
  }
  function faeUniPts(U) { // the points the fairy reaches for
    const G = faeUniMats(U), nd = [Math.cos(G.na), Math.sin(G.na)], pb = [Math.sin(G.na), -Math.cos(G.na)];
    return { G, grip: faeAp(G.Mhorn, FAE_HL * .64, 0), grip2: faeAp(G.Mhorn, FAE_HL * .5, 0), stump: faeAp(G.Mhorn, FAE_HL * FAE_BRK, 0), head: faeAp(G.Mh, 3, -1), cheek: faeAp(G.Mh, 6.5, .5), mane: faeAp(G.Mb, G.nb[0] + nd[0] * 7 + pb[0] * 4, G.nb[1] + nd[1] * 7 + pb[1] * 4), body: faeAp(G.Mb, 0, -17), hornA: Math.atan2(G.Mhorn[1], G.Mhorn[0]) };
  }
  const FAE_ZIG = [[0, -1], [1.6, -.45], [-1.2, -.05], [1.4, .4], [-.4, 1]];
  function faeHorn(len, w, s0, s1, crack, drain, glow) { // a spiral horn along +x (base at 0), drawn from s0 to s1 of its length
    const hw = u => w * (1 - u) * .5 + .25, zig = (u0, dir) => { const pts = FAE_ZIG.map(([dx, k]) => [u0 * len + dx * .7, k * hw(u0)]); return dir > 0 ? pts : pts.reverse(); };
    const path = () => {
      ctx.beginPath(); ctx.moveTo(s0 * len, -hw(s0));
      for (let i = 1; i <= 8; i++) { const u = s0 + (s1 - s0) * i / 8; ctx.lineTo(u * len, -hw(u)); }
      if (s1 < 1) for (const p of zig(s1, 1)) ctx.lineTo(p[0], p[1]); else ctx.lineTo(len, 0);
      for (let i = 8; i >= 0; i--) { const u = s0 + (s1 - s0) * i / 8; ctx.lineTo(u * len, hw(u)); }
      if (s0 > 0) for (const p of zig(s0, -1)) ctx.lineTo(p[0], p[1]);
      ctx.closePath();
    };
    if (glow > .02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(len * .7, 0, 1, len * .7, 0, len * .9); g.addColorStop(0, `rgba(255,240,200,${.35 * glow})`); g.addColorStop(1, 'rgba(255,200,240,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(len * .7, 0, len * .9, 0, 6.3); ctx.fill(); ctx.restore(); }
    const gr = ctx.createLinearGradient(0, -w, 0, w); gr.addColorStop(0, faeC([255, 250, 230], [190, 186, 180], drain)); gr.addColorStop(.5, faeC([255, 222, 140], [150, 144, 136], drain)); gr.addColorStop(1, faeC([214, 160, 80], [108, 102, 98], drain));
    ctx.lineJoin = 'round'; path(); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = faeC([150, 100, 40], [70, 66, 64], drain); ctx.lineWidth = .7; ctx.stroke();
    ctx.save(); path(); ctx.clip(); ctx.strokeStyle = faeC([190, 130, 50], [96, 92, 88], drain, .8); ctx.lineWidth = .8; for (let k = 0; k < 8; k++) { const x = (k + .5) / 8 * len; ctx.beginPath(); ctx.moveTo(x - 2.2, -w); ctx.lineTo(x + 2.2, w); ctx.stroke(); }
    ctx.strokeStyle = faeC([255, 255, 255], [210, 206, 200], drain, .55); ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(s0 * len, -hw(s0) * .45); ctx.lineTo(s1 * len, -hw(s1) * .45); ctx.stroke();
    if (crack > 0) { // the crack: it opens across the weak point and climbs the horn, light leaking out of it
      const n = Math.ceil(crack * 7); ctx.beginPath(); ctx.moveTo(FAE_BRK * len, -hw(FAE_BRK)); for (let i = 1; i < FAE_ZIG.length && i <= 1 + crack * 5; i++) ctx.lineTo(FAE_BRK * len + FAE_ZIG[i][0] * .7, FAE_ZIG[i][1] * hw(FAE_BRK));
      for (let i = 1; i <= n; i++) { const u = FAE_BRK + i * .065; if (u > s1) break; ctx.lineTo(u * len, (i % 2 ? .45 : -.35) * hw(u)); }
      ctx.strokeStyle = 'rgba(255,250,220,.9)'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.strokeStyle = 'rgba(70,40,20,.9)'; ctx.lineWidth = .5; ctx.stroke();
    }
    ctx.restore();
  }
  function faeLeg(hx, hy, a1, a2, coat, line, hoof, w) { // two segments from the hip; angles measured from straight down (positive = forward)
    const kx = hx + Math.sin(a1) * 7.5, ky = hy + Math.cos(a1) * 7.5, fx = kx + Math.sin(a1 + a2) * 7, fy = ky + Math.cos(a1 + a2) * 7;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [ww, c] of [[w + 2, line], [w, coat]]) { ctx.strokeStyle = c; ctx.lineWidth = ww; ctx.beginPath(); ctx.moveTo(hx, hy - 2); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke(); }
    ctx.fillStyle = coat; ctx.beginPath(); ctx.arc(kx, ky, w * .62, 0, 6.3); ctx.fill();
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(-(a1 + a2)); ctx.fillStyle = line; ctx.fillRect(-w / 2 - .6, -2.6, w + 1.2, 1.1); ctx.fillStyle = hoof; ctx.strokeStyle = line; ctx.lineWidth = .8; ctx.beginPath(); ctx.roundRect(-w / 2 - .4, -1.4, w + .8, 2.8, 1); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  const FAE_STAND = [[.04, -.04], [-.06, .06], [-.1, .18], [.06, -.1]], FAE_REAR = [[1.2, -1.9], [.9, -1.7], [-.72, .2], [-.6, .1]], FAE_KNEEL = [[.75, -2.25], [.6, -2.1], [.25, -.05], [.35, -.1]], FAE_LIE = [[.85, -2.3], [.7, -2.2], [1.25, -2.5], [1.1, -2.4]];
  function faeEar(x, y, a, outer, inner, line) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = outer; ctx.strokeStyle = line; ctx.lineWidth = .7;
    ctx.beginPath(); ctx.moveTo(-1.8, 0); ctx.quadraticCurveTo(-1.6, -4.4, 0, -6.4); ctx.quadraticCurveTo(1.6, -4.4, 1.8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (inner) { ctx.fillStyle = inner; ctx.beginPath(); ctx.moveTo(-.8, -.4); ctx.quadraticCurveTo(-.7, -3.6, 0, -4.8); ctx.quadraticCurveTo(.7, -3.6, .8, -.4); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  function faeDrawUni(U, t) {
    const G = faeUniMats(U), dr = U.drain, alive = 1 - dr * .85;
    const coat = faeC([253, 250, 255], [152, 148, 156], dr), coatD = faeC([226, 218, 240], [124, 120, 128], dr), line = faeC([122, 98, 150], [62, 58, 66], dr), hoof = faeC([236, 196, 104], [120, 114, 104], dr);
    const manes = [[255, 168, 212], [204, 178, 255], [158, 218, 255], [176, 244, 208], [255, 224, 158]].map(c => faeC(c, [120, 116, 124], dr));
    ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.beginPath(); ctx.ellipse(U.x + U.f * U.lie * 4, U.y + 1, 22 + U.lie * 6, 4.6, 0, 0, 6.3); ctx.fill();
    // the body, the legs and the tail
    ctx.save(); ctx.transform(...G.Mb); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    let A = FAE_STAND.map(a => a.slice()); const mixP = (P, k) => { if (k > 0) A = A.map((a, i) => [faeL(a[0], P[i][0], k), faeL(a[1], P[i][1], k)]); };
    mixP(FAE_REAR, U.rear); mixP(FAE_KNEEL, U.kneel); mixP(FAE_LIE, U.lie);
    A[0][0] += U.kick * .35 * U.rear; A[1][0] -= U.kick * .3 * U.rear; A[2][0] += U.scr * .22; A[3][0] -= U.scr * .2; A[2][1] -= Math.abs(U.scr) * .25;
    faeLeg(7.5, -13, A[1][0], A[1][1], coatD, line, hoof, 3.2); faeLeg(-13.5, -14, A[3][0], A[3][1], coatD, line, hoof, 3.4);
    const sw = Math.sin(t * 1.7) * alive, tailP = (i, o) => [-22 - i * .6 + sw * 2 + o, -10 + i * 1.6 - U.lie * 3];
    for (let i = 0; i < 5; i++) { const e = tailP(i, 0); ctx.strokeStyle = line; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(-16, -21); ctx.quadraticCurveTo(-26 + sw * 1.5, -21 + i, e[0], e[1]); ctx.stroke(); }
    for (let i = 0; i < 5; i++) { const e = tailP(i, 0); ctx.strokeStyle = manes[i]; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-16, -21); ctx.quadraticCurveTo(-26 + sw * 1.5, -21 + i, e[0], e[1]); ctx.stroke(); }
    const blob = () => { ctx.beginPath(); ctx.ellipse(0, -17, 16.5, 8.4, 0, 0, 6.3); ctx.moveTo(18.5, -18); ctx.arc(11, -18, 7.5, 0, 6.3); ctx.moveTo(-3, -18); ctx.arc(-11, -18.5, 8, 0, 6.3); };
    ctx.strokeStyle = line; ctx.lineWidth = 2.2; blob(); ctx.stroke(); ctx.fillStyle = coat; blob(); ctx.fill();
    ctx.fillStyle = coatD; ctx.globalAlpha = .7; ctx.beginPath(); ctx.ellipse(0, -11.4, 13, 2.6, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = .55 * alive; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-2, -23, 10, 1.8, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1;
    const breath = Math.sin(t * 2.2) * .4 * alive; ctx.strokeStyle = faeC([214, 204, 236], [120, 116, 124], dr); ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(-11, -18.5, 5 + breath, -.6, 1.2); ctx.stroke();
    faeLeg(11, -13, A[0][0], A[0][1], coat, line, hoof, 3.2); faeLeg(-10, -14, A[2][0], A[2][1], coat, line, hoof, 3.6);
    // the neck, and the mane falling over it
    const nd = [Math.cos(G.na), Math.sin(G.na)], pb = [Math.sin(G.na), -Math.cos(G.na)], ne = G.ne, nb = G.nb;
    const neck = () => { ctx.beginPath(); ctx.moveTo(nb[0] - 6, nb[1] + 3); ctx.lineTo(nb[0] + 5, nb[1] + 6); ctx.lineTo(ne[0] - pb[0] * 4, ne[1] - pb[1] * 4); ctx.lineTo(ne[0] + pb[0] * 4, ne[1] + pb[1] * 4); ctx.closePath(); };
    ctx.strokeStyle = line; ctx.lineWidth = 2.2; neck(); ctx.stroke(); ctx.fillStyle = coat; neck(); ctx.fill(); ctx.beginPath(); ctx.arc(11, -18, 6.6, 0, 6.3); ctx.fill();
    const strands = []; for (let i = 0; i < 7; i++) {
      const s = 1 + i * 2, cp = [nb[0] + nd[0] * s + pb[0] * 3.6, nb[1] + nd[1] * s + pb[1] * 3.6], wv = Math.sin(t * 2.4 + i * .9) * 1.8 * alive + U.shk * 2;
      strands.push([cp, [cp[0] - 4 + wv * .5, cp[1] + 1], [cp[0] - 7 - i * .3 + wv, cp[1] + 7 + i * .2 + U.lie + U.dip * 2]]);
    }
    const strand = q => { ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.quadraticCurveTo(q[1][0], q[1][1], q[2][0], q[2][1]); ctx.stroke(); };
    ctx.strokeStyle = line; ctx.lineWidth = 4.4; strands.forEach(strand);
    strands.forEach((q, i) => { ctx.strokeStyle = manes[i % 5]; ctx.lineWidth = 3; strand(q); });
    ctx.strokeStyle = faeC([255, 255, 255], [180, 176, 184], dr, .5 * alive); ctx.lineWidth = .7; strands.forEach(strand);
    ctx.restore();
    // the head
    ctx.save(); ctx.transform(...G.Mh); ctx.lineJoin = 'round';
    const earA = -.3 - U.ear * .95 + (U.ear < .5 ? Math.max(0, Math.sin(t * 1.3) - .96) * 12 : 0);
    faeEar(-2.4, -4.2, earA - .15, coatD, null, line);
    const head = () => { ctx.beginPath(); ctx.ellipse(1, -1, 6.2, 5.2, 0, 0, 6.3); ctx.moveTo(13.8, 1.6); ctx.ellipse(8.2, 1.6, 5.6, 3.8, .12, 0, 6.3); ctx.moveTo(6.5, 1.5); ctx.arc(2, 1.5, 4.5, 0, 6.3); };
    ctx.strokeStyle = line; ctx.lineWidth = 2; head(); ctx.stroke(); ctx.fillStyle = coat; head(); ctx.fill();
    ctx.fillStyle = faeC([255, 214, 236], [140, 134, 142], dr, .8); ctx.beginPath(); ctx.ellipse(11.4, 2.1, 2.6, 2.4, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(12.2, 1, .9, 3.6, 6.1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(10, 4.2); ctx.quadraticCurveTo(11.8, 4.6, 13.2, 3.4); ctx.stroke();
    { // the eye: big and dark with two lights; wide open with fear, closed with pleasure, dull once its magic is gone
      const ex = 3.4, ey = -1.6, lid = U.lid;
      if (U.eye === 'happy') { ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, ey + 1, 1.9, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else if (U.eye === 'shut') { ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex - 2, ey - .4); ctx.lineTo(ex + .2, ey + .4); ctx.lineTo(ex + 1.8, ey - .6); ctx.stroke(); }
      else if (lid < .12) { ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, ey - .6, 2, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
      else {
        ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 2.6, 3 * lid, 0, 0, 6.3); ctx.clip();
        if (U.eye === 'wide') { ctx.fillStyle = '#fff'; ctx.fillRect(ex - 3, ey - 3.2, 6, 6.4); }
        const ir = U.eye === 'wide' ? .7 : 1; ctx.fillStyle = faeC([50, 34, 84], [70, 66, 72], dr); ctx.beginPath(); ctx.ellipse(ex + .2, ey, 2.1 * ir, 2.6 * ir, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = faeC([96, 160, 240], [96, 94, 100], dr); ctx.beginPath(); ctx.ellipse(ex + .2, ey + 1.1 * ir, 1.6 * ir, 1.1 * ir, 0, 0, 6.3); ctx.fill();
        if (dr < .7) { ctx.fillStyle = `rgba(255,255,255,${1 - dr})`; ctx.beginPath(); ctx.arc(ex + .9, ey - 1, .75, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(ex - .5, ey + 1, .35, 0, 6.3); ctx.fill(); }
        ctx.restore(); ctx.strokeStyle = line; ctx.lineWidth = .9; ctx.beginPath(); ctx.ellipse(ex, ey, 2.6, 3 * lid, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        if (lid < .95) { ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(ex, ey - 3 * lid - 1.2, 2.9, 1.6 + (1 - lid) * 1.4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = line; ctx.beginPath(); ctx.moveTo(ex - 2.6, ey - (1 - lid) * 1.6 - .6 * lid); ctx.quadraticCurveTo(ex, ey - 3 * lid + (1 - lid) * 1.8, ex + 2.6, ey - (1 - lid) * 1.6 - .6 * lid); ctx.stroke(); }
      }
      if (U.eye !== 'shut') { ctx.strokeStyle = line; ctx.lineWidth = .7; for (const [a, l] of [[-2.5, 1.6], [-2.1, 1.9], [-1.7, 1.5]]) { ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 2.6, ey + Math.sin(a) * 3 * Math.max(.3, U.lid)); ctx.lineTo(ex + Math.cos(a) * (2.6 + l), ey + Math.sin(a) * (3 + l)); ctx.stroke(); } }
      if (U.tear >= 0) { // a tear sliding down the cheek, and the wet line it leaves
        const k = Math.min(1, U.tear), ty = ey + 2.6 + k * 6.4, tx = ex + .8 + k * 1.2; ctx.strokeStyle = 'rgba(190,230,255,.55)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(ex + .8, ey + 2.6); ctx.lineTo(tx, ty); ctx.stroke();
        if (U.tear < 1) { ctx.fillStyle = 'rgba(200,236,255,.95)'; ctx.beginPath(); ctx.moveTo(tx, ty - 1.6); ctx.quadraticCurveTo(tx + 1.1, ty, tx, ty + .9); ctx.quadraticCurveTo(tx - 1.1, ty, tx, ty - 1.6); ctx.fill(); }
      }
    }
    faeEar(-.6, -4.6, earA, coat, faeC([255, 196, 224], [150, 144, 150], dr), line);
    ctx.save(); ctx.transform(...faeMul(faeTr(3.4, -5.4), faeRo(-1.22 + U.bend))); faeHorn(FAE_HL, 3.6, 0, U.broken ? FAE_BRK : 1, U.broken ? 0 : U.crack, dr, U.broken ? 0 : (1 - dr) * (.6 + Math.sin(t * 3) * .2)); ctx.restore();
    if (U.broken && dr < .95) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const p = faeAp(faeMul(faeTr(3.4, -5.4), faeRo(-1.22 + U.bend)), FAE_HL * FAE_BRK, 0), g = ctx.createRadialGradient(p[0], p[1], .5, p[0], p[1], 5); g.addColorStop(0, `rgba(255,240,255,${.8 * (1 - dr)})`); g.addColorStop(1, 'rgba(220,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 6.3); ctx.fill(); ctx.restore(); }
    for (let i = 0; i < 3; i++) { const wv = Math.sin(t * 2.2 + i) * .8 * alive; ctx.strokeStyle = line; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(.5 + i, -5.6); ctx.quadraticCurveTo(3 + i + wv, -5, 4.6 + i * 1.2 + wv, -2.4 + i * .3); ctx.stroke(); ctx.strokeStyle = manes[(i + 2) % 5]; ctx.lineWidth = 1.7; ctx.stroke(); }
    ctx.restore();
  }
  // ---------- the fairy ----------
  const FAE_WUP = [[0, 0], [-3, -7], [-6, -13], [-10, -16], [-14, -15], [-15.5, -11], [-13, -7], [-9, -4], [-4, -1.5]], FAE_WLO = [[0, 0], [-5, 1], [-9, 3], [-11, 7], [-9.5, 10], [-6, 9], [-3, 5]];
  const FAE_TEAR = [0, 0, 0, 1, 0, .7, 1, 0, .6], FAE_TEAR2 = [0, 0, .8, 0, 1, 0, 0];
  function faeWing(pts, tears, a, cor, far) {
    ctx.save(); ctx.rotate(a); const tear = Math.max(0, (cor - .5) * 2);
    const P = pts.map(([x, y], i) => { const k = (tears[i] || 0) * tear * .38; return [x * (1 - k), y * (1 - k)]; });
    ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) { const q = P[i - 1], p = P[i]; ctx.quadraticCurveTo(q[0], q[1], (q[0] + p[0]) / 2, (q[1] + p[1]) / 2); } ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, P[4][0], P[4][1]); g.addColorStop(0, faeC([255, 226, 250], [120, 40, 110], cor, far ? .45 : .62)); g.addColorStop(1, faeC([170, 224, 255], [40, 10, 40], cor, far ? .25 : .4));
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = faeC([255, 255, 255], [90, 20, 80], cor, far ? .5 : .85); ctx.lineWidth = .6; ctx.stroke();
    ctx.lineWidth = .45; for (let i = 2; i < P.length - 1; i += 1) { const p = P[i], k = .85; ctx.strokeStyle = faeC([255, 160, 220], [30, 0, 30], cor, .2 + cor * .65); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(p[0] * .4, p[1] * .6, p[0] * k, p[1] * k); ctx.stroke(); }
    ctx.strokeStyle = `rgba(30,0,30,${.55 + cor * .4})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(P[3][0] * (.15 + cor * .6), P[3][1] * (.15 + cor * .6)); ctx.stroke(); // (the rot starts at the root of the wing)
    ctx.restore();
  }
  function faeArm(sx, sy, tx, ty, sign, skin, line) { // two equal segments reaching for (tx, ty); returns where the hand ends
    const L = 4.6, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, dd = Math.min(d, 2 * L - .05), ux = dx / d, uy = dy / d, h = Math.sqrt(Math.max(0, L * L - dd * dd / 4));
    const ex = sx + ux * dd / 2 - uy * h * sign, ey = sy + uy * dd / 2 + ux * h * sign, hx = sx + ux * dd, hy = sy + uy * dd;
    ctx.lineCap = 'round'; for (const [w, c] of [[2.6, line], [1.7, skin]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke(); }
    ctx.fillStyle = skin; ctx.strokeStyle = line; ctx.lineWidth = .5; ctx.beginPath(); ctx.arc(hx, hy, 1.15, 0, 6.3); ctx.fill(); ctx.stroke(); return [hx, hy];
  }
  function faeFairyMat(F) { return faeMul(faeMul(faeTr(F.x, F.y), faeRo(F.tilt)), faeSc(F.f * 1.15 * (F.sc || 1), 1.15 * (F.sc || 1))); }
  function faeDrawFairy(R, F, t) {
    const cor = F.glitch ? 1 : F.cor, M = faeFairyMat(F), IM = faeInv(M), loc = p => p ? faeAp(IM, p[0], p[1]) : null;
    const skin = faeC([255, 228, 214], [226, 206, 226], cor), line = faeC([150, 90, 100], [60, 10, 50], cor), hair = [255, 214, 106], hairE = faeC([255, 214, 106], [50, 10, 50], cor * .9);
    { // the shadow on the grass (for a heartbeat, it is not a fairy's shadow)
      const h = Math.max(0, F.gy - F.y), k = Math.max(.35, 1 - h / 90) * (F.sc || 1); ctx.save(); ctx.translate(F.x, F.gy); ctx.fillStyle = `rgba(0,0,0,${(F.glitch ? .5 : .2) * k})`; ctx.beginPath();
      if (F.glitch) { const P = [[-16, 0], [-11, -5], [-7, -2], [-5, -10], [-2, -3], [2, -3], [5, -10], [7, -2], [11, -5], [16, 0], [9, 3.5], [-9, 3.5]]; ctx.moveTo(P[0][0], P[0][1]); for (const p of P) ctx.lineTo(p[0], p[1]); ctx.closePath(); }
      else ctx.ellipse(0, 0, 9 * k, 3 * k, 0, 0, 6.3);
      ctx.fill(); ctx.restore();
    }
    ctx.save(); ctx.transform(...M); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    { const g = ctx.createRadialGradient(0, -8, 2, 0, -8, 24 + R.pulse * 10); g.addColorStop(0, faeC([255, 230, 245], [170, 40, 150], cor, .28 + R.pulse * .2)); g.addColorStop(1, faeC([255, 210, 240], [80, 0, 60], cor, 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -8, 24 + R.pulse * 10, 0, 6.3); ctx.fill(); ctx.restore(); }
    const fl = Math.sin(t * F.flap * 6.283) * .32 * F.amp, fl2 = Math.sin(t * F.flap * 6.283 - .7) * .28 * F.amp;
    ctx.save(); ctx.translate(-2.4, -7.4); ctx.globalAlpha = .85; faeWing(FAE_WUP, FAE_TEAR, .12 + fl2, cor, true); faeWing(FAE_WLO, FAE_TEAR2, -.05 - fl2 * .6, cor, true); ctx.restore();
    ctx.save(); ctx.translate(-1.4, -7); faeWing(FAE_WUP, FAE_TEAR, -.05 + fl, cor, false); faeWing(FAE_WLO, FAE_TEAR2, .1 - fl * .6, cor, false); ctx.restore();
    // the hair behind her: long, golden, swaying; the ends grow dark
    const hs = Math.sin(t * 1.9) * 1.2, hairG = ctx.createLinearGradient(0, -18, 0, 2); hairG.addColorStop(0, faiRgb(hair)); hairG.addColorStop(.6, faiRgb(hair)); hairG.addColorStop(1, hairE);
    ctx.fillStyle = hairG; ctx.strokeStyle = faeC([190, 140, 50], [50, 10, 40], cor); ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-3.6, -16); ctx.quadraticCurveTo(-7 + hs, -9, -6.6 + hs * 1.6, -1); ctx.quadraticCurveTo(-4.6 + hs, -2.4, -3.4 + hs * .6, .4); ctx.quadraticCurveTo(-2, -6, 1, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,210,.55)'; ctx.lineWidth = .5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-3 - i * .6, -14); ctx.quadraticCurveTo(-6 + i * .5 + hs, -8, -5 + i + hs * 1.3, -2); ctx.stroke(); }
    const hand = (T, def, sign, w) => { const p = loc(T) || def; return faeArm(w ? -.9 : .9, -7.6, p[0], p[1], sign, skin, line); };
    const hF = hand(F.fT, [-1.5, -1.8], -1, true);
    // legs dangling, pointed slippers
    const lg = Math.sin(t * 2.3) * .2; for (const [ox, a, c] of [[-.6, .12 + lg, faeC([224, 120, 170], [40, 10, 34], cor)], [.6, -.05 - lg, faeC([255, 150, 196], [60, 14, 50], cor)]]) {
      ctx.strokeStyle = line; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(ox, 6); ctx.lineTo(ox + Math.sin(a) * 8, 6 + Math.cos(a) * 8); ctx.stroke(); ctx.strokeStyle = skin; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(ox + Math.sin(a) * 8 + .9, 6 + Math.cos(a) * 8 + .3, 1.8, .9, .25, 0, 6.3); ctx.fill();
    }
    // the dress: five petals that sway; the hem rots
    for (let i = 0; i < 5; i++) { const a = -.8 + i * .4 + Math.sin(t * 2 + i) * .06, g = ctx.createLinearGradient(0, -1, 0, 10); g.addColorStop(0, faeC([255, 170, 214], [220, 140, 200], cor * .4)); g.addColorStop(.55, faeC([255, 130, 190], [150, 40, 120], cor)); g.addColorStop(1, faeC([250, 110, 170], [34, 4, 30], cor));
      ctx.save(); ctx.translate(0, -.6); ctx.rotate(a); ctx.fillStyle = g; ctx.strokeStyle = line; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-3.6, 5, -.2, 10 - cor * 1.4); ctx.quadraticCurveTo(.4, 9 - cor, .9, 10.4 - cor * 2); ctx.quadraticCurveTo(3.6, 5, 0, 0); ctx.fill(); ctx.stroke(); ctx.restore(); }
    // the bodice of leaves and the neck
    ctx.fillStyle = faeC([150, 220, 150], [70, 60, 70], cor * .7); ctx.strokeStyle = line; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-2.2, -8); ctx.quadraticCurveTo(-2.8, -3, -1.6, 0); ctx.lineTo(1.8, 0); ctx.quadraticCurveTo(3, -3, 2.2, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = faeC([110, 190, 120], [50, 30, 50], cor); ctx.beginPath(); ctx.moveTo(0, -7.6); ctx.lineTo(0, -.6); ctx.stroke();
    ctx.fillStyle = skin; ctx.fillRect(-.7, -9.6, 1.6, 2);
    // the head
    ctx.fillStyle = skin; ctx.strokeStyle = line; ctx.lineWidth = .6; ctx.beginPath(); ctx.arc(.4, -13.2, 4.6, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1.8, -13.6); ctx.lineTo(-5.6, -16.4); ctx.lineTo(-2.4, -11.8); ctx.closePath(); ctx.fill(); ctx.stroke(); // (the pointed ear)
    { // the face
      const ex = 2.6, ey = -13.6;
      ctx.fillStyle = faeC([255, 160, 180], [180, 60, 120], cor, .45); ctx.beginPath(); ctx.ellipse(2.6, -11.6, 1.3, .7, 0, 0, 6.3); ctx.fill();
      if (cor > .45) { ctx.strokeStyle = `rgba(40,0,40,${Math.min(.8, (cor - .45) * 1.6)})`; ctx.lineWidth = .35; ctx.beginPath(); ctx.moveTo(ex, ey + 1.3); ctx.lineTo(ex - .4, ey + 2.6); ctx.lineTo(ex + .2, ey + 3.6); ctx.moveTo(ex - .4, ey + 2.6); ctx.lineTo(ex - 1.3, ey + 3.2); ctx.moveTo(ex + 1, ey - 1.6); ctx.lineTo(ex + .6, ey - 2.8); ctx.stroke(); }
      const eye = F.glitch ? 'glow' : F.eye;
      if (eye === 'closed') { ctx.strokeStyle = line; ctx.lineWidth = .6; ctx.beginPath(); ctx.arc(ex, ey - .2, 1.3, Math.PI * .15, Math.PI * .85); ctx.stroke(); for (const a of [.5, .9, 1.3]) { ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 1.3, ey - .2 + Math.sin(a) * 1.3); ctx.lineTo(ex + Math.cos(a) * 2, ey - .2 + Math.sin(a) * 2); ctx.stroke(); } }
      else {
        const narrow = eye === 'narrow' ? .55 : 1, glow = eye === 'glow';
        ctx.fillStyle = glow ? '#120010' : '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 1.3, 1.75 * narrow, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = glow ? '#ff2a6a' : narrow < 1 ? faeC([80, 150, 230], [220, 30, 90], cor * 1.4) : '#4a90e0'; ctx.beginPath(); ctx.ellipse(ex + .3, ey + .1, .9, 1.25 * narrow, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = glow ? '#300' : '#1a1030'; if (glow) { ctx.fillRect(ex + .15, ey - 1, .3, 2); } else { ctx.beginPath(); ctx.arc(ex + .35, ey + .15, .5 * narrow, 0, 6.3); ctx.fill(); }
        if (!glow) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + .7, ey - .6 * narrow, .35, 0, 6.3); ctx.fill(); }
        else { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(ex + .3, ey, .2, ex + .3, ey, 2.3); g.addColorStop(0, 'rgba(255,60,120,.45)'); g.addColorStop(1, 'rgba(255,0,80,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex + .3, ey, 2.3, 0, 6.3); ctx.fill(); ctx.restore(); }
        ctx.strokeStyle = line; ctx.lineWidth = .55; ctx.beginPath(); ctx.ellipse(ex, ey, 1.3, 1.75 * narrow, 0, Math.PI * 1.1, Math.PI * 1.95); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex + 1, ey - 1.5 * narrow); ctx.lineTo(ex + 1.8, ey - 2.1 * narrow); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ex - 1.3, ey - 2.6); ctx.quadraticCurveTo(ex, ey - (eye === 'narrow' || glow ? 2.2 : 3.2), ex + 1.5, ey - (eye === 'narrow' ? 2.8 : 2.9)); ctx.stroke(); // (the brow: it drops when she means it)
      }
      const mx = 3.9, my = -10.9; ctx.strokeStyle = line; ctx.lineWidth = .55;
      if (F.mouth === 'smile') { ctx.beginPath(); ctx.arc(mx - .3, my - 1, 1.1, Math.PI * .25, Math.PI * .8); ctx.stroke(); }
      else if (F.mouth === 'flat') { ctx.beginPath(); ctx.moveTo(mx - 1.1, my - .2); ctx.lineTo(mx + .4, my - .3); ctx.stroke(); }
      else if (F.mouth === 'open') { ctx.fillStyle = '#5a1030'; ctx.beginPath(); ctx.ellipse(mx - .2, my - .2, .7, .9, 0, 0, 6.3); ctx.fill(); }
      else { const wide = F.mouth === 'grin' ? 1.25 : 1; ctx.fillStyle = '#3a0820'; ctx.beginPath(); ctx.moveTo(mx - 1.8 * wide, my - .9); ctx.quadraticCurveTo(mx - .3, my + 1.1, mx + .9, my - 1); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { const x = mx - 1.5 * wide + i * .7; ctx.beginPath(); ctx.moveTo(x, my - .8); ctx.lineTo(x + .35, my - .1); ctx.lineTo(x + .65, my - .8); ctx.fill(); } }
    }
    // the bangs and the crown: flowers... and thorns between them
    ctx.fillStyle = faiRgb(hair); ctx.strokeStyle = faeC([190, 140, 50], [50, 10, 40], cor); ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-4.2, -13); ctx.quadraticCurveTo(-4, -18.6, .6, -18.2); ctx.quadraticCurveTo(4.8, -17.8, 5, -14); ctx.quadraticCurveTo(3.4, -16, 2.6, -15.2); ctx.quadraticCurveTo(1.6, -16.4, .4, -15); ctx.quadraticCurveTo(-1.6, -16, -2.4, -14.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,250,220,.6)'; ctx.beginPath(); ctx.ellipse(-.6, -17.2, 2, .6, -.2, 0, 6.3); ctx.fill();
    const thorns = Math.round(1 + cor * 6); ctx.strokeStyle = '#1a0614'; ctx.lineWidth = .6; for (let i = 0; i < thorns; i++) { const a = -2.9 + i * .38, x = .4 + Math.cos(a) * 4.8, y = -14.4 + Math.sin(a) * 4.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * (1.4 + cor * 1.6), y + Math.sin(a) * (1.4 + cor * 1.6)); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { const a = -2.7 + i * .5, x = .4 + Math.cos(a) * 4.7, y = -14.6 + Math.sin(a) * 4.3; ctx.fillStyle = faeC([[255, 160, 210], [255, 240, 140], [200, 170, 255], [255, 255, 255]][i], [70, 20, 60], cor * .85); for (let p = 0; p < 5; p++) { ctx.beginPath(); ctx.arc(x + Math.cos(p * 1.26 + t) * .75, y + Math.sin(p * 1.26 + t) * .75, .6, 0, 6.3); ctx.fill(); } ctx.fillStyle = faeC([255, 220, 90], [120, 10, 40], cor); ctx.beginPath(); ctx.arc(x, y, .4, 0, 6.3); ctx.fill(); }
    // the arm in front, and what it holds
    const hN = hand(F.nT, F.fist ? [3.6, -5.6] : [2, -2.4], 1, false); F.hw = faeAp(M, hN[0], hN[1]); F.cw = faeAp(M, 0, -5); F.hd = faeAp(M, .4, -13);
    if (F.fist) { ctx.fillStyle = skin; ctx.strokeStyle = line; ctx.lineWidth = .5; ctx.beginPath(); ctx.arc(hN[0], hN[1], 1.6, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    void hF;
  }
  // ---------- the script ----------
  function faeScript(R, T, dt) {
    const U = R.U, F = R.F;
    const back = faeSm(faeK(T, 4.25, 4.7)) * 6, drag = faeSm(faeK(T, 5.9, 6.55));
    U.x = faeL(FAE_U0X + back, FAE_U1X, drag); U.y = faeL(FAE_U0Y, FAE_U1Y, drag) - Math.sin(drag * Math.PI) * 10;
    U.rear = faeSm(faeK(T, 4.95, 5.3)) * (1 - faeSm(faeK(T, 5.85, 6.25))); U.kick = Math.sin(T * 14);
    U.kneel = faeSm(faeK(T, 6.05, 6.6)); U.lie = faeSm(faeK(T, 14.3, 15.3));
    const str = faeK(T, 6.7, 7) * (1 - faeK(T, 9.95, 10));
    U.shk = str * (Math.sin(T * 15) * .5 + Math.sin(T * 6.3) * .5) * (1 - faeK(T, 7, 9.9) * .55) + (T > 10 && T < 10.6 ? Math.sin((T - 10) * 30) * (1 - (T - 10) / .6) * .8 : 0);
    U.scr = str * Math.sin(T * 11) * (1 - faeK(T, 8, 9.9) * .6);
    U.dip = faeTrk(FAE_DIP, T) + Math.sin(R.wt * 1.3) * .04 * (1 - U.drain); U.ear = faeTrk(FAE_EAR, T);
    U.bend = str * Math.sin(T * 9) * .07 + (T > 7 && T < 10 ? faeK(T, 7, 9.9) * .12 : 0);
    const cr = faeK(T, 7.2, 9.95); U.crack = T < 7.2 ? 0 : Math.min(1, Math.floor(cr * 6) / 6 + .06 + (cr * 6 % 1) * .04); U.broken = T >= 10;
    U.drain = faeSm(faeK(T, 10.5, 14.4));
    U.eye = T > 2.4 && T < 3.55 ? 'happy' : T >= 10 && T < 10.5 ? 'shut' : T > 3.7 && T < 10 ? 'wide' : 'open';
    U.lid = T < 10 ? faeBlink(R.wt) : faeTrk([[10.5, .2], [11, .75], [14.3, .55], [15.4, .1]], T);
    U.tear = T < 10.6 ? -1 : Math.min(1, (T - 10.6) / 1.8);
    // the fairy
    const P = faeUniPts(U); F.show = true; F.glitch = FAE_GLITCH.some(([a, b]) => T >= a && T < b); F.cor = faeTrk(FAE_COR, T);
    const A = [P.head[0] - 17, P.head[1] - 9 + Math.sin(T * 2.6) * 1.6];
    F.f = faeTrk([[0, -1], [1.4, -1], [1.7, 1], [15.4, 1], [15.75, -1]], T); F.tilt = 0; F.nT = null; F.fT = null; F.fist = false; F.flap = 7; F.amp = 1;
    if (T < 1.7) { const k = faeSm(T / 1.7), S0 = [FAI_BX + 190, FAI_BY - 150]; F.x = faeL(S0[0], A[0], k) + Math.sin(k * Math.PI * 1.5) * 38 * (1 - k); F.y = faeL(S0[1], A[1], k) - Math.sin(k * Math.PI) * 18; F.tilt = (1 - k) * -.3; }
    else if (T < 4.4) { F.x = A[0]; F.y = A[1]; if (T > 1.9 && T < 4.2) F.nT = [P.cheek[0] + Math.cos(T * 3) * 2.4, P.cheek[1] + Math.sin(T * 3) * 1.2]; }
    else if (T < 10) {
      const off = T < 4.9 ? [-9, 5] : T < 5.85 ? [-9, 6] : T < 6.6 ? [faeL(-9, -6, faeK(T, 5.85, 6.2)), faeL(6, 11, faeK(T, 5.85, 6.2))] : [-11, -1];
      const G0 = [P.grip[0] + off[0] + U.shk * 2, P.grip[1] + off[1]], k = faeSm(faeK(T, 4.4, 4.95));
      F.x = faeL(A[0], G0[0], k); F.y = faeL(A[1], G0[1], k) - (T < 4.9 ? Math.sin(faeK(T, 4.4, 4.9) * Math.PI) * 6 : 0);
      if (T > 4.55) { F.nT = P.grip; F.fT = P.grip2; }
      if (T > 5.85 && T < 6.6) F.tilt = -.35 * Math.sin(faeK(T, 5.85, 6.6) * Math.PI);
      if (T > 6.6) { F.tilt = -.28 - Math.abs(U.shk) * .1 + Math.sin(T * 9) * .04; F.flap = 10; F.amp = 1.3; }
      R.snapP = [P.grip[0], P.grip[1]]; R.pa = P.hornA;
    } else {
      const S = R.snapP, rk = faeSm(faeK(T, 10, 10.45)), up = faeSm(faeK(T, 10.45, 13.5)) * 10;
      F.x = S[0] - 16 * rk; F.y = S[1] - 12 * rk - up + Math.sin(T * 2.2) * 1.4 * faeK(T, 10.5, 11);
      F.hold = R.pk > 0; F.flap = T < 10.5 ? 9 : T < 14.3 ? 2.2 : 6; F.amp = T > 10.5 && T < 14.3 ? 1.6 : 1;
      if (T < 14.3) { F.nT = faeAp(faeFairyMat(F), faeL(5, 3, rk), faeL(-8, -22, rk)); F.fT = faeAp(faeFairyMat(F), faeL(-4, -9, rk), faeL(0, -11, rk)); R.pa = faeL(R.pa, -Math.PI / 2, Math.min(1, dt * 6)); }
      else if (T < 15.4) { F.nT = faeAp(faeFairyMat(F), 5.4, -6); F.fT = faeAp(faeFairyMat(F), 5, -3); R.pa = faeL(R.pa, .4, Math.min(1, dt * 6)); F.fist = T > 14.7; }
      else if (T > 16.1 && T < 16.9) F.nT = faeAp(faeFairyMat(F), 4.6, -11);
    }
    F.eye = F.glitch ? 'glow' : T < 4.2 ? 'open' : T < 10 ? 'narrow' : T < 10.5 ? 'open' : T < 16 ? 'closed' : 'glow';
    F.mouth = T < 4.2 ? 'smile' : T < 4.6 ? 'flat' : T < 10 ? 'grit' : T < 10.5 ? 'open' : T < 16.1 ? 'smile' : T < 16.9 ? 'smile' : 'grin';
    F.gy = Math.max(F.y + 16, T < 6 ? FAI_BY + 8 : FAE_U1Y + 2);
    R.dark = faeSm(faeK(T, 10.5, 14.4)) * .35;
    // events
    const at = (key, time, fn) => { if (T >= time && !R.snd[key]) { R.snd[key] = true; fn(); } };
    at('chime', .1, () => faeSnd('chime')); at('giggle', 1.9, () => faeSnd('giggle')); at('low', 4.2, () => faeSnd('low'));
    at('neigh', 5.05, () => { faeSnd('neigh'); shake = Math.max(shake, .25); });
    at('land', 6.55, () => { faeSnd('thud'); shake = Math.max(shake, .45); for (let i = 0; i < 14; i++) faeDust(R, U.x + (Math.random() - .5) * 40, U.y + (Math.random() - .5) * 6, (Math.random() - .5) * 60, -10 - Math.random() * 20, 4 + Math.random() * 4); });
    for (const tc of [7.3, 7.9, 8.5, 9, 9.45, 9.8]) at('cr' + tc, tc, () => { faeSnd('creak'); shake = Math.max(shake, .12); const p = faeUniPts(U).stump; for (let i = 0; i < 3; i++) R.spk.push({ x: p[0], y: p[1], vx: (Math.random() - .5) * 50, vy: -20 - Math.random() * 30, t: 0, life: .6, c: [255, 240, 200], g: 60 }); });
    for (const tw of [7.6, 8.8]) at('wh' + tw, tw, () => faeSnd('whimper'));
    at('snap', 10, () => { faeSnd('snap'); R.stop = .22; shake = Math.max(shake, .6); R.pk = 1; const p = P.stump; for (let i = 0; i < 10; i++) { const a = Math.random() * 6.283; R.spk.push({ x: p[0], y: p[1], vx: Math.cos(a) * 80, vy: Math.sin(a) * 80 - 20, t: 0, life: .5, c: [255, 250, 230], g: 90 }); } });
    at('cry', 10.25, () => faeSnd('cry')); at('drink', 10.55, () => faeSnd('drink'));
    at('crumble', 14.7, () => { faeSnd('crumble'); R.crushed = true; });
    at('fall', 15.1, () => { faeSnd('thud'); for (let i = 0; i < 10; i++) faeDust(R, U.x + (Math.random() - .5) * 46, U.y + 3, (Math.random() - .5) * 50, -6 - Math.random() * 10, 4 + Math.random() * 3); });
    at('g2', 16.2, () => faeSnd('giggle'));
    for (const [tt, txt, life, tone] of FAE_LINES) at('ln' + tt, tt, () => { R.bub = { txt, t: 0, life, tone }; });
    // the dust a dragged hoof kicks up, the magic leaving the unicorn, the horn crumbling in her fist
    if (T > 5.95 && T < 6.5 && Math.random() < .6) { const G = faeUniMats(U), h = faeAp(G.Mb, -12, 0); faeDust(R, h[0], h[1], U.f * -30, -8, 3); }
    if (T > 10.4 && T < 14.2 && Math.random() < dt * 22) {
      const r = Math.random(), G = faeUniMats(U), src = r < .45 ? P.stump : r < .8 ? faeAp(G.Mb, (Math.random() - .5) * 30, -17 + (Math.random() - .5) * 12) : F.hw || P.stump;
      R.motes.push({ sx: src[0], sy: src[1], ox: (Math.random() - .5) * 60, oy: -20 - Math.random() * 40, t: 0, dur: .9 + Math.random() * .6, c: [[255, 168, 212], [204, 178, 255], [158, 218, 255], [176, 244, 208], [255, 224, 158]][Math.floor(Math.random() * 5)] });
    }
    if (R.crushed && R.pk > 0) { R.pk = Math.max(0, R.pk - dt * 2.2); if (Math.random() < .7 && F.hw) { R.motes.push({ sx: F.hw[0], sy: F.hw[1], ox: (Math.random() - .5) * 16, oy: -6, t: 0, dur: .45, c: [255, 230, 200] }); R.shards.push({ x: F.hw[0], y: F.hw[1], vx: (Math.random() - .5) * 30, vy: -10, gy: F.gy - 4 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * 10, s: .8 + Math.random() * 1 }); } }
    if (T > 1 && T < 4.3 && Math.random() < dt * 8) R.spk.push({ x: F.x - F.f * 6 + (Math.random() - .5) * 8, y: F.y - 6, vx: (Math.random() - .5) * 6, vy: 8 + Math.random() * 8, t: 0, life: 1.4, c: [255, 236, 160], g: 0 });
    if (T > 10.4 && Math.random() < dt * (T < 14.3 ? 10 : 4)) R.spk.push({ x: F.x - F.f * 6 + (Math.random() - .5) * 10, y: F.y - 6, vx: (Math.random() - .5) * 6, vy: 6 + Math.random() * 8, t: 0, life: 1.6, c: [120, 30, 110], g: 0, ash: true });
  }
  function faeBlink(wt) { const k = (wt % 3.7) / 3.7; return k > .955 ? Math.abs(k - .9775) / .0225 : 1; }
  function faeDust(R, x, y, vx, vy, r) { R.dust.push({ x, y, vx, vy, t: 0, life: .7 + Math.random() * .4, r }); }
  function faeUniIdle(R, dt) { // after the scene the unicorn lies there, breathing less and less
    const U = R.U; U.lid = R.ph === 3 && R.U.drain < .5 ? .5 : .1; U.tear = 1; U.x = FAE_U1X; U.y = FAE_U1Y; U.lie = 1; U.rear = 0; U.kneel = 0; U.shk = 0; U.scr = 0; U.kick = 0;
    if (R.dust.length < 3 && Math.random() < dt) faeDust(R, U.x + (Math.random() - .5) * 30, U.y + 2, (Math.random() - .5) * 8, -6, 2);
  }
  // ---------- the hooks of the map ----------
  function faeUpdate(dt) {
    if (!city) return; const R = city.fae = city.fae || faeNew(), d = dragon;
    if (R.stop > 0) { R.stop -= dt; return; }
    R.wt += dt; R.pulse = Math.max(0, R.pulse - dt * 1.5);
    if (R.ph === 0) {
      R.U.lid = faeBlink(R.wt); R.U.dip = Math.sin(R.wt * 1.3) * .05; R.U.ear = Math.max(0, Math.sin(R.wt * .7) - .9) * 3;
      if (d.x > (FAI_ARCH + 1.5) * TILE && !d.dead) { R.ph = 1; R.T = 0; cine = { t: 0, x: d.x, y: d.y, len: 9999, fairy: true }; for (const o of heroes) if (o.fae && o.state !== 'dead') { o.state = 'dead'; o.deadT = 0; } R.fb = []; R.bl = []; R.rg = []; R.th = []; R.sp = []; }
    }
    if (R.ph === 1) {
      R.T += dt; faeScript(R, R.T, dt); d.vx = 0; d.vy = 0; d.inv = Math.max(d.inv || 0, .3); d.face = 1;
      if (cine) { const F = R.F, B = faeUniPts(R.U).body, tx = R.T < 1.2 ? faeL(d.x, FAI_BX - 10, faeSm(R.T / 1.2)) : (F.x + B[0]) / 2, ty = R.T < 1.2 ? faeL(d.y, FAI_BY - 20, faeSm(R.T / 1.2)) : (F.y + B[1]) / 2; cine.x += (tx - cine.x) * Math.min(1, dt * 3); cine.y += (ty - cine.y) * Math.min(1, dt * 3); }
      if (R.T >= FAE_END) { R.ph = 2; cine = null; faeBossStart(R); }
    } else if (R.ph >= 2) faeUniIdle(R, dt);
    faeFightUpdate(dt, R);
    if (R.bub) { R.bub.t += dt; if (R.bub.t > R.bub.life) R.bub = null; }
    for (const m of R.motes) { m.t += dt; if (m.t >= m.dur) R.pulse = Math.min(1, R.pulse + .08); } R.motes = R.motes.filter(m => m.t < m.dur);
    for (const p of R.dust) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; } R.dust = R.dust.filter(p => p.t < p.life);
    for (const p of R.spk) { p.t += dt; p.x += p.vx * dt + (p.ash ? Math.sin(p.t * 5 + p.x) * .3 : 0); p.y += p.vy * dt; p.vy += (p.g || 0) * dt; } R.spk = R.spk.filter(p => p.t < p.life);
    for (const s of R.shards) if (!s.fl && (s.vy !== 0 || s.y < s.gy)) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; s.a += s.va * dt; if (s.y >= s.gy) { s.y = s.gy; s.vy = 0; s.vx = 0; s.va = 0; } }
  }
  function faeDrawPiece(R) { // the broken horn in her hand
    const F = R.F; if (!F.hw || R.pk <= 0 || !R.U.broken) return; ctx.save(); ctx.translate(F.hw[0], F.hw[1]); ctx.rotate(R.pa); const s = 1.2 * (.4 + .6 * R.pk); ctx.scale(s, s); ctx.translate(-FAE_HL * .64, 0);
    faeHorn(FAE_HL, 3.6, FAE_BRK, 1, 0, Math.max(R.U.drain, 1 - R.pk), (1 - R.U.drain) * .8); ctx.restore();
  }
  function faeDrawFx(R) {
    for (const p of R.dust) { const k = p.t / p.life; ctx.fillStyle = `rgba(214,200,210,${.2 * (1 - k)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * .7 * (1 + k * .9), 0, 6.3); ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const m of R.motes) { // each bit of magic runs a curve into her chest, losing its colour on the way
      const F = R.F, end = m.ex !== undefined ? [m.ex, m.ey] : F.cw || [F.x, F.y - 6], k = faeSm(m.t / m.dur), cx = (m.sx + end[0]) / 2 + m.ox, cy = (m.sy + end[1]) / 2 + m.oy;
      for (let j = 0; j < 3; j++) { const q = Math.max(0, k - j * .05), x = (1 - q) * (1 - q) * m.sx + 2 * (1 - q) * q * cx + q * q * end[0], y = (1 - q) * (1 - q) * m.sy + 2 * (1 - q) * q * cy + q * q * end[1], c = faiMix(m.c, [190, 40, 160], k);
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(.85 - j * .28) * (1 - k * .3)})`; ctx.beginPath(); ctx.arc(x, y, 1.6 - j * .4, 0, 6.3); ctx.fill(); }
    }
    for (const p of R.spk) if (!p.ash) { const k = p.t / p.life; ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${(1 - k) * (.5 + .5 * Math.sin(p.t * 20))})`; ctx.fillRect(p.x - .8, p.y - .8, 1.6, 1.6); }
    ctx.restore();
    for (const p of R.spk) if (p.ash) { const k = p.t / p.life; ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${.7 * (1 - k)})`; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.t * 3); ctx.fillRect(-1, -.5, 2, 1); ctx.restore(); }
  }
  function faeBubble(R) {
    const B = R.bub, F = R.F; if (!B || !F.hd) return; const txt = B.txt.slice(0, Math.max(1, Math.floor(B.t * 26))), a = Math.min(1, B.t / .15, (B.life - B.t) / .25);
    ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.font = 'italic bold 10px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(B.txt).width + 14, x = F.hd[0], y = F.hd[1] - 22;
    ctx.fillStyle = B.tone === 2 ? 'rgba(30,6,28,.92)' : 'rgba(255,248,252,.94)'; ctx.strokeStyle = B.tone ? '#8a1a5a' : '#e0a0c8'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y - 9, w, 18, 9); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 4, y + 9); ctx.lineTo(x, y + 15); ctx.lineTo(x + 4, y + 9); ctx.fill();
    ctx.fillStyle = B.tone === 2 ? '#ff5a9a' : B.tone ? '#7a1040' : '#b04a88'; ctx.fillText(txt, x, y + .5); ctx.restore();
  }
  function faeGround(time) {
    faiGround(time); const R = city && city.fae; if (!R) return; faeFightGround(R);
    for (const s of R.shards) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a); ctx.fillStyle = '#e8e0d4'; ctx.strokeStyle = 'rgba(120,110,100,.6)'; ctx.lineWidth = .35; ctx.beginPath(); ctx.moveTo(-s.s * .7, 0); ctx.lineTo(0, -s.s * .45); ctx.lineTo(s.s * .7, .2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (R.ph >= 2) faeDrawUni(R.U, R.wt);
  }
  function faeWorld(time) {
    const R = city && city.fae; if (!R) return;
    if (R.ph < 2) faeDrawUni(R.U, R.ph === 0 ? R.wt : R.wt);
    if (R.F.show) { faeDrawFairy(R, R.F, R.wt); faeDrawPiece(R); }
    faeDrawFx(R); faeFightDraw(R); faeBubble(R);
  }
  function faeHud(top) {
    const R = city && city.fae; if (!R) return;
    if (R.ph === 3 && R.et > 12.3 && R.et < 15.2) { const a = Math.min(1, (R.et - 12.3) / .7, (15.2 - R.et) / .5); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 20px Georgia, serif'; ctx.fillStyle = '#ffe9b0'; ctx.shadowColor = '#c08a1a'; ctx.shadowBlur = 12; ctx.fillText('🦄 CUERNO DEL UNICORNIO', W / 2, H * .66); ctx.shadowBlur = 0; ctx.font = 'italic 13px Georgia, serif'; ctx.fillStyle = '#e8c8d8'; ctx.fillText('«Nunca fuimos los buenos»', W / 2, H * .66 + 24); ctx.font = '11px system-ui'; ctx.fillStyle = '#cfc0a8'; ctx.fillText('Nueva skin: Mesa de reparaciones → Skins', W / 2, H * .66 + 44); ctx.restore(); }
    if (R.ph !== 1) return; const T = R.T, k = Math.min(1, T / .6, (FAE_END - T) / .6), bh = H * .12 * Math.max(0, k);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
    if (T > 16.4 && T < 18.6) { const a = Math.min(1, (T - 16.4) / .8, (18.6 - T) / .5); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 22px Georgia, serif'; ctx.fillStyle = '#ffd6ec'; ctx.shadowColor = '#c0207a'; ctx.shadowBlur = 14; ctx.fillText('LA REINA DE LAS HADAS', W / 2, H - bh - 46);
      ctx.shadowBlur = 0; ctx.font = 'italic 12px Georgia, serif'; ctx.fillStyle = '#e0a8c8'; ctx.fillText('«Todo lo bello tiene dueña»', W / 2, H - bh - 24); ctx.restore(); }
    void top;
  }
  // (the map is registered at the end of 17zzp_hadaboss.js, with the foes and the Queen)
