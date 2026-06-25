import { motion } from 'motion/react';
import { Sparkles, ArrowRight, MousePointerClick, Star } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface HeroProps {
  lang: 'en' | 'my';
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ lang, onScrollToSection }: HeroProps) {
  // Generate random particles
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * -10
  }));

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#111111] pt-24"
    >
      {/* Background Animated Moving Light Effects (Glows) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-fox-gold/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-fox-gold/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />
        
        {/* Futuristic subtle grid backdrop */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '24px 24px' 
          }} 
        />
      </div>

      {/* Subtle Floating Particles Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-fox-gold/40"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: ['0px', '-100px', '0px'],
              x: ['0px', '40px', '0px'],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Core Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column 1: Copywriting Text & CTAs */}
          <div className="lg:col-span-7 text-left space-y-8">
            
            {/* Agency Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-fox-gold animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-widest text-fox-gold uppercase">
                {TRANSLATIONS[lang].heroBadge}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-sans text-[10px] text-gray-400 font-medium">{TRANSLATIONS[lang].heroBadgeSub}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.2] text-white"
            >
              {TRANSLATIONS[lang].heroHeadline}{' '}
              <span className="relative inline-block mt-2 sm:mt-0">
                <span className="text-fox-gold">{TRANSLATIONS[lang].heroHeadlineAccent}</span>
                <span className="absolute left-0 bottom-1 w-full h-1 bg-fox-gold/20 rounded" />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed font-light"
            >
              {TRANSLATIONS[lang].heroSubheadline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <button
                id="hero-cta-consultation"
                onClick={() => onScrollToSection('contact')}
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-fox-gold hover:bg-fox-gold/90 text-fox-dark font-sans font-bold text-base transition-all duration-300 shadow-xl shadow-fox-gold/15 hover:shadow-fox-gold/30 hover:-translate-y-1 cursor-pointer"
              >
                <span>{TRANSLATIONS[lang].heroCtaFreeConsultation}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="hero-cta-work"
                onClick={() => onScrollToSection('work')}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 font-sans font-semibold text-base transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <span>{TRANSLATIONS[lang].heroCtaViewWork}</span>
              </button>
            </motion.div>

            {/* Highlights/Trust Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-8 flex items-center space-x-6 border-t border-white/5"
            >
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-fox-dark flex items-center justify-center text-[10px] font-bold">100+</div>
                <div className="w-8 h-8 rounded-full bg-amber-500 border-2 border-fox-dark flex items-center justify-center text-[10px] font-bold">Mandalay</div>
                <div className="w-8 h-8 rounded-full bg-fox-gold border-2 border-fox-dark flex items-center justify-center text-[10px] font-bold">Yangon</div>
              </div>
              <div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-fox-gold text-fox-gold" />
                  ))}
                  <span className="font-mono text-xs text-white font-bold ml-1">{TRANSLATIONS[lang].heroTrustBadgeStar}</span>
                </div>
                <span className="block font-mono text-[10px] text-gray-400">{TRANSLATIONS[lang].heroTrustBadgeSub}</span>
              </div>
            </motion.div>

          </div>

          {/* Column 2: Mascot Presentation */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-72 sm:w-80 md:w-96 lg:w-full max-w-sm"
            >
              {/* Outer Golden Aura Ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-fox-gold/20 via-transparent to-fox-gold/10 rounded-full blur-3xl animate-pulse" />
              
              {/* Spinning subtle mechanical glow decoration to signify modern/digital tech */}
              <div className="absolute -inset-4 border-2 border-dashed border-fox-gold/10 rounded-full animate-[spin_40s_linear_infinite]" />
              <div className="absolute -inset-10 border border-dotted border-fox-gold/5 rounded-full animate-[spin_60s_linear_infinite]" />

              {/* Float wrapper */}
              <div className="relative animate-float bg-white/[0.02] border border-white/5 rounded-3xl p-6 backdrop-blur-sm shadow-2xl">
                
                {/* Floating Tags */}
                <div className="absolute -top-4 -left-4 bg-fox-dark border border-fox-gold/30 rounded-xl px-3 py-1.5 shadow-lg flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-fox-gold animate-ping" />
                  <span className="font-mono text-[10px] text-fox-gold font-bold">{TRANSLATIONS[lang].heroMeetDigitalFox}</span>
                </div>

                <div className="absolute -bottom-4 -right-4 bg-fox-dark border border-white/10 rounded-xl px-4 py-2 shadow-lg">
                  <span className="block font-sans text-xs text-white font-bold">{TRANSLATIONS[lang].heroMascotShield}</span>
                  <span className="font-mono text-[9px] text-gray-400">{TRANSLATIONS[lang].heroMascotShieldSub}</span>
                </div>

                {/* Mascot Image */}
                <img
                  id="hero-mascot-img"
                  src="https://res.cloudinary.com/dgz0amdvk/image/upload/v1782239342/Fox_Mascot_Half_Body_emmu7p.svg"
                  alt="Digital Fox Mascot"
                  className="w-full h-auto drop-shadow-[0_15px_30px_rgba(247,181,0,0.15)] relative z-10"
                  referrerPolicy="no-referrer"
                />

                {/* Aesthetic corner accents */}
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/20 rounded-tr" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/20 rounded-bl" />
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Down mouse Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <button
          id="scroll-to-journey-btn"
          onClick={() => onScrollToSection('journey')}
          className="flex flex-col items-center space-y-2 opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        >
          <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
            {TRANSLATIONS[lang].heroBeginJourney}
          </span>
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-fox-gold"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </button>
      </div>
    </section>
  );
}
