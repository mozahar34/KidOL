import type { AgeGroupId, AzEntry } from '../types';
import { getWordCards } from './azWordCards';

type RawAzEntry = Omit<AzEntry, 'words'>;

// STRICT ALLITERATION RULE:
// For EVERY letter A–Z across ALL 3 age groups (78 total sentences):
// 1. Every single word in `sentence` begins with that exact letter.
// 2. ZERO duplicate `headlineWord` values across age groups for the same letter (or anywhere!).
// 3. ZERO duplicate `sentence` strings across all 78 entries.

const AGES_3_4: RawAzEntry[] = [
  { letter: 'A', ageGroup: 'ages_3_4', headlineWord: 'Ant', phonics: 'a · n · t', soundCue: '/æ/', sentence: 'Ants always admire apples.', playTip: 'Wiggle your fingers like tiny marching ants!', artwork: 'ant', accentIndex: 0 },
  { letter: 'B', ageGroup: 'ages_3_4', headlineWord: 'Bear', phonics: 'b · ear', soundCue: '/b/', sentence: 'Big bears bounce balls.', playTip: 'Pretend to bounce a giant squishy ball!', artwork: 'bear', accentIndex: 3 },
  { letter: 'C', ageGroup: 'ages_3_4', headlineWord: 'Cat', phonics: 'c · a · t', soundCue: '/k/', sentence: 'Cute cats chase clouds.', playTip: 'Stretch and say a soft sleepy meow!', artwork: 'cat', accentIndex: 0 },
  { letter: 'D', ageGroup: 'ages_3_4', headlineWord: 'Duck', phonics: 'd · u · ck', soundCue: '/d/', sentence: 'Dizzy ducks dance daily.', playTip: 'Flap your elbows and do a happy duck wiggle!', artwork: 'duck', accentIndex: 3 },
  { letter: 'E', ageGroup: 'ages_3_4', headlineWord: 'Elf', phonics: 'e · l · f', soundCue: '/ɛ/', sentence: 'Eager elves eat eggs.', playTip: 'Tap your tummy and smile like a cheerful elf!', artwork: 'elf', accentIndex: 1 },
  { letter: 'F', ageGroup: 'ages_3_4', headlineWord: 'Frog', phonics: 'f · r · og', soundCue: '/f/', sentence: 'Funny frogs find flowers.', playTip: 'Take one little frog hop right where you stand!', artwork: 'frog', accentIndex: 1 },
  { letter: 'G', ageGroup: 'ages_3_4', headlineWord: 'Goat', phonics: 'g · oa · t', soundCue: '/ɡ/', sentence: 'Glad goats grab grapes.', playTip: 'Make a silly munch-munch goat face!', artwork: 'goat', accentIndex: 4 },
  { letter: 'H', ageGroup: 'ages_3_4', headlineWord: 'Hen', phonics: 'h · e · n', soundCue: '/h/', sentence: 'Happy hens hop high.', playTip: 'Give a big joyful double hop!', artwork: 'hen', accentIndex: 0 },
  { letter: 'I', ageGroup: 'ages_3_4', headlineWord: 'Igloo', phonics: 'ig · loo', soundCue: '/ɪ/', sentence: 'Icky insects inspect igloos.', playTip: 'Shiver gently like you stepped on chilly snow!', artwork: 'igloo', accentIndex: 2 },
  { letter: 'J', ageGroup: 'ages_3_4', headlineWord: 'Jam', phonics: 'j · a · m', soundCue: '/dʒ/', sentence: 'Jolly jellyfish jump joyfully.', playTip: 'Wobble your arms like a bouncy jelly!', artwork: 'jam', accentIndex: 4 },
  { letter: 'K', ageGroup: 'ages_3_4', headlineWord: 'Kite', phonics: 'k · i · te', soundCue: '/k/', sentence: 'Kind kids kick kites.', playTip: 'Wave high in the sky like a dancing kite!', artwork: 'kite', accentIndex: 0 },
  { letter: 'L', ageGroup: 'ages_3_4', headlineWord: 'Lion', phonics: 'li · on', soundCue: '/l/', sentence: 'Little lions love leaves.', playTip: 'Give a tiny, giggly baby-lion roar!', artwork: 'lion', accentIndex: 3 },
  { letter: 'M', ageGroup: 'ages_3_4', headlineWord: 'Mouse', phonics: 'm · ou · se', soundCue: '/m/', sentence: 'Merry mice munch melons.', playTip: 'Squeak softly and wiggle your nose!', artwork: 'mouse', accentIndex: 4 },
  { letter: 'N', ageGroup: 'ages_3_4', headlineWord: 'Nest', phonics: 'n · e · st', soundCue: '/n/', sentence: 'Neat newts nap nicely.', playTip: 'Rest your hands on your cheek for a cozy nap!', artwork: 'nest', accentIndex: 1 },
  { letter: 'O', ageGroup: 'ages_3_4', headlineWord: 'Owl', phonics: 'ow · l', soundCue: '/ɑː/', sentence: 'Orange owls open oranges.', playTip: 'Make big round owl eyes with your hands!', artwork: 'owl', accentIndex: 3 },
  { letter: 'P', ageGroup: 'ages_3_4', headlineWord: 'Pig', phonics: 'p · i · g', soundCue: '/p/', sentence: 'Pink pigs paint pears.', playTip: 'Give a playful little snort-giggle!', artwork: 'pig', accentIndex: 0 },
  { letter: 'Q', ageGroup: 'ages_3_4', headlineWord: 'Queen', phonics: 'qu · een', soundCue: '/kw/', sentence: 'Quiet queens quack quickly.', playTip: 'Put a pretend crown on your head and quack!', artwork: 'queen', accentIndex: 3 },
  { letter: 'R', ageGroup: 'ages_3_4', headlineWord: 'Rabbit', phonics: 'rab · bit', soundCue: '/r/', sentence: 'Red rabbits run rapidly.', playTip: 'Make bunny ears with two fingers and hop!', artwork: 'rabbit', accentIndex: 0 },
  { letter: 'S', ageGroup: 'ages_3_4', headlineWord: 'Sun', phonics: 's · u · n', soundCue: '/s/', sentence: 'Silly snails sip soup.', playTip: 'Slurp a pretend spoonful of yummy soup!', artwork: 'sun', accentIndex: 3 },
  { letter: 'T', ageGroup: 'ages_3_4', headlineWord: 'Tiger', phonics: 'ti · ger', soundCue: '/t/', sentence: 'Tiny tigers tickle toes.', playTip: 'Gently wiggle your toes inside your shoes!', artwork: 'tiger', accentIndex: 0 },
  { letter: 'U', ageGroup: 'ages_3_4', headlineWord: 'Umbrella', phonics: 'um · brel · la', soundCue: '/ʌ/', sentence: 'Upbeat umpires use umbrellas.', playTip: 'Hold up your hands like a cozy umbrella!', artwork: 'umbrella', accentIndex: 2 },
  { letter: 'V', ageGroup: 'ages_3_4', headlineWord: 'Van', phonics: 'v · a · n', soundCue: '/v/', sentence: 'Very vain vampires vacuum.', playTip: 'Push a pretend vacuum going vvvv-zoom!', artwork: 'van', accentIndex: 4 },
  { letter: 'W', ageGroup: 'ages_3_4', headlineWord: 'Whale', phonics: 'wh · ale', soundCue: '/w/', sentence: 'Wiggly worms wave wildly.', playTip: 'Wiggle both arms like a happy dancing worm!', artwork: 'whale', accentIndex: 2 },
  { letter: 'X', ageGroup: 'ages_3_4', headlineWord: 'X-ray', phonics: 'x · ray', soundCue: '/z/', sentence: 'Xylophones xenially x-ray x-rays.', playTip: 'Tap pretend xylophone keys: ding, dong, ding!', artwork: 'xray', accentIndex: 4 },
  { letter: 'Y', ageGroup: 'ages_3_4', headlineWord: 'Yak', phonics: 'y · a · k', soundCue: '/j/', sentence: 'Young yaks yawn yearly.', playTip: 'Stretch wide and let out a sleepy giant yawn!', artwork: 'yak', accentIndex: 3 },
  { letter: 'Z', ageGroup: 'ages_3_4', headlineWord: 'Zebra', phonics: 'ze · bra', soundCue: '/z/', sentence: 'Zany zebras zip zippers.', playTip: 'Zip up an imaginary giant jacket: zzzzzip!', artwork: 'zebra', accentIndex: 2 },
];

