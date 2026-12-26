import React from 'react';
import { BookMarked, Globe, Star } from 'lucide-react';
import { BrandMark } from '../assets/svgArt';
import { LANGUAGES, type UiStrings } from '../data/localization';
import type { LangCode, TabId } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  stars: number;
  lang: LangCode;
  t: UiStrings;
  onOpenSettings: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  stars,
  lang,
  t,
  onOpenSettings,
  savedCount,
}) => {
  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const navItems: { id: TabId; label: string }[] = [
    { id: 'az', label: t.navAz },
    { id: 'topics', label: t.navTopics },
    { id: 'stories', label: t.navStories },
    { id: 'fun', label: t.navFun },
    { id: 'play', label: t.navPlay },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#E6DAC8]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-[72px] md:h-[82px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand wordmark (single line, prominent) */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="KidOL Home"
          className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2"
        >
          <BrandMark size={48} />
          <span className="font-en-display font-extrabold text-[1.95rem] md:text-[2.45rem] leading-none tracking-tight text-[#C63F2C]">
            KidOL
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-2 text-sm font-bold rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-[#C63F2C] bg-[#FFEAE5]'
                    : 'text-[#534C52] hover:text-[#242124] hover:bg-[#F8F1E6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact action group */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4D6] text-[#4A2E00] border border-[#F2D28B] text-sm font-extrabold tabular-nums whitespace-nowrap"
            aria-label={`${t.starsLabel}: ${stars}`}
            data-testid="header-stars"
          >
            <Star className="w-4 h-4 fill-[#F6B72B] text-[#945C00]" aria-hidden="true" />
            <span>{stars}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('notebook')}
            aria-label={`${t.navNotebook} (${savedCount})`}
            aria-current={activeTab === 'notebook' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'notebook'
                ? 'bg-[#147A58] text-white border-[#0E5C42]'
                : 'bg-white text-[#242124] border-[#CBBBA4] hover:bg-[#F8F1E6]'
            }`}
          >
            <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{t.navNotebook}</span>
            {savedCount > 0 && (
              <span className="tabular-nums text-xs opacity-90">{savedCount}</span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={t.settingsTitle}
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-white border border-[#CBBBA4] text-[#242124] text-sm font-extrabold whitespace-nowrap cursor-pointer hover:bg-[#F8F1E6] transition-colors"
          >
            <Globe className="w-4 h-4 text-[#C63F2C] shrink-0" aria-hidden="true" />
            <span>{currentLang.shortCode}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile horizontal single-line nav row (total sticky height ~108px < 15% of 844px) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden flex items-center gap-1 px-3 py-1.5 overflow-x-auto border-t border-[#E6DAC8] bg-[#FFFBF5]"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'home' ? 'text-[#C63F2C] bg-[#FFEAE5]' : 'text-[#534C52]'
          }`}
        >
          {t.navHome}
        </button>
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'text-[#C63F2C] bg-[#FFEAE5]' : 'text-[#534C52]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
