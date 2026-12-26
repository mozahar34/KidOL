export type AgeGroupId = 'ages_3_4' | 'ages_5_7' | 'ages_8_10';

export type LangCode = 'en' | 'es' | 'pt' | 'it' | 'fr' | 'bn';

export type AccentCode = 'en-US' | 'en-GB';

export type VoiceMood = 'auto' | 'story' | 'excited' | 'silly' | 'curious' | 'gentle' | 'word' | 'celebrate';

export type TabId = 'home' | 'az' | 'topics' | 'stories' | 'fun' | 'play' | 'notebook';

export type AccentIndex = 0 | 1 | 2 | 3 | 4;

export type LocalizedText = Record<LangCode, string>;

export interface AgeGroupMeta {
  id: AgeGroupId;
  range: string;
  accentIndex: AccentIndex;
  badgeColor: string;
  softBg: string;
  accentHex: string;
  lipHex: string;
}

export interface AzWordCard {
  word: string;
  sentence: string;
  artwork: string;
}

export interface AzEntry {
  letter: string;
  ageGroup: AgeGroupId;
  headlineWord: string;
  phonics: string;
  soundCue: string;
  sentence: string;
  playTip: string;
  artwork: string;
  accentIndex: AccentIndex;
  words: AzWordCard[];
}

export type FeedbackCategory = 'idea' | 'content' | 'issue' | 'praise';

export interface ParentFeedbackItem {
  id: string;
  parentName: string;
  category: FeedbackCategory;
  level: 'all' | 'beginner' | 'advanced' | 'master';
  comment: string;
  helpfulCount: number;
  createdAt: string;
}

export interface VocabItem {
  id: string;
  word: string;
  phonics: string;
  ipa: string;
  pos: string;
  topicId: string;
  ageGroup: AgeGroupId;
  artwork: string;
  example: string;
  exampleTwo: string;
  fact: string;
  accentIndex: AccentIndex;
  swatch?: string;
  gapBefore?: string;
  gapAfter?: string;
}

export interface Topic {
  id: string;
  ageGroup: AgeGroupId;
  title: LocalizedText;
  subtitle: LocalizedText;
  artwork: string;
  accentIndex: AccentIndex;
  items: VocabItem[];
}

export interface Story {
  id: string;
  ageGroup: AgeGroupId;
  title: string;
  readingTime: string;
  artwork: string;
  themeLabel: string;
  paragraphs: string[];
  focusWords: string[];
  question: string;
  options: string[];
  correctIndex: number;
  accentIndex: AccentIndex;
}

export interface JokeItem {
  id: string;
  ageGroup: AgeGroupId;
  setup: string;
  punchline: string;
  artwork: string;
  category: string;
}

export interface RiddleItem {
  id: string;
  ageGroup: AgeGroupId;
  clue: string;
  hint: string;
  answer: string;
  artwork: string;
}

export interface TongueTwisterItem {
  id: string;
  ageGroup: AgeGroupId;
  title: string;
  phrase: string;
  tip: string;
  artwork: string;
}

export interface SillyFactItem {
  id: string;
  ageGroup: AgeGroupId;
  headline: string;
  detail: string;
  artwork: string;
}

export type QuizQuestion =
  | {
      type: 'pictureListen';
      id: string;
      spokenText: string;
      targetWord: VocabItem;
      options: VocabItem[];
      isListenFirst: boolean;
    }
  | {
      type: 'azMatch';
      id: string;
      spokenText: string;
      targetEntry: AzEntry;
      options: AzEntry[];
    }
  | {
      type: 'gapFill';
      id: string;
      spokenText: string;
      beforeBlank: string;
      afterBlank: string;
      targetWord: VocabItem;
      options: VocabItem[];
    }
  | {
      type: 'pictureToSentence';
      id: string;
      spokenText: string;
      targetWord: VocabItem;
      sentenceOptions: VocabItem[];
    }
  | {
      type: 'readingComp';
      id: string;
      spokenText: string;
      story: Story;
      options: string[];
      correctIndex: number;
    }
  | {
      type: 'contextChoice';
      id: string;
      spokenText: string;
      clueSentence: string;
      targetWord: VocabItem;
      options: VocabItem[];
    }
  | {
      type: 'wordOrder';
      id: string;
      spokenText: string;
      artwork: string;
      targetTokens: string[];
      scrambledTokens: string[];
    };

export interface UserProgress {
  lang: LangCode;
  accent: AccentCode;
  ageGroup: AgeGroupId;
  reducedMotion: boolean;
  stars: number;
  streakDays: number;
  lastActiveDate: string;
  learnedWordIds: string[];
  savedWordIds: string[];
  completedStoryIds: string[];
  heardAzKeys: string[]; // e.g. "ages_3_4:A"
}
