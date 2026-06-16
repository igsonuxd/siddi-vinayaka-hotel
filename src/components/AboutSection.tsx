import { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Car } from 'lucide-react';

export default function AboutSection() {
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

  const features = [
    { icon: '🍽️', label: 'Dine-In', desc: 'Elegant interior experience' },
    { icon: '🚗', label: 'Drive-Through', desc: 'Quick & convenient' },
    { icon: '📦', label: 'No-Contact Delivery', desc: 'Safe & hygienic' },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-obsidian" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Our Legacy
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white mt-4">
            The Experience
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-gold-accent/10 -z-10" />
              <img
                src="https://images.pexels.com/photos/26729400/pexels-photo-26729400.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Elegant restaurant interior"
                className="w-full h-80 sm:h-96 object-cover"
                style={{ backgroundColor: '#111' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <p className="font-cormorant text-2xl sm:text-3xl text-white/90 leading-relaxed mb-6">
              Where tradition meets refinement
            </p>
            <p className="font-inter text-sm text-silver/60 leading-relaxed mb-8">
              Nestled in the historic Old City Fort area of Bidar, Shree Siddhi Vinayaka Darshini
              Udupi Hotel is a sanctuary for those who seek authentic South Indian cuisine elevated
              to an art form. Every dish is a testament to our unwavering commitment to purity,
              tradition, and the timeless flavors that have defined Udupi cuisine for generations.
            </p>

            {/* Info cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 border border-white/5 bg-white/[0.02]">
                <MapPin size={18} className="text-gold-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-inter tracking-wider uppercase text-silver/50 mb-1">Location</p>
                  <p className="text-sm text-silver/80 font-inter">
                    Near Ambedkar Circle, Vazeer Complex, Hyderabad Road, Imam Baada, Old City Fort Area, Bidar, Karnataka 585401
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border border-white/5 bg-white/[0.02]">
                <Clock size={18} className="text-gold-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-inter tracking-wider uppercase text-silver/50 mb-1">Hours</p>
                  <p className="text-sm text-silver/80 font-inter">Open Daily — Closes at 10:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border border-white/5 bg-white/[0.02]">
                <Car size={18} className="text-gold-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-inter tracking-wider uppercase text-silver/50 mb-1">Services</p>
                  <p className="text-sm text-silver/80 font-inter">Dine-in · Drive-through · No-contact delivery</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              {features.map((f, i) => (
                <div key={i} className="text-center p-4 border border-white/5 bg-white/[0.02]">
                  <span className="text-2xl block mb-2">{f.icon}</span>
                  <p className="text-xs font-inter tracking-wider uppercase text-white/80">{f.label}</p>
                  <p className="text-[10px] text-silver/40 mt-1 font-inter">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
