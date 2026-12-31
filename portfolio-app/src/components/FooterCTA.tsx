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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#060506] pb-12 pt-24 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(155,44,44,0.20) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-12">
        <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C44841]">
          Available for Full-Stack, AI &amp; Android Roles
        </p>

        <h2 className="font-editorial text-[clamp(3rem,8.4vw,7.4rem)] font-medium leading-[0.9] tracking-[-0.025em] text-[#F5F0E8]">
          Let’s build something
          <br />
          <span className="italic text-[#C44841]">remarkable.</span>
        </h2>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-between gap-4 rounded-full border border-white/15 bg-transparent px-6 py-3.5 text-left transition-colors duration-300 hover:border-[#C44841]"
          >
            <span className="font-mono text-sm text-[#F5F0E8]">{EMAIL}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C44841]">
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
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9B2C2C] px-7 py-3.5 font-editorial text-lg italic text-[#F5F0E8] transition-colors duration-300 hover:bg-[#B23A3A]"
          >
            Start a Conversation <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-editorial text-lg italic text-[#F5F0E8]">
            Shaik Hidayatulla <span className="text-[#6C6560]">— © 2026</span>
          </p>

          <div className="flex flex-wrap items-center gap-7 font-editorial text-base italic text-[#9E968F]">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F0E8]"
            >
              <Github className="h-3.5 w-3.5 text-[#C44841]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F0E8]"
            >
              <FileText className="h-3.5 w-3.5 text-[#C44841]" /> Resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F0E8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C44841]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
