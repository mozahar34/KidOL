import type { AgeGroupId, AzWordCard } from '../types';

type LetterMap = Record<string, AzWordCard[]>;

const c = (word: string, sentence: string, artwork = ''): AzWordCard => ({
  word,
  sentence,
  artwork,
});

const BEGINNER_CARDS: LetterMap = {
  A: [
    c('Ant', 'The tiny ant marches across a soft green leaf.', 'ant'),
    c('Apple', 'I crunch a sweet red apple right after play.', 'apple'),
    c('Acorn', 'A shiny brown acorn rests beside an oak leaf.', 'acorn'),
    c('Arm', 'Lift your arm up high and wave hello.', 'arm'),
  ],
  B: [
    c('Bear', 'Barnaby the bear loves warm berry pie.', 'bear'),
    c('Ball', 'Kick the bright blue ball across the grass.', 'ball'),
    c('Boat', 'My paper boat floats gently down the brook.', 'boat'),
    c('Bird', 'A little bird sings on the sunny branch.', 'bird'),
  ],
  C: [
    c('Cat', 'The sleepy cat purrs on the cozy rug.', 'cat'),
    c('Cup', 'Drink warm milk from your happy cup.', 'cup'),
    c('Car', 'The red car rolls down the smooth road.', 'car'),
    c('Cloud', 'One puffy cloud drifts past the sun.', 'cloud'),
  ],
  D: [
    c('Duck', 'The yellow duck splashes in a puddle.', 'duck'),
    c('Dog', 'Our friendly dog wags his happy tail.', 'dog'),
    c('Deer', 'A gentle deer sips from the cool stream.', 'deer'),
    c('Drum', 'Tap the little drum with both hands.', 'drum'),
  ],
  E: [
    c('Egg', 'A spotted egg rests in the warm nest.', 'egg'),
    c('Elf', 'The cheerful elf wears shiny green shoes.', 'elf'),
    c('Ear', 'Cup your ear to hear the wind whisper.', 'ear'),
    c('Eye', 'Blink one bright eye and give a smile.', 'eye'),
  ],
  F: [
    c('Frog', 'The green frog hops onto a round pad.', 'frog'),
    c('Fish', 'A tiny orange fish swims in clear water.', 'fish'),
    c('Fawn', 'The little fawn hides near tall ferns.', 'fawn'),
    c('Fan', 'Wave a paper fan on a sunny afternoon.', 'fan'),
  ],
  G: [
    c('Goat', 'The glad goat nibbles fresh meadow grass.', 'goat'),
    c('Grapes', 'We share a sweet bunch of purple grapes.', 'grapes'),
    c('Gift', 'Open the bright gift tied with a bow.', 'gift'),
    c('Gum', 'Blow a small pink bubble and smile.', 'gum'),
  ],
  H: [
    c('Hen', 'The plump hen clucks beside the red barn.', 'hen'),
    c('Hat', 'Wear a floppy hat to block the sun.', 'hat'),
    c('Heart', 'Draw a big red heart on your card.', 'heart'),
    c('House', 'Our cozy house has a sunny front door.', 'house'),
  ],
  I: [
    c('Igloo', 'The white igloo keeps the snow outside.', 'igloo'),
    c('Ink', 'Dip your brush in shiny blue ink.', 'ink'),
    c('Ice', 'Cold ice clinks softly inside the glass.', 'ice'),
    c('Ivy', 'Soft green ivy climbs the garden wall.', 'ivy'),
  ],
  J: [
    c('Jam', 'Spread sweet berry jam on warm toast.', 'jam'),
    c('Jelly', 'The wiggly jelly bounces on the spoon.', 'jelly'),
    c('Jet', 'A silver jet zooms high across the sky.', 'jet'),
    c('Jar', 'Keep bright pebbles inside a clear jar.', 'jar'),
  ],
  K: [
    c('Kite', 'The red kite dances in the morning breeze.', 'kite'),
    c('Key', 'Turn the shiny gold key in the lock.', 'key'),
    c('Kid', 'A kind kid shares crayons with friends.', 'kid'),
    c('Kiss', 'Send a flying kiss goodnight to Mom.', 'kiss'),
  ],
  L: [
    c('Lion', 'The sleepy lion yawns in golden sun.', 'lion'),
    c('Leaf', 'One green leaf twirls down to the ground.', 'leaf'),
    c('Lemon', 'A yellow lemon tastes bright and sour.', 'lemon'),
    c('Lamp', 'Switch on the cozy bedtime lamp.', 'lamp'),
  ],
  M: [
    c('Mouse', 'A quiet mouse tiptoes past the cheese.', 'mouse'),
    c('Moon', 'The silver moon glows above the trees.', 'moon'),
    c('Milk', 'Pour cool milk into your favorite mug.', 'milk'),
    c('Map', 'Follow the silly map to find the park.', 'map'),
  ],
  N: [
    c('Nest', 'Two tiny eggs sit snug in the nest.', 'nest'),
    c('Nut', 'The squirrel hides one crunchy brown nut.', 'nut'),
    c('Net', 'Catch floating bubbles with a soft net.', 'net'),
    c('Nose', 'Wiggle your nose like a happy bunny.', 'nose'),
  ],
  O: [
    c('Owl', 'The wise owl blinks in the quiet night.', 'owl'),
    c('Ox', 'The strong ox pulls the wooden cart.', 'ox'),
    c('Oat', 'Warm oat porridge keeps tummies happy.', 'oat'),
    c('Orange', 'Peel a sweet orange for snack time.', 'orange'),
  ],
  P: [
    c('Pig', 'The pink pig rolls happily in soft mud.', 'pig'),
    c('Puppy', 'The sunny puppy chases a rubber toy.', 'puppy'),
    c('Pan', 'Dad cooks fluffy eggs in a round pan.', 'pan'),
    c('Pie', 'The berry pie smells warm and sweet.', 'pie'),
  ],
  Q: [
    c('Queen', 'The kind queen wears a sparkling crown.', 'queen'),
    c('Quack', 'Ducklings go quack all across the pond.', 'quack'),
    c('Quilt', 'Snuggle under a soft patchwork quilt.', 'quilt'),
    c('Quiet', 'Use a quiet whisper in the sleepy room.', 'quiet'),
  ],
  R: [
    c('Rabbit', 'The soft rabbit hops over green clover.', 'rabbit'),
    c('Rain', 'Gentle rain taps softly on our window.', 'rain'),
    c('Rainbow', 'A bright rainbow arches over the hill.', 'rainbow'),
    c('Rug', 'Sit on the round rug for story time.', 'rug'),
  ],
  S: [
    c('Sun', 'The warm sun wakes up the sleepy garden.', 'sun'),
    c('Star', 'One bright star twinkles near the moon.', 'star'),
    c('Snail', 'A slow snail carries a spiral shell.', 'snail'),
    c('Shell', 'Listen to a smooth pink sea shell.', 'shell'),
  ],
  T: [
    c('Tiger', 'The striped tiger pads on soft paws.', 'tiger'),
    c('Train', 'The blue train chugs past the meadow.', 'train'),
    c('Toe', 'Count every wiggly little toe on your foot.', 'toe'),
    c('Tub', 'Splash gently in a warm bubble tub.', 'tub'),
  ],
  U: [
    c('Umbrella', 'Open your blue umbrella when gentle rain begins.', 'umbrella'),
    c('Up', 'Toss the soft pillow high up in the air.', 'up'),
    c('Urn', 'Bright daisies bloom inside the painted clay urn.', 'urn'),
    c('Uncle', 'Uncle waves warmly from our sunny garden gate.', 'uncle'),
  ],
  V: [
    c('Van', 'The yellow van delivers fresh bakery bread.', 'van'),
    c('Vase', 'Put two pink daisies inside the vase.', 'vase'),
    c('Vest', 'Zip up your cozy vest before we walk.', 'vest'),
    c('Vine', 'Little grapes swing from the green vine.', 'vine'),
  ],
  W: [
    c('Whale', 'The friendly whale splashes a tall spout.', 'whale'),
    c('Web', 'A tiny spider spins a shiny morning web.', 'web'),
    c('Wing', 'The little bee flutters a buzzing wing.', 'wing'),
    c('Wave', 'Give a big happy wave to your friend.', 'wave'),
  ],
  X: [
    c('X-ray', 'The kind doctor checks a bright bone x-ray.', 'xray'),
    c('Xylophone', 'Tap every rainbow bar on your wooden xylophone.', 'xylophone'),
    c('X-box', 'Pack the wooden blocks neatly inside the X-box.', 'xbox'),
    c('Xmas', 'Golden bells sparkle brightly on Xmas night.', 'xmas'),
  ],
  Y: [
    c('Yak', 'The shaggy yak walks along a snowy trail.', 'yak'),
    c('Yam', 'Roasted sweet yam tastes soft, cozy, and warm.', 'yam'),
    c('Yarn', 'Our playful kitten rolls a ball of red yarn.', 'yarn'),
    c('Yawn', 'A big sleepy yawn tells us bedtime is near.', 'yawn'),
  ],
  Z: [
    c('Zebra', 'The zebra wears neat black-and-white stripes.', 'zebra'),
    c('Zip', 'Zip your warm jacket all the way up.', 'zip'),
    c('Zoo', 'We visit tall giraffes at the sunny zoo.', 'zoo'),
    c('Zig', 'Let us zig and zag across the green lawn.', 'zig'),
  ],
};

