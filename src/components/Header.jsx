import { useState } from 'react';
import logo from '../assets/logo.png';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Why Us', href: '#why-us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink border-b border-ink-line">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        <a href="#top" className="flex items-center shrink-0">
          <img src={logo} alt="Copperstate Machine & Industrial Service" className="h-9 md:h-10 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] tracking-[0.12em] uppercase text-graphite hover:text-cream transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2.5 bg-copper-grad text-ink text-[13px] font-bold tracking-[0.08em] uppercase hover:brightness-110 transition"
          >
            Contact
          </a>
        </div>

        <button
          className="md:hidden text-cream p-2 -mr-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-line bg-ink px-5 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[13px] tracking-[0.12em] uppercase text-graphite hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center px-5 py-3 bg-copper-grad text-ink text-[13px] font-bold tracking-[0.08em] uppercase"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
