import { ArrowUp, Sparkles, Phone, Mail, MapPin } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  lang: 'en' | 'my';
}

export default function Footer({ onScrollToSection, lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#0B0B0B] border-t border-white/5 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand pitch */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-fox-gold/10 border border-fox-gold/20 flex items-center justify-center">
                <span className="font-mono text-lg font-bold text-fox-gold">DF</span>
              </div>
              <div>
                <span className="block font-sans text-base font-bold tracking-tight text-white">
                  DIGITAL FOX
                </span>
                <span className="block font-mono text-[9px] tracking-wider text-gray-500 uppercase">
                  {lang === 'en' ? 'STORYTELLING AGENCY' : 'ပုံပြောခြင်းအေဂျင်စီ'}
                </span>
              </div>
            </div>

            <p className="font-body text-xs sm:text-sm text-gray-400 leading-relaxed">
              {TRANSLATIONS[lang].footerPitch}
            </p>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-fox-gold" />
              <span className="font-mono text-[9px] text-gray-300 font-bold uppercase tracking-wider">
                {TRANSLATIONS[lang].footerBadge}
              </span>
            </div>
          </div>

          {/* Column 2: Quick navigation */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">
              {TRANSLATIONS[lang].footerJourneyTracks}
            </h4>
            <ul className="space-y-2">
              {[
                { id: 'hero', label: TRANSLATIONS[lang].footerHomeBase },
                { id: 'journey', label: TRANSLATIONS[lang].footerFourWorlds },
                { id: 'case-studies', label: TRANSLATIONS[lang].footerSuccessSheets },
                { id: 'work', label: TRANSLATIONS[lang].footerVisualPortfolio },
                { id: 'meet-foxes', label: TRANSLATIONS[lang].footerCreativeCrew }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    id={`footer-nav-link-${item.id}`}
                    onClick={() => onScrollToSection(item.id)}
                    className="font-body text-xs sm:text-sm text-gray-400 hover:text-fox-gold transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact coordinate summary */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">
              {TRANSLATIONS[lang].footerAgencyCoordinates}
            </h4>
            <ul className="space-y-3 font-body text-xs sm:text-sm text-gray-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-fox-gold shrink-0 mt-0.5" />
                <span>{TRANSLATIONS[lang].footerNo125}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-fox-gold shrink-0" />
                <span>+95 9 797 222345</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-fox-gold shrink-0" />
                <span>hello@digitalfox.agency</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter or Mission pitch */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">
              {TRANSLATIONS[lang].footerAgencyMission}
            </h4>
            <p className="font-body text-xs sm:text-sm text-gray-400 leading-relaxed">
              {TRANSLATIONS[lang].footerMissionText}
            </p>
          </div>

        </div>

        {/* Bottom copyright & accessibility */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-mono text-[10px] text-gray-500">
              &copy; {currentYear} Digital Fox Marketing Agency. {lang === 'en' ? 'All Rights Reserved.' : 'မူပိုင်ခွင့်အားလုံး ရရှိပြီးဖြစ်သည်။'}
            </p>
            <p className="font-mono text-[9px] text-gray-600">
              {lang === 'en' ? 'Yangon & Mandalay, Myanmar. WCAG 2.1 AA Compliant Layout.' : 'ရန်ကုန်နှင့် မန္တလေး၊ မြန်မာနိုင်ငံ။ WCAG 2.1 AA စံနှုန်းညီ ဒီဇိုင်း။'}
            </p>
          </div>

          {/* Scroll to Top */}
          <button
            id="footer-back-to-top"
            onClick={() => onScrollToSection('hero')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-fox-gold/25 border border-white/10 hover:border-fox-gold text-gray-400 hover:text-fox-gold transition-all duration-300 cursor-pointer"
            aria-label="Back to top of page"
          >
            <span className="font-mono text-[10px] uppercase font-bold tracking-wider">{TRANSLATIONS[lang].footerBackToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
