import React, { useState } from 'react';
import { HelpCircle, Laugh, Lightbulb, Sparkles, Volume2, Zap } from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import { isFullSceneImage, WATERCOLOR_BY_ART_ID } from '../assets/watercolor';
import type { UiStrings } from '../data/localization';
import {
  getFactsByAge,
  getJokesByAge,
  getRiddlesByAge,
  getTwistersByAge,
} from '../data/storiesAndFun';
import type { AccentCode, AgeGroupId, LangCode } from '../types';
import { playGiggleSound, speakText } from '../utils/audio';
import { AgeSwitcher } from './AgeSwitcher';

interface FunCornerPageProps {
  ageGroup: AgeGroupId;
  lang: LangCode;
  accent: AccentCode;
  t: UiStrings;
  onChangeAge: (next: AgeGroupId) => void;
}

type FunTab = 'jokes' | 'twisters' | 'riddles' | 'facts';

export const FunCornerPage: React.FC<FunCornerPageProps> = ({
  ageGroup,
  lang,
  accent,
  t,
  onChangeAge,
}) => {
  const [funTab, setFunTab] = useState<FunTab>('jokes');
  const [revealedJokes, setRevealedJokes] = useState<Record<string, boolean>>({});
  const [hintRiddles, setHintRiddles] = useState<Record<string, boolean>>({});
  const [answerRiddles, setAnswerRiddles] = useState<Record<string, boolean>>({});

  const jokes = getJokesByAge(ageGroup);
  const twisters = getTwistersByAge(ageGroup);
  const riddles = getRiddlesByAge(ageGroup);
  const facts = getFactsByAge(ageGroup);

  const tabs: { id: FunTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'jokes', label: t.funTabJokes, icon: Laugh },
    { id: 'twisters', label: t.funTabTwisters, icon: Zap },
    { id: 'riddles', label: t.funTabRiddles, icon: HelpCircle },
    { id: 'facts', label: t.funTabFacts, icon: Sparkles },
  ];

  const toggleJoke = (id: string, punchline: string) => {
    setRevealedJokes((prev) => {
      const next = !prev[id];
      if (next) {
        playGiggleSound();
        window.setTimeout(() => speakText(punchline, { accent, rate: 0.94, pitch: 1.12, mood: 'silly' }), 280);
      }
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] text-[#242124] m-0">
            {t.funPageTitle}
          </h1>
          <p className="text-[#534C52] mt-1 m-0">{t.funPageSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={playGiggleSound}
          className="btn-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-2xl bg-[#FFF4D6] border-2 border-[#F2D28B] text-[#4A2E00] font-extrabold text-sm cursor-pointer hover:brightness-95"
        >
          <Laugh className="w-4 h-4" aria-hidden="true" />
          {t.giggleBtn}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AgeSwitcher ageGroup={ageGroup} lang={lang} onChange={onChangeAge} compact />

        <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#F0E7D8] rounded-2xl" role="tablist">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = funTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFunTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-[#C63F2C] shadow-sm'
                    : 'text-[#534C52] hover:text-[#242124]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Jokes */}
      {funTab === 'jokes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jokes.map((joke) => {
            const open = Boolean(revealedJokes[joke.id]);
            return (
              <article
                key={joke.id}
                className="bg-white border border-[#E6DAC8] rounded-[26px] p-6 flex flex-col gap-4 shadow-[0_3px_0_rgba(36,33,36,0.04)]"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={
                      isFullSceneImage(WATERCOLOR_BY_ART_ID[joke.artwork])
                        ? 'w-32 md:w-36 aspect-[4/3] rounded-[18px] overflow-hidden shrink-0 flex items-center justify-center'
                        : 'w-24 h-24 md:w-28 md:h-28 rounded-[22px] bg-[#FFF4D6] border border-[#F2D28B]/80 p-2 shrink-0 flex items-center justify-center'
                    }
                  >
                    <ArtIcon artId={joke.artwork} className="w-full h-full" />
                  </div>
                  <div className="text-xs font-bold text-[#945C00]">{joke.category}</div>
                </div>
                <p className="font-en-display font-bold text-xl text-[#242124] leading-snug m-0">
                  {joke.setup}
                </p>
                {open && (
                  <div className="bg-[#FFEAE5] text-[#6B1B12] rounded-2xl px-4 py-3 font-en-display font-bold text-lg">
                    {joke.punchline}
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-auto pt-1">
                  <button
                    type="button"
                    onClick={() => toggleJoke(joke.id, joke.punchline)}
                    className="btn-press inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-xl bg-[#C63F2C] text-white font-bold text-sm cursor-pointer"
                  >
                    <Laugh className="w-4 h-4" aria-hidden="true" />
                    {open ? t.hidePunchline : t.showPunchline}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(open ? `${joke.setup} ${joke.punchline}` : joke.setup, {
                        accent,
                        rate: 0.92,
                        mood: 'silly',
                      })
                    }
                    className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-xl bg-[#FFFBF5] border border-[#CBBBA4] text-[#242124] font-bold text-sm cursor-pointer hover:bg-[#F8F1E6]"
                  >
                    <Volume2 className="w-4 h-4 text-[#265EC4]" aria-hidden="true" />
                    {t.readJokeBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tongue Twisters */}
      {funTab === 'twisters' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {twisters.map((tw) => (
            <article
              key={tw.id}
              className="bg-white border border-[#E6DAC8] rounded-[26px] p-6 flex flex-col gap-4 shadow-[0_3px_0_rgba(36,33,36,0.04)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-[22px] bg-[#E8F1FF] border border-[#C3D8FA] p-2 shrink-0 flex items-center justify-center">
                  <ArtIcon artId={tw.artwork} className="w-full h-full" />
                </div>
                <h2 className="font-en-display font-bold text-xl text-[#242124] m-0">{tw.title}</h2>
              </div>
              <p className="font-en-display font-bold text-2xl text-[#265EC4] leading-snug m-0 bg-[#F8F1E6] rounded-2xl p-4">
                “{tw.phrase}”
              </p>
              <p className="text-xs text-[#534C52] m-0">{tw.tip}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                <button
                  type="button"
                  onClick={() => speakText(tw.phrase, { accent, rate: 0.6, mood: 'excited' })}
                  className="btn-press px-3.5 py-2 min-h-[40px] rounded-xl bg-[#E5F6EF] text-[#0A4733] font-bold text-xs cursor-pointer"
                >
                  {t.slowModeBtn}
                </button>
                <button
                  type="button"
                  onClick={() => speakText(tw.phrase, { accent, rate: 0.95, mood: 'excited' })}
                  className="btn-press px-3.5 py-2 min-h-[40px] rounded-xl bg-[#265EC4] text-white font-bold text-xs cursor-pointer"
                >
                  {t.normalModeBtn}
                </button>
                <button
                  type="button"
                  onClick={() => speakText(tw.phrase, { accent, rate: 1.3, mood: 'silly' })}
                  className="btn-press px-3.5 py-2 min-h-[40px] rounded-xl bg-[#C63F2C] text-white font-bold text-xs cursor-pointer"
                >
                  {t.fastModeBtn}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Riddles */}
      {funTab === 'riddles' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {riddles.map((rd) => {
            const showHint = Boolean(hintRiddles[rd.id]);
            const showAns = Boolean(answerRiddles[rd.id]);
            return (
              <article
                key={rd.id}
                className="bg-white border border-[#E6DAC8] rounded-[26px] p-6 flex flex-col gap-4 shadow-[0_3px_0_rgba(36,33,36,0.04)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-[22px] bg-[#F0EDFF] border border-[#D7CEF9] p-2 shrink-0 flex items-center justify-center">
                    <ArtIcon artId={showAns ? rd.artwork : 'star'} className="w-full h-full" />
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(rd.clue, { accent, rate: 0.9, mood: 'curious' })}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B41C7] cursor-pointer hover:underline"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    {t.readJokeBtn}
                  </button>
                </div>
                <p className="font-en-content font-bold text-lg text-[#242124] leading-relaxed m-0">
                  {rd.clue}
                </p>
                {showHint && !showAns && (
                  <div className="bg-[#FFF4D6] text-[#4A2E00] rounded-xl px-3.5 py-2.5 text-sm font-bold">
                    {rd.hint}
                  </div>
                )}
                {showAns && (
                  <div className="bg-[#E5F6EF] text-[#0A4733] rounded-xl px-4 py-3 font-en-display font-bold text-xl">
                    {rd.answer}
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => setHintRiddles((p) => ({ ...p, [rd.id]: !p[rd.id] }))}
                    className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-[#CBBBA4] text-[#242124] font-bold text-xs cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#945C00]" aria-hidden="true" />
                    {t.showHint}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !showAns;
                      setAnswerRiddles((p) => ({ ...p, [rd.id]: next }));
                      if (next) {
                        playGiggleSound();
                        speakText(rd.answer, { accent, rate: 0.92, mood: 'celebrate' });
                      }
                    }}
                    className="btn-press px-4 py-2 min-h-[40px] rounded-xl bg-[#5B41C7] text-white font-bold text-xs cursor-pointer"
                  >
                    {showAns ? t.hideAnswer : t.showAnswer}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Silly True Facts */}
      {funTab === 'facts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {facts.map((fact) => (
            <article
              key={fact.id}
              className="bg-white border border-[#E6DAC8] rounded-[26px] p-6 flex flex-col gap-4 shadow-[0_3px_0_rgba(36,33,36,0.04)]"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-[22px] bg-[#E5F6EF] border border-[#BBE5D4] p-2 flex items-center justify-center">
                <ArtIcon artId={fact.artwork} className="w-full h-full" />
              </div>
              <h2 className="font-en-display font-bold text-2xl text-[#147A58] m-0">
                {fact.headline}
              </h2>
              <p className="font-en-content text-base text-[#534C52] leading-relaxed m-0">
                {fact.detail}
              </p>
              <button
                type="button"
                onClick={() => speakText(`${fact.headline} ${fact.detail}`, { accent, rate: 0.92, mood: 'curious' })}
                className="btn-press mt-auto inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#147A58] text-white font-bold text-sm cursor-pointer"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                {t.readJokeBtn}
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
