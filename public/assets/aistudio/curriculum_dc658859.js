export const AGE_MODES = [
  { id: "explorers", ageRange: "3–5", accentIndex: 0 },
  { id: "builders", ageRange: "6–8", accentIndex: 1 },
  { id: "voyagers", ageRange: "9–10", accentIndex: 4 }
];

const L = (en, es, pt, it, fr, bn) => ({ en, es, pt, it, fr, bn });

export const EXPLORERS_TOPICS = [
  {
    id: "exp_animals",
    ageMode: "explorers",
    title: L("Friendly Animals", "Animales Amigos", "Animais Amigos", "Animali Amici", "Animaux Amis", "বন্ধু প্রাণী"),
    subtitle: L("Listen and say animal names", "Escucha nombres de animales", "Ouça nomes de animais", "Ascolta i nomi degli animali", "Écoute les animaux", "প্রাণীর নাম শোনো ও বলো"),
    artwork: "cat",
    accentIndex: 0,
    items: [
      { id: "exp_cat", word: "Cat", phonics: "c · a · t", ipa: "/kæt/", pos: "noun", topicId: "exp_animals", artwork: "cat", example: "The soft cat sleeps in the sun.", fact: "Cats purr when they feel safe and cozy.", accentIndex: 0 },
      { id: "exp_dog", word: "Dog", phonics: "d · o · g", ipa: "/dɔːɡ/", pos: "noun", topicId: "exp_animals", artwork: "dog", example: "The happy dog wags its tail.", fact: "Dogs love to greet friends with a wag.", accentIndex: 3 },
      { id: "exp_bird", word: "Bird", phonics: "b · ir · d", ipa: "/bɜːrd/", pos: "noun", topicId: "exp_animals", artwork: "bird", example: "A blue bird sings up high.", fact: "Birds build soft nests from twigs.", accentIndex: 2 },
      { id: "exp_fish", word: "Fish", phonics: "f · i · sh", ipa: "/fɪʃ/", pos: "noun", topicId: "exp_animals", artwork: "fish", example: "The orange fish swims fast.", fact: "Fish breathe underwater using gills.", accentIndex: 1 }
    ]
  },
  {
    id: "exp_fruits",
    ageMode: "explorers",
    title: L("Yummy Fruits", "Frutas Ricas", "Frutas Gostosas", "Frutta Buona", "Fruits Gourmands", "মজার ফল"),
    subtitle: L("Sweet snacks from trees", "Bocados dulces del árbol", "Lanches doces da árvore", "Spuntini dolci", "Collations sucrées", "গাছের মিষ্টি ফল"),
    artwork: "apple",
    accentIndex: 0,
    items: [
      { id: "exp_apple", word: "Apple", phonics: "ap · ple", ipa: "/ˈæp.əl/", pos: "noun", topicId: "exp_fruits", artwork: "apple", example: "I bite a crisp red apple.", fact: "Apples float in water!", accentIndex: 0 },
      { id: "exp_banana", word: "Banana", phonics: "ba · na · na", ipa: "/bəˈnæn.ə/", pos: "noun", topicId: "exp_fruits", artwork: "banana", example: "The yellow banana is sweet.", fact: "Bananas grow in big cozy bunches.", accentIndex: 3 },
      { id: "exp_seed", word: "Seed", phonics: "s · ee · d", ipa: "/siːd/", pos: "noun", topicId: "exp_fruits", artwork: "seed", example: "A tiny seed grows into a plant.", fact: "Every apple hides little brown seeds.", accentIndex: 1 }
    ]
  },
  {
    id: "exp_colors",
    ageMode: "explorers",
    title: L("Bright Colors", "Colores Alegres", "Cores Alegres", "Colori Vivaci", "Couleurs Gaies", "উজ্জ্বল রং"),
    subtitle: L("Spot colors all around", "Encuentra colores cerca", "Encontre cores ao redor", "Trova i colori intorno a te", "Trouve les couleurs", "চারপাশের রং চেনো"),
    artwork: "rainbow",
    accentIndex: 4,
    items: [
      { id: "exp_red", word: "Red", phonics: "r · e · d", ipa: "/red/", pos: "color", topicId: "exp_colors", artwork: "heart", example: "I see a bright red heart.", fact: "Red is the top color of a rainbow.", accentIndex: 0, swatch: "#FF6B57" },
      { id: "exp_yellow", word: "Yellow", phonics: "yel · low", ipa: "/ˈjel.oʊ/", pos: "color", topicId: "exp_colors", artwork: "star", example: "The star glows warm yellow.", fact: "Yellow reminds us of sunny days.", accentIndex: 3, swatch: "#F6B72B" },
      { id: "exp_green", word: "Green", phonics: "gr · ee · n", ipa: "/ɡriːn/", pos: "color", topicId: "exp_colors", artwork: "leaf", example: "The soft leaf is green.", fact: "Trees wear green leaves in spring.", accentIndex: 1, swatch: "#2BB888" },
      { id: "exp_blue", word: "Blue", phonics: "bl · ue", ipa: "/bluː/", pos: "color", topicId: "exp_colors", artwork: "ball", example: "The bouncy ball is blue.", fact: "Big oceans shimmer bright blue.", accentIndex: 2, swatch: "#4F8DF7" }
    ]
  },
  {
    id: "exp_weather",
    ageMode: "explorers",
    title: L("Sky & Weather", "Cielo y Clima", "Céu e Clima", "Cielo e Meteo", "Ciel et Météo", "আকাশ ও আবহাওয়া"),
    subtitle: L("Sunny days and soft rain", "Días de sol y lluvia suave", "Dias de sol e chuva leve", "Sole e pioggia leggera", "Soleil et pluie douce", "রোদ আর নরম বৃষ্টি"),
    artwork: "sun",
    accentIndex: 3,
    items: [
      { id: "exp_sun", word: "Sun", phonics: "s · u · n", ipa: "/sʌn/", pos: "noun", topicId: "exp_weather", artwork: "sun", example: "The warm sun smiles at us.", fact: "Sunlight warms the morning air.", accentIndex: 3 },
      { id: "exp_cloud", word: "Cloud", phonics: "cl · ou · d", ipa: "/klaʊd/", pos: "noun", topicId: "exp_weather", artwork: "cloud", example: "A fluffy cloud floats past.", fact: "Clouds are made of tiny water drops.", accentIndex: 2 },
      { id: "exp_rain", word: "Rain", phonics: "r · ai · n", ipa: "/reɪn/", pos: "noun", topicId: "exp_weather", artwork: "rain", example: "Gentle rain waters the flowers.", fact: "Plants love drinking fresh rain.", accentIndex: 2 },
      { id: "exp_rainbow", word: "Rainbow", phonics: "rain · bow", ipa: "/ˈreɪn.boʊ/", pos: "noun", topicId: "exp_weather", artwork: "rainbow", example: "Look up at the bright rainbow!", fact: "Sun plus rain makes a rainbow arc.", accentIndex: 4 }
    ]
  },
  {
    id: "exp_toys",
    ageMode: "explorers",
    title: L("Playtime Toys", "Juguetes", "Brinquedos", "Giocattoli", "Jouets", "খেলার জিনিস"),
    subtitle: L("Words for happy play", "Palabras para jugar", "Palavras para brincar", "Parole per giocare", "Mots pour jouer", "আনন্দে খেলার শব্দ"),
    artwork: "ball",
    accentIndex: 2,
    items: [
      { id: "exp_ball", word: "Ball", phonics: "b · a · ll", ipa: "/bɔːl/", pos: "noun", topicId: "exp_toys", artwork: "ball", example: "Roll the ball to me!", fact: "You can bounce, roll, or toss a ball.", accentIndex: 2 },
      { id: "exp_kite", word: "Kite", phonics: "k · i · te", ipa: "/kaɪt/", pos: "noun", topicId: "exp_toys", artwork: "kite", example: "My kite flies in the breeze.", fact: "Kites dance best on breezy days.", accentIndex: 0 },
      { id: "exp_car", word: "Car", phonics: "c · ar", ipa: "/kɑːr/", pos: "noun", topicId: "exp_toys", artwork: "car", example: "The little car goes zoom.", fact: "Four round wheels help cars roll.", accentIndex: 0 },
      { id: "exp_train", word: "Train", phonics: "tr · ai · n", ipa: "/treɪn/", pos: "noun", topicId: "exp_toys", artwork: "train", example: "The toy train says choo-choo!", fact: "Trains ride smoothly on long tracks.", accentIndex: 2 }
    ]
  },
  {
    id: "exp_home",
    ageMode: "explorers",
    title: L("Cozy Home", "Casa Feliz", "Casa Aconchegante", "Casa Accogliente", "Maison Douce", "মিষ্টি বাড়ি"),
    subtitle: L("Warm things around home", "Cosas cálidas del hogar", "Coisas queridas de casa", "Cose di casa", "Objets de la maison", "ঘরের চেনা জিনিস"),
    artwork: "house",
    accentIndex: 1,
    items: [
      { id: "exp_house", word: "House", phonics: "h · ou · se", ipa: "/haʊs/", pos: "noun", topicId: "exp_home", artwork: "house", example: "My cozy house has a green door.", fact: "Homes keep us warm and safe.", accentIndex: 0 },
      { id: "exp_book", word: "Book", phonics: "b · oo · k", ipa: "/bʊk/", pos: "noun", topicId: "exp_home", artwork: "book", example: "Let us read a story book.", fact: "Books hold fun adventures inside.", accentIndex: 1 },
      { id: "exp_cup", word: "Cup", phonics: "c · u · p", ipa: "/kʌp/", pos: "noun", topicId: "exp_home", artwork: "cup", example: "I drink milk from my cup.", fact: "A handle makes a cup easy to hold.", accentIndex: 0 },
      { id: "exp_bread", word: "Bread", phonics: "br · ea · d", ipa: "/bred/", pos: "noun", topicId: "exp_home", artwork: "bread", example: "Warm bread smells so good.", fact: "Bakers bake fresh bread in ovens.", accentIndex: 3 }
    ]
  },
  {
    id: "exp_nature",
    ageMode: "explorers",
    title: L("Garden Nature", "Naturaleza", "Natureza", "Natura", "Nature", "বাগানের প্রকৃতি"),
    subtitle: L("Trees, flowers, and stars", "Árboles, flores y estrellas", "Árvores, flores e estrelas", "Alberi, fiori e stelle", "Arbres, fleurs et étoiles", "গাছ, ফুল আর তারা"),
    artwork: "tree",
    accentIndex: 1,
    items: [
      { id: "exp_tree", word: "Tree", phonics: "tr · ee", ipa: "/triː/", pos: "noun", topicId: "exp_nature", artwork: "tree", example: "The tall tree gives cool shade.", fact: "Birds love resting in leafy trees.", accentIndex: 1 },
      { id: "exp_flower", word: "Flower", phonics: "flow · er", ipa: "/ˈflaʊ.ər/", pos: "noun", topicId: "exp_nature", artwork: "flower", example: "A pink flower wakes up today.", fact: "Bees visit flowers for sweet nectar.", accentIndex: 0 },
      { id: "exp_leaf", word: "Leaf", phonics: "l · ea · f", ipa: "/liːf/", pos: "noun", topicId: "exp_nature", artwork: "leaf", example: "A leaf floats in the breeze.", fact: "Leaves help trees catch sunlight.", accentIndex: 1 },
      { id: "exp_star", word: "Star", phonics: "st · ar", ipa: "/stɑːr/", pos: "noun", topicId: "exp_nature", artwork: "star", example: "Twinkle, twinkle, little star!", fact: "Stars shine brightly in dark skies.", accentIndex: 3 },
      { id: "exp_moon", word: "Moon", phonics: "m · oo · n", ipa: "/muːn/", pos: "noun", topicId: "exp_nature", artwork: "moon", example: "Goodnight, bright moon!", fact: "The Moon glows softly after sunset.", accentIndex: 4 }
    ]
  }
];

