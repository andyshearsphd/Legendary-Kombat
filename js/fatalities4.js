// Legendary Kombat: fatalities reworked or added in the December 2026 playtest (they replace the earlier versions of the same id).
'use strict';
FATAL.add(K => {
  const { R, P, PI, rnd, lerp, ease, walkTo, J, prop, headGib } = K;
  const S = {};
  const GIBS = ['chunk', 'bone', 'guts', 'heart', 'lung', 'kidney', 'liver', 'stomach', 'brain', 'eye', 'tooth', 'skullfrag'];
  const say = (api, A, str, fill = 'gold', size = 12, life = 1.6) => api.bubble(str, A.x, api.FLOOR - 170, { fill, size, life });
  const zoomIn = (api, V, z = 1.35) => { const c = J(V, 'chest'); api.zoom(z, c[0], c[1]); };
  function burst(V, api, power = 1.3, n = 30, head = true) {
    const c = J(V, 'chest'); V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(12); api.flash();
    FX.blood(c[0], c[1], 120, 0, 1.8, 1.2); FX.burst(c[0], c[1], n, GIBS, power);
    if (head) headGib(V, c[0], c[1] - 30, { vx: rnd(-200, 200), vy: -520 });
  }
  // a severed limb as a gib, in the loser's own colors: 'arm' or 'leg', with a bloody stump
  function limb(V, kind) {
    const col = V.def.col || {}, k = V.d.k;
    const c1 = kind === 'arm' ? (col.armU || col.torso || '#8a6a50') : (col.legU || '#4a3a30'), c2 = kind === 'arm' ? (col.hand || '#c89878') : (col.shoe || '#2a1a10');
    return (g) => { g.scale(k, k); R.line(g, -9, 0, 0, 0, c1, 4.5); R.line(g, 0, 0, 8, 1, kind === 'arm' ? c1 : c1, 3.8); R.ball(g, 10, 1, 2.6, c2); R.ball(g, -10, 0, 2.8, '#8a0a14'); R.ball(g, -10.5, 0, 1.2, '#e8dcc8'); };
  }
  const throwLimb = (V, kind, x, y, vx, vy) => FX.gib('chunk', x, y, vx, vy, { draw: limb(V, kind), trail: true, s: 1.3 });

  // ---------- BIGFOOT: Hide and Seek ----------
  // A wall of old-growth forest stands at the edge of the screen. Bigfoot drags the loser into it, the trees thrash, the pieces
  // come flying back out one at a time, and a hairy hand waves from the ferns.
  S.bigfoot_hide = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, side = A.face > 0 ? 1 : -1;
    const edgeX = () => side > 0 ? api.cam + api.W - 70 : api.cam + 70;
    let grow = 0, thrash = 0, wave = 0;
    const leaves = [];
    prop({ layer: 'front', draw(g) {
      if (grow <= 0) return;
      const ex = edgeX(), a = Math.min(1, grow), sh = (i) => Math.sin(s.t * 38 + i * 1.7) * 6 * thrash;
      g.save(); g.globalAlpha = a;
      // redwood trunks: fluted red-brown columns running off the top of the screen
      for (const [dx, w, c] of [[-40, 26, '#4a2418'], [10, 34, '#5a2c1c'], [60, 22, '#3a1c14'], [100, 30, '#4a2418']]) {
        const x = ex + dx * side; g.fillStyle = c; g.fillRect(x - w / 2 + sh(dx) * 0.3, 0, w, F + 2);
        g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = -2; i <= 2; i++) g.fillRect(x + i * w / 6 - 1, 0, 1.2, F);
        g.fillStyle = 'rgba(160,90,60,0.25)'; g.fillRect(x - w / 2, 0, 3, F);
      }
      // dense layers of fern, salal and moss in front, swaying when the thrashing starts
      for (let L = 0; L < 3; L++) for (let i = 0; i < 9; i++) {
        const x = ex + (-60 + i * 22) * side + sh(i + L * 9), y = F - 18 - L * 34 - (i % 3) * 8, c = ['#14301a', '#1c4024', '#245030'][L];
        g.fillStyle = c; for (let b = 0; b < 3; b++) { g.beginPath(); g.ellipse(x + (b - 1) * 10, y + (b % 2) * 4, 14, 12, 0, 0, PI * 2); g.fill(); }
        // sword-fern fronds fanning out of each clump, each frond a stem with paired leaflets
        g.strokeStyle = shadeC(c, 0.6); g.fillStyle = shadeC(c, 0.45); g.lineWidth = 1.2;
        for (let f = 0; f < 6; f++) { const an = -PI / 2 + (f - 2.5) * 0.42, L = 26 + (f % 2) * 6, ex2 = x + Math.cos(an) * L, ey2 = y + 8 + Math.sin(an) * L * 0.9;
          g.beginPath(); g.moveTo(x, y + 8); g.quadraticCurveTo(x + Math.cos(an) * L * 0.5, y - L * 0.5, ex2, ey2); g.stroke();
          for (let q = 1; q < 7; q++) { const u = q / 7, px = x + (ex2 - x) * u, py = y + 8 + (ey2 - y - 8) * u - Math.sin(u * PI) * L * 0.25; g.fillRect(px - 3.5 * (1 - u * 0.6), py - 0.8, 7 * (1 - u * 0.6), 1.6); } }
      }
      if (wave > 0) { const hx = ex - 10 * side, hy = F - 150 + Math.sin(s.t * 3) * 2, an = Math.sin(s.t * 9) * 0.45;
        g.save(); g.translate(hx, hy); g.rotate(an); g.fillStyle = '#4a2c1c'; g.fillRect(-5, 0, 10, 40); g.beginPath(); g.ellipse(0, -4, 8, 10, 0, 0, PI * 2); g.fill();
        g.fillStyle = '#3a2014'; for (let f = 0; f < 4; f++) g.fillRect(-6 + f * 3.6, -17, 2.6, 9); g.restore(); }
      for (const l of leaves) { g.fillStyle = l.c; g.save(); g.translate(l.x, l.y); g.rotate(l.r); g.fillRect(-2, -1, 4, 2); g.restore(); }
      g.restore();
    } });
    const shadeC = (c, a) => c.replace(/^#(..)(..)(..)$/, (m, r, gg, b) => `rgb(${Math.min(255, parseInt(r, 16) * (1 + a)) | 0},${Math.min(255, parseInt(gg, 16) * (1 + a)) | 0},${Math.min(255, parseInt(b, 16) * (1 + a)) | 0})`);
    s.at(0.2, () => { grow = 0.01; api.sfx('creak'); });
    s.at(0.9, () => { api.sfx('sniff'); });
    s.at(3.0, () => { thrash = 1; api.sfx('scream'); api.shake(6); });
    const out = (time, fn) => s.at(time, () => { const x = edgeX() - 30 * side; api.sfx('splat'); FX.blood(x, F - 100, 16, -side, 1.1); fn(x); for (let i = 0; i < 8; i++) leaves.push({ x, y: F - 100 + rnd(-30, 30), vx: -side * rnd(60, 220), vy: rnd(-200, -40), r: rnd(0, 6), c: ['#2a5a30', '#3a6a3a', '#1c4024'][i % 3] }); });
    out(3.5, x => throwLimb(V, 'arm', x, F - 110, -side * rnd(280, 360), rnd(-460, -320)));
    out(4.0, x => throwLimb(V, 'leg', x, F - 90, -side * rnd(300, 380), rnd(-420, -300)));
    out(4.5, x => FX.gib('guts', x, F - 100, -side * 300, -380, { trail: true }));
    out(4.9, x => throwLimb(V, 'arm', x, F - 120, -side * rnd(320, 400), rnd(-500, -360)));
    out(5.3, x => throwLimb(V, 'leg', x, F - 100, -side * rnd(260, 340), rnd(-380, -280)));
    s.at(5.8, () => { const x = edgeX() - 30 * side; headGib(V, x, F - 110, { vx: -side * 360, vy: -420 }); api.sfx('crunch'); FX.blood(x, F - 110, 30, -side, 1.3); });
    s.at(6.3, () => { thrash = 0; wave = 1; api.sfx('sniff'); });
    s.at(8.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      grow = grow > 0 ? grow + dt * 2 : 0;
      for (const l of leaves) { l.vy += 400 * dt; l.x += l.vx * dt; l.y += l.vy * dt; l.r += dt * 6; }
      if (t < 1.2) { walkTo(A, V.x - A.face * 26 * k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.0) {
        // backing into the trees, hauling the loser by the collar
        const tx = edgeX() + 30 * side; A.x += Math.sign(tx - A.x) * Math.min(Math.abs(tx - A.x), 110 * dt);
        A.scriptPose = PS.walk(t * 9); V.x = A.x - A.face * 24 * k;
        V.scriptPose = P({ hy: -8, lean: -1.1, aF: [2.6, 0.3], aB: [2.4, 0.4], lF: [1.5, 0.2], lB: [1.3, 0.3] });
        if (Math.random() < 0.3) FX.dust(V.x, F, 3);
        return;
      }
      A.hidden = true; V.hidden = true;
    };
  };

  // ---------- BIGFOOT: Bigfoot Daze ----------
  // Willow Creek's Bigfoot Daze parade marches through: packed curbs, a float, a marching drum, signs and balloons. Bigfoot
  // tears the loser apart and throws the pieces to the cheering crowd.
  S.bigfoot_daze = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let parade = 0;
    const SHIRTS = ['#c83a2a', '#2a6ac8', '#e0b030', '#3a9a4a', '#a03ab0', '#e07a2a', '#20a0a0', '#d8d8d0', '#5a3a2a', '#c8507a'];
    const HAIR = ['#2a1a10', '#6a4a20', '#c8a060', '#1a1a1a', '#8a2a14', '#d8d8d0'];
    const SKIN = ['#e8c0a0', '#c89070', '#8a5a3a', '#f0d0b0', '#a06a48'];
    const person = (g, x, y, i, sc, cheer) => {
      const b = cheer ? Math.abs(Math.sin(s.t * 9 + i)) * 3 : 0, sh = SHIRTS[i % SHIRTS.length];
      g.fillStyle = '#2a2a3a'; g.fillRect(x - 4 * sc, y - 14 * sc - b, 3 * sc, 14 * sc); g.fillRect(x + 1 * sc, y - 14 * sc - b, 3 * sc, 14 * sc);
      g.fillStyle = sh; g.fillRect(x - 5.5 * sc, y - 30 * sc - b, 11 * sc, 17 * sc);
      g.strokeStyle = sh; g.lineWidth = 3 * sc; g.beginPath(); const up = cheer && (i % 3 !== 1);
      g.moveTo(x - 5 * sc, y - 28 * sc - b); g.lineTo(x - (up ? 9 : 8) * sc, y - (up ? 44 : 18) * sc - b + Math.sin(s.t * 12 + i) * 2);
      g.moveTo(x + 5 * sc, y - 28 * sc - b); g.lineTo(x + 9 * sc, y - (up ? 44 : 18) * sc - b); g.stroke();
      g.fillStyle = SKIN[i % SKIN.length]; g.beginPath(); g.arc(x, y - 35 * sc - b, 5.5 * sc, 0, PI * 2); g.fill();
      const hat = i % 5; g.fillStyle = HAIR[i % HAIR.length];
      if (hat === 0) { g.fillStyle = ['#c82020', '#203a8a', '#2a6a2a'][i % 3]; g.fillRect(x - 6 * sc, y - 42 * sc - b, 12 * sc, 4 * sc); g.fillRect(x, y - 40 * sc - b, 8 * sc * (i % 2 ? 1 : -1), 2 * sc); }
      else if (hat === 1) { g.fillStyle = '#8a6a3a'; g.fillRect(x - 9 * sc, y - 40 * sc - b, 18 * sc, 2 * sc); g.fillRect(x - 5 * sc, y - 46 * sc - b, 10 * sc, 6 * sc); }
      else g.fillRect(x - 5.5 * sc, y - 42 * sc - b, 11 * sc, 4 * sc);
      if (i % 7 === 3) { g.fillStyle = '#f0e8d0'; g.fillRect(x - 12 * sc, y - 64 * sc - b, 24 * sc, 12 * sc); g.fillStyle = '#5a2a14'; g.font = `bold ${6 * sc}px Anton, Impact, sans-serif`; g.textAlign = 'center'; g.fillText('BIGFOOT!', x, y - 55 * sc - b); g.fillStyle = '#5a4a3a'; g.fillRect(x - 0.6 * sc, y - 52 * sc - b, 1.2 * sc, 10 * sc); }
      if (i % 9 === 5) { g.strokeStyle = '#ddd'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x + 9 * sc, y - 44 * sc - b); g.lineTo(x + 12 * sc, y - 80 * sc); g.stroke(); g.fillStyle = ['#e03030', '#30a0e0', '#e0c030'][i % 3]; g.beginPath(); g.ellipse(x + 12 * sc, y - 86 * sc, 5 * sc, 6.5 * sc, 0, 0, PI * 2); g.fill(); }
    };
    prop({ layer: 'back', draw(g) {
      if (parade <= 0) return;
      const x0 = api.cam - 30, w = api.W + 60, a = Math.min(1, parade);
      g.save(); g.globalAlpha = a;
      // bunting strung across the street and the parade banner between two poles
      for (let i = 0; i < 2; i++) { const yb = F - 210 + i * 14; g.strokeStyle = '#3a3a3a'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x0, yb); g.quadraticCurveTo(x0 + w / 2, yb + 12, x0 + w, yb); g.stroke();
        for (let j = 0; j < 22; j++) { const u = j / 22, xx = x0 + w * u, yy = yb + Math.sin(u * PI) * 6; g.fillStyle = ['#c83030', '#e8e0d0', '#2a5ac8'][j % 3]; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 8, yy); g.lineTo(xx + 4, yy + 8); g.fill(); } }
      const bx = x0 + w * 0.3, bw = w * 0.4; g.fillStyle = '#5a3a20'; g.fillRect(bx - 3, F - 230, 3, 120); g.fillRect(bx + bw, F - 230, 3, 120);
      g.fillStyle = '#7a1a10'; g.fillRect(bx, F - 228, bw, 26); g.fillStyle = '#e8c860'; g.fillRect(bx + 3, F - 225, bw - 6, 20);
      g.fillStyle = '#5a1a08'; g.font = '16px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('BIGFOOT DAZE', bx + bw / 2, F - 209);
      // the float rolling by behind the crowd: a flatbed with skirting and a giant Bigfoot cutout
      const fx = x0 + ((s.t * 30) % (w + 300)) - 150; g.fillStyle = '#2a4a8a'; g.fillRect(fx, F - 120, 140, 26); g.fillStyle = '#e8e0d0'; for (let i = 0; i < 14; i++) g.fillRect(fx + i * 10, F - 98, 5, 4);
      g.fillStyle = '#4a2c1c'; g.beginPath(); g.ellipse(fx + 70, F - 150, 18, 30, 0, 0, PI * 2); g.fill(); g.beginPath(); g.arc(fx + 70, F - 186, 11, 0, PI * 2); g.fill(); g.fillRect(fx + 52, F - 168, 6, 30); g.fillRect(fx + 82, F - 176, 6, 30);
      // three packed rows of the crowd, the back row smaller
      for (const [row, sc, n, yy] of [[0, 0.75, 26, F - 64], [1, 0.9, 22, F - 48], [2, 1.05, 18, F - 30]]) for (let i = 0; i < n; i++) person(g, x0 + (i + (row % 2) * 0.5) * w / n, yy, i * 3 + row * 7, sc, true);
      g.restore();
    } });
    s.at(0.3, () => { parade = 0.01; api.sfx('whistleToots'); });
    for (let i = 0; i < 10; i++) s.at(0.4 + i * 0.5, () => api.sfx('kick'));   // the parade's bass drum
    s.at(1.6, () => { api.sfx('scream'); zoomIn(api, V); });
    const rip = (time, kind, o) => s.at(time, () => {
      const c = J(V, 'chest'); api.sfx('splat'); api.sfx('crunch'); FX.blood(c[0], c[1], 30, A.face, 1.3);
      if (o) Object.assign(V.ro, o);
      if (kind === 'arm' || kind === 'leg') throwLimb(V, kind, c[0], c[1] - 10, rnd(-120, 120), -640); else FX.gib(kind, c[0], c[1] - 10, rnd(-80, 80), -620, { trail: true });
      api.bubble('YAAAY!', V.x + rnd(-90, 90), F - 130, { fill: 'gold', size: 11 });
    });
    rip(2.0, 'arm', { noArmF: true }); rip(2.6, 'guts'); rip(3.1, 'leg', { cutAnkles: true });
    s.at(3.7, () => { api.zoom(1); burst(V, api, 1.1, 18); api.bubble('BIGFOOT! BIGFOOT!', api.cam + api.W / 2, F - 150, { fill: 'gold', size: 13, life: 2 }); });
    s.at(5.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (parade > 0) parade += dt * 2;
      if (t < 1.4) { walkTo(A, V.x - A.face * 24 * k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.7) { A.scriptPose = P({ hy: 4, lean: 0.15, aF: [2.0 + Math.sin(t * 14) * 0.6, 0.5], aB: [1.8 + Math.cos(t * 14) * 0.6, 0.5] }); V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- BIGFOOT: Bulldozer ----------
  // The 1958 Bluff Creek road crew's bulldozer. Bigfoot climbs aboard, drives it over the loser, then waves at the camera.
  S.bigfoot_dozer = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, dir = A.face;
    const startX = () => dir > 0 ? api.cam - 140 : api.cam + api.W + 140;
    let dz = null, flat = false;
    const dozer = (g, x) => {
      g.save(); g.translate(x, F); g.scale(dir * 1.5, 1.5);
      // tracks: a long loop of black plates over road wheels
      g.fillStyle = '#141414'; g.beginPath(); g.ellipse(-58, -12, 12, 12, 0, PI / 2, PI * 1.5); g.lineTo(58, -24); g.ellipse(58, -12, 12, 12, 0, -PI / 2, PI / 2); g.closePath(); g.fill();
      for (let i = -54; i <= 54; i += 18) { g.fillStyle = '#3a3a3a'; g.beginPath(); g.arc(i, -12, 6, 0, PI * 2); g.fill(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(i, -12, 2, 0, PI * 2); g.fill(); }
      g.fillStyle = '#2a2a2a'; for (let i = -62; i <= 62; i += 6) g.fillRect(i + ((s.t * 40) % 6), -26, 3, 3);
      // body: engine hood in front, the operator's deck behind
      g.fillStyle = '#d8a018'; g.fillRect(-40, -62, 64, 36); g.fillRect(-58, -44, 22, 18);
      g.fillStyle = '#b08010'; g.fillRect(-40, -62, 64, 4); for (let i = 0; i < 5; i++) g.fillRect(4 + i * 4, -58, 2, 30);
      g.fillStyle = '#2a2a2a'; g.fillRect(12, -88, 5, 26);   // exhaust stack
      g.fillStyle = '#5a4a2a'; g.fillRect(-56, -54, 16, 4);   // seat
      // the blade on push arms out front
      g.strokeStyle = '#b08010'; g.lineWidth = 5; g.beginPath(); g.moveTo(10, -30); g.lineTo(70, -20); g.stroke();
      g.fillStyle = '#c89018'; g.beginPath(); g.moveTo(68, -50); g.quadraticCurveTo(82, -26, 70, 0); g.lineTo(78, 0); g.quadraticCurveTo(92, -26, 76, -52); g.closePath(); g.fill();
      g.fillStyle = '#8a8a8a'; g.fillRect(70, -4, 9, 4);
      g.restore();
      if (Math.random() < 0.5) FX.puff(x + dir * 21, F - 138, 'rgba(40,40,40,0.6)', 1, 3);
    };
    prop({ layer: 'front', draw(g) {
      if (flat) { g.fillStyle = '#6a0a10'; g.beginPath(); g.ellipse(V.x, F - 2, 44 * V.d.k, 5, 0, 0, PI * 2); g.fill(); g.fillStyle = '#3a0a0a'; for (let i = 0; i < 8; i++) g.fillRect(V.x - 40 + i * 11, F - 4, 6, 2); }
      if (dz) dozer(g, dz.x);
    } });
    s.at(0.2, () => { api.sfx('sniff'); });
    s.at(1.2, () => { dz = { x: startX() }; api.sfx('diesel'); });
    s.at(2.4, () => api.sfx('diesel'));
    s.at(6.0, () => { api.sfx('ding'); say(api, A, '*WAVES*', 'white'); });
    s.at(7.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.1) { const ex = startX(); A.x += Math.sign(ex - A.x) * 240 * dt; A.face = Math.sign(ex - A.x) || A.face; A.scriptPose = PS.walk(t * 10); V.scriptPose = PS.dizzy(V.t); return; }
      A.face = dir;
      if (dz) {
        const goal = V.x + dir * 120, spd = 140;
        if ((goal - dz.x) * dir > 0) dz.x += dir * spd * dt;
        // Bigfoot rides at the controls, seated on the deck
        A.x = dz.x - dir * 72; A.y = F - 72; A.ro.noShadow = true;
        A.scriptPose = t < 5.6 ? P({ hy: 22, lean: 0.1, aF: [1.6, 0.6], aB: [1.4, 0.7], lF: [1.6, 1.4], lB: [1.5, 1.5] }) : P({ hy: 22, lean: 0, head: -0.2, aF: [2.9, 0.4 + Math.sin(t * 10) * 0.4], aB: [0.5, 0.3], lF: [1.6, 1.4], lB: [1.5, 1.5] });
        // the blade reaches the loser: knocked flat and run over
        if (!flat && (dz.x + dir * 114 - V.x) * dir > -6) { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.sfx('crunch'); }
        if (!flat && (dz.x - V.x) * dir > 0) { flat = true; V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(10); const c = [V.x, F - 8]; FX.blood(c[0], c[1], 140, dir, 1.6, 1.2); FX.burst(c[0], c[1], 18, GIBS, 0.9); headGib(V, V.x, F - 14, { vx: -dir * 160, vy: -300 }); }
        if (!flat) V.scriptPose = V.scriptPose || PS.dizzy(V.t);
      }
    };
  };


  // ---------- CALAMITY JANE: Bullwhacker ----------
  // She drove ox teams on the freight roads. A yoked team hauling a freight wagon thunders across, she cracks the whip, and
  // the loser goes under hooves and iron-rimmed wheels.
  S.calamity_oxen = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, dir = A.face;
    const from = () => dir > 0 ? api.cam - 260 : api.cam + api.W + 260;
    let team = null, crushed = false;
    const ox = (g, x, y, ph, c) => {
      g.save(); g.translate(x, y); g.scale(dir, 1);
      for (const [lx, o] of [[-20, 0], [-12, PI], [16, PI / 2], [24, PI * 1.5]]) { const sw = Math.sin(ph + o) * 6; g.fillStyle = shadeOx(c, -0.3); g.fillRect(lx + sw * 0.3, -26, 5, 26); g.fillStyle = '#1a1410'; g.fillRect(lx + sw * 0.3, -3, 5, 3); }
      g.fillStyle = c; g.beginPath(); g.ellipse(0, -36, 34, 16, 0, 0, PI * 2); g.fill();
      g.fillStyle = shadeOx(c, 0.15); g.beginPath(); g.ellipse(-4, -42, 26, 7, 0, 0, PI * 2); g.fill();
      g.fillStyle = c; g.beginPath(); g.ellipse(36, -40, 10, 8, -0.3, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(44, -34, 7, 6, 0, 0, PI * 2); g.fill();
      g.strokeStyle = '#e8dcc0'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(34, -46); g.quadraticCurveTo(26, -60, 18, -56); g.moveTo(38, -46); g.quadraticCurveTo(46, -62, 54, -58); g.stroke();
      g.fillStyle = '#1a1a1a'; g.fillRect(40, -42, 2, 2);
      g.strokeStyle = '#2a1a10'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-34, -38); g.quadraticCurveTo(-42, -30, -40, -18); g.stroke();
      g.restore();
    };
    const shadeOx = (c, a) => c.replace(/^#(..)(..)(..)$/, (m, r, gg, b) => `rgb(${Math.max(0, Math.min(255, parseInt(r, 16) * (1 + a))) | 0},${Math.max(0, Math.min(255, parseInt(gg, 16) * (1 + a))) | 0},${Math.max(0, Math.min(255, parseInt(b, 16) * (1 + a))) | 0})`);
    prop({ layer: 'front', draw(g) {
      if (crushed) { g.fillStyle = '#6a0a10'; g.beginPath(); g.ellipse(V.x, F - 2, 46 * V.d.k, 5, 0, 0, PI * 2); g.fill(); }
      if (!team) return;
      const x = team.x, ph = team.x * 0.08;
      // the freight wagon: a box bed with canvas, iron-rimmed spoked wheels, behind the team
      const wx = x - dir * 170; g.save(); g.translate(wx, F); g.scale(dir, 1);
      g.fillStyle = '#5a3a20'; g.fillRect(-60, -64, 110, 26); g.fillStyle = '#d8ccb0'; g.beginPath(); g.moveTo(-58, -64); g.quadraticCurveTo(-58, -110, -30, -110); g.lineTo(26, -110); g.quadraticCurveTo(48, -110, 48, -64); g.fill();
      g.strokeStyle = 'rgba(120,100,70,0.6)'; g.lineWidth = 1; for (let i = -40; i < 40; i += 18) { g.beginPath(); g.moveTo(i, -64); g.quadraticCurveTo(i, -104, i + 6, -108); g.stroke(); }
      for (const cx of [-40, 34]) { g.save(); g.translate(cx, -22); g.rotate(-team.x * 0.05 * dir); g.strokeStyle = '#2a2a2a'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 21, 0, PI * 2); g.stroke(); g.strokeStyle = '#4a2a14'; g.lineWidth = 1.6; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i * PI / 4) * 20, Math.sin(i * PI / 4) * 20); g.stroke(); } g.restore(); }
      g.strokeStyle = '#4a2a14'; g.lineWidth = 3; g.beginPath(); g.moveTo(50, -40); g.lineTo(110, -40); g.stroke(); g.restore();
      // two yoked pairs of oxen
      ox(g, x - dir * 60, F, ph, '#6a3a1c'); ox(g, x, F, ph + 1, '#8a5a30');
      g.fillStyle = '#5a3a1a'; g.fillRect(x + dir * 30 - 3, F - 52, 6, 14); g.fillRect(x - dir * 30 - 3, F - 52, 6, 14);
      for (let i = 0; i < 2; i++) if (Math.random() < 0.6) FX.dust(x - dir * (20 + i * 60), F, 2, 'rgba(140,110,80,0.7)');
    } });
    s.at(0.4, () => { api.sfx('slash'); say(api, A, 'HAW!', 'white'); });
    s.at(0.8, () => { team = { x: from() }; api.sfx('thud'); });
    for (let i = 0; i < 8; i++) s.at(0.9 + i * 0.35, () => { api.sfx('thud'); api.shake(2); });
    s.at(4.8, () => { say(api, A, 'BULLWHACKED.', 'gold'); });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (team) team.x += dir * 330 * dt;
      if (t < 0.8) { A.scriptPose = P({ hy: 6, lean: -0.2, aF: [3.4, 1.2], aB: [0.4, 0.5] }); V.scriptPose = PS.dizzy(V.t); return; }
      // she steps back out of the road and cracks the whip over the team
      if (t < 1.4) { A.x -= dir * 80 * dt; A.scriptPose = P({ hy: 6, lean: 0.3, aF: [1.5, 0.05], aB: [0.4, 0.5] }); }
      else A.scriptPose = t > 4.6 ? PS.win(A.t) : PS.stance(A.t);
      if (team && !crushed) { const lead = team.x + dir * 50; if ((lead - V.x) * dir > 0) { V.scriptPose = PS.down(V); V.snapPose = true; }
        if ((team.x - dir * 150 - V.x) * dir > 0) { crushed = true; V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(10); FX.blood(V.x, F - 6, 140, dir, 1.6, 1.2); FX.burst(V.x, F - 8, 20, GIBS, 0.9); headGib(V, V.x, F - 12, { vx: dir * 200, vy: -320 }); } }
      if (!team) V.scriptPose = PS.dizzy(V.t);
    };
  };

  // ---------- CALAMITY JANE: Saloon Window ----------
  // A saloon front rises behind the loser: plank wall, a big window, and through it the back bar's shelves of bottles. She
  // hauls the loser up and throws them through the glass into the bottles.
  S.calamity_window = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, dir = A.face;
    let wall = 0, broke = false, body = false, sway = 0;
    const wx = () => V.x + dir * 70;
    const bottles = [];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) bottles.push({ r, i, c: ['#2a5a2a', '#6a3a14', '#3a3a6a', '#8a6a20', '#d8d0c0'][(i + r) % 5], ok: true });
    prop({ layer: 'back', draw(g) {
      if (wall <= 0) return;
      const x = wx(), a = Math.min(1, wall); g.save(); g.globalAlpha = a;
      // the plank front and its false-front top
      g.fillStyle = '#4a3220'; g.fillRect(x - 110, F - 190, 220, 190); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 14; i++) g.fillRect(x - 110 + i * 16, F - 190, 1.2, 190);
      g.fillStyle = '#3a2618'; g.fillRect(x - 120, F - 210, 240, 22); g.fillStyle = '#e8d8b0'; g.font = '16px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('SALOON', x, F - 193);
      // the window: inside, a lamplit back bar with shelves of bottles
      const X0 = x - 70, Y0 = F - 150, W = 140, H = 96;
      g.fillStyle = '#3a2010'; g.fillRect(X0, Y0, W, H); g.fillStyle = 'rgba(255,190,100,0.18)'; g.fillRect(X0, Y0, W, H);
      for (let r = 0; r < 3; r++) { g.fillStyle = '#2a1608'; g.fillRect(X0 + 4, Y0 + 26 + r * 28, W - 8, 3); }
      for (const b of bottles) { if (!b.ok) continue; const bx = X0 + 12 + b.i * 14 + Math.sin(s.t * 30 + b.i) * sway, by = Y0 + 25 + b.r * 28; g.fillStyle = b.c; g.fillRect(bx - 3, by - 14, 6, 14); g.fillRect(bx - 1.2, by - 20, 2.4, 6); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(bx - 2, by - 12, 1, 10); }
      if (body) { const c = V.def.col || {}; g.fillStyle = c.torso || '#5a4a3a'; g.fillRect(X0 + 40, Y0 + 54, 50, 18); g.fillStyle = '#6a0a10'; g.fillRect(X0 + 30, Y0 + 70, 80, 6);
        g.fillStyle = c.legU || '#3a3030'; g.save(); g.translate(X0 + 90, Y0 + H); g.rotate(0.3); g.fillRect(0, -4, 34, 7); g.restore(); g.save(); g.translate(X0 + 84, Y0 + H + 2); g.rotate(0.6); g.fillRect(0, -4, 30, 7); g.restore(); }
      // the glass, or what's left of it
      g.strokeStyle = '#2a1a0c'; g.lineWidth = 5; g.strokeRect(X0, Y0, W, H); g.lineWidth = 3; g.beginPath(); g.moveTo(X0 + W / 2, Y0); g.lineTo(X0 + W / 2, Y0 + H); g.moveTo(X0, Y0 + H / 2); g.lineTo(X0 + W, Y0 + H / 2); g.stroke();
      if (!broke) { g.fillStyle = 'rgba(180,200,220,0.16)'; g.fillRect(X0, Y0, W, H); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X0 + 10, Y0 + 30); g.lineTo(X0 + 40, Y0 + 6); g.stroke(); }
      else { g.fillStyle = 'rgba(180,200,220,0.25)'; for (const [cx, cy] of [[X0, Y0], [X0 + W, Y0], [X0, Y0 + H], [X0 + W, Y0 + H]]) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + (cx === X0 ? 22 : -22), cy); g.lineTo(cx, cy + (cy === Y0 ? 18 : -18)); g.fill(); } }
      g.restore();
    } });
    s.at(0.3, () => { wall = 0.01; api.sfx('creak'); });
    s.at(1.5, () => { api.sfx('punch'); });
    s.at(2.5, () => { broke = true; api.sfx('shatter'); api.shake(8); const x = wx(); for (let i = 0; i < 16; i++) FX.gib('shard', x + rnd(-60, 60), F - 110 + rnd(-40, 40), rnd(-260, 260), rnd(-300, 0)); });
    s.at(2.7, () => { body = true; sway = 3; api.sfx('shatter'); api.sfx('crunch'); FX.blood(wx(), F - 90, 80, dir, 1.4);
      for (const b of bottles) if (Math.random() < 0.6) { b.ok = false; FX.gib('shard', wx() - 58 + b.i * 14, F - 125 + b.r * 28, rnd(-160, 160), rnd(-260, -40)); } });
    for (let i = 0; i < 4; i++) s.at(2.9 + i * 0.15, () => api.sfx('shatter'));
    s.at(4.2, () => { say(api, A, "NEXT ROUND'S ON YOU.", 'gold'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      wall = wall > 0 ? wall + dt * 2 : 0; sway = Math.max(0, sway - dt * 3);
      if (t < 1.4) { walkTo(A, V.x - dir * 30 * k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.1) { const u = (t - 1.4) / 0.7; A.scriptPose = P({ hy: 8, lean: -0.3 + u * 0.2, aF: [2.6, 0.4], aB: [2.4, 0.5] }); V.y = F - 40 * u; V.x = A.x + dir * 26 * k; V.scriptPose = P({ rot: -dir * 1.4 * u, hy: -6, aF: [2.4, 0.4], aB: [2.2, 0.5] }); V.ro.noShadow = true; return; }
      if (t < 2.6) { const u = (t - 2.1) / 0.4; A.scriptPose = P({ hy: 8, lean: 0.5, aF: [1.4, 0.2], aB: [1.3, 0.3] }); V.x = A.x + dir * (26 * k + u * 70); V.y = F - 40 - Math.sin(u * PI) * 30 - u * 40; V.scriptPose = P({ rot: -dir * 1.6, hy: -6, aF: [2.8, 0.2], aB: [2.6, 0.3] }); if (u > 0.85) V.hidden = true; return; }
      A.scriptPose = t > 4.0 ? PS.win(A.t) : PS.stance(A.t);
    };
  };


  // ---------- the lake pits (Bulwagga Bay and Fulk Lake): the loser sinks, a school of fish strips them to the bone, and
  // the skeleton settles on the lake floor and falls apart ----------
  function lakePit(kind, landY) {
    return (s, A, V, api) => {
      const PS = api.PS;
      let by = -30, strip = 0, landed = false;
      const bx = () => api.W * 0.5, fish = [];
      for (let i = 0; i < 16; i++) fish.push({ a: rnd(0, PI * 2), r: rnd(18, 46), sp: rnd(2.5, 4.5) * (i % 2 ? 1 : -1), dy: rnd(-30, 20), c: ['#8a9a7a', '#6a7a5a', '#a8b090', '#5a6a5a'][i % 4], s: rnd(0.8, 1.3) });
      const SINK = P({ rot: -0.4, hy: 0, head: 0.4, aF: [2.2, 0.6], aB: [1.8, 0.8], lF: [0.6, 0.6], lB: [0.3, 0.8] });
      api.sfx('big'); FX.blood(V.x, V.y - 80, 40, A.face, 1.6);
      s.at(0.75, () => {
        FX.reset();
        api.scene((g, W) => {
          STAGES.drawBelow(g, W, s.t, kind);
          FX.drawDecals(g); FX.drawGibs(g);
          const cx = bx(), f = { def: V.def, d: V.d, x: cx, y: by, face: 1, t: s.t, st: { dead: true } };
          if (!landed) {
            R.draw(g, f, SINK, { skeleton: true });
            g.save(); g.globalAlpha = Math.max(0, 1 - strip); R.draw(g, f, SINK, {}); g.restore();
            for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(120,10,16,${0.25 * Math.min(1, strip * 2)})`; g.beginPath(); g.arc(cx + Math.sin(s.t * 2 + i) * 30, by - 60 + Math.cos(s.t * 1.7 + i * 2) * 30, 14 + i * 2, 0, PI * 2); g.fill(); }
          }
          // the school: darting fish, biting in at the body
          for (const fi of fish) { const a = fi.a + s.t * fi.sp, x = cx + Math.cos(a) * fi.r, y = by - 60 + fi.dy + Math.sin(a * 1.3) * 18, d = Math.sign(Math.cos(a + PI / 2) * fi.sp) || 1;
            g.save(); g.translate(x, y); g.scale(d * fi.s, fi.s); g.fillStyle = fi.c; g.beginPath(); g.ellipse(0, 0, 7, 3, 0, 0, PI * 2); g.fill();
            g.beginPath(); g.moveTo(-6, 0); g.lineTo(-11, -3.5); g.lineTo(-11, 3.5); g.closePath(); g.fill(); g.fillStyle = '#0a0a0a'; g.fillRect(4, -1, 1.4, 1.4); g.restore(); }
          FX.drawParts(g);
        });
      });
      s.at(1.0, () => api.sfx('scream'));
      for (let i = 0; i < 10; i++) s.at(1.2 + i * 0.18, () => api.sfx('gnaw'));
      s.at(4.6, () => { api.scene(null); FX.reset(); V.hidden = true; A.scriptPose = PS.win(A.t); });
      s.at(5.2, () => { s.done = true; });
      s.tick = (t, dt) => {
        if (t < 0.75) { V.y += -900 * dt; V.x += A.face * 40 * dt; V.scriptPose = PS.air(t * 12); A.scriptPose = PS.up1 || PS.stance(A.t); return; }
        if (!landed) {
          by += (by < 60 ? 160 : 34) * dt;   // a splash in, then a slow sink
          if (t > 1.1) strip = Math.min(1, strip + dt * 0.55);
          if (strip > 0.2 && Math.random() < 0.25) FX.blood(bx() + rnd(-20, 20), by - 60 + rnd(-30, 30), 4, 0, 0.6);
          if (by >= landY) {
            by = landY; landed = true; api.sfx('thud'); api.sfx('crunch');
            // the skeleton hits the lake bed and falls apart
            for (let i = 0; i < 18; i++) FX.gib('bone', bx() + rnd(-30, 30), landY - rnd(10, 60), rnd(-160, 160), rnd(-160, -20));
            FX.gib('chunk', bx(), landY - 70, rnd(-60, 60), -120, { trail: false, draw: g => R.skull(g, 0, 0, 7, 0, V.def.skull) });
          }
        }
      };
    };
  }
  // ---------- CHUPACABRA: Juice Box (redone) ----------
  // It springs up onto the foe, claws hooked in the shoulders and fangs in the side of the neck, standing tall
  // and reaching up (no hips anywhere near the foe), and drinks it down to a dry husk that crumbles.
  const walkNear = (s, A, V, api, dist, t1, sp = 130) => { if (s.t < t1) { walkTo(A, V.x - A.face * dist * A.d.k, 1 / 60, api, sp); return true; } return false; };
  S.chupa_juice = (s, A, V, api) => {
    const PS = api.PS; A.ro.top = true;
    s.at(1.0, () => { api.sfx('chomp'); zoomIn(api, V, 1.4); const n = J(V, 'neck'); FX.blood(n[0], n[1], 30, A.face, 1); say(api, A, 'THREE HOLES.', 'blood', 11, 1.2); });
    for (let i = 0; i < 6; i++) s.at(1.5 + i * 0.42, () => api.sfx('slurp'));
    s.at(4.2, () => { api.zoom(1); V.ro.char = true; api.sfx('creak'); });
    s.at(4.8, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('crunch'); FX.puff(V.x, api.FLOOR - 10, 'rgba(120,100,80,0.6)', 14, 5); });
    s.at(5.4, () => { const c = J(V, 'chest'); FX.burst(c[0], api.FLOOR - 6, 10, ['bone', 'skullfrag'], 0.5); V.hidden = true; FX.puff(V.x, api.FLOOR - 6, 'rgba(140,120,100,0.7)', 20, 6); say(api, A, 'AHHH.', 'blood'); });
    s.at(6.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (walkNear(s, A, V, api, 30, 0.9, 150)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 4.8) {
        const gulp = Math.sin(t * 9) * 0.05;
        // up on its toes, back legs straight behind, arms up into the foe's shoulders, head craned in at the neck
        A.scriptPose = P({ hy: -4, lean: 0.55 + gulp, head: 0.55, jaw: 0.9, aF: [1.95, 1.1], aB: [1.8, 1.2], fF: [2, 0], fB: [-22, -2] });
        // the foe arches away from the bite, head thrown back, then sags as it empties
        const u = Math.min(1, Math.max(0, (t - 1.5) / 2.6));
        V.scriptPose = P({ hy: u * 6, lean: -0.35 + u * 0.25, head: -0.7 + u * 0.4, jaw: 0.6, aF: [0.9 - u * 0.6, 0.6], aB: [1.2 - u * 0.8, 0.5], fF: [6, 0], fB: [-8, 0] });
        V.ro.scale = lerp(1, 0.84, u);
        if (t > 1.1 && Math.random() < 0.35) { const n = J(V, 'neck'); FX.blood(n[0], n[1], 2, -A.face, 0.4); }
        return;
      }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- CHUPACABRA: Mange (redone) ----------
  // It goes after the foe with both claws, and the skin comes off in long curling strips, hair and all,
  // until there's nothing left but a red, raw, mangy thing that keels over.
  function skinStrip(col) {
    return (g, o) => { const L = 14 * (o.s || 1);
      g.lineCap = 'round';
      g.strokeStyle = '#7a0a10'; g.lineWidth = 4.4; g.beginPath(); g.moveTo(-L / 2, 0); g.quadraticCurveTo(0, -6, L / 2, 2); g.stroke();
      g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(-L / 2, -1.2); g.quadraticCurveTo(0, -7.2, L / 2, 0.8); g.stroke();
      g.strokeStyle = 'rgba(30,20,10,0.6)'; g.lineWidth = 0.7; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 2.6, -4 + Math.abs(i)); g.lineTo(i * 2.6 + 1, -7 + Math.abs(i)); g.stroke(); } };
  }
  S.chupa_mange = (s, A, V, api) => {
    A.ro.top = true; const PS = api.PS, c = V.def.col || {}, cols = [c.torso || '#8a6a4a', c.armU || c.torso || '#8a6a4a', c.legU || '#6a5a4a', c.head || c.neck || '#c89a78'];
    const spots = ['head', 'chest', 'armF', 'belly', 'chest', 'hip', 'head', 'armF', 'kneeF', 'chest', 'belly', 'head'];
    spots.forEach((j, i) => s.at(1.1 + i * 0.2, () => {
      let p; try { p = J(V, j); } catch (e) { p = J(V, 'chest'); } if (!p || isNaN(p[0])) p = J(V, 'chest');
      api.sfx(i % 3 === 2 ? 'squish' : 'slash'); FX.blood(p[0], p[1], 10, A.face, 0.8);
      for (let n = 0; n < 2; n++) FX.gib('chunk', p[0], p[1], A.face * rnd(60, 260), rnd(-420, -200), { draw: skinStrip(cols[(i + n) % cols.length]), trail: true, s: rnd(0.9, 1.5) });
      if (i === 5) { V.ro.gore = true; api.shake(4); }
    }));
    s.at(3.7, () => { V.ro.skeleton = true; api.sfx('crunch'); api.flash(); api.shake(8); FX.blood(V.x, api.FLOOR - 60, 40, 0, 0.6); });
    s.at(4.5, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); say(api, A, 'MANGY.', 'blood'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (walkNear(s, A, V, api, 36, 1.0, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      // reared up, raking with both claws in turn, top to bottom
      const r = Math.sin(t * 22);
      A.scriptPose = t > 4.5 ? PS.win(A.t) : P({ hy: 4, lean: 0.45, head: 0.25, jaw: 0.7, aF: [2.3 - (r + 1) * 0.7, 0.4 + (r + 1) * 0.25], aB: [0.9 + (r + 1) * 0.7, 0.9 - (r + 1) * 0.25], fF: [10, 0], fB: [-16, 0] });
      if (t < 4.5) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-1.5, 1.5); }
    };
  };

  // ---------- DAVY CROCKETT: Canebrake Bear ----------
  // A Tennessee black bear comes crashing out of the canebrake and finishes the foe while Davy leans on Old Betsy and watches.
  function bear(g, x, y, dir, walk, rear, jaw) {
    g.save(); g.translate(x, y); g.scale(dir * 1.3, 1.3);
    const B = '#16120e', BL = '#2a221a', w = Math.sin(walk);
    g.rotate(-rear * 1.0);
    // hind legs, body, front legs, head
    for (const [lx, ph, c] of [[-30, w, BL], [-22, -w, B]]) { g.fillStyle = c; g.beginPath(); g.ellipse(lx + ph * 4, -12, 8, 14, ph * 0.2, 0, PI * 2); g.fill(); g.fillRect(lx - 6 + ph * 6, -6, 12, 6); }
    g.fillStyle = B; g.beginPath(); g.ellipse(-6, -34, 36, 22, -0.05, 0, PI * 2); g.fill();
    g.fillStyle = 'rgba(80,70,60,0.35)'; for (let i = 0; i < 30; i++) g.fillRect(-36 + (i * 37) % 64, -50 + (i * 13) % 30, 1, 4);
    const fl = rear > 0.5 ? 1 : 0;
    for (const [lx, ph, c] of [[18, -w, BL], [24, w, B]]) {
      if (fl) { g.save(); g.translate(lx + 4, -46); g.rotate(-1.2 + ph * 0.6); g.fillStyle = c; g.fillRect(-5, 0, 10, 26); g.fillStyle = '#d8d0c0'; for (let k = 0; k < 4; k++) g.fillRect(-4 + k * 2.6, 26, 1.2, 5); g.restore(); }
      else { g.fillStyle = c; g.fillRect(lx - 6 + ph * 6, -30, 12, 30); g.fillStyle = '#d8d0c0'; for (let k = 0; k < 4; k++) g.fillRect(lx - 5 + ph * 6 + k * 3, -2, 1.2, 3); }
    }
    g.fillStyle = B; g.beginPath(); g.ellipse(34, -44, 14, 12, 0.2, 0, PI * 2); g.fill();
    g.fillStyle = '#5a4630'; g.beginPath(); g.ellipse(48, -40 + jaw * 2, 9, 6, 0.25, 0, PI * 2); g.fill();
    g.fillStyle = '#0a0806'; g.beginPath(); g.arc(55, -42, 2.4, 0, PI * 2); g.fill();
    for (const ex of [26, 34]) { g.fillStyle = B; g.beginPath(); g.arc(ex, -56, 5, 0, PI * 2); g.fill(); }
    g.fillStyle = '#e8c040'; g.fillRect(40, -48, 2, 1.6);
    if (jaw > 0.2) { g.fillStyle = '#4a0808'; g.beginPath(); g.moveTo(42, -38); g.lineTo(56, -38); g.lineTo(50, -38 + jaw * 9); g.closePath(); g.fill(); g.fillStyle = '#f0e8d8'; g.fillRect(52, -38, 1.4, 3); g.fillRect(47, -38, 1.4, 3); }
    g.restore();
  }
  S.crockett_bear = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, dir = A.face; let bx = null, walk = 0, rear = 0, jaw = 0, drag = 0, show = false;
    const start = () => { bx = V.x + dir * 330; show = true; };
    prop({ layer: 'front', draw(g) {
      // Old Betsy, butt on the ground, Davy leaning on the muzzle
      const h = J(A, 'handF'); if (h && !isNaN(h[0])) { R.line(g, h[0], h[1] - 4, h[0] + A.face * 6, F, '#6a3a18', 3.2); R.line(g, h[0], h[1] - 10, h[0] + A.face * 1, h[1] + 30, '#2a2a30', 1.6); }
      if (show) bear(g, bx, F + 2, -dir, walk, rear, jaw);
    } });
    s.at(0.9, () => { start(); api.sfx('creak'); api.sfx('crunch'); });
    s.at(2.3, () => { api.sfx('howl'); api.shake(4); say(api, A, 'CANEBRAKE BEAR.', 'gold', 11, 1.4); });
    s.at(2.9, () => { api.sfx('slash'); const c = J(V, 'chest'); FX.blood(c[0], c[1], 30, -dir, 1.2); throwLimb(V, 'arm', c[0], c[1], -dir * 260, -320); });
    s.at(3.3, () => { api.sfx('slash'); const c = J(V, 'head'); FX.blood(c[0], c[1], 30, -dir, 1.2); throwLimb(V, 'leg', c[0], c[1] + 30, -dir * 200, -280); });
    s.at(3.7, () => { api.sfx('crunch'); api.shake(8); V.scriptPose = PS.down(V); V.snapPose = true; burst(V, api, 1.0, 22, false); });
    for (let i = 0; i < 4; i++) s.at(4.0 + i * 0.25, () => { api.sfx(i % 2 ? 'gnaw' : 'chomp'); FX.blood(V.x, F - 10, 14, 0, 0.6); });
    s.at(5.0, () => { drag = 1; api.sfx('creak'); });
    s.at(6.2, () => say(api, A, 'GRINNED HIM DOWN.', 'gold'));
    s.at(7.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.8) { walkTo(A, V.x - A.face * 120 * A.d.k, dt, api, 160); V.scriptPose = PS.dizzy(V.t); return; }
      // Davy leans back on the rifle, arms folded over the muzzle
      A.scriptPose = P({ hy: 2, lean: -0.08, head: 0.1, aF: [1.0, 1.5], aB: [1.2, 1.6], fF: [6, 0], fB: [-12, 0] });
      if (t < 3.7) V.scriptPose = PS.dizzy(V.t);
      if (show && t < 2.2) { const goal = V.x + dir * 58; bx += (goal - bx) * Math.min(1, dt * 3.6); walk += dt * 9; }
      rear = t > 2.2 && t < 3.7 ? Math.min(1, (t - 2.2) * 3) : Math.max(0, rear - dt * 3);
      jaw = t > 2.2 && t < 5 ? 0.6 + Math.sin(t * 14) * 0.4 : 0;
      if (t > 3.7 && t < 5) bx += (V.x + dir * 30 - bx) * Math.min(1, dt * 4);
      if (drag) { bx += dir * 90 * dt; walk += dt * 6; V.x += dir * 90 * dt; }
    };
  };

  // ---------- DAVY CROCKETT: Almanac ----------
  // He slams a giant Crockett almanac shut on the foe and the foe ends up pressed flat as a woodcut on one of its pages.
  S.crockett_almanac = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let open = -1, page = 0;
    const SERIF = 'Georgia, "Times New Roman", serif';
    prop({ layer: 'front', draw(g) {
      if (open < 0) return;
      // the book, standing on its spine edge either side of the foe, the covers swinging shut
      const x = V.x, a = open, W = 110, Hh = 150;
      for (const sd of [-1, 1]) { g.save(); g.translate(x, F); g.scale(sd * Math.max(0.02, Math.cos(a * PI / 2)), 1);
        g.fillStyle = '#5a3a1e'; g.fillRect(0, -Hh, W, Hh); g.fillStyle = '#e8dcb8'; g.fillRect(4, -Hh + 4, W - 8, Hh - 8);
        g.fillStyle = '#3a2a1a'; for (let i = 0; i < 12; i++) g.fillRect(12, -Hh + 20 + i * 10, W - 24, 1.4); g.restore(); }
    } });
    s.at(0.9, () => { open = 0.01; api.sfx('whoosh'); say(api, A, 'READ ALL ABOUT IT.', 'gold', 11, 1.2); });
    s.at(2.0, () => { api.sfx('thud'); api.sfx('crunch'); api.shake(12); api.flash(); FX.blood(V.x, F - 40, 60, 0, 1.4); V.hidden = true; });
    s.at(2.5, () => {
      open = -1; api.sfx('whoosh');
      api.scene((g, W, H) => {
        const u = Math.min(1, (s.t - 2.5) * 2.2);
        g.fillStyle = '#2a1e14'; g.fillRect(0, 0, W, H);
        const pw = Math.min(W * 0.58, 380), ph = H - 70, px = W / 2 - pw / 2, py = 38;
        g.save(); g.translate(W / 2, 0); g.scale(u, 1); g.translate(-W / 2, 0);
        g.fillStyle = '#e8dcb4'; g.fillRect(px, py, pw, ph); g.strokeStyle = '#3a2a1a'; g.lineWidth = 1.4; g.strokeRect(px + 6, py + 6, pw - 12, ph - 12);
        g.fillStyle = '#2a1a10'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.font = `bold 13px ${SERIF}`; g.fillText('CROCKETT ALMANAC', W / 2, py + 22);
        g.font = `italic 8px ${SERIF}`; g.fillText('Of Wild Sports in the West, and Life in the Backwoods', W / 2, py + 36);
        // the woodcut: the foe pressed flat, inked in hard black lines with red where it leaked
        const cx = W / 2, cy = py + ph * 0.5, sc = ph / 260;
        g.save(); g.translate(cx, cy); g.scale(sc * 1.6, sc * 1.6); g.rotate(-0.15);
        g.strokeStyle = '#1a120a'; g.lineWidth = 1.4; g.fillStyle = '#2a1e14';
        g.beginPath(); g.ellipse(0, -36, 9, 10, 0, 0, PI * 2); g.fill();
        g.beginPath(); g.moveTo(-14, -24); g.lineTo(14, -24); g.lineTo(10, 14); g.lineTo(-10, 14); g.closePath(); g.fill();
        for (const [x0, y0, x1, y1] of [[-14, -22, -40, -8], [14, -22, 40, -30], [-8, 14, -26, 44], [8, 14, 30, 40]]) { g.lineWidth = 6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
        for (let i = 0; i < 26; i++) { g.lineWidth = 0.6; const a = i / 26 * PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 50, Math.sin(a) * 46); g.lineTo(Math.cos(a) * 60, Math.sin(a) * 56); g.stroke(); }
        g.fillStyle = 'rgba(150,10,14,0.85)'; for (let i = 0; i < 14; i++) { const a = i * 2.4; g.beginPath(); g.arc(Math.cos(a) * (20 + i * 2), Math.sin(a) * (16 + i * 2), 2 + (i % 3), 0, PI * 2); g.fill(); }
        g.restore();
        g.fillStyle = '#2a1a10'; g.font = `bold 9px ${SERIF}`; g.fillText('A TERRIBLE FIGHT WITH A VARMINT.', W / 2, py + ph - 42);
        g.font = `italic 8px ${SERIF}`; g.fillText('"Pressed him flat as a flapjack." D. C.', W / 2, py + ph - 28);
        g.font = `7px ${SERIF}`; g.fillText('1836', px + pw - 22, py + ph - 14); g.fillText('13', px + 22, py + ph - 14);
        g.restore();
      });
    });
    s.at(2.6, () => api.sfx('ding'));
    s.at(5.6, () => { api.scene(null); say(api, A, 'FILED UNDER V.', 'gold'); });
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.8) { walkTo(A, V.x - A.face * 120 * A.d.k, dt, api, 150); V.scriptPose = PS.dizzy(V.t); return; }
      if (open >= 0) open = Math.min(1, open + dt * 1.0);
      V.scriptPose = PS.dizzy(V.t);
      A.scriptPose = t < 2.0 ? P({ hy: 6, lean: 0.2, head: 0.1, aF: [2.6 - (t - 0.8) * 1.0, 0.3], aB: [2.4 - (t - 0.8) * 1.0, 0.4], fF: [14, 0], fB: [-14, 0] }) : PS.win(A.t);
    };
  };

  // ---------- DOGMAN: Chew Toy (redone) ----------
  // He lunges, clamps his jaws on the foe's shoulder and neck, lifts them off the ground and whips them side to side
  // like a dog with a rag until pieces fly, then drops what's left and howls. His hips stay well back from the foe.
  S.dogman_chew = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR; A.ro.top = true; let lift = 0;
    s.at(1.0, () => { api.sfx('chomp'); zoomIn(api, V, 1.25); const n = J(V, 'neck'); FX.blood(n[0], n[1], 30, A.face, 1.2); });
    s.at(1.9, () => { V.ro.noArmF = true; const c = J(V, 'chest'); throwLimb(V, 'arm', c[0], c[1], -A.face * rnd(200, 320), -420); FX.blood(c[0], c[1], 30, A.face, 1.2); api.sfx('crunch'); });
    s.at(2.6, () => { V.ro.cutAnkles = true; const f = J(V, 'footF'); throwLimb(V, 'leg', f[0], f[1], A.face * rnd(200, 300), -380); FX.blood(f[0], f[1], 24, 0, 1); api.sfx('splat'); });
    s.at(3.3, () => { const h = J(V, 'head'); V.ro.noHead = true; headGib(V, h[0], h[1], { vx: -A.face * 320, vy: -460 }); FX.blood(h[0], h[1], 60, -A.face, 1.4); api.sfx('crunch'); api.shake(8); api.flash(); });
    s.at(3.9, () => { api.zoom(1); lift = 0; V.y = F; V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(4.5, () => { api.sfx('howl'); });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 34 * k, dt, api, 150); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.9) {
        lift = Math.min(1, (t - 0.9) * 3);
        const sh = Math.sin(t * 22);
        // head and shoulders thrashing, feet planted wide, hips back
        A.scriptPose = P({ hy: 10, lean: 0.75, head: 0.15 + sh * 0.35, jaw: 0.35, aF: [1.5 + sh * 0.3, 0.9], aB: [1.3 - sh * 0.3, 1.0], fF: [16, 0], fB: [-24, 0] });
        // the foe, hanging from his jaws, flung left and right
        V.y = F - lift * 34 * k; V.ro.dx = sh * 14;
        V.scriptPose = P({ hy: 0, lean: -sh * 0.7, head: sh * 0.6, aF: [1.6 + sh * 1.0, 0.3], aB: [1.2 - sh * 1.0, 0.4], fF: [8 + sh * 10, -6], fB: [-8 - sh * 10, -4] });
        if (t > 3.3) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); }
        if (Math.random() < 0.15) { const c = J(V, 'chest'); FX.blood(c[0], c[1], 3, sh > 0 ? 1 : -1, 0.6); }
        return;
      }
      V.ro.dx = 0;
      A.scriptPose = t > 4.5 ? P({ hy: 4, lean: -0.3, head: -1.0, jaw: 1, aF: [0.5, 0.5], aB: [0.4, 0.6], fF: [12, 0], fB: [-12, 0] }) : PS.stance(A.t);
    };
  };

  // ---------- FLATWOODS MONSTER: Abduction (redone) ----------
  // A light beam lifts the foe out of sight; a big burlap sack of bones drops back down and bursts open on impact.
  S.flat_abduction = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, bx = V.x; let beam = 0, bag = null;
    prop({ layer: 'back', draw(g) { if (beam <= 0) return; const a = Math.min(1, beam), gr = g.createLinearGradient(0, 0, 0, F); gr.addColorStop(0, `rgba(180,255,200,${0.1 * a})`); gr.addColorStop(1, `rgba(180,255,200,${0.4 * a})`); g.fillStyle = gr; g.beginPath(); g.moveTo(bx - 14, 0); g.lineTo(bx + 14, 0); g.lineTo(bx + 46, F); g.lineTo(bx - 46, F); g.fill(); } });
    prop({ layer: 'front', draw(g) {
      if (!bag || bag.burst) return; const y = bag.y;
      // a big lumpy sack, tied at the neck, bones poking through
      g.fillStyle = '#8a7a58'; g.beginPath(); g.moveTo(bx - 8, y - 66); g.quadraticCurveTo(bx - 40, y - 50, bx - 34, y - 14); g.quadraticCurveTo(bx - 20, y + 2, bx, y); g.quadraticCurveTo(bx + 24, y + 2, bx + 34, y - 16); g.quadraticCurveTo(bx + 40, y - 50, bx + 8, y - 66); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(60,40,20,0.4)'; g.lineWidth = 0.8; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(bx - 30 + i * 8, y - 56); g.lineTo(bx - 30 + i * 8 + 2, y - 6); g.stroke(); }
      R.line(g, bx - 9, y - 66, bx + 9, y - 66, '#4a3a20', 3); R.line(g, bx - 4, y - 66, bx - 6, y - 78, '#8a7a58', 5); R.line(g, bx + 4, y - 66, bx + 6, y - 78, '#8a7a58', 5);
      R.line(g, bx - 20, y - 30, bx - 34, y - 44, '#e8e0d0', 3); R.line(g, bx + 18, y - 40, bx + 34, y - 52, '#e8e0d0', 3); R.skull(g, bx + 10, y - 20, 6, 0.4, V.def.skull);
      g.fillStyle = 'rgba(120,10,14,0.7)'; g.beginPath(); g.ellipse(bx, y - 4, 20, 5, 0, 0, PI * 2); g.fill();
    } });
    s.at(0.6, () => { beam = 0.01; api.sfx('hiss'); });
    s.at(1.4, () => api.sfx('scream'));
    s.at(3.0, () => { V.hidden = true; api.sfx('whoosh'); });
    s.at(4.0, () => { bag = { y: -80, vy: 0 }; api.sfx('whoosh'); });
    s.at(6.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (beam > 0) beam = Math.min(1, beam + dt * 2) * (t > 4.6 ? Math.max(0, 1 - (t - 4.6)) : 1);
      // it raises both clawed hands to the sky to call the beam
      A.scriptPose = P({ hy: 4, lean: -0.1, head: -0.3, aF: [2.6, 0.3], aB: [2.4, 0.4], fF: [10, 0], fB: [-10, 0] });
      if (t > 1.0 && t < 3.0) { V.y = F - (t - 1.0) * 120; V.x = bx; V.scriptPose = PS.air(t * 4); V.ro.noShadow = true; }
      else if (t <= 1.0) V.scriptPose = PS.dizzy(V.t);
      if (bag && !bag.burst) { bag.vy += 1100 * dt; bag.y = Math.min(F, bag.y + bag.vy * dt);
        if (bag.y >= F) { bag.burst = true; api.sfx('crunch'); api.sfx('splat'); api.shake(10); api.flash(); FX.dust(bx, F, 16); FX.blood(bx, F - 20, 80, 0, 1.3);
          for (let i = 0; i < 26; i++) FX.gib(i % 5 === 0 ? 'skullfrag' : 'bone', bx + rnd(-20, 20), F - 30, rnd(-420, 420), rnd(-620, -220), { trail: i % 3 === 0 });
          FX.gib('chunk', bx, F - 30, 0, -500, { draw: g => { R.skull(g, 0, 0, 7, 0, V.def.skull); }, trail: true });
          for (let i = 0; i < 6; i++) FX.gib('chunk', bx, F - 20, rnd(-300, 300), rnd(-300, -120), { draw: g => { g.fillStyle = '#8a7a58'; g.beginPath(); g.moveTo(-8, -4); g.lineTo(9, -6); g.lineTo(7, 5); g.lineTo(-6, 6); g.fill(); } });
          say(api, A, '*BEEP*', 'white'); } }
    };
  };

  // ---------- FLATWOODS MONSTER: Meteor Crater ----------
  // It calls down the 1952 "meteor" right on the foe: a blinding streak, a blast, and a smoking crater with the remains in it.
  S.flat_crater = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, cx = V.x; let met = -1, crater = 0;
    prop({ layer: 'back', draw(g) {
      if (met >= 0 && met < 1) { const y = -60 + met * (F + 40), x = cx + (1 - met) * 260 * A.face;
        const gr = g.createLinearGradient(x + 200 * A.face, y - 260, x, y); gr.addColorStop(0, 'rgba(255,200,80,0)'); gr.addColorStop(1, 'rgba(255,240,180,0.95)');
        g.strokeStyle = gr; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 200 * A.face, y - 260); g.lineTo(x, y); g.stroke(); g.lineCap = 'butt';
        g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(x, y, 10, 0, PI * 2); g.fill(); }
    } });
    prop({ layer: 'front', draw(g) {
      if (crater <= 0) return; const r = 70 * Math.min(1, crater), t = s.t;
      // the raised rim, the dark bowl, the glowing slag, the remains, and smoke rising
      g.fillStyle = '#3a2a1a'; g.beginPath(); g.ellipse(cx, F + 2, r * 1.25, r * 0.3, 0, PI, 0); g.fill();
      g.fillStyle = '#0a0604'; g.beginPath(); g.ellipse(cx, F + 4, r, r * 0.2, 0, 0, PI * 2); g.fill();
      const gl = g.createRadialGradient(cx, F + 4, 2, cx, F + 4, r); gl.addColorStop(0, `rgba(255,140,40,${0.7 + Math.sin(t * 8) * 0.15})`); gl.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gl; g.beginPath(); g.ellipse(cx, F + 4, r, r * 0.2, 0, 0, PI * 2); g.fill();
      if (crater > 0.6) { R.skull(g, cx - 10, F - 2, 7, -0.4, V.def.skull); R.line(g, cx + 4, F, cx + 24, F - 4, '#d8ccb0', 3); R.line(g, cx - 30, F + 2, cx - 18, F - 6, '#d8ccb0', 2.6); g.fillStyle = '#5a0a0a'; g.beginPath(); g.ellipse(cx + 10, F + 3, 10, 2.4, 0, 0, PI * 2); g.fill(); }
      for (let i = 0; i < 7; i++) { const u = (t * 0.4 + i / 7) % 1; g.fillStyle = `rgba(90,90,90,${0.45 * (1 - u)})`; g.beginPath(); g.arc(cx + Math.sin(i * 2 + t) * 20 * u + (i - 3) * 8, F - u * 150, 8 + u * 22, 0, PI * 2); g.fill(); }
    } });
    s.at(0.8, () => { api.sfx('hiss'); say(api, A, '1952.', 'white', 11, 1.2); });
    s.at(1.6, () => { met = 0; api.sfx('whoosh'); });
    s.at(2.3, () => { met = 2; V.hidden = true; crater = 0.05; api.sfx('boom'); api.sfx('big'); api.shake(16); api.flash(); FX.blood(cx, F - 30, 90, 0, 1.6); burst(V, api, 1.6, 30); for (let i = 0; i < 30; i++) FX.gib('chunk', cx, F - 6, rnd(-500, 500), rnd(-700, -200), { draw: g => { g.fillStyle = '#4a3a2a'; g.fillRect(-3, -3, 6, 6); } }); });
    s.at(4.6, () => say(api, A, 'IMPACT.', 'white'));
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { walkTo(A, cx - A.face * 150, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t < 2.3 ? P({ hy: 2, lean: -0.15, head: -0.4, aF: [2.85, 0.1], aB: [2.6, 0.3], fF: [10, 0], fB: [-10, 0] }) : PS.stance(A.t);
      if (t < 2.3) V.scriptPose = PS.dizzy(V.t);
      if (met >= 0 && met < 1) met = Math.min(0.999, met + dt / 0.7);
      if (crater > 0) crater += dt * 3;
    };
  };

  // ---------- FRESNO NIGHTCRAWLER: Wear Them (redone) ----------
  // It steps into the foe like a pair of pants: its stilt legs slide up into the foe's legs, the foe's body stretches up
  // over it, and the foe's upper body strolls off on Nightcrawler legs, its trousers stretched tight over them.
  S.crawler_wear = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, def0 = V.def, legC = (V.def.col && (V.def.col.legU || V.def.col.torso)) || '#3a3a40';
    const lift = (A.d.thigh + A.d.shin) * 0.96 - (V.d.thigh + V.d.shin) * 0.96; let wear = 0, walkOff = false;
    prop({ layer: 'front', draw(g) {
      if (wear <= 0) return;
      // the foe's trousers, stretched over the Nightcrawler's thighs and shins, down as far as they've been pulled
      const h = J(A, 'hip'), u = Math.min(1, wear);
      for (const [kn, an] of [['kneeB', 'footB'], ['kneeF', 'footF']]) { const k = J(A, kn), a = J(A, an), e = [k[0] + (a[0] - k[0]) * u * 0.8, k[1] + (a[1] - k[1]) * u * 0.8];
        R.line(g, h[0], h[1], k[0], k[1], legC, 6.4 * A.d.k); R.line(g, k[0], k[1], e[0], e[1], legC, 5.4 * A.d.k);
        g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 0.8; for (let i = 1; i < 4; i++) { const q = [h[0] + (k[0] - h[0]) * i / 4, h[1] + (k[1] - h[1]) * i / 4]; g.beginPath(); g.moveTo(q[0] - 3, q[1]); g.lineTo(q[0] + 3, q[1] + 1); g.stroke(); } }
    } });
    s.at(1.0, () => { api.sfx('squish'); api.sfx('crunch'); const c = J(V, 'hip'); FX.blood(c[0], c[1], 40, 0, 1.0); });
    s.at(1.5, () => { V.def = Object.assign({}, def0, { noLegs: true }); V.ro.top = true; api.sfx('splat'); FX.burst(V.x, F - 30, 8, ['bone', 'chunk'], 0.7); for (const kind of ['leg', 'leg']) FX.gib('chunk', V.x, F - 20, rnd(-260, 260), rnd(-360, -200), { draw: limb(V, kind), trail: true, s: 1.3 }); });
    s.at(2.4, () => { walkOff = true; A.face = -A.face; api.bubble('A PERFECT FIT.', V.x, F - 190, { fill: 'white', size: 12 }); });
    s.at(6.2, () => { V.def = def0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 4, dt, api, 90); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.4) {
        // stepping in: one stilt leg lifts and goes in, then the other, and the foe rises and stretches over it
        const u = Math.min(1, (t - 1.0) / 1.2), st = Math.sin(t * 9);
        A.x += (V.x - A.x) * Math.min(1, dt * 8); A.scriptPose = P({ hy: 4 - u * 4, lean: 0, head: 0, fF: [6 + st * 8, -Math.max(0, st) * 18 * (1 - u)], fB: [-6 + st * 8, -Math.max(0, -st) * 18 * (1 - u)] });
        V.y = F - lift * u; V.ro.flat = 1 + Math.sin(u * PI) * 0.35; wear = u; V.scriptPose = PS.dizzy(V.t * 0.4);
        return;
      }
      V.ro.flat = undefined; wear = 1;
      // strolling off: the Nightcrawler's legs walk, the foe's upper body rides along on them, arms swinging
      A.wph = (A.wph || 0) + dt * 6; A.x += A.face * 46 * dt; A.scriptPose = PS.walk(A.wph);
      V.x = A.x; V.y = F - lift; V.face = A.face; const sw = Math.sin(A.wph);
      V.scriptPose = P({ hy: 0, lean: 0.05, head: 0.1, aF: [0.3 + sw * 0.5, 0.3], aB: [0.3 - sw * 0.5, 0.3], fF: [8, 0], fB: [-8, 0] });
      if (Math.random() < 0.2) { const h = J(V, 'hip'); FX.blood(h[0], h[1], 2, 0, 0.3); }
    };
  };

  // ---------- JERSEY DEVIL: Thirteenth Child (redone) ----------
  // Mother Leeds' thirteenth child. It rips the foe apart one piece at a time and flings each onto a pile behind it while a
  // big number counts up; the head goes on top last, as 13.
  S.jersey_13 = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR; let n = 0, pop = 0, px = null;
    const kinds = ['arm', 'chunk', 'guts', 'leg', 'heart', 'bone', 'lung', 'arm', 'stomach', 'leg', 'liver', 'kidney'];
    prop({ layer: 'front', draw(g) {
      if (px == null) return;
      // the heap, growing with every piece
      const h = Math.min(30, n * 2.4), w = 16 + n * 2.2;
      if (n > 0) { g.fillStyle = '#5a0a10'; g.beginPath(); g.ellipse(px, F + 2, w, h * 0.9 + 3, 0, PI, 0); g.fill(); g.fillStyle = 'rgba(150,20,24,0.8)'; g.beginPath(); g.ellipse(px - w * 0.2, F - h * 0.5, w * 0.5, h * 0.4 + 1, 0, 0, PI * 2); g.fill(); }
      // the count, big, over the pile
      if (n > 0) { const sz = 34 + n * 2 + pop * 14; g.save(); g.translate(px, F - 120 - n * 3); g.font = `${sz | 0}px Anton, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.lineWidth = 5; g.strokeStyle = '#1a0204'; g.strokeText(String(n), 0, 0); g.fillStyle = n === 13 ? '#ff2a20' : '#c81818'; g.fillText(String(n), 0, 0); g.restore(); }
    } });
    const fling = (i) => {
      const c = J(V, i === 12 ? 'head' : ['chest', 'belly', 'chest', 'hip'][i % 4]), T = 0.55, fz = F + 2 - Math.min(30, n * 2.4) * 0.8;
      const vx = (px - c[0]) / T, vy = (fz - c[1] - 0.5 * 900 * T * T) / T;
      if (i === 12) { V.hidden = true; FX.gib('chunk', c[0], c[1], vx, vy, { draw: g => R.drawHeadAt(g, { def: V.def, d: V.d }, 0, 0, 0, 1, { t: s.t, dead: true }), trail: true, s: 1, fz }); api.shake(10); api.flash(); }
      else if (kinds[i] === 'arm' || kinds[i] === 'leg') FX.gib('chunk', c[0], c[1], vx, vy, { draw: limb(V, kinds[i]), trail: true, s: 1.3, fz });
      else FX.gib(kinds[i], c[0], c[1], vx, vy, { trail: true, fz });
      FX.blood(c[0], c[1], 16, -A.face, 1.1); api.sfx(i % 2 ? 'splat' : 'crunch'); if (i % 4 === 0) api.sfx('scream');
      if (i === 2) V.ro.noArmF = true; if (i === 6) V.ro.cutAnkles = true;
      setTimeout(() => { n = i + 1; pop = 1; api.sfx('thud'); }, T * 1000);
    };
    for (let i = 0; i < 13; i++) s.at(1.2 + i * 0.34 + (i === 12 ? 0.3 : 0), () => fling(i));
    s.at(0.6, () => { px = A.x - A.face * 70 * k; });
    s.at(6.6, () => { api.bubble('THIRTEEN!', A.x, F - 200, { size: 18, fill: 'blood', life: 1.6 }); api.sfx('scream'); });
    s.at(8.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      pop = Math.max(0, pop - dt * 4);
      if (t < 1.0) { walkTo(A, V.x - A.face * 40 * k, dt, api, 130); V.scriptPose = PS.dizzy(V.t); return; }
      // tear, then fling back over its shoulder, every piece
      const ph = ((t - 1.2) % 0.34) / 0.34;
      A.scriptPose = t > 6.0 ? PS.win(A.t) : ph < 0.5 ? P({ hy: 6, lean: 0.45, head: 0.1, jaw: 1, aF: [1.5, 0.5], aB: [1.4, 0.6], fF: [16, 0], fB: [-14, 0] }) : P({ hy: 4, lean: -0.1, head: -0.1, jaw: 0.6, aF: [2.9, 0.3], aB: [1.2, 0.7], fF: [14, 0], fB: [-14, 0] });
      if (!V.hidden) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-2, 2); }
    };
  };

  // ---------- JERSEY DEVIL: Up the Chimney (redone) ----------
  // A colonial brick chimney. It flies straight up with the foe, no spinning, drops them down the flue, lands beside it and
  // poses while the chimney spits gore.
  S.jersey_chimney = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, cx = V.x + A.face * 60, top = F - 130;
    let rise = 0, spit = false;
    prop({ layer: 'front', draw(g) {
      const h = (F - top) * Math.min(1, rise), y = F - h, sx = spit ? rnd(-2, 2) : 0;
      if (h <= 0) return;
      g.fillStyle = '#7a3a26'; g.fillRect(cx - 24 + sx, y, 48, h);
      g.fillStyle = 'rgba(0,0,0,0.3)'; for (let r = 0; r < h / 7; r++) { g.fillRect(cx - 24 + sx, y + r * 7, 48, 1); for (let c = 0; c < 4; c++) g.fillRect(cx - 24 + sx + c * 12 + (r % 2) * 6, y + r * 7, 1, 7); }
      g.fillStyle = '#5a2a1a'; g.fillRect(cx - 28 + sx, y - 6, 56, 8); g.fillStyle = '#100808'; g.fillRect(cx - 18 + sx, y - 6, 36, 3);
    } });
    const fly = t => P({ hy: 0, lean: 0.15, head: 0.1, jaw: 0.4, aF: [1.9, 0.6], aB: [1.7, 0.7], fF: [4, -10], fB: [-6, -14] });
    const carried = P({ hy: 0, lean: -0.1, head: -0.4, aF: [2.6, 0.3], aB: [2.4, 0.4], fF: [4, -4], fB: [-4, -2] });
    s.at(0.3, () => { api.sfx('thud'); api.shake(5); });
    s.at(3.0, () => { api.sfx('scream'); });
    s.at(4.3, () => { spit = true; api.sfx('crunch'); api.sfx('splat'); api.shake(10); for (let i = 0; i < 4; i++) setTimeout(() => FX.burst(cx, top - 6, 8, ['chunk', 'bone', 'guts', 'heart', 'skullfrag'], 1.2), i * 120); FX.blood(cx, top - 6, 140, 0, 2, 0.8); headGib(V, cx, top - 8, { vx: rnd(-120, 120), vy: -700 }); });
    s.at(4.9, () => { spit = false; api.bubble('SKREEEE!', A.x, F - 190, { fill: 'blood', size: 14 }); api.sfx('scream'); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      rise = Math.min(1, t / 0.6);
      if (t < 1.0) { walkTo(A, V.x - A.face * 24 * k, dt, api, 140); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.6) {
        // straight up, wings beating, the foe hanging from its claws, then across over the chimney top
        A.st2.wingOpen = 1; const u = ease(Math.min(1, (t - 1.0) / 1.0)), v = ease(Math.max(0, (t - 2.0) / 0.6));
        A.y = F - u * 180 + Math.sin(t * 14) * 3; A.x = lerp(V.x0 == null ? (V.x0 = V.x) - A.face * 24 * k : V.x0 - A.face * 24 * k, cx - A.face * 10, v); A.scriptPose = fly(t);
        V.x = A.x + A.face * 10; V.y = A.y + 46; V.scriptPose = carried; V.ro.noShadow = true;
        return;
      }
      if (t < 3.1) { A.st2.wingOpen = 1; A.scriptPose = fly(t); A.y = F - 180 + Math.sin(t * 14) * 3; V.x = cx; V.y = lerp(F - 134, top + 70, (t - 2.6) / 0.5); V.scriptPose = carried; if (t > 2.9 && !V.hidden) V.hidden = true; return; }
      // down to land beside the chimney, wings folding, then the pose
      if (t < 3.9) { const u = ease((t - 3.1) / 0.8); A.x = lerp(cx - A.face * 10, cx - A.face * 64, u); A.y = lerp(F - 180, F, u); A.st2.wingOpen = 1 - u * 0.4; A.scriptPose = fly(t); return; }
      A.y = F; A.st2.wingOpen = Math.max(0, (A.st2.wingOpen || 0) - dt); A.scriptPose = PS.win(A.t);
      if (t > 4.3 && t < 4.9 && Math.random() < 0.5) FX.blood(cx, top - 6, 4, 0, 1.4);
    };
  };

  // the local angle that points John Henry's hammer (held in his front hand) at a world point
  const aimClub = (A, pt) => { const w = J(A, 'handF'); return Math.atan2(pt[1] - w[1], (pt[0] - w[0]) * A.face); };

  // ---------- JOHN HENRY: Blasting Charge (redone, step by step) ----------
  // 1 DRILL: he sets a steel drill against the foe and drives it in with hammer blows, like a blast hole in a tunnel face.
  // 2 LOAD: he pulls the drill and slides a dynamite stick into the hole. 3 LIGHT: a sputtering fuse. 4 he walks away. 5 BOOM.
  S.henry_blast = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR; let drill = 0, stick = false, fuse = 1, lit = false;
    const say2 = (t, str) => s.at(t, () => api.bubble(str, A.x, F - 175, { size: 12, fill: 'gold', life: 1.0 }));
    prop({ layer: 'front', draw(g) {
      if (V.hidden) return; const c = J(V, 'belly');
      if (drill > 0) {
        // the steel drill bit, its point in the foe, its end toward John Henry; it goes in a little with every blow
        const into = Math.min(10, drill * 3), x0 = c[0] - A.face * (24 - into), x1 = c[0] + A.face * into * 0.4;
        R.line(g, x0, c[1], x1, c[1], '#a8acb4', 2.6); R.line(g, x0, c[1] - 0.8, x1, c[1] - 0.8, 'rgba(255,255,255,0.5)', 0.6); g.fillStyle = '#6a6e76'; g.fillRect(x0 - A.face * 3 - 1.5, c[1] - 3, 3, 6);
      }
      if (stick) { g.save(); g.translate(c[0] - A.face * 2, c[1]); g.rotate(-A.face * 0.2);
        g.fillStyle = '#b81c1c'; g.fillRect(-A.face * 12, -2.6, 12 * A.face, 5.2); g.fillStyle = '#e8d8b0'; g.fillRect(-A.face * 9, -2.6, 2 * A.face, 5.2);
        if (fuse > 0) { const fx = -A.face * (12 + 14 * fuse), fy = -6 * fuse; R.line(g, -A.face * 12, 0, fx, fy, '#c8b070', 0.9); if (lit) { g.fillStyle = Math.random() < 0.5 ? '#ffe080' : '#ff8020'; g.beginPath(); g.arc(fx, fy, 2.4, 0, PI * 2); g.fill(); } }
        g.restore(); }
    } });
    say2(1.0, 'DRILL.');
    for (let i = 0; i < 4; i++) s.at(1.5 + i * 0.45, () => { drill = i + 1; const c = J(V, 'belly'); api.sfx('clang'); FX.spark(c[0] - A.face * 22, c[1], '#fff0a0', 10); FX.blood(c[0], c[1], 10, A.face, 0.8); api.shake(4); });
    say2(3.4, 'LOAD.'); s.at(3.4, () => { drill = 0; api.sfx('squish'); }); s.at(3.8, () => { stick = true; api.sfx('thud'); });
    say2(4.3, 'LIGHT.'); s.at(4.4, () => { lit = true; api.sfx('fire'); });
    s.at(4.9, () => { A.face = -A.face; api.bubble('FIRE IN THE HOLE!', A.x, F - 175, { size: 12, fill: 'gold', life: 1.4 }); });
    s.at(6.8, () => { A.face = -A.face; const c = J(V, 'belly'); FX.fire(c[0], c[1], 24, 2); FX.puff(c[0], c[1] - 10, 'rgba(70,64,60,0.85)', 20, 8); api.sfx('boom'); api.shake(12); burst(V, api, 1.6, 36); V.hidden = true; });
    s.at(8.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 52 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      V.scriptPose = PS.dizzy(V.t * 0.3);
      if (t < 3.4) {
        // back hand holds the drill level, the hammer comes down on its end
        const ph = t < 1.5 ? 0 : ((t - 1.5) % 0.45) / 0.45, up = ph > 0.5 || t < 1.5, end = [J(V, 'belly')[0] - A.face * 26, J(V, 'belly')[1]];
        A.st2.clubA = up ? -2.2 : aimClub(A, end); A.scriptPose = P({ hy: 8, lean: 0.25, head: 0.2, aF: up ? [2.8, 0.3] : [1.6, 0.3], aB: [1.55, 0.25], fF: [16, 0], fB: [-16, 0] });
        return;
      }
      A.st2.clubA = null;
      if (t < 4.9) { A.scriptPose = P({ hy: 10, lean: 0.4, head: 0.25, aF: [0.6, 0.4], aB: [1.5, 0.3], fF: [16, 0], fB: [-16, 0] }); return; }
      if (t < 6.8) { fuse = Math.max(0, 1 - (t - 4.4) / 2.4); A.x += A.face * 60 * dt; A.wph = (A.wph || 0) + dt * 9; A.scriptPose = PS.walk(A.wph); return; }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- JOHN HENRY: Hammer Ring (redone) ----------
  // Rings the foe like a bell, every blow landing square on the head, each one louder, until they shatter.
  S.henry_ring = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, rings = []; A.ro.top = true;
    prop({ layer: 'front', draw(g) {
      for (const r of rings) { const u = s.t - r.t; if (u > 0.8) continue; g.strokeStyle = `rgba(255,240,180,${0.8 * (1 - u / 0.8)})`; g.lineWidth = 2; g.beginPath(); g.arc(r.x, r.y, 10 + u * 120 * r.p, 0, PI * 2); g.stroke(); }
    } });
    const hit = (i) => s.at(1.2 + i * 0.7 + 0.32, () => {
      const h = J(V, 'head'); rings.push({ x: h[0], y: h[1], t: s.t, p: 1 + i * 0.4 }); api.sfx('gong'); api.sfx('clang'); api.shake(4 + i * 2);
      FX.blood(h[0], h[1], 10 + i * 10, A.face, 0.8 + i * 0.2); api.bubble(['DONG', 'DONG!', 'DONG!!', 'DONNNG!!!'][i], h[0], h[1] - 30, { size: 11 + i * 3, fill: 'gold', life: 0.6 });
    });
    for (let i = 0; i < 4; i++) hit(i);
    s.at(3.9, () => zoomIn(api, V, 1.3));
    s.at(4.4, () => { api.zoom(1); burst(V, api, 1.5, 34); api.sfx('shatter'); V.hidden = true; });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 46 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 4.4) {
        // raise, then bring it down so the hammer head meets the foe's head on the beat
        const ph = ((t - 1.2) % 0.7) / 0.7, down = t >= 1.2 && ph > 0.35 && ph < 0.75, hd = J(V, 'head');
        A.scriptPose = P({ hy: 6, lean: down ? 0.35 : 0.05, head: 0.1, aF: down ? [2.0, 0.1] : [2.9, 0.2], aB: down ? [1.8, 0.2] : [2.7, 0.3], fF: [16, 0], fB: [-16, 0] });
        A.st2.clubA = down ? aimClub(A, hd) : -2.3;
        V.scriptPose = PS.dizzy(V.t); V.ro.dx = t > 1.5 ? Math.sin(t * 60) * (1 + (t - 1.2)) : 0; return;
      }
      A.st2.clubA = null; A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- JOHNNY APPLESEED: Orchard (redone) ----------
  // Plants a seed in the foe, and a full apple tree bursts up out of them: a gnarled trunk, spreading limbs, a leafy crown,
  // hung with big skull-apples.
  S.apple_orchard = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let grow = 0, tx = V.x;
    const limbs = [[-0.9, 60], [-0.45, 66], [0, 52], [0.45, 64], [0.9, 58], [-1.3, 40], [1.3, 42]];
    prop({ layer: 'front', draw(g) {
      if (grow <= 0) return; const u = Math.min(1, grow), h = 160 * u, top = F - h, cr = Math.min(1, Math.max(0, (grow - 0.5) / 0.5));
      // the trunk, thick and twisted, with roots clawing the ground and the foe's blood running down it
      g.fillStyle = '#3a2414'; g.beginPath(); g.moveTo(tx - 16, F); g.quadraticCurveTo(tx - 8, F - h * 0.4, tx - 7, top + 40 * u); g.lineTo(tx + 7, top + 40 * u); g.quadraticCurveTo(tx + 10, F - h * 0.4, tx + 18, F); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(20,10,6,0.6)'; g.lineWidth = 1; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(tx - 6 + i * 3, F); g.quadraticCurveTo(tx - 4 + i * 2, F - h * 0.5, tx - 3 + i * 1.5, top + 44 * u); g.stroke(); }
      for (const sd of [-1, 1]) { g.strokeStyle = '#3a2414'; g.lineWidth = 4; g.beginPath(); g.moveTo(tx + sd * 10, F - 4); g.quadraticCurveTo(tx + sd * 24, F - 2, tx + sd * 34, F + 2); g.stroke(); }
      g.fillStyle = 'rgba(130,10,14,0.7)'; g.fillRect(tx - 3, top + 50 * u, 3, h * 0.6);
      if (cr <= 0) return;
      // limbs
      for (const [a, L] of limbs) { g.strokeStyle = '#3a2414'; g.lineWidth = 5; g.beginPath(); g.moveTo(tx, top + 44); g.quadraticCurveTo(tx + Math.sin(a) * L * 0.5 * cr, top + 30 - L * 0.3 * cr, tx + Math.sin(a) * L * cr, top + 40 - Math.cos(a) * L * 0.6 * cr); g.stroke(); }
      // the crown: overlapping clumps of leaves, darker underneath
      R.srand(808); const rr2 = (a, b) => a + R.rr() * (b - a); for (let i = 0; i < 34; i++) { const a = rr2(-PI, 0), r = rr2(10, 64) * cr, x = tx + Math.cos(a) * r * 1.35, y = top + 30 + Math.sin(a) * r * 0.7; g.fillStyle = i % 3 ? '#2e5e22' : '#1f4a18'; g.beginPath(); g.arc(x, y, rr2(11, 18) * cr, 0, PI * 2); g.fill(); }
      R.srand(809); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(150,200,100,0.4)'; g.beginPath(); g.arc(tx + rr2(-70, 70) * cr, top + rr2(-10, 30), rr2(3, 6), 0, PI * 2); g.fill(); }
      // the skull-apples, big enough to read: a stem, a leaf, a red blush and a grin
      if (cr > 0.7) for (const [dx, dy] of [[-52, 40], [-24, 52], [8, 44], [36, 54], [60, 36], [-40, 12], [22, 14], [-8, 24]]) {
        const x = tx + dx, y = top + dy; R.line(g, x, y - 13, x + 1, y - 8, '#3a2414', 1.4); R.poly(g, [[x + 1, y - 12], [x + 8, y - 15], [x + 4, y - 10]], '#3a6a2a');
        R.skull(g, x, y, 7.5, 0, V.def.skull); g.fillStyle = 'rgba(190,20,24,0.45)'; g.beginPath(); g.ellipse(x, y + 1, 7, 6, 0, 0, PI * 2); g.fill(); }
    } });
    s.at(1.0, () => { api.sfx('squish'); FX.blood(V.x, F - 70, 10, 0, 0.6); say(api, A, 'PLANTED.', 'gold', 11, 1.0); });
    s.at(2.0, () => { grow = 0.01; api.sfx('creak'); api.sfx('crunch'); burst(V, api, 1.0, 24, false); V.hidden = true; });
    s.at(4.6, () => { say(api, A, 'BEAR FRUIT.', 'gold'); api.sfx('ding'); });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 30 * A.d.k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.0) { A.x += (V.x - A.face * 30 * A.d.k - A.x) * 0.1; A.scriptPose = P({ hy: 8, lean: 0.3, head: 0.2, aF: [1.4, 0.3], aB: [0.5, 0.5], fF: [14, 0], fB: [-14, 0] }); V.scriptPose = PS.dizzy(V.t); return; }
      // he steps back as it grows
      if (t < 2.8) { A.x -= A.face * 70 * dt; A.wph = (A.wph || 0) + dt * 8; A.scriptPose = PS.walk(A.wph); } else A.scriptPose = PS.win(A.t);
      grow += dt * 0.8;
    };
  };

  // ---------- JOHNNY APPLESEED: Cider Press (redone) ----------
  // A big screw press drops over the foe; he cranks it, and the plate comes all the way down, pressing the foe flat from the
  // top down while juice and gore pour out of the spout into his cup.
  S.apple_cider = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, px = V.x, vh = 150; let press = 0, down = 0;
    prop({ layer: 'front', draw(g) {
      if (press <= 0) return; const a = Math.min(1, press), plate = F - vh - 18 + down * (vh + 4);
      g.globalAlpha = a;
      // the frame: two heavy uprights, a crossbeam, the screw, the plate, the tub
      g.fillStyle = '#4a2e18'; g.fillRect(px - 56, F - vh - 50, 12, vh + 50); g.fillRect(px + 44, F - vh - 50, 12, vh + 50); g.fillRect(px - 60, F - vh - 58, 120, 14);
      R.line(g, px, F - vh - 58, px, plate, '#7a7a80', 5); for (let y = F - vh - 54; y < plate; y += 5) R.line(g, px - 3, y, px + 3, y + 2.5, '#5a5a60', 1);
      g.fillStyle = '#5a3a20'; g.fillRect(px - 42, plate - 12, 84, 12); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(px - 42, plate - 3, 84, 3);
      const ang = s.t * 4; R.line(g, px - Math.cos(ang) * 34, F - vh - 64 + Math.sin(ang) * 6, px + Math.cos(ang) * 34, F - vh - 64 - Math.sin(ang) * 6, '#3a2414', 4);
      g.fillStyle = '#3a2414'; g.fillRect(px - 48, F - 10, 96, 10); g.fillStyle = '#2a1a0e'; g.fillRect(px + 44, F - 8, 18, 4);
      g.globalAlpha = 1;
      // juice and gore pouring from the spout
      if (down > 0.35) { g.fillStyle = 'rgba(150,20,24,0.9)'; g.fillRect(px + 58, F - 6, 3, 6); g.beginPath(); g.ellipse(px + 66, F, 14 * down, 3, 0, 0, PI * 2); g.fill(); }
    } });
    s.at(0.6, () => { press = 0.01; api.sfx('thud'); });
    for (let i = 0; i < 9; i++) s.at(1.6 + i * 0.3, () => { api.sfx(i < 4 ? 'creak' : i % 2 ? 'crunch' : 'squish'); if (i > 2) { FX.blood(px - 40, F - 10, 16, -1, 1.2); FX.blood(px + 40, F - 10, 16, 1, 1.2); } if (i > 5) FX.gib(i % 2 ? 'bone' : 'chunk', px, F - 8, rnd(-300, 300), rnd(-260, -120), { trail: true }); });
    s.at(4.4, () => { api.sfx('splat'); api.shake(10); FX.blood(px, F - 4, 140, 0, 1.6, 1.2); });
    s.at(5.0, () => { say(api, A, 'FRESH PRESSED.', 'gold'); api.sfx('gulp'); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (press > 0) press += dt * 2;
      if (t < 1.4) { walkTo(A, px - A.face * 80, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      // the foe squashes under the plate from the top down: the press keeps pace with the body all the way to the floor
      down = Math.min(1, (t - 1.4) / 3.0);
      const plate = F - vh - 18 + down * (vh + 4), room = Math.max(4, F - plate), h0 = V.d ? (V.d.thigh + V.d.shin + V.d.torso + V.d.neck) * 1.25 + 20 : 120;
      V.ro.flat = Math.min(1, room / h0); V.ro.sx = 1 + (1 - V.ro.flat) * 0.6; V.scriptPose = PS.dizzy(V.t * 0.3);
      A.scriptPose = t > 4.8 ? P({ hy: 6, lean: -0.1, head: -0.3, aF: [2.6, 2.2], aB: [0.5, 0.5], fF: [12, 0], fB: [-12, 0] }) : P({ hy: 6, lean: 0.2, head: 0, aF: [2.0 + Math.sin(t * 4) * 0.6, 0.4], aB: [1.8 + Math.sin(t * 4) * 0.6, 0.5], fF: [14, 0], fB: [-14, 0] });
    };
  };

  // ---------- POPE LICK MONSTER: Goats Eat Anything (redone) ----------
  // The foe stands there dazed while the goat monster strips the skin off them a mouthful at a time, chewing each one,
  // working from the head down to the legs, until a bare skeleton is left standing.
  S.pope_eat = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, c = V.def.col || {}, cols = [c.head || c.neck || '#c89a78', c.torso || '#8a6a4a', c.armU || c.torso || '#8a6a4a', c.legU || '#6a5a4a'];
    A.ro.top = true;
    const bites = [['head', 0.55, 0], ['neck', 0.5, 0], ['chest', 0.45, 1], ['armF', 0.4, 2], ['chest', 0.4, 1], ['belly', 0.35, 1], ['hip', 0.25, 3], ['kneeF', -0.1, 3], ['kneeB', -0.15, 3]];
    let cur = 0;
    bites.forEach(([j, head, ci], i) => s.at(1.1 + i * 0.5, () => {
      cur = i; let p; try { p = J(V, j); } catch (e) { p = null; } if (!p || isNaN(p[0])) p = J(V, 'chest');
      api.sfx(i % 2 ? 'gnaw' : 'chomp'); FX.blood(p[0], p[1], 12, A.face, 0.8);
      const h = J(A, 'head'); FX.gib('chunk', p[0], p[1], (h[0] - p[0]) * 2.2, -160, { draw: skinStrip(cols[ci]), s: 1.2 });
      if (i === 3) V.ro.gore = true;
    }));
    s.at(5.8, () => { V.ro.skeleton = true; api.sfx('crunch'); api.shake(5); FX.blood(V.x, F - 40, 30, 0, 0.6); });
    s.at(6.4, () => { api.sfx('bleat'); say(api, A, 'BAAAAAH.', 'blood'); });
    s.at(8.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (walkNear(s, A, V, api, 50, 1.0, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      // it works down the body: head bent to each spot, tearing back with every mouthful, jaws chewing
      const b = bites[Math.min(cur, bites.length - 1)], ph = ((t - 1.1) % 0.5) / 0.5, tear = ph < 0.3 ? 0 : Math.min(1, (ph - 0.3) * 3);
      if (t < 5.8) A.scriptPose = P({ hy: 4 + Math.max(0, 0.3 - b[1]) * 60, lean: 0.55 + Math.max(0, 0.3 - b[1]) * 1.4 - tear * 0.3, head: 0.3 + (0.5 - b[1]) * 0.8, jaw: tear > 0 ? Math.abs(Math.sin(t * 16)) : 0.9, aF: [1.5, 0.7], aB: [1.3, 0.8], fF: [14, 0], fB: [-18, 0] });
      else A.scriptPose = P({ hy: 2, lean: -0.25, head: -0.6, jaw: t > 6.4 && t < 7.4 ? 1 : 0.4, aF: [0.6, 0.6], aB: [0.6, 0.6], fF: [12, 0], fB: [-12, 0] });
      // the foe never moves: dazed, swaying, still standing at the end
      V.scriptPose = t < 5.8 ? PS.dizzy(V.t * 0.4) : PS.stance(0); V.ro.dx = t < 5.8 ? rnd(-0.6, 0.6) : 0;
    };
  };

  // ---------- SKUNK APE: Fumigated (redone) ----------
  // One huge blast of stench rolls over the foe, the swamp gas in it catches fire, and the skin sags, drips and sloughs
  // off in the heat until the bones show and the skeleton drops.
  S.skunk_fumigated = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, c = V.def.col || {}, skin = c.head || c.neck || '#c89a78'; let burn = 0;
    const drip = col => (g, o) => { g.fillStyle = col; g.beginPath(); g.moveTo(-2.4, -4); g.quadraticCurveTo(-3, 2, 0, 5); g.quadraticCurveTo(3, 2, 2.4, -4); g.closePath(); g.fill(); g.fillStyle = 'rgba(140,10,10,0.6)'; g.fillRect(-1, 2, 2, 3); };
    prop({ layer: 'front', draw(g) {
      if (burn <= 0) return; const b = Math.min(1, burn), x = V.x;
      for (let i = 0; i < 12; i++) { const h = (40 + Math.sin(s.t * 16 + i * 1.7) * 14) * b, px = x - 34 + i * 6.2, base = F - (i % 3) * 22;
        for (const [w, c] of [[9, 'rgba(220,60,10,0.55)'], [6, 'rgba(255,140,30,0.7)'], [3, 'rgba(255,230,140,0.8)']]) { g.fillStyle = c; g.beginPath(); g.moveTo(px - w, base); g.bezierCurveTo(px - w, base - h * 0.5, px - w * 0.2, base - h * 0.7, px + Math.sin(s.t * 11 + i) * 3, base - h * (w / 9)); g.bezierCurveTo(px + w * 0.2, base - h * 0.7, px + w, base - h * 0.5, px + w, base); g.fill(); } }
    } });
    s.at(0.8, () => { A.face = -A.face; api.sfx('fart'); });
    for (let i = 0; i < 12; i++) s.at(1.0 + i * 0.1, () => FX.puff(lerp(A.x, V.x, i / 12), F - 60 - rnd(0, 40), 'rgba(110,150,50,0.55)', 3, 8));
    s.at(1.9, () => { burn = 0.01; api.sfx('flame', 2.6); api.flash(); api.shake(6); A.face = -A.face; FX.fire(V.x, F - 60, 30, 2); });
    s.at(2.2, () => { api.sfx('scream'); zoomIn(api, V, 1.2); });
    for (let i = 0; i < 16; i++) s.at(2.4 + i * 0.1, () => { const p = J(V, ['head', 'chest', 'armF', 'belly', 'hip'][i % 5]); FX.gib('chunk', p[0] + rnd(-6, 6), p[1], rnd(-30, 30), rnd(-40, 20), { draw: drip(i % 3 ? skin : '#b04040'), s: 1.3 }); if (i % 4 === 0) api.sfx('squish'); });
    s.at(3.0, () => { V.ro.gore = true; });
    s.at(4.2, () => { V.ro.skeleton = true; api.sfx('splat'); FX.blood(V.x, F - 10, 60, 0, 0.5); api.shake(6); });
    s.at(4.8, () => { api.zoom(1); V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('crunch'); say(api, A, '*SNIFF*', 'white'); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (walkNear(s, A, V, api, 70, 0.8, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (burn > 0) burn = t < 5.6 ? Math.min(1, burn + dt * 2) : Math.max(0, burn - dt);
      A.scriptPose = t > 0.8 && t < 1.9 ? P({ hy: 10, lean: 0.5, head: -0.3, aF: [0.4, 0.4], aB: [0.4, 0.4], fF: [14, 0], fB: [-14, 0] }) : PS.stance(A.t);
      // the body sags as the skin melts
      if (t < 4.8) { V.scriptPose = PS.dizzy(V.t); V.ro.flat = t > 2.4 ? 1 - Math.min(0.12, (t - 2.4) * 0.06) : undefined; }
      else V.ro.flat = undefined;
    };
  };

  // ---------- SKUNK APE: Apple in the Mouth (redone) ----------
  // A swamp cookout: a log fire, a spit on two forked posts, the foe trussed on it with an apple in the mouth, turned
  // by the crank while the skin browns, then blackens.
  S.skunk_apple = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, fx = V.x; let fire = 0, spit = false, brown = 0, turn = 0;
    prop({ layer: 'front', draw(g) {
      if (fire > 0) {
        // crossed logs, embers, and tall layered flames
        for (const [a, c] of [[0.25, '#4a2c18'], [-0.25, '#3a2214'], [0.05, '#5a3820']]) { g.save(); g.translate(fx, F - 4); g.rotate(a); g.fillStyle = c; g.fillRect(-36, -4, 72, 8); g.fillStyle = '#c87a40'; g.beginPath(); g.ellipse(36, 0, 2.5, 4, 0, 0, PI * 2); g.fill(); g.restore(); }
        g.fillStyle = 'rgba(255,90,20,0.6)'; g.beginPath(); g.ellipse(fx, F - 2, 40, 5, 0, 0, PI * 2); g.fill();
        for (let i = 0; i < 9; i++) { const h = (34 + Math.sin(s.t * 14 + i * 1.3) * 10) * fire, px = fx - 30 + i * 7.5;
          for (const [w, c] of [[7, 'rgba(220,60,10,0.75)'], [4.6, 'rgba(255,150,30,0.85)'], [2.2, 'rgba(255,240,150,0.9)']]) { g.fillStyle = c; g.beginPath(); g.moveTo(px - w, F - 6); g.quadraticCurveTo(px - w * 0.4, F - 6 - h * 0.6, px + Math.sin(s.t * 9 + i) * 2, F - 6 - h * (w / 7)); g.quadraticCurveTo(px + w * 0.4, F - 6 - h * 0.6, px + w, F - 6); g.fill(); } }
      }
      if (spit) {
        const RY = F - (F - J(V, 'hip')[1]);   // the spit runs right through the body, at its middle
        // forked posts, the iron spit, the crank
        for (const sd of [-1, 1]) { const x = fx + sd * 62; R.line(g, x, F, x, RY + 2, '#4a3020', 4); R.line(g, x, RY + 4, x - 8, RY - 8, '#4a3020', 3); R.line(g, x, RY + 4, x + 8, RY - 8, '#4a3020', 3); }
        R.line(g, fx - 74, RY, fx + 74, RY, '#6a6a72', 2.6);
        const cx = fx - A.face * 74, a = turn * 3; R.line(g, cx, RY, cx + Math.cos(a) * 10, RY + Math.sin(a) * 10, '#6a6a72', 2.2);
        // browning: a glaze over the body that deepens
        if (brown > 0) { g.fillStyle = `rgba(140,70,20,${Math.min(0.55, brown * 0.55)})`; g.beginPath(); g.ellipse(fx, RY, 52, 12, 0, 0, PI * 2); g.fill(); }
        // the ropes trussing wrists and ankles to the spit
        for (const dx of [-40, 40]) { g.strokeStyle = '#d8c090'; g.lineWidth = 1.6; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(fx + dx + k * 3, RY, 3, 7, 0, 0, PI * 2); g.stroke(); } }
        // the apple in the mouth
        const h = J(V, 'head'); g.fillStyle = '#b8241a'; g.beginPath(); g.arc(h[0] + V.face * 9, h[1] + 4, 5, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(h[0] + V.face * 7.5, h[1] + 2.5, 1.6, 0, PI * 2); g.fill();
        R.line(g, h[0] + V.face * 9, h[1] - 1, h[0] + V.face * 10, h[1] - 4, '#3a2414', 1); R.poly(g, [[h[0] + V.face * 10, h[1] - 3], [h[0] + V.face * 15, h[1] - 5], [h[0] + V.face * 12, h[1] - 2]], '#3a6a2a');
        // drips into the fire
        if (Math.random() < 0.3) FX.blood(fx + rnd(-30, 30), F - 54, 1, 0, 0.1);
      }
    } });
    s.at(1.0, () => { api.sfx('squish'); api.bubble('*CHOMP*', V.x, F - 170, { fill: 'white', size: 11 }); });
    s.at(1.6, () => { fire = 0.01; api.sfx('flame', 1.2); });
    s.at(2.2, () => { spit = true; V.scriptPose = P({ rot: -PI / 2, hy: 0, aF: [3.1, 0], aB: [3.1, 0], lF: [0.1, 0], lB: [-0.1, 0], head: 0 }); V.snapPose = true; api.sfx('thud'); });
    s.at(2.6, () => api.sfx('sizzle', 2));
    s.at(4.8, () => { V.ro.char = true; api.sfx('fire'); });
    s.at(5.6, () => say(api, A, 'SUPPER.', 'gold'));
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      fire = fire > 0 ? Math.min(1, fire + dt) : 0;
      if (walkNear(s, A, V, api, 30, 0.9)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.2) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); return; }
      turn += dt; brown = Math.min(1, (t - 2.4) / 2.4);
      // turning on the spit: the body rolls over every so often
      V.x = fx; V.y = F - 40; V.ro.noShadow = true; V.ro.dx = 0; V.ro.dy = Math.sin(t * 3) * 1.5; if (Math.floor(turn / 0.9) % 2) V.face = A.face; else V.face = -A.face;
      A.x = fx - A.face * 86; A.scriptPose = P({ hy: 8, lean: 0.2, head: 0.1, aF: [1.5 + Math.sin(turn * 3) * 0.5, 0.6], aB: [1.3, 0.9], fF: [14, 0], fB: [-14, 0] });
      if (Math.random() < 0.3) FX.puff(fx + rnd(-30, 30), F - 70, 'rgba(70,64,60,0.6)', 1, 4);
    };
  };

  // ---------- LIZARD MAN: Roadkill (redone) ----------
  // A real throw: he grabs the foe, swings them up over his head and heaves them out into the road. Headlights. A full-size
  // late-1980s sedan comes through at speed, hits the foe and never stops.
  function sedan(g, x, y, dir, t, L) {
    // L: length in pixels; drawn facing dir (+1 right)
    const k = L / 360, wh = t * 30;
    g.save(); g.translate(x, y); g.scale(dir * k, k);
    // headlight beams ahead of the car
    const bg = g.createLinearGradient(170, -40, 520, -20); bg.addColorStop(0, 'rgba(255,250,220,0.45)'); bg.addColorStop(1, 'rgba(255,250,220,0)');
    g.fillStyle = bg; g.beginPath(); g.moveTo(176, -46); g.lineTo(560, -110); g.lineTo(560, 30); g.lineTo(176, -30); g.fill();
    // the body: long boxy three-box sedan, maroon, with a chrome strip
    g.fillStyle = '#5a1a22'; g.beginPath(); g.moveTo(-178, -30); g.lineTo(-176, -64); g.lineTo(-96, -66); g.lineTo(-64, -104); g.lineTo(52, -104); g.lineTo(92, -68); g.lineTo(174, -62); g.lineTo(180, -30); g.lineTo(176, -18); g.lineTo(-176, -18); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(-170, -64, 340, 4);
    // windows: windshield, side glass, the B pillar
    g.fillStyle = '#1a2230'; g.beginPath(); g.moveTo(-88, -68); g.lineTo(-60, -98); g.lineTo(-8, -98); g.lineTo(-8, -68); g.fill(); g.beginPath(); g.moveTo(0, -68); g.lineTo(0, -98); g.lineTo(48, -98); g.lineTo(80, -68); g.fill();
    g.fillStyle = 'rgba(160,190,220,0.25)'; g.beginPath(); g.moveTo(-56, -94); g.lineTo(-40, -94); g.lineTo(-62, -72); g.lineTo(-76, -72); g.fill();
    // door seams, handles, the chrome side molding
    g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-8, -66); g.lineTo(-10, -22); g.moveTo(84, -66); g.lineTo(86, -22); g.moveTo(-92, -66); g.lineTo(-94, -22); g.stroke();
    g.fillStyle = '#c8ccd4'; g.fillRect(-170, -42, 344, 3); g.fillRect(6, -56, 10, 2.4); g.fillRect(-80, -56, 10, 2.4);
    // bumpers, grille, square headlights, taillights
    g.fillStyle = '#c8ccd4'; g.fillRect(170, -36, 14, 16); g.fillRect(-184, -36, 12, 16);
    g.fillStyle = '#2a2a30'; g.fillRect(172, -60, 8, 22); for (let i = 0; i < 4; i++) { g.fillStyle = '#8a8e96'; g.fillRect(173, -58 + i * 5, 6, 2); }
    g.fillStyle = '#fffbe0'; g.fillRect(170, -60, 10, 8); g.fillStyle = 'rgba(255,250,210,0.6)'; g.beginPath(); g.arc(178, -56, 12, 0, PI * 2); g.fill();
    g.fillStyle = '#d0201a'; g.fillRect(-180, -60, 6, 14);
    // wheels with turning hubcaps, wheel wells
    for (const wx of [-112, 116]) { g.fillStyle = '#0a0a0c'; g.beginPath(); g.arc(wx, -18, 26, PI, 0); g.fill(); g.beginPath(); g.arc(wx, -14, 22, 0, PI * 2); g.fill();
      g.fillStyle = '#9a9ea6'; g.beginPath(); g.arc(wx, -14, 11, 0, PI * 2); g.fill(); g.strokeStyle = '#5a5e66'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const a = wh + i * 1.256; g.beginPath(); g.moveTo(wx, -14); g.lineTo(wx + Math.cos(a) * 10, -14 + Math.sin(a) * 10); g.stroke(); } }
    g.restore();
  }
  S.lizard_roadkill = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, dir = A.face; let cx = null, roadX = null, hit = false;
    prop({ layer: 'front', draw(g) { if (cx != null) sedan(g, cx, F + 4, dir, s.t, 360); } });
    s.at(1.0, () => api.sfx('punch'));
    s.at(1.9, () => { api.sfx('whoosh'); });
    s.at(2.5, () => { api.sfx('thud'); FX.dust(V.x, F, 12); });
    s.at(2.6, () => { cx = A.x - dir * 700; api.sfx('horn'); api.sfx('diesel', 1.4); });
    s.at(4.8, () => say(api, A, 'NEVER STOPPED.', 'white'));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (walkNear(s, A, V, api, 30, 0.9, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 1.4) {
        // grab and lift the foe up over his head
        const u = Math.min(1, (t - 0.9) / 0.5); A.scriptPose = P({ hy: 6, lean: 0.1, head: -0.1, jaw: 0.5, aF: [1.6 + u * 1.3, 0.4], aB: [1.5 + u * 1.3, 0.5], fF: [14, 0], fB: [-14, 0] });
        const h = J(A, 'handF'); V.x = lerp(V.x, A.x + dir * 6, u * 0.4); V.y = lerp(F, h[1] + 40, u); V.scriptPose = P({ rot: -dir * PI / 2 * u, hy: 0, aF: [0.5, 0.4], aB: [0.6, 0.4], lF: [0.2, 0], lB: [-0.1, 0], head: 0 }); V.ro.noShadow = true; return;
      }
      if (t < 1.9) { A.scriptPose = P({ hy: 4, lean: -0.35, head: -0.3, jaw: 1, aF: [3.4, 0.3], aB: [3.3, 0.4], fF: [16, 0], fB: [-18, 0] }); V.x = A.x - dir * 4; V.y = F - 150 + Math.sin(t * 20) * 3; return; }   // wind up behind his head
      if (t < 2.5) { const u = (t - 1.9) / 0.6; A.scriptPose = P({ hy: 10, lean: 0.6, head: 0.2, jaw: 1, aF: [1.2, 0.2], aB: [1.1, 0.3], fF: [22, 0], fB: [-16, 0] });   // the heave
        roadX = roadX == null ? A.x + dir * 230 : roadX; V.x = lerp(A.x, roadX, u); V.y = F - 150 * (1 - u) - Math.sin(u * PI) * 60; V.scriptPose = PS.air(t * 9); return; }
      if (!hit) { V.x = roadX; V.y = F; V.scriptPose = PS.down(V); }
      A.scriptPose = PS.stance(A.t);
      if (cx != null) { cx += dir * 900 * dt;
        if (!hit && Math.abs(cx + dir * 170 - V.x) < 30) { hit = true; api.sfx('crunch'); api.sfx('big'); api.shake(16); api.flash(); burst(V, api, 1.8, 40); V.hidden = true; FX.blood(V.x, F - 20, 120, dir, 2); for (let i = 0; i < 8; i++) FX.gib('chunk', V.x, F - 20, dir * rnd(300, 700), rnd(-500, -150), { draw: g => { g.fillStyle = '#c8ccd4'; g.fillRect(-4, -1, 8, 2); }, trail: false }); }
        if (!hit && cx < A.x + 260 && cx > A.x - 260) {} }
    };
  };

  // ---------- MOTHMAN: Prophecy (redone as TOMORROW'S HEADLINE) ----------
  // His red eyes flare and a newspaper spins onto the screen: tomorrow's front page, the foe crushed under a falling water
  // tower. Back in the fight he points up; the water tower behind the foe creaks, tips and comes down, exactly as printed.
  S.mothman_prophecy = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, SERIF = 'Georgia, "Times New Roman", serif', tx = V.x + A.face * 175; let tip = 0, show = false, crushed = false;
    const tower = (g, x, base, ang, sc) => {
      g.save(); g.translate(x, base); g.rotate(ang); g.scale(sc, sc);
      g.strokeStyle = '#2a2c30'; g.lineWidth = 4; for (const dx of [-30, -10, 10, 30]) { g.beginPath(); g.moveTo(dx, 0); g.lineTo(dx * 0.6, -150); g.stroke(); }
      g.lineWidth = 1.6; for (let y = -30; y > -150; y -= 40) { g.beginPath(); g.moveTo(-30 + (-y / 150) * 12, y); g.lineTo(30 - (-y / 150) * 12, y - 40); g.moveTo(30 - (-y / 150) * 12, y); g.lineTo(-30 + (-y / 150) * 12, y - 40); g.stroke(); }
      g.fillStyle = '#7a7e86'; g.beginPath(); g.ellipse(0, -150, 34, 8, 0, 0, PI * 2); g.fill(); g.fillRect(-34, -200, 68, 50); g.fillStyle = '#5a5e66'; g.beginPath(); g.moveTo(-36, -200); g.lineTo(0, -232); g.lineTo(36, -200); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(-30, -196, 10, 42); g.fillStyle = '#2a2c30'; g.font = `bold 11px ${SERIF}`; g.textAlign = 'center'; g.fillText('POINT PLEASANT', 0, -172);
      g.restore();
    };
    prop({ layer: 'back', draw(g) { if (show && !crushed) tower(g, tx, F, -A.face * tip * PI / 2, 1); } });
    prop({ layer: 'front', draw(g) { if (crushed) tower(g, tx, F, -A.face * PI / 2, 1); } });
    s.at(0.6, () => { api.sfx('hiss'); api.flash(); });
    s.at(1.0, () => {
      api.sfx('whoosh');
      api.scene((g, W, H) => {
        const u = Math.min(1, (s.t - 1.0) / 0.7), spin = (1 - u) * PI * 4, sc = 0.2 + u * 0.8;
        g.fillStyle = '#05030a'; g.fillRect(0, 0, W, H);
        for (const dx of [-24, 24]) { g.fillStyle = 'rgba(255,30,20,0.85)'; g.beginPath(); g.ellipse(W / 2 + dx * 6, 40, 30, 10, 0, 0, PI * 2); g.fill(); }
        g.save(); g.translate(W / 2, H / 2 + 14); g.rotate(spin); g.scale(sc, sc);
        const pw = Math.min(W * 0.62, 420), ph = H * 0.78;
        g.fillStyle = '#ece4d0'; g.fillRect(-pw / 2, -ph / 2, pw, ph); g.strokeStyle = '#2a2420'; g.lineWidth = 1;
        g.fillStyle = '#1a1612'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.font = `bold 22px ${SERIF}`; g.fillText("TOMORROW'S NEWS", 0, -ph / 2 + 24);
        g.font = `9px ${SERIF}`; g.fillText('POINT PLEASANT, W. VA.          TOMORROW          ONE PENNY', 0, -ph / 2 + 42);
        g.fillRect(-pw / 2 + 10, -ph / 2 + 50, pw - 20, 2);
        g.font = `bold 20px Anton, Impact, sans-serif`; g.fillText('CRUSHED BY WATER TOWER', 0, -ph / 2 + 70);
        g.font = `italic 10px ${SERIF}`; g.fillText('Witnesses report tall winged figure with red eyes nearby', 0, -ph / 2 + 88);
        // the picture: the falling tower and the foe under it, inked
        const px = -pw / 2 + 20, py = -ph / 2 + 100, pW = pw * 0.5, pH = ph - 120;
        g.fillStyle = '#d8d0bc'; g.fillRect(px, py, pW, pH); g.strokeRect(px, py, pW, pH);
        g.save(); g.beginPath(); g.rect(px, py, pW, pH); g.clip(); tower(g, px + pW * 0.75, py + pH - 6, -0.9, 0.42);
        g.save(); g.translate(px + pW * 0.32, py + pH - 6); g.scale(0.34, 0.34); R.draw(g, { def: V.def, d: V.d, x: 0, y: 0, face: 1, t: 0, st: { hurt: true } }, PS.dizzy(0), {}); g.restore(); g.restore();
        // the columns of type beside it
        g.fillStyle = 'rgba(30,24,20,0.6)'; for (let c = 0; c < 2; c++) for (let l = 0; l < 14; l++) g.fillRect(px + pW + 12 + c * (pw * 0.21), py + l * (pH / 14) + 2, pw * 0.18 - (l % 4 === 3 ? 20 : 0), 2);
        g.restore();
      });
    });
    s.at(3.8, () => { api.scene(null); show = true; api.sfx('creak'); });
    s.at(4.4, () => { say(api, A, 'AS FORETOLD.', 'blood', 11, 1.4); api.sfx('creak'); });
    s.at(6.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { walkTo(A, V.x - A.face * 140, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      V.scriptPose = crushed ? V.scriptPose : PS.dizzy(V.t);
      // he points straight up at the tower
      A.scriptPose = t > 3.8 ? P({ hy: 2, lean: -0.05, head: -0.3, aF: [3.0, 0.05], aB: [0.4, 0.4], fF: [12, 0], fB: [-12, 0] }) : PS.stance(A.t);
      if (show && !crushed) { tip = t < 4.6 ? Math.sin(t * 30) * 0.01 : Math.min(1, tip + dt * (0.6 + tip * 4));
        if (tip >= 1) { crushed = true; api.sfx('crunch'); api.sfx('big'); api.sfx('splat'); api.shake(18); api.flash(); FX.blood(V.x, F - 20, 140, 0, 1.6, 1.2);
          for (let i = 0; i < 30; i++) FX.gib('chunk', V.x + rnd(-40, 40), F - 40, rnd(-300, 300), rnd(-500, -200), { draw: gg => { gg.fillStyle = 'rgba(150,190,230,0.8)'; gg.beginPath(); gg.arc(0, 0, 3, 0, PI * 2); gg.fill(); } });
          V.ro.flat = 0.12; V.scriptPose = PS.down(V); V.snapPose = true; } }
    };
  };

  // ---------- VAN METER VISITOR: Back to the Mine (redone) ----------
  // It grabs the foe, beats its wings and carries them across the yard to the shaft, then drops straight down it with
  // them. Screams fade down the shaft; far below, the glow of its horn shrinks and goes out.
  S.vm_mine = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, sx = api.cam + api.W / 2; let down = 0, glowR = 0, gone = false;
    prop({ layer: 'front', draw(g) {
      // the shaft collar, timbered, right where they go in, and the horn's glow sinking in the dark below it
      g.fillStyle = '#050403'; g.beginPath(); g.ellipse(sx, F + 3, 70, 7, 0, 0, PI * 2); g.fill(); g.fillStyle = '#5a4028'; g.fillRect(sx - 66, F - 2, 132, 5);
      if (glowR > 0) { const gr = g.createRadialGradient(sx, F + 3, 0, sx, F + 3, 30 * glowR); gr.addColorStop(0, `rgba(255,250,200,${0.8 * glowR})`); gr.addColorStop(1, 'rgba(255,250,200,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, F + 3, 30 * glowR, 5 * glowR, 0, 0, PI * 2); g.fill(); }
    } });
    s.at(1.0, () => { api.sfx('punch'); api.sfx('whoosh'); });
    s.at(3.0, () => { api.sfx('scream'); });
    s.at(3.6, () => { A.hidden = true; V.hidden = true; gone = true; glowR = 1; api.sfx('whoosh'); });
    s.at(4.4, () => api.sfx('scream'));
    s.at(6.0, () => { api.sfx('thud'); api.shake(4); });
    s.at(6.4, () => { api.bubble('...', sx, F - 120, { fill: 'white', size: 14 }); });
    s.at(7.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 30 * A.d.k, dt, api, 140); V.scriptPose = PS.dizzy(V.t); return; }
      if (!gone) {
        A.st2.wingOpen = 1;
        if (t < 2.2) { const u = ease(Math.min(1, (t - 0.9) / 1.3)); A.y = F - u * 120 + Math.sin(t * 16) * 4; A.x += (lerp(A.x, sx, 0.05) - A.x); }
        else { const u = ease(Math.min(1, (t - 2.2) / 1.4)); A.x = lerp(A.x, sx, 0.15); A.y = F - 120 + u * 116 + Math.sin(t * 16) * 3; }
        A.scriptPose = P({ hy: 0, lean: 0.2, head: 0.2, jaw: 0.6, aF: [1.8, 0.8], aB: [1.6, 0.9], fF: [4, -10], fB: [-6, -12] });
        V.x = A.x + A.face * 18; V.y = A.y + 50; V.scriptPose = P({ hy: 0, lean: -0.2, head: -0.4, jaw: 1, aF: [2.6 + Math.sin(t * 20) * 0.4, 0.3], aB: [2.4 - Math.sin(t * 20) * 0.4, 0.4], fF: [6 + Math.sin(t * 18) * 8, -4], fB: [-6, -2] }); V.ro.noShadow = true;
        if (V.y > F + 10) V.hidden = true;   // gone down the shaft
        return;
      }
      glowR = Math.max(0, 1 - (t - 3.6) / 2.6);
    };
  };

  // ---------- VAN METER VISITOR: Town Posse (redone) ----------
  // A 1903 posse comes up behind the Visitor: townsmen in hats and coats with rifles and shotguns. They open fire; every
  // shot passes straight through it (it flickers like it isn't really there) and shreds the foe standing behind it.
  S.vm_posse = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, k = A.d.k, posse = [], tracers = [];
    for (let i = 0; i < 5; i++) posse.push({ x: A.x - A.face * (700 + i * 40), tx: A.x - A.face * (110 + i * 30), ph: i, rifle: i % 2 === 0, flash: 0, hat: i % 3 });
    const man = (g, m, t) => {
      g.save(); g.translate(m.x, F); g.scale(A.face, 1);
      const walk = m.walking ? Math.sin(t * 10 + m.ph) : 0;
      // legs, long coat, vest, arms holding the gun up, head, hat, a mustache
      g.fillStyle = '#1a1612'; g.fillRect(-5 + walk * 3, -36, 4, 36); g.fillRect(1 - walk * 3, -36, 4, 36);
      g.fillStyle = ['#3a3028', '#2a2a30', '#4a3a2a'][m.ph % 3]; g.beginPath(); g.moveTo(-9, -30); g.lineTo(-7, -72); g.lineTo(8, -72); g.lineTo(10, -30); g.fill();
      g.fillStyle = '#8a7a5a'; g.fillRect(-2, -70, 5, 20);
      g.fillStyle = '#d8b090'; g.beginPath(); g.arc(1, -80, 6.5, 0, PI * 2); g.fill(); g.fillStyle = '#3a2a1a'; g.fillRect(2, -77, 6, 1.6);
      g.fillStyle = '#14100c'; if (m.hat === 0) { g.fillRect(-8, -86, 18, 2.4); g.fillRect(-4, -94, 11, 8); } else if (m.hat === 1) { g.beginPath(); g.arc(1, -86, 7, PI, 0); g.fill(); g.fillRect(-8, -86, 18, 2); } else { g.fillRect(-7, -86, 16, 2); g.fillRect(-5, -92, 12, 6); }
      // the gun, shouldered and aimed level
      g.fillStyle = ['#3a3028', '#2a2a30', '#4a3a2a'][m.ph % 3]; g.save(); g.translate(2, -66); g.rotate(-0.1); g.fillRect(0, -3, 16, 6); g.restore();
      g.fillStyle = '#4a2e18'; g.fillRect(2, -70, 12, 4); g.fillStyle = '#2a2a2e'; g.fillRect(12, -70, m.rifle ? 30 : 22, m.rifle ? 2 : 3.4);
      if (m.flash > 0) { g.fillStyle = `rgba(255,220,120,${m.flash})`; g.beginPath(); g.moveTo(42, -69); g.lineTo(56, -76); g.lineTo(52, -69); g.lineTo(58, -63); g.closePath(); g.fill(); }
      g.restore();
    };
    prop({ layer: 'front', draw(g) {
      for (const m of posse) man(g, m, s.t);
      g.lineCap = 'round'; for (const tr of tracers) { const u = (s.t - tr.t) / 0.12; if (u > 1.4) continue; g.strokeStyle = 'rgba(255,240,190,0.85)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(lerp(tr.x0, tr.x1, Math.max(0, u - 0.4)), tr.y); g.lineTo(lerp(tr.x0, tr.x1, Math.min(1, u)), tr.y + (u - 0.5) * 2); g.stroke(); }
      g.lineCap = 'butt';
    } });
    s.at(0.8, () => { api.sfx('whoosh'); api.bubble('THERE IT IS!', A.x - A.face * 180, F - 140, { fill: 'white', size: 12 }); });
    s.at(2.0, () => api.bubble('FIRE!', A.x - A.face * 180, F - 150, { fill: 'gold', size: 13 }));
    for (let i = 0; i < 16; i++) s.at(2.2 + i * 0.16, () => {
      const m = posse[i % 5]; m.flash = 1; api.sfx('shot');
      const y = F - 69 + rnd(-6, 6) - (i % 3) * 14; tracers.push({ t: s.t, x0: m.x + A.face * 56, x1: V.x + A.face * 40, y });
      FX.blood(V.x, y, 10, A.face, 1); if (i % 3 === 0) FX.gib(['chunk', 'bone', 'tooth', 'eye', 'guts'][i % 5], V.x, y, A.face * rnd(120, 320), rnd(-300, -80), { trail: true });
      if (i === 6) V.ro.gore = true; if (i === 10) V.ro.noArmF = true; if (i === 12) V.ro.cutAnkles = true;
    });
    s.at(4.9, () => { burst(V, api, 1.4, 30); V.hidden = true; api.shake(10); });
    s.at(5.6, () => { api.bubble('IT WAS NEVER THERE.', A.x - A.face * 180, F - 150, { fill: 'white', size: 11 }); });
    s.at(7.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      for (const m of posse) { const d = m.tx - m.x; m.walking = Math.abs(d) > 2; m.x += Math.sign(d) * Math.min(Math.abs(d), 260 * dt); m.flash = Math.max(0, m.flash - dt * 8); }
      if (t < 0.8) { walkTo(A, V.x - A.face * 70 * k, dt, api, 150); }
      // the Visitor stands between them and the foe, untouched, flickering as the shots go through it
      A.scriptPose = PS.stance(A.t); A.alpha = t > 2.2 && t < 4.9 ? 0.45 + Math.random() * 0.4 : 1;
      if (t < 4.9) V.scriptPose = t > 2.2 ? P({ hy: 6, lean: -0.2 + Math.sin(t * 40) * 0.1, head: -0.3 + Math.sin(t * 33) * 0.2, jaw: 1, aF: [1.4 + Math.sin(t * 27), 0.5], aB: [1.2, 0.6], fF: [10, 0], fB: [-10, 0] }) : PS.dizzy(V.t);
    };
  };

  S.champlain = lakePit('champlain', 214);
  S.fulklake = lakePit('fulklake', 214);

  return S;
}, { noCenter: ['fulklake', 'champlain'] });
