export default function MarqueeStrip() {
  const items = [
    'Special Masala Dosa',
    '✦',
    'Authentic Irani Tea',
    '✦',
    'Premium Punjabi Thali',
    '✦',
    'URD Wada Idli Sambar',
    '✦',
    'Masala Chai',
    '✦',
    'Set Dosa',
    '✦',
    'Onion Pakoda',
    '✦',
    'Rice Plate with Roti',
    '✦',
  ];

  const content = items.join('   ');

  return (
    <div className="relative py-4 bg-charcoal border-y border-white/[0.04] overflow-hidden">
      <div className="flex whitespace-nowrap animate-[scroll_30s_linear_infinite]">
        <span className="font-cormorant text-lg text-silver/20 tracking-wider mx-4 italic">
          {content}
        </span>
        <span className="font-cormorant text-lg text-silver/20 tracking-wider mx-4 italic">
          {content}
        </span>
        <span className="font-cormorant text-lg text-silver/20 tracking-wider mx-4 italic">
          {content}
        </span>
        <span className="font-cormorant text-lg text-silver/20 tracking-wider mx-4 italic">
          {content}
        </span>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
