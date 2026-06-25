import { Mascot, World, CaseStudy, WorkItem, Testimonial } from './types';

export const TRANSLATIONS = {
  en: {
    // Nav bar
    home: 'Home',
    journey: 'The Fox Journey',
    caseStudies: 'Case Studies',
    ourWork: 'Our Work',
    meetFoxes: 'Meet the Foxes',
    testimonials: 'Testimonials',
    contactUs: 'Contact Us',
    freeConsultation: 'Free Consultation',
    bookConsultation: 'Book Consultation',

    // Hero Section
    heroBadge: 'STORYTELLING AGENCY',
    heroBadgeSub: 'Myanmar Local SME Specialists',
    heroHeadline: 'Helping Myanmar SMEs Grow Through',
    heroHeadlineAccent: 'Digital Marketing',
    heroSubheadline: 'We transform local businesses into memorable brands through strategy, content, branding, Google Maps optimization and digital experiences.',
    heroCtaFreeConsultation: 'Book Free Consultation',
    heroCtaViewWork: 'View Our Work',
    heroTrustBadgeStar: '5.0 Star',
    heroTrustBadgeSub: 'Trusted by top Myanmar retail & clinics',
    heroMeetDigitalFox: 'MEET DIGITAL FOX',
    heroMascotShield: '100% Digital Agency',
    heroMascotShieldSub: 'Interactive Storytelling',
    heroBeginJourney: 'Begin The Journey',

    // Fox Journey Section
    journeyBadge: 'Interactive Experience',
    journeyTitle: 'The Fox Journey',
    journeySubtitle: 'Scroll or click through the four digital worlds representing the customized strategic paths we craft for Myanmar business growth.',
    journeyWorld: 'World',
    journeyActiveSector: 'ACTIVE SECTOR',
    journeyVisualCoordinates: 'World Visual Coordinates',
    journeyRequestServices: 'Request Services',
    journeyNavigationTip: 'Click timeline nodes above or swipe to travel to another digital service world.',

    // Case Studies Section
    caseStudiesBadge: 'Real Impact, Real Growth',
    caseStudiesTitle: 'Featured Case Studies',
    caseStudiesSubtitle: 'Explore how we design target-oriented strategies and deliver measurable business outcomes for clients across various sectors in Myanmar.',
    caseStudiesFramework: 'RESULTS-DRIVEN FRAMEWORK',
    caseStudiesClientPortfolio: 'Client Portfolio',
    caseStudiesObstacle: 'The Obstacle:',
    caseStudiesApproach: 'The Approach:',
    caseStudiesOutcome: 'The Outcome:',
    caseStudiesInteractiveSheet: 'Interactive Case Sheet',
    caseStudiesReplicate: 'Replicate These Results',

    // Our Work Section
    ourWorkBadge: 'Digital Artifacts',
    ourWorkTitle: 'Our Portfolio',
    ourWorkSubtitle: 'Take a look at real campaigns and projects launched across Myanmar. Filter by creative category to explore our execution quality.',
    ourWorkClient: 'Client:',
    ourWorkNoItems: 'No portfolio items found for this category.',

    // Meet the Foxes Section
    meetFoxesBadge: 'Our Elite Digital Crew',
    meetFoxesTitle: 'Meet the Foxes',
    meetFoxesSubtitle: 'Behind every campaign is a specialized digital expert. Discover the skills and responsibilities driving your digital marketing engine.',
    meetFoxesResponsibilities: 'Responsibilities',
    meetFoxesSkillArsenal: 'Skill Arsenal',

    // Client Logos Section
    clientLogosSub: 'Empowering Local Enterprises // Trusted by Leading Myanmar SME Brands',

    // Testimonials Section
    testimonialsBadge: 'Client Testimonials',
    testimonialsTitle: 'Loved by Myanmar Business Owners',
    testimonialsSubtitle: 'Read from founders and directors who have seen real growth through our customized digital storytelling campaigns. Click "Play Video Review" to watch their video case summary.',
    testimonialsVideoReviewBadge: 'Video Review',
    testimonialsLiveVoiceOver: 'LIVE VOICE OVER',
    testimonialsLiveTranscribing: 'Live Transcribing',
    testimonialsCaseFilm: 'Case Film',

    // Contact Form Section
    contactBadge: 'Begin Your Scaling Journey',
    contactTitle: "Let's Grow Your Business Together",
    contactSubtitle: 'Book a 100% free digital strategy call with the Chief Fox. We will review your current brand, audit your social presence, and check your local Google Maps positioning.',
    contactCheck1: 'Free audit of your local Google Maps ranking',
    contactCheck2: '30-minute tailored growth recommendations map',
    contactCheck3: 'No pushy sales pitches—just honest, executable ideas',
    contactMonFri: 'Mon - Fri: 9:00 AM - 6:00 PM MMT',
    contactFormTitle: 'Consultation Request Form',
    contactFormError: 'Please fill in all fields so we can reach you.',
    contactLabelName: 'Your Full Name',
    contactLabelBizName: 'Business Name',
    contactLabelPhone: 'Phone Number',
    contactLabelEmail: 'Email Address',
    contactLabelService: 'Service Needed',
    contactOptionBrand: 'Brand Identity & Positioning',
    contactOptionFB: 'Facebook Marketing Strategy',
    contactOptionTikTok: 'TikTok Video Production',
    contactOptionMaps: 'Google Maps & Local SEO',
    contactOptionWeb: 'Website Design & E-Commerce',
    contactSubmitBtn: 'Book Free Consultation',
    contactSuccessTitle: 'Booking Request Sent!',
    contactSuccessSub: 'We will contact you via Phone & Email within 24 hours.',
    contactSandboxTitle: 'Your Submitted Consultation Requests',
    contactSandboxBadge: 'Sandbox Mode Active',
    contactSandboxStorage: 'SAVED IN LOCALSTORAGE',
    contactSandboxService: 'Service:',
    contactSandboxPhone: 'Phone:',
    contactSandboxEmail: 'Email:',

    // Footer Section
    footerPitch: 'We design immersive marketing funnels, viral content assets, and local Google Map search signals that transform local Myanmar SMEs into premium powerhouse brands.',
    footerBadge: 'Crafted for Myanmar Growth',
    footerJourneyTracks: 'The Journey Tracks',
    footerHomeBase: 'Home Base',
    footerFourWorlds: 'Four Service Worlds',
    footerSuccessSheets: 'Success Sheets',
    footerVisualPortfolio: 'Visual Portfolio',
    footerCreativeCrew: 'The Creative Crew',
    footerAgencyCoordinates: 'Agency Coordinates',
    footerNo125: 'No. 125, Pyay Road, Kamayut Township, Yangon, Myanmar',
    footerAgencyMission: 'The Agency Mission',
    footerMissionText: 'Myanmar is moving fast. Our single goal is to ensure local clinics, boutique retailers, spa salons, and service chains dominate digital spaces with high-end, responsive narratives.',
    footerBackToTop: 'Back To Top'
  },
  my: {
    // Nav bar
    home: 'ပင်မစာမျက်နှာ',
    journey: 'လုပ်ငန်းခရီးစဉ်',
    caseStudies: 'အောင်မြင်မှု သာဓကများ',
    ourWork: 'ကျွန်ုပ်တို့၏ လက်ရာများ',
    meetFoxes: 'ကျွန်ုပ်တို့၏ မြေခွေးအဖွဲ့သားများ',
    testimonials: 'သုံးစွဲသူများ၏ အသံ',
    contactUs: 'ဆက်သွယ်ရန်',
    freeConsultation: 'အခမဲ့ အကြံဉာဏ်ရယူရန်',
    bookConsultation: 'ဆွေးနွေးရန် ရက်ချိန်းယူရန်',

    // Hero Section
    heroBadge: 'ဇာတ်လမ်းဖော်ပြမှုအေဂျင်စီ (STORYTELLING AGENCY)',
    heroBadgeSub: 'မြန်မာနိုင်ငံ ဒေသတွင်း SME အထူးကုပညာရှင်များ',
    heroHeadline: 'မြန်မာ SME လုပ်ငန်းများ ဒစ်ဂျစ်တယ်စနစ်ဖြင့် ကြီးထွားလာစေရန်',
    heroHeadlineAccent: 'စျေးကွက်မြှင့်တင်ရေး (Digital Marketing)',
    heroSubheadline: 'ကျွန်ုပ်တို့သည် မဟာဗျူဟာ၊ ဖန်တီးမှု၊ အမှတ်တံဆိပ်ပြုလုပ်ခြင်း၊ Google Maps တိုးတက်ကောင်းမွန်စေခြင်းနှင့် ဒစ်ဂျစ်တယ် အတွေ့အကြုံများမှတစ်ဆင့် ပြည်တွင်းလုပ်ငန်းများကို လူသိများထင်ရှားသော အမှတ်တံဆိပ်များအဖြစ် ပြောင်းလဲပေးပါသည်။',
    heroCtaFreeConsultation: 'အခမဲ့ ဆွေးနွေးမှုရယူရန် ရက်ချိန်းယူပါ',
    heroCtaViewWork: 'ကျွန်ုပ်တို့၏လက်ရာများ ကြည့်ရှုရန်',
    heroTrustBadgeStar: '၅.၀ ကြယ်စင်',
    heroTrustBadgeSub: 'မြန်မာနိုင်ငံရှိ ထိပ်တန်း လက်လီဆိုင်များနှင့် ဆေးခန်းများမှ ယုံကြည်စိတ်ချရသော',
    heroMeetDigitalFox: 'Digital Fox နှင့် မိတ်ဆက်ပေးပါရစေ',
    heroMascotShield: '၁၀၀% ဒစ်ဂျစ်တယ် အေဂျင်စီ',
    heroMascotShieldSub: 'ဆန်းသစ်သော ဇာတ်လမ်းဖော်ပြမှု အတွေ့အကြုံ',
    heroBeginJourney: 'ခရီးစဉ်ကို စတင်ရန်',

    // Fox Journey Section
    journeyBadge: 'ဆန်းသစ်သော အပြန်အလှန်အတွေ့အကြုံ',
    journeyTitle: 'The Fox Journey (မြေခွေး ခရီးစဉ်)',
    journeySubtitle: 'မြန်မာ့လုပ်ငန်းများ ကြီးထွားမှုအတွက် ကျွန်ုပ်တို့ ဖန်တီးပေးထားသည့် ဒစ်ဂျစ်တယ်ကမ္ဘာ ၄ ခုကို လှည့်လည်ကြည့်ရှုလိုက်ပါ။',
    journeyWorld: 'ကမ္ဘာ',
    journeyActiveSector: 'လက်ရှိကဏ္ဍ',
    journeyVisualCoordinates: 'ကမ္ဘာ့အမြင်အာရုံဆိုင်ရာ သတ်မှတ်ချက်များ',
    journeyRequestServices: 'ဝန်ဆောင်မှုများကို မေးမြန်းစုံစမ်းရန်',
    journeyNavigationTip: 'အပေါ်ရှိ လမ်းကြောင်းပြသင်္ကေတများကို နှိပ်၍သော်လည်းကောင်း၊ ဘေးသို့ဆွဲ၍သော်လည်းကောင်း အခြားကမ္ဘာများဆီသို့ သွားရောက်နိုင်ပါသည်။',

    // Case Studies Section
    caseStudiesBadge: 'စစ်မှန်သော သက်ရောက်မှုနှင့် ကြီးထွားမှု',
    caseStudiesTitle: 'အောင်မြင်မှု သာဓကများ',
    caseStudiesSubtitle: 'မြန်မာနိုင်ငံတစ်ဝန်းရှိ ကဏ္ဍအသီးသီးမှ သုံးစွဲသူများအတွက် မဟာဗျူဟာမြောက် ဒီဇိုင်းရေးဆွဲပြီး တိုင်းတာနိုင်သော ရလဒ်များ မည်သို့ဖော်ဆောင်ပေးခဲ့သည်ကို လေ့လာပါ။',
    caseStudiesFramework: 'ရလဒ်ကို အခြေခံသော လုပ်ငန်းဘောင်',
    caseStudiesClientPortfolio: 'သုံးစွဲသူများ၏ လုပ်ငန်းစုစုပေါင်း',
    caseStudiesObstacle: 'အခက်အခဲ စိန်ခေါ်မှု -',
    caseStudiesApproach: 'ဖြေရှင်းပုံ မဟာဗျူဟာ -',
    caseStudiesOutcome: 'ရရှိလာသော ရလဒ် -',
    caseStudiesInteractiveSheet: 'လုပ်ငန်း အသေးစိတ်စာမျက်နှာ',
    caseStudiesReplicate: 'ဤကဲ့သို့ ရလဒ်ကောင်းများ ရယူရန်',

    // Our Work Section
    ourWorkBadge: 'ဒစ်ဂျစ်တယ် ဖန်တီးမှုများ',
    ourWorkTitle: 'ကျွန်ုပ်တို့၏ ပေါ်တိုဖိုလီယို',
    ourWorkSubtitle: 'မြန်မာနိုင်ငံတစ်ဝန်းတွင် စတင်ခဲ့သော ကမ်ပိန်းများနှင့် ပရောဂျက်များကို ကြည့်ရှုပါ။ အမျိုးအစားအလိုက် စစ်ထုတ်ပြီး စူးစမ်းနိုင်ပါသည်။',
    ourWorkClient: 'သုံးစွဲသူ -',
    ourWorkNoItems: 'ဤကဏ္ဍအတွက် ပရောဂျက်များ မတွေ့ရှိပါ။',

    // Meet the Foxes Section
    meetFoxesBadge: 'ကျွန်ုပ်တို့၏ ထိပ်တန်းဒစ်ဂျစ်တယ် ကျွမ်းကျင်သူများ',
    meetFoxesTitle: 'မြေခွေးအဖွဲ့သားများနှင့် မိတ်ဆက်ခြင်း',
    meetFoxesSubtitle: 'ကမ်ပိန်းတိုင်း၏ နောက်ကွယ်တွင် အထူးပြုဒစ်ဂျစ်တယ် ကျွမ်းကျင်သူတစ်ဦး ရှိသည်။ သင့်လုပ်ငန်းတိုးတက်ရေးကို မောင်းနှင်ပေးမည့် ၎င်းတို့၏ စွမ်းဆောင်ရည်များကို လေ့လာပါ။',
    meetFoxesResponsibilities: 'တာဝန်ယူမှုများ',
    meetFoxesSkillArsenal: 'ကျွမ်းကျင်မှုလက်နက်တိုက်',

    // Client Logos Section
    clientLogosSub: 'ဒေသတွင်း လုပ်ငန်းများကို အင်အားဖြည့်တင်းခြင်း // မြန်မာနိုင်ငံရှိ ထိပ်တန်း SME လုပ်ငန်းများ၏ ယုံကြည်စိတ်ချရသော မိတ်ဖက်',

    // Testimonials Section
    testimonialsBadge: 'သုံးစွဲသူများ၏ အသံ',
    testimonialsTitle: 'မြန်မာလုပ်ငန်းရှင်များ၏ ယုံကြည်အားကိုးမှု',
    testimonialsSubtitle: 'ကျွန်ုပ်တို့၏ စိတ်ကြိုက်ဖန်တီးထားသော ဇာတ်လမ်းဖော်ပြမှု ကမ်ပိန်းများကြောင့် စစ်မှန်သော တိုးတက်မှုကို တွေ့ကြုံခဲ့ရသည့် လုပ်ငန်းရှင်များနှင့် ညွှန်ကြားရေးမှူးများ၏ စကားသံများကို ဖတ်ရှုပါ။ "ဗီဒီယိုသုံးသပ်ချက်ကို ဖွင့်ရန်" ခလုတ်ကိုနှိပ်၍ ဗီဒီယိုအကျဉ်းကို ကြည့်ရှုနိုင်ပါသည်။',
    testimonialsVideoReviewBadge: 'ဗီဒီယို သုံးသပ်ချက်',
    testimonialsLiveVoiceOver: 'တိုက်ရိုက် အသံထွက်ပြသမှု',
    testimonialsLiveTranscribing: 'တိုက်ရိုက် စာသားပြန်ဆိုနေသည်',
    testimonialsCaseFilm: 'အောင်မြင်မှုမှတ်တမ်း ဗီဒီယို',

    // Contact Form Section
    contactBadge: 'သင့်လုပ်ငန်း ကြီးထွားမှုခရီးစဉ်ကို စတင်ပါ',
    contactTitle: 'သင့်လုပ်ငန်းကို အတူတူ ကြီးပွားတိုးတက်အောင် လုပ်ကြစို့',
    contactSubtitle: 'Digital Fox ၏ အကြီးအကဲနှင့်အတူ ၁၀၀% အခမဲ့ ဒစ်ဂျစ်တယ်မဟာဗျူဟာဆွေးနွေးမှုတစ်ခု ပြုလုပ်ရန် ရက်ချိန်းယူပါ။ သင့်လုပ်ငန်း၏ လက်ရှိအမှတ်တံဆိပ်ပုံရိပ်၊ ဆိုရှယ်မီဒီယာလှုပ်ရှားမှုများနှင့် Google Maps တည်နေရာများကို အခမဲ့ စစ်ဆေးအကဲဖြတ်ပေးသွားမည် ဖြစ်သည်။',
    contactCheck1: 'သင်၏ Google Maps ရှာဖွေမှု အဆင့်ကို အခမဲ့ စစ်ဆေးပေးခြင်း',
    contactCheck2: 'မိနစ် ၃၀ ကြာ သင့်လုပ်ငန်းနှင့် ကိုက်ညီမည့် တိုးတက်မှု အကြံပြုချက်များ ပေးခြင်း',
    contactCheck3: 'ဝယ်ယူရန် ဖိအားပေးခြင်းမရှိဘဲ လက်တွေ့အကောင်အထည်ဖော်နိုင်သော အကြံဉာဏ်ကောင်းများ ပေးစွမ်းခြင်း',
    contactMonFri: 'တနင်္လာ - သောကြာ - နံနက် ၉:၀၀ မှ ညနေ ၆:၀၀ ထိ (မြန်မာစံတော်ချိန်)',
    contactFormTitle: 'အခမဲ့ တိုင်ပင်ဆွေးနွေးမှု ဖောင်',
    contactFormError: 'သင့်အား ပြန်လည်ဆက်သွယ်နိုင်ရန် ဖောင်တွင် အချက်အလက်အပြည့်အစုံ ဖြည့်သွင်းပေးပါ။',
    contactLabelName: 'သင့်အမည်',
    contactLabelBizName: 'လုပ်ငန်းအမည်',
    contactLabelPhone: 'ဖုန်းနံပါတ်',
    contactLabelEmail: 'အီးမေးလ်လိပ်စာ',
    contactLabelService: 'လိုအပ်သော ဝန်ဆောင်မှု',
    contactOptionBrand: 'အမှတ်တံဆိပ် ကိုယ်ပိုင်လက္ခဏာနှင့် မဟာဗျူဟာ',
    contactOptionFB: 'Facebook စျေးကွက်ရှာဖွေရေး မဟာဗျူဟာ',
    contactOptionTikTok: 'TikTok ဗီဒီယိုတို ထုတ်လုပ်ရေး',
    contactOptionMaps: 'Google Maps နှင့် ဒေသတွင်း SEO',
    contactOptionWeb: 'ဝက်ဘ်ဆိုက် ဒီဇိုင်းနှင့် E-Commerce ရေးဆွဲခြင်း',
    contactSubmitBtn: 'အခမဲ့ ရက်ချိန်း ရယူရန်',
    contactSuccessTitle: 'ရက်ချိန်းတောင်းဆိုမှု အောင်မြင်ပါသည်!',
    contactSuccessSub: '၂၄ နာရီအတွင်း သင့်ထံ ဖုန်း သို့မဟုတ် အီးမေးလ်မှတစ်ဆင့် ဆက်သွယ်ပေးပါမည်။',
    contactSandboxTitle: 'သင်တောင်းဆိုထားသော ရက်ချိန်းမှတ်တမ်းများ',
    contactSandboxBadge: 'Sandbox စမ်းသပ်မှုစနစ်',
    contactSandboxStorage: 'သင့်ဘရောက်ဇာ (LOCALSTORAGE) တွင် သိမ်းဆည်းထားပါသည်',
    contactSandboxService: 'ဝန်ဆောင်မှု -',
    contactSandboxPhone: 'ဖုန်းနံပါတ် -',
    contactSandboxEmail: 'အီးမေးလ် -',

    // Footer Section
    footerPitch: 'ကျွန်ုပ်တို့သည် မြန်မာနိုင်ငံရှိ ပြည်တွင်း SME လုပ်ငန်းများကို အဆင့်မြင့် အမှတ်တံဆိပ်ကြီးများအဖြစ် ပြောင်းလဲပေးနိုင်ရန်အတွက် ဆွဲဆောင်မှုရှိသော စျေးကွက်အရောင်းလမ်းကြောင်းများ၊ ဗိုင်းရပ်စ်ဖြစ်စေမည့် ကွန်တင့်များနှင့် Google Maps ရှာဖွေမှုစနစ်များကို အကောင်းဆုံး ဖန်တီးဖော်ဆောင်ပေးနေပါသည်။',
    footerBadge: 'မြန်မာ့လုပ်ငန်းများ တိုးတက်မှုအတွက် ဖန်တီးထားသည်',
    footerJourneyTracks: 'ခရီးစဉ် လမ်းကြောင်းများ',
    footerHomeBase: 'ပင်မစာမျက်နှာ',
    footerFourWorlds: 'ဝန်ဆောင်မှု ကမ္ဘာ ၄ ခု',
    footerSuccessSheets: 'အောင်မြင်မှု သာဓကများ',
    footerVisualPortfolio: 'လက်ရာမွန် ပေါ်တိုဖိုလီယို',
    footerCreativeCrew: 'ကျွမ်းကျင်ဖန်တီးသူများ',
    footerAgencyCoordinates: 'အေဂျင်စီ တည်နေရာ',
    footerNo125: 'အမှတ် (၁၂၅)၊ ပြည်လမ်း၊ ကမာရွတ်မြို့နယ်၊ ရန်ကုန်မြို့၊ မြန်မာနိုင်ငံ။',
    footerAgencyMission: 'အေဂျင်စီ၏ ရည်မှန်းချက်',
    footerMissionText: 'မြန်မာနိုင်ငံသည် လျင်မြန်စွာ ပြောင်းလဲတိုးတက်လျက်ရှိသည်။ ကျွန်ုပ်တို့၏ အဓိကရည်မှန်းချက်မှာ ပြည်တွင်းဆေးခန်းများ၊ လက်လီအရောင်းဆိုင်များ၊ စပါးအလှပြင်ဆိုင်များနှင့် ဝန်ဆောင်မှုလုပ်ငန်းအသီးသီးမှ ဒစ်ဂျစ်တယ်လောကတွင် အဆင့်မြင့်စွာ နေရာယူနိုင်ရန် ဖြစ်သည်။',
    footerBackToTop: 'အပေါ်သို့ ပြန်တက်ရန်'
  }
};

