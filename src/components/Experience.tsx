import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PROFILE, UI_COPY, type Language } from '../data/portfolio';

interface ExperienceProps {
  lang: Language;
}

export default function Experience({ lang }: ExperienceProps) {
  const sec = UI_COPY[lang].sections.experience;
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28">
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

        {/* Timeline with scroll-linked progress line */}
        <div ref={timelineRef} className="relative ms-3 ps-7 sm:ms-4 sm:ps-10">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 start-0 w-px bg-line-strong"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute inset-y-0 start-0 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-accent via-accent to-accent/20 rtl:translate-x-[0.5px]"
          />
          <div className="space-y-8">
            {PROFILE.experience.map((item, idx) => {
              const Icon =
                item.type === 'education'
                  ? GraduationCap
                  : item.type === 'training'
                  ? Award
                  : Briefcase;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -start-[2.45rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border sm:-start-[3.2rem] ${
                      item.current
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-500'
                        : 'border-line-strong bg-surface text-accent'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  {/* Card */}
                  <SpotlightCard className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-accent/45 hover:shadow-luxury sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-bold text-ink sm:text-xl">
                            {item.role[lang]}
                          </h3>
                          {item.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {lang === 'ar' ? 'حالياً' : 'Current'}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {item.company[lang]}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                        <span className="rounded-lg border border-line bg-elevated px-3 py-1 font-mono text-xs font-medium text-ink rtl:font-sans rtl:tracking-normal">
                          {item.period[lang]}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-subtle">
                            <MapPin className="h-3 w-3" />
                            {item.location[lang]}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.bullets[lang].map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Diplomas & Training Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
            {sec.certsTitle}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title.en}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/50"
              >
                <div>
                  <Award className="mb-3 h-4 w-4 text-accent" />
                  <p className="text-sm font-semibold leading-snug text-ink">
                    {cert.title[lang]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="text-xs text-muted">{cert.issuer[lang]}</span>
                  {cert.badge && (
                    <span className="font-mono text-[11px] font-medium text-accent">
                      {cert.badge[lang]}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
