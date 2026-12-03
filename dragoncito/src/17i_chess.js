  // ===== El tablero: a giant chessboard. The pieces fall into place, and a giant white hand plays them against you by telekinesis: it points, the piece glows, the piece flies =====
  // Two players (four hands: one moves, one hits the clock) play a real, legal, fast game of chess with you in the middle. The white one tries to run you over.
  // You win by destroying the white king; if the black player checkmates him, he loses a third of his life and a new game starts.
  const CH_S = 36, CH_X0 = 11 * 32, CH_Y0 = 8 * 32 - 4 * CH_S, CH_CX = CH_X0 + 4 * CH_S, CH_CY = CH_Y0 + 4 * CH_S; // size of a square, the board's corner and centre
  const CHESS = (() => { const C = 31, R = 16, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill(y === 0 || y === R - 1 ? '#' : '.')); for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; } return g.map(r => r.join('')); })();
  function drawChessTiles(m) {
    const T = TILE; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const px = x * T, py = y * T, r = hash(x >> 1, y * 7); if (grid[y][x] === 0) { m.fillStyle = `rgb(${86 + r * 16 | 0},${56 + r * 10 | 0},${34 + r * 8 | 0})`; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(0,0,0,.14)'; m.fillRect(px, py + T - 1, T, 1); if ((x + (y >> 1) * 3) % 5 === 0) m.fillRect(px, py, 1, T); m.fillStyle = 'rgba(255,220,170,.05)'; m.fillRect(px, py + 6 + r * 14, T, 2); } else { m.fillStyle = '#1a100a'; m.fillRect(px, py, T, T); } } // a wooden table
    const W8 = 8 * CH_S; m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(CH_X0 - 10, CH_Y0 - 6, W8 + 26, W8 + 24); m.fillStyle = '#3a2416'; m.fillRect(CH_X0 - 14, CH_Y0 - 14, W8 + 28, W8 + 28); m.strokeStyle = '#c9a24a'; m.lineWidth = 2; m.strokeRect(CH_X0 - 4, CH_Y0 - 4, W8 + 8, W8 + 8);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const s = hash(c * 5, r * 9); m.fillStyle = (r + c) % 2 ? `rgb(${92 + s * 10 | 0},${62 + s * 8 | 0},${44 + s * 6 | 0})` : `rgb(${226 + s * 10 | 0},${208 + s * 10 | 0},${170 + s * 10 | 0})`; m.fillRect(CH_X0 + c * CH_S, CH_Y0 + r * CH_S, CH_S, CH_S); }
    m.fillStyle = '#e8d49a'; m.font = 'bold 8px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; for (let k = 0; k < 8; k++) { m.fillText('abcdefgh'[k], CH_X0 + (k + .5) * CH_S, CH_Y0 + W8 + 8); m.fillText(String(8 - k), CH_X0 - 9, CH_Y0 + (k + .5) * CH_S); }
  }
  function chSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .01, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(vol, t + (dl || 0)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); o.connect(g); g.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, fq, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.value = fq; g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      if (kind === 'tick') { noise(.05, .35, 1800); tone('triangle', 420 + Math.random() * 120, 180, .06, .2); }
      else if (kind === 'point') { tone('sine', 660, 990, .25, .08); tone('sine', 990, 1320, .25, .05, .08); }
      else if (kind === 'whoosh') { noise(.35, .3, 900); }
      else if (kind === 'slam') { noise(.2, .5, 300, 'lowpass'); tone('sine', 120, 45, .3, .6); }
      else if (kind === 'rumble') { tone('sine', 60, 36, 1.4, .6); noise(1.2, .25, 150, 'lowpass'); }
      else if (kind === 'mate') { for (const [f, dl] of [[523, 0], [392, .25], [330, .5], [262, .8]]) tone('triangle', f, f, .7, .16, dl); tone('sine', 65, 40, 1.6, .5, .8); }
    } catch (e) {}
  }
  const CH_BACK = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'], CH_KX = CH_X0 + 8 * CH_S + 62; // CH_KX: the middle of the chess clock, to the right of the board
  const chXY = (c, r) => [CH_X0 + (c + .5) * CH_S, CH_Y0 + (r + .5) * CH_S];
  function chEnter() { city.ch = { ph: 0, t: 0, pieces: [], hands: [], B: null, turn: 'w', ts: 'think', tt: 0, ft: 0, ply: 0, clock: { w: 180, b: 180 }, lives: 3, open: false }; }
  function chSetup(kingHp) { // a new set of pieces, that will fall into place one by one (the old ones, if any, are taken away)
    const Q = city.ch, quick = Q.pieces.length > 0; let i = 0; Q.open = false;
    for (const p of Q.pieces) if (p.h.state !== 'dead') { p.h.state = 'dead'; p.h.deadT = 9; p.h.hp = 0; } Q.pieces = []; Q.B = Array.from({ length: 8 }, () => new Array(8).fill(null)); Q.ft = 0; Q.ply = 0; Q.seen = {}; Q.rep = false; Q.bsaid = false; Q.wDown = false;
    for (const [r, col, row] of [[0, 'w', CH_BACK], [1, 'w', null], [6, 'b', null], [7, 'b', CH_BACK]]) for (let c = 0; c < 8; c++) {
      const type = row ? row[c] : 'P', [x, y] = chXY(c, r), p = { type, col, c, r, x, y, z: 300, st: 'wait', t: 0, fallAt: (quick ? .2 : .5) + i * (quick ? .03 : .07), alive: true, i: i++ }; Q.pieces.push(p); Q.B[r][c] = p;
      spawnHero('knight', x, y); const h = heroes[heroes.length - 1]; h.cp = p; p.h = h; h.r = 11; h.speed = 0; h.dmg = 0; h.lock = true; h.face = 1;
      h.maxHp = h.hp = type === 'K' ? 3 : 1; h.kcd = 0; // any blow takes a piece; a king takes three
      if (type === 'K') { h.takenFn = chKingTaken; if (col === 'w') { h.mini = true; h.title = ' '; Q.king = p; if (kingHp) h.hp = kingHp; } else Q.bking = p; }
    }
    Q.dmg = bossDmgAt(BOSS_LV.chess);
  }
  function chHands() { // four hands: each player has one that moves the pieces and one that hits the clock
    const Q = city.ch, top = CH_Y0 - 66, bot = CH_Y0 + 8 * CH_S + 66, ck = 127;
    Q.hands = [{ col: 'w', role: 'm', hx: CH_CX, hy: top }, { col: 'w', role: 'c', hx: CH_KX, hy: CH_CY - ck }, { col: 'b', role: 'm', hx: CH_CX, hy: bot, bottom: true }, { col: 'b', role: 'c', hx: CH_KX, hy: CH_CY + ck, bottom: true }];
    for (const H of Q.hands) Object.assign(H, { x: H.hx, y: H.hy + (H.bottom ? 300 : -300), a: 0, ang: H.bottom ? -Math.PI / 2 : Math.PI / 2, st: 'idle', pk: 0, t: 0 });
  }
  const chOnce = (Q, k, t, at, fn) => { if (t >= at && !Q[k]) { Q[k] = true; fn(); } };
  function chFalls(dt) { const Q = city.ch; Q.ft += dt; let busy = false; for (const p of Q.pieces) if (p.st === 'wait') { busy = true; if (Q.ft >= p.fallAt) { const k = Math.min(1, (Q.ft - p.fallAt) / .26); p.z = 300 * (1 - k * k); if (k >= 1) { p.st = 'idle'; p.z = 0; chSnd('tick'); shake = Math.max(shake, .12); for (let j = 0; j < 3; j++) smoke.push({ x: p.x + (Math.random() - .5) * 14, y: p.y + 6, vx: (Math.random() - .5) * 30, vy: -8, life: 0, max: .35, size: 3 }); } } } return busy; }
  function chUpdate(dt) {
    const Q = city.ch; if (!Q) return; const d = dragon; Q.t += dt;
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); return; }
    if (Q.ph === 0 && d.x > CH_X0 + 16) { Q.ph = 1; Q.it = 0; chSetup(0); chHands(); cine = { t: 0, x: CH_CX + 30, y: CH_CY - 30, len: 9999 }; }
    for (const p of Q.pieces) { if (p.h.kcd > 0) p.h.kcd -= dt; if (p.alive && p.h.state === 'dead') { p.alive = false; if (Q.B[p.r][p.c] === p) Q.B[p.r][p.c] = null; burst(p.x, p.y - 8, 16, p.col === 'w' ? [240, 232, 210] : [60, 56, 70]); chSnd('tick'); } if (p.alive) { p.h.x = p.x; p.h.y = p.y; p.h.vx = p.h.vy = 0; } }
    for (const H of Q.hands) H.pk = Math.max(0, H.pk - dt * 4);
    if (Q.ph === 2 && Q.bking && !Q.bking.alive && !Q.bsaid) { Q.bsaid = true; if (Q.wDown) chMate(Q.king.h); else say('¡Cayó el rey negro! Las negras ya no te atacan. Falta el rey blanco', '#c8b4ff', true); }
    if (Q.ph === 1) chIntro(dt); else if (Q.ph === 2) chFight(dt); else if (Q.ph === 3) chEnd(dt);
  }
  function chIntro(dt) {
    const Q = city.ch, d = dragon; Q.it += dt; const t = Q.it; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); d.x += (CH_X0 + 1.5 * CH_S - d.x) * Math.min(1, dt * 2); d.y += (CH_CY - d.y) * Math.min(1, dt * 2);
    chFalls(dt);
    chOnce(Q, 'i1', t, 3.3, () => { chSnd('rumble'); shake = Math.max(shake, .5); });
    if (t > 3.3) for (const H of Q.hands) { const k = Math.min(1, (t - 3.3 - (H.role === 'c' ? .25 : 0)) / 1.3), e = k <= 0 ? 0 : 1 - Math.pow(1 - k, 3), y0 = H.hy + (H.bottom ? 300 : -300); H.y = y0 + (H.hy - y0) * e; H.a = Math.max(0, Math.min(1, k * 2)); }
    chOnce(Q, 'i2', t, 4.8, () => { chSnd('slam'); shake = Math.max(shake, .6); });
    if (t > 7) { cine = null; Q.ph = 2; Q.turn = 'w'; Q.ts = 'think'; Q.tt = 0; for (const p of Q.pieces) p.h.lock = false; }
  }
  // ---------- the rules: every piece moves as in chess, a side may not leave its king in check (there is no castling and no en passant; a pawn that arrives becomes a queen) ----------
  function chPseudo(B, p, atk) { // the squares this piece can go to (atk: only the ones it attacks)
    const out = [], c = p.c, r = p.r, add = (cc, rr) => { if (cc < 0 || cc > 7 || rr < 0 || rr > 7) return false; const o = B[rr][cc]; if (o && o.col === p.col) return false; out.push([cc, rr]); return !o; }, ray = (dc, dr) => { let cc = c + dc, rr = r + dr; while (add(cc, rr)) { cc += dc; rr += dr; } };
    if (p.type === 'P') { const dr = p.col === 'w' ? 1 : -1, rr = r + dr; if (rr < 0 || rr > 7) return out; for (const dc of [-1, 1]) { const cc = c + dc; if (cc >= 0 && cc <= 7 && (atk || (B[rr][cc] && B[rr][cc].col !== p.col))) out.push([cc, rr]); } if (!atk && !B[rr][c]) { out.push([c, rr]); if (r === (p.col === 'w' ? 1 : 6) && !B[rr + dr][c]) out.push([c, rr + dr]); } }
    else if (p.type === 'N') { for (const [dc, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) add(c + dc, r + dr); }
    else if (p.type === 'K') { for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) if (dc || dr) add(c + dc, r + dr); }
    else { if (p.type !== 'B') { ray(1, 0); ray(-1, 0); ray(0, 1); ray(0, -1); } if (p.type !== 'R') { ray(1, 1); ray(-1, 1); ray(1, -1); ray(-1, -1); } }
    return out;
  }
  const chOn = (Q, col) => Q.pieces.filter(p => p.alive && p.col === col && Q.B[p.r][p.c] === p);
  const chAttacked = (Q, c, r, by) => chOn(Q, by).some(q => chPseudo(Q.B, q, true).some(([cc, rr]) => cc === c && rr === r));
  function chTry(Q, p, cc, rr, fn) { const B = Q.B, cap = B[rr][cc], oc = p.c, or = p.r; B[or][oc] = null; B[rr][cc] = p; p.c = cc; p.r = rr; if (cap) cap.alive = false; const v = fn(); if (cap) cap.alive = true; p.c = oc; p.r = or; B[or][oc] = p; B[rr][cc] = cap; return v; } // look at the board as it would be after a move
  function chLegal(Q, col) { const out = [], K = col === 'w' ? Q.king : Q.bking, opp = col === 'w' ? 'b' : 'w'; for (const p of chOn(Q, col)) for (const [cc, rr] of chPseudo(Q.B, p)) if (!chTry(Q, p, cc, rr, () => chAttacked(Q, K.c, K.r, opp))) out.push({ p, c: cc, r: rr, cap: Q.B[rr][cc] }); return out; }
  // ---------- how they think: a small search (three half-moves, more in the endgame, and the captures beyond), so they defend what is attacked, do not give checks that lose the piece, and know how to corner a bare king ----------
  const CH_CP = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
  function chEval(Q, S) { // how good the position is for white
    let s = 0, mw = 0, mb = 0; const B = Q.B;
    for (const p of S.all) { if (B[p.r][p.c] !== p) continue; const v = CH_CP[p.type], cen = (3.5 - Math.abs(p.c - 3.5)) + (3.5 - Math.abs(p.r - 3.5)); let e = v;
      if (p.type === 'P') e += (p.col === 'w' ? p.r - 1 : 6 - p.r) * 9 + cen * 3; else if (p.type === 'N' || p.type === 'B') e += cen * 7; else if (p.type === 'Q') e += cen * 2;
      if (p.type !== 'K') { if (p.col === 'w') mw += v; else mb += v; } s += p.col === 'w' ? e : -e; }
    if (Q.ply < 24) for (const p of S.all) { if (B[p.r][p.c] !== p) continue; const home = p.col === 'w' ? 0 : 7, adv = p.col === 'w' ? p.r : 7 - p.r; let e = 0; // the opening: take the centre with pawns, bring out knights and bishops, castle, and leave the queen and the edge pawns for later
      if (p.type === 'P') { if ((p.c === 3 || p.c === 4) && adv >= 3) e += 52; else if (p.c === 2 && adv === 3) e += 14; else if ((p.c <= 1 || p.c >= 6) && adv > 1) e -= 22; else if (p.c === 5 && adv > 1) e -= 18; }
      else if (p.type === 'N' || p.type === 'B') e += (p.r !== home ? 42 : 0) - (p.type === 'N' && (p.c === 0 || p.c === 7) ? 24 : 0); else if (p.type === 'Q') e -= (p.r !== home || p.c !== 3) && Q.ply < 16 ? 44 : 0; else if (p.type === 'R') e -= !p.moved || p.r !== home ? 0 : 0;
      else if (p.type === 'K') e += p.castled ? 130 : (p.c !== 4 || p.r !== home) ? -70 : (B[home][5] ? 0 : 22) + (B[home][6] ? 0 : 22); // (clearing the way to castle is worth something too)
      s += p.col === 'w' ? e : -e; }
    const wk = Q.king, bk = Q.bking, kd = Math.max(Math.abs(wk.c - bk.c), Math.abs(wk.r - bk.r)), edge = k => Math.min(k.c, 7 - k.c, k.r, 7 - k.r);
    if (mb <= 1300 && mw > mb + 200) s += (3 - edge(bk)) * 30 + (7 - kd) * 12; else if (mb > 1300) s -= wk.r * 9; // endgame: drive the bare king to the edge and bring your own; before that, the king stays home
    if (mw <= 1300 && mb > mw + 200) s -= (3 - edge(wk)) * 30 + (7 - kd) * 12; else if (mw > 1300) s += (7 - bk.r) * 9;
    return s;
  }
  function chSearch(Q, S, col, depth, alpha, beta) {
    if (Q.abort || performance.now() > Q.dl) { Q.abort = true; return 0; } // (pseudo-legal moves: leaving the king to be taken simply scores as losing it)
    const B = Q.B, quiet = depth <= 0, moves = [];
    if (quiet) { const stand = chEval(Q, S) * (col === 'w' ? 1 : -1); if (depth <= -2 || stand >= beta) return stand; if (stand > alpha) alpha = stand; }
    for (const p of col === 'w' ? S.w : S.b) if (B[p.r][p.c] === p) for (const [cc, rr] of chPseudo(B, p)) { const cap = B[rr][cc]; if (cap || !quiet) moves.push([p, cc, rr, cap ? CH_CP[cap.type] * 10 - CH_CP[p.type] / 10 : 0, cap]); }
    moves.sort((a, b) => b[3] - a[3]); let best = quiet ? alpha : -1e9;
    for (const [p, cc, rr, , cap] of moves) { if (cap && cap.type === 'K') return 100000 + depth * 100;
      const oc = p.c, or = p.r, promo = p.type === 'P' && (rr === 0 || rr === 7); B[or][oc] = null; B[rr][cc] = p; p.c = cc; p.r = rr; if (promo) p.type = 'Q';
      const v = -chSearch(Q, S, col === 'w' ? 'b' : 'w', depth - 1, -beta, -alpha);
      if (promo) p.type = 'P'; p.c = oc; p.r = or; B[or][oc] = p; B[rr][cc] = cap;
      if (v > best) best = v; if (v > alpha) alpha = v; if (alpha >= beta) break; }
    return best === -1e9 ? 0 : best;
  }
  function chCastles(Q, col) { // castling, by the rules: neither the king nor that rook has moved, nothing between them, and the king is not in check nor passes through an attacked square
    const K = col === 'w' ? Q.king : Q.bking, opp = col === 'w' ? 'b' : 'w', B = Q.B, r = K.r, out = []; if (K.moved || K.c !== 4 || chAttacked(Q, K.c, r, opp)) return out;
    for (const [rc, kd, rd, empty] of [[7, 6, 5, [5, 6]], [0, 2, 3, [1, 2, 3]]]) { const R = B[r][rc]; if (!R || R.type !== 'R' || R.col !== col || R.moved || !R.alive || empty.some(c => B[r][c])) continue; if ([kd, (kd + 4) / 2].some(c => chAttacked(Q, c, r, opp))) continue; out.push({ p: K, c: kd, r, cap: null, castle: R, rc: rd }); }
    return out;
  }
  const chKey = (Q, turn) => Q.B.map(r => r.map(x => x ? (x.col === 'w' ? x.type : x.type.toLowerCase()) : '.').join('')).join('/') + turn;
  function chThreat(Q, col) { // how many of the enemy's pieces this side is menacing: attacked and undefended, or attacked by something cheaper (forks count twice, a check counts a lot)
    const opp = col === 'w' ? 'b' : 'w', EK = col === 'w' ? Q.bking : Q.king; let s = 0, seen = new Set();
    for (const p of chOn(Q, col)) for (const [cc, rr] of chPseudo(Q.B, p, true)) { const t = Q.B[rr][cc]; if (!t || t.col !== opp) continue; if (t.type === 'K') { s += 38; continue; } const key = t.i; if (seen.has(key)) { s += CH_CP[t.type] / 8; continue; } seen.add(key); if (!chAttacked(Q, cc, rr, opp) || CH_CP[p.type] < CH_CP[t.type]) s += CH_CP[t.type] / 4; }
    return s;
  }
  function chChoose(Q, col) { // white looks deeper and plays for threats; black plays fast and a little carelessly. Both sides go after you: a legal move that runs you over is worth more than anything else
    const ms = chLegal(Q, col); if (!ms.length) return null; for (const m of chCastles(Q, col)) ms.push(m); const d = dragon, opp = col === 'w' ? 'b' : 'w', S = { w: chOn(Q, 'w'), b: chOn(Q, 'b') }; S.all = S.w.concat(S.b); const OK = col === 'w' ? Q.bking : Q.king, white = col === 'w', end = S.all.length <= 8;
    const maxD = white ? (end ? 5 : 4) : (end ? 3 : 2), t0 = performance.now(), budget = white ? 60 : 20; Q.dl = t0 + budget * 2.2; // iterative deepening inside a time budget, so it never freezes a phone
    for (const m of ms) { const [x0, y0] = chXY(m.p.c, m.p.r), [x1, y1] = chXY(m.c, m.r), ex = x1 - x0, ey = y1 - y0, k = Math.max(0, Math.min(1, ((d.x - x0) * ex + (d.y - y0) * ey) / (ex * ex + ey * ey))), hit = m.p.type === 'N' ? Math.hypot(d.x - x1, d.y - y1) < 26 : Math.hypot(d.x - (x0 + ex * k), d.y - (y0 + ey * k)) < 19; m.hit = hit; m.s = 0; }
    const apply = (m, fn) => chTry(Q, m.p, m.c, m.r, () => { const pr = m.p.type === 'P' && (m.r === 0 || m.r === 7), R = m.castle, B = Q.B, rc0 = R ? R.c : 0; if (pr) m.p.type = 'Q'; if (R) { B[R.r][rc0] = null; B[R.r][m.rc] = R; R.c = m.rc; m.p.castled = true; } const v = fn(); if (R) { B[R.r][m.rc] = null; B[R.r][rc0] = R; R.c = rc0; m.p.castled = false; } if (pr) m.p.type = 'P'; return v; });
    ms.sort((a, b) => (b.cap ? CH_CP[b.cap.type] : 0) - (a.cap ? CH_CP[a.cap.type] : 0));
    for (let depth = 2; depth <= maxD; depth++) { Q.abort = false; const sc = new Map();
      for (const m of ms) { const v = apply(m, () => -chSearch(Q, S, opp, depth - 1, -1e9, 1e9)); if (Q.abort) break; sc.set(m, v); }
      if (Q.abort) break; for (const [m, v] of sc) m.s = v; ms.sort((a, b) => b.s - a.s); if (performance.now() - t0 > budget) break; }
    Q.abort = false; Q.dl = 1e15;
    for (const m of ms) { m.s += Math.random() * (white ? 6 : 26) + (m.hit ? 4000 : 0);
      if (white) { m.s += apply(m, () => chThreat(Q, 'w') * 1.2); const seen = apply(m, () => Q.seen[chKey(Q, 'b')] || 0); if (seen) m.s -= 60 * seen; } else { const seen = apply(m, () => Q.seen[chKey(Q, 'w')] || 0); if (seen) m.s -= 25 * seen; } } // (they avoid repeating positions: that is a draw)
    ms.sort((a, b) => b.s - a.s);
    for (const m of ms) { const stale = apply(m, () => !chLegal(Q, opp).length && !chAttacked(Q, OK.c, OK.r, col)); if (!stale || m.s < 0 || m === ms[ms.length - 1]) return m; } // when winning, do not stalemate
    return ms[0];
  }
  function chFight(dt) {
    const Q = city.ch, d = dragon, K = Q.king, fast = K.h.hp < K.h.maxHp * .5, hand = role => Q.hands.find(H => H.col === Q.turn && H.role === role), opp = Q.turn === 'w' ? 'b' : 'w';
    d.x = Math.max(CH_X0 - 6, Math.min(CH_X0 + 8 * CH_S + 6, d.x)); d.y = Math.max(CH_Y0 - 4, Math.min(CH_Y0 + 8 * CH_S + 4, d.y)); // you stay on the board, and you can only step on squares where nobody is
    { if (Q.lx === undefined) { Q.lx = d.x; Q.ly = d.y; } const occ = (x, y) => [[-7, -7], [7, -7], [-7, 7], [7, 7]].some(([a, b]) => { const c = Math.floor((x + a - CH_X0) / CH_S), r = Math.floor((y + b - CH_Y0) / CH_S), o = c >= 0 && c < 8 && r >= 0 && r < 8 && Q.B[r][c]; return !!(o && o.alive); });
      if (occ(d.x, d.y) && !occ(Q.lx, Q.ly)) { if (!occ(d.x, Q.ly)) d.y = Q.ly; else if (!occ(Q.lx, d.y)) d.x = Q.lx; else { d.x = Q.lx; d.y = Q.ly; } d.vx = d.vy = 0; } Q.lx = d.x; Q.ly = d.y; }
    if (fast && !Q.fastSaid) { Q.fastSaid = true; say('El Ajedrecista acelera la partida...', '#e8e4f4', true); chSnd('rumble'); shake = Math.max(shake, .5); }
    Q.tt += dt; if (Q.ts !== 'reset') Q.clock[Q.turn] = Math.max(0, Q.clock[Q.turn] - dt);
    for (const H of Q.hands) if (H.role === 'm' && H.st === 'idle') H.x += (H.hx - H.x) * Math.min(1, dt * 1.5);
    if (Q.ts === 'think' && (Q.turn === 'b' ? !Q.bking.alive : Q.wDown)) { Q.ts = 'clock'; Q.tt = 0; } // a side whose king has fallen no longer plays nor attacks you
    else if (Q.ts === 'think' && Q.tt > (fast ? .16 : .34)) { // whose turn it is chooses a legal move
      const m = Q.rep || Q.ply > 140 || chOn(Q, 'w').length + chOn(Q, 'b').length < 4 ? null : chChoose(Q, Q.turn);
      if (!m) { const KK = Q.turn === 'w' ? Q.king : Q.bking, mate = !Q.rep && Q.ply <= 140 && chAttacked(Q, KK.c, KK.r, opp) ? Q.turn : null; Q.ts = 'reset'; Q.tt = 0; Q.rs = false; Q.open = false; chSnd('mate'); shake = Math.max(shake, .6);
        if (mate === 'w') { say('¡Jaque mate de las negras! El rey blanco se tambalea', '#ffd34a', true); K.h.hp -= 1; K.h.hurtFlash = .5; if (K.h.hp <= 0) { chWhiteFall(K.h); return; } }
        else if (mate === 'b') { say('Jaque mate de las blancas: el rey blanco se recupera', '#ff9a7a', true); K.h.hp = Math.min(K.h.maxHp, K.h.hp + K.h.maxHp * .1); } else say(Q.rep ? 'Tablas por repetición. Se juega otra partida' : 'Tablas. Se juega otra partida', '#e8e4f4', true); }
      else { const [tx, ty] = chXY(m.c, m.r), p = m.p, H = hand('m'); Q.mv = m; p.tx = tx; p.ty = ty; p.fx = p.x; p.fy = p.y; p.st = 'glow'; p.t = 0; p.hit = false; H.st = 'point'; H.tgt = [p]; if (m.castle) { const R = m.castle, [rx, ry] = chXY(m.rc, m.r); R.tx = rx; R.ty = ry; R.fx = R.x; R.fy = R.y; R.st = 'glow'; R.t = 0; R.hit = false; H.tgt.push(R); } Q.ts = 'point'; Q.tt = 0; Q.open = false; chSnd('point'); }
    } else if (Q.ts === 'point') { const H = hand('m'), p = Q.mv.p; H.x += (Math.max(CH_X0 + 30, Math.min(CH_X0 + 8 * CH_S - 30, p.x)) - H.x) * Math.min(1, dt * 8); H.ang = Math.atan2(p.y - H.y, p.x - H.x);
      if (!p.alive) { H.st = 'idle'; Q.ts = 'clock'; Q.tt = 0; } else if (Q.tt > (fast ? .34 : .5)) { p.st = p.type === 'N' ? 'jump' : 'move'; p.t = 0; if (Q.mv.castle && Q.mv.castle.alive) { Q.mv.castle.st = 'move'; Q.mv.castle.t = 0; } chSnd('whoosh'); Q.ts = 'move'; Q.tt = 0; }
    } else if (Q.ts === 'move') { const m = Q.mv, p = m.p;
      if ((!p.alive || p.st === 'idle') && (!m.castle || !m.castle.alive || m.castle.st === 'idle')) { // it arrived (or you burned it on the way)
        if (m.castle && m.castle.alive && p.alive) { const R = m.castle; Q.B[R.r][R.c] = null; Q.B[R.r][m.rc] = R; R.c = m.rc; R.moved = true; p.castled = true; floatTxt(p.x, p.y - 30, 'Enroque'); }
        if (p.alive) { const v = Q.B[m.r][m.c]; if (v && v !== p) { v.alive = false; v.h.state = 'dead'; v.h.deadT = 9; v.h.hp = 0; burst(v.x, v.y - 8, 18, v.col === 'w' ? [240, 232, 210] : [60, 56, 70]); chSnd('slam'); shake = Math.max(shake, .25); }
          Q.B[p.r][p.c] = null; Q.B[m.r][m.c] = p; p.c = m.c; p.r = m.r; p.moved = true; if (p.type === 'P' && (p.r === 0 || p.r === 7)) { p.type = 'Q'; burst(p.x, p.y - 10, 14, [255, 226, 130]); }
          const OK = Q.turn === 'w' ? Q.bking : Q.king; if (chAttacked(Q, OK.c, OK.r, Q.turn)) floatTxt(OK.x, OK.y - 30, '¡Jaque!'); }
        { const k = chKey(Q, opp); Q.seen[k] = (Q.seen[k] || 0) + 1; if (Q.seen[k] >= 3) Q.rep = true; } Q.ply++; Q.open = true; hand('m').st = 'idle'; hand('c').pk = 1; chSnd('tick'); Q.ts = 'clock'; Q.tt = 0; }
    } else if (Q.ts === 'clock') { if (Q.tt > (fast ? .2 : .3)) { Q.turn = opp; Q.ts = 'think'; Q.tt = 0; } }
    else if (Q.ts === 'reset') { // the game is over: the pieces are swept away and a new set falls
      if (Q.tt < 1) for (const p of Q.pieces) if (p.alive) p.fallK = Math.min(1, (p.fallK || 0) + dt * 2.5);
      if (Q.tt >= 1 && !Q.rs) { Q.rs = true; chSetup(K.h.hp); { const rw = Math.floor((d.y - CH_Y0) / CH_S); if (rw < 2 || rw > 5) { d.y = CH_CY; Q.ly = d.y; } }  Q.clock = { w: 180, b: 180 }; }
      if (Q.rs && !chFalls(dt)) { for (const p of Q.pieces) p.h.lock = false; Q.turn = 'w'; Q.ts = 'think'; Q.tt = 0; } }
    for (const p of Q.pieces) { if (!p.alive) continue; p.t += dt; const safe = d.dead || d.fly || d.inv > 0, kd = p.col === 'w' ? 1 : .5;
      if (p.st === 'move') { const sp = fast ? 640 : 520, ex = p.tx - p.x, ey = p.ty - p.y, el = Math.hypot(ex, ey), stp = sp * dt; if (el <= stp) { p.x = p.tx; p.y = p.ty; p.st = 'idle'; } else { p.x += ex / el * stp; p.y += ey / el * stp; }
        if (!safe && !p.hit && Math.hypot(d.x - p.x, d.y - p.y) < 21) { p.hit = true; hurtDragon({ x: p.x, y: p.y, dmg: Q.dmg * kd * (p.type === 'P' ? .6 : p.type === 'Q' ? 1.2 : 1) }); nudge(d, d.x - p.x, d.y - p.y || .01, 220, .15); } }
      else if (p.st === 'jump') { const k = Math.min(1, p.t / .45); p.x = p.fx + (p.tx - p.fx) * k; p.y = p.fy + (p.ty - p.fy) * k; p.z = Math.sin(k * Math.PI) * 80; if (k >= 1) { p.z = 0; p.st = 'idle'; vfx.push({ kind: 'ripple', x: p.x, y: p.y + 6, t: 0, max: .4, r: 40, col: '230,230,255' }); if (!safe && Math.hypot(d.x - p.x, d.y - p.y) < 28) { hurtDragon({ x: p.x, y: p.y, dmg: Q.dmg * kd * 1.1 }); nudge(d, d.x - p.x, d.y - p.y || .01, 240, .15); } } }
    }
  }
  function chWhiteFall(h) { // the white king falls; you win only when the black king has fallen too
    const Q = city.ch; h.hp = 1; if (!Q || Q.ph !== 2 || !Q.bking.alive) { if (!h.dying) chMate(h); return; }
    if (!Q.wDown) { Q.wDown = true; h.lock = true; say('¡Cayó el rey blanco! Falta el rey negro', '#ffd34a', true); chSnd('slam'); shake = Math.max(shake, .5); } }
  function chMate(h) { const Q = city.ch; if (Q.ph === 3) return; Q.ph = 3; Q.et = 0; h.dying = true; h.lock = true; h.hp = 1; shake = 1; chSnd('mate'); cine = { t: 0, x: h.x, y: h.y, len: 9999 }; for (const p of Q.pieces) { if (p.st !== 'idle') { p.st = 'idle'; p.z = 0; } p.h.lock = true; } for (const H of Q.hands) H.st = 'idle'; }
  function chEnd(dt) { // checkmate: the king falls over, the hands tremble and withdraw, and the rest of the pieces topple
    const Q = city.ch, d = dragon, K = Q.king; Q.et += dt; const t = Q.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3);
    if (cine) { cine.x += (CH_CX - cine.x) * Math.min(1, dt * 1.5); cine.y += (CH_CY - 20 - cine.y) * Math.min(1, dt * 1.5); }
    K.fallK = Math.min(1, t / .9); for (const p of Q.pieces) if (p !== K && p.alive && t > 1.3 + p.i * .05) { if (!p.fallK) chSnd('tick'); p.fallK = Math.min(1, (p.fallK || 0) + dt * 3); }
    for (const H of Q.hands) { H.shake = t < 2.4; if (t > 2.4) { H.y += (H.bottom ? 1 : -1) * 150 * dt; H.a = Math.max(0, H.a - dt * .6); } }
    if (t > 5.4 && !city.won) { cine = null; for (const p of Q.pieces) if (p.h.state !== 'dead' && p !== K) { p.h.state = 'dead'; p.h.deadT = 9; p.alive = false; } K.h.state = 'dead'; K.h.deadT = 9; K.h.hp = 0; K.alive = false; giveXp(K.h); kills++; gold += 180; city.won = true; beaten.chess = true; try { localStorage.setItem(SK('maps'), JSON.stringify(beaten)); } catch (e) {} city.backT = 4; say('¡Jaque mate! +180 oro', '#ffd34a', true); }
  }
  function chShape(type, w) { // one piece, drawn standing on (0, 8): ivory or ebony
    ctx.fillStyle = w ? '#f2ecd8' : '#2c2834'; ctx.strokeStyle = w ? '#8a8068' : '#0a080e'; ctx.lineWidth = 1.2; const bd = (hw, top) => { ctx.beginPath(); ctx.ellipse(0, 8, 10, 4, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, 7); ctx.lineTo(-hw, top); ctx.lineTo(hw, top); ctx.lineTo(8, 7); ctx.closePath(); ctx.fill(); ctx.stroke(); };
    if (type === 'P') { bd(3, -4); ctx.beginPath(); ctx.arc(0, -8, 5, 0, 6.3); ctx.fill(); ctx.stroke(); }
    else if (type === 'R') { bd(5.5, -8); ctx.beginPath(); ctx.rect(-7.5, -14, 15, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = w ? '#8a8068' : '#0a080e'; ctx.fillRect(-3.4, -14, 2, 3); ctx.fillRect(1.4, -14, 2, 3); }
    else if (type === 'N') { bd(4, -2); ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(-6, -10); ctx.lineTo(-2, -18); ctx.lineTo(0, -15); ctx.lineTo(5, -14); ctx.lineTo(10, -8); ctx.lineTo(8, -5); ctx.lineTo(3, -7); ctx.lineTo(5, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = w ? '#3a3020' : '#d8d0e8'; ctx.fillRect(3, -12.5, 1.6, 1.6); }
    else if (type === 'B') { bd(3.5, -6); ctx.beginPath(); ctx.ellipse(0, -11, 5, 7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -19.5, 1.8, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2, -14); ctx.lineTo(3, -9); ctx.stroke(); }
    else if (type === 'Q') { bd(4, -10); ctx.beginPath(); ctx.moveTo(-7, -10); ctx.lineTo(-8, -19); ctx.lineTo(-4, -14); ctx.lineTo(-2.5, -21); ctx.lineTo(0, -14); ctx.lineTo(2.5, -21); ctx.lineTo(4, -14); ctx.lineTo(8, -19); ctx.lineTo(7, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d9a82a'; for (const x of [-8, -2.5, 2.5, 8]) { ctx.beginPath(); ctx.arc(x, x === -8 || x === 8 ? -19.5 : -21.5, 1.4, 0, 6.3); ctx.fill(); } }
    else { bd(4.5, -11); ctx.beginPath(); ctx.rect(-6.5, -15, 13, 4.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d9a82a'; ctx.fillRect(-1.4, -25, 2.8, 10); ctx.fillRect(-4.4, -22, 8.8, 2.8); }
  }
  function drawChessPiece(h) {
    const p = h.cp, Q = city.ch; if (!p || (h.state === 'dead')) return; const w = p.col === 'w', glow = p.st === 'glow' || p.st === 'move' || p.st === 'jump' || p.st === 'kflee', gc = w ? '120,220,255' : '200,130,255', z = (p.z || 0) + (glow ? 4 + Math.sin(Q.t * 12) * 1.5 : 0);
    if ((p.z || 0) > 280) return; ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = `rgba(0,0,0,${.3 * Math.max(.2, 1 - z / 300)})`; ctx.beginPath(); ctx.ellipse(0, 9, 11 * Math.max(.4, 1 - z / 400), 4, 0, 0, 6.3); ctx.fill();
    if (p.st === 'glow' && p.tx !== undefined) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; if (p.type === 'N') { ctx.strokeStyle = `rgba(${gc},.7)`; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.ellipse(p.tx - p.x, p.ty - p.y + 6, 28, 18, 0, 0, 6.3); ctx.stroke(); } else { ctx.strokeStyle = `rgba(${gc},.3)`; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(p.tx - p.x, p.ty - p.y); ctx.stroke(); ctx.strokeStyle = `rgba(${gc},.8)`; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(p.tx - p.x, p.ty - p.y); ctx.stroke(); } ctx.restore(); } // where it is about to go
    ctx.translate(0, -z); if (glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -6, 2, 0, -6, 26); g.addColorStop(0, `rgba(${gc},.75)`); g.addColorStop(1, `rgba(${gc},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -6, 26, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (p.fallK) { ctx.translate(0, 6); ctx.rotate(p.fallK * 1.5 * (p.i % 2 ? 1 : -1)); ctx.translate(0, -6); }
    if (h.hurtFlash > 0 && Math.floor(Q.t * 30) % 2 === 0) ctx.globalAlpha = .6; ctx.scale(1.15, 1.15); chShape(p.type, w); ctx.restore();
    if (p.type !== 'K' && h.hp < h.maxHp && !p.fallK) { const k = Math.max(0, h.hp / h.maxHp); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(p.x - 10, p.y - 34 - z, 20, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(p.x - 9, p.y - 33 - z, 18 * k, 2); }
  }
  function chHandDraw(H, time) { // a giant gloved hand reaching over the board (white gloves for the white player, dark ones for the black). To play, the index finger points and a thread of light joins it to the piece; to hit the clock, it presses
    if (H.a <= 0) return; const fl = H.bottom ? -1 : 1, dark = H.col === 'b', point = H.st === 'point' || H.pk > .05, gc = dark ? '200,130,255' : '120,220,255', sx = H.shake ? (Math.random() - .5) * 5 : 0, press = H.role === 'c' ? H.pk * 20 : 0;
    ctx.save(); ctx.globalAlpha = H.a; ctx.translate(H.x + sx, H.y + Math.sin(time * 1.6 + (H.bottom ? 2 : 0) + (H.role === 'c' ? 1 : 0)) * 3 + fl * press);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(14, fl * 40, 50, 24, 0, 0, 6.3); ctx.fill(); ctx.scale(1, fl);
    ctx.fillStyle = dark ? '#e6e2ee' : '#17141f'; ctx.fillRect(-29, -420, 58, 366); ctx.fillStyle = dark ? '#c8c2d6' : '#2a2636'; ctx.fillRect(-29, -420, 8, 366); // the sleeve
    const part = (fn) => { ctx.fillStyle = dark ? '#34313f' : '#f6f6fa'; ctx.strokeStyle = dark ? '#8a86a0' : '#a2a4b6'; ctx.lineWidth = 1.5; ctx.beginPath(); fn(); ctx.fill(); ctx.stroke(); };
    part(() => ctx.roundRect(-33, -64, 66, 20, 6)); part(() => ctx.ellipse(-33, -12, 9, 17, .45, 0, 6.3)); part(() => ctx.roundRect(-30, -48, 60, 58, 16));
    ctx.strokeStyle = dark ? 'rgba(150,146,170,.6)' : 'rgba(160,162,182,.6)'; ctx.lineWidth = 1; for (const x of [-10, 4, 18]) { ctx.beginPath(); ctx.moveTo(x, -34); ctx.lineTo(x, -14); ctx.stroke(); }
    let tip = null;
    if (!point) for (let i = 0; i < 4; i++) { const len = 26 + (i === 1 || i === 2 ? 7 : 0) + Math.max(0, Math.sin(time * 5 - i * .9 + (dark ? 1.5 : 0))) * 5; part(() => ctx.roundRect(-27 + i * 14, 4, 12, len, 6)); } // waiting: the fingers drum
    else { for (let i = 1; i < 4; i++) part(() => ctx.roundRect(-27 + i * 14, 4, 12, 13, 6)); const a = H.role === 'c' ? fl * Math.PI / 2 : H.ang, vx = Math.cos(a), vy = Math.sin(a) * fl, rot = Math.max(-1.2, Math.min(1.2, Math.atan2(vy, vx) - Math.PI / 2)); ctx.save(); ctx.translate(-20, 8); ctx.rotate(rot); part(() => ctx.roundRect(-7, -2, 14, 50, 7)); if (H.role === 'm') { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 48, 0, 0, 48, 16); g.addColorStop(0, `rgba(${gc},.95)`); g.addColorStop(1, `rgba(${gc},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 48, 16, 0, 6.3); ctx.fill(); tip = [H.x - 20 + Math.cos(rot + Math.PI / 2) * 48, H.y + fl * (8 + Math.sin(rot + Math.PI / 2) * 48)]; } ctx.restore(); }
    ctx.restore();
    if (tip && H.tgt && H.st === 'point') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = H.a; for (const p of H.tgt) if (p.alive && p.st !== 'idle') { ctx.strokeStyle = `rgba(${gc},${.5 + .3 * Math.sin(time * 24)})`; ctx.lineWidth = 2; ctx.setLineDash([3, 5]); ctx.lineDashOffset = -time * 60; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(p.x, p.y - 8 - (p.z || 0)); ctx.stroke(); } ctx.restore(); }
  }
  function chWorld(time) { const Q = city.ch; if (!Q) return; for (const H of Q.hands) chHandDraw(H, time); }
  function chGround(time) { // the giant chess clock beside the board: two dials, and the button of whoever has just played is down
    const Q = city.ch; if (!Q) return; const x = CH_KX, y = CH_CY, on = Q.ph === 2 && Q.ts !== 'reset';
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x - 30, y - 82, 68, 174);
    for (const [sd, col] of [[-1, 'w'], [1, 'b']]) { const down = on && Q.turn !== col ? 5 : 0; ctx.fillStyle = '#c9a24a'; ctx.strokeStyle = '#6a5010'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(x - 12, sd < 0 ? y - 100 + down : y + 86 - down, 24, 14, 4); ctx.fill(); ctx.stroke(); } // the buttons
    ctx.fillStyle = '#4a2c18'; ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 34, y - 88, 68, 176, 8); ctx.fill(); ctx.stroke();
    for (const [sd, col] of [[-1, 'w'], [1, 'b']]) { const cy = y + sd * 42, act = on && Q.turn === col, tm = Q.clock[col], a = -Math.PI / 2 + (180 - tm) / 60 * Math.PI * 2;
      ctx.fillStyle = act ? '#fffbe8' : '#d8d2bc'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, cy - 4, 25, 0, 6.3); ctx.fill(); ctx.stroke();
      if (act) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,220,120,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, cy - 4, 28, 0, 6.3); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = '#2a1a10'; for (let k = 0; k < 12; k++) { const ka = k * Math.PI / 6; ctx.fillRect(x + Math.cos(ka) * 21 - 1, cy - 4 + Math.sin(ka) * 21 - 1, 2, 2); }
      ctx.strokeStyle = '#b3202a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, cy - 4); ctx.lineTo(x + Math.cos(a) * 18, cy - 4 + Math.sin(a) * 18); ctx.stroke(); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(x, cy - 4, 2.4, 0, 6.3); ctx.fill();
      ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = act ? '#ffe9a8' : '#b8a878'; ctx.fillText((col === 'w' ? '♔ ' : '♚ ') + Math.floor(tm / 60) + ':' + String(Math.floor(tm % 60)).padStart(2, '0'), x, cy + 29); }
    ctx.restore();
  }
  function chCard(a, big, sub) { const cx = W / 2, cy = H * .8; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 30px Georgia, serif'; const fs = Math.min(36, 30 * (W - 70) / ctx.measureText(big).width); ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText(big).width;
    for (let k = 0; k < 12; k++) { ctx.fillStyle = k % 2 ? '#f2ecd8' : '#17141f'; ctx.fillRect(cx - tw / 2 + k * (tw / 12), cy - fs * .9, tw / 12, 5); ctx.fillStyle = k % 2 ? '#17141f' : '#f2ecd8'; ctx.fillRect(cx - tw / 2 + k * (tw / 12), cy + fs * .75, tw / 12, 5); }
    ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(10,8,14,.95)'; ctx.strokeText(big, cx, cy); ctx.fillStyle = '#f6f2e4'; ctx.fillText(big, cx, cy); ctx.font = `italic ${Math.round(fs * .42)}px Georgia, serif`; ctx.fillStyle = '#d9c88a'; ctx.fillText(sub, cx, cy + fs * .75 + 20); ctx.restore(); }
  function chHud(top) {
    const Q = city && city.ch; if (!Q) return; const t = Q.ph === 1 ? Q.it : Q.ph === 3 ? Q.et : -1;
    if (t >= 0) { const bh = H * .1 * Math.min(1, t / .8) * (Q.ph === 1 && t > 6.4 ? Math.max(0, 1 - (t - 6.4) / .6) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (Q.ph === 2) for (let i = 0; i < 3; i++) { ctx.save(); ctx.font = 'bold 18px system-ui'; ctx.fillStyle = i < Q.lives ? '#ff4d6d' : 'rgba(255,255,255,.22)'; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 3; ctx.strokeText('♥', 14 + i * 24, H * .1 + 26); ctx.fillText('♥', 14 + i * 24, H * .1 + 26); ctx.restore(); } // your lives
    if (Q.ph === 1 && t > 4.4 && t < 7) chCard(Math.min(1, (t - 4.4) / .6) * Math.min(1, (7 - t) / .5), 'EL AJEDRECISTA', 'Juegan las blancas');
    if (Q.ph === 3 && t > .9 && t < 5.2) chCard(Math.min(1, (t - .9) / .6) * Math.min(1, (5.2 - t) / .5), 'JAQUE MATE', 'Ganan las negras... y un dragón');
  }
  function chHudBar(top) { // the white king's life (higher than the other bosses' bars: here the board fills the screen)
    top -= 62;
    const Q = city.ch, h = Q && Q.king && Q.king.h; if (!h || h.state === 'dead') return; const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = top + 176, k = Math.max(0, h.hp / h.maxHp);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#000'; ctx.fillText('EL AJEDRECISTA', W / 2 + 1, top + 159); ctx.fillStyle = '#f6f2e4'; ctx.fillText('EL AJEDRECISTA', W / 2, top + 158); ctx.font = 'italic 9px Georgia, serif'; ctx.fillStyle = '#d9c88a'; ctx.fillText(Q.ts === 'reset' ? 'Nueva partida' : Q.wDown ? 'Rey blanco caído · derriba al rey negro' : !Q.bking.alive ? 'Rey negro caído · derriba al rey blanco' : 'Derriba a los dos reyes · mueven las ' + (Q.turn === 'w' ? 'blancas' : 'negras'), W / 2, top + 170);
    ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#d9c88a'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#1c1a22'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = '#f2ecd8'; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < bw * k - 6; i += 12) ctx.fillRect(x + i + 6, y + 4.5, 6, 4.5); ctx.fillStyle = k > .5 ? '#d9a82a' : 'rgba(255,255,255,.35)'; ctx.fillRect(x + bw * .5 - .5, y - 1, 1.6, 11); ctx.restore();
  }
  function chOpen() { return !!(city && city.ch && city.ch.open); } // the pieces can be hit only after someone has moved (until the next move starts)
  function chHurt(h) { // a blow on you: you lose one of your 3 lives and fall back to the centre, invulnerable for 2 s
    const Q = city && city.ch, d = dragon; if (!Q) return false; if (Q.ph !== 2 || d.inv > 0 || d.fly) return true;
    Q.lives--; if (Q.lives > 0) { d.x = CH_CX; d.y = CH_CY; d.vx = d.vy = 0; d.hp = d.maxHp; d.inv = 2; Q.lx = d.x; Q.ly = d.y; burst(d.x, d.y, 24, [255, 120, 150]); shake = Math.max(shake, .6); chSnd('slam'); say('¡Te quedan ' + Q.lives + (Q.lives === 1 ? ' vida!' : ' vidas!'), '#ff8fa3', true); return true; }
    h.dmg = d.maxHp * 10; return false; } // no lives left: the blow goes through
  function chKingTaken(h) { // a king takes one hit at a time (three in all), then a short pause before the next
    if (!chOpen() || h.lock || h.dying || (h.kcd || 0) > 0 || (h.cp.z || 0) > 20) return 0; h.kcd = 1.2; return 1; }
  function chalDone(id) { return id === 'boxing' ? !!deco.own.trophy : id === 'hippo' ? !!deco.own.horseTrophy : !!beaten[id]; }
  registerMap({ id: 'chess', challenge: true, onHurt: h => chHurt(h), desc: 'Blancas y negras juegan una partida de verdad y ambas quieren capturarte. Tienes 3 vidas. Cada golpe borra una pieza (el rey aguanta 3). Solo atacas después de que alguien mueva.', name: 'El tablero', label: 'El tablero', ico: '♟️', boss: 'El Ajedrecista', region: 'Desafíos', level: 88, xp: 2700, wave: 55,
    grid: () => CHESS, paint: m => drawChessTiles(m), fights: [], start: { x: 2.6, y: 8 }, testStart: { x: 8, y: 8 }, greeting: 'El tablero: una partida te espera', bg: '#120a06', light: () => 'rgba(6,4,14,0.22)',
    wide: () => !!(city && city.ch && city.ch.ph >= 1), onEnter: () => chEnter(), update: dt => chUpdate(dt), drawGround: time => chGround(time), drawWorld: time => chWorld(time), drawHud: top => chHud(top) });
  // ===== The Desafíos portal: a list of the maps marked `challenge: true` (they are not part of the road of Viajes) =====
  function renderChallenges() {
    shopGold.textContent = '🎯'; shopItems.innerHTML = ''; const mine = Math.max(1, up.lv || 1), list = document.createElement('div');
    list.style.cssText = 'display:grid;gap:10px;padding:2px 0 6px';
    for (const id in TRAVEL) { const D = TRAVEL[id]; if (!D.challenge || D.hidden) continue;
      const rec = REC_LV[id] || D.level, won = chalDone(id), ok = mine >= rec, col = won ? '#8fd18a' : '#e9a0a8';
      const b = document.createElement('button'); b.style.cssText = `display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border-radius:16px;border:2px solid ${col};background:${won ? '#1d3320' : '#3a1c22'};color:#ffe9ec;text-align:left;font:inherit;cursor:pointer`;
      b.innerHTML = `<span style="width:54px;height:54px;flex:none;display:grid;place-items:center;border-radius:14px;background:rgba(0,0,0,.28);font-size:30px;line-height:1">${D.ico}</span><span style="flex:1;min-width:0"><b style="display:block;font-size:16px">${D.name}</b><small style="display:block;opacity:.85;margin:2px 0 6px">Jefe: ${D.boss}</small><span style="display:flex;gap:6px;flex-wrap:wrap;font-size:12px"><span style="padding:2px 8px;border-radius:999px;background:${ok ? 'rgba(120,220,140,.2)' : 'rgba(255,170,90,.28)'}">⭐ Nivel ${rec}</span>${won ? '<span style="padding:2px 8px;border-radius:999px;background:rgba(120,220,140,.25)">✓ Vencido</span>' : ''}</span></span><span style="font-size:20px;opacity:.9">▶</span>`;
      b.addEventListener('click', () => { closeShop(); travel(id); if (!ok) setTimeout(() => say(`⚠️ Nivel recomendado ${rec} · tú tienes el ${mine}`, '#ffb27a', true), 1800); }); list.appendChild(b); }
    shopItems.appendChild(list);
    const more = document.createElement('div'); more.className = 'desc'; more.style.cssText = 'text-align:center;padding-top:6px;opacity:.8'; more.textContent = 'Más desafíos, próximamente.'; shopItems.appendChild(more);
  }