export const BUILDERS_TOPICS = [
  {
    id: "bld_school",
    ageMode: "builders",
    title: L("School & Reading", "Escuela y Lectura", "Escola e Leitura", "Scuola e Lettura", "École et Lecture", "বিদ্যালয় ও পড়া"),
    subtitle: L("Words for learning each day", "Palabras para cada día", "Palavras para aprender", "Parole per imparare", "Mots pour apprendre", "প্রতিদিনের শেখার শব্দ"),
    artwork: "book",
    accentIndex: 1,
    items: [
      { id: "bld_book", word: "Book", phonics: "b · oo · k", ipa: "/bʊk/", pos: "noun", topicId: "bld_school", artwork: "book", example: "I open my favorite book before bedtime.", fact: "A book carries stories across years.", accentIndex: 1, gapBefore: "I open my favorite ", gapAfter: " before bedtime." },
      { id: "bld_pencil", word: "Pencil", phonics: "pen · cil", ipa: "/ˈpen.səl/", pos: "noun", topicId: "bld_school", artwork: "pencil", example: "Maya draws a tiny boat with her pencil.", fact: "Pencils let you erase and try again.", accentIndex: 3, gapBefore: "Maya draws a boat with her ", gapAfter: "." },
      { id: "bld_clock", word: "Clock", phonics: "cl · o · ck", ipa: "/klɒk/", pos: "noun", topicId: "bld_school", artwork: "clock", example: "The round clock shows story time.", fact: "Two hands on a clock tell the hour.", accentIndex: 2, gapBefore: "The round ", gapAfter: " shows story time." }
    ]
  },
  {
    id: "bld_feelings",
    ageMode: "builders",
    title: L("Kind Feelings", "Sentimientos", "Sentimentos", "Emozioni", "Émotions", "ভালো অনুভূতি"),
    subtitle: L("Share how you feel in English", "Di cómo te sientes", "Diga como você se sente", "Racconta come ti senti", "Dis comment tu te sens", "নিজের অনুভূতি প্রকাশ করো"),
    artwork: "smile",
    accentIndex: 3,
    items: [
      { id: "bld_happy", word: "Happy", phonics: "hap · py", ipa: "/ˈhæp.i/", pos: "adjective", topicId: "bld_feelings", artwork: "smile", example: "A kind smile makes my friend feel happy.", fact: "Smiling often cheers up people nearby.", accentIndex: 3, gapBefore: "A kind smile makes my friend feel ", gapAfter: "." },
      { id: "bld_kind", word: "Kind", phonics: "k · i · nd", ipa: "/kaɪnd/", pos: "adjective", topicId: "bld_feelings", artwork: "heart", example: "Sharing a snack is a kind habit.", fact: "Small kind words brighten a whole day.", accentIndex: 0, gapBefore: "Sharing a snack is a ", gapAfter: " habit." },
      { id: "bld_calm", word: "Calm", phonics: "c · a · lm", ipa: "/kɑːm/", pos: "adjective", topicId: "bld_feelings", artwork: "cloud", example: "Slow breaths help me stay calm.", fact: "Listening to rain feels peaceful and calm.", accentIndex: 2, gapBefore: "Slow breaths help me stay ", gapAfter: "." }
    ]
  },
  {
    id: "bld_travel",
    ageMode: "builders",
    title: L("Moving & Travel", "Viajes", "Viagens", "Viaggi", "Voyages", "যাত্রা ও যানবাহন"),
    subtitle: L("Wheels, sails, and rails", "Ruedas, velas y rieles", "Rodas, velas e trilhos", "Ruote, vele e binari", "Roues, voiles et rails", "চাকা, পাল আর রেলগাড়ি"),
    artwork: "train",
    accentIndex: 2,
    items: [
      { id: "bld_boat", word: "Boat", phonics: "b · oa · t", ipa: "/boʊt/", pos: "noun", topicId: "bld_travel", artwork: "boat", example: "Our paper boat floats down the stream.", fact: "Sails catch gentle wind on the water.", accentIndex: 2, gapBefore: "Our paper ", gapAfter: " floats down the stream." },
      { id: "bld_train", word: "Train", phonics: "tr · ai · n", ipa: "/treɪn/", pos: "noun", topicId: "bld_travel", artwork: "train", example: "The blue train rolls past green hills.", fact: "Trains carry many families together.", accentIndex: 0, gapBefore: "The blue ", gapAfter: " rolls past green hills." },
      { id: "bld_car", word: "Car", phonics: "c · ar", ipa: "/kɑːr/", pos: "noun", topicId: "bld_travel", artwork: "car", example: "We ride in the car to visit Grandma.", fact: "Always buckle your seatbelt in a car.", accentIndex: 0, gapBefore: "We ride in the ", gapAfter: " to visit Grandma." }
    ]
  },
  {
    id: "bld_kitchen",
    ageMode: "builders",
    title: L("Warm Kitchen", "Cocina", "Cozinha", "Cucina", "Cuisine", "রান্নাঘরের শব্দ"),
    subtitle: L("Tasty words for mealtime", "Palabras para comer", "Palavras para a refeição", "Parole per la tavola", "Mots du repas", "খাবারের মজার শব্দ"),
    artwork: "bread",
    accentIndex: 0,
    items: [
      { id: "bld_bread", word: "Bread", phonics: "br · ea · d", ipa: "/bred/", pos: "noun", topicId: "bld_kitchen", artwork: "bread", example: "We slice warm bread for breakfast.", fact: "People bake many kinds of bread worldwide.", accentIndex: 3, gapBefore: "We slice warm ", gapAfter: " for breakfast." },
      { id: "bld_cup", word: "Cup", phonics: "c · u · p", ipa: "/kʌp/", pos: "noun", topicId: "bld_kitchen", artwork: "cup", example: "Please pass a warm cup of cocoa.", fact: "Cups keep drinks tidy on the table.", accentIndex: 0, gapBefore: "Please pass a warm ", gapAfter: " of cocoa." },
      { id: "bld_apple", word: "Apple", phonics: "ap · ple", ipa: "/ˈæp.əl/", pos: "noun", topicId: "bld_kitchen", artwork: "apple", example: "Leo packed a crunchy apple for lunch.", fact: "Apples stay fresh in a cool basket.", accentIndex: 0, gapBefore: "Leo packed a crunchy ", gapAfter: " for lunch." }
    ]
  },
  {
    id: "bld_music",
    ageMode: "builders",
    title: L("Music & Art", "Música y Arte", "Música e Arte", "Musica e Arte", "Musique et Art", "গান ও ছবি"),
    subtitle: L("Songs, kites, and creative fun", "Canciones y juegos", "Canções e arte", "Canzoni e colori", "Chansons et art", "সুর, গান আর সৃজনশীলতা"),
    artwork: "music",
    accentIndex: 4,
    items: [
      { id: "bld_music", word: "Music", phonics: "mu · sic", ipa: "/ˈmjuː.zɪk/", pos: "noun", topicId: "bld_music", artwork: "music", example: "Soft music helps us tidy our room.", fact: "You can make music by clapping a beat.", accentIndex: 4, gapBefore: "Soft ", gapAfter: " helps us tidy our room." },
      { id: "bld_kite", word: "Kite", phonics: "k · i · te", ipa: "/kaɪt/", pos: "noun", topicId: "bld_music", artwork: "kite", example: "The striped kite dances above the park.", fact: "Kites use wind instead of engines.", accentIndex: 0, gapBefore: "The striped ", gapAfter: " dances above the park." },
      { id: "bld_flower", word: "Flower", phonics: "flow · er", ipa: "/ˈflaʊ.ər/", pos: "noun", topicId: "bld_music", artwork: "flower", example: "I paint a bright flower on my card.", fact: "Mixing red and yellow paints orange.", accentIndex: 0, gapBefore: "I paint a bright ", gapAfter: " on my card." }
    ]
  },
  {
    id: "bld_seasons",
    ageMode: "builders",
    title: L("Seasons & Sky", "Estaciones", "Estações", "Stagioni", "Saisons", "ঋতু ও আকাশ"),
    subtitle: L("How the sky shifts all year", "Cómo cambia el cielo", "Como o céu muda", "Come cambia il cielo", "Comment le ciel change", "সারা বছরের আকাশ"),
    artwork: "rainbow",
    accentIndex: 2,
    items: [
      { id: "bld_rainbow", word: "Rainbow", phonics: "rain · bow", ipa: "/ˈreɪn.boʊ/", pos: "noun", topicId: "bld_seasons", artwork: "rainbow", example: "A wide rainbow shines after the rain.", fact: "Rainbows curve across sunny mist.", accentIndex: 4, gapBefore: "A wide ", gapAfter: " shines after the rain." },
      { id: "bld_leaf", word: "Leaf", phonics: "l · ea · f", ipa: "/liːf/", pos: "noun", topicId: "bld_seasons", artwork: "leaf", example: "An autumn leaf lands softly on the grass.", fact: "Leaves turn golden when weather cools.", accentIndex: 1, gapBefore: "An autumn ", gapAfter: " lands softly on the grass." },
      { id: "bld_rain", word: "Rain", phonics: "r · ai · n", ipa: "/reɪn/", pos: "noun", topicId: "bld_seasons", artwork: "rain", example: "Spring rain wakes up the thirsty garden.", fact: "Puddles reflect the clouds above.", accentIndex: 2, gapBefore: "Spring ", gapAfter: " wakes up the thirsty garden." }
    ]
  },
  {
    id: "bld_creatures",
    ageMode: "builders",
    title: L("Pond & Sea", "Estanque y Mar", "Lago e Mar", "Stagno e Mare", "Étang et Mer", "পুকুর ও সাগর"),
    subtitle: L("Meet gentle water friends", "Conoce amigos del agua", "Conheça amigos da água", "Amici dell'acqua", "Amis de l'eau", "জলের শান্ত বন্ধুরা"),
    artwork: "turtle",
    accentIndex: 1,
    items: [
      { id: "bld_turtle", word: "Turtle", phonics: "tur · tle", ipa: "/ˈtɜːr.təl/", pos: "noun", topicId: "bld_creatures", artwork: "turtle", example: "The little turtle rests on a flat stone.", fact: "A turtle carries its home on its back.", accentIndex: 1, gapBefore: "The little ", gapAfter: " rests on a flat stone." },
      { id: "bld_shell", word: "Shell", phonics: "sh · e · ll", ipa: "/ʃel/", pos: "noun", topicId: "bld_creatures", artwork: "shell", example: "We found a smooth shell by the waves.", fact: "Empty shells shelter tiny sea creatures.", accentIndex: 0, gapBefore: "We found a smooth ", gapAfter: " by the waves." },
      { id: "bld_fish", word: "Fish", phonics: "f · i · sh", ipa: "/fɪʃ/", pos: "noun", topicId: "bld_creatures", artwork: "fish", example: "A bright fish darts beneath the lily pad.", fact: "Many fish travel together in schools.", accentIndex: 3, gapBefore: "A bright ", gapAfter: " darts beneath the lily pad." }
    ]
  }
];

