import type { AgeGroupId, JokeItem, RiddleItem, SillyFactItem, Story, TongueTwisterItem } from '../types';

// ===== 9 COMPLETELY UNIQUE STORIES (3 per age group) =====
export const ALL_STORIES: Story[] = [
  // Ages 3–4 (Sprouts) — Warm, musical, giggling picture-book stories
  {
    id: 'st_34_1',
    ageGroup: 'ages_3_4',
    title: 'The Sneezing Bear',
    readingTime: '2 min',
    artwork: 'bear',
    themeLabel: 'Silly Animal',
    paragraphs: [
      'One bright sunny morning, Barnaby Bear put on his favorite blue sun hat and tip-toed into the clover meadow. Golden butterflies fluttered above his fuzzy ears as the warm grass tickled his paws.',
      'In the middle of the path grew one tall, tickly pink flower sparkling with morning dew. Barnaby leaned down very close and took one gigantic sniff — sniff, sniff, sniiiiiff!',
      'Uh-oh! His round brown nose began to wiggle, wiggle, wiggle! "Oh dear!" squeaked Barnaby, squeezing his eyes tight. "I think a sneeze is coming!"',
      'Then he let out the biggest, silliest sneeze in the whole meadow: "A-A-ACHOO!" Whoosh! His blue sun hat zoomed up past the daisies and landed plop! right on top of a fluffy green bush.',
      'Three giggling bunnies hopped right over to help! One bunny bounced on a stump, one bunny stretched up tall, and the smallest bunny tapped the hat back onto Barnaby’s head. "Bless you, Barnaby!" they cheered, and they all shared sweet red strawberries in the sunshine.',
    ],
    focusWords: ['bear', 'flower', 'nose', 'sneeze'],
    question: 'What made Barnaby Bear sneeze?',
    options: ['A tickly pink flower', 'A big yellow bus', 'A noisy drum'],
    correctIndex: 0,
    accentIndex: 3,
  },
  {
    id: 'st_34_2',
    ageGroup: 'ages_3_4',
    title: 'Ducky’s Blue Boots',
    readingTime: '2 min',
    artwork: 'duck',
    themeLabel: 'Rainy Fun',
    paragraphs: [
      'Pitter-patter, plip-plop! Warm shiny raindrops tumbled gently down from a plump sleepy cloud. Most animals stayed cozy under big green leaves, but little Ducky jumped up with a bright happy grin.',
      'Ducky popped on two shiny blue rain boots — squelch, pop! Right foot, left foot! He twirled around twice and waddled straight out into the sparkling garden.',
      '"Splash, splash, SPLASH!" Ducky leaped right into the biggest round puddle in the yard. Silver drops danced high into the air and landed gently on his fluffy yellow cheeks.',
      'Right beside a pink lily pad sat a smiling green frog watching the show. "Quack, hello!" laughed Ducky. "Ribbit, jump again!" cheered the frog, clapping his webbed hands.',
      'Soon the golden sun peeked out between the clouds and painted a shimmering rainbow across the sky. Ducky and his new frog friend splished, splashed, and giggled together until every single puddle shone like a little blue mirror.',
    ],
    focusWords: ['duck', 'rain', 'boots', 'puddle'],
    question: 'What color were Ducky’s rain boots?',
    options: ['Bright blue', 'Deep black', 'Spotted pink'],
    correctIndex: 0,
    accentIndex: 2,
  },
  {
    id: 'st_34_3',
    ageGroup: 'ages_3_4',
    title: 'Goodnight, Little Star',
    readingTime: '2 min',
    artwork: 'star',
    themeLabel: 'Bedtime',
    paragraphs: [
      'Slowly, softly, the big golden sun stretched its warm arms, gave one giant sleepy yawn, and tucked itself right behind the soft green hill.',
      'One by one, fireflies blinked their gentle amber lanterns along the meadow path. High above the tall oak tree, a smiling silver moon winked hello across the quiet blue sky.',
      'Down in the cozy garden, little bunny fluffed her soft pillow, tabby cat curled into a warm round ball, and baby puppy rested his chin on his tiny paws.',
      'Right above their rooftops, one tiny golden star began to hum a sweet, gentle lullaby. "Twinkle, twinkle, soft and bright, sleep so cozy through the night," it sang tenderly.',
      'A gentle breeze whispered goodnight to every daisy and every sleepy wing. Every bunny, cat, and pup sighed softly, snuggled tight, and drifted off into the sweetest dreams beneath their shining little star.',
    ],
    focusWords: ['moon', 'star', 'sleepy', 'cozy'],
    question: 'What hummed a cozy lullaby?',
    options: ['One tiny star', 'A bouncy ball', 'A toy train'],
    correctIndex: 0,
    accentIndex: 4,
  },

  // Ages 5–7 (Builders) — Hilarious, vivid, heartwarming adventures
  {
    id: 'st_57_1',
    ageGroup: 'ages_5_7',
    title: 'The Great Cookie Parade',
    readingTime: '4 min',
    artwork: 'cookie',
    themeLabel: 'Funny Adventure',
    paragraphs: [
      'Every sunny Friday morning, Pip the penguin tied on his polka-dot apron and baked a gleaming tray of round, golden honey cookies. The sweet smell floated all the way across the meadow and woke up half the neighborhood!',
      'This Friday, Pip set the cooling tray on the wooden garden table just for one tiny second to grab a pitcher of cold milk. Suddenly, a cheeky gust of wind swirled through the daisies and gave the tray a playful shove!',
      'Tip! Clatter! Tilt! One by one, twelve warm honey cookies rolled straight down the wooden garden ramp like tiny golden wagon wheels. "Stop! Wait for me, cookies!" squawked Pip, flapping his flippers as he waddled as fast as his feet could carry him.',
      'Down past the pond they zoomed! A bushy-tailed squirrel spotted them first and yelled, "Look out, cookie parade coming through!" Right behind him swooped a cheerful red robin carrying a clean checkered napkin, and a gentle green turtle waved a tiny wooden spoon like a parade flag.',
      'Right before the cookies could tumble into the brook, the team made a brilliant rescue! The squirrel gently caught four behind a mossy pebble, the robin nudged three onto the soft clover, and Pip scooped the very last cookie right onto his round fluffy tummy with a proud "TA-DA!"',
      'Out of breath and laughing until their cheeks hurt, the friends brushed off every single speck of clover and spread out a cozy blanket beneath the shady oak tree. "Honestly," chuckled Pip between sweet crunchy bites, "cookies taste even better after a parade!"',
    ],
    focusWords: ['cookie', 'penguin', 'gentle', 'picnic'],
    question: 'Who helped Pip catch the rolling cookies?',
    options: ['A squirrel, robin, and turtle', 'Two sleepy whales', 'A brass robot'],
    correctIndex: 0,
    accentIndex: 0,
  },
  {
    id: 'st_57_2',
    ageGroup: 'ages_5_7',
    title: 'Leo’s Singing Sock Puppet',
    readingTime: '4 min',
    artwork: 'owl',
    themeLabel: 'Creativity',
    paragraphs: [
      'All morning long, plump raindrops drummed a lively rhythm against the wide classroom windows. That meant indoor recess! A few kids sighed as they stared at the cloudy playground outside.',
      'Not Leo! Leo reached deep into his cozy red backpack and pulled out a mismatched green-and-yellow striped sock, two shiny blue shirt buttons, and a twist of soft orange yarn. Within five minutes, he slipped the sock onto his right hand and introduced the classroom to Professor Hoot!',
      '"Good morning, scholars! Hoo-hoo!" squeaked Professor Hoot in a wonderfully wobbly voice. Everyone scooted closer on the colorful reading rug to hear what the feather-brained owl would say next.',
      'Leo had Professor Hoot teach the class their trickiest phonics words — but there was one hilarious surprise! Every single time Professor Hoot forgot a letter sound, he puffed out his fuzzy neck and let out a loud, goofy "HIC-UP!"',
      'First came "c-a-t... wait, c-a... HIC-UP!" Then came "sh-i-p... s-h... HIC-UP!" Even their teacher had to cover her smiling mouth as the whole room burst into unstoppable belly giggles. Soon Maya grabbed a mitten to play Assistant Squirrel, and together they acted out a whole musical rhyme!',
      'By the time the bright sun finally broke through the clouds and the recess bell chimed, nobody even wanted to put the puppets away. Professor Hoot bowed low to thunderous applause — and finished the show with one final tiny "HIC-UP!"',
    ],
    focusWords: ['puppet', 'classroom', 'giggle', 'phonics'],
    question: 'What funny thing did Professor Hoot do when he forgot a word?',
    options: ['He hiccuped', 'He went to sleep', 'He flew away'],
    correctIndex: 0,
    accentIndex: 4,
  },
  {
    id: 'st_57_3',
    ageGroup: 'ages_5_7',
    title: 'The Paper Boat Express',
    readingTime: '4 min',
    artwork: 'boat',
    themeLabel: 'Friendship',
    paragraphs: [
      'After finishing her Saturday reading chart, Maya sat beside the sparkling meadow brook with a crisp sheet of blue notebook paper. She folded the corners carefully — crease, tuck, flip, and pop! — until she held a proud little paper captain’s boat.',
      'Inside the boat’s tiny folded cabin, she tucked a cheerful secret message written in bright orange crayon: "Hello from Upstream! Are the minnows biting today?" She even drew a tiny smiling star right underneath her name.',
      'Holding her breath, Maya placed the Paper Boat Express gently onto the cool rippling water. With one light push from a flat wooden paddle stick, the brave little vessel caught the sunny current and sailed smoothly toward the leafy bend.',
      'A curious dragonfly hovered like a sparkling green helicopter right above its bow. Swirl, glide, bob! The boat ducked gracefully beneath the old wooden stone bridge, disappeared behind a patch of nodding reeds, and floated right out of sight.',
      'Maya sat on a warm flat rock and waited, counting five fluffy white clouds passing overhead. Just when she wondered if her boat had sailed all the way to the ocean, a bright shout echoed from across the willow trees: "Ahoy there, Captain Maya!"',
      'Her neighbor Sam stepped onto the bridge holding up a matching emerald-green paper boat with a brand-new crayon reply tucked inside: "Message received! Want to race two boats after lunch?" Smiling from ear to ear, Maya waved her paddle high — their backyard mail service had officially begun!',
    ],
    focusWords: ['notebook', 'paddle', 'bridge', 'gentle'],
    question: 'Where did the paper boat float?',
    options: ['Under the wooden stone bridge', 'Inside the bakery oven', 'Up into a tall tree'],
    correctIndex: 0,
    accentIndex: 1,
  },

  // Ages 8–10 (Voyagers) — Vivid, witty, wonder-filled mini-chapters
  {
    id: 'st_810_1',
    ageGroup: 'ages_8_10',
    title: 'The Mystery of the Whispering Canyon',
    readingTime: '5 min',
    artwork: 'fox',
    themeLabel: 'Mystery',
    paragraphs: [
      'All summer, campers whispered rumors about a shy whistle-dragon hiding deep inside Crimson Canyon. Noor didn’t believe in dragons for a second, so when the Saturday trail cleared, she packed her shiny brass compass, a lined field notebook, and her ever-curious little brother Zane.',
      'As they hiked between towering orange sandstone cliffs, the cool morning wind carried a sudden crisp sound: "Whoo-hoo-hoo!" Noor froze mid-step, tilting her head with a wide grin. "Hear that?" she whispered. "Every time our boots crunch, the canyon answers back!"',
      'Noor checked her compass needle carefully. The trail curved sharply around a massive hollow rock arch sculpted smooth by centuries of wind and rain. Sunlight slanted down in golden ribbons, making the warm stripes of stone glow like painted ribbon candy.',
      '"Watch this!" grinned Zane, puffing out his chest before anyone could stop him. He cupped both hands around his mouth and let out one gigantic, triumphant cheer: "HELLO, CANYON!"',
      'For two suspenseful heartbeats, everything fell completely silent. Then — "HELLO, CANYON!... hello, canyon!... canyon!" — the walls tossed his own voice straight back at them like a giant game of sonic ping-pong! Even a bright red fox peeking from a high grassy ledge twitched its ears in surprise before trotting cheerfully away.',
      'Bursting into laughter, Noor flipped open her notebook and scribbled a crisp experiment table. Together they clapped softly, whistled a tiny tune, and timed how many seconds each bounce took to return depending on how close they stood to the smooth cliff face.',
      'By sunset, they had solved the mystery of the Whispering Canyon — no dragon required, just extraordinary sound waves and dazzling desert geology. And on the walk back to camp, Zane couldn’t resist shouting one final "Thank you, science!" just to hear the canyon cheer right back.',
    ],
    focusWords: ['compass', 'canyon', 'echo', 'curiosity'],
    question: 'What actually caused the mysterious whistling inside the canyon?',
    options: ['Echoes bouncing off smooth rock walls', 'A hidden pirate whistle', 'A sleepy snow glacier'],
    correctIndex: 0,
    accentIndex: 3,
  },
  {
    id: 'st_810_2',
    ageGroup: 'ages_8_10',
    title: 'Midnight Telescope Club',
    readingTime: '5 min',
    artwork: 'telescope',
    themeLabel: 'Space Science',
    paragraphs: [
      'On the first clear Friday of every month, four neighborhood explorers trekked up the grassy slope of Observatory Hill carrying checkered wool quilts, mugs of warm cinnamon cocoa, a gleaming brass telescope, and one glowing amber paper lantern.',
      'Tonight was the biggest mission in club history: spotting a rare streaking comet gliding near the northern horizon. According to Maya’s star chart, they would only have a twenty-minute window before the comet dipped silently behind the distant pines.',
      'At first, the sky seemed determined to play hide-and-seek. Plump drifting clouds floated right across the constellations, turning every bright speck into a fuzzy glow. "Maybe it forgot our invitation," joked Leo, squinting dramatically at the sky through his curled-up thermos lid.',
      '"Patience, Captain!" laughed Noor, carefully adjusting the tripod knob while turning their glowing paper lantern down to its softest flicker. She reminded the crew why astronomers guard dark skies: bright lights near your eyes shrink your pupils and hide the faintest sparkling trails overhead.',
      'Sitting quietly on their warm quilts, they traded turns sketching dippers, spotting tiny moving satellites, and whispering goofy constellations of their own — including "The Great Flying Pancake" and "The Sleepy Turtle."',
      'Then suddenly, the clouds parted like velvet theater curtains! "Right there — left of the bright blue star!" breathed Maya. One by one, each friend peered through the cool brass eyepiece and gasped in pure awe.',
      'Gliding silently across the crisp glass lens shone an icy silver comet, pulling a delicate sparkling ribbon of sunlight dust millions of miles long across the darkness. Nobody said a loud word for a full minute — they simply smiled together, four tiny explorers sharing one unforgettable giant universe.',
    ],
    focusWords: ['telescope', 'lantern', 'comet', 'patience'],
    question: 'Why did the friends dim their paper lantern on the hill?',
    options: ['To see the dark night sky more clearly', 'Because the comet was too loud', 'To hide from penguins'],
    correctIndex: 0,
    accentIndex: 4,
  },
  {
    id: 'st_810_3',
    ageGroup: 'ages_8_10',
    title: 'The Secret Fossil Map',
    readingTime: '5 min',
    artwork: 'turtle',
    themeLabel: 'Discovery',
    paragraphs: [
      'Early on the morning after a breezy coastal storm, bright sunshine scrubbed the harbor cliffs clean and left shimmering tidal pools glittering across the sand. Ravi and his best friend Tessa hurried along the shore searching for smooth sea glass and unusual driftwood.',
      'Halfway beneath a shadowed limestone overhang, Ravi’s sneaker bumped something astonishing! Resting inside a damp stone shelf was a perfectly curved rock shaped just like a giant spiral snail shell — except it felt cool, heavy, and locked solid inside the cliff.',
      '"Don’t tug it!" gasped Tessa, dropping to one knee. Carefully brushing away ribbons of sandy kelp with a soft paintbrush from his pack, Ravi revealed row after row of delicate scalloped ridges and even a crisp ancient fern leaf pressed right alongside it! It was a real coastal fossil millions of years old!',
      'There was only one tricky problem: the deep overhang hid the rock in cool gray shadow, making it nearly impossible to photograph clearly or sketch every delicate swirl inside the stone.',
      'Then Ravi remembered the little glass prism tucked inside his backpack pocket! Holding it up in a bright sunbeam bouncing off the harbor water, he tilted it carefully until a dazzling shimmering beam of rainbow-edged light spilled right across the shadowed cliff face!',
      'Every spiral ridge, every ancient shell line, and every tiny fossilized leaf popped into crisp sparkling relief. Tessa quickly sketched the exact trail landmarks so their find became a real explorer’s map — without ever scratching or moving the precious rock.',
      'Instead of keeping their secret hidden away, the friends hurried home and wrote a proud letter of gratitude to the local coastal science museum. The next weekend, a smiling geologist invited Ravi and Tessa to lead the very first guided tour — proving that curiosity and sharing make every discovery twice as bright.',
    ],
    focusWords: ['fossil', 'harbor', 'prism', 'gratitude'],
    question: 'How did Ravi light up the shadowed cliff patterns?',
    options: ['By bouncing sunlight with a prism', 'By lighting ten fireworks', 'By splashing seawater'],
    correctIndex: 0,
    accentIndex: 1,
  },
];

