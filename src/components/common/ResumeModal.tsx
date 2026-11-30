import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { profileData } from '@/data/profile';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="surface-card flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <h2
              id="resume-modal-title"
              className="text-lg font-bold text-slate-950 dark:text-white"
            >
              Resume Preview — {profileData.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Public-safe PDF copy (contact email, GitHub &amp; LinkedIn only)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className={getButtonClasses('primary', 'sm')}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a href="/resume" onClick={onClose} className={getButtonClasses('outline', 'sm')}>
              Full Page View
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-slate-100 dark:bg-slate-950">
          <iframe
            src={profileData.resumeUrl}
            title="Fathima Shafrin PT Resume PDF Preview"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
