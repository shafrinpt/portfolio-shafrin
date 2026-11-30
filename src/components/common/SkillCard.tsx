import {
  BellRing,
  Cloud,
  Code2,
  CreditCard,
  Database,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  MonitorSmartphone,
  Server,
  Smartphone,
  Terminal,
  Video,
  Webhook,
} from 'lucide-react';
import type { SkillItem } from '@/types/portfolio';
import { cn } from '@/utils/cn';

function BrandBadge({
  code,
  tone,
}: {
  code: string;
  tone: 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'slate';
}) {
  const tones = {
    cyan: 'bg-cyan-500/15 text-cyan-700 border-cyan-500/30 dark:text-cyan-300',
    violet: 'bg-violet-500/15 text-violet-700 border-violet-500/30 dark:text-violet-300',
    emerald: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300',
    amber: 'bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300',
    rose: 'bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300',
    slate: 'bg-slate-500/15 text-slate-700 border-slate-500/30 dark:text-slate-300',
  };

  return (
    <span
      className={cn(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-display text-[11px] font-bold tracking-tight',
        tones[tone],
      )}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

function renderSkillIcon(iconKey: string) {
  switch (iconKey) {
    case 'react':
      return <BrandBadge code="Re" tone="cyan" />;
    case 'nextjs':
      return <BrandBadge code="Nx" tone="slate" />;
    case 'vue':
      return <BrandBadge code="Vu" tone="emerald" />;
    case 'javascript':
      return <BrandBadge code="JS" tone="amber" />;
    case 'redux':
      return <BrandBadge code="Rx" tone="violet" />;
    case 'html5':
      return <BrandBadge code="H5" tone="rose" />;
    case 'css3':
      return <BrandBadge code="C3" tone="cyan" />;
    case 'tailwind':
      return <BrandBadge code="Tw" tone="cyan" />;
    case 'nodejs':
      return <BrandBadge code="Nd" tone="emerald" />;
    case 'express':
      return <BrandBadge code="Ex" tone="slate" />;
    case 'php':
      return <BrandBadge code="PHP" tone="violet" />;
    case 'laravel':
      return <BrandBadge code="Lv" tone="rose" />;
    case 'flutter':
      return <BrandBadge code="Fl" tone="cyan" />;
    case 'mongodb':
      return <BrandBadge code="Mg" tone="emerald" />;
    case 'mysql':
      return <BrandBadge code="My" tone="cyan" />;
    case 'firebase':
      return <BrandBadge code="Fb" tone="amber" />;
    case 'git':
      return <BrandBadge code="Git" tone="rose" />;
    case 'github':
      return <BrandBadge code="GH" tone="slate" />;
    case 'vercel':
      return <BrandBadge code="▲" tone="slate" />;
    case 'aws':
      return <BrandBadge code="AWS" tone="amber" />;
    case 'postman':
      return <BrandBadge code="Pm" tone="amber" />;
    case 'responsive':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          <MonitorSmartphone className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'api':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Webhook className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'shield':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          <Lock className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'mail':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'database':
    case 'sql':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          <Database className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'mobile':
    case 'devices':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Smartphone className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'payment':
    case 'stripe':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          <CreditCard className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'video':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Video className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'bell':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          <BellRing className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'cloud':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Cloud className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'map':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'server':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300">
          <Server className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'code':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
          <Code2 className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    case 'terminal':
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300">
          <Terminal className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    default:
      return (
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          {iconKey === 'globe' ? <Globe className="h-4 w-4" /> : <Layers className="h-4 w-4" />}
        </span>
      );
  }
}

interface SkillCardProps {
  skill: SkillItem;
  highlighted?: boolean;
}

export function SkillCard({ skill, highlighted = false }: SkillCardProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-xl border p-2.5 transition-all duration-200',
        highlighted
          ? 'border-cyan-500/60 bg-cyan-500/10 dark:border-cyan-400/60 dark:bg-cyan-500/10'
          : 'border-slate-200/80 bg-slate-50/70 hover:border-violet-400/50 hover:bg-white dark:border-slate-800/80 dark:bg-slate-900/65 dark:hover:border-cyan-400/40 dark:hover:bg-slate-900',
      )}
    >
      {renderSkillIcon(skill.iconKey)}
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
          {skill.name}
        </p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{skill.context}</p>
      </div>
    </div>
  );
}
