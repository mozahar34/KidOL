import React, { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { ACCENTS, LANGUAGES, type UiStrings } from '../data/localization';
import type { AccentCode, LangCode } from '../types';
import { describeActiveVoice, hasSpeechVoice, speakText } from '../utils/audio';

interface SettingsModalProps {
  open: boolean;
  lang: LangCode;
  accent: AccentCode;
  reducedMotion: boolean;
  t: UiStrings;
  onClose: () => void;
  onChangeLang: (lang: LangCode) => void;
  onChangeAccent: (accent: AccentCode) => void;
  onToggleReducedMotion: () => void;
  onConfirmReset: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  lang,
  accent,
  reducedMotion,
  t,
  onClose,
  onChangeLang,
  onChangeAccent,
  onToggleReducedMotion,
  onConfirmReset,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!open) return null;

  const voiceLabel = describeActiveVoice(accent);
  const realVoice = hasSpeechVoice(accent);

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setConfirmingReset(false);
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-[#FFFBF5] rounded-t-[28px] sm:rounded-[28px] border border-[#E6DAC8] p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="settings-modal-title" className="font-display font-bold text-2xl text-[#242124] m-0">
            {t.settingsTitle}
          </h2>
          <button
            type="button"
            aria-label={t.closeBtn}
            onClick={() => {
              setConfirmingReset(false);
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-white border border-[#CBBBA4] inline-flex items-center justify-center cursor-pointer hover:bg-[#F8F1E6]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* 6 Languages */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#534C52] m-0">{t.interfaceLangLabel}</h3>
          <div className="grid grid-cols-2 gap-2">
            {LANGUAGES.map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLang(l.code)}
                  className={`min-h-[46px] px-4 py-2 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#C63F2C] border-[#C63F2C] text-white shadow-[0_3px_0_#962D1E]'
                      : 'bg-white border-[#CBBBA4] text-[#242124] hover:bg-[#F8F1E6]'
                  }`}
                >
                  {l.nativeLabel}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#6B6369] m-0">{t.learningStayEnglishNote}</p>
        </div>

        {/* Voice accent */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#534C52] m-0">{t.voiceAccentLabel}</h3>
          <div className="grid grid-cols-2 gap-2">
            {ACCENTS.map((ac) => {
              const active = ac.code === accent;
              return (
                <button
                  key={ac.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeAccent(ac.code)}
                  className={`min-h-[46px] px-4 py-2 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#265EC4] border-[#265EC4] text-white shadow-[0_3px_0_#1A4594]'
                      : 'bg-white border-[#CBBBA4] text-[#242124] hover:bg-[#F8F1E6]'
                  }`}
                >
                  {ac.shortTag} · {ac.label}
                </button>
              );
            })}
          </div>
          <div className="bg-[#E8F1FF] border border-[#B7D5FF] rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-bold text-[#103470] min-w-0 flex-1">
              {t.voiceActiveLabel}: {voiceLabel}
              {!realVoice && <div className="mt-1 opacity-85">{t.chimeFallbackNote}</div>}
            </div>
            <button
              type="button"
              onClick={() =>
                speakText('Hello! Welcome to KidOL English learning!', { accent, rate: 0.92, mood: 'excited' })
              }
              className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#265EC4] text-white font-bold text-xs cursor-pointer shrink-0"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              {t.testVoiceBtn}
            </button>
          </div>
        </div>

        {/* Calm motion toggle */}
        <div className="flex items-center justify-between gap-4 bg-white border border-[#E6DAC8] rounded-2xl p-4">
          <div>
            <div className="font-bold text-sm text-[#242124]">{t.calmMotionLabel}</div>
            <div className="text-xs text-[#6B6369]">{t.calmMotionDesc}</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reducedMotion}
            aria-label={t.calmMotionLabel}
            onClick={onToggleReducedMotion}
            className={`relative w-14 h-8 rounded-full transition-colors cursor-pointer shrink-0 ${
              reducedMotion ? 'bg-[#147A58]' : 'bg-[#CBBBA4]'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                reducedMotion ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Guarded reset */}
        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="w-full min-h-[44px] rounded-xl border border-[#E7A79D] bg-white text-[#C63F2C] font-bold text-sm cursor-pointer hover:bg-[#FFEAE5]"
          >
            {t.resetProgressBtn}
          </button>
        ) : (
          <div className="bg-[#FFEAE5] border border-[#E7A79D] rounded-2xl p-4 space-y-3">
            <div className="font-bold text-sm text-[#6B1B12]">{t.resetConfirmTitle}</div>
            <p className="text-xs text-[#6B1B12] m-0">{t.resetConfirmBody}</p>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-4 py-2 rounded-xl bg-white border border-[#CBBBA4] text-[#242124] font-bold text-xs cursor-pointer"
              >
                {t.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmingReset(false);
                  onConfirmReset();
                }}
                className="px-4 py-2 rounded-xl bg-[#C63F2C] text-white font-bold text-xs cursor-pointer"
              >
                {t.confirmResetBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
