import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { ProjectCard } from '@/components/common/ProjectCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { companyProjects } from '@/data/projects';

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 bg-slate-50/60 py-20 dark:border-slate-800/80 dark:bg-canvas-elevated/40 sm:py-24"
    >
      <div id="featured-projects" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="04"
            eyebrow="Featured Work"
            title="Professional Company Projects"
            description="Production software platforms I contributed to as part of engineering teams—clearly detailing my individual role, portals built, and third-party integrations."
            className="mb-0"
          />
          <Link to="/projects" className={getButtonClasses('outline', 'md', 'shrink-0 self-start')}>
            Browse All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 space-y-6">
          {companyProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featuredLayout />
          ))}
        </div>
      </div>
    </section>
  );
}
