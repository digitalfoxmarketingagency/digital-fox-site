import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ChevronRight, Briefcase, Zap } from 'lucide-react';
import { getMascots, TRANSLATIONS } from '../data';

interface MeetTheFoxesProps {
  lang: 'en' | 'my';
}

export default function MeetTheFoxes({ lang }: MeetTheFoxesProps) {
  const [hoveredMascot, setHoveredMascot] = useState<string | null>(null);

  const MASCOTS = getMascots(lang);

  return (
    <section
      id="meet-foxes"
      className="relative py-24 bg-[#111111] border-b border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fox-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block mb-3">
            {TRANSLATIONS[lang].meetFoxesBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight">
            {TRANSLATIONS[lang].meetFoxesTitle}
          </h2>
          <p className="mt-4 font-body text-gray-400 text-sm sm:text-base">
            {TRANSLATIONS[lang].meetFoxesSubtitle}
          </p>
        </div>

        {/* Mascots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MASCOTS.map((mascot) => {
            const isHovered = hoveredMascot === mascot.id;
            return (
              <motion.div
                key={mascot.id}
                id={`mascot-card-${mascot.id}`}
                className="relative flex flex-col rounded-3xl p-6 bg-fox-light border border-white/10 overflow-hidden transition-all duration-300 hover:border-fox-gold/40 shadow-xl group"
                onMouseEnter={() => setHoveredMascot(mascot.id)}
                onMouseLeave={() => setHoveredMascot(null)}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Visual Glow Layer behind mascot */}
                <div 
                  className="absolute top-12 left-1/2 transform -translate-x-1/2 w-40 h-40 rounded-full blur-2xl opacity-10 transition-opacity duration-300 group-hover:opacity-20 pointer-events-none"
                  style={{ backgroundColor: mascot.accentColor }}
                />

                {/* Mascot Portrait Area */}
                <div className="relative h-48 flex items-center justify-center mb-6">
                  <img
                    id={`mascot-portrait-img-${mascot.id}`}
                    src={mascot.imageUrl}
                    alt={mascot.name}
                    className="h-full w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Accent ring */}
                  <div 
                    className="absolute inset-0 rounded-full border border-dashed border-white/5 opacity-50 group-hover:rotate-12 transition-transform duration-1000"
                    style={{ borderColor: `${mascot.accentColor}20` }}
                  />
                </div>

                {/* Info Text */}
                <div className="space-y-4 text-left flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-sans text-xl font-extrabold text-white tracking-tight group-hover:text-fox-gold transition-colors">
                      {mascot.name}
                    </h3>
                    <span 
                      className="inline-block font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded"
                      style={{ backgroundColor: `${mascot.accentColor}15`, color: mascot.accentColor }}
                    >
                      {mascot.role}
                    </span>
                  </div>

                  {/* Responsibilities list */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <span className="flex items-center space-x-1.5 font-mono text-[9px] text-gray-400 tracking-widest uppercase">
                      <Briefcase className="w-3.5 h-3.5 text-fox-gold" />
                      <span>{TRANSLATIONS[lang].meetFoxesResponsibilities}</span>
                    </span>
                    <ul className="space-y-1.5">
                      {mascot.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-gray-300">
                          <ChevronRight className="w-3 h-3 text-fox-gold shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Tag Cloud */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <span className="flex items-center space-x-1.5 font-mono text-[9px] text-gray-400 tracking-widest uppercase">
                      <Zap className="w-3.5 h-3.5 text-fox-gold animate-bounce" style={{ animationDuration: '3s' }} />
                      <span>{TRANSLATIONS[lang].meetFoxesSkillArsenal}</span>
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {mascot.skills.map((skill, idx) => (
                        <span 
                          key={idx}
                          className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom colored accent strip */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300" 
                  style={{ backgroundColor: mascot.accentColor, opacity: isHovered ? 1 : 0.2 }}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
