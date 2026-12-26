import type { AgeGroupId, AgeGroupMeta, LocalizedText, Topic, VocabItem } from '../types';

const L = (en: string, es: string, pt: string, it: string, fr: string, bn: string): LocalizedText => ({
  en,
  es,
  pt,
  it,
  fr,
  bn,
});

export const AGE_GROUPS: AgeGroupMeta[] = [
  {
    id: 'ages_3_4',
    range: '3–4',
    accentIndex: 0,
    badgeColor: '#6B1B12',
    softBg: '#FFEAE5',
    accentHex: '#C63F2C',
    lipHex: '#962D1E',
  },
  {
    id: 'ages_5_7',
    range: '5–7',
    accentIndex: 1,
    badgeColor: '#0A4733',
    softBg: '#E5F6EF',
    accentHex: '#147A58',
    lipHex: '#0E5C42',
  },
  {
    id: 'ages_8_10',
    range: '8–10',
    accentIndex: 4,
    badgeColor: '#2D1B73',
    softBg: '#F0EDFF',
    accentHex: '#5B41C7',
    lipHex: '#422C9A',
  },
];

// ===== AGES 3–4 (SPROUTS) — Simple everyday concrete words =====
const TOPICS_3_4: Topic[] = [
  {
    id: 's34_pets',
    ageGroup: 'ages_3_4',
    title: L('Baby Pets', 'Mascotas Tiernas', 'Bichinhos Fofos', 'Cuccioli', 'Petits Animaux', 'ছোট্ট পোষা প্রাণী'),
    subtitle: L('Soft sounds and cuddly friends', 'Sonidos suaves y amigos', 'Sons suaves e amigos', 'Suoni dolci e amici', 'Sons doux et amis', 'নরম ডাক আর আদুরে বন্ধু'),
    artwork: 'cat',
    accentIndex: 0,
    items: [
      { id: 's34_cat', word: 'Cat', phonics: 'c · a · t', ipa: '/kæt/', pos: 'noun', topicId: 's34_pets', ageGroup: 'ages_3_4', artwork: 'cat', example: 'The soft cat purrs gently.', exampleTwo: 'My cat naps on the mat.', fact: 'Cats twitch their ears to hear tiny whispers.', accentIndex: 0 },
      { id: 's34_dog', word: 'Dog', phonics: 'd · o · g', ipa: '/dɔːɡ/', pos: 'noun', topicId: 's34_pets', ageGroup: 'ages_3_4', artwork: 'dog', example: 'The happy dog wags fast.', exampleTwo: 'Our dog digs in the dirt.', fact: 'Dogs smile with their wagging tails!', accentIndex: 3 },
      { id: 's34_bunny', word: 'Bunny', phonics: 'bun · ny', ipa: '/ˈbʌn.i/', pos: 'noun', topicId: 's34_pets', ageGroup: 'ages_3_4', artwork: 'rabbit', example: 'A fluffy bunny hops today.', exampleTwo: 'The bunny nibbles crisp greens.', fact: 'Bunnies do happy little jumps called binkies.', accentIndex: 0 },
      { id: 's34_duck', word: 'Duck', phonics: 'd · u · ck', ipa: '/dʌk/', pos: 'noun', topicId: 's34_pets', ageGroup: 'ages_3_4', artwork: 'duck', example: 'The yellow duck says quack!', exampleTwo: 'Little ducks paddle in line.', fact: 'Ducks have waterproof feathers that stay cozy.', accentIndex: 3 },
    ],
  },
  {
    id: 's34_snacks',
    ageGroup: 'ages_3_4',
    title: L('Yummy Bites', 'Bocados Ricos', 'Lanchinhos', 'Spuntini', 'Bons Goûters', 'মজার খাবার'),
    subtitle: L('Sweet fruits and warm treats', 'Frutas dulces y bocados', 'Frutas doces e lanches', 'Frutta dolce', 'Fruits sucrés', 'মিষ্টি ফল আর নাস্তা'),
    artwork: 'apple',
    accentIndex: 3,
    items: [
      { id: 's34_apple', word: 'Apple', phonics: 'ap · ple', ipa: '/ˈæp.əl/', pos: 'noun', topicId: 's34_snacks', ageGroup: 'ages_3_4', artwork: 'apple', example: 'I crunch a sweet apple.', exampleTwo: 'One red apple sits on the plate.', fact: 'Apples float when you drop them in water!', accentIndex: 0 },
      { id: 's34_banana', word: 'Banana', phonics: 'ba · na · na', ipa: '/bəˈnæn.ə/', pos: 'noun', topicId: 's34_snacks', ageGroup: 'ages_3_4', artwork: 'banana', example: 'Peel the yellow banana slowly.', exampleTwo: 'Baby monkeys love soft bananas.', fact: 'Bananas curve upward while they grow.', accentIndex: 3 },
      { id: 's34_milk', word: 'Milk', phonics: 'm · i · lk', ipa: '/mɪlk/', pos: 'noun', topicId: 's34_snacks', ageGroup: 'ages_3_4', artwork: 'milk', example: 'I sip warm milk in bed.', exampleTwo: 'Pour cold milk into my cup.', fact: 'Warm milk feels cozy before story time.', accentIndex: 2 },
      { id: 's34_egg', word: 'Egg', phonics: 'e · gg', ipa: '/ɛɡ/', pos: 'noun', topicId: 's34_snacks', ageGroup: 'ages_3_4', artwork: 'egg', example: 'Tap the round white egg.', exampleTwo: 'The morning egg is warm.', fact: 'Baby birds hatch from snug little eggs.', accentIndex: 1 },
    ],
  },
  {
    id: 's34_colors',
    ageGroup: 'ages_3_4',
    title: L('Bright Colors', 'Colores Vivos', 'Cores Vivas', 'Colori Vivaci', 'Couleurs Gaies', 'উজ্জ্বল রং'),
    subtitle: L('Point and name joyful colors', 'Señala cada color alegre', 'Aponte cada cor alegre', 'Indica ogni colore', 'Montre les couleurs', 'চারপাশের মজার রং'),
    artwork: 'rainbow',
    accentIndex: 4,
    items: [
      { id: 's34_red', word: 'Red', phonics: 'r · e · d', ipa: '/red/', pos: 'color', topicId: 's34_colors', ageGroup: 'ages_3_4', artwork: 'heart', example: 'I see a big red heart.', exampleTwo: 'My red ball rolls quickly.', fact: 'Ladybugs wear shiny red polka-dot coats.', accentIndex: 0, swatch: '#FF6B57' },
      { id: 's34_yellow', word: 'Yellow', phonics: 'yel · low', ipa: '/ˈjel.oʊ/', pos: 'color', topicId: 's34_colors', ageGroup: 'ages_3_4', artwork: 'star', example: 'The happy sun shines yellow.', exampleTwo: 'I wear my yellow boots today.', fact: 'Sunflowers glow bright yellow like sunshine.', accentIndex: 3, swatch: '#F6B72B' },
      { id: 's34_green', word: 'Green', phonics: 'gr · ee · n', ipa: '/ɡriːn/', pos: 'color', topicId: 's34_colors', ageGroup: 'ages_3_4', artwork: 'frog', example: 'A silly green frog jumps high.', exampleTwo: 'Soft green grass tickles my feet.', fact: 'Frogs hide neatly among green leaves.', accentIndex: 1, swatch: '#2BB888' },
      { id: 's34_blue', word: 'Blue', phonics: 'bl · ue', ipa: '/bluː/', pos: 'color', topicId: 's34_colors', ageGroup: 'ages_3_4', artwork: 'whale', example: 'The big blue whale splashes.', exampleTwo: 'Bright blue skies look so calm.', fact: 'Bluebirds carry sparkling sky-blue wings.', accentIndex: 2, swatch: '#4F8DF7' },
    ],
  },
  {
    id: 's34_toys',
    ageGroup: 'ages_3_4',
    title: L('Playroom Toys', 'Juguetes', 'Brinquedos', 'Giocattoli', 'Jouets', 'খেলার জিনিস'),
    subtitle: L('Bounce, roll, and giggle', 'Rebota, rueda y ríe', 'Pule, role e ria', 'Salta e gioca', 'Joue et ris', 'লাফাও আর হাসো'),
    artwork: 'ball',
    accentIndex: 2,
    items: [
      { id: 's34_ball', word: 'Ball', phonics: 'b · a · ll', ipa: '/bɔːl/', pos: 'noun', topicId: 's34_toys', ageGroup: 'ages_3_4', artwork: 'ball', example: 'Roll the bouncy ball to me.', exampleTwo: 'My ball hides under the chair.', fact: 'A round ball can roll in every direction.', accentIndex: 2 },
      { id: 's34_kite', word: 'Kite', phonics: 'k · i · te', ipa: '/kaɪt/', pos: 'noun', topicId: 's34_toys', ageGroup: 'ages_3_4', artwork: 'kite', example: 'My kite dances in the wind.', exampleTwo: 'Look up at the striped kite!', fact: 'Wind lifts a kite like an invisible hand.', accentIndex: 0 },
      { id: 's34_drum', word: 'Drum', phonics: 'd · r · um', ipa: '/drʌm/', pos: 'noun', topicId: 's34_toys', ageGroup: 'ages_3_4', artwork: 'drum', example: 'Tap the boom-boom drum softly.', exampleTwo: 'We march to the silly drum.', fact: 'Drums are one of the oldest musical toys.', accentIndex: 4 },
      { id: 's34_car', word: 'Car', phonics: 'c · ar', ipa: '/kɑːr/', pos: 'noun', topicId: 's34_toys', ageGroup: 'ages_3_4', artwork: 'car', example: 'The tiny car goes zoom-zoom!', exampleTwo: 'Park your toy car right here.', fact: 'Toy cars spin smoothly on four little wheels.', accentIndex: 0 },
    ],
  },
  {
    id: 's34_sky',
    ageGroup: 'ages_3_4',
    title: L('Happy Sky', 'Cielo Alegre', 'Céu Feliz', 'Cielo Felice', 'Ciel Joyeux', 'খুশি আকাশ'),
    subtitle: L('Up high above the trees', 'Muy alto sobre los árboles', 'Bem alto acima das árvores', 'In alto sopra gli alberi', 'Tout en haut du ciel', 'গাছের ওপরে আকাশে'),
    artwork: 'sun',
    accentIndex: 3,
    items: [
      { id: 's34_sun', word: 'Sun', phonics: 's · u · n', ipa: '/sʌn/', pos: 'noun', topicId: 's34_sky', ageGroup: 'ages_3_4', artwork: 'sun', example: 'The warm sun wakes us up.', exampleTwo: 'Draw a smiling round sun.', fact: 'The sun keeps our mornings bright and warm.', accentIndex: 3 },
      { id: 's34_moon', word: 'Moon', phonics: 'm · oo · n', ipa: '/muːn/', pos: 'noun', topicId: 's34_sky', ageGroup: 'ages_3_4', artwork: 'moon', example: 'Goodnight, sleepy silver moon!', exampleTwo: 'The moon looks like a banana.', fact: 'Sometimes the moon peeks out in the daytime.', accentIndex: 4 },
      { id: 's34_cloud', word: 'Cloud', phonics: 'cl · ou · d', ipa: '/klaʊd/', pos: 'noun', topicId: 's34_sky', ageGroup: 'ages_3_4', artwork: 'cloud', example: 'A puffy cloud floats by slowly.', exampleTwo: 'That cloud looks like a bear.', fact: 'Clouds are fluffy blankets of tiny water drops.', accentIndex: 2 },
      { id: 's34_rain', word: 'Rain', phonics: 'r · ai · n', ipa: '/reɪn/', pos: 'noun', topicId: 's34_sky', ageGroup: 'ages_3_4', artwork: 'rain', example: 'Pitter-patter goes the soft rain.', exampleTwo: 'Flowers love drinking cool rain.', fact: 'Rain makes splashy puddles for jumping boots.', accentIndex: 2 },
    ],
  },
  {
    id: 's34_cozy',
    ageGroup: 'ages_3_4',
    title: L('Cozy Home', 'Casa Feliz', 'Casa Quentinha', 'Casa Dolce', 'Maison Douce', 'মিষ্টি বাড়ি'),
    subtitle: L('Things we hug and use daily', 'Cosas cálidas de cada día', 'Coisas queridas do dia a dia', 'Cose care di casa', 'Objets doux de la maison', 'ঘরের চেনা জিনিস'),
    artwork: 'house',
    accentIndex: 1,
    items: [
      { id: 's34_bed', word: 'Bed', phonics: 'b · e · d', ipa: '/bed/', pos: 'noun', topicId: 's34_cozy', ageGroup: 'ages_3_4', artwork: 'bed', example: 'I hop into my cozy bed.', exampleTwo: 'Tuck teddy inside the bed.', fact: 'Good sleep helps little bodies grow taller.', accentIndex: 1 },
      { id: 's34_hat', word: 'Hat', phonics: 'h · a · t', ipa: '/hæt/', pos: 'noun', topicId: 's34_cozy', ageGroup: 'ages_3_4', artwork: 'hat', example: 'My silly hat has a pom-pom.', exampleTwo: 'Wear a wide hat in the sun.', fact: 'Hats keep heads warm in chilly snow.', accentIndex: 0 },
      { id: 's34_cup', word: 'Cup', phonics: 'c · u · p', ipa: '/kʌp/', pos: 'noun', topicId: 's34_cozy', ageGroup: 'ages_3_4', artwork: 'cup', example: 'Hold your blue cup with two hands.', exampleTwo: 'My cup keeps water cool.', fact: 'A handle helps little fingers hold steady.', accentIndex: 2 },
      { id: 's34_hug', word: 'Hug', phonics: 'h · u · g', ipa: '/hʌɡ/', pos: 'noun', topicId: 's34_cozy', ageGroup: 'ages_3_4', artwork: 'smile', example: 'A big warm hug feels wonderful.', exampleTwo: 'Give teddy a cozy bedtime hug.', fact: 'Hugs make happy smiles pop right out!', accentIndex: 3 },
    ],
  },
];

