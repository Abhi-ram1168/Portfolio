import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education Timeline"
          subtitle="Consistent academic progression across Computer Science (Data Science), MPC Intermediate, and Secondary Education."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#00D9FF] before:to-[#8B5CF6] md:before:left-1/2 md:before:-translate-x-1/2">
          {EDUCATION.map((edu, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: isLeft ? -26 : 26, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative flex flex-col md:flex-row ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Dot */}
                <span className="absolute left-5 top-7 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#00D9FF] bg-[#07080D] shadow-glow-cyan md:left-1/2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                </span>

                <div
                  className={`ml-12 md:ml-0 md:w-[46%] ${
                    isLeft ? 'md:pr-2' : 'md:pl-2'
                  }`}
                >
                  <div className="animated-border-card glass-card p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow-blue">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs font-semibold text-[#3B82F6] dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]">
                        <Calendar className="h-3 w-3" />
                        {edu.duration}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                        <Award className="h-3.5 w-3.5" />
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 dark:border-white/10 dark:bg-[#07080D]">
                        <GraduationCap className="h-5 w-5 text-[#3B82F6] dark:text-[#00D9FF]" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
                      {edu.details}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
