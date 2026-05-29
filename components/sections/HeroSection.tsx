'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&q=80',
    label: 'Concert Nights',
  },
  {
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80',
    label: 'Festival Vibes',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
    label: 'Luxury Weddings',
  },
  {
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920&q=80',
    label: 'Private Parties',
  },
];

interface Particle {
  width: number;
  height: number;
  left: number;
  top: number;
}

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate particles only once on client side
  useEffect(() => {
    const generatedParticles = [...Array(8)].map(() => ({
      width: Math.random() * 300 + 100,
      height: Math.random() * 300 + 100,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }));
    setParticles(generatedParticles);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian">
      {/* Slideshow background */}
      {heroSlides.map((slide, i) => (
        <div
          key={slide.label}
          className="absolute inset-0 transition-opacity duration-1500 ease-in-out"
          style={{ opacity: currentSlide === i ? 1 : 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.label}
            className="w-full h-full object-cover scale-105"
            style={{
              transform: currentSlide === i ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 6s ease-out',
            }}
          />
        </div>
      ))}

      {/* Cinematic overlays */}
      <div className="absolute inset-0 hero-overlay z-10" />
      <div className="absolute inset-0 z-10" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)'
      }} />

      {/* Ambient particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold-400/20 blur-xl"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              opacity: 0.15,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
        {/* Label */}
        <div
          className="inline-flex items-center gap-3 mb-8"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}
        >
          <span className="gold-line w-12 block" style={{ margin: 0 }} />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold-400">
            {heroSlides[currentSlide].label}
          </span>
          <span className="gold-line w-12 block" style={{ margin: 0 }} />
        </div>

        {/* Main heading */}
        <h1
          className="font-cormorant text-6xl md:text-8xl lg:text-[9rem] leading-none mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 1.2s ease 0.5s, transform 1.2s ease 0.5s',
          }}
        >
          <span className="italic text-cream block">Western Kenya</span>
          <span className="italic text-gradient-gold block">Has A New Pulse.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-cream/50 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-12"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 1s ease 0.9s, transform 1s ease 0.9s',
          }}
        >
          Uniting culture, music, nightlife, and unforgettable luxury experiences.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease 1.2s, transform 1s ease 1.2s',
          }}
        >
          <a href="#booking" className="btn-gold">
            Book An Experience
          </a>
          <a href="#events" className="btn-outline-gold flex items-center gap-2">
            <Play size={14} className="fill-current" />
            Explore Events
          </a>
        </div>

        {/* Slide indicators */}
        <div
          className="flex items-center justify-center gap-2 mt-16"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.5s',
          }}
        >
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-px transition-all duration-500 ${
                currentSlide === i ? 'w-10 bg-gold-400' : 'w-4 bg-cream/30'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-xs tracking-[0.2em] uppercase text-cream/30">Scroll</span>
        <ChevronDown size={16} className="text-gold-400 animate-scroll-hint" />
      </div>

      {/* Side text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-4 rotate-90">
        <span className="text-[10px] tracking-[0.3em] uppercase text-cream/30">
          Crafting Experiences That Last Forever
        </span>
      </div>
    </section>
  );
}
