import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  Cpu,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { CERTIFICATIONS, HACKATHONS_EVENTS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const CertificationsEventsSection: React.FC = () => {
  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Certifications & Courses */}
        <SectionHeader
          eyebrow="Continuous Learning"
          title="Certifications & Courses"
          subtitle="Verified coursework, technical workshops, and simulations across AI, Data Analytics, and Programming."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="animated-border-card glass-card flex flex-col justify-between p-6 transition-shadow duration-300 hover:shadow-glow-cyan"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3B82F6] dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {cert.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-[#A0A6B5]">
                    <Calendar className="h-3 w-3" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#8B5CF6] dark:text-[#C4B5FD]">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-900/10 pt-3.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-slate-300">
                <Award className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                <span>{cert.credentialNote}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Hackathons, Contests & Events */}
        <div className="mt-24">
          <SectionHeader
            eyebrow="Competitions & Tech Fests"
            title="Hackathons, Contests & Events"
            subtitle="Collaborative ideation and problem-solving across national hackathons and technical symposiums."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {HACKATHONS_EVENTS.map((event, idx) => {
              const Icon =
                idx === 0 ? Trophy : idx === 1 ? Cpu : ShieldCheck;
              return (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="animated-border-card glass-card relative overflow-hidden p-6 transition-shadow duration-300 hover:shadow-glow-purple sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#0891B2] dark:text-[#00D9FF]">
                      {event.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {event.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                    {event.subtitle} &bull; {event.organizer}
                  </p>

                  <div className="mt-4 rounded-xl border border-slate-900/10 bg-slate-100/80 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#07080D]/80">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6] dark:text-[#00D9FF]">
                      Theme / Submission
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {event.projectOrTopic}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
                    {event.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
