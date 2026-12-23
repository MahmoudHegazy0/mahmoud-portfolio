import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  MessageCircle,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
} from 'lucide-react';
import { PROFILE, UI_COPY, type Language } from '../data/portfolio';

interface ContactProps {
  lang: Language;
}

export default function Contact({ lang }: ContactProps) {
  const sec = UI_COPY[lang].sections.contact;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailOk || message.trim().length < 5) {
      setFeedback({ type: 'error', text: sec.form.error });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback({ type: 'success', text: sec.form.success });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full opacity-45 blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent">{sec.num}</span>
            <span className="h-px w-8 bg-accent/60" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle rtl:font-sans rtl:tracking-normal">
              {sec.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {sec.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{sec.subtitle}</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Email card with one-click copy */}
            <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/50">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle rtl:font-sans rtl:tracking-normal">
                    {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    dir="ltr"
                    className="block break-all text-start text-[13px] font-semibold text-ink hover:text-accent sm:text-sm"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-ink transition-colors hover:border-accent hover:text-accent"
                title={copied ? sec.copied : sec.copyEmail}
                aria-label={copied ? sec.copied : sec.copyEmail}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* WhatsApp & Phone */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-emerald-500">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    {sec.whatsapp}
                  </p>
                  <p className="text-sm font-semibold text-ink" dir="ltr">
                    {PROFILE.phoneRaw}
                  </p>
                </div>
              </a>

              <a
                href={`tel:+20${PROFILE.phoneRaw.slice(1)}`}
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    {sec.phone}
                  </p>
                  <p className="text-sm font-semibold text-ink" dir="ltr">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-accent">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  {sec.location}
                </p>
                <p className="text-sm font-semibold text-ink">{PROFILE.location[lang]}</p>
              </div>
            </div>

            {/* Social Row */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface py-4 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface py-4 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            noValidate
            className="flex flex-col justify-between rounded-[2rem] border border-line bg-surface p-6 shadow-luxury sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    {sec.form.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder={sec.form.namePlaceholder}
                    className="w-full rounded-xl border border-line-strong bg-elevated px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    {sec.form.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder={sec.form.emailPlaceholder}
                    dir="ltr"
                    className="w-full rounded-xl border border-line-strong bg-elevated px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  {sec.form.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder={sec.form.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-line-strong bg-elevated px-4 py-3.5 text-sm leading-relaxed text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  className={`rounded-xl px-4 py-3 text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'border border-red-500/30 bg-red-500/10 text-red-400'
                      : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-subtle">{sec.form.sendingNote}</p>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold transition-all hover:bg-accent-hover hover:shadow-glow sm:w-auto"
                style={{ color: 'var(--accent-contrast)' }}
              >
                <Send className="h-4 w-4" />
                <span>{sec.form.send}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
