import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'works', label: 'Work', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);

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
        className="flex w-full items-center justify-between border-b border-[#334155] px-6 py-4 md:px-14"
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        {/* Clean Monogram / Name Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <span className="font-editorial flex h-9 w-9 items-center justify-center rounded border border-[#D4AF37]/45 bg-[#1E293B] text-xs font-bold text-[#D4AF37]">
            SH
          </span>
          <span className="font-editorial text-[18px] font-semibold text-[#FFFFFF]">
            Shaik <span className="font-editorial-italic text-[#D4AF37]">Hidayatulla</span>
          </span>
        </a>

        {/* Exactly 4 Links on Desktop */}
        <ul className="hidden items-center gap-9 md:flex">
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

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#334155] bg-[#1E293B] text-[#FFFFFF] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <div
          className="border-b border-[#334155] px-6 py-5 md:hidden"
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            backdropFilter: 'blur(12px)',
          }}
        >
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
          </ul>
        </div>
      )}
    </header>
  );
}
