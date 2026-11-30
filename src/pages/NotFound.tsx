import { ArrowLeft, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { SeoHead } from '@/components/common/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Fathima Shafrin PT"
        description="The page you requested does not exist."
        canonicalPath="/404"
      />
      <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <p className="font-display text-6xl font-bold text-gradient-accent">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">Page Not Found</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          The page you are looking for might have moved or does not exist. Return home or browse
          featured engineering case studies.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className={getButtonClasses('primary', 'md')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link to="/projects" className={getButtonClasses('outline', 'md')}>
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            Explore Projects
          </Link>
        </div>
      </section>
    </>
  );
}
