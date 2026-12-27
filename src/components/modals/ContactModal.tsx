import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Send, X } from 'lucide-react';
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
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialService) setService(initialService);
      setSubmitted(false);
      setError('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B090A]/85 p-4 backdrop-blur-sm sm:p-6"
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
            className="relative w-full max-w-xl border border-[rgba(168,28,38,0.45)] bg-[#151112] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.85)] sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact form"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 bg-[#0B090A]/80 text-[#EAE0D5] transition-colors hover:border-[#B8232E] hover:text-[#B8232E]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#9E1B24] bg-[#9E1B24]/15">
                  <CheckCircle2 className="h-6 w-6 text-[#B8232E]" />
                </div>
                <h3 className="mt-5 font-display text-3xl tracking-[0.04em] text-[#EAE0D5] uppercase">
                  MESSAGE RECEIVED
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-[1.65] text-[#9E938E]">
                  Thank you, <span className="text-[#EAE0D5]">{name}</span>. Your
                  inquiry regarding{' '}
                  <span className="text-[#EAE0D5]">{service}</span> has been
                  logged locally. You can also wire this form directly to
                  Formspree, Resend, or an n8n webhook.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setMessage('');
                    onClose();
                  }}
                  className="mt-7 cursor-pointer border border-[#9E1B24] bg-[#9E1B24] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#B8232E]"
                >
                  Return to Portfolio
                </button>
              </div>
            ) : (
              <>
                <div className="pr-8">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#B8232E] uppercase">
                    Direct Inquiry
                  </span>
                  <h3
                    id="contact-modal-title"
                    className="mt-2 font-display text-[clamp(1.85rem,3vw,2.4rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase"
                  >
                    START A CONVERSATION
                  </h3>
                  <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" />
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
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
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#B8232E] focus:outline-none"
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
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#B8232E] focus:outline-none"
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
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] focus:border-[#B8232E] focus:outline-none"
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
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, and scope..."
                      className="w-full resize-none border border-white/[0.12] bg-[#0B090A] px-3.5 py-2.5 text-[13.5px] text-[#EAE0D5] placeholder-[#6E6561] focus:border-[#B8232E] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      className="border-l-2 border-[#C82333] pl-3 text-[12.5px] text-[#EAE0D5]"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="cursor-pointer border border-white/15 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#9E938E] uppercase transition-colors hover:text-[#EAE0D5]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 border border-[#9E1B24] bg-[#9E1B24] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#B8232E]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Submit Inquiry</span>
                    </button>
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
