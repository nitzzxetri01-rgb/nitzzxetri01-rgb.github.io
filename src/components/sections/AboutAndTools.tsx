import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { EditorialIcon } from '../common/EditorialIcon';
import { AboutCredentialEmblem } from '../graphics/AboutCredentialEmblem';

export const AboutAndTools: React.FC = () => {
  const { aboutInfo, tools, testimonial } = portfolioData;

  return (
    <section
      id="about"
      className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-[45%_55%]"
    >
      {/* LEFT 45%: ABOUT ME — Photo-Free Animated Credential Emblem + Bio */}
      <div className="relative overflow-hidden border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:border-r lg:border-b-0 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
            {aboutInfo.heading}
          </h2>
          <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
        </motion.div>

        <div className="mt-8 space-y-6">
          <AboutCredentialEmblem />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-4"
          >
            {aboutInfo.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-[13.5px] leading-[1.7] text-[#9E938E]"
              >
                {para}
              </p>
            ))}

            <ul className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              {aboutInfo.strengths.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.06em] text-[#EAE0D5]/92"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C82333]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* RIGHT 55%: TOOLS I USE + TESTIMONIAL */}
      <div className="flex flex-col justify-between px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              TOOLS I USE
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
          </motion.div>

          {/* 6 Interactive Tool Tiles */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                className="editorial-card group flex flex-col items-start gap-3 p-4 sm:p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-white/[0.08] bg-[#0B090A]/85 transition-colors group-hover:border-[#C82333]">
                  <EditorialIcon
                    name={tool.icon}
                    className="h-4.5 w-4.5 text-[#C82333]"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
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

        {/* Hairline Divider + Crimson-Quoted Feedback Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-11 border-t border-white/[0.08] pt-9"
        >
          <span
            className="block font-serif text-6xl leading-[0.55] text-[#9E1B24] select-none"
            aria-hidden="true"
          >
            “
          </span>
          <blockquote className="mt-3 font-serif text-[clamp(1.05rem,1.45vw,1.25rem)] leading-[1.6] italic text-[#EAE0D5]/92">
            {testimonial.quote}
          </blockquote>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#9E1B24]" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.18em] uppercase">
              <span className="font-semibold text-[#EAE0D5]">
                {testimonial.author}
              </span>
              <span className="mx-2 text-[#6E6561]">—</span>
              <span className="text-[#9E938E]">{testimonial.role}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
