import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2, Trees, Building2, Map, Mountain, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { getWorlds, TRANSLATIONS } from '../data';

interface FoxJourneyProps {
  lang: 'en' | 'my';
}

export default function FoxJourney({ lang }: FoxJourneyProps) {
  const [activeWorldIdx, setActiveWorldIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const WORLDS = getWorlds(lang);
  const activeWorld = WORLDS[activeWorldIdx];

  // If index becomes out of bounds or when worlds re-renders, normalize it
  useEffect(() => {
    if (activeWorldIdx >= WORLDS.length) {
      setActiveWorldIdx(0);
    }
  }, [lang, WORLDS.length, activeWorldIdx]);

  const handleNext = () => {
    setActiveWorldIdx((prev) => (prev + 1) % WORLDS.length);
  };

  const handlePrev = () => {
    setActiveWorldIdx((prev) => (prev - 1 + WORLDS.length) % WORLDS.length);
  };

  // World icons for the glowing timeline
  const getWorldIcon = (id: number) => {
    switch (id) {
      case 1: return <Trees className="w-5 h-5" />;
      case 2: return <Building2 className="w-5 h-5" />;
      case 3: return <Map className="w-5 h-5" />;
      case 4: return <Mountain className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  // Safe split for visual node labels
  const getFirstNamePart = (name: string) => {
    return name.split(' ')[0] || '';
  };

  return (
    <section
      id="journey"
      className="relative min-h-screen py-24 flex flex-col justify-center overflow-hidden bg-[#111111] border-b border-white/5"
    >
      {/* Background World Specific Gradient Transitions */}
      <div className="absolute inset-0 z-0 transition-all duration-1000 ease-in-out">
        <div className={`absolute inset-0 bg-gradient-to-b ${activeWorld?.theme.bg || 'from-[#111111]'} opacity-80`} />
        <div className="absolute inset-0 bg-[#111111] opacity-60 mix-blend-multiply" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '32px 32px' 
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block mb-3">
            {TRANSLATIONS[lang].journeyBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight">
            {TRANSLATIONS[lang].journeyTitle}
          </h2>
          <p className="mt-4 font-body text-gray-400 text-sm sm:text-base leading-relaxed">
            {TRANSLATIONS[lang].journeySubtitle}
          </p>
        </div>

        {/* Glowing Path Connecting Timeline */}
        <div className="relative max-w-4xl mx-auto mb-16 px-4">
          {/* Background Path Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-white/10 -translate-y-1/2 z-0 rounded-full" />
          
          {/* Glowing active path connector */}
          <div 
            className="absolute top-1/2 left-0 h-[4px] bg-fox-gold -translate-y-1/2 z-0 rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_#F7B500]"
            style={{ 
              width: `${(activeWorldIdx / (WORLDS.length - 1)) * 100}%` 
            }}
          />

          {/* Timeline Nodes */}
          <div className="relative flex justify-between items-center z-10">
            {WORLDS.map((world, idx) => {
              const isActive = idx === activeWorldIdx;
              const isPassed = idx < activeWorldIdx;
              return (
                <button
                  key={world.id}
                  id={`journey-timeline-node-${world.id}`}
                  onClick={() => setActiveWorldIdx(idx)}
                  className="flex flex-col items-center group focus:outline-none cursor-pointer"
                >
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? 'bg-fox-gold text-fox-dark scale-125 border-4 border-white/20 shadow-[0_0_20px_rgba(247,181,0,0.6)]' 
                        : isPassed 
                          ? 'bg-fox-gold/80 text-fox-dark border-2 border-fox-gold' 
                          : 'bg-fox-gray text-gray-400 border-2 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {getWorldIcon(world.id)}
                  </div>
                  <span 
                    className={`mt-3 font-mono text-[10px] sm:text-xs font-semibold tracking-wider transition-all duration-300 ${
                      isActive ? 'text-fox-gold uppercase' : 'text-gray-500 group-hover:text-gray-300'
                    }`}
                  >
                    {TRANSLATIONS[lang].journeyWorld} {world.id}
                  </span>
                  <span 
                    className={`hidden sm:block font-sans text-xs font-bold mt-1 transition-all duration-300 ${
                      isActive ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    {getFirstNamePart(world.name)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* World Display Screen (Parallax Carousel) */}
        {activeWorld && (
          <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-fox-dark/80 backdrop-blur-xl shadow-2xl">
            
            {/* Section Indicator */}
            <div className="absolute top-6 left-8 font-mono text-[11px] text-gray-500 tracking-widest z-20 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-fox-gold" />
              <span>{TRANSLATIONS[lang].journeyActiveSector} // {activeWorld.name.toUpperCase()}</span>
            </div>

            <div className="absolute top-6 right-8 font-mono text-[11px] text-gray-500 tracking-widest z-20">
              [ {activeWorldIdx + 1} OF {WORLDS.length} ]
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeWorld.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 md:p-16 min-h-[500px]"
              >
                
                {/* Left Column: Mascot & Visual Elements */}
                <div className="lg:col-span-5 flex flex-col justify-center items-center relative order-2 lg:order-1 pt-6 lg:pt-0">
                  {/* Aura behind Mascot */}
                  <div className={`absolute w-60 h-60 rounded-full blur-3xl opacity-20 bg-fox-gold ${activeWorld.theme.glow}`} />

                  {/* Main Mascot Wrapper */}
                  <div className="relative z-10 w-60 sm:w-72 lg:w-full max-w-sm animate-float-slow">
                    <img
                      id={`journey-mascot-img-${activeWorld.id}`}
                      src={activeWorld.mascotImage}
                      alt={activeWorld.role}
                      className="w-full h-auto drop-shadow-[0_15px_30px_rgba(247,181,0,0.12)]"
                      referrerPolicy="no-referrer"
                    />

                    {/* World Specific floating badges to depict visual elements */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#111111] border border-white/10 rounded-xl px-4 py-1.5 shadow-lg flex items-center space-x-2">
                      <Sparkles className="w-3.5 h-3.5 text-fox-gold" />
                      <span className="font-mono text-[10px] text-white tracking-wider font-bold uppercase">
                        {activeWorld.role}
                      </span>
                    </div>
                  </div>

                  {/* Small footer depicting visual ingredients */}
                  <div className="mt-8 text-center max-w-xs relative z-10">
                    <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-2">
                      {TRANSLATIONS[lang].journeyVisualCoordinates}
                    </span>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {activeWorld.visualElements.map((elem, idx) => (
                        <span 
                          key={idx}
                          className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-400"
                        >
                          {elem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Text & Service Specifications */}
                <div className="lg:col-span-7 space-y-8 order-1 lg:order-2 text-left">
                  <div className="space-y-3">
                    <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${activeWorld.theme.accent}`}>
                      {TRANSLATIONS[lang].journeyWorld} {activeWorld.id} // {activeWorld.name}
                    </span>
                    <h3 className="font-sans text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                      {activeWorld.text}
                    </h3>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
                    <span className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                      {TRANSLATIONS[lang].meetFoxesResponsibilities}
                    </span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeWorld.services.map((srv, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-start space-x-3 group"
                        >
                          <CheckCircle2 className="w-5 h-5 text-fox-gold shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                          <span className="font-sans text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors">
                            {srv}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                    <button
                      id={`journey-explore-cta-${activeWorld.id}`}
                      onClick={() => {
                        // Scroll to contact form with preselected world service
                        const contactSection = document.getElementById('contact');
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' });
                          // Trigger dynamic selection
                          const selectEl = document.getElementById('contact-service-select') as HTMLSelectElement;
                          if (selectEl) {
                            selectEl.value = activeWorld.services[0] || '';
                            // Dispatch change event to sync React state
                            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
                          }
                        }
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-fox-gold hover:text-fox-dark text-white border border-white/10 hover:border-fox-gold font-sans font-bold text-sm transition-all duration-300 cursor-pointer"
                    >
                      <span>{TRANSLATIONS[lang].journeyRequestServices}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <span className="font-mono text-[10px] text-gray-500 max-w-xs text-center sm:text-left">
                      {TRANSLATIONS[lang].journeyNavigationTip}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute bottom-6 right-8 flex space-x-2 z-20">
              <button
                id="journey-prev-btn"
                onClick={handlePrev}
                className="p-3 rounded-full bg-white/5 hover:bg-fox-gold/15 border border-white/10 hover:border-fox-gold/40 text-gray-300 hover:text-fox-gold transition-all cursor-pointer"
                aria-label="Previous world"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="journey-next-btn"
                onClick={handleNext}
                className="p-3 rounded-full bg-white/5 hover:bg-fox-gold/15 border border-white/10 hover:border-fox-gold/40 text-gray-300 hover:text-fox-gold transition-all cursor-pointer"
                aria-label="Next world"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
