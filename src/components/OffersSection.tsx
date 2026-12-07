import React, { useState } from 'react';
import { Check, Copy, Loader2, PenTool, Percent, Plus, Sparkles, Trash2 } from 'lucide-react';
import { generateOfferSuggestions } from '../services/aiApi';
import { BusinessProfile, OfferItem, Product } from '../types';

interface OffersSectionProps {
  profile: BusinessProfile;
  products: Product[];
  offers: OfferItem[];
  onAddOffer: (offer: Omit<OfferItem, 'id' | 'active' | 'redemptions'>) => void;
  onAddSuggestedOffers: (offers: Array<Omit<OfferItem, 'id' | 'active' | 'redemptions'>>) => void;
  onToggleActive: (id: string) => void;
  onIncrementRedemption: (id: string) => void;
  onDeleteOffer: (id: string) => void;
  onPromoteOffer: (note: string) => void;
}

const OFFER_GOALS = [
  'Bring in first-time neighborhood visitors',
  'Increase average order value with bundles',
  'Boost slower weekday afternoon traffic',
  'Reward loyal repeat shoppers',
];

export const OffersSection: React.FC<OffersSectionProps> = ({
  profile,
  products,
  offers,
  onAddOffer,
  onAddSuggestedOffers,
  onToggleActive,
  onIncrementRedemption,
  onDeleteOffer,
  onPromoteOffer,
}) => {
  const [goal, setGoal] = useState(OFFER_GOALS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Manual custom offer form
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [title, setTitle] = useState('');
  const [discountType, setDiscountType] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [validFor, setValidFor] = useState('');
  const [description, setDescription] = useState('');

  const handleSuggest = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateOfferSuggestions({ profile, products, goal });
      if (result.offers?.length) {
        onAddSuggestedOffers(result.offers);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to suggest offers right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !discountType.trim()) return;
    const cleanCode = (promoCode.trim() || 'SAVE10').toUpperCase().replace(/\s+/g, '');
    onAddOffer({
      title: title.trim(),
      discountType: discountType.trim(),
      promoCode: cleanCode,
      validFor: validFor.trim() || 'In-store & local orders',
      description: description.trim() || `${discountType.trim()} on ${title.trim()}.`,
      promoPostText: `Special offer at ${profile.name || 'our shop'}: ${title.trim()} — ${discountType.trim()}! Mention code ${cleanCode}.`,
    });
    setTitle('');
    setDiscountType('');
    setPromoCode('');
    setValidFor('');
    setDescription('');
    setShowCustomForm(false);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Offers &amp; Discounts</h2>
          <p className="mt-1 text-sm text-slate-600">
            Create simple promo deals and let AI suggest profitable discounts that bring buyers back.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCustomForm((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          {showCustomForm ? 'Close Custom Offer' : 'Add Custom Offer'}
        </button>
      </div>

      {/* Custom Offer Form */}
      {showCustomForm && (
        <form onSubmit={handleCreateCustom} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="text-base font-semibold text-slate-900">Create Your Own Offer</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label htmlFor="off-title" className="block text-sm font-medium text-slate-800">
                Offer Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="off-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Weekend Pastry Bundle"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="off-type" className="block text-sm font-medium text-slate-800">
                Discount <span className="text-rose-600">*</span>
              </label>
              <input
                id="off-type"
                type="text"
                required
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                placeholder="e.g. 15% Off or Buy 2 Get 1"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="off-code" className="block text-sm font-medium text-slate-800">
                Promo Code
              </label>
              <input
                id="off-code"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="WEEKEND15"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm uppercase focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="off-valid" className="block text-sm font-medium text-slate-800">
                When / Who It Applies To
              </label>
              <input
                id="off-valid"
                type="text"
                value={validFor}
                onChange={(e) => setValidFor(e.target.value)}
                placeholder="e.g. Saturdays before noon"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="off-desc" className="block text-sm font-medium text-slate-800">
                Details
              </label>
              <input
                id="off-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short customer-friendly description..."
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end border-t border-slate-200 pt-4">
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 whitespace-nowrap"
            >
              Save Offer
            </button>
          </div>
        </form>
      )}

      {/* AI Offer Generator */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex-1">
            <label htmlFor="offer-goal" className="block text-sm font-medium text-slate-800">
              Need offer ideas? Pick a goal for AI suggestions:
            </label>
            <select
              id="offer-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              {OFFER_GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSuggest}
            disabled={loading}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'Creating Offers...' : 'Suggest Offers with AI'}
          </button>
        </div>

        {error && (
          <div role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}
      </div>

      {/* Offers List */}
      {offers.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Percent className="mx-auto h-9 w-9 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-800">No offers created yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Use Suggest Offers with AI or click Add Custom Offer above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {offers.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-medium text-slate-500">
                    {offer.discountType} · {offer.validFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleActive(offer.id)}
                    className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      offer.active
                        ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {offer.active ? 'Active' : 'Paused'}
                  </button>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-slate-900">{offer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{offer.description}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">Code:</span>
                    <code className="rounded bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-900">
                      {offer.promoCode}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(offer.promoCode)}
                      aria-label={`Copy promo code ${offer.promoCode}`}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded px-2 text-xs font-medium text-teal-700 hover:bg-teal-50"
                    >
                      {copiedCode === offer.promoCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedCode === offer.promoCode ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      Used {offer.redemptions}x
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrementRedemption(offer.id)}
                      className="min-h-[36px] rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      +1 Used
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onPromoteOffer(offer.promoPostText || `Special offer: ${offer.title} (${offer.promoCode})`)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100 whitespace-nowrap shrink-0"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Promote This Offer
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteOffer(offer.id)}
                  aria-label={`Delete ${offer.title}`}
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
  );
};
