import React from 'react';
import { AGE_GROUP_COPY } from '../data/localization';
import { AGE_GROUPS } from '../data/topicsData';
import type { AgeGroupId, LangCode } from '../types';

interface AgeSwitcherProps {
  ageGroup: AgeGroupId;
  lang: LangCode;
  onChange: (next: AgeGroupId) => void;
  compact?: boolean;
}

export const AgeSwitcher: React.FC<AgeSwitcherProps> = ({
  ageGroup,
  lang,
  onChange,
  compact = false,
}) => {
  return (
    <div
      role="group"
      aria-label="Age group switcher"
      className="flex flex-wrap items-center gap-2.5"
    >
      {AGE_GROUPS.map((meta) => {
        const copy = AGE_GROUP_COPY[meta.id][lang];
        const active = ageGroup === meta.id;
        return (
          <button
            key={meta.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(meta.id)}
            style={
              active
                ? {
                    backgroundColor: meta.accentHex,
                    borderColor: meta.accentHex,
                    boxShadow: `0 3px 0 ${meta.lipHex}`,
                  }
                : undefined
            }
            className={`btn-press inline-flex items-center gap-2 rounded-2xl border-2 font-bold cursor-pointer whitespace-nowrap ${
              compact ? 'px-3.5 py-2 text-sm min-h-[42px]' : 'px-5 py-2.5 text-sm md:text-base min-h-[48px]'
            } ${
              active
                ? 'text-white'
                : 'bg-white border-[#CBBBA4] text-[#534C52] hover:bg-[#F8F1E6] hover:text-[#242124]'
            }`}
          >
            <span>{copy.title}</span>
            <span
              className={`text-xs font-extrabold ${
                active ? 'text-white/90' : 'text-[#6B6369]'
              }`}
            >
              · {copy.rangeLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
};
