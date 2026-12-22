# Legendary Kombat

Purple Hippo Arcade's early-90s arcade fighting game for phones in landscape, starring America's cryptids and tall-tale legends. *SIGHTINGS CONFIRMED. SURVIVORS DENIED.* Built on the [Kombat Engine](https://github.com/andyshearsphd/kombat-engine) (pinned copy in `engine/`, version in `engine/VERSION`), with this game's content in `js/`.

The title screen is a night forest seen through a trail camera (timestamp and REC light in the corner, eyes blinking in the trees), with Bigfoot and Mothman squaring off. Left alone for 20 seconds it plays a CPU vs CPU demo fight. DIFFICULTY sets EASY, NORMAL or HARD, the small number over ABOUT is the version you're playing, and ABOUT says what the game is and why it exists. The announcer talks like a late-night paranormal call-in show over a crackling radio: FINISH IT!, CONFIRMED SIGHTING (flawless), NEXT SIGHTING, DOPPELGANGER (mirror match) and PACK HUNT (endurance). The music is public-domain American folk.

## Progress

**Saved climb (engine 1.29):** the ladder is saved after every win, so closing or reloading the game doesn't lose it. The title screen offers RESUME until you win the ladder or let the CONTINUE countdown run out. An error in one frame no longer freezes the game, and the music stops when you leave the page.

**The full roster is built:** all 24 fighters, 2 bosses, 19 arenas (6 with stage-fatality pits), 41 fatalities plus the bosses' own, victory poses for everyone, and 12 public-domain folk tunes. The ladder (YOUR DESTINY: "20 FIGHTS TO THE RED RIVER") is 15 random opponents, a mirror match, two endurance rounds, the Cardiff Giant and Paul Bunyan.

Everything has a darker, more gothic finish than phase 1: a cold violet cast and deeper shadows on every arena, mist along the floor, bats crossing the sky, and a crescent moon on the title screen. Side-profile faces show one eye (engine 1.16 `oneEye`).

### Fighters (24 of 24, plus 2 bosses)

Five of them use new engine bodies (engine 1.17): the Beast of Busco, Champ and the Hodag walk on all fours and rear up to attack, the Flatwoods Monster floats with no legs under its skirt, and the Fresno Nightcrawler has no arms, so both buttons kick.

The select screen is alphabetical.

| Fighter | From | Specials | Fatalities |
| --- | --- | --- | --- |
| Annie Oakley | Darke County, Ohio | Riddled Card, Jig Kick, Clay Pigeons | Mirror Shot |
| Beast of Busco | Fulk Lake, Churubusco, Indiana | Snapper, Shell Spin, Dam Break | Turtle Soup, Miss Turtle Days |
| Bigfoot | Bluff Creek, California | Equipment Toss, Footprint Stomp, Ape Canyon Rocks | Hide and Seek, Bigfoot Daze |
| Calamity Jane | Deadwood, Dakota Territory | Six-Gun, Saloon Chair, Bullwhip | Mount Moriah |
| Casey Jones | Canton, Mississippi | Whippoorwill Whistle, Cannonball Rush, Hot Coal Shovel | Coupling |
| Champ | Lake Champlain, Vermont and New York | Bulwagga Bay Surge, Neck Whip, Hump Dive | The 1977 Photo, Sighting Board |
| Chupacabra | Moca, Puerto Rico | Spine Volley, Mangy Mutt Rush, Three Holes | Juice Box, Mange |
| Davy Crockett | Tennessee | Old Betsy, Bowie Knife, Bear Hug | Go to Texas |
| Dogman | Northern Michigan | Howl, Mauling, Fetch | Chew Toy |
| Flatwoods Monster | Braxton County, West Virginia | Noxious Mist, Meteor Drop, Hiss | Abduction, Under the Skirt |
| Fresno Nightcrawler | Fresno, California | Security Cam Shuffle, Stilt Kick, Baby Nightcrawler | Wear Them |
| Hodag | Rhinelander, Wisconsin | Spike Volley, Nostril Smoke, Tail Spears | White Bulldog Sunday, Dynamite |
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

**Character guide (engine 1.18):** the ABOUT page has a CHARACTERS button. It opens a scrolling, alphabetical list of all 24 fighters and both bosses; tap one to see it standing full size beside a sentence about the real legend and a sentence about how it fights. The text lives in `js/lore.js`. Since engine 1.19 the list keeps clear of a phone notch; since 1.20 the name is in headline type and every playable fighter has SINGLE MATCH and ARCADE LADDER buttons under the text to start a game with them.

**Latest fixes (engine 1.19):** Annie Oakley, Davy Crockett and Kit Carson only draw their rifles to shoot, aimed level (Annie also for Mirror Shot); Calamity Jane's revolver shows while she fires. Casey Jones's COUPLING runs two detailed Illinois Central boxcars behind the fighters instead of over them.

**Playtest round, Dec 2026 (engine 1.24):** Andy is playing every fighter in select-screen order; the edit list lives in the project doc `claude/legendary-kombat-playtest-edits.md`. Batch 1 (Annie Oakley, Beast of Busco, Bigfoot, plus game-wide fixes) is in: DOWN-first motions no longer fail after a crouch; stuns share one sound-wave look (Howl, Leeds Screech, Whippoorwill Whistle); mist and smoke reach farther; the announcer says FLAWLESS VICTORY again and "HOE-dag". Annie's shots are sure shots (only a block helps), Clay Pigeons is DOWN, FORWARD + PUNCH and its shards follow the foe, and Mirror Shot rests the rifle on her shoulder aimed back. Busco's Turtle Soup drop is calm and the Turtle Days banners are gone. Bigfoot points up to call the Ape Canyon rocks (20% bigger), throws a big FUEL drum, keeps his uppercut's reach against tiny foes, and has new Hide and Seek, a packed Bigfoot Daze parade and a third fatality, BULLDOZER (BACK, BACK + PUNCH); Bluff Creek is now a dense redwood rainforest.

Batch 2 (engine 1.25) is in: Calamity Jane's Colt shows on her hip, the Saloon Chair is a big two-handed chair that shatters on the foe, the Bullwhip comes overarm with a crack, the Mount Moriah burial shoots three times (no groan), and she has two new fatalities, BULLWHACKER (an ox team and freight wagon) and SALOON WINDOW. Deadwood is rebuilt as a rugged 1876 gulch town with no electric lights and signs for the assay office, Saloon No. 10, BATHS, HARDWARE, WHORES, BANK and LIVERY. Casey Jones's whistle is a real three-chime steam whistle, its shock waves hit once, the Coupling plays cars rolling and couplers locking, and the announcer says FLAWLESS VICTORY again. Champ is a plesiosaur now: a long barrel body with humps, flipper front limbs, a long thick tail, TAIL LASH in place of the neck whip, a big curling Bay Surge wave, and Sighting Board is gone. Knocking a foe into the lake at Bulwagga Bay or Fulk Lake lets the fish strip it to a skeleton. The Chupacabra prowls on all fours, the Mangy Mutt Rush is a four-legged lunge, the Spine Volley flies off its back, Three Holes clamps on in front of the foe and drinks, Juice Box bites the neck from up on its toes, Mange peels the skin off in strips, and Moca has a huge sick moon, leaning tin shacks, a broken-backed barn and detailed royal palms.

Batch 3 is in. Davy Crockett shoulders Old Betsy (a longer Kentucky rifle) to aim, the Bowie is bigger and the flurry drops into low jabs, and Bear Hug wraps both arms around the foe from a little farther out. GO TO TEXAS is now an 1836 map: the Gulf in a blue wash with a heavy coastline, only the states and territories of 1836 (Virginia still whole, Indian Territory, Florida Territory), the Republic of Texas with the boundary it claimed (the Rio Grande to its source, then the Arkansas River and the 1819 line), and nothing west of Texas (built by `tools/build_map.js` with `polygon-clipping`). He has two new fatalities: CANEBRAKE BEAR (a Tennessee black bear does the work while he leans on his rifle) and ALMANAC (a giant almanac slams shut and the foe ends up as a woodcut on a page). Dogman's Mauling adds chest-high swipes, and Chew Toy is a clear grab and shake: jaws on the neck, the foe lifted and flung side to side, hips well back. The Flatwoods Monster points up to call the Meteor Drop. Hiss is gone and CLAW RAKE (DOWN, BACK + PUNCH) is in, a long-reach flurry with hooked claws. Abduction drops a big sack that bursts into bones, the skirt is a pleated metallic green, and METEOR CRATER replaces Under the Skirt.

Batch 4 is in. The Baby Nightcrawler toddles on stepping legs, and Wear Them has the Nightcrawler step into the foe's legs, the foe stretch up over it and stroll off on its stilts in stretched trousers. The Hodag's Spike Volley flies off its back, and Tail Spears is a real tail lash up over the back and down in front (the Jersey Devil's Tail Thrash and Champ's Tail Lash work the same way). The Jackalope has proper branching antlers and a big whiskey bottle. Douglas is gone from its win bubble and the Mounted plaque, and the postcard shows the jackalope itself. The Jersey Devil's win is WING WRAP: cloaked in its wings, red eyes over the top, then it flares and screeches. Thirteenth Child throws each piece onto a growing pile under a big count, with the head last as 13. Up the Chimney flies straight, no spinning, and it lands and poses. John Henry throws the Ten-Pound Hammer and catches it coming back. Steel Driver swings from every side, Rock Burst knocks a boulder rolling, Blasting Charge spells out DRILL, LOAD, LIGHT, FIRE IN THE HOLE, and every Hammer Ring blow lands on the head. Johnny Appleseed takes the tin pot off his head to bash, Fence Mend raises a split-rail fence with a longer window, Orchard grows a full tree hung with big skull-apples, and the Cider Press squashes the foe flat all the way down.

New arenas: THE ALAMO (the church as it stands today at night, a shrine with no pit and nothing staged; the curved parapet dates from 1850), WEXFORD COUNTY WOODS (northern Michigan pines, deadfall, ferns, mossy rocks and a logging two-track), LEEDS POINT (a ruined cabin and standing chimney in the Pine Barrens, sugar sand, pitch pines) and FRESNO PARK (sycamores and lamps, with simplified silhouettes of the Pacific Southwest Building, the Old Fresno Water Tower and the Tower Theatre). Rebuilt: Flatwoods Hill climbs from the valley farm to the summit light, the Oneida County Fair 1896 is torchlit (no electric lights) with booths, sideshow banners, a proper Hodag sign and a crowd in 1890s dress, and Johnny Appleseed Park has a full orchard with simplified silhouettes of downtown Fort Wayne behind it (the courthouse dome, Lincoln Tower, PNC Center and Indiana Michigan Power Center). The new arenas are in `js/stages4.js`.

Playtest round two (fighters 17 to 24, engine 1.27 and 1.28) is in. The finish call matches each fighter (FINISH HIM, FINISH HER, FINISH IT). Every leap (Frog Leap, Graveyard Perch, Rooftop Dive) now homes in and lands on the foe from anywhere; Mothman's goes off the top of the screen first. Kit Carson shoulders his rifle and fires a real shot, and the beaver trap is bigger, brighter and knocks the foe down. Lizard Man grabs with a long tongue, swings a tire iron in a three-hit combo, whips his real tail, and Roadkill is a real overhead throw into a full-size 1980s sedan (Hood Ornament is cut). The Frogman shows both eyes, croaks deep, shoots straight spark streaks and grabs with a visible tongue, and the Little Miami Bridge is one steel truss bridge. Mothman is redesigned as our own tall, muscular figure with great moth wings raised behind him, Prophecy is now Tomorrow's Headline, and the TNT Area pit is a blasted-open bunker the foe drops into. Pecos Bill's lasso flies out and drags the foe in dazed, the branding iron holds and sizzles, he gives a coyote call, the twister stays on the rope off to the side, and the coyotes are real coyotes; he has a new home arena, PECOS RIVER CANYON. The Pope Lick Monster bucks with big hooves, spits a tin can (Wool Shield is gone), strips the foe to a standing skeleton in Goats Eat Anything, and bleats like a goat (Butted in Half is cut). The Skunk Ape breathes a flamethrower jet, throws a big recognizable gator, Fumigated adds fire and melting skin, and the spit roast is rebuilt. The Van Meter Visitor is redesigned as a gaunt, long-necked creature with bat wings held high; Back to the Mine carries the foe down the shaft, a visible 1903 posse shows up for Town Posse, and Van Meter Mine has a headframe, hoist wheel, adit and ore cart. Taos Plaza has stepped multilevel adobe buildings, a crowd, and Taos Pueblo visible in the distance.

**Wings and arenas (engine 1.22):** the Jersey Devil now has its canon small clawed arms, with bat wings on its back (engine `backWings`) that stay folded while it fights and spread in the air, in Rooftop Hoofprints, Up the Chimney and its win. Mothman and the Van Meter Visitor keep wings for arms, but the sail always trails behind the arm and the near wing is see-through; at rest Mothman wraps its wings like a cloak and the Visitor folds them behind its back. Every arena got the vivid pass in `js/stages3.js`: a colored night sky (stars, lit cloud bands, a glowing horizon, a moon where there wasn't one), extra scenery of its own place (ferns, cypress and Spanish moss, palms, apple trees, farolitos and chile ristras, string lights, corn shocks and pumpkins, log piles and blue snow, and more), then light shafts, a bloom round the light, colored ground fog, a color grade and dark gothic corners. Fireflies, embers, falling leaves, blue snow, mist and steam drift during fights.

**Aim and weapons (engine 1.21, standard since 1.26):** a punch or kick that would sail over or under a fighter of a different height turns toward that fighter's body, and straight shots and lobs come in at the foe's body height. Aim always uses the foe's standing height, so ducking still slips high strikes and straight shots. Thrown things are drawn a quarter bigger than scale (`projScale: 1.25`). John Henry's hammer, Casey Jones's shovel and Paul Bunyan's axe come down in every punch, and the Loveland Frogman's wand jabs and throws sparks. Mothman's RED EYES leave from its eyes. Bigfoot, the Skunk Ape and the Pope Lick Monster are now "it", like every cryptid except the "-man" ones (Mothman, Dogman, Lizard Man, the Frogman). The winged fighters' wings-behind trick is switched off again.

**GO TO TEXAS map:** Davy Crockett's fatality flies the loser across an engraved-style map drawn from real data: US Census Bureau state boundaries, Natural Earth Mexico and rivers, on an Albers equal-area projection, with water lining, hand-colored washes for Tennessee and Texas, a graticule, a compass rose and a scale of miles. The data is `js/map-texas.js`, built by `tools/build_map.js`. Borders are modern, not the 1835 ones.

**Practice opponent:** Adolf Hitler, in single match only. He's never playable and never on the ladder, he never moves, attacks or blocks (a practice dummy, engine 1.23), and he's there to practice moves and test fatalities on. His brown shirt has a plain red armband with no insignia.

Still to come: the third fatality for most fighters, the secret Kraken boss, and arenas for Leeds Point, the Wild West Show and Pecos River Canyon. Body ideas on hold are in the project doc `claude/legendary-kombat-future-bodies.md`.

### Arenas (19)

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
| Fulk Lake | Churubusco, Indiana | Yes: the lake | Down in the Willow Garden |
| Bulwagga Bay | Port Henry, New York | Yes: Lake Champlain | The House Carpenter |
| Flatwoods Hill 1952 | Braxton County, West Virginia | No | O Death |
| Oneida County Fair 1896 | Rhinelander, Wisconsin | No | Sweet Betsy from Pike |
| Newell's Farm 1869 (boss) | Cardiff, New York | No | Tom Dooley |
| Red River Sawmill (boss) | The Red River Lumber Company | Yes: the saw | O Death |

Uppercut a beaten foe at FINISH IT in an arena with a pit for the stage fatality.

### Music

Twelve traditional American folk tunes, all public domain, written into the engine's synth from memory (melodies only, no lyrics): Poor Wayfaring Stranger plays on the title screen and menus, O Death on the ending, and the other ten on the arenas above. They are approximations of the traditional tunes and should be checked by ear. The six original tunes from phase 1 are saved in `extras/original-tunes.html`.

## Files

- `js/parts.js`: drawing parts shared by the roster (hats, fringe, held props, ape heads).
- `js/fighters.js`, `js/fighters2.js`, `js/fighters3.js` (the new-body fighters): the roster (bodies, heads, moves). `js/bosses.js`: the Cardiff Giant and Paul Bunyan.
- `js/stages.js`, `js/stages2.js`: the arenas, the scenes under the pits, and the gothic finish.
- `js/fatalities.js`, `js/fatalities2.js`, `js/fatalities3.js`: fatality scripts, stage fatalities, and the bosses' fatalities and death scenes.
- `js/lore.js`: the two sentences per character for the CHARACTERS guide.
- `js/config.js`: titles, announcer, music, projectiles, victory poses and engine options.
- `voice/`: announcer clips, built by `tools/make_voice.py`. `icons/`: home screen icons, drawn by `tools/make_icon.py`.
- `engine/`: pinned copy of the Kombat Engine. Don't edit it here.

## Testing

Open the game with `?lab=1` at the end of the address for the Playtest Lab: any fighter, foe and arena, and a button for every special, fatality, stage finisher, boss death and win pose. `?lab=1&p=mothman` opens on a fighter. It shows only on that link.

Made in good fun, as a parody of the early-90s arcade fighters. No real witnesses are named.
