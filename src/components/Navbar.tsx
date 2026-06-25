import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../data';

interface NavbarProps {
  lang: 'en' | 'my';
  setLang: (lang: 'en' | 'my') => void;
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ lang, setLang, onScrollToSection, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: TRANSLATIONS[lang].home },
    { id: 'journey', label: TRANSLATIONS[lang].journey },
    { id: 'case-studies', label: TRANSLATIONS[lang].caseStudies },
    { id: 'work', label: TRANSLATIONS[lang].ourWork },
    { id: 'meet-foxes', label: TRANSLATIONS[lang].meetFoxes },
    { id: 'testimonials', label: TRANSLATIONS[lang].testimonials },
    { id: 'contact', label: TRANSLATIONS[lang].contactUs }
  ];

  const LanguageSwitcher = () => (
    <div id="lang-switcher" className="flex items-center bg-white/5 border border-white/10 rounded-full p-0.5 text-[11px]">
      <button
        id="btn-lang-en"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full font-mono font-bold transition-all duration-300 cursor-pointer ${
          lang === 'en' ? 'bg-fox-gold text-fox-dark shadow-sm' : 'text-gray-400 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        id="btn-lang-my"
        onClick={() => setLang('my')}
        className={`px-2.5 py-1 rounded-full font-sans font-bold text-[10px] transition-all duration-300 cursor-pointer ${
          lang === 'my' ? 'bg-fox-gold text-fox-dark shadow-sm' : 'text-gray-400 hover:text-white'
        }`}
      >
        မြန်မာ
      </button>
    </div>
  );

  return (
    <>
      <header
        id="main-nav-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#111111]/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              id="nav-logo-btn"
              onClick={() => onScrollToSection('hero')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-fox-gold/10 border border-fox-gold/20 overflow-hidden transition-all duration-300 group-hover:border-fox-gold">
                <span className="font-mono text-xl font-bold text-fox-gold group-hover:scale-110 transition-transform duration-300">DF</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-fox-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-left">
                <span className="block font-sans text-lg font-bold tracking-tight text-white group-hover:text-fox-gold transition-colors duration-300">
                  DIGITAL FOX
                </span>
                <span className="block font-mono text-[10px] tracking-wider text-gray-400 uppercase">
                  {TRANSLATIONS[lang].heroBadge}
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`desktop-nav-item-${item.id}`}
                    onClick={() => onScrollToSection(item.id)}
                    className={`px-3 py-1.5 rounded-full font-sans text-xs xl:text-sm font-medium transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'text-fox-gold bg-white/5'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Desktop Controls (Switcher + CTA) */}
            <div className="hidden lg:flex items-center space-x-4">
              <LanguageSwitcher />
              <button
                id="desktop-nav-cta"
                onClick={() => onScrollToSection('contact')}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-fox-gold hover:bg-fox-gold/90 text-fox-dark font-sans font-semibold text-xs xl:text-sm transition-all duration-300 shadow-lg shadow-fox-gold/20 hover:shadow-fox-gold/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{TRANSLATIONS[lang].freeConsultation}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Controls (Switcher + Burger) */}
            <div className="flex items-center space-x-3 lg:hidden">
              <LanguageSwitcher />
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[64px] z-40 lg:hidden bg-[#111111]/95 backdrop-blur-xl border-t border-white/5"
          >
            <nav id="mobile-nav" className="flex flex-col space-y-1 p-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-item-${item.id}`}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onScrollToSection(item.id);
                    }}
                    className={`w-full text-left px-5 py-3 rounded-xl font-sans text-base font-semibold transition-all duration-300 ${
                      isActive
                        ? 'text-fox-gold bg-white/5 border-l-2 border-fox-gold'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-6 border-t border-white/5">
                <button
                  id="mobile-nav-cta"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onScrollToSection('contact');
                  }}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-fox-gold hover:bg-fox-gold/90 text-fox-dark font-sans font-bold text-sm transition-all duration-300"
                >
                  <span>{TRANSLATIONS[lang].bookConsultation}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
