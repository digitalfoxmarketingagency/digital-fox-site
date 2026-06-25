import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Calendar, Check, Send, Award, Trash2, Smile } from 'lucide-react';
import { Inquiry } from '../types';
import { TRANSLATIONS } from '../data';

interface ContactFormProps {
  lang: 'en' | 'my';
}

export default function ContactForm({ lang }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    serviceNeeded: 'Brand Identity & Positioning'
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Load inquiries on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('digital_fox_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading inquiries', e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Quick validation
    if (!formData.name.trim() || !formData.businessName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMsg(TRANSLATIONS[lang].contactFormError);
      return;
    }

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      businessName: formData.businessName,
      phone: formData.phone,
      email: formData.email,
      serviceNeeded: formData.serviceNeeded,
      timestamp: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'my-MM', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('digital_fox_inquiries', JSON.stringify(updated));

    setIsSubmitted(true);
    setFormData({
      name: '',
      businessName: '',
      phone: '',
      email: '',
      serviceNeeded: 'Brand Identity & Positioning'
    });

    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem('digital_fox_inquiries', JSON.stringify(updated));
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Copywriting Content */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-fox-gold uppercase tracking-widest block">
                {TRANSLATIONS[lang].contactBadge}
              </span>
              <h2 className="font-sans text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {TRANSLATIONS[lang].contactTitle}
              </h2>
            </div>

            <p className="font-body text-gray-400 text-sm sm:text-base leading-relaxed">
              {TRANSLATIONS[lang].contactSubtitle}
            </p>

            {/* Quick Benefits Checklist */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-full bg-fox-gold/15 text-fox-gold">
                  <Check className="w-4 h-4" />
                </div>
                <span className="font-sans text-sm text-gray-200">{TRANSLATIONS[lang].contactCheck1}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-full bg-fox-gold/15 text-fox-gold">
                  <Check className="w-4 h-4" />
                </div>
                <span className="font-sans text-sm text-gray-200">{TRANSLATIONS[lang].contactCheck2}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-full bg-fox-gold/15 text-fox-gold">
                  <Check className="w-4 h-4" />
                </div>
                <span className="font-sans text-sm text-gray-200">{TRANSLATIONS[lang].contactCheck3}</span>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-3 pt-6">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-4 h-4 text-fox-gold" />
                <span className="font-mono text-xs">+95 9 797 222345</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-4 h-4 text-fox-gold" />
                <span className="font-mono text-xs">hello@digitalfox.agency</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Calendar className="w-4 h-4 text-fox-gold" />
                <span className="font-mono text-xs">Mon - Fri: 9:00 AM - 6:00 PM MMT</span>
              </div>
            </div>
          </div>

          {/* Column 2: Lead Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-fox-gold" />

              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-6">
                {TRANSLATIONS[lang].contactFormTitle}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 font-sans text-xs">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="contact-name-input" className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                      {TRANSLATIONS[lang].contactLabelName}
                    </label>
                    <input
                      id="contact-name-input"
                      type="text"
                      name="name"
                      placeholder={lang === 'en' ? 'e.g. Ko Phyo' : 'ဥပမာ - ကိုဖြိုး'}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-fox-gold transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-biz-input" className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                      {TRANSLATIONS[lang].contactLabelBizName}
                    </label>
                    <input
                      id="contact-biz-input"
                      type="text"
                      name="businessName"
                      placeholder={lang === 'en' ? 'e.g. Luxe Aura Spa' : 'ဥပမာ - Luxe Aura အလှပြင်ဆိုင်'}
                      value={formData.businessName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-fox-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="contact-phone-input" className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                      {TRANSLATIONS[lang].contactLabelPhone}
                    </label>
                    <input
                      id="contact-phone-input"
                      type="tel"
                      name="phone"
                      placeholder="e.g. 09797222345"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-fox-gold transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-email-input" className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                      {TRANSLATIONS[lang].contactLabelEmail}
                    </label>
                    <input
                      id="contact-email-input"
                      type="email"
                      name="email"
                      placeholder="e.g. phyo@luxeaura.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-fox-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-service-select" className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                    {TRANSLATIONS[lang].contactLabelService}
                  </label>
                  <select
                    id="contact-service-select"
                    name="serviceNeeded"
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-fox-gold transition-colors cursor-pointer"
                  >
                    <option value="Brand Identity & Positioning">
                      {lang === 'en' ? 'Brand Identity & Positioning' : 'အမှတ်တံဆိပ်ပြုလုပ်ခြင်းနှင့် နေရာယူခြင်း'}
                    </option>
                    <option value="Facebook Marketing Strategy">
                      {lang === 'en' ? 'Facebook Marketing Strategy' : 'Facebook စျေးကွက်ရှာဖွေရေးမဟာဗျူဟာ'}
                    </option>
                    <option value="TikTok Video Production">
                      {lang === 'en' ? 'TikTok Video Production' : 'TikTok ဗီဒီယိုထုတ်လုပ်ရေး'}
                    </option>
                    <option value="Google Maps & Local SEO">
                      {lang === 'en' ? 'Google Maps & Local SEO' : 'Google Maps နှင့် ဒေသတွင်း SEO'}
                    </option>
                    <option value="Website Design & E-Commerce">
                      {lang === 'en' ? 'Website Design & E-Commerce' : 'ဝက်ဘ်ဆိုက်ဒီဇိုင်းနှင့် E-Commerce'}
                    </option>
                  </select>
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl bg-fox-gold hover:bg-fox-gold/90 text-fox-dark font-sans font-bold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-fox-gold/10 hover:shadow-fox-gold/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{TRANSLATIONS[lang].contactSubmitBtn}</span>
                </button>
              </form>

              {/* Success Alert */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-x-6 bottom-6 p-4 rounded-2xl bg-emerald-950/90 backdrop-blur border border-emerald-500/30 text-emerald-300 text-sm font-sans flex items-center space-x-3 shadow-2xl z-20"
                  >
                    <div className="p-2 rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-white font-bold">{TRANSLATIONS[lang].contactSuccessTitle}</strong>
                      <span>{TRANSLATIONS[lang].contactSuccessSub}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Real-time Local Bookings Sandbox display for the user */}
        {inquiries.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/5 text-left">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="font-mono text-[9px] text-fox-gold font-bold uppercase tracking-wider block">Sandbox Mode Active</span>
                <h4 className="font-sans text-lg font-bold text-white flex items-center space-x-2">
                  <Smile className="w-5 h-5 text-fox-gold" />
                  <span>{TRANSLATIONS[lang].contactSandboxTitle}</span>
                </h4>
              </div>
              <span className="font-mono text-[10px] text-gray-500">SAVED IN LOCALSTORAGE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inquiries.map((inq) => (
                <div 
                  key={inq.id}
                  className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl relative group hover:border-white/10 transition-colors"
                >
                  <button
                    id={`delete-inquiry-${inq.id}`}
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="absolute top-4 right-4 p-1.5 rounded-md bg-white/5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    aria-label="Remove inquiry record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="space-y-3">
                    <div>
                      <span className="font-mono text-[9px] text-gray-500 uppercase">{inq.timestamp}</span>
                      <h5 className="font-sans text-sm font-bold text-white mt-0.5">{inq.name}</h5>
                      <span className="font-sans text-xs text-fox-gold">{inq.businessName}</span>
                    </div>

                    <div className="space-y-1 text-xs text-gray-400 pt-2 border-t border-white/5">
                      <p><strong>{lang === 'en' ? 'Service:' : 'ဝန်ဆောင်မှု-'}</strong> {inq.serviceNeeded}</p>
                      <p><strong>{lang === 'en' ? 'Phone:' : 'ဖုန်းနံပါတ်-'}</strong> {inq.phone}</p>
                      <p><strong>{lang === 'en' ? 'Email:' : 'အီးမေးလ်-'}</strong> {inq.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
