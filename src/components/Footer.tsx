import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const githubSocial = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin');

  return (
    <footer className="border-t border-slate-900/10 bg-white/70 py-10 backdrop-blur-md dark:border-white/10 dark:bg-[#07080D]/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-[#A0A6B5]">
            A Data Science student passionate about Data Analytics, Frontend Development, and Machine Learning.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {githubSocial && (
            <a
              href={githubSocial.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title={githubSocial.placeholderNote ?? 'GitHub'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-white/10 dark:text-[#A0A6B5] dark:hover:border-[#00D9FF] dark:hover:text-[#00D9FF]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {linkedinSocial && (
            <a
              href={linkedinSocial.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title={linkedinSocial.placeholderNote ?? 'LinkedIn'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-white/10 dark:text-[#A0A6B5] dark:hover:border-[#00D9FF] dark:hover:text-[#00D9FF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-white/10 dark:text-[#A0A6B5] dark:hover:border-[#00D9FF] dark:hover:text-[#00D9FF]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B82F6]/35 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#00D9FF] dark:text-white"
          >
            <Download className="h-3.5 w-3.5 text-[#3B82F6] dark:text-[#00D9FF]" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
