'use client';
import { useState } from 'react';
import { X, ZoomIn, Heart, Share2, Eye } from 'lucide-react';
import { useScrollReveal } from '../ui/useScrollReveal';

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80', alt: 'Concert Night', height: 'tall', likes: 847, views: '12.4K', category: 'Concert' },
  { id: 2, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80', alt: 'Luxury Wedding', height: 'short', likes: 1203, views: '18.9K', category: 'Wedding' },
  { id: 3, src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80', alt: 'Festival Crowd', height: 'medium', likes: 634, views: '9.1K', category: 'Festival' },
  { id: 4, src: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&q=80', alt: 'DJ Performance', height: 'tall', likes: 921, views: '15.3K', category: 'Party' },
  { id: 5, src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80', alt: 'Night Lights', height: 'short', likes: 445, views: '7.2K', category: 'Nightlife' },
  { id: 6, src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80', alt: 'Artist on Stage', height: 'medium', likes: 1567, views: '24.8K', category: 'Concert' },
  { id: 7, src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80', alt: 'Dance Floor', height: 'short', likes: 789, views: '11.6K', category: 'Party' },
  { id: 8, src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', alt: 'Corporate Gala', height: 'tall', likes: 356, views: '5.8K', category: 'Corporate' },
];

const heights: Record<string, string> = {
  short: 'h-48',
  medium: 'h-64',
  tall: 'h-80',
};

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<(typeof galleryItems)[0] | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const titleRef = useScrollReveal();

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section className="bg-[#050505] section-pad" id="gallery">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="reveal text-center mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">Memories Made</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-4 text-cream">
            The <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="text-cream/40 text-base max-w-xl mx-auto mb-8">
            A curated collection of moments from our most unforgettable events across Western Kenya.
          </p>
          <span className="gold-line" />
        </div>

        {/* Event of the Month spotlight */}
        <div className="relative overflow-hidden mb-4 group cursor-pointer" onClick={() => setLightbox(galleryItems[5])}>
          <div className="h-[500px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={galleryItems[5].src}
              alt="Event of the Month"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
          <div className="absolute top-4 left-4 glass-gold px-4 py-2">
            <span className="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase">⭐ Event of the Month</span>
          </div>
          <div className="absolute bottom-8 left-8">
            <h3 className="font-cormorant text-4xl italic text-cream mb-2">{galleryItems[5].alt}</h3>
            <div className="flex items-center gap-6 text-cream/50 text-sm">
              <span className="flex items-center gap-1"><Heart size={13} /> {galleryItems[5].likes}</span>
              <span className="flex items-center gap-1"><Eye size={13} /> {galleryItems[5].views}</span>
            </div>
          </div>
          <div className="absolute bottom-8 right-8">
            <ZoomIn size={24} className="text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid mt-4">
          {galleryItems.slice(0, 7).map((item) => (
            <div
              key={item.id}
              className={`masonry-item event-card ${heights[item.height]} cursor-pointer`}
              onClick={() => setLightbox(item)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
              <div className="card-overlay" />
              <div className="card-content">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] tracking-[0.15em] uppercase text-gold-600">{item.category}</span>
                    <p className="font-cormorant text-lg italic text-cream">{item.alt}</p>
                    <div className="flex items-center gap-4 text-cream/40 text-xs mt-1">
                      <span className="flex items-center gap-1"><Eye size={10} /> {item.views}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => toggleLike(item.id, e)}
                    className={`transition-colors ${liked.has(item.id) ? 'text-red-400' : 'text-cream/40'}`}
                    aria-label="Like"
                  >
                    <Heart size={16} fill={liked.has(item.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-outline-gold">Load More Moments</button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream/60 hover:text-cream transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <div className="relative max-w-4xl max-h-[85vh] w-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox.src} alt={lightbox.alt} className="w-full h-auto object-contain max-h-[75vh]" />
            <div className="flex items-center justify-between mt-4 px-2">
              <div>
                <span className="text-xs tracking-[0.15em] uppercase text-gold-600">{lightbox.category}</span>
                <h3 className="font-cormorant text-2xl italic text-cream">{lightbox.alt}</h3>
              </div>
              <div className="flex items-center gap-6 text-cream/50 text-sm">
                <span className="flex items-center gap-1"><Heart size={14} /> {lightbox.likes}</span>
                <button className="flex items-center gap-1 hover:text-gold-400 transition-colors">
                  <Share2 size={14} /> Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
