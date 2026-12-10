# Legendary Kombat

Purple Hippo Arcade's early-90s arcade fighting game for phones in landscape, starring America's cryptids and tall-tale legends. *SIGHTINGS CONFIRMED. SURVIVORS DENIED.* Built on the [Kombat Engine](https://github.com/andyshearsphd/kombat-engine) (pinned to 1.15.0 in `engine/`), with this game's content in `js/`.

The title screen is a night forest seen through a trail camera (timestamp and REC light in the corner, eyes blinking in the trees), with Bigfoot and Mothman squaring off. Left alone for 20 seconds it plays a CPU vs CPU demo fight. DIFFICULTY sets EASY, NORMAL or HARD, and ABOUT says what the game is and why it exists. The announcer talks like a late-night paranormal call-in show over a crackling radio: FINISH IT!, CONFIRMED SIGHTING (flawless), NEXT SIGHTING, DOPPELGANGER (mirror match) and PACK HUNT (endurance). All music is original.

## Progress

**Phase 1 is built:** 8 fighters, 4 arenas (2 with stage-fatality pits), 13 fatalities, victory poses, the title screen, announcer and music. No bosses yet, so the ladder is the other 7 fighters plus a mirror match and two endurance rounds.

### Fighters (8 of 24)

The select screen is alphabetical.

| Fighter | From | Specials | Fatalities |
| --- | --- | --- | --- |
| Annie Oakley | Darke County, Ohio | Riddled Card, Jig Kick, Clay Pigeons | Mirror Shot |
| Bigfoot | Bluff Creek, California | Equipment Toss, Footprint Stomp, Ape Canyon Rocks | Hide and Seek, Bigfoot Daze |
| Calamity Jane | Deadwood, Dakota Territory | Six-Gun, Saloon Chair, Bullwhip | Mount Moriah |
| Dogman | Northern Michigan | Howl, Mauling, Fetch | Chew Toy |
| Jersey Devil | Pine Barrens, New Jersey | Leeds Screech, Rooftop Hoofprints, Tail Thrash | Thirteenth Child, Up the Chimney |
| John Henry | Big Bend Tunnel, West Virginia | Ten-Pound Hammer, Steel Driver, Rock Burst | Blasting Charge, Hammer Ring |
| Mothman | Point Pleasant, West Virginia | Red Eyes, Graveyard Perch, Wingbeat Gale | Cocoon, Prophecy |
| Pecos Bill | Pecos River, Texas | Lasso, Branding Iron, Rattlesnake Whip | Twister, Coyote Supper |

Still to come (they need new engine bodies or are later phases): Chupacabra, Beast of Busco, Skunk Ape, Flatwoods Monster, Jackalope, Fresno Nightcrawler, Lizard Man, Pope Lick Monster, Van Meter Visitor, Loveland Frogman, Hodag, Champ, Davy Crockett, Johnny Appleseed, Kit Carson, Casey Jones; the third fatality for each fighter; bosses (Cardiff Giant, Paul Bunyan, secret Kraken).

### Arenas (4 of 20)

| Arena | Real place | Pit |
| --- | --- | --- |
| Bluff Creek | Six Rivers National Forest, California | No |
| The TNT Area | Near Point Pleasant, West Virginia | Yes: a blasted-open bunker |
| Big Bend Tunnel | Talcott, West Virginia | Yes: the Greenbrier River below the tracks |
| Deadwood 1876 | Deadwood, Dakota Territory | No |

Uppercut a beaten foe at FINISH IT in an arena with a pit for the stage fatality.

## Files

- `js/fighters.js`: the roster (bodies, heads, moves).
- `js/stages.js`: the arenas and the scenes under the two pits.
- `js/fatalities.js`: fatality scripts and stage fatalities.
- `js/config.js`: titles, announcer, music, projectiles, victory poses and engine options.
- `voice/`: announcer clips, built by `tools/make_voice.py`. `icons/`: home screen icons, drawn by `tools/make_icon.py`.
- `engine/`: pinned copy of the Kombat Engine. Don't edit it here.

Made in good fun, as a parody of the early-90s arcade fighters. No real witnesses are named.
