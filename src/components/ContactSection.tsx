import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

interface ContactSectionProps {
  onReserveClick: () => void;
}

export default function ContactSection({ onReserveClick }: ContactSectionProps) {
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

  const contactInfo = [
    {
      icon: <MapPin size={18} />,
      label: 'Address',
      value: 'Near Ambedkar Circle, Vazeer Complex, Hyderabad Road, Imam Baada, Old City Fort Area, Bidar, Karnataka 585401',
    },
    {
      icon: <Clock size={18} />,
      label: 'Hours',
      value: 'Open Daily — Closes at 10:30 PM',
    },
    {
      icon: <Phone size={18} />,
      label: 'Phone',
      value: 'Contact us for reservations',
    },
    {
      icon: <Mail size={18} />,
      label: 'Email',
      value: 'info@shreesiddhivinayaka.com',
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-charcoal" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <div
            className={`transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
              Get in Touch
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl text-white mt-4 mb-6">
              Visit Us
            </h2>
            <div className="w-12 h-px bg-gold-accent/40 mb-8" />

            <p className="font-cormorant text-xl text-silver/60 leading-relaxed mb-10">
              We welcome you to experience the finest South Indian cuisine in the heart of Bidar.
              Step into our world of flavors and tradition.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 transition-all duration-700 ${
                    visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${(i + 2) * 150}ms` }}
                >
                  <div className="w-10 h-10 border border-gold-accent/20 flex items-center justify-center shrink-0 text-gold-accent">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs font-inter tracking-wider uppercase text-silver/40 mb-1">
                      {info.label}
                    </p>
                    <p className="text-sm text-silver/80 font-inter">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={onReserveClick}
              className="mt-10 px-10 py-4 bg-white text-obsidian text-xs font-inter tracking-[0.3em] uppercase hover:bg-gold-accent transition-all duration-500 inline-flex items-center gap-3"
            >
              Reserve Your Table
              <ExternalLink size={14} />
            </button>
          </div>

          {/* Right - Map / Visual */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative h-full min-h-[400px] border border-white/[0.06] bg-obsidian overflow-hidden">
              {/* Map embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3789.2!2d77.5299!3d17.9133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDU0JzQ4LjAiTiA3N8KwMzEnNDcuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(60%) contrast(1.1)', minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location"
              />

              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 glass p-6 border border-white/10">
                <p className="font-playfair text-lg text-white mb-1">Shree Siddhi Vinayaka</p>
                <p className="text-xs text-silver/50 font-inter">
                  Old City Fort Area, Bidar, Karnataka
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
