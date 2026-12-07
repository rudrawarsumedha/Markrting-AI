import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Loader2, Sparkles, TrendingUp } from 'lucide-react';
import { generateImprovements } from '../services/aiApi';
import {
  AnalyticsState,
  BusinessProfile,
  ImprovementTip,
  NavSection,
  OfferItem,
  Product,
} from '../types';

interface ImprovementsSectionProps {
  profile: BusinessProfile;
  products: Product[];
  offers: OfferItem[];
  analytics: AnalyticsState;
  postsCount: number;
  improvements: ImprovementTip[];
  onSetImprovements: (tips: ImprovementTip[]) => void;
  onToggleComplete: (id: string) => void;
  onNavigate: (tab: NavSection) => void;
}

function mapAreaToTab(area: string): NavSection {
  switch (area) {
    case 'Products':
      return 'products';
    case 'Social Posts':
      return 'content';
    case 'Offers':
      return 'offers';
    case 'Customer Reach':
      return 'customers';
    case 'Shop Profile':
      return 'profile';
    default:
      return 'content';
  }
}

export const ImprovementsSection: React.FC<ImprovementsSectionProps> = ({
  profile,
  products,
  offers,
  analytics,
  postsCount,
  improvements,
  onSetImprovements,
  onToggleComplete,
  onNavigate,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefreshAdvice = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateImprovements({
        profile,
        products,
        offers,
        analytics,
        postsCount,
      });

      const nextTips: ImprovementTip[] = (result.improvements || []).map((item, idx) => ({
        id: `imp-${Date.now()}-${idx}`,
        title: item.title,
        priority: item.priority === 'High' ? 'High' : 'Medium',
        area: item.area,
        actionStep: item.actionStep,
        expectedImpact: item.expectedImpact,
        targetTab: mapAreaToTab(item.area),
        completed: false,
      }));
      onSetImprovements(nextTips);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate improvements right now.');
    } finally {
      setLoading(false);
    }
  };

  const completedCount = improvements.filter((t) => t.completed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Growth Improvements</h2>
          <p className="mt-1 text-sm text-slate-600">
            Practical next steps tailored to your current products, offers, and customer activity.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefreshAdvice}
          disabled={loading}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? 'Reviewing Your Shop...' : 'Get Fresh AI Advice'}
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {improvements.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4">
          <p className="text-sm font-medium text-slate-800">
            Action Checklist Progress
          </p>
          <p className="font-mono text-sm font-semibold text-teal-700 tabular-nums">
            {completedCount} / {improvements.length} Done
          </p>
        </div>
      )}

      {improvements.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <TrendingUp className="mx-auto h-9 w-9 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-800">No improvement checklist yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Click Get Fresh AI Advice to review your shop and see quick wins.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {improvements.map((tip) => (
            <article
              key={tip.id}
              className={`rounded-xl border bg-white p-5 transition-colors sm:p-6 ${
                tip.completed ? 'border-slate-200 bg-slate-50/70' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(tip.id)}
                    aria-label={tip.completed ? `Mark "${tip.title}" incomplete` : `Mark "${tip.title}" complete`}
                    className="mt-0.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-teal-700 shrink-0"
                  >
                    {tip.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <Circle className="h-6 w-6" />
                    )}
                  </button>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      <span className={tip.priority === 'High' ? 'font-semibold text-amber-700' : 'text-slate-600'}>
                        {tip.priority} Priority
                      </span>{' '}
                      · {tip.area}
                    </p>
                    <h3
                      className={`mt-1 text-base font-bold ${
                        tip.completed ? 'text-slate-500 line-through' : 'text-slate-900'
                      }`}
                    >
                      {tip.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{tip.actionStep}</p>
                    <p className="mt-2 text-xs text-slate-500">
                      <strong className="font-semibold text-slate-700">Expected impact:</strong> {tip.expectedImpact}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(tip.targetTab)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-700 whitespace-nowrap shrink-0"
                >
                  Open {tip.area}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
