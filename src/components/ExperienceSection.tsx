import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Practical Industry Exposure"
          subtitle="Hands-on machine learning and AI training applied to an academic risk-prediction solution."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Rail */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-gradient-to-b from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Glowing Node */}
                <span className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#00D9FF] bg-[#07080D] shadow-glow-cyan sm:-left-[30px]">
                  <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
                </span>

                <div className="animated-border-card glass-card p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs font-medium text-[#3B82F6] dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.program}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[#3B82F6] dark:text-[#00D9FF]">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-900/10 bg-slate-100 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#07080D] dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#7C3AED] dark:text-[#C4B5FD]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Focus: {exp.projectFocus}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5] sm:text-base">
                    {exp.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-1">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