// ===== 18 UNIQUE JOKES (6 per age group) =====
export const ALL_JOKES: JokeItem[] = [
  // Ages 3–4
  { id: 'jk_34_1', ageGroup: 'ages_3_4', setup: 'What does a sleepy cow say?', punchline: 'Mooooove over, I need a nap!', artwork: 'cow', category: 'Animal Giggle' },
  { id: 'jk_34_2', ageGroup: 'ages_3_4', setup: 'Why did the banana go to the doctor?', punchline: 'Because it was not peeling well!', artwork: 'banana', category: 'Fruit Laugh' },
  { id: 'jk_34_3', ageGroup: 'ages_3_4', setup: 'What do you call a cute duck with a loud sneeze?', punchline: 'A quack-achoo!', artwork: 'duck', category: 'Silly Sound' },
  { id: 'jk_34_4', ageGroup: 'ages_3_4', setup: 'Where do happy fish keep their shiny coins?', punchline: 'In a river bank!', artwork: 'fish', category: 'Splashy Joke' },
  { id: 'jk_34_5', ageGroup: 'ages_3_4', setup: 'Why did the teddy bear say no to cake?', punchline: 'Because she was already stuffed!', artwork: 'bear', category: 'Cozy Laugh' },
  { id: 'jk_34_6', ageGroup: 'ages_3_4', setup: 'What does a polite bunny say at lunch?', punchline: 'Carrot I please have seconds?', artwork: 'rabbit', category: 'Hoppy Joke' },

  // Ages 5–7
  { id: 'jk_57_1', ageGroup: 'ages_5_7', setup: 'Why did the student eat his homework?', punchline: 'Because his teacher said it was a piece of cake!', artwork: 'cookie', category: 'School Fun' },
  { id: 'jk_57_2', ageGroup: 'ages_5_7', setup: 'What do you call a sleeping dinosaur?', punchline: 'A dino-snore!', artwork: 'smile', category: 'Silly Wordplay' },
  { id: 'jk_57_3', ageGroup: 'ages_5_7', setup: 'Why did the bicycle fall over in the park?', punchline: 'Because it was two-tired!', artwork: 'ball', category: 'Pun Fun' },
  { id: 'jk_57_4', ageGroup: 'ages_5_7', setup: 'What kind of key opens a silly banana?', punchline: 'A mon-key!', artwork: 'key', category: 'Rhyme Time' },
  { id: 'jk_57_5', ageGroup: 'ages_5_7', setup: 'Why can’t you give Elsa a floating balloon?', punchline: 'Because she will let it go!', artwork: 'balloon', category: 'Giggle Classic' },
  { id: 'jk_57_6', ageGroup: 'ages_5_7', setup: 'What did one pencil say to the other pencil?', punchline: 'You’re looking sharp today!', artwork: 'pencil', category: 'Classroom Joke' },

  // Ages 8–10
  { id: 'jk_810_1', ageGroup: 'ages_8_10', setup: 'Why did the astronaut break up with the calendar?', punchline: 'He needed more space!', artwork: 'astronaut', category: 'Space Pun' },
  { id: 'jk_810_2', ageGroup: 'ages_8_10', setup: 'Why are math books always feeling stressed?', punchline: 'Because they have too many problems!', artwork: 'book', category: 'Brainy Joke' },
  { id: 'jk_810_3', ageGroup: 'ages_8_10', setup: 'How do oceans say hello to each other?', punchline: 'They just wave!', artwork: 'dolphin', category: 'Ocean Wit' },
  { id: 'jk_810_4', ageGroup: 'ages_8_10', setup: 'Why don’t scientists trust tiny atoms?', punchline: 'Because they make up everything!', artwork: 'telescope', category: 'Science Zinger' },
  { id: 'jk_810_5', ageGroup: 'ages_8_10', setup: 'What do you call a fake noodle hiding in soup?', punchline: 'An impasta!', artwork: 'smile', category: 'Wordplay' },
  { id: 'jk_810_6', ageGroup: 'ages_8_10', setup: 'Why did the scarecrow win a shiny gold award?', punchline: 'He was outstanding in his field!', artwork: 'star', category: 'Smart Pun' },
];

