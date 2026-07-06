import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-gold/15 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <button
          onClick={() => go('#hero')}
          className="flex flex-col leading-none transition-opacity hover:opacity-80"
          aria-label="Ace of Trades home"
        >
          <span className="font-serif text-base font-bold tracking-[0.2em] text-offwhite sm:text-lg">
            ACE OF TRADES
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-gold sm:text-[10px]">
            Building Maintenance &amp; Cleaning
          </span>
        </button>

        <div className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="group relative text-sm font-medium uppercase tracking-widest text-offwhite/80 transition-colors hover:text-gold"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => go('#contact')}
            className="gold-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-widest text-obsidian transition-transform hover:scale-105"
          >
            <Phone size={15} strokeWidth={2.5} />
            Consult
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
        </button>
      </nav>

      <div
        className={`fixed inset-x-0 top-[var(--nav-h,72px)] z-40 overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ top: 0 }}
      >
        <div className="glass flex flex-col gap-1 border-b border-gold/15 px-6 pb-8 pt-24">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="border-b border-white/5 py-4 text-left font-serif text-2xl text-offwhite transition-colors hover:text-gold"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => go('#contact')}
            className="gold-gradient mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold uppercase tracking-widest text-obsidian"
          >
            <Phone size={16} strokeWidth={2.5} />
            Schedule a Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
