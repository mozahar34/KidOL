import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Square, Star, Volume2 } from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import { isFullSceneImage, WATERCOLOR_BY_ART_ID } from '../assets/watercolor';
import type { UiStrings } from '../data/localization';
import { getStoriesByAge } from '../data/storiesAndFun';
import type { AccentCode, AgeGroupId, LangCode } from '../types';
import { getAccent } from '../utils/accentColors';
import { playSuccessChime, speakStoryWithEmotions, speakText, stopSpeaking } from '../utils/audio';
import { AgeSwitcher } from './AgeSwitcher';
import { ImageLightboxModal, type LightboxSubject } from './ImageLightboxModal';

interface StoriesPageProps {
  ageGroup: AgeGroupId;
  lang: LangCode;
  accent: AccentCode;
  completedStoryIds: string[];
  t: UiStrings;
  onChangeAge: (next: AgeGroupId) => void;
  onCompleteStory: (storyId: string) => void;
}

export const StoriesPage: React.FC<StoriesPageProps> = ({
  ageGroup,
  lang,
  accent,
  completedStoryIds,
  t,
  onChangeAge,
  onCompleteStory,
}) => {
  const stories = getStoriesByAge(ageGroup);
  const [speakingStoryId, setSpeakingStoryId] = useState<string | null>(null);
  const [activeReading, setActiveReading] = useState<{ storyId: string; paragraphIndex: number } | null>(
    null
  );
  const [answers, setAnswers] = useState<Record<string, { selected: number; correct: boolean }>>({});
  const [lightboxSubject, setLightboxSubject] = useState<LightboxSubject | null>(null);

  useEffect(() => {
    stopSpeaking();
    setSpeakingStoryId(null);
    setActiveReading(null);
    return () => {
      stopSpeaking();
    };
  }, [ageGroup]);

  const handleStop = () => {
    stopSpeaking();
    setSpeakingStoryId(null);
    setActiveReading(null);
  };

  const handleRead = (
    storyId: string,
    title: string,
    paragraphs: string[],
    rate = 0.9,
    startParagraphIndex?: number
  ) => {
    const key = rate < 0.75 ? `${storyId}_slow` : storyId;
    setSpeakingStoryId(key);
    setActiveReading({ storyId, paragraphIndex: startParagraphIndex ?? -1 });
    speakStoryWithEmotions(title, paragraphs, {
      accent,
      rate,
      startParagraphIndex,
      onParagraphIndex: (idx) => {
        if (idx === -1) {
          setActiveReading(null);
        } else {
          setActiveReading({ storyId, paragraphIndex: idx });
        }
      },
      onEnd: () => {
        setSpeakingStoryId(null);
        setActiveReading(null);
      },
    });
  };

  const handlePickAnswer = (storyId: string, optionIdx: number, correctIdx: number) => {
    const isCorrect = optionIdx === correctIdx;
    setAnswers((prev) => ({ ...prev, [storyId]: { selected: optionIdx, correct: isCorrect } }));
    if (isCorrect) {
      playSuccessChime();
      onCompleteStory(storyId);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-7">
      <div>
        <h1 className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] text-[#242124] m-0">
          {t.storiesPageTitle}
        </h1>
        <p className="text-[#534C52] mt-1 m-0">{t.storiesPageSubtitle}</p>
      </div>

      <AgeSwitcher ageGroup={ageGroup} lang={lang} onChange={onChangeAge} compact />

      <div className="space-y-6">
        {stories.map((story) => {
          const ac = getAccent(story.accentIndex);
          const done = completedStoryIds.includes(story.id);
          const result = answers[story.id];
          const fullText = `${story.title}. ${story.paragraphs.join(' ')}`;
          const isThisStoryPlaying =
            speakingStoryId === story.id || speakingStoryId === `${story.id}_slow`;

          return (
            <article
              key={story.id}
              className="bg-white border border-[#E6DAC8] rounded-[28px] p-6 md:p-8 shadow-[0_6px_22px_rgba(36,33,36,0.05)] space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxSubject({
                        title: story.title,
                        subtitle: `${story.themeLabel} · ${story.readingTime}`,
                        description: story.paragraphs[0],
                        artId: story.artwork,
                        softBg: ac.soft,
                        accentHex: ac.main,
                        spokenText: fullText,
                        listenLabel: t.readAloudBtn,
                      })
                    }
                    aria-label={`View larger illustration for ${story.title}`}
                    className={
                      isFullSceneImage(WATERCOLOR_BY_ART_ID[story.artwork])
                        ? 'w-44 md:w-64 aspect-[4/3] rounded-[22px] overflow-hidden shrink-0 flex items-center justify-center cursor-zoom-in transition-transform hover:scale-[1.03]'
                        : 'w-36 h-36 md:w-48 md:h-48 rounded-[24px] p-2 shrink-0 flex items-center justify-center cursor-zoom-in transition-transform hover:scale-[1.03]'
                    }
                    style={{ backgroundColor: ac.soft }}
                  >
                    <ArtIcon artId={story.artwork} className="w-full h-full" label={story.title} />
                  </button>
                  <div>
                    <div className="text-xs font-bold text-[#6B6369]">
                      {story.themeLabel} · {story.readingTime}
                    </div>
                    <h2 className="font-en-display font-bold text-2xl md:text-3xl text-[#242124] m-0 mt-0.5">
                      {story.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {done && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#147A58] mr-2">
                      <Star className="w-4 h-4 fill-[#F6B72B] text-[#945C00]" aria-hidden="true" />
                      {t.storyDoneBadge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRead(story.id, story.title, story.paragraphs, 0.9)}
                    className={`btn-press inline-flex items-center gap-2 min-h-[46px] px-5 py-2 rounded-2xl text-white font-bold text-sm cursor-pointer ${
                      speakingStoryId === story.id ? 'speaking-pulse' : ''
                    }`}
                    style={{ backgroundColor: ac.main, boxShadow: `0 3px 0 ${ac.lip}` }}
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    {speakingStoryId === story.id ? t.listeningNow : t.readAloudBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRead(story.id, story.title, story.paragraphs, 0.68)}
                    className={`btn-press inline-flex items-center gap-1.5 min-h-[46px] px-4 py-2 rounded-2xl bg-[#FFFBF5] border border-[#CBBBA4] text-[#242124] font-bold text-sm cursor-pointer hover:bg-[#F8F1E6] ${
                      speakingStoryId === `${story.id}_slow` ? 'speaking-pulse' : ''
                    }`}
                  >
                    <Clock className="w-4 h-4 text-[#265EC4]" aria-hidden="true" />
                    {t.listenSlow}
                  </button>
                  {isThisStoryPlaying && (
                    <button
                      type="button"
                      onClick={handleStop}
                      aria-label={`Stop reading ${story.title}`}
                      className="btn-press inline-flex items-center gap-1.5 min-h-[46px] px-4 py-2 rounded-2xl bg-[#FFF1EE] border border-[#D95D48] text-[#8E2A1B] font-bold text-sm cursor-pointer hover:bg-[#FFE3DD]"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      Stop
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4 w-full">
                {story.paragraphs.map((para, idx) => {
                  const isActivePara =
                    activeReading?.storyId === story.id && activeReading.paragraphIndex === idx;
                  return (
                    <p
                      key={idx}
                      role="button"
                      tabIndex={0}
                      aria-label={`Read paragraph ${idx + 1} of ${story.title}`}
                      onClick={() => handleRead(story.id, story.title, story.paragraphs, 0.9, idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleRead(story.id, story.title, story.paragraphs, 0.9, idx);
                        }
                      }}
                      title="Click to read from this paragraph"
                      className={`story-paragraph text-[#242124] m-0 rounded-2xl px-3.5 py-2.5 -mx-3.5 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E09A12] ${
                        isActivePara
                          ? 'bg-[#FFF4D6] border-l-4 border-[#E09A12]'
                          : 'hover:bg-[#FFFBF5]'
                      }`}
                    >
                      {para}
                    </p>
                  );
                })}
              </div>

              <div className="text-sm text-[#534C52]">
                <strong className="text-[#242124]">{t.focusWordsLabel}:</strong>{' '}
                {story.focusWords.join(' · ')}
              </div>

              <div className="bg-[#FFFBF5] border border-[#E6DAC8] rounded-2xl p-5 space-y-3">
                <div className="text-xs font-extrabold text-[#6B6369]">{t.quickCheckLabel}</div>
                <p className="font-en-content font-bold text-base text-[#242124] m-0">
                  {story.question}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {story.options.map((opt, oIdx) => {
                    const picked = result?.selected === oIdx;
                    const showRight = picked && result?.correct;
                    const showRetry = picked && !result?.correct;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePickAnswer(story.id, oIdx, story.correctIndex)}
                        className={`text-left px-4 py-3 rounded-xl border-2 font-en-content font-bold text-sm cursor-pointer transition-colors ${
                          showRight
                            ? 'bg-[#E5F6EF] border-[#147A58] text-[#0A4733]'
                            : showRetry
                            ? 'bg-[#FFF4D6] border-[#F6B72B] text-[#4A2E00]'
                            : 'bg-white border-[#CBBBA4] text-[#242124] hover:border-[#265EC4]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {result && (
                  <p
                    className={`text-sm font-bold flex items-center gap-1.5 m-0 pt-1 ${
                      result.correct ? 'text-[#147A58]' : 'text-[#945C00]'
                    }`}
                  >
                    {result.correct && <CheckCircle2 className="w-4 h-4" aria-hidden="true" />}
                    {result.correct ? t.storyRight : t.storyRetry}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <ImageLightboxModal
        subject={lightboxSubject}
        onClose={() => setLightboxSubject(null)}
        onListen={(text) => {
          const match = stories.find((s) => s.title === lightboxSubject?.title);
          if (match) {
            handleRead(match.id, match.title, match.paragraphs, 0.9);
          } else {
            speakText(text, { accent, rate: 0.9, mood: 'story' });
          }
        }}
      />
    </div>
  );
};
