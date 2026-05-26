'use client';
import { useScrollReveal } from '../ui/useScrollReveal';

const words = ['Every beat.', 'Every light.', 'Every moment.'];

export default function CinematicIntro() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <section className="relative bg-obsidian section-pad overflow-hidden" id="about">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(212,168,67,0.06) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(30,58,138,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: cinematic text */}
          <div>
            <div ref={ref1} className="reveal">
              <span className="gold-line block mb-8" style={{ margin: '0 0 2rem 0' }} />
              <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-6 font-medium">
                Our Story
              </p>
              {words.map((word) => (
                <h2
                  key={word}
                  className="font-cormorant text-5xl md:text-7xl italic text-cream leading-tight"
                >
                  {word}
                </h2>
              ))}
              <h2 className="font-cormorant text-5xl md:text-7xl text-gradient-gold leading-tight mb-10">
                Designed to become unforgettable.
              </h2>
            </div>

            <div ref={ref2} className="reveal" style={{ transitionDelay: '200ms' }}>
              <p className="text-cream/50 text-base leading-relaxed mb-6 max-w-lg">
                Pulse Of The Lake was born from a deep love for Western Kenya — its people, its rhythm, and its soul. We believe every celebration deserves to be extraordinary.
              </p>
              <p className="text-cream/40 text-base leading-relaxed max-w-lg">
                From intimate gatherings to grand festivals, we curate experiences that connect communities and create memories that echo long after the music fades.
              </p>
            </div>

            <div ref={ref3} className="reveal mt-10" style={{ transitionDelay: '350ms' }}>
              <a href="#events" className="btn-outline-gold">
                Discover Our Events
              </a>
            </div>
          </div>

          {/* Right: split image layout */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="overflow-hidden h-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80"
                    alt="Concert performance"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="overflow-hidden h-48">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80"
                    alt="Event lighting"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-3 mt-10">
                <div className="overflow-hidden h-48">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&q=80"
                    alt="Dance floor"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="overflow-hidden h-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&q=80"
                    alt="Wedding celebration"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 glass-gold px-6 py-4 glow-gold">
              <p className="font-cormorant text-3xl italic text-gold-400">200+</p>
              <p className="text-xs tracking-[0.15em] uppercase text-cream/50 mt-1">Events Delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
