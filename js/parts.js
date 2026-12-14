// Legendary Kombat: drawing parts shared by the roster files (hats, fringe, held props, ape heads)
'use strict';
const LK = (() => {
  const { R, PI, sh, fillLit, strokes, fringe, eye } = KIT;
  const BUCK = '#a8865a', BUCKD = '#7a5c38', LEATHER = '#4a2e18';
  // a prop held in the front hand, pointing along the forearm
  function held(g, J, len, draw) {
    const A = J.AF, a = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]);
    g.save(); g.translate(A.wr[0], A.wr[1]); g.rotate(a); draw(g, len); g.restore();
  }
  // a wide-brimmed hat in profile, sitting on a humanHead (crown height, brim width, color, band)
  function hat(g, c, crown = 9, brim = 13, band = null, dent = true) {
    g.fillStyle = sh(c, -0.25); g.beginPath(); g.ellipse(2, -21.5, brim, 2.4, -0.06, 0, PI * 2); g.fill();
    g.beginPath(); g.moveTo(-7, -21.5); g.quadraticCurveTo(-7.6, -21.5 - crown, -2, -21.5 - crown - 1); g.quadraticCurveTo(dent ? 3 : 4, -21.5 - crown + (dent ? 2 : 0), 8, -21.5 - crown - 0.6); g.quadraticCurveTo(11, -21.5 - crown, 10.6, -21.5); g.closePath();
    fillLit(g, c, 2, -21.5 - crown / 2, 10, 0.2, -0.5);
    if (band) { g.fillStyle = band; g.beginPath(); g.moveTo(-7.2, -23.5); g.lineTo(10.7, -23.5); g.lineTo(10.7, -21.8); g.lineTo(-7.2, -21.8); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(4, -21.8, brim * 0.6, 0.8, -0.06, 0, PI * 2); g.fill();
  }
  // the same hat seen head on
  function hatF(g, c, crown = 9, brim = 15, band = null) {
    g.fillStyle = sh(c, -0.3); g.beginPath(); g.ellipse(0, -22, brim, 2.6, 0, 0, PI * 2); g.fill();
    g.beginPath(); g.moveTo(-8.4, -22); g.quadraticCurveTo(-9, -22 - crown, -3, -22 - crown - 1); g.quadraticCurveTo(0, -22 - crown + 2, 3, -22 - crown - 1); g.quadraticCurveTo(9, -22 - crown, 8.4, -22); g.closePath(); fillLit(g, c, 0, -22 - crown / 2, 10, 0.2, -0.5);
    if (band) { g.fillStyle = band; g.fillRect(-8.6, -24.6, 17.2, 2.2); }
  }
  // fringe hanging off a buckskin edge, from a to b
  function fringeLine(g, a, b, n, len, c) { g.strokeStyle = c; g.lineWidth = 0.8; for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 0.6, y + len); g.stroke(); } }
  // hair: a mane of long strokes falling from the back of the head
  function mane(g, c, x0, y0, len, n, seed, w = 6) { R.srand(seed); for (let i = 0; i < n; i++) { const x = x0 + (R.rr() - 0.5) * w, l = len * (0.7 + R.rr() * 0.5); R.line(g, x, y0 + R.rr() * 3, x - 2 - R.rr() * 3, y0 + l, i % 3 ? c : sh(c, 0.18), 1.6 + R.rr()); } }

  // an ape's head: conical crest, shaggy skull, bare dark face (Bigfoot, the Skunk Ape). C: { fur, dark, face }
  function apeHead(g, st, C) {
      const jaw = st.jaw || 0;
      // the conical crest and the shaggy skull
      g.beginPath(); g.moveTo(-9, -2); g.bezierCurveTo(-12, -14, -8, -30, 0, -33); g.bezierCurveTo(6, -30, 10, -22, 11, -15); g.quadraticCurveTo(12, -6, 8, 0); g.quadraticCurveTo(0, 3, -9, -2); g.closePath();
      fillLit(g, C.fur, 0, -16, 16, 0.2, -0.6); g.save(); g.clip(); strokes(g, 0, -16, 12, 16, 160, 3, 1.9, 3.4, 0.35, 0.2); g.restore();
      fringe(g, 0, -12, 11, 13, PI * 0.4, PI * 1.3, 20, C.dark, 3, 4);
      // the bare, dark face: heavy brow ridge, flat wide nose, protruding mouth
      g.beginPath(); g.moveTo(3, -19); g.quadraticCurveTo(12, -20, 13.5, -14); g.quadraticCurveTo(15, -10, 14, -7); g.quadraticCurveTo(15.5, -4, 14, -1.5); g.quadraticCurveTo(9, 1.5, 4, -1); g.quadraticCurveTo(2, -9, 3, -19); g.closePath();
      fillLit(g, C.face, 9, -10, 10, 0.18, -0.6);
      R.line(g, 4, -16.6, 14, -16.2, '#1e120a', 2.4);
      g.fillStyle = '#140a06'; g.beginPath(); g.ellipse(13.4, -9.6, 1.4, 0.9, 0.3, 0, PI * 2); g.fill();
      eye(g, 10.2, -13.8, 1.2, st, { iris: '#2a1406', socket: 'rgba(0,0,0,0.5)', white: '#c8a878' });
      if (jaw > 0.1) { g.fillStyle = '#3a0a08'; g.beginPath(); g.ellipse(11.5, -3.6 + jaw, 2.6, 1 + jaw * 2.4, 0, 0, PI * 2); g.fill(); for (const x of [10, 12.8]) R.poly(g, [[x, -4.2], [x + 0.8, -4.2], [x + 0.4, -2.4]], '#e8dcc0'); }
      else if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(12, -3.6, 1.6, 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(11.4, -2.8, 1.2, 5); }
      else R.line(g, 9.5, -4, 14, -3.6, 'rgba(10,4,2,0.9)', 1);
    
  }
  // a gun held level at the wrist, pointing straight ahead whatever the forearm is doing (for shooting specials)
  function aim(g, J, draw) { const w = J.AF.wr; g.save(); g.translate(w[0], w[1]); draw(g); g.restore(); }
  // a club-style weapon (hammer, shovel, axe) gripped in the fist: carried upright, and every punch is an overhead blow
  // that comes down onto the foe (engine 1.21 reports the punching limb and its timing in st.limb and st.mts)
  function club(g, J, st, len, draw) {
    let a = -1.25;
    const T = st.mts, swing = st.clubA == null && T && (st.limb === 'handFx' || st.move === 'swing');
    if (st.clubA != null) a = st.clubA;   // a pose or fatality can aim the club itself (st2.clubA, local angle)
    if (swing) { const hit = T[0] + T[1], mt = st.mt || 0;
      if (mt < hit) { const u = mt / hit; a = -2.2 + (0.4 + 2.2) * u * u; }
      else { const u = Math.min(1, (mt - hit) / (T[2] || 0.1)); a = 0.4 + (-1.25 - 0.4) * u; } }
    const w = J.AF.wr; g.save(); g.translate(w[0], w[1]); g.rotate(a); draw(g, len); g.restore();
  }
  // ---------- wings ----------
  // Angles here use the rig's convention: 0 points straight down, PI/2 forward, PI up, 3*PI/2 back.
  const lerp = (a, b, t) => a + (b - a) * t;
  // how far a wing-arm opens: full in a strike, partly folded otherwise, tucked when hurt
  const wingReach = st => st.hurt ? 0.6 : (st.limb || st.move) ? 1.1 : 0.92;
  // bat wings in place of arms (the Van Meter Visitor). The membrane always trails BEHIND the arm (fingers fan back from the
  // wrist, never past it toward the foe), and the near wing is see-through, so the arm's strike and the fighter stay visible.
  function trailBatWing(col, film) {
    return function (g, A, dark, d, st) {
      const k = d.k, w = A.wr, L = wingReach(st), c = dark ? sh(col, -0.3) : col;
      // striking: the fingers fan straight back from the wrist; at rest (arms held low) they rise up behind the shoulders, folded
      const fan = (st.limb || st.move) ? [3.55, 4.05, 4.55, 5.05] : [3.55, 3.8, 4.05, 4.3];
      const strike = !!(st.limb || st.move), tips = fan.map((a, i) => R.add(w, R.dir(a, (strike ? 30 - i * 3 : 54 - i * 6) * k * L)));
      const base = [A.s0[0] - 3 * k, A.s0[1] + 14 * k];
      g.save(); g.globalAlpha = dark ? 1 : 0.74;
      g.beginPath(); g.moveTo(...A.s0); g.lineTo(...A.el); g.lineTo(...w);
      for (let i = 0; i < tips.length; i++) { g.lineTo(...tips[i]); if (i < tips.length - 1) g.quadraticCurveTo(...R.lerp2(R.lerp2(tips[i], tips[i + 1], 0.5), w, 0.35), ...tips[i + 1]); }
      g.quadraticCurveTo(...R.lerp2(tips[tips.length - 1], base, 0.5), ...base); g.closePath();
      g.fillStyle = dark ? sh(film, -0.35) : film; g.fill(); g.restore();
      // a pale rim along the trailing edge so the wing reads against a dark arena
      g.strokeStyle = dark ? 'rgba(150,140,160,0.25)' : 'rgba(200,190,210,0.45)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(...tips[0]); for (let i = 1; i < tips.length; i++) g.quadraticCurveTo(...R.lerp2(R.lerp2(tips[i - 1], tips[i], 0.5), w, 0.35), ...tips[i]); g.stroke();
      R.line(g, A.s0[0], A.s0[1], A.el[0], A.el[1], c, 3.4 * k); R.line(g, A.el[0], A.el[1], w[0], w[1], c, 2.6 * k);
      for (const t of tips) R.line(g, w[0], w[1], t[0], t[1], c, 1.1 * k);
      R.poly(g, [[w[0], w[1]], [w[0] + 2 * k, w[1] - 5 * k], [w[0] + 3 * k, w[1] + 1]], '#d8ccb0');
    };
  }
  // Mothman's moth wings in place of arms: the leading edge runs along the arm, the sail hangs back and down from it to the
  // hip, so it trails the strike instead of covering it; the near wing is see-through
  function trailMothWing(col, dk, eyeC) {
    return function (g, A, dark, d, st) {
      const k = d.k, s0 = A.s0, w = A.wr, L = wingReach(st);
      const fw = [w[0] - s0[0], w[1] - s0[1]], fl = Math.hypot(...fw) || 1, tip = [w[0] + fw[0] / fl * 12 * k * L, w[1] + fw[1] / fl * 12 * k * L];
      const mid = R.add(w, R.dir(4.0, 30 * k * L)), low = R.add(s0, R.dir(5.95, 48 * k * L)), c = dark ? sh(col, -0.3) : col;
      g.save(); g.globalAlpha = dark ? 1 : 0.8;
      g.beginPath(); g.moveTo(s0[0], s0[1] - 3 * k); g.lineTo(...w); g.lineTo(...tip);
      g.quadraticCurveTo(...R.add(R.lerp2(tip, mid, 0.5), R.dir(3.4, 8 * k * L)), ...mid);
      g.quadraticCurveTo(...R.add(R.lerp2(mid, low, 0.5), R.dir(4.9, 12 * k * L)), ...low);
      g.lineTo(s0[0] - 3 * k, s0[1] + 6 * k); g.closePath();
      g.fillStyle = c; g.fill();
      g.save(); g.clip(); R.srand(dark ? 3 : 4);
      for (let i = 0; i < 36; i++) { g.fillStyle = R.rr() < 0.5 ? 'rgba(20,18,14,0.3)' : 'rgba(200,190,170,0.12)'; g.fillRect(mid[0] + (R.rr() - 0.5) * 60 * k, mid[1] + (R.rr() - 0.2) * 60 * k, 2, 1); }
      const es = R.lerp2(R.lerp2(s0, mid, 0.55), low, 0.3); R.ball(g, es[0], es[1], 4 * k * L, '#1a1612'); R.ball(g, es[0], es[1], 2.2 * k * L, dark ? sh(eyeC, -0.4) : eyeC);
      g.restore(); g.restore();
      g.strokeStyle = dark ? 'rgba(190,180,160,0.2)' : 'rgba(220,210,190,0.4)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(...tip); g.quadraticCurveTo(...R.add(R.lerp2(tip, mid, 0.5), R.dir(3.4, 8 * k * L)), ...mid); g.quadraticCurveTo(...R.add(R.lerp2(mid, low, 0.5), R.dir(4.9, 12 * k * L)), ...low); g.stroke();
      R.line(g, s0[0], s0[1], w[0], w[1], dk, 2.2 * k); R.line(g, w[0], w[1], tip[0], tip[1], dk, 1.6 * k);
      for (const p of [mid, low]) R.line(g, w[0], w[1], p[0], p[1], 'rgba(20,18,14,0.45)', 0.8 * k);
    };
  }
  // bat wings that grow from the back (the Jersey Devil, which has its own small clawed arms). Folded tight above the shoulders
  // while fighting, spread wide in the air, in flying moves and the win (st.wingOpen from engine 1.22). Drawn behind everything.
  function backBatWings(col, film) {
    const one = (g, d, J, u, dark, dx) => {
      const k = d.k, c = dark ? sh(col, -0.35) : col, f = dark ? sh(film, -0.35) : film;
      const s0 = [J.sh[0] - d.back * 0.5 + dx, J.sh[1] + 2 * k];
      const a1 = lerp(PI + 0.18, PI + 1.2, u), el = R.add(s0, R.dir(a1, lerp(26, 20, u) * k));
      const a2 = lerp(2 * PI - 0.25, 3 * PI / 2 + 0.05, u), wr = R.add(el, R.dir(a2, lerp(12, 22, u) * k));
      const fan = [-0.85, -0.3, 0.25, 0.8].map((o, i) => R.add(wr, R.dir(a2 + o * lerp(0.22, 1, u), lerp(24 - i * 2, 32 - i * 3, u) * k)));
      const base = [J.sh[0] - d.back * 0.7 + dx, lerp(J.sh[1], J.hip[1], 0.55)];
      g.beginPath(); g.moveTo(...s0); g.lineTo(...el); g.lineTo(...wr);
      for (let i = 0; i < fan.length; i++) { g.lineTo(...fan[i]); if (i < fan.length - 1) g.quadraticCurveTo(...R.lerp2(R.lerp2(fan[i], fan[i + 1], 0.5), wr, 0.32), ...fan[i + 1]); }
      g.quadraticCurveTo(...R.lerp2(fan[fan.length - 1], base, 0.45), ...base); g.closePath();
      g.fillStyle = f; g.fill();
      R.line(g, s0[0], s0[1], el[0], el[1], c, 3.2 * k); R.line(g, el[0], el[1], wr[0], wr[1], c, 2.4 * k);
      for (const t of fan) R.line(g, wr[0], wr[1], t[0], t[1], c, 1.1 * k);
      R.poly(g, [[el[0], el[1]], [el[0] - 1 * k, el[1] - 5 * k], [el[0] + 2 * k, el[1] - 1 * k]], '#d8ccb0');
    };
    return (g, d, J, st) => { const u = Math.max(0, Math.min(1, st.wingOpen || 0)); one(g, d, J, u, true, 4 * d.k); one(g, d, J, u, false, 0); };
  }
  // the same wings seen head on for the front-view win pose: spread out to both sides from behind the shoulders
  function frontBatWings(col, film) {
    return (g, d, G, st) => {
      const k = d.k;
      for (const sd of [-1, 1]) {
        const s0 = [sd * G.shx * 0.6, G.sY + 4 * k], el = [s0[0] + sd * 18 * k, s0[1] - 16 * k], wr = [el[0] + sd * 22 * k, el[1] - 4 * k];
        const fan = [[-0.6, 30], [-0.1, 30], [0.45, 27], [0.95, 22]].map(([a, l]) => [wr[0] + sd * Math.cos(a) * l * k, wr[1] + Math.sin(a) * l * k]);
        g.beginPath(); g.moveTo(...s0); g.lineTo(...el); g.lineTo(...wr); for (const p of fan) g.lineTo(...p); g.lineTo(s0[0], s0[1] + 26 * k); g.closePath();
        g.fillStyle = film; g.fill(); R.line(g, s0[0], s0[1], el[0], el[1], col, 3.2 * k); R.line(g, el[0], el[1], wr[0], wr[1], col, 2.4 * k);
        for (const p of fan) R.line(g, wr[0], wr[1], p[0], p[1], col, 1.1 * k);
      }
    };
  }
  // wing-arm fighters hold the wings low and back at rest, like a folded cloak, and only bring them up to strike
  const WING_REST = ['idle', 'walk', 'crouch', 'dizzy'];
  function wingRest(p, f, state, aF = [0.42, 0.35], aB = [0.12, 0.3]) { return WING_REST.includes(state) ? Object.assign({}, p, { aF, aB }) : p; }
  // a wooden chair bursting into sticks and splinters (Calamity's Saloon Chair hit, the saloon window fatality)
  function chairBreak(x, y) {
    SFX.crunch(); SFX.thud();
    for (let i = 0; i < 9; i++) { const L = 6 + Math.random() * 10; FX.gib('chunk', x, y, (Math.random() - 0.5) * 420, -150 - Math.random() * 320, { trail: false, draw: g => { R.line(g, -L / 2, 0, L / 2, 0, '#6a3a18', 2.2); } }); }
    FX.dust(x, y, 8, 'rgba(150,110,70,0.6)');
  }
  // a tail lash (engine 1.25 st.mts / st.mt): how far through the lash the tail is, from -0.3 (cocked back) to 1 (cracked
  // down in front), or null when the named move isn't playing. Segment i's angle is base + lashAngle(u, i).
  function lash(st, name) {
    if (st.move !== 'swing' || st.mname !== name) return null;
    const T = st.mts || [0.3, 0.1, 0.3], mt = st.mt || 0;
    return mt < T[0] ? -0.3 * (mt / T[0]) : Math.min(1, (mt - T[0]) / (T[1] + 0.12));
  }
  const lashAngle = (u, i) => u * (1.9 + i * 0.12) + i * 0.05;
  return { lash, lashAngle, held, aim, club, chairBreak, wingRest, trailBatWing, trailMothWing, backBatWings, frontBatWings, hat, hatF, fringeLine, mane, apeHead, BUCK, BUCKD, LEATHER };
})();
