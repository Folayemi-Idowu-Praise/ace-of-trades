import { ArrowRight, Calendar } from 'lucide-react';

export default function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/40 to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Elite Estate Preservation
          </p>
          <h1 className="font-serif text-4xl font-bold leading-[1.08] text-offwhite text-balance sm:text-5xl lg:text-7xl">
            The Art of <span className="gold-text">Flawless</span> Estate Preservation.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-offwhite/80 sm:text-lg lg:text-xl">
            Bespoke building maintenance and pristine cleaning services tailored for elite
            residential and commercial properties.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              onClick={() => go('#services')}
              className="gold-gradient group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-widest text-obsidian transition-transform hover:scale-[1.03]"
            >
              Explore Our Services
              <ArrowRight size={17} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => go('#contact')}
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-gold/60 bg-transparent px-8 py-4 text-sm font-semibold uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              <Calendar size={17} strokeWidth={2.5} />
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-center pb-6">
        <div className="flex flex-col items-center gap-2 text-gold/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-12 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
        </div>
      </div>
    </section>
  );
}
