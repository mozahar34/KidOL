import React from 'react';
import { Printer } from 'lucide-react';
import { BrandMark } from '../assets/svgArt';
import { AGE_GROUP_COPY, LANGUAGES, type UiStrings } from '../data/localization';
import { AGE_GROUPS } from '../data/topicsData';
import type { AgeGroupId, LangCode, TabId } from '../types';

interface FooterProps {
  t: UiStrings;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  onNavigate: (tab: TabId) => void;
  onSelectAge: (age: AgeGroupId) => void;
  onPrintSheet: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  lang,
  onChangeLang,
  onNavigate,
  onSelectAge,
  onPrintSheet,
}) => {
  return (
    <footer className="no-print bg-[#2B2524] text-[#F6EFE4] pt-12 pb-8 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <BrandMark size={52} onDark />
              <span className="font-en-display font-extrabold text-4xl tracking-tight text-white">
                KidOL
              </span>
            </div>
            <p className="text-sm text-[#DED3C5] leading-relaxed max-w-xs m-0">
              {t.footerDesc}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FFD270] mb-3">{t.footerExplore}</h3>
            <ul className="space-y-2 text-sm list-none p-0 m-0">
              {([
                ['home', t.navHome],
                ['az', t.navAz],
                ['topics', t.navTopics],
                ['stories', t.navStories],
                ['fun', t.navFun],
                ['play', t.navPlay],
                ['notebook', t.navNotebook],
              ] as [TabId, string][]).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-[#FFD270] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('home');
                    window.setTimeout(() => {
                      document
                        .getElementById('parent-feedback')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 80);
                  }}
                  className="hover:text-[#FFD270] transition-colors cursor-pointer"
                >
                  {t.feedbackFooterLink}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FFD270] mb-3">{t.footerAgeWorlds}</h3>
            <ul className="space-y-2 text-sm list-none p-0 m-0">
              {AGE_GROUPS.map((meta) => {
                const copy = AGE_GROUP_COPY[meta.id][lang];
                return (
                  <li key={meta.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectAge(meta.id);
                        onNavigate('az');
                      }}
                      className="hover:text-[#FFD270] transition-colors cursor-pointer"
                    >
                      {copy.title} · {copy.rangeLabel}
                    </button>
                  </li>
                );
              })}
            </ul>

            <h3 className="text-sm font-bold text-[#FFD270] mt-6 mb-3">{t.footerAssetsTitle}</h3>
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={onPrintSheet}
                className="inline-flex items-center gap-2 text-sm text-[#E5F6EF] hover:text-[#FFD270] font-bold cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                {t.printSheetBtn}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FFD270] mb-3">{t.footerLanguages}</h3>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => {
                const active = l.code === lang;
                return (
                  <button
                    key={l.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeLang(l.code)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#FFD270] border-[#FFD270] text-[#242124]'
                        : 'border-white/25 text-[#F6EFE4] hover:border-[#FFD270]'
                    }`}
                  >
                    {l.nativeLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#CFC3B4]">
          <span>© 2026 KidOL</span>
          <span>{t.freeAssetsNote}</span>
        </div>
      </div>
    </footer>
  );
};
