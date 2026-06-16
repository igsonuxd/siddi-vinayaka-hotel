import { useState } from 'react';
import { X, Check, Calendar, Clock, Users, User, Mail, Phone } from 'lucide-react';
import type { Reservation } from '../data/menuData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [form, setForm] = useState<Reservation>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      setError('Please fill in all fields');
      return;
    }

    setSubmitting(true);

    // Simulate API call (would be POST /api/reservations in production)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitting(false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setForm({ name: '', email: '', phone: '', date: '', time: '', guests: 2 });
      onClose();
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-charcoal border border-white/[0.08] animate-fade-in-up max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-silver/40 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-8 pb-0 sm:p-10 sm:pb-0">
          <span className="text-gold-accent text-xs font-inter tracking-[0.4em] uppercase">
            Exclusive
          </span>
          <h3 className="font-playfair text-3xl sm:text-4xl text-white mt-2">
            Reserve Your Table
          </h3>
          <div className="w-12 h-px bg-gold-accent/40 mt-4" />
        </div>

        {/* Form */}
        {success ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
              <Check size={28} className="text-green-500" />
            </div>
            <h4 className="font-playfair text-2xl text-white mb-2">Reservation Confirmed</h4>
            <p className="text-sm text-silver/50 font-inter">
              Thank you, {form.name}. We look forward to welcoming you.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-5">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-inter text-center">
                {error}
              </div>
            )}

            {/* Name */}
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 placeholder:text-silver/30 transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 placeholder:text-silver/30 transition-all duration-300"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30" />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 placeholder:text-silver/30 transition-all duration-300"
              />
            </div>

            {/* Date & Time row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30 pointer-events-none" />
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 transition-all duration-300 appearance-none [color-scheme:dark]"
                />
              </div>
              <div className="relative">
                <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30 pointer-events-none" />
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 transition-all duration-300 appearance-none [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="relative">
              <Users size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/30 pointer-events-none" />
              <select
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className="w-full bg-obsidian border border-white/10 text-white text-sm font-inter pl-11 pr-4 py-3.5 transition-all duration-300 appearance-none cursor-pointer [color-scheme:dark]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                  <option key={n} value={n} className="bg-obsidian text-white">
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-white text-obsidian text-xs font-inter tracking-[0.3em] uppercase hover:bg-gold-accent transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                  Processing
                </>
              ) : (
                'Confirm Reservation'
              )}
            </button>

            <p className="text-[10px] text-silver/30 text-center font-inter">
              By reserving, you agree to our cancellation policy. Reservations are subject to availability.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
