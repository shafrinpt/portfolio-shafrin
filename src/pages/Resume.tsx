import { ArrowLeft, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { SeoHead } from '@/components/common/SeoHead';
import { educationData, languagesData } from '@/data/education';
import { experienceData } from '@/data/experience';
import { profileData } from '@/data/profile';
import { companyProjects, personalProjects } from '@/data/projects';
import { skillGroupsData } from '@/data/skills';

export default function Resume() {
  return (
    <>
      <SeoHead
        title="Resume Preview | Fathima Shafrin PT"
        description="Public-safe resume overview and downloadable PDF for Fathima Shafrin PT — Associate Software Engineer & Full-Stack Developer."
        canonicalPath="/resume"
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <Link to="/" className={getButtonClasses('ghost', 'sm')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Portfolio
            </Link>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print View
              </Button>
              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFilename}
                className={getButtonClasses('primary', 'sm')}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Structured Public-Safe Resume Sheet */}
          <div className="surface-card space-y-8 p-6 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
            <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
              <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
                {profileData.name}
              </h1>
              <p className="mt-1 font-display text-base font-semibold text-violet-700 dark:text-cyan-300">
                {profileData.title}
              </p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {profileData.location} · {profileData.socials.email} ·{' '}
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  github.com/shafrinpt
                </a>{' '}
                ·{' '}
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  LinkedIn
                </a>
              </p>
            </header>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-400">
                Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {profileData.description}
              </p>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-400">
                Experience
              </h2>
              <div className="mt-3 space-y-5">
                {experienceData.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">
                        {exp.role} — {exp.company} ({exp.location})
                      </h3>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {exp.periodLabel}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-400">
                Technical Skills
              </h2>
              <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {skillGroupsData.map((group) => (
                  <p key={group.id}>
                    <span className="font-semibold text-slate-950 dark:text-white">
                      {group.title}:{' '}
                    </span>
                    {group.skills.map((s) => s.name).join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-400">
                Featured Company Contributions &amp; Personal Projects
              </h2>
              <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {[...companyProjects, ...personalProjects].map((proj) => (
                  <p key={proj.slug}>
                    <span className="font-semibold text-slate-950 dark:text-white">
                      {proj.name}
                    </span>{' '}
                    ({proj.role}): {proj.shortDescription}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-400">
                Education, Certification &amp; Languages
              </h2>
              <div className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                {educationData.map((edu) => (
                  <p key={edu.id}>
                    <span className="font-semibold text-slate-950 dark:text-white">
                      {edu.degree}
                    </span>{' '}
                    — {edu.institution} ({edu.period})
                  </p>
                ))}
                <p>
                  <span className="font-semibold text-slate-950 dark:text-white">Languages: </span>
                  {languagesData.join(', ')}
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
