import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, Play, X, Volume2, Pause, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { getTestimonials, TRANSLATIONS } from '../data';

interface TestimonialsProps {
  lang: 'en' | 'my';
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const TESTIMONIALS = getTestimonials(lang);
  const [activeVideoClient, setActiveVideoClient] = useState<typeof TESTIMONIALS[0] | null>(null);
  const [isPlayingSim, setIsPlayingSim] = useState(true);
  const [simProgress, setSimProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto sliding carousel logic
  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [TESTIMONIALS.length]);

  // Keep index within bounds if language switches
  useEffect(() => {
    if (activeIdx >= TESTIMONIALS.length) {
      setActiveIdx(0);
    }
  }, [lang, TESTIMONIALS.length, activeIdx]);

  const startAutoSlide = () => {
    stopAutoSlide();
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
  };

  const stopAutoSlide = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  // Video progress simulator loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeVideoClient && isPlayingSim) {
      interval = setInterval(() => {
        setSimProgress((prev) => {
          if (prev >= 100) {
            return 0; // loop
          }
          return prev + 1;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [activeVideoClient, isPlayingSim]);

  const handleNext = () => {
    stopAutoSlide();
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    startAutoSlide();
  };

  const handlePrev = () => {
    stopAutoSlide();
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    startAutoSlide();
  };

  const videoReviewLabel = lang === 'en' ? 'Video Review' : 'ဗီဒီယိုသုံးသပ်ချက်';
  const voiceOverLabel = lang === 'en' ? 'LIVE VOICE OVER' : 'အသံဖြင့် တိုက်ရိုက်ဖတ်ပြခြင်း';
  const liveTranscribingLabel = lang === 'en' ? 'Live Transcribing' : 'တိုက်ရိုက် စာတန်းထိုးခြင်း';
  const caseFilmLabel = lang === 'en' ? 'Case Film' : 'သုံးသပ်ချက်မှတ်တမ်း';

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-[#111111] border-b border-white/5 overflow-hidden"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-fox-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-fox-gold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block mb-3">
            {TRANSLATIONS[lang].testimonialsBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight">
            {TRANSLATIONS[lang].testimonialsTitle}
          </h2>
          <p className="mt-4 font-body text-gray-400 text-sm sm:text-base">
            {TRANSLATIONS[lang].testimonialsSubtitle}
          </p>
        </div>

        {/* Carousel container */}
        <div className="relative max-w-4xl mx-auto px-4">
          <AnimatePresence mode="wait">
            {TESTIMONIALS[activeIdx] && (
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.5 }}
                className="glass-panel-gold rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center"
              >
                
                {/* Glass accent quote mark */}
                <div className="absolute top-6 right-8 text-fox-gold/10">
                  <Quote className="w-24 h-24 stroke-[1.5px]" />
                </div>

                {/* Video Thumbnail Cover */}
                <div className="w-full md:w-1/3 shrink-0 relative rounded-2xl overflow-hidden aspect-video md:aspect-square group border border-white/10">
                  <img
                    id={`testimonial-thumb-${TESTIMONIALS[activeIdx].id}`}
                    src={TESTIMONIALS[activeIdx].videoPlaceholder}
                    alt={TESTIMONIALS[activeIdx].name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <button
                      id={`testimonial-play-btn-${TESTIMONIALS[activeIdx].id}`}
                      onClick={() => {
                        setSimProgress(0);
                        setIsPlayingSim(true);
                        setActiveVideoClient(TESTIMONIALS[activeIdx]);
                      }}
                      className="p-4 rounded-full bg-fox-gold text-fox-dark scale-90 hover:scale-100 transition-transform shadow-lg shadow-fox-gold/20 flex items-center justify-center cursor-pointer"
                      aria-label="Play Video Testimonial"
                    >
                      <Play className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-fox-dark/80 backdrop-blur px-2.5 py-1 rounded-md border border-white/10">
                    <span className="font-mono text-[9px] text-fox-gold uppercase tracking-wider font-semibold">{videoReviewLabel}</span>
                  </div>
                </div>

                {/* Text review copy */}
                <div className="space-y-6 text-left flex-grow">
                  {/* Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(TESTIMONIALS[activeIdx].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-fox-gold text-fox-gold" />
                    ))}
                  </div>

                  <blockquote className="font-body text-base sm:text-lg text-gray-200 leading-relaxed italic">
                    &ldquo;{TESTIMONIALS[activeIdx].text}&rdquo;
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={TESTIMONIALS[activeIdx].avatar}
                      alt={TESTIMONIALS[activeIdx].name}
                      className="w-12 h-12 rounded-full border-2 border-fox-gold object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <cite className="not-italic font-sans text-base font-bold text-white block">
                        {TESTIMONIALS[activeIdx].name}
                      </cite>
                      <span className="font-mono text-xs text-gray-400">
                        {TESTIMONIALS[activeIdx].role}, {TESTIMONIALS[activeIdx].company}
                      </span>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* Indicators & Manual Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex space-x-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  id={`testimonial-carousel-dot-${idx}`}
                  onClick={() => {
                    stopAutoSlide();
                    setActiveIdx(idx);
                    startAutoSlide();
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIdx === idx ? 'w-8 bg-fox-gold' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex space-x-2">
              <button
                id="testimonial-prev-arrow"
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white/5 hover:bg-fox-gold/10 border border-white/10 text-gray-300 hover:text-fox-gold transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="testimonial-next-arrow"
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white/5 hover:bg-fox-gold/10 border border-white/10 text-gray-300 hover:text-fox-gold transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Testimonial Playback Simulator Modal */}
      <AnimatePresence>
        {activeVideoClient && (
          <motion.div
            id="testimonial-video-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          >
            <motion.div
              id="testimonial-video-player"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl rounded-3xl bg-[#111111] border border-white/10 overflow-hidden shadow-2xl flex flex-col"
            >
              
              {/* Close Button */}
              <button
                id="video-modal-close-btn"
                onClick={() => setActiveVideoClient(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/60 text-gray-400 hover:text-white hover:bg-black/80 border border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Screen Space */}
              <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
                {/* Background Video Frame placeholder */}
                <img
                  id="simulated-video-bg-img"
                  src={activeVideoClient.videoPlaceholder}
                  alt={activeVideoClient.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />

                {/* SCANLINE EFFECTS for TV/Digital Studio feel */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none" />

                {/* Subtitle Teleprompter overlay */}
                <div className="absolute bottom-12 left-6 right-6 z-20 text-center bg-black/70 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                  <span className="block font-mono text-[9px] text-fox-gold font-bold uppercase tracking-wider mb-1">{voiceOverLabel}</span>
                  <p className="font-sans text-sm sm:text-base text-white font-medium">
                    {lang === 'en' ? (
                      simProgress < 30 ? (
                        `Hello, I am ${activeVideoClient.name} from ${activeVideoClient.company}. Working with Digital Fox transformed our operations.`
                      ) : simProgress < 70 ? (
                        `Their customized approach targeting local Myanmar customers directly boosted walk-ins and physical bookings by over 300%.`
                      ) : (
                        `The return on investment was outstanding. I recommend any local Myanmar business to book a consultation today!`
                      )
                    ) : (
                      simProgress < 30 ? (
                        `မင်္ဂလာပါ၊ ကျွန်တော်/မကတော့ ${activeVideoClient.company} မှ ${activeVideoClient.name} ဖြစ်ပါတယ်။ Digital Fox နဲ့ လက်တွဲလုပ်ကိုင်ခဲ့တာဟာ ကျွန်တော်တို့လုပ်ငန်းကို များစွာပြောင်းလဲစေခဲ့ပါတယ်။`
                      ) : simProgress < 70 ? (
                        `မြန်မာနိုင်ငံက ဒေသတွင်းဝယ်ယူသူတွေကို ပစ်မှတ်ထားတဲ့ သူတို့ရဲ့ စိတ်ကြိုက်ဗျူဟာတွေကြောင့် ဆိုင်ကို လူကိုယ်တိုင်လာရောက်သူနဲ့ ကြိုတင်စာရင်းသွင်းမှုတွေကို ၃၀၀% ကျော်အထိ တိုးတက်စေခဲ့ပါတယ်။`
                      ) : (
                        `ရင်းနှီးမြှုပ်နှံမှုအတွက် ပြန်လည်ရရှိတဲ့ ရလဒ်က အလွန်ကောင်းမွန်ပါတယ်။ မြန်မာ့လုပ်ငန်းရှင်အားလုံးကို ဒီနေ့ပဲ ဆွေးနွေးတိုင်ပင်ဖို့ အကြံပြုလိုပါတယ်။`
                      )
                    )}
                  </p>
                </div>

                {/* Audio waves visualizer to represent voice activity */}
                <div className="absolute top-4 left-4 z-20 flex items-center space-x-1.5 bg-black/50 px-3 py-1.5 rounded-full border border-white/10">
                  <Volume2 className="w-3.5 h-3.5 text-fox-gold animate-pulse" />
                  <div className="flex items-end space-x-0.5 h-3">
                    <span className="w-0.5 bg-fox-gold rounded-full transition-all" style={{ height: isPlayingSim ? `${Math.sin(simProgress) * 6 + 6}px` : '2px' }} />
                    <span className="w-0.5 bg-fox-gold rounded-full transition-all" style={{ height: isPlayingSim ? `${Math.cos(simProgress) * 8 + 8}px` : '2px' }} />
                    <span className="w-0.5 bg-fox-gold rounded-full transition-all" style={{ height: isPlayingSim ? `${Math.sin(simProgress + 2) * 5 + 5}px` : '2px' }} />
                    <span className="w-0.5 bg-fox-gold rounded-full transition-all" style={{ height: isPlayingSim ? `${Math.cos(simProgress + 1) * 7 + 7}px` : '2px' }} />
                  </div>
                  <span className="font-mono text-[9px] text-gray-300 uppercase">{liveTranscribingLabel}</span>
                </div>

                {/* Play/Pause state overlay */}
                <AnimatePresence>
                  {!isPlayingSim && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute z-20 p-5 rounded-full bg-black/80 text-fox-gold border border-fox-gold/20"
                    >
                      <Play className="w-8 h-8 fill-current" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Player Controls Bar */}
              <div className="p-4 sm:p-6 bg-fox-dark border-t border-white/5 flex flex-col space-y-4">
                {/* Timeline Slider Progress */}
                <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 bottom-0 bg-fox-gold shadow-[0_0_8px_#F7B500] transition-all"
                    style={{ width: `${simProgress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      id="video-modal-play-pause-btn"
                      onClick={() => setIsPlayingSim(!isPlayingSim)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                    >
                      {isPlayingSim ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <div>
                      <span className="font-sans text-sm font-bold text-white block leading-none">
                        {activeVideoClient.name}
                      </span>
                      <span className="font-mono text-[10px] text-gray-400">
                        {activeVideoClient.company} {caseFilmLabel}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-fox-gold">
                    0:{simProgress < 10 ? `0${Math.floor(simProgress / 10)}` : Math.floor(simProgress / 10)} / 0:10
                  </span>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
