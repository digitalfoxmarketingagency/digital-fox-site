import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ExternalLink, Sparkles } from 'lucide-react';
import { getWorkItems, TRANSLATIONS } from '../data';

type CategoryType = 'All' | 'Branding' | 'Social Media' | 'Video Production' | 'Website Design';

interface OurWorkProps {
  lang: 'en' | 'my';
}

export default function OurWork({ lang }: OurWorkProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');

  const WORK_ITEMS = getWorkItems(lang);

  const categories: CategoryType[] = ['All', 'Branding', 'Social Media', 'Video Production', 'Website Design'];

  const categoryLabels: Record<CategoryType, string> = {
    All: lang === 'en' ? 'All' : 'အားလုံး',
    Branding: lang === 'en' ? 'Branding' : 'အမှတ်တံဆိပ်ပြုလုပ်ခြင်း',
    'Social Media': lang === 'en' ? 'Social Media' : 'ဆိုရှယ်မီဒီယာ',
    'Video Production': lang === 'en' ? 'Video Production' : 'ဗီဒီယိုထုတ်လုပ်ရေး',
    'Website Design': lang === 'en' ? 'Website Design' : 'ဝက်ဘ်ဆိုက်ဒီဇိုင်း'
  };

  const filteredItems = selectedCategory === 'All'
    ? WORK_ITEMS
    : WORK_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section
      id="work"
      className="relative py-24 bg-[#111111] border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block mb-3">
            {TRANSLATIONS[lang].ourWorkBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight">
            {TRANSLATIONS[lang].ourWorkTitle}
          </h2>
          <p className="mt-4 font-body text-gray-400 text-sm sm:text-base">
            {TRANSLATIONS[lang].ourWorkSubtitle}
          </p>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`portfolio-filter-btn-${cat.toLowerCase().replace(' ', '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-fox-gold text-fox-dark shadow-lg shadow-fox-gold/15'
                  : 'bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Masonry-Inspired Grid with Layout Animations */}
        <motion.div 
          layout 
          id="portfolio-masonry-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                id={`portfolio-item-card-${item.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative overflow-hidden rounded-2xl bg-fox-light border border-white/10 group aspect-[4/5] flex flex-col justify-end"
              >
                {/* Background Image */}
                <img
                  id={`portfolio-item-img-${item.id}`}
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-fox-dark via-fox-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Action Hover Reveal */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20">
                  <div className="p-3 rounded-full bg-fox-gold text-fox-dark shadow-lg">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                {/* Visual Glow Ornament on Hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-fox-gold/30 rounded-2xl pointer-events-none z-20 transition-all duration-300" />

                {/* Info Text Overlay */}
                <div className="relative z-10 p-6 space-y-2 text-left">
                  <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded bg-white/10 text-fox-gold font-mono text-[9px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{categoryLabels[item.category as CategoryType] || item.category}</span>
                  </span>
                  
                  <h3 className="font-sans text-base sm:text-lg font-bold text-white tracking-tight leading-snug group-hover:text-fox-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="font-mono text-[10px] text-gray-400">
                    {TRANSLATIONS[lang].ourWorkClient} {item.client}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state safeguard */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-gray-500 text-sm">{TRANSLATIONS[lang].ourWorkNoItems}</p>
          </div>
        )}

      </div>
    </section>
  );
}
