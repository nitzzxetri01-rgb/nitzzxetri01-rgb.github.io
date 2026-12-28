import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
import { handleSpotlightMove } from '../../utils/spotlight';
import { EditorialIcon } from '../common/EditorialIcon';
import { ProjectWireframe } from '../graphics/ProjectWireframe';

interface ProcessAndWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProcessAndWork: React.FC<ProcessAndWorkProps> = ({
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const processListRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollResetTimerRef = useRef<number | null>(null);

  const { scrollYProgress: processProgress } = useScroll({
    target: processListRef,
    offset: ['start 80%', 'end 60%'],
  });
  const timelineScaleY = useTransform(processProgress, [0, 1], [0, 1]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [hasOverflowRight, setHasOverflowRight] = useState(false);
  const [hasOverflowLeft, setHasOverflowLeft] = useState(false);
  const [canScrollTrack, setCanScrollTrack] = useState(false);

  const visibleProjects = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.category === selectedCategory);

    if (selectedCategory === 'All' && !showAllProjects) {
      return filtered.filter((p) => p.featured).slice(0, 4);
    }
    return filtered;
  }, [selectedCategory, showAllProjects]);

  const syncSlideState = useCallback((updateIndex: boolean) => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const scrollLeft = track.scrollLeft;

    setCanScrollTrack(maxScroll > 4);
    setHasOverflowLeft(maxScroll > 4 && scrollLeft > 4);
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
      if (!el || idx >= visibleProjects.length) return;
      const distance = Math.abs(el.offsetLeft - baseOffset - scrollLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveSlideIndex(closestIndex);
  }, [visibleProjects.length]);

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

      if (Math.abs(track.scrollLeft - left) <= 2) {
        setHasOverflowLeft(left > 4);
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

  const resetCarouselToStart = useCallback(() => {
    setActiveSlideIndex(0);
    if (scrollResetTimerRef.current !== null) {
      window.clearTimeout(scrollResetTimerRef.current);
      scrollResetTimerRef.current = null;
    }
    isProgrammaticScrollRef.current = false;
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handleResize = () => syncSlideState(false);
    const frame = window.requestAnimationFrame(() => syncSlideState(false));
    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
    };
  }, [syncSlideState, visibleProjects]);

  const handleSelectCategory = (category: ProjectCategory) => {
    setSelectedCategory(category);
    resetCarouselToStart();
  };

  const handleToggleAll = () => {
    if (selectedCategory !== 'All') {
      setSelectedCategory('All');
      setShowAllProjects(true);
    } else {
      setShowAllProjects((prev) => !prev);
    }
    resetCarouselToStart();
  };

  const handleStepSlide = (targetIndex: number) => {
    const clamped = Math.max(
      0,
      Math.min(visibleProjects.length - 1, targetIndex),
    );
    setActiveSlideIndex(clamped);
    scrollToSlide(clamped);
  };

  const safeActiveIndex = Math.min(
    activeSlideIndex,
    Math.max(0, visibleProjects.length - 1),
  );
  const isSingleCard = visibleProjects.length === 1;
  const isPair = visibleProjects.length === 2;
  const showSlideControls = visibleProjects.length > 1 && canScrollTrack;

  return (
    <section
      id="work"
      className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-[35%_65%]"
    >
      {/* LEFT 35%: MY PROCESS (Compact 2-col on tablet, vertical stack on mobile & desktop) */}
      <div className="min-w-0 border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:border-r lg:border-b-0 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
            MY PROCESS
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-[2px] w-12 origin-left bg-[#9E1B24]"
            aria-hidden="true"
          />
        </motion.div>

        <div ref={processListRef} className="relative mt-9">
          {/* Vertical scroll-progress rail on single-column stacked views */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[14px] w-[1px] bg-white/[0.08] md:hidden lg:block"
          >
            <motion.div
              style={{ scaleY: timelineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#C82333] via-[#9E1B24] to-[#C82333]"
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 pl-8 md:grid-cols-2 md:pl-0 lg:grid-cols-1 lg:gap-5 lg:pl-8">
          {portfolioData.processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group relative flex items-start gap-3.5 border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0 md:border-b-0 md:pb-0 lg:border-b lg:pb-5 lg:last:border-b-0 lg:last:pb-0"
            >
              {/* Diamond timeline node marker (mobile & desktop stacked view) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[10px] -left-[22px] h-[9px] w-[9px] rotate-45 border border-[#C82333] bg-[#0B090A] transition-colors duration-300 group-hover:bg-[#C82333] md:hidden lg:block"
              />

              <span className="font-display text-[2rem] leading-[0.88] tracking-[0.02em] text-[#C82333] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                {step.number}
              </span>

              <div
                className="mt-2.5 h-[1px] w-3.5 shrink-0 bg-[#9E1B24]/70"
                aria-hidden="true"
              />

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <motion.span
                    initial={{ rotate: -10, scale: 0.85 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.06 }}
                    className="inline-flex"
                  >
                    <EditorialIcon
                      name={step.icon}
                      className="h-4 w-4 text-[#C82333]"
                      strokeWidth={1.55}
                    />
                  </motion.span>
                  <h3 className="font-display text-[1.15rem] leading-none tracking-[0.05em] text-[#EAE0D5] uppercase">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-[13px] leading-[1.58] text-[#9E938E]">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>

      {/* RIGHT 65%: FEATURED WORK (Filter tabs preserved + horizontal editorial slide deck) */}
      <div className="min-w-0 px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              FEATURED WORK
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 h-[2px] w-12 origin-left bg-[#9E1B24]"
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 self-start text-[11px] font-medium tracking-[0.16em] text-[#C82333] uppercase transition-colors hover:text-[#EAE0D5] sm:min-h-0 sm:self-auto"
          >
            <span>
              {selectedCategory === 'All' && showAllProjects
                ? 'Show featured only'
                : 'View more projects'}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Category Filter Tabs (unchanged layout and styling) */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto border-b border-white/[0.08] pb-4 sm:flex-wrap"
          role="tablist"
          aria-label="Filter featured work by discipline"
        >
          {portfolioData.projectCategories.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`min-h-[44px] shrink-0 cursor-pointer border px-3.5 py-2 text-[10.5px] font-medium tracking-[0.15em] uppercase whitespace-nowrap transition-colors sm:min-h-0 sm:py-1.5 ${
                  isActive
                    ? 'border-[#C82333] bg-[#9E1B24]/20 text-[#EAE0D5]'
                    : 'border-white/[0.1] bg-[#151112] text-[#9E938E] hover:border-white/25 hover:text-[#EAE0D5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal Editorial Project Slide Showcase */}
        <div className="relative mt-7">
          {/* Subtle left/right depth fades when adjacent slides exist */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 -left-4 z-10 w-8 bg-gradient-to-r from-[#0B090A] to-transparent transition-opacity duration-300 sm:-left-8 sm:w-12 lg:-left-12 ${
              showSlideControls && hasOverflowLeft ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 -right-4 z-10 w-10 bg-gradient-to-l from-[#0B090A] to-transparent transition-opacity duration-300 sm:-right-8 sm:w-14 lg:-right-12 ${
              showSlideControls && hasOverflowRight
                ? 'opacity-100'
                : 'opacity-0'
            }`}
          />

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            role="region"
            aria-roledescription="carousel"
            aria-label={`${selectedCategory} featured projects`}
            className={`no-scrollbar relative -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-4 scroll-smooth px-4 pb-2 sm:-mx-8 sm:gap-5 sm:scroll-pl-8 sm:px-8 lg:-mx-12 lg:scroll-pl-12 lg:px-12 ${
              isSingleCard ? 'justify-start' : ''
            }`}
          >
            {visibleProjects.map((project, index) => {
              const isFocused = index === safeActiveIndex && !isSingleCard;

              return (
                <article
                  key={`${selectedCategory}-${project.id}`}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  className={`flex shrink-0 snap-start self-stretch ${
                    isSingleCard
                      ? 'w-full max-w-[520px]'
                      : isPair
                        ? 'w-[86%] max-w-[360px] sm:w-[calc(50%-0.625rem)] sm:max-w-none'
                        : 'w-[86%] max-w-[360px] sm:w-[calc(46%-0.625rem)] sm:max-w-none'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    onPointerMove={handleSpotlightMove}
                    className={`group spotlight-hover relative flex h-full w-full cursor-pointer flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333] ${
                      isFocused ? 'editorial-card-active' : 'editorial-card'
                    }`}
                  >
                    {/* Razor-thin crimson top accent for the active slide */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-[#C82333] transition-opacity duration-300 ${
                        isFocused
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-75'
                      }`}
                    />

                    {/* Wireframe Visual Stage */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B090A]">
                      <div className="relative z-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                        <ProjectWireframe variant={project.wireframe} compact />
                      </div>

                      {/* Subtle bottom vignette blending stage into card body */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#151112]/90 via-[#151112]/25 to-transparent"
                      />

                      {/* Slide Index Badge */}
                      <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#0B090A]/90 px-2.5 py-1 font-display text-[11px] leading-none tracking-[0.12em] text-[#EAE0D5] tabular-nums backdrop-blur-sm">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isFocused ? 'bg-[#C82333]' : 'bg-white/25'
                          }`}
                          aria-hidden="true"
                        />
                        0{index + 1}
                      </span>

                      {/* Case-study Quick Action */}
                      <span className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center border border-white/[0.14] bg-[#0B090A]/90 text-[#EAE0D5] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C82333] group-hover:bg-[#9E1B24]/25">
                        <ArrowUpRight className="h-4 w-4 text-[#C82333] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Editorial Metadata Body */}
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.18em] uppercase">
                          <span className="text-[#C82333]">
                            {project.category}
                          </span>
                          <span className="text-[#6E6561] tabular-nums">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[1.22rem] leading-[1.1] tracking-[0.03em] text-[#EAE0D5] uppercase transition-colors group-hover:text-white">
                          {project.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.55] text-[#9E938E]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px] font-medium tracking-[0.16em] uppercase">
                        <span className="text-[#EAE0D5]/80 transition-colors group-hover:text-[#EAE0D5]">
                          View Case Study
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C82333] transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}

            {/* Clean trailing padding spacer so last slide never hugs edge */}
            {!isSingleCard && (
              <span
                className="-ml-4 w-[1px] shrink-0 sm:-ml-5"
                aria-hidden="true"
              />
            )}
          </div>

          {/* Editorial Slide Controls (shown whenever track has multiple scrollable slides) */}
          {showSlideControls && (
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-3.5">
              <div className="flex items-center gap-3.5">
                <span
                  className="font-display text-[13px] tracking-[0.14em] text-[#EAE0D5] tabular-nums"
                  aria-live="polite"
                >
                  0{safeActiveIndex + 1}
                  <span className="mx-1.5 text-white/20">/</span>
                  <span className="text-[#6E6561]">
                    0{visibleProjects.length}
                  </span>
                </span>

                <div
                  className="flex items-center gap-1.5"
                  role="group"
                  aria-label="Project slide indicators"
                >
                  {visibleProjects.map((project, index) => {
                    const isCurrent = index === safeActiveIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        aria-current={isCurrent ? 'true' : undefined}
                        aria-label={`Show project 0${index + 1}: ${project.title}`}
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
                  onClick={() => handleStepSlide(safeActiveIndex - 1)}
                  disabled={safeActiveIndex === 0}
                  aria-label="Previous project slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/[0.12] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.12]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepSlide(safeActiveIndex + 1)}
                  disabled={safeActiveIndex === visibleProjects.length - 1}
                  aria-label="Next project slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/[0.12] bg-[#151112] text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.12]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
