import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import StatusPill from './StatusPill';

interface NavbarProps {
  onReserveClick: () => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Experience', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'glass border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col group">
          <span className="font-playfair text-lg sm:text-xl text-white tracking-wide group-hover:text-gold-accent transition-colors duration-500">
            Shree Siddhi Vinayaka
          </span>
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-platinum/50 font-inter">
            Darshini Udupi Hotel
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-inter tracking-wider text-silver/70 hover:text-white transition-colors duration-300 uppercase"
            >
              {link.label}
            </a>
          ))}
          <StatusPill />
          <button
            onClick={onReserveClick}
            className="px-6 py-2.5 border border-gold-accent/40 text-gold-accent text-xs font-inter tracking-[0.2em] uppercase hover:bg-gold-accent hover:text-obsidian transition-all duration-500 rounded-none"
          >
            Reserve
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden glass border-t border-white/5 absolute top-full left-0 right-0">
          <div className="flex flex-col items-center py-8 gap-6">
            <StatusPill />
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-inter tracking-[0.2em] text-silver/70 hover:text-white transition-colors duration-300 uppercase"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="px-8 py-3 border border-gold-accent/40 text-gold-accent text-xs font-inter tracking-[0.2em] uppercase hover:bg-gold-accent hover:text-obsidian transition-all duration-500"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
