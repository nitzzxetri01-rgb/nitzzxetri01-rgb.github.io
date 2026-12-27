import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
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

  const handleToggleAll = () => {
    if (selectedCategory !== 'All') {
      setSelectedCategory('All');
      setShowAllProjects(true);
    } else {
      setShowAllProjects((prev) => !prev);
    }
  };

  return (
    <section
      id="work"
      className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-[35%_65%]"
    >
      {/* LEFT 35%: MY PROCESS (Compact 2-col on tablet, vertical stack on mobile & desktop) */}
      <div className="border-b border-white/[0.08] px-4 py-14 sm:px-8 sm:py-16 lg:border-r lg:border-b-0 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
            MY PROCESS
          </h2>
          <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
        </motion.div>

        <ol className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
          {portfolioData.processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group flex items-start gap-3.5 border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0 md:border-b-0 md:pb-0 lg:border-b lg:pb-5 lg:last:border-b-0 lg:last:pb-0"
            >
              <span className="font-display text-[2rem] leading-[0.88] tracking-[0.02em] text-[#C82333] tabular-nums">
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

      {/* RIGHT 65%: FEATURED WORK (Photo-Free Vector Wireframe Cards) */}
      <div className="px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              FEATURED WORK
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />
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

        {/* Horizontally scrollable filter pills on mobile, wrapping neatly on larger screens */}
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
                onClick={() => setSelectedCategory(category)}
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

        {/* Photo-Free Vector Wireframe 2×2 Grid */}
        <motion.div
          layout
          className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32 }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="editorial-card group block w-full cursor-pointer overflow-hidden text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C82333]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] sm:aspect-[4/3]">
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectWireframe variant={project.wireframe} compact />
                    </div>
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/15 bg-[#0B090A]/85 text-[#EAE0D5] opacity-0 transition-all duration-300 group-hover:border-[#C82333] group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4 text-[#C82333]" />
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <h3 className="font-display text-[1.15rem] leading-[1.12] tracking-[0.03em] text-[#EAE0D5] uppercase group-hover:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-[10px] font-medium tracking-[0.18em] text-[#C82333] uppercase">
                        {project.category}
                      </p>
                    </div>
                    <span className="shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.1em] text-[#6E6561]">
                      {project.year}
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
