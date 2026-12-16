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
    LKV.sky(B, 'bluff');   // the vivid night sky (js/stages3.js)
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
    LKV.sky(B, 'tnt');   // the vivid night sky (js/stages3.js)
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
    // the blasted-open bunker roof at the back edge: a scorched ring, a jagged hole through broken concrete, rebar sticking up, chunks around it
    const hx = AWX / 2, hy = FY + 4;
    F.fillStyle = 'rgba(20,16,12,0.55)'; F.beginPath(); F.ellipse(hx, hy, 120, 10, 0, 0, PI * 2); F.fill();
    F.fillStyle = '#5a5850'; F.beginPath(); F.ellipse(hx, hy, 96, 8, 0, 0, PI * 2); F.fill();
    F.fillStyle = '#060606'; F.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * PI * 2, r = 74 + ((k * 37) % 11) - 5; F.lineTo(hx + Math.cos(a) * r, hy + Math.sin(a) * (r / 74) * 5.5); } F.fill();
    F.strokeStyle = '#7a4a26'; F.lineWidth = 1.6; for (let k = 0; k < 9; k++) { const a = PI + k * 0.35, x = hx + Math.cos(a) * 76, y = hy + Math.sin(a) * 5; F.beginPath(); F.moveTo(x, y); F.quadraticCurveTo(x + rr(-6, 6), y - 10, x + rr(-10, 10), y - rr(12, 20)); F.stroke(); }
    setSeed(23); for (let i = 0; i < 14; i++) { const a = rr(0, PI * 2), r = rr(96, 130); F.fillStyle = shade('#6a6860', rr(-0.3, 0.1)); F.fillRect(hx + Math.cos(a) * r, hy + Math.sin(a) * 9, rr(4, 10), rr(2, 4)); }
  }

  // ---------- BIG BEND TUNNEL: Talcott, West Virginia. The tunnel mouth, the steam drill, the river below ----------
  function bigbend(B, F) {
    LKV.sky(B, 'bigbend');   // the vivid night sky (js/stages3.js)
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
    LKV.sky(B, 'deadwood');   // the vivid night sky (js/stages3.js)
    setSeed(41); stars(B, 80, 60); moon(B, 200, 40, 14, '#e8dcb8');
    // the gulch walls, pines on the ridge
    B.fillStyle = '#16140e'; B.beginPath(); B.moveTo(0, 70); B.lineTo(200, 40); B.lineTo(420, 90); B.lineTo(BW, 60); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    for (let i = 0; i < 50; i++) pine(B, rr(0, BW), rr(70, 100), rr(18, 34), '#0c120c', '#0a0806', 0.26);
    // the gulch hillsides were cut bare for timber: stumps all over the slope
    for (let i = 0; i < 70; i++) { const x = rr(0, BW), y = rr(92, 150); B.fillStyle = '#2a2016'; B.fillRect(x, y, rr(3, 6), rr(3, 6)); B.fillStyle = 'rgba(180,150,110,0.35)'; B.fillRect(x, y, rr(3, 6), 1); }
    // Main Street, summer 1876: rough, mismatched buildings thrown up in a hurry, log, rough board, canvas, false fronts of
    // every height, sagging porches, stovepipes, lamplight in the windows, signs painted straight onto the boards
    const sign = (x, y, txt, size, col = '#e8dcb8') => { B.fillStyle = col; B.font = `${size}px Anton, Impact, sans-serif`; B.textAlign = 'center'; B.fillText(txt, x, y); B.fillStyle = 'rgba(0,0,0,0.25)'; B.fillRect(x - size * txt.length * 0.3, y + 1, size * txt.length * 0.6, 0.8); };
    const lampWin = (x, y, w, h, lit) => { B.fillStyle = '#140c06'; B.fillRect(x, y, w, h); if (lit) { B.fillStyle = 'rgba(255,190,100,0.75)'; B.fillRect(x + 1, y + 1, w - 2, h - 2); glow(B, x + w / 2, y + h / 2, w * 1.6, 'rgba(255,170,80,0.3)', 1); } B.fillStyle = '#2a1a0c'; B.fillRect(x + w / 2 - 0.6, y, 1.2, h); B.fillRect(x, y + h / 2 - 0.6, w, 1.2); };
    const boards = (x, y, w, h, c) => { B.fillStyle = c; B.fillRect(x, y, w, h); for (let px = x; px < x + w; px += rr(5, 8)) { B.fillStyle = shade(c, rr(-0.25, 0.15)); B.fillRect(px, y + rr(0, 3), rr(4, 7), h); B.fillStyle = 'rgba(0,0,0,0.35)'; B.fillRect(px, y, 0.8, h); } };
    const logs = (x, y, w, h, c) => { for (let ly = y; ly < y + h; ly += 6) { B.fillStyle = shade(c, rr(-0.15, 0.1)); B.fillRect(x - 3, ly, w + 6, 5); B.fillStyle = 'rgba(0,0,0,0.35)'; B.fillRect(x - 3, ly + 5, w + 6, 1); B.fillStyle = '#6a5030'; B.beginPath(); B.arc(x - 3, ly + 2.5, 2.5, 0, PI * 2); B.arc(x + w + 3, ly + 2.5, 2.5, 0, PI * 2); B.fill(); } };
    const porch = (x, w, y, c) => { B.fillStyle = shade(c, -0.45); B.beginPath(); B.moveTo(x - 4, y); B.lineTo(x + w + 4, y + rr(-2, 3)); B.lineTo(x + w + 4, y + 4); B.lineTo(x - 4, y + 4); B.fill(); for (const px of [x - 2, x + w / 2, x + w]) B.fillRect(px, y + 3, 2, 186 - y - 3); B.fillStyle = '#2a1c10'; B.fillRect(x - 4, 182, w + 8, 4); };
    const pipe = (x, y) => { B.fillStyle = '#1a1a1a'; B.fillRect(x, y - 16, 3, 16); B.fillRect(x - 1, y - 17, 5, 2); };
    // 1 the assay office: a tall plain false front
    boards(30, 92, 110, 94, '#5a4430'); B.fillStyle = '#4a3624'; B.fillRect(26, 88, 118, 6); sign(85, 110, 'ASSAY OFFICE', 10); lampWin(46, 124, 16, 20, false); lampWin(104, 124, 16, 20, true); B.fillStyle = '#140c06'; B.fillRect(76, 150, 16, 36); porch(30, 110, 146, '#5a4430');
    // 2 a canvas tent with a board front, the whisky tent
    B.fillStyle = '#b8a888'; B.beginPath(); B.moveTo(160, 186); B.lineTo(160, 128); B.lineTo(205, 104); B.lineTo(250, 128); B.lineTo(250, 186); B.fill(); B.fillStyle = 'rgba(0,0,0,0.18)'; B.fillRect(205, 104, 45, 82);
    boards(158, 132, 94, 54, '#4a3420'); sign(205, 150, 'WHISKY', 13, '#f0e0b0'); lampWin(196, 156, 18, 14, true); B.fillStyle = '#140c06'; B.fillRect(168, 158, 16, 28);
    // 3 Saloon No. 10, two stories, a balcony and a crooked false front
    boards(270, 76, 150, 110, '#6a4a2a'); B.fillStyle = '#5a3a20'; B.beginPath(); B.moveTo(266, 80); B.lineTo(300, 70); B.lineTo(390, 70); B.lineTo(424, 82); B.lineTo(424, 86); B.lineTo(266, 86); B.fill();
    sign(345, 98, 'SALOON NO. 10', 14); for (let i = 0; i < 3; i++) lampWin(284 + i * 44, 106, 18, 20, i !== 1); B.fillStyle = '#3a2614'; B.fillRect(266, 132, 158, 4); for (let i = 0; i < 16; i++) B.fillRect(268 + i * 10, 124, 1.6, 8);
    lampWin(292, 146, 22, 24, true); lampWin(372, 146, 22, 24, true); B.fillStyle = '#8a6a3a'; B.fillRect(332, 156, 8, 16); B.fillRect(342, 156, 8, 16); pipe(400, 70);
    // 4 a log bathhouse
    logs(446, 124, 96, 62, '#5a4228'); B.fillStyle = '#3a2a18'; B.beginPath(); B.moveTo(436, 126); B.lineTo(494, 104); B.lineTo(552, 126); B.fill(); sign(494, 140, 'BATHS', 12, '#f0e0b0'); lampWin(462, 150, 14, 14, true); B.fillStyle = '#140c06'; B.fillRect(508, 152, 16, 34); pipe(470, 110);
    B.fillStyle = 'rgba(220,220,220,0.12)'; for (let i = 0; i < 4; i++) { B.beginPath(); B.arc(471 + i * 2, 88 - i * 8, 4 + i * 2, 0, PI * 2); B.fill(); }
    // 5 the hardware store with its goods out front
    boards(570, 98, 120, 88, '#4a3a2a'); B.fillStyle = '#3a2a1c'; B.fillRect(566, 94, 128, 6); sign(630, 116, 'HARDWARE', 12); lampWin(588, 128, 20, 18, false); lampWin(652, 128, 20, 18, true); porch(570, 120, 146, '#4a3a2a');
    for (const bx of [580, 596]) { B.fillStyle = '#4a3018'; B.fillRect(bx, 170, 12, 16); B.fillStyle = '#2a1a0a'; B.fillRect(bx, 174, 12, 1.4); B.fillRect(bx, 181, 12, 1.4); }
    B.strokeStyle = '#8a8a8a'; B.lineWidth = 1.4; for (let i = 0; i < 3; i++) { B.beginPath(); B.moveTo(660 + i * 6, 186); B.lineTo(664 + i * 6, 162); B.stroke(); } B.fillStyle = '#6a6a6a'; B.fillRect(658, 160, 26, 3);
    // 6 a two-story rough board house, red lamp in the upstairs window
    boards(714, 84, 116, 102, '#5a3a2e'); B.fillStyle = '#3a2418'; B.beginPath(); B.moveTo(708, 88); B.lineTo(772, 66); B.lineTo(836, 88); B.fill(); sign(772, 104, 'WHORES', 13, '#f0d0b0');
    lampWin(728, 112, 16, 18, true); lampWin(800, 112, 16, 18, false); glow(B, 736, 121, 26, 'rgba(255,60,50,0.35)', 1); B.fillStyle = 'rgba(255,70,50,0.6)'; B.fillRect(729, 113, 14, 16);
    lampWin(736, 148, 18, 20, true); B.fillStyle = '#140c06'; B.fillRect(790, 150, 16, 36); porch(714, 116, 142, '#5a3a2e'); pipe(820, 80);
    // 7 the bank: squat, square-fronted, iron bars on the window
    boards(852, 112, 104, 74, '#5a5040'); B.fillStyle = '#4a4232'; B.fillRect(848, 106, 112, 8); sign(904, 126, 'BANK', 13); B.fillStyle = '#140c06'; B.fillRect(868, 136, 26, 26); B.fillStyle = 'rgba(255,190,100,0.5)'; B.fillRect(869, 137, 24, 24); B.fillStyle = '#2a2a2a'; for (let i = 0; i < 5; i++) B.fillRect(870 + i * 5, 136, 1.4, 26); B.fillStyle = '#140c06'; B.fillRect(918, 148, 18, 38);
    // 8 a livery barn and 9 a shack at the end of the street
    boards(980, 96, 140, 90, '#4a3824'); B.fillStyle = '#3a2a18'; B.beginPath(); B.moveTo(972, 100); B.lineTo(1050, 72); B.lineTo(1128, 100); B.fill(); sign(1050, 112, 'LIVERY', 12); B.fillStyle = '#140c06'; B.fillRect(1026, 130, 48, 56); B.strokeStyle = '#2a1a0c'; B.lineWidth = 1.4; B.beginPath(); B.moveTo(1026, 130); B.lineTo(1074, 186); B.moveTo(1074, 130); B.lineTo(1026, 186); B.stroke();
    boards(1144, 136, 80, 50, '#4a3a2a'); B.fillStyle = '#2a2016'; B.beginPath(); B.moveTo(1140, 138); B.lineTo(1228, 128); B.lineTo(1228, 136); B.lineTo(1140, 144); B.fill(); lampWin(1170, 152, 12, 12, true); pipe(1210, 130);
    // lanterns on posts, hitching rails, a water trough, barrels
    for (const x of [150, 260, 560, 700, 840, 970, 1134]) { B.fillStyle = '#1a120a'; B.fillRect(x, 150, 2, 36); B.fillRect(x - 3, 149, 8, 2); B.fillStyle = 'rgba(255,190,100,0.9)'; B.fillRect(x - 1, 152, 4, 5); glow(B, x + 1, 154, 18, 'rgba(255,170,80,0.3)', 1); }
    B.fillStyle = '#3a2a18'; B.fillRect(146, 172, 60, 3); for (const x of [148, 202]) B.fillRect(x, 172, 3, 14); B.fillRect(840, 172, 50, 3); for (const x of [842, 886]) B.fillRect(x, 172, 3, 14);
    B.fillStyle = '#4a3420'; B.fillRect(540, 174, 40, 12); B.fillStyle = 'rgba(150,170,200,0.3)'; B.fillRect(542, 174, 36, 2);
    fog(B, 160, 40, 'rgba(90,80,70,0.3)');
    vignette(B, BW);
    // the muddy street: wheel ruts and hoofprints
    pfloor(F, 'plain', '#4a3a28', '#2a2016', { rows: 8, wet: true });
    for (const y of [FY + 14, FY + 30]) { F.fillStyle = 'rgba(20,14,8,0.5)'; F.fillRect(0, y, AWX, 3); F.fillStyle = 'rgba(160,170,190,0.15)'; F.fillRect(0, y + 1, AWX, 0.8); }
    setSeed(42); for (let i = 0; i < 60; i++) { const x = rr(0, AWX), y = rr(FY + 4, H); F.fillStyle = 'rgba(20,14,8,0.4)'; F.beginPath(); F.arc(x, y, 2.4, PI * 0.1, PI * 0.9, true); F.fill(); }
    F.fillStyle = '#3a2a18'; F.fillRect(0, FY - 3, AWX, 3);
  }

  // ---------- the pits, seen from below during a stage fatality ----------
  // inside the blasted bunker, seen from the side: the arched concrete igloo shell split open, the roof blown away to the
  // night sky, twisted rebar sticking out of the broken edges, scorched walls, and a heap of rubble on the floor
  function belowCrater(g, W, t) {
    vg(g, 0, 0, W, H, ['#060810', '#0c1018', '#141414']);
    setSeed(51); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.4})`; g.fillRect(rand() * W, rand() * 40, 1, 1); }
    // the light falling in from the blast hole above
    const lg = g.createLinearGradient(0, 0, 0, 220); lg.addColorStop(0, 'rgba(150,160,190,0.25)'); lg.addColorStop(1, 'rgba(150,160,190,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(W * 0.32, 0); g.lineTo(W * 0.68, 0); g.lineTo(W * 0.8, 220); g.lineTo(W * 0.2, 220); g.fill();
    // the igloo's arched concrete shell, thick, broken off jagged at the top on both sides
    for (const sd of [-1, 1]) {
      const x0 = W / 2 + sd * W * 0.46, x1 = W / 2 + sd * W * 0.3;
      g.fillStyle = '#34322e'; g.beginPath(); g.moveTo(x0, 240); g.quadraticCurveTo(x0 - sd * 6, 120, x0 - sd * W * 0.1, 52);
      for (let k = 0; k <= 6; k++) g.lineTo(x0 - sd * W * (0.1 + k * 0.012), 52 + (k % 2 ? 10 : -4) + k * 3);
      g.quadraticCurveTo(x1 + sd * 10, 130, x1, 240); g.closePath(); g.fill();
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.moveTo(x1, 240); g.quadraticCurveTo(x1 + sd * 10, 130, x0 - sd * W * 0.17, 70); g.lineTo(x0 - sd * W * 0.15, 80); g.quadraticCurveTo(x1 + sd * 20, 140, x1 + sd * 12, 240); g.fill();   // scorch inside
      for (let y = 70; y < 240; y += 14) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(Math.min(x0, x1), y, Math.abs(x0 - x1), 1); }   // form lines
      // twisted rebar out of the broken edge
      g.strokeStyle = '#6a3a1e'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { const bx = x0 - sd * W * (0.1 + k * 0.014), by = 52 + k * 3; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + sd * 6, by - 16 - k * 2, bx - sd * (6 + k * 3), by - 26 - k * 3); g.stroke(); }
    }
    // the heap of broken concrete on the floor, slabs and chunks, a few red lights of eyes in the dark corner
    g.fillStyle = '#2a2a28'; g.beginPath(); g.moveTo(W * 0.16, 240); g.quadraticCurveTo(W * 0.3, 210, W * 0.5, 212); g.quadraticCurveTo(W * 0.7, 210, W * 0.84, 240); g.fill();
    setSeed(52); for (let i = 0; i < 26; i++) { const x = W * (0.2 + rand() * 0.6), y = 212 + rand() * 22, w = 6 + rand() * 18; g.save(); g.translate(x, y); g.rotate(rand() - 0.5); g.fillStyle = shade('#5a5850', -rand() * 0.4); g.fillRect(-w / 2, -w * 0.35, w, w * 0.7); g.restore(); }
    g.strokeStyle = '#6a3a1e'; g.lineWidth = 1.6; for (let i = 0; i < 6; i++) { const x = W * (0.3 + i * 0.08); g.beginPath(); g.moveTo(x, 222); g.lineTo(x + (i % 2 ? 8 : -8), 196 - i * 2); g.stroke(); }
    g.fillStyle = 'rgba(255,40,20,0.7)'; for (const dx of [-4, 4]) g.fillRect(W * 0.12 + dx, 150, 3, 2);
    // smoke still curling up out of the hole
    for (let i = 0; i < 6; i++) { const u = (t * 0.15 + i / 6) % 1; g.fillStyle = `rgba(120,120,120,${0.25 * (1 - u)})`; g.beginPath(); g.arc(W * 0.5 + Math.sin(i * 2 + t) * 30, 210 - u * 220, 16 + u * 30, 0, PI * 2); g.fill(); }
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
  // js/stages4.js: the playtest's new home arenas, and rebuilt draws for Flatwoods Hill, the Oneida fair and Johnny Appleseed Park
  Object.assign(DEFS, STAGES4.defs);
  for (const id in STAGES4.redraw) DEFS[id].draw = STAGES4.redraw[id];
  const ROTATION = ['bluff', 'tnt', 'bigbend', 'deadwood'].concat(MORESTAGES.rotation, STAGES4.rotation);

  // the finish on every arena (js/stages3.js): its own extra scenery, light, colored fog, a color grade and gothic dark corners
  for (const id in DEFS) {
    const draw = DEFS[id].draw;
    DEFS[id].draw = (B, F) => { draw(B, F); LKV.finish(B, F, id); };
  }
  // bats crossing every sky now and then
  function bats(g, t) {
    for (let i = 0; i < 4; i++) { const ph = (t * 0.06 + i * 0.27) % 1; if (ph > 0.35) continue; const x = ph / 0.35 * (BW + 80) - 40, y = 30 + i * 18 + Math.sin(t * 2 + i) * 8, f = Math.sin(t * 20 + i) * 3;
      g.fillStyle = '#020104'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - 3 - f, x - 8, y + f * 0.5); g.quadraticCurveTo(x - 4, y - 1, x, y + 2); g.quadraticCurveTo(x + 4, y - 1, x + 8, y + f * 0.5); g.quadraticCurveTo(x + 4, y - 3 - f, x, y); g.fill(); }
  }
  const live2 = (g, id, t, info) => { live(g, id, t, info); MORESTAGES.live(g, id, t); LKV.live(g, id, t); bats(g, t); };
  STAGES.define({ defs: DEFS, fallback: 'bluff', rotation: ROTATION, single: ROTATION.concat(['newell', 'sawmill']), live: live2, drawBelow });
})();
