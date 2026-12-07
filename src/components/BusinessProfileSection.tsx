import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import { SHOP_PRESETS } from '../data/starterData';
import { BusinessProfile, Product } from '../types';

interface BusinessProfileSectionProps {
  profile: BusinessProfile;
  onSaveProfile: (updated: BusinessProfile) => void;
  onApplyPreset: (profile: BusinessProfile, products: Product[]) => void;
}

const TONE_OPTIONS: BusinessProfile['tone'][] = [
  'Friendly & Warm',
  'Professional & Clear',
  'Playful & Bold',
  'Local & Cozy',
];

const CATEGORY_SUGGESTIONS = [
  'Bakery & Coffee Shop',
  'Clothing Boutique',
  'Beauty Salon & Wellness',
  'Grocery & Specialty Food',
  'Home & Gift Shop',
  'Restaurant & Takeaway',
  'Repair & Local Services',
];

export const BusinessProfileSection: React.FC<BusinessProfileSectionProps> = ({
  profile,
  onSaveProfile,
  onApplyPreset,
}) => {
  const [form, setForm] = useState<BusinessProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSaveProfile({
      ...form,
      name: form.name.trim(),
      category: form.category.trim() || 'Local Small Business',
      location: form.location.trim(),
      description: form.description.trim(),
      hours: form.hours.trim(),
      contactOrLink: form.contactOrLink.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleClearBlank = () => {
    setForm({
      name: '',
      category: '',
      location: '',
      tone: 'Friendly & Warm',
      description: '',
      hours: '',
      contactOrLink: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Business Profile</h2>
          <p className="mt-1 text-sm text-slate-600">
            Tell MarketMate AI about your shop. Every caption, offer, and marketing idea uses these details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearBlank}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4" />
          Clear Form
        </button>
      </div>

      {/* Quick Starter Presets */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold text-slate-900">Quick Example Shop Templates</p>
        <p className="mt-1 text-xs text-slate-500">
          Want to try MarketMate AI with a sample business first? Load an example below, or fill in your own shop details.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SHOP_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onApplyPreset(preset.profile, preset.products)}
              className="min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-teal-500 hover:bg-teal-50 whitespace-nowrap shrink-0"
            >
              Load {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="biz-name" className="block text-sm font-medium text-slate-800">
              Business Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="biz-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Sunbeam Corner Bakery"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div>
            <label htmlFor="biz-category" className="block text-sm font-medium text-slate-800">
              Type of Business
            </label>
            <input
              id="biz-category"
              type="text"
              list="category-options"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Bakery, Salon, Clothing Boutique"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
            <datalist id="category-options">
              {CATEGORY_SUGGESTIONS.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label htmlFor="biz-location" className="block text-sm font-medium text-slate-800">
              Neighborhood or City
            </label>
            <input
              id="biz-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g. Maple Street, Brookside"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div>
            <label htmlFor="biz-hours" className="block text-sm font-medium text-slate-800">
              Opening Hours
            </label>
            <input
              id="biz-hours"
              type="text"
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
              placeholder="e.g. Mon–Sat, 9 AM – 6 PM"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="md:col-span-2">
            <span className="block text-sm font-medium text-slate-800">Writing Tone for AI Posts</span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TONE_OPTIONS.map((tone) => {
                const active = form.tone === tone;
                return (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setForm({ ...form, tone })}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'border-teal-600 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {tone}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="biz-contact" className="block text-sm font-medium text-slate-800">
              How Customers Contact or Order
            </label>
            <input
              id="biz-contact"
              type="text"
              value={form.contactOrLink}
              onChange={(e) => setForm({ ...form, contactOrLink: e.target.value })}
              placeholder="e.g. Walk in, WhatsApp (555) 234-8910, or www.myshop.com"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="biz-description" className="block text-sm font-medium text-slate-800">
              What Makes Your Shop Special?
            </label>
            <textarea
              id="biz-description"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe what you sell, your quality, and why neighbors love visiting..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <p className="text-xs text-slate-500">Saved automatically on this device for your marketing tools.</p>
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0"
          >
            {savedNotice ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {savedNotice ? 'Profile Saved' : 'Save Business Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};
