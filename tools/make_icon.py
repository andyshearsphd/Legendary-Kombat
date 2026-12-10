import asyncio, base64, sys
from playwright.async_api import async_playwright
JS = r"""
(() => {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  // night forest sky
  const bg = g.createLinearGradient(0, 0, 0, S); bg.addColorStop(0, '#02060a'); bg.addColorStop(0.6, '#0c1e14'); bg.addColorStop(1, '#1a3a1e'); g.fillStyle = bg; g.fillRect(0, 0, S, S);
  let sd = 7; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.6})`; g.fillRect(rnd() * S, rnd() * S * 0.7, 1.6, 1.6); }
  const gl = g.createRadialGradient(S / 2, S * 0.58, 10, S / 2, S * 0.58, S * 0.5); gl.addColorStop(0, 'rgba(120,255,140,0.22)'); gl.addColorStop(1, 'rgba(120,255,140,0)'); g.fillStyle = gl; g.fillRect(0, 0, S, S);
  // Bigfoot and Mothman, hips up, squaring off
  const pose = MK.PS.stance(0.3), SC = 3.8, FL = S + 300;
  for (const [id, x, face] of [['bigfoot', S * 0.08, 1], ['mothman', S * 0.92, -1]]) {
    const def = ROSTER.ALL[id], f = { def, d: def.dk, x: 0, y: 0, face, t: 0.3 };
    g.save(); g.translate(x, FL); g.scale(SC, SC); RIG.draw(g, f, pose); g.restore();
  }
  const vg = g.createLinearGradient(0, S * 0.72, 0, S); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, S * 0.7, S, S * 0.3);
  // title: LEGENDARY on top, KOMBAT under it, in the game's lettering
  g.save(); g.scale(S / 240, S / 240);
  // wide letters with loose tracking: each letter stretched 1.3x and spaced out, centered as a word
  const wide = (str, y, size, track) => {
    const EX = 1.3, adv = [...str].map(ch => size * 0.62 * EX + track), tot = adv.reduce((a, b) => a + b, 0) - track;
    let x = 120 - tot / 2;
    [...str].forEach((ch, i) => { const cx = x + adv[i] / 2 - track / 2; g.save(); g.translate(cx, 0); g.scale(EX, 1); TXT.draw(g, ch, 0, y, { size, align: 'center', fill: 'fire' }); g.restore(); x += adv[i]; });
  };
  wide('LEGENDARY', 22, 30, 1);
  wide('KOMBAT', 62, 40, 4);
  g.restore();
  return c.toDataURL('image/png');
})()
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 844, 'height': 390})
        pg.on('pageerror', lambda e: print('ERR', e))
        await pg.goto('http://localhost:' + (sys.argv[2] if len(sys.argv) > 2 else '8765') + '/index.html')
        await pg.wait_for_timeout(2500)
        d = await pg.evaluate(JS)
        open(sys.argv[1], 'wb').write(base64.b64decode(d.split(',')[1]))
        await b.close()
asyncio.run(main())
