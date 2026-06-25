export interface Mascot {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  responsibilities: string[];
  skills: string[];
  accentColor: string;
}

export interface World {
  id: number;
  name: string;
  role: string;
  mascotImage: string;
  text: string;
  services: string[];
  theme: {
    bg: string;
    border: string;
    glow: string;
    accent: string;
  };
  visualElements: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  strategy: string;
  results: string;
  metric: string;
  metricLabel: string;
  image: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: 'Branding' | 'Social Media' | 'Video Production' | 'Website Design';
  image: string;
  client: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  videoPlaceholder: string;
  rating: number;
}

export interface Inquiry {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  timestamp: string;
}
