'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useScrollReveal } from '../ui/useScrollReveal';

const testimonials = [
  {
    id: 1,
    name: 'Amara Odhiambo',
    role: 'Bride, 2024',
    avatar: 'AO',
    rating: 5,
    text: 'Pulse Of The Lake turned our wedding into something straight out of a dream. Every single detail was perfect. The lighting, the music, the decorations — it was like they read our minds. Our guests are still talking about it months later.',
    event: 'Luxury Garden Wedding',
    location: 'Kisumu',
  },
  {
    id: 2,
    name: 'Kevin Otieno',
    role: 'Corporate Director',
    avatar: 'KO',
    rating: 5,
    text: 'We\'ve worked with event companies across Kenya and internationally. Pulse Of The Lake delivered an experience that surpassed every expectation. Our annual gala was the talk of the industry. Absolutely world-class.',
    event: 'Corporate Annual Gala',
    location: 'Kisumu',
  },
  {
    id: 3,
    name: 'Stella Njeri',
    role: 'Birthday Client',
    avatar: 'SN',
    rating: 5,
    text: 'I wanted my 30th birthday to be unforgettable and they delivered beyond imagination. The themed setup, the DJ, the custom lighting — I felt like royalty all night. Worth every single shilling.',
    event: 'Luxury 30th Birthday',
    location: 'Nakuru',
  },
  {
    id: 4,
    name: 'David Mwangi',
    role: 'Festival Organizer',
    avatar: 'DM',
    rating: 5,
    text: 'The production quality they brought to our outdoor festival was exceptional. Sound, visuals, crowd management — all flawlessly executed. They are the future of events in Western Kenya.',
    event: 'Cultural Festival Night',
    location: 'Eldoret',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const titleRef = useScrollReveal();

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="bg-[#080808] section-pad overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">What Clients Say</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-4 text-cream">
            Voices of <span className="text-gradient-gold">Trust</span>
          </h2>
          <span className="gold-line" />
        </div>

        <div className="relative">
          {/* Main testimonial */}
          <div key={t.id} className="glass-gold p-10 md:p-16 text-center" style={{
            animation: 'fadeIn 0.5s ease',
          }}>
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={16} className="text-gold-400 fill-gold-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-cormorant text-2xl md:text-3xl italic text-cream/90 leading-relaxed mb-10 max-w-3xl mx-auto">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gold-700/30 border border-gold-600/30 flex items-center justify-center">
                <span className="font-cormorant text-lg text-gold-400">{t.avatar}</span>
              </div>
              <div>
                <p className="text-cream font-medium tracking-wide">{t.name}</p>
                <p className="text-cream/40 text-xs tracking-[0.15em] mt-1">{t.role} · {t.event} · {t.location}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 glass border border-white/10 hover:border-gold-600/40 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-all duration-300 hover:scale-110"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-px transition-all duration-300 ${
                    current === i ? 'w-8 bg-gold-400' : 'w-3 bg-cream/20'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 glass border border-white/10 hover:border-gold-600/40 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-all duration-300 hover:scale-110"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
