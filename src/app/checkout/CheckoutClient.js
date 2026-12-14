
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Check,
  Loader2,
  Palette,
  Zap,
  Layers,
  Plus,
  Minus,
  Trash2,
  X,
  Circle,
  ChevronDown,
  ChevronUp,
  Scale,
  Package,
  Ticket,
  ShoppingBag,
  Clock,
  CheckCircle,
  Gift
} from 'lucide-react';

import {
  FaChevronDown,
  FaCheckCircle,
  FaTimes,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFileAlt,
  FaMoneyBillWave,
  FaTruck,
  FaShoppingBag,
  FaClock,
  FaShieldAlt,
  FaArrowLeft,
  FaBox,
  FaShippingFast,
  FaCreditCard,
  FaStore,
  FaBuilding,
  FaSearch,
  FaHome,
  FaCity,
  FaMapPin,
  FaMinus,
  FaPlus,
  FaTrash,
  FaPercent,
  FaTicketAlt,
  
} from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// ============================================================
// 🎨 NISHAT'S COLOR PALETTE (unified with /courses)
// ============================================================
const BRAND = '#3279B7';
const ACCENT_SAGE = '#2f686e';
const ACCENT_SAGE_DARK = '#24565b';
const ACCENT_FOREST = '#254a5c';
const ACCENT_FOREST_DARK = '#24565b';
const DARK_TEXT = '#2D3A5C';
const MUTED_TEXT = '#64748b';
const CREAM_BG = '#f8fbfd';
const CREAM_SOFT = '#eaf4f7';
const CREAM_BORDER = '#d4e5ed';

// Fonts — matched to /courses
const FONT_HEADING = "'Comic Neue', 'Poppins', sans-serif";
const FONT_BODY = "'Comic Neue', 'Poppins', sans-serif";
const FONT_FAMILY = "'Comic Neue', 'Poppins', sans-serif";
const FONT_FAMILY_PLAYFAIR = " serif";

// Helper function for unit label
const getUnitLabel = (unit) => {
  const units = {
    pcs: 'pcs',
    ton: 'ton',
    other: 'unit',
  };
  return units[unit] || unit;
};

// Helper function to get color name
const getColorName = (color) => {
  const colorMap = {
    '#000000': 'Black',
    '#FFFFFF': 'White',
    '#FF0000': 'Red',
    '#00FF00': 'Green',
    '#0000FF': 'Blue',
    '#FFFF00': 'Yellow',
    '#FF00FF': 'Magenta',
    '#00FFFF': 'Cyan',
    '#FFA500': 'Orange',
    '#800080': 'Purple',
    '#008000': 'Dark Green',
    '#FFC0CB': 'Pink',
    '#A52A2A': 'Brown',
    '#808080': 'Gray',
    '#C0C0C0': 'Silver',
    '#4A90E2': 'Blue',
    '#FF6B6B': 'Red',
    '#4ECDC4': 'Teal',
    '#45B7D1': 'Sky Blue',
    '#96CEB4': 'Mint',
    '#FFEAA7': 'Cream',
    '#DDA0DD': 'Plum',
    '#98D8C8': 'Seafoam',
    '#F7DC6F': 'Gold',
    '#BB8FCE': 'Lavender',
  };
  return colorMap[color] || color;
};

