import { useState, useEffect, useRef } from 'react';
import { menuItems, filterCategories, type FilterCategory, type MenuItem } from '../data/menuData';

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const [visible, setVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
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
    <div
      ref={ref}
      className={`menu-card group bg-charcoal border border-white/[0.06] overflow-hidden transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden" style={{ backgroundColor: '#111' }}>
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gold-accent/30 border-t-gold-accent rounded-full animate-spin" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />

        {/* Category tag */}
        <div className="absolute top-4 left-4">
          <span className="text-[10px] font-inter tracking-[0.2em] uppercase text-gold-accent bg-black/60 px-3 py-1.5 border border-gold-accent/20">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        <h3 className="font-playfair text-xl sm:text-2xl text-white mb-3 group-hover:text-gold-accent transition-colors duration-500">
          {item.name}
        </h3>
        <div className="w-10 h-px bg-gold-accent/30 mb-4 group-hover:w-16 transition-all duration-500" />
        <p className="font-inter text-sm text-silver/50 leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [filteredItems, setFilteredItems] = useState(menuItems);
  const [animating, setAnimating] = useState(false);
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

  useEffect(() => {
    setAnimating(true);
    const timeout = setTimeout(() => {
      if (activeFilter === 'All') {
        setFilteredItems(menuItems);
      } else {
        setFilteredItems(menuItems.filter((item) => item.category === activeFilter));
      }
      setAnimating(false);
    }, 300);
    return () => clearTimeout(timeout);
  }, [activeFilter]);

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-obsidian" ref={ref}>
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Curated Selection
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white mt-4">
            The Menu
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mt-6" />
          <p className="font-cormorant text-lg sm:text-xl text-silver/40 mt-6 max-w-xl mx-auto italic">
            Each dish, a celebration of heritage and craft — prepared with devotion, served with grace
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 transition-all duration-1000 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 sm:px-7 py-2.5 text-xs font-inter tracking-[0.2em] uppercase transition-all duration-500 border ${
                activeFilter === cat
                  ? 'bg-white text-obsidian border-white'
                  : 'bg-transparent text-silver/50 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 transition-opacity duration-300 ${
            animating ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {filteredItems.map((item, index) => (
            <MenuCard key={item._id} item={item} index={index} />
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && !animating && (
          <div className="text-center py-20">
            <p className="font-cormorant text-2xl text-silver/30 italic">
              No items in this category yet
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
