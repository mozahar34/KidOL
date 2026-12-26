import { getAzByAge } from '../data/azData';
import { getStoriesByAge } from '../data/storiesAndFun';
import { findTopic, getWordsByAge } from '../data/topicsData';
import type { AgeGroupId, QuizQuestion } from '../types';

function stableHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function tokenizeSentence(sentence: string): string[] {
  return sentence.trim().split(/\s+/).filter(Boolean);
}

export function cleanWordToken(token: string): string {
  return token.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
}

export function checkAlliteration(letter: string, sentence: string): boolean {
  const target = letter.toUpperCase();
  const tokens = tokenizeSentence(sentence);
  if (!tokens.length) return false;
  return tokens.every((tok) => {
    const cleaned = cleanWordToken(tok);
    return cleaned.length > 0 && cleaned[0].toUpperCase() === target;
  });
}

const VOYAGER_BUILDERS = [
  { artwork: 'telescope', tokens: ['Our', 'bright', 'telescope', 'reveals', 'distant', 'comets.'] },
  { artwork: 'compass', tokens: ['The', 'brass', 'compass', 'points', 'north', 'steadily.'] },
  { artwork: 'diamond', tokens: ['Every', 'glass', 'prism', 'splits', 'sunny', 'light.'] },
  { artwork: 'lantern', tokens: ['Warm', 'lanterns', 'glow', 'above', 'the', 'harbor.'] },
  { artwork: 'octopus', tokens: ['Colorful', 'coral', 'reefs', 'shelter', 'ocean', 'life.'] },
  { artwork: 'astronaut', tokens: ['Curious', 'teamwork', 'solves', 'every', 'clever', 'puzzle.'] },
];

