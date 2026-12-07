import {
  AnalyticsState,
  BusinessProfile,
  CustomerPersona,
  ImprovementTip,
  MarketingIdea,
  OfferItem,
  Product,
} from '../types';

async function postAi<T>(endpoint: string, payload: unknown): Promise<T> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status}). Please try again.`);
  }
  return data as T;
}

export async function generateMarketingContent(params: {
  profile: BusinessProfile;
  products: Product[];
  selectedProduct?: Product | null;
  channel: string;
  goal: string;
  extraNote?: string;
}): Promise<{
  items: Array<{
    headline: string;
    caption: string;
    hashtags: string[];
    callToAction: string;
  }>;
}> {
  return postAi('/api/ai/content', params);
}

export async function generateMarketingIdeas(params: {
  profile: BusinessProfile;
  products: Product[];
  focus: string;
}): Promise<{
  ideas: Array<Omit<MarketingIdea, 'id' | 'saved'>>;
}> {
  return postAi('/api/ai/ideas', params);
}

export async function generateTargetCustomers(params: {
  profile: BusinessProfile;
  products: Product[];
}): Promise<{
  customers: Array<Omit<CustomerPersona, 'id'>>;
}> {
  return postAi('/api/ai/customers', params);
}

export async function generateOfferSuggestions(params: {
  profile: BusinessProfile;
  products: Product[];
  goal: string;
}): Promise<{
  offers: Array<Omit<OfferItem, 'id' | 'active' | 'redemptions'>>;
}> {
  return postAi('/api/ai/offers', params);
}

export async function generateImprovements(params: {
  profile: BusinessProfile;
  products: Product[];
  offers: OfferItem[];
  analytics: AnalyticsState;
  postsCount: number;
}): Promise<{
  improvements: Array<Omit<ImprovementTip, 'id' | 'targetTab' | 'completed'>>;
}> {
  return postAi('/api/ai/improvements', params);
}
