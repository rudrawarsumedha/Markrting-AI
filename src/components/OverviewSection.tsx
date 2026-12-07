import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Lightbulb,
  Package,
  PenTool,
  Percent,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/starterData';
import {
  AnalyticsState,
  BusinessProfile,
  GeneratedPost,
  ImprovementTip,
  NavSection,
  OfferItem,
  Product,
} from '../types';

interface OverviewSectionProps {
  profile: BusinessProfile;
  products: Product[];
  posts: GeneratedPost[];
  offers: OfferItem[];
  analytics: AnalyticsState;
  improvements: ImprovementTip[];
  onNavigate: (tab: NavSection) => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  profile,
  products,
  posts,
  offers,
  analytics,
  improvements,
  onNavigate,
}) => {
  const [imgError, setImgError] = useState(false);

  const activeOffersCount = offers.filter((o) => o.active).length;
  const openTipsCount = improvements.filter((t) => !t.completed).length;

  const quickTools: Array<{
    tab: NavSection;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }> = [
    {
      tab: 'profile',
      title: '1. Business Profile',
      subtitle: 'Update shop name, hours, and tone',
      icon: <Store className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'products',
      title: '2. Add Products',
      subtitle: 'Manage items, prices, and descriptions',
      icon: <Package className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'content',
      title: '3. AI Content Generator',
      subtitle: 'Write social captions and local ads',
      icon: <PenTool className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'ideas',
      title: '4. Marketing Ideas',
      subtitle: 'Get simple campaign ideas for this week',
      icon: <Lightbulb className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'customers',
      title: '5. Target Customers',
      subtitle: 'See who buys and where to reach them',
      icon: <Users className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'offers',
      title: '6. Offers & Discounts',
      subtitle: 'Create promo codes and bundle deals',
      icon: <Percent className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'analytics',
      title: '7. Analytics',
      subtitle: 'Track reach, inquiries, and post growth',
      icon: <BarChart3 className="h-5 w-5 text-teal-700" />,
    },
    {
      tab: 'improvements',
      title: '8. Improvements',
      subtitle: `${openTipsCount} suggested steps to grow sales`,
      icon: <TrendingUp className="h-5 w-5 text-teal-700" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner Split */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-teal-700">
                {profile.category || 'Small Business'} · {profile.location || 'Local Shop'}
              </p>
              <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                Welcome back, {profile.name || 'Shop Owner'}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Create ready-to-post captions, discover local promotions, and track how your marketing brings customers through the door—all in plain English.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('content')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4" />
                Create a Social Post
              </button>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Add a Product
              </button>
            </div>
          </div>

          <div className="relative min-h-[210px] bg-slate-100 lg:col-span-5 lg:min-h-[260px]">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt={`${profile.name || 'Small business'} storefront and counter`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50 p-6 text-center">
                <Store className="h-10 w-10 text-teal-700" />
                <p className="mt-2 text-sm font-semibold text-slate-800">{profile.name || 'Your Shop'}</p>
                <p className="mt-1 text-xs text-slate-500">{profile.hours}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section aria-label="Shop Marketing Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Products Listed</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
            {products.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Ready to promote</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Posts Created</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
            {posts.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Saved &amp; published</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Active Offers</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
            {activeOffersCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Special customer deals</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Customer Inquiries</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-teal-700 tabular-nums sm:text-3xl">
            {analytics.customerInquiries}
          </p>
          <p className="mt-1 text-xs text-slate-500">Clicks, calls &amp; walk-ins</p>
        </div>
      </section>

      {/* All 8 Marketing Tools */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Your Marketing Toolkit</h3>
            <p className="mt-1 text-sm text-slate-600">
              Tap any tool below to update your shop details or generate fresh marketing materials.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickTools.map((tool) => (
            <button
              key={tool.tab}
              type="button"
              onClick={() => onNavigate(tool.tab)}
              className="group flex min-h-[112px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-teal-500 hover:bg-teal-50/30 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 transition-colors group-hover:bg-teal-100/70">
                  {tool.icon}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700" />
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold text-slate-900">{tool.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{tool.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
