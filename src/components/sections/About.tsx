import { motion } from 'framer-motion';
import { Code2, CreditCard, Layers, Wrench } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { experienceData } from '@/data/experience';
import { profileData } from '@/data/profile';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import {
  calculateNonOverlappingExperienceMonths,
  formatExperienceDuration,
} from '@/utils/experience';

const capabilityIcons = [Layers, Code2, CreditCard, Wrench];

export function About() {
  const reduced = useReducedMotionPref();
  const totalMonths = calculateNonOverlappingExperienceMonths(experienceData);
  const experienceSummary = formatExperienceDuration(totalMonths);

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Software Engineering Grounded in Production Systems"
          description={`Currently an Associate Software Engineer at Lilac Infotech with ${experienceSummary} of cumulative, non-overlapping industry experience building and maintaining web and mobile applications.`}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profileData.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800/80 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Current Role
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  Associate Software Engineer
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Lilac Infotech</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Verified Timeline
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  {experienceSummary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dec 2022 – Present (active intervals)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Domains Shipped
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  6+ Business Verticals
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Health, Travel, Events &amp; Logistics
                </p>
              </div>
            </div>
          </motion.div>

          {/* Engineering Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {profileData.coreCapabilities.map((item, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="surface-card flex items-start gap-4 p-5 transition-colors hover:border-violet-400/50 dark:hover:border-cyan-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 text-violet-700 dark:text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
