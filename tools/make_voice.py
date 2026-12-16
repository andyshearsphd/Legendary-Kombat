#!/usr/bin/env python3
"""Builds the announcer's voice clips (voice/*.mp3 + voice/manifest.json) with espeak-ng and ffmpeg.

Run from the repo root after adding a fighter or a spoken line:  python3 tools/make_voice.py
To rebuild only some clips (so the others stay byte-for-byte the same):  python3 tools/make_voice.py "bigfoot" "bigfoot wins"
Needs espeak-ng and ffmpeg installed. The voice is a deep robot run through an old-radio filter.
"""
import json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'voice')

def slug(t): return re.sub(r'^-+|-+$', '', re.sub(r'[^a-z0-9]+', '-', t.lower()))

# every line the announcer speaks, as the engine passes it to say() (fighter names are added below).
# Only the announcer talks: the fighters' own lines stay as text bubbles.
FIXED = ['fight', 'fatality', 'flawless victory', 'choose your fighter', 'finish it', 'finish him', 'finish her',
         'round one', 'round two', 'round three', 'round four', 'round five', 'next sighting', 'doppelganger', 'pack hunt']
# names espeak gets wrong, spelled the way they should sound
PRONOUNCE = {'dogman': 'dog man', 'mothman': 'moth man', 'pecos': 'pay cuss', 'hodag': 'hoe dag'}
# shouted lines are slower and deeper
SHOUT = {'fight': (100, 12), 'fatality': (88, 8), 'finish it': (98, 10), 'finish him': (98, 10), 'finish her': (98, 10)}

# fighters (and, once there are bosses, js/bosses.js)
src = ''.join(open(os.path.join(ROOT, 'js', f)).read() for f in ('fighters.js', 'fighters2.js', 'fighters3.js', 'bosses.js') if os.path.exists(os.path.join(ROOT, 'js', f)))
names = list(dict.fromkeys(n for i, n in re.findall(r"id: '(\w+)', name: '([^']+)', short:", src)))
lines = FIXED + [n.lower() for n in names] + [n.lower() + ' wins' for n in names]

os.makedirs(OUT, exist_ok=True)
FILTER = 'asetrate=22050*0.88,aresample=44100,atempo=1.5,highpass=f=250,lowpass=f=3200,acompressor=threshold=-18dB:ratio=4,volume=2,aecho=0.8:0.6:40:0.25,apad=pad_dur=0.15'
only = set(a.lower() for a in sys.argv[1:])
done = []
with tempfile.TemporaryDirectory() as tmp:
    for line in lines:
        if only and line not in only:
            done.append(slug(line)); continue
        k = slug(line); wav = os.path.join(tmp, k + '.wav')
        speed, pitch = SHOUT.get(line, (118, 16))
        spoken = line.replace(' d. ', ' D ').replace(' s. ', ' S ').replace(' f. ', ' F ').replace(' b. ', ' B ').replace(' e. ', ' E ')
        for w, say in PRONOUNCE.items(): spoken = re.sub(r'\b' + w + r'\b', say, spoken)
        subprocess.run(['espeak-ng', '-v', 'en-us+m3', '-s', str(speed), '-p', str(pitch), '-g', '4', '-w', wav, spoken], check=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', FILTER, '-b:a', '64k', os.path.join(OUT, k + '.mp3')], check=True)
        done.append(k)
json.dump(done, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=0)
print(f'{len(done)} clips written to voice/')
