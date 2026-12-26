import React from 'react';
import { ArtIcon } from '../assets/svgArt';
import { getAzByAge } from '../data/azData';
import { AGE_GROUP_COPY } from '../data/localization';
import { getWordsByAge } from '../data/topicsData';
import type { AgeGroupId, LangCode } from '../types';

interface PrintSheetProps {
  ageGroup: AgeGroupId;
  lang: LangCode;
}

export const PrintSheet: React.FC<PrintSheetProps> = ({ ageGroup, lang }) => {
  const copy = AGE_GROUP_COPY[ageGroup][lang];
  const sampleAz = getAzByAge(ageGroup).slice(0, 8);
  const sampleWords = getWordsByAge(ageGroup).slice(0, 6);

  return (
    <section className="print-only p-4 text-[#242124]">
      <div className="border-b-2 border-[#242124] pb-3 mb-5 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold m-0">KidOL English Study Worksheet</h2>
          <p className="text-sm text-[#534C52] m-0 mt-1">
            {copy.title} ({copy.rangeLabel}) — Practice reading and writing!
          </p>
        </div>
        <div className="text-xs text-[#534C52]">Name: ______________________</div>
      </div>

      <h3 className="text-lg font-bold mb-3">Part 1: A–H Alliteration Sentences</h3>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {sampleAz.map((entry) => (
          <div
            key={entry.letter}
            className="border border-[#CBBBA4] rounded-xl p-3 flex items-start gap-3"
          >
            <div className="font-bold text-3xl text-[#C63F2C] w-10 text-center shrink-0">
              {entry.letter}
            </div>
            <div>
              <div className="font-bold text-sm">{entry.headlineWord}</div>
              <div className="text-xs text-[#242124]">{entry.sentence}</div>
              <div className="mt-2 border-b border-[#999] h-4 w-40" />
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-bold mb-3">Part 2: Vocabulary Practice</h3>
      <div className="space-y-3">
        {sampleWords.map((word) => (
          <div
            key={word.id}
            className="border border-[#CBBBA4] rounded-xl p-3 flex items-center gap-3"
          >
            <ArtIcon artId={word.artwork} className="w-12 h-12 shrink-0" />
            <div className="flex-1">
              <div className="font-bold text-base">
                {word.word} <span className="text-xs font-normal text-[#534C52]">({word.phonics})</span>
              </div>
              <div className="text-xs">{word.example}</div>
              <div className="mt-2 border-b border-[#999] h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
