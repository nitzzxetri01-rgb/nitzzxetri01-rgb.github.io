import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { EditorialIcon } from '../common/EditorialIcon';

/**
 * Photo-free crimson-backlit About Me multidisciplinary emblem card
 * showcasing 4 floating/pulsing credential badges.
 */
export const AboutCredentialEmblem: React.FC = () => {
  const { credentials } = portfolioData.aboutInfo;

  return (
    <div className="relative overflow-hidden border border-[#9E1B24]/40 bg-[#120E0F] p-5 sm:p-6">
      {/* Subtle blueprint grid */}
      <div
        className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      {/* Crimson spotlight glow behind center */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full spotlight-crimson blur-2xl"
        aria-hidden="true"
      />

      {/* Corner editorial marks */}
      <span
        className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t border-l border-[#C82333]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r border-b border-[#C82333]"
        aria-hidden="true"
      />

      <div className="relative z-10 mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="text-[10px] font-semibold tracking-[0.22em] text-[#EAE0D5]/85 uppercase">
          Multidisciplinary Foundation
        </span>
        <span className="h-2 w-2 rounded-full bg-[#C82333] animate-crimson-pulse" />
      </div>

      {/* 2x2 Floating Credential Badges */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {credentials.map((cred, index) => (
          <motion.div
            key={cred.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -2 }}
            className="editorial-card group flex items-start gap-3 bg-[#0B090A]/85 p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#9E1B24]/45 bg-[#151112] transition-colors group-hover:border-[#C82333]">
              <EditorialIcon
                name={cred.icon}
                className="h-4 w-4 text-[#C82333]"
                strokeWidth={1.5}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-[12px] font-semibold leading-snug text-[#EAE0D5]">
                {cred.title}
              </h3>
              <p className="mt-0.5 text-[10.5px] leading-snug text-[#9E938E]">
                {cred.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
