import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData, type ServiceId } from '../../data/portfolioData';
import { EditorialIcon } from '../common/EditorialIcon';
import { SignatureSvg } from '../common/SignatureSvg';
import { KineticServiceOrbit } from '../graphics/KineticServiceOrbit';

interface HeroSectionProps {
  activeServiceId: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeServiceId,
  onSelectService,
}) => {
  const { personal, heroStats, meta } = portfolioData;
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mastheadY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const mastheadOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] px-4 pt-5 pb-10 sm:px-8 sm:pt-6 sm:pb-12 lg:px-12 lg:pt-6 lg:pb-12"
    >
      {/* Full-width condensed masthead with masked editorial rise & scroll drift */}
      <motion.div
        style={{ y: mastheadY, opacity: mastheadOpacity }}
        className="relative z-10 w-full overflow-hidden text-center select-none"
      >
        <motion.h1
          initial={{ y: '88%', opacity: 0.01 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-full font-display text-[clamp(3.85rem,17.5vw,13.6rem)] leading-[0.82] tracking-[-0.015em] text-[#EAE0D5] uppercase"
        >
          {meta.mastheadWord}
        </motion.h1>
      </motion.div>

      {/* Subtle animated hairline connecting masthead to hero grid */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-4 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-white/[0.16] to-transparent sm:mt-5"
        aria-hidden="true"
      />

      {/* Responsive Hero Grid:
          Mobile (<768px): Portrait Orbit -> Name/Creds/Bio/Stats -> Disciplines & Quote
          Tablet (768–1279px): Portrait Orbit centered -> Left & Right side-by-side
          Desktop (>=1280px): Left | Portrait Orbit | Right */}
      <div className="relative z-20 mt-6 grid grid-cols-1 items-end gap-9 md:grid-cols-2 lg:mt-5 lg:grid-cols-[1fr_minmax(340px,440px)_1fr] lg:gap-8 xl:grid-cols-[1fr_460px_1fr] xl:gap-10">
        {/* CENTER FOCAL POINT: Transparent Portrait + 5 Animated Orbiting Service Nodes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={{ y: orbitY }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 md:col-span-2 lg:order-2 lg:col-span-1"
        >
          <KineticServiceOrbit
            activeServiceId={activeServiceId}
            onSelectService={onSelectService}
          />
        </motion.div>

        {/* LEFT COLUMN: Disciplines, Quote & Signature (ordered 3rd on mobile, 1st on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 flex h-full flex-col justify-between gap-7 border-t border-white/[0.08] pt-7 md:order-2 md:border-t-0 md:pt-0 lg:order-1 lg:pb-3"
        >
          <div>
            <p className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[0.94] tracking-[0.02em] text-[#EAE0D5] uppercase">
              {personal.pillarHeadline.map((word, i) => (
                <span key={word} className="block">
                  {word}
                  {i < personal.pillarHeadline.length - 1 && (
                    <span className="ml-1.5 text-[#C82333]">/</span>
                  )}
                </span>
              ))}
            </p>

            <ul className="mt-4 space-y-1.5 sm:mt-5">
              {personal.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="text-[10.5px] font-medium tracking-[0.19em] text-[#9E938E] uppercase sm:text-[11px]"
                >
                  {pillar}
                </li>
              ))}
            </ul>

            <div className="mt-5 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
          </div>

          <div className="max-w-xs">
            <span
              className="block font-serif text-5xl leading-[0.6] text-[#9E1B24] select-none"
              aria-hidden="true"
            >
              “
            </span>
            <p className="mt-2 text-[11px] font-medium leading-[1.7] tracking-[0.13em] text-[#EAE0D5]/92 uppercase">
              {personal.heroQuote}
            </p>
            <div className="mt-4">
              <SignatureSvg className="h-10 w-auto sm:h-11" />
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Name, Credentials, Bio & 3 Stats (ordered 2nd on mobile, 3rd on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex h-full flex-col justify-end md:order-3 lg:pb-3"
        >
          <div>
            <h2 className="font-serif text-[clamp(2.15rem,3.4vw,3.15rem)] font-bold leading-[1.02] tracking-[0.04em] text-[#EAE0D5] uppercase">
              <span className="block">{personal.firstName}</span>
              <span className="block">{personal.lastName}</span>
            </h2>

            {/* Wrapped Credential Chips */}
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {personal.credentialChips.map((chip) => (
                <span
                  key={chip}
                  className="border border-[#9E1B24]/45 bg-[#151112] px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#EAE0D5]/90 uppercase"
                >
                  {chip}
                </span>
              ))}
            </div>

            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.68] text-[#9E938E]">
              {personal.heroBio}
            </p>

            {/* Hairline divider + 3 animated-icon stat blocks */}
            <div className="mt-6 border-t border-white/[0.1] pt-5">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-2 xl:gap-4">
                {heroStats.map((stat, idx) => (
                  <div key={stat.id} className="flex min-w-0 flex-col gap-1.5">
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <motion.span
                        animate={{ y: [0, -2, 0] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          delay: idx * 0.35,
                          ease: 'easeInOut',
                        }}
                        className="inline-flex shrink-0"
                      >
                        <EditorialIcon
                          name={stat.icon}
                          className="h-3 w-3 text-[#C82333] sm:h-3.5 sm:w-3.5"
                          strokeWidth={1.6}
                        />
                      </motion.span>
                      <span className="font-display text-[1.2rem] leading-none tracking-[0.02em] text-[#EAE0D5] sm:text-[1.5rem] lg:text-[1.25rem] xl:text-[1.7rem]">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-[8.5px] font-medium leading-[1.32] tracking-[0.1em] text-[#9E938E] uppercase sm:text-[9.5px] sm:tracking-[0.13em]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
