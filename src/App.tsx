import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Home,
  Lightbulb,
  Menu,
  Package,
  PenTool,
  Percent,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { AnalyticsSection } from './components/AnalyticsSection';
import { BusinessProfileSection } from './components/BusinessProfileSection';
import { ContentGeneratorSection } from './components/ContentGeneratorSection';
import { ImprovementsSection } from './components/ImprovementsSection';
import { MarketingIdeasSection } from './components/MarketingIdeasSection';
import { OffersSection } from './components/OffersSection';
import { OverviewSection } from './components/OverviewSection';
import { ProductsSection } from './components/ProductsSection';
import { TargetCustomersSection } from './components/TargetCustomersSection';
import {
  DEFAULT_ANALYTICS,
  DEFAULT_CUSTOMERS,
  DEFAULT_IDEAS,
  DEFAULT_IMPROVEMENTS,
  DEFAULT_OFFERS,
  DEFAULT_POSTS,
  DEFAULT_PRODUCTS,
  DEFAULT_PROFILE,
} from './data/starterData';
import {
  AnalyticsState,
  BusinessProfile,
  CustomerPersona,
  GeneratedPost,
  ImprovementTip,
  MarketingIdea,
  NavSection,
  OfferItem,
  Product,
} from './types';

function useLocalStorageState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        return JSON.parse(raw) as T;
      }
    } catch {
      // ignore storage errors
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [key, state]);

  return [state, setState] as const;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', shortLabel: 'Home', icon: Home },
  { id: 'profile', label: 'Business Profile', shortLabel: 'Profile', icon: Store },
  { id: 'products', label: 'Products', shortLabel: 'Products', icon: Package },
  { id: 'content', label: 'Content Generator', shortLabel: 'Create Ad', icon: PenTool },
  { id: 'ideas', label: 'Marketing Ideas', shortLabel: 'Ideas', icon: Lightbulb },
  { id: 'customers', label: 'Target Customers', shortLabel: 'Customers', icon: Users },
  { id: 'offers', label: 'Offers & Discounts', shortLabel: 'Offers', icon: Percent },
  { id: 'analytics', label: 'Analytics', shortLabel: 'Analytics', icon: BarChart3 },
  { id: 'improvements', label: 'Improvements', shortLabel: 'Tips', icon: TrendingUp },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavSection>('overview');
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [profile, setProfile] = useLocalStorageState<BusinessProfile>(
    'marketmate_profile_v1',
    DEFAULT_PROFILE
  );
  const [products, setProducts] = useLocalStorageState<Product[]>(
    'marketmate_products_v1',
    DEFAULT_PRODUCTS
  );
  const [posts, setPosts] = useLocalStorageState<GeneratedPost[]>(
    'marketmate_posts_v1',
    DEFAULT_POSTS
  );
  const [ideas, setIdeas] = useLocalStorageState<MarketingIdea[]>(
    'marketmate_ideas_v1',
    DEFAULT_IDEAS
  );
  const [customers, setCustomers] = useLocalStorageState<CustomerPersona[]>(
    'marketmate_customers_v1',
    DEFAULT_CUSTOMERS
  );
  const [offers, setOffers] = useLocalStorageState<OfferItem[]>(
    'marketmate_offers_v1',
    DEFAULT_OFFERS
  );
  const [analytics, setAnalytics] = useLocalStorageState<AnalyticsState>(
    'marketmate_analytics_v1',
    DEFAULT_ANALYTICS
  );
  const [improvements, setImprovements] = useLocalStorageState<ImprovementTip[]>(
    'marketmate_improvements_v1',
    DEFAULT_IMPROVEMENTS
  );

  // Cross-tab prefill helpers for Content Generator
  const [preselectedProductId, setPreselectedProductId] = useState<string | null>(null);
  const [prefillNote, setPrefillNote] = useState<string>('');

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (tab: NavSection) => {
    setActiveTab(tab);
    setMobileMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearPrefill = useCallback(() => {
    setPreselectedProductId(null);
    setPrefillNote('');
  }, []);

  const handlePromoteProduct = (product: Product) => {
    setPreselectedProductId(product.id);
    setPrefillNote('');
    navigateTo('content');
  };

  const handleOpenContentWithNote = (note: string) => {
    setPreselectedProductId(null);
    setPrefillNote(note);
    navigateTo('content');
  };

  const handleSaveProfile = (updated: BusinessProfile) => {
    setProfile(updated);
    showToast('Business profile saved.');
  };

  const handleApplyPreset = (presetProfile: BusinessProfile, presetProducts: Product[]) => {
    setProfile(presetProfile);
    setProducts(presetProducts);
    showToast(`Loaded ${presetProfile.name} sample shop.`);
  };

  const handleAddProduct = (newProd: Omit<Product, 'id' | 'createdAt'>) => {
    const product: Product = {
      ...newProd,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [product, ...prev]);
    showToast(`Added "${product.name}".`);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`Updated "${updated.name}".`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product removed.');
  };

  const handleSavePosts = (newPosts: GeneratedPost[]) => {
    setPosts((prev) => [...newPosts, ...prev]);
    showToast(`Generated ${newPosts.length} ready-to-use posts.`);
  };

  const handleTogglePosted = (postId: string) => {
    let becamePosted = false;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        becamePosted = !p.posted;
        return { ...p, posted: !p.posted };
      })
    );
    if (becamePosted) {
      setAnalytics((prev) => {
        const updatedWeeks = [...prev.weeklyData];
        const lastIdx = updatedWeeks.length - 1;
        if (lastIdx >= 0) {
          updatedWeeks[lastIdx] = {
            ...updatedWeeks[lastIdx],
            reach: updatedWeeks[lastIdx].reach + 95,
            inquiries: updatedWeeks[lastIdx].inquiries + 4,
            posts: updatedWeeks[lastIdx].posts + 1,
          };
        }
        return {
          ...prev,
          totalReach: prev.totalReach + 95,
          profileViews: prev.profileViews + 24,
          customerInquiries: prev.customerInquiries + 4,
          weeklyData: updatedWeeks,
        };
      });
      showToast('Post marked as published and analytics updated.');
    }
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const handleToggleSaveIdea = (id: string) => {
    setIdeas((prev) => prev.map((i) => (i.id === id ? { ...i, saved: !i.saved } : i)));
  };

  const handleAddOffer = (offer: Omit<OfferItem, 'id' | 'active' | 'redemptions'>) => {
    const item: OfferItem = {
      ...offer,
      id: `offer-${Date.now()}`,
      active: true,
      redemptions: 0,
    };
    setOffers((prev) => [item, ...prev]);
    showToast(`Added offer "${item.title}".`);
  };

  const handleAddSuggestedOffers = (
    suggested: Array<Omit<OfferItem, 'id' | 'active' | 'redemptions'>>
  ) => {
    const created: OfferItem[] = suggested.map((o, idx) => ({
      ...o,
      id: `offer-${Date.now()}-${idx}`,
      active: true,
      redemptions: 0,
    }));
    setOffers((prev) => [...created, ...prev]);
    showToast(`Added ${created.length} AI-suggested offers.`);
  };

  const handleToggleOfferActive = (id: string) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  const handleIncrementOfferRedemption = (id: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, redemptions: o.redemptions + 1 } : o))
    );
    setAnalytics((prev) => ({
      ...prev,
      offerRedemptions: prev.offerRedemptions + 1,
      customerInquiries: prev.customerInquiries + 1,
    }));
  };

  const handleDeleteOffer = (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
  };

  const handleLogAnalyticsWeek = (newReach: number, newInquiries: number) => {
    setAnalytics((prev) => {
      const nextNum = prev.weeklyData.length + 1;
      const nextWeeks = [
        ...prev.weeklyData.slice(-5),
        {
          label: `Week ${nextNum}`,
          reach: newReach,
          inquiries: newInquiries,
          posts: 1,
        },
      ];
      return {
        ...prev,
        totalReach: prev.totalReach + newReach,
        profileViews: prev.profileViews + Math.round(newReach * 0.22),
        customerInquiries: prev.customerInquiries + newInquiries,
        weeklyData: nextWeeks,
      };
    });
    showToast('Weekly results added to Analytics.');
  };

  const handleToggleImprovement = (id: string) => {
    setImprovements((prev) =>
      prev.map((tip) => (tip.id === id ? { ...tip, completed: !tip.completed } : tip))
    );
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];
  const mobileBottomTabs: NavSection[] = ['overview', 'products', 'content', 'ideas'];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <div className="flex h-16 items-center border-b border-slate-200 px-6">
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap"
            >
              MarketMate <span className="text-teal-700">AI</span>
            </button>
          </div>

          <nav aria-label="Primary Navigation" className="flex-1 space-y-1 p-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-teal-700' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-200 p-4">
            <button
              type="button"
              onClick={() => navigateTo('profile')}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-left transition-colors hover:border-teal-500"
            >
              <p className="text-xs font-medium text-slate-500">Active Shop</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                {profile.name || 'Set up your shop'}
              </p>
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Top Header (non-sticky so fixed bottom bar stays well under 15% mobile sticky cap) */}
          <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              MarketMate <span className="text-teal-700">AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMoreOpen(true)}
              aria-label="Open all marketing tools"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <Menu className="h-5 w-5" />
              <span>All Tools</span>
            </button>
          </header>

          {/* Desktop Top Workspace Bar (Clean 3-Zone Contract) */}
          <header className="hidden h-16 items-center justify-between gap-8 border-b border-slate-200 bg-white px-8 lg:flex">
            <h1 className="text-base font-semibold text-slate-900 whitespace-nowrap shrink-0">
              {currentNav.label}
            </h1>

            <p className="truncate text-sm text-slate-500">
              {profile.name || 'Your Business'} · {profile.category || 'Local Shop'}
            </p>

            <button
              type="button"
              onClick={() => navigateTo('content')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Create Post
            </button>
          </header>

          {/* Toast Feedback */}
          {toastMessage && (
            <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
              <div
                role="status"
                className="flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-medium text-teal-900"
              >
                <span>{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => setToastMessage(null)}
                  aria-label="Dismiss notification"
                  className="ml-3 rounded p-1 text-teal-700 hover:bg-teal-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Active Page Viewport */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 lg:pb-12">
            {activeTab === 'overview' && (
              <OverviewSection
                profile={profile}
                products={products}
                posts={posts}
                offers={offers}
                analytics={analytics}
                improvements={improvements}
                onNavigate={navigateTo}
              />
            )}

            {activeTab === 'profile' && (
              <BusinessProfileSection
                profile={profile}
                onSaveProfile={handleSaveProfile}
                onApplyPreset={handleApplyPreset}
              />
            )}

            {activeTab === 'products' && (
              <ProductsSection
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onPromoteProduct={handlePromoteProduct}
              />
            )}

            {activeTab === 'content' && (
              <ContentGeneratorSection
                profile={profile}
                products={products}
                posts={posts}
                preselectedProductId={preselectedProductId}
                prefillNote={prefillNote}
                onClearPrefill={clearPrefill}
                onSavePosts={handleSavePosts}
                onTogglePosted={handleTogglePosted}
                onDeletePost={handleDeletePost}
              />
            )}

            {activeTab === 'ideas' && (
              <MarketingIdeasSection
                profile={profile}
                products={products}
                ideas={ideas}
                onSetIdeas={setIdeas}
                onToggleSaveIdea={handleToggleSaveIdea}
                onTurnIntoPost={handleOpenContentWithNote}
              />
            )}

            {activeTab === 'customers' && (
              <TargetCustomersSection
                profile={profile}
                products={products}
                customers={customers}
                onSetCustomers={setCustomers}
                onWriteForCustomer={handleOpenContentWithNote}
              />
            )}

            {activeTab === 'offers' && (
              <OffersSection
                profile={profile}
                products={products}
                offers={offers}
                onAddOffer={handleAddOffer}
                onAddSuggestedOffers={handleAddSuggestedOffers}
                onToggleActive={handleToggleOfferActive}
                onIncrementRedemption={handleIncrementOfferRedemption}
                onDeleteOffer={handleDeleteOffer}
                onPromoteOffer={handleOpenContentWithNote}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsSection
                analytics={analytics}
                posts={posts}
                offers={offers}
                onLogWeek={handleLogAnalyticsWeek}
              />
            )}

            {activeTab === 'improvements' && (
              <ImprovementsSection
                profile={profile}
                products={products}
                offers={offers}
                analytics={analytics}
                postsCount={posts.length}
                improvements={improvements}
                onSetImprovements={setImprovements}
                onToggleComplete={handleToggleImprovement}
                onNavigate={navigateTo}
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Fixed, 64px height) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid h-16 grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
      >
        {mobileBottomTabs.map((tabId) => {
          const item = NAV_ITEMS.find((n) => n.id === tabId)!;
          const Icon = item.icon;
          const isActive = activeTab === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => navigateTo(tabId)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-teal-700 font-semibold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="truncate max-w-full">{item.shortLabel}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMoreOpen(true)}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors ${
            !mobileBottomTabs.includes(activeTab)
              ? 'text-teal-700 font-semibold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Menu className="h-5 w-5" />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile All-Tools Bottom Sheet */}
      {mobileMoreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Marketing Tools"
          className="fixed inset-0 z-50 flex items-end bg-slate-900/50 backdrop-blur-xs lg:hidden"
        >
          <div className="w-full rounded-t-3xl bg-white p-5 pb-8 shadow-xl">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300" />
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-base font-bold text-slate-900">All Marketing Tools</p>
                <p className="text-xs text-slate-500">{profile.name || 'Your Business'}</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                aria-label="Close menu"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 max-h-[65vh] overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-teal-700' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
