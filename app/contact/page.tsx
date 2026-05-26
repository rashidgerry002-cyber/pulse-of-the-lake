'use client';
import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSent(true);
    toast.success('Message sent! We\'ll get back to you shortly.');
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h1 className="font-cormorant text-6xl md:text-8xl italic text-cream mb-4">
            Get in <span className="text-gradient-gold">Touch</span>
          </h1>
          <p className="text-cream/40 text-lg">Let&apos;s start creating something unforgettable.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {sent ? (
              <div className="glass-gold p-12 text-center">
                <p className="font-cormorant text-4xl italic text-cream mb-4">Message Received!</p>
                <p className="text-cream/50 mb-6">We&apos;ll be in touch within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-outline-gold">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Name *</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Email *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Subject</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-gold-600 mb-3">Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your event or inquiry..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full bg-white/3 border border-white/10 text-cream px-4 py-3 text-sm placeholder-cream/20 resize-none"
                    required
                  />
                </div>
                <button type="submit" className="btn-gold w-full justify-center">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <h3 className="font-cormorant text-3xl italic text-cream mb-6">Contact Information</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 glass-gold flex items-center justify-center flex-shrink-0">
                    <Phone size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cream/30 mb-1 tracking-wider uppercase">Phone / WhatsApp</p>
                    <a href="tel:+254700000000" className="text-cream/80 hover:text-gold-400 transition-colors">+254 700 000 000</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 glass-gold flex items-center justify-center flex-shrink-0">
                    <Mail size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cream/30 mb-1 tracking-wider uppercase">Email</p>
                    <a href="mailto:hello@pulseofthelake.co.ke" className="text-cream/80 hover:text-gold-400 transition-colors">hello@pulseofthelake.co.ke</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 glass-gold flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cream/30 mb-1 tracking-wider uppercase">Location</p>
                    <p className="text-cream/80">Kisumu, Western Kenya<br />Kenya, East Africa</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-cormorant text-xl italic text-cream mb-4">Follow Our Journey</h4>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-12 h-12 glass-gold flex items-center justify-center text-gold-400/60 hover:text-gold-400 transition-all hover:scale-110"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-gold p-8">
              <p className="font-cormorant text-2xl italic text-gold-400 mb-2">Open Hours</p>
              <div className="space-y-2 text-sm text-cream/50">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span>8:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>By Appointment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
