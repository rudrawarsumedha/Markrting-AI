import React, { useState } from 'react';
import { BarChart3, PlusCircle } from 'lucide-react';
import { AnalyticsState, GeneratedPost, OfferItem } from '../types';

interface AnalyticsSectionProps {
  analytics: AnalyticsState;
  posts: GeneratedPost[];
  offers: OfferItem[];
  onLogWeek: (newReach: number, newInquiries: number) => void;
}

export const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({
  analytics,
  posts,
  offers,
  onLogWeek,
}) => {
  const [reachInput, setReachInput] = useState('250');
  const [inquiriesInput, setInquiriesInput] = useState('12');

  const maxWeeklyReach = Math.max(...analytics.weeklyData.map((w) => w.reach), 1);
  const postedCount = posts.filter((p) => p.posted).length;
  const totalOfferRedemptions = offers.reduce((sum, o) => sum + o.redemptions, 0);

  const handleLogCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const reach = Math.max(0, parseInt(reachInput, 10) || 0);
    const inquiries = Math.max(0, parseInt(inquiriesInput, 10) || 0);
    onLogWeek(reach, inquiries);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Marketing Analytics</h2>
        <p className="mt-1 text-sm text-slate-600">
          Simple numbers showing how many neighbors see your posts, ask about products, and redeem offers.
        </p>
      </div>

      {/* 4 Key Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total People Reached</p>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
            {analytics.totalReach.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-emerald-700">Last 4 weeks combined</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Shop Profile Views</p>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
            {analytics.profileViews.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Google &amp; social clicks</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Customer Inquiries</p>
          <p className="mt-2 font-mono text-2xl font-bold text-teal-700 tabular-nums sm:text-3xl">
            {analytics.customerInquiries.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Messages, calls &amp; visits</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Offer Redemptions</p>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
            {totalOfferRedemptions}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            From {postedCount} published posts
          </p>
        </div>
      </div>

      {/* Chart + Channel Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weekly Reach Bar Chart */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Weekly Reach &amp; Inquiries</h3>
              <p className="mt-0.5 text-xs text-slate-500">Steady growth as you share posts regularly</p>
            </div>
            <BarChart3 className="h-5 w-5 text-slate-400" />
          </div>

          <div className="mt-6 space-y-4">
            {analytics.weeklyData.map((week) => {
              const widthPct = Math.max(8, Math.round((week.reach / maxWeeklyReach) * 100));
              return (
                <div key={week.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800">{week.label}</span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {week.reach} reach · {week.inquiries} inquiries
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Channel Breakdown */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
          <h3 className="text-base font-semibold text-slate-900">Where Customers Find You</h3>
          <p className="mt-0.5 text-xs text-slate-500">Estimated share of inquiries by channel</p>

          <div className="mt-5 divide-y divide-slate-100">
            {analytics.channelBreakdown.map((item) => (
              <div key={item.channel} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-800">{item.channel}</p>
                  <p className="font-mono text-xs text-slate-500 tabular-nums">
                    {item.inquiries} inquiries
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-teal-700 tabular-nums">
                  {item.sharePercent}%
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Simple Weekly Check-In Logger */}
      <form onSubmit={handleLogCheckIn} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-semibold text-slate-900">Log New Weekly Results</h3>
        <p className="mt-1 text-xs text-slate-500">
          Add your latest Instagram, WhatsApp, or in-store inquiry numbers to keep your chart up to date.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
          <div>
            <label htmlFor="log-reach" className="block text-sm font-medium text-slate-800">
              People Reached This Week
            </label>
            <input
              id="log-reach"
              type="number"
              min="0"
              value={reachInput}
              onChange={(e) => setReachInput(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm tabular-nums focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="log-inquiries" className="block text-sm font-medium text-slate-800">
              Customer Inquiries / Clicks
            </label>
            <input
              id="log-inquiries"
              type="number"
              min="0"
              value={inquiriesInput}
              onChange={(e) => setInquiriesInput(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm tabular-nums focus:border-teal-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap"
          >
            <PlusCircle className="h-4 w-4" />
            Add to Analytics
          </button>
        </div>
      </form>
    </div>
  );
};