const AGES_5_7: RawAzEntry[] = [
  { letter: 'A', ageGroup: 'ages_5_7', headlineWord: 'Alligator', phonics: 'al · li · ga · tor', soundCue: '/æ/', sentence: 'Active alligators always admire awesome apricots.', playTip: 'Chomp your arms together like a goofy alligator!', artwork: 'alligator', accentIndex: 1 },
  { letter: 'B', ageGroup: 'ages_5_7', headlineWord: 'Butterfly', phonics: 'but · ter · fly', soundCue: '/b/', sentence: 'Brave blue butterflies build bright baskets.', playTip: 'Flutter your hands gently like butterfly wings!', artwork: 'butterfly', accentIndex: 2 },
  { letter: 'C', ageGroup: 'ages_5_7', headlineWord: 'Cookie', phonics: 'cook · ie', soundCue: '/k/', sentence: 'Clever crabs crunch crispy carrot cookies.', playTip: 'Pretend to flip warm cookies on a tray!', artwork: 'cookie', accentIndex: 3 },
  { letter: 'D', ageGroup: 'ages_5_7', headlineWord: 'Dolphin', phonics: 'dol · phin', soundCue: '/d/', sentence: 'Daring dolphins dive down deep depths.', playTip: 'Swim your arms smoothly through bubbly waves!', artwork: 'dolphin', accentIndex: 2 },
  { letter: 'E', ageGroup: 'ages_5_7', headlineWord: 'Elephant', phonics: 'el · e · phant', soundCue: '/ɛ/', sentence: 'Energetic elephants eagerly enjoy enormous eclairs.', playTip: 'Swing one arm forward like a cheerful trunk!', artwork: 'elephant', accentIndex: 2 },
  { letter: 'F', ageGroup: 'ages_5_7', headlineWord: 'Fox', phonics: 'f · o · x', soundCue: '/f/', sentence: 'Friendly foxes flip fluffy flat flapjacks.', playTip: 'Toss a pretend pancake high into the air!', artwork: 'fox', accentIndex: 0 },
  { letter: 'G', ageGroup: 'ages_5_7', headlineWord: 'Giraffe', phonics: 'gi · raffe', soundCue: '/dʒ/', sentence: 'Gentle giraffes giggle gracefully growing gardens.', playTip: 'Reach up tall like you are picking treetop leaves!', artwork: 'giraffe', accentIndex: 3 },
  { letter: 'H', ageGroup: 'ages_5_7', headlineWord: 'Hippo', phonics: 'hip · po', soundCue: '/h/', sentence: 'Helpful hippos happily hug huge hedgehogs.', playTip: 'Give yourself a warm, cozy bear-hippo hug!', artwork: 'hippo', accentIndex: 0 },
  { letter: 'I', ageGroup: 'ages_5_7', headlineWord: 'Iguana', phonics: 'i · gua · na', soundCue: '/ɪ/', sentence: 'Imaginative iguanas invent incredible indoor islands.', playTip: 'Point proudly like a bright-eyed inventor!', artwork: 'iguana', accentIndex: 1 },
  { letter: 'J', ageGroup: 'ages_5_7', headlineWord: 'Jaguar', phonics: 'jag · uar', soundCue: '/dʒ/', sentence: 'Jumping jaguars juggle juicy jelly jars.', playTip: 'Pretend to juggle three bouncy balls!', artwork: 'jaguar', accentIndex: 3 },
  { letter: 'K', ageGroup: 'ages_5_7', headlineWord: 'Koala', phonics: 'ko · a · la', soundCue: '/k/', sentence: 'Kind koalas keep knitting kingly kimonos.', playTip: 'Click imaginary knitting needles: click-clack!', artwork: 'koala', accentIndex: 1 },
  { letter: 'L', ageGroup: 'ages_5_7', headlineWord: 'Llama', phonics: 'lla · ma', soundCue: '/l/', sentence: 'Lucky llamas lick lovely lemon lollipops.', playTip: 'Make a funny sour face after a lemon lick!', artwork: 'llama', accentIndex: 3 },
  { letter: 'M', ageGroup: 'ages_5_7', headlineWord: 'Monkey', phonics: 'mon · key', soundCue: '/m/', sentence: 'Musical monkeys make marvelous mango muffins.', playTip: 'Stir a pretend bowl of yummy muffin batter!', artwork: 'monkey', accentIndex: 4 },
  { letter: 'N', ageGroup: 'ages_5_7', headlineWord: 'Narwhal', phonics: 'nar · whal', soundCue: '/n/', sentence: 'Neighborly narwhals nibble nutty noodle nachos.', playTip: 'Pretend a sparkly unicorn horn sits on your forehead!', artwork: 'narwhal', accentIndex: 2 },
  { letter: 'O', ageGroup: 'ages_5_7', headlineWord: 'Octopus', phonics: 'oc · to · pus', soundCue: '/ɑː/', sentence: 'Odd octopuses organize ornate orange ornaments.', playTip: 'Wave all your fingers like eight wiggly arms!', artwork: 'octopus', accentIndex: 0 },
  { letter: 'P', ageGroup: 'ages_5_7', headlineWord: 'Penguin', phonics: 'pen · guin', soundCue: '/p/', sentence: 'Playful penguins pack purple picnic pillows.', playTip: 'Waddle side to side like a chilly penguin!', artwork: 'penguin', accentIndex: 4 },
  { letter: 'Q', ageGroup: 'ages_5_7', headlineWord: 'Quokka', phonics: 'quok · ka', soundCue: '/kw/', sentence: 'Quick quokkas quiz quirky quiet quails.', playTip: 'Put on your smartest smiling quokka grin!', artwork: 'quokka', accentIndex: 3 },
  { letter: 'R', ageGroup: 'ages_5_7', headlineWord: 'Robot', phonics: 'ro · bot', soundCue: '/r/', sentence: 'Really reliable robots ride rosy rockets.', playTip: 'Move your elbows like a friendly dancing robot!', artwork: 'robot', accentIndex: 2 },
  { letter: 'S', ageGroup: 'ages_5_7', headlineWord: 'Seal', phonics: 's · ea · l', soundCue: '/s/', sentence: 'Smiling seals sing silly seaside songs.', playTip: 'Clap your hands together softly like a happy seal!', artwork: 'seal', accentIndex: 2 },
  { letter: 'T', ageGroup: 'ages_5_7', headlineWord: 'Turtle', phonics: 'tur · tle', soundCue: '/t/', sentence: 'Talented turtles trade tiny turquoise trumpets.', playTip: 'Toot-toot on a pretend tiny trumpet!', artwork: 'turtle', accentIndex: 1 },
  { letter: 'U', ageGroup: 'ages_5_7', headlineWord: 'Unicorn', phonics: 'u · ni · corn', soundCue: '/juː/', sentence: 'Unusual unicorns unpack useful ukulele utensils.', playTip: 'Strum a cheerful pretend ukulele: plink-plonk!', artwork: 'unicorn', accentIndex: 4 },
  { letter: 'V', ageGroup: 'ages_5_7', headlineWord: 'Violin', phonics: 'vi · o · lin', soundCue: '/v/', sentence: 'Vibrant violets value velvety violin vibrations.', playTip: 'Play an air violin with big expressive sweeps!', artwork: 'violin', accentIndex: 4 },
  { letter: 'W', ageGroup: 'ages_5_7', headlineWord: 'Wombat', phonics: 'wom · bat', soundCue: '/w/', sentence: 'Wobbly wombats wash warm wooden wagons.', playTip: 'Scrub a pretend shiny wagon back and forth!', artwork: 'wombat', accentIndex: 1 },
  { letter: 'X', ageGroup: 'ages_5_7', headlineWord: 'Xylophone', phonics: 'xy · lo · phone', soundCue: '/z/', sentence: 'Xylophonists xerox xylophone x-rays xenially.', playTip: 'Tap fast notes up and down an invisible xylophone!', artwork: 'xylophone', accentIndex: 4 },
  { letter: 'Y', ageGroup: 'ages_5_7', headlineWord: 'Yo-yo', phonics: 'yo · yo', soundCue: '/j/', sentence: 'Young yawners yank yellow yarn yo-yos.', playTip: 'Flick your hand down and up with a pretend yo-yo!', artwork: 'yoyo', accentIndex: 3 },
  { letter: 'Z', ageGroup: 'ages_5_7', headlineWord: 'Zeppelin', phonics: 'zep · pe · lin', soundCue: '/z/', sentence: 'Zooming zeppelins zigzag zealously zoneward.', playTip: 'Trace a big Z through the air with your finger!', artwork: 'zeppelin', accentIndex: 2 },
];

