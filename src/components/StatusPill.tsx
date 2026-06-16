import { useState, useEffect } from 'react';

export default function StatusPill() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const totalMinutes = hours * 60 + minutes;

      // Open from 7:00 AM (420 min) to 10:30 PM (1350 min)
      const openTime = 7 * 60; // 7:00 AM
      const closeTime = 22 * 60 + 30; // 10:30 PM

      setIsOpen(totalMinutes >= openTime && totalMinutes < closeTime);
      setCurrentTime(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5">
      <div className="relative flex items-center justify-center">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            isOpen ? 'bg-green-500 status-glow' : 'bg-red-500'
          }`}
        />
        {isOpen && (
          <div className="absolute w-2.5 h-2.5 rounded-full bg-green-500 animate-ping opacity-40" />
        )}
      </div>
      <span className="text-xs font-inter tracking-widest uppercase text-silver">
        {isOpen ? 'Open Now' : 'Closed'}
      </span>
      <span className="text-xs text-platinum/50 font-inter">{currentTime}</span>
    </div>
  );
}
