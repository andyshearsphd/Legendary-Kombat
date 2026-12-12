// Legendary Kombat: the bosses. The Cardiff Giant (sub-boss), then Paul Bunyan (final boss).
'use strict';
const BOSSDEFS = (() => {
  const { R, PI, sh, dims, fillLit, strokes, fringe, eye, brow, humanHead, humanFront } = KIT;
  const { held, club, mane } = LK;

  // =====================================================================================
  // THE CARDIFF GIANT: Cardiff, New York, 1869. A ten-foot "petrified man" carved from gypsum and buried
  // on Stub Newell's farm, dug up by well diggers on October 16. A hoax. Now it walks.
  // =====================================================================================
  const GY = '#b8ae9c', GYD = '#7a7264', GYL = '#d8d0c0';
  const cardiff = {
    id: 'cardiff', name: 'CARDIFF GIANT', short: 'THE GIANT', him: 'IT', k: 1.42, term: 'SUB-BOSS', boss: true,
    bio: 'Ten feet of carved gypsum, dug up in 1869. A hoax, they said. Tell that to its fists.',
    arena: 'newell', tune: 7, death: 'cardiff_death', noMatrix: true, cpuLvl: 0.45,
    d: dims({ thigh: 27, shin: 25, torso: 38, neck: 5, upper: 22, fore: 21, hipW: 14, shW: 18, chest: 17, belly: 14, back: 14, thighR: 8.6, kneeR: 6, ankleR: 4.6, shR: 7.4, elbowR: 5.4, wristR: 4.4, fist: 5.2, footL: 16, footH: 5 }),
    col: { torso: GY, armU: GY, armL: GY, hand: GYD, legU: GY, legL: GY, foot: GYD, neck: GY },
    mat: { torso: 'skin', armU: 'skin', armL: 'skin', legU: 'skin', legL: 'skin', neck: 'skin' }, bicep: 0.2, calf: 0.2,
    stats: { speed: 0.72, power: 1.1, weight: 1.7, armor: 0.82 },
    torsoDetail(g, d, st, L) {
      // carved, pitted stone: cracks and the stains of a year in the ground
      R.srand(91); g.fillStyle = 'rgba(80,70,56,0.28)'; for (let i = 0; i < 40; i++) g.fillRect(-d.back + R.rr() * (d.back + d.chest), -L * R.rr(), 1.4, 1.4);
      g.strokeStyle = 'rgba(60,52,40,0.55)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.chest * 0.2, -L * 0.9); g.lineTo(d.chest * 0.4, -L * 0.6); g.lineTo(d.chest * 0.1, -L * 0.4); g.lineTo(d.chest * 0.5, -L * 0.15); g.stroke();
      g.fillStyle = 'rgba(70,52,30,0.3)'; g.beginPath(); g.ellipse(-d.back * 0.4, -L * 0.3, 6, 10, 0, 0, PI * 2); g.fill();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: GY, chin: 2.4, nose: 1.6, eyeC: GYD, browC: 'rgba(80,70,56,0.9)', cleanJaw: 1, oneEye: true,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 10.5, 11, 0, 0, PI * 2); fillLit(g, GY, -3, -15, 11, 0.15, -0.6); },
        front(g) { g.strokeStyle = 'rgba(60,52,40,0.6)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(2, -24); g.lineTo(5, -18); g.lineTo(3, -14); g.stroke(); },
        mouth(g) { R.line(g, 8.4, -5, 11.4, -5.2, 'rgba(60,52,40,0.9)', 1); },
      });
      // blank stone eyes, no pupils
      g.fillStyle = st.dead ? '#5a5244' : '#e8e2d4'; g.beginPath(); g.ellipse(8.1, -11, 1.4, 1, 0, 0, PI * 2); g.fill();
    },
    sp1: { kind: 'proj', name: 'GYPSUM SLAB', proj: { kind: 'slab' } },
    sp2: { kind: 'leap', name: 'PETRIFIED STOMP', mod: { dmg: 14, quake: 1, fx: 'trip', word: 'PETRIFIED STOMP!' } },
    sp3: { kind: 'proj', name: "BARNUM'S COPY", proj: { kind: 'barnum' } },
    fatals: [{ id: 'cardiff_exhibit', name: 'EXHIBIT' }],
  };

  // =====================================================================================
  // PAUL BUNYAN: the North Woods logging camps, made famous by the Red River Lumber Company's 1916 pamphlet.
  // Red plaid, a black beard, a double-bit axe, Babe the Blue Ox somewhere just off screen.
  // =====================================================================================
  const PB_S = '#d89878', PLAID = '#a81c1c';
  const bunyan = {
    id: 'bunyan', name: 'PAUL BUNYAN', short: 'BUNYAN', him: 'HIM', k: 1.5, term: 'FINAL BOSS', boss: true,
    weapon: { reach: 24 },   // engine 1.21: every punch is a strike with the weapon in hand
    bio: 'Dug the Great Lakes so his ox could drink. He can dig one more hole.',
    arena: 'sawmill', tune: 10, death: 'bunyan_death', noMatrix: true, cpuLvl: 0.55,
    d: dims({ shW: 18, chest: 18, belly: 15, back: 13, thighR: 8.4, shR: 7, elbowR: 5, wristR: 4, fist: 5 }),
    col: { torso: PLAID, armU: PLAID, armL: PLAID, cuff: '#5a0a0a', hand: PB_S, legU: '#2a3a5a', legL: '#2a3a5a', foot: '#2a1a10', neck: PB_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'denim', legL: 'denim' }, bicep: 0.45, calf: 0.3,
    stats: { speed: 0.82, power: 1.16, weight: 1.6, armor: 0.85 },
    torsoDetail(g, d, st, L) {
      // buffalo plaid
      g.fillStyle = 'rgba(10,6,6,0.55)'; for (let x = -d.back; x < d.chest; x += 8) g.fillRect(x, -L, 4, L); for (let y = -L; y < 0; y += 8) g.fillRect(-d.back, y, d.back + d.chest, 4);
      R.line(g, d.chest * 0.55, -L * 1.0, d.chest * 0.5, -L * 0.05, '#2a1a10', 2); R.line(g, -d.back * 0.3, -L * 1.0, -d.back * 0.2, -L * 0.05, '#2a1a10', 2);
    },
    frontHand(g, d, J, st) {
      // the double-bit axe, always in hand and in every punch
      club(g, J, st, 34, (g, L) => { R.line(g, -6, 0, L, 0, '#8a6a3a', 3); for (const s of [-1, 1]) { g.fillStyle = '#9aa0a8'; g.beginPath(); g.moveTo(L - 2, 0); g.lineTo(L - 4, s * 12); g.quadraticCurveTo(L + 4, s * 14, L + 8, s * 11); g.lineTo(L + 3, 0); g.closePath(); g.fill(); } g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(L + 4, -11, 1, 22); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: PB_S, chin: 2.6, nose: 1.8, eyeC: '#3a4a6a', browC: 'rgba(20,12,8,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -15, 10.6, 11, 0, 0, PI * 2); fillLit(g, '#1a120c', -3, -15, 11, 0.15, -0.6); },
        front(g) {
          // a knit toque
          g.beginPath(); g.ellipse(1, -22, 11, 7, 0, PI, 0); g.lineTo(12, -20); g.lineTo(-10, -20); g.closePath(); fillLit(g, '#2a3a6a', 1, -25, 9, 0.2, -0.6);
          g.fillStyle = '#1a2448'; g.fillRect(-10, -22, 22, 2.4);
        },
        beard(g) { g.fillStyle = '#1a120c'; g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(-1, 6, 7, 8); g.quadraticCurveTo(13, 6, 12.6, -3); g.quadraticCurveTo(11, -7, 8, -6.6); g.quadraticCurveTo(5, -4, 2, -10); g.fill(); g.fillStyle = 'rgba(80,60,40,0.4)'; for (let i = 0; i < 8; i++) g.fillRect(2 + i, -4 + (i % 3) * 3, 0.6, 3); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.fillRect(9, -4.4, 2.4, 1.4); g.fillStyle = '#8a0010'; g.fillRect(9.4, -3.4, 1.2, 5); } },
      });
    },
    sp1: { kind: 'proj', name: 'BABE CHARGE', proj: { kind: 'babe' } },
    sp2: { kind: 'proj', name: 'TIMBER!', proj: { kind: 'timber' } },
    sp3: { kind: 'proj', name: 'BLUE SNOW', proj: { kind: 'bluesnow' } },
    fatals: [{ id: 'bunyan_split', name: 'LOG SPLIT' }],
  };

  // =====================================================================================
  // ADOLF HITLER (practice opponent, single match only): never playable, never on the ladder. He's here to be beaten.
  // A brown party shirt with a plain red armband (no insignia), a side-parted fringe, the toothbrush mustache, jackboots.
  // =====================================================================================
  const AH_S = '#e0b8a0', BROWN = '#6a5a3a';
  const hitler = {
    id: 'hitler', name: 'ADOLF HITLER', short: 'HITLER', him: 'HIM', k: 0.97, term: 'PRACTICE OPPONENT',
    bio: 'Not a legend. Not a fighter. Practice your moves and fatalities on him.',
    d: dims({ shW: 14, chest: 13.5, belly: 11, back: 10.5, thighR: 6.6, shR: 5 }),
    col: { torso: BROWN, armU: BROWN, armL: BROWN, cuff: '#5a4a2e', hand: AH_S, legU: '#3a3226', legL: '#0e0c0a', foot: '#0a0a0a', neck: AH_S },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    // a practice dummy: hits soft, falls apart, and never moves, attacks or blocks (engine 1.23 aiStyle.dummy)
    stats: { speed: 0.86, power: 0.42, weight: 0.82, frail: 1.8 },
    cpuLvl: 0, aiStyle: { noBlock: true, dummy: true },
    torsoDetail(g, d, st, L) {
      // shirt pockets, a tie, a belt and shoulder strap; the armband is drawn on the arm below
      R.line(g, d.chest * 0.75, -L * 0.98, d.chest * 0.7, -L * 0.55, '#3a2a1a', 2.2);
      for (const x of [d.chest * 0.2, -d.back * 0.4]) { g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 0.8; g.strokeRect(x - 3, -L * 0.82, 6, 6); }
      R.line(g, -d.back * 0.6, -L * 1.0, d.chest * 0.5, -L * 0.1, '#2a1e12', 1.4);
      R.line(g, -d.back, -L * 0.06, d.chest, -L * 0.1, '#2a1e12', 2.6);
    },
    backHand(g, d, J) { const A = J.AB, m = R.lerp2(A.s0, A.el, 0.55); g.fillStyle = '#b81c1c'; g.beginPath(); g.arc(m[0], m[1], 4.2 * d.k, 0, PI * 2); g.fill(); },
    head(g, st) {
      humanHead(g, st, {
        skin: AH_S, chin: 1.2, nose: 1.4, eyeC: '#3a4a6a', browC: 'rgba(30,20,14,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 10.6, 10.6, 0, 0, PI * 2); fillLit(g, '#1a1410', -3, -16, 11, 0.15, -0.6); },
        // the fringe combed down across the forehead
        front(g) { g.fillStyle = '#1a1410'; g.beginPath(); g.moveTo(-6, -26); g.quadraticCurveTo(6, -27, 9, -16); g.quadraticCurveTo(5, -20, -2, -21); g.closePath(); g.fill(); },
        beard(g) { g.fillStyle = '#1a1410'; g.fillRect(9.4, -7.6, 3, 2.2); },
        mouth(g) { if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.6, -4.4, 1.6, 1.3, 0, 0, PI * 2); g.fill(); return; } R.line(g, 9.2, -4.6, 11.6, -4.4, 'rgba(110,40,30,0.9)', 0.8); },
      });
    },
    sp1: { kind: 'flurry', name: 'TANTRUM', mod: { word: 'TANTRUM!' } },
    fatals: [],
  };

  const FRONT = {
    hitler: { head(g, st) { humanFront(g, st, { skin: AH_S, w: 8, chin: 1.2, eyeC: '#3a4a6a', back(g) { g.fillStyle = '#1a1410'; g.beginPath(); g.ellipse(0, -17, 10, 10, 0, 0, PI * 2); g.fill(); }, front(g) { g.fillStyle = '#1a1410'; g.beginPath(); g.moveTo(-8, -25); g.quadraticCurveTo(4, -26, 8, -16); g.quadraticCurveTo(2, -20, -8, -20); g.closePath(); g.fill(); g.fillRect(-2, -7.8, 4, 2.2); } }); } },
    cardiff: { head(g, st) { humanFront(g, st, { skin: GY, w: 8.8, chin: 2, eyeC: GYL, back(g) { g.fillStyle = GY; g.beginPath(); g.ellipse(0, -16, 10, 11, 0, 0, PI * 2); g.fill(); } }); } },
    bunyan: { head(g, st) { humanFront(g, st, { skin: PB_S, w: 9, chin: 2, eyeC: '#3a4a6a', back(g) { g.fillStyle = '#1a120c'; g.beginPath(); g.ellipse(0, -16, 10.4, 11, 0, 0, PI * 2); g.fill(); },
      front(g) { g.fillStyle = '#1a120c'; g.beginPath(); g.moveTo(-8, -8); g.quadraticCurveTo(-8, 8, 0, 9); g.quadraticCurveTo(8, 8, 8, -8); g.quadraticCurveTo(4, -4, 0, -5); g.quadraticCurveTo(-4, -4, -8, -8); g.fill();
        g.beginPath(); g.ellipse(0, -22, 11, 7, 0, PI, 0); g.closePath(); g.fillStyle = '#2a3a6a'; g.fill(); g.fillStyle = '#1a2448'; g.fillRect(-11, -23, 22, 2.4); } }); } },
  };
  const PORTRAIT = { cardiff: [0.5, 0.7, 0.75], bunyan: [0.5, 0.7, 0.72] };
  return { list: [cardiff, bunyan], extras: [hitler], FRONT, PORTRAIT };
})();
