'use client';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
  { value: 200, suffix: '+', label: 'Events Delivered', desc: 'Across Western Kenya' },
  { value: 15000, suffix: '+', label: 'Happy Guests', desc: 'And counting' },
  { value: 7, suffix: '', label: 'Years of Excellence', desc: 'In event mastery' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', desc: 'We aim for perfection' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="relative bg-obsidian py-24 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(212,168,67,0.03) 0%, transparent 50%, rgba(30,58,138,0.04) 100%)'
        }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/5">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6 py-4">
              <p className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-gradient-gold mb-2 leading-none">
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                  />
                ) : `0${stat.suffix}`}
              </p>
              <p className="text-cream/80 font-medium tracking-wide text-sm mb-1">{stat.label}</p>
              <p className="text-cream/30 text-xs">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Gold separator */}
        <div className="mt-16 text-center">
          <p className="font-cormorant text-2xl italic text-cream/40">
            &quot;Where every detail becomes a memory.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