const ADVANCED_CARDS: LetterMap = {
  A: [
    c('Alligator', 'The playful alligator glides through quiet reeds.', 'alligator'),
    c('Alpaca', 'A fluffy alpaca nibbles sweet green clover.', 'alpaca'),
    c('Anchor', 'The heavy anchor keeps our sailboat steady.', 'anchor'),
    c('Apricot', 'We picked a golden apricot from the orchard.', 'apricot'),
  ],
  B: [
    c('Butterfly', 'A bright butterfly floats over pink roses.', 'butterfly'),
    c('Banana', 'Peel a ripe banana for your picnic snack.', 'banana'),
    c('Book', 'Every colorful book hides a brand-new world.', 'book'),
    c('Bread', 'Warm bakery bread smells nutty and fresh.', 'bread'),
  ],
  C: [
    c('Cookie', 'Chef Pip bakes a crunchy honey cookie.', 'cookie'),
    c('Clock', 'The round clock chimes seven times sharp.', 'clock'),
    c('Camera', 'Snap a happy photo with the blue camera.', 'camera'),
    c('Crayon', 'Blend two crayons to paint a bright sunset.', 'crayon'),
  ],
  D: [
    c('Dolphin', 'A smiling dolphin leaps over sparkling waves.', 'dolphin'),
    c('Diamond', 'Dew drops glitter like a tiny diamond.', 'diamond'),
    c('Daisy', 'A sunny daisy nods beside the footpath.', 'daisy'),
    c('Donut', 'Sprinkles cover the frosted berry donut.', 'donut'),
  ],
  E: [
    c('Elephant', 'The gentle elephant sprays cool river water.', 'elephant'),
    c('Eagle', 'A proud eagle glides high past the cliffs.', 'eagle'),
    c('Elbow', 'Rest your elbow gently on the reading desk.', 'elbow'),
    c('Eraser', 'The soft pink eraser cleans pencil marks.', 'eraser'),
  ],
  F: [
    c('Fox', 'Finn the fox packs his brass compass.', 'fox'),
    c('Forest', 'Fireflies glow across the quiet green forest.', 'forest'),
    c('Feather', 'One speckled feather landed on my notebook.', 'feather'),
    c('Fountain', 'Cold water dances up the park fountain.', 'fountain'),
  ],
  G: [
    c('Giraffe', 'The tall giraffe reaches tender treetop leaves.', 'giraffe'),
    c('Globe', 'Spin the blue globe to find deep oceans.', 'globe'),
    c('Guitar', 'She strums a cheerful tune on her guitar.', 'guitar'),
    c('Glove', 'Slip on a wool glove when frost arrives.', 'glove'),
  ],
  H: [
    c('Hippo', 'The smiling hippo floats in shady water.', 'hippo'),
    c('Honey', 'Warm golden honey drips onto crisp toast.', 'honey'),
    c('Hammer', 'Tap the wooden peg with a toy hammer.', 'hammer'),
    c('Helmet', 'Always buckle your bike helmet before riding.', 'helmet'),
  ],
  I: [
    c('Iguana', 'A green iguana warms up on sunny rocks.', 'iguana'),
    c('Island', 'Palm trees sway on the sandy island.', 'island'),
    c('Icicle', 'One clear icicle sparkles below the roof.', 'icicle'),
    c('Insect', 'Every tiny insect plays a garden helper role.', 'insect'),
  ],
  J: [
    c('Jaguar', 'The spotted jaguar leaps silently over logs.', 'jaguar'),
    c('Jacket', 'Hang your rain jacket beside the doorway.', 'jacket'),
    c('Juice', 'Fresh orange juice tastes bright every morning.', 'juice'),
    c('Jungle', 'Colorful parrots call across the leafy jungle.', 'jungle'),
  ],
  K: [
    c('Koala', 'A sleepy koala hugs the tall gum tree.', 'koala'),
    c('Kitten', 'The fluffy kitten chases a bouncing feather.', 'kitten'),
    c('Kettle', 'The whistling kettle boils water for cocoa.', 'kettle'),
    c('King', 'The smiling king shares stories at dinner.', 'king'),
  ],
  L: [
    c('Llama', 'The woolly llama wears a woven scarf.', 'llama'),
    c('Lantern', 'Hang a glowing lantern on the porch hook.', 'lantern'),
    c('Lizard', 'A quick lizard darts behind the stone wall.', 'lizard'),
    c('Ladder', 'Climb the short ladder to reach apples.', 'ladder'),
  ],
  M: [
    c('Monkey', 'The cheeky monkey swings from leafy vines.', 'monkey'),
    c('Music', 'Joyful music fills the sunny classroom.', 'music'),
    c('Muffin', 'Blueberries burst inside the warm muffin.', 'muffin'),
    c('Mirror', 'Make a silly face inside the shiny mirror.', 'mirror'),
  ],
  N: [
    c('Narwhal', 'The friendly narwhal glides in icy seas.', 'narwhal'),
    c('Notebook', 'Write new English words inside your notebook.', 'notebook'),
    c('Noodle', 'Twirl long noodles onto your soup spoon.', 'noodle'),
    c('Needle', 'Mom sews a lost button with a needle.', 'needle'),
  ],
  O: [
    c('Octopus', 'The clever octopus hides behind coral rock.', 'octopus'),
    c('Ostrich', 'A speedy ostrich jogs across dry plains.', 'ostrich'),
    c('Otter', 'Two playful otters hold paws while floating.', 'otter'),
    c('Olive', 'A shiny green olive sits atop the salad.', 'olive'),
  ],
  P: [
    c('Penguin', 'The cheerful penguin slides on smooth ice.', 'penguin'),
    c('Pencil', 'Sharpen your yellow pencil before writing.', 'pencil'),
    c('Parrot', 'The bright parrot repeats every funny hello.', 'parrot'),
    c('Picnic', 'Spread a checkered blanket for our picnic.', 'picnic'),
  ],
  Q: [
    c('Quokka', 'The friendly quokka smiles for every photo.', 'quokka'),
    c('Quail', 'A plump quail scurries past dry bushes.', 'quail'),
    c('Quarter', 'Four shiny quarters equal one whole dollar.', 'quarter'),
    c('Quiz', 'Finish the calm quiz to earn a star.', 'quiz'),
  ],
  R: [
    c('Robot', 'The helpful robot sorts colorful wooden blocks.', 'robot'),
    c('Rocket', 'The bright rocket climbs past puffy clouds.', 'rocket'),
    c('Ribbon', 'Tie a silk ribbon around the gift box.', 'ribbon'),
    c('Radish', 'A crisp radish crunches inside the bowl.', 'radish'),
  ],
  S: [
    c('Seal', 'The clapping seal balances a bright striped ball.', 'seal'),
    c('Smile', 'Share a warm, friendly smile with someone today.', 'smile'),
    c('Spoon', 'Stir warm cocoa gently with a silver spoon.', 'spoon'),
    c('Scarf', 'Wrap a cozy red scarf around your neck.', 'scarf'),
  ],
  T: [
    c('Turtle', 'The steady turtle carries a patterned shell.', 'turtle'),
    c('Towel', 'Wrap up tightly in a fluffy warm towel.', 'towel'),
    c('Teapot', 'Pour mint tea gently from the teapot.', 'teapot'),
    c('Tunnel', 'Our toy train zooms through the dark tunnel.', 'tunnel'),
  ],
  U: [
    c('Unicorn', 'A storybook unicorn trots past rainbow hills.', 'unicorn'),
    c('Ukulele', 'Pluck a cheerful song on the small ukulele.', 'ukulele'),
    c('Uniform', 'Players wear a neat blue team uniform.', 'uniform'),
    c('Utensil', 'A fork is a handy kitchen utensil.', 'utensil'),
  ],
  V: [
    c('Violin', 'Sweet violin notes float through the hall.', 'violin'),
    c('Violet', 'A tiny violet blooms beside the mossy path.', 'violet'),
    c('Valley', 'Mist drifts lazily across the green valley.', 'valley'),
    c('Velvet', 'Touch the soft red velvet ribbon carefully.', 'velvet'),
  ],
  W: [
    c('Wombat', 'The chunky wombat digs a cozy burrow.', 'wombat'),
    c('Wagon', 'Pull pumpkins home inside the red wagon.', 'wagon'),
    c('Window', 'Sunlight streams brightly through our open window.', 'window'),
    c('Whistle', 'Blow the wooden whistle to start the race.', 'whistle'),
  ],
  X: [
    c('Xylophonist', 'The xylophonist taps a sparkling melody.', 'xylophone'),
    c('Xerox', 'Make one neat xerox copy of the drawing.', 'xerox'),
    c('X-mark', 'Mark the treasure spot with a bold X-mark.', 'xmark'),
    c('Xenial', 'Be xenial and welcome every new classmate.', 'xenial'),
  ],
  Y: [
    c('Yo-yo', 'Spin the wooden yo-yo down and back up.', 'yoyo'),
    c('Yogurt', 'Top creamy yogurt with ripe sliced berries.', 'yogurt'),
    c('Yard', 'We build a blanket fort in the yard.', 'yard'),
    c('Yellow', 'Bright yellow buttercups shine in the grass.', 'yellow'),
  ],
  Z: [
    c('Zeppelin', 'A giant zeppelin drifts slowly overhead.', 'zeppelin'),
    c('Zipper', 'Fix the stuck zipper gently without pulling.', 'zipper'),
    c('Zucchini', 'Sliced green zucchini sizzles in the pan.', 'zucchini'),
    c('Zigzag', 'Paint a playful zigzag stripe on the flag.', 'zigzag'),
  ],
};

