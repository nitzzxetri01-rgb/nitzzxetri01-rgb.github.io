import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Mail, Send, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialService = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    initialService || portfolioData.services[1].title,
  );
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [sendFailed, setSendFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const recipientEmail = portfolioData.personal.email;

  useEffect(() => {
    if (isOpen) {
      if (initialService) setService(initialService);
      setSubmitted(false);
      setError('');
      setSendFailed(false);
      setSubmitting(false);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry — ${service} (${name.trim() || 'Client'})`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${email.trim()}\nService: ${service}\n\nProject Brief:\n${message.trim()}`,
    );
    return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    // Silently succeed for spam bots filling the hidden honeypot field
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project brief.');
      setSendFailed(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setSendFailed(false);
      return;
    }

    setError('');
    setSendFailed(false);
    setSubmitting(true);

    try {
      const response = await fetch(portfolioData.personal.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          service,
          message: message.trim(),
          _subject: `New Portfolio Inquiry: ${service} — ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      if (
        !response.ok ||
        (data && (data.success === 'false' || data.success === false))
      ) {
        throw new Error(
          data?.message || 'Unable to send your message automatically right now.',
        );
      }

      setSubmitted(true);
    } catch (err) {
      const fallbackMsg =
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now.';
      setError(
        `${fallbackMsg} You can send your inquiry directly via your email app below.`,
      );
      setSendFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B090A]/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[rgba(168,28,38,0.45)] bg-[#151112] p-5 shadow-[0_32px_80px_rgba(0,0,0,0.85)] sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact form"
              className="absolute top-3.5 right-3.5 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-[#0B090A]/80 text-[#EAE0D5] transition-colors hover:border-[#C82333] hover:text-[#C82333] sm:top-4 sm:right-4 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#9E1B24] bg-[#9E1B24]/15">
                  <CheckCircle2 className="h-6 w-6 text-[#C82333]" />
                </div>
                <h3 className="mt-5 font-display text-3xl tracking-[0.04em] text-[#EAE0D5] uppercase">
                  INQUIRY SENT
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-[1.65] text-[#9E938E]">
                  Thank you, <span className="text-[#EAE0D5]">{name}</span>. Your
                  inquiry regarding{' '}
                  <span className="text-[#EAE0D5]">{service}</span> has been
                  sent to{' '}
                  <a
                    href={`mailto:${recipientEmail}`}
                    className="text-[#EAE0D5] underline decoration-[#9E1B24] underline-offset-4 hover:text-white"
                  >
                    {recipientEmail}
                  </a>
                  . I&apos;ll reply to{' '}
                  <span className="text-[#EAE0D5]">{email}</span> shortly.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setHoneypot('');
                      onClose();
                    }}
                    className="min-h-[44px] cursor-pointer border border-[#9E1B24] bg-[#9E1B24] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#C82333]"
                  >
                    Return to Portfolio
                  </button>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#9E938E] uppercase transition-colors hover:border-[#C82333] hover:text-[#EAE0D5]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#C82333]" />
                    <span>Open Email App</span>
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="pr-10">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C82333] uppercase">
                    Direct Inquiry
                  </span>
                  <h3
                    id="contact-modal-title"
                    className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase"
                  >
                    START A CONVERSATION
                  </h3>
                  <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" />
                  <p className="mt-3 text-[12px] text-[#9E938E]">
                    Messages are delivered directly to{' '}
                    <a
                      href={`mailto:${recipientEmail}`}
                      className="text-[#EAE0D5] underline decoration-[#9E1B24]/70 underline-offset-4 hover:text-white"
                    >
                      {recipientEmail}
                    </a>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {/* Hidden spam honeypot field */}
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-[10.5px] font-medium tracking-[0.18em] text-[#9E938E] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        disabled={submitting}
                        className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#C82333] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-[10.5px] font-medium tracking-[0.18em] text-[#9E938E] uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        disabled={submitting}
                        className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#C82333] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-2 block text-[10.5px] font-medium tracking-[0.18em] text-[#9E938E] uppercase"
                    >
                      Discipline / Service
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      disabled={submitting}
                      className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] focus:border-[#C82333] focus:outline-none disabled:opacity-60"
                    >
                      {portfolioData.services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[10.5px] font-medium tracking-[0.18em] text-[#9E938E] uppercase"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, and scope..."
                      disabled={submitting}
                      className="w-full resize-none border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#C82333] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  {error && (
                    <div
                      className="space-y-3 border-l-2 border-[#C82333] pl-3 text-[12.5px] text-[#EAE0D5]"
                      role="alert"
                    >
                      <p>{error}</p>
                      {sendFailed && (
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex min-h-[40px] items-center gap-2 border border-[#9E1B24] bg-[#9E1B24]/15 px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#9E1B24]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email App</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.14em] text-[#9E938E] uppercase transition-colors hover:text-[#EAE0D5]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C82333]" />
                      <span>Use Email App</span>
                    </a>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="min-h-[44px] cursor-pointer border border-white/15 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#9E938E] uppercase transition-colors hover:text-[#EAE0D5] disabled:opacity-60"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#9E1B24] bg-[#9E1B24] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#C82333] disabled:cursor-wait disabled:opacity-75"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            <span>Submit Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
