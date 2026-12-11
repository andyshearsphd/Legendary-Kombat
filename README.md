# Legendary Kombat

Purple Hippo Arcade's early-90s arcade fighting game for phones in landscape, starring America's cryptids and tall-tale legends. *SIGHTINGS CONFIRMED. SURVIVORS DENIED.* Built on the [Kombat Engine](https://github.com/andyshearsphd/kombat-engine) (pinned to 1.16.0 in `engine/`), with this game's content in `js/`.

The title screen is a night forest seen through a trail camera (timestamp and REC light in the corner, eyes blinking in the trees), with Bigfoot and Mothman squaring off. Left alone for 20 seconds it plays a CPU vs CPU demo fight. DIFFICULTY sets EASY, NORMAL or HARD, and ABOUT says what the game is and why it exists. The announcer talks like a late-night paranormal call-in show over a crackling radio: FINISH IT!, CONFIRMED SIGHTING (flawless), NEXT SIGHTING, DOPPELGANGER (mirror match) and PACK HUNT (endurance). The music is public-domain American folk.

## Progress

**Phases 1 to 3 are built:** 19 fighters, 2 bosses, 15 arenas (4 with stage-fatality pits), 32 fatalities plus the bosses' own, victory poses for everyone, and 12 public-domain folk tunes. The ladder (YOUR DESTINY: "20 FIGHTS TO THE RED RIVER") is 15 random opponents, a mirror match, two endurance rounds, the Cardiff Giant and Paul Bunyan.

Everything has a darker, more gothic finish than phase 1: a cold violet cast and deeper shadows on every arena, mist along the floor, bats crossing the sky, and a crescent moon on the title screen. Side-profile faces show one eye (engine 1.16 `oneEye`).

### Fighters (19 of 24, plus 2 bosses)

The select screen is alphabetical.

| Fighter | From | Specials | Fatalities |
| --- | --- | --- | --- |
| Annie Oakley | Darke County, Ohio | Riddled Card, Jig Kick, Clay Pigeons | Mirror Shot |
| Bigfoot | Bluff Creek, California | Equipment Toss, Footprint Stomp, Ape Canyon Rocks | Hide and Seek, Bigfoot Daze |
| Calamity Jane | Deadwood, Dakota Territory | Six-Gun, Saloon Chair, Bullwhip | Mount Moriah |
| Casey Jones | Canton, Mississippi | Whippoorwill Whistle, Cannonball Rush, Hot Coal Shovel | Coupling |
| Chupacabra | Moca, Puerto Rico | Spine Volley, Mangy Mutt Rush, Three Holes | Juice Box, Mange |
| Davy Crockett | Tennessee | Old Betsy, Bowie Knife, Bear Hug | Go to Texas |
| Dogman | Northern Michigan | Howl, Mauling, Fetch | Chew Toy |
| Jackalope | Douglas, Wyoming | Screw-On Antlers, Antler Charge, Whiskey Lure | Mounted, Wish You Were Here |
| Jersey Devil | Pine Barrens, New Jersey | Leeds Screech, Rooftop Hoofprints, Tail Thrash | Thirteenth Child, Up the Chimney |
| John Henry | Big Bend Tunnel, West Virginia | Ten-Pound Hammer, Steel Driver, Rock Burst | Blasting Charge, Hammer Ring |
| Johnny Appleseed | Fort Wayne, Indiana | Apple Barrage, Tin Pot Bash, Fence Mend | Orchard, Cider Press |
| Kit Carson | Taos, New Mexico | Dime Novel, Beaver Trap, Trapper's Rifle | Giant Trap |
| Lizard Man | Scape Ore Swamp, South Carolina | Chewed Fender, Tail Whip, Door Handle Grab | Roadkill, Hood Ornament, Million Dollar Reward |
| Loveland Frogman | Loveland, Ohio | Spark Wand, Frog Leap, Tongue Lash | Fireworks |
| Mothman | Point Pleasant, West Virginia | Red Eyes, Graveyard Perch, Wingbeat Gale | Cocoon, Prophecy |
| Pecos Bill | Pecos River, Texas | Lasso, Branding Iron, Rattlesnake Whip | Twister, Coyote Supper |
| Pope Lick Monster | Louisville, Kentucky | Horn Ram, Goat Buck, Wool Shield | Goats Eat Anything, Butted in Half |
| Skunk Ape | Everglades, Florida | Stink Cloud, Swamp Gas, Gator Toss | Fumigated, Apple in the Mouth |
| Van Meter Visitor | Van Meter, Iowa | Stupefying Stench, Rooftop Dive, Five Shots Back | Back to the Mine, Town Posse |

| Boss | Arena | Specials | Wins with | Dies by |
| --- | --- | --- | --- | --- |
| Cardiff Giant (sub-boss) | Newell's Farm 1869 | Gypsum Slab, Petrified Stomp, Barnum's Copy | Exhibit | Souvenirs |
| Paul Bunyan (final boss) | Red River Sawmill | Babe Charge, Timber!, Blue Snow | Log Split | Red River |

Still to come (they need new engine bodies): Beast of Busco, Champ, Hodag, Flatwoods Monster and the Fresno Nightcrawler. Also the third fatality for most fighters, the secret Kraken boss, and arenas for Leeds Point, Fulk Lake, Bulwagga Bay, Flatwoods Hill, the Oneida County Fair, the Wild West Show and Pecos River Canyon.

### Arenas (15)

| Arena | Real place | Pit | Tune |
| --- | --- | --- | --- |
| Bluff Creek | Six Rivers National Forest, California | No | Pretty Polly |
| The TNT Area | Near Point Pleasant, West Virginia | Yes: a blasted-open bunker | In the Pines |
| Big Bend Tunnel | Talcott, West Virginia | Yes: the Greenbrier River | John Henry |
| Deadwood 1876 | Deadwood, Dakota Territory | No | Streets of Laredo |
| Moca Goat Farm | Moca, Puerto Rico | No | The House Carpenter |
| Skunk Ape Country | Big Cypress, near Ochopee, Florida | No | Down in the Willow Garden |
| Scape Ore Swamp | Browntown, near Bishopville, South Carolina | No | Tom Dooley |
| Van Meter Mine | Van Meter, Iowa, 1903 | Yes: the mine shaft | Omie Wise |
| Little Miami Bridge | Loveland, Ohio | No | In the Pines |
| Johnny Appleseed Park | Fort Wayne, Indiana | No | Sweet Betsy from Pike |
| Pope Lick Creek | Louisville, Kentucky (woods and creek only) | No | The House Carpenter |
| Taos Plaza | Taos, New Mexico | No | Streets of Laredo |
| Canton Roundhouse | Canton, Mississippi | No | Casey Jones |
| Newell's Farm 1869 (boss) | Cardiff, New York | No | Tom Dooley |
| Red River Sawmill (boss) | The Red River Lumber Company | Yes: the saw | O Death |

Uppercut a beaten foe at FINISH IT in an arena with a pit for the stage fatality.

### Music

Twelve traditional American folk tunes, all public domain, written into the engine's synth from memory (melodies only, no lyrics): Poor Wayfaring Stranger plays on the title screen and menus, O Death on the ending, and the other ten on the arenas above. They are approximations of the traditional tunes and should be checked by ear. The six original tunes from phase 1 are saved in `extras/original-tunes.html`.

## Files

- `js/parts.js`: drawing parts shared by the roster (hats, fringe, held props, ape heads).
- `js/fighters.js`, `js/fighters2.js`: the roster (bodies, heads, moves). `js/bosses.js`: the Cardiff Giant and Paul Bunyan.
- `js/stages.js`, `js/stages2.js`: the arenas, the scenes under the pits, and the gothic finish.
- `js/fatalities.js`, `js/fatalities2.js`: fatality scripts, stage fatalities, and the bosses' fatalities and death scenes.
- `js/config.js`: titles, announcer, music, projectiles, victory poses and engine options.
- `voice/`: announcer clips, built by `tools/make_voice.py`. `icons/`: home screen icons, drawn by `tools/make_icon.py`.
- `engine/`: pinned copy of the Kombat Engine. Don't edit it here.

Made in good fun, as a parody of the early-90s arcade fighters. No real witnesses are named.
