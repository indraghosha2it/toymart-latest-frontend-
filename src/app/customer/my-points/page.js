'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Gift, TrendingUp, TrendingDown, Clock, ChevronLeft, ChevronRight,
  Loader2, Award, ShoppingBag, Coins, Search, Eye, X,
  CheckCircle, XCircle, Calendar, Package, RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

// ============================================================
// TOYMART BRAND TOKENS
// ============================================================
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const BRAND_SOFT_BG = '#F8FBFB';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const PEACH_GLOW = '#FFEEE1';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const TEXT_SOFT = '#9ca3af';
const BORDER = '#e5e7eb';
const SUCCESS = '#059669';
const WARNING = '#d97706';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// HELPERS
// ============================================================
function fmt(date) {
  return new Date(date).toLocaleDateString('en-GB', {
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

function getStatusBadge(status) {
  const s = (status || '').toLowerCase();
  if (s === 'delivered')
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
        style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
      >
        <CheckCircle className="h-3 w-3" /> Delivered
      </span>
    );
  if (s === 'cancelled' || s === 'canceled')
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
        style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}
      >
        <XCircle className="h-3 w-3" /> Cancelled
      </span>
    );
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize"
      style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
    >
      <Clock className="h-3 w-3" /> {status || 'Pending'}
    </span>
  );
}

