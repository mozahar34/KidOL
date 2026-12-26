import React from 'react';
import { Bookmark, Lock, Printer, Star, Volume2 } from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import { isFullSceneImage } from '../assets/watercolor';
import { STORYBOOK_BADGES } from '../data/charactersData';
import type { UiStrings } from '../data/localization';
import { findStory } from '../data/storiesAndFun';
import { findWord } from '../data/topicsData';
import type { AccentCode, TabId, UserProgress } from '../types';
import { getAccent } from '../utils/accentColors';
import { speakText } from '../utils/audio';

interface NotebookPageProps {
  progress: UserProgress;
  accent: AccentCode;
  t: UiStrings;
  onToggleSaved: (wordId: string) => void;
  onNavigate: (tab: TabId) => void;
  onPrintSheet: () => void;
}

export const NotebookPage: React.FC<NotebookPageProps> = ({
  progress,
  accent,
  t,
  onToggleSaved,
  onNavigate,
  onPrintSheet,
}) => {
  const savedWords = progress.savedWordIds
    .map((id) => findWord(id))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const doneStories = progress.completedStoryIds
    .map((id) => findStory(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const badgeStats = {
    stars: progress.stars,
    heardAz: progress.heardAzKeys.length,
    learnedWords: progress.learnedWordIds.length,
    completedStories: progress.completedStoryIds.length,
    savedWords: progress.savedWordIds.length,
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] text-[#242124] m-0">
            {t.notebookTitle}
          </h1>
          <p className="text-[#534C52] mt-1 m-0">{t.notebookSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onPrintSheet}
            className="btn-press inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white border-2 border-[#CBBBA4] text-[#242124] font-bold text-sm cursor-pointer hover:bg-[#F8F1E6]"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            {t.printSheetBtn}
          </button>
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E6DAC8] rounded-2xl p-5 text-center">
          <div className="font-display font-bold text-3xl text-[#945C00] tabular-nums">
            {progress.stars}
          </div>
          <div className="text-xs font-bold text-[#534C52] mt-1">{t.starsLabel}</div>
        </div>
        <div className="bg-white border border-[#E6DAC8] rounded-2xl p-5 text-center">
          <div className="font-display font-bold text-3xl text-[#C63F2C] tabular-nums">
            {progress.heardAzKeys.length}/78
          </div>
          <div className="text-xs font-bold text-[#534C52] mt-1">{t.azHeardLabel}</div>
        </div>
        <div className="bg-white border border-[#E6DAC8] rounded-2xl p-5 text-center">
          <div className="font-display font-bold text-3xl text-[#147A58] tabular-nums">
            {progress.learnedWordIds.length}
          </div>
          <div className="text-xs font-bold text-[#534C52] mt-1">{t.learnedCountLabel}</div>
        </div>
        <div className="bg-white border border-[#E6DAC8] rounded-2xl p-5 text-center">
          <div className="font-display font-bold text-3xl text-[#5B41C7] tabular-nums">
            {progress.streakDays}
          </div>
          <div className="text-xs font-bold text-[#534C52] mt-1">{t.streakLabel}</div>
        </div>
      </div>

      {/* Storybook Badges */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#242124] m-0">
            {t.badgesHeading}
          </h2>
          <p className="text-sm text-[#534C52] mt-0.5 m-0">{t.badgesSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STORYBOOK_BADGES.map((badge) => {
            const unlocked = badge.check(badgeStats);
            return (
              <div
                key={badge.id}
                className={`rounded-[26px] border-2 p-6 flex flex-col items-center text-center gap-3 transition-all ${
                  unlocked
                    ? 'bg-white border-[#F2D28B] shadow-[0_6px_18px_rgba(148,92,0,0.08)]'
                    : 'bg-[#F8F1E6]/70 border-[#E6DAC8]'
                }`}
              >
                <div
                  className={`w-44 h-36 md:w-52 md:h-40 rounded-3xl overflow-hidden border flex items-center justify-center ${
                    isFullSceneImage(badge.image) ? '' : 'p-3'
                  } ${
                    unlocked
                      ? 'bg-[#FFF9ED] border-[#F2D28B]/70'
                      : 'bg-[#F0E7D8]/60 border-[#E6DAC8] grayscale opacity-55'
                  }`}
                >
                  <img
                    src={badge.image}
                    alt={badge.title}
                    loading="lazy"
                    className={`w-full h-full select-none ${
                      isFullSceneImage(badge.image)
                        ? 'object-cover'
                        : 'object-contain drop-shadow-[0_6px_12px_rgba(36,33,36,0.1)]'
                    }`}
                  />
                </div>
                <div className="font-en-display font-bold text-sm text-[#242124] leading-tight">
                  {badge.title}
                </div>
                <div className="text-[11px] text-[#6B6369] leading-snug">{badge.desc}</div>
                <div
                  className={`mt-auto inline-flex items-center gap-1 text-[11px] font-extrabold ${
                    unlocked ? 'text-[#147A58]' : 'text-[#6B6369]'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <Star className="w-3 h-3 fill-[#F6B72B] text-[#945C00]" aria-hidden="true" />
                      {t.badgeUnlocked}
                    </>
                  ) : (
                    <>
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      {t.badgeLocked}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved Words */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-[#242124] m-0">
          {t.savedWordsHeading} ({savedWords.length})
        </h2>

        {savedWords.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-[#CBBBA4] rounded-[26px] p-10 text-center space-y-3">
            <ArtIcon artId="notebook" className="w-32 h-32 mx-auto" />
            <h3 className="font-display font-bold text-xl text-[#242124] m-0">
              {t.emptyNotebookTitle}
            </h3>
            <p className="text-sm text-[#534C52] max-w-md mx-auto m-0">{t.emptyNotebookBody}</p>
            <button
              type="button"
              onClick={() => onNavigate('topics')}
              className="btn-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#C63F2C] text-white font-bold text-sm cursor-pointer"
            >
              {t.exploreTopicsBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedWords.map((word) => {
              const ac = getAccent(word.accentIndex);
              return (
                <article
                  key={word.id}
                  className="bg-white border border-[#E6DAC8] rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-14 h-14 rounded-xl p-1.5 shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: ac.soft }}
                    >
                      <ArtIcon artId={word.artwork} className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-en-display font-bold text-2xl text-[#242124] m-0">
                        {word.word}
                      </h3>
                      <p className="text-xs font-bold m-0" style={{ color: ac.main }}>
                        {word.phonics}
                      </p>
                    </div>
                  </div>
                  <p className="font-en-content text-sm text-[#534C52] m-0">{word.example}</p>
                  <div className="flex items-center gap-2 mt-auto">
                    <button
                      type="button"
                      onClick={() => speakText(`${word.word}. ${word.example}`, { accent, mood: 'word' })}
                      className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white font-bold text-xs cursor-pointer"
                      style={{ backgroundColor: ac.main }}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.readJokeBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaved(word.id)}
                      className="btn-press inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF4D6] border border-[#F2D28B] text-[#4A2E00] font-bold text-xs cursor-pointer ml-auto"
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      {t.savedWord}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed Stories */}
      {doneStories.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display font-bold text-2xl text-[#242124] m-0">
            {t.completedStoriesHeading} ({doneStories.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {doneStories.map((story) => (
              <div
                key={story.id}
                className="bg-white border border-[#E6DAC8] rounded-2xl p-5 flex items-center gap-3.5"
              >
                <div className="w-14 h-14 rounded-xl bg-[#E5F6EF] p-1.5 shrink-0 flex items-center justify-center">
                  <ArtIcon artId={story.artwork} className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-en-display font-bold text-lg text-[#242124] m-0 truncate">
                    {story.title}
                  </h3>
                  <div className="text-xs font-bold text-[#147A58] inline-flex items-center gap-1 mt-0.5">
                    <Star className="w-3.5 h-3.5 fill-[#F6B72B] text-[#945C00]" aria-hidden="true" />
                    {t.storyDoneBadge}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
