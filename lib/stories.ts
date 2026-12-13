import type { Lang, StoryBook } from "./types";

/**
 * The three built-in stories, in English and Arabic.
 * Bedtime starts at "start", Spooky at "sp_start", Friends at "fr_start".
 */
export const STORIES: Record<Lang, StoryBook> = {
 en: {
 "start": {
  "t": "Blub… blub… BLUB!",
  "m": "shock",
  "p": [],
  "x": [
   "Long, long ago, before tall towers and air conditioners, Kuwait was a little town of mud houses with a big wall around it, called the Sour.",
   "One hot summer night, {N} couldn't sleep. The whole fereej was snoring up on the rooftops. Then, from the sea, came a sound: blub… blub… BLUB!",
   "Up popped a giant pink face. One eye was big, one eye was small, and both of them wobbled like jelly. \"Don't scream!\" it squeaked. \"I'm Bu Darya. Grown-ups say I'm the scary monster of the sea. But really… HIC! …I just can't fall asleep. And now I've got the hiccups.\""
  ],
  "c": [
   [
    "Sing him a sea song",
    "song"
   ],
   [
    "Take him to the fereej for a midnight snack",
    "snack"
   ],
   [
    "Ask him what keeps him awake",
    "why"
   ]
  ]
 },
 "song": {
  "t": "Hoooo-ya!",
  "m": "happy",
  "p": [],
  "x": [
   "On the old pearl-diving ships called booms, a singer called the nahham sang so the sailors could pull the heavy ropes together. \"I know a song like that!\" said {N}.",
   "{N} took a big breath and sang: \"Hoooo-ya! Hoooo-ya!\" Bu Darya loved it so much he clapped his flippers. SPLOOSH! A wave rolled right over the nearest boom and soaked everybody on it.",
   "Up popped the nokhada, the ship's captain, dripping wet, with a long piece of seaweed stuck under his nose like a moustache. \"WHO,\" he boomed, \"is SPLASHING my ship?\""
  ],
  "c": [
   [
    "Hide behind Bu Darya's big belly",
    "hide"
   ],
   [
    "Ask the sailors to sing too",
    "choir"
   ]
  ]
 },
 "hide": {
  "t": "The worst hiding place",
  "m": "shock",
  "p": [],
  "x": [
   "{N} dived behind Bu Darya. But hiding behind Bu Darya was like hiding behind a pink mountain with your feet sticking out.",
   "The nokhada peered over the side. He looked at the feet. He looked at the giant pink face. Bu Darya gave his biggest, wobbliest smile. HIC!",
   "The captain laughed so hard his seaweed moustache flew off. \"A sea monster with the hiccups! I can't sleep either, you know. Go on then, show me something silly!\""
  ],
  "c": [
   [
    "Bu Darya does a giant belly flop",
    "flop"
   ],
   [
    "Bu Darya juggles oysters",
    "juggle"
   ]
  ]
 },
 "flop": {
  "t": "KER-SPLOOOSH!",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "Bu Darya climbed onto a rock, wiggled his bottom, and shouted, \"Watch THIS!\" He jumped. He flipped once. He flipped twice. He landed right on his tummy. KER-SPLOOOSH!",
   "The splash was so big it rained on the souq. A very surprised fish landed in the nokhada's coffee cup. But then the wave rocked the boom gently, side to side, side to side, like a giant cradle.",
   "Rock-a-bye, went the boom. Yaaawn, went the captain. Snore, went the sailors. And {N} floated home on Bu Darya's back, already fast asleep."
  ]
 },
 "juggle": {
  "t": "Bonk!",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "Bu Darya scooped up three oysters and started to juggle. One, two, three, up in the air! Then four. Then five. Then one bonked him on the nose. BOINK!",
   "The oyster opened its mouth in surprise, and out popped a shiny pearl. It landed right on the tip of the nokhada's nose and sat there like a tiny moon. Everyone laughed until their tummies hurt.",
   "All that laughing made everybody very, very tired. The oysters yawned and closed up. The sailors curled up on deck. And {N} took the pearl home, tucked it under the pillow, and drifted off to sleep."
  ]
 },
 "choir": {
  "t": "Hiccup bubbles",
  "m": "happy",
  "p": [],
  "x": [
   "The ghais, the pearl divers, woke up one by one and joined in. Clap-clap went their hands. Hooo-ya went their voices. Even the fish wiggled along.",
   "Bu Darya tried to sing too. \"Hooo-HIC!\" Out of his mouth floated a big, shiny bubble. \"Hooo-HIC!\" Another one! Soon the sky was full of hiccup bubbles, glowing in the moonlight.",
   "\"Oh dear,\" said Bu Darya, turning even pinker. \"What do we do with all these bubbles?\""
  ],
  "c": [
   [
    "Pop them, one by one",
    "pop"
   ],
   [
    "Ride a bubble up to the moon",
    "moon"
   ]
  ]
 },
 "pop": {
  "t": "The bubble lullaby",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "{N} poked the first bubble. Pop! It made a tiny sound, like a little bell. Ting! The next one went tong. The next one went tinkle.",
   "Pop, ting. Pop, tong. Pop, tinkle-tinkle. The bubbles were playing a lullaby! The sailors swayed. And Bu Darya's hiccups stopped at last.",
   "By the very last bubble, everyone on the boom was snoring, and Bu Darya was snoring loudest of all. {N} popped it softly, whispered \"Goodnight, everybody,\" and went home to bed."
  ]
 },
 "moon": {
  "t": "A bubble to the moon",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "{N} climbed onto the biggest bubble. Boing, boing! It floated up, past the mast, past the seagulls, all the way up to the moon.",
   "\"Shhh,\" said the moon, yawning. \"It's very late. Why is there a child in a bubble?\" \"Bu Darya has the hiccups,\" explained {N}. The moon chuckled and blew a cool, sleepy breeze over the sea.",
   "Down below, Bu Darya's hiccups floated away. The bubble drifted slowly back down to {N}'s rooftop bed and landed with the softest little plop."
  ]
 },
 "snack": {
  "t": "A midnight snack",
  "m": "happy",
  "p": [
   "dallah"
  ],
  "x": [
   "Bu Darya squeezed through the town gate. Squeeeeeak! He came out the other side like toothpaste out of a tube.",
   "In the fereej, everyone was asleep on their rooftops to stay cool. Everyone except {N}'s Yadda, who was sitting up, pouring gahwa from her brass dallah. She looked at Bu Darya. She didn't even blink.",
   "\"Another hungry one,\" she said, and held up a plate of warm, golden lugaimat. Bu Darya's tummy rumbled so loudly that a cat fell off the wall."
  ],
  "c": [
   [
    "Pour on lots of sticky dibs",
    "sticky"
   ],
   [
    "Tiptoe past Hmaarat Al-Gayla",
    "donkey"
   ]
  ]
 },
 "sticky": {
  "t": "Very, very sticky",
  "m": "silly",
  "p": [
   "dallah"
  ],
  "x": [
   "Dibs is thick, sweet date syrup, and Bu Darya poured on the WHOLE jar. Glug, glug, glug, glug.",
   "Then he took a bite. Lugaimat stuck to his cheeks. Lugaimat stuck to his nose. One stuck on top of his head like a tiny hat, and one stuck to {N}'s elbow.",
   "\"Mmm-hmm-mm,\" said Bu Darya, which meant, \"I think I'm stuck.\" Just then, the cat who had fallen off the wall came back, licking her lips."
  ],
  "c": [
   [
    "Let the cat help clean up",
    "cat"
   ],
   [
    "Run to the sea for a wash",
    "wash"
   ]
  ]
 },
 "cat": {
  "t": "Lick, lick, purr",
  "m": "giggle",
  "p": [
   "dallah"
  ],
  "e": 1,
  "x": [
   "Lick. Lick, lick. The cat's tongue was rough and tickly. Bu Darya giggled. Then he wriggled. Then he laughed so hard he rolled right over, squish, onto a pile of cushions.",
   "When the cat was done, Bu Darya was shiny and clean, and the cat was very, very full. She curled up on his tummy and began to purr. Purrrr. Purrrr.",
   "Yadda tucked them all under her red-and-black Sadu blanket, {N} too. \"Bellies full, eyes closed,\" she said. And they were."
  ]
 },
 "wash": {
  "t": "The sweetest sea",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "{N} and Bu Darya ran all the way to the beach. Stomp, stomp, squish, squish. Then: SPLASH!",
   "The dibs washed off in a big sweet cloud, and the sea turned a tiny bit sweet. All the fish came to taste it. \"Yum!\" they cheered. \"Best night EVER!\"",
   "Clean and full and floppy, Bu Darya floated on his back like a giant pink pillow. {N} lay on top, listening to the waves go shhh, shhh, until both of them were asleep. In the morning, {N} woke up at home in bed, still smelling a little bit of dates."
  ]
 },
 "donkey": {
  "t": "Shh, she's sleeping",
  "m": "worried",
  "p": [
   "donkey"
  ],
  "x": [
   "Behind the souq stood Hmaarat Al-Gayla, the donkey of the hot afternoon. Old stories say she catches children who play outside in the burning midday sun.",
   "But now it was night, and she was snoring. HEE… haw. HEE… haw. Her long ears flapped with every snore.",
   "Bu Darya's knees wobbled. Then his tummy wobbled. Then his whole body wobbled like a jelly in a sandstorm. \"W-w-what do we do, {N}?\" he whispered. HIC!"
  ],
  "c": [
   [
    "Tickle her long ears",
    "tickle"
   ],
   [
    "Hum her a shh-shh lullaby",
    "hum"
   ]
  ]
 },
 "tickle": {
  "t": "Hee-hee-HAW!",
  "m": "giggle",
  "p": [
   "donkey"
  ],
  "x": [
   "{N} tickled one long ear. Twitch. Then the other ear. Twitch, twitch! Hmaarat Al-Gayla opened one eye and giggled. \"Hee-hee-HAW!\"",
   "\"Don't be scared,\" she yawned. \"I'm only scary at noon, when children should be inside having a nap. At night I'm just a donkey who likes snacks.\"",
   "Then her eyes went wide. \"Oh no. Now I'm wide awake! How will I ever get back to sleep?\""
  ],
  "c": [
   [
    "Give her a lugaimat to munch",
    "treat"
   ],
   [
    "Let her use Bu Darya as a pillow",
    "pillow"
   ]
  ]
 },
 "treat": {
  "t": "Munch… munch…",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "{N} had one lugaimat left, a little squashed from being in a pocket. The donkey sniffed it. Sniff, sniff. CRUNCH. Her ears shot straight up. \"Oh, that's GOOD.\"",
   "She chewed very slowly. Munch… munch… munch… Every munch was slower than the one before, and her eyelids drooped lower and lower.",
   "By the last crumb she was snoring again, with a big, sweet smile. Bu Darya tiptoed {N} home, which is not easy when you're the size of a house, and tucked {N} into bed."
  ]
 },
 "pillow": {
  "t": "The best pillow",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "Bu Darya lay down on the sand and patted his tummy. \"Best pillow in all of Kuwait,\" he said. \"Very squishy. Only slightly fishy.\"",
   "Hmaarat Al-Gayla rested her head on it. Squish. \"Ooh,\" she sighed. \"It's like a warm cloud.\" Then she was asleep. Then Bu Darya was asleep. Their snores went HEE-haw, blub-blub, HEE-haw, blub-blub.",
   "{N} giggled at the snoring song all the way home, climbed into bed, and fell asleep with a smile."
  ]
 },
 "hum": {
  "t": "Uh-oh",
  "m": "worried",
  "p": [
   "donkey"
  ],
  "x": [
   "Shhh-shhh, hummed {N}, soft as a palm leaf in the wind. The donkey's snores got slower. HEE… … … haw.",
   "It was working! But then Bu Darya felt something bubbling in his tummy. Something big. Something loud. His eyes went wide. \"Uh-oh,\" he whispered. \"A hiccup is coming.\"",
   "The donkey's ear twitched. If Bu Darya hiccupped now, she would wake right up!"
  ],
  "c": [
   [
    "Cover his mouth with a palm leaf",
    "leaf"
   ],
   [
    "Hum even softer",
    "softer"
   ]
  ]
 },
 "leaf": {
  "t": "Pip! Pip!",
  "m": "giggle",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "{N} grabbed a big palm leaf and held it over Bu Darya's mouth. HIC! The hiccup couldn't get out of his mouth, so it came out of his ears instead, as two tiny bubbles. Pip! Pip!",
   "The bubbles floated over and popped on the donkey's nose. She just smiled in her sleep and snored a little sweeter.",
   "Bu Darya was so proud he forgot all about his hiccups. He yawned a giant yawn, {N} yawned a small one, and they both tiptoed home to bed."
  ]
 },
 "softer": {
  "t": "Shhh-shhh",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "{N} hummed even softer. So soft it was almost a whisper. So soft that even the hiccup got sleepy and decided not to come out.",
   "The donkey's snores got slower. Bu Darya's eyelids got heavier. Even the moon seemed to yawn.",
   "Tiptoe, tiptoe, {N} slipped back home, climbed into bed, and whispered one last \"shhh\" to the stars."
  ]
 },
 "why": {
  "t": "Two big problems",
  "m": "worried",
  "p": [],
  "x": [
   "\"Two things,\" sniffed Bu Darya. \"The moon is SO bright it shines right in my eyes. And all night long, the fish tell jokes. Terrible jokes.\"",
   "Right on cue, a little fish popped up. \"Why didn't the oyster share its pearl? Because it was shellfish!\" A crab popped up next to it. \"What do you call a sleepy crab? A crab-nap!\"",
   "Bu Darya groaned so loudly that a seagull fell off a mast. HIC! \"And now I've got the hiccups too,\" he said."
  ],
  "c": [
   [
    "Make him a moon hat from a fishing net",
    "moonhat"
   ],
   [
    "Teach him to count pearls",
    "pearls"
   ]
  ]
 },
 "moonhat": {
  "t": "The moon hat",
  "m": "silly",
  "p": [
   "hat"
  ],
  "x": [
   "{N} found an old fishing net on the beach and wove it into a floppy hat, with seaweed hanging down for shade and a starfish badge on the front.",
   "Bu Darya put it on. It covered his eyes. It covered his ears. It even muffled his hiccups. \"Ooh,\" he said. \"Dark and cozy!\"",
   "Then something tapped on the hat. Tap, tap. It was the moon, peeking down. \"Excuse me,\" said the moon, sounding a little sad. \"Why is everybody hiding from me?\""
  ],
  "c": [
   [
    "Tell the moon a bedtime story",
    "moontale"
   ],
   [
    "Ask the moon to dim, just a little",
    "dim"
   ]
  ]
 },
 "moontale": {
  "t": "A story for the moon",
  "m": "sleepy",
  "p": [
   "hat"
  ],
  "e": 1,
  "x": [
   "\"You're not too bright,\" said {N} kindly. \"You just need a bedtime story too.\" So {N} told the moon a story about a little cloud who wanted to be a blanket.",
   "The moon listened. The moon smiled. The moon got sleepier and sleepier, and slowly, slowly, a fluffy cloud drifted over it like a blanket.",
   "The sea went soft and dark and quiet. Under his net hat, Bu Darya snored happy bubbles. And {N} walked home by starlight, yawning all the way."
  ]
 },
 "dim": {
  "t": "Click",
  "m": "sleepy",
  "p": [
   "hat"
  ],
  "e": 1,
  "x": [
   "The moon thought about it. \"Hmm. Just a little?\" It turned itself down, the way Yadda turns down a lantern. Click.",
   "Now the night was cozy and silvery. The fish stopped telling jokes, because it was too dark to see each other laugh.",
   "Bu Darya took off his hat, gave the moon a sleepy wave, and snored like a creaky old boom. {N} walked home in the soft silver light and climbed into bed."
  ]
 },
 "pearls": {
  "t": "A treasure hunt",
  "m": "happy",
  "p": [],
  "x": [
   "\"I know!\" said {N}. \"Counting pearls is calmer than counting sheep. Long ago, the ghais, the pearl divers, dived to the bottom of the sea to find oysters with pearls inside.\"",
   "\"Ooh, a treasure hunt!\" said Bu Darya, clapping his flippers. SPLOSH! \"But where do we find pearls in the middle of the night?\"",
   "From deep below came a funny sound. Zzzz… clack. Zzzz… clack. It was a whole bed of oysters, fast asleep and snoring."
  ],
  "c": [
   [
    "Dive down with Bu Darya",
    "dive"
   ],
   [
    "Ask the oysters very politely",
    "ask"
   ]
  ]
 },
 "dive": {
  "t": "AH-CHOO!",
  "m": "shock",
  "p": [
   "pearls"
  ],
  "x": [
   "Bu Darya blew a big bubble around {N}'s head, like a shiny helmet. \"Hold on to my seaweed hair!\" Down, down, down they went, past a turtle in pajamas and a crab doing its exercises.",
   "At the bottom, the biggest oyster in the Gulf was snoring. Bu Darya's nose tickled. It twitched. AH… AH… AH-CHOO! The giant oyster popped open, and out flew a whole string of shiny pearls!",
   "{N} caught them with one hand. \"Got them! Now, how high shall we count?\""
  ],
  "c": [
   [
    "Count to three",
    "three"
   ],
   [
    "Count to one hundred",
    "hundred"
   ]
  ]
 },
 "ask": {
  "t": "Good manners",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "x": [
   "{N} knocked on the oysters. Knock, knock. \"Excuse me, please, could we borrow some pearls?\"",
   "\"Ooh, such good manners!\" said the oldest oyster, opening one sleepy shell. \"Nobody ever says please. Take a whole string. But tell me a joke first.\" Bu Darya told a fish joke. It was terrible. All the oysters laughed anyway.",
   "{N} held up the string of shiny pearls. \"Now, how high shall we count?\""
  ],
  "c": [
   [
    "Count to three",
    "three"
   ],
   [
    "Count to one hundred",
    "hundred"
   ]
  ]
 },
 "three": {
  "t": "Asleep before three",
  "m": "sleepy",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "\"One…\" Bu Darya's eyes went droopy. \"Two…\" His mouth opened in a giant yawn, so big a fish swam in and swam out again. \"Thr…\"",
   "SNOOORE. He was asleep before three! Even his hiccups were asleep.",
   "{N} laid the pearls on his tummy like a necklace, whispered \"Goodnight, Bu Darya,\" and went home to bed."
  ]
 },
 "hundred": {
  "t": "Who fell asleep first?",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "One, two, three… twenty-two… forty-five… forty-sixxx…",
   "But this time it was {N} who fell asleep first! Bu Darya giggled very quietly and carried {N} home on his flipper, across the sand, over the wall, and up to the rooftop bed.",
   "\"Goodnight, little pearl,\" he whispered. \"Thank you for counting with me.\""
  ]
 },
 "sp_start": {
  "t": "Something in the palms",
  "m": "worried",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "It was the darkest night of the summer, and {N} was walking home past the old palm grove.",
   "Shhhk… shhhk… went the palm leaves, even though there was no wind at all.",
   "Bu Darya peeked out of the sea with his one tooth chattering: \"Th-th-that's Um Al-Sa'af wal Leef, the lady made of palm leaves!\"",
   "Between the trees, something tall and spiky began to move toward them.",
   "Then it whispered, in a dry, crackly voice: \"Who… is… there?\""
  ],
  "c": [
   [
    "Shout \"It's me!\"",
    "sp_shout"
   ],
   [
    "Hide inside a big clay pot",
    "sp_pot"
   ],
   [
    "Shine a lantern at it",
    "sp_lantern"
   ]
  ]
 },
 "sp_shout": {
  "t": "Two glowing eyes",
  "m": "shock",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "\"It's me, {N}!\" {N} shouted, as bravely as possible.",
   "The spiky shape stopped with a rustle.",
   "Two glowing eyes blinked in the dark, high up between the leaves.",
   "Bu Darya was so scared he blew a bubble that popped right on his own nose.",
   "\"{N}?\" crackled the voice, \"I have been waiting for you…\""
  ],
  "c": [
   [
    "Ask what she wants",
    "sp_want"
   ],
   [
    "Run home very fast",
    "sp_run"
   ]
  ]
 },
 "sp_want": {
  "t": "A terrible tangle",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "\"W-what do you want?\" asked {N}.",
   "Um Al-Sa'af wal Leef stepped into the moonlight, covered in palm leaves from head to toe, with a little bird's nest on top.",
   "\"I want,\" she said slowly, \"somebody… to help me… untangle my hair.\"",
   "So {N} and Bu Darya spent the whole night combing out leaves, sticks and three very surprised beetles.",
   "\"Much better,\" she said, admiring herself in a puddle, \"now I'm only a little bit scary.\""
  ]
 },
 "sp_run": {
  "t": "Footsteps behind",
  "m": "silly",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "{N} ran so fast that both sandals flew off and landed on a sleeping goat.",
   "The rustling ran too, shhhk, shhhk, SHHHK, right behind them!",
   "{N} burst through the door, slammed it shut, and peeked out of the window.",
   "There on the doorstep stood Um Al-Sa'af wal Leef, holding both sandals.",
   "\"You dropped these,\" she crackled politely, \"and also, do you have any dates?\""
  ]
 },
 "sp_pot": {
  "t": "Tok, tok, tok",
  "m": "worried",
  "p": [
   "palm"
  ],
  "x": [
   "{N} jumped into a big clay pot, and Bu Darya tried to jump in too, which did not work at all.",
   "Now there was a child in a pot and a giant pink sea creature wearing a second pot like a hat.",
   "The rustling came closer: shhhk… shhhk… shhhk.",
   "A long, leafy finger tapped on the pot: tok, tok, tok.",
   "\"Excuse me,\" crackled the voice, \"that's MY pot.\""
  ],
  "c": [
   [
    "Say sorry and climb out",
    "sp_sorry"
   ],
   [
    "Pretend to be a talking pot",
    "sp_talkpot"
   ]
  ]
 },
 "sp_sorry": {
  "t": "The missing snack",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "\"Sorry!\" said {N}, climbing out, and Bu Darya pulled his pot off with a loud POP.",
   "Um Al-Sa'af wal Leef peered inside {N}'s pot and gasped.",
   "\"My dates!\" she cried, \"I've been looking for them all week!\"",
   "It turns out she wasn't hunting children at all, just her missing snack.",
   "So the three of them sat under the palms eating dates until the sky turned pink, and nobody was scared ever again."
  ]
 },
 "sp_talkpot": {
  "t": "The talking pot",
  "m": "silly",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "\"I am a pot,\" said {N} in a deep pot voice, \"and pots cannot talk, so please go away.\"",
   "There was a long, long silence.",
   "\"Oh, how wonderful,\" crackled Um Al-Sa'af wal Leef, \"I have always wanted a talking pot!\"",
   "She hugged the pot so tightly that {N} popped out like a cork, and Bu Darya laughed so hard his hiccups came back.",
   "And that is why, if you knock on an old clay pot in Kuwait, it just might knock back."
  ]
 },
 "sp_lantern": {
  "t": "Shadows on the sand",
  "m": "shock",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "{N} lifted the lantern high, and the light swung across the palm grove.",
   "Huge, spiky shadows stretched over the sand, bigger than houses.",
   "Bu Darya squeaked and hid behind {N}, which hid almost none of him.",
   "At the edge of the light, something with a hundred leafy arms froze.",
   "Then it said, very quietly: \"Please… turn that off… it's in my eyes.\""
  ],
  "c": [
   [
    "Turn the lantern off",
    "sp_dark"
   ],
   [
    "Tiptoe closer and look",
    "sp_closer"
   ]
  ]
 },
 "sp_dark": {
  "t": "Shhhk… shhhk…",
  "m": "sleepy",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "{N} turned the lantern off, and the dark came back, soft and quiet.",
   "\"Thank you,\" sighed the voice, \"I was trying to sleep, and you are all very noisy.\"",
   "It was Um Al-Sa'af wal Leef, wearing a tiny nightcap made from a palm leaf.",
   "She lay down between the trees and began to snore: shhhk… shhhk… shhhk.",
   "So the scary rustling, all along, was just somebody snoring."
  ]
 },
 "sp_closer": {
  "t": "The hundred arms",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "{N} tiptoed closer, holding the lantern a little lower to be polite.",
   "The hundred leafy arms were not arms at all, just palm leaves stuck all over a little goat.",
   "The goat had walked into a pile of palm fronds and could not get them off.",
   "\"Meh-eh-eh,\" said the goat, which means \"this is very embarrassing\" in goat.",
   "{N} untangled the goat, Bu Darya laughed bubbles, and the scariest monster in the palm grove trotted home to bed."
  ]
 },
 "fr_start": {
  "t": "Gergee'an night!",
  "m": "happy",
  "p": [
   "bag"
  ],
  "x": [
   "It was the middle of Ramadan, the night of Gergee'an, the best night of the whole year for kids in old Kuwait.",
   "{N}, {F1} and {F2} put on their best clothes, grabbed their cloth bags, and ran through the fereej singing the Gergee'an song at every door. Sweets and nuts went plop, plop, plop into their bags.",
   "Then, at the end of the lane, a giant pink face popped up over the wall. \"Is it true,\" asked Bu Darya, \"that tonight there are SWEETS?\" HIC!"
  ],
  "c": [
   [
    "Teach Bu Darya the Gergee'an song",
    "fr_sing"
   ],
   [
    "Race to the house with the blue door",
    "fr_race"
   ],
   [
    "Ask Yadda for her special sweets",
    "fr_yadda"
   ]
  ]
 },
 "fr_sing": {
  "t": "Knock, sing, bag",
  "m": "giggle",
  "p": [
   "bag"
  ],
  "x": [
   "\"You knock, you sing, you hold out your bag,\" explained {F1}. \"Easy!\"",
   "Bu Darya knocked. The whole door fell over. BOOM. He sang. Three windows rattled and a rooster started crowing four hours early. Then he held out his bag… which was a fishing net, so every sweet fell straight through the holes.",
   "{F2} laughed so hard it came out as a snort. Then {N} had an idea."
  ],
  "c": [
   [
    "Swap his net for a real bag",
    "fr_bag"
   ],
   [
    "Let the neighborhood cats collect the sweets",
    "fr_cats"
   ]
  ]
 },
 "fr_bag": {
  "t": "One for you, two for Bu Darya",
  "m": "happy",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "{N} found a spare bag with red-and-black Sadu stripes, and {F2} tied it to Bu Darya's flipper with a big bow.",
   "This time Bu Darya knocked very gently. Tap, tap. He sang very softly, like a whisper. The old neighbor, who had been very cross about her door, laughed and filled his bag to the top.",
   "The four friends sat on the sea wall sharing everything, one for you, one for me, one for Bu Darya, two for Bu Darya, until the moon was high and their tummies were round. \"Best night EVER,\" said {F1}. Everyone agreed."
  ]
 },
 "fr_cats": {
  "t": "The cat hotel",
  "m": "silly",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "{F1} whistled, and every cat in the fereej came running. Meow? Meow!",
   "But the cats did not collect sweets. The cats collected Bu Darya. They climbed onto his head, curled up on his tummy, and one fell asleep inside his net. \"Help,\" he giggled, \"I'm a cat hotel!\"",
   "So {N}, {F1} and {F2} collected the sweets themselves and shared them all out, with a little piece of fish for every cat. Bu Darya stayed perfectly still all night so he wouldn't wake his guests."
  ]
 },
 "fr_race": {
  "t": "Boing, boing, BOING",
  "m": "shock",
  "p": [
   "bag"
  ],
  "x": [
   "\"First one to the blue door gets the best sweets!\" shouted {F2}, and off they ran.",
   "{N} ran. {F1} ran. Bu Darya ran too, like a giant pink jelly bouncing down the lane. Boing. Boing. BOING. Every boing shook the walls, and a whole basket of nuts tipped off a rooftop: clatter-clatter-clatter.",
   "They all slid on the nuts, wheeee, and crashed in a heap right in front of the blue door. Slowly, the door creaked open…"
  ],
  "c": [
   [
    "Shout \"Gergee'an!\" all together",
    "fr_door"
   ],
   [
    "Hide behind Bu Darya",
    "fr_hide"
   ]
  ]
 },
 "fr_door": {
  "t": "The captain's door",
  "m": "giggle",
  "p": [
   "bag",
   "dallah"
  ],
  "e": 1,
  "x": [
   "\"GERGEE'AN!\" they all shouted from the heap.",
   "Behind the door stood the nokhada, the old sea captain, in his pajamas. He looked at the children. He looked at the nuts all over the lane. He looked at Bu Darya, who smiled his wobbliest smile. Then the captain laughed so hard his cap fell off. \"Best Gergee'an EVER!\"",
   "He gave them the biggest bag of sweets in Kuwait, and poured Bu Darya a tiny cup of gahwa from his brass dallah. Then everyone helped pick up every single nut."
  ]
 },
 "fr_hide": {
  "t": "Everybody hides",
  "m": "silly",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "All three friends hid behind Bu Darya. But Bu Darya was hiding behind them. So everybody was hiding behind everybody, and nobody was hiding at all.",
   "Out came a tiny old lady holding a lantern. \"Well,\" she said, \"I've never seen a hiding place go round in circles before.\"",
   "She laughed until she had to sit down, then gave each of them a bag of sweets, and gave Bu Darya two, \"because you're the biggest.\" {N}, {F1} and {F2} walked home sticky and happy, with Bu Darya hiccuping happy bubbles behind them."
  ]
 },
 "fr_yadda": {
  "t": "Yadda's wooden chest",
  "m": "happy",
  "p": [
   "dallah",
   "bag"
  ],
  "x": [
   "Yadda smiled and opened her old wooden chest. \"For Gergee'an,\" she said, \"I make something extra special.\"",
   "Inside were golden lugaimat, sticky dibs, and a mountain of sweets in colorful paper. Bu Darya's eyes went enormous. His tummy rumbled so loudly that the lid slammed shut. BANG.",
   "\"Ah,\" said Yadda calmly. \"But first, everyone has to help.\""
  ],
  "c": [
   [
    "Help Yadda make lugaimat",
    "fr_cook"
   ],
   [
    "Help Yadda take sweets to the neighbors",
    "fr_deliver"
   ]
  ]
 },
 "fr_cook": {
  "t": "Dibs on the ceiling",
  "m": "silly",
  "p": [
   "dallah"
  ],
  "e": 1,
  "x": [
   "{F1} mixed the dough. {F2} rolled the balls. {N} dropped them into the pan. Bu Darya was in charge of the dibs, which was a mistake.",
   "Glug, glug, glug. Soon there was dibs on the lugaimat, dibs on the floor, dibs on the ceiling, and a cat stuck to the wall with a very surprised face. Yadda just sighed and handed everyone a cloth.",
   "When it was all cleaned up, they ate the warmest, sweetest lugaimat in Kuwait on the rooftop under the stars. \"Same time next year?\" asked Bu Darya. \"Only if you stay away from the dibs,\" said {N}."
  ]
 },
 "fr_deliver": {
  "t": "Sweets for every door",
  "m": "happy",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "Yadda filled a big tray, and the friends carried it from house to house. Knock, knock! \"Gergee'an from Yadda!\"",
   "Bu Darya carried the biggest tray of all on his head. It wobbled. It wibbled. It never fell, because every time it tipped, {F1} and {F2} caught a sweet before it hit the ground, and ate it, just to be safe.",
   "By the end of the night every house in the fereej had sweets, every child had a big smile, and {N} had learned the best thing about Gergee'an: it tastes even better when you share it."
  ]
 }
},
 ar: {
 "start": {
  "t": "بلوب… بلوب… بلووب!",
  "m": "shock",
  "p": [],
  "x": [
   "منذ زمن بعيد، قبل الأبراج الطويلة والمكيفات، كانت الكويت بلدة صغيرة من بيوت الطين، يحيط بها سور كبير يُسمّى السور.",
   "في ليلة صيفية حارة، لم يستطع {N} النوم. كان أهل الفريج كلهم يشخرون فوق السطوح. ثم جاء من البحر صوت: بلوب… بلوب… بلووب!",
   "ظهر فجأة وجه وردي عملاق. عين كبيرة وعين صغيرة، والاثنتان تترجرجان مثل الجيلي. “لا تصرخ!” قالها بصوت رفيع. “أنا بو دريا. الكبار يقولون إنني وحش البحر المخيف، لكنني في الحقيقة… هِك! …لا أستطيع أن أنام. وأصابني الفُواق أيضاً!”"
  ],
  "c": [
   [
    "غنِّ له أغنية بحرية",
    "song"
   ],
   [
    "خذه إلى الفريج ليأكل وجبة خفيفة في منتصف الليل",
    "snack"
   ],
   [
    "اسأله عمّا يُبقيه مستيقظاً",
    "why"
   ]
  ]
 },
 "song": {
  "t": "هووو-يا!",
  "m": "happy",
  "p": [],
  "x": [
   "على السفن الخشبية القديمة التي تُسمّى البوم، كان النهام يغني ليساعد البحارة على سحب الحبال الثقيلة معاً. “أعرف أغنية مثل هذه!” قال {N}.",
   "أخذ {N} نفساً عميقاً وغنّى: “هووو-يا! هووو-يا!” فأعجب بو دريا كثيراً حتى صفّق بزعانفه. سبلاش! غمرت موجة كبيرة أقرب سفينة وبلّلت كل من عليها.",
   "ظهر النوخذة، قائد السفينة، يقطر ماءً، وتحت أنفه عشبة بحرية طويلة كأنها شارب. “مَن،” صاح بصوت عالٍ، “يرشّ سفينتي بالماء؟”"
  ],
  "c": [
   [
    "اختبئ خلف بطن بو دريا الكبير",
    "hide"
   ],
   [
    "اطلب من البحارة أن يغنوا معك",
    "choir"
   ]
  ]
 },
 "hide": {
  "t": "أسوأ مكان للاختباء",
  "m": "shock",
  "p": [],
  "x": [
   "قفز {N} خلف بو دريا. لكن الاختباء خلف بو دريا كان مثل الاختباء خلف جبل وردي، وقدماك تبرزان من الخلف!",
   "نظر النوخذة من فوق حافة السفينة. نظر إلى القدمين. ثم نظر إلى الوجه الوردي العملاق. فابتسم بو دريا أكبر ابتسامة وأكثرها ترجرجاً. هِك!",
   "ضحك النوخذة حتى طار شاربه العشبي. “وحش بحر عنده فُواق! وأنا أيضاً لا أستطيع النوم. هيا، أرني شيئاً مضحكاً!”"
  ],
  "c": [
   [
    "بو دريا يقفز على بطنه قفزة عملاقة",
    "flop"
   ],
   [
    "بو دريا يرمي المحار في الهواء",
    "juggle"
   ]
  ]
 },
 "flop": {
  "t": "كــرسبلووش!",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "تسلّق بو دريا صخرة، وهزّ مؤخرته، وصاح: “انظروا إليّ!” ثم قفز. انقلب مرة. انقلب مرتين. ثم وقع على بطنه. كــرسبلووش!",
   "كانت الرشّة كبيرة جداً حتى أمطرت على السوق. وسقطت سمكة مندهشة جداً في فنجان قهوة النوخذة. ثم أخذت الموجة تهزّ السفينة بلطف، يميناً ويساراً، يميناً ويساراً، مثل مهد عملاق.",
   "تأرجحت السفينة، وتثاءب النوخذة، وشخر البحارة. وعاد {N} إلى البيت طافياً على ظهر بو دريا، وهو نائم نوماً عميقاً."
  ]
 },
 "juggle": {
  "t": "بوينك!",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "التقط بو دريا ثلاث محارات وأخذ يرميها في الهواء. واحدة، اثنتان، ثلاث! ثم أربع. ثم خمس. ثم سقطت واحدة على أنفه. بوينك!",
   "فتحت المحارة فمها من المفاجأة، فقفزت منها لؤلؤة لامعة، واستقرت على طرف أنف النوخذة كأنها قمر صغير. وضحك الجميع حتى آلمتهم بطونهم.",
   "تعب الجميع كثيراً من الضحك. تثاءب المحار وأغلق أصدافه، وتكوّر البحارة على سطح السفينة. وأخذ {N} اللؤلؤة إلى البيت، ووضعها تحت الوسادة، ونام."
  ]
 },
 "choir": {
  "t": "فقاعات الفُواق",
  "m": "happy",
  "p": [],
  "x": [
   "استيقظ الغواص الأول، ثم الثاني، ثم كل البحارة، وانضموا إلى الغناء. طَق طَق تصفّق أيديهم، وهووو-يا تعلو أصواتهم. حتى الأسماك أخذت تتمايل معهم.",
   "حاول بو دريا أن يغني أيضاً. “هووو-هِك!” فخرجت من فمه فقاعة كبيرة لامعة. “هووو-هِك!” وفقاعة أخرى! وسرعان ما امتلأت السماء بفقاعات الفُواق، تلمع في ضوء القمر.",
   "“يا إلهي،” قال بو دريا وقد صار أكثر احمراراً. “ماذا نفعل بكل هذه الفقاعات؟”"
  ],
  "c": [
   [
    "افقعها واحدة واحدة",
    "pop"
   ],
   [
    "اركب فقاعة إلى القمر",
    "moon"
   ]
  ]
 },
 "pop": {
  "t": "تهويدة الفقاعات",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "نقر {N} أول فقاعة. بوب! فخرج صوت صغير مثل جرس: تِنغ! والتالية قالت: تونغ! والتي بعدها: تِنكل!",
   "بوب، تِنغ. بوب، تونغ. بوب، تِنكل-تِنكل. كانت الفقاعات تعزف تهويدة! تمايل البحارة، وتوقف فُواق بو دريا أخيراً.",
   "عند آخر فقاعة كان كل من على السفينة يشخر، وبو دريا أعلاهم شخيراً. ففقعها {N} بهدوء، وهمس: “تصبحون على خير”، ثم عاد إلى البيت لينام."
  ]
 },
 "moon": {
  "t": "فقاعة إلى القمر",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "تسلّق {N} أكبر فقاعة. بوينغ، بوينغ! طارت إلى الأعلى، فوق الصاري، فوق النوارس، حتى وصلت إلى القمر.",
   "“ششش،” قال القمر وهو يتثاءب. “الوقت متأخر جداً. لماذا يوجد طفل داخل فقاعة؟” فشرح {N}: “بو دريا عنده فُواق.” فضحك القمر ونفخ نسمة باردة ناعسة فوق البحر.",
   "وفي الأسفل طار فُواق بو دريا بعيداً. ونزلت الفقاعة ببطء حتى سرير {N} فوق السطح، وحطّت بأنعم صوت: بلوب."
  ]
 },
 "snack": {
  "t": "وجبة خفيفة عند منتصف الليل",
  "m": "happy",
  "p": [
   "dallah"
  ],
  "x": [
   "تسلّل بو دريا من بوابة السور. شيييّ! وخرج من الجهة الأخرى مثل معجون الأسنان حين يُعصر من أنبوبه.",
   "في الفريج، كان الجميع نائمين فوق أسطح بيوتهم ليبردوا، إلا ياده، جدة {N}، كانت جالسة تصبّ القهوة من الدلة النحاسية. نظرت إلى بو دريا، ولم ترمش حتى.",
   "“جائع آخر،” قالت، ورفعت طبقاً من اللقيمات الذهبية الدافئة. فقرقرت بطن بو دريا بصوت عالٍ حتى سقطت قطة من فوق الجدار."
  ],
  "c": [
   [
    "اسكب دبساً كثيراً ولزجاً",
    "sticky"
   ],
   [
    "تسلّل بهدوء بجانب حمارة القيلة",
    "donkey"
   ]
  ]
 },
 "sticky": {
  "t": "لزج جداً جداً",
  "m": "silly",
  "p": [
   "dallah"
  ],
  "x": [
   "الدبس شراب تمر سميك وحلو، وبو دريا سكب البرطمان كله! غلوغ، غلوغ، غلوغ.",
   "ثم أخذ قضمة. التصقت اللقيمات على خديه. التصقت على أنفه. واستقرت واحدة فوق رأسه كقبعة صغيرة، والتصقت واحدة بكوع {N}.",
   "“مممم-ممم،” قال بو دريا، ومعناها: “أظن أنني التصقت.” وفي تلك اللحظة عادت القطة التي سقطت من فوق الجدار، وهي تلعق شفتيها."
  ],
  "c": [
   [
    "دع القطة تساعد في التنظيف",
    "cat"
   ],
   [
    "اركض إلى البحر لتغتسل",
    "wash"
   ]
  ]
 },
 "cat": {
  "t": "لحس، لحس، خررر",
  "m": "giggle",
  "p": [
   "dallah"
  ],
  "e": 1,
  "x": [
   "لحسة. لحسة، لحسة. كان لسان القطة خشناً ويدغدغ. ضحك بو دريا، ثم تلوّى، ثم ضحك حتى تدحرج فوق كومة من المساند.",
   "وحين انتهت القطة، صار بو دريا لامعاً ونظيفاً، وصارت القطة شبعانة جداً. فتكوّرت على بطنه وأخذت تخرخر: خررر… خررر…",
   "ولفّتهم ياده جميعاً، و{N} معهم، ببطانية السدو الحمراء والسوداء. “بطون ممتلئة، وعيون مغمضة”، قالت. وناموا فعلاً."
  ]
 },
 "wash": {
  "t": "أحلى بحر",
  "m": "sleepy",
  "p": [],
  "e": 1,
  "x": [
   "ركض {N} وبو دريا حتى الشاطئ. دب، دب، سكويش، سكويش. ثم: سبلاش!",
   "ذاب الدبس في سحابة حلوة كبيرة، فصار البحر حلواً قليلاً. وجاءت كل الأسماك لتتذوقه. “لذيذ!” هتفت. “أجمل ليلة في حياتنا!”",
   "نظيفاً وشبعاناً ومرتخياً، طفا بو دريا على ظهره مثل وسادة وردية عملاقة. واستلقى {N} فوقه يستمع إلى الموج يقول: ششش، ششش، حتى ناما. وفي الصباح استيقظ {N} في سريره في البيت، وما زالت تفوح منه رائحة التمر."
  ]
 },
 "donkey": {
  "t": "شش، إنها نائمة",
  "m": "worried",
  "p": [
   "donkey"
  ],
  "x": [
   "خلف السوق كانت تقف حمارة القيلة، حمارة الظهيرة الحارة. تقول الحكايات القديمة إنها تمسك الأطفال الذين يلعبون في الشمس الحارقة وقت الظهر.",
   "لكن الآن كان الليل، وكانت هي تشخر: هيييه… هاو. هيييه… هاو. وأذناها الطويلتان ترفرفان مع كل شخرة.",
   "ارتجفت ركبتا بو دريا. ثم ارتجفت بطنه. ثم ارتجف كله مثل الجيلي في عاصفة رملية. “م-م-ماذا نفعل يا {N}؟” همس. هِك!"
  ],
  "c": [
   [
    "داعب أذنيها الطويلتين",
    "tickle"
   ],
   [
    "هدهد لها بصوت: شششش",
    "hum"
   ]
  ]
 },
 "tickle": {
  "t": "هيهي-هاو!",
  "m": "giggle",
  "p": [
   "donkey"
  ],
  "x": [
   "داعب {N} أذناً طويلة، فارتعشت. ثم الأذن الأخرى، فارتعشت وارتعشت! ففتحت حمارة القيلة عيناً واحدة وضحكت: “هيهي-هاو!”",
   "“لا تخافوا،” قالت وهي تتثاءب. “أنا مخيفة فقط وقت الظهر، حين يجب أن يكون الأطفال في البيت يأخذون قيلولة. أما في الليل فأنا مجرد حمارة تحب الأكل.”",
   "ثم اتسعت عيناها. “يا ويلي! صرت صاحية تماماً! كيف سأنام الآن؟”"
  ],
  "c": [
   [
    "أعطها لقيمة لتأكلها",
    "treat"
   ],
   [
    "دعها تنام على بطن بو دريا",
    "pillow"
   ]
  ]
 },
 "treat": {
  "t": "قرط… قرط…",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "كانت مع {N} لقيمة واحدة باقية، مهروسة قليلاً من الجيب. شمّتها الحمارة: شم، شم. ثم: قرررط! وانتصبت أذناها. “آه، ما أطيبها!”",
   "أخذت تمضغ ببطء شديد. قرط… قرط… قرط… وكل مضغة أبطأ من التي قبلها، وجفناها ينزلان أكثر فأكثر.",
   "وعند آخر فتفوتة كانت تشخر من جديد، وعلى وجهها ابتسامة حلوة كبيرة. وأوصل بو دريا {N} إلى البيت على أطراف أصابعه، وهذا ليس سهلاً حين يكون حجمك مثل بيت، ثم غطّاه في السرير."
  ]
 },
 "pillow": {
  "t": "أفضل وسادة",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "استلقى بو دريا على الرمل وربّت على بطنه. “أفضل وسادة في كل الكويت،” قال. “طرية جداً. ورائحتها سمك… قليلاً فقط.”",
   "أسندت حمارة القيلة رأسها عليها. “آه،” تنهدت. “إنها مثل غيمة دافئة.” ثم نامت. ثم نام بو دريا. وصار شخيرهما: هيييه-هاو، بلوب-بلوب، هيييه-هاو، بلوب-بلوب.",
   "ضحك {N} من أغنية الشخير طوال الطريق إلى البيت، ثم صعد إلى السرير ونام وهو يبتسم."
  ]
 },
 "hum": {
  "t": "أوه-أوه",
  "m": "worried",
  "p": [
   "donkey"
  ],
  "x": [
   "هدهد {N} بصوت ناعم كورقة النخل في الريح: شششش… شششش… فصار شخير الحمارة أبطأ: هيييه… … … هاو.",
   "لقد نجحت الخطة! لكن بو دريا شعر بشيء يفور في بطنه. شيء كبير. شيء عالٍ. فاتسعت عيناه. “أوه-أوه،” همس. “فُواق قادم!”",
   "ارتعشت أذن الحمارة. إذا خرج الفُواق الآن، ستستيقظ فوراً!"
  ],
  "c": [
   [
    "غطِّ فمه بسعفة نخل",
    "leaf"
   ],
   [
    "هدهد بصوت أنعم",
    "softer"
   ]
  ]
 },
 "leaf": {
  "t": "بِب! بِب!",
  "m": "giggle",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "أمسك {N} سعفة نخل كبيرة ووضعها على فم بو دريا. هِك! لم يستطع الفُواق الخروج من فمه، فخرج من أذنيه على شكل فقاعتين صغيرتين: بِب! بِب!",
   "طارت الفقاعتان وانفقعتا على أنف الحمارة، فابتسمت في نومها وصار شخيرها أحلى.",
   "فرح بو دريا بنفسه كثيراً حتى نسي الفُواق تماماً. تثاءب تثاؤباً عملاقاً، وتثاءب {N} تثاؤباً صغيراً، ثم عادا على أطراف أصابعهما إلى البيت ليناما."
  ]
 },
 "softer": {
  "t": "شششش…",
  "m": "sleepy",
  "p": [
   "donkey"
  ],
  "e": 1,
  "x": [
   "هدهد {N} بصوت أنعم وأنعم، حتى صار مثل الهمس. ناعماً جداً حتى إن الفُواق نفسه نعس، وقرر ألّا يخرج.",
   "صار شخير الحمارة أبطأ، وصارت جفون بو دريا أثقل. حتى القمر بدا كأنه يتثاءب.",
   "على أطراف أصابعه تسلّل {N} عائداً إلى البيت، وصعد إلى السرير، وهمس للنجوم: “شششش” أخيرة."
  ]
 },
 "why": {
  "t": "مشكلتان كبيرتان",
  "m": "worried",
  "p": [],
  "x": [
   "“شيئان،” تذمّر بو دريا. “القمر ساطع جداً ويضيء مباشرة في عينيّ. وطوال الليل تروي الأسماك نكتاً. نكتاً سيئة جداً.”",
   "وفي تلك اللحظة ظهرت سمكة صغيرة: “لماذا لم يُعطِ المحار لؤلؤته لأحد؟ لأنه كان خائفاً من أن يُخرجه الموج من بيته!” وظهر بجانبها سرطان: “لماذا يمشي السرطان على جنبه؟ لأنه نعسان ولا يرى الطريق!”",
   "تأوّه بو دريا بصوت عالٍ حتى سقط نورس من فوق الصاري. هِك! “والآن أصابني الفُواق أيضاً،” قال."
  ],
  "c": [
   [
    "اصنع له قبعة قمر من شبكة صيد",
    "moonhat"
   ],
   [
    "علّمه أن يعدّ اللؤلؤ",
    "pearls"
   ]
  ]
 },
 "moonhat": {
  "t": "قبعة القمر",
  "m": "silly",
  "p": [
   "hat"
  ],
  "x": [
   "وجد {N} شبكة صيد قديمة على الشاطئ، فنسجها قبعة مترهلة، تتدلى منها أعشاب بحرية للظل، وعلى مقدمتها نجمة بحر.",
   "وضعها بو دريا على رأسه. غطّت عينيه. غطّت أذنيه. حتى إنها كتمت فُواقه. “أوه،” قال. “مظلم ومريح!”",
   "ثم طرق شيء على القبعة: طَق، طَق. كان القمر يطل من فوق. “عفواً،” قال القمر بصوت حزين قليلاً. “لماذا يختبئ الجميع مني؟”"
  ],
  "c": [
   [
    "احكِ للقمر حكاية قبل النوم",
    "moontale"
   ],
   [
    "اطلب من القمر أن يخفت قليلاً",
    "dim"
   ]
  ]
 },
 "moontale": {
  "t": "حكاية للقمر",
  "m": "sleepy",
  "p": [
   "hat"
  ],
  "e": 1,
  "x": [
   "“أنت لست ساطعاً أكثر من اللازم،” قال {N} بلطف. “أنت فقط تحتاج حكاية قبل النوم.” فحكى {N} للقمر حكاية عن غيمة صغيرة أرادت أن تكون بطانية.",
   "استمع القمر. وابتسم القمر. ونعس القمر أكثر فأكثر، وببطء، ببطء، مرّت غيمة منفوشة فوقه مثل بطانية.",
   "صار البحر ناعماً ومظلماً وهادئاً. وتحت قبعة الشبكة أخذ بو دريا يشخر فقاعات سعيدة. وعاد {N} إلى البيت في ضوء النجوم، يتثاءب طوال الطريق."
  ]
 },
 "dim": {
  "t": "طِق",
  "m": "sleepy",
  "p": [
   "hat"
  ],
  "e": 1,
  "x": [
   "فكّر القمر قليلاً. “همم. قليلاً فقط؟” ثم خفّض ضوءه، كما تخفّض ياده ضوء الفانوس. طِق.",
   "صار الليل مريحاً وفضياً. وتوقفت الأسماك عن رواية النكت، لأن الظلام لم يعد يسمح لها أن ترى بعضها وهي تضحك.",
   "خلع بو دريا قبعته، ولوّح للقمر بنعاس، وأخذ يشخر مثل سفينة قديمة تصرّ. وعاد {N} إلى البيت في الضوء الفضي الناعم، وصعد إلى السرير."
  ]
 },
 "pearls": {
  "t": "رحلة البحث عن الكنز",
  "m": "happy",
  "p": [],
  "x": [
   "“عرفت!” قال {N}. “عدّ اللؤلؤ أهدأ من عدّ الخراف. زمان، كان الغواص ينزل إلى قاع البحر ليجد المحار الذي بداخله اللؤلؤ.”",
   "“أوه، رحلة بحث عن كنز!” قال بو دريا وهو يصفق بزعانفه. سبلوش! “لكن أين نجد اللؤلؤ في منتصف الليل؟”",
   "ومن الأعماق جاء صوت مضحك: زززز… طَق. زززز… طَق. كان سرير كامل من المحار، نائماً ويشخر."
  ],
  "c": [
   [
    "اغطس مع بو دريا",
    "dive"
   ],
   [
    "اسأل المحار بأدب شديد",
    "ask"
   ]
  ]
 },
 "dive": {
  "t": "آآ-تشوو!",
  "m": "shock",
  "p": [
   "pearls"
  ],
  "x": [
   "نفخ بو دريا فقاعة كبيرة حول رأس {N} مثل خوذة لامعة. “تمسّك بشعري العشبي!” ونزلا إلى الأسفل، إلى الأسفل، إلى الأسفل، مرّا بسلحفاة ترتدي بيجامة، وسرطان يمارس الرياضة.",
   "في القاع كانت أكبر محارة في الخليج تشخر. فدغدغ شيءٌ أنفَ بو دريا. ارتعش أنفه. آآ… آآ… آآ-تشوو! فانفتحت المحارة العملاقة، وطار منها خيط كامل من اللؤلؤ اللامع!",
   "أمسكه {N} بيد واحدة. “أمسكته! والآن، إلى أي عدد نعدّ؟”"
  ],
  "c": [
   [
    "نعدّ حتى ثلاثة",
    "three"
   ],
   [
    "نعدّ حتى مئة",
    "hundred"
   ]
  ]
 },
 "ask": {
  "t": "الأدب الجميل",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "x": [
   "طرق {N} على المحار: طَق، طَق. “عفواً، من فضلكم، هل يمكن أن نستعير بعض اللؤلؤ؟”",
   "“يا لها من أخلاق جميلة!” قالت أكبر محارة وهي تفتح صدفتها بنعاس. “لا أحد يقول من فضلك أبداً. خذوا خيطاً كاملاً. لكن احكوا لي نكتة أولاً.” فحكى بو دريا نكتة سمكية. كانت سيئة جداً. لكن المحار كله ضحك على أي حال.",
   "رفع {N} خيط اللؤلؤ اللامع. “والآن، إلى أي عدد نعدّ؟”"
  ],
  "c": [
   [
    "نعدّ حتى ثلاثة",
    "three"
   ],
   [
    "نعدّ حتى مئة",
    "hundred"
   ]
  ]
 },
 "three": {
  "t": "نام قبل الثلاثة",
  "m": "sleepy",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "“واحد…” أخذت عينا بو دريا تتدليان. “اثنان…” فتح فمه في تثاؤب ضخم، ضخم جداً حتى دخلت سمكة وخرجت. “ثلا…”",
   "شخييير! نام قبل أن يصل إلى ثلاثة! حتى فُواقه نام.",
   "وضع {N} اللؤلؤ على بطنه كأنه عقد، وهمس: “تصبح على خير يا بو دريا”، ثم عاد إلى البيت لينام."
  ]
 },
 "hundred": {
  "t": "من نام أولاً؟",
  "m": "giggle",
  "p": [
   "pearls"
  ],
  "e": 1,
  "x": [
   "واحد، اثنان، ثلاثة… اثنان وعشرون… خمسة وأربعون… ستة وأربعوووون…",
   "لكن هذه المرة كان النوم أسرع من {N}! فضحك بو دريا ضحكة خفيفة جداً، وحمل {N} على زعنفته، وعبر به الرمل وفوق السور، حتى وصل إلى سرير السطح.",
   "“تصبح على خير يا لؤلؤتي الصغيرة،” همس. “شكراً على العدّ معي.”"
  ]
 },
 "sp_start": {
  "t": "شيء بين النخيل",
  "m": "worried",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "كانت أظلم ليلة في الصيف، وكان {N} عائداً إلى البيت بجانب بستان النخيل القديم.",
   "شخخخ… شخخخ… كان سعف النخيل يخشخش، مع أنه لم تكن هناك ريح أبداً.",
   "أطلّ بو دريا من البحر وسنّه الوحيدة تصطك: “ه-ه-هذه أم السعف والليف، السيدة المصنوعة من سعف النخيل!”",
   "وبين الأشجار، بدأ شيء طويل وشائك يتحرك نحوهما.",
   "ثم همس بصوت جاف متكسّر: “مَن… هناك؟”"
  ],
  "c": [
   [
    "اصرخ: “أنا!”",
    "sp_shout"
   ],
   [
    "اختبئ داخل جرّة فخار كبيرة",
    "sp_pot"
   ],
   [
    "سلّط ضوء الفانوس عليه",
    "sp_lantern"
   ]
  ]
 },
 "sp_shout": {
  "t": "عينان لامعتان",
  "m": "shock",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "“أنا {N}!” صرخ {N} بكل ما عنده من شجاعة.",
   "توقف الشكل الشائك مع خشخشة.",
   "رمشت عينان لامعتان في الظلام، عالياً بين السعف.",
   "خاف بو دريا كثيراً حتى نفخ فقاعة انفقعت على أنفه هو.",
   "“{N}؟” قال الصوت المتكسّر، “كنت أنتظرك…”"
  ],
  "c": [
   [
    "اسألها ماذا تريد",
    "sp_want"
   ],
   [
    "اركض إلى البيت بسرعة",
    "sp_run"
   ]
  ]
 },
 "sp_want": {
  "t": "عقدة رهيبة",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "“م-ماذا تريدين؟” سأل {N}.",
   "خطت أم السعف والليف إلى ضوء القمر، مغطاة بالسعف من رأسها حتى قدميها، وفوق رأسها عش عصفور صغير.",
   "“أريد،” قالت ببطء، “أحداً… يساعدني… في تسريح شعري.”",
   "فقضى {N} وبو دريا الليل كله يُخرجان من شعرها أوراقاً وعيداناً وثلاث خنافس مندهشة جداً.",
   "“أحسن بكثير،” قالت وهي تنظر إلى نفسها في بركة ماء، “الآن صرت مخيفة قليلاً فقط.”"
  ]
 },
 "sp_run": {
  "t": "خطوات من الخلف",
  "m": "silly",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "ركض {N} بسرعة كبيرة حتى طار نعلاه ووقعا على عنزة نائمة.",
   "وركضت الخشخشة أيضاً، شخخخ، شخخخ، شخخخ، خلفهما تماماً!",
   "اندفع {N} من الباب، وأغلقه بقوة، ثم نظر من النافذة.",
   "وهناك، عند عتبة الباب، وقفت أم السعف والليف تحمل النعلين.",
   "“لقد أوقعت هذين،” قالت بأدب بصوتها المتكسّر، “وبالمناسبة، هل عندك بعض التمر؟”"
  ]
 },
 "sp_pot": {
  "t": "طُق، طُق، طُق",
  "m": "worried",
  "p": [
   "palm"
  ],
  "x": [
   "قفز {N} داخل جرّة فخار كبيرة، وحاول بو دريا أن يقفز معه، لكن ذلك لم ينجح أبداً.",
   "فصار هناك طفل داخل جرّة، ومخلوق بحري وردي عملاق يلبس جرّة ثانية كأنها قبعة.",
   "واقتربت الخشخشة: شخخخ… شخخخ… شخخخ.",
   "ثم طرق إصبع طويل من السعف على الجرّة: طُق، طُق، طُق.",
   "“عفواً،” قال الصوت المتكسّر، “هذه جرّتي أنا.”"
  ],
  "c": [
   [
    "اعتذر واخرج",
    "sp_sorry"
   ],
   [
    "تظاهر بأنك جرّة تتكلم",
    "sp_talkpot"
   ]
  ]
 },
 "sp_sorry": {
  "t": "الوجبة الضائعة",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "“آسف!” قال {N} وهو يخرج، ونزع بو دريا جرّته عن رأسه بصوت عالٍ: بوب!",
   "نظرت أم السعف والليف داخل جرّة {N} وشهقت.",
   "“تمري!” صاحت، “أبحث عنه منذ أسبوع!”",
   "اتضح أنها لم تكن تطارد الأطفال أبداً، بل كانت تبحث عن وجبتها الخفيفة فقط.",
   "فجلس الثلاثة تحت النخيل يأكلون التمر حتى صارت السماء وردية، ولم يخف أحد بعد ذلك أبداً."
  ]
 },
 "sp_talkpot": {
  "t": "الجرّة المتكلمة",
  "m": "silly",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "“أنا جرّة،” قال {N} بصوت جرّة عميق، “والجرار لا تتكلم، فاذهبي من فضلك.”",
   "ساد صمت طويل، طويل جداً.",
   "“يا للروعة،” قالت أم السعف والليف، “طالما تمنيت جرّة تتكلم!”",
   "وضمّت الجرّة بقوة حتى قفز {N} منها مثل سدادة القنينة، وضحك بو دريا حتى عاد إليه الفُواق.",
   "ولهذا، إذا طرقت على جرّة فخار قديمة في الكويت، فقد تطرق هي عليك أيضاً."
  ]
 },
 "sp_lantern": {
  "t": "ظلال على الرمل",
  "m": "shock",
  "p": [
   "palm",
   "eyes"
  ],
  "x": [
   "رفع {N} الفانوس عالياً، فتأرجح الضوء فوق بستان النخيل.",
   "امتدت على الرمل ظلال ضخمة شائكة، أكبر من البيوت.",
   "صرخ بو دريا صرخة رفيعة واختبأ خلف {N}، لكن ذلك لم يُخفِ منه شيئاً تقريباً.",
   "وعند طرف الضوء، تجمّد شيء له مئة ذراع من السعف.",
   "ثم قال بهدوء شديد: “من فضلك… أطفئ هذا… إنه في عينيّ.”"
  ],
  "c": [
   [
    "أطفئ الفانوس",
    "sp_dark"
   ],
   [
    "اقترب على أطراف أصابعك وانظر",
    "sp_closer"
   ]
  ]
 },
 "sp_dark": {
  "t": "شخخخ… شخخخ…",
  "m": "sleepy",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "أطفأ {N} الفانوس، فعاد الظلام ناعماً وهادئاً.",
   "“شكراً،” تنهّد الصوت، “كنت أحاول أن أنام، وأنتم مزعجون جداً.”",
   "كانت أم السعف والليف، وعلى رأسها طاقية نوم صغيرة من ورقة نخيل.",
   "استلقت بين الأشجار وبدأت تشخر: شخخخ… شخخخ… شخخخ.",
   "إذن، الخشخشة المخيفة كانت طوال الوقت مجرد أحد يشخر."
  ]
 },
 "sp_closer": {
  "t": "الأذرع المئة",
  "m": "giggle",
  "p": [
   "palm"
  ],
  "e": 1,
  "x": [
   "تقدّم {N} على أطراف أصابعه، وأنزل الفانوس قليلاً حتى يكون مؤدباً.",
   "لم تكن الأذرع المئة أذرعاً أبداً، بل سعف نخيل عالق في كل مكان على عنزة صغيرة.",
   "كانت العنزة قد دخلت في كومة من السعف ولم تستطع التخلص منه.",
   "“ماااع،” قالت العنزة، ومعناها بلغة الماعز: “هذا محرج جداً.”",
   "ففكّ {N} السعف عن العنزة، وضحك بو دريا فقاعات، وعاد أخوف وحش في بستان النخيل إلى بيته لينام."
  ]
 },
 "fr_start": {
  "t": "ليلة القرقيعان!",
  "m": "happy",
  "p": [
   "bag"
  ],
  "x": [
   "كانت ليلة منتصف رمضان، ليلة القرقيعان، أحلى ليلة في السنة كلها عند أطفال الكويت القديمة.",
   "لبس {N} و{F1} و{F2} أجمل ثيابهم، وأخذوا أكياسهم القماشية، وركضوا في الفريج يغنّون أغنية القرقيعان عند كل باب. والحلويات والمكسرات تسقط في الأكياس: بلوب، بلوب، بلوب.",
   "ثم، في آخر السكة، ظهر وجه وردي عملاق من فوق الجدار. “هل صحيح،” سأل بو دريا، “أن الليلة فيها حلويات؟” هِك!"
  ],
  "c": [
   [
    "علّموا بو دريا أغنية القرقيعان",
    "fr_sing"
   ],
   [
    "تسابقوا إلى البيت ذي الباب الأزرق",
    "fr_race"
   ],
   [
    "اطلبوا من ياده حلوياتها الخاصة",
    "fr_yadda"
   ]
  ]
 },
 "fr_sing": {
  "t": "اطرق، غنِّ، مُدّ الكيس",
  "m": "giggle",
  "p": [
   "bag"
  ],
  "x": [
   "“تطرق الباب، وتغني، وتمدّ كيسك،” شرح {F1}. “سهلة!”",
   "طرق بو دريا الباب، فوقع الباب كله: بووم! ثم غنّى، فاهتزت ثلاث نوافذ، وبدأ ديك يصيح قبل موعده بأربع ساعات. ثم مدّ كيسه… وكان شبكة صيد، فسقطت كل الحلويات من الثقوب.",
   "ضحك {F2} حتى شخر من الضحك. ثم خطرت لـ{N} فكرة."
  ],
  "c": [
   [
    "بدّلوا الشبكة بكيس حقيقي",
    "fr_bag"
   ],
   [
    "دعوا قطط الفريج تجمع الحلويات",
    "fr_cats"
   ]
  ]
 },
 "fr_bag": {
  "t": "واحدة لك، واثنتان لبو دريا",
  "m": "happy",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "وجد {N} كيساً إضافياً بخطوط السدو الحمراء والسوداء، وربطه {F2} بزعنفة بو دريا بفيونكة كبيرة.",
   "هذه المرة طرق بو دريا الباب بلطف شديد: طَق، طَق. وغنّى بهدوء مثل الهمس. فضحكت الجارة العجوز، التي كانت غاضبة جداً بسبب بابها، وملأت كيسه حتى آخره.",
   "جلس الأصدقاء الأربعة على سور البحر يتقاسمون كل شيء: واحدة لك، وواحدة لي، وواحدة لبو دريا، واثنتان لبو دريا، حتى ارتفع القمر وامتلأت البطون. “أحلى ليلة في حياتي!” قال {F1}. ووافقه الجميع."
  ]
 },
 "fr_cats": {
  "t": "فندق القطط",
  "m": "silly",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "صفّر {F1}، فجاءت كل قطط الفريج تركض: مياو؟ مياو!",
   "لكن القطط لم تجمع الحلويات. القطط جمعت بو دريا! تسلّقت رأسه، وتكوّرت على بطنه، ونامت واحدة داخل شبكته. “النجدة،” قال وهو يضحك، “صرت فندقاً للقطط!”",
   "فجمع {N} و{F1} و{F2} الحلويات بأنفسهم وتقاسموها كلها، وأعطوا كل قطة قطعة سمك صغيرة. وبقي بو دريا ساكناً طوال الليل حتى لا يوقظ ضيوفه."
  ]
 },
 "fr_race": {
  "t": "بوينغ، بوينغ، بوييينغ",
  "m": "shock",
  "p": [
   "bag"
  ],
  "x": [
   "“أول واحد يصل إلى الباب الأزرق يأخذ أحلى الحلويات!” صاح {F2}، وانطلقوا يركضون.",
   "ركض {N}. وركض {F1}. وركض بو دريا أيضاً، مثل جيلي وردي عملاق يقفز في السكة: بوينغ. بوينغ. بوييينغ! وكل قفزة تهزّ الجدران، حتى انقلبت سلة مكسرات كاملة من فوق سطح: طق-طق-طق-طق.",
   "فانزلق الجميع على المكسرات: ويييي! ووقعوا كومة واحدة أمام الباب الأزرق تماماً. وببطء، صرّ الباب وانفتح…"
  ],
  "c": [
   [
    "قولوا معاً: “قرقيعان!”",
    "fr_door"
   ],
   [
    "اختبئوا خلف بو دريا",
    "fr_hide"
   ]
  ]
 },
 "fr_door": {
  "t": "باب النوخذة",
  "m": "giggle",
  "p": [
   "bag",
   "dallah"
  ],
  "e": 1,
  "x": [
   "“قرقيعااان!” صاحوا جميعاً من وسط الكومة.",
   "وخلف الباب وقف النوخذة، قائد السفينة العجوز، بملابس النوم. نظر إلى الأطفال. ونظر إلى المكسرات في كل السكة. ونظر إلى بو دريا، الذي ابتسم أكثر ابتساماته ترجرجاً. ثم ضحك النوخذة حتى وقعت طاقيته. “أحلى قرقيعان في حياتي!”",
   "وأعطاهم أكبر كيس حلويات في الكويت، وصبّ لبو دريا فنجاناً صغيراً من القهوة من دلّته النحاسية. ثم ساعد الجميع في التقاط كل حبة مكسرات."
  ]
 },
 "fr_hide": {
  "t": "الكل يختبئ",
  "m": "silly",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "اختبأ الأصدقاء الثلاثة خلف بو دريا. لكن بو دريا كان يختبئ خلفهم! فصار كل واحد يختبئ خلف الآخر، ولم يكن أحد مختبئاً أبداً.",
   "وخرجت جدة صغيرة عجوز تحمل فانوساً. “عجيب،” قالت، “لم أرَ في حياتي مخبأً يدور في دوائر!”",
   "ضحكت حتى جلست على الأرض، ثم أعطت كل واحد منهم كيس حلويات، وأعطت بو دريا كيسين، “لأنك الأكبر”. وعاد {N} و{F1} و{F2} إلى البيوت لزجين وسعداء، وبو دريا خلفهم يطلق فقاعات فُواق سعيدة."
  ]
 },
 "fr_yadda": {
  "t": "صندوق ياده الخشبي",
  "m": "happy",
  "p": [
   "dallah",
   "bag"
  ],
  "x": [
   "ابتسمت ياده وفتحت صندوقها الخشبي القديم. “للقرقيعان،” قالت، “أصنع شيئاً مميزاً جداً.”",
   "في الداخل كانت هناك لقيمات ذهبية، ودبس لزج، وجبل من الحلويات الملفوفة بورق ملوّن. اتسعت عينا بو دريا جداً، وقرقرت بطنه بصوت عالٍ حتى انغلق غطاء الصندوق: بانغ!",
   "“آه،” قالت ياده بهدوء. “لكن أولاً، على الجميع أن يساعدوا.”"
  ],
  "c": [
   [
    "ساعدوا ياده في صنع اللقيمات",
    "fr_cook"
   ],
   [
    "ساعدوا ياده في توزيع الحلويات على الجيران",
    "fr_deliver"
   ]
  ]
 },
 "fr_cook": {
  "t": "دبس على السقف",
  "m": "silly",
  "p": [
   "dallah"
  ],
  "e": 1,
  "x": [
   "عجن {F1} العجين. ودحرج {F2} الكرات. وأسقطها {N} في المقلاة. أما بو دريا فكان مسؤولاً عن الدبس، وكان ذلك خطأً كبيراً.",
   "غلوغ، غلوغ، غلوغ. وسرعان ما صار الدبس على اللقيمات، وعلى الأرض، وعلى السقف، وصارت قطة ملتصقة بالجدار وعلى وجهها دهشة كبيرة. فتنهّدت ياده بهدوء وأعطت كل واحد قطعة قماش.",
   "وبعد التنظيف أكلوا أدفأ وأحلى لقيمات في الكويت، جالسين على السطح تحت النجوم. “نلتقي في نفس الموعد السنة القادمة؟” سأل بو دريا. “فقط إذا ابتعدت عن الدبس،” قال {N}."
  ]
 },
 "fr_deliver": {
  "t": "حلويات لكل باب",
  "m": "happy",
  "p": [
   "bag"
  ],
  "e": 1,
  "x": [
   "ملأت ياده صينية كبيرة، وحملها الأصدقاء من بيت إلى بيت: طَق، طَق! “قرقيعان من ياده!”",
   "وحمل بو دريا أكبر صينية على رأسه. تمايلت يميناً. وتمايلت يساراً. ولم تقع أبداً، لأنه كلما مالت، التقط {F1} و{F2} قطعة حلوى قبل أن تصل إلى الأرض… وأكلاها، احتياطاً فقط.",
   "وفي نهاية الليلة، كان في كل بيت في الفريج حلويات، وعلى وجه كل طفل ابتسامة كبيرة، وتعلّم {N} أجمل شيء في القرقيعان: طعمه أحلى حين نتقاسمه."
  ]
 }
},
};