// ===== 9 UNIQUE RIDDLES (3 per age group) =====
export const ALL_RIDDLES: RiddleItem[] = [
  // Ages 3–4
  { id: 'rd_34_1', ageGroup: 'ages_3_4', clue: 'I am yellow, I am sweet, and monkeys peel me before they eat!', hint: 'It starts with the letter B.', answer: 'A banana!', artwork: 'banana' },
  { id: 'rd_34_2', ageGroup: 'ages_3_4', clue: 'I float up high, I am soft and white, and sometimes I sprinkle rain.', hint: 'Look up in the sky!', answer: 'A cloud!', artwork: 'cloud' },
  { id: 'rd_34_3', ageGroup: 'ages_3_4', clue: 'I have soft paws, long whiskers, and I purr when you pet me.', hint: 'It says meow!', answer: 'A cat!', artwork: 'cat' },

  // Ages 5–7
  { id: 'rd_57_1', ageGroup: 'ages_5_7', clue: 'I have hands that never wave and a face that never smiles. What am I?', hint: 'I hang on the wall and tick-tock.', answer: 'A clock!', artwork: 'clock' },
  { id: 'rd_57_2', ageGroup: 'ages_5_7', clue: 'I carry my house right on my back and never rush across the grass.', hint: 'I love ponds and start with T.', answer: 'A turtle!', artwork: 'turtle' },
  { id: 'rd_57_3', ageGroup: 'ages_5_7', clue: 'I fly high without wings, dance in the wind, and need a long string.', hint: 'Take me to a breezy park!', answer: 'A kite!', artwork: 'kite' },

  // Ages 8–10
  { id: 'rd_810_1', ageGroup: 'ages_8_10', clue: 'I have cities without houses, rivers without water, and forests without trees. What am I?', hint: 'Explorers unfold me to find the trail.', answer: 'A map!', artwork: 'compass' },
  { id: 'rd_810_2', ageGroup: 'ages_8_10', clue: 'I speak without a mouth and hear without ears. I wake up whenever wind echoes.', hint: 'Try shouting inside a canyon!', answer: 'An echo!', artwork: 'volcano' },
  { id: 'rd_810_3', ageGroup: 'ages_8_10', clue: 'The more you take away from me, the bigger I grow! What am I?', hint: 'Think about digging in the sand.', answer: 'A hole!', artwork: 'island' },
];

