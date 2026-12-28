import React from 'react';
import { portfolioData } from '../../data/portfolioData';

/**
 * Infinite horizontal editorial ticker linking the Hero to the Services section.
 * Pauses smoothly on hover and stops automatically under prefers-reduced-motion.
 */
export const DisciplineMarquee: React.FC = () => {
  const items = [
    ...portfolioData.personal.pillars,
    'NKC PROJENTRA GLOBAL SERVICES',
  ];

  const renderTrack = (copyKey: string) => (
    <div
      key={copyKey}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
      aria-hidden={copyKey === 'b' ? 'true' : undefined}
    >
      {items.map((item) => (
        <div key={`${copyKey}-${item}`} className="flex shrink-0 items-center gap-8 sm:gap-10">
          <span className="font-display text-[13px] tracking-[0.14em] text-[#EAE0D5]/80 uppercase sm:text-[14px]">
            {item}
          </span>
          <span
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C82333]"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-shell relative overflow-hidden border-b border-white/[0.08] bg-[#110D0E] py-3.5 select-none"
      aria-label="Core disciplines ticker"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#110D0E] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#110D0E] to-transparent sm:w-20"
      />

      <div className="marquee-track flex w-max">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </div>
  );
};
