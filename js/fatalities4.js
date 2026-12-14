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

  return S;
});
