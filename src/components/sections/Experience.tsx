import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { experienceData } from '@/data/experience';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/utils/cn';
import {
  calculateNonOverlappingExperienceMonths,
  formatExperienceDuration,
} from '@/utils/experience';

export function Experience() {
  const reduced = useReducedMotionPref();
  const [selectedId, setSelectedId] = useState<string>(experienceData[0].id);

  const selectedRole = experienceData.find((item) => item.id === selectedId) ?? experienceData[0];

  const totalMonths = calculateNonOverlappingExperienceMonths(experienceData);

  return (
    <section
      id="experience"
      className="border-y border-slate-200/80 bg-slate-50/60 py-20 dark:border-slate-800/80 dark:bg-canvas-elevated/40 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="02"
            eyebrow="Career Timeline"
            title="Professional Experience"
            description="Progressive experience contributing to live client platforms, full-stack web applications, and responsive interfaces across three software companies."
            className="mb-0"
          />
          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 sm:self-auto">
            <Briefcase className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
            <span>Total Verified Duration: {formatExperienceDuration(totalMonths)}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Timeline Rail */}
          <div
            role="tablist"
            aria-label="Employment history timeline"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {experienceData.map((item, idx) => {
              const isSelected = item.id === selectedRole.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`exp-panel-${item.id}`}
                  id={`exp-tab-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    'group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200',
                    isSelected
                      ? 'border-violet-500 bg-white shadow-md dark:border-cyan-400/70 dark:bg-slate-900/95'
                      : 'border-slate-200/90 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:border-slate-700 dark:hover:bg-slate-900/70',
                  )}
                >
                  {/* Node dot */}
                  <div className="mt-1 flex flex-col items-center">
                    <span
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-full border font-display text-xs font-bold transition-colors',
                        isSelected
                          ? 'border-violet-600 bg-violet-600 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
                          : 'border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400',
                      )}
                    >
                      {idx + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                        {item.company}
                      </h3>
                      {item.current && (
                        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-violet-700 dark:text-violet-300">
                      {item.role}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.periodLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Role Detail Panel */}
          <motion.div
            key={selectedRole.id}
            id={`exp-panel-${selectedRole.id}`}
            role="tabpanel"
            aria-labelledby={`exp-tab-${selectedRole.id}`}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-cyan-300">
                    {selectedRole.periodLabel}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
                    {selectedRole.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {selectedRole.company} — {selectedRole.location}
                  </p>
                </div>
                {selectedRole.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-800 dark:text-cyan-200">
                    Active Role
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {selectedRole.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Responsibilities &amp; Engineering Scope
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedRole.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedRole.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100/90 px-3 py-1 text-xs font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
