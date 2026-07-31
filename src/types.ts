export interface PlantCategory {
  id: string;
  name: string;
  emoji: string;
  title: string;
  description: string;
  tip: string;
  imageSeed: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalModalType {
  type: 'about' | 'contact' | 'privacy' | 'disclosure' | 'terms' | null;
}

export interface AnalyticsEvent {
  eventName: string;
  location: string;
  timestamp: string;
  url: string;
}
