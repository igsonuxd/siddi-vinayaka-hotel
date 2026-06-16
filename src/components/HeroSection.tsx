import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onReserveClick: () => void;
}

export default function HeroSection({ onReserveClick }: HeroSectionProps) {
  const [offsetY, setOffsetY] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden noise-overlay">
      {/* 3D Perspective Container */}
      <div className="perspective-container absolute inset-0">
        {/* Back Layer - Background Image */}
        <div
          className="absolute inset-0 hero-layer-back"
          style={{ transform: `translateZ(-100px) scale(1.15) translateY(${offsetY * 0.3}px)` }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920)`,
              backgroundColor: '#111',
            }}
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Mid Layer - Ambient glow */}
        <div
          className="absolute inset-0 hero-layer-mid"
          style={{ transform: `translateZ(-50px) scale(1.08) translateY(${offsetY * 0.15}px)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-obsidian to-transparent" />
          {/* Radial gold accent glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/[0.03] rounded-full blur-[120px]" />
        </div>

        {/* Front Layer - Content */}
        <div className="hero-layer-front relative h-full flex flex-col items-center justify-center px-4 z-10">
          {/* Ornamental top line */}
          <div
            className={`transition-all duration-1500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-accent/50" />
              <span className="text-gold-accent/70 text-xs font-inter tracking-[0.4em] uppercase">
                Est. Bidar, Karnataka
              </span>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-accent/50" />
            </div>
          </div>

          {/* Main Title */}
          <div
            className={`text-center transition-all duration-1500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <h1 className="font-playfair text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-[0.9] tracking-tight">
              <span className="block">Shree Siddhi</span>
              <span className="block mt-2 italic font-light text-white/90">Vinayaka</span>
            </h1>
          </div>

          {/* Shimmer line */}
          <div
            className={`w-32 h-px shimmer-line my-8 transition-all duration-1500 ${
              loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
            }`}
            style={{ transitionDelay: '800ms' }}
          />

          {/* Subtitle */}
          <div
            className={`transition-all duration-1500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <p className="font-cormorant text-xl sm:text-2xl md:text-3xl text-silver/60 tracking-wider text-center">
              Darshini Udupi Hotel
            </p>
            <p className="font-inter text-xs sm:text-sm text-platinum/40 tracking-[0.3em] uppercase mt-4 text-center">
              A Heritage of South Indian Culinary Excellence
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mt-12 transition-all duration-1500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '1300ms' }}
          >
            <a
              href="#menu"
              className="px-10 py-4 bg-white text-obsidian font-inter text-xs tracking-[0.3em] uppercase hover:bg-gold-accent transition-all duration-500 text-center"
            >
              Explore Menu
            </a>
            <button
              onClick={onReserveClick}
              className="px-10 py-4 border border-white/20 text-white font-inter text-xs tracking-[0.3em] uppercase hover:border-gold-accent hover:text-gold-accent transition-all duration-500"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[10px] font-inter tracking-[0.3em] uppercase text-platinum/30">
          Scroll
        </span>
        <ChevronDown size={16} className="text-platinum/30 animate-bounce" />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-obsidian to-transparent z-10" />
    </section>
  );
}
