'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../ui/useScrollReveal';

const categories = [
  {
    id: 'weddings',
    title: 'Weddings',
    subtitle: 'Love in full luxury',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    tag: 'Luxury',
    description: 'From intimate ceremonies to grand receptions — your perfect day, elevated.',
    count: '80+ events',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    subtitle: 'Brands that inspire',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    tag: 'Professional',
    description: 'Conferences, product launches, team experiences — executed with precision.',
    count: '60+ events',
  },
  {
    id: 'birthdays',
    title: 'Birthdays',
    subtitle: 'Celebrate your moment',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    tag: 'Themed',
    description: 'Milestone birthdays transformed into unforgettable celebrations.',
    count: '120+ events',
  },
  {
    id: 'concerts',
    title: 'Concerts',
    subtitle: 'Music that moves souls',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    tag: 'Live Music',
    description: 'Full production concert experiences — from intimate sets to massive festivals.',
    count: '40+ events',
  },
  {
    id: 'festivals',
    title: 'Festival Nights',
    subtitle: 'Culture amplified',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    tag: 'Festival',
    description: 'Multi-day experiences celebrating Western Kenya\'s vibrant culture.',
    count: '25+ events',
  },
  {
    id: 'private',
    title: 'Private Parties',
    subtitle: 'Exclusive & intimate',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    tag: 'VIP',
    description: 'Bespoke private celebrations with world-class entertainment.',
    count: '90+ events',
  },
];

export default function EventCategories() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const titleRef = useScrollReveal();

  return (
    <section className="bg-[#080808] section-pad" id="events">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={titleRef} className="reveal text-center mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">What We Create</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-6 text-cream">
            Extraordinary <span className="text-gradient-gold">Experiences</span>
          </h2>
          <span className="gold-line" />
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <div
              key={cat.id}
              className="event-card group h-80 cursor-pointer"
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                animation: `slideUp 0.7s ease ${i * 100}ms forwards`,
              }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="card-overlay" />

              {/* Tag */}
              <div className="absolute top-4 right-4 z-10">
                <span className="glass-gold text-gold-400 text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1">
                  {cat.tag}
                </span>
              </div>

              {/* Content */}
              <div className="card-content z-10">
                <p className="text-cream/50 text-xs tracking-[0.15em] uppercase mb-2">{cat.subtitle}</p>
                <h3 className="font-cormorant text-3xl italic text-cream mb-2">{cat.title}</h3>

                {/* Expanded on hover */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: hoveredId === cat.id ? '100px' : '0' }}
                >
                  <p className="text-cream/60 text-sm mb-3 pt-2">{cat.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-600 text-xs">{cat.count}</span>
                    <ArrowUpRight size={16} className="text-gold-400" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#booking" className="btn-gold">
            Book Your Experience
          </a>
        </div>
      </div>
    </section>
  );
}