export const getMascots = (lang: 'en' | 'my'): Mascot[] => [
  {
    id: 'strategist',
    name: lang === 'en' ? 'Strategist Fox' : 'စတိတ်ဂျစ် ဖော့စ် (Strategist Fox)',
    role: lang === 'en' ? 'Chief Brand Architect' : 'အဆင့်မြင့် အမှတ်တံဆိပ် မဟာဗျူဟာမှူး',
    imageUrl: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782241106/Strategist_Fox_Mascot_davc09.svg',
    responsibilities: lang === 'en' ? [
      'Conducting market research for local Myanmar markets.',
      'Defining core brand positioning & architectural blueprints.',
      'Crafting visual identity guidelines & messaging strategies.'
    ] : [
      'မြန်မာနိုင်ငံ ဒေသတွင်းစျေးကွက်များကို အသေးစိတ် သုတေသနပြုလုပ်ခြင်း။',
      'အဓိက အမှတ်တံဆိပ် ရပ်တည်ချက်နှင့် ဒီဇိုင်းပုံစံများကို ဖော်ထုတ်ခြင်း။',
      'အမြင်အာရုံဆိုင်ရာ သတ်မှတ်ချက်များနှင့် သတင်းစကား မဟာဗျူဟာများကို ရေးဆွဲခြင်း။'
    ],
    skills: lang === 'en' 
      ? ['Brand Strategy', 'Market Intelligence', 'Identity Design', 'Positioning']
      : ['အမှတ်တံဆိပ် မဟာဗျူဟာ', 'စျေးကွက် သုတေသန', 'အမှတ်တံဆိပ် ဒီဇိုင်း', 'စျေးကွက်နေရာယူမှု'],
    accentColor: '#F7B500'
  },
  {
    id: 'creator',
    name: lang === 'en' ? 'Creator Fox' : 'ခရီတာ ဖော့စ် (Creator Fox)',
    role: lang === 'en' ? 'Creative Content Director' : 'ဖန်တီးမှုပိုင်းဆိုင်ရာ ကွန်တင့်ဒါရိုက်တာ',
    imageUrl: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782241402/Creator_Fox_Mascot_jusoqu.svg',
    responsibilities: lang === 'en' ? [
      'Producing viral-ready Facebook and TikTok campaigns.',
      'Directing short-form high-engagement video shoots.',
      'Building loyal online customer communities.'
    ] : [
      'လူကြည့်များမည့် Facebook နှင့် TikTok ကမ်ပိန်းများကို ထုတ်လုပ်ပေးခြင်း။',
      'လူဝင်ရောက်ကြည့်ရှုမှုများပြားမည့် ဗီဒီယိုတိုများကို ဒါရိုက်တာအဖြစ် ရိုက်ကူးခြင်း။',
      'အမှတ်တံဆိပ်အပေါ် သစ္စာရှိသော အွန်လိုင်းအသိုင်းအဝိုင်းများ တည်ဆောက်ပေးခြင်း။'
    ],
    skills: lang === 'en'
      ? ['Viral Content', 'TikTok Strategy', 'Video Direction', 'Community Building']
      : ['ဗိုင်းရပ်စ်ကွန်တင့်', 'TikTok မဟာဗျူဟာ', 'ဗီဒီယိုရိုက်ကူးမှု', 'အသိုင်းအဝိုင်း တည်ဆောက်ခြင်း'],
    accentColor: '#FF6B6B'
  },
  {
    id: 'manager',
    name: lang === 'en' ? 'Business Manager Fox' : 'ဘီဇနက်စ် မန်နေဂျာ ဖော့စ် (Business Manager Fox)',
    role: lang === 'en' ? 'Local Growth & SEO Lead' : 'ဒေသတွင်း လုပ်ငန်းတိုးတက်ရေးနှင့် SEO ဦးဆောင်သူ',
    imageUrl: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782239544/Strategist_Fox_Mascot_l17ljt.svg',
    responsibilities: lang === 'en' ? [
      'Optimizing Google Business Profiles for foot-traffic.',
      'Boosting local SEO and managing 5-star customer reviews.',
      'Connecting offline businesses with online searchers.'
    ] : [
      'လုပ်ငန်းသို့ လူကိုယ်တိုင် လာရောက်မှု ပိုမိုများပြားစေရန် Google Business Profile များအား ကောင်းမွန်အောင် ပြင်ဆင်ခြင်း။',
      'ဒေသတွင်း SEO တိုးတက်စေခြင်းနှင့် ကြယ်ငါးပွင့်သုံးသပ်ချက်များကို စီမံခန့်ခွဲခြင်း။',
      'အွန်လိုင်းရှာဖွေသူများနှင့် အော့ဖ်လိုင်းလုပ်ငန်းများကို အပြန်အလှန် ချိတ်ဆက်ပေးခြင်း။'
    ],
    skills: lang === 'en'
      ? ['Google Maps SEO', 'Review Management', 'Local SEO', 'Business Leads']
      : ['Google Maps SEO', 'သုံးသပ်ချက် စီမံခန့်ခွဲမှု', 'ဒေသတွင်း SEO', 'လုပ်ငန်းအခွင့်အလမ်းသစ်များ'],
    accentColor: '#4D96FF'
  },
  {
    id: 'designer',
    name: lang === 'en' ? 'Designer Fox' : 'ဒီဇိုင်နာ ဖော့စ် (Designer Fox)',
    role: lang === 'en' ? 'UX/UI & Web Mastermind' : 'UX/UI နှင့် ဝက်ဘ်ဆိုက်ပိုင်းဆိုင်ရာ ကျွမ်းကျင်သူ',
    imageUrl: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782240627/Designer_Fox_Mascot_e9ay33.svg',
    responsibilities: lang === 'en' ? [
      'Designing fast, responsive e-commerce web applications.',
      'Creating high-converting single-page landing campaigns.',
      'Ensuring seamless mobile and desktop customer journeys.'
    ] : [
      'မြန်ဆန်ပြီး အသုံးပြုရလွယ်ကူသော e-commerce ဝက်ဘ်ဆိုက်များကို ရေးဆွဲခြင်း။',
      'သုံးစွဲသူများ ဝယ်ယူလာစေမည့် Single-Page Landing ကမ်ပိန်းများကို ဖန်တီးခြင်း။',
      'ဖုန်းနှင့် ကွန်ပျူတာနှစ်မျိုးလုံးတွင် ကောင်းမွန်ချောမွေ့သော ဝန်ဆောင်မှု အတွေ့အကြုံများ ပေးစွမ်းနိုင်ခြင်း။'
    ],
    skills: lang === 'en'
      ? ['UI/UX Design', 'Next.js / React', 'Tailwind CSS', 'Conversion Optimization']
      : ['UI/UX ဒီဇိုင်း', 'Next.js / React', 'Tailwind CSS', 'ရောင်းအားမြှင့်တင်ခြင်း'],
    accentColor: '#6BCB77'
  }
];

