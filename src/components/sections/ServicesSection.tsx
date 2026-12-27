import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData, type ServiceId } from '../../data/portfolioData';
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
  const activeService =
    portfolioData.services.find((s) => s.id === activeServiceId) ??
    portfolioData.services[1];

  const handleCardClick = (serviceId: ServiceId) => {
    if (serviceId === activeServiceId && isDrawerOpen) {
      onToggleDrawer(false);
    } else {
      onChangeService(serviceId);
      onToggleDrawer(true);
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
        className="mb-9 flex flex-wrap items-end justify-between gap-4 sm:mb-10"
      >
        <div>
          <h2 className="font-display text-[clamp(2.1rem,3.4vw,3rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
            WHAT I DO
          </h2>
          <div className="mt-3 h-[2px] w-14 bg-[#9E1B24]" aria-hidden="true" />
        </div>

        <p className="max-w-md text-[11px] tracking-[0.12em] text-[#9E938E] uppercase sm:text-[12px]">
          Select any discipline to explore capabilities and structured deliverables
        </p>
      </motion.div>

      {/* 5 Animated Service Cards: 1-col mobile, balanced 2-col tablet (5th full width), 5-col desktop */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {portfolioData.services.map((service, index) => {
          const isActive = service.id === activeServiceId && isDrawerOpen;
          const isWebDefault = service.id === 'web';

          return (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => handleCardClick(service.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              aria-expanded={isActive}
              aria-controls="service-capabilities-panel"
              className={`group relative flex h-full min-h-[44px] cursor-pointer flex-col justify-between p-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333] sm:p-6 md:last:col-span-2 lg:last:col-span-1 ${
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

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-[10px] font-medium tracking-[0.16em] uppercase">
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
                  <ChevronUp className="h-4 w-4 text-[#C82333]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#9E938E] transition-transform group-hover:translate-y-0.5 group-hover:text-[#C82333]" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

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