// ============================================================
// 🎫 COUPON SELECTION MODAL — PROFESSIONAL TICKET-STYLE
// ============================================================
const CouponModal = ({
  isOpen,
  onClose,
  coupons,
  loading,
  onApply,
  appliedCoupon,
  subtotal,
  isLoggedIn,
  onRequireLogin,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18221d]/85 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] overflow-hidden rounded-[24px] bg-[#f8fbfd] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.6)] flex flex-col"
      >
        {/* Header */}
        <div className="relative px-6 sm:px-7 pt-6 pb-5 border-b border-black/5">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 text-[#64748b] hover:text-[#2D3A5C] rounded-full hover:bg-black/5 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <Ticket className="h-3.5 w-3.5" style={{ color: BRAND }} />
            <span
              className="text-[9px] font-semibold uppercase tracking-[0.28em]"
              style={{ fontFamily: FONT_BODY, color: BRAND }}
            >
              Coupons
            </span>
          </div>

          <h2
            className="text-[22px] sm:text-[26px] font-light leading-[1.1] tracking-[-0.02em] text-[#2D3A5C]"
            style={{ fontFamily: FONT_HEADING }}
          >
            Available Coupons
          </h2>
          <p
            className="mt-1 text-[11px] text-[#64748b]"
            style={{ fontFamily: FONT_BODY }}
          >
            Pick a coupon that works for your order
          </p>
          {!isLoggedIn && (
            <Link
              href="/login"
              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#3279B7] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#2662a0]"
              style={{ fontFamily: FONT_BODY }}
            >
              Log in / Register to apply coupons
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="w-7 h-7 text-[#3279B7] animate-spin" />
              <p
                className="text-[11px] text-[#64748b]"
                style={{ fontFamily: FONT_BODY }}
              >
                Finding coupons for your order...
              </p>
            </div>
          ) : coupons.length === 0 ? (
            <div className="text-center py-14">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#eaf4f7] flex items-center justify-center">
                <Ticket className="w-7 h-7 text-[#2f686e]" />
              </div>
              <p
                className="text-[15px] font-light text-[#2D3A5C] mb-1.5"
                style={{ fontFamily: FONT_HEADING }}
              >
                No coupons available
              </p>
              <p
                className="text-[11px] text-[#64748b] max-w-[280px] mx-auto leading-relaxed"
                style={{ fontFamily: FONT_BODY }}
              >
                There are no valid coupons for this order right now. Check back later!
              </p>
            </div>
          ) : (
            coupons.map((coupon, idx) => {
              const theme = coupon.colorTheme || {};
              const isApplied = appliedCoupon?._id === coupon._id;
              const isMinOrderMet =
                !coupon.minimumOrderAmount ||
                subtotal >= coupon.minimumOrderAmount;
              const isDisabled = !isMinOrderMet;

              let displayValue = '';
              let displaySub = '';
              if (coupon.discountType === 'percentage') {
                displayValue = `${coupon.discountValue}%`;
                displaySub = 'OFF';
              } else if (coupon.discountType === 'fixed') {
                displayValue = `৳${coupon.discountValue}`;
                displaySub = 'OFF';
              } else {
                displayValue = 'FREE';
                displaySub = 'SHIPPING';
              }

              const primary = theme.primary || BRAND;
              const accent = theme.accent || ACCENT_SAGE;

              return (
                <motion.button
                  key={coupon._id}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.35 }}
                  onClick={() => {
                    if (isDisabled) return;
                    if (!isLoggedIn) {
                      onRequireLogin();
                      return;
                    }
                    onApply(coupon);
                  }}
                  disabled={isDisabled}
                  className={`group relative w-full text-left transition-all duration-300 ${
                    isDisabled
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:-translate-y-0.5'
                  }`}
                >
                  {/* ===== TICKET SHAPE ===== */}
                  <div
                    className={`relative flex overflow-hidden rounded-[14px] ring-1 transition-all ${
                      isApplied
                        ? 'ring-2 ring-offset-2 ring-offset-[#f8fbfd]'
                        : 'ring-black/5 hover:shadow-[0_12px_32px_-12px_rgba(41,54,47,0.25)]'
                    }`}
                    style={{ backgroundColor: '#ffffff' }}
                  >
                    {/* LEFT PANEL */}
                    <div
                      className="relative flex w-[110px] shrink-0 flex-col items-center justify-center px-2 py-4"
                      style={{
                        background: `linear-gradient(135deg, ${primary} 0%, ${accent} 100%)`,
                      }}
                    >
                      <div className="absolute inset-y-3 right-0 flex flex-col justify-between">
                        {Array.from({ length: 7 }).map((_, i) => (
                          <span
                            key={i}
                            className="block h-[3px] w-[3px] rounded-full bg-[#f8fbfd]"
                          />
                        ))}
                      </div>

                      <span
                        className="text-[22px] font-light leading-none text-white tracking-tight"
                        style={{ fontFamily: FONT_HEADING }}
                      >
                        {displayValue}
                      </span>
                      <span
                        className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.22em] text-white/95"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {displaySub}
                      </span>

                      <span
                        className="mt-2 text-[7px] font-semibold uppercase tracking-[0.18em] text-white/70"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        Coupon
                      </span>
                    </div>

                    {/* MIDDLE */}
                    <div className="flex flex-1 min-w-0 flex-col p-3.5 pl-4">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <p
                          className="text-[12.5px] font-semibold text-[#2D3A5C] leading-tight line-clamp-1"
                          style={{ fontFamily: FONT_HEADING }}
                        >
                          {coupon.highlightText || coupon.title}
                        </p>
                        {isApplied && (
                          <span
                            className="shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em]"
                            style={{
                              backgroundColor: primary,
                              color: '#ffffff',
                              fontFamily: FONT_BODY,
                            }}
                          >
                            <CheckCircle className="w-2.5 h-2.5" />
                            Applied
                          </span>
                        )}
                      </div>

                      {coupon.title && coupon.highlightText && (
                        <p
                          className="text-[10px] text-[#64748b] line-clamp-1 mb-2"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          {coupon.title}
                        </p>
                      )}

                      <div className="relative my-2 flex items-center">
                        <div className="h-px flex-1 border-t border-dashed border-black/10" />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md"
                          style={{
                            backgroundColor: `${primary}10`,
                            border: `1px dashed ${primary}60`,
                          }}
                        >
                          <FaTicketAlt
                            className="w-2.5 h-2.5"
                            style={{ color: primary }}
                          />
                          <code
                            className="text-[11px] font-mono font-bold tracking-wider"
                            style={{ color: primary }}
                          >
                            {coupon.couponCode}
                          </code>
                        </div>

                        {coupon.minimumOrderAmount > 0 && (
                          <span
                            className={`text-[9px] font-medium ${
                              isMinOrderMet ? 'text-[#64748b]' : 'text-red-500'
                            }`}
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Min ৳{coupon.minimumOrderAmount}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center gap-3 text-[9px] text-[#64748b] flex-wrap">
                        {coupon.expiresAt && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            Valid till{' '}
                            {new Date(coupon.expiresAt).toLocaleDateString(
                              'en-US',
                              { day: 'numeric', month: 'short', year: 'numeric' }
                            )}
                          </span>
                        )}
                        {coupon.isFirstPurchaseOnly && (
                          <span
                            className="inline-flex items-center gap-1 font-medium"
                            style={{ color: ACCENT_SAGE_DARK }}
                          >
                            <Sparkles className="w-2.5 h-2.5" />
                            First order only
                          </span>
                        )}
                      </div>

                      {isDisabled && (
                        <p
                          className="mt-2 text-[9.5px] font-semibold text-red-500"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          Add ৳
                          {(coupon.minimumOrderAmount - subtotal).toFixed(2)}{' '}
                          more to unlock
                        </p>
                      )}
                    </div>

                    {/* RIGHT PERFORATED EDGE */}
                    <div className="relative w-3 shrink-0 bg-white">
                      <div className="absolute inset-y-3 left-0 flex flex-col justify-between">
                        {Array.from({ length: 7 }).map((_, i) => (
                          <span
                            key={i}
                            className="block h-[3px] w-[3px] rounded-full bg-[#f8fbfd]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className="pointer-events-none absolute -top-1.5 left-[105px] h-3 w-3 rounded-full bg-[#f8fbfd]" />
                  <span className="pointer-events-none absolute -bottom-1.5 left-[105px] h-3 w-3 rounded-full bg-[#f8fbfd]" />
                </motion.button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-black/5 bg-[#f8fbfd]">
          <p
            className="text-[10px] text-[#64748b]"
            style={{ fontFamily: FONT_BODY }}
          >
            {coupons.length} coupon{coupons.length !== 1 ? 's' : ''} available
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2D3A5C] hover:bg-black/5 transition-colors"
            style={{ fontFamily: FONT_BODY }}
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================
// SEARCHABLE SELECT COMPONENT
// ============================================================
const SearchableSelect = ({
  name,
  value,
  onChange,
  options,
  placeholder,
  required,
  disabled,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (selectedValue) => {
    onChange({ target: { name, value: selectedValue } });
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClear = () => {
    onChange({ target: { name, value: '' } });
    setSearchTerm('');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = value && options.includes(value) ? value : '';

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-xl focus-within:ring-2 focus-within:ring-[#3279B7] focus-within:border-transparent cursor-pointer flex items-center justify-between transition-all ${
          disabled ? 'bg-[#eaf4f7]/60 cursor-not-allowed' : 'bg-white'
        } ${
          error
            ? 'border-red-500'
            : 'border-[#d4e5ed] hover:border-[#3279B7]/40'
        }`}
        style={{ fontFamily: FONT_BODY }}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span
          className={`text-sm ${
            selectedOption ? 'text-[#2D3A5C] font-medium' : 'text-[#64748b]/60'
          }`}
        >
          {selectedOption || placeholder}
        </span>
        <div className="flex items-center gap-2">
          {selectedOption && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="text-[#64748b]/60 hover:text-[#2D3A5C]"
            >
              <FaTimes className="w-3 h-3" />
            </button>
          )}
          <FaChevronDown
            className={`w-3 h-3 text-[#64748b]/60 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </div>

      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-[#d4e5ed] rounded-xl shadow-lg max-h-60 overflow-hidden">
          <div className="p-2 border-b border-[#d4e5ed]/60">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748b]/40 w-3.5 h-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 border border-[#d4e5ed] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3279B7] text-sm"
                style={{ fontFamily: FONT_BODY }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-48">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className="w-full px-4 py-2.5 text-left hover:bg-[#f8fbfd] transition-colors text-sm text-[#2D3A5C]"
                  style={{ fontFamily: FONT_BODY }}
                >
                  {option}
                </button>
              ))
            ) : (
              <div
                className="px-4 py-3 text-sm text-[#64748b]/60 text-center"
                style={{ fontFamily: FONT_BODY }}
              >
                No results found
              </div>
            )}
          </div>
        </div>
      )}
      {required && !disabled && (
        <input type="hidden" name={name} value={value} required={required} />
      )}
    </div>
  );
};

// ============================================================
// PAYMENT SELECTOR — RED ACCENT (BRAND)
// ============================================================
const PaymentSelector = ({ onSubmit, isSubmitting, disabledReason }) => {
  return (
    <div>
      <div className="bg-gradient-to-r from-[#3279B7]/8 to-[#2f686e]/10 rounded-xl p-4 border-2 border-[#3279B7]/25">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#3279B7]  rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#3279B7]/25">
            <FaMoneyBillWave className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4
              className="font-bold text-[#2D3A5C] text-sm"
              style={{ fontFamily: FONT_HEADING }}
            >
              Cash on Delivery
            </h4>
            <p
              className="text-xs text-[#64748b]"
              style={{ fontFamily: FONT_BODY }}
            >
              Pay when you receive your order
            </p>
          </div>
        </div>
      </div>

      {disabledReason ? (
        <div
          className="w-full mt-4 bg-[#eaf4f7] text-[#64748b] py-3 rounded-xl font-semibold text-center cursor-not-allowed flex items-center justify-center gap-2 text-sm border border-[#d4e5ed]"
          style={{ fontFamily: FONT_BODY }}
        >
          {disabledReason === 'admin' ? (
            <FaShieldAlt className="w-4 h-4 text-[#2f686e]" />
          ) : (
            <AlertCircle className="w-4 h-4 text-[#2f686e]" />
          )}
          {disabledReason === 'variant'
            ? 'Select a variant before placing order'
            : disabledReason === 'color'
              ? 'Select a color before placing order'
              : 'Checkout Disabled for Admin/Moderator'}
        </div>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="w-full mt-4 bg-gradient-to-r from-[#3279B7] to-[#2662a0] text-white py-3.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#3279B7]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2"
          style={{ fontFamily: FONT_BODY }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Place Order
            </>
          )}
        </button>
      )}
    </div>
  );
};

// ============================================================
// ORDER SUCCESS MODAL — RED BRAND
// ============================================================
const OrderSuccessModal = ({
  isOpen,
  onClose,
  orderId,
  isLoggedIn,
  customerEmail,
}) => {
  const router = useRouter();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18221d]/85 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-[#d4e5ed]"
      >
        <div className="p-6 bg-gradient-to-r from-[#3279B7] to-[#2662a0] text-white text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center">
            <FaCheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2
            className="text-xl font-bold"
            style={{ fontFamily: FONT_HEADING }}
          >
            Order Placed Successfully! 🎉
          </h2>
          <p
            className="text-sm text-white/80 mt-1"
            style={{ fontFamily: FONT_BODY }}
          >
            Your order has been confirmed
          </p>
        </div>

        <div className="p-6 text-center">
          <p
            className="text-[#2D3A5C] mb-2 font-semibold"
            style={{ fontFamily: FONT_HEADING }}
          >
            Thank you for your order!
          </p>
          <p
            className="text-sm text-[#64748b] mb-4"
            style={{ fontFamily: FONT_BODY }}
          >
            We'll notify you when it ships.
          </p>
          {orderId && (
            <div className="bg-[#f8fbfd] rounded-lg p-3 mb-4 border border-[#d4e5ed]">
              <p
                className="text-xs text-[#64748b]"
                style={{ fontFamily: FONT_BODY }}
              >
                Order Reference
              </p>
              <p
                className="text-sm font-mono font-bold text-[#2D3A5C]"
                style={{ fontFamily: FONT_BODY }}
              >
                {orderId.slice(-8).toUpperCase()}
              </p>
            </div>
          )}
          {customerEmail ? (
            <div className="bg-[#2f686e]/10 rounded-lg p-3 mb-4 flex items-start gap-2 text-left border border-[#2f686e]/25">
              <FaCheckCircle className="w-4 h-4 text-[#2f686e] mt-0.5 flex-shrink-0" />
              <p
                className="text-xs text-[#2D3A5C]"
                style={{ fontFamily: FONT_BODY }}
              >
                A confirmation email has been sent to{' '}
                <span className="font-medium text-[#2f686e]">
                  {customerEmail}
                </span>
              </p>
            </div>
          ) : (
            <div className="bg-[#f8fbfd] rounded-lg p-3 mb-4 flex items-start gap-2 text-left border border-[#d4e5ed]">
              <FaCheckCircle className="w-4 h-4 text-[#2f686e] mt-0.5 flex-shrink-0" />
              <p
                className="text-xs text-[#2D3A5C]"
                style={{ fontFamily: FONT_BODY }}
              >
                Order placed successfully! Check your phone for updates.
              </p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#d4e5ed] bg-[#f8fbfd] flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => {
              onClose();
              if (isLoggedIn) {
                router.push('/customer/orders');
              }
            }}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#3279B7] to-[#2662a0] text-white rounded-xl hover:shadow-lg hover:shadow-[#3279B7]/25 transition-colors text-sm font-medium"
            style={{ fontFamily: FONT_BODY }}
          >
            {isLoggedIn ? 'View My Orders' : 'Continue Shopping'}
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-[#d4e5ed] text-[#2D3A5C] rounded-xl hover:bg-white transition-colors text-sm font-medium"
            style={{ fontFamily: FONT_BODY }}
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================
// DEVICE INFO HELPERS
// ============================================================
const getClientDeviceInfo = () => {
  try {
    return {
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      viewportSize: `${window.innerWidth}x${window.innerHeight}`,
      colorDepth: window.screen.colorDepth,
      pixelRatio: window.devicePixelRatio,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      referrer: document.referrer || null,
      doNotTrack: navigator.doNotTrack,
      vendor: navigator.vendor,
      connection: navigator.connection
        ? {
            effectiveType: navigator.connection.effectiveType,
            downlink: navigator.connection.downlink,
            rtt: navigator.connection.rtt,
          }
        : null,
    };
  } catch (error) {
    console.error('Error getting client device info:', error);
    return {};
  }
};

// ============================================================
// CART ITEM COMPONENT
// ============================================================
const CartItem = ({
  variant,
  onUpdate,
  onRemove,
  isUpdating,
  productImage,
  isBaseProduct = false,
  productName = '',
}) => {
  const getDisplayName = () => {
    if (isBaseProduct) {
      return productName || 'Product';
    }
    if (variant.subVariantName) {
      return variant.subVariantName;
    } else if (variant.variantName) {
      return variant.variantName;
    }
    return 'Variant';
  };

  const getPrice = () => {
    const isSubVariant = !!(
      variant.subVariantId &&
      variant.subVariantId !== 'null' &&
      variant.subVariantId !== ''
    );
    const isVariant = !!(
      variant.variantId &&
      variant.variantId !== 'null' &&
      variant.variantId !== ''
    );

    if (isSubVariant) {
      if (variant.variantDiscountPrice > 0) {
        return Number(variant.variantDiscountPrice);
      }
      if (variant.variantRegularPrice > 0) {
        return Number(variant.variantRegularPrice);
      }
    }

    if (isVariant && !isSubVariant) {
      if (variant.variantDiscountPrice > 0) {
        return Number(variant.variantDiscountPrice);
      }
      if (variant.variantRegularPrice > 0) {
        return Number(variant.variantRegularPrice);
      }
    }

    if (variant.price && Number(variant.price) > 0) {
      return Number(variant.price);
    }

    if (variant.discountPrice && Number(variant.discountPrice) > 0) {
      return Number(variant.discountPrice);
    }

    return Number(variant.regularPrice) || 0;
  };

  const getOriginalPrice = () => {
    const currentPrice = getPrice();
    const isSubVariant = !!(
      variant.subVariantId &&
      variant.subVariantId !== 'null' &&
      variant.subVariantId !== ''
    );

    if (
      isSubVariant &&
      variant.variantRegularPrice > 0 &&
      variant.variantDiscountPrice > 0
    ) {
      if (variant.variantRegularPrice !== currentPrice) {
        return variant.variantRegularPrice;
      }
    }

    if (
      !isSubVariant &&
      variant.variantRegularPrice > 0 &&
      variant.variantDiscountPrice > 0
    ) {
      if (variant.variantRegularPrice !== currentPrice) {
        return variant.variantRegularPrice;
      }
    }

    if (variant.regularPrice > 0 && variant.regularPrice !== currentPrice) {
      return variant.regularPrice;
    }

    return null;
  };

  const getVariantImage = () => {
    const isSubVariant = !!(
      variant.subVariantId &&
      variant.subVariantId !== 'null' &&
      variant.subVariantId !== ''
    );

    if (isSubVariant) {
      if (
        variant.image &&
        variant.image !== '' &&
        variant.image !== 'https://via.placeholder.com/32'
      ) {
        return variant.image;
      }
      if (
        variant.variantImage &&
        variant.variantImage !== '' &&
        variant.variantImage !== 'https://via.placeholder.com/32'
      ) {
        return variant.variantImage;
      }
    }

    if (
      variant.image &&
      variant.image !== '' &&
      variant.image !== 'https://via.placeholder.com/32'
    ) {
      return variant.image;
    }
    if (
      variant.variantImage &&
      variant.variantImage !== '' &&
      variant.variantImage !== 'https://via.placeholder.com/32'
    ) {
      return variant.variantImage;
    }

    if (
      productImage &&
      productImage !== '' &&
      productImage !== 'https://via.placeholder.com/32'
    ) {
      return productImage;
    }
    if (
      variant.productImage &&
      variant.productImage !== '' &&
      variant.productImage !== 'https://via.placeholder.com/32'
    ) {
      return variant.productImage;
    }

    return null;
  };

  const price = getPrice();
  const originalPrice = getOriginalPrice();
  const hasDiscount = originalPrice && originalPrice > price;
  const variantImage = getVariantImage();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      onRemove();
      return;
    }
    if (newQuantity > variant.stockQuantity) {
      toast.error(`Only ${variant.stockQuantity} items available`);
      return;
    }
    onUpdate(newQuantity);
  };

  return (
    <div
      className={`bg-white rounded-lg border ${
        isBaseProduct
          ? 'border-[#2f686e]/30 bg-[#f8fbfd]/30'
          : 'border-[#2f686e]/15'
      } p-1.5 hover:border-[#2f686e]/40 transition-all`}
    >
      <div className="flex items-center gap-1.5">
        <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#2f686e]/20 flex-shrink-0 bg-[#f8fbfd]">
          {variantImage ? (
            <img
              src={variantImage}
              alt={getDisplayName()}
              className="w-full h-full object-cover"
              onError={(e) => {
                if (productImage && productImage !== variantImage) {
                  e.target.src = productImage;
                } else {
                  e.target.src = 'https://via.placeholder.com/32?text=V';
                }
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#f8fbfd]">
              <Package className="w-3.5 h-3.5 text-[#2f686e]/40" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[10px] font-medium text-[#2D3A5C]">
              {getDisplayName()}
            </span>
            {variant.selectedColor && (
              <span className="inline-flex items-center gap-0.5 text-[8px] text-[#2f686e]">
                <Circle
                  className="w-2 h-2"
                  style={{
                    color: variant.selectedColor,
                    fill: variant.selectedColor,
                  }}
                />
                {getColorName(variant.selectedColor)}
              </span>
            )}
            {variant.isSubVariant && (
              <span className="text-[7px] bg-[#eaf4f7] text-[#64748b] px-1 py-0.5 rounded">
                Sub
              </span>
            )}
            {variant.isVariant && !variant.isSubVariant && !isBaseProduct && (
              <span className="text-[7px] bg-[#eaf4f7] text-[#64748b] px-1 py-0.5 rounded">
                Var
              </span>
            )}
            {isBaseProduct && (
              <span className="text-[7px] bg-[#eaf4f7] text-[#64748b] px-1 py-0.5 rounded">
                Default
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[10px] font-semibold text-[#3279B7]">
              ৳{price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[8px] text-gray-400 line-through">
                ৳{originalPrice.toFixed(2)}
              </span>
            )}
            {hasDiscount && (
              <span className="text-[7px] text-green-600 font-medium bg-green-50 px-1 py-0.5 rounded">
                {Math.round(((originalPrice - price) / originalPrice) * 100)}%
                off
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center border border-[#2f686e]/20 rounded-lg overflow-hidden bg-white flex-shrink-0">
          <button
            onClick={() => {
              const newQty = Math.max(1, variant.quantity - 1);
              handleQuantityChange(newQty);
            }}
            disabled={isUpdating || variant.quantity <= 1}
            className="w-5 h-5 flex items-center justify-center hover:bg-[#2f686e]/15 disabled:opacity-50 transition-colors text-gray-500 hover:text-[#2f686e]"
          >
            <Minus className="w-2 h-2" />
          </button>

          <span className="w-5 text-center text-[10px] font-medium text-[#2D3A5C]">
            {variant.quantity}
          </span>

          <button
            onClick={() => {
              const newQty = variant.quantity + 1;
              if (newQty <= variant.stockQuantity) {
                handleQuantityChange(newQty);
              } else {
                toast.error(`Only ${variant.stockQuantity} items available`);
              }
            }}
            disabled={isUpdating || variant.quantity >= variant.stockQuantity}
            className="w-5 h-5 flex items-center justify-center hover:bg-[#2f686e]/15 disabled:opacity-50 transition-colors text-gray-500 hover:text-[#2f686e]"
          >
            <Plus className="w-2 h-2" />
          </button>
        </div>

        <button
          onClick={onRemove}
          disabled={isUpdating}
          className="p-0.5 text-gray-400/40 hover:text-[#3279B7] hover:bg-red-50 rounded transition-colors flex-shrink-0 disabled:opacity-50"
          title="Remove"
        >
          <X className="w-2.5 h-2.5" />
        </button>
      </div>
    </div>
  );
};

// ============================================================
// MAIN CHECKOUT COMPONENT
// ============================================================
export default function CheckoutClient() {
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);
  const [showOrderSuccessModal, setShowOrderSuccessModal] = useState(false);
  const [lastOrderId, setLastOrderId] = useState(null);
  const [shippingCost, setShippingCost] = useState(0);
  const [isUpdatingCart, setIsUpdatingCart] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const isPlacingOrder = useRef(false);
  const [expandedProducts, setExpandedProducts] = useState({});
  const [expandedVariants, setExpandedVariants] = useState({});

  const [shippingRates, setShippingRates] = useState({
    insideDhaka: 70,
    outsideDhaka: 150,
  });

  const [locationData, setLocationData] = useState({});
  const [divisions, setDivisions] = useState({});
  const [divisionList, setDivisionList] = useState([]);
  const [citiesByDivision, setCitiesByDivision] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [areas, setAreas] = useState([]);
  const [locationLoading, setLocationLoading] = useState(true);
  const [productColors, setProductColors] = useState({});
  const [updatingColor, setUpdatingColor] = useState({});
  const [productVariants, setProductVariants] = useState({});
  const [addingVariant, setAddingVariant] = useState({});
  const [availableVariants, setAvailableVariants] = useState({});

  // ========== COUPON STATE ==========
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loadingCoupons, setLoadingCoupons] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [rewardSettings, setRewardSettings] = useState(null);
  const [rewardBalance, setRewardBalance] = useState(0);
  const [useRewardPoints, setUseRewardPoints] = useState(false);
  const [showRewardsLoginModal, setShowRewardsLoginModal] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    division: '',
    address: '',
    city: '',
    zone: '',
    area: '',
    zipCode: '',
    country: 'Bangladesh',
    note: '',
  });

  const [errors, setErrors] = useState({});
  const [quantityInputs, setQuantityInputs] = useState({});
  const [pendingQuantityUpdates, setPendingQuantityUpdates] = useState({});

  useEffect(() => {
    const checkCartAndRedirect = async () => {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');

      if (!token && !sessionId) {
        const newSessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .substring(7)}`;
        localStorage.setItem('cartSessionId', newSessionId);
        console.log('🆕 Generated new session ID on checkout:', newSessionId);
      }

      fetchCart();
    };

    checkCartAndRedirect();
  }, []);

  useEffect(() => {
    if (cart?.items) {
      const initialQuantities = {};
      cart.items.forEach((item) => {
        initialQuantities[item._id] = item.quantity;
      });
      setQuantityInputs(initialQuantities);
    }
  }, [cart]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const sessionId = localStorage.getItem('cartSessionId');

    if (!token && !sessionId) {
      const newSessionId = `guest_${Date.now()}_${Math.random()
        .toString(36)
        .substring(7)}`;
      localStorage.setItem('cartSessionId', newSessionId);
      console.log('🆕 Generated session ID:', newSessionId);
    }
  }, []);

  const getShippingCost = useCallback(async (city, zone, area) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/delivery/calculate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ city, zone, area }),
        }
      );
      const data = await response.json();
      if (data.success) {
        return data.data.charge;
      }
      return 0;
    } catch (error) {
      console.error('Error calculating shipping:', error);
      return 0;
    }
  }, []);

  // ========== FETCH PRODUCT DETAILS ==========
  const fetchProductDetails = async (items) => {
    if (!items || items.length === 0) return {};

    const uniqueProductIds = [...new Set(items.map((item) => item.productId))];
    if (uniqueProductIds.length === 0) return {};

    try {
      const productData = {};
      for (const productId of uniqueProductIds) {
        const response = await fetch(
          `http://localhost:5000/api/products/${productId}`
        );
        const data = await response.json();
        if (data.success) {
          const product = data.data.product;
          productData[productId] = {
            colors: product.colors || [],
            variantTypes: product.variantTypes || [],
            hasVariants: product.hasVariants || false,
            images: product.images || [],
          };
        }
      }
      return productData;
    } catch (error) {
      console.error('Error fetching product details:', error);
      return {};
    }
  };

  const fetchProductColors = async (items) => {
    const colorMap = {};
    for (const item of items) {
      if (!colorMap[item.productId]) {
        try {
          const response = await fetch(
            `http://localhost:5000/api/products/${item.productId}`
          );
          const data = await response.json();
          if (data.success && data.data.product.colors) {
            colorMap[item.productId] = data.data.product.colors;
          }
        } catch (error) {
          console.error('Error fetching product colors:', error);
        }
      }
    }
    return colorMap;
  };

  // ========== FETCH CART ==========
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch('http://localhost:5000/api/cart', {
        headers,
      });
      const data = await response.json();

      if (data.success && data.data.items?.length > 0) {
        let checkoutCart = data.data;
        const checkoutParams = new URLSearchParams(window.location.search);
        const buyNowId = checkoutParams.get('buyNow');

        if (
          checkoutParams.get('buyNowMode') === 'only' &&
          buyNowId
        ) {
          const items = checkoutCart.items.filter(
            (item) => String(item.productId) === buyNowId
          );
          const subtotal = items.reduce((sum, item) => {
            const hasSubVariant = Boolean(
              item.subVariantId &&
              item.subVariantId !== 'null' &&
              item.subVariantId !== ''
            );
            const hasVariant = Boolean(
              item.variantId &&
              item.variantId !== 'null' &&
              item.variantId !== ''
            );

            let price;
            if (hasSubVariant && Number(item.variantDiscountPrice) > 0) {
              price = Number(item.variantDiscountPrice);
            } else if (hasSubVariant && Number(item.variantRegularPrice) > 0) {
              price = Number(item.variantRegularPrice);
            } else if (
              hasVariant &&
              Number(item.variantDiscountPrice) > 0
            ) {
              price = Number(item.variantDiscountPrice);
            } else if (hasVariant && Number(item.variantRegularPrice) > 0) {
              price = Number(item.variantRegularPrice);
            } else if (Number(item.discountPrice) > 0) {
              price = Number(item.discountPrice);
            } else {
              price = Number(item.regularPrice) || 0;
            }

            return sum + price * (Number(item.quantity) || 0);
          }, 0);

          checkoutCart = {
            ...checkoutCart,
            items,
            totalItems: new Set(items.map((item) => String(item.productId)))
              .size,
            subtotal,
          };
        }

        if (checkoutCart.items.length === 0) {
          setCart({ items: [], totalItems: 0, subtotal: 0 });
          return;
        }

        setCart(checkoutCart);
        const colors = await fetchProductColors(checkoutCart.items || []);
        setProductColors(colors);
        const variants = await fetchProductDetails(checkoutCart.items || []);
        setProductVariants(variants);
        calculateAvailableVariants(checkoutCart.items, variants);
      } else {
        setCart({ items: [], totalItems: 0, subtotal: 0 });
      }
    } catch (error) {
      console.error('Fetch cart error:', error);
    } finally {
      setLoading(false);
    }
  };

  // ========== CALCULATE AVAILABLE VARIANTS ==========
  const calculateAvailableVariants = (items, variants) => {
    const available = {};

    items.forEach((item) => {
      const productId = item.productId.toString();
      const productDetail = variants[productId];

      if (productDetail?.hasVariants && productDetail.variantTypes) {
        const cartVariantIds = items
          .filter((i) => i.productId.toString() === productId)
          .map((i) => i.variantId)
          .filter((id) => id);

        const avail = [];
        productDetail.variantTypes.forEach((vt) => {
          vt.variants.forEach((v) => {
            if (!cartVariantIds.includes(v.id)) {
              avail.push({ ...v, type: vt.type });
            }
          });
        });
        available[productId] = avail;
      }
    });

    setAvailableVariants(available);
  };

  // ========== ADD NEW VARIANT TO CART ==========
  const addVariantToCart = async (productId, variant) => {
    const hasSubVariants =
      variant.subVariants && variant.subVariants.length > 0;
    const key = `${productId}_${variant.id}`;
    setAddingVariant((prev) => ({ ...prev, [key]: true }));

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const variantImage = variant.image || variant.images?.[0] || null;
      const variantRegularPrice = variant.regularPrice || 0;
      const variantDiscountPrice = variant.discountPrice || 0;

      if (hasSubVariants && variant.subVariants.length > 0) {
        const firstSubVariant = variant.subVariants[0];

        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            productId: productId,
            quantity: 1,
            variantId: variant.id,
            variantName: variant.name,
            variantType: variant.type,
            subVariantId: firstSubVariant.id,
            subVariantName: firstSubVariant.name,
            selectedColor: firstSubVariant.color || variant.color || null,
            variantRegularPrice:
              firstSubVariant.regularPrice || variantRegularPrice,
            variantDiscountPrice:
              firstSubVariant.discountPrice || variantDiscountPrice,
            image: firstSubVariant.images?.[0] || variantImage,
            variantImage: firstSubVariant.images?.[0] || variantImage,
          }),
        });

        const data = await response.json();

        if (data.success) {
          if (data.sessionId && !token) {
            localStorage.setItem('cartSessionId', data.sessionId);
          }
          await fetchCart();
          window.dispatchEvent(new Event('cart-update'));
          toast.success(
            `${firstSubVariant.name} (${variant.name}) added to cart`
          );
        } else {
          toast.error(data.error || 'Failed to add variant');
        }
      } else {
        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            productId: productId,
            quantity: 1,
            variantId: variant.id,
            variantName: variant.name,
            variantType: variant.type,
            selectedColor: variant.color || null,
            variantRegularPrice: variantRegularPrice,
            variantDiscountPrice: variantDiscountPrice,
            image: variantImage,
            variantImage: variantImage,
          }),
        });

        const data = await response.json();

        if (data.success) {
          if (data.sessionId && !token) {
            localStorage.setItem('cartSessionId', data.sessionId);
          }
          await fetchCart();
          window.dispatchEvent(new Event('cart-update'));
          toast.success(`${variant.name} added to cart`);
        } else {
          toast.error(data.error || 'Failed to add variant');
        }
      }
    } catch (error) {
      console.error('Add variant error:', error);
      toast.error('Failed to add variant');
    } finally {
      setAddingVariant((prev) => ({ ...prev, [key]: false }));
    }
  };

  // ========== ADD SPECIFIC SUB-VARIANT TO CART ==========
  const addSpecificSubVariantToCart = async (
    productId,
    variantId,
    subVariant,
    parentVariantName,
    parentVariantType
  ) => {
    const key = `${productId}_${variantId}_${subVariant.id}`;
    setAddingVariant((prev) => ({ ...prev, [key]: true }));

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const subVariantImage = subVariant.image || subVariant.images?.[0] || null;
      const subVariantRegularPrice = subVariant.regularPrice || 0;
      const subVariantDiscountPrice = subVariant.discountPrice || 0;

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          productId: productId,
          quantity: 1,
          variantId: variantId,
          variantName: parentVariantName,
          variantType: parentVariantType,
          subVariantId: subVariant.id,
          subVariantName: subVariant.name,
          selectedColor: subVariant.color || null,
          variantRegularPrice: subVariantRegularPrice,
          variantDiscountPrice: subVariantDiscountPrice,
          image: subVariantImage,
          variantImage: subVariantImage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem('cartSessionId', data.sessionId);
        }
        await fetchCart();
        window.dispatchEvent(new Event('cart-update'));
        toast.success(
          `${subVariant.name} (${parentVariantName}) added to cart`
        );
      } else {
        toast.error(data.error || 'Failed to add sub-variant');
      }
    } catch (error) {
      console.error('Add sub-variant error:', error);
      toast.error('Failed to add sub-variant');
    } finally {
      setAddingVariant((prev) => ({ ...prev, [key]: false }));
    }
  };

  // ========== UPDATE COLOR ==========
  const updateColor = async (itemId, newColor) => {
    setUpdatingColor((prev) => ({ ...prev, [itemId]: true }));

    const previousCart = { ...cart };

    setCart((prevCart) => {
      const updatedItems = prevCart.items.map((item) => {
        if (item._id === itemId) {
          return { ...item, selectedColor: newColor };
        }
        return item;
      });
      return { ...prevCart, items: updatedItems };
    });

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const response = await fetch(
        `http://localhost:5000/api/cart/${itemId}`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ selectedColor: newColor }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCart(data.data);
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Color updated!');
      } else {
        setCart(previousCart);
        toast.error(data.error || 'Failed to update color');
      }
    } catch (error) {
      console.error('Update color error:', error);
      setCart(previousCart);
      toast.error('Failed to update color');
    } finally {
      setUpdatingColor((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  // ========== ADD NEW COLOR ==========
  const addNewColorToCart = async (productId, color) => {
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const nullColorItem = cart.items.find(
        (item) =>
          item.productId === productId &&
          (!item.selectedColor ||
            item.selectedColor === '' ||
            item.selectedColor === null ||
            item.selectedColor === 'null')
      );

      if (nullColorItem) {
        await fetch(`http://localhost:5000/api/cart/${nullColorItem._id}`, {
          method: 'DELETE',
          headers,
        });
      }

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          productId: productId,
          quantity: 1,
          selectedColor: color,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem('cartSessionId', data.sessionId);
        }
        await fetchCart();
        window.dispatchEvent(new Event('cart-update'));
        toast.success(`Added ${color} to cart!`);
      } else {
        toast.error(data.error || 'Failed to add color');
      }
    } catch (error) {
      console.error('Add color error:', error);
      toast.error('Network error');
    }
  };

  // ========== REMOVE ITEM ==========
  const removeCartItem = async (itemId) => {
    setIsUpdatingCart(true);

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const response = await fetch(
        `http://localhost:5000/api/cart/${itemId}`,
        {
          method: 'DELETE',
          headers,
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchCart();
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Item removed');
      } else {
        toast.error(data.error || 'Failed to remove item');
      }
    } catch (error) {
      console.error('Remove item error:', error);
      toast.error('Failed to remove item');
    } finally {
      setIsUpdatingCart(false);
    }
  };

  // ========== UPDATE QUANTITY ==========
  const updateCartQuantity = async (itemId, newQuantity) => {
    if (isUpdatingCart) return;

    if (newQuantity < 1) {
      removeCartItem(itemId);
      return;
    }

    setIsUpdatingCart(true);

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const response = await fetch(
        `http://localhost:5000/api/cart/${itemId}`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ quantity: newQuantity }),
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchCart();
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Quantity updated');
      } else {
        toast.error(data.error || 'Failed to update quantity');
      }
    } catch (error) {
      console.error('Update quantity error:', error);
      toast.error('Failed to update quantity');
    } finally {
      setIsUpdatingCart(false);
    }
  };

  // Fetch locations
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await fetch('/api/locations');
        const data = await response.json();
        setLocationData(data.locationData || {});

        const divisions = data.divisions || {};
        const filteredDivisions = {};
        const divisionKeys = [];

        Object.keys(divisions).forEach((key) => {
          if (key !== 'Other') {
            filteredDivisions[key] = divisions[key];
            divisionKeys.push(key);
          }
        });

        setDivisions(filteredDivisions);
        setDivisionList(divisionKeys.sort());

        const cityList = data.locationData
          ? Object.keys(data.locationData)
          : [];
        setCities(cityList);
        setLocationLoading(false);
      } catch (error) {
        console.error('Failed to load location data:', error);
        setLocationLoading(false);
      }
    };
    fetchLocations();
  }, []);

  // Update cities when division changes
  useEffect(() => {
    if (formData.division && divisions[formData.division]) {
      setCitiesByDivision(divisions[formData.division]);
      setFormData((prev) => ({ ...prev, city: '', zone: '', area: '' }));
      setZones([]);
      setAreas([]);
    } else {
      setCitiesByDivision([]);
    }
  }, [formData.division, divisions]);

  // Update zones when city changes with shipping calculation
  useEffect(() => {
    const selectedCity = formData.city;
    const selectedZone = formData.zone;
    const selectedArea = formData.area;

    if (selectedCity && locationData[selectedCity]) {
      const availableZones = Object.keys(
        locationData[selectedCity].zones || {}
      );
      setZones(availableZones);
      setFormData((prev) => ({ ...prev, zone: '', area: '' }));
      setAreas([]);

      const calculateShipping = async () => {
        const charge = await getShippingCost(
          selectedCity,
          selectedZone,
          selectedArea
        );
        setShippingCost(charge);
      };
      calculateShipping();
    } else {
      setZones([]);
      setAreas([]);
      setShippingCost(0);
    }
  }, [formData.city, locationData, getShippingCost]);

  // Update areas when zone changes
  useEffect(() => {
    const selectedCity = formData.city;
    const selectedZone = formData.zone;
    const selectedArea = formData.area;

    if (selectedCity && selectedZone && locationData[selectedCity]) {
      const availableAreas =
        locationData[selectedCity].zones[selectedZone] || [];
      setAreas(availableAreas);
      setFormData((prev) => ({ ...prev, area: '' }));

      const calculateShipping = async () => {
        const charge = await getShippingCost(
          selectedCity,
          selectedZone,
          selectedArea
        );
        setShippingCost(charge);
      };
      calculateShipping();
    } else {
      setAreas([]);
    }
  }, [formData.zone, formData.city, locationData, getShippingCost]);

  // Recalculate shipping when area changes
  useEffect(() => {
    const selectedCity = formData.city;
    const selectedZone = formData.zone;
    const selectedArea = formData.area;

    if (
      selectedCity &&
      selectedZone &&
      selectedArea &&
      locationData[selectedCity]
    ) {
      const calculateShipping = async () => {
        const charge = await getShippingCost(
          selectedCity,
          selectedZone,
          selectedArea
        );
        setShippingCost(charge);
      };
      calculateShipping();
    }
  }, [formData.area, formData.city, formData.zone, locationData, getShippingCost]);

  // Fetch cart, user, shipping rates on mount
  useEffect(() => {
    fetchCart();
    fetchUser();
    fetchShippingRates();
  }, []);

  // Autofill user data when user is loaded
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.contactPerson || user.companyName || user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        division: user.division || '',
        address: user.address || '',
        city: user.city || '',
        zone: user.zone || '',
        area: user.area || '',
        zipCode: user.zipCode || '',
        country: user.country || 'Bangladesh',
      }));

      if (user.division) {
        setFormData((prev) => ({ ...prev, division: user.division }));
      }

      if (user.city) {
        setFormData((prev) => ({ ...prev, city: user.city }));
      }

      if (user.zone) setFormData((prev) => ({ ...prev, zone: user.zone }));
      if (user.area) setFormData((prev) => ({ ...prev, area: user.area }));
    }
  }, [user]);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await fetch('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (data.success) setUser(data.user);
      }
    } catch (error) {
      console.error('Fetch user error:', error);
    }
  };

  useEffect(() => {
    let active = true;
    fetch('http://localhost:5000/api/user/rewards/checkout-settings')
      .then((response) => response.json())
      .then((data) => { if (active && data.success) setRewardSettings(data.data); })
      .catch((error) => console.error('Fetch reward settings error:', error));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user) { setRewardBalance(0); return; }
    const token = localStorage.getItem('token');
    if (!token) return;
    fetch('http://localhost:5000/api/user/rewards', { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => response.json())
      .then((data) => { if (data.success) setRewardBalance(Number(data.data?.balance) || 0); })
      .catch((error) => console.error('Fetch reward balance error:', error));
  }, [user]);

  const fetchShippingRates = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/delivery/settings'
      );
      const data = await response.json();
      if (data.success) {
        setShippingRates({
          insideDhaka: data.data.insideDhaka,
          outsideDhaka: data.data.outsideDhaka,
        });
      }
    } catch (error) {
      console.error('Error fetching shipping rates:', error);
    }
  };

  // Handle cart update events
  useEffect(() => {
    const handleCartUpdate = () => {
      if (!isPlacingOrder.current) {
        fetchCart();
      }
    };

    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, []);


  


  // const validateBangladeshPhone = (phone) => {
  //   const cleaned = phone.replace(/\D/g, '');
  //   const bdPhoneRegex = /^(?:01|8801)\d{9}$/;

  //   if (!bdPhoneRegex.test(cleaned)) {
  //     return {
  //       valid: false,
  //       message:
  //         'Please enter a valid Bangladeshi phone number (01XXXXXXXXX)',
  //     };
  //   }

  //   const prefix = cleaned.slice(0, 3);
  //   const validPrefixes = ['013', '014', '015', '016', '017', '018', '019'];

  //   if (!validPrefixes.includes(prefix)) {
  //     return {
  //       valid: false,
  //       message: 'Please enter a valid Bangladeshi mobile number',
  //     };
  //   }

  //   return { valid: true, formatted: cleaned };
  // };

  const validateBangladeshPhone = (phone) => {
  if (!phone) {
    return { valid: false, message: 'Phone number is required' };
  }

  // 1. Strip everything except digits
  let cleaned = phone.replace(/\D/g, '');

  // 2. Remove country code (88) if present
  //    Handles: 8801712345678, +8801712345678, 8801712345678
  if (cleaned.startsWith('880')) {
    cleaned = cleaned.slice(3);        // drop 880 -> 1712345678
    cleaned = '0' + cleaned;            // 01712345678
  } else if (cleaned.startsWith('88')) {
    cleaned = cleaned.slice(2);         // drop 88  -> 1712345678
    cleaned = '0' + cleaned;            // 01712345678
  }

  // 3. Now it must be exactly 11 digits starting with 01
  const bdPhoneRegex = /^01[3-9]\d{8}$/;

  if (!bdPhoneRegex.test(cleaned)) {
    return {
      valid: false,
      message: 'Please enter a valid Bangladeshi phone number (01XXXXXXXXX or +8801XXXXXXXXX)',
    };
  }

  return { valid: true, formatted: cleaned };
};

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));

    if (name === 'division') {
      setFormData((prev) => ({ ...prev, city: '', zone: '', area: '' }));
      setZones([]);
      setAreas([]);
    }

    if (name === 'city') {
      setFormData((prev) => ({ ...prev, zone: '', area: '' }));
      setAreas([]);
    }

    if (name === 'zone') {
      setFormData((prev) => ({ ...prev, area: '' }));
    }

    if (name === 'phone' && value) {
      const validation = validateBangladeshPhone(value);
      if (!validation.valid) {
        setErrors((prev) => ({ ...prev, phone: validation.message }));
      } else {
        setErrors((prev) => ({ ...prev, phone: '' }));
      }
    }
  };

  // ========== COLOR VALIDATION ==========
  const validateCartColors = () => {
    if (!cart?.items?.length) {
      toast.error('Your cart is empty');
      return false;
    }

    const itemsWithoutColor = cart.items.filter((item) => {
      const availableColors = productColors[item.productId] || [];
      const hasAvailableColors = availableColors.length > 0;
      if (
        hasAvailableColors &&
        (!item.selectedColor ||
          item.selectedColor === '' ||
          item.selectedColor === 'null')
      ) {
        return true;
      }
      return false;
    });

    if (itemsWithoutColor.length > 0) {
      toast.error(
        <div className="space-y-1">
          <p
            className="font-semibold text-[#2D3A5C]"
            style={{ fontFamily: FONT_BODY }}
          >
            Please select colors for:
          </p>
          <ul
            className="text-xs space-y-0.5 list-disc list-inside text-[#64748b]"
            style={{ fontFamily: FONT_BODY }}
          >
            {itemsWithoutColor.slice(0, 3).map((item, i) => (
              <li key={i}>{item.productName}</li>
            ))}
            {itemsWithoutColor.length > 3 && (
              <li>And {itemsWithoutColor.length - 3} more item(s)...</li>
            )}
          </ul>
        </div>,
        { duration: 5000 }
      );
      return false;
    }

    return true;
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName?.trim()) {
      errors.fullName = 'Full name is required';
    }

    if (formData.email?.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }

    if (!formData.phone?.trim()) {
      errors.phone = 'Phone number is required';
    } else {
      const validation = validateBangladeshPhone(formData.phone);
      if (!validation.valid) {
        errors.phone = validation.message;
      }
    }

    if (!formData.division?.trim()) {
      errors.division = 'Please select a division';
    }

    if (!formData.address?.trim()) {
      errors.address = 'Address is required';
    }

    if (!formData.city?.trim()) {
      errors.city = 'Please select a district/city';
    }

    if (!formData.zone?.trim()) {
      errors.zone = 'Please select an upazila/thana';
    }

    setErrors(errors);
    return errors;
  };

  const calculateSubtotal = () => cart?.subtotal || 0;
  const rewardDiscount = (() => {
    if (!useRewardPoints || !user || !rewardSettings?.enabled) return 0;
    const pointsPerTk = Number(rewardSettings.pointsPerTk) || 100;
    const minPoints = Number(rewardSettings.minPointsForRedemption) || 0;
    if (rewardBalance < minPoints || pointsPerTk <= 0) return 0;
    const eligibleSubtotal = Math.max(0, calculateSubtotal() - couponDiscount);
    return Math.min(Math.floor(rewardBalance / pointsPerTk), Number(rewardSettings.maxDiscountPerOrder) || 0, eligibleSubtotal);
  })();
  const estimatedRewardPoints = rewardSettings?.enabled
    ? Math.floor(Math.max(0, calculateSubtotal()) * (Number(rewardSettings.purchaseRewardPercentage) || 0) / 100)
    : 0;
  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const isFreeShipping = appliedCoupon?.discountType === 'free_shipping';
    const shipping = isFreeShipping ? 0 : shippingCost;
    const total = subtotal + shipping - couponDiscount - rewardDiscount;
    return Math.max(0, total);
  };
  const isLoggedIn = !!user;
  const isAdminOrModerator =
    user && (user.role === 'admin' || user.role === 'moderator');

  // ========== FETCH AVAILABLE COUPONS ==========
  const fetchAvailableCoupons = async () => {
    const subtotal = calculateSubtotal();
    if (!subtotal || subtotal <= 0) return;

    setLoadingCoupons(true);
    setCouponError('');

    try {
      const token = localStorage.getItem('token');

      const productIds =
        cart?.items?.map((item) => item.productId).filter(Boolean) || [];
      const categoryIds =
        cart?.items?.map((item) => item.categoryId).filter(Boolean) || [];

      const response = await fetch(
        'http://localhost:5000/api/coupons/available',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            ...(user?._id || user?.id
              ? { userId: user._id || user.id }
              : {}),
            subtotal: subtotal,
            productIds: productIds,
            categoryIds: categoryIds,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setAvailableCoupons(data.data || []);
      } else {
        console.error('Fetch coupons error:', data.error);
        setAvailableCoupons([]);
      }
    } catch (error) {
      console.error('Fetch coupons error:', error);
      setAvailableCoupons([]);
    } finally {
      setLoadingCoupons(false);
    }
  };

  // Auto-fetch coupons when user or cart subtotal changes
  useEffect(() => {
    if (cart?.items?.length > 0) {
      fetchAvailableCoupons();
    }
    if (!user) {
      setAvailableCoupons([]);
      setAppliedCoupon(null);
      setCouponDiscount(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, cart?.subtotal]);

  // Re-validate applied coupon whenever subtotal changes
  useEffect(() => {
    if (!appliedCoupon) return;

    const subtotal = calculateSubtotal();
    if (
      appliedCoupon.minimumOrderAmount > 0 &&
      subtotal < appliedCoupon.minimumOrderAmount
    ) {
      setAppliedCoupon(null);
      setCouponDiscount(0);
      toast.error(
        `Coupon removed — minimum order ৳${appliedCoupon.minimumOrderAmount} required`
      );
      return;
    }

    let newDiscount = 0;
    if (appliedCoupon.discountType === 'percentage') {
      newDiscount = (subtotal * appliedCoupon.discountValue) / 100;
      if (Number(appliedCoupon.discountCap) > 0) {
        newDiscount = Math.min(newDiscount, Number(appliedCoupon.discountCap));
      }
    } else if (appliedCoupon.discountType === 'fixed') {
      newDiscount = Math.min(appliedCoupon.discountValue, subtotal);
    } else if (appliedCoupon.discountType === 'free_shipping') {
      newDiscount = 0;
    }
    setCouponDiscount(newDiscount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart?.subtotal, appliedCoupon]);

  // ========== APPLY COUPON ==========
  const handleApplyCoupon = (coupon) => {
    const subtotal = calculateSubtotal();

    if (
      coupon.minimumOrderAmount > 0 &&
      subtotal < coupon.minimumOrderAmount
    ) {
      setCouponError(`Minimum order of ৳${coupon.minimumOrderAmount} required`);
      return;
    }

    setAppliedCoupon(coupon);
    setShowCouponModal(false);
    setCouponError('');

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * coupon.discountValue) / 100;
      if (Number(coupon.discountCap) > 0) {
        discount = Math.min(discount, Number(coupon.discountCap));
      }
    } else if (coupon.discountType === 'fixed') {
      discount = Math.min(coupon.discountValue, subtotal);
    }

    setCouponDiscount(discount);
    toast.success(`Coupon "${coupon.couponCode}" applied!`);
  };

  // ========== REMOVE COUPON ==========
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    toast.success('Coupon removed');
  };

  // ========== PLACE ORDER ==========
  const handleCODOrder = async () => {
    if (isAdminOrModerator) {
      toast.error('Admins and Moderators cannot place orders');
      return;
    }

    if (navigating) return;

    if (appliedCoupon) {
      const currentSubtotal = calculateSubtotal();
      if (
        appliedCoupon.minimumOrderAmount > 0 &&
        currentSubtotal < appliedCoupon.minimumOrderAmount
      ) {
        toast.error(
          `Coupon "${appliedCoupon.couponCode}" is no longer valid — minimum order ৳${appliedCoupon.minimumOrderAmount} required`
        );
        setAppliedCoupon(null);
        setCouponDiscount(0);
        return;
      }
    }

    setNavigating(true);
    setSubmitting(true);
    isPlacingOrder.current = true;

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');

      const headers = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const clientDeviceInfo = getClientDeviceInfo();

      const groupedItems = {};

      cart.items.forEach((item) => {
        const productId = item.productId || item._id;

        let groupKey;
        if (
          item.subVariantId &&
          item.subVariantId !== 'null' &&
          item.subVariantId !== ''
        ) {
          groupKey = `${productId}_${item.variantId || 'no-variant'}_${
            item.subVariantId
          }`;
        } else if (
          item.variantId &&
          item.variantId !== 'null' &&
          item.variantId !== ''
        ) {
          groupKey = `${productId}_${item.variantId}`;
        } else {
          groupKey = productId;
        }

        if (!groupedItems[groupKey]) {
          groupedItems[groupKey] = {
            productId: productId,
            productName: item.productName,
            productSlug: item.productSlug || '',
            image: item.image || '',
            regularPrice: item.regularPrice,
            discountPrice: item.discountPrice || 0,
            buyingPrice: item.buyingPrice || 0,
            costPerItem: item.costPerItem || 0,
            unit: item.unit || 'pcs',
            stockQuantity: item.stockQuantity || 0,
            variantId: item.variantId || null,
            variantName: item.variantName || null,
            variantType: item.variantType || null,
            subVariantId: item.subVariantId || null,
            subVariantName: item.subVariantName || null,
            variantRegularPrice: item.variantRegularPrice || 0,
            variantDiscountPrice: item.variantDiscountPrice || 0,
            colors: [],
            quantity: 0,
            selectedColor: null,
            isSubVariant: !!(
              item.subVariantId &&
              item.subVariantId !== 'null' &&
              item.subVariantId !== ''
            ),
            isVariant: !!(
              item.variantId &&
              item.variantId !== 'null' &&
              item.variantId !== ''
            ),
          };
        }

        const hasValidColor =
          item.selectedColor &&
          item.selectedColor !== '' &&
          item.selectedColor !== null &&
          item.selectedColor !== 'null';

        if (hasValidColor) {
          const existingColor = groupedItems[groupKey].colors.find(
            (c) => c.color === item.selectedColor
          );
          if (existingColor) {
            existingColor.quantity += item.quantity;
          } else {
            groupedItems[groupKey].colors.push({
              color: item.selectedColor,
              quantity: item.quantity,
              price:
                item.discountPrice > 0 ? item.discountPrice : item.regularPrice,
            });
          }
          groupedItems[groupKey].quantity += item.quantity;
        } else {
          groupedItems[groupKey].quantity = item.quantity;
        }
      });

      const groupedItemsArray = Object.values(groupedItems);

      const validItems = groupedItemsArray.filter((item) => {
        if (item.isSubVariant) {
          return item.quantity > 0;
        }
        const hasColors = item.colors && item.colors.length > 0;
        const hasQuantity = item.quantity > 0;
        return hasColors || hasQuantity;
      });

      if (validItems.length === 0) {
        toast.error('No valid items in cart');
        setNavigating(false);
        setSubmitting(false);
        isPlacingOrder.current = false;
        return;
      }

      const isFreeShipping = appliedCoupon?.discountType === 'free_shipping';

      const orderData = {
        items: validItems,
        subtotal: calculateSubtotal(),
        shippingCost: isFreeShipping ? 0 : shippingCost,
        discount: couponDiscount,
        total: calculateTotal(),
        paymentMethod: 'cod',
        customerInfo: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          division: formData.division,
          address: formData.address,
          city: formData.city,
          zone: formData.zone,
          area: formData.area || '',
          zipCode: formData.zipCode || '',
          country: formData.country || 'Bangladesh',
          note: formData.note || '',
        },
        couponCode: appliedCoupon?.couponCode || null,
        couponDiscount: couponDiscount || 0,
        useRewardPoints,
        freeShipping: isFreeShipping || false,
        clientDeviceInfo: clientDeviceInfo,
        sessionId: sessionId,
      };

      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (data.success) {
        const orderId = data.orderId || data.data?._id || data.data?.id;

        try {
          const deleteHeaders = { 'Content-Type': 'application/json' };
          if (token) {
            deleteHeaders['Authorization'] = `Bearer ${token}`;
          } else if (sessionId) {
            deleteHeaders['x-session-id'] = sessionId;
          }

          await fetch(
            'http://localhost:5000/api/incomplete-orders/delete-on-place',
            {
              method: 'POST',
              headers: deleteHeaders,
              body: JSON.stringify({
                sessionId: sessionId,
                orderId: orderId,
              }),
            }
          );
        } catch (deleteError) {
          console.error('Error deleting incomplete order:', deleteError);
        }

        localStorage.removeItem('cartSessionId');

        await fetch('http://localhost:5000/api/cart', {
          method: 'DELETE',
          headers,
        });

        window.dispatchEvent(new Event('cart-update'));
        setCart({ items: [], totalItems: 0, subtotal: 0 });

        if (isLoggedIn) {
          toast.success('Order placed successfully!');
          window.location.href = '/customer/orders';
        } else {
          const sessionIdFromResponse = data.sessionId || sessionId;
          window.location.href = `/thank-you?orderId=${orderId}&sessionId=${sessionIdFromResponse}`;
        }
      } else {
        toast.error(data.error || 'Failed to place order');
        setNavigating(false);
      }
    } catch (error) {
      console.error('COD order error:', error);
      toast.error('Network error. Please try again.');
      setNavigating(false);
    } finally {
      setSubmitting(false);
      isPlacingOrder.current = false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isAdminOrModerator) {
      toast.error('Admins and Moderators cannot place orders');
      return;
    }

    if (!validateCartColors()) {
      return;
    }

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      const errorMessages = Object.values(validationErrors);

      toast.error(
        <div className="space-y-1">
          <p
            className="font-semibold text-[#2D3A5C]"
            style={{ fontFamily: FONT_BODY }}
          >
            Please fix the following errors:
          </p>
          <ul
            className="text-xs space-y-0.5 list-disc list-inside text-[#64748b]"
            style={{ fontFamily: FONT_BODY }}
          >
            {errorMessages.slice(0, 3).map((msg, i) => (
              <li key={i}>{msg}</li>
            ))}
            {errorMessages.length > 3 && (
              <li>And {errorMessages.length - 3} more error(s)...</li>
            )}
          </ul>
        </div>,
        { duration: 5000 }
      );

      const firstErrorField = document.querySelector('.border-red-500');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        const input = firstErrorField.querySelector(
          'input, textarea, select'
        );
        if (input) {
          setTimeout(() => input.focus(), 500);
        }
      }

      return;
    }

    if (!cart?.items?.length) {
      toast.error('Your cart is empty');
      return;
    }

    await handleCODOrder();
  };

  // ========== SAVE INCOMPLETE ORDER ==========
  const saveIncompleteOrder = useCallback(async () => {
    try {
      if (!cart?.items?.length) return;

      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const mappedItems = cart.items.map((item) => {
        const isSubVariant = !!(
          item.subVariantId &&
          item.subVariantId !== 'null' &&
          item.subVariantId !== ''
        );
        const isVariant = !!(
          item.variantId &&
          item.variantId !== 'null' &&
          item.variantId !== ''
        );
        const hasValidColor =
          item.selectedColor &&
          item.selectedColor !== '' &&
          item.selectedColor !== null &&
          item.selectedColor !== 'null';

        let colorsArray = [];
        if (item.colors && Array.isArray(item.colors) && item.colors.length > 0) {
          colorsArray = item.colors;
        } else if (hasValidColor) {
          colorsArray = [
            {
              color: item.selectedColor,
              quantity: item.quantity,
              price:
                item.discountPrice > 0 ? item.discountPrice : item.regularPrice,
            },
          ];
        }

        return {
          productId: item.productId,
          productName: item.productName,
          productSlug: item.productSlug || '',
          image: item.image || '',
          regularPrice: item.regularPrice || 0,
          discountPrice: item.discountPrice || 0,
          quantity: item.quantity || 1,
          unit: item.unit || 'pcs',
          selectedColor: hasValidColor ? item.selectedColor : null,
          colors: colorsArray,
          variantId: item.variantId || null,
          variantName: item.variantName || null,
          variantType: item.variantType || null,
          subVariantId: item.subVariantId || null,
          subVariantName: item.subVariantName || null,
          variantRegularPrice: item.variantRegularPrice || 0,
          variantDiscountPrice: item.variantDiscountPrice || 0,
          variantImage: item.variantImage || '',
          isVariant: isVariant,
          isSubVariant: isSubVariant,
          isBaseProduct: !isVariant && !isSubVariant,
          stockQuantity: item.stockQuantity || 0,
        };
      });

      const clientDeviceInfo = getClientDeviceInfo();

      const response = await fetch(
        'http://localhost:5000/api/incomplete-orders/save',
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            customerInfo: formData,
            items: mappedItems,
            subtotal: calculateSubtotal(),
            shippingCost: shippingCost,
            discount: couponDiscount,
            total: calculateTotal(),
            paymentMethod: 'cod',
            checkoutStep: 'information',
            clientDeviceInfo,
            sessionId: sessionId,
          }),
        }
      );

      const data = await response.json();
      if (data.success) {
        console.log('✅ Incomplete order saved with variant data');
      }
    } catch (error) {
      console.error('Save incomplete order error:', error);
    }
  }, [cart, formData, shippingCost, couponDiscount]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (cart?.items?.length > 0) {
        saveIncompleteOrder();
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [formData, cart, saveIncompleteOrder]);

  // ========== VARIANT HELPERS ==========
  const getAvailableVariants = (productId) => {
    return availableVariants[productId] || [];
  };

  const getAvailableSubVariants = (productId, variantId) => {
    if (!productVariants[productId]?.variantTypes) return [];

    let targetVariant = null;
    productVariants[productId].variantTypes.forEach((vt) => {
      vt.variants.forEach((v) => {
        if (v.id === variantId) {
          targetVariant = v;
        }
      });
    });

    if (!targetVariant || !targetVariant.subVariants) return [];

    const cartSubVariantIds =
      cart?.items
        .filter(
          (item) =>
            item.productId.toString() === productId &&
            item.variantId === variantId &&
            item.subVariantId
        )
        .map((item) => item.subVariantId)
        .filter((id) => id && id !== 'null' && id !== '') || [];

    return targetVariant.subVariants.filter(
      (sv) => !cartSubVariantIds.includes(sv.id)
    );
  };

  const toggleVariantExpand = (variantId) => {
    setExpandedVariants((prev) => ({ ...prev, [variantId]: !prev[variantId] }));
  };

  // ========== GROUP ITEMS FOR DISPLAY ==========
  const groupItemsByProduct = (items) => {
    const grouped = {};

    items.forEach((item) => {
      const productId = item.productId.toString();

      if (!grouped[productId]) {
        grouped[productId] = {
          productId: item.productId,
          productName: item.productName,
          productSlug: item.productSlug,
          image: item.image,
          regularPrice: item.regularPrice,
          discountPrice: item.discountPrice,
          unit: item.unit || 'pcs',
          hasVariants: item.hasVariants || false,
          variants: [],
          totalQuantity: 0,
          subtotal: 0,
          variantTypes: item.variantTypes || [],
          hasMissingVariant: false,
        };
      }

      const isSubVariant = !!(
        item.subVariantId &&
        item.subVariantId !== 'null' &&
        item.subVariantId !== ''
      );
      const isVariant = !!(
        item.variantId &&
        item.variantId !== 'null' &&
        item.variantId !== ''
      );

      const productDetail = productVariants[productId];
      if (productDetail?.hasVariants && !isVariant && !isSubVariant) {
        grouped[productId].hasMissingVariant = true;
      }

      let price = 0;

      if (isSubVariant) {
        if (item.variantDiscountPrice > 0) {
          price = Number(item.variantDiscountPrice);
        } else if (item.variantRegularPrice > 0) {
          price = Number(item.variantRegularPrice);
        }
      } else if (isVariant) {
        if (item.variantDiscountPrice > 0) {
          price = Number(item.variantDiscountPrice);
        } else if (item.variantRegularPrice > 0) {
          price = Number(item.variantRegularPrice);
        }
      }

      if (price === 0 && item.quantity > 0) {
        if (item.discountPrice > 0) {
          price = Number(item.discountPrice);
        } else {
          price = Number(item.regularPrice) || 0;
        }
      }

      let imageToUse = null;

      if (isSubVariant) {
        if (
          item.variantImage &&
          item.variantImage !== '' &&
          item.variantImage !== 'https://via.placeholder.com/32'
        ) {
          imageToUse = item.variantImage;
        } else if (
          item.image &&
          item.image !== '' &&
          item.image !== 'https://via.placeholder.com/32'
        ) {
          imageToUse = item.image;
        }
      } else if (isVariant) {
        if (
          item.variantImage &&
          item.variantImage !== '' &&
          item.variantImage !== 'https://via.placeholder.com/32'
        ) {
          imageToUse = item.variantImage;
        } else if (
          item.image &&
          item.image !== '' &&
          item.image !== 'https://via.placeholder.com/32'
        ) {
          imageToUse = item.image;
        }
      }

      if (!imageToUse) {
        imageToUse = item.image || null;
      }

      const variantInfo = {
        itemId: item._id,
        quantity: item.quantity,
        selectedColor: item.selectedColor || null,
        variantId: item.variantId || null,
        variantName: item.variantName || null,
        variantType: item.variantType || null,
        subVariantId: item.subVariantId || null,
        subVariantName: item.subVariantName || null,
        variantRegularPrice: Number(item.variantRegularPrice) || 0,
        variantDiscountPrice: Number(item.variantDiscountPrice) || 0,
        stockQuantity: item.stockQuantity || 0,
        image: imageToUse,
        price: price,
        productImage: item.image,
        regularPrice: item.regularPrice,
        discountPrice: item.discountPrice,
        hasVariants: item.hasVariants || false,
        isSubVariant: isSubVariant,
        isVariant: isVariant,
        isBaseProduct: !isVariant && !isSubVariant,
        isMissingVariant:
          productDetail?.hasVariants && !isVariant && !isSubVariant,
      };

      grouped[productId].variants.push(variantInfo);
      grouped[productId].totalQuantity += item.quantity;
      grouped[productId].subtotal += price * item.quantity;
    });

    return Object.values(grouped);
  };

  // ========== LOADING STATE ==========
  if (loading || locationLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#f8fbfd] pt-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#3279B7] animate-spin" />
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ========== EMPTY CART ==========
  if (!cart?.items?.length) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#f8fbfd] py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="bg-white rounded-2xl shadow-sm border border-[#d4e5ed] p-12">
              <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-3 sm:mb-4">
                <DotLottieReact
                  src="/animations/shopping-cart.lottie"
                  loop
                  autoplay
                  className="w-full h-full"
                />
              </div>
              <h2
                className="text-2xl font-light text-[#2D3A5C] mb-2"
                style={{ fontFamily: FONT_HEADING }}
              >
                Your cart is empty
              </h2>
              <p
                className="text-[#64748b] mb-6"
                style={{ fontFamily: FONT_BODY }}
              >
                Add some products to your cart and come back to checkout.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#3279B7] to-[#2662a0] text-white rounded-xl hover:shadow-lg hover:shadow-[#3279B7]/25 transition-colors"
                style={{ fontFamily: FONT_BODY }}
              >
                <FaArrowLeft className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const subtotal = calculateSubtotal();
  const total = calculateTotal();

  const hasColorRequiredItems = cart.items.some((item) => {
    const availableColors = productColors[item.productId] || [];
    return (
      availableColors.length > 0 &&
      (!item.selectedColor ||
        item.selectedColor === '' ||
        item.selectedColor === 'null')
    );
  });

  const hasMissingVariants = cart.items.some((item) => {
    const productDetail = productVariants[item.productId];
    if (productDetail?.hasVariants) {
      return (
        !item.variantId ||
        item.variantId === '' ||
        item.variantId === 'null' ||
        item.variantId === null
      );
    }
    return false;
  });

  const groupedProducts = groupItemsByProduct(cart.items);

  return (
    <>
      <Navbar />

      <div
        className="min-h-screen bg-[#f8fbfd] py-8"
        style={{ fontFamily: FONT_BODY }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-[#3279B7]/25 overflow-hidden bg-white">
      <img
        src="/animations/shopping-cart.gif"
        alt="Checkout"
        className="w-full h-full object-contain"
      />
    </div>
    <div>
      <h1
        className="text-2xl font-light text-[#2D3A5C]"
        style={{ fontFamily: FONT_HEADING }}
      >
        Checkout
      </h1>
      <p
        className="text-sm text-[#64748b]"
        style={{ fontFamily: FONT_BODY }}
      >
        Complete your order securely
      </p>
    </div>
  </div>
</div>

          {/* Warnings */}
          {hasColorRequiredItems && (
            <div className="mb-6 bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p
                    className="text-sm text-orange-700 font-medium"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Color Selection Required
                  </p>
                  <p
                    className="text-xs text-orange-600"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Please select colors for all items before proceeding to
                    checkout.
                  </p>
                </div>
              </div>
            </div>
          )}

          {hasMissingVariants && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p
                    className="text-sm text-red-700 font-medium"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Variant Selection Required
                  </p>
                  <p
                    className="text-xs text-red-600"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Some products in your cart require variant selection. Please
                    choose variants before checkout.
                  </p>
                </div>
              </div>
            </div>
          )}

          {isAdminOrModerator && (
            <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <FaShieldAlt className="w-5 h-5 text-yellow-600" />
                <div>
                  <p
                    className="text-sm text-yellow-700 font-medium"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Checkout Disabled for Admin/Moderator Accounts
                  </p>
                  <p
                    className="text-xs text-yellow-600"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    You are logged in as {user?.role}. Please switch to a
                    customer account to place orders.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT COLUMN - FORMS */}
            <div className="lg:col-span-2 space-y-5">
              {/* Personal Information */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#d4e5ed] p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2
                    className="text-lg font-light text-[#2D3A5C] flex items-center gap-2"
                    style={{ fontFamily: FONT_HEADING }}
                  >
                    <FaUser className="w-5 h-5 text-[#3279B7]" />
                    Personal Information
                  </h2>
                  {isLoggedIn && (
                    <span
                      className="text-xs bg-[#2f686e]/15 text-[#24565b] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#2f686e]/30"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      <FaCheckCircle className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Full Name <span className="text-[#3279B7]">*</span>
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]/40 w-4 h-4" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-3 py-2.5 border rounded-xl focus:ring-2 focus:ring-[#3279B7] focus:border-transparent outline-none transition text-sm ${
                          isLoggedIn
                            ? 'bg-[#f8fbfd] text-[#64748b]'
                            : 'bg-white'
                        } ${
                          errors.fullName
                            ? 'border-red-500'
                            : 'border-[#d4e5ed]'
                        }`}
                        placeholder="Enter your full name"
                        disabled={isLoggedIn}
                        style={{ fontFamily: FONT_BODY }}
                      />
                    </div>
                    {errors.fullName && (
                      <p
                        className="text-xs text-red-500 mt-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Email{' '}
                      <span className="text-[#64748b]/60 text-xs">
                        (Optional)
                      </span>
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]/40 w-4 h-4" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-3 py-2.5 border rounded-xl focus:ring-2 focus:ring-[#3279B7] focus:border-transparent outline-none transition text-sm ${
                          isLoggedIn
                            ? 'bg-[#f8fbfd] text-[#64748b]'
                            : 'bg-white'
                        } ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[#d4e5ed]'
                        }`}
                        placeholder="your@email.com (optional)"
                        disabled={isLoggedIn}
                        style={{ fontFamily: FONT_BODY }}
                      />
                    </div>
                    {errors.email && (
                      <p
                        className="text-xs text-red-500 mt-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Phone Number <span className="text-[#3279B7]">*</span>
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]/40 w-4 h-4" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-3 py-2.5 border rounded-xl focus:ring-2 focus:ring-[#3279B7] focus:border-transparent outline-none transition text-sm ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-[#d4e5ed]'
                        }`}
                        placeholder="01XXXXXXXXX"
                        style={{ fontFamily: FONT_BODY }}
                      />
                    </div>
                    {errors.phone && (
                      <p
                        className="text-xs text-red-500 mt-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {errors.phone}
                      </p>
                    )}
                    <p
                      className="text-[10px] text-[#64748b]/60 mt-1"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Enter a valid Bangladeshi mobile number
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#d4e5ed] p-6">
                <h2
                  className="text-lg font-light text-[#2D3A5C] flex items-center gap-2 mb-5"
                  style={{ fontFamily: FONT_HEADING }}
                >
                  <FaMapMarkerAlt className="w-5 h-5 text-[#3279B7]" />
                  Delivery Address
                </h2>

                <div className="space-y-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Full Address <span className="text-[#3279B7]">*</span>
                    </label>
                    <div className="relative">
                      <FaHome className="absolute left-3 top-3 text-[#64748b]/40 w-4 h-4" />
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="2"
                        className={`w-full pl-10 pr-3 py-2.5 border rounded-xl focus:ring-2 focus:ring-[#3279B7] focus:border-transparent outline-none transition bg-white text-sm resize-none ${
                          errors.address
                            ? 'border-red-500'
                            : 'border-[#d4e5ed]'
                        }`}
                        placeholder="House #, Road #, Area, City, Zip Code"
                        style={{ fontFamily: FONT_BODY }}
                      />
                    </div>
                    {isLoggedIn && user?.address && (
                      <p
                        className="text-xs text-[#2f686e] mt-1 flex items-center gap-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        <FaCheckCircle className="w-3 h-3" />
                        Your saved address has been pre-filled
                      </p>
                    )}
                    {errors.address && (
                      <p
                        className="text-xs text-red-500 mt-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        Division <span className="text-[#3279B7]">*</span>
                      </label>
                      <SearchableSelect
                        name="division"
                        value={formData.division}
                        onChange={handleInputChange}
                        options={divisionList}
                        placeholder="Select Division"
                        required
                        disabled={false}
                        error={errors.division}
                      />
                      {errors.division && (
                        <p
                          className="text-xs text-red-500 mt-1"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          {errors.division}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        District/City <span className="text-[#3279B7]">*</span>
                      </label>
                      <SearchableSelect
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        options={citiesByDivision}
                        placeholder={
                          formData.division
                            ? 'Select District'
                            : 'Select Division First'
                        }
                        required
                        disabled={!formData.division}
                        error={errors.city}
                      />
                      {errors.city && (
                        <p
                          className="text-xs text-red-500 mt-1"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        Upazila/Thana <span className="text-[#3279B7]">*</span>
                      </label>
                      <SearchableSelect
                        name="zone"
                        value={formData.zone}
                        onChange={handleInputChange}
                        options={zones}
                        placeholder={
                          formData.city
                            ? 'Select Upazila/Thana'
                            : 'Select District First'
                        }
                        required
                        disabled={!formData.city}
                        error={errors.zone}
                      />
                      {errors.zone && (
                        <p
                          className="text-xs text-red-500 mt-1"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          {errors.zone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className="block text-sm font-medium text-[#2D3A5C] mb-1.5"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        Union/Area
                      </label>
                      <SearchableSelect
                        name="area"
                        value={formData.area}
                        onChange={handleInputChange}
                        options={areas}
                        placeholder={
                          formData.zone
                            ? 'Select Union/Area'
                            : 'Select Upazila First'
                        }
                        disabled={!formData.zone}
                        error={errors.area}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Notes */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#d4e5ed] p-6">
                <h2
                  className="text-lg font-light text-[#2D3A5C] flex items-center gap-2 mb-4"
                  style={{ fontFamily: FONT_HEADING }}
                >
                  <FaFileAlt className="w-5 h-5 text-[#3279B7]" />
                  Order Notes{' '}
                  <span
                    className="text-sm font-normal text-[#64748b]/60"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    (Optional)
                  </span>
                </h2>
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-4 py-3 border border-[#d4e5ed] rounded-xl focus:ring-2 focus:ring-[#3279B7] focus:border-transparent outline-none transition text-sm resize-none bg-white hover:border-[#3279B7]/30"
                  placeholder="Special instructions for delivery, gift message, etc."
                  style={{ fontFamily: FONT_BODY }}
                />
              </div>
            </div>

            {/* RIGHT COLUMN - ORDER SUMMARY */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-md shadow-sm border border-[#d4e5ed] p-3 sticky top-24">
                <h2
                  className="text-sm font-light text-[#2D3A5C] flex items-center gap-1.5 mb-2.5"
                  style={{ fontFamily: FONT_HEADING }}
                >
                  <FaShoppingBag className="w-3.5 h-3.5 text-[#3279B7]" />
                  Order Summary
                </h2>

                {/* Grouped Products List */}
                <div className="space-y-2 max-h-[350px] overflow-y-auto mb-3 pr-1">
                  {groupedProducts.map((productGroup) => {
                    const productDetail =
                      productVariants[productGroup.productId];
                    const productImage =
                      productDetail?.images?.[0]?.url ||
                      productGroup.image ||
                      null;
                    const hasVariants = productDetail?.hasVariants || false;
                    const isProductExpanded =
                      expandedProducts[productGroup.productId] !== false;

                    const variantItems = hasVariants
                      ? productGroup.variants.filter((v) => !v.isBaseProduct)
                      : productGroup.variants;

                    const hasIncompleteSelection =
                      hasVariants &&
                      variantItems.length === 0 &&
                      productGroup.variants.length > 0;

                    if (variantItems.length === 0 && !hasIncompleteSelection)
                      return null;

                    const availableVariantsList = getAvailableVariants(
                      productGroup.productId
                    );

                    return (
                      <div
                        key={productGroup.productId}
                        className={`bg-white rounded-sm border ${
                          hasIncompleteSelection
                            ? 'border-orange-400 bg-orange-50/30'
                            : 'border-[#2f686e]/25'
                        } overflow-hidden hover:border-[#2f686e]/50 transition-all shadow-sm`}
                      >
                        {hasVariants && (
                          <div className="flex items-start gap-1.5 p-1.5 bg-[#f8fbfd] border-b border-[#2f686e]/15">
                            <div className="w-8 h-8 bg-[#eaf4f7] rounded-sm overflow-hidden border border-[#2f686e]/20 flex-shrink-0">
                              <img
                                src={
                                  productImage ||
                                  'https://via.placeholder.com/32?text=P'
                                }
                                alt={productGroup.productName}
                                className="w-full h-full object-contain p-0.5"
                                onError={(e) => {
                                  e.target.src =
                                    'https://via.placeholder.com/32?text=P';
                                }}
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3
                                className="font-semibold text-[10px] text-[#2D3A5C] line-clamp-1"
                                title={productGroup.productName}
                              >
                                {productGroup.productName}
                              </h3>

                              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                <span className="text-[10px] font-bold text-[#3279B7]">
                                  ৳{productGroup.subtotal.toFixed(2)}
                                </span>
                                {productGroup.discountPrice > 0 &&
                                  productGroup.discountPrice <
                                    productGroup.regularPrice && (
                                    <span className="text-[8px] text-gray-400 line-through">
                                      ৳
                                      {productGroup.regularPrice.toFixed(2)}
                                    </span>
                                  )}
                                <span className="inline-flex items-center gap-0.5 text-[8px] text-[#64748b] bg-[#eaf4f7] px-1 py-0.5 rounded-full">
                                  <Scale className="w-2 h-2" />
                                  /{getUnitLabel(productGroup.unit)}
                                </span>
                                {variantItems.length > 0 && (
                                  <span className="inline-flex items-center gap-0.5 text-[8px] text-[#2f686e] bg-[#2f686e]/15 px-1 py-0.5 rounded-full">
                                    <Layers className="w-2 h-2" />
                                    {variantItems.length}
                                  </span>
                                )}
                                {hasIncompleteSelection && (
                                  <span className="inline-flex items-center gap-0.5 text-[8px] text-orange-600 bg-orange-100 px-1 py-0.5 rounded-full">
                                    <AlertCircle className="w-2 h-2" />
                                    Missing Variant
                                  </span>
                                )}
                              </div>
                            </div>

                            <button
                              onClick={() =>
                                setExpandedProducts((prev) => ({
                                  ...prev,
                                  [productGroup.productId]:
                                    !prev[productGroup.productId],
                                }))
                              }
                              className="p-0.5 text-gray-400 hover:text-[#3279B7] transition-colors"
                            >
                              {isProductExpanded ? (
                                <ChevronUp className="w-3 h-3" />
                              ) : (
                                <ChevronDown className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        )}

                        {(!hasVariants || isProductExpanded) && (
                          <div className="p-1.5 space-y-1.5">
                            {hasIncompleteSelection && (
                              <div className="p-2 bg-orange-50 border border-orange-200 rounded-sm flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p
                                    className="text-xs text-orange-700 font-medium"
                                    style={{ fontFamily: FONT_BODY }}
                                  >
                                    {productGroup.productName} needs a variant
                                    selected
                                  </p>
                                  <Link
                                    href={`/product/${
                                      productGroup.productSlug ||
                                      productGroup.productId
                                    }`}
                                    className="text-xs text-orange-600 underline hover:text-orange-800"
                                  >
                                    Go select a variant
                                  </Link>
                                </div>
                              </div>
                            )}

                            {!hasVariants && (
                              <div className="space-y-1">
                                {variantItems.map((variant) => (
                                  <CartItem
                                    key={variant.itemId}
                                    variant={variant}
                                    onUpdate={(newQuantity) =>
                                      updateCartQuantity(
                                        variant.itemId,
                                        newQuantity
                                      )
                                    }
                                    onRemove={() =>
                                      removeCartItem(variant.itemId)
                                    }
                                    isUpdating={isUpdatingCart}
                                    productImage={productImage}
                                    isBaseProduct={true}
                                    productName={productGroup.productName}
                                  />
                                ))}
                              </div>
                            )}

                            {hasVariants && (
                              <>
                                {Object.entries(
                                  variantItems.reduce((acc, v) => {
                                    const key = v.variantId || 'no-variant';
                                    if (!acc[key]) acc[key] = [];
                                    acc[key].push(v);
                                    return acc;
                                  }, {})
                                ).map(([variantId, items]) => {
                                  const representative = items[0];
                                  const availableSubVariants =
                                    getAvailableSubVariants(
                                      productGroup.productId,
                                      variantId
                                    );
                                  const hasSubVariants =
                                    productDetail?.variantTypes?.some((vt) =>
                                      vt.variants?.some(
                                        (v) =>
                                          v.id === variantId &&
                                          v.subVariants &&
                                          v.subVariants.length > 0
                                      )
                                    ) || false;

                                  return (
                                    <div
                                      key={variantId}
                                      className="rounded-sm border border-[#2f686e]/25 bg-[#faf8f5] overflow-hidden"
                                    >
                                      <div className="flex items-center gap-1 px-2 py-1 bg-[#2f686e]/10 border-b border-[#2f686e]/15">
                                        <Layers className="w-2.5 h-2.5 text-[#2f686e] flex-shrink-0" />
                                        <span
                                          className="text-[9px] font-semibold text-[#2D3A5C]"
                                          style={{
                                            fontFamily: FONT_BODY,
                                          }}
                                        >
                                          {representative.variantName ||
                                            'Variant'}
                                        </span>
                                        {representative.selectedColor && (
                                          <Circle
                                            className="w-2 h-2 flex-shrink-0"
                                            style={{
                                              color:
                                                representative.selectedColor,
                                              fill: representative.selectedColor,
                                            }}
                                          />
                                        )}
                                        {hasSubVariants && (
                                          <span className="text-[8px] text-amber-600 bg-amber-50 px-1 py-0.5 rounded-full">
                                            Has Subs
                                          </span>
                                        )}
                                        <span className="text-[8px] text-gray-400 ml-auto">
                                          {
                                            items.filter(
                                              (i) => !i.isBaseProduct
                                            ).length
                                          }
                                        </span>
                                      </div>

                                      <div className="p-1 space-y-1">
                                        {items
                                          .filter((v) => !v.isBaseProduct)
                                          .map((variant, index) => (
                                            <div
                                              key={
                                                variant.itemId ||
                                                `variant-${index}-${variant.variantId}`
                                              }
                                              className={
                                                variant.isSubVariant
                                                  ? 'ml-2 pl-1.5 border-l border-[#2f686e]/30'
                                                  : ''
                                              }
                                            >
                                              <CartItem
                                                variant={variant}
                                                onUpdate={(newQuantity) =>
                                                  updateCartQuantity(
                                                    variant.itemId,
                                                    newQuantity
                                                  )
                                                }
                                                onRemove={() =>
                                                  removeCartItem(
                                                    variant.itemId
                                                  )
                                                }
                                                isUpdating={isUpdatingCart}
                                                productImage={productImage}
                                              />
                                            </div>
                                          ))}

                                        {hasSubVariants &&
                                          availableSubVariants.length > 0 && (
                                            <div className="ml-2 pl-1.5 border-l border-dashed border-[#2f686e]/25 pt-1">
                                              <p
                                                className="text-[8px] text-gray-400 mb-0.5"
                                                style={{
                                                  fontFamily: FONT_BODY,
                                                }}
                                              >
                                                Add sub-variant:
                                              </p>
                                              <div className="flex flex-wrap gap-0.5">
                                                {availableSubVariants.map(
                                                  (subVariant) => {
                                                    const isAdding =
                                                      addingVariant[
                                                        `${productGroup.productId}_${variantId}_${subVariant.id}`
                                                      ];
                                                    return (
                                                      <button
                                                        key={subVariant.id}
                                                        onClick={() =>
                                                          addSpecificSubVariantToCart(
                                                            productGroup.productId,
                                                            variantId,
                                                            subVariant,
                                                            representative.variantName,
                                                            representative.variantType
                                                          )
                                                        }
                                                        disabled={isAdding}
                                                        className="text-[8px] px-1.5 py-0.5 rounded-full border border-[#2f686e]/40 hover:border-[#3279B7] text-[#2D3A5C] hover:bg-white transition-all flex items-center gap-0.5 disabled:opacity-50 bg-white/60"
                                                      >
                                                        {isAdding ? (
                                                          <Loader2 className="w-1.5 h-1.5 animate-spin" />
                                                        ) : (
                                                          <Plus className="w-1.5 h-1.5" />
                                                        )}
                                                        {subVariant.name}
                                                        {subVariant.color && (
                                                          <span
                                                            className="inline-block w-1.5 h-1.5 rounded-full"
                                                            style={{
                                                              backgroundColor:
                                                                subVariant.color,
                                                            }}
                                                          />
                                                        )}
                                                      </button>
                                                    );
                                                  }
                                                )}
                                              </div>
                                            </div>
                                          )}
                                      </div>
                                    </div>
                                  );
                                })}

                                {availableVariantsList.length > 0 && (
                                  <div className="pt-1 border-t border-[#2f686e]/15">
                                    <p
                                      className="text-[8px] text-gray-400 mb-0.5"
                                      style={{ fontFamily: FONT_BODY }}
                                    >
                                      Add more variants:
                                    </p>
                                    <div className="flex flex-wrap gap-0.5">
                                      {availableVariantsList.map((v) => {
                                        const isAdding =
                                          addingVariant[
                                            `${productGroup.productId}_${v.id}`
                                          ];
                                        const hasSubVariants =
                                          v.subVariants &&
                                          v.subVariants.length > 0;
                                        return (
                                          <button
                                            key={v.id}
                                            onClick={() => {
                                              addVariantToCart(
                                                productGroup.productId,
                                                {
                                                  id: v.id,
                                                  name: v.name,
                                                  type: v.type,
                                                  color: v.color,
                                                  regularPrice:
                                                    v.regularPrice || 0,
                                                  discountPrice:
                                                    v.discountPrice || 0,
                                                  image:
                                                    v.images?.[0] || null,
                                                  images: v.images || [],
                                                  subVariants:
                                                    v.subVariants || [],
                                                }
                                              );
                                            }}
                                            disabled={isAdding}
                                            className={`text-[8px] px-1.5 py-0.5 rounded-full border transition-all flex items-center gap-0.5 disabled:opacity-50 ${
                                              hasSubVariants
                                                ? 'border-amber-300 bg-amber-50 text-amber-700 hover:border-amber-400'
                                                : 'border-[#2f686e]/40 hover:border-[#3279B7] text-[#2D3A5C] hover:bg-[#f8fbfd]'
                                            }`}
                                          >
                                            {isAdding ? (
                                              <Loader2 className="w-1.5 h-1.5 animate-spin" />
                                            ) : (
                                              <Plus className="w-1.5 h-1.5" />
                                            )}
                                            {v.name}
                                            {v.color && (
                                              <span
                                                className="inline-block w-1.5 h-1.5 rounded-full"
                                                style={{
                                                  backgroundColor: v.color,
                                                }}
                                              />
                                            )}
                                            {hasSubVariants && (
                                              <span className="text-[7px] bg-amber-200 text-amber-700 px-0.5 py-0.5 rounded-full">
                                                {v.subVariants.length} sub
                                              </span>
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Totals */}
                <div className="space-y-1 border-t border-[#d4e5ed] pt-2.5">
                  <div className="flex justify-between text-xs">
                    <span
                      className="text-[#64748b]"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Subtotal
                    </span>
                    <span
                      className="font-medium text-[#2D3A5C]"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      ৳{subtotal.toFixed(2)}
                    </span>
                  </div>

                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-xs">
                      <span
                        className="text-green-700 flex items-center gap-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        <Ticket className="w-3 h-3" />
                        Coupon ({appliedCoupon?.couponCode})
                      </span>
                      <span
                        className="font-medium text-green-700"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        − ৳{couponDiscount.toFixed(2)}
                      </span>
                    </div>
                  )}

                  {rewardDiscount > 0 && (
                    <div className="flex justify-between text-xs">
                      <span className="text-green-700">Reward points</span>
                      <span className="font-medium text-green-700">− ৳{rewardDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs">
                    <span
                      className="text-[#64748b]"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Shipping
                    </span>
                    <span
                      className="font-medium text-green-600"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      {appliedCoupon?.discountType === 'free_shipping' ? (
                        <>
                          <span className="line-through text-gray-400 mr-1">
                            ৳{shippingCost.toFixed(2)}
                          </span>
                          FREE
                        </>
                      ) : (
                        `৳${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm font-bold pt-2 border-t border-[#d4e5ed]">
                    <span
                      className="text-[#2D3A5C]"
                      style={{ fontFamily: FONT_HEADING }}
                    >
                      Total
                    </span>
                    <span
                      className="text-[#3279B7]"
                      style={{ fontFamily: FONT_HEADING }}
                    >
                      ৳{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* COUPON SECTION */}
                <div className="mt-3 pt-3 border-t border-[#d4e5ed]">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wider text-[#3279B7] flex items-center gap-1"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        <Ticket className="w-3 h-3" />
                        Coupons
                      </span>
                      {appliedCoupon && (
                        <button
                          onClick={handleRemoveCoupon}
                          className="text-[9px] text-red-500 hover:text-red-700 flex items-center gap-0.5"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          <X className="w-2.5 h-2.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    {appliedCoupon ? (
                      <div
                        className="rounded-sm border p-2.5"
                        style={{
                          backgroundColor:
                            appliedCoupon.colorTheme?.bg || '#f8fbfd',
                          borderColor:
                            appliedCoupon.colorTheme?.primary || '#3279B7',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <code
                                className="text-[11px] font-mono font-bold"
                                style={{
                                  color:
                                    appliedCoupon.colorTheme?.primary ||
                                    '#3279B7',
                                }}
                              >
                                {appliedCoupon.couponCode}
                              </code>
                              <FaCheckCircle className="w-3 h-3 text-green-600" />
                            </div>
                            <p
                              className="text-[9px] text-gray-600 truncate"
                              style={{ fontFamily: FONT_BODY }}
                            >
                              {appliedCoupon.highlightText ||
                                appliedCoupon.title}
                            </p>
                            {couponDiscount > 0 && (
                              <p className="text-[9px] text-green-700 font-semibold mt-0.5">
                                − ৳{couponDiscount.toFixed(2)} saved
                              </p>
                            )}
                            {appliedCoupon.discountType ===
                              'free_shipping' && (
                              <p className="text-[9px] text-green-700 font-semibold mt-0.5">
                                Free shipping applied
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => setShowCouponModal(true)}
                            className="text-[9px] text-[#2f686e] underline hover:text-[#3279B7] flex-shrink-0"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Change
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          fetchAvailableCoupons();
                          setShowCouponModal(true);
                        }}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-dashed border-[#3279B7]/30 hover:border-[#3279B7] bg-white hover:bg-[#f8fbfd] transition-all group"
                      >
                        <span
                          className="text-[11px] text-[#3279B7] font-medium flex items-center gap-1.5"
                          style={{ fontFamily: FONT_BODY }}
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          Apply Coupon
                        </span>
                        {availableCoupons.length > 0 && (
                          <span className="text-[9px] bg-[#3279B7] text-white px-1.5 py-0.5 rounded-full">
                            {availableCoupons.length} available
                          </span>
                        )}
                      </button>
                    )}

                    {couponError && (
                      <p
                        className="text-[9px] text-red-500 mt-1.5"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        {couponError}
                      </p>
                    )}
                </div>

                {/* REWARD POINTS */}
{rewardSettings?.enabled && (
  <div className="mt-3 pt-3 border-t border-[#d4e5ed]">
    {/* Header */}
    <div className="flex items-center justify-between mb-2">
      <span
        className="text-[10px] font-semibold uppercase tracking-wider text-[#3279B7] flex items-center gap-1"
        style={{ fontFamily: FONT_BODY }}
      >
        <Gift className="w-3 h-3" />
        Reward Points
      </span>
      {user && (
        <span
          className="text-[10px] text-[#64748b]"
          style={{ fontFamily: FONT_BODY }}
        >
          Balance: <span className="font-semibold text-[#2D3A5C]">{rewardBalance.toLocaleString()}</span> pts
        </span>
      )}
    </div>

    {!user ? (
      <button
        type="button"
        onClick={() => setShowRewardsLoginModal(true)}
        className="w-full rounded-lg border-2 border-dashed border-[#F18E83] bg-[#F18E83]/10 px-3 py-2.5 text-left hover:bg-[#F18E83]/20 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Gift className="w-4 h-4 text-[#F18E83] flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p
              className="text-[11px] font-semibold text-[#2D3A5C]"
              style={{ fontFamily: FONT_BODY }}
            >
              Use points for a discount
            </p>
            <p
              className="text-[9px] text-[#64748b]"
              style={{ fontFamily: FONT_BODY }}
            >
              Log in to use reward points
            </p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[#F18E83] flex-shrink-0" />
        </div>
      </button>
    ) : (
      <>
        <p
          className="text-[10px] text-[#64748b] mb-2 leading-relaxed"
          style={{ fontFamily: FONT_BODY }}
        >
          You'll earn{' '}
          <span className="font-semibold text-[#3279B7]">
            {estimatedRewardPoints.toLocaleString()} points
          </span>{' '}
          after this order is delivered.
        </p>

        {/* Toggle switch row */}
        <div
          className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
            rewardBalance >=
            Math.max(
              Number(rewardSettings.minPointsForRedemption) || 0,
              Number(rewardSettings.pointsPerTk) || 1
            )
              ? 'border-[#F18E83] bg-[#F18E83]/10 hover:bg-[#F18E83]/20'
              : 'border-gray-200 bg-gray-50 opacity-70'
          }`}
        >
          <div className="min-w-0 flex-1">
            <p
              className="text-[11px] font-semibold text-[#2D3A5C]"
              style={{ fontFamily: FONT_BODY }}
            >
              Use{' '}
              <span className="text-[#3279B7]">
                {rewardBalance.toLocaleString()} points
              </span>
              {rewardDiscount > 0 && (
                <span className="text-green-600 font-normal">
                  {' '}
                  (save ৳{rewardDiscount.toFixed(2)})
                </span>
              )}
            </p>
            <p
              className="text-[9px] text-[#64748b] mt-0.5"
              style={{ fontFamily: FONT_BODY }}
            >
              {useRewardPoints
                ? 'Points applied to this order'
                : 'Toggle on to apply points'}
            </p>
          </div>

          {/* Custom toggle switch */}
          <button
            type="button"
            role="switch"
            aria-checked={useRewardPoints}
            aria-label="Toggle reward points"
            disabled={
              rewardBalance <
              Math.max(
                Number(rewardSettings.minPointsForRedemption) || 0,
                Number(rewardSettings.pointsPerTk) || 1
              )
            }
            onClick={() => setUseRewardPoints((v) => !v)}
            className={`relative inline-flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3279B7]/40 disabled:cursor-not-allowed disabled:opacity-50 ${
                useRewardPoints ? 'bg-[#F18E83]' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                useRewardPoints ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {rewardBalance <
          Math.max(
            Number(rewardSettings.minPointsForRedemption) || 0,
            Number(rewardSettings.pointsPerTk) || 1
          ) && (
          <p
            className="text-[9px] text-[#64748b] mt-1.5"
            style={{ fontFamily: FONT_BODY }}
          >
            Earn{' '}
            <span className="font-semibold">
              {Math.max(
                Number(rewardSettings.minPointsForRedemption) || 0,
                Number(rewardSettings.pointsPerTk) || 1
              ) - rewardBalance}
            </span>{' '}
            more points to get a discount.
          </p>
        )}
      </>
    )}
  </div>
)}

                {showRewardsLoginModal && (
                  <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setShowRewardsLoginModal(false)}>
                    <div role="dialog" aria-modal="true" aria-labelledby="reward-login-title" className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
                      <button type="button" onClick={() => setShowRewardsLoginModal(false)} aria-label="Close" className="float-right rounded-full p-1 text-gray-500 hover:bg-gray-100"><X className="h-4 w-4" /></button>
                      <h3 id="reward-login-title" className="mb-2 text-lg font-bold text-[#2D3A5C]">Use your reward points</h3>
                      <p className="mb-5 text-sm text-[#64748b]">Log in to use reward points for a discount.{rewardSettings?.registrationPointsEnabled && Number(rewardSettings.registrationPoints) > 0 ? ` Not registered? Register now to earn ${Number(rewardSettings.registrationPoints).toLocaleString()} welcome points.` : ''}</p>
                      <div className="flex gap-3">
                        <Link href="/login" className="flex-1 rounded-lg bg-[#3279B7] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#2662a0]">Log in</Link>
                        <Link href="/login?tab=register" className="flex-1 rounded-lg border border-[#F18E83] bg-[#F18E83] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#e57f75]">Register</Link>
                      </div>
                    </div>
                  </div>
                )}

                {hasColorRequiredItems && (
                  <div className="mt-2 p-1.5 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <p
                      className="text-[9px] text-orange-600"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Select colors before placing order
                    </p>
                  </div>
                )}

                {hasMissingVariants && (
                  <div className="mt-2 p-1.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                    <p
                      className="text-[9px] text-red-600"
                      style={{ fontFamily: FONT_BODY }}
                    >
                      Select variants before placing order
                    </p>
                  </div>
                )}

                {/* Trust Badges */}
                <div className="mt-2.5 space-y-1 text-[9px]">
                  <div
                    className="flex items-center gap-1.5 text-[#64748b]"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    <FaShieldAlt className="w-3 h-3 text-[#2f686e]" />
                    <span>Safe & Secure Shopping</span>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-[#64748b]"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    <FaClock className="w-3 h-3 text-[#2f686e]" />
                    <span>Check on Delivery</span>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-[#64748b]"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    <Zap className="w-3 h-3 text-[#2f686e]" />
                    <span>Fast shipping</span>
                  </div>
                </div>

                {/* Payment & Place Order */}
                <div className="mt-3">
                  <PaymentSelector
                    onSubmit={handleSubmit}
                    isSubmitting={submitting}
                    disabledReason={
                      hasMissingVariants
                        ? 'variant'
                        : hasColorRequiredItems
                          ? 'color'
                          : isAdminOrModerator
                            ? 'admin'
                            : null
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COUPON MODAL */}
      <CouponModal
        isOpen={showCouponModal}
        onClose={() => setShowCouponModal(false)}
        coupons={availableCoupons}
        loading={loadingCoupons}
        onApply={handleApplyCoupon}
        appliedCoupon={appliedCoupon}
        subtotal={calculateSubtotal()}
        isLoggedIn={isLoggedIn}
        onRequireLogin={() => router.push('/login')}
      />

      {/* ORDER SUCCESS MODAL */}
      <OrderSuccessModal
        isOpen={showOrderSuccessModal}
        onClose={() => {
          setShowOrderSuccessModal(false);
        }}
        orderId={lastOrderId}
        isLoggedIn={isLoggedIn}
        customerEmail={formData.email}
      />

      <Footer />
    </>
  );
}
