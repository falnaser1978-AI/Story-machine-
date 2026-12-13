// The writer's part: one line per built-in scene telling the illustrator what to paint.
// Each line picks the scene's best moment to draw. No names (the hero can look like anyone)
// and no words in the picture. lib/art.ts adds the shared style and Bu Darya's look.
// After changing a line, repaint that scene: npm run illustrate -- <scene id>

export const PICTURES: Record<string, string> = {
  // Bedtime: Bu Darya can't sleep
  start: "Bu Darya's giant pink face pops up out of the moonlit sea beside the old town wall, eyes wobbling and a hiccup bubble escaping, while a small child sits up in a rooftop bed among sleeping neighbors, staring in surprise.",
  song: "The child sings with arms wide on the beach as Bu Darya claps his flippers, sending a huge wave over a wooden pearling dhow, where an old sea captain pops up dripping wet with seaweed stuck under his nose like a moustache.",
  hide: "The child hides behind Bu Darya with small feet sticking out below him, while a laughing old sea captain leans over the side of a wooden dhow and his seaweed moustache flies off.",
  flop: "Bu Darya lands a gigantic belly-flop splash in the moonlit sea, a surprised fish dropping into the old sea captain's coffee cup on the rocking dhow, while the child floats asleep on Bu Darya's back.",
  juggle: "On the deck of a moonlit dhow, Bu Darya juggles five oysters as one bonks his nose, and a shiny pearl sits on the tip of the laughing old sea captain's nose while the child giggles.",
  choir: "Pearl divers clap and sing on a wooden dhow under the moon while Bu Darya, singing from the water, hiccups big glowing bubbles that drift up and fill the night sky.",
  pop: "The child pokes glowing hiccup bubbles that pop into tiny musical sparkles above a quiet dhow, sailors swaying sleepily and Bu Darya snoring peacefully in the calm water.",
  moon: "The child floats up inside a giant shiny bubble toward a big, friendly, yawning moon, with the dhow's mast, seagulls and Bu Darya tiny on the sea far below.",
  snack: "On a moonlit rooftop, a calm grandmother in traditional Kuwaiti dress pours coffee from a brass dallah and holds out a plate of golden lugaimat to Bu Darya, who leans over the mud-brick wall as a cat tumbles off it.",
  sticky: "Bu Darya is covered in sticky golden dumplings on his cheeks and nose with one on his head like a tiny hat, holding an empty jar of date syrup, while the child laughs with a dumpling stuck to one elbow and a cat licks its lips.",
  cat: "A cat curls up purring on Bu Darya's round tummy as he and the child snuggle on rooftop cushions under a red-and-black Sadu blanket, tucked in by a smiling grandmother.",
  wash: "Bu Darya floats on his back in the calm moonlit sea like a giant pink pillow with the child asleep on top of him, while happy fish gather around to taste the sweet water.",
  donkey: "Behind the market stalls at night, a big grey donkey snores with her long ears flapping, while Bu Darya trembles like jelly next to the child, who stands bravely beside him.",
  tickle: "The child tickles the long ear of a big grey donkey, who opens one eye and giggles, while Bu Darya peeks nervously from behind a market stall at night.",
  treat: "A big grey donkey slowly munches a squashed golden dumpling from the child's open hand, her eyelids drooping sleepily, while Bu Darya watches with a gentle smile.",
  pillow: "A big grey donkey sleeps with her head resting on Bu Darya's squishy pink tummy on the moonlit sand, both snoring happily, as the child tiptoes away giggling.",
  hum: "The child hums softly beside a sleeping grey donkey while Bu Darya, eyes wide in alarm, puffs out his cheeks to hold in a big hiccup.",
  leaf: "The child holds a big palm leaf over Bu Darya's mouth as two tiny bubbles pop out of his ears and float toward the nose of a sleeping, smiling grey donkey.",
  softer: "Under a yawning moon, the child tiptoes away humming as a grey donkey and Bu Darya doze peacefully on the quiet sand behind the market.",
  why: "Bu Darya sulks in the moonlit sea squinting at a very bright moon, while a little fish and a crab pop up beside him telling jokes and a seagull tumbles off a ship's mast.",
  moonhat: "Bu Darya wears a floppy hat woven from fishing net with seaweed hanging down and a starfish badge on the front, as a curious, slightly sad moon leans down to tap on the hat.",
  moontale: "The child sits on the beach telling a story to a sleepy, smiling moon as a fluffy cloud drifts over it like a blanket, while Bu Darya snores bubbles under his fishing-net hat.",
  dim: "The moon dims itself like a lantern, bathing the sea in soft silver light, as Bu Darya in his fishing-net hat waves sleepily and the child walks home along the shore.",
  pearls: "On the moonlit shore, Bu Darya claps his flippers with excitement beside the child, while deep below in the clear water a bed of oysters sleeps, snoring little bubbles.",
  dive: "Underwater, the child in a shiny bubble helmet holds Bu Darya's seaweed hair as he sneezes a giant oyster open and a string of pearls flies out, past a turtle in pajamas and a crab doing exercises.",
  ask: "On the sea floor, the child politely knocks on an old oyster that opens one sleepy shell to offer a string of shiny pearls, while Bu Darya grins nearby.",
  three: "Bu Darya snores, floating in the moonlit sea with a string of pearls laid across his tummy like a necklace, as the child whispers goodnight and a little fish swims out of his yawning mouth.",
  hundred: "Bu Darya gently carries the sleeping child on his flipper over the old town wall toward a rooftop bed, under a sky full of stars.",

  // Spooky in 5 sentences: the rustle in the palm grove
  sp_start: "On a very dark night, the child walks past an old palm grove where something tall and spiky made of palm leaves moves between the trees, as Bu Darya peeks from the sea with his one tooth chattering.",
  sp_shout: "The child stands bravely in the dark palm grove shouting, as two glowing eyes blink high up among the palm leaves and a startled Bu Darya pops a bubble on his own nose.",
  sp_want: "In the moonlight, the child and Bu Darya comb leaves and sticks out of the hair of a tall, friendly lady made entirely of palm leaves, with a little bird's nest on her head and three surprised beetles.",
  sp_run: "A tall, friendly lady made of palm leaves stands on a doorstep politely holding out a pair of sandals, while the child peeks out of the window and a goat sleeps nearby.",
  sp_pot: "The child hides inside a big clay pot while Bu Darya wears a second clay pot on his head like a hat, as a long leafy finger taps on the pot in the dark palm grove.",
  sp_sorry: "At sunrise under the palm trees, the child, Bu Darya and a smiling lady made of palm leaves sit together happily eating dates from a clay pot.",
  sp_talkpot: "A tall lady made of palm leaves happily hugs a clay pot as the child pops out of it like a cork, while Bu Darya laughs with hiccup bubbles in the palm grove.",
  sp_lantern: "The child holds a lantern high in the palm grove, casting huge spiky shadows across the sand, while Bu Darya hides behind the child and a leafy figure squints at the edge of the light.",
  sp_dark: "In a quiet, dark palm grove, a lady made of palm leaves wearing a tiny palm-leaf nightcap snores peacefully between the trees, as the child and Bu Darya tiptoe away.",
  sp_closer: "In the lantern light, the child gently untangles palm fronds stuck all over a small, embarrassed goat, while Bu Darya laughs bubbles behind them.",

  // Friends adventure: the great Gergee'an night
  fr_start: "Three children in their best traditional clothes carry cloth bags and sing at a wooden door in a lantern-lit mud-brick lane on Gergee'an night, as Bu Darya's giant pink face pops up over the wall.",
  fr_sing: "Bu Darya holds out a fishing net as sweets fall straight through its holes, a wooden door lying flat in front of him, while three children laugh in the lantern-lit lane and a rooster crows on a rooftop.",
  fr_bag: "Three children and Bu Darya sit on the sea wall under a high moon sharing sweets from cloth bags, with Bu Darya's red-and-black striped bag tied to his flipper with a big bow.",
  fr_cats: "Bu Darya sits perfectly still, covered in sleeping cats on his head and tummy with one curled up in his net, while three children share out sweets in the lantern-lit lane.",
  fr_race: "Three children and Bu Darya race down a narrow mud-brick lane toward a bright blue door, Bu Darya bouncing like a giant pink jelly as nuts tumble from a basket on a rooftop.",
  fr_door: "An old sea captain in pajamas laughs in a bright blue doorway, his cap falling off, as he pours Bu Darya a tiny cup of coffee from a brass dallah and three children sit in a heap among scattered nuts.",
  fr_hide: "A tiny old lady holding a lantern laughs at three children and Bu Darya, who are all trying to hide behind each other in a circle in the narrow lane.",
  fr_yadda: "A grandmother in traditional Kuwaiti dress opens an old carved wooden chest full of golden dumplings and colorful wrapped sweets, as three children and Bu Darya peek in with enormous eyes.",
  fr_cook: "In a cozy kitchen, three children make golden dumplings while Bu Darya pours far too much date syrup, syrup dripping from the ceiling and a surprised cat stuck to the wall, as grandmother calmly hands out cloths.",
  fr_deliver: "Three children carry trays of sweets door to door through the lantern-lit neighborhood, while Bu Darya balances the biggest wobbling tray on his head and the friends catch falling sweets.",
};
