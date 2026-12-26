import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import { isFullSceneImage, WATERCOLOR_BY_ART_ID } from '../assets/watercolor';
import { getAzByAge } from '../data/azData';
import type { UiStrings } from '../data/localization';
import type { AccentCode, AgeGroupId, LangCode } from '../types';
import { getAccent } from '../utils/accentColors';
import { speakText, stopSpeaking } from '../utils/audio';
import { AgeSwitcher } from './AgeSwitcher';
import { ImageLightboxModal, type LightboxSubject } from './ImageLightboxModal';

interface AzStudioPageProps {
  ageGroup: AgeGroupId;
  lang: LangCode;
  accent: AccentCode;
  heardAzKeys: string[];
  t: UiStrings;
  onChangeAge: (next: AgeGroupId) => void;
  onMarkHeard: (key: string) => void;
}

export const AzStudioPage: React.FC<AzStudioPageProps> = ({
  ageGroup,
  lang,
  accent,
  heardAzKeys,
  t,
  onChangeAge,
  onMarkHeard,
}) => {
  const entries = getAzByAge(ageGroup);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState(-1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [lightboxSubject, setLightboxSubject] = useState<LightboxSubject | null>(null);
  const autoRef = useRef(false);

  useEffect(() => {
    autoRef.current = false;
    setIsAutoPlaying(false);
    setActiveWordIdx(-1);
    setIsSpeaking(false);
    stopSpeaking();
    return () => {
      autoRef.current = false;
      stopSpeaking();
    };
  }, [ageGroup]);

  const current = entries[selectedIdx] || entries[0];
  const words = current.sentence.split(/\s+/);
  const ac = getAccent(current.accentIndex);
  const currentKey = `${ageGroup}:${current.letter}`;
  const isHeard = heardAzKeys.includes(currentKey);
  const heardCountForAge = entries.filter((e) => heardAzKeys.includes(`${ageGroup}:${e.letter}`)).length;

  const playEntry = (idx: number, rate = 0.9, continueAuto = false) => {
    const item = entries[idx];
    if (!item) return;
    setSelectedIdx(idx);
    setIsSpeaking(true);
    setActiveWordIdx(-1);
    onMarkHeard(`${ageGroup}:${item.letter}`);

    speakText(item.sentence, {
      accent,
      rate,
      mood: 'excited',
      onWordIndex: (wIdx) => setActiveWordIdx(wIdx),
      onEnd: () => {
        setIsSpeaking(false);
        setActiveWordIdx(-1);
        if (continueAuto && autoRef.current) {
          const next = idx + 1;
          if (next < entries.length) {
            window.setTimeout(() => {
              if (autoRef.current) playEntry(next, rate, true);
            }, 450);
          } else {
            autoRef.current = false;
            setIsAutoPlaying(false);
          }
        }
      },
    });
  };

  const handleToggleAutoPlay = () => {
    if (isAutoPlaying) {
      autoRef.current = false;
      setIsAutoPlaying(false);
      stopSpeaking();
      setIsSpeaking(false);
      setActiveWordIdx(-1);
    } else {
      autoRef.current = true;
      setIsAutoPlaying(true);
      playEntry(selectedIdx, 0.9, true);
    }
  };

  const handleSpeakSingleWord = (word: string, idx: number) => {
    autoRef.current = false;
    setIsAutoPlaying(false);
    setActiveWordIdx(idx);
    setIsSpeaking(true);
    const clean = word.replace(/^[^A-Za-z]+|[^A-Za-z-]+$/g, '');
    speakText(clean || word, {
      accent,
      rate: 0.85,
      mood: 'word',
      onEnd: () => {
        setIsSpeaking(false);
        setActiveWordIdx(-1);
      },
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-7">
      {/* Header row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] text-[#242124] m-0">
            {t.azPageTitle}
          </h1>
          <p className="text-[#534C52] mt-1 m-0">{t.azPageSubtitle}</p>
        </div>
        <div className="text-sm font-bold text-[#147A58] tabular-nums">
          {heardCountForAge} / 26 {t.heardBadge}
        </div>
      </div>

      {/* Age Switcher + Auto Play */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <AgeSwitcher ageGroup={ageGroup} lang={lang} onChange={onChangeAge} compact />
        <button
          type="button"
          onClick={handleToggleAutoPlay}
          className={`btn-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-2xl font-bold text-sm cursor-pointer ${
            isAutoPlaying
              ? 'bg-[#C63F2C] text-white shadow-[0_3px_0_#962D1E]'
              : 'bg-white border-2 border-[#CBBBA4] text-[#242124] hover:bg-[#F8F1E6]'
          }`}
        >
          {isAutoPlaying ? (
            <>
              <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              {t.stopBtn}
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-[#147A58]" aria-hidden="true" />
              {t.playAllBtn}
            </>
          )}
        </button>
      </div>

      {/* Featured Interactive A–Z Stage */}
      <section
        className="rounded-[30px] border-2 p-6 md:p-10 shadow-[0_12px_30px_rgba(36,33,36,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: ac.soft, borderColor: ac.border }}
        data-testid="az-stage"
      >
        {/* Left: Giant Letter & Illustration */}
        <div className="lg:col-span-4 flex flex-col items-center text-center bg-white/85 rounded-[24px] p-6 border border-white">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span
              className="font-en-display font-bold text-7xl md:text-8xl leading-none"
              style={{ color: ac.main }}
            >
              {current.letter}
            </span>
            <span
              className="font-en-display font-bold text-5xl md:text-6xl leading-none opacity-65"
              style={{ color: ac.main }}
            >
              {current.letter.toLowerCase()}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              setLightboxSubject({
                title: current.headlineWord,
                subtitle: `${current.letter}${current.letter.toLowerCase()} · ${current.phonics} · ${current.soundCue}`,
                description: current.sentence,
                artId: current.artwork,
                softBg: ac.soft,
                accentHex: ac.main,
                spokenText: current.sentence,
                listenLabel: t.listenFullSentence,
              })
            }
            aria-label={`View larger ${current.headlineWord}`}
            className="my-2 cursor-zoom-in transition-transform hover:scale-105"
          >
            <ArtIcon
              artId={current.artwork}
              className={
                isFullSceneImage(WATERCOLOR_BY_ART_ID[current.artwork])
                  ? 'w-60 md:w-72 aspect-[4/3]'
                  : 'w-48 h-48 md:w-60 md:h-60'
              }
              label={current.headlineWord}
            />
          </button>
          <button
            type="button"
            onClick={() => handleSpeakSingleWord(current.headlineWord, -1)}
            className="font-en-display font-bold text-2xl text-[#242124] hover:underline cursor-pointer"
          >
            {current.headlineWord}
          </button>
          <p className="text-sm font-bold mt-1 m-0" style={{ color: ac.onSoft }}>
            {current.phonics} · {current.soundCue}
          </p>
          {isHeard && (
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#147A58]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {t.heardBadge}
            </div>
          )}
        </div>

        {/* Right: Alliterative Full Sentence + Voice Controls */}
        <div className="lg:col-span-8 space-y-5">
          <div className="text-sm font-extrabold" style={{ color: ac.onSoft }}>
            {t.alliterationRuleNote} “{current.letter}” · {words.length} / {words.length}
          </div>

          <div
            className="bg-white rounded-[24px] p-5 md:p-7 border border-white shadow-sm flex flex-wrap items-center gap-2 md:gap-2.5"
            aria-live="polite"
            data-testid="az-sentence-words"
          >
            {words.map((word, idx) => (
              <button
                key={`${current.letter}-${idx}-${word}`}
                type="button"
                onClick={() => handleSpeakSingleWord(word, idx)}
                className={`font-en-display font-bold text-[clamp(1.4rem,3vw,2.2rem)] px-2 py-1 rounded-xl cursor-pointer transition-all hover:bg-[#FFF4D6] ${
                  activeWordIdx === idx ? 'word-active' : 'text-[#242124]'
                }`}
              >
                <span style={{ color: ac.main }}>{word[0]}</span>
                {word.slice(1)}
              </button>
            ))}
          </div>

          <p className="text-xs font-bold text-[#534C52] m-0">{t.tapWordHint}</p>

          {/* Voice Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => playEntry(selectedIdx, 0.92, false)}
              className={`btn-press inline-flex items-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl text-white font-extrabold text-base cursor-pointer ${
                isSpeaking ? 'speaking-pulse' : ''
              }`}
              style={{
                backgroundColor: ac.main,
                boxShadow: `0 4px 0 ${ac.lip}`,
              }}
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
              {isSpeaking ? t.listeningNow : t.listenFullSentence}
            </button>

            <button
              type="button"
              onClick={() => playEntry(selectedIdx, 0.65, false)}
              className="btn-press inline-flex items-center gap-2 min-h-[52px] px-5 py-3 rounded-2xl bg-white border-2 border-[#CBBBA4] text-[#242124] font-bold cursor-pointer hover:bg-[#F8F1E6]"
            >
              <Clock className="w-4 h-4 text-[#265EC4]" aria-hidden="true" />
              {t.listenSlow}
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                aria-label={t.prevLetter}
                onClick={() => {
                  const prev = (selectedIdx - 1 + entries.length) % entries.length;
                  setSelectedIdx(prev);
                  setActiveWordIdx(-1);
                }}
                className="btn-press inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-2 border-[#CBBBA4] text-[#242124] cursor-pointer hover:bg-[#F8F1E6]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.nextLetter}
                onClick={() => {
                  const next = (selectedIdx + 1) % entries.length;
                  setSelectedIdx(next);
                  setActiveWordIdx(-1);
                }}
                className="btn-press inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-2 border-[#CBBBA4] text-[#242124] cursor-pointer hover:bg-[#F8F1E6]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="bg-white/80 rounded-2xl px-4 py-3 text-sm text-[#534C52]">
            <strong className="text-[#242124]">{t.playTipLabel}:</strong> {current.playTip}
          </div>
        </div>
      </section>

      {/* 4 Words & Sentences for the Active Letter */}
      {current.words.length > 0 && (
        <section className="space-y-4" aria-label={`Four words for letter ${current.letter}`}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#242124] m-0">
                {t.fourWordsHeading} “{current.letter}”
              </h2>
              <p className="text-sm text-[#534C52] m-0 mt-0.5">{t.fourWordsSubtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {current.words.map((card, wIdx) => {
              const cardAc = getAccent(((current.accentIndex + wIdx) % 5) as 0 | 1 | 2 | 3 | 4);
              return (
                <article
                  key={`${current.ageGroup}-${current.letter}-${card.word}`}
                  className="card-lift bg-white border border-[#E6DAC8] rounded-[24px] p-5 flex flex-col gap-3 shadow-[0_3px_0_rgba(36,33,36,0.04)]"
                >
                  <div
                    className={
                      card.artwork && isFullSceneImage(WATERCOLOR_BY_ART_ID[card.artwork])
                        ? 'w-full aspect-[4/3] rounded-[20px] flex items-center justify-center overflow-hidden'
                        : 'w-full aspect-square rounded-[20px] p-2 flex items-center justify-center overflow-hidden'
                    }
                    style={{ backgroundColor: cardAc.soft }}
                  >
                    {card.artwork ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxSubject({
                            title: card.word,
                            subtitle: `${current.letter}${current.letter.toLowerCase()} · ${t.fourWordsHeading} “${current.letter}”`,
                            description: card.sentence,
                            artId: card.artwork,
                            softBg: cardAc.soft,
                            accentHex: cardAc.main,
                            spokenText: `${card.word}. ${card.sentence}`,
                            listenLabel: t.listenWordBtn,
                          })
                        }
                        aria-label={`View larger ${card.word}`}
                        className="w-full h-full flex items-center justify-center cursor-zoom-in transition-transform hover:scale-105"
                      >
                        <ArtIcon
                          artId={card.artwork}
                          className={
                            isFullSceneImage(WATERCOLOR_BY_ART_ID[card.artwork])
                              ? 'w-full h-full'
                              : 'w-48 h-48 md:w-56 md:h-56'
                          }
                          label={card.word}
                        />
                      </button>
                    ) : (
                      <div
                        className="w-full h-full rounded-[16px] border-2 border-dashed flex flex-col items-center justify-center gap-1 select-none px-3 text-center"
                        style={{ borderColor: cardAc.border }}
                        aria-hidden="true"
                      >
                        <span
                          className="font-en-display font-bold text-7xl leading-none"
                          style={{ color: cardAc.main }}
                        >
                          {current.letter}
                          <span className="opacity-55 text-5xl ml-0.5">
                            {current.letter.toLowerCase()}
                          </span>
                        </span>
                        <span
                          className="font-en-display font-bold text-lg mt-1"
                          style={{ color: cardAc.onSoft }}
                        >
                          {card.word}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-en-display font-bold text-2xl text-[#242124] m-0">
                      <span style={{ color: cardAc.main }}>{card.word[0]}</span>
                      {card.word.slice(1)}
                    </h3>
                    <p className="font-en-content text-sm text-[#534C52] leading-snug mt-1 m-0">
                      {card.sentence}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      autoRef.current = false;
                      setIsAutoPlaying(false);
                      onMarkHeard(`${ageGroup}:${current.letter}`);
                      speakText(`${card.word}. ${card.sentence}`, {
                        accent,
                        rate: 0.9,
                        mood: 'word',
                      });
                    }}
                    className="btn-press mt-auto inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl text-white font-bold text-sm cursor-pointer"
                    style={{ backgroundColor: cardAc.main, boxShadow: `0 3px 0 ${cardAc.lip}` }}
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    {t.listenWordBtn}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Colorful A to Z Tile Grid */}
      <section aria-label="Alphabet grid">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-13 gap-2.5">
          {entries.map((entry, idx) => {
            const tileAc = getAccent(entry.accentIndex);
            const selected = idx === selectedIdx;
            const heard = heardAzKeys.includes(`${ageGroup}:${entry.letter}`);
            return (
              <button
                key={entry.letter}
                type="button"
                aria-label={`Letter ${entry.letter} — ${entry.headlineWord}`}
                aria-pressed={selected}
                onClick={() => {
                  setSelectedIdx(idx);
                  setActiveWordIdx(-1);
                  playEntry(idx, 0.92, false);
                }}
                style={
                  selected
                    ? {
                        backgroundColor: tileAc.main,
                        borderColor: tileAc.main,
                        boxShadow: `0 4px 0 ${tileAc.lip}`,
                      }
                    : { borderColor: heard ? tileAc.main : '#E6DAC8' }
                }
                className={`btn-press relative flex flex-col items-center justify-center rounded-2xl border-2 py-3 px-1 cursor-pointer min-h-[72px] ${
                  selected ? 'text-white' : 'bg-white text-[#242124] hover:bg-[#FFFBF5]'
                }`}
              >
                <span className="font-en-display font-bold text-2xl leading-none">
                  {entry.letter}
                </span>
                <span
                  className={`text-[11px] font-bold mt-1 truncate max-w-full px-1 ${
                    selected ? 'text-white/90' : 'text-[#6B6369]'
                  }`}
                >
                  {entry.headlineWord}
                </span>
                {heard && !selected && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#147A58] absolute top-1.5 right-1.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <ImageLightboxModal
        subject={lightboxSubject}
        onClose={() => setLightboxSubject(null)}
        onListen={(text) => speakText(text, { accent, rate: 0.9, mood: 'word' })}
      />
    </div>
  );
};
