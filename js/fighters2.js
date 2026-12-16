// Legendary Kombat: phases 2 and 3 of the roster. Eleven more fighters on the engine as it is.
// js/fighters.js merges these into the select screen in alphabetical order.
'use strict';
const MORE = (() => {
  const { R, PI, sh, dims, lit, fillLit, strokes, fringe, eye, brow, humanHead, humanFront, belt, vNeck, frontTail } = KIT;
  const { held, aim, club, trailBatWing, wingRest, hat, hatF, fringeLine, mane, apeHead, BUCK, BUCKD, LEATHER } = LK;

  // leathery bat wings in place of arms (shared by the Van Meter Visitor; the Jersey Devil has its own)
  function batWing(col, film) {
    return function (g, A, dark, d) {
      const c = dark ? sh(col, -0.3) : col, a = A.a2, w = A.wr, k = d.k;
      const tips = [-0.9, -0.35, 0.25, 0.85].map((o, i) => R.add(w, R.dir(a + o, (30 - i * 3) * k)));
      g.beginPath(); g.moveTo(...A.s0); g.lineTo(...A.el); g.lineTo(...w);
      for (let i = 0; i < tips.length; i++) { g.lineTo(...tips[i]); if (i < tips.length - 1) g.quadraticCurveTo(...R.lerp2(R.lerp2(tips[i], tips[i + 1], 0.5), w, 0.35), ...tips[i + 1]); }
      g.quadraticCurveTo(...R.lerp2(A.el, A.s0, 0.5), A.s0[0] - 2 * k, A.s0[1] + 6 * k); g.closePath();
      g.fillStyle = dark ? sh(film, -0.35) : film; g.fill();
      R.line(g, A.s0[0], A.s0[1], A.el[0], A.el[1], c, 3.4 * k); R.line(g, A.el[0], A.el[1], w[0], w[1], c, 2.6 * k);
      for (const t of tips) R.line(g, w[0], w[1], t[0], t[1], c, 1.2 * k);
      R.poly(g, [[w[0], w[1]], [w[0] + 2 * k, w[1] - 5 * k], [w[0] + 3 * k, w[1] + 1]], '#d8ccb0');
    };
  }
  function batWingF(film, col) { return (g, d, A) => { const k = d.k; g.fillStyle = film; g.beginPath(); g.moveTo(A.s0[0], A.s0[1]); g.lineTo(A.wr[0] + A.sd * 26 * k, A.wr[1] - 30 * k); g.lineTo(A.wr[0] + A.sd * 30 * k, A.wr[1]); g.lineTo(A.wr[0] + A.sd * 20 * k, A.wr[1] + 18 * k); g.closePath(); g.fill(); R.line(g, A.s0[0], A.s0[1], A.wr[0], A.wr[1], col, 3 * k); }; }
  // a thin tail of tapering segments
  // lash: the name of a swing special that whips the tail up over the back and down in front (LK.lash)
  function thinTail(c, n, len, w0, curl, tipC, lash) {
    return (g, d, J, st) => {
      const u = lash ? LK.lash(st, lash) : null, wv = u == null ? Math.sin((st.t || 0) * 3) * 0.12 : 0; let p = [J.hip[0] - d.back * 0.8, J.hip[1] - 2];
      for (let i = 0; i < n; i++) { const a = u == null ? PI * 0.6 + i * curl + wv * i : PI * 0.6 + LK.lashAngle(u, i), q = R.add(p, R.dir(a, len * (u == null ? 1 : 1.35) * d.k)); R.seg(g, p, q, w0 * d.k * (1 - i / (n + 2)), w0 * d.k * (1 - (i + 1) / (n + 2)), i === n - 1 && tipC ? tipC : c, 'skin', {}); p = q; }
    };
  }

  // =====================================================================================
  // CHUPACABRA: Moca and Canovanas, Puerto Rico. Gray-green, hunched, spines down the back, huge black eyes, fangs.
  // =====================================================================================
  const CH = '#5a6a58', CHD = '#2e3a30', CHL = '#7a8a74';
  // it lives on all fours: standing, walking, crouching and blocking are a low four-legged prowl, and its specials stay low too
  function chupaPose(p, f, state) {
    const n = state === 'attack' && f.move ? f.move.name || f.projName : null;
    if (f.st2) f.st2.suck = !!(f.grabbed && n === 'THREE HOLES');
    if (n === 'MANGY MUTT RUSH') {
      const ph = (f.mt || 0) * 26, w = Math.sin(ph);
      return RIG.P({ hy: 16, lean: 1.5, head: -2.3, jaw: 0.9, aF: [-0.3 + w * 0.7, -0.5], aB: [-0.5 - w * 0.7, -0.5], fF: [16 - w * 14, -Math.max(0, w) * 6], fB: [-16 + w * 14, -Math.max(0, -w) * 6] });
    }
    if (n === 'SPINE VOLLEY') {
      // hunches down and arches its back so the spines point at the foe
      const u = Math.min(1, (f.mt || 0) / 0.18);
      return RIG.P({ hy: 14 + u * 4, lean: 1.3 + u * 0.35, head: -2.3, jaw: 0.6, aF: [-0.9, -0.8], aB: [-1.0, -0.8], fF: [12, 0], fB: [-14, 0] });
    }
    if (n === 'THREE HOLES' && f.grabbed) {
      // springs onto the foe, claws in its shoulders, fangs in the neck, body tucked in front of it
      const pull = Math.sin((f.t || 0) * 10) * 0.06;
      return RIG.P({ hx: 2, hy: -2, lean: 0.6 + pull, head: 0.6, jaw: 0.95, aF: [1.75, 0.9], aB: [1.6, 1.0], fF: [4, 0], fB: [-20, -2] });
    }
    if (n === 'THREE HOLES') return RIG.P({ hy: 10, lean: 1.2, head: -1.6, jaw: 1, aF: [1.3, 0.6], aB: [1.1, 0.7], fF: [14, 0], fB: [-18, 0] });
    if (!['idle', 'walk', 'crouch', 'block', 'cblock'].includes(state)) return p;
    const lean = 1.35, w = state === 'walk' ? Math.sin(f.wph || 0) : Math.sin((f.t || 0) * 2) * 0.08, low = state === 'crouch' || state === 'cblock' ? 6 : 0;
    const guard = state === 'block' || state === 'cblock' ? 0.25 : 0;
    return RIG.P({ hy: 8 + low, lean: lean - guard, head: -2 * (lean - guard) + 0.3, jaw: 0,
      aF: [-(lean - guard) + 0.6 + w * 0.3, -0.9], aB: [-(lean - guard) + 0.45 - w * 0.3, -0.9],
      fF: [10 - w * 8, Math.max(0, -w) * -3], fB: [-12 + w * 8, Math.max(0, w) * -3] });
  }
  const chupa = {
    id: 'chupa', name: 'CHUPACABRA', short: 'CHUPACABRA', him: 'IT', k: 0.98, claws: true, skull: 'cat', skullK: 1.1,
    bio: "A goat-blood connoisseur. You'll do in a pinch.",
    d: dims({ thigh: 25, shin: 27, torso: 32, neck: 7, upper: 21, fore: 21, hipW: 10, shW: 13, chest: 12, belly: 9.5, back: 11, thighR: 6.2, kneeR: 4, ankleR: 3, shR: 5, elbowR: 3.4, wristR: 2.8, fist: 3.4, footL: 13 }),
    col: { torso: CH, armU: CH, armL: CH, hand: CHD, legU: CH, legL: CH, foot: CHD, neck: CH },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.1,
    stats: { speed: 1.12, power: 0.95, weight: 0.88 },
    poseMod: chupaPose,
    // Three Holes: while it feeds, blood runs from the bite into its mouth and its throat pumps
    frontHand(g, d, J, st) {
      if (!st.suck) return;
      const k = d.k, h = J.head || J.nk, t = st.t || 0;
      for (let i = 0; i < 6; i++) { const u = ((t * 2.2 + i / 6) % 1); g.fillStyle = 'rgba(150,0,8,' + (0.9 - u * 0.5) + ')'; g.beginPath(); g.arc(h[0] + (18 - u * 10) * k, h[1] + (2 + Math.sin(u * 6 + i) * 2) * k, 1.8 * k, 0, PI * 2); g.fill(); }
      const b = 1 + Math.max(0, Math.sin(t * 9)) * 0.5; g.fillStyle = 'rgba(60,70,58,0.9)'; g.beginPath(); g.ellipse(J.nk[0] + 2 * k, J.nk[1] + 2 * k, 4 * b * k, 3 * b * k, 0, 0, PI * 2); g.fill();
    },
    torsoDetail(g, d, st, L) {
      // ribs showing through the hide, and the row of spines down the back
      for (let i = 0; i < 5; i++) { const y = -L * (0.45 + i * 0.1); R.line(g, -d.back * 0.3, y, d.chest * 0.8, y + 2, 'rgba(20,30,20,0.35)', 1); }
      for (let i = 0; i < 7; i++) { const y = -L * (0.15 + i * 0.13), x = -d.back * 0.95, h = 7 + Math.sin(i / 6 * PI) * 7; R.poly(g, [[x + 1, y - 3], [x - h, y - 6 - h * 0.3], [x + 1, y + 3]], i % 2 ? '#2a1a1a' : '#3a2424'); }
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-6, -3); g.bezierCurveTo(-10, -14, -4, -27, 5, -25); g.quadraticCurveTo(13, -22, 15, -14); g.quadraticCurveTo(18, -8, 15, -4); g.quadraticCurveTo(8, 1, -6, -3); g.closePath();
      fillLit(g, CH, 4, -13, 13, 0.25, -0.6);
      for (let i = 0; i < 4; i++) R.poly(g, [[-4 + i * 3, -24 + i * 0.6], [-8 + i * 2, -33 + i * 2], [-1 + i * 3, -23]], '#2a1a1a');
      // the huge black almond eye, slanted back, with a cold glint
      g.save(); g.translate(8, -14); g.rotate(-0.35); g.fillStyle = st.dead ? '#3a3a30' : '#050505'; g.beginPath(); g.ellipse(0, 0, 4.8, 2.6, 0, 0, PI * 2); g.fill();
      if (!st.dead) { g.fillStyle = 'rgba(200,255,200,0.5)'; g.fillRect(1.4, -1.4, 1.4, 0.9); } g.restore();
      g.fillStyle = '#1a1a14'; g.fillRect(15, -8.6, 1.2, 0.8);
      if (jaw > 0.1) { g.fillStyle = '#3a0608'; g.beginPath(); g.moveTo(8, -4); g.lineTo(16, -4.6); g.lineTo(13, -4 + jaw * 5); g.lineTo(8, -2); g.closePath(); g.fill(); }
      else R.line(g, 8, -3.6, 15.4, -4.2, '#141410', 0.8);
      R.poly(g, [[12, -4.2], [13, -4.3], [12.5, -1.2]], '#f0ead8'); R.poly(g, [[14.4, -4.4], [15.2, -4.4], [14.8, -2]], '#f0ead8');
    },
    sp1: { kind: 'proj', name: 'SPINE VOLLEY', proj: { kind: 'spines' } },
    sp2: { kind: 'rush', name: 'MANGY MUTT RUSH', mod: { dmg: 11, word: 'MANGY MUTT!' } },
    sp3: { kind: 'cgrab', name: 'THREE HOLES', mod: { hold: 'drain', dmg: 10, word: 'THREE HOLES!' } },
    fatals: [{ id: 'chupa_juice', name: 'JUICE BOX' }, { id: 'chupa_mange', name: 'MANGE' }],
  };

  // =====================================================================================
  // SKUNK APE: the Everglades near Ochopee, Florida. Greenish matted hair, swamp muck, flies.
  // =====================================================================================
  const SA = '#4a5236', SAD = '#262c1a', SAF = '#2c2a20';
  const skunkape = {
    id: 'skunkape', name: 'SKUNK APE', short: 'SKUNK APE', him: 'IT', k: 1.16,
    bio: "Florida's foulest. You smell it before you see it.",
    d: dims({ thigh: 26, shin: 24, torso: 37, neck: 3, upper: 23, fore: 23, hipW: 15, shW: 18, chest: 18, belly: 17, back: 15, thighR: 8.6, kneeR: 6, ankleR: 4.8, shR: 7.6, elbowR: 5.6, wristR: 4.6, fist: 5.4, footL: 17, footH: 5 }),
    col: { torso: SA, armU: SA, armL: SA, hand: SAF, legU: SA, legL: sh(SA, -0.15), foot: SAF, neck: SA },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, bicep: 0.3, calf: 0.25,
    stats: { speed: 0.94, power: 1.1, weight: 1.2 },
    torsoDetail(g, d, st, L) {
      g.fillStyle = 'rgba(40,30,14,0.55)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(d.chest * (0.6 - i * 0.25), -L * (0.15 + (i % 3) * 0.25), 4, 2.6, 0.3, 0, PI * 2); g.fill(); }
      // the flies, always circling
      const t = st.t || 0; g.fillStyle = '#0a0a0a'; for (let i = 0; i < 5; i++) { const a = t * (3 + i) + i * 1.3; g.fillRect(Math.cos(a) * (d.chest + 6), -L * 1.05 + Math.sin(a * 1.3) * 8, 1.4, 1); }
    },
    head(g, st) { apeHead(g, st, { fur: SA, dark: SAD, face: SAF }); },
    sp1: { kind: 'cloud', name: 'STINK CLOUD', mod: { fx: 'daze', word: 'STINK CLOUD!' } },
    sp2: { kind: 'proj', name: 'SWAMP GAS', proj: { kind: 'swampgas' } },
    sp3: { kind: 'proj', name: 'GATOR TOSS', proj: { kind: 'gator' } },
    fatals: [{ id: 'skunk_fumigated', name: 'FUMIGATED' }, { id: 'skunk_apple', name: 'APPLE IN THE MOUTH' }],
  };

  // =====================================================================================
  // JACKALOPE: Douglas, Wyoming. An upright jackrabbit with deer antlers. Small and fast.
  // =====================================================================================
  const JK = '#8a6a48', JKL = '#c8b090', JKD = '#5a4228';
  // a deer antler: a knobby burr at the base, a main beam sweeping back then up and forward, a brow tine low in front,
  // and tines rising off the top of the beam, all tapering to points
  const antler = (g, x, y, s, c) => {
    const beam = t => { const u = 1 - t; return [u * u * x + 2 * u * t * (x - 9 * s) + t * t * (x + 6 * s), u * u * y + 2 * u * t * (y - 16 * s) + t * t * (y - 26 * s)]; };
    g.lineCap = 'round'; g.strokeStyle = c;
    for (let i = 0; i < 8; i++) { const a = beam(i / 8), b = beam((i + 1) / 8); g.lineWidth = (2.6 - i * 0.22) * s; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    const tine = (t, dx, dy, w) => { const p = beam(t); g.lineWidth = w * s; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] + dx * 0.3 * s, p[1] + dy * 0.6 * s, p[0] + dx * s, p[1] + dy * s); g.stroke(); };
    tine(0.12, 7, -4, 1.3); tine(0.42, 3, -10, 1.4); tine(0.66, 4, -9, 1.2); tine(0.86, 4, -6, 1);
    g.fillStyle = '#8a7a60'; g.beginPath(); g.ellipse(x, y, 2.6 * s, 1.6 * s, 0, 0, PI * 2); g.fill();
    g.fillStyle = 'rgba(90,70,50,0.35)'; for (let i = 0; i < 4; i++) { const p = beam(0.08 + i * 0.05); g.fillRect(p[0] - 1, p[1], 2 * s, 0.8); }
  };
  const jackalope = {
    id: 'jackalope', name: 'JACKALOPE', short: 'JACKALOPE', him: 'IT', k: 0.74, paws: true, skull: 'cat', skullK: 0.9,
    bio: 'Small, fast, and done being a postcard.',
    d: dims({ thigh: 26, shin: 30, torso: 30, neck: 6, upper: 17, fore: 16, hipW: 11, shW: 12, chest: 13, belly: 12, back: 11, thighR: 8, kneeR: 4, ankleR: 2.6, shR: 4.8, elbowR: 3.2, wristR: 2.6, fist: 3.2, footL: 18, footH: 3 }),
    col: { torso: JK, armU: JK, armL: JK, hand: JKL, legU: JK, legL: JK, foot: JKL, neck: JK },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, calf: 0.1,
    stats: { speed: 1.22, power: 0.86, weight: 0.7 },
    torsoDetail(g, d, st, L) { g.fillStyle = 'rgba(230,215,190,0.55)'; g.beginPath(); g.ellipse(d.chest * 0.5, -L * 0.5, d.chest * 0.45, L * 0.4, 0, 0, PI * 2); g.fill(); },
    tail(g, d, J) { R.ball(g, J.hip[0] - d.back * 1.1, J.hip[1] - 4, 5 * d.k, '#e8dcc8'); },
    head(g, st) {
      antler(g, -1, -18, 1.1, '#d8c8a8');
      // long ears laid back
      for (const [dx, c] of [[-4, JKD], [0, JK]]) { g.beginPath(); g.ellipse(dx - 6, -26, 3.6, 12, -0.9, 0, PI * 2); fillLit(g, c, dx - 6, -26, 10); g.fillStyle = 'rgba(200,140,130,0.5)'; g.beginPath(); g.ellipse(dx - 6, -26, 1.6, 9, -0.9, 0, PI * 2); g.fill(); }
      g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-9, -12, -3, -22, 5, -20); g.quadraticCurveTo(12, -18, 15, -10); g.quadraticCurveTo(16, -5, 12, -3); g.quadraticCurveTo(4, 1, -6, -2); g.closePath(); fillLit(g, JK, 4, -11, 12, 0.25, -0.6);
      g.save(); g.clip(); strokes(g, 4, -11, 12, 10, 60, 51, -0.3, 2, 0.3, 0.12); g.restore();
      g.fillStyle = JKL; g.beginPath(); g.ellipse(12, -6, 4, 3, 0, 0, PI * 2); g.fill();
      R.ball(g, 15.2, -8.4, 1.2, '#6a3a30');
      antler(g, 3, -19, 1.25, '#e8dcc0');
      eye(g, 7.5, -13, 1.9, st, { animal: 1, iris: '#3a1a08', socket: 'rgba(0,0,0,0.4)' });
      if (st.dead) { g.fillStyle = '#2a0404'; g.fillRect(11, -3.4, 2, 1.4); } else R.line(g, 11, -3.6, 14, -3.4, '#3a2418', 0.7);
    },
    sp1: { kind: 'proj', name: 'SCREW-ON ANTLERS', proj: { kind: 'antlers' } },
    sp2: { kind: 'rush', name: 'ANTLER CHARGE', mod: { dmg: 10, word: 'ANTLER CHARGE!' } },
    sp3: { kind: 'proj', name: 'WHISKEY LURE', proj: { kind: 'whiskey' } },
    fatals: [{ id: 'jack_mounted', name: 'MOUNTED' }, { id: 'jack_postcard', name: 'WISH YOU WERE HERE' }],
  };

  // =====================================================================================
  // LIZARD MAN: Scape Ore Swamp, near Bishopville, South Carolina. Green scales, red eyes, three-fingered claws.
  // =====================================================================================
  const LZ = '#3a6a34', LZD = '#1e3a1c', LZL = '#7a9a58';
  const lizard = {
    id: 'lizard', name: 'LIZARD MAN', short: 'LIZARD MAN', him: 'HIM', k: 1.12, claws: true, skull: 'devil', skullK: 0.9,
    bio: 'Chews on cars. Yours is next.',
    d: dims({ thigh: 28, shin: 27, torso: 36, neck: 7, upper: 22, fore: 21, hipW: 12, shW: 17, chest: 16, belly: 12, back: 12, thighR: 8, kneeR: 5, shR: 6.6, elbowR: 4.6, wristR: 3.6, fist: 4.2, footL: 15 }),
    col: { torso: LZ, armU: LZ, armL: LZ, hand: LZD, legU: LZ, legL: LZ, foot: LZD, neck: LZ },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, bicep: 0.35, calf: 0.2,
    stats: { speed: 1.0, power: 1.08, weight: 1.08 },
    torsoDetail(g, d, st, L) {
      R.srand(77); for (let i = 0; i < 60; i++) { const x = -d.back + R.rr() * (d.back + d.chest), y = -L * R.rr(); g.strokeStyle = 'rgba(10,30,10,0.4)'; g.lineWidth = 0.6; g.beginPath(); g.arc(x, y, 1.8, 0, PI); g.stroke(); }
      g.fillStyle = 'rgba(200,210,150,0.35)'; g.beginPath(); g.ellipse(d.chest * 0.5, -L * 0.5, d.chest * 0.42, L * 0.42, 0, 0, PI * 2); g.fill();
    },
    tail: thinTail(LZ, 8, 6, 5, 0.06, null, 'TAIL WHIP'),
    // the tire iron: an L-shaped lug wrench, swung in a three-hit combo
    frontHand(g, d, J, st) {
      if (st.mname !== 'TIRE IRON') return;
      held(g, J, 4, g => { R.line(g, -4, 0, 30, 0, '#5a5a62', 3); R.line(g, 30, 0, 30, -9, '#5a5a62', 3); g.fillStyle = '#3a3a40'; g.fillRect(27.5, -12, 5, 4); R.line(g, -4, -1, 28, -1, 'rgba(255,255,255,0.35)', 0.8); });
    },
    poseMod(p, f, state) {
      if (state !== 'attack' || !f.move || f.move.name !== 'TIRE IRON' || f.mt < 0.06) return p;
      const k = Math.floor(f.mt / 0.09) % 3;
      if (f.st2) f.st2.clubA = null;
      return RIG.P([{ hy: 6, lean: 0.3, head: 0.2, jaw: 0.5, aF: [2.9, 0.2], aB: [1.3, 0.8], fF: [18, 0], fB: [-14, 0] }, { hy: 8, lean: 0.4, head: 0.25, jaw: 0.5, aF: [1.6, 0.05], aB: [1.0, 0.9], fF: [20, 0], fB: [-14, 0] }, { hy: 14, lean: 0.55, head: 0.3, jaw: 0.7, aF: [0.9, 0.1], aB: [1.2, 0.8], fF: [20, 0], fB: [-14, 0] }][k]);
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-9, -14, -3, -24, 5, -22); g.quadraticCurveTo(12, -20, 17, -14); g.quadraticCurveTo(21, -10, 20, -7); g.quadraticCurveTo(12, -4, 4, -1); g.quadraticCurveTo(-2, 1, -6, -2); g.closePath();
      fillLit(g, LZ, 5, -12, 14, 0.25, -0.6);
      R.srand(78); for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(10,30,10,0.3)'; g.beginPath(); g.arc(-4 + R.rr() * 20, -20 + R.rr() * 16, 1.2, 0, PI * 2); g.fill(); }
      // the jaw drops to chew
      g.save(); g.translate(6, -3); g.rotate(jaw * 0.5); g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(6, 1, 13, -3); g.quadraticCurveTo(12, 1, 4, 3); g.quadraticCurveTo(-4, 4, -9, 2); g.closePath(); fillLit(g, LZL, 2, 1, 8);
      for (let i = 0; i < 4; i++) R.poly(g, [[2 + i * 2.6, -0.6], [3.2 + i * 2.6, -0.6], [2.6 + i * 2.6, -2.4]], '#e8e0c8'); g.restore();
      for (let i = 0; i < 4; i++) R.poly(g, [[8 + i * 2.8, -6], [9.2 + i * 2.8, -6.1], [8.6 + i * 2.8, -4]], '#e8e0c8');
      R.line(g, 18, -9.2, 19.2, -9, '#0a1a0a', 0.8);
      eye(g, 8, -14, 1.8, st, { animal: 1, iris: '#e01810', slit: 1, glow: !st.dead, socket: 'rgba(0,0,0,0.5)' });
      if (!st.dead) brow(g, 8, -16.6, 5, 0.4, 'rgba(10,30,10,1)', 1.6);
    },
    sp1: { kind: 'flurry', name: 'TIRE IRON', mod: { dmg: 11, word: 'TIRE IRON!', box: [0, 64, 30, 120], onHit: (f, o, x, y) => { FX.spark(x, y, '#ffe080', 12); SFX.clang(); } } },
    sp2: { kind: 'swing', name: 'TAIL WHIP', mod: { style: 'whip', t: [0.28, 0.1, 0.3], dmg: 10, fx: 'knock', box: [10, 105, 0, 90], word: 'TAIL WHIP!', sfx: 'whoosh' } },
    sp3: { kind: 'cgrab', name: 'TONGUE GRAB', mod: { hold: 'pull', range: 160, dmg: 8, word: 'GOTCHA!', tether: { from: 'head', style: 'tongue', color: '#b84858', width: 4.5 } } },
    fatals: [{ id: 'lizard_roadkill', name: 'ROADKILL' }, { id: 'lizard_reward', name: 'MILLION DOLLAR REWARD' }],
  };

  // =====================================================================================
  // POPE LICK MONSTER: Pope Lick Creek, Louisville, Kentucky. Goat legs and horns on a shaggy man's body.
  // =====================================================================================
  const PL = '#d8d0bc', PLD = '#8a8070', PLS = '#a89880';
  const popelick = {
    id: 'popelick', name: 'POPE LICK MONSTER', short: 'POPE LICK', him: 'IT', k: 1.1, skull: 'devil',
    bio: 'Half man, half goat, all bad intentions.',
    d: dims({ thigh: 24, shin: 30, torso: 35, neck: 6, hipW: 12, shW: 16, chest: 16, belly: 13, back: 12, thighR: 8, kneeR: 4.2, ankleR: 3.2, shR: 6.2, footL: 11, footH: 7 }),   // big black hooves
    col: { torso: PL, armU: PLS, armL: PLS, hand: PLS, legU: PL, legL: PLD, foot: '#1a1410', neck: PL },
    mat: { torso: 'fur', armU: 'skin', armL: 'skin', legU: 'fur', legL: 'fur', neck: 'fur' }, bicep: 0.3, calf: 0,
    stats: { speed: 1.02, power: 1.06, weight: 1.05 },
    torsoDetail(g, d, st, L) { strokes(g, 0, -L * 0.5, d.chest, L * 0.55, 120, 33, 1.6, 3.4, 0.3, 0.2); fringe(g, 0, -L * 0.05, d.chest * 1.1, 6, 0, PI, 16, PLD, 3, 5); },
    head(g, st) {
      const jaw = st.jaw || 0;
      // ram's horns curling round beside the head
      g.strokeStyle = '#6a5a40'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(-4, -18, 7, -PI * 0.9, PI * 0.6); g.stroke(); g.strokeStyle = 'rgba(30,20,10,0.5)'; g.lineWidth = 0.8; for (let i = 0; i < 6; i++) { const a = -PI * 0.9 + i * 0.4; g.beginPath(); g.moveTo(-4 + Math.cos(a) * 5, -18 + Math.sin(a) * 5); g.lineTo(-4 + Math.cos(a) * 9, -18 + Math.sin(a) * 9); g.stroke(); }
      // a long goat face
      g.beginPath(); g.moveTo(-6, -4); g.bezierCurveTo(-8, -16, -2, -26, 5, -24); g.quadraticCurveTo(10, -22, 13, -15); g.quadraticCurveTo(18, -9, 17, -4); g.quadraticCurveTo(13, 0, 6, 1); g.quadraticCurveTo(-2, 1, -6, -4); g.closePath();
      fillLit(g, PL, 5, -12, 14, 0.25, -0.6); g.save(); g.clip(); strokes(g, 5, -12, 14, 12, 90, 34, -0.3, 2.4, 0.3, 0.15); g.restore();
      R.poly(g, [[0, -21], [-8, -26], [2, -18]], PLS);
      // the beard
      g.fillStyle = PLD; g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(9, 8, 6, 12); g.quadraticCurveTo(4, 6, 3, 0); g.fill();
      g.fillStyle = '#1a1410'; g.fillRect(16, -6.4, 1.2, 1);
      if (jaw > 0.1) { g.fillStyle = '#3a0608'; g.beginPath(); g.ellipse(13, -2, 3, 1 + jaw * 2.4, 0, 0, PI * 2); g.fill(); } else R.line(g, 11, -2.2, 16, -2.6, '#3a2a20', 0.8);
      // the goat's sideways pupil
      if (st.dead) { R.line(g, 6, -15, 10, -12, '#2a0404', 0.8); R.line(g, 10, -15, 6, -12, '#2a0404', 0.8); }
      else { g.fillStyle = '#e8c040'; g.beginPath(); g.ellipse(8, -13.5, 2.4, 1.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#0a0a0a'; g.fillRect(6.4, -13.9, 3.2, 0.9); }
    },
    // Goat Buck: it rears back and drives both hooves into the foe; Tin Can Spit: it hocks a chewed-up can
    poseMod(p, f, state) {
      const n = state === 'attack' && f.move ? f.move.name || f.projName : null;
      if (n === 'GOAT BUCK') { const T = f.move.t || [0.18, 0.12, 0.25], u = f.mt < T[0] ? f.mt / T[0] : 1, out = f.mt >= T[0] && f.mt < T[0] + T[1] + 0.08;
        return out ? RIG.P({ hy: 4, lean: -0.45, head: -0.3, jaw: 0.6, aF: [0.4, 0.8], aB: [0.2, 0.9], fF: [44, -44], fB: [36, -36] }) : RIG.P({ hy: 18 * u, lean: 0.3 * u, head: 0.1, aF: [0.9, 0.9], aB: [0.8, 1.0], fF: [10, -16 * u], fB: [-6, -10 * u] }); }
      if (n === 'TIN CAN SPIT') { const u = Math.min(1, (f.mt || 0) / 0.18); return RIG.P({ hy: 4, lean: -0.2 + u * 0.6, head: -0.4 + u * 0.8, jaw: u > 0.8 ? 1 : 0.3, aF: [0.5, 0.6], aB: [0.4, 0.7], fF: [16, 0], fB: [-14, 0] }); }
      return p;
    },
    sp1: { kind: 'rush', name: 'HORN RAM', mod: { dmg: 12, fx: 'knock', word: 'HORN RAM!' } },
    sp2: { kind: 'swing', name: 'GOAT BUCK', mod: { t: [0.18, 0.12, 0.25], dmg: 13, fx: 'trip', box: [0, 70, 20, 110], word: 'BUCKED!', sfx: 'whoosh' } },
    sp3: { kind: 'proj', name: 'TIN CAN SPIT', proj: { kind: 'tincan' } },
    fatals: [{ id: 'pope_eat', name: 'GOATS EAT ANYTHING' }],
  };

  // =====================================================================================
  // VAN METER VISITOR: Van Meter, Iowa, 1903. Bat wings, one glowing horn, a beaked face, gray leather hide.
  // =====================================================================================
  // Dec 2026 redesign (our own, from Andy's direction): more creature than man. Gaunt and long-limbed with a long neck,
  // hunched forward, leathery brown hide, clawed feet, big leathery bat wings held high behind it, and the glowing horn.
  const VM = '#6a5444', VMD = '#3a2c22', VML = '#8a7262';
  function vmWings(g, d, J, st) {
    const k = d.k, sh = J.sh, t = st.t || 0, flap = st.move === 'leap' ? Math.sin(t * 18) * 0.3 : Math.sin(t * 1.8) * 0.05;
    for (const far of [true, false]) {
      const sd = far ? -1 : 1; g.save(); g.translate(sh[0] - (far ? 8 : 0) * k, sh[1] + 2 * k); g.rotate((far ? -0.28 : -0.05) + flap * sd);
      // the arm of the wing: up and back, an elbow, then four long finger bones fanning out, the membrane between
      const el = [-22 * k, -44 * k], wr = [-34 * k, -96 * k], tips = [[-6, -150], [-40, -138], [-70, -100], [-82, -54]].map(([x, y]) => [x * k, y * k]);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(el[0], el[1]); g.lineTo(wr[0], wr[1]); g.lineTo(tips[0][0], tips[0][1]);
      for (let i = 1; i < tips.length; i++) { const a = tips[i - 1], b = tips[i]; g.quadraticCurveTo((a[0] + b[0]) / 2 + 8 * k, (a[1] + b[1]) / 2 + 10 * k, b[0], b[1]); }
      g.quadraticCurveTo(-46 * k, -10 * k, -6 * k, 28 * k); g.closePath();
      const gr = g.createLinearGradient(0, -150 * k, 0, 30 * k); gr.addColorStop(0, far ? '#4a3a2e' : '#7a6250'); gr.addColorStop(1, far ? '#2a2018' : '#5a4636');
      g.fillStyle = gr; g.globalAlpha = far ? 1 : 0.94; g.fill(); g.globalAlpha = 1;
      g.strokeStyle = far ? '#2a2018' : '#3a2c22'; g.lineWidth = 3.4 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(el[0], el[1]); g.lineTo(wr[0], wr[1]); g.stroke();
      g.lineWidth = 1.8 * k; for (const tp of tips) { g.beginPath(); g.moveTo(wr[0], wr[1]); g.lineTo(tp[0], tp[1]); g.stroke(); }
      R.poly(g, [[wr[0], wr[1]], [wr[0] + 4 * k, wr[1] - 8 * k], [wr[0] + 5 * k, wr[1] + 1 * k]], '#d8ccb0');   // the thumb claw
      g.restore();
    }
  }
  const vanmeter = {
    id: 'vanmeter', name: 'VAN METER VISITOR', short: 'VISITOR', him: 'IT', k: 1.2, skull: 'goose', skullK: 1.2,
    backWings: vmWings,
    // hunched forward on its long legs at rest and on the move
    poseMod(p, f, state) { if (['idle', 'walk', 'crouch', 'block', 'cblock'].includes(state) && p) { const q = Object.assign({}, p); q.lean = (p.lean || 0) + 0.32; q.head = (p.head || 0) - 0.35; return q; } return p; },
    bio: "1903's bat-winged terror with a headlamp horn.",
    d: dims({ thigh: 32, shin: 34, torso: 32, neck: 18, upper: 27, fore: 29, hipW: 9, shW: 13, chest: 12, belly: 8, back: 10, thighR: 5, kneeR: 3.6, ankleR: 2.4, shR: 4.6, elbowR: 3, wristR: 2.2, fist: 3, footL: 15 }),
    col: { torso: VM, armU: VM, armL: VML, hand: VMD, legU: VM, legL: VMD, foot: VMD, neck: VM },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.05, talons: true,
    stats: { speed: 1.06, power: 1.02, weight: 0.98 },
    // gaunt: ribs showing through the leathery hide
    torsoDetail(g, d, st, L) { g.strokeStyle = 'rgba(30,20,14,0.45)'; g.lineWidth = 1; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-d.back * 0.4, -L * (0.35 + i * 0.09)); g.quadraticCurveTo(d.chest * 0.4, -L * (0.32 + i * 0.09), d.chest * 0.8, -L * (0.36 + i * 0.09)); g.stroke(); } },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-6, -3); g.bezierCurveTo(-9, -15, -2, -25, 5, -23); g.quadraticCurveTo(11, -21, 12, -14); g.quadraticCurveTo(13, -10, 11, -7); g.quadraticCurveTo(4, 0, -6, -3); g.closePath(); fillLit(g, VM, 3, -13, 12, 0.22, -0.6);
      // the hooked beak
      g.beginPath(); g.moveTo(10, -14); g.quadraticCurveTo(22, -12, 22, -5); g.quadraticCurveTo(18, -8, 11, -7); g.closePath(); fillLit(g, '#3a3428', 16, -10, 7);
      g.save(); g.translate(11, -7); g.rotate(jaw * 0.5); R.poly(g, [[0, 0], [9, 1], [0, 3]], '#2a2420'); g.restore();
      // the single horn on the forehead, lit up like a headlamp
      R.poly(g, [[4, -22], [7, -36], [9, -21]], '#c8c0a8');
      if (!st.dead) { const gr = g.createRadialGradient(7, -36, 0, 7, -36, 14); gr.addColorStop(0, 'rgba(255,250,200,0.95)'); gr.addColorStop(1, 'rgba(255,250,200,0)'); g.fillStyle = gr; g.beginPath(); g.arc(7, -36, 14, 0, PI * 2); g.fill(); }
      eye(g, 7, -15, 1.6, st, { animal: 1, iris: '#d8c040', socket: 'rgba(0,0,0,0.5)' });
      if (!st.dead) brow(g, 7, -17.4, 4.6, 0.3, 'rgba(10,10,12,1)', 1.4);
    },
    sp1: { kind: 'cloud', name: 'STUPEFYING STENCH', mod: { fx: 'daze', word: 'STUPEFYING!' } },
    sp2: { kind: 'leap', name: 'ROOFTOP DIVE', mod: { home: true, dmg: 13, vy: -950, fx: 'trip', word: 'ROOFTOP DIVE!' } },
    sp3: { kind: 'proj', name: 'FIVE SHOTS BACK', proj: { kind: 'fiveshots' } },
    fatals: [{ id: 'vm_mine', name: 'BACK TO THE MINE' }, { id: 'vm_posse', name: 'TOWN POSSE' }],
  };

  // =====================================================================================
  // LOVELAND FROGMAN: Loveland, Ohio, by the Little Miami River. A four-foot upright frog with a sparking wand.
  // =====================================================================================
  const FR = '#4a6a3a', FRD = '#263a1e', FRL = '#a8b878';
  const frogman = {
    id: 'frogman', name: 'LOVELAND FROGMAN', short: 'FROGMAN', him: 'HIM', k: 0.84, webbed: true, skull: 'cat', skullK: 1.2,
    weapon: { reach: 10 },   // engine 1.21: every punch is a strike with the weapon in hand
    bio: 'Walked out of the Little Miami River and kept walking.',
    d: dims({ thigh: 28, shin: 28, torso: 30, neck: 3, upper: 18, fore: 18, hipW: 13, shW: 13, chest: 14, belly: 15, back: 12, thighR: 9, kneeR: 5, ankleR: 3, shR: 5, elbowR: 3.6, wristR: 2.8, fist: 3.8, footL: 18, footH: 3 }),
    col: { torso: FR, armU: FR, armL: FR, hand: FRD, legU: FR, legL: FR, foot: FRD, neck: FR },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.3,
    stats: { speed: 1.08, power: 0.95, weight: 0.85 },
    torsoDetail(g, d, st, L) {
      g.fillStyle = 'rgba(210,220,170,0.6)'; g.beginPath(); g.ellipse(d.chest * 0.45, -L * 0.45, d.chest * 0.5, L * 0.45, 0, 0, PI * 2); g.fill();
      R.srand(81); for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(20,40,14,0.45)'; g.beginPath(); g.arc(-d.back * 0.8 + R.rr() * d.back, -L * R.rr(), 1.6 + R.rr() * 1.6, 0, PI * 2); g.fill(); }
    },
    frontHand(g, d, J, st) {
      // the wand from the 1955 sighting, always in hand, fizzing at the tip; every punch jabs it and throws sparks
      const jab = st.limb === 'handFx' && st.mts && st.mt >= st.mts[0] && st.mt < st.mts[0] + st.mts[1] + 0.06;
      held(g, J, 20, (g, L) => { R.line(g, -2, 0, L, 0, '#3a3a40', 1.6); if (jab) { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#fff4a0' : '#a0d8ff'; const r = 3 + Math.random() * 9, a = Math.random() * PI * 2; g.fillRect(L + 2 + Math.cos(a) * r, Math.sin(a) * r, 1.8, 1.8); } g.fillStyle = 'rgba(255,250,200,0.8)'; g.beginPath(); g.arc(L + 1, 0, 3, 0, PI * 2); g.fill(); } if (!st.dead) { g.fillStyle = Math.random() < 0.5 ? '#fff4a0' : '#a0d8ff'; for (let i = 0; i < 3; i++) g.fillRect(L + (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, 1.4, 1.4); } });
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-8, 0); g.bezierCurveTo(-11, -10, -4, -18, 6, -17); g.quadraticCurveTo(16, -15, 19, -7); g.quadraticCurveTo(19, -1, 12, 0); g.quadraticCurveTo(2, 3, -8, 0); g.closePath(); fillLit(g, FR, 4, -9, 13, 0.25, -0.6);
      // the wide mouth line and the throat sac
      g.save(); g.translate(0, 0); g.beginPath(); g.ellipse(4, 1 + jaw * 2, 9, 3 + jaw * 3, 0, 0, PI); g.fillStyle = FRL; g.fill(); g.restore();
      R.line(g, -2, -3, 18, -5, '#1a2a12', 1);
      if (jaw > 0.1) { g.fillStyle = '#5a1018'; g.beginPath(); g.moveTo(-1, -3); g.lineTo(18, -5); g.lineTo(14, -5 + jaw * 6); g.lineTo(0, -2 + jaw * 3); g.closePath(); g.fill(); }
      // the bulging eyes on top of the head: the far one peeks up behind the near one, frog style, so both always show
      g.beginPath(); g.arc(1.5, -18.5, 3.8, 0, PI * 2); fillLit(g, FRD, 1.5, -18.5, 4); eye(g, 2, -18.8, 2.2, st, { animal: 1, iris: '#a87818', slit: 1, socket: 'rgba(0,0,0,0.4)' });
      g.beginPath(); g.arc(6, -16, 4.6, 0, PI * 2); fillLit(g, FR, 6, -16, 5);
      eye(g, 6.6, -16.4, 2.8, st, { animal: 1, iris: '#c89020', slit: 1, socket: 'rgba(0,0,0,0.3)' });
      R.ball(g, 17, -9, 0.8, '#0a1408');
    },
    sp1: { kind: 'proj', name: 'SPARK WAND', proj: { kind: 'sparks' } },
    sp2: { kind: 'leap', name: 'FROG LEAP', mod: { home: true, dmg: 12, vy: -800, fx: 'trip', word: 'FROG LEAP!' } },
    sp3: { kind: 'cgrab', name: 'TONGUE LASH', mod: { hold: 'pull', range: 170, dmg: 8, word: 'TONGUE LASH!', tether: { from: 'head', style: 'tongue', color: '#d86a7a', width: 4 } } },
    fatals: [{ id: 'frog_fireworks', name: 'FIREWORKS' }],
  };

  // =====================================================================================
  // DAVY CROCKETT: Tennessee. Buckskins, a coonskin cap, the long rifle Old Betsy.
  // =====================================================================================
  const DC_S = '#d8a080';
  const coon = (g, front) => {
    // the coonskin cap: a round fur cap with the ringed tail hanging down the back
    if (!front) { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#2a1e14' : '#7a6a54'; g.beginPath(); g.ellipse(-9 - i * 0.6, -16 + i * 4, 3.4, 2.6, 0.3, 0, PI * 2); g.fill(); } }
    g.beginPath(); g.ellipse(front ? 0 : 1, -23, front ? 10.4 : 10, 6.6, 0, PI, 0); g.lineTo(front ? 10.4 : 11, -21); g.lineTo(front ? -10.4 : -9, -21); g.closePath(); fillLit(g, '#6a5640', 0, -25, 9, 0.2, -0.6);
    g.save(); g.clip(); strokes(g, 0, -24, 11, 6, 60, 91, 1.6, 2, 0.3, 0.2); g.restore();
  };
  const crockett = {
    id: 'crockett', name: 'DAVY CROCKETT', short: 'CROCKETT', him: 'HIM', k: 1.06,
    bio: "You may all go to hell. He'll go to Texas.",
    d: dims({ shW: 16, chest: 15.5, back: 11.5, thighR: 7.4 }),
    col: { torso: BUCK, armU: BUCK, armL: BUCK, cuff: BUCKD, hand: DC_S, legU: BUCKD, legL: BUCKD, foot: '#3a2414', neck: DC_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.25, calf: 0.25,
    stats: { speed: 1.02, power: 1.04, weight: 1.02 },
    torsoDetail(g, d, st, L) {
      fringeLine(g, [-d.back * 0.9, -L * 0.84], [d.chest * 0.9, -L * 0.86], 10, 3.4, BUCKD);
      R.line(g, -d.back * 0.6, -L * 0.98, d.chest * 0.8, -L * 0.1, LEATHER, 1.6);
      R.poly(g, [[d.chest * 0.3, -L * 0.4], [d.chest * 0.6, -L * 0.42], [d.chest * 0.5, -L * 0.2]], '#d8c8a0');
      belt(g, { shx: d.chest, hipY: -L * 0.05 }, LEATHER, '#a8a8b0');
    },
    // Old Betsy is shouldered for a proper aim; Bowie Knife and Bear Hug have their own poses
    poseMod(p, f, state) {
      const n = state === 'attack' && f.move ? f.move.name || f.projName : null;
      if (n === 'OLD BETSY') {
        // stock to the shoulder, cheek down on the stock, the far hand out under the barrel
        return RIG.P({ hy: 6, lean: 0.12, head: 0.32, aF: [1.05, 2.05], aB: [1.5, 0.25], fF: [16, 0], fB: [-14, 0] });
      }
      if (n === 'BOWIE KNIFE' && f.mt > 0.08) {
        // every few cuts he drops and drives the blade in low
        const k = Math.floor(f.mt / 0.045) % 8;
        if (k === 2 || k === 3) return RIG.P({ hy: 20, lean: 0.75, head: 0.3, aF: [1.25, 0.15], aB: [1.0, 1.2], fF: [22, 0], fB: [-14, 0] });
        if (k === 6) return RIG.P({ hy: 16, lean: 0.6, head: 0.25, aF: [1.0, 0.35], aB: [1.2, 1.4], fF: [20, 0], fB: [-14, 0] });
      }
      if (n === 'BEAR HUG' && f.grabbed) {
        // both arms locked round the foe, leaning back to lift and squeeze
        const sq = Math.sin((f.t || 0) * 18) * 0.08;
        return RIG.P({ hx: 4, hy: 4, lean: -0.22 + sq, head: -0.15, aF: [1.45, 1.75], aB: [1.6, 1.65], fF: [12, 0], fB: [-16, 0] });
      }
      if (n === 'BEAR HUG') return RIG.P({ hy: 8, lean: 0.35, head: 0.1, aF: [1.6, 0.4], aB: [1.7, 0.35], fF: [18, 0], fB: [-14, 0] });
      return p;
    },
    frontHand(g, d, J, st) {
      const k = d.k;
      // a big Bowie: a long clipped-point blade, a brass guard and a stag grip
      if (st.move === 'flurry' || st.move === 'swing') held(g, J, 4, g => {
        R.line(g, -4, 0, 4, 0, '#6a4a2a', 3.4); g.fillStyle = '#c8a040'; g.fillRect(3.5, -3.6, 2, 7.2);
        g.beginPath(); g.moveTo(5.5, -2.4); g.lineTo(28, -2.8); g.lineTo(36, -0.6); g.lineTo(31, -0.8); g.lineTo(36, 0.2); g.quadraticCurveTo(24, 3.2, 5.5, 2.4); g.closePath();
        const gr = g.createLinearGradient(0, -3, 0, 3); gr.addColorStop(0, '#f0f2f6'); gr.addColorStop(1, '#8a8e98'); g.fillStyle = gr; g.fill();
        R.line(g, 7, -0.6, 27, -1.2, 'rgba(255,255,255,0.6)', 0.6); });
      // Old Betsy: a long Kentucky rifle from the shoulder out along the far arm
      else if (st.mname === 'OLD BETSY') {
        const a = J.AF.s0, b = J.AB.wr, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        const at = t => [a[0] + ux * t * k, a[1] + uy * t * k];
        g.save(); g.translate(...at(-4)); g.rotate(Math.atan2(uy, ux));
        g.fillStyle = '#6a3a18'; g.beginPath(); g.moveTo(-6, -2); g.lineTo(10, -1.6); g.lineTo(46, -1.2); g.lineTo(46, 1.6); g.lineTo(12, 2.2); g.lineTo(2, 5); g.lineTo(-6, 4.6); g.closePath(); g.fill();
        g.fillStyle = '#c8a040'; g.fillRect(-6.4, -2, 1.4, 6.6); g.fillRect(16, 1.6, 4, 1.2);
        R.line(g, 10, -2.2, 72, -2.2, '#2a2a30', 2.2); R.line(g, 70, -3.6, 70, -2.2, '#2a2a30', 1);
        g.restore();
      }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: DC_S, chin: 1.8, nose: 1.4, eyeC: '#4a6a8a', browC: 'rgba(90,50,20,0.9)',
        back(g) { g.beginPath(); g.ellipse(-3, -15, 10.6, 11, 0, 0, PI * 2); fillLit(g, '#5a3a1e', -3, -15, 11, 0.2, -0.6); mane(g, '#5a3a1e', -6, -10, 10, 10, 61, 6); },
        front(g) { coon(g, false); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.4, 1.2, 0, 0, PI * 2); g.fill(); return; } R.line(g, 8.6, -5, 11.4, -5.6, 'rgba(110,40,30,0.9)', 0.9); },
      });
    },
    sp1: { kind: 'proj', name: 'OLD BETSY', proj: { kind: 'betsy' } },
    sp2: { kind: 'flurry', name: 'BOWIE KNIFE', mod: { word: 'BOWIE KNIFE!' } },
    sp3: { kind: 'cgrab', name: 'BEAR HUG', mod: { hold: 'shake', dmg: 12, range: 74, word: 'BEAR HUG!' } },
    fatals: [{ id: 'crockett_texas', name: 'GO TO TEXAS' }, { id: 'crockett_bear', name: 'CANEBRAKE BEAR' }, { id: 'crockett_almanac', name: 'ALMANAC' }],
  };

  // =====================================================================================
  // JOHNNY APPLESEED: Fort Wayne, Indiana. Barefoot, a coffee-sack cloak, a tin pot for a hat.
  // =====================================================================================
  const JA_S = '#d8a888', SACK = '#a89068';
  const tinpot = (g, front) => { const w = front ? 11 : 10.4; vgPot(g, w, front); };
  function vgPot(g, w, front) {
    const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, '#5a5a60'); gr.addColorStop(0.4, '#b8bcc4'); gr.addColorStop(1, '#4a4a50');
    g.fillStyle = gr; g.fillRect(-w + (front ? 0 : 1), -32, w * 2, 12); g.fillStyle = '#8a8c94'; g.beginPath(); g.ellipse(front ? 0 : 1, -20, w + 1, 2.4, 0, 0, PI * 2); g.fill();
    g.fillStyle = '#3a3a40'; g.beginPath(); g.ellipse(front ? 0 : 1, -32, w, 2, 0, 0, PI * 2); g.fill();
    if (!front) R.line(g, -w + 1, -28, -w - 6, -27, '#5a5a60', 1.6);
  }
  const appleseed = {
    id: 'appleseed', name: 'JOHNNY APPLESEED', short: 'APPLESEED', him: 'HIM', k: 0.98,
    bio: 'The gentlest man on the frontier, until now.',
    d: dims({ shW: 14, chest: 13.5, belly: 10.5, back: 10.5, thighR: 6.4, upper: 20, fore: 19 }),
    col: { torso: SACK, armU: JA_S, armL: JA_S, hand: JA_S, legU: '#6a5a44', legL: '#6a5a44', foot: JA_S, neck: JA_S },
    mat: { torso: 'cloth', armU: 'skin', armL: 'skin', legU: 'cloth', legL: 'cloth' }, bicep: 0.1, calf: 0.15,
    stats: { speed: 1.04, power: 0.98, weight: 0.94 },
    torsoDetail(g, d, st, L) {
      // a coffee sack with holes cut for head and arms, its stencil half worn off
      g.strokeStyle = 'rgba(60,40,20,0.25)'; g.lineWidth = 0.6; for (let y = -L; y < 0; y += 3) { g.beginPath(); g.moveTo(-d.back, y); g.lineTo(d.chest, y); g.stroke(); }
      g.fillStyle = 'rgba(60,30,20,0.4)'; g.font = 'bold 7px serif'; g.fillText('COFFEE', -d.back * 0.4, -L * 0.45);
      R.line(g, -d.back, -L * 0.05, d.chest, -L * 0.08, '#6a4a28', 2);
    },
    // the tin pot comes off his head into his hand for the bash; Fence Mend throws up a split-rail fence in front of him
    frontHand(g, d, J, st) {
      if (st.move === 'swing' && st.mname === 'TIN POT BASH') held(g, J, 6, g => { g.save(); g.rotate(PI / 2); g.translate(0, 14); vgPot(g, 10, true); g.restore(); });
      if (st.mname === 'FENCE MEND') {
        const k = d.k, T = st.mts || [0.05, 0.9, 0.25], mt = st.mt || 0, up = Math.min(1, mt / 0.1) * (mt > T[0] + T[1] ? Math.max(0, 1 - (mt - T[0] - T[1]) / T[2]) : 1);
        const x0 = d.chest + 10 * k, x1 = x0 + 26 * k, h = 58 * k * up;
        g.fillStyle = '#6a4a2a'; for (const x of [x0, x1]) g.fillRect(x - 2.4 * k, -h, 4.8 * k, h);
        g.fillStyle = '#8a6a42'; for (const y of [0.3, 0.6, 0.88]) { g.save(); g.translate(x0, -h * y); g.rotate(-0.05 + y * 0.08); g.fillRect(-6 * k, -2.4 * k, 40 * k, 4.8 * k); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-6 * k, 1.2 * k, 40 * k, 1.2 * k); g.fillStyle = '#8a6a42'; g.restore(); }
      }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: JA_S, chin: 1.6, nose: 1.2, eyeC: '#4a6a7a', browC: 'rgba(110,80,50,0.9)',
        back(g) { g.beginPath(); g.ellipse(-3, -15, 10.6, 11, 0, 0, PI * 2); fillLit(g, '#7a5a3a', -3, -15, 11, 0.2, -0.6); mane(g, '#7a5a3a', -6, -9, 16, 14, 71, 7); },
        front(g) { if (!(st.move === 'swing' && st.mname === 'TIN POT BASH')) tinpot(g, false); },
        beard(g) { g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(3, -6); g.quadraticCurveTo(5, 4, 9, 4); g.quadraticCurveTo(12, 2, 11, -3); g.quadraticCurveTo(7, -2, 3, -6); g.fill(); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.fillRect(9.6, -5, 2, 1.4); return; } R.line(g, 9, -5, 11.2, -5.2, 'rgba(110,40,30,0.9)', 0.8); },
      });
    },
    sp1: { kind: 'proj', name: 'APPLE BARRAGE', proj: { kind: 'apples' } },
    sp2: { kind: 'swing', name: 'TIN POT BASH', mod: { style: 'chop', dmg: 12, fx: 'stun', sfx: 'clang', word: 'CLANG!' } },
    sp3: { kind: 'parry', name: 'FENCE MEND', mod: { t: [0.05, 0.9, 0.25], word: 'FENCE MEND!' } },
    fatals: [{ id: 'apple_orchard', name: 'ORCHARD' }, { id: 'apple_cider', name: 'CIDER PRESS' }],
  };

  // =====================================================================================
  // KIT CARSON: Taos, New Mexico. A trapper's buckskins, slouch hat, beard, rifle, a beaver trap on his belt.
  // =====================================================================================
  const KC_S = '#c89878';
  const carson = {
    id: 'carson', name: 'KIT CARSON', short: 'KIT CARSON', him: 'HIM', k: 0.96,
    bio: 'The real man never lived up to his own dime novels.',
    d: dims({ shW: 15, chest: 14.5, back: 11, thighR: 7 }),
    col: { torso: BUCKD, armU: BUCKD, armL: BUCKD, cuff: LEATHER, hand: KC_S, legU: LEATHER, legL: LEATHER, foot: '#2a1a10', neck: KC_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.2, calf: 0.2,
    stats: { speed: 1.04, power: 1.0, weight: 0.96 },
    torsoDetail(g, d, st, L) {
      fringeLine(g, [-d.back * 0.9, -L * 0.82], [d.chest * 0.9, -L * 0.84], 10, 3, LEATHER);
      belt(g, { shx: d.chest, hipY: -L * 0.05 }, LEATHER, '#a8a8b0');
      // the beaver trap hung off the belt
      g.strokeStyle = '#5a5a60'; g.lineWidth = 1.2; g.beginPath(); g.arc(-d.back * 0.5, L * 0.1, 4, 0, PI * 2); g.stroke(); R.line(g, -d.back * 0.5, -L * 0.04, -d.back * 0.5, L * 0.04, '#5a5a60', 1);
    },
    // the rifle comes out only for the Trapper's Rifle, held level
    // the Trapper's Rifle is shouldered properly: butt to the shoulder, cheek down, the far hand under the barrel
    poseMod(p, f, state) {
      if (state === 'attack' && f.move && (f.move.name || f.projName) === "TRAPPER'S RIFLE") return RIG.P({ hy: 6, lean: 0.12, head: 0.32, aF: [1.05, 2.05], aB: [1.5, 0.25], fF: [16, 0], fB: [-14, 0] });
      return p;
    },
    frontHand(g, d, J, st) {
      if (st.mname !== "TRAPPER'S RIFLE") return;
      const k = d.k, a = J.AF.s0, b = J.AB.wr, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      g.save(); g.translate(a[0] - dx / L * 4 * k, a[1] - dy / L * 4 * k); g.rotate(Math.atan2(dy, dx));
      g.fillStyle = '#5a3418'; g.beginPath(); g.moveTo(-6, -2); g.lineTo(44, -1.2); g.lineTo(44, 1.6); g.lineTo(2, 5); g.lineTo(-6, 4.6); g.closePath(); g.fill();
      R.line(g, 10, -2.2, 70, -2.2, '#2a2a30', 2.2);
      // a muzzle flash at the moment of the shot
      const mt = st.mt || 0; if (mt > 0.14 && mt < 0.24) { g.fillStyle = 'rgba(255,220,120,0.95)'; g.beginPath(); g.moveTo(70, -2.2); g.lineTo(86, -7); g.lineTo(82, -2); g.lineTo(90, 1); g.lineTo(78, 1); g.closePath(); g.fill(); }
      g.restore();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: KC_S, chin: 1.4, nose: 1.2, eyeC: '#5a6a7a', browC: 'rgba(110,80,40,0.9)',
        back(g) { g.beginPath(); g.ellipse(-3, -15, 10.6, 11, 0, 0, PI * 2); fillLit(g, '#8a6a3a', -3, -15, 11, 0.2, -0.6); },
        front(g) { hat(g, '#5a4430', 7, 14, '#2a1a10', false); },
        beard(g) { g.fillStyle = '#8a6a3a'; g.beginPath(); g.moveTo(2, -6); g.quadraticCurveTo(3, 2, 8, 3); g.quadraticCurveTo(12, 2, 11.4, -3.6); g.quadraticCurveTo(7, -2.4, 2, -6); g.fill(); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.fillRect(9.6, -5, 2, 1.4); } },
      });
    },
    sp1: { kind: 'proj', name: 'DIME NOVEL', proj: { kind: 'book' } },
    sp2: { kind: 'proj', name: 'BEAVER TRAP', proj: { kind: 'beavertrap' } },
    sp3: { kind: 'proj', name: "TRAPPER'S RIFLE", proj: { kind: 'trapperrifle' } },
    fatals: [{ id: 'carson_trap', name: 'GIANT TRAP' }],
  };

  // =====================================================================================
  // CASEY JONES: the Illinois Central out of Canton, Mississippi. Striped engineer's cap and overalls, a coal shovel.
  // =====================================================================================
  const CJ_S = '#d8a080', STRIPE = '#3a4a6a';
  const stripes = (g, x, y, w, h) => { g.fillStyle = STRIPE; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(230,230,240,0.6)'; for (let i = x + 1; i < x + w; i += 3) g.fillRect(i, y, 0.8, h); };
  const casey = {
    id: 'casey', name: 'CASEY JONES', short: 'CASEY', him: 'HIM', k: 1.04, throw: 'hip',
    weapon: { reach: 16 },   // engine 1.21: every punch is a strike with the weapon in hand
    bio: 'Gets there on the advertised, every time.',
    d: dims({ shW: 15.5, chest: 15, belly: 13, back: 11.5 }),
    col: { torso: STRIPE, armU: '#c8c0b0', armL: '#c8c0b0', cuff: '#a8a090', hand: CJ_S, legU: STRIPE, legL: STRIPE, foot: '#1a1410', neck: CJ_S },
    mat: { torso: 'denim', armU: 'cloth', armL: 'cloth', legU: 'denim', legL: 'denim' }, bicep: 0.25, calf: 0.25,
    stats: { speed: 1.0, power: 1.04, weight: 1.04 },
    torsoDetail(g, d, st, L) {
      g.fillStyle = 'rgba(230,230,240,0.35)'; for (let x = -d.back; x < d.chest; x += 3) g.fillRect(x, -L * 0.75, 0.8, L * 0.75);
      // the overall bib, the red bandana and the pocket watch chain
      R.poly(g, [[0, -L * 0.75], [d.chest * 0.9, -L * 0.75], [d.chest * 0.9, -L * 0.4], [0, -L * 0.4]], 'rgba(40,50,80,0.5)');
      R.poly(g, [[d.chest * 0.2, -L * 1.02], [d.chest * 0.9, -L * 0.98], [d.chest * 0.7, -L * 0.84]], '#b81c1c');
      g.strokeStyle = '#d8b048'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.chest * 0.3, -L * 0.55); g.quadraticCurveTo(d.chest * 0.6, -L * 0.45, d.chest * 0.8, -L * 0.55); g.stroke();
    },
    // the coal shovel, swung in every punch (put down for the Cannonball Rush)
    frontHand(g, d, J, st) { if (st.move !== 'rush') club(g, J, st, 24, (g, L) => { R.line(g, -6, 0, L, 0, '#5a3a1a', 2.2); g.fillStyle = '#3a3a40'; g.beginPath(); g.moveTo(L, -5); g.lineTo(L + 12, -6); g.lineTo(L + 13, 6); g.lineTo(L, 5); g.closePath(); g.fill(); }); },
    head(g, st) {
      humanHead(g, st, {
        skin: CJ_S, chin: 2, nose: 1.4, eyeC: '#3a4a6a', browC: 'rgba(40,30,20,0.9)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 10, 9.6, 0, 0, PI * 2); fillLit(g, '#2a1a10', -3, -16, 10, 0.15, -0.6); },
        front(g) { stripes(g, -8, -29, 18, 8); g.fillStyle = '#2a2a3a'; g.beginPath(); g.ellipse(10, -21, 6, 1.6, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-8, -22, 18, 1.4); },
        beard(g) { g.fillStyle = '#2a1a10'; g.beginPath(); g.moveTo(8, -6.6); g.quadraticCurveTo(10.6, -7.8, 13, -6.6); g.quadraticCurveTo(10.6, -5.6, 8, -6.6); g.fill(); },
      });
    },
    sp1: { kind: 'proj', name: 'WHIPPOORWILL WHISTLE', proj: { kind: 'whistle' } },
    sp2: { kind: 'rush', name: 'CANNONBALL RUSH', mod: { dmg: 12, fx: 'knock', word: 'HIGHBALL!' } },
    sp3: { kind: 'proj', name: 'HOT COAL SHOVEL', proj: { kind: 'coal' } },
    fatals: [{ id: 'casey_coupling', name: 'COUPLING' }],
  };

  // ---------- front views for the victory poses ----------
  const FRONT = {
    chupa: {}, skunkape: {}, jackalope: {}, lizard: {}, popelick: {}, frogman: {},
    vanmeter: { wing: batWingF('rgba(70,66,74,0.92)', VMD) },
    crockett: { detail: (g, d, G) => { belt(g, G, LEATHER, '#a8a8b0'); },
      head(g, st) { humanFront(g, st, { skin: DC_S, w: 8.4, chin: 1.6, eyeC: '#4a6a8a', back(g) { g.fillStyle = '#5a3a1e'; g.beginPath(); g.ellipse(0, -16, 10.4, 12, 0, 0, PI * 2); g.fill(); }, front(g) { coon(g, true); } }); } },
    appleseed: { head(g, st) { humanFront(g, st, { skin: JA_S, w: 8, chin: 1.4, eyeC: '#4a6a7a', back(g) { g.fillStyle = '#7a5a3a'; g.beginPath(); g.ellipse(0, -14, 11, 14, 0, 0, PI * 2); g.fill(); }, front(g) { g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(-6, -5); g.quadraticCurveTo(0, 6, 6, -5); g.quadraticCurveTo(0, -2, -6, -5); g.fill(); vgPot(g, 11, true); } }); } },
    carson: { detail: (g, d, G) => { belt(g, G, LEATHER, '#a8a8b0'); },
      head(g, st) { humanFront(g, st, { skin: KC_S, w: 8, chin: 1.4, eyeC: '#5a6a7a', back(g) { g.fillStyle = '#8a6a3a'; g.beginPath(); g.ellipse(0, -16, 10.4, 11, 0, 0, PI * 2); g.fill(); }, front(g) { g.fillStyle = '#8a6a3a'; g.beginPath(); g.moveTo(-6, -6); g.quadraticCurveTo(0, 5, 6, -6); g.quadraticCurveTo(0, -3, -6, -6); g.fill(); hatF(g, '#5a4430', 7, 15, '#2a1a10'); } }); } },
    casey: { detail: (g, d, G) => { R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 7]], '#b81c1c'); },
      head(g, st) { humanFront(g, st, { skin: CJ_S, w: 8.4, chin: 1.8, eyeC: '#3a4a6a', back(g) { g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(0, -18, 10, 9, 0, 0, PI * 2); g.fill(); }, front(g) { stripes(g, -10, -30, 20, 9); g.fillStyle = '#2a2a3a'; g.beginPath(); g.ellipse(0, -21, 11, 2, 0, 0, PI * 2); g.fill(); } }); } },
  };
  FRONT.lizard.behind = (g, d, G, st) => frontTail(g, d, G, st, [LZ, LZD], 8, 6, 4);
  const PORTRAIT = { chupa: [0.42, 0.95, 0.95], skunkape: [0.4, 0.95, 0.9], jackalope: [0.4, 0.9, 1.0], lizard: [0.42, 0.95, 0.95], popelick: [0.42, 0.95, 0.95], vanmeter: [0.42, 1.0, 0.9], frogman: [0.42, 0.9, 1.0] };

  return { list: [chupa, skunkape, jackalope, lizard, popelick, vanmeter, frogman, crockett, appleseed, carson, casey], FRONT, PORTRAIT };
})();
