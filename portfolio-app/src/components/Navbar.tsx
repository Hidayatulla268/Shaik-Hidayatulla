import { useEffect, useState } from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Intro', href: '#hero' },
  { id: 'works', label: 'Projects', href: '#works' },
  { id: 'skills', label: 'Capabilities', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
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
            ? 'border-b border-white/[0.08] bg-[#08080A]/95'
            : 'border-b border-transparent bg-[#08080A]/40'
        }`}
      >
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#A32C2C] font-grotesk text-xs font-bold tracking-wider text-[#F4F1EC]">
            SH
          </span>
          <span className="font-grotesk text-sm font-semibold tracking-tight text-[#F4F1EC]">
            Shaik <span className="font-accent text-[19px] font-normal text-[#C94942]">Hidayatulla</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`font-grotesk text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    active
                      ? 'text-[#F4F1EC] underline decoration-[#C94942] decoration-2 underline-offset-[7px]'
                      : 'text-[#9D9690] hover:text-[#F4F1EC]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href="resume.html"
            className="hidden items-center gap-1.5 rounded-md border border-white/[0.12] px-3.5 py-1.5 font-grotesk text-xs font-medium text-[#F4F1EC] transition-colors hover:border-[#C94942]/60 hover:bg-white/[0.04] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#C94942]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#A32C2C] px-3.5 py-1.5 font-grotesk text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#B83939]"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.12] text-[#F4F1EC] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-white/[0.08] bg-[#08080A] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-3.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block font-grotesk text-base font-medium ${
                    activeId === item.id ? 'text-[#C94942]' : 'text-[#F4F1EC]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="resume.html"
                className="inline-flex items-center gap-2 font-grotesk text-sm font-medium text-[#C94942]"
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
