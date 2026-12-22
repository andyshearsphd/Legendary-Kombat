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
      "*Music:* traditional American folk tunes, all in the public domain: Poor Wayfaring Stranger, Pretty Polly, In the Pines, John Henry (an African American work song), Streets of Laredo, Omie Wise, The House Carpenter, Down in the Willow Garden, Tom Dooley, Casey Jones (first sung by Wallace Saunders), Sweet Betsy from Pike and O Death.",
      '',
      "*Why it exists:* I made this to learn how to build with AI, and purely for fun. I'm not making money from this, I don't really intend to, that's not the point.",
      "That said, I'm looking for work, so if it gave you a laugh, a cup of coffee would be much appreciated. Find me on Cash App as *AndyShears1*.",
      '',
      "A *Purple Hippo Arcade* game, built on the Kombat Engine.",
    ],
  },
  ladderGoal: 'THE RED RIVER',
  gongVol: 0.7,
  endingLine: 'THE WOODS ARE QUIET NOW. FOR NOW.',
  mascot: 'bigfoot',
  lore: LORE,                                            // js/lore.js, for the CHARACTERS guide
  projScale: 1.25,                                       // engine 1.21: thrown things drawn a quarter bigger than scale
  cloudScale: 1.7,                                       // engine 1.24: mist and smoke stuns reach much farther
  bios: true,                                            // engine 1.18: CHARACTERS guide on the ABOUT page
  oneEye: true,                                          // engine 1.16: side-profile faces show one eye
  // the title screen: a night forest on a trail camera, glowing eyes in the trees, Bigfoot and Mothman on either side
  titleScene(g, W, H, t) {
    const R = RIG, PI = Math.PI, FL = STAGES.FLOOR;
    let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#04020a'); gr.addColorStop(0.6, '#0a0c12'); gr.addColorStop(1, '#0c140e'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // a low crescent moon behind the pines, with a ring of haze
    gr = g.createRadialGradient(W * 0.72, 92, 4, W * 0.72, 92, 70); gr.addColorStop(0, 'rgba(220,210,190,0.22)'); gr.addColorStop(1, 'rgba(220,210,190,0)'); g.fillStyle = gr; g.fillRect(W * 0.72 - 70, 22, 140, 140);
    g.fillStyle = '#e8e0c8'; g.beginPath(); g.arc(W * 0.72, 92, 16, 0, PI * 2); g.fill(); g.fillStyle = '#04020a'; g.beginPath(); g.arc(W * 0.72 + 6, 88, 15, 0, PI * 2); g.fill();
    // bats crossing the sky
    for (let i = 0; i < 6; i++) { const x = ((t * (26 + i * 7) + i * 97) % (W + 60)) - 30, y = 40 + ((i * 37) % 60) + Math.sin(t * 3 + i) * 6, f = Math.sin(t * 18 + i * 2) * 3;
      g.fillStyle = '#020104'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - 3 - f, x - 8, y + f * 0.5); g.quadraticCurveTo(x - 4, y - 1, x, y + 2); g.quadraticCurveTo(x + 4, y - 1, x + 8, y + f * 0.5); g.quadraticCurveTo(x + 4, y - 3 - f, x, y); g.fill(); }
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
      R.digi(g, x, FL, gg => R.draw(gg, f, stance(ph), {}), { phase: ph > 0 ? 1 : 0, cache: def, key: 'title' });   // each one redrawn every other frame, as in a fight
      g.restore();
    }
    // the trail camera's green night-vision cast, scan lines and its stamp
    g.fillStyle = 'rgba(40,110,60,0.1)'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const sec = Math.floor(t) % 60, min = 13 + Math.floor(t / 60) % 47;
    g.font = '10px monospace'; g.textAlign = 'right'; g.fillStyle = 'rgba(230,240,230,0.85)';
    g.font = '8px monospace'; g.textAlign = 'left';
    g.fillText(`CAM 03  10-20-1967  03:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`, 10, 28);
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
  muteKey: 'legendary_muted',
  ladder: { mirror: true, endurance: 2, opponents: 15 },
  comboDamage: { from: 3, scale: 0.85, cap: 25, healCap: 6 },

  // ---------- the announcer: a late-night paranormal call-in show, crackling over the radio ----------
  // the finish call follows each fighter's pronoun (engine default): FINISH HIM, FINISH HER or FINISH IT
  calls: { flawless: 'FLAWLESS VICTORY', next: 'NEXT SIGHTING', mirror: 'DOPPELGANGER', endurance: 'PACK HUNT' },
  voiceClips: 'voice/',
  voice: { pitch: 0.7, rate: 0.95, prefer: /Daniel|Fred|Alex|Google US English|Male/i, radio: true },

  // ---------- music: traditional American folk tunes, all public domain, set down from memory for the engine's synth ----------
  // Melodies only, no lyrics. Note lengths are in sixteenths; one chord per bar. follow keeps the chords with the melody.
  tunes: [
    // 0. Pretty Polly: the Appalachian murder ballad
    { name: 'Pretty Polly', bpm: 132, follow: true, chords: 'Dm C Dm Dm Dm C Dm Dm',
      notes: 'D5/4 C5/2 A4/2 D5/4 C5/2 A4/2 G4/2 A4/2 C5/4 C5/4 r/4 D5/4 F5/4 E5/2 D5/2 C5/4 D5/12 r/4 A4/2 C5/2 D5/4 D5/4 F5/4 E5/4 D5/2 C5/2 A4/4 G4/4 A4/4 C5/4 A4/2 G4/2 F4/4 D4/12 r/4' },
    // 1. In the Pines
    { name: 'In the Pines', bpm: 116, follow: true, chords: 'Em Em C B Em C B Em',
      notes: 'B4/4 B4/4 A4/2 G4/2 E4/4 B4/4 B4/4 A4/2 G4/2 E4/4 G4/2 A4/2 B4/4 D5/4 B4/4 B4/4 A4/4 F#4/8 E5/4 D5/4 B4/4 A4/4 G4/4 A4/4 B4/8 A4/4 G4/4 F#4/4 D#4/4 E4/12 r/4' },
    // 2. John Henry: the steel-driving man's song, from the African American work-song tradition
    { name: 'John Henry', bpm: 120, follow: true, chords: 'Em Em Am Em Em B Em Em',
      notes: 'E4/2 G4/2 B4/4 B4/4 A4/2 G4/2 B4/4 B4/4 G4/8 A4/2 C5/2 E5/4 E5/4 D5/2 C5/2 B4/12 r/4 E5/4 D5/4 B4/4 G4/4 A4/4 B4/4 F#4/8 G4/4 A4/2 G4/2 E4/4 D4/4 E4/12 r/4' },
    // 3. Streets of Laredo: the dying cowboy
    { name: 'Streets of Laredo', bpm: 104, follow: true, chords: 'D A A D D A A D',
      notes: 'A4/2 D5/2 D5/4 D5/2 E5/2 F#5/4 E5/4 D5/4 C#5/8 A4/2 C#5/2 E5/4 E5/2 F#5/2 G5/4 F#5/12 r/4 A5/4 F#5/4 D5/4 F#5/4 E5/4 C#5/4 A4/8 B4/4 C#5/4 E5/4 C#5/4 D5/12 r/4' },
    // 4. Omie Wise: an 1808 drowning in the Deep River, North Carolina
    { name: 'Omie Wise', bpm: 124, follow: true, chords: 'Am G Am Em Am G Am Am',
      notes: 'E4/2 A4/2 A4/4 C5/4 B4/2 A4/2 G4/4 E4/4 G4/8 A4/2 C5/2 D5/4 E5/4 D5/2 C5/2 B4/12 r/4 E5/4 D5/2 C5/2 A4/4 C5/4 D5/4 B4/4 G4/8 A4/4 C5/2 B4/2 G4/4 E4/4 A4/12 r/4' },
    // 5. The House Carpenter: the devil comes back for his old love
    { name: 'The House Carpenter', bpm: 108, follow: true, chords: 'Em D Em D Em D Em Em',
      notes: 'E4/4 B4/4 B4/4 A4/4 B4/4 D5/4 B4/4 A4/4 G4/4 A4/4 B4/4 G4/4 E4/4 D4/4 E4/8 B4/4 D5/4 E5/4 D5/4 B4/4 A4/4 G4/4 A4/4 B4/4 G4/4 E4/4 D4/4 E4/12 r/4' },
    // 6. Down in the Willow Garden
    { name: 'Down in the Willow Garden', bpm: 100, follow: true, chords: 'G G C D G C D G',
      notes: 'D4/4 G4/4 G4/4 A4/4 B4/6 A4/2 G4/8 E4/4 G4/4 A4/4 B4/4 A4/12 r/4 D5/4 D5/4 B4/4 G4/4 E5/6 D5/2 B4/8 A4/4 B4/4 A4/4 F#4/4 G4/12 r/4' },
    // 7. Tom Dooley: an 1866 North Carolina murder and hanging
    { name: 'Tom Dooley', bpm: 112, follow: true, chords: 'Em Em D D Em Em D Em',
      notes: 'B4/4 B4/2 B4/2 D5/4 E5/4 G5/4 E5/4 D5/8 A4/4 A4/2 A4/2 B4/4 D5/4 E5/12 r/4 B4/4 B4/2 B4/2 D5/4 E5/4 G5/4 E5/4 D5/4 B4/4 A4/4 B4/4 D5/4 B4/4 E4/12 r/4' },
    // 8. Casey Jones: the 1909 song (first made up by Wallace Saunders, a roundhouse worker)
    { name: 'Casey Jones', bpm: 136, follow: true, chords: 'G G D D D D D G',
      notes: 'D5/4 B4/4 G4/4 B4/4 D5/6 E5/2 D5/8 C5/4 A4/4 F#4/4 A4/4 C5/12 r/4 C5/4 C5/4 B4/4 A4/4 A4/4 F#4/4 D4/8 A4/4 B4/4 C5/4 A4/4 B4/12 r/4' },
    // 9. Sweet Betsy from Pike: the gold-rush trail song
    { name: 'Sweet Betsy from Pike', bpm: 128, follow: true, chords: 'G G C D G C D G',
      notes: 'D4/4 G4/4 G4/4 G4/4 A4/4 B4/4 G4/8 C5/4 C5/4 B4/4 A4/4 A4/12 r/4 B4/4 D5/4 D5/4 D5/4 E5/4 D5/4 B4/8 A4/4 B4/4 A4/4 F#4/4 G4/12 r/4' },
    // 10. O Death: Death and a dying man bargaining
    { name: 'O Death', bpm: 96, follow: true, chords: 'Am Am G Am Am G Am Am',
      notes: 'A4/4 C5/4 A4/8 A4/4 C5/4 A4/8 D5/2 E5/2 D5/4 C5/4 A4/4 C5/4 A4/4 G4/4 A4/4 E5/4 E5/4 D5/4 C5/4 D5/4 C5/4 A4/4 G4/4 A4/4 C5/4 D5/2 C5/2 A4/4 A4/12 r/4' },
  ],
  // the title screen and menus: Poor Wayfaring Stranger, slow
  menuTune: { name: 'Poor Wayfaring Stranger', bpm: 76, follow: true, chords: 'Dm Dm Gm Dm Dm Dm Gm Dm F C Dm A F C Gm Dm',
    notes: 'A4/2 D5/6 D5/4 F5/4 E5/4 D5/4 C5/4 A4/4 D5/6 C5/2 A4/4 G4/4 A4/12 r/4 A4/2 D5/6 D5/4 F5/4 E5/4 D5/4 C5/4 A4/4 D5/6 C5/2 A4/4 G4/4 D5/12 r/4 ' +
      'F5/4 F5/4 G5/4 A5/4 A5/4 G5/4 F5/4 E5/4 F5/6 E5/2 D5/4 C5/4 A4/12 r/4 F5/4 F5/4 G5/4 A5/4 A5/4 G5/4 F5/4 E5/4 D5/6 C5/2 A4/4 G4/4 D5/12 r/4' },
  // the ending: O Death, slower
  endingTune: { name: 'O Death (slow)', bpm: 72, follow: true, chords: 'Am Am G Am Am G Am Am',
    notes: 'A4/4 C5/4 A4/8 A4/4 C5/4 A4/8 D5/2 E5/2 D5/4 C5/4 A4/4 C5/4 A4/4 G4/4 A4/4 E5/4 E5/4 D5/4 C5/4 D5/4 C5/4 A4/4 G4/4 A4/4 C5/4 D5/2 C5/2 A4/4 A4/12 r/4' },

  // ---------- projectiles ----------
  projectiles: {
    // Bigfoot: the 1958 road crew's gear kept getting moved around. Here it comes back: a fuel drum, lobbed.
    // Bigfoot: the 1958 road crew's 55-gallon fuel drum, big and plain to read: ribbed steel, stenciled FUEL, a rusty rim
    equipment: { speed: 250, vy: -360, grav: 820, bounce: 0.15, dmg: 11, w: 20, h: 24, fx: 'knock', launch: [220, -300], life: 2, cool: 1.8, sfx: 'whoosh', hitSfx: 'clang', word: 'EQUIPMENT TOSS!', burstGibs: ['chunk'],
      draw(g, p, s, t) { g.rotate(t * 6 * s); const W = 15, H = 21;
        g.fillStyle = '#2e5a2a'; g.fillRect(-W, -H, W * 2, H * 2); g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(-W + 3, -H, 4, H * 2); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(W - 5, -H, 5, H * 2);
        g.fillStyle = '#1e3a1c'; for (const y of [-H * 0.4, H * 0.4]) g.fillRect(-W, y - 1.5, W * 2, 3);
        g.fillStyle = '#8a4a1a'; g.fillRect(-W, -H, W * 2, 2.5); g.fillRect(-W, H - 2.5, W * 2, 2.5);
        g.fillStyle = '#e8d8a0'; g.font = 'bold 9px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('FUEL', 0, 4);
        g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(0, -H, W, 3, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a5a5a'; g.fillRect(-W * 0.5, -H - 1.5, 4, 2); } },
    // Bigfoot: Ape Canyon, 1924. Rocks rain down on the cabin all night.
    // he points up and calls the rocks down (point), 20% bigger boulders that burst into chunks where they hit
    apecanyon: { point: true, sky: { count: 3, spread: 40, delay: 0.45, gap: 0.18, speed: 600 }, dmg: 5, w: 14.5, h: 14.5, fx: 'stun', cool: 1.9, sfx: 'whoosh', hitSfx: 'thud', word: 'APE CANYON!', burstGibs: ['chunk'], warn: true,
      draw(g, p, s, t) { g.rotate(t * 5); g.scale(1.2, 1.2); g.fillStyle = '#6a6460'; g.beginPath(); g.moveTo(-10, -2); g.lineTo(-5, -9); g.lineTo(5, -10); g.lineTo(10, -2); g.lineTo(7, 8); g.lineTo(-6, 9); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-5, -8, 8, 3); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-4, 4, 10, 3); } },
    // Mothman: the red eyes, a glare beam that leaves you reeling
    redeyes: { from: 'head', speed: 430, y: 112, dmg: 7, w: 16, h: 8, fx: 'daze', cool: 1.6, sfx: 'pew', hitSfx: 'punch', word: 'RED EYES!',
      draw(g, p, s, t) { for (const dy of [-3, 3]) { const gr = g.createLinearGradient(-s * 40, 0, s * 8, 0); gr.addColorStop(0, 'rgba(255,30,20,0)'); gr.addColorStop(1, 'rgba(255,40,20,0.9)'); g.fillStyle = gr; g.fillRect(Math.min(-s * 40, s * 8), dy - 1.6, 48, 3.2); g.fillStyle = '#ffd0c0'; g.beginPath(); g.arc(s * 6, dy, 2.2, 0, Math.PI * 2); g.fill(); } } },
    // Dogman: throws a bone that comes back to him
    bone: { speed: 340, y: 80, boomerang: true, turn: 0.55, dmg: 7, w: 12, h: 6, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'thud', word: 'FETCH!',
      draw(g, p, s, t) { g.rotate(t * 16); RIG.line(g, -8, 0, 8, 0, '#ece4cc', 3); for (const x of [-9, 9]) for (const y of [-2, 2]) RIG.ball(g, x, y, 2.2, '#ece4cc'); } },
    // Annie Oakley: Riddled Card. Six shots before the card hits the ground.
    riddle: { hitscan: true, speed: 900, y: 92, burst: { n: 6, gap: 0.06, jitter: 20 }, dmg: 1.8, w: 5, h: 3, fx: 'stun', cool: 1.6, sfx: 'shot', hitSfx: 'punch', word: 'RIDDLED!', life: 0.8,
      draw(g, p, s, t) { RIG.line(g, -s * 8, 0, 0, 0, 'rgba(255,230,160,0.5)', 1); RIG.ball(g, 0, 0, 1.6, '#e8d8a0'); } },
    // Annie Oakley: Clay Pigeons. She flings the clays up over the foe's head (preDraw), shoots them, and the shards come
    // down right on the foe, following them (track) so they can't step out from under; sure shots, so only a block helps.
    pigeons: { sky: { count: 4, spread: 26, delay: 0.5, gap: 0.08, speed: 560 }, track: true, hitscan: true, warn: false, dmg: 3, w: 9, h: 6, fx: 'stun', cool: 1.7, sfx: 'whoosh', sfx2: 'shot', hitSfx: 'shatter', word: 'PULL!', burstGibs: ['chunk'],
      preDraw(g, p, u) {
        const a = p.o, x0 = a.x + a.face * 10, y0 = 186 - 90 * a.d.k, x1 = p.x, y1 = 26, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 50;
        if (u > 0.92) { g.fillStyle = 'rgba(255,240,160,0.9)'; g.beginPath(); g.arc(x1, y1, 9 * (u - 0.92) * 12, 0, Math.PI * 2); g.fill(); return; }
        g.save(); g.translate(x, y); g.rotate(u * 18); g.fillStyle = '#d86a2a'; g.beginPath(); g.ellipse(0, 0, 7, 2.6, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(-3, -0.6, 6, 1.2); g.restore();
      },
      draw(g, p, s, t) { g.rotate(t * 12); g.fillStyle = '#d86a2a'; g.beginPath(); g.moveTo(-6, 0); g.lineTo(-2, -4); g.lineTo(5, -2); g.lineTo(3, 3); g.closePath(); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(-2, -1, 4, 1.2); } },
    // Calamity Jane: three fast shots from the hip
    sixgun: { speed: 640, y: 70, burst: { n: 3, gap: 0.1, jitter: 0 }, dmg: 3.4, w: 5, h: 3, fx: 'stun', cool: 1.5, sfx: 'shot', hitSfx: 'punch', word: 'BANG BANG BANG!', life: 0.8,
      draw(g, p, s, t) { RIG.line(g, -s * 10, 0, 0, 0, 'rgba(255,220,140,0.5)', 1.2); RIG.ball(g, 0, 0, 1.8, '#c8b070'); } },
    // John Henry: drives the hammer into the ground, a wave of broken rock along the floor
    rockburst: { speed: 300, y: 8, low: true, trip: true, dmg: 10, w: 22, h: 14, fx: 'trip', cool: 1.7, sfx: 'thud', hitSfx: 'crunch', word: 'ROCK BURST!',
      draw(g, p, s, t) { for (let i = 0; i < 5; i++) { const x = -s * i * 6, h = 10 - i * 1.6 + Math.sin(t * 30 + i) * 2; g.fillStyle = i % 2 ? '#6a625a' : '#8a827a'; g.beginPath(); g.moveTo(x - 5, 6); g.lineTo(x - 2, 6 - h); g.lineTo(x + 3, 6 - h * 0.7); g.lineTo(x + 5, 6); g.closePath(); g.fill(); } g.fillStyle = 'rgba(160,150,130,0.4)'; g.beginPath(); g.ellipse(-s * 10, 4, 18, 4, 0, 0, Math.PI * 2); g.fill(); } },
    // Skunk Ape: a belch of swamp gas that it lights into a roaring flamethrower jet, a long cone of fire from its mouth
    swampgas: { from: 'head', speed: 430, fire: true, dmg: 10, w: 26, h: 18, fx: 'knock', cool: 1.8, sfx: 'flame', hitSfx: 'fire', word: 'SWAMP GAS!', life: 0.75,
      draw(g, p, s, t) { const L = Math.min(170, 40 + t * 430), fl = Math.sin(t * 50) * 2;
        g.save(); g.scale(s, 1);
        // outer red-orange, then orange, then the white-yellow core, each a flickering cone pointing back at the mouth
        for (const [w, c] of [[22, 'rgba(200,40,10,0.55)'], [15, 'rgba(255,130,20,0.8)'], [8, 'rgba(255,230,120,0.95)'], [3.5, 'rgba(255,255,230,1)']]) {
          g.fillStyle = c; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(-L * 0.5, -w * 0.7 + fl, 0, -w); g.quadraticCurveTo(w * 0.9, 0, 0, w); g.quadraticCurveTo(-L * 0.5, w * 0.7 - fl, -L, 0); g.fill(); }
        // licks of flame curling off the top
        for (let i = 0; i < 5; i++) { const x = -L * (0.2 + i * 0.15), y = -10 - Math.abs(Math.sin(t * 30 + i)) * 10; g.fillStyle = 'rgba(255,150,30,0.7)'; g.beginPath(); g.moveTo(x - 4, -6); g.quadraticCurveTo(x, y - 4, x + 4, -6); g.fill(); }
        g.restore(); } },
    // Skunk Ape: hurls a live alligator, big and unmistakable: armored snout full of teeth, eye bumps, a ridged back,
    // splayed clawed legs and a long tail, thrashing in the air
    gator: { speed: 300, vy: -260, grav: 700, dmg: 13, w: 46, h: 16, fx: 'knock', launch: [240, -280], life: 2, cool: 2.0, sfx: 'whoosh', hitSfx: 'chomp', word: 'GATOR TOSS!',
      draw(g, p, s, t) { g.save(); g.scale(s * 1.5, 1.5); g.rotate(Math.sin(t * 9) * 0.15); const th = Math.sin(t * 14) * 4, jaw = Math.abs(Math.sin(t * 8)) * 3;
        const G = '#3e5228', GD = '#26341a', GL = '#a8a878';
        // tail
        g.fillStyle = G; g.beginPath(); g.moveTo(-10, -4); g.quadraticCurveTo(-24, -3 + th * 0.5, -36, th); g.quadraticCurveTo(-24, 3 + th * 0.5, -10, 4); g.fill();
        // body and the pale belly
        g.beginPath(); g.ellipse(0, 0, 13, 5.5, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = GL; g.beginPath(); g.ellipse(0, 3, 11, 2.2, 0, 0, Math.PI * 2); g.fill();
        // legs, splayed with claws
        g.fillStyle = GD; for (const [x, a] of [[-8, 1], [7, -1]]) for (const sd of [-1, 1]) { const lx = x, ly = sd * 4; g.beginPath(); g.moveTo(lx - 2, ly); g.lineTo(lx + 2, ly); g.lineTo(lx + 3 + a * 2, ly + sd * 6); g.lineTo(lx - 1 + a * 2, ly + sd * 6); g.fill(); g.fillRect(lx + a * 2 - 1, ly + sd * 6 - 0.5, 5, 1.2); }
        // head: long flat snout, upper jaw with teeth, lower jaw dropping open
        g.fillStyle = G; g.beginPath(); g.moveTo(10, -4.5); g.lineTo(28, -2.5); g.quadraticCurveTo(31, -1, 28, 0); g.lineTo(10, 1); g.fill();
        g.fillStyle = GD; g.beginPath(); g.moveTo(10, 1); g.lineTo(27, 0.5 + jaw); g.lineTo(26, 2.5 + jaw); g.lineTo(10, 3.5); g.fill();
        g.fillStyle = '#f0e8d0'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(13 + i * 2.6, 0); g.lineTo(14 + i * 2.6, 1.8); g.lineTo(15 + i * 2.6, 0); g.fill(); }
        g.fillStyle = '#8a0a10'; g.fillRect(12, 1, 14, Math.max(0, jaw - 0.5));
        g.fillStyle = G; g.beginPath(); g.arc(14, -4.6, 1.8, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e8c020'; g.fillRect(13.6, -5.4, 1.8, 1.2); g.fillStyle = '#000'; g.fillRect(14.3, -5.4, 0.5, 1.2);
        // the ridged scutes down the back and tail
        g.fillStyle = GD; for (let i = 0; i < 12; i++) { const x = 10 - i * 3.8, y = i < 5 ? -5.5 : -3 + (i - 5) * 0.1 + th * (i - 4) / 10; g.beginPath(); g.moveTo(x - 1.4, y + 1); g.lineTo(x, y - 1.6); g.lineTo(x + 1.4, y + 1); g.fill(); }
        g.restore(); } },
    // Jackalope: unscrews its antlers and flings them like boomerangs
    antlers: { speed: 320, y: 70, boomerang: true, turn: 0.5, dmg: 7, w: 14, h: 12, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'punch', word: 'SCREW-ON ANTLERS!',
      draw(g, p, s, t) { g.rotate(t * 14); g.strokeStyle = '#e8dcc0'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 6); g.quadraticCurveTo(-3, -2, -1, -10); g.moveTo(-1.8, -2); g.lineTo(5, -6); g.moveTo(-2, -6); g.lineTo(-8, -9); g.stroke(); } },
    // Jackalope: a tossed whiskey bottle, and the foe staggers
    whiskey: { speed: 280, vy: -300, grav: 820, dmg: 6, w: 10, h: 18, fx: 'daze', life: 1.6, cool: 1.7, sfx: 'whoosh', hitSfx: 'shatter', word: 'WHISKEY LURE!',
      // a big brown fifth of whiskey with a cork and a label, tumbling end over end
      draw(g, p, s, t) { g.rotate(t * 9); g.scale(1.8, 1.8);
        g.fillStyle = 'rgba(110,60,16,0.95)'; g.beginPath(); g.moveTo(-4, 7); g.lineTo(-4, -3); g.quadraticCurveTo(-4, -6, -1.4, -7); g.lineTo(-1.4, -11); g.lineTo(1.4, -11); g.lineTo(1.4, -7); g.quadraticCurveTo(4, -6, 4, -3); g.lineTo(4, 7); g.closePath(); g.fill();
        g.fillStyle = '#c8a070'; g.fillRect(-1.5, -13, 3, 2.4); g.fillStyle = '#e8dcc0'; g.fillRect(-4, -1, 8, 5); g.fillStyle = '#7a1a10'; g.fillRect(-3, 0.4, 6, 1); g.fillRect(-2, 2.2, 4, 0.8);
        g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-3, -4, 1, 10); } },
    // Van Meter Visitor: catches the doctor's five bullets and fires them back
    fiveshots: { speed: 600, y: 84, burst: { n: 5, gap: 0.08, jitter: 14 }, dmg: 2.4, w: 5, h: 3, fx: 'stun', cool: 1.6, sfx: 'shot', hitSfx: 'punch', word: 'FIVE SHOTS BACK!', life: 0.8,
      draw(g, p, s, t) { RIG.line(g, -s * 9, 0, 0, 0, 'rgba(255,250,200,0.5)', 1.2); RIG.ball(g, 0, 0, 1.8, '#b8a070'); } },
    // Loveland Frogman: a shower of sparks off the wand
    sparks: { speed: 380, y: 86, burst: { n: 4, gap: 0.07, jitter: 16 }, dmg: 2.6, w: 8, h: 8, fx: 'stun', cool: 1.5, sfx: 'pew', hitSfx: 'punch', word: 'SPARK WAND!', life: 0.9,
      // a bolt of sparks: bright straight streaks trailing the shot, with short spiky rays flickering off the head
      draw(g, p, s, t) { g.lineCap = 'round';
        for (let i = 0; i < 4; i++) { const y = (i - 1.5) * 2.4 + Math.sin(t * 40 + i) * 1.2, L = 14 + i * 4; g.strokeStyle = i % 2 ? 'rgba(255,244,160,0.95)' : 'rgba(160,216,255,0.95)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-s * L, y); g.lineTo(0, y * 0.3); g.stroke(); }
        for (let i = 0; i < 6; i++) { const a = t * 25 + i * 1.05, L = 3 + ((i * 7 + Math.floor(t * 30)) % 5); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); }
        g.lineCap = 'butt'; } },
    // Davy Crockett: Old Betsy, a long-range rifle shot
    betsy: { speed: 720, y: 96, dmg: 9, w: 6, h: 3, fx: 'knock', cool: 1.7, sfx: 'shot', hitSfx: 'punch', word: 'OLD BETSY!', life: 1.2,
      draw(g, p, s, t) { RIG.line(g, -s * 16, 0, 0, 0, 'rgba(255,230,160,0.5)', 1.2); RIG.ball(g, 0, 0, 2, '#9a9aa0'); } },
    // Johnny Appleseed: rapid-fire hard little cider apples
    apples: { speed: 380, y: 88, burst: { n: 4, gap: 0.11, jitter: 18 }, dmg: 2.8, w: 7, h: 7, fx: 'stun', cool: 1.6, sfx: 'whoosh', hitSfx: 'thud', word: 'APPLE BARRAGE!', life: 1,
      draw(g, p, s, t) { g.rotate(t * 9); RIG.ball(g, 0, 0, 3.6, '#a8241a'); RIG.ball(g, -1, -1, 1.2, 'rgba(255,200,180,0.5)'); RIG.line(g, 0, -3.4, 0.6, -5.4, '#4a2a10', 0.8); } },
    // Kit Carson: a steel beaver trap skidded along the floor that snaps the foe's ankle
    // Kit Carson: a big, bright steel beaver trap skidding along the floor, jaws open; it snaps shut on the foe and knocks them down
    beavertrap: { speed: 230, y: 4, low: true, trip: true, dmg: 10, w: 30, h: 14, fx: 'trip', cool: 1.8, sfx: 'whoosh', hitSfx: 'clang', word: 'SNAP!',
      draw(g, p, s, t) { g.save(); g.scale(1.9, 1.9);
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 3, 12, 2.4, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#c8ccd4'; g.lineWidth = 1.8; g.beginPath(); g.ellipse(0, 0, 10, 3.4, 0, 0, Math.PI * 2); g.stroke();   // the base ring
        g.fillStyle = '#e8ecf2'; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(0, -9, 10, 0); g.lineTo(9, 0.6); g.quadraticCurveTo(0, -7.6, -9, 0.6); g.closePath(); g.fill();   // the open jaws
        g.fillStyle = '#ffffff'; for (let i = -7; i <= 7; i += 2.3) { g.beginPath(); g.moveTo(i, -6.5 + Math.abs(i) * 0.35); g.lineTo(i + 0.9, -4.2 + Math.abs(i) * 0.3); g.lineTo(i - 0.9, -4.2 + Math.abs(i) * 0.3); g.fill(); }
        g.fillStyle = '#d8b040'; g.fillRect(-2, -1, 4, 2);   // the pan
        g.strokeStyle = '#b8bcc4'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-10, 0); for (let i = 1; i <= 5; i++) g.lineTo(-10 - s * i * 3, (i % 2) * 1.4); g.stroke();   // the chain
        g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-6, -1.6, 4, 0.8);
        g.restore(); } },
    // Kit Carson: a rifle shot from the shoulder, a sure shot with a long bright tracer (block it, don't dodge it)
    trapperrifle: { speed: 900, y: 92, hitscan: true, dmg: 9, w: 8, h: 4, fx: 'knock', cool: 1.6, sfx: 'shot', hitSfx: 'punch', word: "TRAPPER'S RIFLE!", life: 1.0,
      draw(g, p, s, t) { const gr = g.createLinearGradient(-s * 60, 0, 0, 0); gr.addColorStop(0, 'rgba(255,230,160,0)'); gr.addColorStop(1, 'rgba(255,240,190,0.95)'); g.strokeStyle = gr; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-s * 60, 0); g.lineTo(0, 0); g.stroke(); RIG.ball(g, 0, 0, 2.6, '#fff4d0'); } },
    // Casey Jones: the whippoorwill whistle, so shrill it stuns
    // Champ: Bulwagga Bay Surge, a big curling wave rolling across the floor (it stays low, so it can be jumped)
    surge: { speed: 260, y: 14, low: true, dmg: 9, w: 26, h: 14, fx: 'trip', cool: 1.8, sfx: 'splat', hitSfx: 'splat', word: 'BAY SURGE!', life: 2.4,
      // a breaking wave seen side on, rolling the way it travels: a long back slope, a crest that curls over a dark hollow, foam
      draw(g, p, s, t) { const sw = Math.sin(t * 9) * 1.5; g.save(); g.scale(s * 1.4, 1.4);
        g.fillStyle = 'rgba(24,60,80,0.95)'; g.beginPath(); g.moveTo(-50, 10); g.bezierCurveTo(-30, 8, -14, -10, -2, -26 + sw); g.bezierCurveTo(8, -38 + sw, 30, -38 + sw, 40, -24); g.bezierCurveTo(44, -16, 40, -8, 34, -6); g.bezierCurveTo(36, -14, 30, -20, 22, -18); g.bezierCurveTo(14, -16, 14, 0, 24, 10); g.closePath(); g.fill();
        g.fillStyle = 'rgba(8,24,34,0.9)'; g.beginPath(); g.moveTo(22, -18); g.bezierCurveTo(30, -20, 36, -14, 34, -6); g.bezierCurveTo(28, -10, 22, -8, 20, -12); g.closePath(); g.fill();
        g.fillStyle = 'rgba(70,130,150,0.85)'; g.beginPath(); g.moveTo(-34, 10); g.bezierCurveTo(-18, 4, -8, -12, 0, -22 + sw); g.bezierCurveTo(4, -8, 8, 2, 14, 10); g.closePath(); g.fill();
        g.fillStyle = 'rgba(235,245,250,0.95)'; g.beginPath(); g.moveTo(-4, -24 + sw); g.bezierCurveTo(8, -40 + sw, 30, -40 + sw, 40, -24); g.bezierCurveTo(42, -18, 40, -12, 36, -8); g.bezierCurveTo(36, -20, 26, -30 + sw, 12, -30 + sw); g.bezierCurveTo(4, -30 + sw, 0, -26 + sw, -4, -24 + sw); g.fill();
        for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(230,240,245,0.85)'; g.beginPath(); g.arc(38 + Math.sin(t * 17 + i) * 7, -26 + i * 3 + Math.cos(t * 13 + i) * 3, 1.5, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = 'rgba(220,235,240,0.6)'; for (let i = 0; i < 6; i++) g.fillRect(-48 + i * 13, 7 + Math.sin(t * 14 + i) * 1.5, 7, 2);
        g.restore(); } },
    // Chupacabra: Spine Volley. Three quills fly off the arched back and arc down onto the foe.
    spines: { from: 'chest', speed: 330, vy: -200, grav: 520, spread: [-300, -200, -110], dmg: 3.6, w: 7, h: 6, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'slash', word: 'SPINE VOLLEY!', life: 1.4,
      draw(g, p, s, t) { g.save(); g.scale(s, 1); g.rotate(Math.atan2(p.vy || 0, Math.abs(p.vx || 1)));
        g.fillStyle = '#3a2424'; g.beginPath(); g.moveTo(10, 0); g.lineTo(-8, -2.4); g.lineTo(-10, 0); g.lineTo(-8, 2.4); g.closePath(); g.fill();
        g.fillStyle = '#d8ccb0'; g.beginPath(); g.moveTo(10, 0); g.lineTo(5, -1.1); g.lineTo(5, 1.1); g.closePath(); g.fill(); g.restore(); } },
    // the Hodag's Spike Volley: spikes off the ridge of its back, arcing onto the foe
    hodagspikes: { from: 'chest', speed: 340, vy: -200, grav: 520, spread: [-310, -210, -120], dmg: 3.6, w: 7, h: 6, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'slash', word: 'SPIKE VOLLEY!', life: 1.4,
      draw(g, p, s, t) { g.save(); g.scale(s, 1); g.rotate(Math.atan2(p.vy || 0, Math.abs(p.vx || 1)));
        g.fillStyle = '#c8c0a0'; g.beginPath(); g.moveTo(12, 0); g.lineTo(-8, -3); g.lineTo(-10, 0); g.lineTo(-8, 3); g.closePath(); g.fill();
        g.fillStyle = '#3a3020'; g.fillRect(-10, -1, 5, 2); g.restore(); } },
    // John Henry: Ten-Pound Hammer, thrown end over end; it comes back to his hand
    hammerthrow: { overhand: true, speed: 360, y: 96, boomerang: true, turn: 0.55, dmg: 12, w: 16, h: 16, fx: 'knock', cool: 1.8, sfx: 'whoosh', hitSfx: 'clang', word: 'TEN POUNDS!',
      draw(g, p, s, t) { g.rotate(t * 16 * s); RIG.line(g, -14, 0, 14, 0, '#5a3a1a', 3.2); g.fillStyle = '#4a4e56'; g.fillRect(11, -8, 9, 16); g.fillStyle = '#8a8e98'; g.fillRect(11, -8, 9, 3); } },
    // John Henry: Rock Burst, a boulder knocked loose with the hammer, rolling at the foe
    boulder: { speed: 250, y: 0, low: true, trip: true, dmg: 11, w: 22, h: 26, fx: 'trip', cool: 1.8, sfx: 'thud', hitSfx: 'crunch', word: 'ROCK BURST!', life: 2.6,
      draw(g, p, s, t) { const r = 13; g.save(); g.translate(0, -r);
        g.fillStyle = 'rgba(150,140,120,0.35)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-s * (14 + i * 8), r - 2 - i * 2, 4 + i * 2, 0, Math.PI * 2); g.fill(); }
        g.rotate(t * 12 * s);
        g.fillStyle = '#7a7268'; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, rr = r * (0.86 + (i * 37 % 7) / 40); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill();
        g.fillStyle = '#9a9288'; g.beginPath(); g.moveTo(-6, -8); g.lineTo(4, -10); g.lineTo(2, -2); g.lineTo(-7, -2); g.fill();
        g.strokeStyle = 'rgba(30,26,20,0.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-10, 2); g.lineTo(-2, 4); g.lineTo(6, 10); g.moveTo(2, -2); g.lineTo(9, -4); g.stroke();
        g.restore(); } },
    // the Pope Lick Monster's Tin Can Spit: a chewed-up, crumpled tin can hocked at the foe, spinning
    tincan: { from: 'head', speed: 330, vy: -160, grav: 500, dmg: 9, w: 12, h: 12, fx: 'knock', cool: 1.6, sfx: 'whoosh', hitSfx: 'clang', word: 'TIN CAN!', life: 1.6,
      draw(g, p, s, t) { g.rotate(t * 14 * s);
        g.fillStyle = '#a8acb4'; g.beginPath(); g.moveTo(-6, -7); g.lineTo(5, -8); g.lineTo(7, -2); g.lineTo(4, 1); g.lineTo(7, 7); g.lineTo(-5, 8); g.lineTo(-7, 2); g.lineTo(-4, -1); g.closePath(); g.fill();
        g.fillStyle = '#c83a28'; g.beginPath(); g.moveTo(-6.5, -2); g.lineTo(6, -3); g.lineTo(5, 2); g.lineTo(-6, 3); g.fill();
        g.strokeStyle = 'rgba(40,40,48,0.6)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-4, -1); g.lineTo(4, 1); g.moveTo(-2, 4); g.lineTo(3, 6); g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-5, -6, 1.2, 12); } },
    whistle: { wave: true, speed: 330, y: 100, dmg: 6, w: 22, h: 28, fx: 'stun', cool: 1.6, sfx: 'whippoorwill', hitSfx: 'punch', word: 'WHIPPOORWILL!' },
    // the shared sound-wave stuns (engine 1.24 wave): Dogman's Howl and the Jersey Devil's Leeds Screech
    howlwave: { wave: true, speed: 300, y: 96, dmg: 6, w: 22, h: 28, fx: 'stun', push: 200, cool: 1.6, sfx: 'howlShort', hitSfx: 'punch', word: 'AROOO!' },
    screech: { wave: '255,200,200', speed: 320, y: 100, dmg: 6, w: 22, h: 28, fx: 'stun', push: 200, cool: 1.6, sfx: 'scream', hitSfx: 'punch', word: 'SKREEE!' },
    // Casey Jones: a shovelful of burning coal from the firebox
    coal: { speed: 300, vy: -220, grav: 640, spread: [-340, -220, -100], fire: true, dmg: 3.6, w: 7, h: 7, fx: 'stun', cool: 1.7, sfx: 'whoosh', hitSfx: 'fire', word: 'HOT COAL!', life: 1.4,
      draw(g, p, s, t) { RIG.ball(g, 0, 0, 3.4, '#1a1010'); g.fillStyle = Math.sin(t * 30) > 0 ? '#ff7020' : '#ffb040'; g.fillRect(-1.4, -1.4, 2.8, 2.8); } },
    // the Cardiff Giant: breaks off a gypsum slab and hurls it
    slab: { speed: 260, vy: -280, grav: 720, dmg: 12, w: 18, h: 14, fx: 'knock', launch: [240, -300], life: 2, cool: 1.9, sfx: 'whoosh', hitSfx: 'crunch', word: 'GYPSUM SLAB!',
      draw(g, p, s, t) { g.rotate(t * 5 * s); g.fillStyle = '#c8bea8'; g.beginPath(); g.moveTo(-12, -8); g.lineTo(10, -10); g.lineTo(12, 6); g.lineTo(-10, 9); g.closePath(); g.fill(); g.fillStyle = 'rgba(80,70,56,0.35)'; g.fillRect(-8, -2, 16, 2); } },
    // the Cardiff Giant: Barnum's obviously fake copy lumbers across for one swing
    barnum: { speed: 150, y: 0, dmg: 13, w: 30, h: 120, fx: 'knock', launch: [260, -360], life: 3, cool: 2.6, sfx: 'thud', hitSfx: 'thud', word: "BARNUM'S COPY!",
      draw(g, p, s, t) { const b = Math.sin(t * 6) * 3; g.save(); g.scale(s, 1); g.globalAlpha = 0.92;
        g.fillStyle = '#e8e4dc'; g.fillRect(-10, -60 + b, 20, 42); g.fillRect(-9, -18, 7, 18 + b); g.fillRect(2, -18, 7, 18 - b); g.beginPath(); g.arc(0, -70 + b, 10, 0, Math.PI * 2); g.fill();
        g.fillRect(-18, -56 + b, 8, 30); g.fillRect(10, -56 + b, 8, 30);
        g.fillStyle = '#2a2a2a'; g.fillRect(2, -73 + b, 2, 2); g.fillRect(6, -73 + b, 2, 2); g.fillRect(2, -66 + b, 7, 1);
        g.fillStyle = '#e8d070'; g.fillRect(-8, -48 + b, 14, 8); g.fillStyle = '#3a1a08'; g.font = '6px Anton, Impact, sans-serif'; g.fillText('10c', -6, -42 + b);
        g.restore(); } },
    // Paul Bunyan: Babe the Blue Ox stampedes across the arena
    babe: { speed: 360, y: 0, dmg: 14, w: 50, h: 60, fx: 'knock', launch: [320, -380], life: 3, cool: 2.4, sfx: 'thud', hitSfx: 'big', word: 'BABE!',
      draw(g, p, s, t) { const r = Math.sin(t * 18), B = '#4a6aa8', BD = '#2a4478'; g.save(); g.scale(s, 1);
        for (const [x, a] of [[-24, r], [-16, -r], [14, r], [22, -r]]) { g.save(); g.translate(x, -22); g.rotate(a * 0.5); g.fillStyle = BD; g.fillRect(-2.6, 0, 5.2, 22); g.fillStyle = '#1a1410'; g.fillRect(-3, 19, 6, 3); g.restore(); }
        g.fillStyle = B; g.beginPath(); g.ellipse(0, -32, 30, 15, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(30, -38, 11, 9, 0.3, 0, Math.PI * 2); g.fill(); g.fillStyle = '#8aa0c8'; g.beginPath(); g.ellipse(39, -34, 5, 4, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#e8e0c8'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(26, -46); g.quadraticCurveTo(22, -56, 30, -60); g.moveTo(30, -46); g.quadraticCurveTo(36, -56, 44, -54); g.stroke();
        g.fillStyle = '#d82018'; g.fillRect(32, -42, 2.4, 2); g.fillStyle = 'rgba(200,200,210,0.6)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(46 + i * 4, -36 + Math.sin(t * 30 + i), 2, 0, Math.PI * 2); g.fill(); }
        g.restore(); } },
    // Paul Bunyan: Timber! A whole pine comes down on the foe
    timber: { sky: { count: 1, spread: 0, delay: 0.5, gap: 0, speed: 560 }, dmg: 15, w: 26, h: 40, fx: 'knock', cool: 2.2, sfx: 'creak', hitSfx: 'big', word: 'TIMBER!',
      draw(g, p, s, t) { g.fillStyle = '#4a2a14'; g.fillRect(-4, -40, 8, 60); g.fillStyle = '#163020'; for (let i = 0; i < 5; i++) { const w = 6 + i * 4; g.beginPath(); g.moveTo(0, -60 + i * 9); g.lineTo(-w, -46 + i * 9); g.lineTo(w, -46 + i * 9); g.closePath(); g.fill(); } } },
    // Paul Bunyan: Blue Snow, the blizzard that turned Babe blue, slows the foe
    bluesnow: { speed: 220, y: 90, dmg: 6, w: 34, h: 60, fx: 'slow', cool: 2.0, sfx: 'whoosh', hitSfx: 'punch', word: 'BLUE SNOW!', life: 2,
      draw(g, p, s, t) { for (let i = 0; i < 26; i++) { const x = ((i * 37 + t * 80 * s) % 40) - 20, y = ((i * 53 + t * 60) % 60) - 30; g.fillStyle = i % 3 ? 'rgba(140,170,255,0.9)' : 'rgba(220,230,255,0.9)'; g.fillRect(x, y, 2, 2); } } },
    // Beast of Busco: the dam bursts and a surge of pumped lake water floods across
    dambreak: { speed: 280, y: 10, low: true, dmg: 11, w: 44, h: 56, fx: 'knock', cool: 2.0, sfx: 'whoosh', hitSfx: 'splat', word: 'DAM BREAK!',
      // a tall wall of lake water rolling along the ground: layered swells, a curling white crest, spray off the top
      draw(g, p, s, t) { g.save(); g.scale(s, 1); const B = 10, sw = Math.sin(t * 12) * 2;
        for (let i = 3; i >= 0; i--) { const h = 62 - i * 12 + Math.sin(t * 14 + i) * 3, x = -i * 14;
          g.fillStyle = ['rgba(40,80,90,0.92)', 'rgba(60,110,115,0.9)', 'rgba(80,135,130,0.9)', 'rgba(110,160,150,0.9)'][i];
          g.beginPath(); g.moveTo(x - 34, B); g.bezierCurveTo(x - 24, B - h * 0.4, x - 10, B - h, x + 6, B - h + sw); g.bezierCurveTo(x + 18, B - h, x + 24, B - h * 0.7, x + 20, B - h * 0.45); g.quadraticCurveTo(x + 14, B - h * 0.6, x + 12, B - h * 0.4); g.quadraticCurveTo(x + 20, B - h * 0.1, x + 26, B); g.closePath(); g.fill(); }
        g.fillStyle = 'rgba(235,245,245,0.95)'; g.beginPath(); g.moveTo(-6, B - 58 + sw); g.bezierCurveTo(2, B - 66 + sw, 18, B - 66 + sw, 22, B - 54); g.quadraticCurveTo(20, B - 50, 16, B - 52); g.quadraticCurveTo(8, B - 60 + sw, -4, B - 54 + sw); g.fill();
        g.fillStyle = 'rgba(225,240,240,0.8)'; for (let i = 0; i < 10; i++) g.fillRect(14 + Math.sin(t * 20 + i) * 10, B - 70 + i * 3 + Math.cos(t * 17 + i) * 4, 2, 2);
        for (let i = 0; i < 6; i++) g.fillRect(-60 + i * 14, B - 2 + Math.sin(t * 15 + i) * 1.5, 8, 2);
        g.restore(); } },
    // Flatwoods Monster: calls down a fiery meteor like the light the boys saw in 1952
    meteor: { point: true, sky: { count: 1, spread: 0, delay: 0.5, gap: 0, speed: 600 }, fire: true, dmg: 13, w: 18, h: 18, fx: 'knock', cool: 2.0, sfx: 'whoosh', hitSfx: 'boom', word: 'METEOR DROP!',
      draw(g, p, s, t) { const gr = g.createLinearGradient(0, -40, 0, 8); gr.addColorStop(0, 'rgba(255,200,80,0)'); gr.addColorStop(1, 'rgba(255,140,40,0.9)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-6, -40); g.lineTo(6, -40); g.lineTo(8, 0); g.lineTo(-8, 0); g.fill(); RIG.ball(g, 0, 2, 7, '#3a2a20'); g.fillStyle = '#ffb040'; g.beginPath(); g.arc(0, 2, 4, 0, Math.PI * 2); g.fill(); } },
    // Flatwoods Monster: a loud hiss that blasts the foe backward
    hiss: { speed: 300, y: 110, dmg: 7, w: 26, h: 40, fx: 'knock', push: 1, cool: 1.7, sfx: 'hiss', hitSfx: 'punch', word: 'HSSSSSS!',
      draw(g, p, s, t) { for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(150,230,170,${0.7 - i * 0.15})`; g.lineWidth = 1.6; g.beginPath(); for (let y = -18; y <= 18; y += 3) g.lineTo(-s * i * 6 + Math.sin(y * 0.6 + t * 30 + i) * 3, y); g.stroke(); } } },
    // Fresno Nightcrawler: the little one scuttles out and kicks the foe's shins
    babycrawler: { speed: 150, y: 0, low: true, trip: true, dmg: 8, w: 12, h: 34, fx: 'trip', cool: 2.0, sfx: 'squeak', hitSfx: 'kick', word: 'BABY NIGHTCRAWLER!', life: 3.6,
      // a little Nightcrawler toddling along on its own two stilt legs: knees bend, feet lift and plant, the body bobs with each step
      draw(g, p, s, t) { const ph = t * 11, L = 15, bob = Math.abs(Math.sin(ph)) * 1.6, hip = [0, -32 + bob];
        g.save(); g.scale(s, 1);
        for (const o of [0, Math.PI]) { const a = Math.sin(ph + o) * 0.55, lift = Math.max(0, Math.cos(ph + o)) * 4;
          const knee = [hip[0] + Math.sin(a) * L, hip[1] + Math.cos(a) * L], foot = [knee[0] + Math.sin(a - 0.35 - lift * 0.08) * L, Math.min(0, knee[1] + Math.cos(a - 0.35) * L - lift)];
          const c = o ? '#c8c8c4' : '#f0f0ec'; RIG.line(g, hip[0], hip[1], knee[0], knee[1], c, 3.2); RIG.line(g, knee[0], knee[1], foot[0], foot[1], c, 2.8); RIG.line(g, foot[0], foot[1], foot[0] + 3.4, foot[1], c, 2); }
        RIG.ball(g, 0, -37 + bob, 4.6, '#f4f4f0'); g.fillStyle = 'rgba(20,20,20,0.6)'; g.fillRect(2, -38 + bob, 1.8, 1); g.fillStyle = 'rgba(200,220,200,0.2)'; g.beginPath(); g.arc(0, -20, 18, 0, Math.PI * 2); g.fill();
        g.restore(); } },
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
      // WING WRAP: wrapped in its wings like a cloak, red eyes glowing over the top, then it flares them open and screeches
      jersey: { fp: t => t < 1.6 ? ({ aR: [0.9, 1.6], aL: [0.9, 1.6], head: 0.2, jaw: 0 }) : ({ aR: [1.8 + Math.sin(t * 8) * 0.2, 0.3], aL: [1.8 + Math.sin(t * 8 + 1) * 0.2, 0.3], head: -0.4, jaw: 1 }),
        fx(f, t) { if (t < 1.6) f.wingOpen = -1;   // keeps the back wings folded under the cloak until the flare (engine eases them open in a win)
          if (once(f, 's', t, 1.6)) { SFX.scream(); bubble(f, 'SKREEEE!', 'blood'); game.flash = 0.1; } },
        draw(g, f, t) {
          if (t >= 1.6) return;
          const h = fj(f, 'head'), hip = fj(f, 'hip'), k = f.d.k, top = h[1] - 6 * k, bot = hip[1] + 26 * k, cx = (h[0] + hip[0]) / 2, w = 22 * k;
          // the two wings folded round the body, overlapping in front, finger bones running down them
          for (const sd of [-1, 1]) { g.fillStyle = sd < 0 ? '#2a1a16' : '#3a2620'; g.beginPath(); g.moveTo(cx + sd * w * 0.2, top - 6 * k); g.quadraticCurveTo(cx + sd * w * 1.3, top + 20 * k, cx + sd * w * 0.9, bot);
            for (let i = 0; i < 4; i++) g.quadraticCurveTo(cx + sd * w * (0.8 - i * 0.25), bot - 8 * k, cx + sd * w * (0.65 - i * 0.25), bot); g.quadraticCurveTo(cx - sd * w * 0.3, top + 30 * k, cx + sd * w * 0.2, top - 6 * k); g.fill();
            g.strokeStyle = 'rgba(10,6,4,0.8)'; g.lineWidth = 1.4 * k; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(cx + sd * w * 0.25, top - 4 * k); g.quadraticCurveTo(cx + sd * w * (1.0 - i * 0.2), top + 30 * k, cx + sd * w * (0.8 - i * 0.25), bot); g.stroke(); } }
          // the claw hooks at the top of each wing, and the red eyes over the edge
          for (const sd of [-1, 1]) R.poly(g, [[cx + sd * w * 0.2, top - 6 * k], [cx + sd * w * 0.35, top - 12 * k], [cx + sd * w * 0.32, top - 4 * k]], '#d8ccb0');
          for (const dx of [-3, 3]) { g.fillStyle = 'rgba(255,40,20,0.45)'; g.beginPath(); g.arc(h[0] + dx * k, top - 2 * k, 5 * k, 0, PI * 2); g.fill(); g.fillStyle = '#ff3020'; g.beginPath(); g.arc(h[0] + dx * k, top - 2 * k, 1.6 * k, 0, PI * 2); g.fill(); }
        } },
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
        fx(f, t) { if (once(f, 'y', t, 0.9)) { SFX.coyote(); } if (once(f, 'yb', t, 1.4)) bubble(f, 'YIP YIP AROOO!', 'white'); },
        draw(g, f, t) { const h = fj(f, 'handR'); g.strokeStyle = '#8a7040'; g.lineWidth = 2; g.beginPath(); g.ellipse(h[0], h[1] - 8, 18, 5, 0, 0, PI * 2); g.stroke(); const a = t * 12; R.ball(g, h[0] + Math.cos(a) * 18, h[1] - 8 + Math.sin(a) * 5, 2.4, '#7a6030'); } },
      // cracks the whip, spits, tips her hat
      calamity: { fp: t => t < 0.6 ? { aR: [2.6, 0.4], aL: [0.3, 0.2] } : t < 1.4 ? { aR: [1.2, 0.2], aL: [0.3, 0.2], head: -0.1 } : { aR: [2.4, 2.3], aL: [0.3, 0.2] },
        fx(f, t) { if (once(f, 'c', t, 0.6)) SFX.slash(); if (once(f, 's', t, 1.0)) { const h = fj(f, 'head'); FX.puff(h[0] + 6, h[1] + 4, 'rgba(200,190,150,0.7)', 2, 1); } if (once(f, 'h', t, 1.5)) bubble(f, "MA'AM'S FINE.", 'white'); },
        draw(g, f, t) { if (t > 0.5 && t < 1.0) { const h = fj(f, 'handR'); g.strokeStyle = '#3a2410'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(h[0], h[1]); g.bezierCurveTo(h[0] + 30, h[1] - 30, h[0] + 50, h[1] + 10, h[0] + 70, h[1] - 6); g.stroke(); } } },
      // licks its fangs and hisses
      chupa: { fp: t => ({ aR: [0.7, 1.4], aL: [0.7, 1.4], head: 0.15, jaw: Math.sin(t * 8) > 0 ? 0.6 : 0, squat: 0.3 }),
        fx(f, t) { if (once(f, 'h', t, 0.6)) { SFX.hiss(); bubble(f, 'HSSSSSS...', 'blood'); } } },
      // scratches his armpit, sniffs, grins; the flies circle
      skunkape: { fp: t => ({ aR: [2.6, 2.6], aL: [0.3, 0.4], head: t > 1.2 ? -0.1 : 0.2, sway: Math.sin(t * 10) * 0.03 }),
        fx(f, t) { if (once(f, 's', t, 1.2)) { SFX.sniff(); bubble(f, '*SNIFF*', 'white'); } if (Math.random() < 0.2) { const h = fj(f, 'head'); FX.puff(h[0] + rnd(-20, 20), h[1] + rnd(0, 40), 'rgba(120,150,60,0.25)', 1, 2); } } },
      // thumps a hind foot and strikes a postcard pose
      jackalope: { fp: t => ({ aR: [2.4, 0.4], aL: [0.4, 0.4], liftR: t < 1.2 ? Math.max(0, Math.sin(t * 22)) * 4 : 0, head: -0.05 }),
        fx(f, t) { if (once(f, 'p', t, 1.3)) { SFX.thud(); bubble(f, 'WISH YOU WERE HERE'); } } },
      // takes a bite out of a car fender
      lizard: { fp: t => ({ aR: [1.4, 1.2], aL: [1.4, 1.2], head: 0.25, jaw: t > 0.6 && t < 2 ? Math.abs(Math.sin(t * 9)) : 0 }),
        fx(f, t) { if (once(f, 'c', t, 0.8)) { SFX.crunch(); bubble(f, '*CRUNCH*', 'white'); } },
        draw(g, f, t) { const h = fj(f, 'handR'); g.fillStyle = '#7a1a1a'; g.beginPath(); g.moveTo(h[0] - 14, h[1] - 6); g.quadraticCurveTo(h[0], h[1] - 14, h[0] + 14, h[1] - 6); g.lineTo(h[0] + 14, h[1] + 2); g.lineTo(h[0] - 14, h[1] + 2); g.fill(); g.fillStyle = '#c8ccd4'; g.fillRect(h[0] - 14, h[1], 28, 2); if (t > 0.8) { g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(h[0] + 4, h[1] - 9, 5, 0, PI * 2); g.fill(); } } },
      // bleats and stamps a hoof
      popelick: { fp: t => ({ aR: [0.6, 0.6], aL: [0.6, 0.6], head: -0.3, jaw: t > 0.5 && t < 1.5 ? 1 : 0, liftL: Math.max(0, Math.sin(t * 8)) * 5 }),
        fx(f, t) { if (once(f, 'b', t, 0.5)) { SFX.bleat(); bubble(f, 'BAAAAAH!', 'blood'); } } },
      // the horn flashes like a searchlight sweeping the town
      vanmeter: { fp: t => ({ aR: [2.0, 0.2], aL: [2.0, 0.2], head: -0.1 + Math.sin(t * 1.6) * 0.3 }),
        draw(g, f, t) { const h = fj(f, 'head'), a = -PI / 2 + Math.sin(t * 1.6) * 0.9; g.fillStyle = 'rgba(255,250,200,0.22)'; g.beginPath(); g.moveTo(h[0], h[1] - 30); g.lineTo(h[0] + Math.cos(a - 0.15) * 300, h[1] - 30 + Math.sin(a - 0.15) * 300); g.lineTo(h[0] + Math.cos(a + 0.15) * 300, h[1] - 30 + Math.sin(a + 0.15) * 300); g.closePath(); g.fill(); } },
      // raises the wand, a shower of sparks
      frogman: { fp: t => ({ aR: [3.0, 0.1], aL: [0.4, 0.3], head: -0.2, jaw: t > 1 ? 0.5 : 0 }),
        fx(f, t) { if (once(f, 'r', t, 1)) { SFX.croak(); bubble(f, 'RIBBIT.', 'white'); } },
        // straight spark streaks crackling off the wand tip
        draw(g, f, t) { const h = fj(f, 'handR'), x = h[0], y = h[1] - 14; g.lineCap = 'round';
          for (let i = 0; i < 9; i++) { const a = i * 0.7 + Math.floor(t * 14) * 1.3, L = 8 + ((i * 5 + Math.floor(t * 20)) % 14); g.strokeStyle = i % 2 ? 'rgba(255,244,160,0.95)' : 'rgba(160,216,255,0.95)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
          g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 2.4, 0, PI * 2); g.fill(); g.lineCap = 'butt'; } },
      // tips his coonskin cap, grins
      crockett: { fp: t => ({ aR: t > 0.6 && t < 1.8 ? [2.5, 2.2] : [0.4, 0.3], aL: [0.4, 0.3], head: t > 0.6 && t < 1.8 ? 0.2 : 0 }),
        fx(f, t) { if (once(f, 'g', t, 1.0)) bubble(f, 'BE SURE YOU ARE RIGHT.'); } },
      // takes a bite of an apple, plants the core
      appleseed: { fp: t => ({ aR: t < 1.4 ? [2.1, 2.0] : [0.8, 0.2], aL: [0.4, 0.3], head: t < 1.4 ? 0.1 : 0.4, jaw: t > 0.5 && t < 1.2 ? Math.abs(Math.sin(t * 10)) * 0.5 : 0 }),
        fx(f, t) { if (once(f, 'b', t, 0.6)) SFX.crunch(); if (once(f, 'p', t, 1.7)) { const h = fj(f, 'handR'); FX.dust(h[0], FLOOR, 6); bubble(f, 'GROW.', 'white'); } },
        draw(g, f, t) { if (t < 1.6) { const h = fj(f, 'handR'); R.ball(g, h[0], h[1] - 3, 4, '#a8241a'); if (t > 0.6) { g.fillStyle = '#f0e8c8'; g.fillRect(h[0] - 2, h[1] - 7, 3, 4); } } } },
      // strikes the pose from his own dime-novel cover
      carson: { fp: t => ({ aR: [2.2, 0.6], aL: [1.2, 1.0], head: -0.15, sway: 0.06 }),
        fx(f, t) { if (once(f, 'd', t, 0.8)) bubble(f, 'AS SEEN IN 100 DIME NOVELS'); } },
      // checks his pocket watch, nods, two whistle toots
      casey: { fp: t => ({ aR: [1.4, 1.8], aL: [0.4, 0.3], head: t < 1.2 ? 0.35 : t < 1.6 ? 0.1 : 0 }),
        fx(f, t) { if (once(f, 'w1', t, 1.6)) { SFX.whistleToots(); bubble(f, 'ON THE ADVERTISED.'); } },
        draw(g, f, t) { if (t < 1.6) { const h = fj(f, 'handR'); R.ball(g, h[0], h[1] - 2, 3.4, '#d8b048'); R.ball(g, h[0], h[1] - 2, 2.4, '#f0e8d0'); } } },
      // stands still as stone, as found
      cardiff: { fp: t => ({ aR: [0.1, 0], aL: [0.1, 0], head: 0 }), fx(f, t) { if (once(f, 'c', t, 1)) bubble(f, 'GENUINE PETRIFIED MAN', 'white'); } },
      // shoulders his axe
      bunyan: { fp: t => ({ aR: [2.7, 1.2], aL: [0.4, 0.3], head: -0.05 }), fx(f, t) { if (once(f, 'b', t, 0.9)) { SFX.thud(); bubble(f, 'TIMBER.', 'white'); } } },
      // rears up and snaps
      busco: { fp: t => ({ aR: [1.0, 0.8], aL: [1.0, 0.8], head: -0.2, jaw: Math.sin(t * 6) > 0.3 ? 1 : 0 }),
        fx(f, t) { if (once(f, 's', t, 0.8)) { SFX.chomp(); bubble(f, 'SNAP!', 'white'); } } },
      // rises into the famous long-neck pose; a camera flash goes off
      champ: { fp: t => ({ aR: [0.6, 0.6], aL: [0.6, 0.6], head: -0.1 }),
        fx(f, t) { if (once(f, 'f', t, 1.0)) { SFX.ding(); game.flash = 0.2; bubble(f, '*CLICK*', 'white'); } } },
      // smoke curls from its nostrils; it gnaws a bulldog collar
      hodag: { fp: t => ({ aR: [1.6, 1.6], aL: [1.2, 1.4], head: 0.2, jaw: Math.abs(Math.sin(t * 7)) * 0.7 }),
        fx(f, t) { if (once(f, 'g', t, 0.7)) { SFX.gnaw(); bubble(f, 'IT IS SUNDAY.', 'blood'); } if (Math.random() < 0.3) { const h = fj(f, 'head'); FX.puff(h[0] + rnd(-6, 6), h[1] - 6, 'rgba(150,150,150,0.4)', 1, 3); } },
        draw(g, f, t) { const h = fj(f, 'handR'); g.strokeStyle = '#7a1a10'; g.lineWidth = 2.4; g.beginPath(); g.arc(h[0], h[1] - 4, 7, 0, PI * 2); g.stroke(); for (let i = 0; i < 5; i++) { const a = i * 1.25; R.ball(g, h[0] + Math.cos(a) * 7, h[1] - 4 + Math.sin(a) * 7, 1.2, '#c8ccd4'); } } },
      // glows brighter and hums
      flatwoods: { fp: t => ({ aR: [0.9, 1.2], aL: [0.9, 1.2], head: 0 }),
        fx(f, t) { if (once(f, 'h', t, 0.5)) { SFX.hiss(); bubble(f, 'MMMMMMMMMM', 'white'); } },
        draw(g, f, t) { const h = fj(f, 'head'), gr = g.createRadialGradient(h[0], h[1] - 18, 4, h[0], h[1] - 18, 90); gr.addColorStop(0, `rgba(255,170,80,${0.35 + Math.sin(t * 6) * 0.1})`); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.fillRect(h[0] - 90, h[1] - 108, 180, 180); } },
      // one slow, smug strut across the screen
      nightcrawler: { fp: t => ({ aR: [0, 0], aL: [0, 0], head: 0, sway: Math.sin(t * 3) * 0.04, liftR: Math.max(0, Math.sin(t * 3)) * 10, liftL: Math.max(0, -Math.sin(t * 3)) * 10 }),
        fx(f, t) { if (once(f, 's', t, 1.2)) bubble(f, 'CAUGHT ON CAMERA', 'white'); } },
    };
  },
};
