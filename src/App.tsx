import { useCallback, useEffect, useState } from 'react';
import { AzStudioPage } from './components/AzStudioPage';
import { Footer } from './components/Footer';
import { FunCornerPage } from './components/FunCornerPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { NotebookPage } from './components/NotebookPage';
import { PlayQuizPage } from './components/PlayQuizPage';
import { PrintSheet } from './components/PrintSheet';
import { SettingsModal } from './components/SettingsModal';
import { StoriesPage } from './components/StoriesPage';
import { TopicsPage } from './components/TopicsPage';
import { getStrings } from './data/localization';
import type { AccentCode, AgeGroupId, LangCode, TabId, UserProgress } from './types';
import { stopSpeaking } from './utils/audio';
import { createDefaultProgress, loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [quizTopicId, setQuizTopicId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = getStrings(progress.lang);

  // Sync language & calm motion classes on document root
  useEffect(() => {
    document.documentElement.lang = progress.lang;
    document.documentElement.classList.toggle('reduced-motion', progress.reducedMotion);
    saveProgress(progress);
  }, [progress]);

  // Allow ?autostart=1 to jump straight into A–Z studio if desired
  useEffect(() => {
    if (window.location.search.includes('autostart=1')) {
      setActiveTab('az');
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const handleNavigate = (tab: TabId) => {
    stopSpeaking();
    setActiveTab(tab);
    if (tab !== 'play') {
      setQuizTopicId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAge = (ageGroup: AgeGroupId) => {
    stopSpeaking();
    setProgress((prev) => ({ ...prev, ageGroup }));
  };

  const handleChangeLang = (lang: LangCode) => {
    setProgress((prev) => ({ ...prev, lang }));
  };

  const handleChangeAccent = (accent: AccentCode) => {
    setProgress((prev) => ({ ...prev, accent }));
  };

  const handleToggleReducedMotion = () => {
    setProgress((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  };

  const handleMarkAzHeard = (key: string) => {
    setProgress((prev) => {
      if (prev.heardAzKeys.includes(key)) return prev;
      return {
        ...prev,
        heardAzKeys: [...prev.heardAzKeys, key],
        stars: prev.stars + 1,
      };
    });
  };

  const handleToggleLearned = (wordId: string) => {
    setProgress((prev) => {
      const exists = prev.learnedWordIds.includes(wordId);
      if (exists) {
        return { ...prev, learnedWordIds: prev.learnedWordIds.filter((id) => id !== wordId) };
      }
      return {
        ...prev,
        learnedWordIds: [...prev.learnedWordIds, wordId],
        stars: prev.stars + 1,
      };
    });
  };

  const handleToggleSaved = (wordId: string) => {
    setProgress((prev) => {
      const exists = prev.savedWordIds.includes(wordId);
      return {
        ...prev,
        savedWordIds: exists
          ? prev.savedWordIds.filter((id) => id !== wordId)
          : [...prev.savedWordIds, wordId],
      };
    });
  };

  const handleCompleteStory = (storyId: string) => {
    setProgress((prev) => {
      if (prev.completedStoryIds.includes(storyId)) return prev;
      return {
        ...prev,
        completedStoryIds: [...prev.completedStoryIds, storyId],
        stars: prev.stars + 2,
      };
    });
  };

  const handleEarnStar = () => {
    setProgress((prev) => ({ ...prev, stars: prev.stars + 1 }));
  };

  const handleStartTopicQuiz = (topicId: string) => {
    setQuizTopicId(topicId);
    setActiveTab('play');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintSheet = () => {
    try {
      window.print();
    } catch {
      showToast('Printing is not available in this browser.');
    }
  };

  const handleReset = () => {
    const keptLang = progress.lang;
    const fresh = createDefaultProgress();
    fresh.lang = keptLang;
    setProgress(fresh);
    setSettingsOpen(false);
    showToast(t.resetDoneToast);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFBF5] text-[#242124]">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        stars={progress.stars}
        lang={progress.lang}
        t={t}
        onOpenSettings={() => setSettingsOpen(true)}
        savedCount={progress.savedWordIds.length}
      />

      <main className="no-print flex-1 w-full">
        {activeTab === 'home' && (
          <HomePage
            progress={progress}
            t={t}
            lang={progress.lang}
            accent={progress.accent}
            onSelectAge={handleSelectAge}
            onNavigate={handleNavigate}
            onPrintSheet={handlePrintSheet}
          />
        )}

        {activeTab === 'az' && (
          <AzStudioPage
            ageGroup={progress.ageGroup}
            lang={progress.lang}
            accent={progress.accent}
            heardAzKeys={progress.heardAzKeys}
            t={t}
            onChangeAge={handleSelectAge}
            onMarkHeard={handleMarkAzHeard}
          />
        )}

        {activeTab === 'topics' && (
          <TopicsPage
            ageGroup={progress.ageGroup}
            lang={progress.lang}
            accent={progress.accent}
            learnedWordIds={progress.learnedWordIds}
            savedWordIds={progress.savedWordIds}
            t={t}
            onChangeAge={handleSelectAge}
            onToggleLearned={handleToggleLearned}
            onToggleSaved={handleToggleSaved}
            onStartTopicQuiz={handleStartTopicQuiz}
          />
        )}

        {activeTab === 'stories' && (
          <StoriesPage
            ageGroup={progress.ageGroup}
            lang={progress.lang}
            accent={progress.accent}
            completedStoryIds={progress.completedStoryIds}
            t={t}
            onChangeAge={handleSelectAge}
            onCompleteStory={handleCompleteStory}
          />
        )}

        {activeTab === 'fun' && (
          <FunCornerPage
            ageGroup={progress.ageGroup}
            lang={progress.lang}
            accent={progress.accent}
            t={t}
            onChangeAge={handleSelectAge}
          />
        )}

        {activeTab === 'play' && (
          <PlayQuizPage
            ageGroup={progress.ageGroup}
            topicId={quizTopicId}
            lang={progress.lang}
            accent={progress.accent}
            t={t}
            onChangeAge={handleSelectAge}
            onEarnStar={handleEarnStar}
            onClearTopic={() => setQuizTopicId(null)}
          />
        )}

        {activeTab === 'notebook' && (
          <NotebookPage
            progress={progress}
            accent={progress.accent}
            t={t}
            onToggleSaved={handleToggleSaved}
            onNavigate={handleNavigate}
            onPrintSheet={handlePrintSheet}
          />
        )}
      </main>

      <Footer
        t={t}
        lang={progress.lang}
        onChangeLang={handleChangeLang}
        onNavigate={handleNavigate}
        onSelectAge={handleSelectAge}
        onPrintSheet={handlePrintSheet}
      />

      <SettingsModal
        open={settingsOpen}
        lang={progress.lang}
        accent={progress.accent}
        reducedMotion={progress.reducedMotion}
        t={t}
        onClose={() => setSettingsOpen(false)}
        onChangeLang={handleChangeLang}
        onChangeAccent={handleChangeAccent}
        onToggleReducedMotion={handleToggleReducedMotion}
        onConfirmReset={handleReset}
      />

      <PrintSheet ageGroup={progress.ageGroup} lang={progress.lang} />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#242124] text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-xl max-w-[90vw] text-center"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