// ===== AGES 5–7 (BUILDERS) — ZERO repeated words from 3–4 or 8–10 =====
const TOPICS_5_7: Topic[] = [
  {
    id: 'b57_classroom',
    ageGroup: 'ages_5_7',
    title: L('School Kit', 'Escuela', 'Escola', 'Scuola', 'École', 'স্কুলের ব্যাগ'),
    subtitle: L('Ready to read, draw, and count', 'Listo para leer y dibujar', 'Pronto para ler e desenhar', 'Pronto a leggere e creare', 'Prêt à lire et dessiner', 'পড়া ও আঁকার জিনিস'),
    artwork: 'pencil',
    accentIndex: 1,
    items: [
      { id: 'b57_pencil', word: 'Pencil', phonics: 'pen · cil', ipa: '/ˈpen.səl/', pos: 'noun', topicId: 'b57_classroom', ageGroup: 'ages_5_7', artwork: 'pencil', example: 'Maya sketches a funny frog with her pencil.', exampleTwo: 'Sharpen the yellow pencil before writing.', fact: 'One wooden pencil can draw a line miles long!', accentIndex: 3, gapBefore: 'Maya sketches a frog with her ', gapAfter: '.' },
      { id: 'b57_clock', word: 'Clock', phonics: 'cl · o · ck', ipa: '/klɒk/', pos: 'noun', topicId: 'b57_classroom', ageGroup: 'ages_5_7', artwork: 'clock', example: 'The classroom clock chimes at story hour.', exampleTwo: 'Two spinning hands help the clock tell time.', fact: 'Big clocks in towers can be heard across towns.', accentIndex: 2, gapBefore: 'The classroom ', gapAfter: ' chimes at story hour.' },
      { id: 'b57_notebook', word: 'Notebook', phonics: 'note · book', ipa: '/ˈnoʊt.bʊk/', pos: 'noun', topicId: 'b57_classroom', ageGroup: 'ages_5_7', artwork: 'notebook', example: 'Leo writes new jokes inside his notebook.', exampleTwo: 'Pack your green notebook in your backpack.', fact: 'Inventors fill notebooks with wild doodle ideas.', accentIndex: 1, gapBefore: 'Leo writes jokes inside his ', gapAfter: '.' },
      { id: 'b57_crayon', word: 'Crayon', phonics: 'cray · on', ipa: '/ˈkreɪ.ɒn/', pos: 'noun', topicId: 'b57_classroom', ageGroup: 'ages_5_7', artwork: 'crayon', example: 'Pass the orange crayon to paint a tiger.', exampleTwo: 'Every crayon adds color to the blank page.', fact: 'Crayons are molded from soft, colorful wax.', accentIndex: 0, gapBefore: 'Pass the orange ', gapAfter: ' to paint a tiger.' },
    ],
  },
  {
    id: 'b57_feelings',
    ageGroup: 'ages_5_7',
    title: L('Kind Feelings', 'Sentimientos', 'Sentimentos', 'Emozioni', 'Émotions', 'সুন্দর অনুভূতি'),
    subtitle: L('Talk about hearts and friendships', 'Habla de tu corazón y amigos', 'Fale sobre coração e amizade', 'Parla del cuore e amici', 'Parle de tes émotions', 'মন ও বন্ধুত্বের শব্দ'),
    artwork: 'smile',
    accentIndex: 3,
    items: [
      { id: 'b57_cheerful', word: 'Cheerful', phonics: 'cheer · ful', ipa: '/ˈtʃɪr.fəl/', pos: 'adjective', topicId: 'b57_feelings', ageGroup: 'ages_5_7', artwork: 'smile', example: 'A cheerful greeting brightens rainy mornings.', exampleTwo: 'She sang a cheerful tune while skipping.', fact: 'Hearing laughter often sparks cheerful moods.', accentIndex: 3, gapBefore: 'A ', gapAfter: ' greeting brightens rainy mornings.' },
      { id: 'b57_gentle', word: 'Gentle', phonics: 'gen · tle', ipa: '/ˈdʒen.təl/', pos: 'adjective', topicId: 'b57_feelings', ageGroup: 'ages_5_7', artwork: 'butterfly', example: 'Use gentle fingers when holding a butterfly.', exampleTwo: 'A gentle breeze swayed the tall tulips.', fact: 'Gentle words help shy friends feel welcome.', accentIndex: 1, gapBefore: 'Use ', gapAfter: ' fingers when holding a butterfly.' },
      { id: 'b57_brave', word: 'Brave', phonics: 'br · ave', ipa: '/breɪv/', pos: 'adjective', topicId: 'b57_feelings', ageGroup: 'ages_5_7', artwork: 'lion', example: 'Trying a tricky word makes you brave.', exampleTwo: 'The brave puppy walked across the bridge.', fact: 'Being brave means trying even when nervous.', accentIndex: 0, gapBefore: 'Trying a tricky word makes you ', gapAfter: '.' },
      { id: 'b57_polite', word: 'Polite', phonics: 'po · lite', ipa: '/pəˈlaɪt/', pos: 'adjective', topicId: 'b57_feelings', ageGroup: 'ages_5_7', artwork: 'heart', example: 'Saying please and thank you is polite.', exampleTwo: 'Polite helpers take turns on the slide.', fact: 'Polite words open smiles everywhere you go.', accentIndex: 4, gapBefore: 'Saying please and thank you is ', gapAfter: '.' },
    ],
  },
  {
    id: 'b57_kitchen',
    ageGroup: 'ages_5_7',
    title: L('Bakery & Picnic', 'Panadería', 'Padaria', 'Panificio', 'Boulangerie', 'বেকারি ও পিকনিক'),
    subtitle: L('Crunchy snacks and yummy smells', 'Olores ricos y meriendas', 'Cheirinho bom e lanches', 'Profumi buoni e picnic', 'Odeurs gourmandes', 'মজার নাস্তা ও পিকনিক'),
    artwork: 'cookie',
    accentIndex: 0,
    items: [
      { id: 'b57_cookie', word: 'Cookie', phonics: 'cook · ie', ipa: '/ˈkʊk.i/', pos: 'noun', topicId: 'b57_kitchen', ageGroup: 'ages_5_7', artwork: 'cookie', example: 'The warm cookie smelled like sweet cinnamon.', exampleTwo: 'We broke one big cookie in half to share.', fact: 'Chocolate chip cookies were invented by happy accident!', accentIndex: 3, gapBefore: 'We broke one warm ', gapAfter: ' in half to share.' },
      { id: 'b57_bread', word: 'Bread', phonics: 'br · ea · d', ipa: '/bred/', pos: 'noun', topicId: 'b57_kitchen', ageGroup: 'ages_5_7', artwork: 'bread', example: 'Bakers slice golden bread for morning toast.', exampleTwo: 'Fresh bread puffs up like a warm pillow.', fact: 'Families all over Earth bake different kinds of bread.', accentIndex: 3, gapBefore: 'Bakers slice golden ', gapAfter: ' for morning toast.' },
      { id: 'b57_lemon', word: 'Lemon', phonics: 'lem · on', ipa: '/ˈlem.ən/', pos: 'noun', topicId: 'b57_kitchen', ageGroup: 'ages_5_7', artwork: 'lemon', example: 'Squeeze a sour lemon to make cool lemonade.', exampleTwo: 'One tiny lemon drop made him giggle.', fact: 'Lemons float in water while limes often sink!', accentIndex: 3, gapBefore: 'Squeeze a sour ', gapAfter: ' to make lemonade.' },
      { id: 'b57_spoon', word: 'Spoon', phonics: 'sp · oo · n', ipa: '/spuːn/', pos: 'noun', topicId: 'b57_kitchen', ageGroup: 'ages_5_7', artwork: 'spoon', example: 'Stir the berry yogurt with a shiny spoon.', exampleTwo: 'Do not balance a spoon on your nose!', fact: 'Some ancient spoons were carved from smooth seashells.', accentIndex: 2, gapBefore: 'Stir the yogurt with a shiny ', gapAfter: '.' },
    ],
  },
  {
    id: 'b57_pond',
    ageGroup: 'ages_5_7',
    title: L('Pond & Meadow', 'Estanque', 'Lago e Campo', 'Stagno e Prato', 'Étang et Pré', 'পুকুর ও মাঠ'),
    subtitle: L('Shells, wings, and splashing pals', 'Conchas, alas y amigos', 'Conchas e asas leves', 'Conchiglie e ali', 'Coquilles et ailes', 'ঝিনুক, ডানা আর বন্ধু'),
    artwork: 'turtle',
    accentIndex: 1,
    items: [
      { id: 'b57_turtle', word: 'Turtle', phonics: 'tur · tle', ipa: '/ˈtɜːr.təl/', pos: 'noun', topicId: 'b57_pond', ageGroup: 'ages_5_7', artwork: 'turtle', example: 'The sleepy turtle warmed up on a smooth rock.', exampleTwo: 'A turtle carries its sturdy shell everywhere.', fact: 'Some turtles can stay underwater for a long nap.', accentIndex: 1, gapBefore: 'The sleepy ', gapAfter: ' warmed up on a rock.' },
      { id: 'b57_shell', word: 'Shell', phonics: 'sh · e · ll', ipa: '/ʃel/', pos: 'noun', topicId: 'b57_pond', ageGroup: 'ages_5_7', artwork: 'shell', example: 'We discovered a swirled shell beside the stream.', exampleTwo: 'Listen closely to hear ocean echoes in a shell.', fact: 'Empty shells become cozy homes for hermit crabs.', accentIndex: 0, gapBefore: 'We found a swirled ', gapAfter: ' by the stream.' },
      { id: 'b57_robin', word: 'Robin', phonics: 'rob · in', ipa: '/ˈrɒb.ɪn/', pos: 'noun', topicId: 'b57_pond', ageGroup: 'ages_5_7', artwork: 'robin', example: 'A cheerful robin hops across the damp lawn.', exampleTwo: 'The robin built a cup-shaped twig nest.', fact: 'Robins sing bright early-morning melodies.', accentIndex: 2, gapBefore: 'A cheerful ', gapAfter: ' hops across the lawn.' },
      { id: 'b57_clover', word: 'Clover', phonics: 'clo · ver', ipa: '/ˈkloʊ.vər/', pos: 'noun', topicId: 'b57_pond', ageGroup: 'ages_5_7', artwork: 'leaf', example: 'Spot a rare four-leaf clover in the meadow.', exampleTwo: 'Busy bees love sweet purple clover flowers.', fact: 'Most clover leaves grow neatly in groups of three.', accentIndex: 1, gapBefore: 'Spot a lucky ', gapAfter: ' in the meadow.' },
    ],
  },
  {
    id: 'b57_wheels',
    ageGroup: 'ages_5_7',
    title: L('Trips & Rides', 'Paseos', 'Passeios', 'Gite e Viaggi', 'Balades', 'ভ্রমণ ও গাড়ি'),
    subtitle: L('Zoom across hills, rails, and rivers', 'Viaja por colinas y ríos', 'Viaje por rios e trilhos', 'Viaggia per monti e fiumi', 'Voyage sur l’eau et rails', 'পাহাড়, রেল আর নদীর পথ'),
    artwork: 'train',
    accentIndex: 2,
    items: [
      { id: 'b57_train', word: 'Train', phonics: 'tr · ai · n', ipa: '/treɪn/', pos: 'noun', topicId: 'b57_wheels', ageGroup: 'ages_5_7', artwork: 'train', example: 'The silver train glides past rolling hills.', exampleTwo: 'Count the bright windows on the long train.', fact: 'Fast bullet trains zoom quicker than racecars!', accentIndex: 2, gapBefore: 'The silver ', gapAfter: ' glides past rolling hills.' },
      { id: 'b57_bicycle', word: 'Bicycle', phonics: 'bi · cy · cle', ipa: '/ˈbaɪ.sɪ.kəl/', pos: 'noun', topicId: 'b57_wheels', ageGroup: 'ages_5_7', artwork: 'bicycle', example: 'Ring the brass bell on your red bicycle.', exampleTwo: 'Wear a snug helmet on every bicycle ride.', fact: 'The word bicycle means having two spinning wheels.', accentIndex: 0, gapBefore: 'Ring the bell on your ', gapAfter: '.' },
      { id: 'b57_paddle', word: 'Paddle', phonics: 'pad · dle', ipa: '/ˈpæd.əl/', pos: 'noun', topicId: 'b57_wheels', ageGroup: 'ages_5_7', artwork: 'paddle', example: 'Dip the wooden paddle quietly in the lake.', exampleTwo: 'Two paddles help friends steer straight ahead.', fact: 'Ducks use webbed feet just like built-in paddles!', accentIndex: 2, gapBefore: 'Dip the wooden ', gapAfter: ' quietly in the lake.' },
      { id: 'b57_bridge', word: 'Bridge', phonics: 'br · id · ge', ipa: '/brɪdʒ/', pos: 'noun', topicId: 'b57_wheels', ageGroup: 'ages_5_7', artwork: 'bridge', example: 'We waved from the tall stone bridge.', exampleTwo: 'The rainbow arched like a painted bridge.', fact: 'Some tiny garden bridges are shaped like moons.', accentIndex: 4, gapBefore: 'We waved from the stone ', gapAfter: '.' },
    ],
  },
  {
    id: 'b57_music',
    ageGroup: 'ages_5_7',
    title: L('Rhythm & Fun', 'Música y Arte', 'Música e Arte', 'Musica e Arte', 'Musique et Art', 'সুর ও মজার শিল্প'),
    subtitle: L('Clap beats and make silly songs', 'Aplaude ritmos y canta', 'Bata palmas e cante', 'Batti le mani e canta', 'Tape le rythme et chante', 'তাল দাও আর গান গাও'),
    artwork: 'music',
    accentIndex: 4,
    items: [
      { id: 'b57_flute', word: 'Flute', phonics: 'fl · u · te', ipa: '/fluːt/', pos: 'noun', topicId: 'b57_music', ageGroup: 'ages_5_7', artwork: 'flute', example: 'The silver flute plays airy bird-like notes.', exampleTwo: 'You blow gently across a flute to make music.', fact: 'Wooden flutes have been played for thousands of years.', accentIndex: 4, gapBefore: 'The silver ', gapAfter: ' plays airy notes.' },
      { id: 'b57_puppet', word: 'Puppet', phonics: 'pup · pet', ipa: '/ˈpʌp.ɪt/', pos: 'noun', topicId: 'b57_music', ageGroup: 'ages_5_7', artwork: 'puppet', example: 'My sock puppet loves telling goofy jokes.', exampleTwo: 'Put on a living-room puppet show tonight!', fact: 'You can turn any clean mitten into a talking puppet.', accentIndex: 0, gapBefore: 'My sock ', gapAfter: ' loves telling jokes.' },
      { id: 'b57_ribbon', word: 'Ribbon', phonics: 'rib · bon', ipa: '/ˈrɪb.ən/', pos: 'noun', topicId: 'b57_music', ageGroup: 'ages_5_7', artwork: 'ribbon', example: 'Wave the silky ribbon in looping circles.', exampleTwo: 'Tie a bright ribbon around the gift box.', fact: 'Dancers paint giant swirls in the air with ribbons.', accentIndex: 0, gapBefore: 'Wave the silky ', gapAfter: ' in circles.' },
      { id: 'b57_giggle', word: 'Giggle', phonics: 'gig · gle', ipa: '/ˈɡɪɡ.əl/', pos: 'verb', topicId: 'b57_music', ageGroup: 'ages_5_7', artwork: 'smile', example: 'Funny tickles always make my brother giggle.', exampleTwo: 'A tiny giggle spread across the whole circle.', fact: 'Laughing uses lots of joyful muscles in your face!', accentIndex: 3, gapBefore: 'Funny jokes always make us ', gapAfter: '.' },
    ],
  },
];

