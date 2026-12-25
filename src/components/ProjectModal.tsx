import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { UI_COPY, type Language, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export default function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const sec = UI_COPY[lang].sections.projects;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line-strong bg-surface shadow-luxury"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-line bg-elevated/50 p-6 sm:p-7">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {project.index}
                  </span>
                  <span className="rounded-md bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {project.categoryLabel[lang]}
                  </span>
                  <span className="font-mono text-xs text-subtle">{project.year}</span>
                </div>
                <h3 className="text-2xl font-bold text-ink">{project.title[lang]}</h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {project.subtitle[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <div className="mb-6 overflow-hidden rounded-xl border border-line bg-elevated">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {project.description[lang]}
              </p>

              {/* Highlights */}
              <div className="mt-7">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-subtle rtl:font-sans rtl:tracking-normal">
                  {sec.highlightsLabel}
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.highlights[lang].map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-line bg-elevated/60 p-3 text-sm text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-subtle rtl:font-sans rtl:tracking-normal">
                  {sec.techLabel}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-line bg-elevated px-3 py-1.5 font-mono text-xs font-medium text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold transition-colors hover:bg-accent-hover"
                    style={{ color: 'var(--accent-contrast)' }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{sec.liveDemo}</span>
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-elevated px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                  <span>{sec.sourceCode}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
