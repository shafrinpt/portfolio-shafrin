import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { ProjectCard } from '@/components/common/ProjectCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { projectsData } from '@/data/projects';
import { cn } from '@/utils/cn';

type ProjectFilter = 'all' | 'company' | 'personal';

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((project) => {
      if (filter !== 'all' && project.kind !== filter) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.industry.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, searchQuery]);

  return (
    <>
      <SeoHead
        title="Projects & Case Studies | Fathima Shafrin PT"
        description="Explore production company projects and independent personal software applications built and contributed to by Fathima Shafrin PT."
        canonicalPath="/projects"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link to="/" className={getButtonClasses('ghost', 'sm')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          <SectionHeading
            index="WORK"
            eyebrow="Portfolio Catalog"
            title="Company Contributions & Personal Projects"
            description="Browse production company platforms (listed first) alongside independently engineered applications, complete with dedicated technical case studies."
          />

          {/* Filter & Search Bar */}
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
              {(
                [
                  { id: 'all', label: `All (${projectsData.length})` },
                  {
                    id: 'company',
                    label: `Company Projects (${projectsData.filter((p) => p.kind === 'company').length})`,
                  },
                  {
                    id: 'personal',
                    label: `Personal Projects (${projectsData.filter((p) => p.kind === 'personal').length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors',
                    filter === tab.id
                      ? 'bg-violet-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-violet-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project, domain, or stack"
                aria-label="Search projects"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="surface-card p-10 text-center">
              <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                No projects match “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className={getButtonClasses('outline', 'sm', 'mt-4')}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