// ===== AGES 8–10 (VOYAGERS) — ZERO repeated words from 3–4 or 5–7 =====
const TOPICS_8_10: Topic[] = [
  {
    id: 'v810_cosmos',
    ageGroup: 'ages_8_10',
    title: L('Deep Cosmos', 'Cosmos', 'Cosmos', 'Cosmo', 'Cosmos', 'গভীর মহাকাশ'),
    subtitle: L('Stars, telescopes, and cosmic wonders', 'Estrellas y telescopios', 'Estrelas e telescópios', 'Stelle e telescopi', 'Étoiles et télescopes', 'নক্ষত্র ও দূরবীন'),
    artwork: 'telescope',
    accentIndex: 4,
    items: [
      { id: 'v810_telescope', word: 'Telescope', phonics: 'tel · e · scope', ipa: '/ˈtel.ɪ.skoʊp/', pos: 'noun', topicId: 'v810_cosmos', ageGroup: 'ages_8_10', artwork: 'telescope', example: 'Through the telescope, crater shadows looked crisp.', exampleTwo: 'Astronomers lift giant telescopes onto dry mountaintops.', fact: 'Space telescopes see clearly without clouds getting in the way.', accentIndex: 4 },
      { id: 'v810_asteroid', word: 'Asteroid', phonics: 'as · te · roid', ipa: '/ˈæs.tə.rɔɪd/', pos: 'noun', topicId: 'v810_cosmos', ageGroup: 'ages_8_10', artwork: 'meteor', example: 'A rocky asteroid tumbled silently past Mars.', exampleTwo: 'Most asteroids orbit in a wide belt between planets.', fact: 'Some asteroids are shaped like giant lumpy potatoes!', accentIndex: 2 },
      { id: 'v810_gravity', word: 'Gravity', phonics: 'grav · i · ty', ipa: '/ˈɡræv.ɪ.ti/', pos: 'noun', topicId: 'v810_cosmos', ageGroup: 'ages_8_10', artwork: 'astronaut', example: 'Without gravity, spilled juice floats like shiny marbles.', exampleTwo: 'Earth’s gravity gently anchors oceans and jumping kids.', fact: 'On the Moon, weak gravity makes every hop six times higher!', accentIndex: 4 },
      { id: 'v810_comet', word: 'Comet', phonics: 'com · et', ipa: '/ˈkɒm.ɪt/', pos: 'noun', topicId: 'v810_cosmos', ageGroup: 'ages_8_10', artwork: 'star', example: 'The icy comet trailed a sparkling dust ribbon.', exampleTwo: 'A comet glows brighter whenever it nears the Sun.', fact: 'A comet’s tail always points away from the Sun!', accentIndex: 3 },
    ],
  },
  {
    id: 'v810_explorer',
    ageGroup: 'ages_8_10',
    title: L('Map & Compass', 'Exploración', 'Exploração', 'Esplorazione', 'Exploration', 'মানচিত্র ও অভিযান'),
    subtitle: L('Navigate deserts, peaks, and canyons', 'Navega montañas y cañones', 'Explore vales e cânions', 'Esplora valli e canyon', 'Explore monts et canyons', 'পাহাড়, মরুভূমি ও পথ'),
    artwork: 'compass',
    accentIndex: 3,
    items: [
      { id: 'v810_compass', word: 'Compass', phonics: 'com · pass', ipa: '/ˈkʌm.pəs/', pos: 'noun', topicId: 'v810_explorer', ageGroup: 'ages_8_10', artwork: 'compass', example: 'Check the brass compass whenever fog hides the trail.', exampleTwo: 'Its magnetic needle steadily points toward magnetic north.', fact: 'Migrating birds carry a natural built-in compass inside!', accentIndex: 3 },
      { id: 'v810_canyon', word: 'Canyon', phonics: 'can · yon', ipa: '/ˈkæn.jən/', pos: 'noun', topicId: 'v810_explorer', ageGroup: 'ages_8_10', artwork: 'volcano', example: 'Echoes bounced twice across the sunlit red canyon.', exampleTwo: 'Rushing rivers carved the canyon walls over millennia.', fact: 'You can see colorful stripes of ancient rock inside canyons.', accentIndex: 0 },
      { id: 'v810_glacier', word: 'Glacier', phonics: 'gla · cier', ipa: '/ˈɡleɪ.ʃər/', pos: 'noun', topicId: 'v810_explorer', ageGroup: 'ages_8_10', artwork: 'igloo', example: 'The blue glacier crept downhill only inches each day.', exampleTwo: 'Glaciers store huge reserves of frozen fresh water.', fact: 'Thick glacier ice looks glowing turquoise in bright sunlight.', accentIndex: 2 },
      { id: 'v810_lantern', word: 'Lantern', phonics: 'lan · tern', ipa: '/ˈlæn.tərn/', pos: 'noun', topicId: 'v810_explorer', ageGroup: 'ages_8_10', artwork: 'lantern', example: 'Our camping lantern painted warm circles on the tent.', exampleTwo: 'Paper lanterns floated softly during the festival.', fact: 'Fireflies glow naturally like tiny flying forest lanterns.', accentIndex: 3 },
    ],
  },
  {
    id: 'v810_science',
    ageGroup: 'ages_8_10',
    title: L('Lab & Discovery', 'Laboratorio', 'Laboratório', 'Laboratorio', 'Laboratoire', 'বিজ্ঞান ও আবিষ্কার'),
    subtitle: L('Curious words for bright thinkers', 'Palabras para mentes curiosas', 'Palavras para curiosos', 'Parole per menti curiose', 'Mots pour esprits curieux', 'কৌতূহলী মনের শব্দ'),
    artwork: 'globe',
    accentIndex: 1,
    items: [
      { id: 'v810_prism', word: 'Prism', phonics: 'pri · sm', ipa: '/ˈprɪz.əm/', pos: 'noun', topicId: 'v810_science', ageGroup: 'ages_8_10', artwork: 'diamond', example: 'A glass prism splits sunlight into rainbow stripes.', exampleTwo: 'Place a clear prism near a sunny window.', fact: 'Raindrops act like millions of tiny sky prisms!', accentIndex: 4 },
      { id: 'v810_magnet', word: 'Magnet', phonics: 'mag · net', ipa: '/ˈmæɡ.nɪt/', pos: 'noun', topicId: 'v810_science', ageGroup: 'ages_8_10', artwork: 'robot', example: 'Two north poles on a magnet push each other away.', exampleTwo: 'Planet Earth behaves like one colossal spinning magnet.', fact: 'Maglev trains actually float above tracks using magnets!', accentIndex: 2 },
      { id: 'v810_fossil', word: 'Fossil', phonics: 'fos · sil', ipa: '/ˈfɒs.əl/', pos: 'noun', topicId: 'v810_science', ageGroup: 'ages_8_10', artwork: 'shell', example: 'Inside the limestone rested a spiral fern fossil.', exampleTwo: 'Fossils act like stone postcards from long ago.', fact: 'Even ancient footprints can harden into stone fossils!', accentIndex: 3 },
      { id: 'v810_echo', word: 'Echo', phonics: 'ech · o', ipa: '/ˈek.oʊ/', pos: 'noun', topicId: 'v810_science', ageGroup: 'ages_8_10', artwork: 'volcano', example: 'Wait a second and your shout returns as an echo.', exampleTwo: 'Bats use tiny squeaky echoes to steer in the dark.', fact: 'An echo happens when sound waves bounce off smooth walls.', accentIndex: 2 },
    ],
  },
  {
    id: 'v810_ocean',
    ageGroup: 'ages_8_10',
    title: L('Ocean Deep', 'Océano Profundo', 'Oceano', 'Oceano Profondo', 'Grand Océan', 'গভীর সমুদ্র'),
    subtitle: L('Reefs, tides, and clever sea life', 'Arrecifes y vida marina', 'Recifes e vida marinha', 'Barriere e mare', 'Récifs et vie marine', 'প্রবাল, ঢেউ আর সামুদ্রিক প্রাণী'),
    artwork: 'octopus',
    accentIndex: 2,
    items: [
      { id: 'v810_coral', word: 'Coral', phonics: 'cor · al', ipa: '/ˈkɔːr.əl/', pos: 'noun', topicId: 'v810_ocean', ageGroup: 'ages_8_10', artwork: 'octopus', example: 'Colorful coral reefs shelter thousands of darting swimmers.', exampleTwo: 'Although coral looks like stone, it is a living colony.', fact: 'Coral reefs glow vividly under special blue lights.', accentIndex: 0 },
      { id: 'v810_tide', word: 'Tide', phonics: 't · i · de', ipa: '/taɪd/', pos: 'noun', topicId: 'v810_ocean', ageGroup: 'ages_8_10', artwork: 'dolphin', example: 'Low tide reveals tiny pools hiding scurrying crabs.', exampleTwo: 'Pulls from the Moon gently raise the ocean tide.', fact: 'Most beaches see two high tides and two low tides daily.', accentIndex: 2 },
      { id: 'v810_kelp', word: 'Kelp', phonics: 'k · e · lp', ipa: '/kelp/', pos: 'noun', topicId: 'v810_ocean', ageGroup: 'ages_8_10', artwork: 'leaf', example: 'Otters wrap themselves in kelp so they never drift.', exampleTwo: 'Giant kelp forests sway like underwater skyscrapers.', fact: 'Giant kelp can grow nearly two feet in one sunny day!', accentIndex: 1 },
      { id: 'v810_harbor', word: 'Harbor', phonics: 'har · bor', ipa: '/ˈhɑːr.bər/', pos: 'noun', topicId: 'v810_ocean', ageGroup: 'ages_8_10', artwork: 'harbor', example: 'Sailboats rested safely inside the calm harbor.', exampleTwo: 'Lighthouse beams guide ferries straight into the harbor.', fact: 'A harbor shields ships from gusty ocean storms.', accentIndex: 3 },
    ],
  },
  {
    id: 'v810_character',
    ageGroup: 'ages_8_10',
    title: L('Bold Virtues', 'Valores', 'Valores', 'Valori', 'Valeurs', 'সুন্দর গুণাবলি'),
    subtitle: L('Strong words for great teamwork', 'Palabras para trabajar juntos', 'Palavras para cooperar', 'Parole per collaborare', 'Mots pour coopérer', 'দলগত কাজ ও ভালো গুণ'),
    artwork: 'diamond',
    accentIndex: 0,
    items: [
      { id: 'v810_curiosity', word: 'Curiosity', phonics: 'cu · ri · os · i · ty', ipa: '/ˌkjʊr.iˈɒs.ə.ti/', pos: 'noun', topicId: 'v810_character', ageGroup: 'ages_8_10', artwork: 'telescope', example: 'Curiosity sparks every clever invention and wild question.', exampleTwo: 'Her curiosity led the team to a surprise shortcut.', fact: 'Asking "why?" is the superpower behind every scientist!', accentIndex: 4 },
      { id: 'v810_patience', word: 'Patience', phonics: 'pa · tience', ipa: '/ˈpeɪ.ʃəns/', pos: 'noun', topicId: 'v810_character', ageGroup: 'ages_8_10', artwork: 'clock', example: 'Growing giant pumpkins takes water, sun, and patience.', exampleTwo: 'He practiced the guitar riff with quiet patience.', fact: 'Even tricky puzzles unfold one patient piece at a time.', accentIndex: 1 },
      { id: 'v810_teamwork', word: 'Teamwork', phonics: 'team · work', ipa: '/ˈtiːm.wɜːrk/', pos: 'noun', topicId: 'v810_character', ageGroup: 'ages_8_10', artwork: 'balloon', example: 'Smart teamwork lifted the heavy cardboard rocket.', exampleTwo: 'Ants lift huge crumbs using amazing teamwork.', fact: 'Geese fly in a V-shape to share the breeze through teamwork!', accentIndex: 2 },
      { id: 'v810_gratitude', word: 'Gratitude', phonics: 'grat · i · tude', ipa: '/ˈɡræt.ɪ.tjuːd/', pos: 'noun', topicId: 'v810_character', ageGroup: 'ages_8_10', artwork: 'heart', example: 'A handwritten note shows sincere gratitude to helpers.', exampleTwo: 'Writing three happy moments builds daily gratitude.', fact: 'Saying thanks boosts smiles for both people involved.', accentIndex: 0 },
    ],
  },
  {
    id: 'v810_creative',
    ageGroup: 'ages_8_10',
    title: L('Story Craft', 'Arte Narrativo', 'Escrita', 'Scrittura', 'Écriture', 'গল্প লেখার কৌশল'),
    subtitle: L('Build vivid worlds with rich words', 'Crea mundos con palabras', 'Crie mundos com palavras', 'Crea mondi con le parole', 'Crée des mondes riches', 'শব্দ দিয়ে রঙিন জগৎ আঁকো'),
    artwork: 'camera',
    accentIndex: 4,
    items: [
      { id: 'v810_melody', word: 'Melody', phonics: 'mel · o · dy', ipa: '/ˈmel.ə.di/', pos: 'noun', topicId: 'v810_creative', ageGroup: 'ages_8_10', artwork: 'xylophone', example: 'Everyone hummed the catchy melody all afternoon.', exampleTwo: 'A gentle melody drifted out the library window.', fact: 'A melody is a sequence of notes easy to whistle or sing.', accentIndex: 4 },
      { id: 'v810_chapter', word: 'Chapter', phonics: 'chap · ter', ipa: '/ˈtʃæp.tər/', pos: 'noun', topicId: 'v810_creative', ageGroup: 'ages_8_10', artwork: 'book', example: 'Cliffhanger endings make us beg for the next chapter.', exampleTwo: 'She sketched a tiny map before chapter one.', fact: 'Long adventure books break big plots into exciting chapters.', accentIndex: 1 },
      { id: 'v810_portrait', word: 'Portrait', phonics: 'por · trait', ipa: '/ˈpɔːr.trɪt/', pos: 'noun', topicId: 'v810_creative', ageGroup: 'ages_8_10', artwork: 'camera', example: 'He drew a hilarious portrait of his grumpy cat.', exampleTwo: 'Camera lenses capture sharp smiling portraits.', fact: 'Artists sometimes hide secret pets inside portraits!', accentIndex: 0 },
      { id: 'v810_puzzle', word: 'Puzzle', phonics: 'puz · zle', ipa: '/ˈpʌz.əl/', pos: 'noun', topicId: 'v810_creative', ageGroup: 'ages_8_10', artwork: 'key', example: 'This riddle puzzle stumped the whole lunch table.', exampleTwo: 'Corner pieces make starting a jigsaw puzzle easier.', fact: 'Word puzzles train your brain like jumping jacks train legs.', accentIndex: 3 },
    ],
  },
];

export const ALL_TOPICS: Topic[] = [...TOPICS_3_4, ...TOPICS_5_7, ...TOPICS_8_10];
export const ALL_WORDS: VocabItem[] = ALL_TOPICS.flatMap((t) => t.items);

export function getTopicsByAge(ageGroup: AgeGroupId): Topic[] {
  return ALL_TOPICS.filter((t) => t.ageGroup === ageGroup);
}

export function getWordsByAge(ageGroup: AgeGroupId): VocabItem[] {
  return ALL_WORDS.filter((w) => w.ageGroup === ageGroup);
}

export function findTopic(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function findWord(wordId: string): VocabItem | undefined {
  return ALL_WORDS.find((w) => w.id === wordId);
}

export function getAgeGroupMeta(ageGroup: AgeGroupId): AgeGroupMeta {
  return AGE_GROUPS.find((g) => g.id === ageGroup) || AGE_GROUPS[0];
}
