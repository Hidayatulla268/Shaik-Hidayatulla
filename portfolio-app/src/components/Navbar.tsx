import { useEffect, useState } from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'works', label: 'Work', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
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
            ? 'border-b border-white/[0.07] bg-[#090606]/95'
            : 'border-b border-transparent bg-gradient-to-b from-[#090606]/90 to-transparent'
        }`}
      >
        <a href="#hero" className="font-grotesk text-[15px] font-semibold tracking-tight text-[#F4EFEA]">
          Shaik <span className="font-accent text-[20px] font-normal text-[#C2453F]">Hidayatulla</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-[13px] font-medium transition-colors duration-200 ${
                    active ? 'text-[#F4EFEA]' : 'text-[#9F9590] hover:text-[#F4EFEA]'
                  }`}
                >
                  {item.label}
                  {active && <span className="mx-auto mt-0.5 block h-1 w-1 rounded-full bg-[#C2453F]" />}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="resume.html"
            className="hidden items-center gap-1.5 text-[13px] font-medium text-[#F4EFEA]/85 transition-colors hover:text-[#C2453F] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#C2453F]" />
            Resume
          </a>
          <a
            href="https://github.com/Hidayatulla268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#9E2A2B]/60 px-4 py-1.5 text-[12px] font-medium text-[#F4EFEA] transition-colors hover:bg-[#9E2A2B]/25"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center text-[#F4EFEA] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-white/[0.08] bg-[#090606] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-3.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block text-sm font-medium ${
                    activeId === item.id ? 'text-[#C2453F]' : 'text-[#F4EFEA]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="resume.html"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C2453F]"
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
