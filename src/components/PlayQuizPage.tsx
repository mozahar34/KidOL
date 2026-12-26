import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Star, Volume2 } from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import type { UiStrings } from '../data/localization';
import type { AccentCode, AgeGroupId, LangCode } from '../types';
import { playSuccessChime, speakText } from '../utils/audio';
import { buildQuizQuestions } from '../utils/quizEngine';
import { AgeSwitcher } from './AgeSwitcher';

interface PlayQuizPageProps {
  ageGroup: AgeGroupId;
  topicId: string | null;
  lang: LangCode;
  accent: AccentCode;
  t: UiStrings;
  onChangeAge: (next: AgeGroupId) => void;
  onEarnStar: () => void;
  onClearTopic: () => void;
}

export const PlayQuizPage: React.FC<PlayQuizPageProps> = ({
  ageGroup,
  topicId,
  lang,
  accent,
  t,
  onChangeAge,
  onEarnStar,
  onClearTopic,
}) => {
  const [seed, setSeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [sessionStars, setSessionStars] = useState(0);

  const questions = useMemo(
    () => buildQuizQuestions(ageGroup, topicId, seed),
    [ageGroup, topicId, seed]
  );

  useEffect(() => {
    setIdx(0);
    setStatus('idle');
    setPickedKey(null);
    setPlacedIndices([]);
    setSessionStars(0);
  }, [ageGroup, topicId, seed]);

  const current = questions[idx];
  const finished = idx >= questions.length;

  const markCorrect = (key: string) => {
    setPickedKey(key);
    if (status !== 'correct') {
      setStatus('correct');
      setSessionStars((s) => s + 1);
      onEarnStar();
      playSuccessChime();
    }
  };

  const markRetry = (key: string) => {
    setPickedKey(key);
    setStatus('retry');
  };

  const handleNext = () => {
    setIdx((i) => i + 1);
    setStatus('idle');
    setPickedKey(null);
    setPlacedIndices([]);
  };

  const handlePlayAgain = () => {
    onClearTopic();
    setSeed((s) => s + 1);
  };

  const badgeLabel = (() => {
    if (!current) return '';
    switch (current.type) {
      case 'pictureListen':
        return t.quizBadgePicListen;
      case 'azMatch':
        return t.quizBadgeAzMatch;
      case 'gapFill':
        return t.quizBadgeGapFill;
      case 'pictureToSentence':
        return t.quizBadgePicSentence;
      case 'readingComp':
        return t.quizBadgeReading;
      case 'contextChoice':
        return t.quizBadgeContext;
      case 'wordOrder':
        return t.quizBadgeWordOrder;
    }
  })();

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] text-[#242124] m-0">
            {t.playPageTitle}
          </h1>
          <p className="text-[#534C52] mt-1 m-0">{t.playPageSubtitle}</p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#945C00] tabular-nums">
          <Star className="w-4 h-4 fill-[#F6B72B] text-[#945C00]" aria-hidden="true" />
          +{sessionStars}
        </div>
      </div>

      <AgeSwitcher
        ageGroup={ageGroup}
        lang={lang}
        onChange={(next) => {
          onClearTopic();
          onChangeAge(next);
        }}
        compact
      />

      <div className="max-w-3xl mx-auto">
        {finished ? (
          <div className="bg-white border border-[#E6DAC8] rounded-[30px] p-10 text-center space-y-4 shadow-[0_10px_28px_rgba(36,33,36,0.06)]">
            <ArtIcon artId="star" className="w-28 h-28 mx-auto" />
            <h2 className="font-display font-bold text-3xl text-[#242124] m-0">
              {t.quizDoneTitle}
            </h2>
            <p className="text-[#534C52] m-0">{t.quizDoneBody}</p>
            <div className="font-display font-bold text-2xl text-[#945C00] tabular-nums">
              +{sessionStars} {t.starsLabel}
            </div>
            <button
              type="button"
              onClick={handlePlayAgain}
              className="btn-press inline-flex items-center gap-2 min-h-[50px] px-7 py-3 rounded-2xl bg-[#147A58] text-white font-extrabold cursor-pointer shadow-[0_4px_0_#0E5C42]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t.playAgainBtn}
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#E6DAC8] rounded-[30px] p-6 md:p-8 shadow-[0_10px_28px_rgba(36,33,36,0.06)] space-y-5">
            {/* Progress & badge */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-[#265EC4]">{badgeLabel}</span>
              <span className="text-xs font-bold text-[#6B6369] tabular-nums">
                {idx + 1} / {questions.length}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F0E7D8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2BB888] transition-all duration-300"
                style={{ width: `${((idx + (status === 'correct' ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>

            {/* Listen helper */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() =>
                  speakText(current.spokenText, {
                    accent,
                    rate: 0.9,
                    mood: current.type === 'readingComp' ? 'story' : 'word',
                  })
                }
                className="btn-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-2xl bg-[#E8F1FF] text-[#103470] font-bold text-sm cursor-pointer hover:brightness-95"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                {t.readJokeBtn}
              </button>
            </div>

            {/* Mode 1: Picture Match / Listen Word (Ages 3–4) */}
            {current.type === 'pictureListen' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">
                  {current.isListenFirst ? t.promptListenWord : t.promptTapPic}
                </p>
                {!current.isListenFirst && (
                  <div className="font-en-display font-bold text-5xl text-[#C63F2C]">
                    {current.targetWord.word}
                  </div>
                )}
                <div className="grid grid-cols-3 gap-3.5 pt-2">
                  {current.options.map((opt) => {
                    const right = status === 'correct' && opt.id === current.targetWord.id;
                    const retry = status === 'retry' && pickedKey === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          opt.id === current.targetWord.id ? markCorrect(opt.id) : markRetry(opt.id)
                        }
                        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4 min-h-[140px] cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        <ArtIcon artId={opt.artwork} className="w-28 h-28 md:w-36 md:h-36" label={opt.word} />
                        <span className="font-en-display font-bold text-lg">{opt.word}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 2: A–Z Alliteration Letter Sound */}
            {current.type === 'azMatch' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptAzMatch}</p>
                <div className="bg-[#F8F1E6] rounded-2xl p-5 font-en-display font-bold text-2xl text-[#242124]">
                  {current.targetEntry.sentence.replace(
                    new RegExp(`\\b${current.targetEntry.letter}`, 'gi'),
                    '_'
                  )}
                </div>
                <div className="grid grid-cols-3 gap-3.5">
                  {current.options.map((opt) => {
                    const right = status === 'correct' && opt.letter === current.targetEntry.letter;
                    const retry = status === 'retry' && pickedKey === opt.letter;
                    return (
                      <button
                        key={opt.letter}
                        type="button"
                        onClick={() =>
                          opt.letter === current.targetEntry.letter
                            ? markCorrect(opt.letter)
                            : markRetry(opt.letter)
                        }
                        className={`rounded-2xl border-2 py-6 font-en-display font-bold text-5xl cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt.letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 3: Gap Fill (Ages 5–7) */}
            {current.type === 'gapFill' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptGapFill}</p>
                <div className="bg-[#F8F1E6] rounded-2xl p-5 font-en-content text-xl font-bold text-[#242124]">
                  {current.beforeBlank}
                  <span className="inline-block min-w-[90px] px-2 border-b-2 border-dashed border-[#265EC4] text-[#265EC4]">
                    {status === 'correct' ? current.targetWord.word : '_____'}
                  </span>
                  {current.afterBlank}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {current.options.map((opt) => {
                    const right = status === 'correct' && opt.id === current.targetWord.id;
                    const retry = status === 'retry' && pickedKey === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          opt.id === current.targetWord.id ? markCorrect(opt.id) : markRetry(opt.id)
                        }
                        className={`rounded-2xl border-2 py-4 px-5 font-en-display font-bold text-xl cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt.word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 4: Picture to Sentence (Ages 5–7) */}
            {current.type === 'pictureToSentence' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptPicSentence}</p>
                <div className="w-28 h-28 mx-auto rounded-3xl bg-[#FFF4D6] p-3 flex items-center justify-center">
                  <ArtIcon artId={current.targetWord.artwork} className="w-full h-full" />
                </div>
                <div className="space-y-2.5 text-left">
                  {current.sentenceOptions.map((opt) => {
                    const right = status === 'correct' && opt.id === current.targetWord.id;
                    const retry = status === 'retry' && pickedKey === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          opt.id === current.targetWord.id ? markCorrect(opt.id) : markRetry(opt.id)
                        }
                        className={`w-full text-left rounded-2xl border-2 px-5 py-3.5 font-en-content font-bold text-base cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt.example}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 5: Reading Comprehension (Ages 8–10) */}
            {current.type === 'readingComp' && (
              <div className="space-y-4">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptReading}</p>
                <div className="bg-[#F8F1E6] rounded-2xl p-5 space-y-2 font-en-content text-base text-[#242124]">
                  <div className="font-en-display font-bold text-xl">{current.story.title}</div>
                  {current.story.paragraphs.map((p, i) => (
                    <p key={i} className="story-paragraph m-0">
                      {p}
                    </p>
                  ))}
                </div>
                <p className="font-en-content font-bold text-base text-[#242124] m-0">
                  {current.story.question}
                </p>
                <div className="space-y-2.5">
                  {current.options.map((opt, oIdx) => {
                    const right = status === 'correct' && oIdx === current.correctIndex;
                    const retry = status === 'retry' && pickedKey === String(oIdx);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          oIdx === current.correctIndex
                            ? markCorrect(String(oIdx))
                            : markRetry(String(oIdx))
                        }
                        className={`w-full text-left rounded-2xl border-2 px-5 py-3.5 font-en-content font-bold text-sm cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 6: Context Choice (Ages 8–10) */}
            {current.type === 'contextChoice' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptContext}</p>
                <div className="bg-[#F8F1E6] rounded-2xl p-5 font-en-content font-bold text-xl text-[#242124]">
                  {current.clueSentence}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {current.options.map((opt) => {
                    const right = status === 'correct' && opt.id === current.targetWord.id;
                    const retry = status === 'retry' && pickedKey === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          opt.id === current.targetWord.id ? markCorrect(opt.id) : markRetry(opt.id)
                        }
                        className={`rounded-2xl border-2 py-4 px-4 font-en-display font-bold text-lg cursor-pointer transition-colors ${
                          right
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : retry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-[#FFFBF5] border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt.word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode 7: Word Order Sentence Builder (Ages 8–10) */}
            {current.type === 'wordOrder' && (
              <div className="space-y-4 text-center">
                <p className="font-bold text-lg text-[#242124] m-0">{t.promptWordOrder}</p>
                <div className="w-24 h-24 mx-auto rounded-2xl bg-[#F0EDFF] p-2.5 flex items-center justify-center">
                  <ArtIcon artId={current.artwork} className="w-full h-full" />
                </div>

                {/* Drop tray */}
                <div className="min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed border-[#CBBBA4] bg-[#FFFBF5] flex flex-wrap items-center justify-center gap-2">
                  {placedIndices.length === 0 ? (
                    <span className="text-sm text-[#6B6369]">{t.promptWordOrder}</span>
                  ) : (
                    placedIndices.map((sIdx) => (
                      <button
                        key={`placed-${sIdx}`}
                        type="button"
                        onClick={() => {
                          setPlacedIndices((p) => p.filter((x) => x !== sIdx));
                          setStatus('idle');
                        }}
                        className="px-4 py-2 rounded-xl bg-[#F0EDFF] border-2 border-[#C7BBF5] text-[#2D1B73] font-en-display font-bold cursor-pointer"
                      >
                        {current.scrambledTokens[sIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* Word bank */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {current.scrambledTokens.map((tok, sIdx) => {
                    const used = placedIndices.includes(sIdx);
                    return (
                      <button
                        key={`bank-${sIdx}`}
                        type="button"
                        disabled={used}
                        onClick={() => {
                          setPlacedIndices((p) => [...p, sIdx]);
                          setStatus('idle');
                        }}
                        className="px-4 py-2.5 rounded-xl bg-[#E8F1FF] border-2 border-[#B6CCF5] text-[#103470] font-en-display font-bold cursor-pointer disabled:opacity-30"
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlacedIndices([]);
                      setStatus('idle');
                    }}
                    className="btn-press px-5 py-2.5 rounded-xl bg-white border border-[#CBBBA4] text-[#242124] font-bold text-sm cursor-pointer"
                  >
                    {t.clearBtn}
                  </button>
                  <button
                    type="button"
                    disabled={placedIndices.length !== current.targetTokens.length}
                    onClick={() => {
                      const built = placedIndices.map((i) => current.scrambledTokens[i]).join(' ');
                      const target = current.targetTokens.join(' ');
                      if (built === target) markCorrect('order');
                      else markRetry('order');
                    }}
                    className="btn-press px-6 py-2.5 rounded-xl bg-[#5B41C7] text-white font-bold text-sm cursor-pointer disabled:opacity-40"
                  >
                    {t.checkBtn}
                  </button>
                </div>
              </div>
            )}

            {/* Calm feedback banner */}
            {status !== 'idle' && (
              <div
                className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 font-bold text-sm ${
                  status === 'correct'
                    ? 'bg-[#E5F6EF] text-[#0A4733] border border-[#9AD9BE]'
                    : 'bg-[#FFF4D6] text-[#4A2E00] border border-[#F2D28B]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {status === 'correct' && <CheckCircle2 className="w-5 h-5" aria-hidden="true" />}
                  {status === 'correct' ? t.greatJob : t.tryAgain}
                </span>
                {status === 'correct' && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-press px-5 py-2 rounded-xl bg-[#147A58] text-white font-bold text-sm cursor-pointer"
                  >
                    {t.nextBtn}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
