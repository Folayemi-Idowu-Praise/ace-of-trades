import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const PROPERTIES = [
  {
    name: 'The Lakeside Pavilion',
    location: 'Private Estate, Muskoka',
    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
    note: 'Heritage lakeside residence — year-round stewardship',
  },
  {
    name: 'Aurelius Tower, Penthouse',
    location: 'Financial District, Toronto',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    note: 'Penthouse suite — post-renovation detailing',
  },
  {
    name: 'The Glasshouse Conservatory',
    location: 'Bridle Path, Toronto',
    image:
      'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
    note: 'Architectural glass estate — seasonal preservation',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Ace of Trades has redefined what we expect from a maintenance partner. Their attention to detail is, without exaggeration, flawless. Our principal residence has never been in better hands.',
    name: 'Marguerite D.',
    role: 'Estate Manager, Private Family Office',
  },
  {
    quote:
      'After a full-floor renovation, their detailing team returned the property to a condition that exceeded the original finish. Discreet, meticulous, and utterly reliable. They are now our exclusive partner.',
    name: 'Julian R.',
    role: 'Director of Facilities, Luxury Residential Tower',
  },
];

export default function Portfolio() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + PROPERTIES.length) % PROPERTIES.length);
  const next = () => setActive((i) => (i + 1) % PROPERTIES.length);

  return (
    <section id="portfolio" className="relative bg-obsidian py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Portfolio &amp; Acclaim
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-offwhite text-balance sm:text-4xl lg:text-5xl">
            Estates entrusted to our <span className="gold-text">care</span>.
          </h2>
        </div>

        <div className="mt-16 lg:mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/5">
            <div className="relative h-72 sm:h-96 lg:h-[480px]">
              {PROPERTIES.map((p, i) => (
                <div
                  key={p.name}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-gold">
                      {p.location}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-offwhite sm:text-3xl lg:text-4xl">
                      {p.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm text-offwhite/70 sm:text-base">
                      {p.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={prev}
              aria-label="Previous property"
              className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-obsidian/60 text-gold backdrop-blur transition-colors hover:bg-gold hover:text-obsidian sm:left-6"
            >
              <ChevronLeft size={20} strokeWidth={2} />
            </button>
            <button
              onClick={next}
              aria-label="Next property"
              className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-obsidian/60 text-gold backdrop-blur transition-colors hover:bg-gold hover:text-obsidian sm:right-6"
            >
              <ChevronRight size={20} strokeWidth={2} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5">
            {PROPERTIES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to property ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-gold' : 'w-2.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-2 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-3xl border border-white/5 bg-charcoal p-8 sm:p-10"
            >
              <Quote size={40} className="text-gold/30" strokeWidth={1.5} />
              <blockquote className="mt-6 font-serif text-lg italic leading-relaxed text-offwhite/90 sm:text-xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-white/5 pt-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full gold-gradient font-serif text-lg font-bold text-obsidian">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-offwhite">{t.name}</p>
                  <p className="text-sm text-offwhite/55">{t.role}</p>
                </div>
                <span className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
