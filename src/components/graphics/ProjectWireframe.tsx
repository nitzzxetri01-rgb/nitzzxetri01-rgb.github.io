import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Cpu, Layers, PenTool, Sparkles } from 'lucide-react';
import type { WireframeVariant } from '../../data/portfolioData';

interface ProjectWireframeProps {
  variant: WireframeVariant;
  compact?: boolean;
}

/**
 * 100% photo-free dark-mode vector wireframe previews for Featured Work cards & modal.
 */
export const ProjectWireframe: React.FC<ProjectWireframeProps> = ({
  variant,
  compact = false,
}) => {
  return (
    <div
      className={`editorial-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0B0C] ${
        compact ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      {/* Subtle radial crimson sheen */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(158,27,36,0.22),transparent_62%)]"
        aria-hidden="true"
      />

      {variant === 'web-dashboard' && (
        <div className="relative z-10 w-full max-w-[300px] border border-white/10 bg-[#151112]/95 p-3.5 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C82333]" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            </div>
            <Code2 className="h-3.5 w-3.5 text-[#C82333]" strokeWidth={1.5} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[72, 48, 86].map((w, i) => (
              <div
                key={i}
                className="border border-white/[0.07] bg-[#0B090A] p-2"
              >
                <div className="h-1.5 w-6 bg-white/20" />
                <div
                  className="mt-2 h-2 bg-[#9E1B24]/80"
                  style={{ width: `${w}%` }}
                />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 240 58" className="mt-3 h-12 w-full">
            <motion.path
              d="M4 46 L42 36 L82 40 L122 20 L162 28 L202 10 L236 16"
              fill="none"
              stroke="#C82333"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0.25 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
            <line
              x1="4"
              y1="52"
              x2="236"
              y2="52"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            <motion.circle
              cx="202"
              cy="10"
              r="3.5"
              fill="#EAE0D5"
              animate={{ scale: [1, 1.4, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          </svg>
        </div>
      )}

      {variant === 'automation-nodes' && (
        <div className="relative z-10 flex w-full max-w-[300px] items-center justify-between px-2">
          <svg
            viewBox="0 0 280 120"
            fill="none"
            className="h-28 w-full overflow-visible"
          >
            {/* Connecting edges */}
            <path
              d="M48 60 H108 L140 28 H190 M108 60 L140 92 H190 M228 28 L244 60 L228 92"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
            />
            {/* Traveling pulse signal */}
            <motion.circle
              r="3"
              fill="#C82333"
              animate={{ cx: [48, 108, 140, 190], cy: [60, 60, 28, 28] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="3"
              fill="#EAE0D5"
              animate={{ cx: [48, 108, 140, 190], cy: [60, 60, 92, 92] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'linear',
                delay: 1.4,
              }}
            />
            {/* Nodes */}
            <rect
              x="16"
              y="42"
              width="36"
              height="36"
              fill="#151112"
              stroke="#C82333"
              strokeWidth="1.2"
            />
            <rect
              x="190"
              y="10"
              width="36"
              height="36"
              fill="#151112"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
            />
            <rect
              x="190"
              y="74"
              width="36"
              height="36"
              fill="#151112"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
            />
            <circle cx="108" cy="60" r="6" fill="#9E1B24" />
            <circle cx="244" cy="60" r="5" fill="#EAE0D5" />
          </svg>
          <div className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center border border-[#9E1B24]/50 bg-[#151112]">
            <Cpu className="h-3.5 w-3.5 text-[#C82333]" strokeWidth={1.5} />
          </div>
        </div>
      )}

      {variant === 'academic-monograph' && (
        <div className="relative z-10 w-full max-w-[280px] border border-white/10 bg-[#151112]/95 p-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div className="space-y-1">
              <div className="h-2 w-24 bg-[#EAE0D5]/80" />
              <div className="h-1 w-14 bg-[#C82333]/80" />
            </div>
            <BookOpen className="h-4 w-4 text-[#C82333]" strokeWidth={1.5} />
          </div>
          <div className="mt-3.5 grid grid-cols-5 items-end gap-2">
            {[38, 64, 48, 86, 70].map((pct, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0.3 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                style={{ height: `${pct * 0.42}px`, transformOrigin: 'bottom' }}
                className={i === 3 ? 'bg-[#C82333]' : 'bg-white/20'}
              />
            ))}
          </div>
          <div className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3">
            <div className="h-1 w-full bg-white/15" />
            <div className="h-1 w-5/6 bg-white/12" />
            <div className="h-1 w-2/3 bg-white/10" />
          </div>
        </div>
      )}

      {variant === 'animation-kinetic' && (
        <div className="relative z-10 flex h-32 w-32 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-white/20"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-4 rounded-full border border-[#C82333]/70"
          />
          <motion.div
            animate={{ scale: [0.92, 1.12, 0.92] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#EAE0D5]/30 bg-[#151112]"
          >
            <Sparkles className="h-5 w-5 text-[#C82333]" strokeWidth={1.5} />
          </motion.div>
        </div>
      )}

      {variant === 'graphic-identity' && (
        <div className="relative z-10 flex w-full max-w-[260px] items-center justify-between gap-4">
          <motion.div
            whileHover={{ rotate: 8 }}
            className="relative flex aspect-square w-24 shrink-0 items-center justify-center border border-[#C82333]/65 bg-[#151112]"
          >
            <span className="font-serif text-3xl font-bold text-[#EAE0D5]">
              NC
            </span>
            <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 bg-[#C82333]" />
          </motion.div>
          <div className="flex-1 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-16 bg-[#EAE0D5]/80" />
              <PenTool className="h-3.5 w-3.5 text-[#C82333]" strokeWidth={1.5} />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-6 bg-[#0B090A] border border-white/15" />
              <div className="h-6 bg-[#9E1B24]" />
              <div className="h-6 bg-[#EAE0D5]" />
            </div>
            <div className="h-1 w-4/5 bg-white/15" />
          </div>
        </div>
      )}

      {variant === 'web-editorial' && (
        <div className="relative z-10 w-full max-w-[290px] border border-white/10 bg-[#151112]/95 p-3.5 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <div className="h-2 w-12 bg-[#EAE0D5]/75" />
            <Layers className="h-3.5 w-3.5 text-[#C82333]" strokeWidth={1.5} />
          </div>
          <div className="mt-3 border border-white/[0.08] bg-[#0B090A] p-3 text-center">
            <div className="mx-auto h-3 w-28 bg-[#EAE0D5]/90" />
            <div className="mx-auto mt-2 h-1.5 w-20 bg-white/20" />
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="mx-auto mt-3 h-4 w-16 bg-[#9E1B24]"
            />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="h-6 border border-white/[0.07] bg-[#0B090A]" />
            <div className="h-6 border border-[#9E1B24]/35 bg-[#0B090A]" />
          </div>
        </div>
      )}
    </div>
  );
};
