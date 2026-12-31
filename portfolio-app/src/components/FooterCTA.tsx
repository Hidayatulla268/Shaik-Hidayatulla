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
      className="relative overflow-hidden border-t border-[#242429] bg-[#0B0B0D] pb-12 pt-24 md:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 70% at 50% 100%, rgba(184, 41, 47, 0.12) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-12">
        <p className="font-code mb-4 text-[12px] text-[#B8292F]">// Contact</p>

        <h2 className="font-heading text-[clamp(2.5rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F5F5F7]">
          Let’s build something
          <br />
          <span className="text-[#B8292F]">remarkable.</span>
        </h2>

        <p className="font-body mt-5 max-w-[500px] text-[15.5px] leading-[1.6] text-[#8E8E93]">
          Available for Full-Stack, Applied AI, and Android engineering roles, internships, and technical collaborations.
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-between gap-4 rounded border border-[#242429] bg-[#141418] px-5 py-3.5 text-left transition-colors hover:border-[#B8292F]"
          >
            <span className="font-code text-[12.5px] text-[#F5F5F7] normal-case tracking-normal">
              {EMAIL}
            </span>
            <span className="font-code inline-flex items-center gap-1.5 text-[12px] text-[#B8292F]">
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
            className="font-heading inline-flex items-center justify-center gap-2 rounded bg-[#B8292F] px-6 py-3.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:bg-[#961E23]"
          >
            Send an Email <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#242429] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-heading flex h-8 w-8 items-center justify-center rounded bg-[#B8292F] text-xs font-bold text-[#F5F5F7]">
              SH
            </span>
            <div>
              <p className="font-heading text-sm font-semibold text-[#F5F5F7]">
                Shaik Hidayatulla
              </p>
              <p className="font-code text-[12px] text-[#8E8E93]">© 2026</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="font-code inline-flex items-center gap-1.5 text-[12px] text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
            >
              <Github className="h-3.5 w-3.5 text-[#B8292F]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="font-code inline-flex items-center gap-1.5 text-[12px] text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
            >
              <FileText className="h-3.5 w-3.5 text-[#B8292F]" /> Resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="font-code inline-flex items-center gap-1.5 text-[12px] text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
            >
              <Mail className="h-3.5 w-3.5 text-[#B8292F]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
