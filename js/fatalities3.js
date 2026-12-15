// Legendary Kombat: fatalities for the five new-body fighters (Busco, Champ, the Hodag, Flatwoods, the Nightcrawler).
'use strict';
FATAL.add(K => {
  const { R, P, PI, rnd, lerp, ease, walkTo, J, prop, headGib } = K;
  const S = {};
  const GIBS = ['chunk', 'bone', 'guts', 'heart', 'lung', 'kidney', 'liver', 'stomach', 'brain', 'eye', 'tooth', 'skullfrag'];
  function burst(V, api, power = 1.3, n = 30, head = true) {
    const c = J(V, 'chest'); V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(12); api.flash();
    FX.blood(c[0], c[1], 120, 0, 1.8, 1.2); FX.burst(c[0], c[1], n, GIBS, power);
    if (head) headGib(V, c[0], c[1] - 30, { vx: rnd(-200, 200), vy: -520 });
  }
  const say = (api, A, str, fill = 'gold', size = 12, life = 1.6) => api.bubble(str, A.x, api.FLOOR - 170, { fill, size, life });
  // rearing up: every fatality pose stands on the hind legs, so the four-legged fighters rise for the kill
  const rear = (t, o = {}) => P(Object.assign({ hy: 6, lean: 0.2, head: 0.1, aF: [1.4, 0.6], aB: [1.2, 0.7], fF: [14, 0], fB: [-14, 0] }, o));

  // ---------- BEAST OF BUSCO: Turtle Soup ----------
  // Drops the foe in a Turtle Days festival kettle, stirs, ladles out a skull.
  S.busco_soup = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, kx = V.x; let pot = 0, inPot = false, ladle = null;
    prop({ layer: 'front', draw(g) {
      if (pot <= 0) return; const a = Math.min(1, pot);
      g.globalAlpha = a;
      for (let i = 0; i < 7; i++) { const h = 10 + Math.sin(s.t * 16 + i) * 4; g.fillStyle = i % 2 ? 'rgba(255,140,30,0.85)' : 'rgba(255,210,80,0.8)'; g.beginPath(); g.moveTo(kx - 30 + i * 10, F); g.lineTo(kx - 26 + i * 10, F - h); g.lineTo(kx - 22 + i * 10, F); g.fill(); }
      g.fillStyle = '#1a1a1e'; g.beginPath(); g.moveTo(kx - 46, F - 70); g.lineTo(kx + 46, F - 70); g.quadraticCurveTo(kx + 50, F - 10, kx, F - 8); g.quadraticCurveTo(kx - 50, F - 10, kx - 46, F - 70); g.fill();
      g.fillStyle = '#3a3a40'; g.fillRect(kx - 50, F - 74, 100, 6);
      if (inPot) { g.fillStyle = '#6a1010'; g.beginPath(); g.ellipse(kx, F - 71, 44, 4, 0, 0, PI * 2); g.fill(); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(200,120,100,0.6)'; g.beginPath(); g.arc(kx - 30 + ((s.t * 30 + i * 20) % 60), F - 72, 2, 0, PI * 2); g.fill(); } }
      g.globalAlpha = 1;
      // the ladle comes up out of the kettle with a big skull in its bowl, held just over the rim (gone once the fatality ends)
      if (ladle && !s.done) { const h = J(A, 'handFx'), u = Math.min(1, (s.t - 4.4) / 0.6), bx = kx - A.face * 8, by = F - 72 - u * 30;
        R.line(g, h[0], h[1], bx, by, '#6a6a70', 3); g.fillStyle = '#5a5a60'; g.beginPath(); g.ellipse(bx, by + 4, 16, 6, 0, 0, PI); g.fill();
        R.skull(g, bx, by - 4, 13, 0, V.def.skull); g.fillStyle = 'rgba(110,14,14,0.8)'; for (let i = 0; i < 3; i++) g.fillRect(bx - 8 + i * 7, by + 4, 2, 4 + i * 2); }
    } });
    s.at(0.4, () => { pot = 0.01; api.sfx('fire'); });
    s.at(1.8, () => { inPot = true; V.hidden = true; api.sfx('splat'); FX.blood(kx, F - 74, 50, 0, 1.2); api.sfx('scream'); });
    for (let i = 0; i < 5; i++) s.at(2.4 + i * 0.4, () => api.sfx('slurp'));
    s.at(4.4, () => { ladle = true; api.sfx('ding'); say(api, A, 'TURTLE SOUP.', 'gold'); });
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (pot > 0) pot += dt * 2;
      if (t < 1.0) { walkTo(A, kx - A.face * 70 * A.d.k, dt, api, 100); V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.walk(t * 8); return; }
      // an easy lift and drop into the kettle: no tumbling, just a limp body sliding in feet first
      if (t < 1.8) { const u = (t - 1.0) / 0.8, e = u * u * (3 - 2 * u); V.y = F - Math.sin(e * PI) * 70; V.x = kx; V.scriptPose = PS.dizzy(V.t); V.ro.noShadow = true; A.scriptPose = rear(t, { aF: [2.6, 0.2], aB: [2.4, 0.3] }); return; }
      // stirring, then reaching over the kettle to hold the ladle up
      A.scriptPose = t < 4.4 ? rear(t, { aF: [1.8 + Math.sin(t * 5) * 0.5, 0.6], aB: [1.4, 0.7] }) : rear(t, { aF: [1.75, 0.3], aB: [1.4, 0.7] });
    };
  };

  // ---------- BEAST OF BUSCO: Miss Turtle Days ----------
  // Bites off the foe's head and crowns it with the pageant tiara and sash.
  S.busco_tiara = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let crown = null;
    prop({ layer: 'front', draw(g) {
      if (!crown) return; const x = crown.x, y = crown.y;
      R.drawHeadAt(g, { def: V.def, d: V.d }, x, y, 0, 1.1, { t: s.t, dead: true });
      g.fillStyle = '#e8d070'; g.beginPath(); g.moveTo(x - 10, y - 26); for (let i = 0; i < 5; i++) { g.lineTo(x - 10 + i * 5, y - 32 - (i % 2) * 5); g.lineTo(x - 7.5 + i * 5, y - 26); } g.closePath(); g.fill(); R.ball(g, x, y - 34, 1.6, '#e84060');
      g.save(); g.translate(x, y + 8); g.rotate(-0.4); g.fillStyle = '#e8e4f0'; g.fillRect(-20, -4, 40, 8); g.fillStyle = '#a81c3a'; g.font = '5px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('MISS TURTLE DAYS', 0, 2); g.restore();
    } });
    A.ro.top = true;
    s.at(1.0, () => { api.sfx('chomp'); api.sfx('crunch'); const h = J(V, 'head'); V.ro.noHead = true; FX.blood(h[0], h[1], 90, A.face, 1.5); api.shake(10); });
    s.at(1.8, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(2.6, () => { const h = J(A, 'head'); crown = { x: h[0] + A.face * 30, y: F - 30 }; api.sfx('ding'); });
    s.at(3.4, () => say(api, A, 'THE CROWN IS YOURS.', 'gold', 11));
    s.at(5.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { walkTo(A, V.x - A.face * 22 * A.d.k, dt, api, 110); V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.walk(t * 8); return; }
      A.scriptPose = rear(t, { head: 0.5, jaw: t < 1.6 ? 1 : 0, lean: 0.4 });
      if (t < 1.8) { V.scriptPose = PS.dizzy(V.t); if (t > 1.0) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); } }
    };
  };

  // ---------- CHAMP: The 1977 Photo ----------
  // A camera flash goes off, and all that's left of the foe is a blurry dark hump in a photograph.
  S.champ_photo = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let photo = 0;
    prop({ layer: 'front', draw(g) {
      if (photo <= 0) return; const x = api.cam + api.W / 2, y = F - 110, sc = ease(Math.min(1, photo));
      g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(0.05);
      g.fillStyle = '#f0ece0'; g.fillRect(-70, -60, 140, 120); g.fillStyle = '#5a6a70'; g.fillRect(-62, -52, 124, 90);
      g.fillStyle = '#3a4a52'; g.fillRect(-62, -6, 124, 44); g.fillStyle = 'rgba(20,20,20,0.85)'; g.beginPath(); g.ellipse(-6, -4, 24, 8, 0, PI, 0); g.fill(); g.fillRect(14, -26, 5, 22); g.beginPath(); g.ellipse(20, -26, 6, 3, 0.3, 0, PI * 2); g.fill();
      g.fillStyle = 'rgba(140,10,20,0.6)'; g.beginPath(); g.ellipse(-6, 4, 30, 3, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#3a3a3a'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('LAKE CHAMPLAIN, JULY 1977', 0, 52); g.restore();
    } });
    s.at(1.2, () => { api.sfx('ding'); api.flash(); api.flash(); api.shake(4); });
    s.at(1.3, () => burst(V, api, 1.4, 30));
    s.at(2.2, () => { photo = 0.01; A.hidden = true; api.sfx('whoosh'); });
    s.at(3.2, () => api.bubble('INCONCLUSIVE.', api.cam + api.W / 2, F - 190, { fill: 'gold', size: 12 }));
    s.at(5.2, () => { s.done = true; });
    s.tick = (t, dt) => { if (photo > 0) photo += dt * 1.6; if (t < 1.2) { A.scriptPose = rear(t, { lean: 0, head: -0.2 }); V.scriptPose = PS.dizzy(V.t); } };
  };

  // ---------- CHAMP: Sighting Board ----------
  // Drags the foe under the lake, and a new line gets painted on the Port Henry sightings billboard.
  S.champ_board = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let board = 0, under = 0;
    prop({ layer: 'front', draw(g) {
      if (under > 0) { g.fillStyle = 'rgba(10,20,24,0.95)'; g.fillRect(V.x - 80, F + 2 - under * 6, 160, 80); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(180,210,210,0.5)'; g.beginPath(); g.arc(V.x + rnd(-40, 40), F - 4 - rnd(0, 20) * under, 2, 0, PI * 2); g.stroke(); } }
      if (board <= 0) return; const x = api.cam + api.W / 2, y = F - 150, a = Math.min(1, board);
      g.globalAlpha = a; g.fillStyle = '#e8e4d8'; g.fillRect(x - 90, y - 40, 180, 84); g.fillStyle = '#1a3a4a'; g.font = '11px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('CHAMP SIGHTINGS', x, y - 26);
      g.fillStyle = 'rgba(30,40,50,0.6)'; for (let i = 0; i < 5; i++) g.fillRect(x - 80, y - 18 + i * 8, 100 + (i * 31) % 50, 2);
      g.fillStyle = '#8a0a10'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'left'; g.fillText(('1 ' + (V.def.short || V.def.name) + '. NEVER SEEN AGAIN.').slice(0, Math.floor((board - 0.5) * 40)), x - 80, y + 32); g.globalAlpha = 1;
    } });
    A.ro.top = true;
    s.at(1.0, () => { api.sfx('chomp'); FX.blood(V.x, F - 70, 40, A.face, 1.2); });
    s.at(1.6, () => { api.sfx('splat'); api.sfx('scream'); });
    s.at(3.6, () => { V.hidden = true; A.hidden = true; api.sfx('gulp'); FX.blood(V.x, F - 2, 80, 0, 0.8); });
    s.at(4.2, () => { board = 0.01; });
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (board > 0) board += dt * 1.2;
      if (t < 0.9) { walkTo(A, V.x - A.face * 30 * A.d.k, dt, api, 100); V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.walk(t * 8); return; }
      if (t < 3.6) { under = Math.min(1, (t - 1.4) / 2); A.ro.dy = under * 120; V.ro.dy = under * 130; A.ro.noShadow = V.ro.noShadow = true; A.scriptPose = rear(t, { jaw: 1, head: 0.5, lean: 0.4 }); V.scriptPose = P({ hy: 0, lean: -0.2, head: -0.6, aF: [3.0 + Math.sin(t * 16) * 0.2, 0.2], aB: [2.9 - Math.sin(t * 16) * 0.2, 0.3], fF: [8, -8], fB: [-8, -6] }); }
    };
  };

  // ---------- THE HODAG: White Bulldog Sunday ----------
  // Checks the calendar, sees it's Sunday, eats the foe anyway.
  S.hodag_sunday = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let cal = 0;
    prop({ layer: 'front', draw(g) {
      if (cal <= 0 || cal > 2.4) return; const x = A.x + A.face * 10, y = F - 170;
      g.fillStyle = '#f0ece0'; g.fillRect(x - 24, y - 20, 48, 46); g.fillStyle = '#a81c1c'; g.fillRect(x - 24, y - 20, 48, 12); g.fillStyle = '#fff'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('SUNDAY', x, y - 11); g.fillStyle = '#1a1a1a'; g.font = '18px Anton, Impact, sans-serif'; g.fillText('7', x, y + 18);
    } });
    A.ro.top = true;
    s.at(0.6, () => { cal = 0.01; api.sfx('blip'); });
    s.at(1.6, () => say(api, A, 'NOT A BULLDOG. CLOSE ENOUGH.', 'white', 10));
    for (let i = 0; i < 8; i++) s.at(2.8 + i * 0.28, () => { api.sfx(i % 2 ? 'chomp' : 'gnaw'); const c = J(V, 'chest'); FX.blood(c[0], c[1], 20, A.face, 1.2); if (i % 2) FX.gib(GIBS[i], c[0], c[1], rnd(-200, 200), rnd(-400, -200), { trail: true }); if (i === 3) V.ro.noArmF = true; });
    s.at(5.2, () => { burst(V, api, 1.0, 16); api.sfx('gulp'); });
    s.at(6.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (cal > 0) cal += dt;
      if (t < 2.6) { A.scriptPose = rear(t, { head: 0.3 }); V.scriptPose = PS.dizzy(V.t); if (t > 2.0) walkTo(A, V.x - A.face * 22 * A.d.k, dt, api, 120); return; }
      A.scriptPose = rear(t, { jaw: Math.abs(Math.sin(t * 10)), head: 0.6, lean: 0.5, aF: [1.6 + Math.sin(t * 18) * 0.5, 0.6] });
      if (t < 5.2) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-2, 2); }
    };
  };

  // ---------- THE HODAG: Dynamite ----------
  // The 1893 hunters needed dynamite to kill one, so it lights a stick and stuffs it in the foe.
  S.hodag_dynamite = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let fuse = -1;
    prop({ layer: 'front', draw(g) {
      if (fuse < 0 || V.hidden) return; const c = J(V, 'belly');
      g.fillStyle = '#b81c1c'; g.fillRect(c[0] - 3, c[1] - 12, 6, 14); g.fillStyle = '#e8d8b0'; g.fillRect(c[0] - 3, c[1] - 10, 6, 2);
      R.line(g, c[0], c[1] - 12, c[0], c[1] - 12 - 14 * fuse, '#c8b070', 0.8); g.fillStyle = Math.random() < 0.5 ? '#ffe080' : '#ff8020'; g.beginPath(); g.arc(c[0], c[1] - 12 - 14 * fuse, 2.4, 0, PI * 2); g.fill();
    } });
    s.at(1.0, () => { api.sfx('fire'); const h = J(A, 'head'); FX.fire(h[0] + A.face * 12, h[1], 6, 1); });
    s.at(1.6, () => { fuse = 1; api.sfx('squish'); });
    s.at(1.8, () => { A.face = -A.face; });
    s.at(3.8, () => { A.face = -A.face; const c = J(V, 'belly'); FX.fire(c[0], c[1], 24, 2); FX.puff(c[0], c[1] - 10, 'rgba(70,64,60,0.85)', 20, 8); api.sfx('boom'); burst(V, api, 1.7, 36); });
    s.at(4.6, () => say(api, A, 'THAT IS HOW THEY GOT ME.', 'white', 10));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.4) { walkTo(A, V.x - A.face * 26 * A.d.k, dt, api, 110); A.scriptPose = rear(t); V.scriptPose = PS.dizzy(V.t); return; }
      V.scriptPose = PS.dizzy(V.t * 0.3);
      if (t > 1.8 && t < 3.8) { fuse = Math.max(0, 1 - (t - 1.8) / 2); A.x += A.face * 50 * dt; A.wph = (A.wph || 0) + dt * 9; A.scriptPose = PS.walk(A.wph); return; }
      A.scriptPose = t > 3.8 ? PS.win(A.t) : rear(t);
    };
  };

  // ---------- FLATWOODS MONSTER: Abduction ----------
  // A light beam lifts the foe up; a bag of bones drops back down.
  S.flat_abduction = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, bx = V.x; let beam = 0, bag = null;
    prop({ layer: 'back', draw(g) { if (beam <= 0) return; const a = Math.min(1, beam), gr = g.createLinearGradient(0, 0, 0, F); gr.addColorStop(0, `rgba(180,255,200,${0.1 * a})`); gr.addColorStop(1, `rgba(180,255,200,${0.4 * a})`); g.fillStyle = gr; g.beginPath(); g.moveTo(bx - 14, 0); g.lineTo(bx + 14, 0); g.lineTo(bx + 46, F); g.lineTo(bx - 46, F); g.fill(); } });
    prop({ layer: 'front', draw(g) { if (!bag) return; g.fillStyle = '#8a7a58'; g.beginPath(); g.ellipse(bx, bag.y - 10, 14, 12, 0, 0, PI * 2); g.fill(); R.line(g, bx - 4, bag.y - 22, bx + 4, bag.y - 26, '#5a4a30', 2); R.skull(g, bx + 8, bag.y - 22, 4, 0.4, V.def.skull); R.line(g, bx - 10, bag.y - 18, bx - 16, bag.y - 26, '#e8e0d0', 2); } });
    s.at(0.6, () => { beam = 0.01; api.sfx('hiss'); });
    s.at(1.4, () => api.sfx('scream'));
    s.at(3.0, () => { V.hidden = true; api.sfx('whoosh'); });
    s.at(4.0, () => { bag = { y: -40, vy: 0 }; });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (beam > 0) beam = Math.min(1, beam + dt * 2) * (t > 4.6 ? Math.max(0, 1 - (t - 4.6)) : 1);
      A.scriptPose = P({ hy: 4, lean: -0.1, head: -0.3, aF: [2.6, 0.3], aB: [2.4, 0.4], fF: [10, 0], fB: [-10, 0] });
      if (t > 1.0 && t < 3.0) { V.y = F - (t - 1.0) * 120; V.x = bx; V.scriptPose = PS.air(t * 4); V.ro.noShadow = true; }
      else if (t <= 1.0) V.scriptPose = PS.dizzy(V.t);
      if (bag) { bag.vy += 900 * dt; bag.y = Math.min(F, bag.y + bag.vy * dt); if (bag.y >= F && !bag.landed) { bag.landed = true; api.sfx('crunch'); api.shake(6); FX.dust(bx, F, 10); } }
    };
  };

  // ---------- FLATWOODS MONSTER: Under the Skirt ----------
  // Claws pull the foe under the skirt; it bulges; a clean skeleton drops out.
  S.flat_skirt = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    s.at(1.4, () => { V.hidden = true; api.sfx('scream'); });
    for (let i = 0; i < 8; i++) s.at(1.8 + i * 0.3, () => { api.sfx(i % 2 ? 'crunch' : 'squish'); FX.blood(A.x + rnd(-20, 20), F - 4, 16, rnd(-1, 1), 0.8); });
    s.at(4.4, () => { V.hidden = false; V.x = A.x - A.face * 40; V.y = F; V.ro.skeleton = true; V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.sfx('crunch'); });
    s.at(5.0, () => say(api, A, 'CLEAN.', 'white'));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.4) { walkTo(A, V.x - A.face * 10, dt, api, 70); const u = Math.max(0, (t - 0.8) / 0.6); V.ro.dy = u * 30; V.ro.scale = 1 - u * 0.3; V.scriptPose = PS.dizzy(V.t); A.scriptPose = P({ hy: 4, lean: 0.2, head: 0.1, aF: [0.4, 1.4], aB: [0.4, 1.4], fF: [10, 0], fB: [-10, 0] }); return; }
      A.ro.dx = t < 4.4 ? Math.sin(t * 30) * 2 : 0; A.ro.scale = t < 4.4 ? 1 + Math.abs(Math.sin(t * 6)) * 0.05 : 1;
      A.scriptPose = PS.stance(A.t);
    };
  };

  // ---------- FRESNO NIGHTCRAWLER: Wear Them ----------
  // Climbs into the foe like a pair of pants and strolls off inside them.
  S.crawler_wear = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let worn = false;
    prop({ layer: 'front', draw(g) { if (!worn) return; const n = J(V, 'neck'); R.ball(g, n[0], n[1] - 6, 6, '#f0f0ec'); g.fillStyle = 'rgba(20,20,20,0.6)'; g.fillRect(n[0] + V.face * 2, n[1] - 7, 2.4 * V.face, 1.2); } });
    s.at(1.0, () => { api.sfx('squish'); api.sfx('crunch'); const c = J(V, 'belly'); FX.blood(c[0], c[1], 60, 0, 1.2); });
    s.at(1.6, () => { worn = true; A.hidden = true; V.ro.noHead = true; api.sfx('splat'); FX.burst(V.x, F - 120, 10, ['brain', 'skullfrag', 'eye'], 0.9); });
    s.at(3.2, () => api.bubble('A PERFECT FIT.', V.x, F - 150, { fill: 'white', size: 12 }));
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 8, dt, api, 90); V.scriptPose = PS.dizzy(V.t); return; }
      if (!worn) { A.scriptPose = PS.stance(A.t); return; }
      // the loser's body, headless, walks off on its own with the Nightcrawler's little head poking out of the neck
      V.x += -V.face * 50 * dt; V.wph = (V.wph || 0) + dt * 6; V.scriptPose = PS.walk(V.wph); V.st2.dead = false;
      const n = J(V, 'neck'); if (Math.random() < 0.3) FX.blood(n[0], n[1], 2, 0, 0.3);
      A.x = V.x; A.y = F;
    };
  };

  return S;
});
