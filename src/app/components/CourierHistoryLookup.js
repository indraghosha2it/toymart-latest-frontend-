

// D:\power-bank\power-bank-frontend\src\app\components\CourierHistoryLookup.jsx
"use client";

import { useState } from 'react';

const getPathaoMeter = (rating) => {
  const ratingKey = String(rating || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  return {
    risky_customer: { value: 5, stroke: '#EF4444' },
    new_customer: { value: 25, stroke: '#3B82F6' },
    moderate_customer: { value: 50, stroke: '#FACC15' },
    good_customer: { value: 80, stroke: '#9333EA' },
    excellent_customer: { value: 100, stroke: '#22C55E' },
  }[ratingKey] || null;
};

export default function CourierHistoryLookup() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e, refresh = false) => {
    e.preventDefault();
    
    const cleanPhone = phoneNumber.replace(/[\s\-\(\)\+]/g, '');
    if (!cleanPhone || cleanPhone.length < 11) {
      setError('Please enter a valid 11-digit phone number.');
      return;
    }

    setError('');
    setLoading(true);
    setHistory(null);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/courier-lifetime?phone=${encodeURIComponent(cleanPhone)}${refresh ? '&refresh=1' : ''}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setHistory(data.data);
      } else {
        setError(data.error || 'No data found for this phone number.');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(`Failed to fetch courier history: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getSuccessColor = (rate) => {
    if (rate >= 90) return 'text-black';
    if (rate >= 70) return 'text-yellow-600';
    if (rate >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const COURIER_DISPLAY = [
    { key: 'pathao', name: 'Pathao', color: 'bg-red-500' },
    { key: 'steadfast', name: 'SteadFast Courier', color: 'bg-orange-500' },
    { key: 'redx', name: 'REDX', color: 'bg-rose-600' },
  ];
  const pathaoMeter = getPathaoMeter(history?.couriers?.pathao?.rating);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-[#2D1B2E] mb-2" style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}>
        Courier History
      </h1>
      <p className="text-black/80 mb-6">
        Check a customer's delivery history across Pathao, Steadfast, and RedX networks
      </p>
      
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter phone number (e.g., 01712345678)"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="flex-1 px-4 py-3 border border-[#F7C7D3]/50 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none text-[#2D1B2E] placeholder:text-black/40 bg-white hover:border-black/30"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-black  text-white rounded-xl hover:shadow-lg hover:shadow-black/25 transition-all disabled:opacity-50 min-w-[120px] font-medium shadow-md"
          >
            {loading ? 'Checking...' : 'Check History'}
          </button>
        </div>
        {error && (
          <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}
      </form>

      {history && (
        <div className="rounded-2xl border border-[#F7C7D3]/40 bg-white shadow-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[#F7C7D3]/40 flex flex-wrap items-center justify-between gap-3 bg-black ">
            <div>
              <h2 className="text-lg font-bold text-white">Courier Score</h2>
              <p className="text-xs text-white/80 mt-0.5">
                Mobile <span className="font-mono font-semibold">{history.phone}</span> — All shops/platforms combined
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSearch(new Event('submit'), true)}
              disabled={loading}
              className="px-3 py-1.5 text-sm border border-white/30 text-white hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>

          {!history.anyConfigured && (
            <div className="m-5 rounded-xl border border-black/20 bg-[#FFF5F6] p-4 text-sm text-black">
              Courier not configured. Add credentials to see real data.
            </div>
          )}

          <div className="p-5 grid lg:grid-cols-[1fr_auto] gap-6">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="bg-[#FFF5F6] border border-[#F7C7D3]/40 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">📦</span>
                <div>
                  <p className="text-xs text-black/60">Total Parcels</p>
                  <p className="text-2xl font-bold text-[#2D1B2E]">{history.summary.totalParcels}</p>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <p className="text-xs text-black/60">Successful</p>
                  <p className="text-2xl font-bold text-green-700">{history.summary.totalDelivered}</p>
                </div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">✕</span>
                <div>
                  <p className="text-xs text-black/60">Cancelled</p>
                  <p className="text-2xl font-bold text-red-700">{history.summary.totalCancelled}</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <svg className="w-44 h-24 overflow-visible" viewBox="0 0 180 100" role="meter" aria-label="Success ratio based on Pathao" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pathaoMeter?.value || 0}>
                <path d="M 10 90 A 80 80 0 0 1 170 90" pathLength="100" fill="none" stroke="#E5E7EB" strokeWidth="14" strokeLinecap="round" />
                <path d="M 10 90 A 80 80 0 0 1 170 90" pathLength="100" fill="none" style={{ stroke: pathaoMeter?.stroke || '#D1D5DB' }} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${pathaoMeter?.value || 0} 100`} />
              </svg>
              <p className="-mt-1 text-center text-sm font-semibold text-black">Success ratio based on Pathao</p>
            </div>
          </div>

          {((history.dataQuality?.ratingBasedCouriers?.length || 0) > 0 || (history.dataQuality?.failedCouriers?.length || 0) > 0) && (
            <div className="mx-5 mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              {history.dataQuality?.ratingBasedCouriers?.length > 0 && (
                <p>Rating only (excluded from numeric score): {history.dataQuality.ratingBasedCouriers.join(', ')}.</p>
              )}
              {history.dataQuality?.failedCouriers?.length > 0 && (
                <p>Could not retrieve count data from: {history.dataQuality.failedCouriers.join(', ')}. The combined score may be incomplete.</p>
              )}
            </div>
          )}

          <div className="px-5 pb-5 overflow-x-auto">
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-black/70" aria-label="Pathao score color reference">
              <span className="font-semibold">Pathao status:</span>
              {[
                ['New Customer', 'bg-blue-500'],
                ['Risky Customer', 'bg-red-500'],
                ['Moderate Customer', 'bg-yellow-400'],
                ['Good Customer', 'bg-purple-600'],
                ['Excellent Customer', 'bg-green-500'],
              ].map(([label, color]) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${color}`} />{label}
                </span>
              ))}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-black/60 uppercase border-b border-[#F7C7D3]/40 bg-[#FFF5F6]">
                  <th className="text-left py-3 px-3 font-semibold">Courier Name</th>
                  <th className="text-center py-3 px-2">Total Parcels</th>
                  <th className="text-center py-3 px-2">Successful</th>
                  <th className="text-center py-3 px-2">Cancelled</th>
                  <th className="text-left py-3 px-4 min-w-[10rem]">Success Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7C7D3]/20">
                {COURIER_DISPLAY.map(({ key, name, color }) => {
                  const row = history.couriers[key] || {};
                  const configured = row.configured;
                  const hasCounts = row.available && !row.ratingBased;
                  const total = row.total ?? 0;
                  const delivered = row.delivered ?? 0;
                  const cancelled = row.cancelled ?? 0;
                  const rate = row.successRate || 0;
                  const barColor = rate >= 70 ? 'bg-black' : rate >= 40 ? 'bg-amber-500' : 'bg-gray-300';
                  const ratingKey = String(row.rating || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
                  const pathaoRating = {
                    new_customer: { label: 'New Customer', rate: 25, color: 'bg-blue-500', text: 'text-blue-700' },
                    risky_customer: { label: 'Risky Customer', rate: 5, color: 'bg-red-500', text: 'text-red-700' },
                    moderate_customer: { label: 'Moderate Customer', rate: 50, color: 'bg-yellow-400', text: 'text-yellow-700' },
                    good_customer: { label: 'Good Customer', rate: 80, color: 'bg-purple-600', text: 'text-purple-700' },
                    excellent_customer: { label: 'Excellent Customer', rate: 100, color: 'bg-green-500', text: 'text-green-700' },
                  }[ratingKey];

                  return (
                    <tr key={key} className="hover:bg-[#FFF5F6] transition-colors">
                      <td className="py-3 px-3 font-medium text-[#2D1B2E]">{name}</td>
                      <td className="py-3 px-2 text-center font-semibold text-[#2D1B2E]">
                        {hasCounts ? total : '—'}
                      </td>
                      <td className="py-3 px-2 text-center text-emerald-700">
                        {hasCounts ? delivered : '—'}
                      </td>
                      <td className="py-3 px-2 text-center text-red-600">
                        {hasCounts ? cancelled : '—'}
                      </td>
                      <td className="py-3 px-4">
                        {!configured ? (
                          <span className="text-xs text-black/40">Not connected</span>
                        ) : row.error ? (
                          <span className="text-xs text-red-600">Error: {row.error}</span>
                        ) : row.ratingBased ? (
                          pathaoRating ? (
                            <div className="flex items-center gap-2">
                              <div
                                className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden"
                                role="meter"
                                aria-label={`Pathao ${pathaoRating.label} score`}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={pathaoRating.rate}
                              >
                                <div className={`h-full rounded-full ${pathaoRating.color}`} style={{ width: `${pathaoRating.rate}%` }} />
                              </div>
                              <span className={`text-xs font-semibold ${pathaoRating.text}`}>{pathaoRating.label}</span>
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-gray-600">{row.rating || 'Rating unavailable'}</span>
                          )
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                              <div className={`h-full rounded-full ${barColor}`} style={{ width: `${rate}%` }} />
                            </div>
                            <span className={`text-xs font-bold w-10 text-right ${getSuccessColor(rate)}`}>
                              {rate}%
                            </span>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="text-[11px] text-black/40 mt-3">
              {history.fetchedAt ? `Updated ${new Date(history.fetchedAt).toLocaleString()}` : ''}
              {history.cached ? ' (cached)' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
