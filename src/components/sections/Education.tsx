import { motion } from 'framer-motion';
import { Award, GraduationCap, Languages } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { educationData, languagesData } from '@/data/education';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function Education() {
  const reduced = useReducedMotionPref();

  return (
    <section
      id="education"
      className="border-y border-slate-200/80 bg-slate-50/60 py-20 dark:border-slate-800/80 dark:bg-canvas-elevated/40 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Credentials"
          title="Education, Certification & Languages"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {educationData.map((item, idx) => {
            const Icon = item.type === 'education' ? GraduationCap : Award;
            return (
              <motion.div
                key={item.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-card p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  {item.type === 'education' ? 'Academic Degree' : 'Professional Certification'}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {item.institution}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{item.period}</p>
              </motion.div>
            );
          })}

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="surface-card p-6"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
              <Languages className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              Communication
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
              Languages
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Effective collaboration across English and regional South Indian teams.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {languagesData.map((language) => (
                <span
                  key={language}
                  className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  {language}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
