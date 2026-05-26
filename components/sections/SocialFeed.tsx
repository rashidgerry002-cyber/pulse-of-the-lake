'use client';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { useScrollReveal } from '../ui/useScrollReveal';

const posts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&q=80',
    caption: 'Night Pulse Festival brought 5000+ people together under the stars. The energy was absolutely electric. 🎵✨',
    likes: 2847,
    comments: 143,
    tag: '#NightPulse',
    time: '2 days ago',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80',
    caption: 'When two souls become one — and we make sure that moment is forever. A magical wedding in Kisumu.',
    likes: 1923,
    comments: 89,
    tag: '#PulseBride',
    time: '5 days ago',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80',
    caption: 'Amapiano took over Western Kenya. The crowd went absolutely wild and we loved every second. 🎹🔥',
    likes: 3412,
    comments: 201,
    tag: '#AmapianoKE',
    time: '1 week ago',
  },
];

export default function SocialFeed() {
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const titleRef = useScrollReveal();

  return (
    <section className="bg-obsidian section-pad">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">Stay Connected</span>
          <h2 className="font-cormorant text-5xl md:text-7xl italic mt-4 mb-4 text-cream">
            Live from <span className="text-gradient-gold">the Scene</span>
          </h2>
          <span className="gold-line" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="glass border border-white/5 overflow-hidden group">
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.tag}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-gold-400 tracking-wide">
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-cream/70 text-sm leading-relaxed mb-4">{post.caption}</p>
                <p className="text-cream/30 text-xs mb-4">{post.time}</p>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => {
                        setLiked((s) => {
                          const n = new Set(s);
                          n.has(post.id) ? n.delete(post.id) : n.add(post.id);
                          return n;
                        });
                      }}
                      className={`flex items-center gap-1.5 text-xs transition-colors ${liked.has(post.id) ? 'text-red-400' : 'text-cream/40 hover:text-red-400'}`}
                    >
                      <Heart size={14} fill={liked.has(post.id) ? 'currentColor' : 'none'} />
                      {post.likes + (liked.has(post.id) ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-cream/40 hover:text-cream/70 transition-colors">
                      <MessageCircle size={14} />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-cream/40 hover:text-cream/70 transition-colors">
                      <Share2 size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setSaved((s) => {
                        const n = new Set(s);
                        n.has(post.id) ? n.delete(post.id) : n.add(post.id);
                        return n;
                      });
                    }}
                    className={`transition-colors ${saved.has(post.id) ? 'text-gold-400' : 'text-cream/30 hover:text-gold-400'}`}
                  >
                    <Bookmark size={14} fill={saved.has(post.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold"
          >
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
