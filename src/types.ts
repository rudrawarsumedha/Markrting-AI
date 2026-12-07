export type NavSection =
  | 'overview'
  | 'profile'
  | 'products'
  | 'content'
  | 'ideas'
  | 'customers'
  | 'offers'
  | 'analytics'
  | 'improvements';

export interface BusinessProfile {
  name: string;
  category: string;
  location: string;
  tone: 'Friendly & Warm' | 'Professional & Clear' | 'Playful & Bold' | 'Local & Cozy';
  description: string;
  hours: string;
  contactOrLink: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  description: string;
  featured: boolean;
  createdAt: string;
}

export interface GeneratedPost {
  id: string;
  channel: 'Instagram' | 'Facebook' | 'WhatsApp Status' | 'Google Business' | 'Flyer Copy';
  goal: string;
  productName: string;
  headline: string;
  caption: string;
  hashtags: string[];
  callToAction: string;
  posted: boolean;
  createdAt: string;
}

export interface MarketingIdea {
  id: string;
  title: string;
  effort: 'Low' | 'Medium';
  timeframe: string;
  summary: string;
  steps: string[];
  whyItWorks: string;
  saved: boolean;
}

export interface CustomerPersona {
  id: string;
  segmentName: string;
  ageAndRole: string;
  whatTheyCareAbout: string;
  whereToReach: string;
  bestMessage: string;
  bestTime: string;
}

export interface OfferItem {
  id: string;
  title: string;
  discountType: string;
  promoCode: string;
  validFor: string;
  description: string;
  promoPostText: string;
  active: boolean;
  redemptions: number;
}

export interface ImprovementTip {
  id: string;
  title: string;
  priority: 'High' | 'Medium';
  area: 'Products' | 'Social Posts' | 'Offers' | 'Customer Reach' | 'Shop Profile';
  actionStep: string;
  expectedImpact: string;
  targetTab: NavSection;
  completed: boolean;
}

export interface WeeklyMetric {
  label: string;
  reach: number;
  inquiries: number;
  posts: number;
}

export interface AnalyticsState {
  totalReach: number;
  profileViews: number;
  customerInquiries: number;
  offerRedemptions: number;
  weeklyData: WeeklyMetric[];
  channelBreakdown: {
    channel: string;
    sharePercent: number;
    inquiries: number;
  }[];
}
