import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Briefcase,
  Download,
  Eye,
  Github,
  Linkedin,
  MapPin,
  Send,
} from 'lucide-react';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { ResumeModal } from '@/components/common/ResumeModal';
import { experienceData } from '@/data/experience';
import { profileData } from '@/data/profile';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import {
  calculateNonOverlappingExperienceMonths,
  formatExperienceDuration,
} from '@/utils/experience';

export function Hero() {
  const reduced = useReducedMotionPref();
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  const totalMonths = calculateNonOverlappingExperienceMonths(experienceData);
  const durationLabel = formatExperienceDuration(totalMonths);

  useEffect(() => {
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.animatedRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 pb-20 pt-14 dark:border-slate-800/80 sm:pb-24 sm:pt-20"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-24 opacity-60 dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Editorial Left Column */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability Indicator */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-500/10 dark:text-cyan-200">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!reduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
            </span>
            <span>{profileData.availability}</span>
          </div>

          <p className="mt-6 font-display text-sm font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
            {profileData.name} · {profileData.title}
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.4rem]">
            {profileData.headline}
          </h1>

          {/* Animated Role Ticker */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-base sm:text-lg">
            <span className="font-medium text-slate-600 dark:text-slate-400">Role focus:</span>
            <div className="relative inline-flex min-h-[2rem] items-center rounded-lg border border-slate-200 bg-white/90 px-3.5 py-1 font-display font-semibold text-violet-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-cyan-300">
              {reduced ? (
                <span>{profileData.animatedRoles[0]}</span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profileData.animatedRoles[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    {profileData.animatedRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {profileData.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#featured-projects" className={getButtonClasses('primary', 'lg')}>
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className={getButtonClasses('secondary', 'lg')}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className={getButtonClasses('outline', 'lg')}>
              <Send className="h-4 w-4" aria-hidden="true" />
              Hire Me
            </a>
          </div>

          {/* Secondary Links & Resume Preview */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClasses(
                'ghost',
                'sm',
                'border border-slate-200 dark:border-slate-800',
              )}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClasses(
                'ghost',
                'sm',
                'border border-slate-200 dark:border-slate-800',
              )}
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setResumePreviewOpen(true)}
              className={getButtonClasses(
                'ghost',
                'sm',
                'border border-slate-200 dark:border-slate-800',
              )}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Preview Resume
            </button>
          </div>
        </motion.div>

        {/* Visual Portrait Placeholder & Snapshot Column */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="surface-card relative overflow-hidden p-4 sm:p-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
              <img
                src={profileData.photoUrl}
                alt={profileData.photoAlt}
                width={690}
                height={900}
                className="aspect-[6/6.5] w-full object-cover object-top"
              />
            </div>

            {/* Engineering Metadata Strip */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="surface-subtle p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Briefcase
                    className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400"
                    aria-hidden="true"
                  />
                  <span>Verified Experience</span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                  {durationLabel}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Across 3 software teams
                </p>
              </div>
              <div className="surface-subtle p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <MapPin
                    className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>Location</span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                  {profileData.location}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Remote &amp; On-site ready
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumeModal open={resumePreviewOpen} onClose={() => setResumePreviewOpen(false)} />
    </section>
  );
}