export const getWorlds = (lang: 'en' | 'my'): World[] => [
  {
    id: 1,
    name: lang === 'en' ? 'Branding Forest' : 'အမှတ်တံဆိပ် သစ်တော (Branding Forest)',
    role: lang === 'en' ? 'Strategist Fox' : 'စတိတ်ဂျစ် ဖော့စ် (Strategist Fox)',
    mascotImage: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782241106/Strategist_Fox_Mascot_davc09.svg',
    text: lang === 'en' ? 'We build strong brands before creating marketing.' : 'စျေးကွက်မဆင်းမီ ခိုင်မာသော အမှတ်တံဆိပ်တစ်ခုကို အရင်ဆုံး တည်ဆောက်ပေးပါတယ်။',
    services: lang === 'en' ? [
      'Brand Identity',
      'Logo Design',
      'Brand Strategy',
      'Brand Guidelines'
    ] : [
      'အမှတ်တံဆိပ် ကိုယ်ပိုင်လက္ခဏာ',
      'လိုဂိုဒီဇိုင်း',
      'အမှတ်တံဆိပ် မဟာဗျူဟာ',
      'အမှတ်တံဆိပ် လမ်းညွှန်ချက်များ'
    ],
    theme: {
      bg: 'from-emerald-950/40 to-[#111111]',
      border: 'border-emerald-500/20',
      glow: 'shadow-emerald-500/10',
      accent: 'text-emerald-400'
    },
    visualElements: lang === 'en' 
      ? ['Ancient Trees', 'Fox Footprints', 'Floating Golden Logos', 'Mystic Emerald Light Rays']
      : ['ရှေးဟောင်းသစ်ပင်ကြီးများ', 'မြေခွေးခြေရာများ', 'လွင့်မျောနေသော ရွှေရောင်လိုဂိုများ', 'လျှို့ဝှက်ဆန်းကြယ်စိမ်းမြရောင်အလင်းတန်းများ']
  },
  {
    id: 2,
    name: lang === 'en' ? 'Social Media City' : 'ဆိုရှယ်မီဒီယာ မြို့တော် (Social Media City)',
    role: lang === 'en' ? 'Creator Fox' : 'ခရီတာ ဖော့စ် (Creator Fox)',
    mascotImage: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782241402/Creator_Fox_Mascot_jusoqu.svg',
    text: lang === 'en' ? 'We create content that attracts attention and builds communities.' : 'စိတ်ဝင်စားမှု ရရှိစေပြီး သုံးစွဲသူအသိုင်းအဝိုင်းကို တည်ဆောက်ပေးမည့် ကွန်တင့်များကို ဖန်တီးပေးပါတယ်။',
    services: lang === 'en' ? [
      'Facebook Marketing',
      'TikTok Marketing',
      'Content Creation',
      'Video Production'
    ] : [
      'Facebook စျေးကွက်မြှင့်တင်ရေး',
      'TikTok စျေးကွက်မြှင့်တင်ရေး',
      'ကွန်တင့်ဖန်တီးခြင်း',
      'ဗီဒီယို ထုတ်လုပ်ရေး'
    ],
    theme: {
      bg: 'from-pink-950/30 to-[#111111]',
      border: 'border-pink-500/20',
      glow: 'shadow-pink-500/10',
      accent: 'text-pink-400'
    },
    visualElements: lang === 'en'
      ? ['Digital Billboards', 'TikTok Hearts Flowing', 'Neon Lights', 'Facebook Notification Badges']
      : ['ဒစ်ဂျစ်တယ်ဆိုင်းဘုတ်ကြီးများ', 'TikTok နှလုံးသားများ', 'နီယွန်မီးအလင်းတန်းများ', 'Facebook သတိပေးချက် သင်္ကေတများ']
  },
  {
    id: 3,
    name: lang === 'en' ? 'Google Maps Road' : 'ဂူဂဲလ်မြေပုံ လမ်းမကြီး (Google Maps Road)',
    role: lang === 'en' ? 'Business Manager Fox' : 'ဘီဇနက်စ် မန်နေဂျာ ဖော့စ် (Business Manager Fox)',
    mascotImage: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782239544/Strategist_Fox_Mascot_l17ljt.svg',
    text: lang === 'en' ? 'Helping customers discover your business locally.' : 'ဒေသတွင်း ဝယ်ယူသူများ သင့်လုပ်ငန်းကို အလွယ်တကူ ရှာဖွေတွေ့ရှိနိုင်အောင် ကူညီပေးပါတယ်။',
    services: lang === 'en' ? [
      'Google Business Profile',
      'Google Maps Optimization',
      'Review Management',
      'Local SEO'
    ] : [
      'Google Business Profile ပြင်ဆင်ခြင်း',
      'Google Maps အဆင့်မြှင့်တင်ခြင်း',
      'သုံးသပ်ချက် စီမံခန့်ခွဲမှု',
      'ဒေသတွင်း SEO ရှာဖွေမှု'
    ],
    theme: {
      bg: 'from-amber-950/40 to-[#111111]',
      border: 'border-amber-500/20',
      glow: 'shadow-amber-500/10',
      accent: 'text-amber-400'
    },
    visualElements: lang === 'en'
      ? ['Golden Glowing Highway', 'Interactive Location Pins', 'Storefront Spotlights', '5-Star Review Bubbles']
      : ['ရွှေရောင်တောက်ပသော လမ်းမကြီး', 'တည်နေရာပြသင်္ကေတများ', 'ဆိုင်ရှေ့မီးမောင်းများ', 'ကြယ် ၅ ပွင့် သုံးသပ်ချက်များ']
  },
  {
    id: 4,
    name: lang === 'en' ? 'Website Mountain' : 'ဝက်ဘ်ဆိုက် တောင်တန်း (Website Mountain)',
    role: lang === 'en' ? 'Designer Fox' : 'ဒီဇိုင်နာ ဖော့စ် (Designer Fox)',
    mascotImage: 'https://res.cloudinary.com/dgz0amdvk/image/upload/v1782240627/Designer_Fox_Mascot_e9ay33.svg',
    text: lang === 'en' ? 'Building digital experiences that grow businesses.' : 'လုပ်ငန်းများ ပိုမိုတိုးတက်စေမည့် ဒစ်ဂျစ်တယ် အတွေ့အကြုံများကို ဖန်တီးပေးပါတယ်။',
    services: lang === 'en' ? [
      'Website Design',
      'Landing Pages',
      'Portfolio Websites',
      'E-commerce'
    ] : [
      'ဝက်ဘ်ဆိုက် ဒီဇိုင်း',
      'Landing Page ဖန်တီးခြင်း',
      'လုပ်ငန်းပြ ပေါ်တိုဖိုလီယို',
      'အွန်လိုင်းစျေးဆိုင် (E-commerce)'
    ],
    theme: {
      bg: 'from-violet-950/40 to-[#111111]',
      border: 'border-violet-500/20',
      glow: 'shadow-violet-500/10',
      accent: 'text-violet-400'
    },
    visualElements: lang === 'en'
      ? ['Mountain Peak', 'Golden Rocket Launching', 'Cyber Cloud Elements', 'Ascending Growth Charts']
      : ['တောင်ထိပ်မြင့်ကြီး', 'ရွှေရောင်ဒုံးပျံလွှတ်တင်မှု', 'ဆိုက်ဘာတိမ်တိုက်များ', 'တက်ကြွနေသော တိုးတက်မှုဇယားများ']
  }
];

