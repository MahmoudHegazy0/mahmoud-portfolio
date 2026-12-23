import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowDownLeft,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import TypewriterText from './TypewriterText';
import TechCanvas from './TechCanvas';
import AnimatedCounter from './AnimatedCounter';
import SpotlightCard from './SpotlightCard';
import { PROFILE, UI_COPY, type Language, type Theme } from '../data/portfolio';

interface HeroProps {
  lang: Language;
  theme: Theme;
}

export default function Hero({ lang, theme }: HeroProps) {
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-32 pb-16 sm:pt-36"
    >
      {/* Optional user-supplied background photo */}
      {PROFILE.heroBgUrl && (
        <>
          <img
            src={PROFILE.heroBgUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 dark:opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/70 to-canvas"
          />
        </>
      )}

      {/* Rich atmospheric aurora gradient backdrop */}
      <div
        aria-hidden="true"
        className="animate-aurora-shift pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(37,99,235,0.28) 0%, rgba(14,21,37,0.4) 48%, transparent 80%), radial-gradient(ellipse 55% 45% at 85% 75%, rgba(56,189,248,0.18) 0%, transparent 72%), radial-gradient(ellipse 50% 40% at 12% 80%, rgba(79,70,229,0.16) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 85% 60% at 50% -5%, rgba(30,64,175,0.2) 0%, rgba(59,130,246,0.08) 48%, transparent 80%), radial-gradient(ellipse 60% 45% at 86% 78%, rgba(2,132,199,0.14) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 12% 76%, rgba(67,56,202,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Subtle architectural upper grid */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />

      {/* 3D Perspective scrolling horizon tech grid */}
      <div aria-hidden="true" className="hero-perspective-grid pointer-events-none" />

      {/* Sweeping architectural glass sheen beams */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.22, 0.42, 0.22], x: ['-6%', '6%', '-6%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-x-20 top-[14%] h-[280px] -rotate-[12deg] blur-3xl"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(90deg, transparent 8%, rgba(59,130,246,0.28) 46%, rgba(56,189,248,0.18) 58%, transparent 92%)'
              : 'linear-gradient(90deg, transparent 8%, rgba(30,64,175,0.18) 46%, rgba(2,132,199,0.12) 58%, transparent 92%)',
        }}
      />

      {/* Soft ambient drifting orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 32, -20, 0], y: [0, -26, 16, 0], scale: [1, 1.1, 0.94, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 start-[10%] h-[440px] w-[440px] rounded-full opacity-70 blur-[110px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(59,130,246,0.34) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(30,64,175,0.22) 0%, transparent 70%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -26, 18, 0], y: [0, 22, -20, 0], scale: [1, 0.94, 1.08, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 end-[8%] h-[380px] w-[380px] rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(56,189,248,0.26) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(2,132,199,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
      />

      {/* Interactive animated IT network canvas */}
      <TechCanvas theme={theme} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Intro Column */}
          <div className="lg:col-span-7">
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/85 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-muted">
                {PROFILE.availability[lang]}
              </span>
            </motion.div>

            {/* Animated Typewriter Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[1.25em] text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]"
            >
              <TypewriterText
                words={PROFILE.typedNames[lang]}
                typingSpeed={95}
                deletingSpeed={48}
                pauseDuration={2600}
                emptyPauseDuration={380}
                cursorClassName="bg-ink"
              />
            </motion.h1>

            {/* Animated Typewriter Specialty / Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 min-h-[2.2rem] text-lg font-semibold text-accent sm:text-2xl"
            >
              <TypewriterText
                words={PROFILE.typedRoles[lang]}
                typingSpeed={75}
                deletingSpeed={38}
                pauseDuration={2000}
                emptyPauseDuration={300}
                cursorClassName="bg-accent"
              />
            </motion.div>

            {/* Executive Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]"
            >
              {PROFILE.tagline[lang]}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold shadow-glow transition-colors duration-200 hover:bg-accent-hover"
                style={{ color: 'var(--accent-contrast)' }}
              >
                <span>{copy.hero.contactMe}</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/85 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-md transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <span>{copy.hero.viewWork}</span>
                {isRtl ? (
                  <ArrowDownLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                )}
              </motion.a>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {[
                { href: PROFILE.linkedinUrl, icon: Linkedin, label: 'LinkedIn' },
                { href: PROFILE.githubUrl, icon: Github, label: 'GitHub' },
                { href: `mailto:${PROFILE.email}`, icon: Mail, label: 'Email' },
                { href: PROFILE.whatsappUrl, icon: MessageCircle, label: 'WhatsApp' },
              ].map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface/85 text-muted backdrop-blur-md transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
              <span className="mx-1.5 h-4 w-px bg-line-strong" />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {PROFILE.shortLocation[lang]}
              </span>
            </motion.div>
          </div>

          {/* Executive Summary Card with subtle float & spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="animate-float-slow">
              <SpotlightCard className="rounded-2xl border border-line-strong bg-surface/90 shadow-luxury backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-line bg-elevated/60 px-6 py-4">
                  <span className="text-xs font-semibold text-ink">
                    {copy.hero.cardTitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    {copy.hero.cardStatus}
                  </span>
                </div>

                <div className="divide-y divide-line px-6 py-2">
                  {PROFILE.about.highlights[lang].map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: isRtl ? -12 : 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
                      className="flex items-start gap-3 py-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <div className="text-sm leading-relaxed">
                        <span className="block font-semibold text-ink">
                          {item.label}
                        </span>
                        <span className="text-xs text-muted">
                          {item.value}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>

        {/* Animated Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface/85 backdrop-blur-md md:grid-cols-4"
        >
          {PROFILE.stats.map((stat, idx) => (
            <div
              key={stat.label.en}
              className={`p-5 transition-colors hover:bg-elevated/50 sm:p-6 ${
                idx < 3 ? 'border-line md:border-e' : ''
              } ${idx < 2 ? 'border-b border-line md:border-b-0' : ''} ${
                idx % 2 === 0 ? 'border-e border-line md:border-e' : ''
              }`}
            >
              <p className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                <AnimatedCounter target={stat.value} />
              </p>
              <p className="mt-1.5 text-xs font-medium text-muted sm:text-sm">
                {stat.label[lang]}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