const MASTER_CARDS: LetterMap = {
  A: [
    c('Astronaut', 'The brave astronaut floats inside the space station.', 'astronaut'),
    c('Asteroid', 'A rocky asteroid orbits far out beyond Mars.', 'asteroid'),
    c('Adventure', 'Every chapter invites you on a bold adventure.', 'adventure'),
    c('Architect', 'The creative architect sketches a sunny treehouse.', 'architect'),
  ],
  B: [
    c('Balloon', 'The hot-air balloon rises into morning mist.', 'balloon'),
    c('Bamboo', 'Giant pandas munch crisp tall bamboo shoots.', 'bamboo'),
    c('Bicycle', 'Balance smoothly when coasting on your bicycle.', 'bicycle'),
    c('Bridge', 'A stone bridge arches across the rushing creek.', 'bridge'),
  ],
  C: [
    c('Compass', 'Follow the red compass needle pointing north.', 'compass'),
    c('Comet', 'The icy comet trails a glowing dust tail.', 'comet'),
    c('Canyon', 'Loud echoes bounce across the steep canyon.', 'canyon'),
    c('Crystal', 'Sunlight splits brightly through a clear crystal.', 'crystal'),
  ],
  D: [
    c('Dragon', 'The friendly dragon guards a quiet library.', 'dragon'),
    c('Desert', 'Warm desert dunes ripple in evening breeze.', 'desert'),
    c('Detective', 'A clever detective studies every tiny clue.', 'detective'),
    c('Dinosaur', 'Fossils show how giant dinosaurs once roamed.', 'dinosaur'),
  ],
  E: [
    c('Explorer', 'Every curious explorer carries a trusty map.', 'explorer'),
    c('Ecosystem', 'A forest ecosystem connects trees, soil, and birds.', 'ecosystem'),
    c('Energy', 'Sunlight gives green plants clean growing energy.', 'energy'),
    c('Experiment', 'Record each step of your science experiment.', 'experiment'),
  ],
  F: [
    c('Falcon', 'The swift falcon soars above misty peaks.', 'falcon'),
    c('Fossil', 'Tali discovered a spiral shell fossil.', 'shell'),
    c('Firefly', 'A golden firefly blinks beside the stream.', 'firefly'),
    c('Frontier', 'Space remains an exciting scientific frontier.', 'frontier'),
  ],
  G: [
    c('Galaxy', 'Millions of stars swirl inside a spiral galaxy.', 'galaxy'),
    c('Gravity', 'Earth’s gravity keeps oceans and walkers grounded.', 'gravity'),
    c('Glacier', 'A slow blue glacier carves wide rock valleys.', 'glacier'),
    c('Geologist', 'A geologist inspects shiny striped granite.', 'geologist'),
  ],
  H: [
    c('Harbor', 'Wooden sailboats bob gently in the harbor.', 'harbor'),
    c('Horizon', 'Orange clouds glow along the distant horizon.', 'horizon'),
    c('Habitat', 'Wetlands form a vital habitat for cranes.', 'habitat'),
    c('Harmony', 'Two flutes play together in sweet harmony.', 'harmony'),
  ],
  I: [
    c('Iceberg', 'Most of a floating iceberg hides underwater.', 'iceberg'),
    c('Invention', 'A smart invention solves an everyday puzzle.', 'invention'),
    c('Imagine', 'Close your eyes and imagine flying cities.', 'imagine'),
    c('Illuminate', 'Lanterns illuminate the mossy garden trail.', 'illuminate'),
  ],
  J: [
    c('Journalist', 'The young journalist interviews park rangers.', 'journalist'),
    c('Journey', 'Pack water and curiosity for a long journey.', 'journey'),
    c('Justice', 'Fair rules bring kindness and justice to all.', 'justice'),
    c('Jigsaw', 'Match edge pieces first in the jigsaw puzzle.', 'jigsaw'),
  ],
  K: [
    c('Kayak', 'Paddle the slim kayak across mirror-calm lakes.', 'kayak'),
    c('Kingdom', 'Bees work together like a busy honey kingdom.', 'kingdom'),
    c('Knowledge', 'Reading daily grows useful knowledge and courage.', 'knowledge'),
    c('Kaleidoscope', 'Twist the kaleidoscope to spin bright shapes.', 'kaleidoscope'),
  ],
  L: [
    c('Lighthouse', 'The tall lighthouse guides ships through fog.', 'lighthouse'),
    c('Library', 'Our town library shelves thousands of adventures.', 'library'),
    c('Labyrinth', 'Trace carefully through the twisting hedge labyrinth.', 'labyrinth'),
    c('Longitude', 'Maps use longitude lines to pinpoint cities.', 'longitude'),
  ],
  M: [
    c('Meteor', 'One bright meteor streaked across midnight skies.', 'meteor'),
    c('Microscope', 'A microscope reveals tiny cells inside leaves.', 'microscope'),
    c('Mountain', 'Snow crowns the rocky peak of the mountain.', 'mountain'),
    c('Melody', 'Hummingbirds dart while she hums a melody.', 'melody'),
  ],
  N: [
    c('Nebula', 'New stars spark inside a glowing cosmic nebula.', 'nebula'),
    c('Navigator', 'The navigator plots safe routes past reefs.', 'navigator'),
    c('Nature', 'Quiet time in nature restores tired minds.', 'nature'),
    c('Nightingale', 'A nightingale sings softly before dawn breaks.', 'nightingale'),
  ],
  O: [
    c('Observatory', 'Astronomers scan distant moons from the observatory.', 'observatory'),
    c('Orchestra', 'Violins and drums blend inside the orchestra.', 'orchestra'),
    c('Orbit', 'Earth finishes one solar orbit every year.', 'orbit'),
    c('Oasis', 'Cool palms shade a peaceful desert oasis.', 'oasis'),
  ],
  P: [
    c('Pirate', 'The silly pirate only hunts for library books.', 'pirate'),
    c('Planet', 'Rings of ice circle the golden planet.', 'planet'),
    c('Prism', 'A glass prism casts a bright rainbow arc.', 'prism'),
    c('Pendulum', 'The brass pendulum swings in steady rhythm.', 'pendulum'),
  ],
  Q: [
    c('Quest', 'Our clever team begins a riddle quest.', 'quest'),
    c('Quartz', 'Clear quartz crystals glitter in river gravel.', 'quartz'),
    c('Question', 'Every great discovery begins with one question.', 'question'),
    c('Quartet', 'A string quartet practiced beneath the oak.', 'quartet'),
  ],
  R: [
    c('Radar', 'Radar waves track distant clouds and rain.', 'radar'),
    c('Refraction', 'Refraction bends sunlight inside a glass of water.', 'refraction'),
    c('Reservoir', 'A mountain reservoir stores clean drinking water.', 'reservoir'),
    c('Resilience', 'Resilience helps builders bounce back and try again.', 'resilience'),
  ],
  S: [
    c('Satellite', 'A silver satellite sends weather photos downward.', 'satellite'),
    c('Symphony', 'Every instrument shines inside the grand symphony.', 'symphony'),
    c('Stargazer', 'A patient stargazer sketches rising constellations.', 'stargazer'),
    c('Sanctuary', 'The island sanctuary protects nesting sea birds.', 'sanctuary'),
  ],
  T: [
    c('Telescope', 'Aim the brass telescope toward bright Jupiter.', 'telescope'),
    c('Tide', 'The moon’s pull raises each daily ocean tide.', 'tide'),
    c('Treasure', 'Kindness is a lasting treasure worth sharing.', 'treasure'),
    c('Terrain', 'Hikers wore sturdy boots over rocky terrain.', 'terrain'),
  ],
  U: [
    c('Universe', 'The vast universe holds billions of bright galaxies.', 'universe'),
    c('Underground', 'Tree roots weave quietly underground for strength.', 'underground'),
    c('Upward', 'Warm air floats upward lifting colorful kites.', 'upward'),
    c('Unity', 'Strong unity turns small teams into champions.', 'unity'),
  ],
  V: [
    c('Volcano', 'Hot steam rises above the sleeping volcano.', 'volcano'),
    c('Voyage', 'Brave sailors charted an ambitious sea voyage.', 'voyage'),
    c('Velocity', 'Measure a rolling marble’s velocity down the ramp.', 'velocity'),
    c('Village', 'Lanterns glow warmly across the hillside village.', 'village'),
  ],
  W: [
    c('Waterfall', 'Cool mist sparkles beside the tall waterfall.', 'waterfall'),
    c('Wilderness', 'Protect untouched wilderness for future explorers.', 'wilderness'),
    c('Windmill', 'A wooden windmill turns steadily in coastal wind.', 'windmill'),
    c('Wisdom', 'Listening carefully builds quiet everyday wisdom.', 'wisdom'),
  ],
  X: [
    c('Xenon', 'Blue xenon lamps shine bright inside theaters.', 'xenon'),
    c('Xanthic', 'Xanthic petals glow in warm golden yellow.', 'xanthic'),
    c('Xylem', 'Tiny xylem tubes carry water up tree trunks.', 'xylem'),
    c('Xylograph', 'Artists carve pictures to print a xylograph.', 'xylograph'),
  ],
  Y: [
    c('Yacht', 'The white yacht glides gently past the buoy.', 'yacht'),
    c('Yearbook', 'Friends sign joyful notes inside the yearbook.', 'yearbook'),
    c('Yonder', 'Look yonder where the rainbow touches the ridge.', 'yonder'),
    c('Youthful', 'A youthful curiosity makes learning feel magical.', 'youthful'),
  ],
  Z: [
    c('Zodiac', 'Ancient storytellers traced constellations along the zodiac.', 'zodiac'),
    c('Zoologist', 'A zoologist studies how river otters swim and play.', 'zoologist'),
    c('Zenith', 'At noon the bright sun climbs toward its zenith.', 'zenith'),
    c('Zealous', 'Zealous readers eagerly finish the whole chapter series.', 'zealous'),
  ],
};

export const AZ_WORD_CARDS: Record<AgeGroupId, LetterMap> = {
  ages_3_4: BEGINNER_CARDS,
  ages_5_7: ADVANCED_CARDS,
  ages_8_10: MASTER_CARDS,
};

export function getWordCards(ageGroup: AgeGroupId, letter: string): AzWordCard[] {
  return AZ_WORD_CARDS[ageGroup]?.[letter.toUpperCase()] || [];
}
