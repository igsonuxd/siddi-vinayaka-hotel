import { useEffect, useRef, useState } from 'react';

export default function PhilosophySection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      num: '01',
      title: 'Tradition',
      desc: 'Recipes passed through generations, preserving the authentic soul of Udupi and South Indian cuisine.',
    },
    {
      num: '02',
      title: 'Purity',
      desc: 'Only the freshest ingredients, stone-ground spices, and hand-churned ghee make it to our kitchen.',
    },
    {
      num: '03',
      title: 'Devotion',
      desc: 'Every dish is prepared with meditative care — a sacred ritual that transforms ingredients into art.',
    },
  ];

  return (
    <section className="relative py-24 sm:py-32 bg-slate-dark noise-overlay overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Decorative background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-playfair text-[15vw] text-white/[0.015] leading-none whitespace-nowrap">
          Heritage
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Our Philosophy
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white mt-4">
            Three Pillars
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mt-6" />
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {pillars.map((p, i) => (
            <div
              key={i}
              className={`text-center group transition-all duration-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(i + 1) * 200}ms` }}
            >
              {/* Number */}
              <span className="font-playfair text-5xl sm:text-6xl text-gold-accent/10 group-hover:text-gold-accent/25 transition-colors duration-700">
                {p.num}
              </span>
              {/* Divider */}
              <div className="w-8 h-px bg-gold-accent/30 mx-auto my-6 group-hover:w-12 transition-all duration-500" />
              {/* Title */}
              <h3 className="font-playfair text-2xl text-white mb-4">{p.title}</h3>
              {/* Description */}
              <p className="font-inter text-sm text-silver/50 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
