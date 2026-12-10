// Legendary Kombat: the roster (bodies, fur and outfits, heads, moves, stats)
// Phase 1: eight fighters that work on the engine as it is. Listed alphabetically for the select screen.
'use strict';
const ROSTER = (() => {
  const { R, PI, sh, dims, lit, fillLit, strokes, fringe, eye, brow, humanHead, humanFront, eyesF, vNeck, belt, frontTail } = KIT;

  // ---------- shared bits ----------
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

  // =====================================================================================
  // ANNIE OAKLEY: Darke County, Ohio. Five feet tall, fringed buckskin, medals on her chest, rifle.
  // =====================================================================================
  const AN_S = '#e6b898', AN_H = '#4a2a18';
  const annie = {
    id: 'annie', name: 'ANNIE OAKLEY', short: 'ANNIE', him: 'HER', k: 0.88,
    bio: 'Five feet tall. Never misses.',
    d: dims({ thigh: 25, shin: 24, torso: 32, upper: 18, fore: 17, hipW: 11, shW: 12.5, chest: 13, belly: 10, back: 10, thighR: 6.4, kneeR: 4.2, ankleR: 3, shR: 4.6, elbowR: 3.4, wristR: 2.7, fist: 3.4, footL: 11 }),
    col: { torso: BUCK, armU: BUCK, armL: BUCK, cuff: BUCKD, hand: AN_S, legU: BUCKD, legL: '#5a3a22', foot: '#2a1a10', neck: AN_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.1, calf: 0.2,
    stats: { speed: 1.08, power: 0.92, weight: 0.85 },
    torsoDetail(g, d, st, L) {
      // a fringed yoke across the chest and her row of shooting medals
      R.poly(g, [[-d.back * 0.9, -L * 0.98], [d.chest * 1.0, -L * 0.98], [d.chest * 0.95, -L * 0.82], [-d.back * 0.9, -L * 0.8]], BUCKD);
      fringeLine(g, [-d.back * 0.9, -L * 0.8], [d.chest * 0.95, -L * 0.82], 10, 3.5, BUCKD);
      for (let i = 0; i < 4; i++) { const x = d.chest * (0.3 + i * 0.15), y = -L * 0.68 + (i % 2) * 2; R.line(g, x, y - 3, x, y, ['#b02020', '#2040a0', '#e0c040', '#20a060'][i], 1.2); R.ball(g, x, y + 1.4, 1.6, i % 2 ? '#d8b048' : '#c8ccd4'); }
      belt(g, { shx: d.chest, hipY: -L * 0.06 }, LEATHER, '#d8b048');
    },
    // a knee-length fringed buckskin skirt over the thighs
    skirt(g, d, J) {
      const h = J.hip, kF = J.LF.knee, kB = J.LB.knee, w = d.hipW;
      const a = [h[0] - w * 1.25, h[1] - 6], b = [h[0] + w * 1.25, h[1] - 6], c = [kF[0] + w * 0.9, kF[1] - 2], e = [kB[0] - w * 1.1, kB[1] - 2];
      R.poly(g, [a, b, c, e], BUCK); R.line(g, a[0], a[1], e[0], e[1], 'rgba(0,0,0,0.25)', 1.2);
      fringeLine(g, e, c, 9, 4, BUCKD);
    },
    frontHand(g, d, J, st) {
      // the rifle, always in hand: a long octagonal barrel and a walnut stock
      held(g, J, 30, (g, L) => { R.line(g, -10, 2, 4, 1, '#5a3418', 4.4); R.line(g, 2, 0, L + 10, 0, '#2a2a30', 2); R.line(g, 2, -0.6, L + 10, -0.6, 'rgba(255,255,255,0.3)', 0.5); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: AN_S, chin: 0.6, nose: 0.4, eyeC: '#5a4030', browC: 'rgba(70,40,20,0.85)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 11.5, 11.5, 0, 0, PI * 2); fillLit(g, AN_H, -3, -15, 12, 0.18, -0.6); mane(g, AN_H, -6, -10, 18, 16, 41, 7); },
        front(g) {
          g.fillStyle = AN_H; g.beginPath(); g.moveTo(-3, -9); g.quadraticCurveTo(-4, -19, 1, -21); g.lineTo(6, -21); g.quadraticCurveTo(1, -17, -0.5, -9); g.fill();
          hat(g, '#c8a870', 8, 14, '#4a2e18');
          // the eight-pointed star on the turned-up brim
          g.fillStyle = '#e8d070'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 1.2 : 2.6; g.lineTo(11 + Math.cos(a) * r, -25 + Math.sin(a) * r); } g.fill();
        },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.3, 1.1, 0, 0, PI * 2); g.fill(); return; } R.line(g, 9, -5, 11.2, -5.2, 'rgba(150,50,50,0.9)', 0.9); },
      });
    },
    sp1: { kind: 'proj', name: 'RIDDLED CARD', proj: { kind: 'riddle' } },
    sp2: { kind: 'rise', name: 'JIG KICK', mod: { dmg: 11, word: 'JIG KICK!' } },
    sp3: { kind: 'proj', name: 'CLAY PIGEONS', proj: { kind: 'pigeons' } },
    fatals: [{ id: 'annie_mirror', name: 'MIRROR SHOT' }],
  };

  // =====================================================================================
  // BIGFOOT: Bluff Creek, California. Eight feet of auburn fur, cone head, long arms, huge feet.
  // =====================================================================================
  const BF = '#6e3c1e', BFD = '#3e200e', BFS = '#3a261c';
  const bigfoot = {
    id: 'bigfoot', name: 'BIGFOOT', short: 'BIGFOOT', him: 'HIM', k: 1.24, skull: 'human', skullK: 1.15,
    bio: 'Eight feet of shy, and sick of your blurry photos.',
    d: dims({ thigh: 27, shin: 25, torso: 38, neck: 3, upper: 24, fore: 24, hipW: 15, shW: 19, chest: 19, belly: 16, back: 16, thighR: 9, kneeR: 6.2, ankleR: 5, shR: 8, elbowR: 6, wristR: 5, fist: 5.6, footL: 19, footH: 5 }),
    col: { torso: BF, armU: BF, armL: BF, hand: BFS, legU: BF, legL: BF, foot: BFS, neck: BF },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, bicep: 0.35, calf: 0.3,
    stats: { speed: 0.92, power: 1.12, weight: 1.25 },
    torsoDetail(g, d, st, L) { g.fillStyle = 'rgba(30,14,6,0.35)'; g.beginPath(); g.ellipse(d.belly * 0.4, -L * 0.5, d.belly * 0.45, L * 0.35, 0, 0, PI * 2); g.fill(); strokes(g, 0, -L * 0.5, d.belly, L * 0.5, 90, 12, 1.5, 3.5, 0.3, 0.15); },
    head(g, st) {
      const jaw = st.jaw || 0;
      // the conical crest and the shaggy skull
      g.beginPath(); g.moveTo(-9, -2); g.bezierCurveTo(-12, -14, -8, -30, 0, -33); g.bezierCurveTo(6, -30, 10, -22, 11, -15); g.quadraticCurveTo(12, -6, 8, 0); g.quadraticCurveTo(0, 3, -9, -2); g.closePath();
      fillLit(g, BF, 0, -16, 16, 0.2, -0.6); g.save(); g.clip(); strokes(g, 0, -16, 12, 16, 160, 3, 1.9, 3.4, 0.35, 0.2); g.restore();
      fringe(g, 0, -12, 11, 13, PI * 0.4, PI * 1.3, 20, BFD, 3, 4);
      // the bare, dark face: heavy brow ridge, flat wide nose, protruding mouth
      g.beginPath(); g.moveTo(3, -19); g.quadraticCurveTo(12, -20, 13.5, -14); g.quadraticCurveTo(15, -10, 14, -7); g.quadraticCurveTo(15.5, -4, 14, -1.5); g.quadraticCurveTo(9, 1.5, 4, -1); g.quadraticCurveTo(2, -9, 3, -19); g.closePath();
      fillLit(g, BFS, 9, -10, 10, 0.18, -0.6);
      R.line(g, 4, -16.6, 14, -16.2, '#1e120a', 2.4);
      g.fillStyle = '#140a06'; g.beginPath(); g.ellipse(13.4, -9.6, 1.4, 0.9, 0.3, 0, PI * 2); g.fill();
      eye(g, 10.2, -13.8, 1.2, st, { iris: '#2a1406', socket: 'rgba(0,0,0,0.5)', white: '#c8a878' });
      if (jaw > 0.1) { g.fillStyle = '#3a0a08'; g.beginPath(); g.ellipse(11.5, -3.6 + jaw, 2.6, 1 + jaw * 2.4, 0, 0, PI * 2); g.fill(); for (const x of [10, 12.8]) R.poly(g, [[x, -4.2], [x + 0.8, -4.2], [x + 0.4, -2.4]], '#e8dcc0'); }
      else if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(12, -3.6, 1.6, 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(11.4, -2.8, 1.2, 5); }
      else R.line(g, 9.5, -4, 14, -3.6, 'rgba(10,4,2,0.9)', 1);
    },
    sp1: { kind: 'proj', name: 'EQUIPMENT TOSS', proj: { kind: 'equipment' } },
    sp2: { kind: 'leap', name: 'FOOTPRINT STOMP', mod: { fx: 'trip', dmg: 13, word: 'STOMP!' } },
    sp3: { kind: 'proj', name: 'APE CANYON ROCKS', proj: { kind: 'apecanyon' } },
    fatals: [{ id: 'bigfoot_hide', name: 'HIDE AND SEEK' }, { id: 'bigfoot_daze', name: 'BIGFOOT DAZE' }],
  };

  // =====================================================================================
  // CALAMITY JANE: Deadwood, Dakota Territory. Buckskins, a man's hat, bullwhip and six-gun.
  // =====================================================================================
  const CJ_S = '#d8a888', CJ_H = '#6a4a28';
  const calamity = {
    id: 'calamity', name: 'CALAMITY JANE', short: 'CALAMITY', him: 'HER', k: 0.98,
    bio: 'Scorn her and you court calamity.',
    d: dims({ thigh: 27, shin: 26, torso: 34, upper: 19, fore: 18, hipW: 11, shW: 13.5, chest: 13.5, belly: 11, back: 10.5, thighR: 6.8, shR: 5, elbowR: 3.6, wristR: 2.9, fist: 3.6 }),
    col: { torso: BUCK, armU: BUCK, armL: BUCK, cuff: BUCKD, hand: CJ_S, legU: BUCKD, legL: BUCKD, foot: '#2a1a10', neck: CJ_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.15, calf: 0.2,
    stats: { speed: 1.02, power: 1.0, weight: 0.95 },
    torsoDetail(g, d, st, L) {
      fringeLine(g, [-d.back * 0.8, -L * 0.85], [d.chest * 0.9, -L * 0.88], 10, 3, BUCKD);
      // a gun belt slung low, the holster at the hip
      R.line(g, -d.back, -L * 0.02, d.chest, -L * 0.1, LEATHER, 2.6); for (let i = 0; i < 6; i++) R.ball(g, -d.back * 0.6 + i * 3, -L * 0.04 - i * 0.2, 0.9, '#d8b048');
      R.poly(g, [[-d.back * 0.7, -L * 0.04], [-d.back * 0.1, -L * 0.06], [-d.back * 0.3, L * 0.25], [-d.back * 0.8, L * 0.2]], LEATHER);
      R.ball(g, -d.back * 0.45, -L * 0.1, 1.8, '#6a5a48');
    },
    frontHand(g, d, J, st) {
      if (st.move === 'swing' && st.mname === 'SALOON CHAIR') {
        // a bentwood saloon chair, raised over her head and brought down
        held(g, J, 6, g => { g.strokeStyle = '#5a3418'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(4, -2); g.lineTo(30, -2); g.moveTo(8, -2); g.lineTo(10, 16); g.moveTo(26, -2); g.lineTo(28, 16); g.moveTo(4, -2); g.lineTo(0, -20); g.moveTo(14, -2); g.lineTo(12, -18); g.stroke(); g.fillStyle = '#6a4020'; g.fillRect(4, -4, 26, 3.6); });
      } else if (st.move === 'swing') {
        // the bullwhip, lashed out in a long curve
        held(g, J, 6, g => { R.line(g, -2, 0, 8, 0, LEATHER, 2.6); g.strokeStyle = '#3a2410'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(8, 0); g.bezierCurveTo(30, -10, 50, 8, 70, 2); g.stroke(); });
      } else if (st.gun) held(g, J, 8, g => { g.fillStyle = '#3a3a40'; g.fillRect(0, -2, 14, 3); g.fillStyle = '#6a5a48'; g.fillRect(-2, -1, 5, 6); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: CJ_S, chin: 1.2, nose: 0.9, eyeC: '#4a5a40', browC: 'rgba(80,50,25,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 11, 11.5, 0, 0, PI * 2); fillLit(g, CJ_H, -3, -15, 12, 0.18, -0.6); mane(g, CJ_H, -6, -10, 12, 10, 52, 6); },
        front(g) { hat(g, '#3a2a1c', 9, 14, '#1a120a'); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.4, 1.2, 0, 0, PI * 2); g.fill(); return; } R.line(g, 8.8, -4.8, 11.4, -5.4, 'rgba(110,40,30,0.9)', 0.9); },
      });
    },
    sp1: { kind: 'proj', name: 'SIX-GUN', proj: { kind: 'sixgun' } },
    sp2: { kind: 'swing', name: 'SALOON CHAIR', mod: { style: 'chop', dmg: 13, fx: 'knock', word: 'SALOON CHAIR!' } },
    sp3: { kind: 'swing', name: 'BULLWHIP', mod: { style: 'whip', dmg: 9, fx: 'trip', box: [0, 110, 0, 60], word: 'CRACK!' } },
    fatals: [{ id: 'calamity_moriah', name: 'MOUNT MORIAH' }],
  };

  // =====================================================================================
  // DOGMAN: northern Michigan. An upright wolf-dog, black fur, yellow eyes, a bushy tail.
  // =====================================================================================
  const DG = '#1e1c1c', DGL = '#3a3634', DGD = '#0c0a0a';
  const dogman = {
    id: 'dogman', name: 'DOGMAN', short: 'DOGMAN', him: 'HIM', k: 1.14, paws: true, claws: true, skull: 'raccoon', skullK: 1.3,
    bio: "Michigan's goodest boy, gone very, very bad.",
    d: dims({ thigh: 28, shin: 28, torso: 37, neck: 6, upper: 22, fore: 22, hipW: 12, shW: 17, chest: 17, belly: 12, back: 13, thighR: 7.6, kneeR: 5, shR: 6.8, elbowR: 4.8, wristR: 4, fist: 4.8, footL: 15 }),
    col: { torso: DG, armU: DG, armL: DG, hand: DGD, legU: DG, legL: DG, foot: DGD, neck: DG },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, bicep: 0.35, calf: 0.15,
    stats: { speed: 1.1, power: 1.05, weight: 1.05 },
    torsoDetail(g, d, st, L) { g.fillStyle = 'rgba(70,64,60,0.4)'; g.beginPath(); g.ellipse(d.belly * 0.45, -L * 0.6, d.belly * 0.4, L * 0.32, 0, 0, PI * 2); g.fill(); },
    tail(g, d, J, st) {
      const w = Math.sin((st.t || 0) * 3) * 0.15; let p = [J.hip[0] - d.back * 0.8, J.hip[1] - 2];
      for (let i = 0; i < 7; i++) { const a = PI * 0.7 + i * 0.1 + w * i, q = R.add(p, R.dir(a, 6.5 * d.k)); R.seg(g, p, q, (4.6 + Math.sin(i / 6 * PI) * 3.2) * d.k, (4.6 + Math.sin((i + 1) / 6 * PI) * 3.2) * d.k, i >= 5 ? DGD : DG, 'fur', { seed: 470 + i }); p = q; }
    },
    head(g, st) {
      const jaw = Math.max(0, st.jaw || 0);
      R.poly(g, [[-4, -18], [-6, -34], [1, -21]], DGD);
      g.beginPath(); g.moveTo(-8, -3); g.bezierCurveTo(-11, -14, -6, -24, 3, -22); g.quadraticCurveTo(8, -20, 12, -15); g.quadraticCurveTo(18, -13, 23, -11.5);
      g.quadraticCurveTo(24.2, -10, 23, -8.6); g.quadraticCurveTo(16, -6.5, 11, -5.5); g.quadraticCurveTo(4, -1, -2, 1); g.quadraticCurveTo(-6, 1, -8, -3); g.closePath();
      fillLit(g, DG, 4, -12, 14, 0.28, -0.6);
      g.save(); g.clip(); strokes(g, 4, -12, 14, 11, 140, 37, -0.4, 2.6, 0.32, 0.18); g.restore();
      // the jaw drops for howls and bites
      g.save(); g.translate(10, -6); g.rotate(jaw * 0.6);
      g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(4, 2.5, 12, 0.5); g.quadraticCurveTo(11.5, 2.6, 6, 3.6); g.quadraticCurveTo(-2, 4.5, -7, 2); g.closePath(); fillLit(g, DGL, 2, 2, 8);
      g.fillStyle = '#efe8d4'; for (let i = 0; i < 3; i++) R.poly(g, [[3 + i * 2.8, 0.2], [4.3 + i * 2.8, 0.2], [3.7 + i * 2.8, -1.8]], '#efe8d4');
      g.restore();
      if (jaw > 0.1) { g.fillStyle = '#3a0608'; g.beginPath(); g.moveTo(5, -6); g.lineTo(22, -8.8); g.lineTo(18 - jaw * 2, -4 + jaw * 4); g.lineTo(6, -3); g.closePath(); g.fill(); }
      R.poly(g, [[17.5, -8.4], [18.8, -8.6], [18.2, -5.4]], '#f4eedc'); R.poly(g, [[12.5, -7.6], [13.7, -7.8], [13.2, -5.2]], '#f4eedc');
      R.poly(g, [[3, -20], [6, -36], [10, -18]], DG); R.poly(g, [[5, -21], [6.4, -31], [8.4, -19.5]], '#4a2a28');
      fringe(g, 0, -9, 10, 10, PI * 0.35, PI * 1.25, 18, DGD, 3.6, 11);
      R.ball(g, 23, -10.6, 1.9, '#050404');
      eye(g, 9.5, -15, 1.7, st, { animal: 1, iris: '#e8c020', slit: 1, glow: !st.dead, socket: 'rgba(0,0,0,0.5)' });
      if (!st.dead) brow(g, 9.5, -17.6, 5, 0.45, 'rgba(0,0,0,1)', 1.6);
    },
    sp1: { kind: 'proj', name: 'HOWL', proj: { kind: 'howl' } },
    sp2: { kind: 'flurry', name: 'MAULING', mod: { word: 'MAULED!' } },
    sp3: { kind: 'proj', name: 'FETCH', proj: { kind: 'bone' } },
    fatals: [{ id: 'dogman_chew', name: 'CHEW TOY' }],
  };

  // =====================================================================================
  // THE JERSEY DEVIL: the Pine Barrens. A horse's head with goat horns, bat wings, hooves, a forked tail.
  // =====================================================================================
  const JD = '#2c2018', JDL = '#4a382a', JDW = '#3a2a22';
  const jersey = {
    id: 'jersey', name: 'JERSEY DEVIL', short: 'DEVIL', him: 'IT', k: 1.08, wings: true, skull: 'devil', skullK: 1.1,
    bio: "Mother Leeds' 13th child, still screaming about it.",
    d: dims({ thigh: 25, shin: 28, torso: 33, neck: 8, upper: 24, fore: 26, hipW: 11, shW: 15, chest: 15, belly: 11, back: 12, thighR: 7, kneeR: 4.4, ankleR: 2.8, shR: 6, footL: 9, footH: 4.4 }),
    col: { torso: JD, armU: JDW, hand: JDW, legU: JD, legL: JD, foot: '#0c0808', neck: JD },
    mat: { torso: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, calf: 0.1,
    stats: { speed: 1.08, power: 1.0, weight: 0.95 },
    // leathery bat wings in place of arms: fingers fanned from the wrist with membrane between
    wing(g, A, dark, d, st) {
      const c = dark ? sh(JDW, -0.3) : JDW, a = A.a2, w = A.wr, k = d.k;
      const tips = [-0.9, -0.35, 0.25, 0.85].map((o, i) => R.add(w, R.dir(a + o, (30 - i * 3) * k)));
      g.beginPath(); g.moveTo(...A.s0); g.lineTo(...A.el); g.lineTo(...w);
      for (let i = 0; i < tips.length; i++) { g.lineTo(...tips[i]); if (i < tips.length - 1) g.quadraticCurveTo(...R.lerp2(R.lerp2(tips[i], tips[i + 1], 0.5), w, 0.35), ...tips[i + 1]); }
      g.quadraticCurveTo(...R.lerp2(A.el, A.s0, 0.5), A.s0[0] - 2 * k, A.s0[1] + 6 * k); g.closePath();
      g.fillStyle = dark ? 'rgba(40,24,20,0.92)' : 'rgba(70,44,36,0.9)'; g.fill();
      R.line(g, A.s0[0], A.s0[1], A.el[0], A.el[1], c, 3.4 * k); R.line(g, A.el[0], A.el[1], w[0], w[1], c, 2.6 * k);
      for (const t of tips) R.line(g, w[0], w[1], t[0], t[1], c, 1.2 * k);
      R.poly(g, [[w[0], w[1]], [w[0] + 2 * k, w[1] - 5 * k], [w[0] + 3 * k, w[1] + 1]], '#d8ccb0');
    },
    tail(g, d, J, st) {
      const w = Math.sin((st.t || 0) * 4) * 0.25; let p = [J.hip[0] - d.back * 0.8, J.hip[1] - 2];
      for (let i = 0; i < 9; i++) { const a = PI * 0.55 + i * 0.12 + w * Math.sin(i), q = R.add(p, R.dir(a, 5 * d.k)); R.seg(g, p, q, 2.2 * d.k * (1 - i / 12), 2 * d.k * (1 - i / 12), JD, 'skin', {}); p = q; }
      R.poly(g, [p, R.add(p, [-6 * d.k, -3 * d.k]), R.add(p, [-2 * d.k, 1 * d.k]), R.add(p, [-5 * d.k, 4 * d.k])], '#1a0c08');
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      // goat horns curling back
      g.strokeStyle = '#6a5a40'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(-8, -38, -16, -30); g.stroke(); g.strokeStyle = '#3a3020'; g.lineWidth = 1; g.stroke();
      // the long horse head
      g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-9, -14, -5, -26, 3, -25); g.quadraticCurveTo(9, -23, 14, -17); g.quadraticCurveTo(22, -13, 26, -8); g.quadraticCurveTo(27.5, -4, 25, -2); g.quadraticCurveTo(14, 1, 4, 2); g.quadraticCurveTo(-3, 2, -6, -2); g.closePath();
      fillLit(g, JD, 6, -12, 16, 0.22, -0.6); g.save(); g.clip(); strokes(g, 6, -12, 16, 12, 100, 15, -0.3, 2.4, 0.3, 0.12); g.restore();
      R.poly(g, [[0, -22], [-3, -32], [5, -23]], JD);
      g.fillStyle = '#0c0606'; g.beginPath(); g.ellipse(24.5, -7.5, 1.4, 0.9, 0.4, 0, PI * 2); g.fill();
      if (jaw > 0.1) { g.fillStyle = '#3a0608'; g.beginPath(); g.moveTo(12, -3); g.lineTo(26, -3); g.lineTo(22, -3 + jaw * 6); g.lineTo(12, -1); g.closePath(); g.fill(); for (let i = 0; i < 4; i++) R.poly(g, [[14 + i * 3, -3], [15 + i * 3, -3], [14.5 + i * 3, -1.4]], '#e8dcc0'); }
      else R.line(g, 12, -2.2, 25, -2.8, '#0a0404', 0.9);
      // mane down the back of the neck
      g.fillStyle = '#100a08'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-6 - i * 0.4, -20 + i * 3.6, 2.6, 3.4, 0.5, 0, PI * 2); g.fill(); }
      eye(g, 7, -16, 1.6, st, { animal: 1, iris: '#d81818', glow: !st.dead, socket: 'rgba(0,0,0,0.5)' });
      if (!st.dead) brow(g, 7, -18.4, 5, 0.4, 'rgba(0,0,0,1)', 1.4);
    },
    sp1: { kind: 'proj', name: 'LEEDS SCREECH', proj: { kind: 'howl' } },
    sp2: { kind: 'leap', name: 'ROOFTOP HOOFPRINTS', mod: { dmg: 13, word: 'HOOFPRINTS!' } },
    sp3: { kind: 'slide', name: 'TAIL THRASH', mod: { dmg: 10, word: 'TAIL THRASH!' } },
    fatals: [{ id: 'jersey_13', name: 'THIRTEENTH CHILD' }, { id: 'jersey_chimney', name: 'UP THE CHIMNEY' }],
  };

  // =====================================================================================
  // JOHN HENRY: the steel-driving man of the railroad tunnels. Work shirt, suspenders, a ten-pound hammer.
  // =====================================================================================
  const JH_S = '#6a4430', JH_SH = '#c8b89a';
  const henry = {
    id: 'henry', name: 'JOHN HENRY', short: 'JOHN HENRY', him: 'HIM', k: 1.1, throw: 'shoulder',
    bio: 'Nothing beats him but the bosses.',
    d: dims({ shW: 18, chest: 18, belly: 12, back: 12.5, upper: 21, fore: 20, thighR: 7.8, shR: 7, elbowR: 4.8, wristR: 3.8, fist: 4.6 }),
    col: { torso: JH_SH, armU: JH_S, armL: JH_S, hand: JH_S, legU: '#3a3a44', legL: '#3a3a44', foot: '#2a1a10', neck: JH_S },
    mat: { torso: 'cloth', armU: 'skin', armL: 'skin', legU: 'denim', legL: 'denim' }, bicep: 0.5, calf: 0.3,
    stats: { speed: 0.98, power: 1.14, weight: 1.12 },
    torsoDetail(g, d, st, L) {
      // a work shirt with the sleeves torn off, open at the throat, suspenders over the shoulders
      R.poly(g, [[d.chest * 0.45, -L * 1.02], [d.chest * 0.9, -L * 1.0], [d.chest * 0.65, -L * 0.75]], JH_S);
      R.line(g, d.chest * 0.6, -L * 1.0, d.chest * 0.55, -L * 0.05, '#5a2a18', 2.2); R.line(g, -d.back * 0.3, -L * 1.0, -d.back * 0.2, -L * 0.05, '#5a2a18', 2.2);
      g.fillStyle = 'rgba(90,70,40,0.35)'; g.beginPath(); g.ellipse(d.chest * 0.2, -L * 0.5, d.chest * 0.5, L * 0.18, 0, 0, PI * 2); g.fill();
      belt(g, { shx: d.chest, hipY: -L * 0.05 }, '#3a2410', '#8a8a90');
    },
    frontHand(g, d, J, st) {
      // the hammer, always in hand: a long hickory handle, a squared steel head
      held(g, J, 30, (g, L) => { R.line(g, -6, 0, L, 0, '#5a3a1a', 3.2); R.line(g, -6, -0.8, L, -0.8, 'rgba(255,220,170,0.3)', 0.8); g.fillStyle = '#4a4e56'; g.fillRect(L - 3, -8, 9, 16); g.fillStyle = '#8a8e98'; g.fillRect(L - 3, -8, 9, 3); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: JH_S, chin: 2.6, nose: 1.4, eyeC: '#1a0e08', browC: 'rgba(10,5,2,0.95)',
        back(g) { g.beginPath(); g.ellipse(-2, -18, 10.4, 9.4, 0, 0, PI * 2); fillLit(g, '#140c08', -2, -18, 10, 0.1, -0.6); R.srand(9); g.fillStyle = '#241812'; for (let i = 0; i < 40; i++) g.fillRect(-11 + R.rr() * 18, -27 + R.rr() * 12, 1, 1); },
        front(g) { g.fillStyle = 'rgba(255,240,220,0.18)'; g.fillRect(4, -18, 4, 1.2); g.fillStyle = 'rgba(255,255,255,0.3)'; for (const [x, y] of [[2, -20], [7, -9], [-1, -6]]) g.fillRect(x, y, 0.8, 1.6); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.8, 1.2, 5); return; } R.line(g, 8.8, -4.6, 11.6, -4.8, 'rgba(40,10,8,0.95)', 1.1); },
      });
    },
    sp1: { kind: 'swing', name: 'TEN-POUND HAMMER', mod: { style: 'chop', dmg: 14, fx: 'launch', vy: -760, vx: 170, spin: 1, box: [0, 60, 46, 130], word: 'TEN POUNDS!' } },
    sp2: { kind: 'flurry', name: 'STEEL DRIVER', mod: { word: 'STEEL DRIVER!' } },
    sp3: { kind: 'proj', name: 'ROCK BURST', proj: { kind: 'rockburst' } },
    fatals: [{ id: 'henry_blast', name: 'BLASTING CHARGE' }, { id: 'henry_ring', name: 'HAMMER RING' }],
  };

  // =====================================================================================
  // MOTHMAN: Point Pleasant, West Virginia. Gray, ten-foot wingspan, glowing red eyes set right into the shoulders.
  // =====================================================================================
  const MM = '#4a4640', MML = '#6e6860', MMD = '#24221e';
  const mothman = {
    id: 'mothman', name: 'MOTHMAN', short: 'MOTHMAN', him: 'HIM', k: 1.14, wings: true, skull: 'human',
    bio: 'Shows up right before a disaster. Today the disaster is you.',
    d: dims({ thigh: 30, shin: 30, torso: 36, neck: 1, upper: 26, fore: 28, hipW: 10, shW: 16, chest: 14, belly: 10, back: 11, thighR: 6, kneeR: 4, ankleR: 2.8, shR: 6, footL: 12 }),
    col: { torso: MM, armU: MM, hand: MMD, legU: MMD, legL: MMD, foot: '#141210', neck: MM },
    mat: { torso: 'fur', legU: 'fur', legL: 'skin', neck: 'fur' }, calf: 0.05,
    stats: { speed: 1.06, power: 1.0, weight: 0.95 },
    // great moth wings: a dusty gray sail from shoulder to wrist and far past it, with eyespots
    wing(g, A, dark, d, st) {
      // the wing hangs from the shoulder whatever the arm is doing: the leading edge runs out along the arm to a long tip,
      // and the sail drops in a broad lobe to below the hip
      const k = d.k, s0 = A.s0, a = Math.atan2(A.wr[1] - s0[1], A.wr[0] - s0[0]), reach = Math.hypot(A.wr[0] - s0[0], A.wr[1] - s0[1]);
      const tip = R.add(s0, R.dir(a, Math.max(reach, 30 * k) + 22 * k)), mid = R.add(s0, R.dir(a + 0.9, 40 * k)), low = R.add(s0, R.dir(a + 1.6, 34 * k));
      g.beginPath(); g.moveTo(s0[0], s0[1] - 3 * k); g.quadraticCurveTo(...R.add(R.lerp2(s0, tip, 0.5), R.dir(a - PI / 2, 8 * k)), ...tip);
      g.quadraticCurveTo(...R.add(mid, R.dir(a + 0.4, 10 * k)), ...mid); g.quadraticCurveTo(...R.add(low, R.dir(a + 0.9, 8 * k)), ...low); g.lineTo(s0[0], s0[1] + 6 * k); g.closePath();
      const c = dark ? sh(MM, -0.3) : MM; g.fillStyle = lit(g, mid[0], mid[1], 34 * k, c, 0.15, -0.5); g.fill();
      g.save(); g.clip(); R.srand(dark ? 3 : 4);
      for (let i = 0; i < 40; i++) { g.fillStyle = R.rr() < 0.5 ? 'rgba(20,18,14,0.3)' : 'rgba(200,190,170,0.12)'; g.fillRect(mid[0] + (R.rr() - 0.5) * 60 * k, mid[1] + (R.rr() - 0.5) * 60 * k, 2, 1); }
      const es = R.lerp2(s0, mid, 0.62); R.ball(g, es[0], es[1], 4 * k, '#1a1612'); R.ball(g, es[0], es[1], 2.2 * k, dark ? '#4a1410' : '#8a2a1c');
      g.restore();
      R.line(g, s0[0], s0[1], tip[0], tip[1], MMD, 1.8 * k);
      for (const p of [mid, low]) R.line(g, s0[0], s0[1], p[0], p[1], 'rgba(20,18,14,0.5)', 0.9 * k);
    },
    head(g, st) {
      // hardly any head at all: a hunched dome sunk into the shoulders, with the two huge red eyes
      g.beginPath(); g.ellipse(2, -8, 11, 9, 0.1, 0, PI * 2); fillLit(g, MM, 3, -10, 12, 0.2, -0.65);
      g.save(); g.clip(); strokes(g, 2, -8, 11, 9, 80, 21, 1.4, 2.4, 0.3, 0.12); g.restore();
      if (st.dead) { g.fillStyle = '#3a1010'; g.beginPath(); g.ellipse(8.5, -10, 3.4, 2.4, 0, 0, PI * 2); g.fill(); return; }
      const fl = st.hurt ? 0.4 : 1;
      for (const [x, r] of [[5, 2.6], [10, 3.4]]) { g.fillStyle = `rgba(255,30,20,${0.35 * fl})`; g.beginPath(); g.arc(x, -10, r * 2.4, 0, PI * 2); g.fill(); g.fillStyle = '#ff2a1a'; g.beginPath(); g.ellipse(x, -10, r, r * 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffd0b0'; g.fillRect(x - 0.6, -11, 1.2, 1); }
    },
    sp1: { kind: 'proj', name: 'RED EYES', proj: { kind: 'redeyes' } },
    sp2: { kind: 'leap', name: 'GRAVEYARD PERCH', mod: { dmg: 13, vy: -520, word: 'FROM THE TREES!' } },
    sp3: { kind: 'proj', name: 'WINGBEAT GALE', proj: { kind: 'gust' } },
    fatals: [{ id: 'mothman_cocoon', name: 'COCOON' }, { id: 'mothman_prophecy', name: 'PROPHECY' }],
  };

  // =====================================================================================
  // PECOS BILL: the Pecos River country of Texas. Raised by coyotes. Ten-gallon hat, chaps, a live rattler.
  // =====================================================================================
  const PB_S = '#d49a74', PB_V = '#5a2a1a';
  const pecos = {
    id: 'pecos', name: 'PECOS BILL', short: 'PECOS BILL', him: 'HIM', k: 1.08, throw: 'spin',
    bio: 'Raised by coyotes, rides tornadoes, still thinks he is a coyote.',
    d: dims({ shW: 16, chest: 16, belly: 11.5, back: 11.5, thighR: 7.4 }),
    col: { torso: '#c8a070', armU: '#c8a070', armL: '#c8a070', cuff: '#b08a5a', hand: PB_S, legU: '#6a4422', legL: '#6a4422', foot: '#3a2010', neck: PB_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.3, calf: 0.25,
    stats: { speed: 1.04, power: 1.04, weight: 1.02 },
    torsoDetail(g, d, st, L) {
      // a cowhide vest over the shirt, a red bandana at the throat
      R.poly(g, [[-d.back, -L * 1.0], [d.chest * 0.35, -L * 1.0], [d.chest * 0.5, -L * 0.1], [-d.back, -L * 0.1]], PB_V);
      g.fillStyle = 'rgba(240,230,215,0.8)'; for (const [x, y, r] of [[-d.back * 0.4, -L * 0.7, 3], [d.chest * 0.1, -L * 0.4, 2.4], [-d.back * 0.6, -L * 0.3, 2]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.4, 0, PI * 2); g.fill(); }
      R.poly(g, [[d.chest * 0.2, -L * 1.04], [d.chest * 0.95, -L * 1.0], [d.chest * 0.7, -L * 0.84]], '#b81c1c');
      belt(g, { shx: d.chest, hipY: -L * 0.05 }, '#3a2410', '#c8ccd4');
    },
    frontHand(g, d, J, st) {
      if (st.move === 'swing') {
        // a live rattlesnake for a whip
        held(g, J, 6, g => { g.strokeStyle = '#8a7040'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(20, -12, 40, 10, 62, 0); g.stroke(); g.strokeStyle = '#4a3a1a'; g.setLineDash([2, 3]); g.lineWidth = 1.2; g.stroke(); g.setLineDash([]); R.ball(g, 63, 0, 2.6, '#7a6030'); R.poly(g, [[64, -1], [69, 1], [64, 2]], '#e0d0b0'); });
      } else if (st.move === 'blow') {
        // the branding iron, glowing
        held(g, J, 26, (g, L) => { R.line(g, -4, 0, L, 0, '#3a3a40', 1.8); g.strokeStyle = '#ff6a1a'; g.lineWidth = 2; g.strokeRect(L, -4, 6, 8); g.fillStyle = 'rgba(255,140,40,0.4)'; g.beginPath(); g.arc(L + 3, 0, 7, 0, PI * 2); g.fill(); });
      } else if (st.move === 'cgrab') {
        held(g, J, 4, g => { g.strokeStyle = '#d8c090'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(14, 0, 10, 6, 0, 0, PI * 2); g.stroke(); });
      }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: PB_S, chin: 2.2, nose: 1.6, eyeC: '#3a5a7a', browC: 'rgba(110,70,30,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 10.5, 10, 0, 0, PI * 2); fillLit(g, '#8a5a2a', -3, -16, 11, 0.2, -0.6); },
        front(g) { hat(g, '#d8c8a0', 13, 16, '#5a3a1a'); },
        beard(g) { g.fillStyle = '#8a5a2a'; g.beginPath(); g.moveTo(8, -6.4); g.quadraticCurveTo(10.5, -7.6, 13, -6.4); g.quadraticCurveTo(11, -5.2, 8, -6.4); g.fill(); R.srand(6); g.fillStyle = 'rgba(90,50,20,0.45)'; for (let i = 0; i < 30; i++) g.fillRect(3 + R.rr() * 8, -6 + R.rr() * 6, 0.7, 0.7); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); return; } R.line(g, 8.6, -4.6, 11.4, -5.4, 'rgba(90,30,25,0.9)', 0.9); },
      });
    },
    sp1: { kind: 'cgrab', name: 'LASSO', mod: { hold: 'pull', range: 170, dmg: 9, word: 'ROPED!' } },
    sp2: { kind: 'blow', name: 'BRANDING IRON', mod: { dmg: 10, fire: true, fx: 'knock', word: 'BRANDED!' } },
    sp3: { kind: 'swing', name: 'RATTLESNAKE WHIP', mod: { style: 'whip', dmg: 11, fx: 'stun', box: [0, 110, 30, 100], word: 'RATTLER!' } },
    fatals: [{ id: 'pecos_twister', name: 'TWISTER' }, { id: 'pecos_coyote', name: 'COYOTE SUPPER' }],
  };

  // ---------- front views for the victory poses ----------
  const FRONT = {
    annie: { detail: (g, d, G) => { for (let i = 0; i < 4; i++) R.ball(g, -4 + i * 2.6, G.sY + 8 + (i % 2), 1.4, i % 2 ? '#d8b048' : '#c8ccd4'); belt(g, G, LEATHER, '#d8b048'); },
      head(g, st) { humanFront(g, st, { skin: AN_S, w: 7.8, chin: 0.6, eyeC: '#5a4030', back(g) { g.fillStyle = AN_H; g.beginPath(); g.ellipse(0, -16, 11, 13, 0, 0, PI * 2); g.fill(); g.fillRect(-11, -16, 22, 16); }, front(g) { hatF(g, '#c8a870', 8, 15, '#4a2e18'); } }); } },
    bigfoot: {},
    calamity: { detail: (g, d, G) => { belt(g, G, LEATHER, '#d8b048'); },
      head(g, st) { humanFront(g, st, { skin: CJ_S, w: 8, chin: 1.2, eyeC: '#4a5a40', back(g) { g.fillStyle = CJ_H; g.beginPath(); g.ellipse(0, -16, 10.5, 12, 0, 0, PI * 2); g.fill(); }, front(g) { hatF(g, '#3a2a1c', 9, 15, '#1a120a'); } }); } },
    dogman: { behind: (g, d, G, st) => frontTail(g, d, G, st, [DG, DGD], 8, 7, 5, true) },
    jersey: { wing(g, d, A, st) { const k = d.k; g.fillStyle = 'rgba(60,38,30,0.92)'; g.beginPath(); g.moveTo(A.s0[0], A.s0[1]); g.lineTo(A.wr[0] + A.sd * 26 * k, A.wr[1] - 30 * k); g.lineTo(A.wr[0] + A.sd * 30 * k, A.wr[1]); g.lineTo(A.wr[0] + A.sd * 20 * k, A.wr[1] + 18 * k); g.closePath(); g.fill(); R.line(g, A.s0[0], A.s0[1], A.wr[0], A.wr[1], JDW, 3 * k); } },
    henry: { detail: (g, d, G) => { R.line(g, -G.shx * 0.5, G.sY, -G.shx * 0.4, G.hipY, '#5a2a18', 2.4); R.line(g, G.shx * 0.5, G.sY, G.shx * 0.4, G.hipY, '#5a2a18', 2.4); vNeck(g, G, JH_S, 0.25); },
      head(g, st) { humanFront(g, st, { skin: JH_S, w: 8.8, chin: 2, eyeC: '#1a0e08', browC: 'rgba(10,5,2,0.95)', back(g) { g.fillStyle = '#140c08'; g.beginPath(); g.ellipse(0, -20, 9.6, 8, 0, 0, PI * 2); g.fill(); } }); } },
    mothman: { wing(g, d, A, st) { const k = d.k; g.fillStyle = '#4a4640'; g.beginPath(); g.moveTo(A.s0[0], A.s0[1] - 4 * k); g.quadraticCurveTo(A.wr[0] + A.sd * 30 * k, A.wr[1] - 50 * k, A.wr[0] + A.sd * 44 * k, A.wr[1] - 20 * k); g.quadraticCurveTo(A.wr[0] + A.sd * 30 * k, A.wr[1] + 20 * k, A.s0[0], A.s0[1] + 20 * k); g.closePath(); g.fill(); R.ball(g, A.wr[0] + A.sd * 20 * k, A.wr[1] - 10 * k, 4 * k, '#8a2a1c'); }, neck: -8 },
    pecos: { detail: (g, d, G) => { for (const sd of [-1, 1]) R.poly(g, [[sd * G.shx, G.sY], [sd * G.shx * 0.35, G.sY], [sd * G.shx * 0.4, G.hipY], [sd * G.shx * 0.9, G.hipY]], PB_V); R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 7]], '#b81c1c'); belt(g, G, '#3a2410', '#c8ccd4'); },
      head(g, st) { humanFront(g, st, { skin: PB_S, w: 8.6, chin: 2, eyeC: '#3a5a7a', back(g) { g.fillStyle = '#8a5a2a'; g.beginPath(); g.ellipse(0, -18, 10, 9, 0, 0, PI * 2); g.fill(); }, front(g) { g.fillStyle = '#8a5a2a'; g.beginPath(); g.moveTo(-3.6, -5.8); g.quadraticCurveTo(0, -7.4, 3.6, -5.8); g.quadraticCurveTo(0, -5, -3.6, -5.8); g.fill(); hatF(g, '#d8c8a0', 13, 18, '#5a3a1a'); } }); } },
  };
  const PORTRAIT = { bigfoot: [0.4, 0.95, 0.9], mothman: [0.45, 1.0, 0.95], jersey: [0.4, 0.95, 0.95], dogman: [0.4, 0.95, 0.95] };

  const FIGHTERS = [annie, bigfoot, calamity, dogman, jersey, henry, mothman, pecos];
  return KIT.roster(FIGHTERS, [], { front: FRONT, portrait: PORTRAIT });
})();
