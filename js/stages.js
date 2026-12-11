// Legendary Kombat: arenas at the real haunts of the legends, painted dark and moody,
// then dithered like a digitized backdrop. Phase 1: four arenas, two with stage-fatality pits.
'use strict';
(() => {
  const { R, PI, H, AWX, BW, CX, FY, rand, rr, shade, setSeed, vg, hgf, glow, speckle, grime, wall, stones, win, stars, clouds, fog, vignette, pfloor, treeline, tree, moon, lamp } = STAGES.kit;

  // a tall conifer (redwood, pitch pine) as a dark spire with a trunk
  function pine(g, x, base, h, c, trunk = '#2a1810', w = 0.32) {
    g.fillStyle = trunk; g.fillRect(x - h * 0.03, base - h * 0.55, h * 0.06, h * 0.55);
    g.fillStyle = c; g.beginPath(); g.moveTo(x, base - h);
    for (let k = 1; k <= 6; k++) { const y = base - h + k * h * 0.13, ww = h * w * k / 6; g.lineTo(x + ww, y); g.lineTo(x + ww * 0.4, y - h * 0.03); }
    for (let k = 6; k >= 1; k--) { const y = base - h + k * h * 0.13, ww = h * w * k / 6; g.lineTo(x - ww * 0.4, y - h * 0.03); g.lineTo(x - ww, y); }
    g.closePath(); g.fill();
  }
  // a redwood: a huge straight reddish trunk running off the top
  function redwood(g, x, w, base, c = '#4a2418') {
    hgf(g, x - w / 2, 0, w, base, [shade(c, -0.4), c, shade(c, 0.15), shade(c, -0.3)]);
    g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) g.fillRect(x - w / 2 + rr(2, w - 4), 0, 1.2, base);
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(x, base, w * 0.8, 6, 0, 0, PI * 2); g.fill();
  }

  // ---------- BLUFF CREEK: Six Rivers National Forest, California. Creek bed, redwoods, a camera on a tripod ----------
  function bluff(B, F) {
    vg(B, 0, 0, BW, H, ['#0a1018', '#122018', '#1a2a1c', '#203020']);
    setSeed(11);
    for (let i = 0; i < 40; i++) pine(B, rr(0, BW), 150, rr(60, 110), shade('#18301e', rr(-0.2, 0.1)), '#1a120c', 0.22);
    fog(B, 110, 60, 'rgba(160,180,170,0.35)');
    for (const [x, w] of [[90, 46], [260, 30], [420, 58], [700, 40], [880, 64], [1060, 36], [1200, 50]]) redwood(B, x, w, 186);
    // the far bank and the creek running across
    vg(B, 0, 150, BW, 36, ['#28301e', '#1a2014']);
    vg(B, 0, 172, BW, 14, ['#1e2c30', '#28383c']);
    for (let i = 0; i < 50; i++) { B.fillStyle = `rgba(200,220,220,${rr(0.08, 0.3)})`; B.fillRect(rr(0, BW), rr(173, 184), rr(4, 16), 0.8); }
    // the camera on a tripod, aimed at the gravel bar
    const cx = 600, cy = 150; B.strokeStyle = '#141414'; B.lineWidth = 1.6; for (const dx of [-10, 0, 10]) { B.beginPath(); B.moveTo(cx, cy); B.lineTo(cx + dx, cy + 34); B.stroke(); }
    B.fillStyle = '#1e1e22'; B.fillRect(cx - 7, cy - 9, 14, 9); B.fillStyle = '#3a3a40'; B.fillRect(cx + 6, cy - 7, 5, 5); B.fillStyle = '#7a8090'; B.beginPath(); B.arc(cx + 11, cy - 4.5, 2, 0, PI * 2); B.fill();
    vignette(B, BW);
    // the gravel bar: river stones in the mud
    pfloor(F, 'plain', '#5a5244', '#3a342a', { rows: 8 });
    setSeed(12); for (let i = 0; i < 260; i++) { const x = rr(0, AWX), y = rr(FY + 2, H), r = rr(1.5, 5) * (0.5 + (y - FY) / (H - FY)); F.fillStyle = shade('#7a7468', rr(-0.3, 0.15)); F.beginPath(); F.ellipse(x, y, r * 1.4, r, 0, 0, PI * 2); F.fill(); F.fillStyle = 'rgba(255,255,255,0.12)'; F.fillRect(x - r * 0.5, y - r * 0.6, r, 0.8); }
    // footprints pressed into the sand
    for (let i = 0; i < 8; i++) { const x = 300 + i * 70, y = FY + 18 + (i % 2) * 8; F.fillStyle = 'rgba(20,16,10,0.45)'; F.beginPath(); F.ellipse(x, y, 9, 3.4, 0, 0, PI * 2); F.fill(); for (let k = 0; k < 5; k++) { F.beginPath(); F.arc(x + 8 + k * 0.4, y - 2.4 + k * 1.2, 1, 0, PI * 2); F.fill(); } }
  }

  // ---------- THE TNT AREA: near Point Pleasant, West Virginia. WWII bunker igloos at night, red eyes in the dark ----------
  function tnt(B, F) {
    vg(B, 0, 0, BW, H, ['#020308', '#060a14', '#0c1220', '#121a22']);
    setSeed(21); stars(B, 140, 100); moon(B, 980, 44, 16, '#d8d4c4');
    clouds(B, 20, 90, 12, 'rgba(14,18,30,0.7)', 'rgba(140,150,180,0.2)', 1);
    treeline(B, 150, 60, '#0a120e', 30, 70);
    // the concrete igloos: grassed-over domes with a concrete face and steel door
    for (const x of [140, 420, 760, 1080]) {
      B.fillStyle = '#16201a'; B.beginPath(); B.ellipse(x, 162, 90, 44, 0, PI, 0); B.fill();
      B.fillStyle = 'rgba(80,100,80,0.2)'; B.beginPath(); B.ellipse(x - 20, 130, 50, 10, 0, 0, PI * 2); B.fill();
      vg(B, x - 34, 128, 68, 34, ['#5a5a56', '#3a3a38']); grime(B, x - 34, 128, 68, 34, 14, 0.4);
      B.fillStyle = '#2a2a2c'; B.fillRect(x - 14, 136, 28, 26); B.fillStyle = 'rgba(140,90,50,0.35)'; B.fillRect(x - 14, 150, 28, 12);
      B.fillStyle = '#4a4a48'; B.fillRect(x - 40, 126, 80, 4);
    }
    // a pair of red eyes in the door of the third igloo
    for (const dx of [-5, 5]) { glow(B, 760 + dx, 146, 9, 'rgba(255,30,20,0.8)', 0.8); B.fillStyle = '#ff3020'; B.fillRect(760 + dx - 2, 145, 4, 2); }
    // the chain-link fence and the warning sign
    B.strokeStyle = 'rgba(150,150,160,0.25)'; B.lineWidth = 0.6; for (let x = 0; x < BW; x += 6) { B.beginPath(); B.moveTo(x, 186); B.lineTo(x + 14, 168); B.moveTo(x, 186); B.lineTo(x - 14, 168); B.stroke(); }
    for (let x = 0; x < BW; x += 80) { B.fillStyle = '#2a2a2e'; B.fillRect(x, 164, 2, 22); }
    B.fillStyle = '#c8b030'; B.fillRect(560, 168, 34, 14); B.fillStyle = '#1a1a1a'; B.font = '7px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText('DANGER', 577, 175); B.fillText('KEEP OUT', 577, 181);
    fog(B, 150, 50, 'rgba(60,70,90,0.4)');
    vignette(B, BW);
    // cracked old concrete pad, weeds through the seams
    pfloor(F, 'plain', '#4a4a46', '#2a2a28', { rows: 9 });
    setSeed(22); for (let i = 0; i < 40; i++) { const x = rr(0, AWX), y = rr(FY + 4, H); F.strokeStyle = 'rgba(0,0,0,0.5)'; F.lineWidth = 0.8; F.beginPath(); F.moveTo(x, y); for (let k = 0; k < 4; k++) F.lineTo(x + rr(-20, 20), y + rr(-3, 3)); F.stroke(); }
    for (let i = 0; i < 60; i++) { const x = rr(0, AWX), y = rr(FY + 2, H); F.fillStyle = 'rgba(60,90,50,0.6)'; F.fillRect(x, y - 3, 1, 3); F.fillRect(x + 2, y - 2, 1, 2); }
    // the blasted-open bunker crater at the back edge
    F.fillStyle = '#0a0a0a'; F.beginPath(); F.ellipse(AWX / 2, FY + 3, 80, 6, 0, 0, PI * 2); F.fill();
    F.fillStyle = 'rgba(150,140,120,0.3)'; F.beginPath(); F.ellipse(AWX / 2, FY + 1, 84, 3, 0, PI, 0); F.fill();
  }

  // ---------- BIG BEND TUNNEL: Talcott, West Virginia. The tunnel mouth, the steam drill, the river below ----------
  function bigbend(B, F) {
    vg(B, 0, 0, BW, H, ['#0a0c14', '#181a22', '#262428', '#2e2a26']);
    setSeed(31); stars(B, 60, 50);
    // the mountain and the stone portal
    B.fillStyle = '#1a1e16'; B.beginPath(); B.moveTo(0, 60); B.quadraticCurveTo(300, 10, 640, 30); B.quadraticCurveTo(980, 0, BW, 50); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    treeline(B, 70, 40, '#141a12', 16, 40);
    const px = 640; stones(B, px - 110, 60, 220, 130, '#6a645a', 22, 12); grime(B, px - 110, 60, 220, 130, 20, 0.35);
    B.fillStyle = '#050505'; B.beginPath(); B.moveTo(px - 60, 190); B.lineTo(px - 60, 110); B.quadraticCurveTo(px, 60, px + 60, 110); B.lineTo(px + 60, 190); B.fill();
    glow(B, px, 150, 40, 'rgba(255,150,60,0.18)', 1);
    B.fillStyle = '#7a746a'; B.fillRect(px - 70, 70, 140, 8); B.fillStyle = '#2a2622'; B.font = '9px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText('BIG BEND TUNNEL', px, 77);
    // the steam drill: a boiler on wheels, smoke stack, drill rod
    const dx = 900; B.fillStyle = '#2a2a2e'; B.fillRect(dx - 30, 140, 60, 26); B.fillStyle = '#3a3a40'; B.beginPath(); B.ellipse(dx, 140, 30, 8, 0, PI, 0); B.fill();
    B.fillStyle = '#1a1a1e'; B.fillRect(dx + 14, 106, 8, 34); for (const wx of [dx - 20, dx + 20]) { B.strokeStyle = '#4a4a50'; B.lineWidth = 2; B.beginPath(); B.arc(wx, 170, 9, 0, PI * 2); B.stroke(); }
    B.fillStyle = '#8a8a92'; B.fillRect(dx - 50, 150, 22, 3); B.fillStyle = '#c8b040'; B.fillRect(dx - 6, 146, 12, 3);
    // steel drivers' hammers leaned against the rock
    for (let i = 0; i < 5; i++) { const x = 300 + i * 18; B.strokeStyle = '#5a3a1a'; B.lineWidth = 2; B.beginPath(); B.moveTo(x, 186); B.lineTo(x + 6, 150); B.stroke(); B.fillStyle = '#3a3e46'; B.fillRect(x + 2, 146, 9, 6); }
    // lanterns on poles
    for (const x of [200, 480, 800, 1120]) lamp(B, x, 186, 46, 'rgba(255,190,110,0.9)');
    vignette(B, BW);
    // the railbed: ties and rails over the river gorge
    F.fillStyle = '#0a0806'; F.fillRect(0, FY - 6, AWX, H - FY + 6);
    for (let x = 0; x < AWX; x += 10) { const gr = F.createLinearGradient(0, FY - 2, 0, H); gr.addColorStop(0, '#4a3a2a'); gr.addColorStop(1, '#2a1e14'); F.fillStyle = gr; F.beginPath(); F.moveTo(x + (x - AWX / 2) * -0.15, FY - 2); F.lineTo(x + 7 + (x - AWX / 2) * -0.15, FY - 2); F.lineTo(x + 8, H); F.lineTo(x, H); F.fill(); }
    speckle(F, 0, FY, AWX, H - FY, 1600, 0.45, 0.08);
    for (const y of [FY + 8, FY + 28]) { F.fillStyle = '#4a4a50'; F.fillRect(0, y, AWX, 2.6); F.fillStyle = '#a8a8b0'; F.fillRect(0, y, AWX, 0.8); }
    F.fillStyle = 'rgba(180,170,150,0.25)'; for (let x = 6; x < AWX; x += 20) F.fillRect(x, FY + 8, 2, 2);
  }

  // ---------- DEADWOOD 1876: Dakota Territory gold camp. Main street, saloon front, mud ----------
  function deadwood(B, F) {
    vg(B, 0, 0, BW, H, ['#0c0a14', '#1c1620', '#2a2024', '#30261e']);
    setSeed(41); stars(B, 80, 60); moon(B, 200, 40, 14, '#e8dcb8');
    // the gulch walls, pines on the ridge
    B.fillStyle = '#16140e'; B.beginPath(); B.moveTo(0, 70); B.lineTo(200, 40); B.lineTo(420, 90); B.lineTo(BW, 60); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    for (let i = 0; i < 50; i++) pine(B, rr(0, BW), rr(70, 100), rr(18, 34), '#0c120c', '#0a0806', 0.26);
    // false-front buildings down the street
    const front = (x, w, h, c, sign, lit) => {
      wall(B, x, 186 - h, w, h, c);
      B.fillStyle = 'rgba(0,0,0,0.25)'; for (let px = x + 5; px < x + w; px += 6) B.fillRect(px, 186 - h, 0.8, h);
      B.fillStyle = shade(c, -0.3); B.fillRect(x - 4, 186 - h - 4, w + 8, 5);
      B.fillStyle = '#e8dcb8'; B.fillRect(x + 8, 186 - h + 8, w - 16, 12); B.fillStyle = '#2a1a10'; B.font = '9px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText(sign, x + w / 2, 186 - h + 18);
      for (let i = 0; i < 2; i++) win(B, x + 10 + i * (w - 36), 186 - h + 30, 16, 20, lit);
      B.fillStyle = '#1a1208'; B.fillRect(x + w / 2 - 8, 156, 16, 30);
      // the porch roof on posts
      B.fillStyle = shade(c, -0.4); B.fillRect(x - 2, 150, w + 4, 4); for (const px of [x, x + w - 2]) B.fillRect(px, 150, 2, 36);
    };
    front(40, 120, 92, '#5a4430', 'ASSAY OFFICE', false);
    front(200, 150, 110, '#6a4a2a', 'SALOON NO. 10', true);
    front(380, 110, 84, '#4a3a2a', 'GENERAL STORE', true);
    front(530, 130, 100, '#5a3a28', 'GEM THEATRE', true);
    front(700, 110, 88, '#4a4030', 'LIVERY', false);
    front(850, 140, 104, '#5a4632', 'HOTEL', true);
    front(1030, 120, 90, '#4a3a2c', 'LAUNDRY', false);
    // swinging saloon doors
    B.fillStyle = '#8a6a3a'; B.fillRect(267, 162, 8, 14); B.fillRect(277, 162, 8, 14);
    // hitching rail and a water trough
    B.fillStyle = '#3a2a18'; B.fillRect(150, 172, 60, 3); for (const x of [152, 206]) B.fillRect(x, 172, 3, 14);
    B.fillStyle = '#4a3420'; B.fillRect(480, 174, 40, 12); B.fillStyle = 'rgba(150,170,200,0.3)'; B.fillRect(482, 174, 36, 2);
    fog(B, 160, 40, 'rgba(90,80,70,0.3)');
    vignette(B, BW);
    // the muddy street: wheel ruts and hoofprints
    pfloor(F, 'plain', '#4a3a28', '#2a2016', { rows: 8, wet: true });
    for (const y of [FY + 14, FY + 30]) { F.fillStyle = 'rgba(20,14,8,0.5)'; F.fillRect(0, y, AWX, 3); F.fillStyle = 'rgba(160,170,190,0.15)'; F.fillRect(0, y + 1, AWX, 0.8); }
    setSeed(42); for (let i = 0; i < 60; i++) { const x = rr(0, AWX), y = rr(FY + 4, H); F.fillStyle = 'rgba(20,14,8,0.4)'; F.beginPath(); F.arc(x, y, 2.4, PI * 0.1, PI * 0.9, true); F.fill(); }
    F.fillStyle = '#3a2a18'; F.fillRect(0, FY - 3, AWX, 3);
  }

  // ---------- the pits, seen from below during a stage fatality ----------
  function belowCrater(g, W, t) {
    vg(g, 0, 0, W, H, ['#020308', '#080c14', '#100e0e']);
    setSeed(51); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.4})`; g.fillRect(rand() * W, rand() * 40, 1, 1); }
    // looking down into the blasted bunker: broken concrete walls, twisted rebar, black water at the bottom
    g.fillStyle = '#3a3a36'; g.beginPath(); g.moveTo(0, 40); g.lineTo(W * 0.25, 60); g.lineTo(W * 0.2, 240); g.lineTo(0, 240); g.fill();
    g.beginPath(); g.moveTo(W, 40); g.lineTo(W * 0.75, 64); g.lineTo(W * 0.8, 240); g.lineTo(W, 240); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(W * 0.16, 60, W * 0.08, 180); g.fillRect(W * 0.76, 64, W * 0.06, 176);
    g.strokeStyle = '#5a3a22'; g.lineWidth = 1.6; for (let i = 0; i < 9; i++) { const x = i < 5 ? W * 0.22 : W * 0.78, y = 70 + (i % 5) * 30, s = i < 5 ? 1 : -1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * 20, y - 6, x + s * 34, y + 10); g.stroke(); }
    vg(g, W * 0.2, 200, W * 0.6, 40, ['#0a0a0c', '#141418']);
    g.fillStyle = 'rgba(255,40,20,0.7)'; for (const dx of [-4, 4]) g.fillRect(W * 0.86 + dx, 120, 3, 2);
    for (let i = 0; i < 12; i++) { const x = W * 0.25 + ((i * 47 + t * 20) % (W * 0.5)); g.fillStyle = 'rgba(160,170,190,0.18)'; g.fillRect(x, 226 + (i % 3) * 3, 10, 0.8); }
  }
  function belowRiver(g, W, t) {
    vg(g, 0, 0, W, H, ['#04060c', '#0e1420', '#141c28']);
    // the railbed and trestle far above, the gorge walls, the Greenbrier River and its rocks
    g.fillStyle = '#06070a'; g.fillRect(0, 0, W, 14); for (let x = -20; x < W; x += 26) { g.strokeStyle = '#06070a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 34); g.lineTo(x + 13, 12); g.lineTo(x + 26, 34); g.stroke(); }
    g.fillStyle = '#1a1c18'; g.beginPath(); g.moveTo(0, 40); g.lineTo(W * 0.2, 90); g.lineTo(W * 0.12, 170); g.lineTo(0, 180); g.fill(); g.beginPath(); g.moveTo(W, 40); g.lineTo(W * 0.82, 100); g.lineTo(W * 0.9, 170); g.lineTo(W, 180); g.fill();
    vg(g, 0, 160, W, 80, ['#0c1a22', '#12242e', '#0a1418']);
    for (let i = 0; i < 30; i++) { const x = (i * 61 + t * 60) % W; g.fillStyle = `rgba(220,235,240,${0.1 + 0.2 * Math.abs(Math.sin(t * 3 + i))})`; g.fillRect(x, 168 + (i % 7) * 9, 14, 1); }
    const rock = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y + h * 0.3); g.quadraticCurveTo(x - w * 0.9, y - h * 0.6, x - w * 0.2, y - h); g.quadraticCurveTo(x + w * 0.6, y - h * 1.05, x + w, y - h * 0.1); g.quadraticCurveTo(x + w * 0.9, y + h * 0.4, x, y + h * 0.45); g.closePath(); g.fill(); g.fillStyle = 'rgba(200,210,230,0.16)'; g.beginPath(); g.ellipse(x - w * 0.2, y - h * 0.75, w * 0.5, h * 0.18, -0.1, 0, PI * 2); g.fill(); };
    rock(W * 0.5, 214, 60, 18, '#4a4844'); rock(W * 0.5 - 76, 222, 28, 11, '#3a3a38'); rock(W * 0.5 + 80, 220, 32, 13, '#42403c');
  }
  function drawBelow(g, W, t, kind) { if (MORESTAGES.below[kind]) return MORESTAGES.below[kind](g, W, t); if (kind === 'crater') return belowCrater(g, W, t); return belowRiver(g, W, t); }

  // ---------- live touches on top of the backdrops ----------
  function live(g, id, t) {
    if (id === 'tnt') { const on = Math.sin(t * 0.9) > 0.3; if (on) for (const dx of [-5, 5]) { g.fillStyle = 'rgba(255,40,20,0.5)'; g.beginPath(); g.arc(300 + dx, 120 + Math.sin(t) * 4, 3.4, 0, PI * 2); g.fill(); } }
    if (id === 'bigbend') { for (let i = 0; i < 6; i++) { const y = 100 - ((t * 20 + i * 18) % 90), r = 5 + (100 - y) * 0.12; g.fillStyle = `rgba(200,200,205,${0.35 * (y / 100)})`; g.beginPath(); g.arc(918 + Math.sin(t + i) * 4, y, r, 0, PI * 2); g.fill(); } }
    if (id === 'bluff') { for (let i = 0; i < 14; i++) { const x = (i * 97 + t * 25) % BW; g.fillStyle = 'rgba(220,235,235,0.18)'; g.fillRect(x, 176 + (i % 3) * 3, 12, 0.8); } if (Math.floor(t * 1.5) % 6 === 0) glow(g, 611, 146, 10, 'rgba(255,40,20,0.9)', 1); }
    if (id === 'deadwood') { glow(g, 275, 170, 40 + Math.sin(t * 6) * 3, 'rgba(255,190,110,0.25)', 1); }
  }

  const DEFS = {
    bluff: { name: 'BLUFF CREEK', draw: bluff, tune: 0 },
    tnt: { name: 'THE TNT AREA', draw: tnt, pit: 'crater', tune: 1 },
    bigbend: { name: 'BIG BEND TUNNEL', draw: bigbend, pit: 'greenbrier', tune: 2 },
    deadwood: { name: 'DEADWOOD 1876', draw: deadwood, tune: 3 },
  };
  Object.assign(DEFS, MORESTAGES.defs);
  const ROTATION = ['bluff', 'tnt', 'bigbend', 'deadwood'].concat(MORESTAGES.rotation);

  // the gothic finish on every arena: a cold violet cast, deeper shadows round the edges, a little mist on the floor
  for (const id in DEFS) {
    const draw = DEFS[id].draw;
    DEFS[id].draw = (B, F) => {
      draw(B, F);
      B.fillStyle = 'rgba(26,10,40,0.2)'; B.fillRect(0, 0, BW, H);
      let gr = B.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0.35)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); B.fillStyle = gr; B.fillRect(0, 0, BW, H);
      F.fillStyle = 'rgba(14,6,22,0.18)'; F.fillRect(0, 0, AWX, H);
      gr = F.createLinearGradient(0, FY - 4, 0, FY + 16); gr.addColorStop(0, 'rgba(150,140,170,0.18)'); gr.addColorStop(1, 'rgba(150,140,170,0)'); F.fillStyle = gr; F.fillRect(0, FY - 4, AWX, 20);
    };
  }
  // bats crossing every sky now and then
  function bats(g, t) {
    for (let i = 0; i < 4; i++) { const ph = (t * 0.06 + i * 0.27) % 1; if (ph > 0.35) continue; const x = ph / 0.35 * (BW + 80) - 40, y = 30 + i * 18 + Math.sin(t * 2 + i) * 8, f = Math.sin(t * 20 + i) * 3;
      g.fillStyle = '#020104'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - 3 - f, x - 8, y + f * 0.5); g.quadraticCurveTo(x - 4, y - 1, x, y + 2); g.quadraticCurveTo(x + 4, y - 1, x + 8, y + f * 0.5); g.quadraticCurveTo(x + 4, y - 3 - f, x, y); g.fill(); }
  }
  const live2 = (g, id, t, info) => { live(g, id, t, info); MORESTAGES.live(g, id, t); bats(g, t); };
  STAGES.define({ defs: DEFS, fallback: 'bluff', rotation: ROTATION, single: ROTATION.concat(['newell', 'sawmill']), live: live2, drawBelow });
})();
