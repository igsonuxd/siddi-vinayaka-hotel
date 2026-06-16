import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    location: 'Bidar',
    text: 'The masala dosa here is unlike anything I have ever tasted. Crispy perfection with the most aromatic sambar. This place is a gem of Bidar.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    location: 'Hyderabad',
    text: 'We drove from Hyderabad specifically for their Punjabi Thali. The richness of flavors, the freshness of ingredients — absolutely extraordinary dining.',
    rating: 5,
  },
  {
    name: 'Mohammed Aziz',
    location: 'Bidar',
    text: 'Their Irani tea is the best in the entire region. Every morning starts right only when I visit Siddhi Vinayaka. A true Bidar institution.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 sm:py-32 bg-obsidian" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Voices of Our Guests
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white mt-4">
            Testimonials
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`p-8 sm:p-10 border border-white/[0.06] bg-charcoal relative group hover:border-gold-accent/20 transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Quote mark */}
              <span className="absolute top-6 right-8 font-playfair text-6xl text-gold-accent/10 leading-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-gold-accent fill-gold-accent" />
                ))}
              </div>

              <p className="font-cormorant text-lg sm:text-xl text-silver/70 leading-relaxed italic mb-8">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-accent/10 flex items-center justify-center">
                  <span className="font-playfair text-sm text-gold-accent">
                    {t.name[0]}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-inter text-white">{t.name}</p>
                  <p className="text-xs font-inter text-silver/40">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
