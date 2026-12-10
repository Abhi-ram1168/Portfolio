import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Lightbulb,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const statusBadgeClass: Record<ProjectItem['status'], string> = {
  Completed:
    'border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  'Proposed Concept':
    'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD]',
  'In Development':
    'border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-900/15 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#10131C] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 text-slate-700 transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF] dark:border-white/10 dark:bg-[#07080D] dark:text-[#A0A6B5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 pr-10">
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${statusBadgeClass[project.status]}`}
              >
                {project.status}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-[#A0A6B5]">
                {project.timeframe}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#3B82F6] dark:text-[#00D9FF]">
              {project.subtitle}
            </p>

            {/* Preview Image */}
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-900/10 bg-[#07080D] dark:border-white/10">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-auto w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-[#A0A6B5] sm:text-base">
              {project.summary}
            </p>

            {/* Technologies */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                Technologies
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Implemented Features */}
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Implemented / Delivered
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {project.implementedFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.inDevelopmentFeatures &&
                project.inDevelopmentFeatures.length > 0 && (
                  <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
                    <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-amber-700 dark:text-amber-300">
                      <Clock className="h-4 w-4" />
                      Currently In Development
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {project.inDevelopmentFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/5 p-4">
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                    <Lightbulb className="h-4 w-4" />
                    Proposed / Planned Scope
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {project.plannedFeatures.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Links Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
              <div className="flex flex-wrap gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-900/20 px-3.5 py-2 font-mono text-xs text-slate-500 dark:border-white/15 dark:text-[#A0A6B5]">
                    <Github className="h-3.5 w-3.5" />
                    GitHub link editable in src/data/portfolioData.ts
                  </span>
                )}

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-900/20 px-3.5 py-2 font-mono text-xs text-slate-500 dark:border-white/15 dark:text-[#A0A6B5]">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo link available when deployed
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6] dark:bg-white/10 dark:hover:bg-[#3B82F6]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
