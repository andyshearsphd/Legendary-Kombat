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
    const T = st.mts, swing = T && (st.limb === 'handFx' || st.move === 'swing');
    if (swing) { const hit = T[0] + T[1], mt = st.mt || 0;
      if (mt < hit) { const u = mt / hit; a = -2.2 + (0.4 + 2.2) * u * u; }
      else { const u = Math.min(1, (mt - hit) / (T[2] || 0.1)); a = 0.4 + (-1.25 - 0.4) * u; } }
    const w = J.AF.wr; g.save(); g.translate(w[0], w[1]); g.rotate(a); draw(g, len); g.restore();
  }
  return { held, aim, club, hat, hatF, fringeLine, mane, apeHead, BUCK, BUCKD, LEATHER };
})();
