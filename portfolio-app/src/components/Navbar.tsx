import { useEffect, useState } from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'works', label: 'Projects', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Stack', href: '#skills' },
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
        className={`flex w-full items-center justify-between px-6 py-4 transition-colors duration-200 md:px-12 ${
          scrolled
            ? 'border-b border-[#242429] bg-[#141418]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-[#0B0B0D]/70 backdrop-blur-sm'
        }`}
      >
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-3">
          <span className="font-heading flex h-8 w-8 items-center justify-center rounded border border-[#242429] bg-[#B8292F] text-xs font-bold tracking-wide text-[#F5F5F7]">
            SH
          </span>
          <span className="font-heading text-[15px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
            Shaik<span className="text-[#B8292F]">.dev</span>
          </span>
        </a>

        {/* Nav Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`font-code relative py-1 text-[12px] transition-colors ${
                    active ? 'text-[#F5F5F7]' : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#B8292F]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="resume.html"
            className="font-code hidden items-center gap-1.5 rounded border border-[#242429] bg-[#141418] px-3.5 py-2 text-[12px] text-[#F5F5F7] transition-colors hover:border-[#B8292F] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#B8292F]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="font-code inline-flex items-center gap-1.5 rounded bg-[#B8292F] px-3.5 py-2 text-[12px] text-[#F5F5F7] transition-colors hover:bg-[#961E23]"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#242429] bg-[#141418] text-[#F5F5F7] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-[#242429] bg-[#141418] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`font-code block text-[12px] ${
                    activeId === item.id ? 'text-[#B8292F]' : 'text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="resume.html"
                className="font-code inline-flex items-center gap-2 text-[12px] text-[#B8292F]"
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
