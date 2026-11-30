import { motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { ProjectItem } from '@/types/portfolio';
import { cn } from '@/utils/cn';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  const reduced = useReducedMotionPref();
  const cover = project.screenshots[0];
  const isCompany = project.kind === 'company';

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn(
        'group surface-card flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-violet-400/60 hover:shadow-lg dark:hover:border-cyan-400/50',
        featuredLayout && 'lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      {/* Visual Preview */}
      <div
        className={cn(
          'relative overflow-hidden border-b border-slate-200/80 bg-slate-950 dark:border-slate-800/80',
          featuredLayout ? 'lg:col-span-5 lg:border-b-0 lg:border-r' : 'aspect-[16/9]',
        )}
      >
        {cover && (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className={cn(
              'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]',
              featuredLayout && 'min-h-[220px] lg:min-h-full',
            )}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-slate-950/85 px-2.5 py-1 font-display text-xs font-semibold text-cyan-300 backdrop-blur-md">
            {project.orderLabel}
          </span>
          {project.badgeText && (
            <span className="inline-flex items-center gap-1 rounded-md bg-violet-600/95 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {project.badgeText}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
            {project.industry}
          </span>
          {cover?.isIllustrativePreview && (
            <span className="rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-medium text-slate-300 backdrop-blur-md">
              Architecture Preview
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={cn('flex flex-1 flex-col p-6', featuredLayout && 'lg:col-span-7 lg:p-7')}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
              isCompany
                ? 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                : 'bg-cyan-500/10 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300',
            )}
          >
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            {project.ownershipLabel}
          </span>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {project.role}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.shortDescription}
        </p>

        {/* Key Contributions */}
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isCompany ? 'My Individual Contributions' : 'Key Highlights'}
          </p>
          <ul className="mt-2 space-y-1.5">
            {project.contributions.slice(0, featuredLayout ? 4 : 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Features preview for company projects */}
        {featuredLayout && project.features.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Key Features
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {project.features.slice(0, 4).join(' · ')}
            </p>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClasses('secondary', 'sm')}
            >
              View Live Project
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <Link
            to={`/projects/${project.slug}`}
            className={getButtonClasses(project.liveUrl ? 'outline' : 'primary', 'sm')}
          >
            View Case Study
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
