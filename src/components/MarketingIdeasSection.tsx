import React, { useState } from 'react';
import { Bookmark, Lightbulb, Loader2, PenTool, Sparkles } from 'lucide-react';
import { generateMarketingIdeas } from '../services/aiApi';
import { BusinessProfile, MarketingIdea, Product } from '../types';

interface MarketingIdeasSectionProps {
  profile: BusinessProfile;
  products: Product[];
  ideas: MarketingIdea[];
  onSetIdeas: (ideas: MarketingIdea[]) => void;
  onToggleSaveIdea: (id: string) => void;
  onTurnIntoPost: (note: string) => void;
}

const FOCUS_OPTIONS = [
  'Bring in more local walk-in shoppers this week',
  'Boost slow weekday afternoon sales',
  'Get existing customers to bring a friend',
  'Sell more of my highest-margin items',
];

export const MarketingIdeasSection: React.FC<MarketingIdeasSectionProps> = ({
  profile,
  products,
  ideas,
  onSetIdeas,
  onToggleSaveIdea,
  onTurnIntoPost,
}) => {
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filterSaved, setFilterSaved] = useState<'all' | 'saved'>('all');

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateMarketingIdeas({ profile, products, focus });
      const freshIdeas: MarketingIdea[] = (result.ideas || []).map((item, idx) => ({
        id: `idea-${Date.now()}-${idx}`,
        title: item.title,
        effort: item.effort === 'Medium' ? 'Medium' : 'Low',
        timeframe: item.timeframe,
        summary: item.summary,
        steps: item.steps || [],
        whyItWorks: item.whyItWorks,
        saved: false,
      }));
      const keptSaved = ideas.filter((i) => i.saved);
      onSetIdeas([...freshIdeas, ...keptSaved]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load marketing ideas.');
    } finally {
      setLoading(false);
    }
  };

  const visibleIdeas = filterSaved === 'saved' ? ideas.filter((i) => i.saved) : ideas;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Marketing Ideas</h2>
        <p className="mt-1 text-sm text-slate-600">
          Simple, practical promotional campaigns designed for small shops with busy schedules.
        </p>
      </div>

      {/* Idea Generator Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex-1">
            <label htmlFor="idea-focus" className="block text-sm font-medium text-slate-800">
              What do you want to achieve?
            </label>
            <select
              id="idea-focus"
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              {FOCUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'Thinking of Ideas...' : 'Suggest New Ideas'}
          </button>
        </div>

        {error && (
          <div role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-900">
          Campaign Ideas ({visibleIdeas.length})
        </h3>
        <div className="inline-flex rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setFilterSaved('all')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              filterSaved === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Ideas
          </button>
          <button
            type="button"
            onClick={() => setFilterSaved('saved')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              filterSaved === 'saved' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Saved ({ideas.filter((i) => i.saved).length})
          </button>
        </div>
      </div>

      {visibleIdeas.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Lightbulb className="mx-auto h-9 w-9 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-800">No saved ideas yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Generate ideas above or switch back to All Ideas to bookmark your favorites.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleIdeas.map((idea) => (
            <article
              key={idea.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {idea.effort} Effort · {idea.timeframe}
                </p>
                <h4 className="mt-1.5 text-lg font-bold text-slate-900">{idea.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{idea.summary}</p>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-800">How to run it:</p>
                  <ol className="mt-2 space-y-2 text-sm text-slate-600">
                    {idea.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  <strong className="font-semibold text-slate-700">Why it works:</strong> {idea.whyItWorks}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onTurnIntoPost(`Promote campaign: ${idea.title} — ${idea.summary}`)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 whitespace-nowrap shrink-0"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Turn into Social Post
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSaveIdea(idea.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    idea.saved
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {idea.saved ? 'Saved' : 'Save Idea'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
