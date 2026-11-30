import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SkillCard } from '@/components/common/SkillCard';
import { skillGroupsData } from '@/data/skills';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/utils/cn';

export function Skills() {
  const reduced = useReducedMotionPref();
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = skillGroupsData.filter((group) => {
    if (activeGroupId !== 'all' && group.id !== activeGroupId) return false;
    if (!normalizedQuery) return true;
    return (
      group.title.toLowerCase().includes(normalizedQuery) ||
      group.skills.some(
        (s) =>
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.context.toLowerCase().includes(normalizedQuery),
      )
    );
  });

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Technical Expertise"
          title="Full-Stack & Integration Stack"
          description="Technologies organized by real-world usage across web portals, REST APIs, mobile workflows, databases, payment gateways, and deployment environments."
        />

        {/* Interactive Filter Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skill categories">
            <button
              type="button"
              onClick={() => setActiveGroupId('all')}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                activeGroupId === 'all'
                  ? 'bg-violet-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-violet-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
              )}
            >
              All Domains
            </button>
            {skillGroupsData.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  activeGroupId === group.id
                    ? 'bg-violet-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-violet-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
                )}
              >
                {group.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. React, Stripe)"
              aria-label="Filter technical skills"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Bento Grid */}
        {visibleGroups.length === 0 ? (
          <div className="surface-card p-8 text-center text-sm text-slate-600 dark:text-slate-400">
            No skills matched “{query}”. Clear the search to view all categories.
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-12">
            {visibleGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={cn(
                  'surface-card p-6',
                  activeGroupId === 'all' ? (group.spanClass ?? 'lg:col-span-6') : 'lg:col-span-12',
                )}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                      group.accent === 'violet'
                        ? 'bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
                    )}
                  >
                    {group.skills.length} tools
                  </span>
                </div>

                <div
                  className={cn(
                    'grid gap-2.5',
                    group.id === 'tools' || activeGroupId !== 'all'
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : group.skills.length >= 6
                        ? 'sm:grid-cols-2 lg:grid-cols-3'
                        : 'sm:grid-cols-2 lg:grid-cols-1',
                  )}
                >
                  {group.skills.map((skill) => {
                    const matched =
                      normalizedQuery.length > 0 &&
                      (skill.name.toLowerCase().includes(normalizedQuery) ||
                        skill.context.toLowerCase().includes(normalizedQuery));
                    return <SkillCard key={skill.name} skill={skill} highlighted={matched} />;
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
