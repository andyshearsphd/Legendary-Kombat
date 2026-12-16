// Legendary Kombat: home arenas added in the Dec 2026 playtest (the Alamo, the Wexford County woods, Leeds Point and
// a Fresno park, the Pecos River Canyon), plus rebuilt Flatwoods Hill, Oneida County Fair and Johnny Appleseed Park.
// js/stages.js merges these in; each still gets the shared gothic finish from js/stages3.js.
'use strict';
const STAGES4 = (() => {
  const { PI, H, AWX, BW, FY, rand, rr, shade, setSeed, vg, glow, speckle, stars, fog, vignette, pfloor, tree, moon } = STAGES.kit;
  const M = LKV.MOODS;
  // moods for the new arenas (sky stops, the main light, fog, grade, floor sheen, live touches)
  Object.assign(M, {
    alamo:    { sky: ['#060a20', '#141c44', '#3a2c58', '#8a4a48'], moon: [980, 46, 14, '#f4ecd8'], stars: 110, light: [980, 46, 'rgba(230,210,180,0.42)'], band: 'rgba(210,150,130,0.15)', fog: 'rgba(170,150,150,0.16)', grade: ['#3a3a8a', '#b06a4a'], sheen: 'rgba(240,200,160,0.12)', live: ['fireflies'] },
    wexford:  { sky: ['#02060e', '#071624', '#10283a', '#1e3c44'], moon: [300, 40, 16, '#eef4f0'], stars: 150, light: [300, 40, 'rgba(180,220,230,0.45)'], shafts: 6, band: 'rgba(110,170,190,0.14)', fog: 'rgba(120,160,170,0.2)', grade: ['#1a4a6a', '#2a5a3a'], sheen: 'rgba(160,210,220,0.12)', live: ['mist'] },
    leeds:    { sky: ['#04060e', '#0e1426', '#26263a', '#4a3a3a'], moon: [1010, 52, 12, '#f0e8e0'], stars: 120, light: [1010, 52, 'rgba(220,200,200,0.4)'], shafts: 3, band: 'rgba(180,140,150,0.14)', fog: 'rgba(170,160,170,0.2)', grade: ['#3a2a5a', '#7a4a3a'], sheen: 'rgba(230,220,200,0.14)', live: ['mist'] },
    pecos:    { sky: ['#0a0a22', '#2a1a3a', '#7a3a3a', '#d8803a'], stars: 40, light: [300, 120, 'rgba(255,170,90,0.42)'], band: 'rgba(240,150,80,0.2)', fog: 'rgba(200,140,100,0.16)', grade: ['#4a2a6a', '#d0803a'], sheen: 'rgba(255,190,130,0.14)', live: ['fireflies'] },
    fresno:   { sky: ['#050822', '#121a46', '#3a2456', '#a8543c'], stars: 50, light: [760, 120, 'rgba(255,190,120,0.42)'], band: 'rgba(230,140,90,0.18)', fog: 'rgba(180,140,150,0.16)', grade: ['#3a3aa0', '#c0703a'], sheen: 'rgba(255,200,150,0.14)', live: ['fireflies'] },
  });
  const sky = (B, id) => LKV.sky(B, id);
  const txt = (B, s, x, y, size, fill, font = 'Anton, Impact, sans-serif', align = 'center') => { B.font = `${size}px ${font}`; B.textAlign = align; B.textBaseline = 'middle'; B.fillStyle = fill; B.fillText(s, x, y); };

  // ---------- a pine (white pine, spruce or pitch pine) ----------
  function pine(B, x, base, h, c, kind = 'spruce') {
    if (kind === 'pitch') {
      // the Pine Barrens' pitch pine: a crooked trunk and ragged tufts of needles at the ends of twisted limbs
      B.strokeStyle = shade(c, 0.1); B.lineWidth = Math.max(2, h * 0.04); B.beginPath(); B.moveTo(x, base); B.quadraticCurveTo(x + rr(-10, 10), base - h * 0.5, x + rr(-6, 6), base - h); B.stroke();
      for (let i = 0; i < 7; i++) { const y = base - h * (0.4 + i * 0.09), sd = i % 2 ? 1 : -1, L = h * rr(0.15, 0.3), ex = x + sd * L, ey = y - rr(4, 14);
        B.lineWidth = 1.4; B.beginPath(); B.moveTo(x, y); B.quadraticCurveTo(x + sd * L * 0.5, y + 4, ex, ey); B.stroke();
        B.fillStyle = shade(c, rr(-0.1, 0.15)); for (let k = 0; k < 5; k++) { B.beginPath(); B.ellipse(ex + rr(-8, 8), ey + rr(-6, 4), rr(6, 11), rr(4, 7), 0, 0, PI * 2); B.fill(); } }
      return;
    }
    B.fillStyle = shade(c, -0.2); B.fillRect(x - h * 0.015, base - h * 0.25, h * 0.03, h * 0.25);
    const tiers = kind === 'white' ? 6 : 9;
    for (let i = 0; i < tiers; i++) { const t = i / tiers, w = h * (kind === 'white' ? 0.3 : 0.22) * (1 - t * 0.85), y = base - h * 0.12 - t * h * 0.86;
      B.fillStyle = shade(c, (i % 2 ? -0.06 : 0.04) + rr(-0.04, 0.04)); B.beginPath(); B.moveTo(x - w, y); B.lineTo(x + rr(-3, 3), y - h * (kind === 'white' ? 0.2 : 0.14)); B.lineTo(x + w, y + rr(-2, 3));
      if (kind === 'white') { B.lineTo(x + w * 0.6, y + 3); B.lineTo(x - w * 0.5, y + 4); } B.closePath(); B.fill(); }
  }

  // =====================================================================================
  // THE ALAMO: San Antonio, Texas. The mission church at night, as it stands today, a shrine. No pit, nothing staged.
  // The curved parapet was added by the U.S. Army in 1850; this is the church as people know it now.
  // =====================================================================================
  function alamo(B, F) {
    sky(B, 'alamo'); setSeed(401); stars(B, 60, 60);
    // the far city: low buildings and the odd lit window
    for (let i = 0; i < 26; i++) { const x = i * 52 + rr(-10, 10), h = rr(30, 80); B.fillStyle = '#0e1020'; B.fillRect(x, 186 - h, rr(30, 50), h); for (let k = 0; k < 4; k++) if (rand() < 0.4) { B.fillStyle = 'rgba(255,210,150,0.5)'; B.fillRect(x + rr(4, 26), 186 - h + rr(6, h - 8), 3, 4); } }
    // live oaks spreading either side
    const oak = (x, s) => { B.strokeStyle = '#120e0c'; B.lineWidth = 7 * s; B.beginPath(); B.moveTo(x, 186); B.quadraticCurveTo(x - 6 * s, 150, x + 10 * s, 128); B.stroke();
      for (let k = 0; k < 5; k++) { B.lineWidth = 3 * s; B.beginPath(); B.moveTo(x + 6 * s, 136); B.quadraticCurveTo(x + (k - 2) * 30 * s, 110, x + (k - 2) * 52 * s, 112 + Math.abs(k - 2) * 8); B.stroke(); }
      for (let k = 0; k < 26; k++) { B.fillStyle = shade('#1a2a18', rr(-0.2, 0.1)); B.beginPath(); B.ellipse(x + rr(-110, 110) * s, rr(82, 118), rr(16, 30) * s, rr(8, 14) * s, 0, 0, PI * 2); B.fill(); }
      for (let k = 0; k < 14; k++) { B.strokeStyle = 'rgba(140,150,130,0.5)'; B.lineWidth = 0.8; const mx = x + rr(-100, 100) * s, my = rr(104, 120); B.beginPath(); B.moveTo(mx, my); B.lineTo(mx + rr(-2, 2), my + rr(8, 18)); B.stroke(); } };
    oak(150, 1.1); oak(1150, 1.0);
    // the church: limestone, the two-tier carved front, four empty niches, the arched door, the curved parapet
    const cx = 700, base = 186, w = 260, top = 74, LS = '#b8a888';
    B.fillStyle = shade(LS, -0.35); B.fillRect(cx + w / 2 - 4, top + 26, 120, base - top - 26);   // the side wall running back
    for (let y = top + 30; y < base; y += 7) { B.fillStyle = 'rgba(0,0,0,0.12)'; B.fillRect(cx + w / 2 - 4, y, 120, 0.8); }
    const fr = B.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); fr.addColorStop(0, shade(LS, -0.15)); fr.addColorStop(0.5, LS); fr.addColorStop(1, shade(LS, -0.25));
    B.fillStyle = fr; B.beginPath(); B.moveTo(cx - w / 2, base); B.lineTo(cx - w / 2, top + 26);
    B.lineTo(cx - 70, top + 26); B.bezierCurveTo(cx - 64, top + 26, cx - 58, top + 4, cx - 40, top + 4); B.lineTo(cx - 22, top + 4); B.bezierCurveTo(cx - 12, top + 4, cx - 10, top - 10, cx, top - 10);
    B.bezierCurveTo(cx + 10, top - 10, cx + 12, top + 4, cx + 22, top + 4); B.lineTo(cx + 40, top + 4); B.bezierCurveTo(cx + 58, top + 4, cx + 64, top + 26, cx + 70, top + 26);
    B.lineTo(cx + w / 2, top + 26); B.lineTo(cx + w / 2, base); B.closePath(); B.fill();
    B.strokeStyle = shade(LS, -0.4); B.lineWidth = 1.2; B.stroke();
    // weathered stone courses and pocks
    for (let y = top + 30; y < base; y += 6) { B.fillStyle = 'rgba(60,50,40,0.12)'; B.fillRect(cx - w / 2, y, w, 0.7); }
    for (let i = 0; i < 160; i++) { B.fillStyle = `rgba(70,60,50,${rr(0.1, 0.3)})`; B.fillRect(cx + rr(-w / 2, w / 2), rr(top + 28, base), rr(1, 2.4), rr(1, 2)); }
    // pilasters
    for (const dx of [-112, -52, 52, 112]) { B.fillStyle = shade(LS, 0.08); B.fillRect(cx + dx - 6, top + 36, 12, base - top - 36); B.fillStyle = 'rgba(0,0,0,0.18)'; B.fillRect(cx + dx + 4, top + 36, 2, base - top - 36); }
    B.fillStyle = shade(LS, -0.2); B.fillRect(cx - w / 2, top + 98, w, 5);   // the cornice between the tiers
    // four niches, two up and two down, empty
    const niche = (x, y) => { B.fillStyle = '#2a221a'; B.beginPath(); B.moveTo(x - 9, y + 30); B.lineTo(x - 9, y + 6); B.arc(x, y + 6, 9, PI, 0); B.lineTo(x + 9, y + 30); B.closePath(); B.fill(); B.fillStyle = shade(LS, -0.1); B.fillRect(x - 11, y + 30, 22, 3); };
    niche(cx - 82, top + 54); niche(cx + 82, top + 54); niche(cx - 82, top + 122); niche(cx + 82, top + 122);
    // the upper window and the arched doorway with its carved surround
    B.fillStyle = '#1a140e'; B.beginPath(); B.moveTo(cx - 12, top + 88); B.lineTo(cx - 12, top + 56); B.arc(cx, top + 56, 12, PI, 0); B.lineTo(cx + 12, top + 88); B.fill();
    B.fillStyle = 'rgba(255,200,130,0.35)'; B.fillRect(cx - 8, top + 64, 16, 20);
    B.fillStyle = shade(LS, 0.1); B.beginPath(); B.moveTo(cx - 34, base); B.lineTo(cx - 34, top + 140); B.arc(cx, top + 140, 34, PI, 0); B.lineTo(cx + 34, base); B.fill();
    B.fillStyle = '#20180e'; B.beginPath(); B.moveTo(cx - 24, base); B.lineTo(cx - 24, top + 142); B.arc(cx, top + 142, 24, PI, 0); B.lineTo(cx + 24, base); B.fill();
    B.fillStyle = '#3a2614'; B.fillRect(cx - 22, top + 146, 21, base - top - 146); B.fillRect(cx + 1, top + 146, 21, base - top - 146);
    for (let y = top + 150; y < base; y += 8) for (const x of [cx - 18, cx - 8, cx + 6, cx + 16]) { B.fillStyle = '#c8a040'; B.fillRect(x, y, 1.6, 1.6); }
    // soft uplight on the front, as at night
    const ul = B.createLinearGradient(0, base, 0, top); ul.addColorStop(0, 'rgba(255,220,160,0.22)'); ul.addColorStop(1, 'rgba(255,220,160,0)'); B.fillStyle = ul; B.fillRect(cx - w / 2, top - 10, w, base - top + 10);
    // the low limestone wall and the plaza lamps
    B.fillStyle = shade(LS, -0.3); B.fillRect(0, 176, cx - w / 2 - 20, 10); B.fillRect(cx + w / 2 + 130, 176, BW, 10);
    for (const x of [380, 1010]) { B.fillStyle = '#0c0c0e'; B.fillRect(x - 1.4, 120, 2.8, 66); B.fillRect(x - 6, 116, 12, 5); glow(B, x, 114, 34, 'rgba(255,210,150,0.5)', 1); B.fillStyle = '#ffe6b8'; B.fillRect(x - 3, 108, 6, 8); }
    fog(B, 160, 30, 'rgba(150,130,140,0.2)'); vignette(B, BW);
    // the plaza: big pale flagstones
    pfloor(F, 'plain', '#6a6050', '#3a3428', { rows: 8 });
    setSeed(402); for (let i = 0; i < 90; i++) { F.strokeStyle = 'rgba(30,26,20,0.35)'; F.lineWidth = 0.8; const x = rr(0, AWX), y = rr(FY + 2, H); F.strokeRect(x, y, rr(18, 40), rr(5, 10)); }
  }

  // =====================================================================================
  // WEXFORD COUNTY WOODS: northern Michigan at night. Dense pines, deadfall, ferns, mossy rocks and an old logging two-track.
  // =====================================================================================
  function wexford(B, F) {
    sky(B, 'wexford'); setSeed(411);
    // four layers of pines, far to near, each darker and taller
    const layers = [[118, 60, '#16303a', 40, 70], [142, 46, '#10242a', 60, 100], [166, 34, '#0a1a1c', 90, 140], [190, 18, '#050e0e', 130, 190]];
    for (const [y, n, c, h0, h1] of layers) for (let i = 0; i < n; i++) pine(B, rr(-20, BW + 20), y, rr(h0, h1), c, rand() < 0.25 ? 'white' : 'spruce');
    // the two-track running back into the woods between the trunks
    B.fillStyle = 'rgba(60,54,40,0.55)'; B.beginPath(); B.moveTo(560, 190); B.lineTo(620, 150); B.lineTo(660, 150); B.lineTo(760, 190); B.fill();
    B.fillStyle = 'rgba(30,40,24,0.7)'; B.beginPath(); B.moveTo(640, 190); B.lineTo(637, 150); B.lineTo(643, 150); B.lineTo(668, 190); B.fill();
    // deadfall: fallen trunks with broken limbs, mossy rocks, ferns
    for (const [x, y, L, a] of [[140, 180, 160, -0.08], [880, 184, 200, 0.06], [420, 176, 90, 0.12]]) {
      B.save(); B.translate(x, y); B.rotate(a); B.fillStyle = '#2a2016'; B.fillRect(0, -7, L, 9); B.fillStyle = 'rgba(80,110,50,0.5)'; B.fillRect(0, -7, L, 2.4);
      B.fillStyle = '#4a3a28'; B.beginPath(); B.ellipse(L, -2.5, 3, 4.5, 0, 0, PI * 2); B.fill();
      B.strokeStyle = '#2a2016'; B.lineWidth = 2; for (let k = 1; k < 5; k++) { B.beginPath(); B.moveTo(k * L / 5, -6); B.lineTo(k * L / 5 + rr(-6, 10), -rr(14, 24)); B.stroke(); } B.restore(); }
    for (let i = 0; i < 9; i++) { const x = rr(0, BW), r = rr(8, 18); B.fillStyle = '#2a2e2a'; B.beginPath(); B.ellipse(x, 188, r * 1.3, r, 0, PI, 0); B.fill(); B.fillStyle = 'rgba(70,110,50,0.6)'; B.beginPath(); B.ellipse(x - r * 0.2, 188 - r * 0.8, r, r * 0.35, 0, 0, PI * 2); B.fill(); }
    for (let i = 0; i < 40; i++) { const x = rr(0, BW), y = rr(180, 190), s = rr(8, 16); B.strokeStyle = shade('#2a4a24', rr(-0.2, 0.2)); B.lineWidth = 1; for (let f = 0; f < 5; f++) { const a = -PI / 2 + (f - 2) * 0.5; B.beginPath(); B.moveTo(x, y); B.quadraticCurveTo(x + Math.cos(a) * s * 0.5, y - s * 0.7, x + Math.cos(a) * s, y + Math.sin(a) * s * 0.5); B.stroke(); } }
    // a deer-hunting blind on a far trunk
    B.fillStyle = '#1a1610'; B.fillRect(1040, 124, 26, 18); B.fillStyle = '#0a0806'; B.fillRect(1046, 128, 14, 5); B.fillRect(1052, 142, 2, 44);
    fog(B, 150, 50, 'rgba(110,150,160,0.24)'); vignette(B, BW);
    // the forest floor: needles, the two ruts of the track
    pfloor(F, 'plain', '#2a2418', '#120e08', { rows: 8 });
    setSeed(412); for (let i = 0; i < 260; i++) { F.strokeStyle = `rgba(${rr(120, 160) | 0},${rr(80, 100) | 0},50,0.35)`; F.lineWidth = 0.6; const x = rr(0, AWX), y = rr(FY, H); F.beginPath(); F.moveTo(x, y); F.lineTo(x + rr(-4, 4), y + rr(-1, 1)); F.stroke(); }
    for (const dx of [-60, 60]) { F.fillStyle = 'rgba(70,60,44,0.45)'; F.beginPath(); F.moveTo(AWX / 2 + dx - 14, FY); F.lineTo(AWX / 2 + dx * 3 - 30, H); F.lineTo(AWX / 2 + dx * 3 + 30, H); F.lineTo(AWX / 2 + dx + 14, FY); F.fill(); }
  }

  // =====================================================================================
  // LEEDS POINT: the Pine Barrens, New Jersey. A ruined colonial cabin, a standing chimney, pitch pines, white sugar sand.
  // =====================================================================================
  function leeds(B, F) {
    sky(B, 'leeds'); setSeed(421);
    // the salt marsh and the bay far off, flat and silver
    B.fillStyle = '#1a2026'; B.fillRect(0, 150, BW, 40); for (let i = 0; i < 40; i++) { B.fillStyle = 'rgba(200,200,220,0.16)'; B.fillRect(rr(0, BW), rr(152, 168), rr(10, 40), 0.8); }
    for (let i = 0; i < 30; i++) pine(B, rr(-20, BW + 20), 160, rr(40, 70), '#0e1414', 'pitch');
    for (let i = 0; i < 14; i++) pine(B, rr(-20, BW + 20), 190, rr(90, 150), '#080c0c', 'pitch');
    // the ruined cabin: sagging log walls, a fallen roof, the brick chimney still standing
    const x = 720;
    B.fillStyle = '#4a3a2a'; B.beginPath(); B.moveTo(x - 90, 186); B.lineTo(x - 90, 140); B.lineTo(x - 20, 132); B.lineTo(x + 70, 150); B.lineTo(x + 80, 186); B.fill();
    for (let y = 140; y < 186; y += 6) { B.fillStyle = 'rgba(0,0,0,0.3)'; B.fillRect(x - 90, y, 170, 1); }
    B.fillStyle = '#5a4430'; B.beginPath(); B.moveTo(x - 100, 142); B.lineTo(x - 30, 112); B.lineTo(x - 8, 128); B.lineTo(x - 70, 150); B.fill();   // what's left of the roof
    B.save(); B.translate(x + 10, 150); B.rotate(0.5); B.fillStyle = '#241c14'; B.fillRect(0, 0, 70, 8); B.restore();   // a collapsed rafter
    B.fillStyle = '#070504'; B.fillRect(x - 60, 152, 16, 34); B.fillRect(x - 10, 148, 12, 10);
    B.fillStyle = '#5a2a1e'; B.fillRect(x + 76, 96, 20, 90); for (let y = 98; y < 186; y += 4) { B.fillStyle = 'rgba(0,0,0,0.25)'; B.fillRect(x + 76, y, 20, 0.8); B.fillRect(x + 76 + ((y / 4) % 2) * 10, y, 0.8, 4); }
    B.fillStyle = '#4a2218'; B.beginPath(); B.moveTo(x + 74, 96); B.lineTo(x + 80, 90); B.lineTo(x + 92, 92); B.lineTo(x + 98, 96); B.fill();
    // hoofprints in the sand by the door
    for (let i = 0; i < 6; i++) { B.fillStyle = 'rgba(40,30,20,0.6)'; B.beginPath(); B.ellipse(x - 130 + i * 18, 184 - (i % 2) * 2, 3, 1.6, 0, 0, PI * 2); B.fill(); }
    fog(B, 150, 50, 'rgba(160,150,170,0.26)'); vignette(B, BW);
    // white sugar sand with pine needles and scrub oak
    pfloor(F, 'plain', '#b8ac90', '#6a604c', { rows: 8 });
    setSeed(422); speckle(F, 0, FY, AWX, H - FY, 1400, 0.6, 0.08);
    for (let i = 0; i < 18; i++) { const x = rr(0, AWX), y = rr(FY + 2, H); F.strokeStyle = shade('#3a4020', rr(-0.2, 0.2)); F.lineWidth = 1; for (let k = 0; k < 6; k++) { F.beginPath(); F.moveTo(x, y); F.lineTo(x + rr(-8, 8), y - rr(3, 9)); F.stroke(); } }
  }

  // =====================================================================================
  // FRESNO PARK: a city park at night, the downtown skyline behind: the Pacific Southwest Building (1925, 15 stories, a
  // spire on top), the red-brick Old Fresno Water Tower (1894) and the neon of the Tower Theatre. Shapes are simplified.
  // =====================================================================================
  function fresno(B, F) {
    sky(B, 'fresno'); setSeed(431); stars(B, 40, 50);
    // the skyline
    const bl = (x, w, h, c, lit = 0.35) => { B.fillStyle = c; B.fillRect(x, 186 - h, w, h); for (let yy = 186 - h + 6; yy < 180; yy += 7) for (let xx = x + 4; xx < x + w - 4; xx += 7) if (rand() < lit) { B.fillStyle = 'rgba(255,220,150,0.55)'; B.fillRect(xx, yy, 3, 3.4); } };
    for (let i = 0; i < 18; i++) bl(i * 74 + rr(-10, 10), rr(30, 50), rr(30, 70), '#141428', 0.25);
    bl(300, 60, 96, '#1a1830'); bl(860, 70, 104, '#181630'); bl(980, 50, 80, '#1a1a32');
    // the Pacific Southwest Building: a stepped crown and a spire
    const px = 600; bl(px, 64, 130, '#24203a', 0.4); B.fillStyle = '#2a2642'; B.fillRect(px + 6, 186 - 146, 52, 16); B.fillRect(px + 16, 186 - 160, 32, 14); B.fillRect(px + 26, 186 - 172, 12, 12);
    B.fillStyle = '#1a1830'; B.beginPath(); B.moveTo(px + 30, 186 - 172); B.lineTo(px + 32, 186 - 204); B.lineTo(px + 34, 186 - 172); B.fill(); glow(B, px + 32, 186 - 204, 10, 'rgba(255,80,60,0.8)', 1);
    // the water tower: a round red-brick tower with a conical roof and arched windows
    const wx = 470; B.fillStyle = '#5a2a22'; B.fillRect(wx - 16, 106, 32, 80); B.fillStyle = '#4a221c'; B.fillRect(wx + 6, 106, 10, 80);
    B.fillStyle = '#6a3226'; B.fillRect(wx - 19, 100, 38, 8); B.fillStyle = '#3a2a30'; B.beginPath(); B.moveTo(wx - 20, 100); B.lineTo(wx, 72); B.lineTo(wx + 20, 100); B.fill();
    for (const yy of [124, 150]) for (const dx of [-8, 4]) { B.fillStyle = 'rgba(255,200,130,0.5)'; B.beginPath(); B.moveTo(dx + wx, yy + 10); B.lineTo(dx + wx, yy + 3); B.arc(dx + wx + 2.5, yy + 3, 2.5, PI, 0); B.lineTo(dx + wx + 5, yy + 10); B.fill(); }
    // the Tower Theatre's neon tower
    const tt = 1120; B.fillStyle = '#20182a'; B.fillRect(tt - 7, 110, 14, 76); B.fillStyle = '#1a1424'; B.fillRect(tt - 40, 150, 80, 36);
    B.strokeStyle = 'rgba(255,90,170,0.9)'; B.lineWidth = 1.2; B.strokeRect(tt - 5, 114, 10, 60); glow(B, tt, 140, 30, 'rgba(255,90,170,0.35)', 1); txt(B, 'TOWER', tt, 160, 9, '#7af0ff');
    // the park: big sycamores, lamp posts, a bench, the lawn
    const syc = (x, h) => { B.strokeStyle = '#c8bca8'; B.lineWidth = h * 0.05; B.beginPath(); B.moveTo(x, 190); B.quadraticCurveTo(x + 6, 190 - h * 0.5, x - 4, 190 - h * 0.7); B.stroke();
      for (let k = 0; k < 18; k++) { B.fillStyle = shade('#1a2a1a', rr(-0.2, 0.1)); B.beginPath(); B.arc(x + rr(-h * 0.4, h * 0.4), 190 - h * rr(0.6, 1.0), h * rr(0.12, 0.2), 0, PI * 2); B.fill(); } };
    syc(90, 160); syc(270, 120); syc(1000, 140); syc(1210, 170);
    for (const x of [380, 760, 900]) { B.fillStyle = '#0c0c10'; B.fillRect(x - 1.3, 132, 2.6, 54); B.beginPath(); B.arc(x, 130, 5, 0, PI * 2); B.fill(); glow(B, x, 130, 30, 'rgba(255,230,180,0.5)', 1); B.fillStyle = '#fff0d0'; B.beginPath(); B.arc(x, 130, 3, 0, PI * 2); B.fill(); }
    B.fillStyle = '#1a1410'; B.fillRect(800, 174, 40, 3); B.fillRect(800, 168, 40, 2); B.fillRect(802, 177, 2, 9); B.fillRect(836, 177, 2, 9);
    fog(B, 160, 30, 'rgba(170,140,150,0.2)'); vignette(B, BW);
    pfloor(F, 'plain', '#24301c', '#10160c', { rows: 8 });
    setSeed(432); for (let i = 0; i < 260; i++) { F.fillStyle = 'rgba(70,100,50,0.4)'; F.fillRect(rr(0, AWX), rr(FY, H), 1, 3); }
    F.fillStyle = 'rgba(160,150,130,0.3)'; F.beginPath(); F.moveTo(AWX * 0.42, FY); F.lineTo(AWX * 0.58, FY); F.lineTo(AWX * 0.7, H); F.lineTo(AWX * 0.3, H); F.fill();   // a walking path
  }

  // =====================================================================================
  // PECOS RIVER CANYON: West Texas at dusk. Layered limestone canyon walls, the Pecos far below, desert scrub, and a
  // tornado on the horizon (the one Pecos Bill rode).
  // =====================================================================================
  function pecos(B, F) {
    sky(B, 'pecos'); setSeed(441); stars(B, 30, 40);
    // the far mesas, flat-topped, purple in the dusk
    B.fillStyle = '#3a2440'; B.beginPath(); B.moveTo(0, 130); for (const [x, y] of [[90, 130], [110, 104], [300, 104], [330, 128], [520, 128], [540, 112], [700, 112], [730, 132], [980, 132], [1000, 100], [1180, 100], [1210, 126], [BW, 126]]) B.lineTo(x, y); B.lineTo(BW, 200); B.lineTo(0, 200); B.fill();
    // the tornado on the horizon: a dark funnel from the cloud base down to a dust skirt
    const tx = 720; B.fillStyle = 'rgba(60,50,60,0.9)'; B.beginPath(); B.ellipse(tx + 40, 40, 160, 22, 0, 0, PI * 2); B.fill();
    for (let i = 0; i < 30; i++) { const u = i / 30, y = 52 + u * 74, w = 26 - u * 22 + Math.sin(u * 9) * 2, x = tx + Math.sin(u * 3.2) * 18; B.fillStyle = `rgba(110,96,100,${0.9 - u * 0.2})`; B.beginPath(); B.ellipse(x, y, w, 3.4, 0, 0, PI * 2); B.fill(); }
    B.fillStyle = 'rgba(120,90,70,0.45)'; B.beginPath(); B.ellipse(tx + 4, 128, 30, 7, 0, 0, PI * 2); B.fill();
    // the canyon: two banded limestone walls dropping to the river, near the edges
    const wall = (x0, x1, top, dir) => { for (let b = 0; b < 7; b++) { const y = top + b * 10, c = ['#9a5a3a', '#b8764a', '#8a4a30', '#c88a58', '#7a4030', '#a86a42', '#6a3628'][b];
        B.fillStyle = c; B.beginPath(); B.moveTo(x0, y); for (let x = x0; dir > 0 ? x <= x1 : x >= x1; x += dir * 12) B.lineTo(x + rr(-2, 2), y + rr(-2, 2) + (x - x0) * dir * 0.02 * b); B.lineTo(x1, y + 14); B.lineTo(x0, y + 14); B.fill(); }
      B.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 26; i++) B.fillRect(rr(Math.min(x0, x1), Math.max(x0, x1)), top + rr(0, 70), rr(1, 2), rr(6, 16)); };
    wall(0, 420, 110, 1); wall(BW, 860, 116, -1);
    // the cliff faces dropping into the gorge: jagged edges, shadowed, with fallen talus at the foot
    for (const [ex, dir] of [[420, 1], [860, -1]]) { B.fillStyle = '#4a2418'; B.beginPath(); B.moveTo(ex - dir * 30, 110); for (let y = 110; y <= 190; y += 8) B.lineTo(ex + dir * (rr(-6, 10) + (y - 110) * 0.35), y); B.lineTo(ex - dir * 30, 190); B.fill();
      for (let i = 0; i < 10; i++) { B.fillStyle = '#6a3a26'; B.beginPath(); B.ellipse(ex + dir * rr(10, 50), rr(178, 188), rr(3, 7), rr(2, 4), 0, 0, PI * 2); B.fill(); } }
    // the Pecos down in the gorge, a thin bright ribbon
    B.fillStyle = '#4a2a20'; B.fillRect(420, 150, 440, 40); B.fillStyle = '#c8a070'; B.beginPath(); B.moveTo(420, 176); B.quadraticCurveTo(640, 166, 860, 178); B.lineTo(860, 184); B.quadraticCurveTo(640, 172, 420, 182); B.fill();
    // desert scrub on the rim: prickly pear, yucca, mesquite, a longhorn skull
    const pear = (x, y) => { for (const [dx, dy, r] of [[0, 0, 6], [6, -8, 5], [-6, -9, 5], [2, -16, 4]]) { B.fillStyle = '#3a5a2a'; B.beginPath(); B.ellipse(x + dx, y + dy, r * 0.8, r, 0, 0, PI * 2); B.fill(); } B.fillStyle = '#c83a5a'; B.fillRect(x + 4, y - 20, 2, 2); };
    const yucca = (x, y) => { B.strokeStyle = '#4a6a3a'; B.lineWidth = 1.4; for (let i = 0; i < 12; i++) { const a = -PI / 2 + (i - 5.5) * 0.18; B.beginPath(); B.moveTo(x, y); B.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16); B.stroke(); } B.strokeStyle = '#3a2a18'; B.beginPath(); B.moveTo(x, y - 14); B.lineTo(x + 2, y - 40); B.stroke(); for (let i = 0; i < 6; i++) { B.fillStyle = '#e8e0c0'; B.fillRect(x + 1 + rr(-3, 3), y - 40 + i * 4, 2, 2); } };
    const mesq = (x, y, s2) => { B.strokeStyle = '#2a1e14'; B.lineWidth = 2 * s2; for (let i = 0; i < 4; i++) { B.beginPath(); B.moveTo(x, y); B.quadraticCurveTo(x + (i - 1.5) * 10 * s2, y - 20 * s2, x + (i - 1.5) * 18 * s2, y - 32 * s2); B.stroke(); } for (let i = 0; i < 14; i++) { B.fillStyle = 'rgba(70,80,40,0.8)'; B.beginPath(); B.ellipse(x + rr(-28, 28) * s2, y - rr(24, 40) * s2, 6 * s2, 3 * s2, 0, 0, PI * 2); B.fill(); } };
    mesq(130, 186, 1.2); mesq(1150, 186, 1.3); pear(330, 186); pear(980, 184); yucca(240, 186); yucca(1060, 186); pear(560, 188); yucca(760, 188);
    B.fillStyle = '#e8e0d0'; B.beginPath(); B.ellipse(700, 184, 6, 4, 0, 0, PI * 2); B.fill(); B.strokeStyle = '#e8e0d0'; B.lineWidth = 2; B.beginPath(); B.moveTo(694, 182); B.quadraticCurveTo(680, 176, 670, 180); B.moveTo(706, 182); B.quadraticCurveTo(720, 176, 730, 180); B.stroke();
    fog(B, 150, 30, 'rgba(200,130,90,0.2)'); vignette(B, BW);
    // the floor: red caliche and rock
    pfloor(F, 'plain', '#7a4a30', '#3a2014', { rows: 8 });
    setSeed(442); speckle(F, 0, FY, AWX, H - FY, 1200, 0.5, 0.1); for (let i = 0; i < 40; i++) { F.fillStyle = shade('#6a4030', rr(-0.2, 0.2)); F.beginPath(); F.ellipse(rr(0, AWX), rr(FY + 4, H), rr(4, 10), rr(2, 4), 0, 0, PI * 2); F.fill(); }
  }

  // =====================================================================================
  // FLATWOODS HILL 1952 (rebuilt): the fight is up on the hill. The ground climbs from the misty valley and the farm on the
  // left to the summit on the right, where the pulsing light marks the spot the "meteor" came down.
  // =====================================================================================
  function flatwoods(B, F) {
    LKV.sky(B, 'flatwoods'); setSeed(241); stars(B, 120, 90);
    // far ridges, low and pale, out past the valley
    B.fillStyle = '#16261c'; B.beginPath(); B.moveTo(0, 140); B.quadraticCurveTo(200, 124, 420, 138); B.quadraticCurveTo(560, 146, 700, 140); B.lineTo(700, 200); B.lineTo(0, 200); B.fill();
    // the valley down on the left, misty, and the Fisher farm in it: a lit window, the barn, fence lines
    B.fillStyle = '#122016'; B.fillRect(0, 160, 760, 40);
    B.fillStyle = '#1e1a14'; B.fillRect(150, 162, 22, 12); B.beginPath(); B.moveTo(147, 162); B.lineTo(161, 154); B.lineTo(175, 162); B.fill(); B.fillStyle = '#ffd890'; B.fillRect(156, 166, 4, 4); glow(B, 158, 168, 14, 'rgba(255,210,140,0.45)', 1);
    B.fillStyle = '#2a120c'; B.fillRect(186, 160, 18, 14); B.beginPath(); B.moveTo(184, 160); B.lineTo(195, 153); B.lineTo(206, 160); B.fill();
    for (let x = 60; x < 400; x += 9) { B.fillStyle = '#1a140e'; B.fillRect(x, 174, 1, 3); }
    fog(B, 150, 30, 'rgba(130,190,130,0.45)', 760);
    // the hill: the ground rises from the valley on the left, under the fight, up to the summit on the right
    const crest = x => 196 - 100 * Math.pow(Math.min(1, Math.max(0, (x - 260) / 900)), 0.8);
    const gr = B.createLinearGradient(0, 100, 0, 200); gr.addColorStop(0, '#5a8a44'); gr.addColorStop(0.5, '#365a2a'); gr.addColorStop(1, '#1a2a12');
    B.fillStyle = gr; B.beginPath(); B.moveTo(0, 210); for (let x = 0; x <= BW; x += 10) B.lineTo(x, crest(x)); B.lineTo(BW, 210); B.fill();
    B.strokeStyle = 'rgba(190,240,150,0.8)'; B.lineWidth = 2.2; B.beginPath(); for (let x = 260; x <= BW; x += 10) B.lineTo(x, crest(x)); B.stroke();   // the rim lit by the mist
    // grass tufts and brush along the slope, a few scrub trees up top
    for (let i = 0; i < 140; i++) { const x = rr(260, BW), y = crest(x) + rr(1, 40); if (y > 196) continue; B.strokeStyle = shade('#3a5a2a', rr(-0.3, 0.1)); B.lineWidth = 0.8; B.beginPath(); B.moveTo(x, y); B.lineTo(x + rr(-2, 2), y - rr(3, 7)); B.stroke(); }
    for (const x of [1000, 1120, 1240]) tree(B, x, crest(x) + 4, rr(40, 60), '#0c160c');
    // the pulsing light on the summit where the "meteor" came down
    const lx = 1180, ly = crest(lx) - 6; glow(B, lx, ly, 70, 'rgba(255,110,60,0.5)', 1); B.fillStyle = 'rgba(255,170,100,0.95)'; B.beginPath(); B.arc(lx, ly, 4.4, 0, PI * 2); B.fill();
    // the split-rail fence running up the slope
    for (let x = 300; x <= BW; x += 54) { const y = crest(x) + 10, x2 = x + 54, y2 = crest(x2) + 10; B.strokeStyle = '#3a2c1e'; B.lineWidth = 2.6; B.beginPath(); B.moveTo(x, y); B.lineTo(x, y - 20); B.stroke();
      B.lineWidth = 1.8; B.beginPath(); B.moveTo(x, y - 15); B.lineTo(x2, y2 - 15); B.moveTo(x, y - 7); B.lineTo(x2, y2 - 7); B.stroke(); }
    fog(B, 172, 24, 'rgba(140,190,140,0.3)'); vignette(B, BW);
    // the floor: rough hillside grass
    pfloor(F, 'plain', '#26301e', '#0c120a', { rows: 8 });
    setSeed(242); for (let i = 0; i < 200; i++) { F.fillStyle = 'rgba(80,110,55,0.5)'; const x = rr(0, AWX), y = rr(FY, H); F.fillRect(x, y - 4, 1, 4); }
  }

  // =====================================================================================
  // ONEIDA COUNTY FAIR 1896 (rebuilt): torchlit midway, the Hodag exhibit tent, sideshow banners, booths and a crowd.
  // No electric lights: torches, lanterns and bonfire glow only.
  // =====================================================================================
  function oneida(B, F) {
    LKV.sky(B, 'oneida'); setSeed(251); stars(B, 70, 50);
    for (let i = 0; i < 40; i++) pine(B, rr(-20, BW + 20), 130, rr(40, 70), '#0c120e');
    // a Ferris-wheel-free midway: a big canvas pavilion far back, booths with striped awnings
    B.fillStyle = '#3a2a22'; B.beginPath(); B.moveTo(140, 150); B.lineTo(220, 104); B.lineTo(300, 150); B.fill(); B.beginPath(); B.moveTo(980, 150); B.lineTo(1070, 98); B.lineTo(1160, 150); B.fill();
    for (const x of [120, 280, 960, 1130]) { B.fillStyle = '#2a1e16'; B.fillRect(x, 140, 70, 46); for (let k = 0; k < 7; k++) { B.fillStyle = k % 2 ? '#7a1a14' : '#d8ccb0'; B.beginPath(); B.moveTo(x - 6 + k * 12, 140); B.lineTo(x + 6 + k * 12, 140); B.lineTo(x + 6 + k * 12, 128); B.lineTo(x - 6 + k * 12, 128); B.fill(); }
      B.fillStyle = 'rgba(255,190,110,0.35)'; B.fillRect(x + 6, 150, 58, 20); }
    txt(B, 'LEMONADE 5c', 155, 134, 8, '#2a0a06'); txt(B, 'TAFFY', 315, 134, 8, '#2a0a06'); txt(B, 'GUESS YOUR WEIGHT', 995, 134, 7, '#2a0a06'); txt(B, 'PIES', 1165, 134, 8, '#2a0a06');
    // sideshow banners on poles, painted canvas
    const banner = (x, y, w, h, title, sub, bg) => { B.fillStyle = '#1a1208'; B.fillRect(x - 2, y - 6, 2, 80); B.fillRect(x + w, y - 6, 2, 80);
      B.fillStyle = bg; B.fillRect(x, y, w, h); B.strokeStyle = '#d8b050'; B.lineWidth = 2; B.strokeRect(x + 3, y + 3, w - 6, h - 6);
      txt(B, title, x + w / 2, y + h * 0.36, 11, '#f4e4b0', 'Georgia, "Times New Roman", serif'); txt(B, sub, x + w / 2, y + h * 0.72, 8, '#f4e4b0', 'Georgia, "Times New Roman", serif'); };
    banner(372, 70, 96, 46, 'STRONGMAN', 'Lifts a Horse', '#5a1a1a'); banner(812, 70, 96, 46, 'FIRE EATER', 'Direct from Milwaukee', '#1a3a5a');
    // the Hodag exhibit tent, its sign done up proper
    const tx = 640; B.fillStyle = '#6a2a22'; B.beginPath(); B.moveTo(tx - 170, 186); B.lineTo(tx - 140, 122); B.lineTo(tx, 82); B.lineTo(tx + 140, 122); B.lineTo(tx + 170, 186); B.fill();
    for (let i = -3; i <= 3; i++) { B.fillStyle = 'rgba(240,220,190,0.18)'; B.beginPath(); B.moveTo(tx, 82); B.lineTo(tx + i * 48, 186); B.lineTo(tx + i * 48 + 16, 186); B.fill(); }
    B.fillStyle = '#d8ccb0'; B.beginPath(); B.moveTo(tx - 3, 82); B.lineTo(tx - 3, 66); B.lineTo(tx + 14, 70); B.lineTo(tx - 1, 74); B.fill();
    B.fillStyle = '#050304'; B.beginPath(); B.moveTo(tx - 32, 186); B.lineTo(tx, 132); B.lineTo(tx + 32, 186); B.fill();
    for (const dx of [-5, 5]) { B.fillStyle = '#ffd030'; B.fillRect(tx + dx - 1.5, 162, 3, 2); }
    B.fillStyle = '#e8dcb0'; B.fillRect(tx - 112, 96, 224, 30); B.strokeStyle = '#5a0a0a'; B.lineWidth = 2; B.strokeRect(tx - 108, 99, 216, 24);
    txt(B, 'SEE THE HODAG', tx, 108, 14, '#5a0a0a', 'Georgia, "Times New Roman", serif'); txt(B, 'Captured Alive at Rhinelander  ~  10 Cents', tx, 119, 7, '#2a0a06', 'Georgia, "Times New Roman", serif');
    // torches all along the midway
    for (const x of [60, 210, 350, 480, 800, 930, 1070, 1230]) { B.fillStyle = '#1a1208'; B.fillRect(x - 1.5, 130, 3, 56); glow(B, x, 124, 34, 'rgba(255,150,50,0.5)', 1);
      B.fillStyle = '#ffb040'; B.beginPath(); B.moveTo(x - 4, 130); B.quadraticCurveTo(x - 2, 116, x + 1, 112); B.quadraticCurveTo(x + 3, 120, x + 4, 130); B.fill(); B.fillStyle = '#fff0a0'; B.beginPath(); B.ellipse(x, 126, 1.6, 3, 0, 0, PI * 2); B.fill(); }
    // a packed crowd in 1890s dress: bowlers, bonnets, shawls, kids on shoulders
    setSeed(253);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 40; i++) { const x = rr(0, BW), y = 186 - row * 4; if (Math.abs(x - tx) < 60) continue;
      const c = shade(['#1e1612', '#16121a', '#221a14', '#14181a'][i % 4], row * -0.1), h = rr(26, 34);
      B.fillStyle = c; B.fillRect(x - 5, y - h, 10, h); B.beginPath(); B.moveTo(x - 7, y); B.lineTo(x - 5, y - h * 0.5); B.lineTo(x + 5, y - h * 0.5); B.lineTo(x + 7, y); B.fill();
      B.fillStyle = '#c8a088'; B.beginPath(); B.arc(x, y - h - 4, 4.2, 0, PI * 2); B.fill();
      B.fillStyle = '#0e0a08'; if (i % 3 === 0) { B.fillRect(x - 6, y - h - 7, 12, 1.6); B.beginPath(); B.arc(x, y - h - 7, 4, PI, 0); B.fill(); } else if (i % 3 === 1) { B.beginPath(); B.arc(x, y - h - 5, 5.4, PI * 0.9, PI * 2.1); B.fill(); } }
    fog(B, 150, 40, 'rgba(120,90,80,0.24)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a2e20', '#1a140a', { rows: 8 });
    speckle(F, 0, FY, AWX, H - FY, 1600, 0.5, 0.08);
    setSeed(254); for (let i = 0; i < 20; i++) { F.fillStyle = 'rgba(200,180,140,0.35)'; F.fillRect(rr(0, AWX), rr(FY + 4, H), 3, 1.2); }   // straw
  }

  // =====================================================================================
  // JOHNNY APPLESEED PARK (rebuilt): Archer Park, Fort Wayne, Indiana, with more orchard and downtown Fort Wayne behind:
  // the Allen County Courthouse dome, the 1930 Art Deco Lincoln Tower, the PNC Center and the 27-story Indiana Michigan
  // Power Center. Shapes are simplified silhouettes.
  // =====================================================================================
  function appleseed(B, F) {
    LKV.sky(B, 'appleseed'); setSeed(151); stars(B, 80, 60); moon(B, 160, 36, 13, '#e8dcc8');
    // the skyline, small and far
    const sk = '#161628', lit = (x, w, top, p = 0.3) => { for (let yy = top + 4; yy < 150; yy += 5) for (let xx = x + 3; xx < x + w - 3; xx += 5) if (rand() < p) { B.fillStyle = 'rgba(255,220,150,0.5)'; B.fillRect(xx, yy, 2, 2.4); } };
    for (let i = 0; i < 16; i++) { const x = 680 + i * 26 + rr(-6, 6), h = rr(14, 34); B.fillStyle = sk; B.fillRect(x, 150 - h, rr(16, 24), h); }
    // Indiana Michigan Power Center: the tallest, a sheer tower
    B.fillStyle = '#1a1a30'; B.fillRect(880, 62, 34, 88); B.fillStyle = 'rgba(120,140,190,0.12)'; B.fillRect(880, 62, 12, 88); lit(880, 34, 62, 0.35);
    // PNC Center: a slab
    B.fillStyle = sk; B.fillRect(830, 84, 38, 66); lit(830, 38, 84, 0.3);
    // Lincoln Tower: Art Deco setbacks and a small crown
    B.fillStyle = '#1e1c30'; B.fillRect(950, 92, 26, 58); B.fillRect(954, 82, 18, 10); B.fillRect(958, 74, 10, 8); B.beginPath(); B.moveTo(959, 74); B.lineTo(963, 62); B.lineTo(967, 74); B.fill(); lit(950, 26, 92, 0.3);
    // the courthouse dome and its statue
    B.fillStyle = '#1c1a2c'; B.fillRect(760, 124, 56, 26); B.fillRect(776, 112, 24, 12); B.beginPath(); B.arc(788, 112, 12, PI, 0); B.fill(); B.fillRect(786, 94, 4, 6); B.beginPath(); B.arc(788, 93, 2, 0, PI * 2); B.fill();
    glow(B, 788, 104, 26, 'rgba(255,220,160,0.2)', 1);
    // the orchard, many more trees, in rows going back
    const atree = (x, base, s, c) => { B.strokeStyle = '#1e140c'; B.lineWidth = 3.4 * s; B.beginPath(); B.moveTo(x, base); B.quadraticCurveTo(x - 5 * s, base - 30 * s, x + 3 * s, base - 50 * s); B.stroke();
      for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * 0.4; B.lineWidth = 1.6 * s; B.beginPath(); B.moveTo(x + 3 * s, base - 46 * s); B.lineTo(x + 3 * s + Math.cos(a) * 28 * s, base - 46 * s + Math.sin(a) * 18 * s); B.stroke(); }
      for (let k = 0; k < 12; k++) { B.fillStyle = shade(c, rr(-0.2, 0.1)); B.beginPath(); B.arc(x + rr(-30, 32) * s, base - rr(50, 76) * s, rr(8, 13) * s, 0, PI * 2); B.fill(); }
      for (let k = 0; k < 6; k++) { B.fillStyle = '#8a1a14'; B.beginPath(); B.arc(x + rr(-26, 28) * s, base - rr(48, 72) * s, 1.8 * s, 0, PI * 2); B.fill(); } };
    for (let i = 0; i < 18; i++) atree(i * 74 + rr(-10, 10), 166, 0.55, '#16220f');
    for (let i = 0; i < 12; i++) atree(i * 110 + rr(-14, 14), 178, 0.8, '#1a2a12');
    for (let i = 0; i < 8; i++) { const x = i * 170 + rr(-20, 20); if (x > 520 && x < 760) continue; atree(x, 190, 1.15, '#1e3014'); }
    // the festival tents, closed for the night
    for (const x of [400, 840]) { B.fillStyle = '#5a4a3a'; B.beginPath(); B.moveTo(x - 50, 186); B.lineTo(x, 136); B.lineTo(x + 50, 186); B.fill(); B.fillStyle = 'rgba(0,0,0,0.3)'; B.beginPath(); B.moveTo(x, 136); B.lineTo(x + 50, 186); B.lineTo(x + 10, 186); B.fill(); }
    // the grave on the little hill, an iron fence round it
    B.fillStyle = '#16140e'; B.beginPath(); B.ellipse(1060, 186, 90, 22, 0, PI, 0); B.fill(); B.fillStyle = '#6a6660'; B.fillRect(1052, 152, 16, 18);
    B.strokeStyle = '#2a2a2e'; B.lineWidth = 1; for (let x = 1020; x < 1100; x += 6) { B.beginPath(); B.moveTo(x, 186); B.lineTo(x, 170); B.stroke(); } B.beginPath(); B.moveTo(1020, 172); B.lineTo(1100, 172); B.stroke();
    fog(B, 150, 40, 'rgba(90,80,100,0.3)'); vignette(B, BW);
    pfloor(F, 'plain', '#2a2a1a', '#14140a', { rows: 8 });
    setSeed(152); for (let i = 0; i < 30; i++) { F.fillStyle = '#5a1010'; F.beginPath(); F.arc(rr(0, AWX), rr(FY + 4, H), 2, 0, PI * 2); F.fill(); }
  }

  return {
    defs: {
      alamo: { name: 'THE ALAMO', draw: alamo, tune: 3 },
      wexford: { name: 'WEXFORD COUNTY WOODS', draw: wexford, tune: 0 },
      leeds: { name: 'LEEDS POINT', draw: leeds, tune: 6 },
      fresno: { name: 'FRESNO PARK', draw: fresno, tune: 7 },
      pecos: { name: 'PECOS RIVER CANYON', draw: pecos, tune: 3 },
    },
    // rebuilt arenas replace the old draw functions
    redraw: { flatwoods, oneida, appleseed },
    rotation: ['alamo', 'wexford', 'leeds', 'fresno', 'pecos'],
  };
})();