export const VOYAGERS_TOPICS = [
  {
    id: "voy_ocean",
    ageMode: "voyagers",
    title: L("Ocean Wonders", "Maravillas del Mar", "Maravilhas do Mar", "Meraviglie del Mare", "Merveilles Marines", "সাগরের বিস্ময়"),
    subtitle: L("Explore reefs, turtles, and shells", "Explora arrecifes y tortugas", "Explore recifes e tartarugas", "Esplora barriere e tartarughe", "Explore récifs et tortues", "প্রবাল, কচ্ছপ আর ঝিনুক"),
    artwork: "turtle",
    accentIndex: 2,
    items: [
      { id: "voy_turtle", word: "Turtle", phonics: "tur · tle", ipa: "/ˈtɜːr.təl/", pos: "noun", topicId: "voy_ocean", artwork: "turtle", example: "The patient sea turtle glides through calm blue water.", fact: "Sea turtles can swim thousands of miles back to their home beach.", accentIndex: 1 },
      { id: "voy_shell", word: "Shell", phonics: "sh · e · ll", ipa: "/ʃel/", pos: "noun", topicId: "voy_ocean", artwork: "shell", example: "Waves leave a patterned shell beside the wet sand.", fact: "Shells form slowly from minerals found in ocean water.", accentIndex: 0 },
      { id: "voy_boat", word: "Voyage", phonics: "voy · age", ipa: "/ˈvɔɪ.ɪdʒ/", pos: "noun", topicId: "voy_ocean", artwork: "boat", example: "Their paper boat began a tiny voyage down the stream.", fact: "A voyage means a long, exciting trip over water or sky.", accentIndex: 2 }
    ],
    miniStory: {
      id: "voy_story_ocean",
      title: "The Patient Sea Turtle",
      readingTime: "2 min",
      artwork: "turtle",
      contextChips: ["Ocean", "Science", "Adjectives"],
      paragraphs: [
        "Near a quiet cove, a young sea turtle glided calmly above colorful shells. She steered smoothly with her wide flippers instead of rushing.",
        "Even across wide blue currents, sea turtles always remember the quiet beach where they first began their voyage."
      ],
      focusWords: ["turtle", "shell", "voyage"],
      question: "How did the sea turtle move across the cove?",
      options: ["Calmly with wide flippers", "Jumping over tall trees", "Running on dry pavement"],
      correctIndex: 0,
      accentIndex: 2
    }
  },
  {
    id: "voy_space",
    ageMode: "voyagers",
    title: L("Space & Sky", "Espacio y Cielo", "Espaço e Céu", "Spazio e Cielo", "Espace et Ciel", "মহাকাশ ও আকাশ"),
    subtitle: L("Planets, moons, and starlight", "Planetas, lunas y estrellas", "Planetas, luas e estrelas", "Pianeti, lune e stelle", "Planètes, lunes et étoiles", "গ্রহ, চাঁদ আর নক্ষত্রের আলো"),
    artwork: "planet",
    accentIndex: 4,
    items: [
      { id: "voy_planet", word: "Planet", phonics: "plan · et", ipa: "/ˈplæn.ɪt/", pos: "noun", topicId: "voy_space", artwork: "planet", example: "A golden ring circles the quiet purple planet.", fact: "Our home Earth is one of eight planets orbiting the Sun.", accentIndex: 4 },
      { id: "voy_star", word: "Star", phonics: "st · ar", ipa: "/stɑːr/", pos: "noun", topicId: "voy_space", artwork: "star", example: "Every distant star shines with its own light.", fact: "Our Sun is the closest star to planet Earth.", accentIndex: 3 },
      { id: "voy_moon", word: "Moon", phonics: "m · oo · n", ipa: "/muːn/", pos: "noun", topicId: "voy_space", artwork: "moon", example: "The silver moon reflects light from the Sun.", fact: "The Moon orbits Earth about once every month.", accentIndex: 4 }
    ],
    miniStory: {
      id: "voy_story_space",
      title: "Counting Quiet Stars",
      readingTime: "3 min",
      artwork: "star",
      contextChips: ["Space", "Calm", "Comparison"],
      paragraphs: [
        "On warm evenings, Omar spreads a blanket on the balcony beside his grandfather. The bright moon rises first, painting silver light across the garden.",
        "Soon tiny stars blink awake one by one. Grandfather explains that even our daytime Sun belongs to the same sparkling family of stars."
      ],
      focusWords: ["planet", "moon", "star"],
      question: "Which daytime object belongs to the family of stars?",
      options: ["A river cloud", "Our Sun", "A paper boat"],
      correctIndex: 1,
      accentIndex: 4
    }
  },
  {
    id: "voy_kindness",
    ageMode: "voyagers",
    title: L("Kind Community", "Comunidad", "Comunidade", "Comunità", "Communauté", "দয়ালু সমাজ"),
    subtitle: L("Stories of teamwork and care", "Historias de apoyo y amistad", "Histórias de cuidado", "Storie di amicizia", "Histoires d'entraide", "সহযোগিতা ও বন্ধুত্বের গল্প"),
    artwork: "heart",
    accentIndex: 0,
    items: [
      { id: "voy_kind", word: "Kindness", phonics: "kind · ness", ipa: "/ˈkaɪnd.nəs/", pos: "noun", topicId: "voy_kindness", artwork: "heart", example: "One small act of kindness can lift the whole class.", fact: "Helping someone carry books is everyday kindness.", accentIndex: 0 },
      { id: "voy_neighbor", word: "Friend", phonics: "fr · ie · nd", ipa: "/frend/", pos: "noun", topicId: "voy_kindness", artwork: "smile", example: "A thoughtful friend listens with patience.", fact: "Good friends celebrate each other's small wins.", accentIndex: 3 },
      { id: "voy_house", word: "Shelter", phonics: "shel · ter", ipa: "/ˈʃel.tər/", pos: "noun", topicId: "voy_kindness", artwork: "house", example: "The warm porch offered dry shelter from the rain.", fact: "Trees also provide safe shelter for sleepy birds.", accentIndex: 1 }
    ],
    miniStory: {
      id: "voy_story_kind",
      title: "The Paper Boat Bridge",
      readingTime: "2 min",
      artwork: "boat",
      contextChips: ["Kindness", "Nature", "Simple Past"],
      paragraphs: [
        "After a soft rain, Maya folded a crisp blue sheet of paper into a tiny boat. She placed it carefully in the quiet stream behind the garden tree.",
        "A cheerful wind pushed the boat past smooth pebbles and a floating leaf. At the wooden bridge, her neighbor Sam smiled and waved hello."
      ],
      focusWords: ["kindness", "friend", "shelter"],
      question: "What moved Maya's paper boat along the stream?",
      options: ["A cheerful wind", "A heavy stone", "A tall ladder"],
      correctIndex: 0,
      accentIndex: 0
    }
  },
  {
    id: "voy_earth",
    ageMode: "voyagers",
    title: L("Earth Care", "Cuidar la Tierra", "Cuidar da Terra", "Cura della Terra", "Soigner la Terre", "পৃথিবীর যত্ন"),
    subtitle: L("Seeds, forests, and our shared globe", "Semillas, bosques y planeta", "Sementes e nosso planeta", "Semi, boschi e pianeta", "Graines et planète", "বীজ, গাছ আর আমাদের পৃথিবী"),
    artwork: "globe",
    accentIndex: 1,
    items: [
      { id: "voy_globe", word: "Earth", phonics: "ea · r · th", ipa: "/ɜːrθ/", pos: "noun", topicId: "voy_earth", artwork: "globe", example: "Earth holds blue oceans, green forests, and cool skies.", fact: "Earth is the only known planet with forests and oceans.", accentIndex: 1 },
      { id: "voy_seed", word: "Sprout", phonics: "sp · r · out", ipa: "/spraʊt/", pos: "verb", topicId: "voy_earth", artwork: "seed", example: "Tiny seeds sprout quickly after gentle spring rain.", fact: "A sprout reaches upward to drink bright sunlight.", accentIndex: 1 },
      { id: "voy_tree", word: "Forest", phonics: "for · est", ipa: "/ˈfɔːr.ɪst/", pos: "noun", topicId: "voy_earth", artwork: "tree", example: "Healthy forests cool the air and shelter wildlife.", fact: "Every tall tree began as one small seed.", accentIndex: 1 }
    ],
    miniStory: {
      id: "voy_story_earth",
      title: "From Seed to Shade",
      readingTime: "2 min",
      artwork: "seed",
      contextChips: ["Earth", "Growth", "Present Tense"],
      paragraphs: [
        "In April, the school garden club tucked ten small seeds into soft soil. Each morning, students took turns pouring gentle cups of rain water.",
        "By summer, green leaves opened wide like tiny umbrellas. Caring for a living sprout teaches patience across every season."
      ],
      focusWords: ["earth", "sprout", "forest"],
      question: "What did the garden club do each morning?",
      options: ["Watered the seeds gently", "Painted the fence black", "Hid the watering cans"],
      correctIndex: 0,
      accentIndex: 1
    }
  },
  {
    id: "voy_journeys",
    ageMode: "voyagers",
    title: L("Time & Journeys", "Tiempo y Viajes", "Tempo e Rotas", "Tempo e Viaggi", "Temps et Routes", "সময় ও ভ্রমণ"),
    subtitle: L("Maps, compasses, and steady steps", "Mapas, brújulas y pasos", "Mapas e bússolas", "Mappe e bussole", "Cartes et boussoles", "মানচিত্র, কম্পাস আর পথ"),
    artwork: "compass",
    accentIndex: 3,
    items: [
      { id: "voy_compass", word: "Compass", phonics: "com · pass", ipa: "/ˈkʌm.pəs/", pos: "noun", topicId: "voy_journeys", artwork: "compass", example: "A shiny compass always points north to guide explorers.", fact: "Sailors and hikers rely on a compass when trails curve.", accentIndex: 3 },
      { id: "voy_clock", word: "Moment", phonics: "mo · ment", ipa: "/ˈmoʊ.mənt/", pos: "noun", topicId: "voy_journeys", artwork: "clock", example: "Pause for a quiet moment to watch the clouds drift.", fact: "Every big journey happens one calm moment at a time.", accentIndex: 2 },
      { id: "voy_train", word: "Journey", phonics: "jour · ney", ipa: "/ˈdʒɜːr.ni/", pos: "noun", topicId: "voy_journeys", artwork: "train", example: "The train journey wound through misty valleys.", fact: "A journey can be short like walking to the park.", accentIndex: 2 }
    ],
    miniStory: {
      id: "voy_story_journeys",
      title: "The Brass Compass",
      readingTime: "2 min",
      artwork: "compass",
      contextChips: ["Navigation", "Curiosity", "Nouns"],
      paragraphs: [
        "Before stepping onto the meadow path, Sofia checked her pocket compass. Its red needle swung softly until it rested facing north.",
        "Even without rushing, checking direction for a single moment helped the whole family reach the hilltop library before sunset."
      ],
      focusWords: ["compass", "moment", "journey"],
      question: "Which direction does the red compass needle point?",
      options: ["North", "Downward", "In circles forever"],
      correctIndex: 0,
      accentIndex: 3
    }
  },
  {
    id: "voy_arts",
    ageMode: "voyagers",
    title: L("Arts & Rhythm", "Arte y Ritmo", "Arte e Ritmo", "Arte e Ritmo", "Art et Rythme", "শিল্প ও ছন্দ"),
    subtitle: L("Drawing, stories, and melody", "Dibujo, cuentos y melodía", "Desenho e melodia", "Disegno e melodia", "Dessin et mélodie", "আঁকা, গল্প আর সুর"),
    artwork: "music",
    accentIndex: 4,
    items: [
      { id: "voy_music", word: "Melody", phonics: "mel · o · dy", ipa: "/ˈmel.ə.di/", pos: "noun", topicId: "voy_arts", artwork: "music", example: "A cheerful melody floated from the open music room.", fact: "A melody is a string of notes you can hum.", accentIndex: 4 },
      { id: "voy_pencil", word: "Sketch", phonics: "sk · e · tch", ipa: "/sketʃ/", pos: "noun", topicId: "voy_arts", artwork: "pencil", example: "Sam drew a quick sketch of the rainbow bridge.", fact: "Artists often sketch ideas lightly before painting.", accentIndex: 3 },
      { id: "voy_book", word: "Chapter", phonics: "chap · ter", ipa: "/ˈtʃæp.tər/", pos: "noun", topicId: "voy_arts", artwork: "book", example: "We read one cozy chapter together every night.", fact: "Long books break stories into clear chapters.", accentIndex: 1 }
    ],
    miniStory: {
      id: "voy_story_arts",
      title: "Morning at the Treehouse",
      readingTime: "2 min",
      artwork: "book",
      contextChips: ["Reading", "Art", "Present Tense"],
      paragraphs: [
        "Every Saturday, Leo climbs the wooden steps to a small treehouse library. Sunlight dances across the pages of his favorite chapter book.",
        "While he reads aloud, his sister makes a gentle pencil sketch of the little bird singing outside the window."
      ],
      focusWords: ["melody", "sketch", "chapter"],
      question: "What does Leo's sister draw while he reads?",
      options: ["A pencil sketch of a bird", "A loud red drum", "A snowy mountain"],
      correctIndex: 0,
      accentIndex: 4
    }
  },
  {
    id: "voy_science",
    ageMode: "voyagers",
    title: L("Science Sparks", "Ciencia", "Ciência", "Scienza", "Science", "বিজ্ঞানের আলো"),
    subtitle: L("Light, rainbows, and curious minds", "Luz, arcoíris y curiosidad", "Luz e arco-íris", "Luce e arcobaleno", "Lumière et arc-en-ciel", "আলো, রংধনু আর কৌতূহল"),
    artwork: "rainbow",
    accentIndex: 2,
    items: [
      { id: "voy_rainbow", word: "Rainbow", phonics: "rain · bow", ipa: "/ˈreɪn.boʊ/", pos: "noun", topicId: "voy_science", artwork: "rainbow", example: "Sunlight bends through rain mist to reveal a rainbow.", fact: "Rainbows always appear opposite the Sun.", accentIndex: 4 },
      { id: "voy_cloud", word: "Droplet", phonics: "drop · let", ipa: "/ˈdrɒp.lɪt/", pos: "noun", topicId: "voy_science", artwork: "rain", example: "Millions of tiny water droplets gather inside each cloud.", fact: "A droplet is so light that warm air can lift it.", accentIndex: 2 },
      { id: "voy_sun", word: "Sunlight", phonics: "sun · light", ipa: "/ˈsʌn.laɪt/", pos: "noun", topicId: "voy_science", artwork: "sun", example: "Warm sunlight helps green leaves prepare tree food.", fact: "Sunlight travels swiftly from space to Earth.", accentIndex: 3 }
    ],
    miniStory: {
      id: "voy_story_science",
      title: "Colors After Rain",
      readingTime: "2 min",
      artwork: "rainbow",
      contextChips: ["Science", "Weather", "Observation"],
      paragraphs: [
        "Dark clouds often look serious, yet they carry tiny water droplets to every flower and park. When sunlight peeks through the mist, magic happens.",
        "Nadia spotted a wide rainbow curving over the rooftops. She counted red, orange, yellow, green, blue, and violet before it faded gently."
      ],
      focusWords: ["rainbow", "droplet", "sunlight"],
      question: "When does a rainbow appear in the story?",
      options: ["During deep midnight", "When sunlight meets rain mist", "Inside a dark closet"],
      correctIndex: 1,
      accentIndex: 2
    }
  }
];

