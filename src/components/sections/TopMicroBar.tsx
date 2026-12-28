import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LinkedInGlyph } from '../common/LinkedInGlyph';
import { portfolioData } from '../../data/portfolioData';

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export const TopMicroBar: React.FC = () => {
  const { meta, personal } = portfolioData;
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScrollTop = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B090A]/85 px-4 py-2.5 backdrop-blur-md sm:px-8 sm:py-2.5 lg:px-12">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Compact brand mark on mobile / interactive section nav on tablet & desktop */}
        <a
          href="#top"
          className="font-display text-[13px] tracking-[0.14em] text-[#EAE0D5] uppercase transition-colors hover:text-[#C82333] sm:hidden"
        >
          NKC
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 sm:flex md:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-2.5 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#EAE0D5]'
                    : 'text-[#9E938E] hover:text-[#EAE0D5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute right-2.5 bottom-0 left-2.5 h-[1.5px] bg-[#C82333]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Availability indicator & clean LinkedIn link */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#C82333] animate-crimson-pulse"
              aria-hidden="true"
            />
            <span className="hidden text-[10px] font-medium tracking-[0.2em] text-[#9E938E] uppercase md:inline md:text-[11px]">
              {meta.availabilityLabel}
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.14em] text-[#9E938E] uppercase md:hidden">
              FREELANCE
            </span>
          </div>

          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Nitesh Chettri's LinkedIn profile"
            title="LinkedIn"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.1] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-[#C82333] sm:h-8 sm:w-8"
          >
            <LinkedInGlyph className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </header>
  );
};
