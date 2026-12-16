// Legendary Kombat: the roster (bodies, fur and outfits, heads, moves, stats)
// Phase 1: eight fighters that work on the engine as it is. Listed alphabetically for the select screen.
'use strict';
const ROSTER = (() => {
  const { R, PI, sh, dims, lit, fillLit, strokes, fringe, eye, brow, humanHead, humanFront, eyesF, vNeck, belt, frontTail } = KIT;

  const { held, aim, club, trailMothWing, wingRest, backBatWings, frontBatWings, hat, hatF, fringeLine, mane, apeHead, BUCK, BUCKD, LEATHER } = LK;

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
      // the rifle comes out only to shoot (her shooting specials, or a fatality that sets st.gun), held level and aimed
      const rifle = g => { R.line(g, -16, 3, -2, 1, '#5a3418', 4.4); R.line(g, -2, 0, 34, 0, '#2a2a30', 2); R.line(g, -2, -0.6, 34, -0.6, 'rgba(255,255,255,0.3)', 0.5); };
      if (st.move === 'proj') aim(g, J, rifle);
      // in Mirror Shot it rests on her shoulder with the barrel pointing straight back at the foe behind her
      else if (st.gun) { const sh = J.sh; g.save(); g.translate(sh[0] + 2, sh[1] - 3); g.rotate(PI + 0.08); rifle(g); g.restore(); }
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
    sp3: { kind: 'proj', name: 'CLAY PIGEONS', proj: { kind: 'pigeons' }, motion: ['D', 'F'], btn: 'P', label: 'DOWN, FORWARD + PUNCH' },
    fatals: [{ id: 'annie_mirror', name: 'MIRROR SHOT' }],
  };

  // =====================================================================================
  // BIGFOOT: Bluff Creek, California. Eight feet of auburn fur, cone head, long arms, huge feet.
  // =====================================================================================
  const BF = '#6e3c1e', BFD = '#3e200e', BFS = '#3a261c';
  const bigfoot = {
    id: 'bigfoot', name: 'BIGFOOT', short: 'BIGFOOT', him: 'IT', k: 1.24, skull: 'human', skullK: 1.15,
    bio: 'Eight feet of shy, and sick of your blurry photos.',
    d: dims({ thigh: 27, shin: 25, torso: 38, neck: 3, upper: 24, fore: 24, hipW: 15, shW: 19, chest: 19, belly: 16, back: 16, thighR: 9, kneeR: 6.2, ankleR: 5, shR: 8, elbowR: 6, wristR: 5, fist: 5.6, footL: 19, footH: 5 }),
    col: { torso: BF, armU: BF, armL: BF, hand: BFS, legU: BF, legL: BF, foot: BFS, neck: BF },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, bicep: 0.35, calf: 0.3,
    stats: { speed: 0.92, power: 1.12, weight: 1.25 },
    torsoDetail(g, d, st, L) { g.fillStyle = 'rgba(30,14,6,0.35)'; g.beginPath(); g.ellipse(d.belly * 0.4, -L * 0.5, d.belly * 0.45, L * 0.35, 0, 0, PI * 2); g.fill(); strokes(g, 0, -L * 0.5, d.belly, L * 0.5, 90, 12, 1.5, 3.5, 0.3, 0.15); },
    head(g, st) { apeHead(g, st, { fur: BF, dark: BFD, face: BFS }); },
    sp1: { kind: 'proj', name: 'EQUIPMENT TOSS', proj: { kind: 'equipment' } },
    sp2: { kind: 'leap', name: 'FOOTPRINT STOMP', mod: { fx: 'trip', dmg: 13, word: 'STOMP!' } },
    sp3: { kind: 'proj', name: 'APE CANYON ROCKS', proj: { kind: 'apecanyon' } },
    fatals: [{ id: 'bigfoot_hide', name: 'HIDE AND SEEK' }, { id: 'bigfoot_daze', name: 'BIGFOOT DAZE' }, { id: 'bigfoot_dozer', name: 'BULLDOZER' }],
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
    // her own poses for three moves: the six-gun fired from the hip, the chair raised two-handed over her head and brought
    // down, the bullwhip cocked up over her shoulder and snapped forward overarm
    poseMod(p, f, state) {
      const m = f.move; if (state !== 'attack' || !m) return p;
      const T = m.t || [0.2, 0.1, 0.3], mt = f.mt, hit = T[0] + T[1];
      if (m.spawn && f.curSp && f.curSp.name === 'SIX-GUN') return Object.assign({}, p, { aF: [0.95, 0.55], lean: 0.05 });
      if (m.name === 'SALOON CHAIR') return Object.assign({}, p, mt < T[0] ? { aF: [3.25, 0.6], aB: [3.05, 0.7], lean: -0.2 } : mt < hit + 0.22 ? { aF: [1.35, 0.25], aB: [1.2, 0.35], lean: 0.5 } : {});
      if (m.name === 'BULLWHIP') return Object.assign({}, p, mt < T[0] ? { aF: [3.45, 1.3], lean: -0.2 } : mt < hit + 0.22 ? { aF: [1.5, 0.05], lean: 0.35 } : {});
      return p;
    },
    frontHand(g, d, J, st) {
      const T = st.mts || [0.2, 0.1, 0.3], mt = st.mt || 0;
      if (st.move === 'swing' && st.mname === 'SALOON CHAIR') {
        if (st.hitDone) return;   // it shattered on the hit
        // a big bentwood saloon chair gripped in both hands by its legs
        const a = J.AF.wr, b = J.AB.wr, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, an = Math.atan2(a[1] - J.sh[1], a[0] - J.sh[0]);
        g.save(); g.translate(mx, my); g.rotate(an); g.strokeStyle = '#6a3a18'; g.lineWidth = 3.2; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 6); g.moveTo(0, -5); g.lineTo(22, -7); g.moveTo(0, 5); g.lineTo(22, 7);   // legs in her hands
        g.moveTo(22, -9); g.lineTo(22, 9); g.stroke();   // the seat
        g.lineWidth = 2.4; g.beginPath(); g.moveTo(22, -9); g.lineTo(42, -11); g.moveTo(22, 9); g.lineTo(42, 4); g.moveTo(42, -11); g.quadraticCurveTo(48, -3, 42, 4); g.stroke();   // the bentwood back
        g.lineWidth = 1.4; g.beginPath(); g.moveTo(30, -10); g.lineTo(31, 6); g.moveTo(36, -10); g.lineTo(37, 5); g.stroke(); g.restore();
      } else if (st.move === 'swing') {
        // the bullwhip: trailing behind her over her shoulder on the wind-up, then uncoiling forward and cracking at the tip
        const w = J.AF.wr, hit = T[0] + T[1];
        R.line(g, w[0] - 4, w[1], w[0] + 6, w[1], LEATHER, 3);
        g.strokeStyle = '#3a2410'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(w[0] + 4, w[1]);
        if (mt < T[0]) { const u = mt / T[0]; g.bezierCurveTo(w[0] - 20, w[1] - 20 * u, w[0] - 50, w[1] + 10, w[0] - 70 + 20 * u, w[1] + 30); g.stroke(); }
        else { const u = Math.min(1, (mt - T[0]) / Math.max(0.05, T[1] + 0.08)), L = 30 + 80 * u, sag = (1 - u) * 34;
          g.bezierCurveTo(w[0] + L * 0.3, w[1] - sag - 10, w[0] + L * 0.7, w[1] + sag, w[0] + L, w[1] + 4); g.stroke();
          if (u > 0.85 && mt < hit + 0.12) { g.fillStyle = 'rgba(255,240,180,0.9)'; for (let i = 0; i < 6; i++) { const a2 = i * PI / 3; g.fillRect(w[0] + L + Math.cos(a2) * 5, w[1] + 4 + Math.sin(a2) * 5, 2, 2); } } }
      } else if (st.gun || st.move === 'proj') aim(g, J, g => {
        // a Colt revolver at the hip: barrel, cylinder, hammer and a walnut grip, big enough to read
        g.fillStyle = '#3a3a42'; g.fillRect(2, -2.4, 18, 3.4); g.fillStyle = '#5a5a64'; g.fillRect(2, -2.4, 18, 1);
        g.fillStyle = '#2a2a30'; g.fillRect(-2, -3.6, 7, 6); g.fillStyle = '#4a4a52'; for (let i = 0; i < 3; i++) g.fillRect(-1 + i * 2.2, -3.2, 1.2, 5);
        g.fillStyle = '#2a2a30'; g.fillRect(-4, -5.4, 3, 2.4);
        g.fillStyle = '#6a4024'; g.beginPath(); g.moveTo(-3, 1.6); g.lineTo(2, 1.6); g.lineTo(-1, 9); g.lineTo(-6, 8); g.closePath(); g.fill();
      });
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
    sp2: { kind: 'swing', name: 'SALOON CHAIR', mod: { style: 'chop', t: [0.3, 0.1, 0.34], dmg: 13, fx: 'knock', word: 'SALOON CHAIR!', sfx: 'whoosh', onHit: (f, o, x, y) => LK.chairBreak(x, y) } },
    sp3: { kind: 'swing', name: 'BULLWHIP', mod: { style: 'whip', t: [0.28, 0.1, 0.3], dmg: 9, fx: 'trip', box: [0, 120, 0, 110], word: 'CRACK!' } },
    fatals: [{ id: 'calamity_moriah', name: 'MOUNT MORIAH' }, { id: 'calamity_oxen', name: 'BULLWHACKER' }, { id: 'calamity_window', name: 'SALOON WINDOW' }],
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
    // Mauling mixes level, chest-high swipes in with the overhead rakes
    poseMod(p, f, state) {
      if (state !== 'attack' || !f.move || f.move.name !== 'MAULING' || f.mt < 0.08) return p;
      const k = Math.floor(f.mt / 0.045) % 6;
      if (k === 2) return RIG.P({ hy: 8, lean: 0.4, head: 0.3, jaw: 0.6, aF: [1.75, 0.12], aB: [0.7, 1.5], fF: [18, 0], fB: [-14, 0] });
      if (k === 3) return RIG.P({ hy: 8, lean: 0.45, head: 0.3, jaw: 0.6, aF: [0.9, 0.4], aB: [1.75, 0.12], fF: [18, 0], fB: [-14, 0] });
      if (k === 5) return RIG.P({ hy: 10, lean: 0.5, head: 0.35, jaw: 0.8, aF: [1.5, 0.2], aB: [1.6, 0.15], fF: [20, 0], fB: [-14, 0] });
      return p;
    },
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
    sp1: { kind: 'proj', name: 'HOWL', proj: { kind: 'howlwave' } },
    sp2: { kind: 'flurry', name: 'MAULING', mod: { word: 'MAULED!' } },
    sp3: { kind: 'proj', name: 'FETCH', proj: { kind: 'bone' } },
    fatals: [{ id: 'dogman_chew', name: 'CHEW TOY' }],
  };

  // =====================================================================================
  // THE JERSEY DEVIL: the Pine Barrens. A horse's head with goat horns, bat wings, hooves, a forked tail.
  // =====================================================================================
  const JD = '#2c2018', JDL = '#4a382a', JDW = '#3a2a22';
  const jersey = {
    id: 'jersey', name: 'JERSEY DEVIL', short: 'DEVIL', him: 'IT', k: 1.08, claws: true, skull: 'devil', skullK: 1.1,
    bio: "Mother Leeds' 13th child, still screaming about it.",
    d: dims({ thigh: 25, shin: 28, torso: 33, neck: 8, upper: 13, fore: 12, hipW: 11, shW: 15, chest: 15, belly: 11, back: 12, thighR: 7, kneeR: 4.4, ankleR: 2.8, shR: 6, footL: 9, footH: 4.4 }),
    col: { torso: JD, armU: JD, armL: JD, hand: JDW, legU: JD, legL: JD, foot: '#0c0808', neck: JD },
    mat: { torso: 'fur', armU: 'fur', armL: 'fur', legU: 'fur', legL: 'fur', neck: 'fur' }, calf: 0.1,
    stats: { speed: 1.08, power: 1.0, weight: 0.95 },
    // small clawed arms, "small and rarely used" in the 1909 accounts; the bat wings grow from the back, folded tight while
    // it fights and spread in the air, in flying moves and in the win (engine 1.22 backWings)
    backWings: backBatWings(JDW, 'rgba(70,44,36,0.92)'),
    // Tail Thrash: the forked tail whips up over its back and lashes down in front
    tail(g, d, J, st) {
      const u = LK.lash(st, 'TAIL THRASH'), w = u == null ? Math.sin((st.t || 0) * 4) * 0.25 : 0; let p = [J.hip[0] - d.back * 0.8, J.hip[1] - 2];
      for (let i = 0; i < 9; i++) { const a = u == null ? PI * 0.55 + i * 0.12 + w * Math.sin(i) : PI * 0.55 + LK.lashAngle(u, i), q = R.add(p, R.dir(a, (u == null ? 5 : 6.6) * d.k)); R.seg(g, p, q, 2.2 * d.k * (1 - i / 12), 2 * d.k * (1 - i / 12), JD, 'skin', {}); p = q; }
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
    sp1: { kind: 'proj', name: 'LEEDS SCREECH', proj: { kind: 'screech' } },
    sp2: { kind: 'leap', name: 'ROOFTOP HOOFPRINTS', mod: { dmg: 13, word: 'HOOFPRINTS!' } },
    sp3: { kind: 'swing', name: 'TAIL THRASH', mod: { style: 'whip', t: [0.28, 0.1, 0.3], dmg: 10, fx: 'knock', box: [10, 100, 0, 90], word: 'TAIL THRASH!', sfx: 'whoosh' } },
    fatals: [{ id: 'jersey_13', name: 'THIRTEENTH CHILD' }, { id: 'jersey_chimney', name: 'UP THE CHIMNEY' }],
  };

  // =====================================================================================
  // JOHN HENRY: the steel-driving man of the railroad tunnels. Work shirt, suspenders, a ten-pound hammer.
  // =====================================================================================
  const JH_S = '#6a4430', JH_SH = '#c8b89a';
  const henry = {
    id: 'henry', name: 'JOHN HENRY', short: 'JOHN HENRY', him: 'HIM', k: 1.1, throw: 'shoulder',
    weapon: { reach: 20 },   // engine 1.21: every punch is a strike with the weapon in hand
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
    // Steel Driver hammers from every side (overhead, level, low, uppercut); Rock Burst swings low into the ground;
    // Ten-Pound Hammer throws the hammer, so the hand is empty until it comes back
    poseMod(p, f, state) {
      if (!f.st2) return p;   // menus and portraits draw him with no fight state: nothing to change there
      const n = state === 'attack' && f.move ? f.move.name || f.projName : null;
      if (state !== 'script') f.st2.clubA = null;
      if (n === 'TEN-POUND HAMMER' && f.mt > 0.2) f.st2.thrownT = f.t;
      f.st2.noHammer = f.st2.thrownT != null && f.t - f.st2.thrownT < 1.15;
      if (n === 'STEEL DRIVER' && f.mt > 0.08) {
        const k = Math.floor(f.mt / 0.06) % 8;
        const P8 = [[2.9, 0.2, -2.2, 6, 0.1], [1.5, 0.05, 0.5, 8, 0.4], [1.75, 0.1, 0.0, 6, 0.3], [1.0, 0.1, -0.1, 7, 0.3], [0.9, 0.15, 0.9, 16, 0.6], [1.2, 0.1, 0.6, 15, 0.55], [2.2, 0.15, -1.4, 4, 0.1], [2.7, 0.2, -1.9, 4, 0.0]][k];
        f.st2.clubA = P8[2];
        return RIG.P({ hy: P8[3], lean: P8[4], head: 0.1, aF: [P8[0], P8[1]], aB: [P8[0] - 0.2, P8[1] + 0.2], fF: [18, 0], fB: [-14, 0] });
      }
      if (n === 'ROCK BURST') { const u = Math.min(1, (f.mt || 0) / 0.2); f.st2.clubA = -2.2 + u * 3.2; return RIG.P({ hy: 8 + u * 8, lean: 0.2 + u * 0.4, head: 0.2, aF: [2.9 - u * 2.0, 0.15], aB: [2.7 - u * 1.9, 0.3], fF: [18, 0], fB: [-14, 0] }); }
      return p;
    },
    frontHand(g, d, J, st) {
      if (st.noHammer) return;
      // the hammer, always in hand and in every punch: a long hickory handle, a squared steel head
      club(g, J, st, 30, (g, L) => { R.line(g, -6, 0, L, 0, '#5a3a1a', 3.2); R.line(g, -6, -0.8, L, -0.8, 'rgba(255,220,170,0.3)', 0.8); g.fillStyle = '#4a4e56'; g.fillRect(L - 3, -8, 9, 16); g.fillStyle = '#8a8e98'; g.fillRect(L - 3, -8, 9, 3); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: JH_S, chin: 2.6, nose: 1.4, eyeC: '#1a0e08', browC: 'rgba(10,5,2,0.95)',
        back(g) { g.beginPath(); g.ellipse(-2, -18, 10.4, 9.4, 0, 0, PI * 2); fillLit(g, '#140c08', -2, -18, 10, 0.1, -0.6); R.srand(9); g.fillStyle = '#241812'; for (let i = 0; i < 40; i++) g.fillRect(-11 + R.rr() * 18, -27 + R.rr() * 12, 1, 1); },
        front(g) { g.fillStyle = 'rgba(255,240,220,0.18)'; g.fillRect(4, -18, 4, 1.2); g.fillStyle = 'rgba(255,255,255,0.3)'; for (const [x, y] of [[2, -20], [7, -9], [-1, -6]]) g.fillRect(x, y, 0.8, 1.6); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.8, 1.2, 5); return; } R.line(g, 8.8, -4.6, 11.6, -4.8, 'rgba(40,10,8,0.95)', 1.1); },
      });
    },
    sp1: { kind: 'proj', name: 'TEN-POUND HAMMER', proj: { kind: 'hammerthrow' } },
    sp2: { kind: 'flurry', name: 'STEEL DRIVER', mod: { word: 'STEEL DRIVER!' } },
    sp3: { kind: 'proj', name: 'ROCK BURST', proj: { kind: 'boulder' } },
    fatals: [{ id: 'henry_blast', name: 'BLASTING CHARGE' }, { id: 'henry_ring', name: 'HAMMER RING' }],
  };

  // =====================================================================================
  // MOTHMAN: Point Pleasant, West Virginia. Gray, ten-foot wingspan, glowing red eyes set right into the shoulders.
  // =====================================================================================
  const MM = '#4a4640', MML = '#6e6860', MMD = '#24221e';
  // Dec 2026 redesign (our own, from Andy's direction): a tall, muscular gray figure standing upright, arms free with
  // clawed hands, and great moth wings raised and spread behind him at all times, the red eyes glowing
  function mothWings(g, d, J, st) {
    const k = d.k, sh = J.sh, t = st.t || 0, beat = Math.sin(t * 2.2) * 0.04 + (st.move === 'proj' && st.mname === 'WINGBEAT GALE' ? Math.sin((st.mt || 0) * 30) * 0.25 : 0);
    for (const far of [true, false]) {
      const sd = far ? -1 : 1, base = [sh[0] - (far ? 6 : 0) * k, sh[1] + 4 * k];
      g.save(); g.translate(base[0], base[1]); g.rotate((far ? -0.12 : 0.1) + beat * sd);
      const W = 1.0;
      // forewing: up and out past the head, a long rounded tip
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-16 * k * sd, -40 * k, -30 * k * sd, -86 * k, -46 * k * sd, -104 * k); g.quadraticCurveTo(-60 * k * sd, -110 * k, -62 * k * sd, -94 * k);
      g.bezierCurveTo(-66 * k * sd, -60 * k, -58 * k * sd, -30 * k, -40 * k * sd, -12 * k);
      // hindwing: rounded, lower, trailing down past the hip
      g.bezierCurveTo(-58 * k * sd, 0, -60 * k * sd, 34 * k, -40 * k * sd, 52 * k); g.quadraticCurveTo(-20 * k * sd, 56 * k, -6 * k * sd, 22 * k); g.closePath();
      const gr = g.createLinearGradient(0, -100 * k, 0, 50 * k); gr.addColorStop(0, far ? '#3a3632' : '#5a544c'); gr.addColorStop(0.6, far ? '#2a2622' : '#4a4640'); gr.addColorStop(1, far ? '#201e1a' : '#3a3630');
      g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(20,18,16,0.7)'; g.lineWidth = 1.2; g.stroke();
      // veins fanning out from the root, and a dusty mottling
      g.strokeStyle = 'rgba(20,18,14,0.45)'; g.lineWidth = 0.9; for (const [x, y] of [[-30, -90], [-46, -96], [-56, -70], [-52, -36], [-50, 10], [-42, 40], [-24, 46]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(x * 0.5 * k * sd, y * 0.4 * k, x * k * sd, y * k); g.stroke(); }
      R.srand(far ? 61 : 62); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${R.rr() < 0.5 ? '200,190,170' : '20,18,14'},0.16)`; g.beginPath(); g.arc(-R.rr() * 54 * k * sd, -100 * k + R.rr() * 150 * k, 1.6 * k, 0, PI * 2); g.fill(); }
      // a dark eyespot on each forewing
      g.fillStyle = 'rgba(10,8,8,0.6)'; g.beginPath(); g.ellipse(-40 * k * sd, -70 * k, 6 * k, 8 * k, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(140,30,20,0.6)'; g.beginPath(); g.ellipse(-40 * k * sd, -70 * k, 2.6 * k, 3.4 * k, 0, 0, PI * 2); g.fill();
      g.restore();
    }
  }
  const mothman = {
    id: 'mothman', name: 'MOTHMAN', short: 'MOTHMAN', him: 'HIM', k: 1.26, skull: 'human',
    backWings: mothWings,
    bio: 'Shows up right before a disaster. Today the disaster is you.',
    d: dims({ thigh: 31, shin: 30, torso: 38, neck: 2, upper: 25, fore: 24, hipW: 11, shW: 20, chest: 18, belly: 12, back: 13, thighR: 8, kneeR: 5, ankleR: 3, shR: 7.6, elbowR: 4.6, wristR: 3.4, fist: 4, footL: 13 }),
    col: { torso: MM, armU: MM, armL: MML, hand: MMD, legU: MM, legL: MMD, foot: '#141210', neck: MM },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, bicep: 0.5, calf: 0.35,
    stats: { speed: 1.06, power: 1.0, weight: 0.95 },
    // a powerful chest and ridged abdomen, gray and leathery
    torsoDetail(g, d, st, L) { g.strokeStyle = 'rgba(20,18,16,0.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(d.chest * 0.2, -L * 0.85); g.quadraticCurveTo(d.chest * 0.9, -L * 0.72, d.chest * 0.6, -L * 0.6); g.stroke();
      for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(d.chest * 0.1, -L * (0.48 - i * 0.12)); g.lineTo(d.chest * 0.55, -L * (0.47 - i * 0.12)); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.ellipse(d.chest * 0.45, -L * 0.72, d.chest * 0.35, L * 0.12, 0, 0, PI * 2); g.fill(); },
    head(g, st) {
      // hardly any head at all: a hunched dome sunk into the shoulders, with the two huge red eyes
      g.beginPath(); g.ellipse(2, -8, 11, 9, 0.1, 0, PI * 2); fillLit(g, MM, 3, -10, 12, 0.2, -0.65);
      g.save(); g.clip(); strokes(g, 2, -8, 11, 9, 80, 21, 1.4, 2.4, 0.3, 0.12); g.restore();
      if (st.dead) { g.fillStyle = '#3a1010'; g.beginPath(); g.ellipse(8.5, -10, 3.4, 2.4, 0, 0, PI * 2); g.fill(); return; }
      const fl = st.hurt ? 0.4 : 1;
      for (const [x, r] of [[5, 2.6], [10, 3.4]]) { g.fillStyle = `rgba(255,30,20,${0.35 * fl})`; g.beginPath(); g.arc(x, -10, r * 2.4, 0, PI * 2); g.fill(); g.fillStyle = '#ff2a1a'; g.beginPath(); g.ellipse(x, -10, r, r * 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffd0b0'; g.fillRect(x - 0.6, -11, 1.2, 1); }
    },
    sp1: { kind: 'proj', name: 'RED EYES', proj: { kind: 'redeyes' } },
    sp2: { kind: 'leap', name: 'GRAVEYARD PERCH', mod: { home: true, dmg: 13, vy: -1300, fx: 'trip', word: 'FROM THE TREES!' } },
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
      } else if (st.mname === 'BRANDING IRON') {
        // the branding iron, glowing
        held(g, J, 26, (g, L) => { R.line(g, -4, 0, L, 0, '#3a3a40', 1.8); g.strokeStyle = '#ff6a1a'; g.lineWidth = 2; g.strokeRect(L, -4, 6, 8); g.fillStyle = 'rgba(255,140,40,0.4)'; g.beginPath(); g.arc(L + 3, 0, 7, 0, PI * 2); g.fill(); });
      } else if (st.mname === 'LASSO' && (st.mt || 0) < 0.12) {
        // the loop twirling in his hand before the throw (the engine's rope tether takes over once it's thrown)
        held(g, J, 4, g => { g.strokeStyle = '#d8c090'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(14, 0, 10, 6, (st.t || 0) * 12, 0, PI * 2); g.stroke(); });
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
    // Branding Iron: the arm drives the iron into the foe and holds it there, smoke and a sizzle
    poseMod(p, f, state) {
      if (state !== 'attack' || !f.move || f.move.name !== 'BRANDING IRON') return p;
      if (f.grabbed) { if (!f.st2.sizzled) { f.st2.sizzled = true; SFX.sizzle && SFX.sizzle(0.7); }
        if (Math.random() < 0.6) FX.puff(f.x + f.face * 46 * f.d.k, f.y - 70 * f.d.k, 'rgba(200,200,200,0.5)', 1, 3);
        return RIG.P({ hy: 8, lean: 0.4, head: 0.2, aF: [1.6, 0.05], aB: [1.4, 0.5], fF: [18, 0], fB: [-14, 0] }); }
      f.st2.sizzled = false; return p;
    },
    sp1: { kind: 'cgrab', name: 'LASSO', mod: { hold: 'pull', range: 170, dmg: 9, word: 'ROPED!', pullDaze: 1.1, tether: { from: 'handF', style: 'rope', color: '#d8c090', width: 2 } } },
    // the iron lands and stays on the foe for about half a second, sizzling, then lets go
    sp2: { kind: 'cgrab', name: 'BRANDING IRON', mod: { hold: 'stun', range: 62, dmg: 12, word: 'BRANDED!' } },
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
    jersey: { behind: frontBatWings(JDW, 'rgba(60,38,30,0.92)') },
    henry: { detail: (g, d, G) => { R.line(g, -G.shx * 0.5, G.sY, -G.shx * 0.4, G.hipY, '#5a2a18', 2.4); R.line(g, G.shx * 0.5, G.sY, G.shx * 0.4, G.hipY, '#5a2a18', 2.4); vNeck(g, G, JH_S, 0.25); },
      head(g, st) { humanFront(g, st, { skin: JH_S, w: 8.8, chin: 2, eyeC: '#1a0e08', browC: 'rgba(10,5,2,0.95)', back(g) { g.fillStyle = '#140c08'; g.beginPath(); g.ellipse(0, -20, 9.6, 8, 0, 0, PI * 2); g.fill(); } }); } },
    mothman: { wing(g, d, A, st) { const k = d.k; g.fillStyle = '#4a4640'; g.beginPath(); g.moveTo(A.s0[0], A.s0[1] - 4 * k); g.quadraticCurveTo(A.wr[0] + A.sd * 30 * k, A.wr[1] - 50 * k, A.wr[0] + A.sd * 44 * k, A.wr[1] - 20 * k); g.quadraticCurveTo(A.wr[0] + A.sd * 30 * k, A.wr[1] + 20 * k, A.s0[0], A.s0[1] + 20 * k); g.closePath(); g.fill(); R.ball(g, A.wr[0] + A.sd * 20 * k, A.wr[1] - 10 * k, 4 * k, '#8a2a1c'); }, neck: -8 },
    pecos: { detail: (g, d, G) => { for (const sd of [-1, 1]) R.poly(g, [[sd * G.shx, G.sY], [sd * G.shx * 0.35, G.sY], [sd * G.shx * 0.4, G.hipY], [sd * G.shx * 0.9, G.hipY]], PB_V); R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 7]], '#b81c1c'); belt(g, G, '#3a2410', '#c8ccd4'); },
      head(g, st) { humanFront(g, st, { skin: PB_S, w: 8.6, chin: 2, eyeC: '#3a5a7a', back(g) { g.fillStyle = '#8a5a2a'; g.beginPath(); g.ellipse(0, -18, 10, 9, 0, 0, PI * 2); g.fill(); }, front(g) { g.fillStyle = '#8a5a2a'; g.beginPath(); g.moveTo(-3.6, -5.8); g.quadraticCurveTo(0, -7.4, 3.6, -5.8); g.quadraticCurveTo(0, -5, -3.6, -5.8); g.fill(); hatF(g, '#d8c8a0', 13, 18, '#5a3a1a'); } }); } },
  };
  const PORTRAIT = { bigfoot: [0.4, 0.95, 0.9], mothman: [0.45, 1.0, 0.95], jersey: [0.4, 0.95, 0.95], dogman: [0.4, 0.95, 0.95] };

  // phases 2 and 3 (js/fighters2.js) join the select screen in alphabetical order; the bosses come from js/bosses.js
  const FIGHTERS = [annie, bigfoot, calamity, dogman, jersey, henry, mothman, pecos].concat(MORE.list, MORE3.list).sort((a, b) => a.name.localeCompare(b.name));
  Object.assign(FRONT, MORE.FRONT, MORE3.FRONT, BOSSDEFS.FRONT); Object.assign(PORTRAIT, MORE.PORTRAIT, MORE3.PORTRAIT, BOSSDEFS.PORTRAIT);
  return KIT.roster(FIGHTERS, BOSSDEFS.list, { front: FRONT, portrait: PORTRAIT, extras: BOSSDEFS.extras });
})();
