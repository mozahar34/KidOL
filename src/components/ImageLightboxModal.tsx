import React, { useEffect } from 'react';
import { Volume2, X } from 'lucide-react';
import { ArtIcon } from '../assets/svgArt';
import { isFullSceneImage } from '../assets/watercolor';

export interface LightboxSubject {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  artId?: string;
  softBg?: string;
  accentHex?: string;
  spokenText?: string;
  listenLabel?: string;
}

interface ImageLightboxModalProps {
  subject: LightboxSubject | null;
  onClose: () => void;
  onListen?: (text: string) => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  subject,
  onClose,
  onListen,
}) => {
  useEffect(() => {
    if (!subject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [subject, onClose]);

  if (!subject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={subject.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] max-h-[92vh] overflow-y-auto bg-white rounded-[32px] border border-[#E6DAC8] shadow-2xl p-6 md:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#FFFBF5] border border-[#CBBBA4] text-[#242124] hover:bg-[#F8F1E6] cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          className={`w-full max-w-[600px] ${
            isFullSceneImage(subject.image) ? 'aspect-[4/3]' : 'aspect-square p-4'
          } mx-auto rounded-[28px] border border-[#E6DAC8] flex items-center justify-center overflow-hidden`}
          style={{ backgroundColor: subject.softBg || '#FFF8EB' }}
        >
          {subject.image ? (
            <img
              src={subject.image}
              alt={subject.title}
              className={`w-full h-full select-none ${
                isFullSceneImage(subject.image)
                  ? 'object-cover'
                  : 'object-contain drop-shadow-[0_12px_24px_rgba(36,33,36,0.12)]'
              }`}
            />
          ) : subject.artId ? (
            <ArtIcon artId={subject.artId} className="w-full h-full" label={subject.title} />
          ) : null}
        </div>

        <div className="text-center space-y-2 max-w-xl mx-auto">
          {subject.subtitle && (
            <p
              className="text-sm font-extrabold m-0"
              style={{ color: subject.accentHex || '#147A58' }}
            >
              {subject.subtitle}
            </p>
          )}
          <h2 className="font-en-display font-bold text-3xl text-[#242124] m-0">
            {subject.title}
          </h2>
          {subject.description && (
            <p className="font-en-content text-base text-[#534C52] leading-relaxed m-0">
              {subject.description}
            </p>
          )}
          {subject.spokenText && onListen && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onListen(subject.spokenText!)}
                className="btn-press inline-flex items-center gap-2 min-h-[48px] px-7 py-2.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer"
                style={{ backgroundColor: subject.accentHex || '#C63F2C' }}
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                {subject.listenLabel || 'Listen'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
