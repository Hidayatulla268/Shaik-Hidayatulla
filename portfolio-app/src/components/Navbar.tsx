import { useEffect, useState } from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'works', label: 'Projects', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Capabilities', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.15, 0.4] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`flex w-full items-center justify-between px-6 py-4 transition-colors duration-300 md:px-14 ${
          scrolled
            ? 'border-b border-[#334155] bg-[#1E293B]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-[#0F172A]/75 backdrop-blur-sm'
        }`}
      >
        <a href="#hero" className="flex items-center gap-3">
          <span className="font-editorial flex h-8 w-8 items-center justify-center rounded border border-[#D4AF37]/40 bg-[#1E293B] text-xs font-bold text-[#D4AF37]">
            SH
          </span>
          <span className="font-editorial text-[17px] font-semibold text-[#FFFFFF]">
            Shaik <span className="font-editorial-italic text-[#D4AF37]">Hidayatulla</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative py-1 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                    active ? 'text-[#D4AF37]' : 'text-[#CBD5E1] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#D4AF37]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="resume.html"
            className="hidden items-center gap-1.5 rounded border border-[#334155] bg-[#1E293B] px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#D4AF37]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-[#D4AF37] px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#B8962E]"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#334155] bg-[#1E293B] text-[#FFFFFF] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-[#334155] bg-[#1E293B] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block text-[12px] font-medium uppercase tracking-[0.12em] ${
                    activeId === item.id ? 'text-[#D4AF37]' : 'text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="resume.html"
                className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#D4AF37]"
              >
                <FileText className="h-3.5 w-3.5" /> Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
