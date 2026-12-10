import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>(
    'idle'
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored cleanly if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Real backend integration when configured
    if (PROFILE.contactFormEndpoint.trim()) {
      setStatus('submitting');
      try {
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setStatusMessage(
          'Your message was sent successfully! I will get back to you soon.'
        );
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          'Could not reach the configured form endpoint. Please use the direct email link instead.'
        );
      }
      return;
    }

    // Working mailto: fallback for static hosting
    const subjectEncoded = encodeURIComponent(
      `[Portfolio] ${form.subject.trim()} — from ${form.name.trim()}`
    );
    const bodyEncoded = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    window.location.href = mailtoHref;
    setStatus('sent');
    setStatusMessage(
      `Validated! Opened your email client with a pre-filled draft to ${PROFILE.email}.`
    );
  };

  const githubSocial = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin');

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect & Create Something Meaningful."
          subtitle="I'm always interested in learning, collaborating, exploring opportunities, and working on innovative technology projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Info & Animated Socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="animated-border-card glass-card p-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6] transition-transform group-hover:scale-105 dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-[#3B82F6] dark:text-white dark:group-hover:text-[#00D9FF] sm:text-base">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-slate-100 text-slate-600 transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF] dark:border-white/10 dark:bg-[#07080D] dark:text-[#A0A6B5]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="animated-border-card glass-card p-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`tel:+91${PROFILE.phone}`}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6] transition-transform group-hover:scale-105">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-[#8B5CF6] dark:text-white sm:text-base">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-slate-100 text-slate-600 transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF] dark:border-white/10 dark:bg-[#07080D] dark:text-[#A0A6B5]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="animated-border-card glass-card p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#0891B2] dark:text-[#00D9FF]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="animated-border-card glass-card p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#A0A6B5]">
                Social Profiles
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-3">
                {githubSocial && (
                  <motion.a
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={githubSocial.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col gap-1 rounded-xl border border-slate-900/10 bg-slate-100/80 p-3.5 transition-colors hover:border-[#3B82F6]/60 dark:border-white/10 dark:bg-[#07080D]/80"
                  >
                    <div className="flex items-center justify-between">
                      <Github className="h-5 w-5 text-slate-900 dark:text-white" />
                      {githubSocial.isPlaceholder && (
                        <span className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#8B5CF6]">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <span className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      GitHub
                    </span>
                    <span className="truncate font-mono text-[11px] text-slate-500 dark:text-[#A0A6B5]">
                      {githubSocial.displayValue}
                    </span>
                  </motion.a>
                )}

                {linkedinSocial && (
                  <motion.a
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={linkedinSocial.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col gap-1 rounded-xl border border-slate-900/10 bg-slate-100/80 p-3.5 transition-colors hover:border-[#00D9FF]/60 dark:border-white/10 dark:bg-[#07080D]/80"
                  >
                    <div className="flex items-center justify-between">
                      <Linkedin className="h-5 w-5 text-[#3B82F6] dark:text-[#00D9FF]" />
                      {linkedinSocial.isPlaceholder && (
                        <span className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#8B5CF6]">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <span className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      LinkedIn
                    </span>
                    <span className="truncate font-mono text-[11px] text-slate-500 dark:text-[#A0A6B5]">
                      {linkedinSocial.displayValue}
                    </span>
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="animated-border-card glass-card p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-[#A0A6B5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="e.g. Recruiter / Collaborator"
                    className="mt-2 w-full rounded-xl border border-slate-900/15 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#00D9FF] dark:border-white/10 dark:bg-[#07080D]/90 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-[#A0A6B5]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-slate-900/15 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#00D9FF] dark:border-white/10 dark:bg-[#07080D]/90 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-[#A0A6B5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Internship opportunity, project collaboration, or inquiry"
                  className="mt-2 w-full rounded-xl border border-slate-900/15 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#00D9FF] dark:border-white/10 dark:bg-[#07080D]/90 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-[#A0A6B5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share details about your opportunity, dataset idea, or project..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-900/15 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#00D9FF] dark:border-white/10 dark:bg-[#07080D]/90 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest static mailto explanation */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/5 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-[#00D9FF]/20 dark:bg-[#00D9FF]/5 dark:text-[#A0A6B5]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6] dark:text-[#00D9FF]" />
                <span>
                  {PROFILE.contactFormEndpoint
                    ? 'Connected to your configured form backend endpoint.'
                    : 'Static frontend mode: submitting validates your message and opens your default email client via mailto:. To enable silent server-side delivery, add a Formspree/EmailJS endpoint to contactFormEndpoint in src/data/portfolioData.ts.'}
                </span>
              </div>

              {status === 'sent' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-600 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] via-[#00D9FF] to-[#8B5CF6] bg-[length:200%_auto] px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-300 hover:bg-right disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
