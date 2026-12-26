import { WATERCOLOR_IMAGES } from '../assets/watercolor';
import type { AgeGroupId, VoiceMood } from '../types';

export interface CharacterFriend {
  id: string;
  name: string;
  role: string;
  ageGroup: AgeGroupId;
  image: string;
  mood: VoiceMood;
  greeting: string;
  funTrait: string;
  accentIndex: 0 | 1 | 2 | 3 | 4;
}

export const CHARACTER_FRIENDS: CharacterFriend[] = [
  {
    id: 'fern',
    name: 'Fern the Fawn',
    role: 'Meadow Listener',
    ageGroup: 'ages_3_4',
    image: WATERCOLOR_IMAGES.charFernFawn,
    mood: 'gentle',
    greeting: 'Hello, little friend! Listen softly by the stream, and let us whisper new English words together.',
    funTrait: 'Loves morning ripples and fireflies',
    accentIndex: 1,
  },
  {
    id: 'barnaby',
    name: 'Barnaby Bear',
    role: 'Silly Explorer',
    ageGroup: 'ages_3_4',
    image: WATERCOLOR_IMAGES.charBarnabyBear,
    mood: 'silly',
    greeting: 'Hiya! Sniff, sniff, Achoo! Ready to giggle and bounce through big bouncy letters today?',
    funTrait: 'Sneezes near pink wildflowers',
    accentIndex: 3,
  },
  {
    id: 'ducky',
    name: 'Ducky Splash',
    role: 'Puddle Captain',
    ageGroup: 'ages_3_4',
    image: WATERCOLOR_IMAGES.charDuckyBoots,
    mood: 'excited',
    greeting: 'Quack, quack, hooray! Put on your blue boots and splash into a brand-new story with me!',
    funTrait: 'Never skips a shiny puddle',
    accentIndex: 2,
  },
  {
    id: 'pip',
    name: 'Chef Pip',
    role: 'Cookie Baker',
    ageGroup: 'ages_5_7',
    image: WATERCOLOR_IMAGES.charPipPenguin,
    mood: 'excited',
    greeting: 'Welcome to my sunny bakery! Fresh honey cookies and playful phonics words are ready right now!',
    funTrait: 'Bakes cookies every Friday morning',
    accentIndex: 0,
  },
  {
    id: 'hoot',
    name: 'Professor Hoot',
    role: 'Story Teacher',
    ageGroup: 'ages_5_7',
    image: WATERCOLOR_IMAGES.charProfessorHoot,
    mood: 'story',
    greeting: 'Hoot, hoot! Open your favorite chapter, adjust your spectacles, and let the magic words leap off the page!',
    funTrait: 'Keeps a singing sock puppet',
    accentIndex: 4,
  },
  {
    id: 'finn',
    name: 'Finn the Fox',
    role: 'Canyon Pathfinder',
    ageGroup: 'ages_8_10',
    image: WATERCOLOR_IMAGES.charCanyonExplorer,
    mood: 'curious',
    greeting: 'Check your compass, explorer! Can you solve the riddle of the echoing canyon before sundown?',
    funTrait: 'Times echoes with his pocket watch',
    accentIndex: 3,
  },
  {
    id: 'tali',
    name: 'Captain Tali',
    role: 'Fossil Detective',
    ageGroup: 'ages_8_10',
    image: WATERCOLOR_IMAGES.charFossilPrism,
    mood: 'story',
    greeting: 'Every seashell holds a story millions of years old. Hold this prism up and watch the rainbow reveal its secret!',
    funTrait: 'Collects spiral fossils and prisms',
    accentIndex: 1,
  },
  {
    id: 'nova',
    name: 'Nova & Spike',
    role: 'Stargazer Duo',
    ageGroup: 'ages_8_10',
    image: WATERCOLOR_IMAGES.charTelescopeClub,
    mood: 'curious',
    greeting: 'Look through the brass telescope! Tonight a sparkling comet is racing across the indigo forest sky!',
    funTrait: 'Sketches star maps by lantern light',
    accentIndex: 4,
  },
];

export interface BadgeItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  check: (stats: {
    stars: number;
    heardAz: number;
    learnedWords: number;
    completedStories: number;
    savedWords: number;
  }) => boolean;
}

export const STORYBOOK_BADGES: BadgeItem[] = [
  {
    id: 'first_ripple',
    title: 'First Ripple',
    desc: 'Earn your very first star',
    image: WATERCOLOR_IMAGES.charFernFawn,
    check: (s) => s.stars >= 1,
  },
  {
    id: 'ant_marcher',
    title: 'Letter Explorer',
    desc: 'Listen to 5 A–Z sentences',
    image: WATERCOLOR_IMAGES.charAntsApples,
    check: (s) => s.heardAz >= 5,
  },
  {
    id: 'cookie_pal',
    title: 'Word Baker',
    desc: 'Learn 3 topic words',
    image: WATERCOLOR_IMAGES.charPipPenguin,
    check: (s) => s.learnedWords >= 3,
  },
  {
    id: 'story_owl',
    title: 'Story Listener',
    desc: 'Finish 1 story check',
    image: WATERCOLOR_IMAGES.charProfessorHoot,
    check: (s) => s.completedStories >= 1,
  },
  {
    id: 'star_collector',
    title: 'Star Stargazer',
    desc: 'Collect 10 glowing stars',
    image: WATERCOLOR_IMAGES.charTelescopeClub,
    check: (s) => s.stars >= 10,
  },
  {
    id: 'notebook_fox',
    title: 'Curiosity Keeper',
    desc: 'Save 3 words to Notebook',
    image: WATERCOLOR_IMAGES.charCanyonExplorer,
    check: (s) => s.savedWords >= 3,
  },
];