export function buildQuizQuestions(
  ageGroup: AgeGroupId,
  topicId: string | null = null,
  seed = 0
): QuizQuestion[] {
  const fallbackPool = getWordsByAge(ageGroup);
  const scoped = topicId ? findTopic(topicId) : undefined;
  const poolWords =
    scoped && scoped.ageGroup === ageGroup && scoped.items.length ? scoped.items : fallbackPool;

  const pickDistractors = <T extends { id: string }>(
    list: T[],
    target: T,
    count: number,
    offset: number
  ): T[] => {
    const others = list.filter((item) => item.id !== target.id);
    if (!others.length) return [];
    const rotated = [
      ...others.slice((offset * 3 + seed * 2) % others.length),
      ...others.slice(0, (offset * 3 + seed * 2) % others.length),
    ];
    return rotated.slice(0, Math.min(count, rotated.length));
  };

  const sortDeterministic = <T extends { id: string }>(items: T[], idx: number, mult: number): T[] =>
    [...items].sort(
      (a, b) =>
        ((stableHash(a.id) + idx * mult + seed * 7) % 97) -
        ((stableHash(b.id) + idx * mult + seed * 7) % 97)
    );

  // Ages 3–4 (Sprouts): Picture Match + Listen Word + A–Z First-Letter Sound
  if (ageGroup === 'ages_3_4') {
    const questions: QuizQuestion[] = [];
    const azPool = getAzByAge('ages_3_4');
    const offset = seed % Math.max(1, poolWords.length);
    const chosenWords = [...poolWords.slice(offset), ...poolWords].slice(0, 4);

    chosenWords.forEach((target, idx) => {
      const options = sortDeterministic(
        [target, ...pickDistractors(fallbackPool, target, 2, idx)],
        idx,
        19
      );
      questions.push({
        type: 'pictureListen',
        id: `q34_pic_${target.id}_${idx}_${seed}`,
        spokenText: target.word,
        targetWord: target,
        options,
        isListenFirst: idx % 2 === 1,
      });
    });

    const azTarget = azPool[(seed * 5) % azPool.length];
    const azDistractors = azPool
      .filter((e) => e.letter !== azTarget.letter)
      .slice((seed * 3) % (azPool.length - 3), ((seed * 3) % (azPool.length - 3)) + 2);
    questions.push({
      type: 'azMatch',
      id: `q34_az_${azTarget.letter}_${seed}`,
      spokenText: azTarget.sentence,
      targetEntry: azTarget,
      options: [azTarget, ...azDistractors].sort((a, b) => a.letter.localeCompare(b.letter)),
    });

    return questions;
  }

  // Ages 5–7 (Builders): Gap-Fill + Picture-to-Sentence + A–Z Sound
  if (ageGroup === 'ages_5_7') {
    const questions: QuizQuestion[] = [];
    const gapPool = poolWords.filter((w) => w.gapBefore);
    const source = gapPool.length ? gapPool : poolWords;
    const offset = seed % Math.max(1, source.length);
    const chosen = [...source.slice(offset), ...source].slice(0, 4);

    chosen.forEach((target, idx) => {
      const options = sortDeterministic(
        [target, ...pickDistractors(fallbackPool, target, 2, idx + 1)],
        idx,
        23
      );
      if (idx % 2 === 0) {
        questions.push({
          type: 'gapFill',
          id: `q57_gap_${target.id}_${idx}_${seed}`,
          spokenText: target.example,
          beforeBlank: target.gapBefore || 'Look at the ',
          afterBlank: target.gapAfter || '.',
          targetWord: target,
          options,
        });
      } else {
        questions.push({
          type: 'pictureToSentence',
          id: `q57_pic_${target.id}_${idx}_${seed}`,
          spokenText: target.example,
          targetWord: target,
          sentenceOptions: options,
        });
      }
    });

    const azPool = getAzByAge('ages_5_7');
    const azTarget = azPool[(seed * 4 + 2) % azPool.length];
    const azDistractors = azPool
      .filter((e) => e.letter !== azTarget.letter)
      .slice((seed * 2) % (azPool.length - 3), ((seed * 2) % (azPool.length - 3)) + 2);
    questions.push({
      type: 'azMatch',
      id: `q57_az_${azTarget.letter}_${seed}`,
      spokenText: azTarget.sentence,
      targetEntry: azTarget,
      options: [azTarget, ...azDistractors].sort((a, b) => a.letter.localeCompare(b.letter)),
    });

    return questions;
  }

  // Ages 8–10 (Voyagers): Reading Comp + Context Choice + Word Order Builder
  const questions: QuizQuestion[] = [];
  const stories = getStoriesByAge('ages_8_10');
  const story = stories[seed % stories.length];
  if (story) {
    questions.push({
      type: 'readingComp',
      id: `q810_read_${story.id}_${seed}`,
      spokenText: `${story.title}. ${story.paragraphs.join(' ')}`,
      story,
      options: story.options,
      correctIndex: story.correctIndex,
    });
  }

  const offset = seed % Math.max(1, poolWords.length);
  const ctxChosen = [...poolWords.slice(offset), ...poolWords].slice(0, 2);
  ctxChosen.forEach((target, idx) => {
    const clue = target.example.replace(new RegExp(escapeRegExp(target.word), 'i'), '_____');
    const options = sortDeterministic(
      [target, ...pickDistractors(fallbackPool, target, 3, idx + 2)],
      idx,
      17
    );
    questions.push({
      type: 'contextChoice',
      id: `q810_ctx_${target.id}_${idx}_${seed}`,
      spokenText: target.example,
      clueSentence: clue,
      targetWord: target,
      options,
    });
  });

  const b1 = VOYAGER_BUILDERS[seed % VOYAGER_BUILDERS.length];
  const b2 = VOYAGER_BUILDERS[(seed + 3) % VOYAGER_BUILDERS.length];
  [b1, b2].forEach((tpl, bIdx) => {
    let scrambled = tpl.tokens
      .map((val, i) => ({ val, score: (i * 7 + bIdx * 5 + seed * 3) % 13 }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.val);
    if (scrambled.join(' ') === tpl.tokens.join(' ')) {
      scrambled = [...tpl.tokens].reverse();
    }
    questions.push({
      type: 'wordOrder',
      id: `q810_ord_${bIdx}_${seed}`,
      spokenText: tpl.tokens.join(' '),
      artwork: tpl.artwork,
      targetTokens: tpl.tokens,
      scrambledTokens: scrambled,
    });
  });

  return questions;
}
