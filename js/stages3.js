// Legendary Kombat: the vivid pass on every arena. Each arena gets a colored night sky (moon, stars, lit cloud
// bands, a glowing horizon), extra scenery of its own place, then a shared finish: a bloom round its light, light
// shafts, colored ground fog, a color grade, dark gothic corners and a wet sheen on the floor. Live touches
// (fireflies, embers, falling leaves, blue snow, mist) drift on top during the fight.
'use strict';
const LKV = (() => {
  const { R, PI, H, AWX, BW, FY, rand, rr, shade, setSeed, vg, glow, stars, moon } = STAGES.kit;

  // ---------- moods: sky stops (top to horizon), the main light, fog color, grade colors, floor sheen, live touches ----------
  const MOODS = {
    bluff:     { sky: ['#06121e', '#0c2c3a', '#174a4c', '#24584a'], moon: [1060, 36, 15, '#e8f0e0'], stars: 90, light: [1060, 36, 'rgba(170,230,210,0.5)'], shafts: 5, band: 'rgba(120,190,170,0.16)', fog: 'rgba(120,180,170,0.22)', grade: ['#2a7a8a', '#3a6a3a'], sheen: 'rgba(150,210,200,0.16)', live: ['mist', 'moths'] },
    tnt:       { sky: ['#030716', '#091838', '#182656', '#3a2850'], stars: 160, light: [980, 44, 'rgba(160,180,255,0.45)'], band: 'rgba(110,120,200,0.14)', fog: 'rgba(110,130,190,0.2)', grade: ['#3a4aa0', '#6a2a3a'], sheen: 'rgba(140,160,230,0.14)', live: ['mist'] },
    bigbend:   { sky: ['#080820', '#1a1840', '#40244a', '#78382a'], moon: [210, 40, 11, '#f0d8b0'], stars: 110, light: [640, 120, 'rgba(255,170,90,0.45)'], band: 'rgba(200,110,80,0.14)', fog: 'rgba(170,140,150,0.2)', grade: ['#4a3aa0', '#c0602a'], sheen: 'rgba(255,170,100,0.14)', live: ['steam', 'embers'] },
    deadwood:  { sky: ['#0a0824', '#261640', '#622840', '#a04a2a'], stars: 70, light: [275, 150, 'rgba(255,190,110,0.5)'], band: 'rgba(220,110,70,0.16)', fog: 'rgba(180,130,110,0.2)', grade: ['#5a2a8a', '#d07a2a'], sheen: 'rgba(255,190,120,0.16)', live: ['embers'] },
    moca:      { sky: ['#080624', '#260a46', '#621a56', '#b83c58'], stars: 120, light: [1040, 38, 'rgba(255,170,200,0.4)'], band: 'rgba(220,90,140,0.16)', fog: 'rgba(170,110,160,0.2)', grade: ['#7a2aa0', '#e0505a'], sheen: 'rgba(240,150,190,0.14)', live: ['fireflies'] },
    skunkape:  { sky: ['#03140f', '#0a2e22', '#24502a', '#6c6c26'], stars: 60, light: [300, 40, 'rgba(220,230,140,0.4)'], shafts: 4, band: 'rgba(170,200,90,0.16)', fog: 'rgba(150,190,110,0.14)', grade: ['#2a6a5a', '#8a8a2a'], sheen: 'rgba(200,220,130,0.14)', live: ['fireflies', 'mist'] },
    scapeore:  { sky: ['#050716', '#0e1e38', '#263838', '#64461c'], stars: 70, light: [200, 140, 'rgba(255,170,70,0.45)'], band: 'rgba(230,150,60,0.15)', fog: 'rgba(160,170,120,0.16)', grade: ['#2a5a7a', '#d07a20'], sheen: 'rgba(255,170,80,0.16)', live: ['fireflies', 'mist'] },
    vanmeter:  { sky: ['#090712', '#201228', '#462628', '#764622'], stars: 60, light: [630, 110, 'rgba(255,200,110,0.45)'], band: 'rgba(200,140,80,0.15)', fog: 'rgba(150,120,100,0.24)', grade: ['#5a3a6a', '#c07a2a'], sheen: 'rgba(240,190,110,0.14)', live: ['dust'] },
    loveland:  { sky: ['#030718', '#0a1a46', '#183868', '#36487a'], moon: [820, 38, 14, '#e8ecff'], stars: 130, light: [820, 38, 'rgba(170,190,255,0.45)'], band: 'rgba(120,150,230,0.16)', fog: 'rgba(130,150,210,0.17)', grade: ['#2a4ac0', '#5a3a9a'], sheen: 'rgba(160,180,255,0.18)', live: ['fireflies', 'mist'] },
    appleseed: { sky: ['#0c0a22', '#281c48', '#683a4a', '#c06e38'], stars: 60, light: [160, 36, 'rgba(255,200,120,0.45)'], band: 'rgba(230,150,80,0.16)', fog: 'rgba(190,150,110,0.2)', grade: ['#5a3aa0', '#e0902a'], sheen: 'rgba(255,200,130,0.14)', live: ['fireflies', 'leaves'] },
    popelick:  { sky: ['#030a16', '#09202e', '#14383e', '#284a40'], stars: 80, light: [700, 40, 'rgba(170,220,210,0.4)'], shafts: 3, band: 'rgba(120,180,170,0.15)', fog: 'rgba(140,180,170,0.17)', grade: ['#2a6a8a', '#4a6a3a'], sheen: 'rgba(150,200,190,0.15)', live: ['mist', 'fireflies'] },
    taos:      { sky: ['#050826', '#131c58', '#382868', '#9c4848'], stars: 220, light: [640, 150, 'rgba(255,180,90,0.4)'], band: 'rgba(200,100,120,0.15)', fog: 'rgba(170,130,150,0.16)', grade: ['#3a3ac0', '#e06a3a'], sheen: 'rgba(255,190,120,0.14)', live: ['stars'] },
    canton:    { sky: ['#090710', '#1e1426', '#482424', '#88381a'], stars: 50, light: [640, 140, 'rgba(255,140,60,0.5)'], band: 'rgba(220,110,50,0.16)', fog: 'rgba(170,140,130,0.24)', grade: ['#4a2a6a', '#e0601a'], sheen: 'rgba(255,150,70,0.16)', live: ['steam', 'embers'] },
    fulk:      { sky: ['#030a1e', '#0a2042', '#184658', '#346658'], stars: 120, light: [920, 36, 'rgba(170,220,255,0.45)'], band: 'rgba(120,190,210,0.16)', fog: 'rgba(130,180,190,0.24)', grade: ['#2a6ab0', '#3a8a6a'], sheen: 'rgba(160,210,240,0.18)', live: ['fireflies', 'mist'] },
    bulwagga:  { sky: ['#070e26', '#18284e', '#384868', '#686a80'], moon: [260, 44, 12, '#f4f0ff'], stars: 80, light: [260, 44, 'rgba(200,200,255,0.4)'], band: 'rgba(170,170,220,0.16)', fog: 'rgba(170,175,210,0.19)', grade: ['#3a4ab0', '#8a7ab0'], sheen: 'rgba(190,195,240,0.18)', live: ['mist'] },
    flatwoods: { sky: ['#02060a', '#08180f', '#17361b', '#385828'], stars: 140, light: [900, 60, 'rgba(255,60,40,0.5)'], band: 'rgba(120,200,90,0.14)', fog: 'rgba(120,180,110,0.24)', grade: ['#2a8a3a', '#a02a2a'], sheen: 'rgba(200,120,100,0.12)', live: ['mist', 'stars'] },
    oneida:    { sky: ['#09061e', '#22103e', '#481c3e', '#88382e'], stars: 90, light: [640, 130, 'rgba(255,190,100,0.45)'], band: 'rgba(230,120,90,0.15)', fog: 'rgba(170,130,130,0.18)', grade: ['#6a2aa0', '#e0702a'], sheen: 'rgba(255,190,110,0.15)', live: ['embers'] },
    newell:    { sky: ['#0b0920', '#281838', '#743826', '#cc6c28'], moon: [1000, 60, 20, '#ffb060'], stars: 50, light: [1000, 60, 'rgba(255,160,70,0.5)'], band: 'rgba(240,130,60,0.18)', fog: 'rgba(200,150,110,0.2)', grade: ['#6a2a80', '#f0802a'], sheen: 'rgba(255,170,90,0.16)', live: ['leaves'] },
    sawmill:   { sky: ['#050a1c', '#112848', '#284868', '#485878'], stars: 70, light: [420, 120, 'rgba(255,160,80,0.45)'], band: 'rgba(120,160,240,0.18)', fog: 'rgba(150,170,220,0.15)', grade: ['#2a5ac0', '#d0702a'], sheen: 'rgba(160,190,255,0.16)', live: ['bluesnow', 'embers'] },
  };
  const M = id => MOODS[id] || MOODS.bluff;

  // ---------- the sky, painted first in place of each arena's old flat gradient ----------
  function sky(B, id) {
    const m = M(id); setSeed(id.length * 131 + 7);
    vg(B, 0, 0, BW, H, m.sky);
    // a glowing horizon band
    const hz = B.createLinearGradient(0, 96, 0, 186); hz.addColorStop(0, 'rgba(0,0,0,0)'); hz.addColorStop(1, m.band.replace(/[\d.]+\)$/, '0.5)')); B.fillStyle = hz; B.fillRect(0, 96, BW, 90);
    // stars, a few of them colored and bright
    stars(B, m.stars, 120);
    for (let i = 0; i < m.stars / 12; i++) { const x = rr(0, BW), y = rr(4, 90); B.fillStyle = ['#fff6d8', '#d8e8ff', '#ffd8d8'][i % 3]; B.fillRect(x, y, 1.4, 1.4); glow(B, x + 0.7, y + 0.7, 4, 'rgba(255,255,255,0.5)', 0.6); }
    // two bands of thin cloud, lit from underneath by the horizon and edged by the moon
    for (let b = 0; b < 2; b++) {
      const y0 = 40 + b * 34;
      for (let i = 0; i < 9; i++) { const x = rr(-60, BW), w = rr(90, 220), h = rr(5, 10);
        B.fillStyle = `rgba(0,0,0,${0.18 + b * 0.08})`; B.beginPath(); B.ellipse(x, y0 + rr(-8, 8), w / 2, h, 0, 0, PI * 2); B.fill();
        B.fillStyle = m.band; B.beginPath(); B.ellipse(x, y0 + rr(-8, 8) + h * 0.6, w / 2.2, h * 0.45, 0, 0, PI * 2); B.fill(); }
    }
    if (m.moon) { const [x, y, r, c] = m.moon; glow(B, x, y, r * 6, m.light[2], 0.8); moon(B, x, y, r, c); }
  }

  // ---------- small painting helpers for the extra scenery ----------
  const tuft = (g, x, y, h, c) => { g.strokeStyle = c; g.lineWidth = 1; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i, y); g.quadraticCurveTo(x + i * 1.5, y - h * 0.6, x + i * 2.6, y - h * (0.7 + rand() * 0.4)); g.stroke(); } };
  function fern(g, x, y, s, c) {
    for (let f = 0; f < 5; f++) { const a = -PI / 2 + (f - 2) * 0.45, L = s * (0.8 + rand() * 0.4); g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y);
      const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L * 0.8; g.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y - L * 0.6, ex, ey); g.stroke();
      for (let k = 1; k < 7; k++) { const t = k / 7, px = x + (ex - x) * t, py = y + (ey - y) * t - Math.sin(t * PI) * L * 0.2; g.fillStyle = c; g.fillRect(px - 2, py, 4 * (1 - t * 0.6), 1); } }
  }
  function reeds(g, x, y, n, c, cat = '#3a2414') {
    for (let i = 0; i < n; i++) { const xx = x + rr(-12, 12), h = rr(16, 34), lean = rr(-4, 4); g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); g.moveTo(xx, y); g.quadraticCurveTo(xx + lean * 0.3, y - h * 0.5, xx + lean, y - h); g.stroke();
      if (rand() < 0.45) { g.fillStyle = cat; g.fillRect(xx + lean * 0.8 - 1.2, y - h + 2, 2.4, 6); } }
  }
  function cypress(g, x, base, h, c, moss) {
    g.fillStyle = c; g.beginPath(); g.moveTo(x - h * 0.09, base); g.lineTo(x - h * 0.035, base - h * 0.75); g.lineTo(x + h * 0.035, base - h * 0.75); g.lineTo(x + h * 0.09, base); g.fill();
    for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + rr(-h * 0.14, h * 0.14), base - h * (0.7 + i * 0.08), h * rr(0.12, 0.2), h * 0.05, rr(-0.2, 0.2), 0, PI * 2); g.fill(); }
    if (moss) { g.strokeStyle = moss; g.lineWidth = 1; for (let i = 0; i < 14; i++) { const sx = x + rr(-h * 0.18, h * 0.18), sy = base - h * rr(0.62, 0.9), L = rr(8, 22); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + rr(-3, 3), sy + L * 0.5, sx + rr(-2, 2), sy + L); g.stroke(); } }
  }
  function palm(g, x, base, h, c) {
    g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x + h * 0.12, base - h * 0.5, x + h * 0.06, base - h); g.stroke();
    const tx = x + h * 0.06, ty = base - h; g.lineWidth = 1.6;
    for (let i = 0; i < 7; i++) { const a = -PI + i * PI / 6 + rr(-0.15, 0.15), L = h * rr(0.32, 0.45); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 6, tx + Math.cos(a) * L, ty + Math.sin(a) * L * 0.5 + 8); g.stroke();
      for (let k = 2; k < 8; k++) { const t = k / 8, px = tx + Math.cos(a) * L * t, py = ty + Math.sin(a) * L * 0.5 * t - Math.sin(t * PI) * 5 + 8 * t * t; g.beginPath(); g.moveTo(px, py); g.lineTo(px + rr(-2, 2), py + 5); g.stroke(); } }
  }
  function lantern(g, x, y, c = 'rgba(255,190,100,0.9)') { glow(g, x, y, 26, c.replace(/[\d.]+\)$/, '0.35)'), 1); g.fillStyle = '#1a1208'; g.fillRect(x - 2.5, y - 4, 5, 8); g.fillStyle = c; g.fillRect(x - 1.5, y - 2.5, 3, 5); }
  function post(g, x, base, y, c = '#1a140e') { g.fillStyle = c; g.fillRect(x - 1, y, 2, base - y); g.fillRect(x - 5, y, 7, 1.5); }
  function stringLights(g, x0, x1, y, sag, cols) {
    g.strokeStyle = 'rgba(10,8,8,0.9)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
    for (let i = 1; i < 14; i++) { const t = i / 14, x = x0 + (x1 - x0) * t, yy = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y, c = cols[i % cols.length]; glow(g, x, yy + 2, 7, c, 0.6); g.fillStyle = c; g.fillRect(x - 1, yy + 1, 2, 2.4); }
  }
  function ridge(g, y, amp, c, step = 40) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 186); g.lineTo(0, y); for (let x = 0; x <= BW + step; x += step) g.lineTo(x, y - rr(0, amp) - Math.sin(x * 0.004) * amp * 0.6); g.lineTo(BW, 186); g.fill(); }
  function appleTree(g, x, base, s) {
    g.fillStyle = '#2a1a10'; g.fillRect(x - 3 * s, base - 30 * s, 6 * s, 30 * s);
    for (let i = 0; i < 7; i++) { g.fillStyle = shade('#1e3a1c', rr(-0.2, 0.2)); g.beginPath(); g.arc(x + rr(-20, 20) * s, base - rr(34, 56) * s, rr(11, 17) * s, 0, PI * 2); g.fill(); }
    for (let i = 0; i < 14; i++) { g.fillStyle = rand() < 0.75 ? '#c0281c' : '#d8a030'; g.beginPath(); g.arc(x + rr(-24, 24) * s, base - rr(30, 62) * s, 1.8 * s, 0, PI * 2); g.fill(); }
  }
  function pumpkin(g, x, y, r) { g.fillStyle = '#c0601a'; for (const dx of [-0.45, 0, 0.45]) { g.beginPath(); g.ellipse(x + dx * r, y, r * 0.55, r * 0.75, 0, 0, PI * 2); g.fill(); } g.fillStyle = '#e08a2a'; g.beginPath(); g.ellipse(x, y, r * 0.35, r * 0.7, 0, 0, PI * 2); g.fill(); g.fillStyle = '#2a3a10'; g.fillRect(x - 1, y - r * 0.9, 2, 4); }
  function cornShock(g, x, base, h) { g.fillStyle = '#7a5a28'; g.beginPath(); g.moveTo(x - h * 0.3, base); g.lineTo(x, base - h); g.lineTo(x + h * 0.3, base); g.fill(); g.strokeStyle = '#a07a3a'; g.lineWidth = 0.8; for (let i = 0; i < 10; i++) { const t = rr(-0.28, 0.28); g.beginPath(); g.moveTo(x + t * h, base); g.lineTo(x + t * h * 0.2, base - h * rr(0.6, 1)); g.stroke(); } g.fillStyle = '#4a3418'; g.fillRect(x - h * 0.2, base - h * 0.55, h * 0.4, 2); }
  function logPile(g, x, base, n) { for (let r = 0; r < 3; r++) for (let i = 0; i < n - r; i++) { const cx = x + i * 13 + r * 6.5, cy = base - 6 - r * 11; g.fillStyle = '#4a2e18'; g.beginPath(); g.arc(cx, cy, 6, 0, PI * 2); g.fill(); g.fillStyle = '#b08a5a'; g.beginPath(); g.arc(cx, cy, 4.4, 0, PI * 2); g.fill(); g.strokeStyle = '#8a6a40'; g.lineWidth = 0.6; g.beginPath(); g.arc(cx, cy, 2.4, 0, PI * 2); g.stroke(); } }
  function farolitos(g, x0, x1, y) { for (let x = x0; x <= x1; x += 26) { glow(g, x, y - 4, 14, 'rgba(255,190,90,0.4)', 1); g.fillStyle = '#c8a070'; g.fillRect(x - 3, y - 8, 6, 8); g.fillStyle = 'rgba(255,220,140,0.9)'; g.fillRect(x - 2, y - 7, 4, 5); } }
  function ristra(g, x, y, L) { g.strokeStyle = '#3a2a1a'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + L); g.stroke(); for (let i = 0; i < L / 2.6; i++) { g.fillStyle = shade('#b01a10', rr(-0.15, 0.15)); g.beginPath(); g.ellipse(x + (i % 2 ? 1.6 : -1.6), y + 2 + i * 2.6, 1.6, 2.6, (i % 2 ? 0.4 : -0.4), 0, PI * 2); g.fill(); } }
  function lilies(g, y0, n, c = '#1e4a24') { for (let i = 0; i < n; i++) { const x = rr(0, AWX), y = rr(y0, y0 + 10); g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rr(4, 7), 1.6, 0, 0.3, PI * 2); g.fill(); if (rand() < 0.2) { g.fillStyle = '#e8d8e8'; g.fillRect(x - 1, y - 2, 2, 1.6); } } }
  function gatorEyes(g, x, y) { for (const dx of [0, 7]) { glow(g, x + dx, y, 5, 'rgba(255,200,60,0.7)', 0.8); g.fillStyle = '#ffd040'; g.fillRect(x + dx - 1, y - 0.6, 2, 1.2); } g.fillStyle = 'rgba(10,14,8,0.9)'; g.beginPath(); g.ellipse(x + 3.5, y + 1.5, 9, 1.6, 0, 0, PI * 2); g.fill(); }
  function steamCloud(g, x, y, s, c = 'rgba(200,200,210,0.18)') { for (let i = 0; i < 6; i++) { g.fillStyle = c; g.beginPath(); g.arc(x + rr(-12, 12) * s, y - i * 6 * s, rr(6, 11) * s, 0, PI * 2); g.fill(); } }

  // ---------- extra scenery for each arena, painted over its own (after its draw, before the finish) ----------
  const EXTRA = {
    bluff(B, F) {
      // a real temperate rainforest: three depths of redwood trunks, a closed canopy, then the ferns
      setSeed(299);
      for (const [n, wMin, wMax, c, top] of [[34, 6, 12, 'rgba(70,90,96,0.85)', 0], [22, 12, 22, '#3a2018', 0], [9, 26, 44, '#4a2618', 0]]) {
        for (let i = 0; i < n; i++) { const x = rr(-20, BW + 20), w = rr(wMin, wMax);
          B.fillStyle = c; B.fillRect(x - w / 2, top, w, 186 - top);
          if (w > 11) { B.fillStyle = 'rgba(0,0,0,0.28)'; for (let f = -2; f <= 2; f++) B.fillRect(x + f * w / 6, top, 1, 186); B.fillStyle = 'rgba(190,110,70,0.18)'; B.fillRect(x - w / 2, top, 2, 186);
            B.fillStyle = 'rgba(80,110,60,0.45)'; for (let m = 0; m < 4; m++) B.fillRect(x - w / 2, rr(40, 170), rr(3, w * 0.6), rr(4, 10)); }
        } }
      for (let i = 0; i < 60; i++) { B.fillStyle = ['#0e2216', '#14301c', '#1a3a22'][i % 3]; B.beginPath(); B.ellipse(rr(0, BW), rr(-10, 46), rr(40, 90), rr(14, 26), 0, 0, PI * 2); B.fill(); }
      B.strokeStyle = 'rgba(120,150,90,0.5)'; B.lineWidth = 1; for (let i = 0; i < 40; i++) { const x = rr(0, BW), y = rr(20, 60), L = rr(10, 30); B.beginPath(); B.moveTo(x, y); B.quadraticCurveTo(x + rr(-3, 3), y + L / 2, x + rr(-2, 2), y + L); B.stroke(); }
      setSeed(301); for (let i = 0; i < 60; i++) fern(B, rr(0, BW), rr(172, 186), rr(9, 16), shade('#2e5a30', rr(-0.2, 0.2)));
      B.fillStyle = '#2a1e14'; B.fillRect(320, 178, 120, 7); B.fillStyle = '#3a5a2a'; B.fillRect(320, 177, 120, 2);   // a mossy fallen log
      for (let i = 0; i < 18; i++) fern(F, rr(0, AWX), rr(H - 8, H), rr(10, 16), shade('#1e3a20', rr(-0.2, 0.1)));
    },
    tnt(B, F) {
      setSeed(302); for (const x of [300, 600, 920]) reeds(B, x, 186, 14, '#2a3a24');
      B.fillStyle = '#7a1a10'; B.fillRect(1180, 150, 2, 36); B.fillStyle = '#c8b030'; B.fillRect(1166, 140, 30, 14); B.fillStyle = '#1a1a1a'; B.font = 'bold 6px sans-serif'; B.fillText('KEEP OUT', 1168, 150);
      for (let i = 0; i < 6; i++) { const x = rr(60, AWX - 60), y = rr(FY + 14, H - 6); F.fillStyle = 'rgba(120,140,210,0.16)'; F.beginPath(); F.ellipse(x, y, rr(16, 34), rr(2, 4), 0, 0, PI * 2); F.fill(); }   // rain puddles holding the moon
    },
    bigbend(B, F) {
      setSeed(303); for (const x of [470, 810]) { post(B, x, 186, 130); lantern(B, x - 4, 134); }
      steamCloud(B, 640, 120, 1.4, 'rgba(210,200,200,0.12)');
      for (let i = 0; i < 14; i++) { const x = rr(0, AWX); F.fillStyle = 'rgba(255,190,120,0.22)'; F.fillRect(x, FY + rr(8, 40), rr(10, 30), 0.8); }   // rail glints
    },
    deadwood(B, F) {
      setSeed(304); for (const x of [60, 520, 1000]) { B.fillStyle = '#2a1a10'; B.fillRect(x, 172, 40, 3); B.fillRect(x + 4, 175, 3, 11); B.fillRect(x + 33, 175, 3, 11); }   // hitching rails
      stringLights(B, 140, 620, 112, 8, ['rgba(255,200,110,0.9)', 'rgba(255,170,80,0.9)']);
      for (let i = 0; i < 5; i++) { const x = 100 + i * 220; F.fillStyle = 'rgba(255,180,100,0.1)'; F.beginPath(); F.moveTo(x - 30, FY); F.lineTo(x + 30, FY); F.lineTo(x + 70, H); F.lineTo(x - 70, H); F.fill(); }   // window light spilling on the street
    },
    moca(B, F) {
      setSeed(305); for (const [x, h] of [[60, 120], [180, 96], [1010, 130], [1150, 104], [1240, 90]]) palm(B, x, 186, h, '#0e0a14');
      for (let i = 0; i < 10; i++) { const x = rr(0, BW), y = rr(150, 184); B.fillStyle = ['#e0306a', '#f0a030', '#e04a3a'][i % 3]; B.beginPath(); B.arc(x, y, 1.6, 0, PI * 2); B.fill(); }   // hibiscus
      lantern(B, 640, 128, 'rgba(255,200,140,0.9)');
    },
    skunkape(B, F) {
      setSeed(306); for (const [x, h] of [[120, 150], [380, 120], [760, 160], [1100, 140]]) cypress(B, x, 186, h, '#081410', 'rgba(140,150,110,0.55)');
      for (const x of [240, 560, 920]) reeds(B, x, 186, 18, '#3a5a24', '#4a3018');
      gatorEyes(F, 260, H - 10); gatorEyes(F, 880, H - 16);
    },
    scapeore(B, F) {
      setSeed(307); for (const [x, h] of [[90, 130], [470, 110], [1180, 140]]) cypress(B, x, 186, h, '#0a1210', 'rgba(150,150,120,0.5)');
      post(B, 200, 186, 96, '#141414'); glow(B, 200, 98, 70, 'rgba(255,160,60,0.4)', 1); B.fillStyle = '#ffb050'; B.fillRect(196, 96, 10, 3);   // a sodium road lamp
      B.fillStyle = '#e8e0c0'; B.fillRect(1020, 150, 2, 36); B.fillStyle = '#c8a020'; B.beginPath(); B.moveTo(1021, 136); B.lineTo(1031, 146); B.lineTo(1021, 156); B.lineTo(1011, 146); B.fill();   // a diamond road sign
      lilies(F, H - 14, 14, '#24401c');
    },
    vanmeter(B, F) {
      setSeed(308); for (let x = 0; x < BW; x += 7) { B.strokeStyle = shade('#4a4020', rr(-0.2, 0.2)); B.lineWidth = 1.2; B.beginPath(); B.moveTo(x, 186); B.lineTo(x + rr(-2, 2), 186 - rr(18, 30)); B.stroke(); }   // the cornfield edge
      for (const x of [260, 980]) { B.fillStyle = '#1a1612'; B.fillRect(x, 168, 34, 14); B.fillStyle = '#0a0a0a'; for (const dx of [6, 26]) { B.beginPath(); B.arc(x + dx, 184, 4, 0, PI * 2); B.fill(); } B.fillStyle = '#2a2a2a'; for (let i = 0; i < 6; i++) { B.beginPath(); B.arc(x + 5 + i * 5, 168, 3, PI, 0); B.fill(); } }   // coal carts
      lantern(B, 640, 118);
    },
    loveland(B, F) {
      setSeed(309); for (const x of [120, 1160]) { post(B, x, 186, 104, '#101418'); glow(B, x, 106, 50, 'rgba(255,220,150,0.35)', 1); B.fillStyle = '#fff0c0'; B.fillRect(x - 3, 104, 6, 3); }
      for (let i = 0; i < 30; i++) { const x = rr(0, BW); B.fillStyle = 'rgba(200,210,255,0.22)'; B.fillRect(x, rr(170, 185), rr(6, 18), 0.8); }   // the river catching the moon
      for (const x of [300, 900]) reeds(B, x, 186, 12, '#24342e');
    },
    appleseed(B, F) {
      setSeed(310); for (const [x, s] of [[80, 1.1], [260, 0.9], [1040, 1.2], [1200, 0.9]]) appleTree(B, x, 186, s);
      B.fillStyle = '#3a2a18'; for (let x = 380; x < 900; x += 40) { B.fillRect(x, 168, 3, 18); } B.fillRect(380, 172, 520, 2); B.fillRect(380, 179, 520, 2);   // a split-rail fence
      setSeed(311); for (let i = 0; i < 26; i++) { F.fillStyle = rand() < 0.8 ? '#a02018' : '#c89030'; F.beginPath(); F.arc(rr(0, AWX), rr(FY + 4, H - 2), 1.8, 0, PI * 2); F.fill(); }   // windfall apples
      for (let i = 0; i < 30; i++) { B.fillStyle = ['#d8c040', '#c0a0e0', '#f0f0e0'][i % 3]; B.fillRect(rr(0, BW), rr(178, 186), 1.4, 1.4); }   // wildflowers
    },
    popelick(B, F) {
      setSeed(312); for (const x of [140, 520, 980]) { B.fillStyle = '#c8c0b0'; B.fillRect(x - 5, 60, 10, 126); B.fillStyle = 'rgba(80,70,60,0.5)'; for (let i = 0; i < 10; i++) B.fillRect(x - 5 + rr(0, 8), rr(60, 186), rr(2, 4), rr(3, 8)); B.fillStyle = '#16241a'; B.beginPath(); B.ellipse(x, 60, 40, 22, 0, 0, PI * 2); B.fill(); }   // pale sycamores
      for (let i = 0; i < 40; i++) tuft(B, rr(0, BW), 186, rr(8, 16), '#2a4030');
    },
    taos(B, F) {
      setSeed(313); B.fillStyle = 'rgba(20,16,40,0.9)'; B.beginPath(); B.moveTo(0, 120); B.lineTo(200, 84); B.lineTo(420, 62); B.lineTo(640, 80); B.lineTo(900, 70); B.lineTo(1280, 110); B.lineTo(1280, 140); B.lineTo(0, 140); B.fill();   // Taos Mountain behind the plaza
      for (const x of [150, 330, 950, 1130]) ristra(B, x, 128, 22);
      farolitos(B, 40, 1260, 186);
    },
    canton(B, F) {
      setSeed(314); for (const x of [380, 900]) steamCloud(B, x, 140, 1.6, 'rgba(210,200,200,0.13)');
      for (const [x, c] of [[170, 'rgba(60,255,90,0.9)'], [1110, 'rgba(255,40,30,0.9)']]) { post(B, x, 186, 120, '#121212'); glow(B, x, 122, 18, c.replace('0.9', '0.5'), 1); B.fillStyle = c; B.beginPath(); B.arc(x, 122, 2.4, 0, PI * 2); B.fill(); }   // signal lamps
      B.fillStyle = '#0c0c0e'; B.beginPath(); B.moveTo(560, 186); B.quadraticCurveTo(600, 160, 650, 186); B.fill();   // the coal pile
    },
    fulk(B, F) {
      setSeed(315); for (const x of [100, 420, 840, 1180]) reeds(B, x, 186, 16, '#2a4a2a');
      B.fillStyle = '#2a1e14'; B.fillRect(600, 178, 90, 3); for (const x of [604, 640, 684]) B.fillRect(x, 181, 2, 6);   // a little dock
      lilies(B, 176, 24, '#1e4626');
      for (let i = 0; i < 30; i++) { B.fillStyle = 'rgba(210,230,255,0.24)'; B.fillRect(920 + rr(-30, 30), rr(150, 185), rr(4, 12), 0.8); }   // the moon's path on the lake
    },
    bulwagga(B, F) {
      setSeed(316); ridge(B, 132, 16, 'rgba(40,48,80,0.75)', 60); ridge(B, 148, 10, 'rgba(26,32,56,0.85)', 40);   // the far shore's mountains, layer on layer
      for (let i = 0; i < 40; i++) { B.fillStyle = 'rgba(220,220,255,0.18)'; B.fillRect(rr(0, BW), rr(156, 185), rr(6, 20), 0.8); }   // little waves
      glow(B, 1150, 150, 10, 'rgba(255,240,180,0.7)', 1); B.fillStyle = '#fff0b0'; B.fillRect(1149, 149, 2, 2);   // a far-off light on the shore
    },
    flatwoods(B, F) {
      setSeed(317); for (let i = 0; i < 60; i++) tuft(B, rr(0, BW), 186, rr(10, 20), '#203a1c');
      B.fillStyle = '#1a140e'; for (let x = 0; x < BW; x += 46) B.fillRect(x, 166, 2, 20); B.fillRect(0, 170, BW, 1.2); B.fillRect(0, 177, BW, 1.2);   // the farm fence on the hill
      glow(B, 900, 60, 50, 'rgba(255,60,40,0.45)', 1); B.fillStyle = '#ff6040'; B.beginPath(); B.arc(900, 60, 3, 0, PI * 2); B.fill();   // the pulsing light in the sky
    },
    oneida(B, F) {
      setSeed(318); stringLights(B, 0, 640, 78, 14, ['rgba(255,80,60,0.9)', 'rgba(255,210,90,0.9)', 'rgba(110,200,255,0.9)']); stringLights(B, 640, 1280, 78, 14, ['rgba(255,210,90,0.9)', 'rgba(255,80,60,0.9)', 'rgba(110,200,255,0.9)']);
      for (const x of [120, 1160]) { post(B, x, 186, 130, '#1a1208'); glow(B, x, 128, 30, 'rgba(255,150,50,0.5)', 1); B.fillStyle = '#ffb040'; B.beginPath(); B.moveTo(x - 3, 130); B.quadraticCurveTo(x, 118, x + 3, 130); B.fill(); }   // torches
    },
    newell(B, F) {
      setSeed(319); for (const [x, h] of [[60, 50], [200, 44], [1100, 54], [1230, 46]]) { B.fillStyle = '#2a1a10'; B.fillRect(x - 2, 186 - h, 4, h); for (let i = 0; i < 10; i++) { B.fillStyle = ['#c0501a', '#d08a2a', '#8a2a14'][i % 3]; B.beginPath(); B.arc(x + rr(-18, 18), 186 - h + rr(-12, 10), rr(6, 11), 0, PI * 2); B.fill(); } }   // October maples
      for (const x of [320, 380, 900, 960]) cornShock(B, x, 186, 30);
      for (const x of [340, 420, 940]) pumpkin(B, x, 182, 5);
    },
    sawmill(B, F) {
      setSeed(320); logPile(B, 60, 186, 6); logPile(B, 1100, 186, 6);
      for (const x of [300, 980]) { B.fillStyle = '#8a6a40'; B.beginPath(); B.moveTo(x - 30, 186); B.quadraticCurveTo(x, 162, x + 30, 186); B.fill(); }   // sawdust heaps
      for (const x of [240, 1040]) { post(B, x, 186, 124); lantern(B, x - 4, 128); }
      for (let i = 0; i < 40; i++) { B.fillStyle = 'rgba(140,180,255,0.4)'; B.fillRect(rr(0, BW), rr(182, 186), rr(4, 12), 1.4); }   // blue snow on the ground
    },
  };

  // ---------- the shared finish ----------
  function finish(B, F, id) {
    const m = M(id); setSeed(id.length * 53 + 3);
    if (EXTRA[id]) EXTRA[id](B, F);
    const [lx, ly, lc] = m.light;
    // light shafts slanting down from the moon or lamp
    if (m.shafts) { B.save(); B.globalCompositeOperation = 'lighter'; for (let i = 0; i < m.shafts; i++) { const x = lx - 160 - i * 90 + rr(-20, 20), w = rr(14, 30); const gr = B.createLinearGradient(0, 0, 0, 186); gr.addColorStop(0, lc.replace(/[\d.]+\)$/, '0.12)')); gr.addColorStop(1, 'rgba(0,0,0,0)'); B.fillStyle = gr; B.beginPath(); B.moveTo(lx - 10 - i * 18, ly); B.lineTo(lx + 10 - i * 18, ly); B.lineTo(x + w, 186); B.lineTo(x, 186); B.fill(); } B.restore(); }
    // the bloom round the light
    glow(B, lx, ly, 150, lc, 0.55);
    // colored ground fog in two layers
    for (let L = 0; L < 2; L++) for (let i = 0; i < 18; i++) { B.fillStyle = m.fog; B.beginPath(); B.ellipse(rr(0, BW), 170 + L * 10 + rr(-6, 6), rr(60, 150), rr(5, 10), 0, 0, PI * 2); B.fill(); }
    // the color grade: soft light from a cool top to the arena's warm or eerie bottom
    B.save(); B.globalCompositeOperation = 'soft-light'; B.globalAlpha = 0.55; vg(B, 0, 0, BW, H, [m.grade[0], m.grade[1]]); B.restore();
    // gothic: dark corners and a darkened top edge, the middle left bright
    let gr = B.createRadialGradient(BW / 2, 140, 120, BW / 2, 140, 760); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(6,0,12,0.55)'); B.fillStyle = gr; B.fillRect(0, 0, BW, H);
    gr = B.createLinearGradient(0, 0, 0, 70); gr.addColorStop(0, 'rgba(0,0,0,0.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); B.fillStyle = gr; B.fillRect(0, 0, BW, 70);
    // the floor: a soft grade, a wet sheen of the light, mist along the back edge, dark front edge
    F.save(); F.globalCompositeOperation = 'soft-light'; F.globalAlpha = 0.45; F.fillStyle = m.grade[1]; F.fillRect(0, FY, AWX, H - FY); F.restore();
    gr = F.createLinearGradient(0, FY, 0, FY + 24); gr.addColorStop(0, m.sheen); gr.addColorStop(1, 'rgba(0,0,0,0)'); F.fillStyle = gr; F.fillRect(0, FY, AWX, 24);
    gr = F.createLinearGradient(0, FY - 4, 0, FY + 16); gr.addColorStop(0, m.fog); gr.addColorStop(1, 'rgba(0,0,0,0)'); F.fillStyle = gr; F.fillRect(0, FY - 4, AWX, 20);
    gr = F.createLinearGradient(0, H - 20, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,0,10,0.4)'); F.fillStyle = gr; F.fillRect(0, H - 20, AWX, 20);
  }

  // ---------- live touches, drawn over the backdrop every frame (kept small for phones) ----------
  const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  const LIVE = {
    fireflies(g, t) { for (let i = 0; i < 14; i++) { const on = Math.sin(t * (1.3 + hash(i) * 1.5) + i * 2.1); if (on < 0.2) continue; const x = hash(i + 1) * BW + Math.sin(t * 0.4 + i) * 30, y = 120 + hash(i + 2) * 64 + Math.sin(t * 0.7 + i * 1.7) * 8; glow(g, x, y, 6, `rgba(210,255,110,${0.5 * on})`, 1); g.fillStyle = `rgba(240,255,170,${on})`; g.fillRect(x - 0.7, y - 0.7, 1.4, 1.4); } },
    embers(g, t) { for (let i = 0; i < 12; i++) { const life = (t * 0.25 + hash(i)) % 1, x = hash(i + 3) * BW + Math.sin(t * 2 + i) * 10 + life * 30, y = 186 - life * 150; g.fillStyle = `rgba(255,${140 + hash(i + 5) * 80 | 0},60,${0.9 * (1 - life)})`; g.fillRect(x, y, 1.4, 1.4); } },
    leaves(g, t) { for (let i = 0; i < 10; i++) { const life = (t * 0.12 + hash(i + 7)) % 1, x = hash(i + 9) * BW + life * 120 + Math.sin(t * 2 + i) * 14, y = -10 + life * 200; g.save(); g.translate(x, y); g.rotate(t * 3 + i); g.fillStyle = ['#c0501a', '#d89a2a', '#8a2a14'][i % 3]; g.fillRect(-2, -1, 4, 2); g.restore(); } },
    bluesnow(g, t) { for (let i = 0; i < 30; i++) { const life = (t * 0.1 + hash(i + 11)) % 1, x = hash(i + 13) * BW + Math.sin(t + i) * 12 - life * 40, y = -6 + life * 196; g.fillStyle = 'rgba(150,190,255,0.75)'; g.fillRect(x, y, 1.6, 1.6); } },
    dust(g, t) { for (let i = 0; i < 16; i++) { const x = (hash(i + 17) * BW + t * (6 + hash(i) * 8)) % BW, y = 90 + hash(i + 19) * 90 + Math.sin(t + i) * 6; g.fillStyle = 'rgba(230,200,150,0.25)'; g.fillRect(x, y, 1, 1); } },
    mist(g, t) { for (let i = 0; i < 5; i++) { const x = ((hash(i + 23) * BW + t * (8 + i * 3)) % (BW + 300)) - 150, y = 160 + i * 5; g.fillStyle = 'rgba(190,200,220,0.07)'; g.beginPath(); g.ellipse(x, y, 140, 9, 0, 0, PI * 2); g.fill(); } },
    moths(g, t) { for (let i = 0; i < 5; i++) { const x = 1060 + Math.sin(t * (2 + i * 0.3) + i) * (30 + i * 8), y = 50 + Math.cos(t * (2.6 + i * 0.2) + i * 2) * (14 + i * 5); g.fillStyle = 'rgba(230,230,210,0.7)'; g.fillRect(x, y, 1.6, 1); } },
    steam(g, t) { for (let i = 0; i < 6; i++) { const life = (t * 0.2 + i / 6) % 1, x = 640 + Math.sin(t + i) * 14 + (i - 3) * 30, y = 150 - life * 90; g.fillStyle = `rgba(220,215,215,${0.12 * (1 - life)})`; g.beginPath(); g.arc(x, y, 8 + life * 18, 0, PI * 2); g.fill(); } },
    stars(g, t) { for (let i = 0; i < 10; i++) { const tw = Math.sin(t * (2 + hash(i) * 3) + i); if (tw < 0.6) continue; const x = hash(i + 29) * BW, y = hash(i + 31) * 80 + 4; g.fillStyle = `rgba(255,255,240,${tw})`; g.fillRect(x - 1.5, y, 3, 0.8); g.fillRect(x, y - 1.5, 0.8, 3); } },
  };
  function live(g, id, t) { for (const k of M(id).live || []) LIVE[k](g, t); }

  return { MOODS, sky, finish, live };
})();
