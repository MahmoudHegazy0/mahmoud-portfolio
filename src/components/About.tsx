import { motion } from 'framer-motion';
import { Layout, Workflow, MessageSquareCode } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PROFILE, UI_COPY, type Language } from '../data/portfolio';

interface AboutProps {
  lang: Language;
}

const PILLAR_ICONS = [Layout, Workflow, MessageSquareCode];

export default function About({ lang }: AboutProps) {
  const sec = UI_COPY[lang].sections.about;

  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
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

        {/* Narrative grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="text-2xl font-semibold leading-snug text-ink sm:text-[1.7rem]">
              {PROFILE.about.lead[lang]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-base leading-relaxed text-muted lg:col-span-7"
          >
            {PROFILE.about.paragraphs[lang].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>

        {/* 3 Pillar Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROFILE.about.pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <motion.div
                key={pillar.title.en}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-luxury">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/40 group-hover:bg-accent-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.desc[lang]}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
