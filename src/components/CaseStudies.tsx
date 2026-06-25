import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, TrendingUp, Award, Sparkles, BookOpen } from 'lucide-react';
import { getCaseStudies, TRANSLATIONS } from '../data';

interface CaseStudiesProps {
  lang: 'en' | 'my';
}

export default function CaseStudies({ lang }: CaseStudiesProps) {
  const [hoveredIdx, setHoveredIdx] = useState<string | null>(null);
  const [activeTabMap, setActiveTabMap] = useState<Record<string, 'challenge' | 'strategy' | 'results'>>({
    dental: 'challenge',
    'beauty-spa': 'challenge',
    restaurant: 'challenge',
    automotive: 'challenge'
  });

  const CASE_STUDIES = getCaseStudies(lang);

  const handleTabChange = (id: string, tab: 'challenge' | 'strategy' | 'results') => {
    setActiveTabMap((prev) => ({ ...prev, [id]: tab }));
  };

  const tabLabels = {
    challenge: lang === 'en' ? 'Challenge' : 'စိန်ခေါ်မှု',
    strategy: lang === 'en' ? 'Strategy' : 'မဟာဗျူဟာ',
    results: lang === 'en' ? 'Results' : 'ရလဒ်များ'
  };

  return (
    <section
      id="case-studies"
      className="relative py-24 bg-[#111111] border-b border-white/5"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-fox-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="text-left max-w-2xl">
            <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block mb-3">
              {TRANSLATIONS[lang].caseStudiesBadge}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight">
              {TRANSLATIONS[lang].caseStudiesTitle}
            </h2>
            <p className="mt-4 font-body text-gray-400 text-sm sm:text-base">
              {TRANSLATIONS[lang].caseStudiesSubtitle}
            </p>
          </div>
          <div className="flex items-center space-x-2 font-mono text-xs text-gray-500 bg-white/5 px-4 py-2 rounded-full border border-white/5 shrink-0 self-start md:self-auto">
            <Award className="w-4 h-4 text-fox-gold" />
            <span>{TRANSLATIONS[lang].caseStudiesFramework}</span>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES.map((study) => {
            const activeTab = activeTabMap[study.id] || 'challenge';
            const isHovered = hoveredIdx === study.id;

            return (
              <motion.div
                key={study.id}
                id={`case-study-card-${study.id}`}
                className="relative flex flex-col rounded-3xl overflow-hidden bg-fox-light border border-white/10 transition-all duration-300 hover:border-fox-gold/30 shadow-xl group"
                onMouseEnter={() => setHoveredIdx(study.id)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header Image & Metric Overlay */}
                <div className="relative h-60 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-fox-light via-transparent to-transparent z-10" />
                  <img
                    id={`case-study-img-${study.id}`}
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 z-20 font-mono text-[10px] uppercase font-bold tracking-widest bg-fox-gold text-fox-dark px-3 py-1.5 rounded-md">
                    {study.industry}
                  </span>

                  {/* Impact Metric Badge */}
                  <div className="absolute bottom-4 right-4 z-20 glass-panel px-5 py-3 rounded-2xl border border-white/20 flex flex-col items-center">
                    <span className="font-sans text-2xl font-black text-fox-gold leading-none">
                      {study.metric}
                    </span>
                    <span className="font-mono text-[9px] text-gray-300 tracking-wider uppercase mt-1">
                      {study.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div className="space-y-6">
                    <div>
                      <span className="font-mono text-[10px] text-gray-500 tracking-widest block uppercase">
                        {TRANSLATIONS[lang].caseStudiesClientPortfolio}
                      </span>
                      <h3 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mt-1 group-hover:text-fox-gold transition-colors duration-300">
                        {study.title}
                      </h3>
                    </div>

                    {/* Interactive Tab Swapping for Challenge, Strategy, Results */}
                    <div className="flex border-b border-white/5 pb-1">
                      {(['challenge', 'strategy', 'results'] as const).map((tab) => (
                        <button
                          key={tab}
                          id={`case-study-${study.id}-tab-${tab}`}
                          onClick={() => handleTabChange(study.id, tab)}
                          className={`flex-1 py-2 font-mono text-xs font-semibold uppercase tracking-wider border-b-2 transition-all duration-300 cursor-pointer ${
                            activeTab === tab
                              ? 'text-fox-gold border-fox-gold'
                              : 'text-gray-500 border-transparent hover:text-gray-300'
                          }`}
                        >
                          {tabLabels[tab]}
                        </button>
                      ))}
                    </div>

                    {/* Tab Details Box */}
                    <div className="min-h-[110px] flex items-center">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="font-body text-sm sm:text-base text-gray-300 leading-relaxed"
                        >
                          {activeTab === 'challenge' && (
                            <p>
                              <strong className="text-white block font-sans text-xs uppercase tracking-wider mb-1 font-bold">{TRANSLATIONS[lang].caseStudiesObstacle}</strong>
                              {study.challenge}
                            </p>
                          )}
                          {activeTab === 'strategy' && (
                            <p>
                              <strong className="text-white block font-sans text-xs uppercase tracking-wider mb-1 font-bold font-mono">{TRANSLATIONS[lang].caseStudiesApproach}</strong>
                              {study.strategy}
                            </p>
                          )}
                          {activeTab === 'results' && (
                            <p className="text-emerald-300">
                              <strong className="text-white block font-sans text-xs uppercase tracking-wider mb-1 font-bold font-mono">{TRANSLATIONS[lang].caseStudiesOutcome}</strong>
                              {study.results}
                            </p>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Card Bottom / Hover Insight */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-gray-500 group-hover:text-fox-gold transition-colors duration-300">
                      <BookOpen className="w-4 h-4" />
                      <span className="font-mono text-[10px] tracking-wider uppercase">{TRANSLATIONS[lang].caseStudiesInteractiveSheet}</span>
                    </div>
                    
                    <button
                      id={`case-study-action-${study.id}`}
                      onClick={() => {
                        const contactSection = document.getElementById('contact');
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' });
                          const selectEl = document.getElementById('contact-service-select') as HTMLSelectElement;
                          if (selectEl) {
                            selectEl.value = 'Brand Identity & Positioning';
                            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
                          }
                        }
                      }}
                      className="inline-flex items-center space-x-1.5 font-sans text-xs font-bold text-white hover:text-fox-gold transition-colors duration-300 group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>{TRANSLATIONS[lang].caseStudiesReplicate}</span>
                      <TrendingUp className="w-4 h-4 text-fox-gold" />
                    </button>
                  </div>
                </div>

                {/* Left golden edge glow on hover */}
                <div className={`absolute left-0 top-0 bottom-0 w-[3px] bg-fox-gold transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