// ===== 9 UNIQUE TONGUE TWISTERS (3 per age group) =====
export const ALL_TONGUE_TWISTERS: TongueTwisterItem[] = [
  // Ages 3–4
  { id: 'tt_34_1', ageGroup: 'ages_3_4', title: 'Silly Sun', phrase: 'Silly snails sip sweet soup!', tip: 'Try a soft smile on every S sound.', artwork: 'sun' },
  { id: 'tt_34_2', ageGroup: 'ages_3_4', title: 'Big Ball Bounce', phrase: 'Big blue bears bounce bouncy balls!', tip: 'Bounce your hands on every B word.', artwork: 'ball' },
  { id: 'tt_34_3', ageGroup: 'ages_3_4', title: 'Red Rabbit', phrase: 'Red rabbits run really rapidly!', tip: 'Hop once at the end!', artwork: 'rabbit' },

  // Ages 5–7
  { id: 'tt_57_1', ageGroup: 'ages_5_7', title: 'Seashell Song', phrase: 'She sells shiny seashells by the sunny seashore!', tip: 'Say it slow first, then try fast!', artwork: 'shell' },
  { id: 'tt_57_2', ageGroup: 'ages_5_7', title: 'Fluffy Foxes', phrase: 'Four funny foxes flip five fluffy flapjacks!', tip: 'Feel the airy F sound on your lip.', artwork: 'fox' },
  { id: 'tt_57_3', ageGroup: 'ages_5_7', title: 'Purple Penguins', phrase: 'Pretty purple penguins pack picnic pillows promptly!', tip: 'Pop every P sound clearly.', artwork: 'penguin' },

  // Ages 8–10
  { id: 'tt_810_1', ageGroup: 'ages_8_10', title: 'Forest Finches', phrase: 'Three free flying finches find fresh forest fruit!', tip: 'Can you repeat it three times cleanly?', artwork: 'bird' },
  { id: 'tt_810_2', ageGroup: 'ages_8_10', title: 'Telescope Trial', phrase: 'Tiny telescopes track twinkling twilight comets cleanly!', tip: 'Keep your T and C consonants razor-sharp.', artwork: 'telescope' },
  { id: 'tt_810_3', ageGroup: 'ages_8_10', title: 'Busy Bakers', phrase: 'Brilliant bakers boldly bake crisp blueberry biscuits!', tip: 'Try taking one deep breath before starting!', artwork: 'cookie' },
];

