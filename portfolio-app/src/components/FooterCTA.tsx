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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#08080A] pb-12 pt-24 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px]"
        style={{
          background:
            'radial-gradient(ellipse 58% 72% at 50% 100%, rgba(163,44,44,0.18) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-12">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C94942]">
          Available for Full-Stack, AI &amp; Android Roles
        </p>

        <h2 className="font-grotesk text-[clamp(2.8rem,7vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F4F1EC]">
          Let’s build something
          <br />
          <span className="font-accent text-[clamp(3.3rem,8vw,7.1rem)] font-normal text-[#C94942]">
            remarkable.
          </span>
        </h2>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-between gap-4 rounded-lg border border-white/[0.14] bg-[#0F0E10] px-5 py-3.5 text-left transition-colors hover:border-[#C94942]"
          >
            <span className="font-mono text-sm text-[#F4F1EC]">{EMAIL}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C94942]">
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
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#A32C2C] px-6 py-3.5 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors hover:bg-[#B83939]"
          >
            Start a Conversation <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-grotesk text-sm font-medium text-[#F4F1EC]">
            Shaik <span className="font-accent text-lg font-normal text-[#C94942]">Hidayatulla</span>{' '}
            <span className="text-[#68625E]">· © 2026</span>
          </p>

          <div className="flex flex-wrap items-center gap-6 font-grotesk text-xs font-medium uppercase tracking-[0.1em] text-[#9D9690]">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F1EC]"
            >
              <Github className="h-3.5 w-3.5 text-[#C94942]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F1EC]"
            >
              <FileText className="h-3.5 w-3.5 text-[#C94942]" /> Resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F1EC]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C94942]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
