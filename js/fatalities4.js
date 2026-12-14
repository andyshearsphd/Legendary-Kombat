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

  S.champlain = lakePit('champlain', 214);
  S.fulklake = lakePit('fulklake', 214);

  return S;
}, { noCenter: ['fulklake', 'champlain'] });
