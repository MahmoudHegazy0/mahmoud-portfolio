import { motion } from 'framer-motion';
import { Code2, Layers, Server, Users, Languages } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PROFILE, UI_COPY, type Language, type SkillGroup } from '../data/portfolio';

interface SkillsProps {
  lang: Language;
}

const ICONS: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  layers: Layers,
  server: Server,
  users: Users,
};

export default function Skills({ lang }: SkillsProps) {
  const sec = UI_COPY[lang].sections.skills;

  return (
    <section id="skills" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent">{sec.num}</span>
            <span className="h-px w-8 bg-accent/60" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle rtl:font-sans rtl:tracking-normal">
              {sec.eyebrow}
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {sec.title}
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {PROFILE.skills.map((group, i) => {
            const Icon = ICONS[group.icon];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-luxury sm:p-7">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-ink">
                        {group.title[lang]}
                      </h3>
                      <p className="text-xs text-subtle">{group.subtitle[lang]}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-line bg-elevated/80 px-3.5 py-2 text-xs font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Languages Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mt-6 flex flex-col justify-between gap-6 rounded-[1.75rem] border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-accent">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-ink">{sec.languagesLabel}</h3>
              <p className="text-xs text-subtle">
                {lang === 'ar'
                  ? 'كفاءة عالية في التواصل التقني والمهني'
                  : 'Proficient technical & professional communication'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10">
            {PROFILE.languages.map((l) => (
              <div key={l.name.en} className="flex items-center gap-4">
                <div>
                  <p className="text-sm font-bold text-ink">{l.name[lang]}</p>
                  <p className="text-xs text-muted">{l.level[lang]}</p>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`h-2.5 w-2.5 rounded-full ${
                        dot <= l.dots ? 'bg-accent' : 'bg-line-strong'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
