import StatusPill from './StatusPill';

export default function Footer() {
  return (
    <footer className="relative bg-obsidian pt-16 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-playfair text-xl text-white mb-2">Shree Siddhi Vinayaka</h3>
            <p className="text-xs font-inter tracking-[0.2em] uppercase text-platinum/40 mb-4">
              Darshini Udupi Hotel
            </p>
            <div className="w-10 h-px bg-gold-accent/30 mb-4" />
            <p className="text-sm text-silver/40 font-inter leading-relaxed">
              A heritage of South Indian culinary excellence, serving authentic flavors since establishment in Bidar.
            </p>
            <div className="mt-4">
              <StatusPill />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-inter tracking-[0.3em] uppercase text-gold-accent mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {['Experience', 'Menu', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-silver/40 hover:text-white transition-colors font-inter"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-inter tracking-[0.3em] uppercase text-gold-accent mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {['Dine-in', 'Drive-through', 'No-contact Delivery', 'Reservations'].map((s) => (
                <li key={s}>
                  <span className="text-sm text-silver/40 font-inter">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-xs font-inter tracking-[0.3em] uppercase text-gold-accent mb-6">
              Location
            </h4>
            <p className="text-sm text-silver/40 font-inter leading-relaxed">
              Near Ambedkar Circle,<br />
              Vazeer Complex, Hyderabad Road,<br />
              Imam Baada, Old City Fort Area,<br />
              Bidar, Karnataka 585401
            </p>
            <p className="text-sm text-silver/40 font-inter mt-4">
              Open Daily — Closes 10:30 PM
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-silver/30 font-inter">
            © {new Date().getFullYear()} Shree Siddhi Vinayaka Darshini Udupi Hotel. All rights reserved.
          </p>
          <p className="text-[11px] text-silver/20 font-inter tracking-wider">
            Crafted with devotion for exceptional dining
          </p>
        </div>
      </div>
    </footer>
  );
}
