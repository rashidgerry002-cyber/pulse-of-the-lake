'use client';
import { useScrollReveal } from '../ui/useScrollReveal';

export default function CTASection() {
  const ref = useScrollReveal();

  return (
    <section className="relative bg-[#050505] py-32 px-6 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1920&q=80"
          alt="Celebrate with Pulse"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/90" />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
        style={{ background: 'radial-gradient(circle, #d4a843, transparent)' }}
      />

      <div ref={ref} className="reveal relative max-w-3xl mx-auto text-center">
        <span className="gold-line block mb-8" style={{ margin: '0 auto 2rem' }} />
        <p className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium mb-6">Start Your Journey</p>
        <h2 className="font-cormorant text-5xl md:text-7xl italic text-cream mb-6 leading-tight">
          Ready to Create Something <span className="text-gradient-gold">Unforgettable?</span>
        </h2>
        <p className="text-cream/50 text-lg mb-12 max-w-xl mx-auto">
          Every extraordinary event begins with a single conversation. Let&apos;s talk about your vision.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#booking" className="btn-gold">
            Book An Experience
          </a>
          <a href="tel:+254700000000" className="btn-outline-gold">
            Call Us Now
          </a>
        </div>
        <p className="font-cormorant text-xl italic text-cream/30 mt-16">
          &ldquo;Crafting Experiences That Last Forever.&rdquo;
        </p>
      </div>
    </section>
  );
}
