import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';
import { ProjectWireframe } from '../graphics/ProjectWireframe';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B090A]/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[rgba(168,28,38,0.5)] bg-[#151112] shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
          >
            {/* 44px ergonomic close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="absolute top-3 right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-[#0B090A]/90 text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-[#C82333]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Photo-free vector wireframe preview */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
              <ProjectWireframe variant={project.wireframe} />
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5 text-[10.5px] font-medium tracking-[0.18em] uppercase">
                <span className="text-[#C82333]">{project.category}</span>
                <span className="text-[#6E6561]">•</span>
                <span className="text-[#9E938E]">{project.client}</span>
                <span className="text-[#6E6561]">•</span>
                <span className="text-[#9E938E]">{project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.02] tracking-[0.03em] text-[#EAE0D5] uppercase"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-[14px] leading-[1.7] text-[#9E938E]">
                {project.overview}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-7 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#EAE0D5] uppercase">
                    Deliverables
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-[#9E938E]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C82333]"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#EAE0D5] uppercase">
                    Stack &amp; Tools
                  </h4>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-white/[0.1] bg-[#0B090A]/80 px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-[#EAE0D5]/90"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#9E1B24] bg-[#9E1B24] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#C82333]"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] cursor-pointer border border-white/15 px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#9E938E] uppercase transition-colors hover:border-[#C82333] hover:text-[#EAE0D5]"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
