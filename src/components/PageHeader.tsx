import { ChevronRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  currentLabel: string;
}

export function PageHeader({ kicker, title, subtitle, currentLabel }: PageHeaderProps) {
  const { navigate } = useRouter();

  return (
    <section className="bg-[#18232D] text-white blueprint-grid border-b border-white/10 py-14 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-slate-200">{currentLabel}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
          {kicker}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-3xl [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
