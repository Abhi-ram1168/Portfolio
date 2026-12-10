import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PROFILE.heroRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollY } = useScroll();
  const photoParallax = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 40]);

  // Smooth typewriter rotation across real identity roles
  useEffect(() => {
    if (shouldReduceMotion) {
      const interval = window.setInterval(() => {
        setRoleIndex((prev) => {
          const next = (prev + 1) % PROFILE.heroRoles.length;
          setTypedText(PROFILE.heroRoles[next]);
          return next;
        });
      }, 2800);
      return () => window.clearInterval(interval);
    }

    const currentRole = PROFILE.heroRoles[roleIndex];
    const speed = isDeleting ? 38 : 68;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          window.setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentRole.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.heroRoles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, shouldReduceMotion]);

  const githubSocial = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Identity & Value Prop */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-md dark:border-[#00D9FF]/30 dark:bg-[#10131C]/90 dark:text-[#A0A6B5]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#3B82F6] dark:text-[#00D9FF]" />
            <span>B.Tech CSE (Data Science) &bull; ANITS, Visakhapatnam (2024–2028)</span>
          </motion.div>

          {/* Staggered Name Reveal */}
          <div className="mt-6 overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[#3B82F6] dark:text-[#00D9FF] sm:text-sm"
            >
              {PROFILE.firstName} {PROFILE.lastName}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              Turning Data Into{' '}
              <span className="gradient-text-animated">Meaningful Insights.</span>
            </motion.h1>
          </div>

          {/* Animated Typing Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5 flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-medium text-slate-700 dark:text-slate-200 sm:text-xl"
          >
            <span className="text-[#8B5CF6]">&gt;_</span>
            <span className="text-[#3B82F6] dark:text-[#00D9FF]">{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-[2px] animate-pulse bg-[#00D9FF]"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#A0A6B5] sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] via-[#00D9FF] to-[#8B5CF6] bg-[length:200%_auto] px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-300 hover:bg-right"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-white/80 px-5 py-3.5 text-sm font-semibold text-slate-900 backdrop-blur-md transition-all hover:border-[#00D9FF] hover:shadow-glow-cyan dark:bg-[#10131C]/90 dark:text-white"
            >
              <Download className="h-4 w-4 text-[#3B82F6] dark:text-[#00D9FF]" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 bg-transparent px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10 dark:border-white/15 dark:text-white"
            >
              <Mail className="h-4 w-4 text-[#8B5CF6]" />
              <span>Contact Me</span>
            </motion.button>
          </motion.div>

          {/* Social Links & Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-900/10 pt-6 dark:border-white/10"
          >
            <div className="flex items-center gap-2.5">
              {githubSocial && (
                <a
                  href={githubSocial.href}
                  target="_blank"
                  rel="noreferrer"
                  title={githubSocial.placeholderNote ?? githubSocial.label}
                  aria-label="GitHub profile"
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all hover:border-[#3B82F6]/60 hover:text-[#3B82F6] dark:border-white/10 dark:bg-[#10131C] dark:text-[#A0A6B5] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  {githubSocial.isPlaceholder && (
                    <span className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#8B5CF6]">
                      Editable
                    </span>
                  )}
                </a>
              )}

              {linkedinSocial && (
                <a
                  href={linkedinSocial.href}
                  target="_blank"
                  rel="noreferrer"
                  title={linkedinSocial.placeholderNote ?? linkedinSocial.label}
                  aria-label="LinkedIn profile"
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all hover:border-[#3B82F6]/60 hover:text-[#3B82F6] dark:border-white/10 dark:bg-[#10131C] dark:text-[#A0A6B5] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  {linkedinSocial.isPlaceholder && (
                    <span className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#8B5CF6]">
                      Editable
                    </span>
                  )}
                </a>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#A0A6B5]">
              <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Broad Square Profile Card */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <motion.div
            style={{ y: photoParallax }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px]"
          >
            {/* Ambient Blue & Cyan Aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-[#3B82F6]/25 via-[#00D9FF]/20 to-[#8B5CF6]/25 blur-2xl"
            />

            {/* Offset Layered Back Frame */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 -translate-y-3 rounded-[28px] border border-[#3B82F6]/20 bg-[#3B82F6]/5 dark:border-[#00D9FF]/15 dark:bg-[#10131C]/55"
            />

            {/* Main Broad Square Portrait Card */}
            <div className="relative rounded-[28px] border border-slate-900/10 bg-white/95 p-3.5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#10131C]/95">
              {/* Broad Square Photo Frame */}
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-900">
                <img
                  src={PROFILE.photoUrl}
                  alt="Portrait of Mahadasa Abhiram"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080D]/90 via-[#07080D]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-200/90">
                    ANITS &bull; 2024–2028
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                    B.Tech CSE (Data Science)
                  </p>
                </div>
              </div>

              {/* Bottom Analytics Focus Strip */}
              <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-slate-900/10 bg-slate-100/85 px-4 py-3 dark:border-white/10 dark:bg-[#07080D]/80">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B82F6] dark:text-[#00D9FF]">
                    <BarChart3 className="h-3.5 w-3.5 shrink-0" />
                    <span>Analytics Focus</span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-[#A0A6B5]">
                    Power BI, EDA &amp; Classification
                  </p>
                </div>

                {/* Minimal Sparkline Trend */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 124 38"
                  className="h-9 w-28 shrink-0"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="heroSparklineGradient" x1="4" y1="30" x2="118" y2="8" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#00D9FF" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="4"
                    y1="33"
                    x2="120"
                    y2="33"
                    stroke="currentColor"
                    className="text-slate-300 dark:text-white/15"
                    strokeWidth="1"
                  />
                  <path
                    d="M6 30 C 24 27, 28 20, 42 20 C 56 20, 62 15, 78 15 C 94 15, 104 12, 118 8"
                    stroke="url(#heroSparklineGradient)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="42" cy="20" r="2.6" fill="#E0F7FF" />
                  <circle cx="78" cy="15" r="2.6" fill="#3B82F6" />
                  <circle cx="118" cy="8" r="3" fill="#00D9FF" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
