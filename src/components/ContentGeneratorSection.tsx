import React, { useEffect, useState } from 'react';
import { Check, Copy, Loader2, Send, Sparkles, Trash2 } from 'lucide-react';
import { generateMarketingContent } from '../services/aiApi';
import { BusinessProfile, GeneratedPost, Product } from '../types';

interface ContentGeneratorSectionProps {
  profile: BusinessProfile;
  products: Product[];
  posts: GeneratedPost[];
  preselectedProductId: string | null;
  prefillNote: string;
  onClearPrefill: () => void;
  onSavePosts: (newPosts: GeneratedPost[]) => void;
  onTogglePosted: (postId: string) => void;
  onDeletePost: (postId: string) => void;
}

const CHANNELS: GeneratedPost['channel'][] = [
  'Instagram',
  'Facebook',
  'WhatsApp Status',
  'Google Business',
  'Flyer Copy',
];

const GOALS = [
  'Bring in walk-in shoppers',
  'Promote a featured product',
  'Announce a limited-time offer',
  'Welcome new neighbors',
];

export const ContentGeneratorSection: React.FC<ContentGeneratorSectionProps> = ({
  profile,
  products,
  posts,
  preselectedProductId,
  prefillNote,
  onClearPrefill,
  onSavePosts,
  onTogglePosted,
  onDeletePost,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(preselectedProductId || '');
  const [channel, setChannel] = useState<GeneratedPost['channel']>('Instagram');
  const [goal, setGoal] = useState<string>(GOALS[0]);
  const [extraNote, setExtraNote] = useState<string>(prefillNote || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProductId) {
      setSelectedProductId(preselectedProductId);
    }
    if (prefillNote) {
      setExtraNote(prefillNote);
    }
    if (preselectedProductId || prefillNote) {
      onClearPrefill();
    }
  }, [preselectedProductId, prefillNote, onClearPrefill]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const selectedProduct = products.find((p) => p.id === selectedProductId) || null;
      const result = await generateMarketingContent({
        profile,
        products,
        selectedProduct,
        channel,
        goal,
        extraNote: extraNote.trim(),
      });

      const created: GeneratedPost[] = (result.items || []).map((item, idx) => ({
        id: `post-${Date.now()}-${idx}`,
        channel,
        goal,
        productName: selectedProduct ? selectedProduct.name : 'General Shop Update',
        headline: item.headline,
        caption: item.caption,
        hashtags: item.hashtags || [],
        callToAction: item.callToAction,
        posted: false,
        createdAt: new Date().toISOString().slice(0, 10),
      }));

      if (created.length > 0) {
        onSavePosts(created);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate content.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (post: GeneratedPost) => {
    const tags = post.hashtags
      .map((t) => (t.startsWith('#') ? t : `#${t}`))
      .join(' ');
    const fullText = `${post.headline}\n\n${post.caption}\n\n${post.callToAction}${tags ? `\n\n${tags}` : ''}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setError('Clipboard copy was blocked by your browser.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">AI Content Generator</h2>
        <p className="mt-1 text-sm text-slate-600">
          Pick a channel and product to instantly write social media captions and short local advertisements.
        </p>
      </div>

      {/* Generator Controls */}
      <form onSubmit={handleGenerate} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="space-y-5">
          <div>
            <span className="block text-sm font-medium text-slate-800">1. Choose Channel</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {CHANNELS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChannel(c)}
                  className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    channel === c
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="cg-product" className="block text-sm font-medium text-slate-800">
                2. Product to Feature
              </label>
              <select
                id="cg-product"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              >
                <option value="">General Shop Promotion (All Products)</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (${p.price.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cg-goal" className="block text-sm font-medium text-slate-800">
                3. Post Goal
              </label>
              <select
                id="cg-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cg-note" className="block text-sm font-medium text-slate-800">
              Optional Note or Special Detail
            </label>
            <input
              id="cg-note"
              type="text"
              value={extraNote}
              onChange={(e) => setExtraNote(e.target.value)}
              placeholder="e.g. Mention weekend hours, rainy day coffee deal, or fresh batch at 10 AM"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <p className="text-xs text-slate-500">
            Creates 1 social caption + 1 short advertisement tailored to {profile.name || 'your business'}.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'Writing Copy...' : 'Generate Captions & Ads'}
          </button>
        </div>
      </form>

      {/* Generated Posts List */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          Ready-to-Use Posts ({posts.length})
        </h3>

        {posts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <Sparkles className="mx-auto h-9 w-9 text-slate-400" />
            <p className="mt-3 text-sm font-semibold text-slate-800">No posts generated yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Choose your channel above and click Generate Captions &amp; Ads to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500">
                      {post.channel} · {post.productName} · {post.createdAt}
                    </p>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        post.posted ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {post.posted ? 'Posted' : 'Draft'}
                    </span>
                  </div>

                  <h4 className="mt-2 text-base font-bold text-slate-900">{post.headline}</h4>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {post.caption}
                  </p>

                  <p className="mt-3 text-sm font-medium text-teal-800">{post.callToAction}</p>

                  {post.hashtags.length > 0 && (
                    <p className="mt-2 text-xs text-slate-500">
                      {post.hashtags.map((t) => (t.startsWith('#') ? t : `#${t}`)).join(' ')}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(post)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      {copiedId === post.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === post.id ? 'Copied' : 'Copy Post'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onTogglePosted(post.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        post.posted
                          ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                      }`}
                    >
                      <Send className="h-3.5 w-3.5" />
                      {post.posted ? 'Marked Posted' : 'Mark as Posted'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeletePost(post.id)}
                    aria-label="Delete post"
                    className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
