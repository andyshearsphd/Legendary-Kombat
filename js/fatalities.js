// Legendary Kombat: fatalities (scripted timelines), each rooted in its legend, plus the two stage fatalities.
'use strict';
FATAL.add(K => {
  const { R, P, PI, rnd, lerp, ease, walkTo, J, prop, headGib } = K;
  const S = {};
  const ALL_GIBS = ['chunk', 'bone', 'guts', 'heart', 'lung', 'kidney', 'liver', 'stomach', 'brain', 'eye', 'tooth', 'skullfrag'];
  // blow the loser apart where they stand
  function burst(V, api, power = 1.3, n = 30) {
    const c = J(V, 'chest');
    V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(12); api.flash();
    FX.blood(c[0], c[1], 120, 0, 1.8, 1.2);
    FX.burst(c[0], c[1], n, ALL_GIBS, power);
    headGib(V, c[0], c[1] - 30, { vx: rnd(-200, 200), vy: -520 });
  }
  const zoomIn = (api, V, z = 1.35) => { const c = J(V, 'chest'); api.zoom(z, c[0], c[1]); };

  // ---------- BIGFOOT: Hide and Seek ----------
  // Drags the foe into the trees. Branches thrash, the pieces come flying back out one at a time, then a hairy hand waves.
  S.bigfoot_hide = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, edge = A.face > 0 ? api.cam + api.W + 70 : api.cam - 70;
    let thrash = 0, wave = 0;
    // the trees at the edge of the screen, shaking
    prop({ layer: 'front', draw(g) {
      if (thrash <= 0 && wave <= 0) return;
      const x = A.face > 0 ? api.cam + api.W - 14 : api.cam + 14;
      for (let i = 0; i < 5; i++) { const y = F - 30 - i * 32, sx = Math.sin(s.t * 40 + i) * 8 * thrash; g.fillStyle = i % 2 ? '#0e1c10' : '#14261a'; g.beginPath(); g.ellipse(x + sx, y, 40, 26, 0, 0, PI * 2); g.fill(); }
      if (wave > 0) { const hx = x - A.face * 30, hy = F - 120, a = Math.sin(s.t * 10) * 0.4; g.save(); g.translate(hx, hy); g.rotate(a); g.fillStyle = '#3a261c'; g.fillRect(-4, 0, 8, 26); g.beginPath(); g.ellipse(0, -4, 7, 9, 0, 0, PI * 2); g.fill(); for (let f = 0; f < 4; f++) g.fillRect(-6 + f * 3.4, -18, 2.6, 10); g.restore(); }
    } });
    s.at(0.6, () => { api.sfx('sniff'); api.bubble('...', A.x, F - 190, { fill: 'white' }); });
    s.at(3.2, () => { thrash = 1; api.sfx('scream'); api.shake(5); });
    const toss = (time, kind) => s.at(time, () => { const x = A.face > 0 ? api.cam + api.W - 20 : api.cam + 20; api.sfx('splat'); FX.gib(kind, x, F - 90, -A.face * rnd(260, 380), rnd(-420, -260), { trail: true }); FX.blood(x, F - 90, 14, -A.face, 1); });
    toss(3.6, 'bone'); toss(4.0, 'guts'); toss(4.4, 'heart'); toss(4.8, 'bone');
    s.at(5.2, () => { const x = A.face > 0 ? api.cam + api.W - 20 : api.cam + 20; headGib(V, x, F - 100, { vx: -A.face * 340, vy: -380 }); api.sfx('crunch'); });
    s.at(5.8, () => { thrash = 0; wave = 1; });
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.2) { walkTo(A, V.x - A.face * 26 * k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.2) {
        // it backs off toward the trees, hauling the loser by the collar
        A.face = A.face; A.x += (edge > A.x ? 1 : -1) * 90 * dt; A.scriptPose = PS.walk(t * 9);
        V.x = A.x - A.face * 22 * k; V.scriptPose = P({ rot: -A.face * 0.0 - 1.2, hy: -10, lean: -1.2, aF: [2.6, 0.3], aB: [2.4, 0.4], lF: [1.6, 0.2], lB: [1.4, 0.3] });
        if (Math.random() < 0.3) FX.dust(V.x, F, 3);
        return;
      }
      A.hidden = true; V.hidden = true;
    };
  };

  // ---------- BIGFOOT: Bigfoot Daze ----------
  // Willow Creek's festival comes to town. It tears the foe apart and tosses the pieces to the cheering parade.
  S.bigfoot_daze = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let parade = 0;
    prop({ layer: 'back', draw(g) {
      if (parade <= 0) return;
      const x0 = api.cam - 20 + (1 - parade) * -200, w = api.W + 40;
      // the banner
      g.fillStyle = '#c8a030'; g.fillRect(x0 + w * 0.25, F - 200, w * 0.5, 22); g.fillStyle = '#3a1a08'; g.font = '16px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('BIGFOOT DAZE', x0 + w / 2, F - 183);
      g.strokeStyle = '#6a6a6a'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + w * 0.25, F - 200); g.lineTo(x0 + w * 0.2, F - 220); g.moveTo(x0 + w * 0.75, F - 200); g.lineTo(x0 + w * 0.8, F - 220); g.stroke();
      // the crowd: a row of cheering silhouettes along the back, arms in the air
      for (let i = 0; i < 18; i++) { const x = x0 + 10 + i * w / 18, b = Math.abs(Math.sin(s.t * 8 + i)) * 4, c = ['#3a2a4a', '#2a3a4a', '#4a2a2a', '#2a4a30'][i % 4];
        g.fillStyle = c; g.fillRect(x - 6, F - 46 - b, 12, 30); g.fillStyle = '#c89878'; g.beginPath(); g.arc(x, F - 52 - b, 5, 0, PI * 2); g.fill();
        g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 5, F - 42 - b); g.lineTo(x - 9, F - 62 - b + Math.sin(s.t * 12 + i) * 3); g.moveTo(x + 5, F - 42 - b); g.lineTo(x + 9, F - 62 - b); g.stroke(); }
    } });
    s.at(0.4, () => { parade = 0.01; api.sfx('horn'); });
    s.at(1.6, () => { api.sfx('scream'); zoomIn(api, V); });
    const rip = (time, kind, o) => s.at(time, () => {
      const c = J(V, 'chest'); api.sfx('splat'); api.sfx('crunch'); FX.blood(c[0], c[1], 30, A.face, 1.3);
      if (o) Object.assign(V.ro, o);
      FX.gib(kind, c[0], c[1] - 10, rnd(-80, 80), -620, { trail: true }); api.bubble('YAAAY!', V.x + rnd(-80, 80), F - 120, { fill: 'gold', size: 11 });
    });
    rip(2.0, 'bone', { noArmF: true }); rip(2.6, 'guts'); rip(3.1, 'bone', { cutAnkles: true });
    s.at(3.7, () => { api.zoom(1); burst(V, api, 1.1, 18); api.bubble('BIGFOOT! BIGFOOT!', api.cam + api.W / 2, F - 150, { fill: 'gold', size: 13, life: 2 }); });
    s.at(5.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      parade = Math.min(1, parade > 0 ? parade + dt * 1.2 : 0);
      if (t < 1.4) { walkTo(A, V.x - A.face * 30 * k, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = P({ hy: 6, lean: 0.35, head: 0.1, aF: [1.4 + Math.sin(t * 14) * 0.5, 0.6], aB: [1.2 - Math.sin(t * 14) * 0.5, 0.7], fF: [16, 0], fB: [-14, 0], jaw: 0.6 });
      if (t < 3.7) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-2, 2); }
      if (t > 3.8) A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- MOTHMAN: Cocoon ----------
  // Wraps the foe in silk. It squirms, splits open, and a bloody skeleton moth flutters out.
  S.mothman_cocoon = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let silk = 0, split = false, moth = null;
    prop({ layer: 'front', draw(g) {
      if (silk <= 0 || split && moth && moth.t > 0.3) return;
      const h = api.hurtH(V), x = V.x + (V.ro.dx || 0), top = F - h * silk;
      g.fillStyle = 'rgba(232,228,214,0.95)'; g.beginPath(); g.ellipse(x, F - h * silk / 2, 22 * k, h * silk / 2 + 4, 0, 0, PI * 2); g.fill();
      g.strokeStyle = 'rgba(160,150,130,0.6)'; g.lineWidth = 0.8; for (let i = 0; i < 12; i++) { const y = top + i * h * silk / 12; g.beginPath(); g.moveTo(x - 22 * k, y); g.quadraticCurveTo(x, y + 6, x + 22 * k, y - 4); g.stroke(); }
      if (split) { g.fillStyle = '#5a0008'; g.beginPath(); g.ellipse(x, F - h / 2, 4, h * 0.4, 0, 0, PI * 2); g.fill(); }
    } });
    prop({ layer: 'front', draw(g) {
      if (!moth) return;
      const x = moth.x, y = moth.y, fl = Math.sin(s.t * 30) * 0.8;
      for (const sd of [-1, 1]) { g.fillStyle = '#7a0a14'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sd * 26, y - 22 - fl * 10, x + sd * 34, y + 4); g.quadraticCurveTo(x + sd * 16, y + 16, x, y + 6); g.fill(); g.strokeStyle = '#e8e0d0'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sd * 30, y - 6 - fl * 6); g.moveTo(x, y + 2); g.lineTo(x + sd * 22, y + 10); g.stroke(); }
      R.skull(g, x, y - 8, 6, 0, V.def.skull); R.line(g, x, y - 2, x, y + 16, '#e8e0d0', 2); for (let i = 0; i < 4; i++) R.line(g, x - 4, y + 2 + i * 3, x + 4, y + 2 + i * 3, '#e8e0d0', 0.8);
      if (Math.random() < 0.3) FX.blood(x, y + 10, 1, 0, 0.2);
    } });
    s.at(0.8, () => { api.sfx('hiss'); });
    s.at(3.0, () => { api.sfx('squish'); api.sfx('creak'); });
    s.at(4.0, () => { split = true; api.sfx('splat'); api.shake(8); api.flash(); const c = J(V, 'chest'); FX.blood(c[0], c[1], 80, 0, 1.4); FX.burst(c[0], c[1], 14, ['chunk', 'guts', 'heart'], 0.9); V.hidden = true; moth = { x: c[0], y: c[1] - 10, t: 0 }; });
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.8) { walkTo(A, V.x - A.face * 40 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = P({ hy: 4, lean: 0.2, head: 0.1, aF: [1.6 + Math.sin(t * 20) * 0.4, 0.3], aB: [1.4 - Math.sin(t * 20) * 0.4, 0.3], fF: [14, 0], fB: [-14, 0] });
      silk = Math.min(1, Math.max(0, (t - 0.8) / 1.6));
      V.scriptPose = PS.dizzy(V.t * 0.2);
      if (t > 2.6 && t < 4.0) V.ro.dx = Math.sin(t * 40) * 3; else V.ro.dx = 0;
      if (moth) { moth.t += dt; moth.y -= 70 * dt; moth.x += Math.sin(moth.t * 4) * 40 * dt; }
      if (t > 4.4) A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- MOTHMAN: Prophecy ----------
  // The screen goes black but for the red eyes. A vision of the foe's death plays. Then it happens exactly.
  S.mothman_prophecy = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    s.at(0.5, () => {
      api.sfx('hiss');
      api.scene((g, W) => {
        g.fillStyle = '#000'; g.fillRect(0, 0, W, 400);
        const u = s.t - 0.5;
        // the eyes
        for (const dx of [-22, 22]) { const gr = g.createRadialGradient(W / 2 + dx, 70, 0, W / 2 + dx, 70, 30); gr.addColorStop(0, 'rgba(255,40,20,0.9)'); gr.addColorStop(1, 'rgba(255,40,20,0)'); g.fillStyle = gr; g.fillRect(W / 2 + dx - 30, 40, 60, 60); g.fillStyle = '#ffb0a0'; g.fillRect(W / 2 + dx - 5, 68, 10, 4); }
        // the vision: the loser, a ghost in red, their head bursting
        if (u > 0.6) {
          g.globalAlpha = 0.55; const f = { def: V.def, d: V.d, x: W / 2, y: F, face: V.face, t: s.t, st: { dead: u > 1.6 } };
          R.draw(g, f, u > 1.6 ? PS.down(V) : PS.dizzy(s.t), u > 1.6 ? { noHead: true } : {});
          g.globalAlpha = 1; g.fillStyle = 'rgba(160,0,0,0.35)'; g.fillRect(0, 0, W, 400);
          if (u > 1.6 && u < 1.9) { g.fillStyle = 'rgba(200,0,0,0.6)'; g.beginPath(); g.arc(W / 2, F - api.hurtH(V), 30 * (u - 1.6) * 6, 0, PI * 2); g.fill(); }
        }
        TXT.draw(g, 'IT HAS BEEN FORESEEN', W / 2 - TXT.width(g, 'IT HAS BEEN FORESEEN', 12) / 2, 200, { size: 12, fill: 'blood' });
      });
    });
    s.at(2.2, () => api.sfx('scream'));
    s.at(3.0, () => { api.scene(null); api.flash(); });
    s.at(3.8, () => { const h = J(V, 'head'); V.ro.noHead = true; api.sfx('splat'); api.sfx('crunch'); api.shake(10); FX.blood(h[0], h[1], 90, 0, 1.6); FX.burst(h[0], h[1], 14, ['brain', 'eye', 'skullfrag', 'tooth'], 1.1); });
    s.at(4.6, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      A.scriptPose = PS.stance(A.t); if (t < 4.6) V.scriptPose = PS.dizzy(V.t);
      if (t > 3.8 && t < 4.6) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); }
    };
  };

  // ---------- JERSEY DEVIL: Thirteenth Child ----------
  // Mother Leeds' thirteenth. Tears the foe into thirteen pieces, screeching the count.
  S.jersey_13 = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    const kinds = ['bone', 'chunk', 'bone', 'guts', 'chunk', 'heart', 'bone', 'lung', 'kidney', 'chunk', 'liver', 'stomach'];
    for (let i = 0; i < 13; i++) s.at(1.2 + i * 0.32, () => {
      const c = J(V, 'chest'); api.sfx(i % 2 ? 'splat' : 'crunch'); FX.blood(c[0], c[1], 14, A.face * (i % 2 ? 1 : -1), 1.2);
      api.bubble(String(i + 1), A.x, F - 150 - (i % 3) * 10, { size: 14 + i * 0.6, fill: 'blood', life: 0.5 });
      if (i === 3) V.ro.noArmF = true; if (i === 7) V.ro.cutAnkles = true;
      if (i < 12) FX.gib(kinds[i], c[0], c[1], rnd(-300, 300), rnd(-520, -240), { trail: true });
      else { V.hidden = true; headGib(V, c[0], c[1] - 20, { vx: A.face * 200, vy: -480 }); FX.burst(c[0], c[1], 10, ['chunk'], 1); api.shake(10); api.flash(); }
      if (i % 4 === 0) api.sfx('scream');
    });
    s.at(0.6, () => zoomIn(api, V, 1.15));
    s.at(5.6, () => { api.zoom(1); api.bubble('THIRTEEN!', A.x, F - 190, { size: 18, fill: 'blood', life: 1.6 }); api.sfx('scream'); });
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 40 * k, dt, api, 130); V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t > 5.4 ? PS.win(A.t) : P({ hy: 6, lean: 0.4, head: 0.1, jaw: 1, aF: [1.5 + Math.sin(t * 20) * 0.6, 0.4], aB: [1.3 - Math.sin(t * 20) * 0.6, 0.4], fF: [16, 0], fB: [-14, 0] });
      V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-2, 2);
    };
  };

  // ---------- JERSEY DEVIL: Up the Chimney ----------
  // A colonial brick chimney. Stuffs the foe down it, flies out the top, and the chimney spits gore.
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
    s.at(0.3, () => { api.sfx('thud'); api.shake(5); });
    s.at(4.2, () => { spit = true; api.sfx('crunch'); api.sfx('splat'); api.shake(10); for (let i = 0; i < 4; i++) setTimeout(() => FX.burst(cx, top - 6, 8, ALL_GIBS, 1.2), i * 120); FX.blood(cx, top - 6, 140, 0, 2, 0.8); headGib(V, cx, top - 8, { vx: rnd(-120, 120), vy: -700 }); });
    s.at(4.8, () => { spit = false; });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      rise = Math.min(1, t / 0.6);
      A.st2.wingOpen = Math.max(0, Math.min(1, (t - 0.9) * 3));   // its back wings spread for the flight (engine 1.22)
      if (t < 1.0) { walkTo(A, V.x - A.face * 24 * k, dt, api, 140); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.4) {
        // up into the air with the loser in its claws, over the chimney
        const u = ease((t - 1.0) / 1.4);
        A.y = F - u * 165; A.x = lerp(V.x - A.face * 24 * k, cx - A.face * 10, u); A.scriptPose = PS.air(t * 10);
        V.x = A.x + A.face * 12; V.y = A.y + 40; V.scriptPose = PS.air(t * 6); if (u > 0.1) V.ro.noShadow = true;
        return;
      }
      if (t < 3.0) { V.x = cx; V.y = lerp(F - 125, top + 80, (t - 2.4) / 0.6); if (t > 2.7 && !V.hidden) { V.hidden = true; api.sfx('scream'); } A.scriptPose = PS.air(t * 10); return; }
      // out over the top and away
      A.x += A.face * 160 * dt; A.y = F - 165 - (t - 3) * 30; A.scriptPose = PS.air(t * 10);
      if (t > 4.2 && t < 4.8 && Math.random() < 0.5) FX.blood(cx, top - 6, 4, 0, 1.4);
    };
  };

  // ---------- DOGMAN: Chew Toy ----------
  // Shakes the foe in his jaws until pieces come off.
  S.dogman_chew = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    A.ro.top = true;
    s.at(1.0, () => { api.sfx('chomp'); zoomIn(api, V, 1.3); });
    s.at(1.8, () => { V.ro.noArmF = true; const c = J(V, 'chest'); FX.gib('bone', c[0], c[1], rnd(-200, 200), -400, { trail: true }); FX.blood(c[0], c[1], 30, A.face, 1.2); api.sfx('crunch'); });
    s.at(2.6, () => { V.ro.cutAnkles = true; const f = J(V, 'footF'); FX.gib('chunk', f[0], f[1], rnd(-200, 200), -380, { trail: true }); FX.blood(f[0], f[1], 24, 0, 1); api.sfx('splat'); });
    s.at(3.4, () => { const h = J(V, 'head'); V.ro.noHead = true; headGib(V, h[0], h[1], { vx: -A.face * 320, vy: -460 }); FX.blood(h[0], h[1], 60, -A.face, 1.4); api.sfx('crunch'); api.shake(8); api.flash(); });
    s.at(4.0, () => { api.zoom(1); V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(4.6, () => { api.sfx('howl'); });
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 20 * k, dt, api, 150); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 4.0) {
        const sh = Math.sin(t * 34);
        A.scriptPose = P({ hy: 8, lean: 0.55, head: 0.5 + sh * 0.2, jaw: 0.3, aF: [1.4, 0.8], aB: [1.2, 0.9], fF: [16, 0], fB: [-16, 0] });
        V.scriptPose = P({ hy: 4, lean: -0.3 + sh * 0.25, head: -0.6, aF: [2.0 + sh * 0.6, 0.4], aB: [1.6 - sh * 0.6, 0.5], fF: [10 + sh * 6, -3], fB: [-12 - sh * 6, 0] });
        V.ro.dx = sh * 5;
        if (t > 3.4) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); }
        return;
      }
      V.ro.dx = 0; A.scriptPose = t > 4.6 && t < 6 ? P({ hy: 4, lean: -0.2, head: -0.7, jaw: 1, aF: [0.6, 0.6], aB: [0.5, 0.7], fF: [12, 0], fB: [-12, 0] }) : PS.stance(A.t);
    };
  };

  // ---------- JOHN HENRY: Blasting Charge ----------
  // Drives a hole in the foe like a tunnel face, packs the charge, lights it and walks away as it blows.
  S.henry_blast = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let stick = null, fuse = 1;
    prop({ layer: 'front', draw(g) {
      if (!stick || V.hidden) return;
      const c = J(V, 'belly'); g.save(); g.translate(c[0], c[1]); g.rotate(-A.face * 0.3);
      g.fillStyle = '#b81c1c'; g.fillRect(-2.6, -10, 5.2, 14); g.fillStyle = '#e8d8b0'; g.fillRect(-2.6, -8, 5.2, 2);
      if (fuse > 0) { R.line(g, 0, -10, 0, -10 - 12 * fuse, '#c8b070', 0.8); g.fillStyle = Math.random() < 0.5 ? '#ffe080' : '#ff8020'; g.beginPath(); g.arc(0, -10 - 12 * fuse, 2.2, 0, PI * 2); g.fill(); }
      g.restore();
    } });
    for (let i = 0; i < 4; i++) s.at(1.2 + i * 0.45, () => { const c = J(V, 'belly'); api.sfx('clang'); FX.spark(c[0], c[1], '#fff0a0', 8); FX.blood(c[0], c[1], 10, A.face, 0.8); api.shake(4); });
    s.at(3.2, () => { stick = true; api.sfx('squish'); });
    s.at(3.8, () => { A.face = -A.face; });
    s.at(5.6, () => { A.face = -A.face; });
    s.at(3.7, () => { api.sfx('fire'); api.bubble('FIRE IN THE HOLE!', A.x, F - 170, { size: 11, fill: 'gold' }); });
    s.at(5.6, () => { const c = J(V, 'belly'); FX.fire(c[0], c[1], 24, 2); FX.puff(c[0], c[1] - 10, 'rgba(70,64,60,0.85)', 20, 8); api.sfx('boom'); burst(V, api, 1.6, 36); });
    s.at(7.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 34 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      V.scriptPose = PS.dizzy(V.t * 0.3);
      if (t < 3.0) { const up = Math.sin((t - 1.2) / 0.45 * PI * 2) > 0; A.scriptPose = P({ hy: 6, lean: 0.3, head: 0.1, aF: up ? [2.8, 0.2] : [1.4, 0.1], aB: up ? [2.6, 0.3] : [1.3, 0.2], fF: [16, 0], fB: [-16, 0] }); return; }
      if (t > 3.8 && t < 5.6) { fuse = Math.max(0, 1 - (t - 3.8) / 1.8); A.x += A.face * 60 * dt; A.wph = (A.wph || 0) + dt * 9; A.scriptPose = PS.walk(A.wph); return; }
      A.scriptPose = t > 5.6 ? PS.win(A.t) : PS.stance(A.t);
    };
  };

  // ---------- JOHN HENRY: Hammer Ring ----------
  // Rings the foe like a bell with each blow, each one louder, until they shatter.
  S.henry_ring = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, rings = [];
    prop({ layer: 'front', draw(g) {
      for (const r of rings) { const u = s.t - r.t; if (u > 0.8) continue; g.strokeStyle = `rgba(255,240,180,${0.8 * (1 - u / 0.8)})`; g.lineWidth = 2; g.beginPath(); g.arc(r.x, r.y, 10 + u * 120 * r.p, 0, PI * 2); g.stroke(); }
    } });
    const hit = (i) => s.at(1.2 + i * 0.7, () => {
      const h = J(V, 'head'); rings.push({ x: h[0], y: h[1], t: s.t, p: 1 + i * 0.4 }); api.sfx('gong'); api.sfx('clang'); api.shake(4 + i * 2);
      FX.blood(h[0], h[1], 10 + i * 10, A.face, 0.8 + i * 0.2); api.bubble(['DONG', 'DONG!', 'DONG!!', 'DONNNG!!!'][i], h[0], h[1] - 30, { size: 11 + i * 3, fill: 'gold', life: 0.6 });
    });
    for (let i = 0; i < 4; i++) hit(i);
    s.at(3.7, () => zoomIn(api, V, 1.3));
    s.at(4.2, () => { api.zoom(1); burst(V, api, 1.5, 34); api.sfx('shatter'); });
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 50 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 4.2) {
        const ph = ((t - 1.2) % 0.7) / 0.7, up = ph > 0.55 || t < 1.2;
        A.scriptPose = P({ hy: 6, lean: up ? 0.05 : 0.45, head: 0.1, aF: up ? [2.9, 0.2] : [1.5, 0.05], aB: up ? [2.7, 0.3] : [1.4, 0.1], fF: [16, 0], fB: [-16, 0] });
        V.scriptPose = PS.dizzy(V.t); V.ro.dx = t > 1.2 ? Math.sin(t * 60) * (1 + (t - 1.2)) : 0; return;
      }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- ANNIE OAKLEY: Mirror Shot ----------
  // Turns her back, sights the foe in a hand mirror, and takes the head off without looking.
  S.annie_mirror = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let mirror = false, tracer = null;
    // the bullet's streak from the muzzle on her shoulder back to the loser's head
    prop({ layer: 'front', draw(g) { if (!tracer || tracer.t <= 0) return; g.strokeStyle = `rgba(255,240,160,${tracer.t * 3})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(...tracer.a); g.lineTo(...tracer.b); g.stroke(); tracer.t -= 1 / 60; } });
    prop({ layer: 'front', draw(g) {
      if (!mirror) return;
      const h = J(A, 'handBx'); g.fillStyle = '#c8a040'; g.beginPath(); g.ellipse(h[0], h[1] - 4, 5, 7, 0, 0, PI * 2); g.fill(); g.fillStyle = '#b8d0e0'; g.beginPath(); g.ellipse(h[0], h[1] - 4, 3.6, 5.6, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(h[0] - 2, h[1] - 8, 1.2, 4);
    } });
    s.at(0.9, () => { A.face = -A.face; mirror = true; A.st2.gun = true; api.sfx('whoosh'); api.bubble('WATCH THIS.', A.x, F - 160, { size: 11, fill: 'white' }); });
        s.at(3.0, () => {
      api.sfx('shot'); const h = J(V, 'head'), n = J(A, 'neck'), m = [n[0] - A.face * 34 * k, n[1] - 1 * k]; FX.spark(m[0], m[1], '#fff0a0', 14); FX.puff(m[0], m[1], 'rgba(220,220,220,0.6)', 4, 3);
      tracer = { a: m, b: h, t: 0.25 };
      V.ro.noHead = true; headGib(V, h[0], h[1], { vx: -A.face * -300, vy: -500 }); FX.blood(h[0], h[1], 90, 0, 1.6); FX.burst(h[0], h[1], 12, ['brain', 'eye', 'skullfrag', 'tooth'], 1.1); api.shake(8); api.flash();
    });
    s.at(3.9, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(4.4, () => { A.st2.gun = false; api.sfx('ding'); api.bubble('BULLSEYE.', A.x, F - 170, { size: 13, fill: 'gold' }); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 110 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      // her back to the loser, the rifle laid back over her shoulder, the mirror held up in front
      if (t < 4.4) A.scriptPose = P({ hy: 6, lean: -0.1, head: -0.15, aF: [2.7, 2.3], aB: [1.9, 1.6], fF: [12, 0], fB: [-12, 0] });
      else A.scriptPose = PS.win(A.t);
      if (t < 3.9) V.scriptPose = PS.dizzy(V.t);
      if (t > 3.0 && t < 3.9) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); }
    };
  };

  // ---------- PECOS BILL: Twister ----------
  // Ropes a passing tornado, drops the foe in, and it spits out the pieces.
  S.pecos_twister = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let tw = { x: api.cam + (A.face > 0 ? api.W + 80 : -80), on: 0, inside: false };
    prop({ layer: 'front', draw(g) {
      if (tw.on <= 0) return;
      for (let i = 0; i < 22; i++) { const y = F - i * 10, w = 8 + i * i * 0.12, ph = s.t * 14 + i * 0.6; g.fillStyle = `rgba(120,110,96,${0.55 * tw.on})`; g.beginPath(); g.ellipse(tw.x + Math.sin(ph * 0.3 + i * 0.2) * 6, y, w, 5, 0, 0, PI * 2); g.fill(); g.fillStyle = `rgba(200,190,170,${0.25 * tw.on})`; g.fillRect(tw.x + Math.cos(ph) * w - 2, y - 1, 4, 2); }
      // his lasso on the twister, holding it off to the side
      if (s.t > 0.6 && s.t < 3.4) { const h = J(A, 'handF'); g.strokeStyle = '#d8c090'; g.lineWidth = 2; g.beginPath(); g.moveTo(h[0], h[1]); g.quadraticCurveTo((h[0] + tw.x) / 2, Math.min(h[1], F - 120) - 30, tw.x, F - 110); g.stroke(); g.beginPath(); g.ellipse(tw.x, F - 110, 22, 6, 0, 0, PI * 2); g.stroke(); }
      if (tw.inside) for (let i = 0; i < 3; i++) { const a = s.t * 16 + i * 2.1, y = F - 60 - i * 40; g.fillStyle = '#7a0a10'; g.beginPath(); g.arc(tw.x + Math.cos(a) * (14 + i * 10), y, 4, 0, PI * 2); g.fill(); }
    } });
    s.at(0.4, () => { api.sfx('whoosh'); api.bubble('YEEHAW!', A.x, F - 170, { fill: 'gold', size: 13 }); });
    for (let i = 0; i < 8; i++) s.at(3.4 + i * 0.22, () => { api.sfx(i % 2 ? 'splat' : 'crunch'); FX.gib(ALL_GIBS[i % ALL_GIBS.length], tw.x, F - 60 - rnd(0, 120), rnd(-420, 420), rnd(-520, -180), { trail: true }); FX.blood(tw.x, F - 80, 20, i % 2 ? 1 : -1, 1.4); });
    s.at(5.2, () => { headGib(V, tw.x, F - 180, { vx: rnd(-160, 160), vy: -560 }); api.sfx('scream'); });
    s.at(7.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      tw.on = Math.min(1, t / 0.6) * (t > 6.2 ? Math.max(0, 1 - (t - 6.2)) : 1);
      A.scriptPose = t < 2.8 ? P({ hy: 6, lean: 0.1, head: -0.1, aF: [2.9, 0.2], aB: [0.6, 0.6], fF: [14, 0], fB: [-14, 0] }) : PS.win(A.t);
      if (t < 2.0) { tw.x = lerp(tw.x, V.x, dt * 1.4); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.2) { tw.x = lerp(tw.x, V.x, dt * 4); const u = (t - 2.0) / 1.2; V.y = F - u * 140; V.x = tw.x + Math.sin(t * 16) * 20 * u; V.scriptPose = PS.air(t * 14); V.ro.noShadow = true; return; }
      if (!tw.inside) { tw.inside = true; V.hidden = true; }
      tw.x += A.face * 30 * dt;   // it drifts off away from Bill, never across him
    };
  };

  // ---------- PECOS BILL: Coyote Supper ----------
  // Whistles up his coyote family to eat the foe while he leans back and grins.
  S.pecos_coyote = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, pack = [];
    for (let i = 0; i < 5; i++) pack.push({ x: api.cam + (i % 2 ? api.W + 40 + i * 30 : -40 - i * 30), tx: 0, ph: i, face: i % 2 ? -1 : 1, off: (i - 2) * 16 });
    // a coyote: lean, long-legged, long narrow snout, big upright ears, a bushy black-tipped tail carried low,
    // a gray-tan coat with a pale throat and belly; it trots in, then lunges and tears
    const coyote = (g, c, t) => {
      g.save(); g.translate(c.x, F); g.scale(c.face * 1.45, 1.45);
      const run = c.mv ? Math.sin(t * 18 + c.ph) * 0.7 : 0.08, eat = c.eat ? Math.sin(t * 30 + c.ph) : 0, low = c.eat ? 5 : 0;
      const COAT = '#7a6650', DARK = '#4a3a2a', PALE = '#b8a688';
      // far legs, then body, then near legs (two-jointed, with paws)
      const leg = (x, a, c2, back) => { g.save(); g.translate(x, -22 + low * 0.5); g.rotate(a * 0.55); g.fillStyle = c2; g.beginPath(); g.moveTo(-2.4, 0); g.lineTo(2.4, 0); g.lineTo(1.6, 10); g.lineTo(-1.2, 10); g.fill();
        g.translate(0.2, 10); g.rotate(back ? 0.5 : -0.35 + a * 0.3); g.fillRect(-1, 0, 2, 10); g.fillStyle = '#2a2018'; g.beginPath(); g.ellipse(back ? -1 : 1.4, 10.5, 2.4, 1.2, 0, 0, PI * 2); g.fill(); g.restore(); };
      leg(-11, -run, DARK, true); leg(10, run, DARK, false);
      // tail: bushy, low, black tip
      g.fillStyle = COAT; g.beginPath(); g.moveTo(-15, -26 + low); g.quadraticCurveTo(-26, -22 + run, -30, -12 + run * 2); g.quadraticCurveTo(-24, -14, -15, -21 + low); g.fill();
      g.fillStyle = '#1a1410'; g.beginPath(); g.ellipse(-29, -13 + run * 2, 3, 2.2, 0.6, 0, PI * 2); g.fill();
      // the body: deep chest, tucked waist, a darker saddle on the back
      const gr = g.createLinearGradient(0, -34, 0, -16); gr.addColorStop(0, '#6a5a46'); gr.addColorStop(0.5, COAT); gr.addColorStop(1, PALE);
      g.fillStyle = gr; g.beginPath(); g.moveTo(-16, -27 + low); g.quadraticCurveTo(-4, -32 + low, 10, -30 + low); g.quadraticCurveTo(16, -28 + low, 15, -19 + low); g.quadraticCurveTo(4, -17 + low, -4, -21 + low); g.quadraticCurveTo(-12, -19 + low, -16, -22 + low); g.closePath(); g.fill();
      g.fillStyle = 'rgba(40,30,20,0.35)'; g.beginPath(); g.ellipse(-2, -29 + low, 11, 2.4, 0, 0, PI * 2); g.fill();
      leg(-8, run, COAT, true); leg(13, -run, COAT, false);
      // the head: neck up and forward (down to the meal when eating), long snout, big ears, yellow eye
      g.save(); g.translate(14, -29 + low * 1.6 + eat * 1.5); g.rotate(c.eat ? 0.6 : -0.1);
      g.fillStyle = COAT; g.beginPath(); g.moveTo(-4, 4); g.quadraticCurveTo(0, -6, 6, -5); g.lineTo(17, -1.5); g.quadraticCurveTo(18, 1.5, 15, 2); g.lineTo(6, 4); g.closePath(); g.fill();
      g.fillStyle = PALE; g.beginPath(); g.moveTo(4, 1.5); g.lineTo(15, 1.8); g.lineTo(6, 4); g.fill();
      g.fillStyle = '#1a1410'; g.beginPath(); g.arc(17, -1.2, 1.1, 0, PI * 2); g.fill();
      R.poly(g, [[1, -4.5], [2, -13], [5.5, -5]], DARK); R.poly(g, [[2.2, -5], [2.8, -10.5], [4.6, -5.2]], '#d8b8a0');
      g.fillStyle = '#e8c020'; g.beginPath(); g.ellipse(7.5, -3, 1.3, 0.8, -0.2, 0, PI * 2); g.fill(); g.fillStyle = '#0a0806'; g.fillRect(7.3, -3.4, 0.6, 0.8);
      if (c.eat) { g.fillStyle = '#8a0010'; g.beginPath(); g.moveTo(8, 2.5); g.lineTo(16, 2.2); g.lineTo(12, 4.5 + Math.abs(eat) * 2); g.fill(); g.fillStyle = '#f0e8d8'; g.fillRect(13, 1.8, 0.8, 1.4); }
      g.restore();
      g.restore();
    };
    prop({ layer: 'front', draw(g) { for (const c of pack) coyote(g, c, s.t); } });
    s.at(0.6, () => { api.sfx('whoosh'); api.bubble('*WHISTLE*', A.x, F - 170, { fill: 'white', size: 12 }); });
    s.at(1.0, () => { api.sfx('coyote'); });
    s.at(2.6, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.sfx('scream'); for (const c of pack) c.eat = true; });
    for (let i = 0; i < 7; i++) s.at(3.0 + i * 0.35, () => { api.sfx(i % 2 ? 'chomp' : 'gnaw'); FX.blood(V.x + rnd(-30, 30), F - 10, 16, rnd(-1, 1), 1); if (i % 2) FX.gib(ALL_GIBS[i], V.x, F - 12, rnd(-220, 220), rnd(-360, -200), { trail: true }); });
    s.at(5.6, () => { V.ro.skeleton = true; V.ro.gore = true; for (const c of pack) { c.eat = false; c.face = -c.face; c.tx = c.face > 0 ? api.cam + api.W + 120 : api.cam - 120; } api.sfx('coyote'); });
    s.at(7.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      for (const c of pack) {
        if (t < 5.6) c.tx = V.x - c.face * (26 + Math.abs(c.off) * 1.6);
        const step = Math.sign(c.tx - c.x) * Math.min(Math.abs(c.tx - c.x), 300 * dt); c.x += step; c.mv = Math.abs(step) > 0.5;
      }
      // he leans back and grins
      A.scriptPose = t < 1.0 ? P({ hy: 6, lean: 0.0, head: -0.2, aF: [2.6, 2.4], aB: [0.4, 0.5], fF: [14, 0], fB: [-14, 0] }) : P({ hy: 9, lean: -0.3, head: -0.25, aF: [2.4, 2.6], aB: [2.4, 2.6], fF: [16, 0], fB: [-12, 0] });
      if (t < 2.6) V.scriptPose = PS.dizzy(V.t); else V.ro.dx = t < 5.6 ? rnd(-2, 2) : 0;
    };
  };

  // ---------- CALAMITY JANE: Mount Moriah ----------
  // Shoots the foe dead from the hip, then buries them in Deadwood's cemetery right next to Wild Bill.
  S.calamity_moriah = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, gx = V.x, bx = V.x + A.face * 80;
    let stones = 0, mound = 0, groan = 0;
    const stone = (g, x, label, sh) => { g.save(); g.translate(x + sh, F); g.scale(1.4, 1.4); g.fillStyle = '#7a7670'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-14, -34); g.quadraticCurveTo(0, -46, 14, -34); g.lineTo(14, 0); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(6, -36, 8, 36);
      g.fillStyle = '#2a2622'; g.font = '6px Anton, Impact, sans-serif'; g.textAlign = 'center'; label.forEach((l, i) => g.fillText(l, 0, -28 + i * 8)); g.restore(); };
    prop({ layer: 'back', draw(g) {
      if (stones <= 0) return;
      g.globalAlpha = Math.min(1, stones);
      stone(g, bx, ['WILD BILL', 'HICKOK', '1876'], groan ? Math.sin(s.t * 40) * 2 : 0);
      if (mound > 0) { g.fillStyle = '#3a2a1a'; g.beginPath(); g.ellipse(gx, F, 40, 10 * mound, 0, PI, 0); g.fill(); stone(g, gx, [V.def.short || V.def.name, 'HERE LIES', ''].slice(0, 2).reverse(), 0); }
      g.globalAlpha = 1;
    } });
    s.at(0.5, () => { stones = 0.01; });
    s.at(1.6, () => { A.st2.gun = true; });
    // she shoots the loser dead first: three shots from the hip, each with a muzzle flash, the last one to the head
    const muzzle = () => { const w = J(A, 'handFx'); FX.spark(w[0] + A.face * 20 * k, w[1] - 1, '#fff0a0', 12); FX.puff(w[0] + A.face * 22 * k, w[1] - 2, 'rgba(220,220,220,0.6)', 3, 3); };
    s.at(1.75, () => { api.sfx('shot'); muzzle(); const c = J(V, 'chest'); FX.blood(c[0], c[1], 40, A.face, 1.3); api.shake(4); });
    s.at(2.0, () => { api.sfx('shot'); muzzle(); const c = J(V, 'belly'); FX.blood(c[0], c[1], 30, A.face, 1.2); api.shake(4); });
    s.at(2.25, () => { api.sfx('shot'); muzzle(); const h = J(V, 'head'); FX.blood(h[0], h[1], 50, A.face, 1.4); V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.shake(6); });
    s.at(2.8, () => { A.st2.gun = false; });
    for (let i = 0; i < 4; i++) s.at(3.0 + i * 0.4, () => { FX.dust(gx, F, 18); api.sfx('thud'); });
    s.at(3.2, () => { V.hidden = true; });
    s.at(5.2, () => { api.bubble('SCOOT OVER, BILL.', A.x, F - 160, { fill: 'gold', size: 12, life: 1.6 }); });
    s.at(6.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      stones = stones > 0 ? Math.min(1, stones + dt * 2) : 0;
      if (t > 3.0) mound = Math.min(1, (t - 3.0) / 1.4);
      if (t < 1.4) { walkTo(A, V.x - A.face * 90 * k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.8) { A.scriptPose = P({ hy: 6, lean: 0.1, head: 0.05, aF: [0.95, 0.55], aB: [0.4, 0.5], fF: [14, 0], fB: [-14, 0] }); return; }
      A.scriptPose = t > 5.0 ? PS.win(A.t) : PS.stance(A.t);
    };
  };

  // ---------- stage fatalities: uppercut into the pit ----------
  // a fall into the scene under the arena, landing on rock or rubble
  // soft: the body lands in a heap and breaks (blood and a few bones) instead of bursting apart
  function pitFall(kind, landY, landSfx, soft) {
    return (s, A, V, api) => {
      const PS = api.PS;
      let by = -40, bvy = 0, landed = false;
      const bx = () => api.W * 0.5;
      const BROKE = P({ rot: -PI / 2, hyA: 6, aF: [2.7, -1.2], aB: [-0.9, 1.6], lF: [1.9, -1.4], lB: [-0.7, 2.3], head: 1.1 });
      api.sfx('big'); FX.blood(V.x, V.y - 80, 40, A.face, 1.6);
      s.at(0.75, () => {
        FX.reset();
        api.scene((g, W) => {
          STAGES.drawBelow(g, W, s.t, kind);
          FX.drawDecals(g); FX.drawGibs(g);
          const f = { def: V.def, d: V.d, x: bx(), y: landed ? landY + 2 : by, face: 1, t: s.t, st: { dead: landed, wounds: V.st2.wounds } };
          R.draw(g, f, landed ? BROKE : PS.air(s.t * 9), landed ? { flat: 0.7, gore: true } : {});
          FX.drawParts(g);
        });
      });
      s.at(1.0, () => api.sfx('scream'));
      s.at(3.9, () => { api.scene(null); FX.reset(); V.hidden = true; A.scriptPose = PS.win(A.t); });
      s.at(4.6, () => { s.done = true; });
      s.tick = (t, dt) => {
        if (t < 0.75) { V.y += -900 * dt; V.x += A.face * 40 * dt; V.scriptPose = PS.air(t * 12); A.scriptPose = PS.up1 || PS.stance(A.t); return; }
        if (!landed) {
          bvy += 1300 * dt; by += bvy * dt;
          if (by >= landY) {
            by = landY; landed = true; api.sfx('splat'); api.sfx('crunch'); api.sfx(landSfx); api.shake(10); api.flash();
            if (soft) { FX.dust(bx(), landY, 18); FX.burst(bx(), landY - 4, 6, ['bone', 'tooth', 'chunk'], 0.6); } else FX.burst(bx(), landY - 10, 24, ['chunk', 'bone', 'guts', 'skullfrag', 'eye', 'brain', 'bone', 'tooth'], 1.3);
            FX.blood(bx(), landY - 6, 140, 0, 1.8, 1.2);
          }
        }
      };
    };
  }
  // THE TNT AREA: down into the blasted bunker, onto the rubble and the rebar
  S.crater = pitFall('crater', 228, 'clang', true);
  // BIG BEND TUNNEL: off the railbed and down onto the rocks of the Greenbrier River
  S.greenbrier = pitFall('greenbrier', 198, 'thud');
  // VAN METER MINE: down the shaft onto the mine-car rails
  S.mineshaft = pitFall('mineshaft', 206, 'clang');
  // RED RIVER SAWMILL: down through the slot onto the spinning saw
  S.sawpit = pitFall('sawpit', 140, 'slash');
  // FULK LAKE and BULWAGGA BAY: down to the lake bottom, among the weeds
  S.fulklake = pitFall('fulklake', 210, 'thud');
  S.champlain = pitFall('champlain', 210, 'thud');
  return S;
}, { noCenter: ['crater', 'greenbrier', 'mineshaft', 'sawpit', 'fulklake', 'champlain'] });
