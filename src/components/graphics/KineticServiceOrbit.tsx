import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData, type ServiceId } from '../../data/portfolioData';
import { EditorialIcon } from '../common/EditorialIcon';
import { RotatingStamp } from '../common/RotatingStamp';

interface KineticServiceOrbitProps {
  activeServiceId: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
}

interface OrbitNodePosition {
  id: ServiceId;
  desktopPos: string;
  floatY: number[];
  duration: number;
  delay: number;
}

const orbitPositions: OrbitNodePosition[] = [
  {
    id: 'web',
    desktopPos: 'top-[22%] -left-3 sm:top-[20%] sm:-left-6 lg:top-[24%] lg:-left-8',
    floatY: [0, -6, 0],
    duration: 4.2,
    delay: 0,
  },
  {
    id: 'academic',
    desktopPos: 'top-[52%] -left-4 sm:top-[50%] sm:-left-8 lg:top-[54%] lg:-left-11',
    floatY: [0, 5, 0],
    duration: 4.8,
    delay: 0.4,
  },
  {
    id: 'graphic',
    desktopPos: 'top-[38%] -right-3 sm:top-[42%] sm:-right-7 lg:top-[42%] lg:-right-9',
    floatY: [0, -5, 0],
    duration: 4.4,
    delay: 0.8,
  },
  {
    id: 'animation',
    desktopPos: 'bottom-[15%] -left-1 sm:bottom-[14%] sm:-left-4 lg:bottom-[16%] lg:-left-5',
    floatY: [0, -4, 0],
    duration: 3.9,
    delay: 0.2,
  },
  {
    id: 'automation',
    desktopPos: 'bottom-[14%] -right-2 sm:bottom-[14%] sm:-right-5 lg:bottom-[14%] lg:-right-7',
    floatY: [0, 6, 0],
    duration: 5.1,
    delay: 0.6,
  },
];

/**
 * Hero Centerpiece:
 * Nitesh's transparent cutout portrait backed by crimson concentric SVG rings,
 * surrounded by 5 clickable orbiting service icon nodes and the rotating stamp.
 */
export const KineticServiceOrbit: React.FC<KineticServiceOrbitProps> = ({
  activeServiceId,
  onSelectService,
}) => {
  const { personal, meta, services } = portfolioData;

  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[350px] lg:max-w-[430px] xl:max-w-[460px]">
      {/* Radiant crimson radial spotlight backdrop */}
      <div
        className="pointer-events-none absolute top-[12%] left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full spotlight-crimson sm:h-[380px] sm:w-[380px] lg:h-[490px] lg:w-[490px]"
        aria-hidden="true"
      />

      {/* Slowly pulsing & counter-rotating concentric SVG orbit rings behind portrait */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="pointer-events-none absolute top-[4%] left-1/2 z-0 h-[92%] w-[92%] -translate-x-1/2"
        aria-hidden="true"
      >
        {/* Outer dashed orbit track */}
        <circle
          cx="210"
          cy="210"
          r="194"
          stroke="rgba(255, 255, 255, 0.09)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="origin-center animate-spin-reverse-slow"
        />
        {/* Mid subtle crimson orbit arc */}
        <circle
          cx="210"
          cy="210"
          r="164"
          stroke="rgba(158, 27, 36, 0.42)"
          strokeWidth="1"
          strokeDasharray="140 60 80 60"
          className="origin-center animate-spin-slow"
        />
        {/* Inner glowing halo ring */}
        <circle
          cx="210"
          cy="210"
          r="128"
          stroke="rgba(234, 224, 213, 0.08)"
          strokeWidth="1"
        />
        {/* Subtle cross-hair editorial ticks */}
        <line x1="210" y1="6" x2="210" y2="22" stroke="rgba(200,35,51,0.55)" strokeWidth="1" />
        <line x1="210" y1="398" x2="210" y2="414" stroke="rgba(200,35,51,0.55)" strokeWidth="1" />
        <line x1="6" y1="210" x2="22" y2="210" stroke="rgba(200,35,51,0.55)" strokeWidth="1" />
        <line x1="398" y1="210" x2="414" y2="210" stroke="rgba(200,35,51,0.55)" strokeWidth="1" />
      </svg>

      {/* Slowly rotating circular text stamp on upper-right perimeter */}
      <RotatingStamp
        text={meta.stampText}
        className="absolute top-[2%] right-[-0.35rem] z-30 sm:top-[3%] sm:right-[-1rem] lg:top-[5%] lg:right-[-1.5rem]"
      />

      {/* Transparent cutout portrait of Nitesh Chettri */}
      <div className="relative z-10 flex aspect-[1/1.05] w-full items-end justify-center pt-4">
        <img
          src={personal.heroPortrait}
          alt={`${personal.fullName} — transparent editorial portrait`}
          className="cutout-bottom-fade relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.72)]"
        />
      </div>

      {/* 5 Clickable Animated Floating Service Icon Nodes */}
      {orbitPositions.map((pos) => {
        const service = services.find((s) => s.id === pos.id);
        if (!service) return null;
        const isActive = activeServiceId === service.id;

        return (
          <motion.button
            key={service.id}
            type="button"
            onClick={() => onSelectService(service.id)}
            animate={{ y: pos.floatY }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: pos.delay,
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label={`Jump to ${service.title} service`}
            title={service.orbitLabel}
            className={`group absolute z-30 flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-2.5 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333] sm:h-11 sm:px-3 ${
              pos.desktopPos
            } ${
              isActive
                ? 'border-[#C82333] bg-[#1C1618]/95 text-[#EAE0D5] shadow-[0_0_20px_rgba(158,27,36,0.55)]'
                : 'border-white/15 bg-[#151112]/88 text-[#EAE0D5]/90 hover:border-[#C82333]/80 hover:text-white'
            }`}
          >
            <EditorialIcon
              name={service.orbitIcon}
              className="h-4 w-4 shrink-0 text-[#C82333] transition-transform group-hover:scale-110"
              strokeWidth={1.6}
            />
            <span className="hidden text-[10px] font-medium tracking-[0.12em] uppercase whitespace-nowrap lg:inline">
              {service.shortTitle}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
