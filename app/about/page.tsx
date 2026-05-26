import type { Metadata } from 'next';
import CinematicIntro from '@/components/sections/CinematicIntro';
import StatsSection from '@/components/sections/StatsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export const metadata: Metadata = {
  title: 'About — Pulse Of The Lake',
  description: 'Learn the story behind Western Kenya\'s premier luxury event brand.',
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      <div className="bg-obsidian py-20 px-6 text-center">
        <h1 className="font-cormorant text-6xl md:text-8xl italic text-cream mb-4">
          Our <span className="text-gradient-gold">Story</span>
        </h1>
        <p className="text-cream/40 text-lg max-w-xl mx-auto">
          Born from a love for Western Kenya, its people, and its rhythm.
        </p>
      </div>
      <CinematicIntro />
      <StatsSection />
      <TestimonialsSection />
    </div>
  );
}
