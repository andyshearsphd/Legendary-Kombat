// Legendary Kombat: fatalities for phases 2 and 3, the bosses' fatalities and their death scenes.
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
  const zoomIn = (api, V, z = 1.3) => { const c = J(V, 'chest'); api.zoom(z, c[0], c[1]); };
  const near = (s, A, V, api, dist, t1, sp = 120) => { if (s.t < t1) { walkTo(A, V.x - A.face * dist * A.d.k, 1 / 60, api, sp); return true; } return false; };
  const say = (api, A, str, fill = 'gold', size = 12, life = 1.6) => api.bubble(str, A.x, api.FLOOR - 170, { fill, size, life });
  // a 1980s sedan in profile, for the Lizard Man
  function car(g, x, y, dir, c = '#2a3a5a', lights = true) {
    g.save(); g.translate(x, y); g.scale(dir, 1);
    g.fillStyle = c; g.beginPath(); g.moveTo(-70, 0); g.lineTo(-68, -20); g.lineTo(-38, -22); g.lineTo(-24, -38); g.lineTo(28, -38); g.lineTo(44, -22); g.lineTo(72, -20); g.lineTo(74, 0); g.closePath(); g.fill();
    g.fillStyle = 'rgba(160,190,210,0.35)'; g.fillRect(-20, -35, 22, 11); g.fillRect(6, -35, 20, 11); g.fillStyle = '#c8ccd4'; g.fillRect(-70, -4, 144, 2);
    g.fillStyle = '#0a0a0a'; for (const wx of [-44, 48]) { g.beginPath(); g.arc(wx, 0, 10, 0, PI * 2); g.fill(); }
    if (lights) { g.fillStyle = '#fff8d0'; g.fillRect(70, -17, 4, 5); const gr = g.createLinearGradient(74, 0, 260, 0); gr.addColorStop(0, 'rgba(255,250,210,0.45)'); gr.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(74, -17); g.lineTo(260, -40); g.lineTo(260, 10); g.lineTo(74, -11); g.fill(); }
    g.restore();
  }

  // ---------- CHUPACABRA: Juice Box ----------
  // Bites the neck and sucks the foe down to a dry husk, then crumples it.
  S.chupa_juice = (s, A, V, api) => {
    const PS = api.PS; A.ro.top = true;
    s.at(1.0, () => { api.sfx('chomp'); zoomIn(api, V); const n = J(V, 'neck'); FX.blood(n[0], n[1], 30, A.face, 1); });
    for (let i = 0; i < 6; i++) s.at(1.4 + i * 0.4, () => api.sfx('slurp'));
    s.at(4.0, () => { api.zoom(1); V.ro.char = true; api.sfx('creak'); });
    s.at(4.6, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('crunch'); FX.puff(V.x, api.FLOOR - 10, 'rgba(120,100,80,0.6)', 14, 5); });
    s.at(5.2, () => { const c = J(V, 'chest'); FX.burst(c[0], api.FLOOR - 6, 10, ['bone', 'skullfrag'], 0.5); V.hidden = true; FX.puff(V.x, api.FLOOR - 6, 'rgba(140,120,100,0.7)', 20, 6); say(api, A, 'AHHH.', 'blood'); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 18, 0.9, 150)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 4.6) { A.scriptPose = P({ hy: 4, lean: 0.6, head: 0.6, jaw: 0.8, aF: [1.6, 1.0], aB: [1.4, 1.1], fF: [14, 0], fB: [-16, 0] }); V.scriptPose = PS.dizzy(V.t * 0.2); V.ro.scale = lerp(1, 0.86, Math.min(1, Math.max(0, (t - 1.4) / 2.4))); return; }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- CHUPACABRA: Mange ----------
  // Strips the foe's skin and hair off until they look like a Texas mange coyote.
  S.chupa_mange = (s, A, V, api) => {
    const PS = api.PS;
    for (let i = 0; i < 8; i++) s.at(1.1 + i * 0.3, () => { const c = J(V, i % 2 ? 'chest' : 'head'); api.sfx(i % 2 ? 'slash' : 'squish'); FX.blood(c[0], c[1], 18, A.face, 1); FX.gib('chunk', c[0], c[1], rnd(-260, 260), rnd(-420, -200), { trail: true }); if (i === 3) V.ro.gore = true; });
    s.at(3.6, () => { V.ro.skeleton = true; V.ro.gore = true; api.sfx('crunch'); api.flash(); api.shake(8); });
    s.at(4.4, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); say(api, A, 'MANGY.', 'blood'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 28, 1.0, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t > 4.4 ? PS.win(A.t) : P({ hy: 6, lean: 0.35, head: 0.2, jaw: 0.5, aF: [1.6 + Math.sin(t * 24) * 0.7, 0.5], aB: [1.4 - Math.sin(t * 24) * 0.7, 0.5], fF: [15, 0], fB: [-15, 0] });
      if (t < 4.4) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-1.5, 1.5); }
    };
  };

  // ---------- SKUNK APE: Fumigated ----------
  // One big whiff melts the foe's flesh off the bone.
  S.skunk_fumigated = (s, A, V, api) => {
    const PS = api.PS;
    s.at(0.8, () => { A.face = -A.face; api.sfx('fart'); });
    for (let i = 0; i < 10; i++) s.at(1.0 + i * 0.12, () => FX.puff(lerp(A.x, V.x, i / 10), api.FLOOR - 60 - rnd(0, 40), 'rgba(110,150,50,0.55)', 3, 8));
    s.at(1.8, () => { api.sfx('scream'); zoomIn(api, V, 1.2); });
    s.at(2.6, () => { V.ro.gore = true; api.sfx('squish'); FX.blood(V.x, api.FLOOR - 60, 60, 0, 0.6); });
    s.at(3.4, () => { V.ro.skeleton = true; api.sfx('splat'); FX.blood(V.x, api.FLOOR - 10, 80, 0, 0.5); api.shake(6); });
    s.at(4.4, () => { api.zoom(1); V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('crunch'); A.face = -A.face; say(api, A, '*SNIFF*', 'white'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 40, 0.8)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t > 0.8 && t < 2.2 ? P({ hy: 10, lean: 0.5, head: -0.3, aF: [0.4, 0.4], aB: [0.4, 0.4], fF: [14, 0], fB: [-14, 0] }) : PS.stance(A.t);
      if (t < 4.4) { V.scriptPose = PS.dizzy(V.t); if (t > 2.4 && Math.random() < 0.5) FX.blood(V.x + rnd(-10, 10), api.FLOOR - rnd(20, 90), 1, 0, 0.2); }
    };
  };

  // ---------- SKUNK APE: Apple in the Mouth ----------
  // Jams an apple in the foe's mouth and roasts them on a spit over a swamp fire.
  S.skunk_apple = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, fx = V.x; let fire = 0, spit = false;
    prop({ layer: 'front', draw(g) {
      if (fire > 0) { for (let i = 0; i < 6; i++) { const h = 14 + Math.sin(s.t * 18 + i) * 6; g.fillStyle = i % 2 ? 'rgba(255,140,30,0.85)' : 'rgba(255,210,80,0.8)'; g.beginPath(); g.moveTo(fx - 24 + i * 9, F); g.lineTo(fx - 20 + i * 9, F - h * fire); g.lineTo(fx - 16 + i * 9, F); g.fill(); } g.fillStyle = '#3a2414'; g.fillRect(fx - 30, F - 4, 60, 4); }
      if (spit) { R.line(g, fx - 40, F - 52, fx - 40, F, '#3a2414', 3); R.line(g, fx + 40, F - 52, fx + 40, F, '#3a2414', 3); R.line(g, fx - 50, F - 50, fx + 50, F - 50, '#6a6a70', 2); }
    } });
    s.at(1.0, () => { const h = J(V, 'head'); api.sfx('squish'); FX.gib('chunk', h[0], h[1], 0, -40, { draw: gg => R.ball(gg, 0, 0, 4, '#a8241a') }); });
    s.at(1.6, () => { fire = 0.01; api.sfx('fire'); });
    s.at(2.2, () => { spit = true; V.scriptPose = P({ rot: -PI / 2, hy: 0, aF: [3.1, 0], aB: [3.1, 0], lF: [0.1, 0], lB: [-0.1, 0], head: 0 }); V.snapPose = true; api.sfx('thud'); });
    s.at(4.4, () => { V.ro.char = true; api.sfx('fire'); });
    s.at(5.4, () => say(api, A, 'SUPPER.', 'gold'));
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      fire = fire > 0 ? Math.min(1, fire + dt) : 0;
      if (near(s, A, V, api, 30, 0.9)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.2) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); return; }
      V.x = fx; V.y = F - 40; V.ro.noShadow = true; V.ro.dx = 0; V.ro.dy = Math.sin(t * 3) * 2;
      A.x = fx - A.face * 60; A.scriptPose = P({ hy: 8, lean: 0.2, head: 0.1, aF: [1.5 + Math.sin(t * 3) * 0.4, 0.8], aB: [1.3, 0.9], fF: [14, 0], fB: [-14, 0] });
      if (Math.random() < 0.3) FX.puff(fx + rnd(-30, 30), F - 50, 'rgba(70,64,60,0.6)', 1, 4);
    };
  };

  // ---------- JACKALOPE: Mounted ----------
  // Hangs the foe's head on a plaque with antlers screwed on.
  S.jack_mounted = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let plaque = null;
    prop({ layer: 'front', draw(g) {
      if (!plaque) return; const x = plaque.x, y = plaque.y;
      g.fillStyle = '#5a3418'; g.beginPath(); g.moveTo(x - 30, y - 30); g.lineTo(x + 30, y - 30); g.lineTo(x + 24, y + 30); g.lineTo(x - 24, y + 30); g.closePath(); g.fill(); g.strokeStyle = '#3a2010'; g.lineWidth = 2; g.stroke();
      R.drawHeadAt(g, { def: V.def, d: V.d }, x, y + 16, 0, 1.1, { t: s.t, dead: true });
      for (const sd of [-1, 1]) { g.save(); g.translate(x + sd * 10, y - 18); g.scale(sd, 1); g.strokeStyle = '#d8c8a8'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(6, -10, 4, -22); g.moveTo(3, -8); g.lineTo(12, -12); g.moveTo(5, -15); g.lineTo(12, -22); g.stroke(); g.restore(); }
      g.fillStyle = '#d8b048'; g.fillRect(x - 14, y + 22, 28, 6); g.fillStyle = '#2a1a08'; g.font = '5px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('TROPHY', x, y + 26.6);
    } });
    s.at(1.2, () => { const h = J(V, 'head'); V.ro.noHead = true; api.sfx('crunch'); api.sfx('splat'); FX.blood(h[0], h[1], 80, A.face, 1.5); api.shake(8); });
    s.at(2.0, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(2.6, () => { plaque = { x: api.cam + api.W / 2, y: F - 150 }; api.sfx('clang'); api.sfx('clang'); });
    s.at(3.4, () => say(api, A, 'TROPHY.', 'gold'));
    s.at(5.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 22, 1.0, 160)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t < 1.4 ? PS.up1 || PS.stance(A.t) : PS.win(A.t);
      if (t < 2.0) { V.scriptPose = PS.dizzy(V.t); if (t > 1.2) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); } }
    };
  };

  // ---------- JACKALOPE: Wish You Were Here ----------
  // Flattens the foe into a classic jackalope postcard: the jackalope posed front and center, the flattened foe under it.
  S.jack_postcard = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let card = 0;
    prop({ layer: 'front', draw(g) {
      if (card <= 0) return; const x = api.cam + api.W / 2, y = F - 110, sc = ease(Math.min(1, card));
      g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(-0.06);
      // a linen-style card: a sunset prairie, the jackalope itself posed big in the middle on a rock, a banner title
      g.fillStyle = '#e8dcc0'; g.fillRect(-80, -50, 160, 100);
      const sky = g.createLinearGradient(0, -44, 0, 30); sky.addColorStop(0, '#3a6ab0'); sky.addColorStop(0.6, '#e8a050'); sky.addColorStop(1, '#c86030'); g.fillStyle = sky; g.fillRect(-74, -44, 148, 74);
      g.fillStyle = '#6a5030'; g.beginPath(); g.moveTo(-74, 30); g.lineTo(-74, 6); g.quadraticCurveTo(-30, -2, 0, 8); g.quadraticCurveTo(40, 0, 74, 10); g.lineTo(74, 30); g.fill();
      g.fillStyle = '#5a4a3a'; g.beginPath(); g.ellipse(0, 22, 30, 9, 0, PI, 0); g.fill();
      g.save(); g.translate(0, 18); g.scale(0.62, 0.62); R.draw(g, { def: A.def, d: A.d, x: 0, y: 0, face: 1, t: s.t, st: {} }, PS.stance(s.t), {}); g.restore();
      g.fillStyle = '#7a1a10'; g.fillRect(-60, -42, 120, 16); g.fillStyle = '#f0d870'; g.font = '11px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('THE JACKALOPE', 0, -30);
      g.save(); g.globalAlpha = 0.85; g.translate(0, 44); g.scale(0.55, 0.12); R.draw(g, { def: V.def, d: V.d, x: 0, y: 0, face: 1, t: 0, st: { dead: true } }, PS.stance(0), { gore: true }); g.restore();
      g.fillStyle = 'rgba(140,0,0,0.6)'; g.beginPath(); g.ellipse(0, 36, 60, 6, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#c8a040'; g.fillRect(52, -46, 22, 26); g.strokeStyle = '#7a5a20'; g.strokeRect(52, -46, 22, 26);
      g.restore();
    } });
    s.at(1.4, () => { api.sfx('thud'); api.sfx('splat'); api.shake(12); V.ro.flat = 0.12; FX.blood(V.x, F - 6, 120, 0, 1.4, 1.2); });
    s.at(2.6, () => { card = 0.01; api.sfx('whoosh'); V.hidden = true; });
    s.at(3.6, () => say(api, A, 'WISH YOU WERE HERE.', 'gold', 11));
    s.at(5.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.4) { const u = t / 1.4; A.x = lerp(A.x, V.x, u * 0.08); A.y = api.FLOOR - Math.sin(u * PI) * 160; A.scriptPose = PS.air(t * 10); V.scriptPose = PS.dizzy(V.t); return; }
      A.y = api.FLOOR; A.scriptPose = PS.win(A.t);
      if (card > 0) card += dt * 1.6;
    };
  };

  // ---------- LIZARD MAN: Roadkill ----------
  // Throws the foe in front of headlights, and the car never stops.
  S.lizard_roadkill = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let cx = null;
    prop({ layer: 'front', draw(g) { if (cx != null) car(g, cx, F + 6, A.face > 0 ? -1 : 1, '#3a2a2a'); } });
    s.at(1.1, () => { api.sfx('whoosh'); });
    s.at(1.8, () => { api.sfx('horn'); cx = A.face > 0 ? api.cam + api.W + 120 : api.cam - 120; });
    s.at(2.4, () => { burst(V, api, 1.6, 34); api.sfx('thud'); });
    s.at(4.6, () => { say(api, A, 'NEVER STOPPED.', 'white'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 24, 0.9, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 1.8) { A.scriptPose = t < 1.1 ? PS.grab || PS.stance(A.t) : PS.toss || PS.stance(A.t); if (t > 1.1) { V.x += A.face * 160 * dt; V.y = F - Math.sin((t - 1.1) / 0.7 * PI) * 30; V.scriptPose = PS.air(t * 8); } else V.scriptPose = PS.dizzy(V.t); return; }
      if (cx != null) cx += (A.face > 0 ? -1 : 1) * 620 * dt;
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- LIZARD MAN: Hood Ornament ----------
  // Bolts the foe's head to a car hood and drives off.
  S.lizard_hood = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let cx = null, dir = A.face;
    prop({ layer: 'front', draw(g) {
      if (cx == null) return; car(g, cx, F + 6, dir, '#5a1a18', false);
      R.drawHeadAt(g, { def: V.def, d: V.d }, cx + dir * 54, F - 32, 0, 0.9, { t: s.t, dead: true }); g.fillStyle = '#c8ccd4'; g.fillRect(cx + dir * 54 - 2, F - 22, 4, 4);
      if (A.hidden) R.drawHeadAt(g, { def: A.def, d: A.d }, cx - dir * 4, F - 42, 0, 0.8, { t: s.t });
    } });
    s.at(1.1, () => { const h = J(V, 'head'); V.ro.noHead = true; api.sfx('crunch'); FX.blood(h[0], h[1], 80, A.face, 1.5); api.shake(8); });
    s.at(1.8, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); });
    s.at(2.4, () => { cx = A.x - dir * 60; api.sfx('thud'); });
    s.at(3.0, () => { api.sfx('clang'); api.sfx('clang'); });
    s.at(3.6, () => { A.hidden = true; api.sfx('horn'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 24, 1.0, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 1.8) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); if (t > 1.1) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], 0, 1); } return; }
      A.scriptPose = PS.stance(A.t);
      if (t > 3.6 && cx != null) cx += dir * 300 * dt;
    };
  };

  // ---------- LIZARD MAN: Million Dollar Reward ----------
  // Drags the foe in alive, tears them apart, and cashes the giant million-dollar radio-station check himself.
  S.lizard_reward = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let check = 0;
    prop({ layer: 'front', draw(g) {
      if (check <= 0) return; const h = J(A, 'handFx'), x = h[0] + A.face * 20, y = h[1] - 30;
      g.save(); g.translate(x, y); g.scale(Math.min(1, check), Math.min(1, check));
      g.fillStyle = '#e8f0e0'; g.fillRect(-60, -24, 120, 48); g.strokeStyle = '#2a5a2a'; g.lineWidth = 2; g.strokeRect(-58, -22, 116, 44);
      g.fillStyle = '#2a5a2a'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'left'; g.fillText('PAY TO THE ORDER OF', -52, -10); g.font = '10px Anton, Impact, sans-serif'; g.fillText('LIZARD MAN', -52, 2);
      g.textAlign = 'right'; g.font = '13px Anton, Impact, sans-serif'; g.fillText('$1,000,000', 54, 2); g.font = '7px Anton, Impact, sans-serif'; g.fillText('FOR CAPTURE, ALIVE', 54, 16);
      g.restore();
    } });
    s.at(1.0, () => { api.sfx('scream'); zoomIn(api, V); });
    const rip = (time, o, kind) => s.at(time, () => { const c = J(V, 'chest'); Object.assign(V.ro, o); api.sfx('splat'); api.sfx('crunch'); FX.blood(c[0], c[1], 40, A.face, 1.3); FX.gib(kind, c[0], c[1], rnd(-260, 260), -460, { trail: true }); });
    rip(1.6, { noArmF: true }, 'bone'); rip(2.2, { cutAnkles: true }, 'bone');
    s.at(2.8, () => { api.zoom(1); burst(V, api, 1.2, 24); });
    s.at(3.8, () => { check = 0.01; api.sfx('ding'); });
    s.at(4.4, () => say(api, A, 'CASHED.', 'gold', 13));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 26, 0.9, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (check > 0) check += dt * 2;
      A.scriptPose = t > 3.6 ? P({ hy: 6, lean: 0, head: -0.1, aF: [2.0, 0.6], aB: [0.6, 0.6], fF: [14, 0], fB: [-14, 0], jaw: 0.6 }) : P({ hy: 6, lean: 0.35, head: 0.2, jaw: 0.8, aF: [1.6 + Math.sin(t * 22) * 0.6, 0.5], aB: [1.4 - Math.sin(t * 22) * 0.6, 0.5], fF: [15, 0], fB: [-15, 0] });
      if (t < 2.8) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = rnd(-2, 2); }
    };
  };

  // ---------- POPE LICK MONSTER: Goats Eat Anything ----------
  // Chews up the whole foe and spits out their shoes and belt buckle.
  S.pope_eat = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; A.ro.top = true;
    for (let i = 0; i < 9; i++) s.at(1.2 + i * 0.3, () => { api.sfx(i % 2 ? 'chomp' : 'gnaw'); const h = J(A, 'head'); FX.blood(h[0], h[1], 10, A.face, 0.8); });
    s.at(1.2, () => zoomIn(api, A, 1.25));
    s.at(4.0, () => { V.hidden = true; api.sfx('gulp'); });
    s.at(4.6, () => { api.zoom(1); const h = J(A, 'head'); api.sfx('splat');
      for (let i = 0; i < 2; i++) FX.gib('chunk', h[0], h[1], A.face * rnd(120, 220), -260, { draw: g => { g.fillStyle = '#1a1410'; g.fillRect(-6, -2, 12, 4); g.fillRect(-6, -5, 5, 3); } });
      FX.gib('chunk', h[0], h[1], A.face * 160, -300, { draw: g => { g.fillStyle = '#d8b048'; g.fillRect(-4, -3, 8, 6); g.fillStyle = '#7a5a20'; g.fillRect(-2, -1, 4, 2); } }); });
    s.at(5.2, () => { api.sfx('yelp'); say(api, A, 'BAAAH.', 'blood'); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 16, 1.0, 150)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = P({ hy: 6, lean: 0.5, head: 0.55, jaw: Math.abs(Math.sin(t * 10)), aF: [1.2, 0.8], aB: [1.0, 0.9], fF: [14, 0], fB: [-16, 0] });
      if (t < 4.0) { const u = Math.min(1, (t - 1.2) / 2.8); V.ro.scale = lerp(1, 0.2, u); V.ro.dy = -u * 60; V.ro.dx = A.face * -u * 8; V.scriptPose = PS.air(t * 12); V.ro.noShadow = true; }
    };
  };

  // ---------- POPE LICK MONSTER: Butted in Half ----------
  // Rams the foe again and again until they fold in half the wrong way.
  S.pope_butt = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let bend = 0;
    for (let i = 0; i < 4; i++) s.at(1.0 + i * 0.6, () => { api.sfx('thud'); api.sfx(i === 3 ? 'crunch' : 'punch'); api.shake(4 + i * 3); const c = J(V, 'belly'); FX.blood(c[0], c[1], 14 + i * 12, A.face, 1); bend = (i + 1) / 4; });
    s.at(3.2, () => { V.ro.gore = true; FX.burst(V.x, F - 60, 10, ['bone', 'guts'], 0.8); api.flash(); });
    s.at(4.0, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); say(api, A, 'FOLDED.', 'blood'); });
    s.at(5.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.8) { walkTo(A, V.x - A.face * 70 * A.d.k, dt, api, 140); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.4) { const ph = ((t - 0.8) % 0.6) / 0.6; A.x = V.x - A.face * lerp(70, 18, Math.sin(ph * PI)) * A.d.k; A.scriptPose = P({ hy: 10, lean: 0.9, head: 0.7, aF: [0.6, 0.4], aB: [0.6, 0.4], fF: [18, 0], fB: [-18, 0] });
        // folding backward at the waist, a little more each time
        V.scriptPose = P({ hy: 4 + bend * 20, lean: -bend * 2.6, head: -bend * 1.2, aF: [2.4, 0.4], aB: [2.6, 0.4], fF: [10, 0], fB: [-10, 0] }); return; }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- VAN METER VISITOR: Back to the Mine ----------
  // Drags the foe down the mine shaft as the screams fade.
  S.vm_mine = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, hx = V.x; let hole = 0, down = 0;
    prop({ layer: 'front', draw(g) {
      if (hole <= 0) return; const w = 50 * Math.min(1, hole);
      // the open shaft, and the ground in front that hides whatever goes into it
      g.fillStyle = '#050403'; g.beginPath(); g.ellipse(hx, F, w, 8, 0, 0, PI * 2); g.fill();
      g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.strokeRect(hx - w, F - 4, w * 2, 8);
      g.fillStyle = '#1a120c'; g.fillRect(hx - w - 10, F + 2, w * 2 + 20, 60);
    } });
    s.at(0.6, () => { hole = 0.01; api.sfx('creak'); });
    s.at(2.0, () => api.sfx('scream'));
    s.at(4.6, () => { V.hidden = true; A.hidden = true; });
    s.at(5.2, () => { api.sfx('thud'); FX.puff(hx, F - 4, 'rgba(90,70,50,0.6)', 12, 6); });
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (hole > 0) hole += dt * 2;
      if (t < 1.4) { walkTo(A, hx - A.face * 6, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      // both sink into the shaft, the loser clawing at the edge
      down = Math.min(1, (t - 1.4) / 3); A.ro.dy = down * 150; V.ro.dy = Math.max(0, down - 0.15) * 170; A.ro.noShadow = V.ro.noShadow = true;
      A.scriptPose = PS.air(t * 6); V.scriptPose = P({ hy: 0, lean: -0.2, head: -0.6, aF: [3.0 + Math.sin(t * 16) * 0.2, 0.2], aB: [2.9 - Math.sin(t * 16) * 0.2, 0.3], fF: [8, -8], fB: [-8, -6] });
    };
  };

  // ---------- VAN METER VISITOR: Town Posse ----------
  // A 1903 posse opens fire at the Visitor. Every bullet passes through it and shreds the foe.
  S.vm_posse = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, side = A.face > 0 ? -1 : 1; let posse = 0;
    const px = () => (side < 0 ? api.cam + 50 : api.cam + api.W - 50);
    prop({ layer: 'front', draw(g) {
      if (posse <= 0) return; const x0 = px(), a = Math.min(1, posse);
      for (let i = 0; i < 5; i++) { const x = x0 + side * -i * 0 + (i - 2) * 14 * -side, y = F; g.globalAlpha = a; g.fillStyle = '#0a0808'; g.fillRect(x - 5, y - 32, 10, 32); g.beginPath(); g.arc(x, y - 36, 5, 0, PI * 2); g.fill(); g.fillRect(x - 7, y - 42, 14, 3); R.line(g, x, y - 26, x - side * 22, y - 30, '#0a0808', 2); g.globalAlpha = 1; }
    } });
    s.at(0.4, () => { posse = 0.01; say(api, A, 'THERE IT IS!', 'white', 11); });
    for (let i = 0; i < 14; i++) s.at(1.4 + i * 0.12, () => { api.sfx('shot'); const c = J(V, i % 3 ? 'chest' : 'head'); FX.spark(px() - side * 30, F - 30, '#fff0a0', 3); FX.blood(c[0], c[1], 20, -side, 1.2); if (i === 6) V.ro.noArmF = true; if (i === 10) V.ro.noHead = true; });
    s.at(3.2, () => { burst(V, api, 1.2, 24, false); });
    s.at(4.0, () => { say(api, A, 'MISSED.', 'gold'); });
    s.at(5.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (posse > 0) posse += dt * 2;
      // the Visitor steps in front of the posse with the loser behind it
      if (t < 1.2) { A.x = lerp(A.x, px() - side * 120, dt * 3); A.face = side; V.x = lerp(V.x, px() - side * 170, dt * 3); V.face = -side; V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); return; }
      A.scriptPose = PS.stance(A.t); A.ro.ghost = true;
      if (t < 3.2) { V.scriptPose = PS.dizzy(V.t * 2); V.ro.dx = rnd(-3, 3); }
    };
  };

  // ---------- LOVELAND FROGMAN: Fireworks ----------
  // Jams the wand in the foe and they burst into a shower of bloody sparks.
  S.frog_fireworks = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    s.at(1.0, () => { api.sfx('squish'); zoomIn(api, V); });
    s.at(1.4, () => api.sfx('fire'));
    s.at(3.2, () => { api.zoom(1); const c = J(V, 'chest'); api.sfx('boom'); burst(V, api, 1.5, 30);
      for (let i = 0; i < 60; i++) { const a = rnd(0, PI * 2), sp = rnd(140, 420); FX.gib('chunk', c[0], c[1], Math.cos(a) * sp, Math.sin(a) * sp - 200, { draw: g => { g.fillStyle = ['#ff4040', '#fff4a0', '#a0d8ff', '#ff9020'][i % 4]; g.fillRect(-1.2, -1.2, 2.4, 2.4); } }); } });
    s.at(4.4, () => { api.sfx('chirp'); say(api, A, 'OOOOH.', 'gold'); });
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 20, 0.9, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t < 1.2 ? P({ hy: 8, lean: 0.4, head: 0.1, aF: [1.6, 0.1], aB: [0.6, 0.5], fF: [16, 0], fB: [-16, 0] }) : PS.win(A.t);
      if (t > 1.2 && t < 3.2) { V.scriptPose = PS.dizzy(V.t * 3); V.ro.dx = rnd(-2, 2); const c = J(V, 'chest'); if (Math.random() < 0.7) FX.spark(c[0] + rnd(-8, 8), c[1] + rnd(-20, 20), Math.random() < 0.5 ? '#fff4a0' : '#a0d8ff', 2); }
    };
  };

  // ---------- DAVY CROCKETT: Go to Texas ----------
  // "You may all go to hell, and I will go to Texas." Kicks the foe off screen; they fly across an engraved map
  // (real boundaries and rivers from js/map-texas.js) from west Tennessee to a splat in Texas.
  const SERIF = 'Georgia, "Times New Roman", serif';
  let mapCache = null;
  function texasMap(W, H) {
    if (mapCache && mapCache.W === W) return mapCache;
    const M = window.LK_MAP_TX, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), sc = Math.min((H - 66) / M.h, (W - 40) / M.w), mw = M.w * sc, mh = M.h * sc, ox = (W - mw) / 2, oy = 40;   // clear of the health bars above and the pause button below
    const path = (L, close) => { g.beginPath(); for (const l of L) { g.moveTo(ox + l[0] * sc, oy + l[1] * sc); for (let i = 2; i < l.length; i += 2) g.lineTo(ox + l[i] * sc, oy + l[i + 1] * sc); if (close) g.closePath(); } };
    const INK = '#3a2a1a', PAPER = '#e6d6ae', LAND = '#ecdfba', WATER = '#b9ccd0';
    // the sheet: aged paper, darker toward the edges
    g.fillStyle = '#cdb98a'; g.fillRect(0, 0, W, H);
    const vg = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.62); vg.addColorStop(0, 'rgba(240,226,190,0.9)'); vg.addColorStop(1, 'rgba(120,90,50,0.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(110,80,40,${0.04 + (i % 5) * 0.012})`; g.fillRect((i * 137.5) % W, (i * 71.3) % H, 1 + (i % 3), 1); }
    for (const [x, y, r] of [[W * 0.14, H * 0.8, 18], [W * 0.88, H * 0.22, 13]]) { g.strokeStyle = 'rgba(130,90,40,0.18)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0.4, 5.6); g.stroke(); }
    // the map body, clipped to its neatline
    g.save(); g.beginPath(); g.rect(ox, oy, mw, mh); g.clip();
    // the sea in a blue wash, so the Gulf coast stands out
    g.fillStyle = WATER; g.fillRect(ox, oy, mw, mh);
    // water lining: rings of fine ink following the coast, as engravers did
    g.lineJoin = 'round';
    for (let k = 7; k >= 1; k--) { path(M.land); g.lineWidth = k * 2.4; g.strokeStyle = 'rgba(40,60,80,0.4)'; g.stroke(); g.lineWidth = k * 2.4 - 1.1; g.strokeStyle = WATER; g.stroke(); }
    // 1836: west of Texas is left blank, as unmapped paper
    path(M.west, true); g.fillStyle = PAPER; g.fill('evenodd');
    path(M.land, true); g.fillStyle = LAND; g.fill('evenodd');
    // hand-colored washes: Tennessee in green, Texas in rose, each with a stronger ribbon inside its border
    for (const [L, fill, rib] of [[M.tn, 'rgba(130,160,80,0.28)', 'rgba(100,140,60,0.55)'], [M.tx, 'rgba(205,110,95,0.22)', 'rgba(190,80,70,0.5)']]) {
      g.save(); path(L, true); g.fillStyle = fill; g.fill(); g.clip(); path(L, true); g.lineWidth = 5; g.strokeStyle = rib; g.stroke(); g.restore();
    }
    // graticule every 5 degrees
    g.lineWidth = 0.5; g.strokeStyle = 'rgba(58,42,26,0.28)'; for (const gl of M.grat) { path([gl.l]); g.stroke(); }
    // rivers, state lines (dotted, the period way) and the coast
    g.strokeStyle = '#3e5266'; g.lineWidth = 0.8; for (const n in M.rivers) { g.lineWidth = n === 'Mississippi' || n === 'Ohio' ? 1.1 : 0.7; path(M.rivers[n]); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 0.8; g.setLineDash([2.2, 1.6]); path(M.borders); g.stroke(); g.lineWidth = 1.1; path(M.tx, true); g.stroke(); g.setLineDash([]);
    g.lineWidth = 1.6; path(M.land, true); g.stroke();
    // labels
    const at = (k, txt, size, o = {}) => { const p = M.labels[k]; g.save(); g.translate(ox + p[0] * sc, oy + p[1] * sc); if (o.rot) g.rotate(o.rot);
      g.font = `${o.italic ? 'italic ' : ''}${o.bold ? 'bold ' : ''}${size}px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.fill || INK;
      const sp = o.space || 0; if (sp) { const ch = [...txt], w = ch.reduce((a, c) => a + g.measureText(c).width + sp, -sp); let x = -w / 2; g.textAlign = 'left'; for (const c of ch) { g.fillText(c, x, 0); x += g.measureText(c).width + sp; } } else g.fillText(txt, 0, 0); g.restore(); };
    at('TEXAS', 'TEXAS', 13, { bold: true, space: 4, fill: '#6a2418' });
    at('TENNESSEE', 'TENNESSEE', 8, { bold: true, space: 1.6, fill: '#3a5220', rot: -0.03 });
    for (const k of ['ARKANSAS', 'LOUISIANA', 'MISSISSIPPI', 'ALABAMA', 'KENTUCKY', 'MISSOURI', 'INDIAN TERR.', 'FLORIDA TERR.', 'GEORGIA']) at(k, k, 5.5, { space: 1, fill: 'rgba(58,42,26,0.75)' });
    at('MEXICO', 'MEXICO', 8, { space: 3, fill: 'rgba(58,42,26,0.7)' });
    at('GULF OF MEXICO', 'GULF OF MEXICO', 7.5, { italic: true, space: 2.2, fill: '#2e4256' });
    at('RED R.', 'Red R.', 5.5, { italic: true, fill: '#2e4256', rot: 0.05 });
    at('RIO GRANDE', 'Rio Grande', 5.5, { italic: true, fill: '#2e4256', rot: 0.5 });
    at('MISSISSIPPI R.', 'Mississippi R.', 5.5, { italic: true, fill: '#2e4256', rot: -1.25 });
    for (const k of ['NASHVILLE', 'MEMPHIS']) { const p = M.labels[k], x = ox + p[0] * sc, y = oy + p[1] * sc; g.fillStyle = INK; g.beginPath(); g.arc(x, y, 1.4, 0, PI * 2); g.fill(); g.font = `5px ${SERIF}`; g.textAlign = k === 'MEMPHIS' ? 'right' : 'left'; g.textBaseline = 'middle'; g.fillText(k === 'MEMPHIS' ? 'Memphis ' : ' Nashville', x, y + 0.5); }
    // a compass rose in the gulf
    { const p = M.rose, x = ox + p[0] * sc, y = oy + p[1] * sc, r = 13; g.strokeStyle = INK; g.lineWidth = 0.6; g.beginPath(); g.arc(x, y, r * 0.62, 0, PI * 2); g.stroke();
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2, L = i % 2 ? r * 0.55 : r, w = i % 2 ? 1.6 : 2.6; const tip = [x + Math.cos(a) * L, y + Math.sin(a) * L], l = [x + Math.cos(a - PI / 2) * w, y + Math.sin(a - PI / 2) * w], rr = [x + Math.cos(a + PI / 2) * w, y + Math.sin(a + PI / 2) * w];
        g.fillStyle = INK; g.beginPath(); g.moveTo(x, y); g.lineTo(...l); g.lineTo(...tip); g.closePath(); g.fill(); g.fillStyle = PAPER; g.beginPath(); g.moveTo(x, y); g.lineTo(...rr); g.lineTo(...tip); g.closePath(); g.fill(); g.stroke(); }
      g.fillStyle = INK; g.font = `bold 6px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText('N', x, y - r - 0.5); }
    // a scale of miles
    { const u = M.mi * sc, x = ox + mw * 0.5, y = oy + mh - 10; g.fillStyle = INK; g.font = `italic 5px ${SERIF}`; g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText('Scale of Miles', x, y - 3);
      for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? PAPER : INK; g.fillRect(x + i * 100 * u, y, 100 * u, 2.2); } g.strokeStyle = INK; g.lineWidth = 0.5; g.strokeRect(x, y, 300 * u, 2.2);
      g.textBaseline = 'top'; g.textAlign = 'center'; g.font = `4.5px ${SERIF}`; for (let i = 0; i <= 3; i++) g.fillText(String(i * 100), x + i * 100 * u, y + 3); }
    g.restore();
    // the neatline: a thin inner rule and a heavy outer one, with degree ticks in the margin
    g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(ox + 0.5, oy + 0.5, mw - 1, mh - 1); g.lineWidth = 2; g.strokeRect(ox - 3, oy - 3, mw + 6, mh + 6);
    g.font = `5px ${SERIF}`; g.fillStyle = INK; g.textBaseline = 'middle';
    for (const gl of M.grat) { const l = gl.l; if (gl.lat) { for (let i = 0; i < l.length - 2; i += 2) { const x0 = ox + l[i] * sc, x1 = ox + l[i + 2] * sc; if (x0 <= ox && x1 >= ox) { const y = oy + (l[i + 1] + (l[i + 3] - l[i + 1]) * (ox - x0) / (x1 - x0)) * sc; if (y > oy + 4 && y < oy + mh - 4) { g.textAlign = 'right'; g.fillText(gl.lat + '°', ox - 5, y); } } } }
      else { for (let i = 0; i < l.length - 2; i += 2) { const y0 = oy + l[i + 1] * sc, y1 = oy + l[i + 3] * sc; if ((y0 - oy) * (y1 - oy) <= 0 && y0 !== y1) { const x = ox + (l[i] + (l[i + 2] - l[i]) * (oy - y0) / (y1 - y0)) * sc; if (x > ox + 6 && x < ox + mw - 6) { g.textAlign = 'center'; g.fillText(-gl.lon + '° W', x, oy - 7); } } } } }
    // the title cartouche
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.font = `bold 13px ${SERIF}`;
    // in the lower left corner of the map, over the Pacific side of Mexico
    g.font = `bold 10px ${SERIF}`; const tw = g.measureText('GONE TO').width + 16, tx0 = ox + 6, ty0 = oy + mh - 33;
    g.fillStyle = 'rgba(236,223,186,0.95)'; g.fillRect(tx0, ty0, tw, 27); g.strokeStyle = INK; g.lineWidth = 1.2; g.strokeRect(tx0, ty0, tw, 27); g.lineWidth = 0.5; g.strokeRect(tx0 + 2, ty0 + 2, tw - 4, 23);
    g.fillStyle = INK; g.fillText('GONE TO', tx0 + tw / 2, ty0 + 8.5); g.font = `bold 11px ${SERIF}`; g.fillText('TEXAS', tx0 + tw / 2, ty0 + 19);
    g.font = `italic 7px ${SERIF}`; g.fillText('1836', tx0 + tw / 2, ty0 - 5);
    mapCache = { W, cv, x: (p => ox + p[0] * sc), y: (p => oy + p[1] * sc), sc };
    return mapCache;
  }
  S.crockett_texas = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let fly = false;
    s.at(1.0, () => { api.sfx('kick'); api.sfx('big'); api.shake(8); fly = true; FX.blood(V.x, F - 80, 20, A.face, 1.2); });
    s.at(2.2, () => {
      api.sfx('whoosh');
      api.scene((g, W, H) => {
        const m = texasMap(W, H), M = window.LK_MAP_TX, u = Math.min(1, (s.t - 2.4) / 1.6), e = u < 0 ? 0 : u;
        g.imageSmoothingEnabled = true; g.drawImage(m.cv, 0, 0);
        const x0 = m.x(M.home), y0 = m.y(M.home), x1 = m.x(M.splat), y1 = m.y(M.splat), cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 70;
        const pt = v => [(1 - v) * (1 - v) * x0 + 2 * (1 - v) * v * cx + v * v * x1, (1 - v) * (1 - v) * y0 + 2 * (1 - v) * v * cy + v * v * y1];
        // a red dashed line follows the flight, as on a route map
        g.strokeStyle = '#8a1a10'; g.lineWidth = 1.2; g.setLineDash([3, 2.5]); g.beginPath(); g.moveTo(x0, y0); for (let i = 1; i <= 30; i++) { const v = e * i / 30; g.lineTo(...pt(v)); } g.stroke(); g.setLineDash([]);
        g.fillStyle = '#8a1a10'; g.beginPath(); g.arc(x0, y0, 2, 0, PI * 2); g.fill();
        if (u < 1) {
          // the foe, a tumbling little ink figure
          const [x, y] = pt(e); g.save(); g.translate(x, y); g.rotate(s.t * 12); g.strokeStyle = '#2a1a10'; g.lineWidth = 1.3; g.lineCap = 'round';
          g.beginPath(); g.arc(0, -5, 2.2, 0, PI * 2); g.moveTo(0, -3); g.lineTo(0, 3); g.moveTo(-3.5, -1); g.lineTo(3.5, -0.5); g.moveTo(0, 3); g.lineTo(-2.5, 7); g.moveTo(0, 3); g.lineTo(2.5, 7); g.stroke(); g.restore();
        } else {
          // the landing: a blot of blood with drops and a drip, soaking into the paper
          const k = Math.min(1, (s.t - 4.0) * 4);
          g.fillStyle = 'rgba(120,8,12,0.9)'; g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, r = (i % 2 ? 6 : 11 + (i % 3) * 2) * k; g.lineTo(x1 + Math.cos(a) * r, y1 + Math.sin(a) * r * 0.8); } g.closePath(); g.fill();
          for (let i = 0; i < 9; i++) { const a = i * 2.39, r = (15 + (i * 7) % 11) * k; g.beginPath(); g.arc(x1 + Math.cos(a) * r, y1 + Math.sin(a) * r * 0.8, 1 + (i % 3) * 0.6, 0, PI * 2); g.fill(); }
          g.fillRect(x1 + 3, y1 + 4, 1.6, 4 + Math.min(10, (s.t - 4.0) * 8));
          g.font = `bold italic 12px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillStyle = '#6a0a0a'; g.fillText('Arrived.', x1, y1 - 14);
        }
      });
    });
    s.at(4.0, () => { api.sfx('splat'); api.shake(6); });
    s.at(5.4, () => { api.scene(null); V.hidden = true; say(api, A, 'GONE TO TEXAS.', 'gold'); });
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 30, 0.8, 140)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t < 1.4 ? (PS.kick1 || PS.stance(A.t)) : PS.win(A.t);
      if (fly && t < 2.2) { V.x += A.face * 600 * dt; V.y -= 420 * dt; V.scriptPose = PS.air(t * 14); V.ro.noShadow = true; }
    };
  };

  // ---------- JOHNNY APPLESEED: Orchard ----------
  // Plants a seed in the foe, and an apple tree bursts out of them, hung with skull-apples.
  S.apple_orchard = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let grow = 0, tx = V.x;
    prop({ layer: 'front', draw(g) {
      if (grow <= 0) return; const h = 150 * Math.min(1, grow), top = F - h;
      g.strokeStyle = '#3a2414'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, F); g.quadraticCurveTo(tx - 6, F - h * 0.5, tx + 2, top + 20); g.stroke();
      if (grow > 0.6) { const u = Math.min(1, (grow - 0.6) / 0.4); g.lineWidth = 3; for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * 0.45; g.beginPath(); g.moveTo(tx + 2, top + 24); g.lineTo(tx + 2 + Math.cos(a) * 46 * u, top + 24 + Math.sin(a) * 30 * u); g.stroke(); }
        g.fillStyle = 'rgba(30,50,24,0.92)'; g.beginPath(); g.ellipse(tx + 2, top + 6, 54 * u, 32 * u, 0, 0, PI * 2); g.fill();
        if (u > 0.8) for (let k = 0; k < 6; k++) { const x = tx - 36 + k * 15, y = top + 14 + (k % 2) * 14; R.line(g, x, y - 8, x, y - 3, '#3a2414', 1); R.skull(g, x, y, 4.4, 0, V.def.skull); g.fillStyle = 'rgba(160,0,0,0.5)'; g.fillRect(x - 1, y + 3, 2, 4); } }
    } });
    s.at(1.0, () => { api.sfx('squish'); FX.blood(V.x, F - 70, 10, 0, 0.6); });
    s.at(2.0, () => { grow = 0.01; api.sfx('creak'); api.sfx('crunch'); burst(V, api, 1.0, 24, false); });
    s.at(4.4, () => { say(api, A, 'BEAR FRUIT.', 'gold'); api.sfx('ding'); });
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 30, 0.9, 120)) { V.scriptPose = PS.dizzy(V.t); return; }
      A.scriptPose = t < 2.0 ? P({ hy: 8, lean: 0.3, head: 0.2, aF: [1.4, 0.3], aB: [0.5, 0.5], fF: [14, 0], fB: [-14, 0] }) : PS.win(A.t);
      if (t < 2.0) V.scriptPose = PS.dizzy(V.t);
      if (grow > 0) grow += dt * 0.8;
    };
  };

  // ---------- JOHNNY APPLESEED: Cider Press ----------
  // Cranks the foe through a cider press and drinks a cup.
  S.apple_cider = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, px = V.x; let press = 0, down = 0;
    prop({ layer: 'front', draw(g) {
      if (press <= 0) return; const a = Math.min(1, press), top = F - 150 + down * 110;
      g.globalAlpha = a; g.fillStyle = '#4a2e18'; g.fillRect(px - 50, F - 170, 10, 170); g.fillRect(px + 40, F - 170, 10, 170); g.fillRect(px - 50, F - 178, 100, 12);
      R.line(g, px, F - 178, px, top, '#6a6a70', 4); g.fillStyle = '#5a3a20'; g.fillRect(px - 38, top, 76, 12);
      g.fillStyle = '#3a2414'; g.fillRect(px - 44, F - 8, 88, 8); R.line(g, px, F - 186, px + 30 * Math.cos(s.t * 4), F - 186 + 8 * Math.sin(s.t * 4), '#3a2414', 3);
      g.globalAlpha = 1;
      if (down > 0.5) { g.fillStyle = 'rgba(140,10,20,0.8)'; g.fillRect(px + 44, F - 6, 30 * down, 4); }
    } });
    s.at(0.6, () => { press = 0.01; api.sfx('thud'); });
    for (let i = 0; i < 8; i++) s.at(1.6 + i * 0.3, () => { api.sfx(i < 5 ? 'creak' : 'crunch'); if (i > 3) FX.blood(px, F - 10, 30, i % 2 ? 1 : -1, 1.4); });
    s.at(4.2, () => { V.hidden = true; api.sfx('splat'); api.shake(8); FX.blood(px, F - 6, 120, 0, 1.6, 1.2); });
    s.at(4.8, () => { say(api, A, 'FRESH PRESSED.', 'gold'); api.sfx('gulp'); });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (press > 0) press += dt * 2;
      if (t < 1.4) { walkTo(A, px - A.face * 70, dt, api, 120); V.scriptPose = PS.dizzy(V.t); return; }
      down = Math.min(1, (t - 1.4) / 2.6); V.ro.flat = lerp(1, 0.15, down) < 1 ? lerp(1, 0.15, down) : undefined; V.scriptPose = PS.dizzy(V.t * 0.3);
      A.scriptPose = t > 4.6 ? P({ hy: 6, lean: -0.1, head: -0.3, aF: [2.6, 2.2], aB: [0.5, 0.5], fF: [12, 0], fB: [-12, 0] }) : P({ hy: 6, lean: 0.2, head: 0, aF: [2.0 + Math.sin(t * 4) * 0.6, 0.4], aB: [1.8 + Math.sin(t * 4) * 0.6, 0.5], fF: [14, 0], fB: [-14, 0] });
    };
  };

  // ---------- KIT CARSON: Giant Trap ----------
  // A huge beaver trap snaps the foe in half.
  S.carson_trap = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR, tx = V.x; let trap = 0, shut = 0;
    prop({ layer: 'front', draw(g) {
      if (trap <= 0) return; const w = 70, a = (1 - shut) * 1.3;
      g.strokeStyle = '#4a4a50'; g.lineWidth = 3; g.beginPath(); g.ellipse(tx, F, w, 6, 0, 0, PI * 2); g.stroke();
      for (const sd of [-1, 1]) { g.save(); g.translate(tx + sd * w * 0.9, F); g.rotate(sd * -a); g.strokeStyle = '#6a6a70'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-sd * 10, -50, -sd * w * 0.9, -70); g.stroke(); g.fillStyle = '#8a8a90'; for (let i = 0; i < 6; i++) { const u = i / 6; g.beginPath(); g.moveTo(-sd * w * 0.9 * u, -70 * u * u); g.lineTo(-sd * w * 0.9 * u - sd * 4, -70 * u * u + 6); g.lineTo(-sd * w * 0.9 * u + sd * 2, -70 * u * u + 2); g.fill(); } g.restore(); }
    } });
    s.at(0.6, () => { trap = 1; api.sfx('clang'); });
    s.at(2.4, () => { api.sfx('clang'); api.sfx('crunch'); api.shake(14); api.flash(); shut = 1; const c = J(V, 'belly'); FX.blood(c[0], c[1], 140, 0, 1.8, 1.2); FX.burst(c[0], c[1], 20, ['guts', 'bone', 'chunk', 'kidney', 'liver'], 1.2); V.ro.cutAnkles = true; });
    s.at(3.0, () => { V.scriptPose = PS.down(V); V.snapPose = true; V.ro.gore = true; api.sfx('thud'); });
    s.at(4.0, () => say(api, A, 'NOT IN THE NOVELS.', 'gold', 11));
    s.at(5.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (near(s, A, V, api, 110, 1.0, 120)) { V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.4) { V.x = lerp(V.x, tx, dt * 4); V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); return; }
      A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- CASEY JONES: Coupling ----------
  // Jams the foe between two rail cars and slams the coupler shut.
  S.casey_coupling = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let gap = 1, roll = false;
    // an Illinois Central boxcar: planked sides, a sliding door, a roof walk, trucks with spoked wheels, and the knuckle coupler
    // facing the loser. They run on the back layer, behind both fighters, so nobody is hidden.
    const boxcar = (g, x, dir, c, num) => {
      const L = 190, x0 = dir > 0 ? x : x - L, top = F - 104, bot = F - 22;
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(x0 + 6, F - 4, L - 12, 4);
      g.fillStyle = c; g.fillRect(x0, top, L, bot - top);
      g.fillStyle = 'rgba(0,0,0,0.28)'; for (let i = 1; i < 19; i++) g.fillRect(x0 + i * 10, top, 1, bot - top);
      g.fillStyle = 'rgba(255,220,180,0.08)'; g.fillRect(x0, top, L, 6);
      g.fillStyle = '#2a2420'; g.fillRect(x0 - 3, top - 5, L + 6, 6); g.fillStyle = '#4a3a2a'; g.fillRect(x0 + 20, top - 8, L - 40, 3);
      g.strokeStyle = '#1a1410'; g.lineWidth = 1.4; g.strokeRect(x0 + L / 2 - 26, top + 12, 52, bot - top - 16);
      g.beginPath(); g.moveTo(x0 + L / 2 - 26, top + 12); g.lineTo(x0 + L / 2 + 26, bot - 4); g.moveTo(x0 + L / 2 + 26, top + 12); g.lineTo(x0 + L / 2 - 26, bot - 4); g.stroke();
      g.fillStyle = '#e8dcb8'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('ILLINOIS CENTRAL', x0 + L * 0.22, top + 22); g.fillText(num, x0 + L * 0.82, top + 22);
      g.fillStyle = '#1a1814'; g.fillRect(x0 + 4, bot, L - 8, 6);
      for (const tx of [x0 + 34, x0 + L - 34]) { g.fillStyle = '#2a2a2e'; g.fillRect(tx - 22, bot + 2, 44, 8); for (const wx of [tx - 13, tx + 13]) { const a = (s.t * 10 * (1 - gap)) % (PI * 2); g.fillStyle = '#141416'; g.beginPath(); g.arc(wx, F - 9, 9, 0, PI * 2); g.fill(); g.strokeStyle = '#4a4a50'; g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(wx, F - 9); g.lineTo(wx + Math.cos(a + k * PI / 2) * 8, F - 9 + Math.sin(a + k * PI / 2) * 8); g.stroke(); } } }
      const cx = dir > 0 ? x0 : x0 + L; g.fillStyle = '#3a3a40'; g.fillRect(dir > 0 ? cx - 14 : cx, F - 46, 14, 6); g.fillRect(dir > 0 ? cx - 18 : cx + 12, F - 50, 6, 14);
    };
    prop({ layer: 'back', draw(g) { if (!roll) return; const off = 22 + gap * 320; boxcar(g, V.x + off, 1, '#5a1a10', 'NO. 382'); boxcar(g, V.x - off, -1, '#3a2a1a', 'NO. 638'); } });
    s.at(1.0, () => { roll = true; api.sfx('railRoll'); });
    s.at(2.6, () => { api.sfx('coupler'); api.sfx('crunch'); api.sfx('splat'); api.shake(16); api.flash(); burst(V, api, 1.4, 30); });
    s.at(3.6, () => { api.sfx('whistleToots'); say(api, A, 'COUPLED.', 'gold'); });
    s.at(5.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 1.0) { walkTo(A, V.x - A.face * 150, dt, api, 140); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.6) { gap = Math.max(0, 1 - ease((t - 1.0) / 1.6)); V.scriptPose = PS.dizzy(V.t); A.scriptPose = PS.stance(A.t); return; }
      gap = 0; A.scriptPose = PS.win(A.t);
    };
  };

  // =====================================================================================
  // THE BOSSES
  // =====================================================================================
  // ---------- THE CARDIFF GIANT wins: Exhibit ----------
  // Buries the player in the well, then digs them back up as the new attraction.
  S.cardiff_exhibit = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let mound = 0, shown = false;
    prop({ layer: 'front', draw(g) {
      if (mound > 0 && !shown) { g.fillStyle = '#3a2a1a'; g.beginPath(); g.ellipse(V.x, F, 50, 12 * Math.min(1, mound), 0, PI, 0); g.fill(); }
      if (shown) { g.fillStyle = '#e8dcb8'; g.fillRect(V.x - 60, F - 200, 120, 26); g.fillStyle = '#5a0a0a'; g.font = '9px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('THE PETRIFIED FOOL', V.x, F - 189); g.fillText('ADMISSION 50 CENTS', V.x, F - 179); }
    } });
    s.at(1.0, () => { api.sfx('thud'); api.shake(8); V.scriptPose = PS.down(V); V.snapPose = true; });
    for (let i = 0; i < 4; i++) s.at(1.6 + i * 0.4, () => { FX.dust(V.x, F, 16); api.sfx('thud'); });
    s.at(2.0, () => { V.hidden = true; });
    s.at(3.8, () => { api.sfx('creak'); FX.dust(V.x, F, 24); });
    s.at(4.4, () => { V.hidden = false; shown = true; V.ro.ash = true; V.scriptPose = P({ rot: -PI / 2, hy: 6, aF: [0.1, 0], aB: [0.1, 0], lF: [0, 0], lB: [0, 0], head: 0 }); api.sfx('ding'); api.bubble('STEP RIGHT UP!', V.x, F - 150, { fill: 'gold', size: 12 }); });
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => { if (t < 1.0) { walkTo(A, V.x - A.face * 50 * A.d.k, dt, api, 90); V.scriptPose = PS.dizzy(V.t); return; } if (mound > 0 || t > 1.6) mound = Math.min(1, mound + dt); A.scriptPose = PS.stance(A.t); };
  };

  // ---------- THE CARDIFF GIANT is beaten: Souvenirs ----------
  // He cracks into gypsum chunks, and a man in a top hat sells them to the crowd.
  S.cardiff_death = (s, A, V, api) => {
    const F = api.FLOOR; let seller = null;
    prop({ layer: 'front', draw(g) {
      if (!seller) return; const x = seller.x, y = F;
      g.fillStyle = '#141018'; g.fillRect(x - 6, y - 36, 12, 36); g.fillStyle = '#d8a888'; g.beginPath(); g.arc(x, y - 40, 5, 0, PI * 2); g.fill(); g.fillStyle = '#0a0a0a'; g.fillRect(x - 5, y - 56, 10, 12); g.fillRect(x - 8, y - 45, 16, 2);
      g.fillStyle = '#c8bea8'; g.fillRect(x + 6, y - 26, 8, 6); g.fillRect(x + 8, y - 32, 6, 6);
    } });
    s.at(0.4, () => { api.sfx('crunch'); api.shake(6); V.st2.dead = true; });
    s.at(1.0, () => { api.sfx('crunch'); api.shake(8); });
    s.at(1.6, () => { api.sfx('big'); api.shake(16); api.flash(); V.hidden = true; const hh = api.hurtH(V);
      for (let i = 0; i < 22; i++) FX.gib('chunk', V.x + rnd(-20, 20), F - rnd(10, hh), rnd(-260, 260), rnd(-480, -160), { vr: rnd(-10, 10), draw: g => { g.fillStyle = i % 3 ? '#b8ae9c' : '#d8d0c0'; g.beginPath(); g.moveTo(-6, -4); g.lineTo(5, -6); g.lineTo(7, 3); g.lineTo(-3, 6); g.closePath(); g.fill(); } });
      for (let i = 0; i < 20; i++) FX.puff(V.x + rnd(-40, 40), F - rnd(0, hh), 'rgba(220,210,190,0.5)', 1, 2); });
    s.at(2.6, () => { seller = { x: api.cam - 20 }; });
    s.at(3.6, () => api.bubble('GENUINE GIANT! TEN CENTS A PIECE!', api.cam + api.W / 2, F - 172, { size: 10, life: 2.2, fill: 'gold' }));
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => { if (t < 1.6) { V.scriptPose = api.PS.dizzy(V.t); V.ro.dx = rnd(-1, 1) * t * 2; } if (seller) seller.x = Math.min(seller.x + 80 * dt, V.x - 30); A.scriptPose = t > 2 ? api.PS.win(A.t) : api.PS.stance(A.t); };
  };

  // ---------- PAUL BUNYAN wins: Log Split ----------
  // Splits the player down the middle like a log and stacks the halves on the woodpile.
  S.bunyan_split = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let pile = false;
    prop({ layer: 'back', draw(g) { if (!pile) return; const x = V.x + A.face * 90; for (let k = 0; k < 3; k++) for (let i = 0; i < 4 - k; i++) { g.fillStyle = '#6a4a28'; g.beginPath(); g.arc(x + i * 18 + k * 9, F - 8 - k * 15, 8, 0, PI * 2); g.fill(); g.fillStyle = '#c8a070'; g.beginPath(); g.arc(x + i * 18 + k * 9, F - 8 - k * 15, 5, 0, PI * 2); g.fill(); }
      for (const dx of [0, 14]) { g.fillStyle = '#7a0a10'; g.fillRect(x + 18 + dx, F - 62, 10, 20); g.fillStyle = V.def.col.torso; g.fillRect(x + 18 + dx, F - 62, 4, 20); } } });
    s.at(1.4, () => { api.sfx('slash'); api.sfx('big'); api.shake(16); api.flash(); const c = J(V, 'chest'); FX.blood(c[0], c[1], 160, 0, 2, 1.2); FX.burst(c[0], c[1], 24, GIBS, 1.2); V.hidden = true; });
    s.at(2.6, () => { pile = true; api.sfx('thud'); api.sfx('thud'); });
    s.at(3.2, () => api.bubble('STACKED.', A.x, F - 210, { fill: 'gold', size: 13 }));
    s.at(5.0, () => { s.done = true; });
    s.tick = (t, dt) => { if (t < 0.9) { walkTo(A, V.x - A.face * 50 * A.d.k, dt, api, 90); V.scriptPose = PS.dizzy(V.t); return; } A.scriptPose = t < 1.4 ? P({ hy: 4, lean: 0.05, head: 0, aF: [3.0, 0.2], aB: [2.8, 0.3], fF: [16, 0], fB: [-16, 0] }) : t < 2.2 ? P({ hy: 10, lean: 0.6, head: 0.3, aF: [1.2, 0.1], aB: [1.1, 0.2], fF: [18, 0], fB: [-18, 0] }) : PS.win(A.t); V.scriptPose = PS.dizzy(V.t); };
  };

  // ---------- PAUL BUNYAN is beaten: Red River ----------
  // His blood runs across the mill floor and out into the Red River, turning it red. Babe lies down beside him.
  S.bunyan_death = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR; let flow = 0, babe = null;
    prop({ layer: 'back', draw(g) {
      if (flow > 0) { const w = 40 + flow * 700; g.fillStyle = 'rgba(120,0,10,0.85)'; g.beginPath(); g.ellipse(V.x, F + 2, Math.min(w, 200), 6, 0, 0, PI * 2); g.fill(); g.fillRect(V.x, F, w, 4); }
      if (babe) { const x = babe.x, y = F, B = '#4a6aa8'; g.save(); g.translate(x, y - 22 * babe.lie); g.scale(babe.dir * 1.6, 1.6);
        g.fillStyle = B; g.beginPath(); g.ellipse(0, -16, 34, 13, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(34, -16 + babe.lie * 6, 11, 9, 0.2, 0, PI * 2); g.fill();
        g.strokeStyle = '#e8e0c8'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(30, -24 + babe.lie * 6); g.quadraticCurveTo(26, -34, 34, -38); g.stroke();
        if (babe.lie < 1) { g.fillStyle = '#2a4478'; for (const lx of [-22, -12, 14, 24]) g.fillRect(lx, -6, 5, 6 + (1 - babe.lie) * 14); }
        g.restore(); }
    } });
    s.at(0.3, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.shake(14); V.st2.dead = true; });
    s.at(1.0, () => { flow = 0.01; api.sfx('splat'); });
    s.at(2.4, () => { const side = V.x >= A.x ? 1 : -1; babe = { x: side > 0 ? api.cam + api.W + 120 : api.cam - 120, dir: -side, side, lie: 0 }; api.sfx('thud'); });
    s.at(4.6, () => api.bubble('AND THAT IS HOW THE RED RIVER GOT ITS COLOR.', api.cam + api.W / 2, F - 180, { size: 9, life: 2.6, fill: 'blood' }));
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (flow > 0) flow = Math.min(1.4, flow + dt * 0.25);
      if (babe) { const stop = Math.max(api.cam + 90, Math.min(api.cam + api.W - 90, V.x + babe.side * 175)); if (Math.abs(babe.x - stop) > 4) babe.x += Math.sign(stop - babe.x) * 110 * dt; else babe.lie = Math.min(1, babe.lie + dt); }
      A.scriptPose = PS.stance(A.t);
    };
  };

  return S;
});
