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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090606] pb-12 pt-24 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 70% at 50% 100%, rgba(158,42,43,0.18) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-14">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2453F]">
          Get in Touch
        </p>

        <h2 className="font-grotesk text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#F4EFEA]">
          Let’s build something
          <br />
          <span className="font-accent text-[clamp(3.1rem,7.4vw,6.4rem)] font-normal text-[#C2453F]">
            meaningful.
          </span>
        </h2>

        <p className="mt-5 max-w-[480px] text-sm leading-relaxed text-[#9F9590]">
          Open to Full-Stack, Applied AI, and Android engineering roles, internships, and thoughtful collaborations.
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-between gap-4 rounded-full border border-white/15 bg-transparent px-6 py-3.5 text-left transition-colors hover:border-[#C2453F]"
          >
            <span className="font-mono text-sm text-[#F4EFEA]">{EMAIL}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C2453F]">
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
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2A2B] px-7 py-3.5 text-sm font-medium text-[#F4EFEA] transition-colors hover:bg-[#B43435]"
          >
            Send an Email <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-grotesk text-sm font-medium text-[#F4EFEA]">
            Shaik <span className="font-accent text-lg font-normal text-[#C2453F]">Hidayatulla</span>{' '}
            <span className="text-[#6C635E]">· © 2026</span>
          </p>

          <div className="flex flex-wrap items-center gap-7 text-xs font-medium uppercase tracking-[0.12em] text-[#9F9590]">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4EFEA]"
            >
              <Github className="h-3.5 w-3.5 text-[#C2453F]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4EFEA]"
            >
              <FileText className="h-3.5 w-3.5 text-[#C2453F]" /> Resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4EFEA]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C2453F]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