export const ALL_TOPICS = [...EXPLORERS_TOPICS, ...BUILDERS_TOPICS, ...VOYAGERS_TOPICS];
export const ALL_WORDS = ALL_TOPICS.flatMap((t) => t.items);
export const ALL_STORIES = ALL_TOPICS.filter((t) => t.miniStory).map((t) => ({
  ...t.miniStory,
  topicId: t.id
}));

export function topicsFor(ageMode) {
  return ALL_TOPICS.filter((t) => t.ageMode === ageMode);
}

export function findTopic(topicId) {
  return ALL_TOPICS.find((t) => t.id === topicId) || null;
}

export function findWord(wordId) {
  return ALL_WORDS.find((w) => w.id === wordId) || null;
}

export function findStory(storyId) {
  return ALL_STORIES.find((s) => s.id === storyId) || null;
}

export function localizedText(obj, langCode) {
  if (!obj) return "";
  return obj[langCode] || obj.en;
}

function stableHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function uniqueByWord(list) {
  const seen = new Set();
  return list.filter((item) => {
    const key = item.word.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const BUILDER_TEMPLATES = [
  { artwork: "boat", topicId: "voy_ocean", tokens: ["The", "paper", "boat", "floats", "gently."] },
  { artwork: "star", topicId: "voy_space", tokens: ["Every", "star", "shines", "at", "night."] },
  { artwork: "heart", topicId: "voy_kindness", tokens: ["Small", "kindness", "helps", "a", "friend."] },
  { artwork: "seed", topicId: "voy_earth", tokens: ["Warm", "rain", "wakes", "tiny", "seeds."] },
  { artwork: "compass", topicId: "voy_journeys", tokens: ["My", "compass", "points", "to", "north."] },
  { artwork: "rainbow", topicId: "voy_science", tokens: ["Sunlight", "makes", "a", "bright", "rainbow."] }
];

export function buildQuizSet(ageMode, topicId = null, seed = 0) {
  const scoped = topicId ? findTopic(topicId) : null;
  const validScoped = scoped && scoped.ageMode === ageMode ? scoped : null;
  const fallbackPool = uniqueByWord(topicsFor(ageMode).flatMap((t) => t.items));
  const poolWords = uniqueByWord(validScoped ? validScoped.items : fallbackPool);

  function pickDistractors(target, count, offset) {
    const candidates = fallbackPool.filter(
      (w) => w.word.toLowerCase() !== target.word.toLowerCase()
    );
    const maxStart = Math.max(1, candidates.length - count);
    const start = (offset * 3 + seed * 2) % maxStart;
    return candidates.slice(start, start + count);
  }

  function orderOptions(options, idx, mult) {
    return [...options].sort(
      (a, b) =>
        ((stableHash(a.id) + idx * mult + seed * 7) % 97) -
        ((stableHash(b.id) + idx * mult + seed * 7) % 97)
    );
  }

  if (ageMode === "explorers") {
    const offset = seed % Math.max(1, poolWords.length);
    const chosen = [...poolWords.slice(offset), ...poolWords].slice(0, Math.min(5, poolWords.length));
    return chosen.map((target, idx) => {
      const uniqueOpts = [target, ...pickDistractors(target, 2, idx)].slice(0, 3);
      return {
        type: "pictureListen",
        id: `exp_q_${target.id}_${idx}_${seed}`,
        topicId: target.topicId,
        spokenText: target.word,
        targetWord: target,
        options: orderOptions(uniqueOpts, idx, 19),
        isListenFirst: idx % 2 === 1
      };
    });
  }

  if (ageMode === "builders") {
    const gapWords = poolWords.filter((w) => w.gapBefore);
    const source = gapWords.length ? gapWords : poolWords;
    const offset = seed % Math.max(1, source.length);
    const chosen = [...source.slice(offset), ...source].slice(0, Math.min(5, source.length));
    return chosen.map((target, idx) => {
      const options = orderOptions([target, ...pickDistractors(target, 2, idx + 1)].slice(0, 3), idx, 23);
      if (idx % 2 === 0) {
        return {
          type: "gapFill",
          id: `bld_gap_${target.id}_${idx}_${seed}`,
          topicId: target.topicId,
          spokenText: target.example,
          beforeBlank: target.gapBefore || "Look at the ",
          afterBlank: target.gapAfter || ".",
          targetWord: target,
          options
        };
      }
      return {
        type: "pictureToSentence",
        id: `bld_pic_${target.id}_${idx}_${seed}`,
        topicId: target.topicId,
        spokenText: target.example,
        targetWord: target,
        sentenceOptions: options
      };
    });
  }

  // Voyagers (9–10): Reading comprehension + Context choice + Word-order builder
  const questions = [];
  const voyTopics = topicsFor("voyagers");
  const storyTopic = validScoped || voyTopics[seed % voyTopics.length];
  if (storyTopic && storyTopic.miniStory) {
    const story = storyTopic.miniStory;
    questions.push({
      type: "readingComp",
      id: `voy_read_${story.id}_${seed}`,
      topicId: storyTopic.id,
      spokenText: `${story.title}. ${story.paragraphs.join(" ")}`,
      story,
      options: story.options,
      correctIndex: story.correctIndex
    });
  }

  const offset = seed % Math.max(1, poolWords.length);
  const ctxWords = [...poolWords.slice(offset), ...poolWords]
    .filter((w, i, arr) => arr.findIndex((x) => x.id === w.id) === i)
    .slice(0, 2);

  ctxWords.forEach((target, idx) => {
    const clue = target.example.replace(new RegExp(escapeRegExp(target.word), "i"), "_____");
    const options = orderOptions([target, ...pickDistractors(target, 3, idx + 2)].slice(0, 4), idx, 17);
    questions.push({
      type: "contextChoice",
      id: `voy_ctx_${target.id}_${idx}_${seed}`,
      topicId: target.topicId,
      spokenText: target.example,
      clueSentence: clue,
      targetWord: target,
      options
    });
  });

  const b1 = BUILDER_TEMPLATES[seed % BUILDER_TEMPLATES.length];
  const b2 = BUILDER_TEMPLATES[(seed + 3) % BUILDER_TEMPLATES.length];
  [b1, b2].forEach((tpl, bIdx) => {
    let scrambled = tpl.tokens
      .map((val, i) => ({ val, score: (i * 7 + bIdx * 5 + seed * 3) % 11 }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.val);
    if (scrambled.join(" ") === tpl.tokens.join(" ")) {
      scrambled = [...tpl.tokens].reverse();
    }
    questions.push({
      type: "wordOrder",
      id: `voy_ord_${bIdx}_${seed}`,
      topicId: tpl.topicId,
      spokenText: tpl.tokens.join(" "),
      artwork: tpl.artwork,
      targetTokens: tpl.tokens,
      scrambledTokens: scrambled
    });
  });

  return questions;
}
