import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import PhilosophySection from './components/PhilosophySection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import ReservationModal from './components/ReservationModal';
import Footer from './components/Footer';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian text-silver">
      <Navbar onReserveClick={() => setReservationOpen(true)} />
      <HeroSection onReserveClick={() => setReservationOpen(true)} />
      <MarqueeStrip />
      <AboutSection />
      <PhilosophySection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection onReserveClick={() => setReservationOpen(true)} />
      <Footer />
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
