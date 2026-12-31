import { useState } from 'react';
import { Check, Copy, Github, Mail, Phone, FileText, ArrowUpRight } from 'lucide-react';

const EMAIL = 'hidayatullashaik268@gmail.com';
const PHONE_DISPLAY = '+91 81216 54552';
const PHONE_HREF = 'tel:+918121654552';

export function FooterCTA() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('+918121654552');
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2600);
    } catch {
      window.location.href = PHONE_HREF;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#334155] bg-[#0F172A] py-28 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 70% at 50% 100%, rgba(212, 175, 55, 0.045) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="max-w-[820px]">
          <p className="font-kicker mb-4 text-[12px]">Contact</p>

          <h2 className="font-editorial text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.04] text-[#FFFFFF]">
            Let’s Build Something{' '}
            <span className="font-editorial-italic text-[#D4AF37]">Enduring.</span>
          </h2>

          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.65] text-[#CBD5E1]">
            Open to Full-Stack, Applied AI, and Android engineering roles, internships, and select technical collaborations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-between gap-4 rounded border border-[#334155] bg-[#1E293B] px-5 py-3.5 text-left transition-colors hover:border-[rgba(212,175,55,0.45)]"
            >
              <span className="text-[14px] font-medium text-[#FFFFFF]">{EMAIL}</span>
              <span className="font-kicker inline-flex items-center gap-1.5 text-[11px]">
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-between gap-4 rounded border border-[#334155] bg-[#1E293B] px-5 py-3.5 text-left transition-colors hover:border-[rgba(212,175,55,0.45)]"
            >
              <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FFFFFF]">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                {PHONE_DISPLAY}
              </span>
              <span className="font-kicker inline-flex items-center gap-1.5 text-[11px]">
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </span>
            </button>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#D4AF37] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#B8962E]"
            >
              Send Email <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#334155] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-editorial flex h-8 w-8 items-center justify-center rounded border border-[#D4AF37]/40 bg-[#1E293B] text-xs font-bold text-[#D4AF37]">
              SH
            </span>
            <p className="font-editorial text-[16px] font-semibold text-[#FFFFFF]">
              Shaik Hidayatulla <span className="font-sans text-[12px] font-normal text-[#CBD5E1]">· © 2026</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <Github className="h-4 w-4 text-[#D4AF37]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <FileText className="h-4 w-4 text-[#D4AF37]" /> Resume
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" /> Call
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <Mail className="h-4 w-4 text-[#D4AF37]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
