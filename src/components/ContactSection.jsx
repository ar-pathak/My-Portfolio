import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection({ onCopy, onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');
  const [formattedMessage, setFormattedMessage] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyItem = (field, value, label) => {
    onCopy(value, label);
    setCopiedField(field);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanMessage = form.message.trim();
    const plainText = `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${cleanName}\n\nName: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    );
    const nextMailto = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setMailtoUrl(nextMailto);
    setFormattedMessage(plainText);
    setSubmitted(true);
    onNotify('Opening your email client with the message pre-filled', 'info');
    window.location.href = nextMailto;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SpotlightCard className="p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy & Direct Contact */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                    05 / Contact
                  </p>
                  <h2 className="mt-2.5 text-2xl font-bold leading-tight tracking-[-0.025em] text-fg sm:text-3xl">
                    Have a project or role in mind? Let&apos;s build something solid.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Available for freelance engineering contracts, full-stack MERN roles, and remote collaborations. Reach out directly or send a quick note.
                  </p>
                </div>

                <div className="mt-7 space-y-3">
                  {/* Email Copy Card */}
                  <div className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-bg px-3 py-3 transition-colors hover:border-border-strong sm:gap-3 sm:p-3.5">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent sm:h-9 sm:w-9">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                          Email
                        </p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block whitespace-nowrap font-mono text-[12px] font-medium text-fg hover:text-accent sm:text-sm"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyItem('email', PROFILE.email, 'Email copied to clipboard')
                      }
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface font-mono text-[11px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-fg sm:h-8 sm:w-auto sm:px-2.5"
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span className="hidden text-accent sm:inline">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone Copy Card */}
                  <div className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-bg px-3 py-3 transition-colors hover:border-border-strong sm:gap-3 sm:p-3.5">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent sm:h-9 sm:w-9">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                          Phone
                        </p>
                        <a
                          href={`tel:${PROFILE.phoneHref}`}
                          className="block whitespace-nowrap font-mono text-[12px] font-medium text-fg hover:text-accent sm:text-sm"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyItem('phone', PROFILE.phone, 'Phone number copied to clipboard')
                      }
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface font-mono text-[11px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-fg sm:h-8 sm:w-auto sm:px-2.5"
                      aria-label="Copy phone number"
                      title="Copy phone"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span className="hidden text-accent sm:inline">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 rounded-xl border border-border bg-bg p-4 sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="Your name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none ${
                          errors.name ? 'border-red-600/80 dark:border-red-400/70' : 'border-border'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@company.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none ${
                          errors.email ? 'border-red-600/80 dark:border-red-400/70' : 'border-border'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Tell me about the project, timeline, or role..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full resize-y rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none ${
                        errors.message ? 'border-red-600/80 dark:border-red-400/70' : 'border-border'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="font-mono text-[11px] text-subtle">
                      Direct mailto fallback — zero tracking.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fg px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90 sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>

                  {submitted && (
                    <div className="flex flex-col gap-2.5 rounded-lg border border-accent/30 bg-accent/10 px-3.5 py-3 text-xs text-accent sm:flex-row sm:items-center sm:justify-between">
                      <span>Message ready in your default email app.</span>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyItem(
                              'message',
                              formattedMessage,
                              'Message copied — paste into webmail'
                            )
                          }
                          className="inline-flex shrink-0 items-center gap-1 font-mono font-medium underline underline-offset-2"
                        >
                          {copiedField === 'message' ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              Copy message
                            </>
                          )}
                        </button>
                        <a
                          href={mailtoUrl || `mailto:${PROFILE.email}`}
                          className="inline-flex shrink-0 items-center gap-1 font-mono font-medium underline underline-offset-2"
                        >
                          Retry mailto
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
