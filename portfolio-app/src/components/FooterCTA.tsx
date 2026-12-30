import { useState } from 'react';
import { motion } from 'framer-motion';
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
      className="relative overflow-hidden border-t border-[#9B2C2C]/25 bg-[#070709] pb-12 pt-24 lg:pt-32"
    >
      {/* Ambient bottom brick-red cinema glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 50% 100%, rgba(155,44,44,0.22) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B23A3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B23A3A] shadow-[0_0_10px_#B23A3A]" />
            Available for Full-Stack, AI &amp; Android Roles
          </span>

          {/* Oversized Typographic Footer CTA */}
          <h2 className="font-display text-[clamp(2.8rem,7.8vw,6.8rem)] font-extrabold leading-[0.94] tracking-[-0.048em] text-[#F5F3F0]">
            Let’s build something{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(120deg, #F5F3F0 0%, #D1524C 48%, #9B2C2C 100%)',
              }}
            >
              remarkable.
            </span>
          </h2>

          {/* One-Click Email Copy + Primary Social Actions */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleCopy}
              className="group inline-flex items-center justify-between gap-4 rounded-xl border border-[#9B2C2C]/55 bg-[#111115] px-6 py-4 text-left transition-all hover:border-[#B23A3A] hover:bg-[#9B2C2C]/16 hover:shadow-[0_0_32px_rgba(155,44,44,0.28)]"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B23A3A]" />
                <span className="font-mono text-sm text-[#F5F3F0] sm:text-base">{EMAIL}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3F0]">
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#D1524C]" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </span>
            </button>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9B2C2C] px-7 py-4 text-sm font-semibold text-[#F5F3F0] shadow-[0_10px_30px_rgba(155,44,44,0.38)] transition-all hover:bg-[#B23A3A]"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Bottom Meta Row */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#9B2C2C] font-display text-xs font-extrabold text-[#F5F3F0]">
              SH
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#F5F3F0]">Shaik Hidayatulla</p>
              <p className="font-mono text-[10px] text-[#6E6A66]">© 2026 · Andhra Pradesh, India</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A39E99]">
            <a
              href="https://github.com/Hidayatulla268"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F3F0]"
            >
              <Github className="h-3.5 w-3.5 text-[#B23A3A]" /> GitHub
            </a>
            <a
              href="resume.html"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F3F0]"
            >
              <FileText className="h-3.5 w-3.5 text-[#B23A3A]" /> Resume PDF
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F3F0]"
            >
              <Mail className="h-3.5 w-3.5 text-[#B23A3A]" /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
