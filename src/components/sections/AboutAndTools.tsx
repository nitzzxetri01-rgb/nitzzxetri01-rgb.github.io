import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { handleSpotlightMove } from '../../utils/spotlight';
import { EditorialIcon } from '../common/EditorialIcon';
import { AboutCredentialEmblem } from '../graphics/AboutCredentialEmblem';

export const AboutAndTools: React.FC = () => {
  const { aboutInfo, tools, testimonial, personal } = portfolioData;
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const isPortraitInView = useInView(portraitWrapRef, {
    once: true,
    amount: 'some',
  });

  const { scrollYProgress } = useScroll({
    target: portraitWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const frameGlowOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [0.2, 0.65, 0.25],
  );

  return (
    <section id="about" className="border-b border-white/[0.08]">
      {/* ROW 1: Editorial Portrait (42%) | About Story + Credentials (58%) */}
      <div className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-[42%_58%]">
        {/* LEFT: Framed Seated Editorial Portrait with Curtain Reveal + Parallax */}
        <div
          ref={portraitWrapRef}
          className="relative flex flex-col justify-center border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:border-r lg:border-b-0 lg:px-10 lg:py-20"
        >
          {/* Mobile/tablet section title appears above portrait for natural reading flow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="mb-7 lg:hidden"
          >
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              {aboutInfo.heading}
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
          </motion.div>

          <figure className="group relative mx-auto w-full max-w-[420px] lg:max-w-none">
            {/* Subtle scroll-reactive crimson halo behind portrait */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: frameGlowOpacity }}
              className="pointer-events-none absolute -inset-3 rounded-[2px] bg-[radial-gradient(circle_at_50%_65%,rgba(158,27,36,0.42),transparent_70%)] blur-xl"
            />

            <motion.div
              initial={{ opacity: 0.01, y: 20 }}
              animate={
                isPortraitInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.01, y: 20 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden border border-white/[0.12] bg-[#120E0F] transition-colors duration-500 group-hover:border-[#9E1B24]/70"
            >
              {/* Curtain reveal overlay sweeping upward — avoids clipping the IntersectionObserver box */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 1 }}
                animate={isPortraitInView ? { scaleY: 0 } : { scaleY: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 z-20 origin-top bg-[#0B090A]"
              />

              {/* Parallax editorial photograph */}
              <motion.img
                src={personal.aboutPortrait}
                alt={`${personal.fullName} — seated editorial portrait with laptop`}
                decoding="async"
                style={{ y: imageParallaxY }}
                className="h-[112%] w-full -translate-y-[6%] object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle moody vignette fusing dark suit/sofa into site palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B090A]/90 via-[#0B090A]/10 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,transparent_48%,rgba(11,9,10,0.48)_100%)]"
              />

              {/* Hover diagonal sheen pass */}
              <div
                aria-hidden="true"
                className="portrait-sheen-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/[0.14] to-transparent"
              />

              {/* Razor-sharp crimson editorial corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-30 h-5 w-5 border-t-2 border-l-2 border-[#C82333]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 z-30 h-5 w-5 border-r-2 border-b-2 border-[#C82333]"
              />

              {/* Minimal bottom-left editorial plate */}
              <figcaption className="absolute right-4 bottom-4 left-4 z-30 flex items-end justify-between gap-3 border-t border-white/[0.14] pt-3">
                <div>
                  <p className="font-display text-[1.05rem] leading-none tracking-[0.06em] text-[#EAE0D5] uppercase">
                    {personal.fullName}
                  </p>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.18em] text-[#EAE0D5]/70 uppercase">
                    Strategy · Design · Execution
                  </p>
                </div>
                <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#C82333] animate-crimson-pulse" />
              </figcaption>
            </motion.div>
          </figure>
        </div>

        {/* RIGHT: About Heading, Bio Narrative, Strengths & 2×2 Credential Emblem */}
        <div className="flex flex-col justify-center px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="hidden lg:block"
          >
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              {aboutInfo.heading}
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 h-[2px] w-12 origin-left bg-[#9E1B24]"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-4 lg:mt-7"
          >
            {aboutInfo.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-[13.5px] leading-[1.72] text-[#9E938E] sm:text-[14px]"
              >
                {para}
              </p>
            ))}

            <ul className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              {aboutInfo.strengths.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                  className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.06em] text-[#EAE0D5]/92"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C82333]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="mt-8">
            <AboutCredentialEmblem />
          </div>
        </div>
      </div>

      {/* ROW 2: Balanced Split — TOOLS I USE (58%) | Crimson-Quoted Testimonial (42%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[58%_42%]">
        <div className="border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:border-r lg:border-b-0 lg:px-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              TOOLS I USE
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 h-[2px] w-12 origin-left bg-[#9E1B24]"
              aria-hidden="true"
            />
          </motion.div>

          {/* 6 Interactive Spotlight Tool Tiles */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                onPointerMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: index * 0.055 }}
                whileHover={{ y: -3 }}
                className="editorial-card spotlight-hover group flex flex-col items-start gap-3 overflow-hidden p-4 sm:p-5"
              >
                <div className="relative z-10 flex h-10 w-10 items-center justify-center border border-white/[0.08] bg-[#0B090A]/85 transition-all duration-300 group-hover:scale-105 group-hover:border-[#C82333]">
                  <EditorialIcon
                    name={tool.icon}
                    className="h-4.5 w-4.5 text-[#C82333]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="relative z-10">
                  <h3 className="text-[12.5px] font-semibold leading-snug text-[#EAE0D5]">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#9E938E] uppercase">
                    {tool.stackLabel}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Crimson-Quoted Collaborator Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex flex-col justify-center overflow-hidden px-4 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full spotlight-crimson-soft blur-2xl"
          />
          <div className="relative z-10">
            <span
              className="block font-serif text-6xl leading-[0.55] text-[#9E1B24] select-none"
              aria-hidden="true"
            >
              “
            </span>
            <blockquote className="mt-3 font-serif text-[clamp(1.05rem,1.45vw,1.25rem)] leading-[1.65] italic text-[#EAE0D5]/92">
              {testimonial.quote}
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9E1B24]" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.18em] uppercase">
                <span className="font-semibold text-[#EAE0D5]">
                  {testimonial.author}
                </span>
                <span className="mx-2 text-[#6E6561]">—</span>
                <span className="text-[#9E938E]">{testimonial.role}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
