// Legendary Kombat: arenas for phases 2 and 3 (nine home haunts and the two boss stages).
// js/stages.js merges these in and gives every arena the same darker, more gothic finish.
'use strict';
const MORESTAGES = (() => {
  const { R, PI, H, AWX, BW, FY, rand, rr, shade, setSeed, vg, hgf, glow, speckle, grime, wall, stones, win, stars, clouds, fog, vignette, pfloor, treeline, tree, moon, lamp } = STAGES.kit;
  const sign = (B, x, y, w, h, txt, bg = '#e8dcb8', fg = '#2a1a10', size = 9) => { B.fillStyle = bg; B.fillRect(x, y, w, h); B.fillStyle = fg; B.font = size + 'px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText(txt, x + w / 2, y + h / 2 + size * 0.38); };
  const moss = (B, n, y0, y1, c) => { for (let i = 0; i < n; i++) { const x = rr(0, BW), y = rr(y0, y1); B.strokeStyle = c; B.lineWidth = 0.8; B.beginPath(); B.moveTo(x, y); B.quadraticCurveTo(x + rr(-3, 3), y + 10, x + rr(-2, 2), y + rr(14, 30)); B.stroke(); } };
  const water = (F, y, h, c1, c2) => { vg(F, 0, y, AWX, h, [c1, c2]); for (let i = 0; i < 80; i++) { F.fillStyle = `rgba(200,220,220,${rr(0.05, 0.2)})`; F.fillRect(rr(0, AWX), rr(y, y + h), rr(4, 18), 0.8); } };
  const cypress = (B, x, base, h) => { B.fillStyle = '#1a1e14'; B.beginPath(); B.moveTo(x - h * 0.12, base); B.quadraticCurveTo(x - h * 0.03, base - h * 0.3, x - h * 0.02, base - h); B.lineTo(x + h * 0.02, base - h); B.quadraticCurveTo(x + h * 0.03, base - h * 0.3, x + h * 0.12, base); B.fill();
    for (let k = 0; k < 4; k++) { B.fillStyle = k % 2 ? '#1e2a18' : '#162214'; B.beginPath(); B.ellipse(x + rr(-14, 14), base - h * (0.55 + k * 0.12), h * 0.18, h * 0.07, 0, 0, PI * 2); B.fill(); } moss(B, 6, base - h * 0.7, base - h * 0.45, 'rgba(120,130,100,0.5)'); };

  // ---------- MOCA GOAT FARM: Moca, Puerto Rico. A run-down goat farm under a huge, sick moon; drained goats ----------
  // a royal palm: smooth gray trunk with ring scars, a swollen base, the green crownshaft, and long arching fronds with hanging leaflets
  function royalPalm(B, x, base, h, lean, dark) {
    const tx = x + lean * h, ty = base - h, trunk = dark ? '#1a1820' : '#4a4650', ring = dark ? '#0e0c12' : '#2e2a34';
    B.fillStyle = trunk; B.beginPath(); B.moveTo(x - h * 0.06, base); B.quadraticCurveTo(x - h * 0.03, base - h * 0.2, x + lean * h * 0.5 - h * 0.025, base - h * 0.55); B.lineTo(tx - h * 0.02, ty + h * 0.1);
    B.lineTo(tx + h * 0.02, ty + h * 0.1); B.lineTo(x + lean * h * 0.5 + h * 0.025, base - h * 0.55); B.quadraticCurveTo(x + h * 0.03, base - h * 0.2, x + h * 0.06, base); B.fill();
    for (let k = 1; k < 14; k++) { const t = k / 14, px = x + lean * h * t, py = base - h * 0.9 * t, w = h * (0.05 - t * 0.025); B.strokeStyle = ring; B.lineWidth = 0.8; B.beginPath(); B.moveTo(px - w, py); B.lineTo(px + w, py + 0.6); B.stroke(); }
    // the crownshaft
    B.fillStyle = dark ? '#121a10' : '#3a5a2a'; B.beginPath(); B.ellipse(tx, ty + h * 0.05, h * 0.028, h * 0.07, 0, 0, PI * 2); B.fill();
    // fronds: arching out and drooping, leaflets hanging off each one; a few dead ones hang straight down
    const fc = dark ? '#0c140c' : '#1e3a1c';
    for (let i = 0; i < 11; i++) {
      const a = -PI + i * PI / 10 + rr(-0.1, 0.1), L = h * rr(0.36, 0.5), droop = 0.5 + Math.abs(Math.cos(a)) * 0.6;
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.35 + L * droop * 0.55, cx = tx + Math.cos(a) * L * 0.5, cy = ty + Math.sin(a) * L * 0.6 - L * 0.15;
      B.strokeStyle = fc; B.lineWidth = 1.4; B.beginPath(); B.moveTo(tx, ty); B.quadraticCurveTo(cx, cy, ex, ey); B.stroke();
      for (let k = 1; k < 12; k++) { const t = k / 12, u = 1 - t, px = u * u * tx + 2 * u * t * cx + t * t * ex, py = u * u * ty + 2 * u * t * cy + t * t * ey, ll = (1 - t * 0.6) * h * 0.06;
        B.lineWidth = 0.8; B.beginPath(); B.moveTo(px, py); B.lineTo(px - 1.5, py + ll); B.moveTo(px, py); B.lineTo(px + 1.5, py + ll); B.stroke(); }
    }
    for (let i = 0; i < 2; i++) { const dx = rr(-6, 6); B.strokeStyle = dark ? '#1a1408' : '#5a4a24'; B.lineWidth = 2; B.beginPath(); B.moveTo(tx + dx * 0.3, ty + h * 0.06); B.quadraticCurveTo(tx + dx, ty + h * 0.15, tx + dx * 1.4, ty + h * 0.28); B.stroke(); }
  }
  // a tin-roofed shack, leaning, patched, with a broken window and a sagging porch
  function shack(B, x, base, w, h, tilt, c) {
    B.save(); B.translate(x, base); B.rotate(tilt);
    B.fillStyle = c; B.fillRect(0, -h, w, h);
    for (let px = 2; px < w; px += 5) { B.fillStyle = 'rgba(0,0,0,' + rr(0.15, 0.4) + ')'; B.fillRect(px, -h, 0.8, h); }
    for (let i = 0; i < 3; i++) { B.fillStyle = shade(c, rr(-0.35, 0.25)); B.fillRect(rr(2, w - 16), -rr(8, h - 6), rr(8, 16), rr(6, 12)); }   // patched boards
    // corrugated tin roof, rusted, one sheet peeled up
    B.fillStyle = '#5a3a2a'; B.beginPath(); B.moveTo(-8, -h); B.lineTo(w * 0.5, -h - h * 0.35); B.lineTo(w + 8, -h); B.closePath(); B.fill();
    for (let rx = -6; rx < w + 6; rx += 3) { B.strokeStyle = 'rgba(160,90,50,0.45)'; B.lineWidth = 0.7; B.beginPath(); B.moveTo(rx, -h); B.lineTo(w * 0.5 + (rx - w * 0.5) * 0.3, -h - h * 0.3); B.stroke(); }
    B.fillStyle = '#6a4a34'; B.beginPath(); B.moveTo(w * 0.55, -h - h * 0.3); B.lineTo(w * 0.85, -h - h * 0.4); B.lineTo(w * 0.9, -h - h * 0.16); B.closePath(); B.fill();
    // a window with jagged broken glass and a dim glow, a hanging shutter
    const wx = w * 0.18, wy = -h * 0.72; B.fillStyle = '#0a0606'; B.fillRect(wx, wy, 12, 12); B.fillStyle = 'rgba(255,170,90,0.35)'; B.fillRect(wx + 1, wy + 6, 10, 5);
    B.fillStyle = 'rgba(170,190,200,0.4)'; B.beginPath(); B.moveTo(wx, wy); B.lineTo(wx + 7, wy); B.lineTo(wx + 3, wy + 5); B.lineTo(wx, wy + 8); B.fill();
    B.save(); B.translate(wx + 12, wy); B.rotate(0.5); B.fillStyle = shade(c, -0.2); B.fillRect(0, 0, 6, 12); B.restore();
    // a door hanging open, and the porch roof sagging on crooked posts
    B.fillStyle = '#060404'; B.fillRect(w * 0.6, -h * 0.62, 11, h * 0.62); B.fillStyle = shade(c, -0.3); B.beginPath(); B.moveTo(w * 0.6 + 11, -h * 0.62); B.lineTo(w * 0.6 + 17, -h * 0.58); B.lineTo(w * 0.6 + 17, 0); B.lineTo(w * 0.6 + 11, 0); B.fill();
    B.fillStyle = '#3a2a1e'; B.beginPath(); B.moveTo(-2, -h * 0.55); B.lineTo(-22, -h * 0.4); B.lineTo(-22, -h * 0.36); B.lineTo(-2, -h * 0.5); B.fill(); B.fillRect(-21, -h * 0.38, 1.6, h * 0.38); B.save(); B.translate(-12, 0); B.rotate(0.12); B.fillRect(0, -h * 0.45, 1.6, h * 0.45); B.restore();
    B.restore();
  }
  function moca(B, F) {
    LKV.sky(B, 'moca');   // the vivid night sky (js/stages3.js)
    setSeed(101); stars(B, 120, 90);
    // a huge, low, sickly moon with a haze ring, half veiled by ragged cloud, and bats crossing it
    const mx = 900, my = 70, mr = 46;
    glow(B, mx, my, mr * 4, 'rgba(230,200,160,0.28)', 1); B.strokeStyle = 'rgba(230,210,170,0.18)'; B.lineWidth = 6; B.beginPath(); B.arc(mx, my, mr * 1.9, 0, PI * 2); B.stroke();
    const mg = B.createRadialGradient(mx - 12, my - 12, 4, mx, my, mr); mg.addColorStop(0, '#fff4d8'); mg.addColorStop(0.7, '#e8c8a0'); mg.addColorStop(1, '#b08868'); B.fillStyle = mg; B.beginPath(); B.arc(mx, my, mr, 0, PI * 2); B.fill();
    for (const [dx, dy, r] of [[-14, -8, 9], [10, 12, 7], [16, -16, 5], [-8, 18, 6], [-24, 10, 4]]) { B.fillStyle = 'rgba(150,110,80,0.35)'; B.beginPath(); B.arc(mx + dx, my + dy, r, 0, PI * 2); B.fill(); }
    for (let i = 0; i < 5; i++) { const cy = my - 20 + i * 11, cx = mx - 120 + rr(-30, 60), w = rr(80, 170); B.fillStyle = 'rgba(16,8,26,' + rr(0.55, 0.8) + ')'; B.beginPath(); B.ellipse(cx + w / 2, cy, w / 2, rr(3, 6), 0, 0, PI * 2); B.fill(); }
    for (const [bx, by, s] of [[860, 58, 1], [930, 84, 0.8], [960, 50, 0.7], [700, 40, 0.6]]) { B.fillStyle = '#08040c'; B.beginPath(); B.moveTo(bx, by); B.quadraticCurveTo(bx - 6 * s, by - 5 * s, bx - 11 * s, by - 1 * s); B.quadraticCurveTo(bx - 6 * s, by - 1 * s, bx, by + 2 * s); B.quadraticCurveTo(bx + 6 * s, by - 1 * s, bx + 11 * s, by - 1 * s); B.quadraticCurveTo(bx + 6 * s, by - 5 * s, bx, by); B.fill(); }
    // the hills, a far row of palms in silhouette
    B.fillStyle = '#0e0a16'; B.beginPath(); B.moveTo(0, 124); B.quadraticCurveTo(320, 84, 640, 114); B.quadraticCurveTo(960, 80, BW, 118); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    setSeed(103); for (const x of [40, 230, 410, 610, 1090, 1220]) royalPalm(B, x, 150, rr(70, 95), rr(-0.08, 0.08), true);
    // the farm: a sagging barn with a broken back and gaps in the boards, two leaning shacks
    B.save(); B.translate(640, 186); B.fillStyle = '#3a1a16'; B.beginPath(); B.moveTo(-70, 0); B.lineTo(-72, -70); B.lineTo(-10, -104); B.quadraticCurveTo(10, -92, 24, -100); B.lineTo(74, -66); B.lineTo(76, 0); B.closePath(); B.fill();
    for (let x = -68; x < 74; x += 6) { B.fillStyle = 'rgba(0,0,0,' + rr(0.2, 0.5) + ')'; B.fillRect(x, -68, 0.9, 68); }
    for (let i = 0; i < 5; i++) { B.fillStyle = '#0a0406'; B.fillRect(rr(-60, 60), -rr(20, 64), rr(3, 6), rr(8, 22)); }   // missing boards
    B.fillStyle = '#2a0e0c'; B.beginPath(); B.moveTo(-80, -68); B.lineTo(-10, -108); B.quadraticCurveTo(10, -96, 24, -104); B.lineTo(84, -64); B.lineTo(76, -62); B.lineTo(22, -96); B.quadraticCurveTo(10, -88, -10, -100); B.lineTo(-72, -64); B.fill();
    B.fillStyle = '#060304'; B.fillRect(-16, -50, 32, 50); B.fillStyle = 'rgba(255,150,80,0.25)'; B.fillRect(-14, -20, 28, 20);
    B.save(); B.translate(16, -50); B.rotate(0.25); B.fillStyle = '#2e1410'; B.fillRect(0, 0, 14, 50); B.restore();
    B.fillStyle = '#0a0406'; B.beginPath(); B.moveTo(-4, -82); B.lineTo(6, -82); B.lineTo(4, -70); B.lineTo(-6, -72); B.fill();
    B.restore();
    setSeed(104); shack(B, 330, 186, 70, 52, -0.04, '#4a3a30'); shack(B, 940, 186, 80, 58, 0.035, '#3a3430');
    // a hand-painted sign nailed crooked to a post
    B.save(); B.translate(1110, 150); B.rotate(-0.08); B.fillStyle = '#5a4a34'; B.fillRect(-34, -10, 68, 18); B.fillStyle = '#6a0a10'; B.font = '9px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText('CABRAS', 0, 3); B.restore(); B.fillStyle = '#2a1e14'; B.fillRect(1108, 158, 3, 28);
    // the goat pen: a broken slat fence, slats missing and leaning
    setSeed(105); for (let x = 0; x < BW; x += 14) { if (rand() < 0.15) continue; B.save(); B.translate(x, 186); B.rotate(rr(-0.12, 0.12)); B.fillStyle = '#3a2e22'; B.fillRect(0, -rr(20, 28), 3, 28); B.restore(); }
    B.fillStyle = '#3a2e22'; for (const y of [166, 178]) for (let x = 0; x < BW; x += 90) { if (rand() < 0.2) continue; B.save(); B.translate(x, y); B.rotate(rr(-0.05, 0.05)); B.fillRect(0, 0, 88, 3); B.restore(); }
    // the goats on the ground behind the fence, drained white, each with its three small holes
    for (const x of [200, 470, 1040]) { B.fillStyle = '#d8d4cc'; B.beginPath(); B.ellipse(x, 182, 16, 6, 0, 0, PI * 2); B.fill(); B.beginPath(); B.ellipse(x + 15, 179, 6, 4, 0.4, 0, PI * 2); B.fill(); B.fillStyle = '#6a0a10'; for (let i = 0; i < 3; i++) B.fillRect(x + 10 + i * 2, 177, 1.2, 1.2); }
    // near palms, big and detailed, framing the fight
    setSeed(106); royalPalm(B, 110, 190, 150, 0.06, false); royalPalm(B, 1170, 190, 165, -0.07, false); royalPalm(B, 520, 190, 120, 0.03, false);
    fog(B, 150, 40, 'rgba(70,60,90,0.35)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a2e22', '#1e1810', { rows: 8 });
    setSeed(102); for (let i = 0; i < 120; i++) { F.fillStyle = 'rgba(60,80,40,0.5)'; const x = rr(0, AWX), y = rr(FY, H); F.fillRect(x, y - 3, 1, 3); }
  }

  // ---------- SKUNK APE COUNTRY: the Big Cypress swamp near Ochopee, Florida. Cypress, an airboat, gators ----------
  function skunkape(B, F) {
    LKV.sky(B, 'skunkape');   // the vivid night sky (js/stages3.js)
    setSeed(111); stars(B, 60, 60); moon(B, 300, 40, 13, '#d8e0c8');
    for (let i = 0; i < 16; i++) cypress(B, rr(0, BW), 176, rr(80, 150));
    fog(B, 120, 70, 'rgba(110,140,110,0.3)');
    water(B, 172, 18, '#0e1a16', '#08100c');
    // an airboat tied up, the big cage fan, and gator eyes in the water
    const ax = 900; B.fillStyle = '#5a5a60'; B.fillRect(ax - 50, 168, 100, 8); B.fillStyle = '#3a3a40'; B.fillRect(ax + 30, 140, 4, 30); B.strokeStyle = '#6a6a70'; B.lineWidth = 1.4; B.beginPath(); B.arc(ax + 40, 146, 18, 0, PI * 2); B.stroke(); B.fillStyle = '#2a2a30'; B.fillRect(ax - 10, 150, 10, 18);
    for (const x of [180, 520, 1150]) { B.fillStyle = '#1a2414'; B.beginPath(); B.ellipse(x, 176, 14, 2, 0, 0, PI * 2); B.fill(); B.fillStyle = '#c8a020'; B.fillRect(x - 4, 174, 2, 1.4); B.fillRect(x + 1, 174, 2, 1.4); }
    vignette(B, BW);
    pfloor(F, 'plain', '#2a2a1a', '#141408', { rows: 8, wet: true });
    setSeed(112); for (let i = 0; i < 40; i++) { F.fillStyle = 'rgba(80,100,60,0.4)'; F.beginPath(); F.ellipse(rr(0, AWX), rr(FY + 4, H), rr(6, 14), rr(1.5, 3), 0, 0, PI * 2); F.fill(); }
  }

  // ---------- SCAPE ORE SWAMP: Browntown, near Bishopville, South Carolina. A night road by the swamp, a chewed-up car ----------
  function scapeore(B, F) {
    LKV.sky(B, 'scapeore');   // the vivid night sky (js/stages3.js)
    setSeed(121); stars(B, 80, 70);
    for (let i = 0; i < 12; i++) cypress(B, rr(0, BW), 168, rr(70, 120));
    fog(B, 130, 50, 'rgba(90,110,90,0.32)');
    // the 1985 sedan pulled off on the shoulder, fender chewed, headlights still on
    const cx = 430; B.fillStyle = '#5a1a18'; B.beginPath(); B.moveTo(cx - 70, 180); B.lineTo(cx - 66, 162); B.lineTo(cx - 36, 160); B.lineTo(cx - 22, 146); B.lineTo(cx + 30, 146); B.lineTo(cx + 46, 160); B.lineTo(cx + 74, 162); B.lineTo(cx + 76, 180); B.closePath(); B.fill();
    B.fillStyle = 'rgba(160,190,210,0.25)'; B.fillRect(cx - 18, 149, 22, 10); B.fillRect(cx + 7, 149, 22, 10);
    B.fillStyle = '#0a0a0a'; for (const x of [cx - 46, cx + 50]) { B.beginPath(); B.arc(x, 180, 9, 0, PI * 2); B.fill(); }
    B.fillStyle = '#040404'; B.beginPath(); B.moveTo(cx + 54, 162); B.lineTo(cx + 60, 168); B.lineTo(cx + 56, 172); B.lineTo(cx + 64, 176); B.lineTo(cx + 74, 170); B.lineTo(cx + 74, 162); B.fill();
    glow(B, cx + 80, 168, 40, 'rgba(255,250,210,0.35)', 1); B.fillStyle = 'rgba(255,250,210,0.12)'; B.beginPath(); B.moveTo(cx + 76, 166); B.lineTo(BW, 140); B.lineTo(BW, 190); B.closePath(); B.fill();
    sign(B, 900, 150, 60, 24, 'SCAPE ORE', '#2a5a2a', '#e8e8e0', 8); B.fillStyle = '#3a3a3a'; B.fillRect(928, 174, 3, 14);
    vignette(B, BW);
    // the road: cracked asphalt with a faded center line
    pfloor(F, 'plain', '#2a2a2c', '#141416', { rows: 8 });
    for (let x = 0; x < AWX; x += 60) { F.fillStyle = 'rgba(220,200,80,0.45)'; F.fillRect(x, FY + 20, 30, 2); }
    speckle(F, 0, FY, AWX, H - FY, 1200, 0.4, 0.06);
  }

  // ---------- VAN METER MINE: Van Meter, Iowa, 1903. The brick works, lanterns, a mob with rifles. Pit: the mine shaft ----------
  function vanmeter(B, F) {
    LKV.sky(B, 'vanmeter');   // the vivid night sky (js/stages3.js)
    setSeed(131); stars(B, 80, 60); clouds(B, 20, 70, 10, 'rgba(14,10,16,0.75)', 'rgba(160,140,130,0.18)', 1);
    // the brick works behind: beehive kilns glowing at their doors, drying sheds, a tall smokestack with smoke
    B.fillStyle = '#4a2018'; B.fillRect(1010, 10, 24, 110); B.fillStyle = '#2a1410'; B.fillRect(1006, 6, 32, 8);
    for (let i = 0; i < 6; i++) { B.fillStyle = `rgba(90,80,80,${0.35 - i * 0.05})`; B.beginPath(); B.arc(1022 - i * 16, 0 - i * 4, 10 + i * 5, 0, PI * 2); B.fill(); }
    for (const [x, r] of [[880, 34], [960, 30], [1100, 36]]) { B.fillStyle = '#6a3020'; B.beginPath(); B.arc(x, 150, r, PI, 0); B.fill(); B.fillRect(x - r, 150, r * 2, 36);
      for (let y = 120; y < 186; y += 5) { B.fillStyle = 'rgba(0,0,0,0.2)'; B.fillRect(x - r, y, r * 2, 0.8); }
      B.fillStyle = '#1a0a06'; B.beginPath(); B.moveTo(x - 8, 186); B.lineTo(x - 8, 166); B.arc(x, 166, 8, PI, 0); B.lineTo(x + 8, 186); B.fill(); glow(B, x, 176, 18, 'rgba(255,120,40,0.5)', 1); }
    txt2(B, 'VAN METER BRICK & TILE WORKS', 990, 104, 9);
    // the hillside on the left with the timbered mine entrance (the adit), rails running out of it
    B.fillStyle = '#2a2218'; B.beginPath(); B.moveTo(0, 186); B.lineTo(0, 80); B.quadraticCurveTo(160, 70, 300, 120); B.quadraticCurveTo(360, 150, 380, 186); B.fill();
    for (let i = 0; i < 30; i++) { B.fillStyle = 'rgba(60,80,40,0.5)'; B.fillRect(rr(0, 300), rr(90, 180), 2, 4); }
    const ax = 180; B.fillStyle = '#050403'; B.beginPath(); B.moveTo(ax - 30, 186); B.lineTo(ax - 30, 136); B.quadraticCurveTo(ax, 124, ax + 30, 136); B.lineTo(ax + 30, 186); B.fill();
    B.fillStyle = '#5a4028'; B.fillRect(ax - 36, 132, 8, 54); B.fillRect(ax + 28, 132, 8, 54); B.fillRect(ax - 40, 126, 80, 10);   // the timber set
    B.fillStyle = 'rgba(0,0,0,0.3)'; B.fillRect(ax - 40, 134, 80, 2);
    B.fillStyle = '#d8c8a0'; B.fillRect(ax - 26, 112, 52, 12); B.fillStyle = '#3a1a10'; B.font = '8px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText('MINE No. 2', ax, 118);
    glow(B, ax + 44, 140, 20, 'rgba(255,200,120,0.5)', 1); B.fillStyle = '#ffd890'; B.fillRect(ax + 42, 138, 4, 6);   // a lantern on a nail
    // the rail track out of the adit, and a loaded ore cart on it
    B.strokeStyle = '#6a6a70'; B.lineWidth = 1.6; B.beginPath(); B.moveTo(ax - 18, 186); B.lineTo(ax - 10, 168); B.moveTo(ax + 18, 186); B.lineTo(ax + 10, 168); B.stroke();
    for (let y = 170; y < 186; y += 4) { B.fillStyle = '#3a2a1a'; B.fillRect(ax - 16 - (y - 170) * 0.4, y, 32 + (y - 170) * 0.8, 1.6); }
    const cx2 = 300; B.fillStyle = '#4a4440'; B.beginPath(); B.moveTo(cx2 - 22, 160); B.lineTo(cx2 + 22, 160); B.lineTo(cx2 + 18, 178); B.lineTo(cx2 - 18, 178); B.fill(); B.fillStyle = '#2a2420'; B.beginPath(); B.arc(cx2 - 11, 180, 5, 0, PI * 2); B.arc(cx2 + 11, 180, 5, 0, PI * 2); B.fill();
    B.fillStyle = '#1a1410'; B.beginPath(); B.ellipse(cx2, 160, 20, 6, 0, PI, 0); B.fill(); B.strokeStyle = '#6a6a70'; B.lineWidth = 1.2; B.beginPath(); B.moveTo(260, 186); B.lineTo(360, 186); B.stroke();
    // the shaft headframe over the pit: a tall timber A-frame, braces, the big hoist wheel on top, cable down the shaft
    const hx = 640; B.strokeStyle = '#5a4028'; B.lineWidth = 6; B.beginPath(); B.moveTo(hx - 60, 186); B.lineTo(hx - 14, 54); B.moveTo(hx + 60, 186); B.lineTo(hx + 14, 54); B.stroke();
    B.lineWidth = 3; B.beginPath(); for (const y of [150, 112, 76]) { const w = 60 - (186 - y) * 0.35; B.moveTo(hx - w, y); B.lineTo(hx + w, y); } B.moveTo(hx - 52, 150); B.lineTo(hx + 40, 112); B.moveTo(hx + 52, 150); B.lineTo(hx - 40, 112); B.stroke();
    B.lineWidth = 4; B.beginPath(); B.moveTo(hx + 60, 186); B.lineTo(hx + 130, 120); B.lineTo(hx + 14, 60); B.stroke();   // the back leg toward the engine house
    B.strokeStyle = '#2a2a2e'; B.lineWidth = 3; B.beginPath(); B.arc(hx, 48, 18, 0, PI * 2); B.stroke(); B.lineWidth = 1.4; for (let i = 0; i < 6; i++) { const a = i * PI / 3; B.beginPath(); B.moveTo(hx, 48); B.lineTo(hx + Math.cos(a) * 18, 48 + Math.sin(a) * 18); B.stroke(); }
    B.fillStyle = '#2a2a2e'; B.beginPath(); B.arc(hx, 48, 3, 0, PI * 2); B.fill();
    B.strokeStyle = '#8a8a90'; B.lineWidth = 1; B.beginPath(); B.moveTo(hx + 18, 48); B.lineTo(hx + 18, 186); B.moveTo(hx - 18, 48); B.lineTo(hx + 140, 150); B.stroke();
    // the engine house with its lit window
    B.fillStyle = '#3a2418'; B.fillRect(hx + 130, 140, 70, 46); B.beginPath(); B.moveTo(hx + 126, 140); B.lineTo(hx + 165, 120); B.lineTo(hx + 204, 140); B.fill(); B.fillStyle = 'rgba(255,200,120,0.6)'; B.fillRect(hx + 150, 154, 12, 10);
    // the 1903 townsfolk with rifles and lanterns, watching from both sides of the yard
    for (let i = 0; i < 10; i++) { const x = (i < 5 ? 400 + i * 28 : 760 + (i - 5) * 30), y = 186, h = 30 + (i % 3) * 2;
      B.fillStyle = '#100c0a'; B.fillRect(x - 5, y - h, 10, h); B.beginPath(); B.arc(x, y - h - 4, 4, 0, PI * 2); B.fill(); B.fillRect(x - 6, y - h - 9, 12, 2); B.fillRect(x - 4, y - h - 12, 8, 3);
      if (i % 2) { B.strokeStyle = '#100c0a'; B.lineWidth = 1.6; B.beginPath(); B.moveTo(x + 2, y - h + 6); B.lineTo(x + 14, y - h - 12); B.stroke(); } else { B.fillStyle = '#ffd890'; B.fillRect(x + 6, y - h + 10, 3, 4); glow(B, x + 7, y - h + 12, 12, 'rgba(255,200,120,0.5)', 1); } }
    fog(B, 150, 40, 'rgba(80,60,50,0.3)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a2a1e', '#1a120c', { rows: 8 });
    for (let i = 0; i < 30; i++) { F.fillStyle = 'rgba(140,60,40,0.5)'; F.fillRect(rr(0, AWX), rr(FY + 4, H), 6, 3); }
    // the shaft collar in the yard: a timbered square opening into the dark
    F.fillStyle = '#050403'; F.beginPath(); F.ellipse(AWX / 2, FY + 3, 70, 6, 0, 0, PI * 2); F.fill(); F.fillStyle = '#5a4028'; F.fillRect(AWX / 2 - 66, FY - 1, 132, 4); F.fillRect(AWX / 2 - 74, FY + 3, 8, 6); F.fillRect(AWX / 2 + 66, FY + 3, 8, 6);
  }
  function txt2(B, s2, x, y, size) { B.fillStyle = '#d8c8a0'; B.font = `${size}px Georgia, "Times New Roman", serif`; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText(s2, x, y); }

  // ---------- LITTLE MIAMI BRIDGE: Loveland, Ohio. Night, rain, headlights, a guardrail above the river ----------
  function loveland(B, F) {
    LKV.sky(B, 'loveland');   // the vivid night sky (js/stages3.js)
    setSeed(141); treeline(B, 120, 50, '#0a100c', 30, 60);
    water(B, 150, 40, '#0c161e', '#060a10');
    // one bridge: we're standing on its deck, and its own steel truss rises right behind the fighters (the river and the
    // far bank show through the openings), with the guardrail running along the bottom chord
    glow(B, 220, 160, 50, 'rgba(255,250,220,0.4)', 1); glow(B, 260, 160, 50, 'rgba(255,250,220,0.4)', 1);
    const TB = 182, TT = 92, BAY = 80, ST = '#3a4048', STL = '#5a626c';
    for (let x = -40; x < BW + 80; x += BAY) {
      B.strokeStyle = ST; B.lineWidth = 5; B.beginPath(); B.moveTo(x, TB); B.lineTo(x, TT); B.stroke();                       // vertical
      B.lineWidth = 3.4; B.beginPath(); B.moveTo(x, TT); B.lineTo(x + BAY, TB); B.stroke();                                  // diagonal
      B.strokeStyle = 'rgba(255,255,255,0.12)'; B.lineWidth = 1; B.beginPath(); B.moveTo(x - 2, TB); B.lineTo(x - 2, TT); B.stroke();
      for (let y = TT + 8; y < TB; y += 14) { B.fillStyle = STL; B.fillRect(x - 1.2, y, 2.4, 2.4); }                        // rivets
      B.fillStyle = ST; B.fillRect(x - 7, TT - 2, 14, 10); B.fillRect(x - 7, TB - 8, 14, 10);                                  // gusset plates
    }
    B.fillStyle = ST; B.fillRect(0, TT - 4, BW, 8); B.fillRect(0, TB - 6, BW, 8); B.fillStyle = 'rgba(255,255,255,0.14)'; B.fillRect(0, TT - 4, BW, 1.4);
    // the overhead bracing between the two trusses
    for (let x = 0; x < BW; x += BAY) { B.strokeStyle = 'rgba(40,46,54,0.8)'; B.lineWidth = 2; B.beginPath(); B.moveTo(x, TT - 4); B.lineTo(x + BAY / 2, TT - 16); B.lineTo(x + BAY, TT - 4); B.stroke(); }
    B.fillStyle = 'rgba(40,46,54,0.85)'; B.fillRect(0, TT - 18, BW, 3);
    // the guardrail on the deck, along the foot of the truss
    for (let x = 0; x < BW; x += 40) { B.fillStyle = '#5a5e64'; B.fillRect(x, 170, 3, 16); } B.fillStyle = '#7a7e84'; B.fillRect(0, 172, BW, 5); B.fillStyle = 'rgba(255,255,255,0.18)'; B.fillRect(0, 172, BW, 1);
    sign(B, 1010, 120, 70, 18, 'LOVELAND', '#2a5a2a', '#e8e8e0', 8);
    vignette(B, BW);
    pfloor(F, 'plain', '#262a2e', '#121416', { rows: 8, wet: true });
    for (let x = 0; x < AWX; x += 60) { F.fillStyle = 'rgba(230,230,230,0.35)'; F.fillRect(x, FY + 22, 30, 2); }
  }

  // ---------- JOHNNY APPLESEED PARK: Fort Wayne, Indiana. Orchard rows, festival tents, the riverbank, his grave ----------
  function appleseed(B, F) {
    LKV.sky(B, 'appleseed');   // the vivid night sky (js/stages3.js)
    setSeed(151); stars(B, 80, 60); moon(B, 160, 36, 13, '#e8dcc8');
    // gnarled apple trees in rows, bare-ish, with a few red apples
    for (let i = 0; i < 9; i++) { const x = 60 + i * 140 + rr(-20, 20); B.strokeStyle = '#1e140c'; B.lineWidth = 4; B.beginPath(); B.moveTo(x, 186); B.quadraticCurveTo(x - 6, 150, x + 4, 120); B.stroke(); for (let k = 0; k < 6; k++) { const a = -PI / 2 + rr(-1.2, 1.2); B.lineWidth = 2; B.beginPath(); B.moveTo(x + 4, 125); B.quadraticCurveTo(x + Math.cos(a) * 20, 110 + Math.sin(a) * 10, x + Math.cos(a) * 40, 100 + Math.sin(a) * 26); B.stroke(); }
      B.fillStyle = 'rgba(30,40,24,0.85)'; B.beginPath(); B.ellipse(x + 4, 104, 40, 22, 0, 0, PI * 2); B.fill(); for (let k = 0; k < 5; k++) { B.fillStyle = '#7a1414'; B.beginPath(); B.arc(x + rr(-30, 34), rr(94, 120), 2.2, 0, PI * 2); B.fill(); } }
    // the festival tents, closed for the night
    for (const x of [380, 760]) { B.fillStyle = '#5a4a3a'; B.beginPath(); B.moveTo(x - 50, 186); B.lineTo(x, 136); B.lineTo(x + 50, 186); B.fill(); B.fillStyle = 'rgba(0,0,0,0.3)'; B.beginPath(); B.moveTo(x, 136); B.lineTo(x + 50, 186); B.lineTo(x + 10, 186); B.fill(); }
    // the grave on the little hill, an iron fence round it
    B.fillStyle = '#16140e'; B.beginPath(); B.ellipse(1060, 186, 90, 22, 0, PI, 0); B.fill(); B.fillStyle = '#6a6660'; B.fillRect(1052, 152, 16, 18); B.strokeStyle = '#2a2a2e'; B.lineWidth = 1; for (let x = 1020; x < 1100; x += 6) { B.beginPath(); B.moveTo(x, 172); B.lineTo(x, 158); B.stroke(); }
    fog(B, 150, 40, 'rgba(90,80,100,0.3)'); vignette(B, BW);
    pfloor(F, 'plain', '#2a2a1a', '#14140a', { rows: 8 });
    setSeed(152); for (let i = 0; i < 30; i++) { F.fillStyle = '#5a1010'; F.beginPath(); F.arc(rr(0, AWX), rr(FY + 4, H), 2, 0, PI * 2); F.fill(); }
  }

  // ---------- POPE LICK CREEK: Louisville, Kentucky. Woods and the creek bank, nothing else ----------
  function popelick(B, F) {
    LKV.sky(B, 'popelick');   // the vivid night sky (js/stages3.js)
    setSeed(161); clouds(B, 10, 80, 10, 'rgba(10,8,12,0.8)', 'rgba(120,110,120,0.15)', 1); moon(B, 700, 34, 12, '#c8c0b0');
    for (let i = 0; i < 26; i++) { const x = rr(0, BW), h = rr(80, 160); B.strokeStyle = '#0c0a08'; B.lineWidth = rr(3, 7); B.beginPath(); B.moveTo(x, 190); B.quadraticCurveTo(x + rr(-8, 8), 190 - h * 0.5, x + rr(-6, 6), 190 - h); B.stroke(); for (let k = 0; k < 4; k++) { B.lineWidth = 1.2; B.beginPath(); const y = 190 - h * (0.5 + k * 0.12); B.moveTo(x, y); B.lineTo(x + rr(-30, 30), y - rr(10, 30)); B.stroke(); } }
    fog(B, 130, 70, 'rgba(110,100,110,0.35)');
    water(B, 172, 16, '#0e1210', '#060806');
    for (let i = 0; i < 5; i++) { B.fillStyle = '#2a2622'; B.beginPath(); B.ellipse(rr(0, BW), 180, rr(14, 30), 5, 0, 0, PI * 2); B.fill(); }
    vignette(B, BW);
    pfloor(F, 'plain', '#2a2218', '#120e08', { rows: 8 });
    setSeed(162); for (let i = 0; i < 80; i++) { F.fillStyle = shade('#4a3018', rr(-0.3, 0.2)); F.beginPath(); F.ellipse(rr(0, AWX), rr(FY + 2, H), rr(2, 4), rr(1, 2), rr(0, 3), 0, PI * 2); F.fill(); }
  }

  // ---------- TAOS PLAZA: Taos, New Mexico. The plaza's stepped adobe buildings, Taos Mountain, and Taos Pueblo in the
  // distance beyond the town (the fight stays in the plaza). Ladders, vigas, ristras, lit windows, farolitos and a crowd ----------
  // a stepped, multilevel adobe block: tiers set back one above another, each with vigas, small windows and doors,
  // ladders leaning up to the roofs; s scales it, lit lights some windows
  function adobeBlock(B, x, base, tiers, s, col, lit) {
    let w = tiers[0][0] * s, left = x;
    for (let t = 0; t < tiers.length; t++) {
      const [tw, th, off] = tiers[t], W = tw * s, Hh = th * s, bx = x + off * s, by = base - tiers.slice(0, t).reduce((a, r) => a + r[1] * s, 0);
      B.fillStyle = shade(col, -t * 0.04); B.beginPath(); B.moveTo(bx, by); B.lineTo(bx, by - Hh + 2 * s); B.quadraticCurveTo(bx + 1 * s, by - Hh, bx + 4 * s, by - Hh); B.lineTo(bx + W - 4 * s, by - Hh); B.quadraticCurveTo(bx + W - 1 * s, by - Hh, bx + W, by - Hh + 2 * s); B.lineTo(bx + W, by); B.fill();
      B.fillStyle = 'rgba(0,0,0,0.22)'; B.fillRect(bx + W - 5 * s, by - Hh, 5 * s, Hh);   // the shaded side
      B.fillStyle = 'rgba(255,230,190,0.08)'; B.fillRect(bx, by - Hh, W, 1.6 * s);
      for (let vx = bx + 5 * s; vx < bx + W - 4 * s; vx += 9 * s) { B.fillStyle = '#3a2414'; B.fillRect(vx, by - Hh + 3 * s, 2.4 * s, 2 * s); }   // vigas
      for (let k = 0; k < Math.floor(W / (16 * s)); k++) { const wx = bx + 6 * s + k * 16 * s, wy = by - Hh * 0.62; if (rand() < 0.35) { B.fillStyle = '#1a100a'; B.fillRect(wx, wy, 4 * s, 7 * s); } else { B.fillStyle = lit && rand() < 0.5 ? 'rgba(255,190,110,0.85)' : '#1a120c'; B.fillRect(wx, wy, 4 * s, 4 * s); } }
      // a ladder up to the next roof
      if (t < tiers.length - 1) { const lx = bx + W * 0.7; B.strokeStyle = '#5a3a20'; B.lineWidth = Math.max(1, 0.9 * s); B.beginPath(); B.moveTo(lx, by - Hh); B.lineTo(lx + 2 * s, by - Hh - 16 * s); B.moveTo(lx + 5 * s, by - Hh); B.lineTo(lx + 7 * s, by - Hh - 16 * s); B.stroke();
        for (let r = 3; r < 16; r += 3) { B.beginPath(); B.moveTo(lx + r * 0.12 * s, by - Hh - r * s); B.lineTo(lx + 5 * s + r * 0.12 * s, by - Hh - r * s); B.stroke(); } }
    }
  }
  function taos(B, F) {
    LKV.sky(B, 'taos');   // the vivid night sky (js/stages3.js)
    setSeed(171); stars(B, 140, 80); moon(B, 1000, 34, 14, '#f0e4c8');
    // Taos Mountain, big and dark behind everything
    B.fillStyle = '#1a1424'; B.beginPath(); B.moveTo(0, 120); B.lineTo(160, 86); B.lineTo(330, 70); B.lineTo(520, 40); B.lineTo(700, 58); B.lineTo(900, 76); B.lineTo(1100, 92); B.lineTo(BW, 110); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    B.fillStyle = 'rgba(200,190,220,0.08)'; B.beginPath(); B.moveTo(480, 52); B.lineTo(520, 40); B.lineTo(560, 50); B.lineTo(520, 60); B.fill();
    // Taos Pueblo in the distance: the multistory north house, terraces stepping up five levels, ladders, the creek
    setSeed(172);
    adobeBlock(B, 640, 146, [[150, 12, 0], [120, 11, 10], [92, 11, 18], [62, 11, 26], [34, 10, 32]], 1.05, '#8a6a52', false);
    adobeBlock(B, 815, 148, [[110, 11, 0], [84, 11, 8], [56, 10, 16], [30, 9, 22]], 1.05, '#86684e', false);
    B.fillStyle = 'rgba(150,170,200,0.3)'; B.fillRect(800, 147, 20, 2);
    B.fillStyle = 'rgba(230,210,190,0.55)'; B.font = '8px Georgia, "Times New Roman", serif'; B.textAlign = 'center'; B.fillText('TAOS PUEBLO', 720, 82);
    // the plaza: stepped two- and three-level adobe buildings around it, portals with posts, kiva chimneys
    setSeed(173);
    const blocks = [[0, [[230, 46, 0], [170, 32, 20], [96, 26, 48]]], [250, [[200, 52, 0], [140, 34, 34]]], [880, [[210, 50, 0], [150, 36, 30], [80, 26, 56]]], [1100, [[200, 44, 0], [130, 30, 40]]]];
    for (const [x, tiers] of blocks) {
      adobeBlock(B, x, 186, tiers, 1, '#8a5e40', true);
      // the portal along the ground floor: a roof on carved posts
      const W0 = tiers[0][0]; B.fillStyle = '#4a2e1a'; B.fillRect(x - 4, 186 - 34, W0 + 8, 5); for (let px = x; px <= x + W0; px += 34) { B.fillRect(px, 186 - 30, 4, 30); B.fillRect(px - 3, 186 - 32, 10, 3); }
      // a rounded kiva chimney
      const cx = x + W0 * 0.3, top = 186 - tiers.reduce((a, r) => a + r[1], 0); B.fillStyle = '#7a523a'; B.beginPath(); B.moveTo(cx - 6, top + 2); B.lineTo(cx - 5, top - 12); B.quadraticCurveTo(cx, top - 16, cx + 5, top - 12); B.lineTo(cx + 6, top + 2); B.fill();
      for (let k = 0; k < 3; k++) { B.fillStyle = `rgba(160,150,160,${0.2 - k * 0.05})`; B.beginPath(); B.arc(cx + k * 4, top - 20 - k * 10, 4 + k * 3, 0, PI * 2); B.fill(); }
      // ristras hanging from the portal
      for (let k = 0; k < 2; k++) { const rx = x + 20 + k * (W0 - 40); for (let j = 0; j < 7; j++) { B.fillStyle = j % 2 ? '#8a1410' : '#6a0e0a'; B.beginPath(); B.ellipse(rx, 186 - 28 + j * 3.6, 3, 2.2, 0, 0, PI * 2); B.fill(); } }
    }
    // the old church front at the far end of the plaza: a plain adobe facade, a small bell arch
    B.fillStyle = '#9a6a4a'; B.fillRect(470, 112, 120, 74); B.fillStyle = '#8a5e40'; B.fillRect(510, 96, 40, 18); B.fillStyle = '#1a100a'; B.beginPath(); B.arc(530, 106, 6, PI, 0); B.fillRect(524, 106, 12, 6); B.fill();
    B.fillStyle = '#3a2414'; B.fillRect(514, 150, 32, 36); B.fillStyle = '#e8dcc0'; B.fillRect(527, 82, 6, 14); B.fillRect(523, 86, 14, 4);
    // furs stacked for trade
    for (let i = 0; i < 4; i++) { B.fillStyle = ['#4a3020', '#5a4028', '#3a2818', '#6a4a30'][i]; B.beginPath(); B.ellipse(700, 182 - i * 5, 22 - i * 2, 4, 0, 0, PI * 2); B.fill(); }
    // the crowd around the plaza: serapes and blankets, broad hats, rebozos, a few kids
    setSeed(174);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 34; i++) { const x = rr(0, BW), y = 186 - row * 5, h = rr(24, 32) * (i % 7 === 0 ? 0.65 : 1); if (x > 450 && x < 610) continue;
      const blanket = ['#7a2a1a', '#2a4a6a', '#6a5a2a', '#4a2a3a', '#3a3a3a'][i % 5];
      B.fillStyle = '#1a140e'; B.fillRect(x - 4, y - h * 0.45, 8, h * 0.45);
      B.fillStyle = blanket; B.beginPath(); B.moveTo(x - 7, y - h * 0.4); B.lineTo(x - 5, y - h); B.lineTo(x + 5, y - h); B.lineTo(x + 7, y - h * 0.4); B.fill();
      B.fillStyle = 'rgba(255,255,255,0.15)'; for (let k = 0; k < 3; k++) B.fillRect(x - 6, y - h + 4 + k * 4, 12, 1);
      B.fillStyle = '#b8805a'; B.beginPath(); B.arc(x, y - h - 4, 3.6, 0, PI * 2); B.fill();
      B.fillStyle = '#14100c'; if (i % 3 === 0) { B.beginPath(); B.ellipse(x, y - h - 6, 9, 2, 0, 0, PI * 2); B.fill(); B.beginPath(); B.arc(x, y - h - 7, 3.6, PI, 0); B.fill(); } else if (i % 3 === 1) { B.beginPath(); B.arc(x, y - h - 5, 5, PI, 0); B.fill(); B.fillRect(x - 5, y - h - 5, 2, 8); } }
    fog(B, 160, 30, 'rgba(110,80,70,0.25)'); vignette(B, BW);
    pfloor(F, 'plain', '#5a4030', '#2a1c12', { rows: 8 });
    speckle(F, 0, FY, AWX, H - FY, 1400, 0.45, 0.08);
  }

  // ---------- CANTON ROUNDHOUSE: Canton, Mississippi. The Illinois Central roundhouse, the turntable, engines steaming ----------
  function canton(B, F) {
    LKV.sky(B, 'canton');   // the vivid night sky (js/stages3.js)
    setSeed(181); clouds(B, 10, 90, 12, 'rgba(20,18,20,0.75)', 'rgba(150,140,130,0.16)', 1);
    // the brick roundhouse with its arched stall doors
    wall(B, 0, 80, BW, 106, '#4a2a1e'); B.fillStyle = 'rgba(0,0,0,0.3)'; for (let r = 80; r < 186; r += 5) B.fillRect(0, r, BW, 0.8);
    for (let x = 40; x < BW; x += 150) {
      B.fillStyle = '#0a0808'; B.beginPath(); B.moveTo(x, 186); B.lineTo(x, 120); B.quadraticCurveTo(x + 50, 90, x + 100, 120); B.lineTo(x + 100, 186); B.fill();
      // a locomotive's nose and headlamp in every other stall
      if ((x / 150 | 0) % 2 === 0) { B.fillStyle = '#1a1a1e'; B.beginPath(); B.arc(x + 50, 150, 26, 0, PI * 2); B.fill(); glow(B, x + 50, 134, 14, 'rgba(255,230,160,0.8)', 1); B.fillStyle = '#c8b040'; B.fillRect(x + 42, 160, 16, 5); B.fillStyle = '#e8d8a0'; B.font = '6px Anton, Impact, sans-serif'; B.textAlign = 'center'; B.fillText('382', x + 50, 164.6); }
    }
    sign(B, 500, 86, 280, 18, 'ILLINOIS CENTRAL RAILROAD', '#1a1a1e', '#e8d8a0', 10);
    fog(B, 140, 50, 'rgba(160,150,140,0.28)'); vignette(B, BW);
    // the turntable pit edge and the radiating rails
    pfloor(F, 'plain', '#2a2620', '#12100c', { rows: 8 });
    for (let i = -6; i <= 6; i++) { F.strokeStyle = 'rgba(150,150,160,0.5)'; F.lineWidth = 1.4; F.beginPath(); F.moveTo(AWX / 2 + i * 30, FY); F.lineTo(AWX / 2 + i * 120, H); F.stroke(); }
    F.strokeStyle = '#4a4a50'; F.lineWidth = 3; F.beginPath(); F.ellipse(AWX / 2, H + 40, 380, 80, 0, PI, 0); F.stroke();
  }

  // ---------- NEWELL'S FARM, OCTOBER 1869: Cardiff, New York. The well dig, the canvas tent, the line of paying gawkers ----------
  function newell(B, F) {
    LKV.sky(B, 'newell');   // the vivid night sky (js/stages3.js)
    setSeed(191); stars(B, 60, 40); clouds(B, 20, 70, 10, 'rgba(14,14,18,0.7)', 'rgba(170,160,150,0.18)', 1);
    treeline(B, 140, 40, '#14140e', 26, 50);
    // the big exhibition tent, lit from inside, the sign over the flap
    const tx = 640; B.fillStyle = '#8a7a60'; B.beginPath(); B.moveTo(tx - 200, 186); B.lineTo(tx - 160, 110); B.lineTo(tx, 70); B.lineTo(tx + 160, 110); B.lineTo(tx + 200, 186); B.fill();
    B.fillStyle = 'rgba(255,200,120,0.22)'; B.beginPath(); B.moveTo(tx - 30, 186); B.lineTo(tx, 120); B.lineTo(tx + 30, 186); B.fill(); B.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = -4; i <= 4; i++) { B.beginPath(); B.moveTo(tx, 70); B.lineTo(tx + i * 46, 186); B.lineTo(tx + i * 46 + 3, 186); B.fill(); }
    sign(B, tx - 110, 96, 220, 20, 'THE CARDIFF GIANT  50 CENTS', '#e8dcb8', '#5a0a0a', 10);
    // the line of gawkers in top hats and bonnets
    for (let i = 0; i < 14; i++) { const x = 60 + i * 26 + (i > 7 ? 520 : 0), y = 186; B.fillStyle = i % 3 ? '#16120e' : '#1e1820'; B.fillRect(x - 5, y - 26, 10, 26); B.beginPath(); B.arc(x, y - 30, 4.6, 0, PI * 2); B.fill(); if (i % 2) B.fillRect(x - 4, y - 42, 8, 9); else { B.beginPath(); B.ellipse(x, y - 33, 6, 3, 0, PI, 0); B.fill(); } }
    // the well diggers' windlass
    B.strokeStyle = '#3a2a1a'; B.lineWidth = 3; B.beginPath(); B.moveTo(1080, 186); B.lineTo(1080, 150); B.moveTo(1140, 186); B.lineTo(1140, 150); B.moveTo(1076, 152); B.lineTo(1144, 152); B.stroke();
    fog(B, 150, 40, 'rgba(110,100,90,0.3)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a2e22', '#1a140c', { rows: 8 });
    // the empty grave he came up out of
    F.fillStyle = '#0a0806'; F.fillRect(AWX / 2 - 70, FY - 2, 140, 8); F.fillStyle = '#4a3a2a'; for (let i = 0; i < 14; i++) { F.beginPath(); F.ellipse(AWX / 2 - 90 + i * 14, FY + 4, 8, 4, 0, 0, PI * 2); F.fill(); }
  }

  // ---------- RED RIVER SAWMILL: the Red River Lumber Company. Belts, the log carriage, sawdust. Pit: the saw ----------
  function sawmill(B, F) {
    LKV.sky(B, 'sawmill');   // the vivid night sky (js/stages3.js)
    setSeed(201);
    // the mill shed: timber posts, stacked pine, belts running to pulleys overhead
    for (let x = 0; x < BW; x += 120) { B.fillStyle = '#2a1a10'; B.fillRect(x, 30, 10, 156); }
    B.fillStyle = '#1e140c'; B.fillRect(0, 26, BW, 10);
    for (let i = 0; i < 6; i++) { const x = 100 + i * 200; B.fillStyle = '#4a4a50'; B.beginPath(); B.arc(x, 50, 12, 0, PI * 2); B.fill(); B.strokeStyle = '#1a1410'; B.lineWidth = 3; B.beginPath(); B.moveTo(x - 10, 50); B.lineTo(x - 30, 186); B.moveTo(x + 10, 50); B.lineTo(x - 10, 186); B.stroke(); }
    for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { B.fillStyle = shade('#6a4a28', rr(-0.15, 0.1)); B.beginPath(); B.arc(900 + i * 14 + (k % 2) * 7, 180 - k * 12, 7, 0, PI * 2); B.fill(); B.fillStyle = '#c8a070'; B.beginPath(); B.arc(900 + i * 14 + (k % 2) * 7, 180 - k * 12, 4, 0, PI * 2); B.fill(); }
    sign(B, 320, 60, 320, 22, 'RED RIVER LUMBER CO.', '#7a1a10', '#e8d8a0', 13);
    // the log carriage with a huge log on it
    B.fillStyle = '#3a3a40'; B.fillRect(120, 160, 260, 8); B.fillStyle = '#5a3a1e'; B.beginPath(); B.ellipse(250, 146, 120, 16, 0, 0, PI * 2); B.fill(); B.fillStyle = '#c89a60'; B.beginPath(); B.ellipse(370, 146, 6, 16, 0, 0, PI * 2); B.fill();
    glow(B, 640, 120, 160, 'rgba(255,150,60,0.12)', 1);
    vignette(B, BW);
    pfloor(F, 'plain', '#4a3420', '#22160c', { rows: 8 });
    speckle(F, 0, FY, AWX, H - FY, 2400, 0.6, 0.1);
    // the saw slot in the floor, the blade's teeth just showing
    F.fillStyle = '#050302'; F.fillRect(AWX / 2 - 80, FY - 1, 160, 7); F.fillStyle = '#9aa0a8'; for (let x = AWX / 2 - 70; x < AWX / 2 + 70; x += 8) { F.beginPath(); F.moveTo(x, FY + 2); F.lineTo(x + 4, FY - 3); F.lineTo(x + 8, FY + 2); F.fill(); }
  }

  // ---------- FULK LAKE: Churubusco, Indiana. The lakeshore, a Hoosier crowd. Pit: the lake ----------
  function fulk(B, F) {
    LKV.sky(B, 'fulk');   // the vivid night sky (js/stages3.js)
    setSeed(221); stars(B, 80, 60); moon(B, 920, 36, 14, '#e8e0c8');
    treeline(B, 128, 40, '#0e140e', 24, 50);
    water(B, 132, 40, '#101c1e', '#0a1214');
    // a farm pump and pipe at the water's edge, from the 1949 hunt
    B.fillStyle = '#3a3a40'; B.fillRect(1040, 140, 30, 30); B.fillStyle = '#2a2a30'; B.fillRect(1000, 160, 120, 5); B.fillRect(1060, 120, 4, 22);
    for (const x of [262, 498]) { B.fillStyle = '#3a3a3a'; B.fillRect(x - 2, 112, 3, 60); }
    // the crowd on the bank: lawn chairs and ball caps
    for (let i = 0; i < 16; i++) { const x = 40 + i * 70 + rr(-10, 10), y = 186; B.fillStyle = ['#2a2a4a', '#4a2a2a', '#2a4a2a', '#4a4a2a'][i % 4]; B.fillRect(x - 6, y - 26, 12, 26); B.fillStyle = '#c8a088'; B.beginPath(); B.arc(x, y - 30, 4.6, 0, PI * 2); B.fill(); B.fillStyle = ['#a81c1c', '#1c3aa8', '#e8e8e8', '#2a2a2a'][i % 4]; B.fillRect(x - 5, y - 35, 10, 3); B.fillRect(x, y - 34, 7, 2); }
    fog(B, 140, 40, 'rgba(100,110,110,0.32)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a3022', '#1a140c', { rows: 8 });
    // the lake at the back edge of the dock
    F.fillStyle = '#0c1416'; F.fillRect(AWX / 2 - 90, FY - 2, 180, 8); F.fillStyle = 'rgba(160,190,190,0.25)'; for (let i = 0; i < 8; i++) F.fillRect(AWX / 2 - 80 + i * 20, FY, 10, 1);
  }

  // ---------- BULWAGGA BAY: Port Henry, New York, on Lake Champlain. The shore, the sightings billboard, tourists. Pit: the lake ----------
  function bulwagga(B, F) {
    LKV.sky(B, 'bulwagga');   // the vivid night sky (js/stages3.js)
    setSeed(231); stars(B, 80, 60); clouds(B, 20, 70, 10, 'rgba(12,14,20,0.7)', 'rgba(150,160,170,0.16)', 1);
    // the Adirondacks across the water, the lake
    B.fillStyle = '#0c1014'; B.beginPath(); B.moveTo(0, 110); B.lineTo(240, 80); B.lineTo(520, 104); B.lineTo(820, 70); B.lineTo(BW, 100); B.lineTo(BW, 130); B.lineTo(0, 130); B.fill();
    water(B, 128, 50, '#0c161c', '#060c10');
    // humps on the water, far out
    for (const [x, r] of [[700, 7], [722, 9], [744, 6]]) { B.fillStyle = '#0a1210'; B.beginPath(); B.ellipse(x, 140, r, r * 0.6, 0, PI, 0); B.fill(); }
    // the sightings billboard, its list of names left blank
    const bx = 220; B.fillStyle = '#2a2a2e'; B.fillRect(bx + 10, 120, 4, 66); B.fillRect(bx + 200, 120, 4, 66);
    sign(B, bx, 60, 214, 22, 'CHAMP SIGHTINGS', '#e8e4d8', '#1a3a4a', 13); B.fillStyle = '#d8d4c8'; B.fillRect(bx, 82, 214, 40);
    B.fillStyle = 'rgba(30,40,50,0.6)'; for (let i = 0; i < 6; i++) B.fillRect(bx + 10, 88 + i * 6, 120 + (i * 37) % 70, 2);
    // tourists with cameras on the shore
    for (let i = 0; i < 6; i++) { const x = 820 + i * 60, y = 186; B.fillStyle = '#16141a'; B.fillRect(x - 5, y - 28, 10, 28); B.beginPath(); B.arc(x, y - 32, 4.6, 0, PI * 2); B.fill(); B.fillStyle = '#3a3a3e'; B.fillRect(x - 10, y - 32, 6, 4); }
    fog(B, 130, 50, 'rgba(110,120,130,0.3)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a3a34', '#1a1a16', { rows: 8 });
    setSeed(232); for (let i = 0; i < 120; i++) { F.fillStyle = shade('#6a6a64', rr(-0.3, 0.1)); F.beginPath(); F.ellipse(rr(0, AWX), rr(FY + 2, H), rr(1.5, 4), rr(1, 2.4), 0, 0, PI * 2); F.fill(); }
    F.fillStyle = '#0a1216'; F.fillRect(AWX / 2 - 90, FY - 2, 180, 8);
  }

  // ---------- FLATWOODS HILL: Braxton County, West Virginia, 1952. Night, glowing mist, a farm fence, the burning light on the hill ----------
  function flatwoods(B, F) {
    LKV.sky(B, 'flatwoods');   // the vivid night sky (js/stages3.js)
    setSeed(241); stars(B, 120, 90);
    B.fillStyle = '#0c100c'; B.beginPath(); B.moveTo(0, 150); B.quadraticCurveTo(400, 70, 760, 110); B.quadraticCurveTo(1000, 130, BW, 120); B.lineTo(BW, 190); B.lineTo(0, 190); B.fill();
    for (let i = 0; i < 10; i++) tree(B, rr(0, BW), rr(120, 160), rr(30, 60), '#0a0e0a');
    // the pulsing light on the hilltop where the "meteor" came down
    glow(B, 620, 96, 60, 'rgba(255,110,60,0.45)', 1); B.fillStyle = 'rgba(255,170,100,0.9)'; B.beginPath(); B.arc(620, 96, 4, 0, PI * 2); B.fill();
    // a split-rail farm fence
    for (let x = 0; x < BW; x += 60) { B.strokeStyle = '#2a2018'; B.lineWidth = 3; B.beginPath(); B.moveTo(x, 186); B.lineTo(x, 160); B.stroke(); B.lineWidth = 2; B.beginPath(); B.moveTo(x, 166); B.lineTo(x + 62, 170); B.moveTo(x, 176); B.lineTo(x + 62, 179); B.stroke(); }
    // the sickly mist the witnesses described, low and green
    fog(B, 140, 60, 'rgba(110,160,110,0.32)'); fog(B, 170, 30, 'rgba(140,190,140,0.28)'); vignette(B, BW);
    pfloor(F, 'plain', '#22281e', '#10140c', { rows: 8 });
    setSeed(242); for (let i = 0; i < 160; i++) { F.fillStyle = 'rgba(70,100,50,0.5)'; const x = rr(0, AWX), y = rr(FY, H); F.fillRect(x, y - 4, 1, 4); }
  }

  // ---------- ONEIDA COUNTY FAIR 1896: Rhinelander, Wisconsin. The midway, a dark exhibit tent, crowds paying to see the Hodag ----------
  function oneida(B, F) {
    LKV.sky(B, 'oneida');   // the vivid night sky (js/stages3.js)
    setSeed(251); stars(B, 70, 50);
    treeline(B, 120, 40, '#0e120e', 26, 56);
    // strings of lanterns over the midway
    for (let k = 0; k < 2; k++) { B.strokeStyle = 'rgba(40,30,20,0.9)'; B.lineWidth = 1; B.beginPath(); for (let x = 0; x <= BW; x += 20) B.lineTo(x, 50 + k * 18 + Math.sin(x / BW * PI * 4) * 10); B.stroke(); for (let x = 10; x < BW; x += 40) glow(B, x, 52 + k * 18 + Math.sin(x / BW * PI * 4) * 10, 6, k ? 'rgba(255,120,80,0.8)' : 'rgba(255,210,120,0.8)', 1); }
    // the exhibit tent, dark inside, a barker's sign
    const tx = 640; B.fillStyle = '#5a2a22'; B.beginPath(); B.moveTo(tx - 180, 186); B.lineTo(tx - 150, 116); B.lineTo(tx, 80); B.lineTo(tx + 150, 116); B.lineTo(tx + 180, 186); B.fill();
    B.fillStyle = 'rgba(255,220,180,0.15)'; for (let i = -3; i <= 3; i++) { B.beginPath(); B.moveTo(tx, 80); B.lineTo(tx + i * 52, 186); B.lineTo(tx + i * 52 + 14, 186); B.fill(); }
    B.fillStyle = '#050304'; B.beginPath(); B.moveTo(tx - 30, 186); B.lineTo(tx, 130); B.lineTo(tx + 30, 186); B.fill();
    for (const dx of [-5, 5]) { B.fillStyle = '#ffd030'; B.fillRect(tx + dx - 1.5, 160, 3, 2); }
    sign(B, tx - 120, 98, 240, 22, 'SEE THE HODAG  10 CENTS', '#e8dcb8', '#5a0a0a', 11);
    // the midway crowd
    for (let i = 0; i < 16; i++) { const x = 40 + i * 76 + rr(-10, 10), y = 186; if (Math.abs(x - tx) < 190) continue; B.fillStyle = i % 2 ? '#16121a' : '#1e1612'; B.fillRect(x - 5, y - 28, 10, 28); B.beginPath(); B.arc(x, y - 32, 4.6, 0, PI * 2); B.fill(); if (i % 3 === 0) B.fillRect(x - 4, y - 44, 8, 9); else { B.beginPath(); B.ellipse(x, y - 35, 6, 3, 0, PI, 0); B.fill(); } }
    fog(B, 150, 40, 'rgba(110,90,90,0.28)'); vignette(B, BW);
    pfloor(F, 'plain', '#3a2e20', '#1a140a', { rows: 8 });
    speckle(F, 0, FY, AWX, H - FY, 1600, 0.5, 0.08);
  }

  // the lake bottom, for the stage fatalities at Fulk Lake and Bulwagga Bay
  function belowLake(g, W, t) {
    vg(g, 0, 0, W, H, ['#0a1a1c', '#081214', '#040a0a']);
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(160,200,200,${0.06 + i * 0.01})`; g.beginPath(); g.moveTo(W * (0.1 + i * 0.15), 0); g.lineTo(W * (0.14 + i * 0.15), 0); g.lineTo(W * (0.2 + i * 0.15) + Math.sin(t + i) * 10, H); g.lineTo(W * (0.12 + i * 0.15), H); g.fill(); }
    for (let i = 0; i < 14; i++) { const x = (i * 59) % W, y = H - ((t * 40 + i * 37) % H); g.strokeStyle = 'rgba(200,230,230,0.4)'; g.lineWidth = 0.8; g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, PI * 2); g.stroke(); }
    vg(g, 0, 200, W, 40, ['#1a1a10', '#0e0e08']);
    for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(40,70,30,0.9)'; g.lineWidth = 2; const x = 20 + i * W / 12; g.beginPath(); g.moveTo(x, 210); g.quadraticCurveTo(x + Math.sin(t * 2 + i) * 8, 170, x + Math.sin(t * 1.5 + i) * 6, 130 + (i % 4) * 10); g.stroke(); }
    // something large and dark down here too
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(W * 0.8 + Math.sin(t * 0.4) * 30, 150, 60, 18, 0, 0, PI * 2); g.fill();
  }

  // ---------- the scenes under the two new pits ----------
  function belowShaft(g, W, t) {
    vg(g, 0, 0, W, H, ['#020202', '#080604', '#0c0806']);
    // the timbered shaft walls, a lantern far below, rails of the mine car at the bottom
    for (const x of [W * 0.25, W * 0.75]) { g.fillStyle = '#2a1e14'; g.fillRect(x - 8, 0, 16, H); }
    for (let y = 10; y < H; y += 36) { g.fillStyle = '#3a2a1a'; g.fillRect(W * 0.25, y, W * 0.5, 6); }
    g.fillStyle = '#1a140e'; g.fillRect(0, 0, W * 0.25 - 8, H); g.fillRect(W * 0.75 + 8, 0, W, H);
    const gr = g.createRadialGradient(W * 0.6, 200, 0, W * 0.6, 200, 60); gr.addColorStop(0, 'rgba(255,170,80,0.5)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.fillRect(W * 0.6 - 60, 140, 120, 100);
    g.fillStyle = '#2a2a2e'; g.fillRect(W * 0.25, 210, W * 0.5, 30); g.fillStyle = '#5a5a60'; g.fillRect(W * 0.25, 210, W * 0.5, 2);
  }
  function belowSaw(g, W, t) {
    vg(g, 0, 0, W, H, ['#0a0404', '#160806', '#200c08']);
    // under the mill floor: the great circular saw spinning in the dark
    const cx = W / 2, cy = 214, r = 80;
    g.save(); g.translate(cx, cy); g.rotate(t * 14);
    g.fillStyle = '#7a8088'; g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * PI * 2, rr2 = i % 2 ? r : r + 8; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill();
    g.fillStyle = '#4a5058'; g.beginPath(); g.arc(0, 0, r * 0.6, 0, PI * 2); g.fill(); g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(0, 0, 10, 0, PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(-r, -1, r * 2, 2); g.restore();
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(220,180,120,0.6)'; g.fillRect((i * 37 + t * 200) % W, (i * 53 + t * 90) % 150, 2, 2); }
  }

  function live(g, id, t) {
    if (id === 'vanmeter') { const x = 640 + Math.sin(t * 0.7) * 300, y = 50 + Math.sin(t * 1.3) * 10; g.fillStyle = 'rgba(255,250,200,0.5)'; g.beginPath(); g.arc(x, y, 3, 0, PI * 2); g.fill(); }
    if (id === 'canton') for (let i = 0; i < 6; i++) { const y = 120 - ((t * 18 + i * 20) % 100); g.fillStyle = `rgba(190,190,195,${0.3 * y / 120})`; g.beginPath(); g.arc(90 + i * 3 + Math.sin(t + i) * 4, y, 6 + (120 - y) * 0.1, 0, PI * 2); g.fill(); }
    if (id === 'sawmill') for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(220,180,120,0.4)'; g.fillRect((i * 67 + t * 30) % BW, (i * 41 + t * 20) % 180, 1.4, 1.4); }
    if (id === 'loveland') for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(180,190,210,0.25)'; g.lineWidth = 0.6; const x = (i * 43 + t * 200) % BW, y = (i * 71 + t * 400) % 190; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + 7); g.stroke(); }
  }

  return {
    defs: {
      moca: { name: 'MOCA GOAT FARM', draw: moca, tune: 5 },
      skunkape: { name: 'SKUNK APE COUNTRY', draw: skunkape, tune: 6 },
      scapeore: { name: 'SCAPE ORE SWAMP', draw: scapeore, tune: 7 },
      vanmeter: { name: 'VAN METER MINE', draw: vanmeter, pit: 'mineshaft', tune: 4 },
      loveland: { name: 'LITTLE MIAMI BRIDGE', draw: loveland, tune: 1 },
      appleseed: { name: 'JOHNNY APPLESEED PARK', draw: appleseed, tune: 9 },
      popelick: { name: 'POPE LICK CREEK', draw: popelick, tune: 5 },
      taos: { name: 'TAOS PLAZA', draw: taos, tune: 3 },
      canton: { name: 'CANTON ROUNDHOUSE', draw: canton, tune: 8 },
      fulk: { name: 'FULK LAKE', draw: fulk, pit: 'fulklake', tune: 6 },
      bulwagga: { name: 'BULWAGGA BAY', draw: bulwagga, pit: 'champlain', tune: 5 },
      flatwoods: { name: 'FLATWOODS HILL 1952', draw: flatwoods, tune: 10 },
      oneida: { name: 'ONEIDA COUNTY FAIR 1896', draw: oneida, tune: 9 },
      newell: { name: "NEWELL'S FARM 1869", draw: newell, tune: 7, bossOnly: true },
      sawmill: { name: 'RED RIVER SAWMILL', draw: sawmill, pit: 'sawpit', tune: 10, bossOnly: true },
    },
    rotation: ['moca', 'skunkape', 'scapeore', 'vanmeter', 'loveland', 'appleseed', 'popelick', 'taos', 'canton', 'fulk', 'bulwagga', 'flatwoods', 'oneida'],
    below: { mineshaft: belowShaft, sawpit: belowSaw, fulklake: belowLake, champlain: belowLake },
    live,
  };
})();
