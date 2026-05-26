import type { Metadata } from 'next';
import GallerySection from '@/components/sections/GallerySection';

export const metadata: Metadata = {
  title: 'Gallery — Pulse Of The Lake',
  description: 'A visual archive of our most unforgettable event experiences.',
};

export default function GalleryPage() {
  return (
    <div className="pt-24">
      <div className="bg-obsidian py-20 px-6 text-center">
        <h1 className="font-cormorant text-6xl md:text-8xl italic text-cream mb-4">
          The <span className="text-gradient-gold">Gallery</span>
        </h1>
        <p className="text-cream/40 text-lg max-w-xl mx-auto">
          Every image tells a story. Every story is forever.
        </p>
      </div>
      <GallerySection />
    </div>
  );
}