export const getCaseStudies = (lang: 'en' | 'my'): CaseStudy[] => [
  {
    id: 'dental',
    title: lang === 'en' ? 'Modern Dental Care Clinic' : 'ခေတ်မီသွားနှင့်ခံတွင်းဆေးခန်း',
    industry: lang === 'en' ? 'Dental Industry' : 'သွားနှင့်ခံတွင်းဆေးခန်းလုပ်ငန်း',
    challenge: lang === 'en' 
      ? 'Low visibility in Yangon for high-value aesthetic dental procedures and lack of patient inquiries through digital channels.'
      : 'ရန်ကုန်မြို့တွင် တန်ဖိုးမြင့် သွားအလှပြုပြင်ခြင်း ဝန်ဆောင်မှုများအတွက် လူသိနည်းခြင်းနှင့် ဒစ်ဂျစ်တယ်ချန်နယ်များမှတစ်ဆင့် လူနာမေးမြန်းစုံစမ်းမှု အားနည်းနေခြင်း။',
    strategy: lang === 'en'
      ? 'Restructured their Google Maps listing with professional SEO photography, optimized reviews, and launched an interactive educational Facebook Video Series with Creator Fox.'
      : 'ကျွမ်းကျင် SEO ဓာတ်ပုံများ၊ ကောင်းမွန်သော သုံးသပ်ချက်များဖြင့် Google Maps စာရင်းကို ပြန်လည်ပြင်ဆင်ပြီး Creator Fox ဖြင့် အပြန်အလှန် ပညာပေး Facebook ဗီဒီယိုစီးရီးများကို စတင်ခဲ့သည်။',
    results: lang === 'en'
      ? 'Acquired 150+ dental implant consultations inside the first 60 days, with a 300% increase in local physical visits.'
      : 'ပထမရက် ၆၀ အတွင်း သွားစိုက်ခြင်းဆိုင်ရာ တိုင်ပင်ဆွေးနွေးမှု ၁၅၀ ကျော် ရရှိခဲ့ပြီး ဆေးခန်းသို့ လူကိုယ်တိုင် လာရောက်မှု ၃၀၀ ရာခိုင်နှုန်း တိုးတက်လာခဲ့သည်။',
    metric: '4.2x',
    metricLabel: lang === 'en' ? 'ROI on Ad Spend' : 'ကြော်ငြာအသုံးစရိတ်အပေါ် ပြန်လည်ရရှိမှု (ROI)',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'beauty-spa',
    title: lang === 'en' ? 'Luxe Aura Spa & Wellness' : 'Luxe Aura Spa & Wellness',
    industry: lang === 'en' ? 'Beauty & Spa' : 'အလှအပနှင့် စပါးလုပ်ငန်း',
    challenge: lang === 'en'
      ? 'Fierce competition in Mandalay spas led to a price-cutting war that devalued their premium brand services.'
      : 'မန္တလေးရှိ စပါးဆိုင်များအကြား ပြင်းထန်သော ဈေးနှုန်းပြိုင်ဆိုင်မှုများကြောင့် အဆင့်မြင့် အမှတ်တံဆိပ်ဝန်ဆောင်မှုများ၏ တန်ဖိုးကျဆင်းလာခြင်း။',
    strategy: lang === 'en'
      ? 'Designed a premium unified Brand Identity (Strategist Fox) emphasizing elite luxury. Backed this with specialized TikTok aesthetic short-form videos showing the relaxing ambient experience.'
      : 'အဆင့်မြင့်ဇိမ်ခံမှုကို အလေးပေးသည့် ပေါင်းစပ်အမှတ်တံဆိပ်ပုံရိပ် (Strategist Fox) ကို ဒီဇိုင်းဆွဲခဲ့ပြီး စိတ်အပန်းပြေစေမည့် ပတ်ဝန်းကျင်အတွေ့အကြုံကို ပြသသည့် အထူးပြု TikTok ဗီဒီယိုတိုများဖြင့် ပံ့ပိုးပေးခဲ့သည်။',
    results: lang === 'en'
      ? 'Boosted weekend bookings to 100% capacity within 4 weeks and successfully raised standard service pricing by 25%.'
      : '၄ ပတ်အတွင်း စနေ၊ တနင်္ဂနွေ ဘွတ်ကင်များကို ၁၀၀ ရာခိုင်နှုန်းအထိ မြှင့်တင်နိုင်ခဲ့ပြီး ပုံမှန်ဝန်ဆောင်မှုနှုန်းထားများကို ၂၅ ရာခိုင်နှုန်းအထိ အောင်မြင်စွာ တိုးမြှင့်နိုင်ခဲ့သည်။',
    metric: '+110%',
    metricLabel: lang === 'en' ? 'Booking Rate Increase' : 'ဘွတ်ကင်ပြုလုပ်မှုနှုန်း တိုးတက်လာခြင်း',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'restaurant',
    title: lang === 'en' ? 'The Golden Leaf Bistro' : 'The Golden Leaf Bistro',
    industry: lang === 'en' ? 'Restaurants' : 'စားသောက်ဆိုင်လုပ်ငန်း',
    challenge: lang === 'en'
      ? 'A newly opened boutique restaurant struggling to generate organic buzz and regular foot traffic during weekday dinner hours.'
      : 'ဖွင့်လှစ်ခါစ စားသောက်ဆိုင်အသစ်တစ်ခုအနေဖြင့် အပတ်စဉ် ညစာစားသုံးချိန်များတွင် သဘာဝအလျောက် လူသိများလာရန်နှင့် ပုံမှန်လာရောက်စားသုံးသူရရှိရန် ရုန်းကန်နေရခြင်း။',
    strategy: lang === 'en'
      ? 'Implemented an automated review acquisition program on Google Maps and developed interactive foodie reels on Facebook and Instagram highlighting secret ingredients.'
      : 'Google Maps တွင် သုံးသပ်ချက်များ အလိုအလျောက်ရယူနိုင်မည့် ပရိုဂရမ်တစ်ခုကို အကောင်အထည်ဖော်ခဲ့ပြီး Facebook နှင့် Instagram တို့တွင် ထူးခြားသော ဟင်းလျာချက်ပြုတ်မှု ဗီဒီယို reels များကို ရေးဆွဲခဲ့သည်။',
    results: lang === 'en'
      ? 'Generated viral coverage with over 450,000 views in Myanmar and created a persistent 40-minute dinner queue outside the door.'
      : 'မြန်မာနိုင်ငံတွင် လူကြည့်ရှုသူ ၄၅၀,၀၀၀ ကျော်ဖြင့် ဟိုးလေးတကျော် ဖြစ်ခဲ့ပြီး ဆိုင်အပြင်ဘက်တွင် မိနစ် ၄၀ ခန့် တန်းစီစောင့်ဆိုင်းရသည့်အထိ ဖြစ်လာခဲ့သည်။',
    metric: '450k+',
    metricLabel: lang === 'en' ? 'Organic Video Views' : 'သဘာဝအလျောက် ဗီဒီယိုကြည့်ရှုသူဦးရေ',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'automotive',
    title: lang === 'en' ? 'AeroDrive Premium Car Care' : 'AeroDrive Premium Car Care',
    industry: lang === 'en' ? 'Automotive' : 'မော်တော်ယာဉ်ဝန်ဆောင်မှုလုပ်ငန်း',
    challenge: lang === 'en'
      ? 'Struggling to educate Yangon car owners on the value of premium ceramic coating and detailing over simple local car wash services.'
      : 'ရန်ကုန်မြို့ရှိ ကားပိုင်ရှင်များအား သာမန်ကားရေဆေးလုပ်ငန်းထက် ပိုမိုကောင်းမွန်သော ကြွေရည်သုတ်ခြင်း (Ceramic Coating) နှင့် အသေးစိတ်သန့်စင်ခြင်းများ၏ တန်ဖိုးကို နားလည်အောင် ရှင်းပြရန် ရုန်းကန်နေရခြင်း။',
    strategy: lang === 'en'
      ? 'Created a high-fidelity website (Designer Fox) with an interactive detailing comparison calculator, paired with deep Local SEO targeting car clubs and luxury vehicle search terms.'
      : 'အသေးစိတ်နှိုင်းယှဉ်တွက်ချက်နိုင်သော ဂဏန်းပေါင်းစက်ပါဝင်သည့် အဆင့်မြင့်ဝက်ဘ်ဆိုက် (Designer Fox) တစ်ခုကို ဖန်တီးခဲ့ပြီး ကားအသင်းအဖွဲ့များနှင့် ဇိမ်ခံကားရှာဖွေမှုများကို ဦးတည်သည့် ဒေသတွင်း SEO နှင့် ပေါင်းစပ်ခဲ့သည်။',
    results: lang === 'en'
      ? 'Generated over 180 inbound booking enquiries online per month, leading to full detailing bays all week.'
      : 'တစ်လလျှင် အွန်လိုင်းမှတစ်ဆင့် ဘွတ်ကင်မေးမြန်းမှု ၁၈၀ ကျော် ရရှိခဲ့ပြီး တစ်ပတ်ပတ်လုံး ကားအသေးစိတ်သန့်စင်ရေးနေရာများ အပြည့်ဖြစ်စေခဲ့သည်။',
    metric: '+280%',
    metricLabel: lang === 'en' ? 'Inbound Inquiries' : 'အွန်လိုင်းမှ မေးမြန်းစုံစမ်းမှုများ',
    image: 'https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&q=80&w=800'
  }
];

