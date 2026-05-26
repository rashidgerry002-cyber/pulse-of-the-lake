'use client';
import { useState } from 'react';
import { useScrollReveal } from '../ui/useScrollReveal';
import {
  Calendar,
  Users,
  Music,
  Camera,
  Mic,
  Lightbulb,
  Utensils,
  Shield,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import toast from 'react-hot-toast';

const eventTypes = ['Wedding', 'Corporate Event', 'Birthday', 'Graduation', 'Concert', 'Private Party', 'Festival Night', 'Outdoor Experience'];
const genres = ['EDM', 'House', 'Rhumba', 'Afrobeats', 'Amapiano', 'RnB', 'Soul', 'HipHop', 'Ohangla', 'Reggae'];
const addOns = [
  { id: 'photography', label: 'Photography', icon: Camera, price: 15000 },
  { id: 'dj', label: 'DJ', icon: Music, price: 20000 },
  { id: 'mc', label: 'MC Host', icon: Mic, price: 10000 },
  { id: 'lighting', label: 'Premium Lighting', icon: Lightbulb, price: 25000 },
  { id: 'catering', label: 'Catering', icon: Utensils, price: 50000 },
  { id: 'security', label: 'Security', icon: Shield, price: 12000 },
];

const steps = ['Event Details', 'Entertainment', 'Add-ons', 'Contact'];

interface FormData {
  eventType: string;
  date: string;
  location: string;
  guestCount: string;
  budget: string;
  genres: string[];
  addOns: string[];
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initial: FormData = {
  eventType: '', date: '', location: '', guestCount: '', budget: '',
  genres: [], addOns: [], name: '', email: '', phone: '', message: '',
};

export default function BookingSection() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initial);
  const [submitted, setSubmitted] = useState(false);
  const titleRef = useScrollReveal();

  const estimatedPrice = () => {
    let base = 0;
    if (form.eventType === 'Wedding') base = 150000;
    else if (form.eventType === 'Concert') base = 200000;
    else if (form.eventType === 'Corporate Event') base = 120000;
    else base = 80000;
    const addOnTotal = form.addOns.reduce((sum, id) => {
      const a = addOns.find((x) => x.id === id);
      return sum + (a ? a.price : 0);
    }, 0);
    return (base + addOnTotal).toLocaleString();
  };

  const toggleGenre = (g: string) => {
    setForm((f) => ({
      ...f,
      genres: f.genres.includes(g) ? f.genres.filter((x) => x !== g) : [...f.genres, g],
    }));
  };

  const toggleAddOn = (id: string) => {
    setForm((f) => ({
      ...f,
      addOns: f.addOns.includes(id) ? f.addOns.filter((x) => x !== id) : [...f.addOns, id],
    }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) {
      toast.error('Please fill in all contact details.');
      return;
    }
    setSubmitted(true);
    toast.success('Booking request sent! We\'ll contact you within 24 hours.');
  };

  return (
    <section className="bg-[#050505] section-pad" id="booking">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">Ready to Begin?</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-4 text-cream">
            Book Your <span className="text-gradient-gold">Experience</span>
          </h2>
          <p className="text-cream/40 text-base max-w-lg mx-auto mb-8">
            Tell us about your vision. We&apos;ll handle everything else.
          </p>
          <span className="gold-line" />
        </div>

        {submitted ? (
          /* Success state */
          <div className="glass-gold p-16 text-center">
            <CheckCircle2 size={60} className="text-gold-400 mx-auto mb-6" />
            <h3 className="font-cormorant text-4xl italic text-cream mb-4">Booking Received!</h3>
            <p className="text-cream/50 mb-2">Thank you, <strong className="text-cream">{form.name}</strong>.</p>
            <p className="text-cream/50 text-sm max-w-md mx-auto mb-8">
              Our team will review your {form.eventType} request and reach out within 24 hours to craft your perfect experience.
            </p>
            <div className="glass p-6 inline-block mb-8 text-left">
              <p className="text-xs tracking-[0.15em] uppercase text-gold-600 mb-2">Estimated Investment</p>
              <p className="font-cormorant text-4xl text-gradient-gold">KES {estimatedPrice()}</p>
            </div>
            <br />
            <button onClick={() => { setSubmitted(false); setStep(0); setForm(initial); }} className="btn-outline-gold">
              Submit Another Request
            </button>
          </div>
        ) : (
          <div className="glass border border-white/5">
            {/* Progress bar */}
            <div className="flex border-b border-white/5">
              {steps.map((s, i) => (
                <button
                  key={s}
                  onClick={() => i <= step && setStep(i)}
                  className={`flex-1 py-4 text-xs font-medium tracking-[0.15em] uppercase transition-all duration-300 relative ${
                    i === step
                      ? 'text-gold-400'
                      : i < step
                      ? 'text-cream/50 cursor-pointer'
                      : 'text-cream/20 cursor-default'
                  }`}
                >
                  <span className="hidden sm:inline">{s}</span>
                  <span className="sm:hidden">{i + 1}</span>
                  {i === step && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gold-500" />
                  )}
                  {i < step && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gold-800/40" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-8 md:p-12">
              {/* Step 0: Event details */}
              {step === 0 && (
                <div className="space-y-8">
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-4">Event Type</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {eventTypes.map((t) => (
                        <button
                          key={t}
                          onClick={() => setForm((f) => ({ ...f, eventType: t }))}
                          className={`py-3 px-4 text-sm font-medium transition-all duration-200 border ${
                            form.eventType === t
                              ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                              : 'border-white/10 text-cream/50 hover:border-white/20 hover:text-cream/80'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">
                        <Calendar size={12} className="inline mr-2" />Event Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm"
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Location / Venue</label>
                      <input
                        type="text"
                        placeholder="e.g. Kisumu, Lake Venue, Private Estate"
                        value={form.location}
                        onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">
                        <Users size={12} className="inline mr-2" />Guest Count
                      </label>
                      <select
                        value={form.guestCount}
                        onChange={(e) => setForm((f) => ({ ...f, guestCount: e.target.value }))}
                        className="w-full bg-[#0a0a0a] border border-white/10 text-cream/80 px-4 py-3 text-sm"
                      >
                        <option value="">Select range</option>
                        {['Under 50', '50-100', '100-250', '250-500', '500-1000', '1000+'].map((o) => (
                          <option key={o} value={o}>{o} guests</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Budget Range (KES)</label>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                        className="w-full bg-[#0a0a0a] border border-white/10 text-cream/80 px-4 py-3 text-sm"
                      >
                        <option value="">Select budget</option>
                        {['Under 50K', '50K – 150K', '150K – 300K', '300K – 500K', '500K – 1M', '1M+'].map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Entertainment */}
              {step === 1 && (
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-6">
                    <Music size={12} className="inline mr-2" />Music Genres (select all that apply)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {genres.map((g) => (
                      <button
                        key={g}
                        onClick={() => toggleGenre(g)}
                        className={`py-3 px-4 text-sm font-medium font-cormorant italic transition-all duration-200 border ${
                          form.genres.includes(g)
                            ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                            : 'border-white/10 text-cream/50 hover:border-white/20'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                  {form.genres.length > 0 && (
                    <div className="mt-6 glass p-4">
                      <p className="text-xs text-cream/40 mb-2">Selected genres:</p>
                      <div className="flex flex-wrap gap-2">
                        {form.genres.map((g) => (
                          <span key={g} className="text-xs text-gold-400 border border-gold-600/30 px-3 py-1">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Add-ons */}
              {step === 2 && (
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-6">Premium Add-ons</label>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {addOns.map(({ id, label, icon: Icon, price }) => {
                      const selected = form.addOns.includes(id);
                      return (
                        <button
                          key={id}
                          onClick={() => toggleAddOn(id)}
                          className={`p-6 text-left border transition-all duration-200 group ${
                            selected
                              ? 'border-gold-500 bg-gold-500/8'
                              : 'border-white/8 hover:border-white/20'
                          }`}
                        >
                          <Icon
                            size={22}
                            className={`mb-3 transition-colors ${selected ? 'text-gold-400' : 'text-cream/40 group-hover:text-cream/70'}`}
                          />
                          <p className={`font-medium text-sm mb-1 ${selected ? 'text-cream' : 'text-cream/60'}`}>{label}</p>
                          <p className={`text-xs ${selected ? 'text-gold-600' : 'text-cream/30'}`}>
                            +KES {price.toLocaleString()}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {form.addOns.length > 0 && (
                    <div className="mt-8 glass-gold p-6">
                      <p className="text-xs tracking-[0.15em] uppercase text-gold-600 mb-2">Live Estimate</p>
                      <p className="font-cormorant text-4xl text-gradient-gold">KES {estimatedPrice()}</p>
                      <p className="text-cream/30 text-xs mt-1">*Final quote provided after consultation</p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Contact */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Full Name *</label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Email Address *</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Phone (M-Pesa) *</label>
                      <input
                        type="tel"
                        placeholder="+254 7XX XXX XXX"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Additional Notes</label>
                      <textarea
                        rows={1}
                        placeholder="Special requests, theme ideas, references..."
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20 resize-none"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  {form.eventType && (
                    <div className="glass p-6 space-y-2">
                      <p className="text-xs tracking-[0.2em] uppercase text-gold-600 mb-4">Booking Summary</p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {[
                          ['Event', form.eventType],
                          ['Date', form.date || '—'],
                          ['Location', form.location || '—'],
                          ['Guests', form.guestCount || '—'],
                          ['Budget', form.budget || '—'],
                          ['Genres', form.genres.join(', ') || '—'],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <span className="text-cream/30 text-xs">{k}</span>
                            <p className="text-cream/70">{v}</p>
                          </div>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-white/5">
                        <p className="text-xs text-cream/30">Estimated Investment</p>
                        <p className="font-cormorant text-2xl text-gradient-gold">KES {estimatedPrice()}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/5">
                <button
                  onClick={() => setStep((s) => s - 1)}
                  disabled={step === 0}
                  className="btn-outline-gold flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={14} />
                  Previous
                </button>

                {step < 3 ? (
                  <button
                    onClick={() => setStep((s) => s + 1)}
                    disabled={step === 0 && !form.eventType}
                    className="btn-gold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next Step
                    <ChevronRight size={14} />
                  </button>
                ) : (
                  <button onClick={handleSubmit} className="btn-gold">
                    Submit Booking Request
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
