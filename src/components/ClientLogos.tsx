import { CLIENT_LOGOS, TRANSLATIONS } from '../data';

interface ClientLogosProps {
  lang: 'en' | 'my';
}

export default function ClientLogos({ lang }: ClientLogosProps) {
  // Triple the items to ensure seamless infinite scrolling loop coverage across wider monitors
  const duplicatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="client-logos"
      className="relative py-14 bg-[#0A0A0A] border-y border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase block">
          {TRANSLATIONS[lang].clientLogosSub}
        </span>
      </div>

      {/* Outer infinite track container with gradient masks */}
      <div className="relative w-full overflow-hidden">
        
        {/* Left & Right fade-out masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

        {/* Animated Row */}
        <div className="flex space-x-12 w-max animate-[scroll_30s_linear_infinite] hover:[animation-play-state:paused]">
          {duplicatedLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="flex items-center space-x-3 bg-white/[0.02] border border-white/5 hover:border-fox-gold/20 hover:bg-white/[0.04] px-6 py-3.5 rounded-xl transition-all duration-300"
            >
              {/* Dummy Stylized Logo Icon */}
              <div className="w-8 h-8 rounded-lg bg-fox-gold/10 flex items-center justify-center font-mono text-xs font-black text-fox-gold">
                {logo.initials}
              </div>
              <span className="font-sans text-sm font-semibold text-gray-300 whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Style block for the scroll animation */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-33.333% - 4rem)); }
        }
      `}</style>
    </section>
  );
}
