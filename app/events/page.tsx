import type { Metadata } from 'next';
import EventCategories from '@/components/sections/EventCategories';

export const metadata: Metadata = {
  title: 'Events — Pulse Of The Lake',
  description: 'Explore our luxury event experiences in Western Kenya.',
};

export default function EventsPage() {
  return (
    <div className="pt-24">
      <div className="bg-obsidian py-20 px-6 text-center">
        <h1 className="font-cormorant text-6xl md:text-8xl italic text-cream mb-4">
          Our <span className="text-gradient-gold">Events</span>
        </h1>
        <p className="text-cream/40 text-lg max-w-xl mx-auto">
          From intimate gatherings to grand festivals — every experience, expertly crafted.
        </p>
      </div>
      <EventCategories />
    </div>
  );
}
