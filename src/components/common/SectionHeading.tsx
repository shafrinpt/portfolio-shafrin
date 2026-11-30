import { motion } from 'framer-motion';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const reduced = useReducedMotionPref();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn('mb-10 max-w-3xl', align === 'center' && 'mx-auto text-center', className)}
    >
      <div
        className={cn(
          'mb-3 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300',
          align === 'center' && 'mx-auto',
        )}
      >
        <span className="font-display text-violet-600 dark:text-cyan-400">{index}</span>
        <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
