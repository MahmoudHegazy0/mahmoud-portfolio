import { ArrowUp } from 'lucide-react';
import { PROFILE, UI_COPY, type Language } from '../data/portfolio';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const copy = UI_COPY[lang];

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface text-xs font-bold text-ink">
            {PROFILE.monogram}
          </span>
          <p className="text-xs text-muted">{copy.footer.rights}</p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <span>{copy.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
