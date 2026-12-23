import { motion } from 'framer-motion';
import { Layout, Workflow, MessageSquareCode, CheckCircle2 } from 'lucide-react';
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
          className="mb-12 flex flex-col gap-3"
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

        {/* Narrative directly under About Me */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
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
            className="space-y-4 text-base leading-relaxed text-muted lg:col-span-7"
          >
            {PROFILE.about.paragraphs[lang].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>

        {/* Clean 4-item Key Facts Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROFILE.about.highlights[lang].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-2.5 rounded-xl border border-line bg-surface/80 p-4"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div className="text-xs leading-relaxed">
                <span className="block font-semibold text-ink">{item.label}</span>
                <span className="text-muted">{item.value}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* 3 Numbered Pillar Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PROFILE.about.pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i];
            const num = `0${i + 1}`;
            return (
              <motion.div
                key={pillar.title.en}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-luxury">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/40 group-hover:bg-accent-soft">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-subtle group-hover:text-accent">
                      {num}
                    </span>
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
