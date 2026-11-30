import { motion } from 'framer-motion';
import {
  Code2,
  CreditCard,
  Layers,
  Radio,
  Rocket,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { achievementsData } from '@/data/achievements';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

function renderAchievementIcon(iconKey: string) {
  switch (iconKey) {
    case 'layers':
      return Layers;
    case 'shield':
      return ShieldCheck;
    case 'code':
      return Code2;
    case 'smartphone':
      return Smartphone;
    case 'creditCard':
      return CreditCard;
    case 'radio':
      return Radio;
    case 'rocket':
      return Rocket;
    default:
      return Wrench;
  }
}

export function Achievements() {
  const reduced = useReducedMotionPref();

  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Verified Highlights"
          title="Engineering Milestones & Contributions"
          description="Core software delivery capabilities demonstrated across production platforms and independently deployed applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievementsData.map((item, idx) => {
            const Icon = renderAchievementIcon(item.iconKey);
            return (
              <motion.div
                key={item.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="surface-card flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 dark:hover:border-cyan-400/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 text-violet-700 dark:text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
