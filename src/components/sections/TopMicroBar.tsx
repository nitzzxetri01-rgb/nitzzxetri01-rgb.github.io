import React from 'react';
import { LinkedInGlyph } from '../common/LinkedInGlyph';
import { portfolioData } from '../../data/portfolioData';

export const TopMicroBar: React.FC = () => {
  const { meta, personal } = portfolioData;

  return (
    <header className="border-b border-white/[0.08] px-4 py-2.5 sm:px-8 sm:py-3 lg:px-12">
      <div className="flex items-center justify-between gap-2">
        <a
          href="#top"
          className="text-[10px] font-medium tracking-[0.22em] text-[#EAE0D5]/88 uppercase whitespace-nowrap transition-colors hover:text-[#EAE0D5] sm:text-[11px] sm:tracking-[0.26em]"
        >
          {meta.topLeftLabel}
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#C82333] animate-crimson-pulse"
              aria-hidden="true"
            />
            <span className="hidden text-[10px] font-medium tracking-[0.2em] text-[#9E938E] uppercase sm:inline sm:text-[11px]">
              {meta.availabilityLabel}
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.14em] text-[#9E938E] uppercase sm:hidden">
              FREELANCE
            </span>
          </div>

          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Nitesh Chettri's LinkedIn profile"
            title="LinkedIn Profile"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.1] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-[#C82333] sm:h-8 sm:w-8"
          >
            <LinkedInGlyph className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </header>
  );
};
