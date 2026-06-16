import { useEffect, useRef, useState } from 'react';

const galleryImages = [
  {
    url: 'https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    alt: 'Traditional South Indian dosa meal',
    span: 'col-span-2 row-span-2',
  },
  {
    url: 'https://images.pexels.com/photos/20422131/pexels-photo-20422131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    alt: 'Dosa with chutneys',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    alt: 'Authentic masala chai',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.pexels.com/photos/20422132/pexels-photo-20422132.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    alt: 'Vada with sambar',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.pexels.com/photos/20422122/pexels-photo-20422122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    alt: 'Puri with curry',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    alt: 'Indian thali spread',
    span: 'col-span-2 row-span-1',
  },
];

export default function GallerySection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-charcoal" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Visual Journey
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white mt-4">
            The Gallery
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mt-6" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[240px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`${img.span} relative overflow-hidden group transition-all duration-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms`, backgroundColor: '#111' }}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
              <div className="absolute inset-0 border border-white/0 group-hover:border-gold-accent/30 transition-all duration-500 m-3" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