// ===== 9 UNIQUE SILLY TRUE FACTS (3 per age group) =====
export const ALL_SILLY_FACTS: SillyFactItem[] = [
  // Ages 3–4
  { id: 'sf_34_1', ageGroup: 'ages_3_4', headline: 'Penguins do a funny belly slide!', detail: 'Instead of walking slowly in deep snow, penguins flop onto their tummies and zoom like sleds.', artwork: 'penguin' },
  { id: 'sf_34_2', ageGroup: 'ages_3_4', headline: 'Butterflies taste with their feet!', detail: 'When a butterfly lands on a sweet flower, tiny pads on its feet help it taste yummy nectar.', artwork: 'butterfly' },
  { id: 'sf_34_3', ageGroup: 'ages_3_4', headline: 'Bananas are actually berries!', detail: 'Even though it sounds goofy, scientists say a banana counts as a giant yellow berry.', artwork: 'banana' },

  // Ages 5–7
  { id: 'sf_57_1', ageGroup: 'ages_5_7', headline: 'Octopuses have three hearts!', detail: 'Two hearts pump water-fresh blood to the gills, and the third keeps the rest of its wiggly body zooming.', artwork: 'octopus' },
  { id: 'sf_57_2', ageGroup: 'ages_5_7', headline: 'Wombats make cube-shaped poop!', detail: 'Believe it or not, those little cubes stay neatly in place on rocks so they never roll away!', artwork: 'smile' },
  { id: 'sf_57_3', ageGroup: 'ages_5_7', headline: 'Snails can nap for three years!', detail: 'If the weather turns too dry outside, a clever snail tucks inside its shell for an extra-long nap.', artwork: 'shell' },

  // Ages 8–10
  { id: 'sf_810_1', ageGroup: 'ages_8_10', headline: 'Honey practically never spoils!', detail: 'Explorers discovered sealed jars of golden honey thousands of years old that were still completely safe!', artwork: 'crown' },
  { id: 'sf_810_2', ageGroup: 'ages_8_10', headline: 'Dolphins call each other by name!', detail: 'Every bottlenose dolphin invents its own signature whistle that works just like a friendly first name.', artwork: 'dolphin' },
  { id: 'sf_810_3', ageGroup: 'ages_8_10', headline: 'Astronauts grow taller in space!', detail: 'Without Earth’s gravity gently squeezing their spines, astronauts can stretch up to two inches taller in orbit.', artwork: 'astronaut' },
];

export function getStoriesByAge(ageGroup: AgeGroupId): Story[] {
  return ALL_STORIES.filter((s) => s.ageGroup === ageGroup);
}

export function getJokesByAge(ageGroup: AgeGroupId): JokeItem[] {
  return ALL_JOKES.filter((j) => j.ageGroup === ageGroup);
}

export function getRiddlesByAge(ageGroup: AgeGroupId): RiddleItem[] {
  return ALL_RIDDLES.filter((r) => r.ageGroup === ageGroup);
}

export function getTwistersByAge(ageGroup: AgeGroupId): TongueTwisterItem[] {
  return ALL_TONGUE_TWISTERS.filter((t) => t.ageGroup === ageGroup);
}

export function getFactsByAge(ageGroup: AgeGroupId): SillyFactItem[] {
  return ALL_SILLY_FACTS.filter((f) => f.ageGroup === ageGroup);
}

export function findStory(id: string): Story | undefined {
  return ALL_STORIES.find((s) => s.id === id);
}
