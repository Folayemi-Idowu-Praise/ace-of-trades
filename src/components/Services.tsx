import { Wrench, Sparkles, Building2, ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    icon: Wrench,
    title: 'Bespoke Building Maintenance',
    body: 'Engineering, structural care, and preventative maintenance for high-value properties—executed by master tradespeople who treat every system as critical infrastructure.',
    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900',
    features: ['Structural Engineering', 'Preventative Care', 'Systems Oversight'],
  },
  {
    icon: Sparkles,
    title: 'Elite Cleaning & Detailing',
    body: 'Comprehensive architectural cleaning, post-construction detailing, and white-glove maid services that restore every surface to showroom brilliance.',
    image:
      'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=900',
    features: ['Architectural Cleaning', 'Post-Construction', 'White-Glove Maid'],
  },
  {
    icon: Building2,
    title: 'Facility & Asset Management',
    body: 'Dedicated oversight ensuring your property remains in immaculate, showroom condition—coordinating every trade, vendor, and detail with singular accountability.',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=900',
    features: ['Dedicated Oversight', 'Vendor Coordination', 'Showroom Condition'],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal/40 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Our Disciplines
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-offwhite text-balance sm:text-4xl lg:text-5xl">
            Services worthy of the <span className="gold-text">estate</span>.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-offwhite/65 lg:text-lg">
            Three integrated disciplines, one uncompromising standard. Each delivered by
            specialists who answer to a single expectation: perfection.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-charcoal transition-all duration-500 hover:border-gold/40 hover:-translate-y-1"
            >
              <div className="relative h-60 overflow-hidden sm:h-56">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl gold-gradient text-obsidian shadow-lg">
                  <s.icon size={22} strokeWidth={2} />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-offwhite">{s.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-offwhite/65 sm:text-base">
                  {s.body}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-gold/20 bg-gold/5 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-gold/90"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-offwhite/80 transition-colors hover:text-gold"
                >
                  Enquire
                  <ArrowUpRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
