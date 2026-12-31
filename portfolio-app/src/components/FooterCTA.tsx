import { useState } from 'react';
import { Check, Copy, Github, Mail, FileText, ArrowUpRight } from 'lucide-react';

const EMAIL = 'hidayatullashaik268@gmail.com';

export function FooterCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#334155] bg-[#0F172A] pb-12 pt-24 md:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 70% at 50% 100%, rgba(212, 175, 55, 0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[#D4AF37]" />
          <span className="font-kicker text-[11px]">Contact</span>
        </div>

        <h2 className="font-editorial text-[clamp(2.5rem,5.8vw,5rem)] font-bold leading-[1.02] text-[#FFFFFF]">
          Let’s build something{' '}
          <span className="font-editorial-italic text-[#D4AF37]">remarkable.</span>
        </h2>

        <p className="mt-5 max-w-[500px] text-[15.5px] leading-[1.65] text-[#CBD5E1]">
          Available for Full-Stack, Applied AI, and Android engineering roles, internships, and thoughtful collaborations.
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-between gap-4 rounded border border-[#334155] bg-[#1E293B] px-5 py-3.5 text-left transition-colors hover:border-[rgba(212,175,55,0.5)]"
          >
            <span className="text-[14px] font-medium text-[#FFFFFF]">{EMAIL}</span>
            <span className="font-kicker inline-flex items-center gap-1.5 text-[10.5px]">
              {copied ? (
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
            className="inline-flex items-center justify-center gap-2 rounded bg-[#D4AF37] px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#B8962E]"
          >
            Send an Email <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#334155] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-editorial flex h-8 w-8 items-center justify-center rounded border border-[#D4AF37]/40 bg-[#1E293B] text-xs font-bold text-[#D4AF37]">
              SH
            </span>
            <div>
              <p className="font-editorial text-[16px] font-semibold text-[#FFFFFF]">
                Shaik Hidayatulla
              </p>
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#CBD5E1]/75">© 2026</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <Github className="h-3.5 w-3.5 text-[#D4AF37]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <FileText className="h-3.5 w-3.5 text-[#D4AF37]" /> Resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D4AF37]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