export const getWorkItems = (lang: 'en' | 'my'): WorkItem[] => [
  {
    id: 'w1',
    title: lang === 'en' ? 'Boutique Tea Brand Rebirth' : 'လက်ဖက်ရည် အမှတ်တံဆိပ် ပြန်လည်မွေးဖွားခြင်း',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
    client: lang === 'en' ? 'Myanmar Heritage Tea' : 'မြန်မာ့ရိုးရာ လက်ဖက်ရည်'
  },
  {
    id: 'w2',
    title: lang === 'en' ? 'Fashion Hub Launch Campaign' : 'ဖက်ရှင်ဆိုင် မိတ်ဆက်ကမ်ပိန်း',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600',
    client: 'Zayconic Apparel'
  },
  {
    id: 'w3',
    title: lang === 'en' ? 'Gourmet Burger Video Series' : 'အရသာထူးကဲဘာဂါ ဗီဒီယိုစီးရီး',
    category: 'Video Production',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    client: 'Bun-Stop Myanmar'
  },
  {
    id: 'w4',
    title: lang === 'en' ? 'Elite Real Estate Platform' : 'အဆင့်မြင့် အိမ်ခြံမြေ ဝဘ်ဆိုက်',
    category: 'Website Design',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600',
    client: 'Kantharyar Condos'
  },
  {
    id: 'w5',
    title: lang === 'en' ? 'Local Craft Brewery Identity' : 'ဒေသတွင်း ဘီယာချက်စက်ရုံ လက္ခဏာ',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=600',
    client: 'Irrawaddy Brews'
  },
  {
    id: 'w6',
    title: lang === 'en' ? 'Wellness Clinic Social Engine' : 'ကျန်းမာရေးဆေးခန်း ဆိုရှယ်အင်ဂျင်',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600',
    client: lang === 'en' ? 'Nirvana Yoga Clinic' : 'နိဗ္ဗာန ယောဂဆေးခန်း'
  },
  {
    id: 'w7',
    title: lang === 'en' ? 'Cinematic Spa Experience Video' : 'ရုပ်ရှင်ဆန်သော စပါးအတွေ့အကြုံ ဗီဒီယို',
    category: 'Video Production',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=600',
    client: 'Aroma Sanctuary'
  },
  {
    id: 'w8',
    title: lang === 'en' ? 'Automotive Detailing Booking App' : 'မော်တော်ယာဉ်သန့်စင်မှု ဘွတ်ကင်အက်ပ်',
    category: 'Website Design',
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&q=80&w=600',
    client: 'Apex Care Yangon'
  }
];

