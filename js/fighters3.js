// Legendary Kombat: the five fighters that needed new engine bodies (engine 1.17):
// four-legged (Beast of Busco, Champ, the Hodag), hovering (the Flatwoods Monster), legs only (the Fresno Nightcrawler).
'use strict';
const MORE3 = (() => {
  const { R, PI, sh, dims, lit, fillLit, strokes, fringe, eye, brow, frontTail } = KIT;
  const P = RIG.P;

  // ---------- on all fours ----------
  // A poseMod for engine 1.17: standing, walking, crouching and blocking become a four-legged crouch,
  // with the arms planted as front legs. Every attack, throw, hit and fatality pose still rears up on the hind legs.
  // o: { lean, hy, reach (front feet ahead), stride }
  function allFours(o = {}) {
    const lean = o.lean || 1.25, hy = o.hy || 10, st = o.stride || 0.3;
    return (p, f, state) => {
      if (!['idle', 'walk', 'crouch', 'block', 'cblock'].includes(state)) return p;
      const w = state === 'walk' ? Math.sin(f.wph || 0) : Math.sin((f.t || 0) * 2) * 0.08, low = state === 'crouch' || state === 'cblock' ? 6 : 0;
      const guard = state === 'block' || state === 'cblock' ? 0.25 : 0;
      return P({ hy: hy + low, lean: lean - guard, head: -2 * (lean - guard) + 0.25, jaw: 0,
        aF: [-(lean - guard) + 0.6 + w * st, -0.9], aB: [-(lean - guard) + 0.45 - w * st, -0.9],
        fF: [10 - w * 8, Math.max(0, -w) * -3], fB: [-12 + w * 8, Math.max(0, w) * -3] });
    };
  }

  // =====================================================================================
  // THE BEAST OF BUSCO: Fulk Lake, Churubusco, Indiana. A 500-pound snapping turtle, mossy shell, hooked beak.
  // =====================================================================================
  const BU = '#4a4a2e', BUD = '#2a2a18', SHL = '#3a3a24';
  const busco = {
    id: 'busco', name: 'BEAST OF BUSCO', short: 'OSCAR', him: 'IT', k: 1.04, claws: true, skull: 'goose', skullK: 1.3,
    bio: '500 pounds of snapping turtle. Indiana tried to drain his lake. Indiana lost.',
    d: dims({ thigh: 22, shin: 18, torso: 34, neck: 12, upper: 20, fore: 18, hipW: 16, shW: 18, chest: 20, belly: 20, back: 22, thighR: 9, kneeR: 6.4, ankleR: 5, shR: 7.6, elbowR: 6, wristR: 5, fist: 5.4, footL: 14, footH: 4.4 }),
    col: { torso: '#6a6a44', armU: BU, armL: BU, hand: BUD, legU: BU, legL: BU, foot: BUD, neck: BU },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.3, bicep: 0.2,
    stats: { speed: 0.82, power: 1.12, weight: 1.45, armor: 0.9 },
    poseMod: allFours({ lean: 1.45, hy: 4, stride: 0.25 }),
    tail(g, d, J, st) { let p = [J.hip[0] - d.back * 0.6, J.hip[1] + 2]; for (let i = 0; i < 6; i++) { const q = R.add(p, R.dir(PI * 0.62 + i * 0.05, 6 * d.k)); R.seg(g, p, q, (4 - i * 0.5) * d.k, (3.6 - i * 0.5) * d.k, BU, 'skin', {}); R.poly(g, [R.add(p, [0, -2 * d.k]), R.add(q, [0, -2 * d.k]), R.lerp2(p, q, 0.5).map((v, k) => k ? v - 5 * d.k : v)], BUD); p = q; } },
    // the shell: a ridged, mossy dome over the back, drawn on top of the body where the neck would go
    neckDraw(g, d, J, st) {
      R.seg(g, R.lerp2(J.sh, J.nk, -0.2), J.nk, d.shW * 0.3, d.shW * 0.26, BU, 'skin', { seed: 5 });
      const a = Math.atan2(J.sh[0] - J.hip[0], -(J.sh[1] - J.hip[1])), m = R.lerp2(J.hip, J.sh, 0.5), L = Math.hypot(J.sh[0] - J.hip[0], J.sh[1] - J.hip[1]);
      g.save(); g.translate(m[0], m[1]); g.rotate(a);
      g.beginPath(); g.ellipse(-d.back * 0.45, 0, d.back * 0.95, L * 0.62, 0, 0, PI * 2); fillLit(g, SHL, -d.back * 0.6, -L * 0.2, L * 0.6, 0.2, -0.6);
      g.strokeStyle = 'rgba(10,10,4,0.55)'; g.lineWidth = 1; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-d.back * 1.3, i * L * 0.2); g.quadraticCurveTo(-d.back * 0.4, i * L * 0.22, d.back * 0.3, i * L * 0.2); g.stroke(); }
      for (let i = -2; i <= 2; i++) R.poly(g, [[-d.back * 1.38, i * L * 0.2 - 4], [-d.back * 1.62, i * L * 0.2], [-d.back * 1.38, i * L * 0.2 + 4]], '#2a2a16');
      R.srand(201); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(60,110,40,0.5)'; g.beginPath(); g.arc(-d.back * (0.2 + R.rr() * 1.1), (R.rr() - 0.5) * L, 2 + R.rr() * 2, 0, PI * 2); g.fill(); }
      g.restore();
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-8, -2); g.bezierCurveTo(-10, -12, -2, -20, 8, -18); g.quadraticCurveTo(16, -16, 17, -10); g.quadraticCurveTo(16, -6, 12, -5); g.quadraticCurveTo(2, 0, -8, -2); g.closePath(); fillLit(g, BU, 4, -11, 12, 0.25, -0.6);
      g.save(); g.clip(); R.srand(202); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(20,20,8,0.3)'; g.beginPath(); g.arc(-6 + R.rr() * 20, -18 + R.rr() * 16, 1.4, 0, PI * 2); g.fill(); } g.restore();
      // the hooked beak, and the lower jaw that snaps open
      R.poly(g, [[12, -13], [20, -9], [16, -3], [12, -6]], '#2a2416');
      g.save(); g.translate(4, -3); g.rotate(jaw * 0.6); R.poly(g, [[-8, 0], [12, -1], [14, 2], [-6, 4]], BUD); g.restore();
      if (jaw > 0.1) { g.fillStyle = '#4a0a0a'; g.beginPath(); g.moveTo(6, -4); g.lineTo(17, -4); g.lineTo(14, -4 + jaw * 6); g.closePath(); g.fill(); }
      eye(g, 7, -12, 1.5, st, { animal: 1, iris: '#a8801a', slit: 0, socket: 'rgba(0,0,0,0.6)' });
    },
    sp1: { kind: 'cgrab', name: 'SNAPPER', mod: { hold: 'shake', dmg: 12, word: 'SNAP!' } },
    sp2: { kind: 'roll', name: 'SHELL SPIN', mod: { dmg: 11, word: 'SHELL SPIN!' } },
    sp3: { kind: 'proj', name: 'DAM BREAK', proj: { kind: 'dambreak' } },
    fatals: [{ id: 'busco_soup', name: 'TURTLE SOUP' }, { id: 'busco_tiara', name: 'MISS TURTLE DAYS' }],
  };

  // =====================================================================================
  // CHAMP: Lake Champlain, Vermont and New York. A dark long-necked lake beast with humps, on four flippers.
  // =====================================================================================
  const CM = '#2e3a38', CMD = '#18201e', CML = '#4a5a54';
  const champ = {
    id: 'champ', name: 'CHAMP', short: 'CHAMP', him: 'IT', k: 1.08, webbed: true, skull: 'goose', skullK: 1.1,
    bio: "America's Nessie, protected by law in two states and smug about it.",
    d: dims({ thigh: 20, shin: 18, torso: 36, neck: 34, upper: 20, fore: 20, hipW: 15, shW: 15, chest: 18, belly: 19, back: 18, thighR: 8.4, kneeR: 6, ankleR: 4.4, shR: 7, elbowR: 5.4, wristR: 4, fist: 5, footL: 16, footH: 3 }),
    col: { torso: CM, armU: CM, armL: CM, hand: CMD, legU: CM, legL: CM, foot: CMD, neck: CM },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.2,
    stats: { speed: 0.9, power: 1.06, weight: 1.3 },
    poseMod: allFours({ lean: 1.4, hy: 4, stride: 0.3 }),
    tail(g, d, J, st) { const wv = Math.sin((st.t || 0) * 2) * 0.1; let p = [J.hip[0] - d.back * 0.7, J.hip[1]]; for (let i = 0; i < 9; i++) { const q = R.add(p, R.dir(PI * 0.58 + i * 0.07 + wv * i, 6.5 * d.k)); R.seg(g, p, q, (6 - i * 0.6) * d.k, (5.4 - i * 0.6) * d.k, CM, 'skin', {}); p = q; } },
    // the long neck, and the humps along the back
    neckDraw(g, d, J, st) {
      const a = R.lerp2(J.sh, J.nk, -0.15), c = R.add(R.lerp2(J.sh, J.nk, 0.5), [4 * d.k, 0]);
      R.seg(g, a, c, d.shW * 0.42, d.shW * 0.32, CM, 'skin', { seed: 5 }); R.seg(g, c, J.nk, d.shW * 0.32, d.shW * 0.24, CM, 'skin', { seed: 6 });
      const m = R.lerp2(J.hip, J.sh, 0.5), ang = Math.atan2(J.sh[0] - J.hip[0], -(J.sh[1] - J.hip[1]));
      g.save(); g.translate(m[0], m[1]); g.rotate(ang);
      for (const [y, r] of [[-12, 9], [4, 11], [18, 8]]) { g.beginPath(); g.ellipse(-d.back * 0.8, y * d.k, r * d.k, r * 0.8 * d.k, 0, 0, PI * 2); fillLit(g, CM, -d.back, y * d.k - 4, r * d.k, 0.2, -0.6); }
      g.restore();
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-8, -12, 0, -17, 8, -15); g.quadraticCurveTo(16, -12, 18, -8); g.quadraticCurveTo(16, -4, 9, -3); g.quadraticCurveTo(0, 0, -6, -2); g.closePath(); fillLit(g, CM, 4, -9, 11, 0.25, -0.6);
      g.save(); g.translate(5, -4); g.rotate(jaw * 0.5); R.poly(g, [[-6, 0], [12, -2], [12, 1], [-6, 3]], CMD); for (let i = 0; i < 4; i++) R.poly(g, [[2 + i * 2.4, -1], [3.2 + i * 2.4, -1], [2.6 + i * 2.4, 0.8]], '#d8d0b8'); g.restore();
      R.ball(g, 16, -9.6, 0.8, '#050505');
      eye(g, 6, -10.5, 1.4, st, { animal: 1, iris: '#7a8a20', socket: 'rgba(0,0,0,0.6)' });
    },
    sp1: { kind: 'proj', name: 'BULWAGGA BAY SURGE', proj: { kind: 'wave' } },
    sp2: { kind: 'swing', name: 'NECK WHIP', mod: { style: 'whip', dmg: 11, fx: 'knock', box: [0, 100, 40, 120], word: 'NECK WHIP!' } },
    sp3: { kind: 'burrow', name: 'HUMP DIVE', mod: { dmg: 12, word: 'HUMP DIVE!' } },
    fatals: [{ id: 'champ_photo', name: 'THE 1977 PHOTO' }, { id: 'champ_board', name: 'SIGHTING BOARD' }],
  };

  // =====================================================================================
  // THE HODAG: Rhinelander, Wisconsin, 1893. Black-green hide, two horns, a row of back spikes, a spiked tail, smoking nostrils.
  // =====================================================================================
  const HD = '#1e261c', HDD = '#0e140c', HDL = '#3a4a30';
  const hodag = {
    id: 'hodag', name: 'HODAG', short: 'HODAG', him: 'IT', k: 1.1, claws: true, skull: 'devil', skullK: 1.25,
    bio: 'Eats nothing but white bulldogs, and only on Sundays.',
    d: dims({ thigh: 22, shin: 20, torso: 36, neck: 9, upper: 21, fore: 20, hipW: 14, shW: 17, chest: 19, belly: 17, back: 16, thighR: 8.8, kneeR: 6, ankleR: 4.6, shR: 7.6, elbowR: 5.6, wristR: 4.4, fist: 5.2, footL: 14, footH: 4 }),
    col: { torso: HD, armU: HD, armL: HD, hand: HDD, legU: HD, legL: HD, foot: HDD, neck: HD },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, calf: 0.3, bicep: 0.3,
    stats: { speed: 0.96, power: 1.12, weight: 1.3 },
    poseMod: allFours({ lean: 1.4, hy: 4, stride: 0.32 }),
    tail(g, d, J, st) { const wv = Math.sin((st.t || 0) * 3) * 0.15; let p = [J.hip[0] - d.back * 0.7, J.hip[1] - 2]; for (let i = 0; i < 8; i++) { const q = R.add(p, R.dir(PI * 0.6 + i * 0.08 + wv * i, 6 * d.k)); R.seg(g, p, q, (4.4 - i * 0.45) * d.k, (4 - i * 0.45) * d.k, HD, 'skin', {}); R.poly(g, [R.add(p, [0, -2 * d.k]), R.add(q, [0, -2 * d.k]), R.lerp2(p, q, 0.5).map((v, k) => k ? v - 6 * d.k : v)], '#c8c0a0'); p = q; }
      R.poly(g, [p, R.add(p, [-8 * d.k, -3 * d.k]), R.add(p, [-2 * d.k, 3 * d.k])], '#c8c0a0'); },
    torsoDetail(g, d, st, L) { R.srand(211); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(70,90,50,0.35)'; g.beginPath(); g.arc(-d.back + R.rr() * (d.back + d.chest), -L * R.rr(), 1.6, 0, PI * 2); g.fill(); } },
    // the row of spikes down the spine
    neckDraw(g, d, J, st) {
      R.seg(g, R.lerp2(J.sh, J.nk, -0.3), J.nk, d.shW * 0.4, d.shW * 0.34, HD, 'skin', { seed: 5 });
      const ang = Math.atan2(J.sh[0] - J.hip[0], -(J.sh[1] - J.hip[1])), L = Math.hypot(J.sh[0] - J.hip[0], J.sh[1] - J.hip[1]);
      g.save(); g.translate(J.hip[0], J.hip[1]); g.rotate(ang);
      for (let i = 0; i < 8; i++) { const y = -L * (0.05 + i * 0.13), h = (7 + Math.sin(i / 7 * PI) * 6) * d.k; R.poly(g, [[-d.back * 0.9, y - 3], [-d.back * 0.9 - h, y - 1], [-d.back * 0.9, y + 3]], '#d8d0b0'); }
      g.restore();
    },
    head(g, st) {
      const jaw = st.jaw || 0;
      // two curved horns
      for (const [dx, c] of [[-3, '#a89878'], [1, '#d8c8a0']]) { g.strokeStyle = c; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx, -18); g.quadraticCurveTo(dx - 4, -30, dx + 6, -34); g.stroke(); }
      g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-9, -14, -2, -22, 6, -20); g.quadraticCurveTo(13, -18, 17, -12); g.quadraticCurveTo(22, -8, 21, -4); g.quadraticCurveTo(14, -1, 6, 0); g.quadraticCurveTo(-2, 1, -6, -2); g.closePath(); fillLit(g, HD, 5, -11, 13, 0.25, -0.6);
      g.save(); g.translate(7, -2); g.rotate(jaw * 0.5); R.poly(g, [[-8, 0], [13, -2], [13, 1], [-8, 3]], HDD); g.restore();
      // the grin: a row of teeth all the way back
      for (let i = 0; i < 6; i++) R.poly(g, [[6 + i * 2.6, -3], [7.2 + i * 2.6, -3.1], [6.6 + i * 2.6, -0.8]], '#ece4cc');
      if (jaw > 0.1) { g.fillStyle = '#4a0808'; g.beginPath(); g.moveTo(6, -2); g.lineTo(21, -4); g.lineTo(18, -2 + jaw * 6); g.lineTo(7, 0); g.closePath(); g.fill(); }
      R.ball(g, 20, -7, 1, '#0a0a0a');
      if (!st.dead) for (let i = 0; i < 2; i++) { const u = ((st.t || 0) * 0.8 + i * 0.5) % 1; g.fillStyle = `rgba(160,160,160,${0.5 * (1 - u)})`; g.beginPath(); g.arc(22 + u * 8, -8 - u * 10, 2 + u * 4, 0, PI * 2); g.fill(); }
      eye(g, 9, -13, 1.6, st, { animal: 1, iris: '#e0c020', slit: 1, glow: !st.dead, socket: 'rgba(0,0,0,0.6)' });
      if (!st.dead) brow(g, 9, -15.6, 5, 0.4, 'rgba(0,0,0,1)', 1.6);
    },
    sp1: { kind: 'proj', name: 'SPIKE VOLLEY', proj: { kind: 'shards' } },
    sp2: { kind: 'cloud', name: 'NOSTRIL SMOKE', mod: { fx: 'daze', word: 'NOSTRIL SMOKE!' } },
    sp3: { kind: 'slide', name: 'TAIL SPEARS', mod: { dmg: 11, word: 'TAIL SPEARS!' } },
    fatals: [{ id: 'hodag_sunday', name: 'WHITE BULLDOG SUNDAY' }, { id: 'hodag_dynamite', name: 'DYNAMITE' }],
  };

  // =====================================================================================
  // THE FLATWOODS MONSTER: Braxton County, West Virginia, 1952. Ten feet of glowing spade-head, dark skirt, claws. It floats.
  // =====================================================================================
  const FW = '#1e2a26', FWD = '#0e1412', FWG = '#5a8a6a';
  const flatwoods = {
    id: 'flatwoods', name: 'FLATWOODS MONSTER', short: 'FLATWOODS', him: 'IT', k: 1.26, noLegs: true, hover: 10, claws: true, skull: 'goose', skullK: 0.9,
    bio: 'Ten feet of glowing spade-head with a bad attitude.',
    d: dims({ thigh: 26, shin: 24, torso: 30, neck: 3, upper: 17, fore: 16, hipW: 12, shW: 14, chest: 14, belly: 13, back: 13, shR: 4.4, elbowR: 3, wristR: 2.4, fist: 2.8 }),
    col: { torso: FW, armU: FWD, armL: FWD, hand: '#2a2a22', legU: FW, legL: FW, foot: FW, neck: FW },
    mat: { torso: 'metal', armU: 'skin', armL: 'skin', neck: 'metal' }, bicep: 0,
    stats: { speed: 0.96, power: 1.02, weight: 1.05 },
    // the long pleated skirt that hides whatever it has instead of legs
    skirt(g, d, J, st) {
      const h = J.hip, w = d.hipW * 1.4, F0 = -2 * d.k, t = st.t || 0;
      g.beginPath(); g.moveTo(h[0] - w, h[1] - 6); g.lineTo(h[0] + w, h[1] - 6);
      for (let i = 6; i >= 0; i--) { const x = h[0] - w * 1.6 + i * w * 3.2 / 6, y = F0 + Math.sin(t * 3 + i) * 2; g.lineTo(x, y); }
      g.closePath(); const gr = g.createLinearGradient(0, h[1], 0, F0); gr.addColorStop(0, FW); gr.addColorStop(1, 'rgba(14,20,18,0.2)'); g.fillStyle = gr; g.fill();
      g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 1; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(h[0] - w + i * w * 2 / 6, h[1] - 6); g.lineTo(h[0] - w * 1.6 + i * w * 3.2 / 6, F0); g.stroke(); }
    },
    head(g, st) {
      // the spade-shaped hood, and the round glowing face inside it
      const t = st.t || 0, gl = st.dead ? 0 : 0.7 + Math.sin(t * 5) * 0.2;
      g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(-18, -24, 0, -46); g.quadraticCurveTo(18, -24, 14, 0); g.quadraticCurveTo(0, 6, -14, 0); g.closePath(); fillLit(g, '#1a2420', 0, -22, 24, 0.2, -0.6);
      g.strokeStyle = 'rgba(120,180,150,0.4)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = st.dead ? '#3a2a20' : `rgba(255,${90 + gl * 60},40,${0.85})`; g.beginPath(); g.ellipse(2, -14, 8, 9, 0, 0, PI * 2); g.fill();
      if (!st.dead) { const gr = g.createRadialGradient(2, -14, 2, 2, -14, 24); gr.addColorStop(0, `rgba(255,170,80,${0.5 * gl})`); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.beginPath(); g.arc(2, -14, 24, 0, PI * 2); g.fill(); }
      for (const dx of [-1, 6]) { g.fillStyle = st.dead ? '#0a0a0a' : '#fff0c0'; g.beginPath(); g.ellipse(dx, -15, 1.8, 2.4, 0, 0, PI * 2); g.fill(); }
    },
    sp1: { kind: 'cloud', name: 'NOXIOUS MIST', mod: { fx: 'slow', word: 'NOXIOUS MIST!' } },
    sp2: { kind: 'proj', name: 'METEOR DROP', proj: { kind: 'meteor' } },
    sp3: { kind: 'proj', name: 'HISS', proj: { kind: 'hiss' } },
    fatals: [{ id: 'flat_abduction', name: 'ABDUCTION' }, { id: 'flat_skirt', name: 'UNDER THE SKIRT' }],
  };

  // =====================================================================================
  // THE FRESNO NIGHTCRAWLER: Fresno, California. Two white stilt legs, a tiny round head, no arms, zero patience.
  // =====================================================================================
  const NC = '#e8e8e4', NCD = '#a8a8a4';
  const nightcrawler = {
    id: 'nightcrawler', name: 'FRESNO NIGHTCRAWLER', short: 'NIGHTCRAWLER', him: 'IT', k: 1.0, noArms: true, kickOnly: true, skull: 'cat', skullK: 0.7,
    bio: 'Two legs, a tiny head, zero patience.',
    d: dims({ thigh: 40, shin: 42, torso: 14, neck: 2, upper: 10, fore: 10, hipW: 8, shW: 8, chest: 8, belly: 8, back: 8, thighR: 4.4, kneeR: 3, ankleR: 2.4, shR: 3, footL: 10, footH: 2.6 }),
    col: { torso: NC, armU: NC, armL: NC, hand: NC, legU: NC, legL: NC, foot: NCD, neck: NC },
    mat: { torso: 'cloth', legU: 'cloth', legL: 'cloth', neck: 'cloth' }, calf: 0,
    stats: { speed: 1.04, power: 0.98, weight: 0.9 },
    head(g, st) {
      // a small round head with no face to speak of, faintly lit like a figure on night-vision security footage
      g.beginPath(); g.ellipse(2, -10, 9, 9, 0, 0, PI * 2); fillLit(g, NC, 3, -12, 9, 0.18, -0.6);
      g.fillStyle = 'rgba(200,220,200,0.18)'; g.beginPath(); g.arc(2, -10, 13, 0, PI * 2); g.fill();
      if (st.dead) { R.line(g, 4, -12, 8, -8, '#5a0a0a', 0.8); R.line(g, 8, -12, 4, -8, '#5a0a0a', 0.8); }
      else { g.fillStyle = 'rgba(20,20,20,0.6)'; g.fillRect(6, -11.5, 2.4, 1.2); }
    },
    torsoDetail(g, d, st, L) { g.fillStyle = 'rgba(200,220,200,0.15)'; g.fillRect(-d.back, -L, d.back + d.chest, L); },
    sp1: { kind: 'sneak', name: 'SECURITY CAM SHUFFLE', mod: { word: 'SECURITY CAM SHUFFLE!' } },
    sp2: { kind: 'blow', name: 'STILT KICK', mod: { dmg: 12, fx: 'knock', box: [0, 130, 20, 110], word: 'STILT KICK!' } },
    sp3: { kind: 'proj', name: 'BABY NIGHTCRAWLER', proj: { kind: 'babycrawler' } },
    fatals: [{ id: 'crawler_wear', name: 'WEAR THEM' }],
  };

  const FRONT = {
    busco: { neck: -2 }, champ: {}, hodag: {}, nightcrawler: {},
    flatwoods: { skirt(g, d, G, st) { g.fillStyle = FW; g.beginPath(); g.moveTo(-G.hx * 1.6, G.hipY - 4); g.lineTo(G.hx * 1.6, G.hipY - 4); g.lineTo(G.hx * 2.6, -2); g.lineTo(-G.hx * 2.6, -2); g.closePath(); g.fill(); } },
  };
  FRONT.busco.behind = (g, d, G) => { g.fillStyle = SHL; g.beginPath(); g.ellipse(0, (G.sY + G.hipY) / 2, G.shx * 1.6, (G.hipY - G.sY) * 0.7, 0, 0, PI * 2); g.fill(); };
  FRONT.hodag.behind = (g, d, G, st) => frontTail(g, d, G, st, [HD, HDD], 8, 6, 4);
  const PORTRAIT = { busco: [0.45, 0.9, 0.95], champ: [0.4, 0.82, 1.5], hodag: [0.42, 0.9, 0.95], flatwoods: [0.45, 0.75, 0.8], nightcrawler: [0.45, 0.7, 1.1] };
  return { list: [busco, champ, hodag, flatwoods, nightcrawler], FRONT, PORTRAIT };
})();
