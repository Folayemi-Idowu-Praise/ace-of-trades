import { ShieldCheck, EyeOff, Gem, Phone } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'White-Glove Perfection',
    body: 'Every surface, mechanism, and detail attended to with uncompromising precision—leaving your estate in immaculate, move-in ready condition.',
  },
  {
    icon: EyeOff,
    title: 'Absolute Discretion',
    body: 'Our specialists operate with the confidentiality expected by discerning clientele. Your privacy is the cornerstone of our practice.',
  },
  {
    icon: Gem,
    title: 'Master-Level Craftsmanship',
    body: 'Veteran tradespeople—each a master of their discipline—deliver engineering, structural, and finishing work of heirloom quality.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-obsidian py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-10 bg-gold" />
              The Standard
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-offwhite text-balance sm:text-4xl lg:text-5xl">
              A standard measured in <span className="gold-text">perfection</span>, not promises.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-offwhite/70 lg:text-lg">
              Ace of Trades exists for properties that demand more than a service—they demand a
              standard. We partner with a select portfolio of distinguished residences and
              commercial estates, providing discreet, comprehensive stewardship that preserves
              and elevates the value of every asset in our care.
            </p>
            <p className="mt-6 text-base leading-relaxed text-offwhite/70 lg:text-lg">
              Our master tradespeople approach each property as a curator approaches a collection:
              with reverence, exactitude, and an unwavering commitment to white-glove execution.
              From structural integrity to the final polish on a marble threshold, nothing is
              delegated to chance.
            </p>

            <a
              href="tel:+18073565116"
              className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-gold/25 bg-charcoal/60 p-5 transition-colors hover:border-gold/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full gold-gradient text-obsidian">
                <Phone size={20} strokeWidth={2.5} />
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-offwhite/50">
                  Direct Touchpoint
                </span>
                <span className="font-serif text-xl text-gold sm:text-2xl">
                  +1 (807) 356-5116
                </span>
              </span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-1">
              {PILLARS.map((p, i) => (
                <div
                  key={p.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/5 bg-charcoal p-8 transition-all duration-500 hover:border-gold/40 sm:p-10"
                >
                  <span className="absolute right-0 top-0 font-serif text-7xl font-bold text-white/[0.03] transition-colors group-hover:text-gold/10">
                    0{i + 1}
                  </span>
                  <div className="flex items-start gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-obsidian text-gold transition-colors group-hover:bg-gold group-hover:text-obsidian">
                      <p.icon size={24} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-offwhite sm:text-2xl">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-offwhite/65 sm:text-base">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