export const CLIENT_LOGOS = [
  { id: '1', name: 'Myanmar Heritage Coffee', initials: 'MHC' },
  { id: '2', name: 'Mandalay Gold Jewelry', initials: 'MGJ' },
  { id: '3', name: 'Yangon Dental Group', initials: 'YDG' },
  { id: '4', name: 'Bagan Tours & Treks', initials: 'BTT' },
  { id: '5', name: 'Kantharyar Estates', initials: 'KYE' },
  { id: '6', name: 'Saffron & Spice Bistro', initials: 'SSB' },
  { id: '7', name: 'Dagon Auto Detailing', initials: 'DAD' },
  { id: '8', name: 'Aura Premium Spa', initials: 'APS' }
];

export const getTestimonials = (lang: 'en' | 'my'): Testimonial[] => [
  {
    id: 't1',
    name: lang === 'en' ? 'Dr. Thura Kyaw' : 'ဒေါက်တာ သူရကျော်',
    role: lang === 'en' ? 'Medical Director' : 'ဆေးဘက်ဆိုင်ရာ ညွှန်ကြားရေးမှူး',
    company: 'Yangon Dental Group',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
    text: lang === 'en' 
      ? 'Working with Digital Fox transformed our practice. Strategist Fox helped us position ourselves as elite aesthetic dental professionals, while Google Maps optimization increased client walk-ins by 300%. The consultation booking system we built works seamlessly!'
      : 'Digital Fox နဲ့ လက်တွဲလုပ်ကိုင်ခြင်းက ကျွန်တော်တို့ရဲ့ လုပ်ငန်းကို ပြောင်းလဲစေခဲ့ပါတယ်။ စတိတ်ဂျစ် ဖော့စ် က သွားအလှပြုပြင်ခြင်းဆိုင်ရာ ကျွမ်းကျင်ပညာရှင်များအဖြစ် ရပ်တည်နိုင်အောင် ကူညီပေးခဲ့ပြီး Google Maps အဆင့်မြှင့်တင်ခြင်းက ဆေးခန်းသို့ လူကိုယ်တိုင်လာရောက်မှုကို ၃၀၀ ရာခိုင်နှုန်း တိုးတက်စေခဲ့ပါတယ်။ အွန်လိုင်းဘွတ်ကင်စနစ်ကလည်း အဆင်ပြေလွန်းပါတယ်!',
    videoPlaceholder: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=400',
    rating: 5
  },
  {
    id: 't2',
    name: lang === 'en' ? 'Daw Phyu Phyu Thin' : 'ဒေါ်ဖြူဖြူသင်း',
    role: lang === 'en' ? 'Founder & CEO' : 'တည်ထောင်သူနှင့် စီးအီးအို',
    company: 'Luxe Aura Spa',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    text: lang === 'en'
      ? 'We were skeptical about TikTok marketing, but Creator Fox developed a video production blueprint that generated 500,000 viral views in Yangon. Our weekend bookings are permanently full and we successfully increased our prices without losing customers.'
      : 'စစချင်းမှာ TikTok စျေးကွက်ရှာဖွေရေးကို သံသယရှိခဲ့ပေမယ့် Creator Fox က ရန်ကုန်မှာ လူကြည့် ၅ သိန်းကျော်အဖြစ် သဘာဝအလျောက် ရရှိစေခဲ့တဲ့ ဗီဒီယိုထုတ်လုပ်မှုပုံစံကို ဖော်ဆောင်ပေးခဲ့ပါတယ်။ အခုဆို စနေ၊ တနင်္ဂနွေ ဘွတ်ကင်တွေ အမြဲအပြည့်ဖြစ်နေပြီး ဝယ်ယူသူမဆုံးရှုံးစေဘဲ ဈေးနှုန်းတွေကိုပါ အောင်မြင်စွာ တိုးမြှင့်နိုင်ခဲ့ပါတယ်။',
    videoPlaceholder: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    rating: 5
  },
  {
    id: 't3',
    name: lang === 'en' ? 'U Nay Lin' : 'ဦးနေလင်း',
    role: lang === 'en' ? 'Managing Director' : 'စီမံခန့်ခွဲမှုဒါရိုက်တာ',
    company: 'AeroDrive Premium Car Care',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    text: lang === 'en'
      ? 'Designer Fox built a website experience that behaves like an interactive product itself. The dynamic price estimator has automated our pre-booking lead capture completely. Google Maps optimizations have placed us as #1 for detailing searches in Mandalay!'
      : 'Designer Fox ဟာ ဆန်းသစ်ပြီး အသုံးပြုရလွယ်ကူတဲ့ ဝက်ဘ်ဆိုက်အတွေ့အကြုံကို ဖန်တီးပေးခဲ့ပါတယ်။ ဈေးနှုန်းတွက်ချက်စနစ်ကလည်း ဘွတ်ကင်လုပ်ငန်းစဉ်ကို အလိုအလျောက်လွယ်ကူသွားစေပါတယ်။ Google Maps အဆင့်မြှင့်တင်မှုကြောင့် မန္တလေးမှာ ကားအသေးစိတ်သန့်စင်ရေး ရှာဖွေမှုတွေမှာ နံပါတ် ၁ နေရာ ရရှိထားပါတယ်!',
    videoPlaceholder: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    rating: 5
  }
];
