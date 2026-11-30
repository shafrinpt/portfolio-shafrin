import { ProjectCard } from '@/components/common/ProjectCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { personalProjects } from '@/data/projects';

export function PersonalProjects() {
  const [leadPersonal, ...otherPersonal] = personalProjects;

  return (
    <section
      id="personal-projects"
      className="border-b border-slate-200/80 bg-slate-50/60 pb-20 pt-8 dark:border-slate-800/80 dark:bg-canvas-elevated/40 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Independent Engineering"
          title="Personal Projects"
          description="Applications designed, engineered, and deployed independently to solve practical everyday workflows and deepen full-stack architecture fluency."
        />

        <div className="space-y-6">
          {leadPersonal && <ProjectCard project={leadPersonal} featuredLayout />}

          <div className="grid gap-6 md:grid-cols-2">
            {otherPersonal.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
