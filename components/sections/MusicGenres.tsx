'use client';
import { useScrollReveal } from '../ui/useScrollReveal';

const genres = [
  { name: 'EDM', color: '#7c3aed', icon: '⚡' },
  { name: 'HOUSE', color: '#d97706', icon: '🎛️' },
  { name: 'RHUMBA', color: '#dc2626', icon: '🎸' },
  { name: 'AFROBEATS', color: '#16a34a', icon: '🥁' },
  { name: 'AMAPIANO', color: '#0891b2', icon: '🎹' },
  { name: 'RnB', color: '#e11d48', icon: '🎤' },
  { name: 'SOUL', color: '#d97706', icon: '🎼' },
  { name: 'HIPHOP', color: '#374151', icon: '🎧' },
  { name: 'OHANGLA', color: '#ca8a04', icon: '🪘' },
  { name: 'REGGAE', color: '#15803d', icon: '🎵' },
];

export default function MusicGenres() {
  const titleRef = useScrollReveal();

  return (
    <section className="bg-obsidian py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">The Soundtrack</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-4 text-cream">
            Music That <span className="text-gradient-gold">Moves You</span>
          </h2>
          <span className="gold-line" />
        </div>

        {/* Scrolling genre track */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-obsidian to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-obsidian to-transparent pointer-events-none" />

          {/* Track 1 */}
          <div className="flex gap-4 mb-4 animate-[scroll_20s_linear_infinite]"
            style={{ width: 'max-content' }}>
            {[...genres, ...genres].map((genre, i) => (
              <div
                key={`${genre.name}-${i}`}
                className="flex items-center gap-3 px-6 py-3 glass border border-white/5 hover:border-gold-600/30 transition-colors cursor-pointer group whitespace-nowrap"
                style={{ minWidth: 'fit-content' }}
              >
                <span className="text-lg">{genre.icon}</span>
                <span className="font-cormorant text-xl italic text-cream/70 group-hover:text-cream transition-colors">
                  {genre.name}
                </span>
              </div>
            ))}
          </div>

          {/* Track 2 — reversed */}
          <div className="flex gap-4 animate-[scrollReverse_25s_linear_infinite]"
            style={{ width: 'max-content' }}>
            {[...genres.slice(5), ...genres, ...genres.slice(0, 5)].map((genre, i) => (
              <div
                key={`rev-${genre.name}-${i}`}
                className="flex items-center gap-3 px-6 py-3 glass border border-white/5 hover:border-gold-600/30 transition-colors cursor-pointer group whitespace-nowrap"
              >
                <span className="text-lg">{genre.icon}</span>
                <span className="font-cormorant text-xl italic text-cream/70 group-hover:text-cream transition-colors">
                  {genre.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scrollReverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `}</style>
      </div>
    </section>
  );
}
