import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import {
  PROFILE,
  UI_COPY,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectCategory[] = ['all', 'react', 'api', 'javascript'];

export default function Projects({ lang, onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const sec = UI_COPY[lang].sections.projects;
  const isRtl = lang === 'ar';

  const visibleProjects =
    filter === 'all'
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filters */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-accent">{sec.num}</span>
              <span className="h-px w-8 bg-accent/60" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle rtl:font-sans rtl:tracking-normal">
                {sec.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {sec.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {sec.subtitle}
            </p>
          </motion.div>

          {/* Animated Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-line bg-surface p-1">
            {FILTERS.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? '' : 'text-muted hover:text-ink'
                  }`}
                  style={active ? { color: 'var(--accent-contrast)' } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-accent"
                    />
                  )}
                  <span className="relative z-10">{sec.filters[key]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid with Visual Previews */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/55 hover:shadow-luxury sm:p-7"
                  innerClassName="flex flex-col justify-between"
                >
                  <div>
                  {/* Project Screenshot Preview */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-elevated text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    aria-label={project.title[lang]}
                  >
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30" />
                  </button>

                  {/* Top Metadata Bar */}
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {project.index}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                        {project.categoryLabel[lang]}
                      </span>
                      <span className="font-mono text-xs text-subtle">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 text-xl font-bold text-ink transition-colors group-hover:text-accent">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-start focus:outline-none"
                    >
                      {project.title[lang]}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-subtle">
                    {project.subtitle[lang]}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.description[lang]}
                  </p>

                  {/* Tech Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex items-center gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent-soft px-3.5 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white dark:hover:text-[#070b14]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{sec.liveDemo}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated/80 px-3 py-2 text-xs font-medium text-subtle">
                        {sec.repoOnly}
                      </span>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated/70 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{sec.sourceCode}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-subtle transition-colors hover:text-accent"
                  >
                    <span>{sec.viewDetails}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore GitHub CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-xl border border-line-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" />
            <span>{sec.moreOnGithub}</span>
            {isRtl ? (
              <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            ) : (
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </a>
        </div>
      </div>
    </section>
  );
}
