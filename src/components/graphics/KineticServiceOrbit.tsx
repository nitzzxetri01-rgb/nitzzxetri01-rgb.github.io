import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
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
    desktopPos: 'top-[22%] left-1 sm:top-[22%] sm:-left-4 lg:top-[24%] lg:-left-6',
    floatY: [0, -6, 0],
    duration: 4.2,
    delay: 0,
  },
  {
    id: 'academic',
    desktopPos: 'top-[50%] left-0 sm:top-[48%] sm:-left-6 lg:top-[50%] lg:-left-9',
    floatY: [0, 5, 0],
    duration: 4.8,
    delay: 0.4,
  },
  {
    id: 'graphic',
    desktopPos: 'top-[40%] right-0 sm:top-[42%] sm:-right-6 lg:top-[42%] lg:-right-12',
    floatY: [0, -5, 0],
    duration: 4.4,
    delay: 0.8,
  },
  {
    id: 'animation',
    desktopPos: 'bottom-[14%] left-2 sm:bottom-[15%] sm:-left-2 lg:bottom-[16%] lg:-left-4',
    floatY: [0, -4, 0],
    duration: 3.9,
    delay: 0.2,
  },
  {
    id: 'automation',
    desktopPos: 'bottom-[14%] right-1 sm:bottom-[15%] sm:-right-4 lg:bottom-[16%] lg:-right-6',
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

  const ringXRaw = useMotionValue(0);
  const ringYRaw = useMotionValue(0);
  const imgXRaw = useMotionValue(0);
  const imgYRaw = useMotionValue(0);

  const springCfg = { stiffness: 120, damping: 20, mass: 0.4 };
  const ringX = useSpring(ringXRaw, springCfg);
  const ringY = useSpring(ringYRaw, springCfg);
  const imgX = useSpring(imgXRaw, springCfg);
  const imgY = useSpring(imgYRaw, springCfg);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ringXRaw.set(nx * -14);
    ringYRaw.set(ny * -10);
    imgXRaw.set(nx * 8);
    imgYRaw.set(ny * 5);
  };

  const handleLeave = () => {
    ringXRaw.set(0);
    ringYRaw.set(0);
    imgXRaw.set(0);
    imgYRaw.set(0);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] xl:max-w-[440px]"
    >
      {/* Radiant crimson radial spotlight backdrop */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none absolute top-[12%] left-1/2 h-[290px] w-[290px] -translate-x-1/2 rounded-full spotlight-crimson sm:h-[380px] sm:w-[380px] lg:h-[460px] lg:w-[460px]"
        aria-hidden="true"
      />

      {/* Slowly pulsing & counter-rotating concentric SVG orbit rings behind portrait */}
      <motion.svg
        style={{ x: ringX, y: ringY }}
        viewBox="0 0 420 420"
        fill="none"
        className="pointer-events-none absolute top-[6%] left-1/2 z-0 h-[88%] w-[92%] -translate-x-1/2"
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
      </motion.svg>

      {/* Slowly rotating circular text stamp on upper-right perimeter */}
      <RotatingStamp
        text={meta.stampText}
        className="absolute top-[2%] right-0 z-30 sm:top-[3%] sm:-right-3 lg:top-[5%] lg:-right-6"
      />

      {/* Transparent cutout portrait of Nitesh Chettri */}
      <motion.div
        style={{ x: imgX, y: imgY }}
        className="relative z-10 flex h-[360px] w-full items-end justify-center pt-3 sm:h-[420px] lg:h-[465px] xl:h-[490px]"
      >
        <img
          src={personal.heroPortrait}
          alt={`${personal.fullName} — transparent editorial portrait`}
          className="cutout-bottom-fade relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_20px_38px_rgba(0,0,0,0.75)]"
        />
      </motion.div>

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
