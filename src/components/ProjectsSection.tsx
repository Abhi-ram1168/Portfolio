import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  FolderPlus,
  Layout,
  Palette,
  Sparkles,
} from 'lucide-react';
import {
  FRONTEND_FOCUS_HIGHLIGHTS,
  FRONTEND_PLACEHOLDER_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

const statusBadgeMap: Record<ProjectItem['status'], string> = {
  Completed:
    'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  'Proposed Concept':
    'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD]',
  'In Development':
    'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
};

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects & Research Builds"
          subtitle="Real academic, hackathon, and data-science builds — clearly distinguishing completed work, proposed concepts, and projects currently in development."
        />

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'text-white shadow-glow-blue'
                    : 'border border-slate-900/10 bg-white/75 text-slate-700 hover:border-[#3B82F6]/50 dark:border-white/10 dark:bg-[#10131C] dark:text-[#A0A6B5] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                className="animated-border-card glass-card group flex cursor-pointer flex-col overflow-hidden transition-shadow duration-300 hover:shadow-glow-blue"
              >
                {/* Project Visual Thumbnail with Zoom on Hover */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-900/10 bg-[#07080D] dark:border-white/10">
                  <img
                    src={project.image}
                    alt={`${project.title} visual preview`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3">
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md ${statusBadgeMap[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-[#3B82F6] dark:text-[#00D9FF]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-900/10 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-900/10 pt-4 dark:border-white/10">
                      <span className="font-mono text-xs text-slate-500 dark:text-[#A0A6B5]">
                        {project.timeframe}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6] dark:text-[#00D9FF]">
                        View Details
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dedicated Frontend & Web Development Section */}
        <motion.div
          id="frontend-web"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-20"
        >
          <div className="animated-border-card glass-card p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-900/10 pb-6 dark:border-white/10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#7C3AED] dark:text-[#C4B5FD]">
                  <Layout className="h-3.5 w-3.5" />
                  Future Frontend Category
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  Frontend &amp; Web Development
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5] sm:text-base">
                  Focused on semantic HTML5, modern CSS3, responsive layouts, UI design, and interactive web experiences. Below are editable project placeholders ready for upcoming JavaScript and React builds — no fake completed projects are listed.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {FRONTEND_FOCUS_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-[#00D9FF]/25 dark:bg-[#00D9FF]/10 dark:text-slate-200"
                  >
                    <Palette className="h-3.5 w-3.5 text-[#3B82F6] dark:text-[#00D9FF]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Editable Future Project Placeholders */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {FRONTEND_PLACEHOLDER_PROJECTS.map((slot) => (
                <div
                  key={slot.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-dashed border-[#8B5CF6]/45 bg-slate-50/80 p-6 transition-all hover:border-[#00D9FF]/70 hover:shadow-glow-purple dark:bg-[#07080D]/80"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                        <FolderPlus className="h-3.5 w-3.5" />
                        {slot.slotLabel}
                      </span>
                      <Code2 className="h-4 w-4 text-slate-400 dark:text-[#A0A6B5]" />
                    </div>

                    <h4 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {slot.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
                      {slot.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {slot.plannedStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-900/10 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-[#10131C] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-[#A0A6B5]">
                      <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>
                        Editable in{' '}
                        <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
                          src/data/portfolioData.ts
                        </code>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
