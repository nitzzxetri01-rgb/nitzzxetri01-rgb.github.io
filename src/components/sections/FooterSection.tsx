import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { portfolioData } from '../../data/portfolioData';
import { LinkedInGlyph } from '../common/LinkedInGlyph';
import { SignatureSvg } from '../common/SignatureSvg';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenContact,
}) => {
  const { personal } = portfolioData;

  return (
    <footer id="contact" className="relative">
      {/* Responsive 3-column architectural footer:
          Mobile: single centered stack
          Tablet (md): 2-col top row (Contact + QR) + full-width motto below
          Desktop (lg): 3 balanced columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* LEFT COLUMN: LET'S COLLABORATE */}
        <div className="flex flex-col items-center border-b border-white/[0.08] px-4 py-14 text-center sm:px-8 sm:py-16 md:items-start md:border-r md:text-left lg:border-b-0 lg:px-10 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex w-full max-w-sm flex-col items-center md:items-start"
          >
            <h2 className="font-display text-[clamp(2rem,2.6vw,2.45rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              LET&apos;S COLLABORATE
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />

            <p className="mt-5 text-[13.5px] leading-[1.65] text-[#9E938E]">
              {personal.footerCta}
            </p>

            <ul className="mt-6 w-full space-y-3">
              <li>
                <a
                  href={personal.emailHref}
                  className="group flex min-h-[44px] items-center justify-center gap-3 text-[13px] text-[#EAE0D5]/90 transition-colors hover:text-white md:min-h-0 md:justify-start"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.08] bg-[#151112] transition-colors group-hover:border-[#C82333]">
                    <Mail className="h-4 w-4 text-[#C82333]" strokeWidth={1.5} />
                  </span>
                  <span className="truncate">{personal.email}</span>
                </a>
              </li>

              <li>
                <div className="flex min-h-[44px] items-center justify-center gap-3 text-[13px] text-[#EAE0D5]/90 md:min-h-0 md:justify-start">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.08] bg-[#151112]">
                    <MapPin className="h-4 w-4 text-[#C82333]" strokeWidth={1.5} />
                  </span>
                  <span>{personal.location}</span>
                </div>
              </li>

              <li>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Nitesh Chettri's LinkedIn profile and CV"
                  className="group flex min-h-[44px] items-center justify-center gap-3 text-[13px] text-[#EAE0D5]/90 transition-colors hover:text-white md:min-h-0 md:justify-start"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.08] bg-[#151112] transition-colors group-hover:border-[#C82333]">
                    <LinkedInGlyph className="h-4 w-4 text-[#C82333]" strokeWidth={1.5} />
                  </span>
                  <span className="flex flex-col items-start text-left leading-tight">
                    <span className="inline-flex items-center gap-1 underline decoration-[#9E1B24]/65 underline-offset-4 transition-colors group-hover:decoration-[#C82333]">
                      <span>{personal.linkedinDisplay}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C82333] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="mt-1 text-[11px] text-[#9E938E]">
                      View profile &amp; CV
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenContact}
              className="group mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 border border-[#9E1B24] bg-[#9E1B24] px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#EAE0D5] uppercase transition-colors hover:bg-[#C82333]"
            >
              <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span>Send an Inquiry</span>
            </button>
          </motion.div>
        </div>

        {/* CENTER COLUMN: SCAN TO CONNECT */}
        <div className="flex flex-col items-center justify-between border-b border-white/[0.08] px-4 py-14 text-center sm:px-8 sm:py-16 md:items-start md:text-left lg:border-r lg:border-b-0 lg:px-10 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex w-full flex-col items-center md:items-start"
          >
            <h2 className="font-display text-[clamp(2rem,2.6vw,2.45rem)] leading-none tracking-[0.04em] text-[#EAE0D5] uppercase">
              SCAN TO CONNECT
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-[#9E1B24]" aria-hidden="true" />

            <div className="mt-8 grid w-full max-w-[340px] grid-cols-2 gap-5 md:max-w-none">
              {/* LinkedIn QR Tile */}
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center"
              >
                <div className="flex aspect-square w-full max-w-[152px] items-center justify-center rounded-[2px] border border-[#EAE0D5]/80 bg-[#EAE0D5] p-3 shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                  <QRCodeSVG
                    value={personal.linkedinUrl}
                    size={128}
                    bgColor="#EAE0D5"
                    fgColor="#0B090A"
                    level="M"
                    className="h-full w-full"
                  />
                </div>
                <span className="mt-3.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors group-hover:text-[#C82333]">
                  <span className="hidden sm:inline">LINKEDIN</span>
                  <span className="sm:hidden">Tap or Scan — LinkedIn</span>
                </span>
                <span className="mt-0.5 text-[10px] tracking-[0.06em] text-[#9E938E]">
                  View CV &amp; connect
                </span>
              </a>

              {/* Direct Inquiry QR Tile */}
              <button
                type="button"
                onClick={onOpenContact}
                className="group flex cursor-pointer flex-col items-center text-center"
              >
                <div className="flex aspect-square w-full max-w-[152px] items-center justify-center rounded-[2px] border border-[#EAE0D5]/80 bg-[#EAE0D5] p-3 shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                  <QRCodeSVG
                    value={personal.directInquiryUrl}
                    size={128}
                    bgColor="#EAE0D5"
                    fgColor="#0B090A"
                    level="M"
                    className="h-full w-full"
                  />
                </div>
                <span className="mt-3.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#EAE0D5] uppercase transition-colors group-hover:text-[#C82333]">
                  DIRECT INQUIRY
                </span>
                <span className="mt-0.5 text-[10px] tracking-[0.06em] text-[#9E938E]">
                  Start a message
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: CRIMSON SPOTLIGHT + EXACT ITALIC SERIF MOTTO + SIGNATURE */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-8 md:col-span-2 lg:col-span-1 lg:px-10">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full spotlight-crimson blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="relative z-10 flex max-w-sm flex-col items-center"
          >
            <span
              className="mb-4 h-1.5 w-1.5 rotate-45 bg-[#C82333]"
              aria-hidden="true"
            />
            <p className="font-serif text-[clamp(1.4rem,2.1vw,1.9rem)] leading-[1.32] italic tracking-[0.02em] text-[#EAE0D5]">
              {personal.footerMotto}
            </p>
            <div className="mt-7">
              <SignatureSvg className="h-11 w-auto" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-white/[0.08] px-4 py-4 text-center text-[10px] tracking-[0.2em] text-[#6E6561] uppercase sm:flex-row sm:px-8 lg:px-12">
        <span>
          © {new Date().getFullYear()} {personal.fullName}
        </span>
        <span>{personal.location}</span>
      </div>
    </footer>
  );
};
