# Legendary Kombat: notes for Claude

Andy Shears's Mortal Kombat homage with American cryptids and tall-tale legends: a landscape phone game in plain JavaScript and canvas, for the Purple Hippo Arcade. Built on the shared Kombat Engine, it holds only its own content. Andy designs, Claude codes. The work happens in the claude.ai project "Kombat", alongside Muncie Kombat, POTUS Kombat and the engine. The full design is the project doc `claude/cryptid-kombat-full-design.md` (written when the game was still called Cryptid Kombat).

## Working with Andy

- Wait for Andy's go before coding. Design first: pitch options (tap choices with a "none of these" reroll work well on his phone), agree, then build. A direct request to change or fix something counts as the go for that change.
- No em-dashes anywhere: code comments, commit messages, README, in-game text and replies.
- Never guess. If a legend's detail, a sound or real-phone play can't be confirmed, say so.
- Commit and push straight to `main` (Andy's standing permission).
- Keep `README.md` (Progress section included) and the project doc up to date.
- Finish with a short plain-language summary of what changed in play, what was tested and what wasn't.

## Layout

- `js/parts.js` (shared drawing parts), `js/fighters.js` + `js/fighters2.js` + `js/fighters3.js` (roster; fighters3 holds the four-legged, floating and legs-only bodies), `js/bosses.js`, `js/stages.js` + `js/stages2.js` (arenas, gothic finish), `js/fatalities.js` + `js/fatalities2.js` + `js/fatalities3.js`, `js/lore.js` (CHARACTERS guide text: the real legend, then the fighter in the game; a new fighter needs an entry), `js/config.js`. `extras/original-tunes.html` keeps the phase 1 original tunes.
- `engine/` is a pinned copy of Kombat Engine (version in `engine/VERSION`). Never edit it here. Change the engine in `andyshearsphd/kombat-engine`, then copy a release in with that repo's `tools/sync.sh <path to this repo>`, test, commit, and update the engine README's "Games on this engine" table.
- `voice/` holds the announcer clips. `python3 tools/make_voice.py` rebuilds them all; `tools/make_voice.py "line" "line wins"` rebuilds only the named clips. Needs espeak-ng and ffmpeg. Rerun after adding a fighter.
- `tools/make_icon.py icons/icon-512.png <port>` draws the home screen icon from a served copy of the game (then scale it down to 192 and 180).

## Every change

- The `?v=` cache stamp in `index.html` is also the version number on the title screen: every push raises it (the release tool does it), so phones fetch the new files. Tell Andy the new one.
- Ship with `python3 ../kombat-engine/tools/release.py --game . "what changed" --footer "<attribution lines>"` (engine repo cloned next to this one). It raises the version number, runs the tests, commits and pushes. `python3 ../kombat-engine/tools/check_game.py .` lists anything broken or missing.

## Testing

- `?lab=1&p=<fighter id>` opens the Playtest Lab on a fighter: a button for every special, finisher and win pose. Give Andy these links when he needs to look at something.
- Serve the repo (`python3 -m http.server`) and use Playwright Chromium at 844x390 (phone landscape). Watch for page errors.
- `?auto&p=<fighter index>&o=<opponent id>&s=<arena id>` jumps into a fight.
- `window.MK_P1AI = 1` (computer plays you), `window.MK_NOAI = 1` (opponent stands still), `window.MK_SPEED = n` (fast forward). `MK.startFatality(MK.p1, MK.p2, '<id>')` plays one fatality.
- Real-phone play can't be checked from here; say so. A link ending in `?perf=1` shows the engine's speed meter (only on that link, never remembered).

## Standing design decisions

- All-American roster (Puerto Rico counts). The Kraken is the one outsider, as a secret boss.
- Left out on purpose: Indigenous sacred beings (Wendigo, Skinwalker, Thunderbird, Ogopogo); the Silver Bridge collapse; the Pope Lick trestle, trains, luring and falls; the Alamo.
- Never name real private witnesses (Fresno, Lizard Man, Loveland sightings, the 1977 Champ photographer). Champ's photo fatality is THE 1977 PHOTO for that reason.
- John Henry's satire aims at the machine and the bosses, never at him. Kit Carson's roasts the dime-novel myth, never the Navajo campaign or Native people. No Casey Jones fatality re-stages his real 1900 wreck.
- The practice opponent is Adolf Hitler (single match only, in `js/bosses.js` as an extra): never playable, never on the ladder, barely fights back. No swastikas or other Nazi insignia anywhere; his armband is plain red.
- The robot announcer voice is for the announcer only.
- The look is gothic: every arena gets the shared dark finish in `js/stages.js`. Side-profile faces show one eye (`GAME.oneEye`).
- Music is public-domain American folk only, melodies with no lyrics. Credit John Henry as an African American work song and Casey Jones to Wallace Saunders.
- Engine options in use are set in `js/config.js`; check there before assuming a default.
