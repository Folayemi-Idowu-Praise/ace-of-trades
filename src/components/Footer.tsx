import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="footer" className="border-t border-gold/15 bg-obsidian">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-offwhite">
                ACE OF TRADES
              </span>
              <span className="mt-1.5 text-[10px] uppercase tracking-[0.3em] text-gold">
                Building Maintenance &amp; Cleaning
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-offwhite/55">
              The art of flawless estate preservation. Bespoke maintenance and pristine
              cleaning for elite residential and commercial properties.
            </p>

            <div className="mt-8 flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 text-gold transition-all hover:scale-110 hover:border-gold hover:bg-gold hover:text-obsidian"
                >
                  <s.icon size={18} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-offwhite">Contact</h3>
            <ul className="mt-6 space-y-5">
              <li>
                <a
                  href="tel:+18073565116"
                  className="group flex items-center gap-4 text-offwhite/70 transition-colors hover:text-gold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors group-hover:bg-gold group-hover:text-obsidian">
                    <Phone size={16} strokeWidth={2} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-offwhite/40">
                      Telephone
                    </span>
                    <span className="text-base">+1 (807) 356-5116</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@aceoftrades.com"
                  className="group flex items-center gap-4 text-offwhite/70 transition-colors hover:text-gold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors group-hover:bg-gold group-hover:text-obsidian">
                    <Mail size={16} strokeWidth={2} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-offwhite/40">
                      Email
                    </span>
                    <span className="text-base">hello@aceoftrades.com</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 text-offwhite/70">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold">
                  <MapPin size={16} strokeWidth={2} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-offwhite/40">
                    Service Area
                  </span>
                  <span className="text-base">Greater Ontario &amp; Beyond</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-offwhite">Explore</h3>
            <ul className="mt-6 space-y-3">
              {[
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Consultation', href: '#contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-offwhite/60 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-center text-xs text-offwhite/40 sm:text-left">
            © {new Date().getFullYear()} Ace of Trades. The art of flawless estate preservation.
          </p>
          <button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-offwhite/50 transition-colors hover:text-gold"
          >
            Back to top
            <ArrowUp size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
