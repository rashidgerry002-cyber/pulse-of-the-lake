import type { Metadata } from 'next';
import BookingSection from '@/components/sections/BookingSection';

export const metadata: Metadata = {
  title: 'Book An Experience — Pulse Of The Lake',
  description: 'Start planning your unforgettable event with Pulse Of The Lake.',
};

export default function BookingPage() {
  return (
    <div className="pt-24 bg-[#050505] min-h-screen">
      <div className="py-20 px-6 text-center">
        <h1 className="font-cormorant text-6xl md:text-8xl italic text-cream mb-4">
          Book Your <span className="text-gradient-gold">Experience</span>
        </h1>
        <p className="text-cream/40 text-lg max-w-xl mx-auto">
          Tell us your vision. We create the rest.
        </p>
      </div>
      <BookingSection />
    </div>
  );
}
