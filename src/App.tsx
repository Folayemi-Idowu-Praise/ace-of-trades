import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <section id="contact" className="relative bg-charcoal/40 py-24 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
            <div className="text-center">
              <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
                <span className="h-px w-10 bg-gold" />
                Private Consultation
                <span className="h-px w-10 bg-gold" />
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-offwhite text-balance sm:text-4xl lg:text-5xl">
                Begin the <span className="gold-text">conversation</span>.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-offwhite/65 lg:text-lg">
                Share a few details and our concierge team will arrange a discreet consultation
                at your convenience.
              </p>
            </div>

            <div className="mt-12 lg:mt-16">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