// ============================================================
// ORDER DETAILS MODAL
// ============================================================
function OrderDetailsModal({ isOpen, onClose, order, pointsPerTk }) {
  if (!isOpen || !order) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center px-4 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ backgroundColor: BRAND }}
            >
              <div>
                <h2
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: FONT_HEADING }}
                >
                  Order Reward Details
                </h2>
                <p className="text-xs text-white/80" style={{ fontFamily: FONT_BODY }}>
                  {formatOrderId(order)}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6">
              {/* Summary */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-xl border p-3"
                  style={{ borderColor: BORDER, backgroundColor: BRAND_SOFT_BG }}
                >
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wide"
                    style={{ color: TEXT_MUTED }}
                  >
                    Earned
                  </p>
                  <p
                    className="mt-0.5 text-xl font-bold"
                    style={{ color: SUCCESS, fontFamily: FONT_HEADING }}
                  >
                    +{order.orderPoints}
                  </p>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{ borderColor: BORDER, backgroundColor: BRAND_SOFT_BG }}
                >
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wide"
                    style={{ color: TEXT_MUTED }}
                  >
                    Redeemed
                  </p>
                  <p
                    className="mt-0.5 text-xl font-bold"
                    style={{ color: BRAND, fontFamily: FONT_HEADING }}
                  >
                    {order.rewardPointsRedeemed > 0
                      ? `−${order.rewardPointsRedeemed}`
                      : '0'}
                  </p>
                  {order.rewardPointsDiscount > 0 && (
                    <p className="text-[10px]" style={{ color: TEXT_MUTED }}>
                      ≈ ৳{order.rewardPointsDiscount} discount
                    </p>
                  )}
                </div>
              </div>

              {/* Meta */}
              <div
                className="rounded-xl border p-4"
                style={{ borderColor: BORDER }}
              >
                <h3
                  className="mb-2 text-sm font-semibold"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  Order Info
                </h3>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: TEXT_MUTED }}>Status</span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: TEXT_MUTED }}>Date</span>
                    <span style={{ color: TEXT_PRIMARY }}>
                      {fmt(order.createdAt)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: TEXT_MUTED }}>Credited</span>
                    <span
                      style={{
                        color: order.credited ? SUCCESS : WARNING,
                        fontWeight: 600,
                      }}
                    >
                      {order.credited ? 'Yes' : 'Pending delivery'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div
                className="rounded-xl border p-4"
                style={{ borderColor: BORDER }}
              >
                <h3
                  className="mb-2 text-sm font-semibold"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  Items ({order.items?.length || 0})
                </h3>
                <ul className="space-y-1.5">
                  {(order.items || []).map((item, i) => (
                    <li
                      key={i}
                      className="flex justify-between border-b pb-1.5 text-xs last:border-0 last:pb-0"
                      style={{ borderColor: BORDER }}
                    >
                      <span
                        className="truncate pr-2"
                        style={{ color: TEXT_PRIMARY }}
                      >
                        {item.title}
                      </span>
                      <span
                        className="shrink-0 font-medium"
                        style={{ color: TEXT_MUTED }}
                      >
                        ×{item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function CustomerMyPointsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // all | earned | redeemed
  const [searchTerm, setSearchTerm] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ------------------------------------------------------------
  // FETCH
  // ------------------------------------------------------------
  const fetchRewards = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('login');
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_URL}/api/user/rewards`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to load rewards');
      }

      setData(json.data);
      setOrders(json.data.orders || []);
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

  // ------------------------------------------------------------
  // APPLY FILTERS
  // ------------------------------------------------------------
  const applyFilters = (list, status, type, search) => {
    let filtered = [...list];

    if (status !== 'all') {
      filtered = filtered.filter(
        (o) => (o.status || '').toLowerCase() === status.toLowerCase()
      );
    }

    if (type === 'earned') {
      filtered = filtered.filter((o) => (o.orderPoints || 0) > 0);
    } else if (type === 'redeemed') {
      filtered = filtered.filter((o) => (o.rewardPointsRedeemed || 0) > 0);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (o) =>
          formatOrderId(o).toLowerCase().includes(q) ||
          (o.status || '').toLowerCase().includes(q)
      );
    }

    setFilteredOrders(filtered);
    setTotalPages(Math.ceil(filtered.length / itemsPerPage) || 1);
    setCurrentPage(1);
  };

  useEffect(() => {
    applyFilters(orders, statusFilter, typeFilter, searchTerm);
  }, [statusFilter, typeFilter, searchTerm, orders]);

  const resetFilters = () => {
    setStatusFilter('all');
    setTypeFilter('all');
    setSearchTerm('');
  };

  const openOrder = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  // ------------------------------------------------------------
  // LOADING / LOGIN / ERROR / DISABLED
  // ------------------------------------------------------------
  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={{ backgroundColor: BRAND_SOFT_BG }}
      >
        <div className="text-center">
          <Loader2
            className="mx-auto mb-4 h-10 w-10 animate-spin"
            style={{ color: BRAND }}
          />
          <p className="text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
            Loading your reward points…
          </p>
        </div>
      </div>
    );
  }

  if (error === 'login') {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-4"
        style={{ backgroundColor: BRAND_SOFT_BG }}
      >
        <div
          className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm"
          style={{ borderColor: BORDER }}
        >
          <Gift className="mx-auto mb-3 h-12 w-12" style={{ color: BRAND }} />
          <h2
            className="mb-2 text-xl font-bold"
            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
          >
            My Reward Points
          </h2>
          <p className="mb-4 text-sm" style={{ color: TEXT_MUTED }}>
            Please log in to view your reward points.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: BRAND }}
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-4"
        style={{ backgroundColor: BRAND_SOFT_BG }}
      >
        <div className="max-w-md text-center">
          <p className="mb-3 text-sm" style={{ color: '#dc2626' }}>
            {error}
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
    );
  }

  if (!data || data.enabled === false) {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-4"
        style={{ backgroundColor: BRAND_SOFT_BG }}
      >
        <div
          className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm"
          style={{ borderColor: BORDER }}
        >
          <Gift className="mx-auto mb-3 h-12 w-12" style={{ color: TEXT_SOFT }} />
          <h2
            className="mb-2 text-lg font-bold"
            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
          >
            Rewards Unavailable
          </h2>
          <p className="text-sm" style={{ color: TEXT_MUTED }}>
            The reward program is currently paused. Please check back later.
          </p>
        </div>
      </div>
    );
  }

  const { balance, balanceValueTk, pointsPerTk, totals } = data;

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ------------------------------------------------------------
  // RENDER
  // ------------------------------------------------------------
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: FONT_BODY }}>
      <div className="container mx-auto px-4 py-8">
        {/* ============================================================
            HEADER
        ============================================================ */}
        <div className="mb-8">
          <h1
            className="mb-2 flex items-center gap-2 text-3xl font-light"
            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
          >
            <Gift className="h-8 w-8" style={{ color: BRAND }} />
            My Reward Points
          </h1>
          <p className="text-sm" style={{ color: TEXT_MUTED }}>
            Earn points on every purchase — {pointsPerTk} points = ৳1 off.
          </p>
        </div>

        {/* ============================================================
            STATS CARDS
        ============================================================ */}
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* Available Balance */}
          <div
            className="col-span-2 overflow-hidden rounded-xl border shadow-sm md:col-span-1"
            style={{
              borderColor: BORDER,
              background: `linear-gradient(135deg, ${BRAND} 0%, #4f8a91 100%)`,
            }}
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider text-white/80"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Available Balance
                  </p>
                  <p
                    className="mt-1 text-3xl font-bold text-white"
                    style={{ fontFamily: FONT_HEADING }}
                  >
                    {balance.toLocaleString('en-BD')}
                  </p>
                  <p className="mt-0.5 text-xs text-white/90">
                    ≈ ৳{balanceValueTk.toLocaleString('en-BD')} off
                  </p>
                </div>
                <Coins className="h-8 w-8 text-white/70" />
              </div>
            </div>
          </div>

          {/* Earned */}
          <div
            className="rounded-xl border bg-white p-4 shadow-sm"
            style={{ borderColor: BORDER }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-sm"
                  style={{ color: TEXT_MUTED }}
                >
                  Earned
                </p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: SUCCESS, fontFamily: FONT_HEADING }}
                >
                  {totals.earned.toLocaleString('en-BD')}
                </p>
                <p className="text-[10px]" style={{ color: TEXT_SOFT }}>
                  From delivered
                </p>
              </div>
              <TrendingUp className="h-8 w-8 opacity-40" style={{ color: SUCCESS }} />
            </div>
          </div>

          {/* Pending */}
          <div
            className="rounded-xl border bg-white p-4 shadow-sm"
            style={{ borderColor: BORDER }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: TEXT_MUTED }}>
                  Pending
                </p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: WARNING, fontFamily: FONT_HEADING }}
                >
                  {totals.pending.toLocaleString('en-BD')}
                </p>
                <p className="text-[10px]" style={{ color: TEXT_SOFT }}>
                  Awaiting delivery
                </p>
              </div>
              <Clock className="h-8 w-8 opacity-40" style={{ color: WARNING }} />
            </div>
          </div>

          {/* Redeemed */}
          <div
            className="rounded-xl border bg-white p-4 shadow-sm"
            style={{ borderColor: BORDER }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: TEXT_MUTED }}>
                  Redeemed
                </p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: BRAND, fontFamily: FONT_HEADING }}
                >
                  {totals.redeemed.toLocaleString('en-BD')}
                </p>
                <p className="text-[10px]" style={{ color: TEXT_SOFT }}>
                  Used so far
                </p>
              </div>
              <TrendingDown className="h-8 w-8 opacity-40" style={{ color: BRAND }} />
            </div>
          </div>
        </div>

        {/* ============================================================
            FILTERS
        ============================================================ */}
        <div
          className="mb-6 rounded-xl border bg-white p-4 shadow-sm"
          style={{ borderColor: BORDER }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  style={{ color: TEXT_SOFT }}
                />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-56 rounded-lg border py-2 pl-9 pr-4 text-sm outline-none transition focus:ring-2 sm:w-64"
                  style={{
                    borderColor: BORDER,
                    color: TEXT_PRIMARY,
                    fontFamily: FONT_BODY,
                  }}
                />
              </div>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border px-4 py-2 text-sm outline-none transition"
                style={{
                  borderColor: BORDER,
                  color: TEXT_PRIMARY,
                  fontFamily: FONT_BODY,
                  backgroundColor: '#fff',
                }}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Type */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-lg border px-4 py-2 text-sm outline-none transition"
                style={{
                  borderColor: BORDER,
                  color: TEXT_PRIMARY,
                  fontFamily: FONT_BODY,
                  backgroundColor: '#fff',
                }}
              >
                <option value="all">All Activity</option>
                <option value="earned">Earned</option>
                <option value="redeemed">Redeemed</option>
              </select>

              {(statusFilter !== 'all' ||
                typeFilter !== 'all' ||
                searchTerm) && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-gray-50"
                  style={{ color: '#dc2626' }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================
            ORDERS TABLE
        ============================================================ */}
        <div
          className="overflow-hidden rounded-xl border bg-white shadow-sm"
          style={{ borderColor: BORDER }}
        >
          {filteredOrders.length === 0 ? (
            <div className="px-4 py-20 text-center">
              <ShoppingBag
                className="mx-auto mb-4 h-16 w-16"
                style={{ color: TEXT_SOFT }}
              />
              <p className="mb-2 text-sm" style={{ color: TEXT_MUTED }}>
                {orders.length === 0
                  ? "You haven't earned any reward points yet"
                  : 'No activity matches your filters'}
              </p>
              {orders.length === 0 ? (
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                  style={{ backgroundColor: BRAND }}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Start Shopping
                </Link>
              ) : (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                  style={{ backgroundColor: BRAND }}
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead
                    className="border-b"
                    style={{
                      backgroundColor: BRAND_SOFT_BG,
                      borderColor: BORDER,
                    }}
                  >
                    <tr>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Order
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Date
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Status
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Credited
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Earned
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Redeemed
                      </th>
                      <th
                        className="whitespace-nowrap px-4 py-3 text-right text-xs font-medium uppercase"
                        style={{ color: TEXT_MUTED }}
                      >
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedOrders.map((order) => (
                      <tr
                        key={order._id}
                        className="border-b transition hover:bg-gray-50"
                        style={{ borderColor: BORDER }}
                      >
                        <td className="px-4 py-3">
                          <p
                            className="font-mono text-sm font-semibold"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            {formatOrderId(order)}
                          </p>
                          {order.credited && (
                            <p
                              className="text-[10px] font-medium"
                              style={{ color: SUCCESS }}
                            >
                              ✓ Credited
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="whitespace-nowrap text-sm"
                            style={{ color: TEXT_MUTED }}
                          >
                            {fmt(order.createdAt)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {getStatusBadge(order.status)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="whitespace-nowrap text-xs font-semibold"
                            style={{
                              color: (order.status || '').toLowerCase() === 'delivered'
                                ? SUCCESS
                                : WARNING,
                            }}
                          >
                            {(order.status || '').toLowerCase() === 'delivered'
                              ? 'Credited'
                              : 'Pending delivery'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {order.orderPoints > 0 ? (
                            <span
                              className="text-sm font-bold"
                              style={{ color: SUCCESS }}
                            >
                              +{order.orderPoints}
                            </span>
                          ) : (
                            <span className="text-xs" style={{ color: TEXT_SOFT }}>
                              —
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {order.rewardPointsRedeemed > 0 ? (
                            <div>
                              <span
                                className="text-sm font-bold"
                                style={{ color: BRAND }}
                              >
                                −{order.rewardPointsRedeemed}
                              </span>
                              {order.rewardPointsDiscount > 0 && (
                                <p
                                  className="text-[10px]"
                                  style={{ color: TEXT_MUTED }}
                                >
                                  ৳{order.rewardPointsDiscount} off
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs" style={{ color: TEXT_SOFT }}>
                              —
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => openOrder(order)}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition hover:bg-gray-100"
                            style={{ color: BRAND }}
                            title="View details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div
                  className="flex items-center justify-between border-t px-6 py-4"
                  style={{ borderColor: BORDER }}
                >
                  <div className="text-xs" style={{ color: TEXT_MUTED }}>
                    Showing {(currentPage - 1) * itemsPerPage + 1}–
                    {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of{' '}
                    {filteredOrders.length} orders
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="rounded-lg p-2 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ color: TEXT_MUTED }}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="rounded-lg p-2 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ color: TEXT_MUTED }}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* ============================================================
            HOW IT WORKS
        ============================================================ */}
        <div
          className="mt-6 rounded-xl border p-5 shadow-sm"
          style={{ borderColor: BORDER, backgroundColor: SUNNY_GLOW }}
        >
          <h3
            className="mb-2 flex items-center gap-2 text-sm font-bold"
            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
          >
            💡 How rewards work
          </h3>
          <ul
            className="space-y-1 text-xs leading-relaxed"
            style={{ color: TEXT_PRIMARY }}
          >
            <li>• Earn points on every order once it's marked Delivered.</li>
            <li>
              • Redeem at checkout — {pointsPerTk} points = ৳1 discount.
            </li>
            <li>• Pending points appear once your order is placed and clear when delivered.</li>
            <li>• Cancelled orders don't earn points.</li>
          </ul>
        </div>
      </div>

      {/* ============================================================
          DETAILS MODAL
      ============================================================ */}
      <OrderDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        order={selectedOrder}
        pointsPerTk={pointsPerTk}
      />
    </div>
  );
}
