import { useEffect, useState } from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Intro', href: '#hero' },
  { id: 'works', label: 'Works', href: '#works' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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
        className={`flex w-full items-center justify-between px-6 py-4 transition-colors duration-300 md:px-12 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#060506]/95'
            : 'border-b border-transparent bg-gradient-to-b from-[#060506]/90 to-transparent'
        }`}
      >
        <a href="#hero" className="font-editorial text-2xl font-medium italic tracking-tight text-[#F5F0E8]">
          Shaik <span className="text-[#C44841]">Hidayatulla</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`font-editorial text-[17px] italic tracking-wide transition-colors duration-300 ${
                    active
                      ? 'text-[#F5F0E8] underline decoration-[#C44841] underline-offset-[6px]'
                      : 'text-[#9E968F] hover:text-[#F5F0E8]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="resume.html"
            className="hidden items-center gap-1.5 border-b border-white/20 pb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F0E8]/85 transition-colors hover:border-[#C44841] hover:text-[#F5F0E8] sm:inline-flex"
          >
            <FileText className="h-3 w-3 text-[#C44841]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#9B2C2C]/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F0E8] transition-colors duration-300 hover:bg-[#9B2C2C]/25"
          >
            <Github className="h-3 w-3" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center text-[#F5F0E8] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-white/[0.08] bg-[#060506] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block font-editorial text-xl italic ${
                    activeId === item.id ? 'text-[#C44841]' : 'text-[#F5F0E8]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="resume.html"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C44841]"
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
