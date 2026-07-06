import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const SERVICE_OPTIONS = [
  'Bespoke Building Maintenance',
  'Elite Cleaning & Detailing',
  'Facility & Asset Management',
  'Other',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;

    setError('');
    setStatus('loading');

    const { error: insertError } = await supabase
      .from('consultation_requests')
      .insert({ full_name: fullName, email, service_type: serviceType, message });

    if (insertError) {
      setStatus('error');
      setError(insertError.message || 'Something went wrong. Please try again.');
      return;
    }

    setStatus('success');
    setFullName('');
    setEmail('');
    setServiceType('');
    setMessage('');
  };

  if (status === 'success') {
    return (
      <div className="rounded-3xl border border-gold/30 bg-charcoal p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full gold-gradient text-obsidian">
          <CheckCircle2 size={32} strokeWidth={2} />
        </div>
        <h3 className="mt-6 font-serif text-2xl font-semibold text-offwhite sm:text-3xl">
          Request Received
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-offwhite/70 sm:text-base">
          Thank you. Our concierge team will be in touch shortly to arrange your private
          consultation. We treat every enquiry with the discretion it deserves.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-obsidian"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/5 bg-charcoal p-7 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="text-xs font-medium uppercase tracking-widest text-offwhite/60">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3.5 text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-widest text-offwhite/60">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3.5 text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <label htmlFor="serviceType" className="text-xs font-medium uppercase tracking-widest text-offwhite/60">
          Service Type
        </label>
        <select
          id="serviceType"
          required
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3.5 text-offwhite transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        >
          <option value="" disabled>
            Select a service discipline
          </option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-obsidian">
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-medium uppercase tracking-widest text-offwhite/60">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your property and what you require…"
          className="w-full resize-none rounded-xl border border-white/10 bg-obsidian px-4 py-3.5 text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        />
      </div>

      {status === 'error' && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" strokeWidth={2} />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="gold-gradient mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-widest text-obsidian transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={17} strokeWidth={2.5} className="animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            Request Consultation
            <Send size={16} strokeWidth={2.5} />
          </>
        )}
      </button>
    </form>
  );
}
