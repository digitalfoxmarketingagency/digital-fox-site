import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FoxJourney from './components/FoxJourney';
import CaseStudies from './components/CaseStudies';
import OurWork from './components/OurWork';
import MeetTheFoxes from './components/MeetTheFoxes';
import ClientLogos from './components/ClientLogos';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'en' | 'my'>('en');
  const [activeSection, setActiveSection] = useState('hero');

  // Handle smooth scroll navigation
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Scroll active section tracking
  useEffect(() => {
    const sections = ['hero', 'journey', 'case-studies', 'work', 'meet-foxes', 'testimonials', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#111111] text-white selection:bg-fox-gold selection:text-fox-dark">
      
      {/* Premium Header Navigation */}
      <Navbar 
        lang={lang} 
        setLang={setLang} 
        onScrollToSection={handleScrollToSection} 
        activeSection={activeSection} 
      />

      {/* Main Flow Sections */}
      <main id="app-storytelling-main">
        
        {/* Section 1: Hero Landing */}
        <Hero lang={lang} onScrollToSection={handleScrollToSection} />

        {/* Section 2: Horizontal Worlds Journey Timeline */}
        <FoxJourney lang={lang} />

        {/* Section 3: Premium Case Studies */}
        <CaseStudies lang={lang} />

        {/* Section 4: Filterable Masonry Portfolio */}
        <OurWork lang={lang} />

        {/* Section 5: Meet The Foxes Crew */}
        <MeetTheFoxes lang={lang} />

        {/* Section 6: Infinite Brand Logo Carousel */}
        <ClientLogos lang={lang} />

        {/* Section 7: Video Playback Testimonial Slider */}
        <Testimonials lang={lang} />

        {/* Section 8: Consultation Inquiry Form & Submissions list */}
        <ContactForm lang={lang} />

      </main>

      {/* Global Story Footer */}
      <Footer lang={lang} onScrollToSection={handleScrollToSection} />
    </div>
  );
}
