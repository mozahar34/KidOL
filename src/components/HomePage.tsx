import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Globe,
  Laugh,
  Maximize2,
  Play,
  Printer,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ArtIcon, HeroBanner, WorldBanner } from '../assets/svgArt';
import { isFullSceneImage, WATERCOLOR_BY_ART_ID } from '../assets/watercolor';
import { getAzByAge } from '../data/azData';
import { CHARACTER_FRIENDS, type CharacterFriend } from '../data/charactersData';
import { AGE_GROUP_COPY, type UiStrings } from '../data/localization';
import { AGE_GROUPS } from '../data/topicsData';
import type { AccentCode, AgeGroupId, LangCode, TabId, UserProgress } from '../types';
import { getAccent } from '../utils/accentColors';
import { speakText, stopSpeaking } from '../utils/audio';
import { ImageLightboxModal, type LightboxSubject } from './ImageLightboxModal';
import { ParentFeedbackSection } from './ParentFeedbackSection';

interface HomePageProps {
  progress: UserProgress;
  t: UiStrings;
  lang: LangCode;
  accent: AccentCode;
  onSelectAge: (age: AgeGroupId) => void;
  onNavigate: (tab: TabId) => void;
  onPrintSheet: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  t,
  lang,
  accent,
  onSelectAge,
  onNavigate,
  onPrintSheet,
}) => {
  const ageEntries = getAzByAge(progress.ageGroup);
  const [spotIdx, setSpotIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState(-1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingFriendId, setSpeakingFriendId] = useState<string | null>(null);
  const [lightboxSubject, setLightboxSubject] = useState<LightboxSubject | null>(null);

  const spotlight = ageEntries[spotIdx % ageEntries.length];
  const spotWords = spotlight.sentence.split(/\s+/);
  const spotAccent = getAccent(spotlight.accentIndex);

  const handleListenSpotlight = () => {
    setIsSpeaking(true);
    speakText(spotlight.sentence, {
      accent,
      rate: 0.9,
      mood: 'excited',
      onWordIndex: (idx) => setActiveWordIdx(idx),
      onEnd: () => {
        setIsSpeaking(false);
        setActiveWordIdx(-1);
      },
    });
  };

  const handleMeetFriend = (friend: CharacterFriend) => {
    setSpeakingFriendId(friend.id);
    speakText(friend.greeting, {
      accent,
      rate: 0.92,
      mood: friend.mood,
      onEnd: () => setSpeakingFriendId(null),
    });
  };

  const handlePrevSpotlight = () => {
    stopSpeaking();
    setActiveWordIdx(-1);
    setIsSpeaking(false);
    setSpotIdx((prev) => (prev - 1 + ageEntries.length) % ageEntries.length);
  };

  const handleNextSpotlight = () => {
    stopSpeaking();
    setActiveWordIdx(-1);
    setIsSpeaking(false);
    setSpotIdx((prev) => (prev + 1) % ageEntries.length);
  };

  const highlights = [
    { icon: Volume2, title: t.h1Title, desc: t.h1Desc, color: '#C63F2C', bg: '#FFEAE5' },
    { icon: Globe, title: t.h2Title, desc: t.h2Desc, color: '#147A58', bg: '#E5F6EF' },
    { icon: Laugh, title: t.h3Title, desc: t.h3Desc, color: '#945C00', bg: '#FFF4D6' },
    { icon: Sparkles, title: t.h4Title, desc: t.h4Desc, color: '#5B41C7', bg: '#F0EDFF' },
  ];

  return (
    <div>
      {/* Band 1: Hero */}
      <section className="hero-bg border-b border-[#E6DAC8]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-bold text-[#962D1E] m-0">{t.heroEyebrow}</p>
              <h1 className="font-display font-bold text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.1] text-[#242124] m-0 [text-wrap:balance]">
                {t.heroTitle}
              </h1>
              <p className="text-base md:text-lg text-[#534C52] leading-relaxed max-w-xl m-0">
                {t.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('az')}
                  className="btn-press inline-flex items-center gap-2 min-h-[52px] px-7 py-3 rounded-2xl bg-[#C63F2C] text-white font-extrabold text-base shadow-[0_4px_0_#962D1E] cursor-pointer hover:brightness-105"
                >
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  {t.heroCtaAz}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('play')}
                  className="btn-press inline-flex items-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl bg-white border-2 border-[#CBBBA4] text-[#242124] font-extrabold text-base shadow-[0_3px_0_#E6DAC8] cursor-pointer hover:bg-[#F8F1E6]"
                >
                  <Play className="w-5 h-5 text-[#147A58]" aria-hidden="true" />
                  {t.heroCtaQuiz}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-[600px] mx-auto px-2">
                <HeroBanner />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Three Distinct Age Worlds */}
      <section className="bg-white border-b border-[#E6DAC8] py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.3rem)] text-[#242124] m-0 [text-wrap:balance]">
              {t.chooseAgeHeading}
            </h2>
            <p className="text-[#534C52] mt-2 text-base m-0">{t.chooseAgeSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGE_GROUPS.map((meta) => {
              const copy = AGE_GROUP_COPY[meta.id][lang];
              const active = progress.ageGroup === meta.id;
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    onSelectAge(meta.id);
                    onNavigate('az');
                  }}
                  style={active ? { borderColor: meta.accentHex } : undefined}
                  className="card-lift group text-left bg-[#FFFBF5] border-2 border-[#E6DAC8] rounded-[28px] p-5 flex flex-col cursor-pointer shadow-[0_4px_0_rgba(36,33,36,0.04)] hover:border-[#CBBBA4]"
                >
                  <div
                    className="w-full aspect-[4/3] rounded-[20px] overflow-hidden mb-4 border border-[#E6DAC8]/90 flex items-center justify-center"
                    style={{ backgroundColor: meta.softBg }}
                  >
                    <WorldBanner ageGroup={meta.id} />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-2xl text-[#242124] m-0">
                      {copy.title}
                    </h3>
                    <span className="text-sm font-extrabold" style={{ color: meta.accentHex }}>
                      {copy.rangeLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#534C52] mt-2 mb-5 flex-1">{copy.tagline}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#E6DAC8] text-sm font-extrabold">
                    <span style={{ color: meta.accentHex }}>
                      {active ? `${t.activeLabel} · ${t.openWorldLabel}` : t.openWorldLabel}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      style={{ color: meta.accentHex }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Live Interactive A–Z Alliteration Spotlight */}
      <section className="mint-band-bg border-b border-[#E6DAC8] py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="bg-white border border-[#E6DAC8] rounded-[30px] p-6 md:p-10 shadow-[0_14px_34px_rgba(36,33,36,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-sm font-bold text-[#147A58] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {AGE_GROUP_COPY[progress.ageGroup][lang].title} ·{' '}
                  {AGE_GROUP_COPY[progress.ageGroup][lang].rangeLabel}
                </span>
              </div>
              <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.2rem)] text-[#242124] m-0 [text-wrap:balance]">
                {t.spotlightTitle}
              </h2>
              <p className="text-[#534C52] m-0">{t.spotlightSubtitle}</p>
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleListenSpotlight}
                  className={`btn-press inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-2xl text-white font-extrabold cursor-pointer ${
                    isSpeaking ? 'speaking-pulse' : ''
                  }`}
                  style={{
                    backgroundColor: spotAccent.main,
                    boxShadow: `0 4px 0 ${spotAccent.lip}`,
                  }}
                >
                  <Volume2 className="w-5 h-5" aria-hidden="true" />
                  {isSpeaking ? t.listeningNow : t.listenFullSentence}
                </button>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrevSpotlight}
                    className="btn-press inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#FFFBF5] border-2 border-[#CBBBA4] text-[#242124] font-bold cursor-pointer hover:bg-[#F8F1E6]"
                  >
                    {t.prevExampleBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSpotlight}
                    className="btn-press inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#FFFBF5] border-2 border-[#CBBBA4] text-[#242124] font-bold cursor-pointer hover:bg-[#F8F1E6]"
                  >
                    {t.nextExampleBtn}
                  </button>
                </div>
              </div>
            </div>

            <div
              className="lg:col-span-7 rounded-[24px] p-6 md:p-8 border text-center"
              style={{ backgroundColor: spotAccent.soft, borderColor: spotAccent.border }}
            >
              <div className="flex flex-wrap items-center justify-center gap-6 mb-5">
                <span
                  className="font-en-display font-bold text-7xl md:text-8xl leading-none"
                  style={{ color: spotAccent.main }}
                >
                  {spotlight.letter}
                  <span className="opacity-65 ml-0.5">{spotlight.letter.toLowerCase()}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxSubject({
                      title: spotlight.headlineWord,
                      subtitle: `${spotlight.letter}${spotlight.letter.toLowerCase()} · ${spotlight.phonics} · ${spotlight.soundCue}`,
                      description: spotlight.sentence,
                      artId: spotlight.artwork,
                      softBg: spotAccent.soft,
                      accentHex: spotAccent.main,
                      spokenText: spotlight.sentence,
                      listenLabel: t.listenFullSentence,
                    })
                  }
                  aria-label={`View larger ${spotlight.headlineWord}`}
                  className="cursor-zoom-in transition-transform hover:scale-105"
                >
                  <ArtIcon
                    artId={spotlight.artwork}
                    className={
                      isFullSceneImage(WATERCOLOR_BY_ART_ID[spotlight.artwork])
                        ? 'w-56 md:w-72 aspect-[4/3]'
                        : 'w-40 h-40 md:w-52 md:h-52'
                    }
                    label={spotlight.headlineWord}
                  />
                </button>
              </div>
              <p className="font-en-display font-bold text-2xl text-[#242124] m-0">
                {spotlight.headlineWord}
              </p>
              <p className="text-sm font-bold mt-1 mb-4" style={{ color: spotAccent.onSoft }}>
                {spotlight.phonics} · {spotlight.soundCue}
              </p>
              <div className="font-en-display font-semibold text-xl md:text-2xl text-[#242124] flex flex-wrap items-center justify-center gap-1.5 leading-snug">
                {spotWords.map((word, idx) => (
                  <span
                    key={`${spotlight.letter}-${idx}`}
                    className={`px-1.5 py-0.5 transition-all ${
                      activeWordIdx === idx ? 'word-active' : ''
                    }`}
                  >
                    <span style={{ color: spotAccent.main }}>{word[0]}</span>
                    {word.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Feature Highlights */}
      <section className="bg-[#FFFBF5] border-b border-[#E6DAC8] py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.2rem)] text-[#242124] m-0">
              {t.highlightsHeading}
            </h2>
            <p className="text-[#534C52] mt-2 m-0">{t.highlightsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#E6DAC8] rounded-[24px] p-6 space-y-3"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg text-[#242124] m-0">{item.title}</h3>
                  <p className="text-sm text-[#534C52] leading-relaxed m-0">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4b: Meet Your Storybook Friends */}
      <section className="lavender-band-bg border-b border-[#E6DAC8] py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.2rem)] text-[#242124] m-0">
              {t.meetFriendsHeading}
            </h2>
            <p className="text-[#534C52] mt-2 m-0">{t.meetFriendsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CHARACTER_FRIENDS.map((friend) => {
              const ac = getAccent(friend.accentIndex);
              const active = speakingFriendId === friend.id;
              return (
                <article
                  key={friend.id}
                  className="card-lift bg-white border border-[#E6DAC8] rounded-[30px] p-5 md:p-6 flex flex-col gap-4 shadow-[0_6px_22px_rgba(36,33,36,0.05)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxSubject({
                        title: friend.name,
                        subtitle: `${friend.role} · ${AGE_GROUP_COPY[friend.ageGroup][lang].rangeLabel}`,
                        description: friend.greeting,
                        image: friend.image,
                        softBg: ac.soft,
                        accentHex: ac.main,
                        spokenText: friend.greeting,
                        listenLabel: t.sayHelloBtn,
                      })
                    }
                    aria-label={`View ${friend.name} full 600x600 portrait`}
                    className={`group relative w-full max-w-[600px] ${
                      isFullSceneImage(friend.image) ? 'aspect-[4/3]' : 'aspect-square p-4'
                    } mx-auto rounded-[24px] border flex items-center justify-center overflow-hidden cursor-zoom-in`}
                    style={{ backgroundColor: ac.soft, borderColor: ac.border }}
                  >
                    <img
                      src={friend.image}
                      alt={friend.name}
                      loading="lazy"
                      className={`w-full h-full select-none transition-transform duration-300 group-hover:scale-[1.03] ${
                        isFullSceneImage(friend.image)
                          ? 'object-cover'
                          : 'object-contain drop-shadow-[0_10px_20px_rgba(36,33,36,0.12)]'
                      }`}
                    />
                    <span
                      className="absolute bottom-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 text-[#242124] shadow-sm opacity-90 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div>
                      <div className="text-sm font-extrabold" style={{ color: ac.main }}>
                        {friend.role} · {AGE_GROUP_COPY[friend.ageGroup][lang].rangeLabel}
                      </div>
                      <h3 className="font-en-display font-bold text-2xl md:text-3xl text-[#242124] m-0 mt-0.5">
                        {friend.name}
                      </h3>
                      <p className="text-sm text-[#534C52] mt-1 m-0">{friend.funTrait}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMeetFriend(friend)}
                      className={`btn-press inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer shrink-0 ${
                        active ? 'speaking-pulse' : ''
                      }`}
                      style={{ backgroundColor: ac.main, boxShadow: `0 3px 0 ${ac.lip}` }}
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      {active ? t.listeningNow : t.sayHelloBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 5: Local Progress & Asset ZIP Bar */}
      <section className="bg-[#F8F1E6] py-10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="bg-white border border-[#E6DAC8] rounded-[28px] p-6 md:px-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 md:gap-10">
              <div>
                <div className="font-display font-bold text-3xl text-[#945C00] tabular-nums leading-none">
                  {progress.stars}
                </div>
                <div className="text-xs font-bold text-[#534C52] mt-1">{t.starsLabel}</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-[#C63F2C] tabular-nums leading-none">
                  {progress.heardAzKeys.length}/78
                </div>
                <div className="text-xs font-bold text-[#534C52] mt-1">{t.azHeardLabel}</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-[#147A58] tabular-nums leading-none">
                  {progress.learnedWordIds.length}
                </div>
                <div className="text-xs font-bold text-[#534C52] mt-1">{t.learnedCountLabel}</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-[#5B41C7] tabular-nums leading-none">
                  {progress.streakDays}
                </div>
                <div className="text-xs font-bold text-[#534C52] mt-1">{t.streakLabel}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPrintSheet}
                className="btn-press inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#265EC4] text-white font-bold text-sm shadow-[0_3px_0_#1A4594] cursor-pointer hover:brightness-105"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                {t.printSheetBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('fun')}
                className="btn-press inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#FFF4D6] text-[#4A2E00] border border-[#F2D28B] font-bold text-sm cursor-pointer hover:brightness-95"
              >
                <Laugh className="w-4 h-4" aria-hidden="true" />
                {t.navFun}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Public Parent Feedback Corner */}
      <ParentFeedbackSection t={t} />

      <ImageLightboxModal
        subject={lightboxSubject}
        onClose={() => setLightboxSubject(null)}
        onListen={(text) => speakText(text, { accent, rate: 0.92, mood: 'gentle' })}
      />
    </div>
  );
};
