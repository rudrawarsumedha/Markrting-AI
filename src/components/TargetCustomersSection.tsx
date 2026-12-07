import React, { useState } from 'react';
import { Loader2, PenTool, Sparkles, Users } from 'lucide-react';
import { generateTargetCustomers } from '../services/aiApi';
import { BusinessProfile, CustomerPersona, Product } from '../types';

interface TargetCustomersSectionProps {
  profile: BusinessProfile;
  products: Product[];
  customers: CustomerPersona[];
  onSetCustomers: (customers: CustomerPersona[]) => void;
  onWriteForCustomer: (note: string) => void;
}

export const TargetCustomersSection: React.FC<TargetCustomersSectionProps> = ({
  profile,
  products,
  customers,
  onSetCustomers,
  onWriteForCustomer,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateTargetCustomers({ profile, products });
      const next: CustomerPersona[] = (result.customers || []).map((c, idx) => ({
        id: `cust-${Date.now()}-${idx}`,
        ...c,
      }));
      onSetCustomers(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to identify target customers.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Target Customers</h2>
          <p className="mt-1 text-sm text-slate-600">
            See who is most likely to buy from {profile.name || 'your shop'} and the best places to reach them.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? 'Finding Customers...' : 'Identify Target Customers'}
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {customers.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Users className="mx-auto h-9 w-9 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-800">No customer groups analyzed yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Click Identify Target Customers to discover your best local buyers.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {customers.map((person) => (
            <article
              key={person.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {person.ageAndRole} · Best time: {person.bestTime}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900">{person.segmentName}</h3>

                <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">What they care about</dt>
                    <dd className="mt-0.5 text-slate-800">{person.whatTheyCareAbout}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Where to reach them</dt>
                    <dd className="mt-0.5 text-slate-800">{person.whereToReach}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Message that works best</dt>
                    <dd className="mt-0.5 font-medium text-teal-800">&ldquo;{person.bestMessage}&rdquo;</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onWriteForCustomer(
                      `Target customer: ${person.segmentName}. Message angle: ${person.bestMessage}`
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 whitespace-nowrap shrink-0"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Write Post for This Group
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
