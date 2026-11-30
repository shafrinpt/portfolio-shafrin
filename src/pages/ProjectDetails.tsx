import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { ProjectCard } from '@/components/common/ProjectCard';
import { SeoHead } from '@/components/common/SeoHead';
import { getProjectBySlug, projectsData } from '@/data/projects';

export default function ProjectDetails() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Case Study Not Found | Fathima Shafrin PT"
          description="The requested project case study could not be found."
          canonicalPath={`/projects/${slug}`}
        />
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
            Case Study Not Found
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            The project route you requested does not match an existing case study.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/projects" className={getButtonClasses('primary', 'md')}>
              View All Projects
            </Link>
            <Link to="/" className={getButtonClasses('outline', 'md')}>
              Return Home
            </Link>
          </div>
        </section>
      </>
    );
  }

  const relatedProjects = projectsData
    .filter((item) => item.slug !== project.slug)
    .sort((a, b) => (a.kind === project.kind ? -1 : 1) - (b.kind === project.kind ? -1 : 1))
    .slice(0, 2);

  return (
    <>
      <SeoHead
        title={`${project.name} Case Study | Fathima Shafrin PT`}
        description={`${project.name} (${project.industry}) — ${project.role}. ${project.shortDescription}`}
        canonicalPath={`/projects/${project.slug}`}
      />

      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Navigation Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link to="/projects" className={getButtonClasses('ghost', 'sm')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Projects
            </Link>

            <div className="flex flex-wrap items-center gap-3">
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
              <Link to="/#contact" className={getButtonClasses('outline', 'sm')}>
                Discuss This Project
              </Link>
            </div>
          </div>

          {/* Case Study Header */}
          <header className="surface-card p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-md bg-violet-600/15 px-3 py-1 font-display text-xs font-bold text-violet-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                {project.orderLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                {project.ownershipLabel}
              </span>
              {project.badgeText && (
                <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                  {project.badgeText}
                </span>
              )}
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-3 text-base font-medium text-cyan-700 dark:text-cyan-300">
              {project.industry} · Role: {project.role}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {project.overview}
            </p>

            {project.statusNote && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{project.statusNote}</span>
              </div>
            )}
          </header>

          {/* Screenshots Gallery */}
          {project.screenshots.length > 0 && (
            <section className="mt-8 space-y-6" aria-label="Project screenshots">
              <div
                className={
                  project.screenshots.length > 1 ? 'grid gap-6 md:grid-cols-2' : 'grid gap-6'
                }
              >
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="surface-card overflow-hidden p-3">
                    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-950 dark:border-slate-800">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 px-2 pb-1 text-xs text-slate-600 dark:text-slate-400">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Core Case Study Sections */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <section className="surface-card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  Business Problem
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {project.businessProblem}
                </p>
              </section>

              <section className="surface-card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  My Role, Responsibilities &amp; Contributions
                </h2>
                <p className="mt-2 text-sm font-semibold text-violet-700 dark:text-cyan-300">
                  {project.role} ({project.ownershipLabel})
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="surface-card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  Technical Implementation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {project.technicalImplementation}
                </p>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Features &amp; Workflows
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <div
                      key={feat}
                      className="surface-subtle flex items-start gap-2.5 p-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Layers
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="surface-card p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <Wrench
                    className="h-5 w-5 text-violet-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                    Technical Challenges &amp; Solutions
                  </h2>
                </div>
                <div className="mt-4 space-y-4">
                  {project.challenges.map((item) => (
                    <div key={item.challenge} className="surface-subtle p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        Challenge
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {item.challenge}
                      </p>
                      <p className="mt-3 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                        Solution
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="surface-card p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <Lightbulb
                    className="h-5 w-5 text-cyan-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                    Lessons Learned
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {project.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="surface-card sticky top-24 p-6">
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={getButtonClasses('primary', 'md', 'w-full')}
                    >
                      Open Live Project
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                      Public live URL is not published for this project.
                    </p>
                  )}
                  <Link to="/projects" className={getButtonClasses('outline', 'md', 'w-full')}>
                    Back to All Projects
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Projects */}
          <section className="mt-16 border-t border-slate-200/80 pt-12 dark:border-slate-800/80">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Related Projects</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.slug} project={related} />
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
