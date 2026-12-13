



'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Loader2, Save, RotateCcw, ChevronDown, Gift, Award, Users,
  TrendingUp, TrendingDown, Search, ExternalLink, Settings,
  ToggleLeft, ToggleRight, Coins,
} from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/app/components/ProtectedRoute';

// ============================================================
// TOYMART BRAND TOKENS
// ============================================================
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const BRAND_SOFT_BG = '#F8FBFB';
const PEACH_GLOW = '#FFEEE1';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const SKY_DEEP = '#D4EFF7';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const TEXT_SOFT = '#9ca3af';
const BORDER = '#e5e7eb';
const DANGER = '#dc2626';
const SUCCESS = '#059669';
const WARNING = '#d97706';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// DEFAULTS
// ============================================================
const DEFAULT_REWARD_SETTINGS = {
  enabled: true,
  registrationPointsEnabled: true,
  registrationPoints: 50,
  purchaseRewardPercentage: 2,
  minPointsForRedemption: 100,
  pointsPerTk: 100,
  maxDiscountPerOrder: 200,
  expiryEnabled: true,
  validityDays: 180,
};

// ============================================================
// HELPERS
// ============================================================
function fmt(date) {
  return new Date(date).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatOrderId(o) {
  if (!o) return '—';
  if (o.orderNumber) return o.orderNumber;
  if (o._id) return `#${String(o._id).slice(-8).toUpperCase()}`;
  return '—';
}

// ============================================================
// TOGGLE COMPONENT
// ============================================================
function Toggle({ enabled, onClick, disabled = false, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="relative w-12 h-6 rounded-full transition-colors border disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
      style={{
        backgroundColor: enabled ? BRAND : '#e5e7eb',
        borderColor: enabled ? BRAND : '#d1d5db',
      }}
      aria-label={label}
      aria-pressed={enabled}
    >
      <span
        className={`absolute top-0.5 w-4 h-4 rounded-full shadow-sm transition-all ${
          enabled ? 'translate-x-7 bg-white' : 'translate-x-1 bg-white'
        }`}
      />
    </button>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function RewardsManagementPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('orders');
  const [settingsExpanded, setSettingsExpanded] = useState(true);

  const [settings, setSettings] = useState(DEFAULT_REWARD_SETTINGS);
  const [saved, setSaved] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');

  const updateSetting = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  // ============================================================
  // FETCH
  // ============================================================
  const fetchRewards = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login first');
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_URL}/api/admin/rewards`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || 'Failed to load rewards');

      setData(result);
      setSettings({ ...DEFAULT_REWARD_SETTINGS, ...result.settings });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load rewards');
      toast.error(err.message || 'Failed to load rewards');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRewards();
  }, []);

  // ============================================================
  // SAVE SETTINGS
  // ============================================================
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsError('');
    setSaved(false);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/admin/rewards/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...settings,
          registrationPoints: Number(settings.registrationPoints),
          purchaseRewardPercentage: Number(settings.purchaseRewardPercentage),
          minPointsForRedemption: Number(settings.minPointsForRedemption),
          pointsPerTk: Number(settings.pointsPerTk),
          maxDiscountPerOrder: Number(settings.maxDiscountPerOrder),
          validityDays: Number(settings.validityDays),
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Could not save settings');

      setSettings({ ...DEFAULT_REWARD_SETTINGS, ...result.settings });
      setData((curr) =>
        curr
          ? {
              ...curr,
              settings: result.settings,
              pointsPerTk: result.settings.pointsPerTk,
              stats: {
                ...curr.stats,
                totalBalanceTk: Math.floor(
                  curr.stats.totalBalance / result.settings.pointsPerTk
                ),
              },
            }
          : curr
      );
      setSaved(true);
      toast.success('Reward settings saved');
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
      setSettingsError(err.message || 'Could not save settings');
      toast.error(err.message || 'Could not save settings');
    } finally {
      setSavingSettings(false);
    }
  };

  // ============================================================
  // LOADING / ERROR
  // ============================================================
  if (loading) {
    return (
      <ProtectedRoute pageKey="rewards_management">
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <Loader2
              className="mx-auto mb-4 h-10 w-10 animate-spin"
              style={{ color: BRAND }}
            />
            <p style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
              Loading rewards…
            </p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!data) {
    return (
      <ProtectedRoute pageKey="rewards_management">
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="max-w-md text-center">
            <p className="mb-3 text-sm" style={{ color: DANGER, fontFamily: FONT_BODY }}>
              {error || 'Failed to load rewards.'}
            </p>
            <button
              onClick={fetchRewards}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: BRAND }}
            >
              Retry
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const { stats, users = [], orders = [], pointsPerTk } = data;

  const filteredUsers = users.filter((u) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      (u.name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q)
    );
  });

  const filteredOrders = orders.filter((o) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      (o.customerName || '').toLowerCase().includes(q) ||
      formatOrderId(o).toLowerCase().includes(q)
    );
  });

  return (
    <ProtectedRoute pageKey="rewards_management">
      <div
        className="min-h-screen"
        style={{ backgroundColor: BRAND_SOFT_BG, fontFamily: FONT_BODY }}
      >
        <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
          {/* ============================================================
              REWARD SETTINGS SECTION
          ============================================================ */}
          <section className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1
                  className="flex items-center gap-2 text-2xl font-bold"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  <Gift className="h-7 w-7" style={{ color: BRAND }} />
                  Reward Points
                </h1>
                <p className="mt-1 text-sm" style={{ color: TEXT_MUTED }}>
                  Configure customer reward points and redemption rules.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSettingsExpanded(!settingsExpanded)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: BRAND }}
              >
                <Settings className="h-4 w-4" />
                {settingsExpanded ? 'Collapse' : 'Expand'}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    settingsExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {settingsExpanded && (
              <form
                onSubmit={handleSaveSettings}
                className="overflow-hidden rounded-xl border bg-white shadow-sm"
                style={{ borderColor: BORDER }}
              >
                <div className="space-y-6 p-5">
                  {settingsError && (
                    <p
                      role="alert"
                      className="rounded-lg p-3 text-sm"
                      style={{
                        backgroundColor: '#FEF2F2',
                        color: DANGER,
                        border: `1px solid ${DANGER}33`,
                      }}
                    >
                      {settingsError}
                    </p>
                  )}

                  {/* GENERAL */}
                  <div>
                    <h3
                      className="mb-3 text-sm font-semibold"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                    >
                      General Settings
                    </h3>

                    <div
                      className="flex items-center justify-between gap-3 rounded-lg border p-4"
                      style={{ borderColor: BORDER, backgroundColor: BRAND_SOFT_BG }}
                    >
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Enable Reward Points
                        </p>
                        <p className="mt-1 text-xs" style={{ color: TEXT_MUTED }}>
                          Enable or disable the entire reward point system.
                        </p>
                      </div>
                      <Toggle
                        enabled={settings.enabled}
                        onClick={() => updateSetting('enabled', !settings.enabled)}
                        label="Toggle reward points"
                      />
                    </div>
                  </div>

                  {/* EARNING */}
                  <div>
                    <h3
                      className="mb-3 text-sm font-semibold"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                    >
                      Point Earning Settings
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Registration points */}
                      <div>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <label
                            className="block text-sm font-medium"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            Registration Points
                          </label>
                          <Toggle
                            enabled={settings.registrationPointsEnabled}
                            onClick={() =>
                              updateSetting(
                                'registrationPointsEnabled',
                                !settings.registrationPointsEnabled
                              )
                            }
                            disabled={!settings.enabled}
                            label="Toggle registration points"
                          />
                        </div>
                        <input
                          type="number"
                          min="0"
                          value={settings.registrationPoints}
                          onChange={(e) =>
                            updateSetting('registrationPoints', e.target.value)
                          }
                          disabled={
                            !settings.enabled || !settings.registrationPointsEnabled
                          }
                          className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100"
                          style={{
                            borderColor: BORDER,
                            color: TEXT_PRIMARY,
                          }}
                          placeholder="50"
                        />
                        <p className="mt-1 text-xs" style={{ color: TEXT_SOFT }}>
                          Points awarded once when a new customer registers.
                        </p>
                      </div>

                      {/* Purchase reward percentage */}
                      <div className="sm:col-span-2">
                        <label
                          className="mb-2 block text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Purchase Reward Percentage (%)
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={settings.purchaseRewardPercentage}
                            onChange={(e) =>
                              updateSetting(
                                'purchaseRewardPercentage',
                                e.target.value
                              )
                            }
                            disabled={!settings.enabled}
                            className="w-full rounded-lg border px-3 py-2.5 pr-10 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100"
                            style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                            placeholder="2"
                          />
                          <span
                            className="absolute right-3 top-1/2 -translate-y-1/2 font-semibold"
                            style={{ color: TEXT_MUTED }}
                          >
                            %
                          </span>
                        </div>
                        <p className="mt-1 text-xs" style={{ color: TEXT_SOFT }}>
                          Customers earn reward points based on a percentage of
                          their eligible purchase amount.
                        </p>

                        {/* Live calculation preview */}
                        <div
                          className="mt-4 rounded-lg border p-4"
                          style={{
                            borderColor: `${BRAND}33`,
                            backgroundColor: `${BRAND}08`,
                          }}
                        >
                          <p
                            className="mb-2 text-sm font-semibold"
                            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                          >
                            Calculation Preview
                          </p>
                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {[500, 1000, 2500, 5000].map((amount) => (
                              <div
                                key={amount}
                                className="rounded-lg border bg-white p-3"
                                style={{ borderColor: `${BRAND}22` }}
                              >
                                <p className="text-xs" style={{ color: TEXT_MUTED }}>
                                  Purchase
                                </p>
                                <p
                                  className="font-semibold"
                                  style={{ color: TEXT_PRIMARY }}
                                >
                                  ৳{amount.toLocaleString('en-BD')}
                                </p>
                                <p
                                  className="mt-1 text-xs font-semibold"
                                  style={{ color: SUCCESS }}
                                >
                                  +
                                  {Math.floor(
                                    (amount *
                                      (Number(settings.purchaseRewardPercentage) ||
                                        0)) /
                                      100
                                  )}{' '}
                                  pts
                                </p>
                              </div>
                            ))}
                          </div>
                          <p
                            className="mt-3 text-xs"
                            style={{ color: TEXT_MUTED }}
                          >
                            Formula: eligible amount × reward % ÷ 100. Fractional
                            points are rounded down.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* REDEMPTION */}
                  <div>
                    <h3
                      className="mb-3 text-sm font-semibold"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                    >
                      Point Redemption Settings
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          className="mb-1.5 block text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Minimum Points for Redemption
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={settings.minPointsForRedemption}
                          onChange={(e) =>
                            updateSetting(
                              'minPointsForRedemption',
                              e.target.value
                            )
                          }
                          disabled={!settings.enabled}
                          className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100"
                          style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                        />
                        <p className="mt-1 text-xs" style={{ color: TEXT_SOFT }}>
                          Minimum balance before customer can redeem.
                        </p>
                      </div>

                      <div>
                        <label
                          className="mb-1.5 block text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Points per ৳1 Discount
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={settings.pointsPerTk}
                          onChange={(e) =>
                            updateSetting('pointsPerTk', e.target.value)
                          }
                          disabled={!settings.enabled}
                          className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100"
                          style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                        />
                        <p className="mt-1 text-xs" style={{ color: TEXT_SOFT }}>
                          Example: 100 points = ৳1 off.
                        </p>
                      </div>

                      <div>
                        <label
                          className="mb-1.5 block text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Max Discount per Order (৳)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={settings.maxDiscountPerOrder}
                          onChange={(e) =>
                            updateSetting(
                              'maxDiscountPerOrder',
                              e.target.value
                            )
                          }
                          disabled={!settings.enabled}
                          className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100"
                          style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                        />
                        <p className="mt-1 text-xs" style={{ color: TEXT_SOFT }}>
                          Cap for point-based discounts on a single order.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* EXPIRATION */}
                  <div>
                    <h3
                      className="mb-3 text-sm font-semibold"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                    >
                      Point Expiration Settings
                    </h3>

                    <div
                      className="rounded-lg border p-4"
                      style={{ borderColor: BORDER, backgroundColor: BRAND_SOFT_BG }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p
                            className="text-sm font-semibold"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            Enable Expiration
                          </p>
                          <p
                            className="mt-1 text-xs"
                            style={{ color: TEXT_MUTED }}
                          >
                            Automatically expire unused reward points.
                          </p>
                        </div>
                        <Toggle
                          enabled={settings.expiryEnabled}
                          onClick={() =>
                            updateSetting(
                              'expiryEnabled',
                              !settings.expiryEnabled
                            )
                          }
                          disabled={!settings.enabled}
                        />
                      </div>

                      {settings.expiryEnabled && settings.enabled && (
                        <div
                          className="mt-4 border-t pt-4"
                          style={{ borderColor: BORDER }}
                        >
                          <label
                            className="mb-1.5 block text-sm font-medium"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            Validity (Days)
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={settings.validityDays}
                            onChange={(e) =>
                              updateSetting('validityDays', e.target.value)
                            }
                            className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 sm:w-1/2"
                            style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                          />
                          <p
                            className="mt-1 text-xs"
                            style={{ color: TEXT_SOFT }}
                          >
                            Points expire this many days after they're earned.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SAVE */}
                  <div
                    className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row"
                    style={{ borderColor: BORDER }}
                  >
                    <p className="text-xs" style={{ color: TEXT_SOFT }}>
                      Changes apply to new checkouts and future reward credits.
                    </p>
                    <div className="flex items-center gap-3">
                      {saved && (
                        <span
                          className="text-sm font-medium"
                          style={{ color: SUCCESS }}
                        >
                          Settings saved.
                        </span>
                      )}
                      <button
                        type="submit"
                        disabled={savingSettings}
                        className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                        style={{ backgroundColor: BRAND }}
                      >
                        {savingSettings ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Saving…
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" />
                            Save Settings
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </section>

          {/* ============================================================
              STATS
          ============================================================ */}
          <section className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  All Rewards
                </h2>
                <p className="mt-1 text-sm" style={{ color: TEXT_MUTED }}>
                  Customer reward points — {pointsPerTk} points = ৳1
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {/* Total balance */}
              <div
                className="rounded-xl border bg-white p-4 shadow-sm"
                style={{ borderColor: BORDER }}
              >
                <div className="mb-1 flex items-center gap-2">
                  <Coins className="h-4 w-4" style={{ color: BRAND }} />
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: TEXT_MUTED }}
                  >
                    Total Balance
                  </p>
                </div>
                <p
                  className="text-2xl font-bold"
                  style={{ color: BRAND, fontFamily: FONT_HEADING }}
                >
                  {stats.totalBalance.toLocaleString('en-BD')}
                </p>
                <p className="text-xs" style={{ color: TEXT_SOFT }}>
                  ≈ ৳{stats.totalBalanceTk.toLocaleString('en-BD')}
                </p>
              </div>

              {/* Users with balance */}
              <div
                className="rounded-xl border bg-white p-4 shadow-sm"
                style={{ borderColor: BORDER }}
              >
                <div className="mb-1 flex items-center gap-2">
                  <Users className="h-4 w-4" style={{ color: SUCCESS }} />
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: TEXT_MUTED }}
                  >
                    Users with Points
                  </p>
                </div>
                <p
                  className="text-2xl font-bold"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  {stats.usersWithBalance.toLocaleString('en-BD')}
                </p>
              </div>

              {/* Total earned */}
              <div
                className="rounded-xl border bg-white p-4 shadow-sm"
                style={{ borderColor: BORDER }}
              >
                <div className="mb-1 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" style={{ color: SUCCESS }} />
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: TEXT_MUTED }}
                  >
                    Points Earned
                  </p>
                </div>
                <p
                  className="text-2xl font-bold"
                  style={{ color: SUCCESS, fontFamily: FONT_HEADING }}
                >
                  {stats.totalEarned.toLocaleString('en-BD')}
                </p>
              </div>

              {/* Total redeemed */}
              <div
                className="rounded-xl border bg-white p-4 shadow-sm"
                style={{ borderColor: BORDER }}
              >
                <div className="mb-1 flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" style={{ color: WARNING }} />
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: TEXT_MUTED }}
                  >
                    Points Redeemed
                  </p>
                </div>
                <p
                  className="text-2xl font-bold"
                  style={{ color: WARNING, fontFamily: FONT_HEADING }}
                >
                  {stats.totalRedeemed.toLocaleString('en-BD')}
                </p>
              </div>
            </div>
          </section>

          {/* ============================================================
              TABS + TABLE
          ============================================================ */}
          <section className="space-y-4">
            {/* Tabs + search */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition"
                  style={
                    tab === 'orders'
                      ? { backgroundColor: BRAND, color: 'white' }
                      : { backgroundColor: '#F3F4F6', color: TEXT_MUTED }
                  }
                >
                  <Award className="h-4 w-4" />
                  Orders ({orders.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('users')}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition"
                  style={
                    tab === 'users'
                      ? { backgroundColor: BRAND, color: 'white' }
                      : { backgroundColor: '#F3F4F6', color: TEXT_MUTED }
                  }
                >
                  <Users className="h-4 w-4" />
                  Users ({users.length})
                </button>
              </div>

              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  style={{ color: TEXT_SOFT }}
                />
                <input
                  type="text"
                  placeholder={
                    tab === 'orders' ? 'Search orders…' : 'Search users…'
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none transition focus:ring-2 sm:w-64"
                  style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                />
              </div>
            </div>

            {/* Table */}
            <div
              className="overflow-hidden rounded-xl border bg-white shadow-sm"
              style={{ borderColor: BORDER }}
            >
              {tab === 'orders' ? (
                filteredOrders.length === 0 ? (
                  <p
                    className="py-12 text-center text-sm"
                    style={{ color: TEXT_SOFT }}
                  >
                    {orders.length === 0
                      ? 'No reward activity yet.'
                      : 'No orders match your search.'}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead
                        className="border-b text-[10px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: BRAND_SOFT_BG,
                          borderColor: BORDER,
                          color: TEXT_MUTED,
                        }}
                      >
                        <tr>
                          <th className="px-4 py-3">Order</th>
                          <th className="px-4 py-3">Customer</th>
                          <th className="px-4 py-3">Earned</th>
                          <th className="px-4 py-3">Redeemed</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map((o) => (
                          <tr
                            key={o._id}
                            className="border-b transition hover:bg-gray-50"
                            style={{ borderColor: `${BORDER}80` }}
                          >
                            <td className="px-4 py-3">
                              <Link
                                href={`/admin/orders/${o._id}`}
                                className="inline-flex items-center gap-1 font-mono text-xs transition hover:underline"
                                style={{ color: BRAND }}
                              >
                                {formatOrderId(o)}
                                <ExternalLink className="h-3 w-3" />
                              </Link>
                            </td>
                            <td
                              className="px-4 py-3"
                              style={{ color: TEXT_PRIMARY }}
                            >
                              {o.customerName || '—'}
                            </td>
                            <td
                              className="px-4 py-3 font-semibold"
                              style={{ color: SUCCESS }}
                            >
                              +{o.rewardPointsEarned || 0}
                            </td>
                            <td className="px-4 py-3" style={{ color: WARNING }}>
                              {o.rewardPointsRedeemed > 0
                                ? `-${o.rewardPointsRedeemed} (৳${o.rewardPointsDiscount || 0})`
                                : '—'}
                            </td>
                            <td
                              className="px-4 py-3 capitalize"
                              style={{ color: TEXT_MUTED }}
                            >
                              {o.status || '—'}
                            </td>
                            <td
                              className="whitespace-nowrap px-4 py-3 text-xs"
                              style={{ color: TEXT_SOFT }}
                            >
                              {fmt(o.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              ) : filteredUsers.length === 0 ? (
                <p
                  className="py-12 text-center text-sm"
                  style={{ color: TEXT_SOFT }}
                >
                  {users.length === 0
                    ? 'No users with reward balance.'
                    : 'No users match your search.'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead
                      className="border-b text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: BRAND_SOFT_BG,
                        borderColor: BORDER,
                        color: TEXT_MUTED,
                      }}
                    >
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Balance</th>
                        <th className="px-4 py-3">Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u) => (
                        <tr
                          key={u._id}
                          className="border-b transition hover:bg-gray-50"
                          style={{ borderColor: `${BORDER}80` }}
                        >
                          <td
                            className="px-4 py-3 font-medium"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            {u.name || '—'}
                          </td>
                          <td className="px-4 py-3" style={{ color: TEXT_MUTED }}>
                            {u.email || '—'}
                          </td>
                          <td
                            className="px-4 py-3 font-bold"
                            style={{ color: BRAND }}
                          >
                            {u.rewardPointsBalance || 0}
                          </td>
                          <td className="px-4 py-3" style={{ color: TEXT_MUTED }}>
                            ৳
                            {Math.floor(
                              (u.rewardPointsBalance || 0) / pointsPerTk
                            ).toLocaleString('en-BD')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </ProtectedRoute>
  );
}