const AGES_8_10: RawAzEntry[] = [
  { letter: 'A', ageGroup: 'ages_8_10', headlineWord: 'Astronaut', phonics: 'as · tro · naut', soundCue: '/æ/', sentence: 'Adventurous astronauts always assemble astonishing aerospace artifacts.', playTip: 'Say it fast twice without mixing up the A sounds!', artwork: 'astronaut', accentIndex: 4 },
  { letter: 'B', ageGroup: 'ages_8_10', headlineWord: 'Balloon', phonics: 'bal · loon', soundCue: '/b/', sentence: 'Brilliant bakers boldly balance blueberry birthday balloons.', playTip: 'Try whispering it cleanly like a secret mission!', artwork: 'balloon', accentIndex: 0 },
  { letter: 'C', ageGroup: 'ages_8_10', headlineWord: 'Compass', phonics: 'com · pass', soundCue: '/k/', sentence: 'Curious captains carefully chart colossal crystal caverns.', playTip: 'Tap a steady drumbeat while reading every C word!', artwork: 'compass', accentIndex: 3 },
  { letter: 'D', ageGroup: 'ages_8_10', headlineWord: 'Dragon', phonics: 'dra · gon', soundCue: '/d/', sentence: 'Determined dragons discover dazzling diamond desert dunes.', playTip: 'Read it dramatically like a fantasy movie trailer!', artwork: 'dragon', accentIndex: 2 },
  { letter: 'E', ageGroup: 'ages_8_10', headlineWord: 'Explorer', phonics: 'ex · plo · rer', soundCue: '/ɛ/', sentence: 'Extraordinary explorers eagerly examine echoing emerald ecosystems.', playTip: 'Notice how each E word stretches your vocabulary!', artwork: 'explorer', accentIndex: 1 },
  { letter: 'F', ageGroup: 'ages_8_10', headlineWord: 'Falcon', phonics: 'fal · con', soundCue: '/f/', sentence: 'Fearless falcons faithfully follow floating forest feathers.', playTip: 'Say it fast three times without tripping on F!', artwork: 'falcon', accentIndex: 2 },
  { letter: 'G', ageGroup: 'ages_8_10', headlineWord: 'Galaxy', phonics: 'gal · ax · y', soundCue: '/ɡ/', sentence: 'Galactic geologists gather gleaming golden granite gems.', playTip: 'Count all 7 G words while reading aloud!', artwork: 'galaxy', accentIndex: 4 },
  { letter: 'H', ageGroup: 'ages_8_10', headlineWord: 'Harbor', phonics: 'har · bor', soundCue: '/h/', sentence: 'Heroic historians happily harvest heritage honeycombs homeward.', playTip: 'Notice the gentle breathy H sound on all 7 words!', artwork: 'harbor', accentIndex: 3 },
  { letter: 'I', ageGroup: 'ages_8_10', headlineWord: 'Island', phonics: 'is · land', soundCue: '/ɪ/', sentence: 'Intelligent illustrators imagine illuminating interactive icebergs.', playTip: 'Read each syllable slowly, then speed up!', artwork: 'island', accentIndex: 2 },
  { letter: 'J', ageGroup: 'ages_8_10', headlineWord: 'Journalist', phonics: 'jour · na · list', soundCue: '/dʒ/', sentence: 'Jovial journalists jovially juggle jazzy jungle journals.', playTip: 'Deliver it like an excited TV news anchor!', artwork: 'journalist', accentIndex: 4 },
  { letter: 'K', ageGroup: 'ages_8_10', headlineWord: 'Kayak', phonics: 'ka · yak', soundCue: '/k/', sentence: 'Knowledgeable kayakers keenly keep kind kitchen kittens.', playTip: 'Notice that silent K in "knowledgeable" and crisp K in "kittens"!', artwork: 'kayak', accentIndex: 1 },
  { letter: 'L', ageGroup: 'ages_8_10', headlineWord: 'Lantern', phonics: 'lan · tern', soundCue: '/l/', sentence: 'Lively librarians loudly launch luminous lavender lanterns.', playTip: 'Imagine glowing purple lanterns floating across the lake!', artwork: 'lantern', accentIndex: 3 },
  { letter: 'M', ageGroup: 'ages_8_10', headlineWord: 'Meteor', phonics: 'me · te · or', soundCue: '/m/', sentence: 'Magnificent musicians master mysterious midnight melodies.', playTip: 'Say it in a dramatic whispered mystery voice!', artwork: 'meteor', accentIndex: 4 },
  { letter: 'N', ageGroup: 'ages_8_10', headlineWord: 'Nebula', phonics: 'neb · u · la', soundCue: '/n/', sentence: 'Nimble navigators notice numerous northern nebula notes.', playTip: 'Take a deep breath and read all 7 words smoothly!', artwork: 'nebula', accentIndex: 2 },
  { letter: 'O', ageGroup: 'ages_8_10', headlineWord: 'Observatory', phonics: 'ob · ser · va · to · ry', soundCue: '/ɑː/', sentence: 'Optimistic observers openly observe orbiting orange orbs.', playTip: 'Count every round O word as you read aloud!', artwork: 'observatory', accentIndex: 4 },
  { letter: 'P', ageGroup: 'ages_8_10', headlineWord: 'Pirate', phonics: 'pi · rate', soundCue: '/p/', sentence: 'Patient photographers politely picture peaceful pastel pelicans.', playTip: 'Feel the crisp P pops on your lips seven times!', artwork: 'pirate', accentIndex: 0 },
  { letter: 'Q', ageGroup: 'ages_8_10', headlineWord: 'Quest', phonics: 'qu · est', soundCue: '/kw/', sentence: 'Quickly questioning quartets quietly quench quirky quests.', playTip: 'Try reading this classic Q tongue-twister twice!', artwork: 'quest', accentIndex: 3 },
  { letter: 'R', ageGroup: 'ages_8_10', headlineWord: 'Rocket', phonics: 'rock · et', soundCue: '/r/', sentence: 'Remarkable researchers routinely repair resilient rescue rockets.', playTip: 'Read it like a mission-control countdown announcer!', artwork: 'rocket', accentIndex: 0 },
  { letter: 'S', ageGroup: 'ages_8_10', headlineWord: 'Satellite', phonics: 'sat · el · lite', soundCue: '/s/', sentence: 'Scientists silently study shimmering silver Saturn satellites.', playTip: 'Don’t let the S sounds hiss too fast — stay crisp!', artwork: 'satellite', accentIndex: 2 },
  { letter: 'T', ageGroup: 'ages_8_10', headlineWord: 'Telescope', phonics: 'tel · e · scope', soundCue: '/t/', sentence: 'Thoughtful travelers thoroughly test towering timber telescopes.', playTip: 'Clap once for every crisp T sound you hear!', artwork: 'telescope', accentIndex: 1 },
  { letter: 'U', ageGroup: 'ages_8_10', headlineWord: 'Universe', phonics: 'u · ni · verse', soundCue: '/juː/', sentence: 'Unstoppable umpires ultimately uncover unusual underground urns.', playTip: 'Try guessing the meaning of "ultimately" from the sentence!', artwork: 'universe', accentIndex: 4 },
  { letter: 'V', ageGroup: 'ages_8_10', headlineWord: 'Volcano', phonics: 'vol · ca · no', soundCue: '/v/', sentence: 'Valiant veterinarians vividly visit vast verdant valleys.', playTip: 'Buzz your lower lip lightly for each bold V!', artwork: 'volcano', accentIndex: 0 },
  { letter: 'W', ageGroup: 'ages_8_10', headlineWord: 'Waterfall', phonics: 'wa · ter · fall', soundCue: '/w/', sentence: 'Wandering wizards warmly welcome wonderful winter waterfalls.', playTip: 'Paint a picture in your mind of this magical scene!', artwork: 'waterfall', accentIndex: 2 },
  { letter: 'X', ageGroup: 'ages_8_10', headlineWord: 'Xenon', phonics: 'ze · non', soundCue: '/z/', sentence: 'Xanthic xenon x-rays xenially xerox xylophones.', playTip: 'Bonus challenge: Look up what "xanthic" means (golden yellow)!', artwork: 'xenon', accentIndex: 4 },
  { letter: 'Y', ageGroup: 'ages_8_10', headlineWord: 'Yacht', phonics: 'y · ach · t', soundCue: '/j/', sentence: 'Youthful yachtsmen yearly yell yonder yielding yarns.', playTip: 'Notice how every Y word sounds bouncy and bright!', artwork: 'yacht', accentIndex: 3 },
  { letter: 'Z', ageGroup: 'ages_8_10', headlineWord: 'Zodiac', phonics: 'zo · di · ac', soundCue: '/z/', sentence: 'Zealous zoologists zigzag zeroing zeppelin zones.', playTip: 'Finish strong by reading Z at superhero speed!', artwork: 'zodiac', accentIndex: 1 },
];

export const ALL_AZ_ENTRIES: AzEntry[] = [...AGES_3_4, ...AGES_5_7, ...AGES_8_10].map((entry) => ({
  ...entry,
  words: getWordCards(entry.ageGroup, entry.letter),
}));

export function getAzByAge(ageGroup: AgeGroupId): AzEntry[] {
  return ALL_AZ_ENTRIES.filter((entry) => entry.ageGroup === ageGroup);
}

export function getAzEntry(ageGroup: AgeGroupId, letter: string): AzEntry | undefined {
  return ALL_AZ_ENTRIES.find(
    (entry) => entry.ageGroup === ageGroup && entry.letter.toUpperCase() === letter.toUpperCase()
  );
}
