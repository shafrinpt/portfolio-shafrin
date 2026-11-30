import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-12 dark:border-slate-800/80 dark:bg-canvas-elevated/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-sm font-bold text-white">
                {profileData.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-950 dark:text-white">
                  {profileData.name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{profileData.title}</p>
              </div>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {profileData.availability} Based in {profileData.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link
              to="/projects"
              className="font-medium text-slate-700 hover:text-violet-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              All Projects
            </Link>
            <Link
              to="/resume"
              className="font-medium text-slate-700 hover:text-violet-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              Resume Preview
            </Link>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className="font-medium text-slate-700 hover:text-violet-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              Download PDF
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profileData.socials.email}`}
              aria-label="Email Fathima Shafrin PT"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {profileData.name}. Engineered with React, TypeScript &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            Back to top
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
