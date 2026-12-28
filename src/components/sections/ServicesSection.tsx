import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from 'lucide-react';
import { portfolioData, type ServiceId } from '../../data/portfolioData';
import { handleSpotlightMove } from '../../utils/spotlight';
import { AnimatedServiceIcon } from '../common/AnimatedServiceIcon';
import { EditorialIcon } from '../common/EditorialIcon';

interface ServicesSectionProps {
  activeServiceId: ServiceId;
  isDrawerOpen: boolean;
  onChangeService: (serviceId: ServiceId) => void;
  onToggleDrawer: (open: boolean) => void;
  onInquireService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeServiceId,
  isDrawerOpen,
  onChangeService,
  onToggleDrawer,
  onInquireService,
}) => {
  const services = portfolioData.services;
  const activeService =
    services.find((s) => s.id === activeServiceId) ?? services[1];

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollResetTimerRef = useRef<number | null>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [hasOverflowRight, setHasOverflowRight] = useState(true);
  const [prevServiceId, setPrevServiceId] = useState<ServiceId>(activeServiceId);

  if (activeServiceId !== prevServiceId) {
    setPrevServiceId(activeServiceId);
    const nextIndex = services.findIndex((s) => s.id === activeServiceId);
    if (nextIndex >= 0) {
      setActiveSlideIndex(nextIndex);
    }
  }

  const syncSlideState = useCallback((updateIndex: boolean) => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const scrollLeft = track.scrollLeft;

    setHasOverflowRight(maxScroll > 4 && scrollLeft < maxScroll - 4);

    if (!updateIndex || isProgrammaticScrollRef.current) return;

    if (maxScroll <= 4) {
      setActiveSlideIndex(0);
      return;
    }

    const firstEl = slideRefs.current[0];
    const baseOffset = firstEl ? firstEl.offsetLeft : 0;

    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const distance = Math.abs(el.offsetLeft - baseOffset - scrollLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveSlideIndex(closestIndex);
  }, []);

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const track = trackRef.current;
      const target = slideRefs.current[index];
      const first = slideRefs.current[0];
      if (!track || !target || !first) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 4) return;

      const left = Math.min(
        maxScroll,
        Math.max(0, target.offsetLeft - first.offsetLeft),
      );

      isProgrammaticScrollRef.current = true;
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }

      // If scrollLeft is already at the clamped position (e.g. tablet showing
      // cards 04 & 05 side-by-side at maxScroll), still refresh fade state.
      if (Math.abs(track.scrollLeft - left) <= 2) {
        setHasOverflowRight(left < maxScroll - 4);
        scrollResetTimerRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
          scrollResetTimerRef.current = null;
        }, 120);
        return;
      }

      track.scrollTo({ left, behavior });
      scrollResetTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        scrollResetTimerRef.current = null;
        syncSlideState(false);
      }, 550);
    },
    [syncSlideState],
  );

  const handleTrackScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncSlideState(true);
    });
  }, [syncSlideState]);

  useEffect(() => {
    const handleResize = () => syncSlideState(false);
    syncSlideState(false);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
    };
  }, [syncSlideState]);

  // Keep the horizontal slide track synced when activeServiceId changes externally
  // (e.g. from the Hero orbit or "Back to Web Development" button).
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const targetIndex = services.findIndex((s) => s.id === activeServiceId);
    if (targetIndex >= 0) {
      scrollToSlide(targetIndex);
    }
  }, [activeServiceId, scrollToSlide, services]);

  const handleCardClick = (serviceId: ServiceId, index: number) => {
    setActiveSlideIndex(index);
    scrollToSlide(index);
    if (serviceId === activeServiceId && isDrawerOpen) {
      onToggleDrawer(false);
    } else {
      onChangeService(serviceId);
      onToggleDrawer(true);
    }
  };

  const handleStepSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(services.length - 1, targetIndex));
    setActiveSlideIndex(clamped);
    scrollToSlide(clamped);
    if (isDrawerOpen) {
      onChangeService(services[clamped].id);
    }
  };

  return (
    <section
      id="services"
      className="border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {/* Header row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10"
      >
        <div>
          <h2 className="font-display text-[clamp(2.1rem,3.4vw,3rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
            WHAT I DO
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-[2px] w-14 origin-left bg-[#9E1B24]"
            aria-hidden="true"
          />
        </div>

        <p className="max-w-md text-[11px] tracking-[0.12em] text-[#9E938E] uppercase sm:text-[12px]">
          Select any discipline to explore capabilities and structured deliverables
        </p>
      </motion.div>

      {/* 5 Service Cards: horizontal snap-scroll slides on mobile/tablet, 5-col grid on desktop */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Subtle right-edge fade hint on mobile/tablet when more slides lie ahead */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 -right-4 z-10 w-10 bg-gradient-to-l from-[#0B090A] to-transparent transition-opacity duration-300 sm:-right-8 sm:w-14 lg:hidden ${
            hasOverflowRight ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Core service disciplines"
          className="no-scrollbar relative -mx-4 flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto scroll-pl-4 scroll-smooth px-4 pb-1 sm:-mx-8 sm:gap-4 sm:scroll-pl-8 sm:px-8 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {services.map((service, index) => {
            const isActive = service.id === activeServiceId && isDrawerOpen;
            const isWebDefault = service.id === 'web';

            return (
              <button
                key={service.id}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                type="button"
                onClick={() => handleCardClick(service.id, index)}
                onPointerMove={handleSpotlightMove}
                aria-expanded={isActive}
                aria-controls="service-capabilities-panel"
                className={`group spotlight-hover relative flex min-h-[236px] w-[84%] max-w-[330px] shrink-0 snap-start cursor-pointer flex-col justify-between self-stretch overflow-hidden p-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333] sm:p-6 md:w-[calc(46%-0.5rem)] md:max-w-none lg:min-h-0 lg:w-auto lg:shrink lg:p-4 xl:p-5 2xl:p-6 ${
                  isActive ? 'editorial-card-active' : 'editorial-card'
                }`}
              >
                {/* Active top crimson indicator */}
                <span
                  className={`absolute inset-x-0 top-0 h-[2px] bg-[#C82333] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-white/[0.08] bg-[#0B090A]/85 transition-colors group-hover:border-[#9E1B24]/60">
                      <AnimatedServiceIcon
                        serviceId={service.id}
                        icon={service.icon}
                        active={isActive}
                        className="h-5 w-5 text-[#C82333]"
                      />
                    </div>
                    <span className="font-display text-sm tracking-[0.12em] text-white/25 transition-colors group-hover:text-[#9E1B24]/85">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-[1.22rem] leading-[1.1] tracking-[0.04em] text-[#EAE0D5] uppercase">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-[1.58] text-[#9E938E]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5 text-[10px] font-medium tracking-[0.16em] uppercase lg:tracking-[0.07em] 2xl:tracking-[0.14em]">
                  <span
                    className={
                      isActive
                        ? 'text-[#EAE0D5]'
                        : isWebDefault
                          ? 'text-[#C82333]'
                          : 'text-[#9E938E] group-hover:text-[#EAE0D5]'
                    }
                  >
                    {service.ctaLabel ?? 'View Capabilities'}
                  </span>
                  {isActive ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#C82333]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#9E938E] transition-transform group-hover:translate-y-0.5 group-hover:text-[#C82333]" />
                  )}
                </div>
              </button>
            );
          })}
          {/* Ensure clean trailing margin after last slide in horizontal scroll */}
          <span className="-ml-3.5 w-[1px] shrink-0 sm:-ml-4 lg:hidden" aria-hidden="true" />
        </div>

        {/* Editorial Slide Controls (mobile & tablet only) */}
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-3.5 lg:hidden">
          <div className="flex items-center gap-3.5">
            <span
              className="font-display text-[13px] tracking-[0.14em] text-[#EAE0D5] tabular-nums"
              aria-live="polite"
            >
              0{activeSlideIndex + 1}
              <span className="mx-1.5 text-white/20">/</span>
              <span className="text-[#6E6561]">0{services.length}</span>
            </span>

            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Service slide indicators"
            >
              {services.map((service, index) => {
                const isCurrent = index === activeSlideIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-current={isCurrent ? 'true' : undefined}
                    aria-label={`Show slide 0${index + 1}: ${service.title}`}
                    onClick={() => handleStepSlide(index)}
                    className={`h-[3px] cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333] ${
                      isCurrent
                        ? 'w-7 bg-[#C82333]'
                        : 'w-3 bg-white/[0.18] hover:bg-white/[0.38]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepSlide(activeSlideIndex - 1)}
              disabled={activeSlideIndex === 0}
              aria-label="Previous service slide"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/[0.12] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.12]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepSlide(activeSlideIndex + 1)}
              disabled={activeSlideIndex === services.length - 1}
              aria-label="Next service slide"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/[0.12] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.12]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Dedicated Expandable Capabilities Showcase Panel */}
      <AnimatePresence initial={false}>
        {isDrawerOpen && (
          <motion.div
            id="service-capabilities-panel"
            key="capabilities-shell"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative mt-5 border border-[rgba(168,28,38,0.48)] bg-[#151112] p-5 sm:p-7 lg:p-9">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full spotlight-crimson-soft blur-2xl"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="relative z-10"
                >
                  <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-end">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#C82333] uppercase">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C82333]" />
                          <span>{activeService.drawerTitle}</span>
                        </span>

                        {activeService.id !== 'web' && (
                          <button
                            type="button"
                            onClick={() => onChangeService('web')}
                            className="cursor-pointer border border-white/15 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.14em] text-[#EAE0D5]/85 uppercase transition-colors hover:border-[#C82333] hover:text-white"
                          >
                            ← Back to Web Development
                          </button>
                        )}
                      </div>

                      <p className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.6] text-[#9E938E]">
                        {activeService.drawerSubtitle}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onInquireService(activeService.title)}
                        className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#9E1B24] bg-[#9E1B24]/15 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#9E1B24]"
                      >
                        <span>Start a Project</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleDrawer(false)}
                        className="min-h-[44px] cursor-pointer px-2 text-[10px] font-medium tracking-[0.18em] text-[#9E938E] uppercase transition-colors hover:text-[#EAE0D5]"
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  {/* Sub-Services Grid: 1-col mobile, 2-col tablet, 3-col desktop for 6 Web Dev items */}
                  <div
                    className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${
                      activeService.subServices.length === 6
                        ? 'xl:grid-cols-3'
                        : 'xl:grid-cols-2'
                    }`}
                  >
                    {activeService.subServices.map((sub) => (
                      <div
                        key={sub.id}
                        className="group flex items-start gap-4 border border-white/[0.07] bg-[#0B090A]/75 p-4 transition-colors hover:border-[#9E1B24]/55 sm:p-5"
                      >
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#9E1B24]/35 bg-[#151112] transition-transform duration-300 group-hover:scale-105">
                          <EditorialIcon
                            name={sub.icon}
                            className="h-4.5 w-4.5 text-[#C82333]"
                            strokeWidth={1.5}
                          />
                        </div>
                        <div>
                          <h4 className="text-[13.5px] font-semibold leading-snug text-[#EAE0D5]">
                            {sub.title}
                          </h4>
                          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#9E938E]">
                            {sub.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
