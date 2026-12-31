import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Hero', href: '#hero' },
  { id: 'works', label: 'Selected Works', href: '#works' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target?.id) setActiveId(hit.target.id);
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`mx-auto flex w-full items-center justify-between px-6 py-4 transition-all duration-300 md:px-10 ${
          scrolled
            ? 'border-b border-[#9B2C2C]/25 bg-[#070709]/88 backdrop-blur-xl'
            : 'border-b border-white/[0.04] bg-[#070709]/35 backdrop-blur-md'
        }`}
      >
        <a href="#hero" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#F5F3F0]/15 bg-[#9B2C2C] font-display text-xs font-extrabold tracking-wider text-[#F5F3F0] shadow-[0_0_24px_rgba(155,44,44,0.38)] transition-transform duration-300 group-hover:scale-105">
            SH
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#F5F3F0]">
            Shaik<span className="text-[#B23A3A]">.dev</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href} className="relative py-1">
                <a
                  href={item.href}
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'text-[#F5F3F0]' : 'text-[#A39E99] hover:text-[#F5F3F0]'
                  }`}
                >
                  {item.label}
                </a>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#B23A3A]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href="resume.html"
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F3F0] transition-all hover:border-[#9B2C2C]/60 hover:bg-[#9B2C2C]/12 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#B23A3A]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#9B2C2C]/55 bg-[#9B2C2C]/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F3F0] transition-all hover:bg-[#9B2C2C] hover:shadow-[0_0_24px_rgba(155,44,44,0.45)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-[#F5F3F0] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-b border-[#9B2C2C]/30 bg-[#070709]/98 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block font-mono text-xs uppercase tracking-[0.14em] ${
                      activeId === item.id ? 'text-[#B23A3A]' : 'text-[#F5F3F0]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="resume.html"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#B23A3A]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Executive Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
