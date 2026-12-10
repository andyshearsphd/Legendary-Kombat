// Legendary Kombat: game settings for the Kombat Engine (titles, announcer, music, projectiles, victory poses)
'use strict';
window.GAME = {
  title: 'LEGENDARY KOMBAT',
  kicker: "PURPLE HIPPO ARCADE'S",                      // small line stacked above the title
  subtitle: 'SIGHTINGS CONFIRMED. SURVIVORS DENIED.',
  titleStack: true,                                      // LEGENDARY over KOMBAT
  titleSize: 44,
  about: {
    title: 'ABOUT',
    lines: [
      "*Legendary Kombat* is a parody of the early-90s arcade fighters, made *in good fun*: America's cryptids and tall-tale legends, every move drawn from the stories.",
      "• The violence is cartoon violence, a parody of Mortal Kombat, and nothing more.",
      "• Real places, but no real witnesses: nobody who reported a sighting is named in the game.",
      '',
      "*Music:* every tune is an original, written for this game.",
      '',
      "*Why it exists:* I made this to learn how to build with AI, and purely for fun. I'm not making money from this, I don't really intend to, that's not the point.",
      "That said, I'm looking for work, so if it gave you a laugh, a cup of coffee would be much appreciated. Find me on Cash App as *AndyShears1*.",
      '',
      "A *Purple Hippo Arcade* game, built on the Kombat Engine.",
    ],
  },
  ladderGoal: 'THE LAST LEGEND',
  gongVol: 0.7,
  ladderKeep: true,
  endingLine: 'THE WOODS ARE QUIET NOW. FOR NOW.',
  mascot: 'bigfoot',
  // the title screen: a night forest on a trail camera, glowing eyes in the trees, Bigfoot and Mothman on either side
  titleScene(g, W, H, t) {
    const R = RIG, PI = Math.PI, FL = STAGES.FLOOR;
    let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#02060a'); gr.addColorStop(0.6, '#08140e'); gr.addColorStop(1, '#0c1a10'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // three ranks of pines, darker toward the front
    let sd = 7; const rr = () => { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
    for (const [base, c, n, hh] of [[150, '#0e2016', 22, 70], [175, '#08160e', 16, 100], [205, '#030806', 10, 140]]) {
      for (let i = 0; i < n; i++) { const x = (i + rr() * 0.6) * W / n, h = hh * (0.7 + rr() * 0.5); g.fillStyle = c; g.beginPath(); g.moveTo(x, base - h); for (let k = 0; k < 5; k++) { const y = base - h + (k + 1) * h / 5; g.lineTo(x + h * 0.1 * (k + 1) * 0.5, y); g.lineTo(x + 2, y - 4); } g.lineTo(x, base); for (let k = 4; k >= 0; k--) { const y = base - h + (k + 1) * h / 5; g.lineTo(x - 2, y - 4); g.lineTo(x - h * 0.1 * (k + 1) * 0.5, y); } g.closePath(); g.fill(); }
    }
    g.fillStyle = '#030604'; g.fillRect(0, 205, W, H - 205);
    // eyes in the trees: pairs that blink on and off
    for (let i = 0; i < 9; i++) { const x = W * (0.15 + ((i * 0.37) % 0.7)), y = 110 + ((i * 53) % 80), on = Math.sin(t * 0.7 + i * 2.3) > 0.4 && Math.sin(t * 9 + i) > -0.9; if (!on) continue;
      const c = i % 3 ? 'rgba(255,40,20,' : 'rgba(255,210,40,'; for (const dx of [-3, 3]) { g.fillStyle = c + '0.25)'; g.beginPath(); g.arc(x + dx, y, 4, 0, PI * 2); g.fill(); g.fillStyle = c + '1)'; g.fillRect(x + dx - 1, y - 0.6, 2, 1.4); } }
    // ground fog
    for (let i = 0; i < 8; i++) { const x = ((i * 140 + t * 12) % (W + 200)) - 100, gg = g.createRadialGradient(x, 200, 0, x, 200, 90); gg.addColorStop(0, 'rgba(150,170,160,0.16)'); gg.addColorStop(1, 'rgba(150,170,160,0)'); g.fillStyle = gg; g.fillRect(x - 90, 150, 180, 100); }
    // the two headliners
    const stance = ph => R.P({ hy: 8 + Math.sin(t * 4.5 + ph) * 1.6, lean: 0.14, head: 0.05, aF: [1.0 + Math.sin(t * 4.5 + ph) * 0.05, 1.55], aB: [0.25, 2.45], fF: [17, 0], fB: [-17, 0] });
    for (const [id, x, face, ph] of [['bigfoot', W * 0.12, 1, 0], ['mothman', W * 0.88, -1, 1.7]]) {
      const def = ROSTER.ALL[id]; if (!def) continue;
      const f = { def, d: def.dk, x, y: FL, face, t: t + ph };
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(x, FL + 1, 48, 6, 0, 0, PI * 2); g.fill();
      g.save(); g.translate(x, FL); g.scale(1.3, 1.3); g.translate(-x, -FL);
      R.digi(g, x, FL, gg => R.draw(gg, f, stance(ph), {}), { phase: ph > 0 ? 1 : 0 });
      g.restore();
    }
    // the trail camera's green night-vision cast, scan lines and its stamp
    g.fillStyle = 'rgba(40,120,60,0.12)'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const sec = Math.floor(t) % 60, min = 13 + Math.floor(t / 60) % 47;
    g.font = '10px monospace'; g.textAlign = 'right'; g.fillStyle = 'rgba(230,240,230,0.85)';
    g.fillText(`CAM 03  10-20-1967  03:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}  41°F`, W - 10, 16);
    if (Math.sin(t * 4) > 0) { g.fillStyle = '#e02020'; g.beginPath(); g.arc(14, 13, 3.4, 0, PI * 2); g.fill(); g.textAlign = 'left'; g.fillStyle = 'rgba(230,240,230,0.85)'; g.fillText('REC', 21, 16); }
    g.textAlign = 'left';
  },
  toasty: { fighter: 'jersey', text: 'SKREEEE!', chance: 0.25, combo: 4 },
  popins: {
    cpuFatality: { fighter: 'mothman', text: 'I SAW THIS COMING.', fill: 'blood' },
    closeCpuWin: { fighter: 'calamity', text: 'CLOSE CALL, PARD.', fill: 'gold' },
    cpuMissedFatality: { fighter: 'bigfoot', text: '...', fill: 'white' },
    comeback: { fighter: 'henry', roll: true, text: 'NOT BEAT YET!', fill: 'gold', size: 18, life: 2.6 },
    cpuNoFatality: { fighter: 'annie', text: 'MISSED ON PURPOSE.', fill: 'gold' },
  },
  cpuSkipFatal: 0.08,
  cpuFumble: 0.08,
  wordsAtFighter: true,
  flawlessFull: true,
  spacing: 1.0,
  difficulty: true,
  demo: 20,
  muteKey: 'legendary_muted',
  ladder: { mirror: true, endurance: 2, opponents: 15 },
  comboDamage: { from: 3, scale: 0.85, cap: 25, healCap: 6 },

  // ---------- the announcer: a late-night paranormal call-in show, crackling over the radio ----------
  calls: { finish: 'FINISH IT!', flawless: 'CONFIRMED SIGHTING', next: 'NEXT SIGHTING', mirror: 'DOPPELGANGER', endurance: 'PACK HUNT' },
  voiceClips: 'voice/',
  voice: { pitch: 0.7, rate: 0.95, prefer: /Daniel|Fred|Alex|Google US English|Male/i, radio: true },

  // ---------- music: original tunes written for this game (spooky synth, minor keys). Note lengths are in sixteenths ----------
  tunes: [
    // Trail Cam: a slow creeping line in A minor
    { name: 'Trail Cam', bpm: 112, chords: 'Am Am F E Am Am Dm E',
      notes: 'A4/3 C5/1 E5/4 D5/2 C5/2 B4/4 A4/3 C5/1 E5/4 A5/4 r/4 F5/3 E5/1 D5/4 C5/4 B4/2 G#4/2 E4/4 r/4 E5/4 ' +
        'A4/3 C5/1 E5/4 D5/2 C5/2 B4/4 C5/3 D5/1 E5/4 G5/2 F5/2 E5/4 D5/3 C5/1 D5/4 F5/4 A5/4 G#5/4 E5/4 B4/4 r/4' },
    // Pine Barrens: a quick, jittery figure in D minor
    { name: 'Pine Barrens', bpm: 140, chords: 'Dm Dm Bb A Dm Dm Gm A',
      notes: 'D5/2 F5/2 A5/2 F5/2 D5/2 F5/2 A5/2 D6/2 C6/2 A5/2 F5/2 A5/2 C6/2 A5/2 F5/2 C5/2 Bb4/2 D5/2 F5/2 Bb5/4 A5/2 G5/2 F5/2 E5/2 C#5/2 E5/2 A5/4 G5/2 F5/2 E5/2 ' +
        'D5/2 F5/2 A5/2 F5/2 D5/2 F5/2 A5/2 D6/2 E6/2 D6/2 C6/2 A5/2 F5/4 A5/4 G5/2 Bb5/2 D6/2 Bb5/2 G5/4 F5/2 G5/2 A5/4 E5/4 C#5/4 r/4' },
    // Steel Driving: a heavy work-song stomp in E minor, hammer on the beat
    { name: 'Steel Driving', bpm: 100, chords: 'Em Em Am Em Em C B Em',
      notes: 'E4/4 G4/2 A4/2 B4/4 r/4 B4/2 A4/2 G4/2 E4/2 D4/4 E4/4 A4/4 C5/2 B4/2 A4/4 G4/4 E4/4 G4/2 B4/2 E5/4 r/4 ' +
        'E5/2 D5/2 B4/2 G4/2 A4/4 B4/4 C5/4 B4/2 A4/2 G4/4 E4/4 B4/4 A4/2 G4/2 F#4/4 D#4/4 E4/8 r/8' },
    // Deadwood: a lonesome minor waltz feel in G minor
    { name: 'Deadwood', bpm: 120, chords: 'Gm Gm Cm D Gm Gm Eb D',
      notes: 'G4/4 Bb4/4 D5/8 C5/4 Bb4/4 A4/8 G4/4 Eb5/4 D5/4 C5/4 D5/4 C5/4 Bb4/4 A4/4 F#4/4 A4/4 D5/8 ' +
        'G4/4 Bb4/4 D5/8 F5/4 Eb5/4 D5/8 Eb5/4 D5/4 C5/4 Bb4/4 A4/4 G4/4 F#4/4 A4/4 G4/8 r/8' },
  ],
  menuTune: { name: 'Sighting', bpm: 84, chords: 'Am F Dm E Am F E Am',
    notes: 'E5/8 C5/4 A4/4 F5/8 C5/8 D5/4 F5/4 A5/4 F5/4 E5/8 G#4/8 ' +
      'E5/8 C5/4 A4/4 F5/4 E5/4 D5/4 C5/4 B4/4 G#4/4 B4/4 E5/4 A4/12 r/4' },
  endingTune: { name: 'Last Legend', bpm: 104, chords: 'C G Am F C G F C',
    notes: 'C5/4 E5/4 G5/4 E5/4 D5/4 G5/4 B5/8 A5/4 G5/4 E5/4 C5/4 F5/4 A5/4 C6/8 ' +
      'C6/4 B5/4 G5/4 E5/4 D5/4 B4/4 G4/8 A4/4 C5/4 F5/4 E5/4 C5/16' },

  // ---------- projectiles ----------
  projectiles: {
    // Bigfoot: the 1958 road crew's gear kept getting moved around. Here it comes back: a fuel drum, lobbed.
    equipment: { speed: 250, vy: -360, grav: 820, bounce: 0.15, dmg: 11, w: 12, h: 14, fx: 'knock', launch: [220, -300], life: 2, cool: 1.8, sfx: 'whoosh', hitSfx: 'clang', word: 'EQUIPMENT TOSS!',
      draw(g, p, s, t) { g.rotate(t * 7 * s); g.fillStyle = '#3a5a30'; g.fillRect(-9, -12, 18, 24); g.fillStyle = '#2a4022'; for (const y of [-6, 6]) g.fillRect(-9, y - 1, 18, 2); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-6, -12, 2.4, 24); g.fillStyle = '#c8b040'; g.fillRect(-9, -2, 18, 3); g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(0, -12, 9, 2, 0, 0, Math.PI * 2); g.fill(); } },
    // Bigfoot: Ape Canyon, 1924. Rocks rain down on the cabin all night.
    apecanyon: { sky: { count: 3, spread: 40, delay: 0.4, gap: 0.18, speed: 600 }, dmg: 5, w: 12, h: 12, fx: 'stun', cool: 1.9, sfx: 'whoosh', hitSfx: 'thud', word: 'APE CANYON!',
      draw(g, p, s, t) { g.rotate(t * 5); g.fillStyle = '#6a6460'; g.beginPath(); g.moveTo(-10, -2); g.lineTo(-5, -9); g.lineTo(5, -10); g.lineTo(10, -2); g.lineTo(7, 8); g.lineTo(-6, 9); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-5, -8, 8, 3); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-4, 4, 10, 3); } },
    // Mothman: the red eyes, a glare beam that leaves you reeling
    redeyes: { speed: 430, y: 112, dmg: 7, w: 16, h: 8, fx: 'daze', cool: 1.6, sfx: 'pew', hitSfx: 'punch', word: 'RED EYES!',
      draw(g, p, s, t) { for (const dy of [-3, 3]) { const gr = g.createLinearGradient(-s * 40, 0, s * 8, 0); gr.addColorStop(0, 'rgba(255,30,20,0)'); gr.addColorStop(1, 'rgba(255,40,20,0.9)'); g.fillStyle = gr; g.fillRect(Math.min(-s * 40, s * 8), dy - 1.6, 48, 3.2); g.fillStyle = '#ffd0c0'; g.beginPath(); g.arc(s * 6, dy, 2.2, 0, Math.PI * 2); g.fill(); } } },
    // Dogman: throws a bone that comes back to him
    bone: { speed: 340, y: 80, boomerang: true, turn: 0.55, dmg: 7, w: 12, h: 6, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'thud', word: 'FETCH!',
      draw(g, p, s, t) { g.rotate(t * 16); RIG.line(g, -8, 0, 8, 0, '#ece4cc', 3); for (const x of [-9, 9]) for (const y of [-2, 2]) RIG.ball(g, x, y, 2.2, '#ece4cc'); } },
    // Annie Oakley: Riddled Card. Six shots before the card hits the ground.
    riddle: { speed: 620, y: 92, burst: { n: 6, gap: 0.06, jitter: 20 }, dmg: 1.8, w: 5, h: 3, fx: 'stun', cool: 1.6, sfx: 'shot', hitSfx: 'punch', word: 'RIDDLED!', life: 0.8,
      draw(g, p, s, t) { RIG.line(g, -s * 8, 0, 0, 0, 'rgba(255,230,160,0.5)', 1); RIG.ball(g, 0, 0, 1.6, '#e8d8a0'); } },
    // Annie Oakley: Clay Pigeons. Flung up, shot to pieces, the shards come down on you.
    pigeons: { sky: { count: 4, spread: 30, delay: 0.45, gap: 0.1, speed: 520 }, dmg: 3, w: 9, h: 6, fx: 'stun', cool: 1.7, sfx: 'shot', sfx2: 'shatter', hitSfx: 'shatter', word: 'PULL!',
      draw(g, p, s, t) { g.rotate(t * 12); g.fillStyle = '#d86a2a'; g.beginPath(); g.moveTo(-6, 0); g.lineTo(-2, -4); g.lineTo(5, -2); g.lineTo(3, 3); g.closePath(); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(-2, -1, 4, 1.2); } },
    // Calamity Jane: three fast shots from the hip
    sixgun: { speed: 640, y: 70, burst: { n: 3, gap: 0.1, jitter: 0 }, dmg: 3.4, w: 5, h: 3, fx: 'stun', cool: 1.5, sfx: 'shot', hitSfx: 'punch', word: 'BANG BANG BANG!', life: 0.8,
      draw(g, p, s, t) { RIG.line(g, -s * 10, 0, 0, 0, 'rgba(255,220,140,0.5)', 1.2); RIG.ball(g, 0, 0, 1.8, '#c8b070'); } },
    // John Henry: drives the hammer into the ground, a wave of broken rock along the floor
    rockburst: { speed: 300, y: 8, low: true, trip: true, dmg: 10, w: 22, h: 14, fx: 'trip', cool: 1.7, sfx: 'thud', hitSfx: 'crunch', word: 'ROCK BURST!',
      draw(g, p, s, t) { for (let i = 0; i < 5; i++) { const x = -s * i * 6, h = 10 - i * 1.6 + Math.sin(t * 30 + i) * 2; g.fillStyle = i % 2 ? '#6a625a' : '#8a827a'; g.beginPath(); g.moveTo(x - 5, 6); g.lineTo(x - 2, 6 - h); g.lineTo(x + 3, 6 - h * 0.7); g.lineTo(x + 5, 6); g.closePath(); g.fill(); } g.fillStyle = 'rgba(160,150,130,0.4)'; g.beginPath(); g.ellipse(-s * 10, 4, 18, 4, 0, 0, Math.PI * 2); g.fill(); } },
  },

  // ---------- victory poses (front view) ----------
  winPoses(K) {
    const { R, PI, FX, SFX, FLOOR, game, once, fj, hurtH, rnd, lerp } = K;
    const bubble = (f, str, fill = 'gold') => game.phase !== 'fatalend' && game.bubbles.push({ str, x: f.x, y: f.y - hurtH(f) - 22, t: 0, life: 1.8, size: 13, fill });
    return {
      // walks off, then glances back over his shoulder at the camera
      bigfoot: { fp: t => ({ aR: [0.3 + Math.sin(t * 5) * 0.2, 0.3], aL: [0.3 - Math.sin(t * 5) * 0.2, 0.3], head: t > 1.2 ? 0.3 : -0.05, sway: Math.sin(t * 5) * 0.04, liftR: Math.max(0, Math.sin(t * 5)) * 5, liftL: Math.max(0, -Math.sin(t * 5)) * 5 }),
        fx(f, t) { if (once(f, 'look', t, 1.3)) SFX.sniff(); } },
      // wings spread, red eyes flare, the screen dims
      mothman: { fp: t => ({ aR: [lerp(0.3, 2.2, Math.min(1, t / 0.6)), 0.2], aL: [lerp(0.3, 2.2, Math.min(1, t / 0.6)), 0.2], head: -0.05 }),
        fx(f, t) { if (once(f, 'flare', t, 0.6)) { SFX.hiss(); game.flash = 0.12; } },
        draw(g, f, t) { if (t > 0.6) { g.fillStyle = `rgba(0,0,0,${Math.min(0.45, (t - 0.6) * 0.5)})`; g.fillRect(f.x - 600, 0, 1200, 400); const h = fj(f, 'head'); for (const dx of [-4, 4]) { g.fillStyle = 'rgba(255,30,20,0.4)'; g.beginPath(); g.arc(h[0] + dx, h[1] - 8, 7, 0, PI * 2); g.fill(); } } } },
      // screeches at the sky
      jersey: { fp: t => ({ aR: [1.8 + Math.sin(t * 8) * 0.2, 0.3], aL: [1.8 + Math.sin(t * 8 + 1) * 0.2, 0.3], head: -0.4, jaw: t > 0.5 ? 1 : 0 }),
        fx(f, t) { if (once(f, 's', t, 0.5)) { SFX.scream(); bubble(f, 'SKREEEE!', 'blood'); } } },
      // howls on two legs
      dogman: { fp: t => ({ aR: [0.5, 0.6], aL: [0.5, 0.6], head: -0.45, jaw: t > 0.4 && t < 2.4 ? 1 : 0 }),
        fx(f, t) { if (once(f, 'h', t, 0.4)) { SFX.howl(); bubble(f, 'AROOOOO!', 'white'); } } },
      // rests the hammer on his shoulder and wipes his brow
      henry: { fp: t => ({ aR: [2.6, 1.0], aL: t > 0.8 && t < 1.8 ? [2.4, 2.2] : [0.3, 0.2], head: 0.05 }),
        fx(f, t) { if (once(f, 'w', t, 1.0)) bubble(f, 'ANOTHER DAY.', 'white'); },
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1], h[0] - 6, h[1] + 30, '#5a3a1a', 2.6); g.fillStyle = '#4a4e56'; g.fillRect(h[0] - 12, h[1] - 6, 14, 9); } },
      // twirls the rifle and takes a stage bow
      annie: { fp: t => t < 1.2 ? { aR: [2.2, 0.5], aL: [0.3, 0.2] } : { aR: [0.6, 0.3], aL: [0.6, 0.3], head: 0.4, sway: 0.05 },
        fx(f, t) { if (once(f, 'b', t, 1.3)) { SFX.ding(); bubble(f, 'LITTLE SURE SHOT!'); } },
        draw(g, f, t) { if (t < 1.2) { const h = fj(f, 'handR'); g.save(); g.translate(h[0], h[1] - 4); g.rotate(t * 14); R.line(g, -14, 0, 14, 0, '#2a2a30', 2); R.line(g, -14, 0, -6, 0, '#5a3418', 3.6); g.restore(); } } },
      // twirls the rattlesnake like a lasso and howls like a coyote
      pecos: { fp: t => ({ aR: [2.9, 0.2], aL: [0.3, 0.3], head: t > 1.4 ? -0.4 : 0, jaw: t > 1.4 && t < 2.6 ? 1 : 0 }),
        fx(f, t) { if (once(f, 'y', t, 1.4)) { SFX.howl(); bubble(f, 'YIP YIP AROOO!', 'white'); } },
        draw(g, f, t) { const h = fj(f, 'handR'); g.strokeStyle = '#8a7040'; g.lineWidth = 2; g.beginPath(); g.ellipse(h[0], h[1] - 8, 18, 5, 0, 0, PI * 2); g.stroke(); const a = t * 12; R.ball(g, h[0] + Math.cos(a) * 18, h[1] - 8 + Math.sin(a) * 5, 2.4, '#7a6030'); } },
      // cracks the whip, spits, tips her hat
      calamity: { fp: t => t < 0.6 ? { aR: [2.6, 0.4], aL: [0.3, 0.2] } : t < 1.4 ? { aR: [1.2, 0.2], aL: [0.3, 0.2], head: -0.1 } : { aR: [2.4, 2.3], aL: [0.3, 0.2] },
        fx(f, t) { if (once(f, 'c', t, 0.6)) SFX.slash(); if (once(f, 's', t, 1.0)) { const h = fj(f, 'head'); FX.puff(h[0] + 6, h[1] + 4, 'rgba(200,190,150,0.7)', 2, 1); } if (once(f, 'h', t, 1.5)) bubble(f, "MA'AM'S FINE.", 'white'); },
        draw(g, f, t) { if (t > 0.5 && t < 1.0) { const h = fj(f, 'handR'); g.strokeStyle = '#3a2410'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(h[0], h[1]); g.bezierCurveTo(h[0] + 30, h[1] - 30, h[0] + 50, h[1] + 10, h[0] + 70, h[1] - 6); g.stroke(); } } },
    };
  },
};
