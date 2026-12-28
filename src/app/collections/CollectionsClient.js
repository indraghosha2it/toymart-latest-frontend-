'use client';

import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search,
  X,
  Loader2,
  Package,
  Sparkles,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CartSidebar from '../components/CartSidebar';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import BuyNowChoiceModal from '../components/BuyNowChoiceModal'; // adjust path if needed

/* =========================================================
   TOYMART DESIGN TOKENS
========================================================= */
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const PEACH_GLOW = '#FFEEE1';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const BORDER = '#e5e7eb';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const ITEMS_PER_PAGE = 30;

/* Floating toy decorations */
const FLOATING_TOYS = [
  { icon: '🎈', left: '4%',  top: '14%', delay: 0,   duration: 9  },
  { icon: '🧸', left: '94%', top: '22%', delay: 1.2, duration: 11 },
  { icon: '⭐', left: '8%',  top: '72%', delay: 0.6, duration: 10 },
  { icon: '🎨', left: '92%', top: '68%', delay: 2,   duration: 12 },
  { icon: '🚀', left: '12%', top: '44%', delay: 1.5, duration: 8  },
  { icon: '🎁', left: '88%', top: '42%', delay: 0.9, duration: 10 },
];

/* =========================================================
   HELPERS
========================================================= */
const getDiscountPercent = (product) => {
  const regular = Number(product?.regularPrice) || 0;
  const discounted =
    Number(product?.discountPrice) || Number(product?.price) || 0;
  if (regular <= 0 || discounted <= 0 || discounted >= regular) return 0;
  return Math.round(((regular - discounted) / regular) * 100);
};

const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

const truncateText = (text, limit = 60) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '…';
};

/* Map API product → card-friendly shape (same as DiscountedProductCard) */
const mapProduct = (p) => {
  const images = Array.isArray(p.images)
    ? p.images
        .map((img) => (typeof img === 'string' ? img : img?.url || null))
        .filter(Boolean)
    : [];
  if (!images.length && p.image) {
    images.push(
      typeof p.image === 'string' ? p.image : p.image?.url || ''
    );
  }
  if (!images.length) images.push('/placeholder-product.jpg');

  const hasVariants = Boolean(p.hasVariants);

  const totalVariantStock = hasVariants
    ? (p.variantTypes || []).reduce(
        (sum, vt) =>
          sum +
          (vt.variants || []).reduce((vSum, v) => {
            if (v.subVariants && v.subVariants.length > 0) {
              return (
                vSum +
                v.subVariants.reduce(
                  (svSum, sv) => svSum + (Number(sv.stockQuantity) || 0),
                  0
                )
              );
            }
            return vSum + (Number(v.stockQuantity) || 0);
          }, 0),
        0
      )
    : 0;

  return {
    id: p._id || p.id,
    name: p.productName || p.name || 'Product',
    slug: p.slug,
    images,
    price:
      Number(p.discountPrice) > 0 &&
      Number(p.discountPrice) < Number(p.regularPrice)
        ? Number(p.discountPrice)
        : Number(p.regularPrice) || 0,
    oldPrice: Number(p.regularPrice) || 0,
    rating: Number(p.rating) || 0,
    discount: getDiscountPercent(p),
    stockQuantity: hasVariants
      ? totalVariantStock
      : Number(p.stockQuantity) || 0,
    hasVariants,
    isActive: p.isActive !== false,
    raw: p,
  };
};

/* =========================================================
   PRODUCT CARD — exact functionality from DiscountedProductCard
   (Buy Now + cart choice modal, wishlist, cart status, hover image)
========================================================= */
function ProductCard({ product, isInCart, onCartStatusChange, onViewInCart }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [imageErrors, setImageErrors] = useState({});

  const productId = product.id;
  const productSlug = product.slug || productId;
  const isOutOfStock = product.stockQuantity <= 0;

  const hasMultipleImages = product.images.length > 1;
  const primaryImage =
    imageErrors[activeImageIndex]
      ? '/placeholder-product.jpg'
      : product.images[activeImageIndex] || '/placeholder-product.jpg';
  const hoverImage =
    imageErrors[1] ? primaryImage : product.images[1] || primaryImage;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId) return;
      try {
        const token = localStorage.getItem('token');
        const sessionId = localStorage.getItem('wishlistSessionId');
        if (!token && !sessionId) return;
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        else headers['x-session-id'] = sessionId;
        const res = await fetch(`${API_BASE}/api/wishlist/check/${productId}`, {
          headers,
        });
        const data = await res.json();
        if (data.success) setIsLiked(data.data.inWishlist);
      } catch (err) {
        console.error('Wishlist check error:', err);
      }
    };
    fetchWishlistState();
  }, [productId]);

  const handleToggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (likedLoading) return;
    setLikedLoading(true);
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('wishlistSessionId');
      if (!token && !sessionId) {
        sessionId = `wish_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('wishlistSessionId', sessionId);
      }
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;
      const res = await fetch(`${API_BASE}/api/wishlist`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('wishlistSessionId', data.sessionId);
        setIsLiked(data.isInWishlist);
        toast.success(
          data.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist'
        );
        window.dispatchEvent(new Event('wishlist-update'));
      } else {
        toast.error(data.error || 'Failed to update wishlist');
      }
    } catch (err) {
      console.error('Wishlist toggle error:', err);
      toast.error('Network error. Please try again.');
    } finally {
      setLikedLoading(false);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCart) {
      onViewInCart?.();
      return;
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    setCartLoading(true);
    const toastId = toast.loading('Adding to cart...');
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const res = await fetch(`${API_BASE}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        toast.success('Added to cart!', { id: toastId });
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (err) {
      console.error('Add to cart error:', err);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const completeBuyNow = async (mode) => {
    if (cartLoading) return;
    setCartLoading(true);
    const toastId = toast.loading('Preparing checkout...');

    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const res = await fetch(`${API_BASE}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await res.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);

        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));

        sessionStorage.setItem(
          'buyNow',
          JSON.stringify({
            productId,
            productName: product.name,
            productSlug,
            ts: Date.now(),
          })
        );

        toast.success('Redirecting to checkout...', { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(
          productId
        )}&buyNowMode=${mode}`;
      } else {
        toast.error(data.error || 'Failed to buy now', { id: toastId });
      }
    } catch (err) {
      console.error('Buy now error:', err);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    if (cartLoading) return;

    setCartLoading(true);
    const toastId = toast.loading('Checking your cart...');

    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;

      const res = await fetch(`${API_BASE}/api/cart`, { headers });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.error || 'Failed to check your cart', { id: toastId });
        return;
      }

      if (data.sessionId && !token)
        localStorage.setItem('cartSessionId', data.sessionId);

      toast.dismiss(toastId);

      if (data.data?.items?.length > 0) {
        setShowBuyNowChoice(true);
        return;
      }

      await completeBuyNow('only');
    } catch (err) {
      console.error('Buy now cart check error:', err);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = product.hasVariants
      ? `/product/${productSlug}#variants`
      : `/product/${productSlug}`;
  };

  const handlePrevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveImageIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );
  };
  const handleNextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const actionVisibility = isMobile
    ? 'opacity-100'
    : 'opacity-0 group-hover:opacity-100';

  const renderStars = () =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={10}
        className="fill-[#efbd43] text-[#efbd43]"
      />
    ));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3">
        {product.discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
            -{product.discount}%
          </span>
        )}

        <div
          className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
        >
          <button
            type="button"
            onClick={handleToggleLike}
            disabled={likedLoading}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
          >
            {likedLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Heart
                size={13}
                className={isLiked ? 'fill-[#e84b5d] text-[#e84b5d]' : ''}
              />
            )}
          </button>

          <button
            type="button"
            onClick={handleViewDetails}
            aria-label="Quick view"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#3279B7]"
          >
            <Eye size={13} />
          </button>
        </div>

        {isOutOfStock && (
          <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
            <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
              Out of Stock
            </span>
          </div>
        )}

        <Link href={`/product/${productSlug}`}>
          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#f9f6ef] sm:h-40">
            <img
              src={primaryImage}
              alt={product.name}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                isHovered &&
                product.images.length > 1 &&
                activeImageIndex === 0
                  ? 'opacity-0'
                  : 'opacity-100 group-hover:scale-105'
              }`}
              onError={() =>
                setImageErrors((prev) => ({ ...prev, [activeImageIndex]: true }))
              }
            />
            {product.images.length > 1 && activeImageIndex === 0 && (
              <img
                src={hoverImage}
                alt={`${product.name} alternate`}
                className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                  isHovered ? 'opacity-100 scale-105' : 'opacity-0'
                }`}
                onError={() =>
                  setImageErrors((prev) => ({ ...prev, 1: true }))
                }
              />
            )}

            {hasMultipleImages && (
              <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next image"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>
        </Link>

        <div className="px-1 pt-3 text-center">
          <Link href={`/product/${productSlug}`}>
            <h3
              className="truncate text-xs font-bold text-[#354538] sm:text-sm"
              style={{ fontFamily: FONT_HEADING }}
              title={product.name}
            >
              {truncateText(product.name, 60)}
            </h3>
          </Link>

          <div className="mt-1 flex items-center justify-center gap-1">
            <div className="flex text-[#efbd43]">{renderStars()}</div>
            <span className="text-[9px] text-gray-400">
              ({product.rating})
            </span>
          </div>

          <div className="mt-2 flex items-center justify-center gap-2">
            <span
              className="text-sm font-extrabold text-[#354538]"
              style={{ fontFamily: FONT_BODY }}
            >
              ৳{formatPrice(product.price)}
            </span>
            {product.discount > 0 && (
              <span className="text-[10px] text-gray-400 line-through">
                ৳{formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            {product.hasVariants ? (
              <button
                type="button"
                onClick={handleViewDetails}
                disabled={isOutOfStock}
                aria-label="Select variant"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
              >
                <CheckCircle size={13} className="shrink-0" />
                Select Variant
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={isOutOfStock || cartLoading}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
                >
                  {cartLoading ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Zap size={13} className="shrink-0" />
                  )}
                  Buy Now
                </button>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock || cartLoading}
                  aria-label={isInCart ? 'View in cart' : 'Add to cart'}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isInCart
                      ? 'bg-[#2B7D4A] text-white'
                      : 'border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]'
                  }`}
                >
                  {cartLoading ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <ShoppingCart size={13} />
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        <BuyNowChoiceModal
          isOpen={showBuyNowChoice}
          product={{ productName: product.name }}
          onClose={() => setShowBuyNowChoice(false)}
          onBuyOnlyThis={() => {
            setShowBuyNowChoice(false);
            completeBuyNow('only');
          }}
          onBuyAllWithCart={() => {
            setShowBuyNowChoice(false);
            completeBuyNow('all');
          }}
        />
      </div>
    </motion.div>
  );
}

/* =========================================================
   MAIN COLLECTIONS PAGE
========================================================= */
export default function CollectionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [tags, setTags] = useState([]);
  const [tagsLoading, setTagsLoading] = useState(true);
  const [activeTagSlug, setActiveTagSlug] = useState(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [productsInCart, setProductsInCart] = useState({});
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const searchTimerRef = useRef(null);

  // Read ?tag=<slug>
  useEffect(() => {
    const tagSlug = searchParams.get('tag');
    setActiveTagSlug(tagSlug || null);
    setCurrentPage(1);
  }, [searchParams]);

  // Fetch tags
  useEffect(() => {
    const fetchTags = async () => {
      setTagsLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/tags?isActive=true`, {
          cache: 'no-store',
        });
        const data = await res.json();
        if (data.success) {
          const sorted = [...(data.data || [])].sort(
            (a, b) => (a.order ?? 0) - (b.order ?? 0)
          );
          setTags(sorted);
        }
      } catch (err) {
        console.error('Failed to fetch tags:', err);
      } finally {
        setTagsLoading(false);
      }
    };
    fetchTags();
  }, []);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', ITEMS_PER_PAGE);
      params.append('sort', 'newest');
      params.append('isActive', 'true');
      if (activeTagSlug) params.append('tags', activeTagSlug);
      if (search.trim()) params.append('search', search.trim());

      const res = await fetch(`${API_BASE}/api/products?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (data.success) {
        const mapped = (data.data || []).map(mapProduct);
        setProducts(mapped);
        setTotalPages(data.pagination?.pages || 1);
        setTotalProducts(data.pagination?.total || 0);
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  }, [activeTagSlug, search, currentPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Cart status
  const checkCartStatus = useCallback(async (productList) => {
    if (!productList?.length) return;
    const ids = productList.map((p) => p.id).filter(Boolean);
    if (!ids.length) return;

    const token = localStorage.getItem('token');
    let sessionId = localStorage.getItem('cartSessionId');
    const headers = {};
    if (!token && !sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem('cartSessionId', sessionId);
    }
    if (token) headers.Authorization = `Bearer ${token}`;
    else if (sessionId) headers['x-session-id'] = sessionId;

    try {
      const res = await fetch(`${API_BASE}/api/cart/check-status`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds: ids }),
      });
      const data = await res.json();
      if (data.success) setProductsInCart(data.data);
    } catch (err) {
      console.error('Cart status check error:', err);
    }
  }, []);

  useEffect(() => {
    if (products.length) checkCartStatus(products);
  }, [products, checkCartStatus]);

  useEffect(() => {
    const handle = () => {
      if (products.length) checkCartStatus(products);
    };
    window.addEventListener('cart-update', handle);
    window.addEventListener('auth-change', handle);
    return () => {
      window.removeEventListener('cart-update', handle);
      window.removeEventListener('auth-change', handle);
    };
  }, [products, checkCartStatus]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  const handleTagClick = (slug) => {
    const params = new URLSearchParams(window.location.search);
    if (slug) params.set('tag', slug);
    else params.delete('tag');
    router.push(
      `/collections${params.toString() ? `?${params.toString()}` : ''}`,
      { scroll: false }
    );
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      setSearch(value);
      setCurrentPage(1);
    }, 500);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearch('');
    setCurrentPage(1);
  };

  const activeTag = tags.find((t) => t.slug === activeTagSlug);

  return (
    <>
      <Navbar />

      {/* PAGE WRAPPER — ToyMart gradient */}
      <main
        className="min-h-screen -mt-36 relative overflow-clip"
        style={{
          fontFamily: FONT_BODY,
          background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 18%, ${MINT_GLOW} 42%, ${SUNNY_GLOW} 68%, ${PEACH_GLOW} 88%, #EAF6FC 100%)`,
        }}
      >
        {/* Floating toy decorations */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {FLOATING_TOYS.map((t, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl opacity-20 sm:text-3xl"
              style={{ left: t.left, top: t.top }}
              animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
              transition={{
                duration: t.duration,
                delay: t.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {t.icon}
            </motion.span>
          ))}
        </div>

        {/* HERO */}
        <section className="relative pt-28 pb-6 sm:pt-32 sm:pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="h-px w-6"
                  style={{ backgroundColor: BRAND }}
                />
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: BRAND, fontFamily: FONT_BODY }}
                >
                  Our Collection
                </span>
                <span
                  className="h-px w-6"
                  style={{ backgroundColor: BRAND }}
                />
              </div>

              <h1
                className="text-[28px] sm:text-[34px] md:text-[42px] leading-[1.05] tracking-[-0.02em] font-bold"
                style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
              >
                Shop By{' '}
                <span style={{ color: BRAND }}>Collections</span>
              </h1>

              <p
                className="mt-2 text-[13px] sm:text-sm max-w-md leading-relaxed"
                style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
              >
                {activeTag
                  ? `Browse products from the "${activeTag.name}" collection`
                  : 'Discover our handpicked collections made just for you'}
              </p>

              <div className="w-full max-w-md mt-5">
                <div
                  className="relative flex items-center bg-white border rounded-full shadow-sm overflow-hidden transition-all focus-within:ring-2"
                  style={{ borderColor: BORDER }}
                >
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                    style={{ color: TEXT_MUTED }}
                  />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchInput}
                    onChange={handleSearchChange}
                    className="w-full pl-11 pr-10 py-2.5 text-sm border-0 focus:outline-none bg-transparent"
                    style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}
                  />
                  {searchInput && (
                    <button
                      onClick={handleClearSearch}
                      className="absolute right-3 p-1 transition-colors"
                      style={{ color: TEXT_MUTED }}
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="relative pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
            {/* TAG FILTER */}
            <div className="mb-5">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
                  style={{ color: BRAND, fontFamily: FONT_BODY }}
                >
                  Filter by collection
                </span>
                <span
                  className="h-px flex-1"
                  style={{ backgroundColor: `${BRAND}33` }}
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                  onClick={() => handleTagClick(null)}
                  className={`group relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                    !activeTagSlug
                      ? 'text-white border-transparent shadow-md'
                      : 'bg-white text-[#354538] border-[#eee8dc] hover:border-[#2F686E] hover:text-[#2F686E]'
                  }`}
                  style={{
                    fontFamily: FONT_BODY,
                    backgroundColor: !activeTagSlug ? BRAND : undefined,
                    boxShadow: !activeTagSlug
                      ? `0 6px 18px -6px ${BRAND}88`
                      : undefined,
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  All Collections
                  {!activeTagSlug && totalProducts > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold">
                      {totalProducts}
                    </span>
                  )}
                </button>

                {tagsLoading
                  ? [...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-9 w-28 rounded-full bg-white/60 animate-pulse shrink-0"
                      />
                    ))
                  : tags.map((tag) => {
                      const isActive = activeTagSlug === tag.slug;
                      return (
                        <button
                          key={tag._id}
                          onClick={() => handleTagClick(tag.slug)}
                          className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border overflow-hidden ${
                            isActive
                              ? 'text-white border-transparent shadow-md'
                              : 'bg-white text-[#354538] border-[#eee8dc] hover:border-[#2F686E] hover:text-[#2F686E]'
                          }`}
                          style={{
                            fontFamily: FONT_BODY,
                            backgroundColor: isActive ? BRAND : undefined,
                            boxShadow: isActive
                              ? `0 6px 18px -6px ${BRAND}88`
                              : undefined,
                          }}
                        >
                          {tag.image && (
                            <span
                              className={`w-5 h-5 rounded-full overflow-hidden shrink-0 ${
                                isActive
                                  ? 'ring-2 ring-white/60'
                                  : 'ring-1 ring-[#eee8dc]'
                              }`}
                            >
                              <img
                                src={tag.image}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </span>
                          )}
                          {tag.name}
                          {isActive && (
                            <X
                              className="w-3 h-3 ml-0.5 opacity-80 group-hover:opacity-100"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTagClick(null);
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
              </div>
            </div>

            {/* ACTIVE TAG BANNER */}
            <AnimatePresence>
              {activeTag && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mb-5"
                >
                  <div
                    className="relative overflow-hidden rounded-2xl text-white px-5 py-4 sm:px-6 sm:py-5"
                    style={{
                      background: `linear-gradient(120deg, ${BRAND} 0%, #25565c 50%, ${BRAND} 100%)`,
                    }}
                  >
                    <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/15 blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/10 blur-3xl pointer-events-none" />

                    <div className="relative flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        {activeTag.image && (
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-white/70 shrink-0">
                            <img
                              src={activeTag.image}
                              alt={activeTag.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p
                            className="text-[10px] uppercase tracking-[0.25em] text-white/70 font-medium"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Collection
                          </p>
                          <h2
                            className="text-lg sm:text-2xl font-bold tracking-tight truncate"
                            style={{ fontFamily: FONT_HEADING }}
                          >
                            {activeTag.name}
                          </h2>
                          <p
                            className="text-[11px] sm:text-xs text-white/70 mt-0.5"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            {totalProducts} product
                            {totalProducts !== 1 ? 's' : ''} in this collection
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleTagClick(null)}
                        className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-medium transition-all"
                        style={{ fontFamily: FONT_BODY }}
                      >
                        <X className="w-3.5 h-3.5" />
                        Clear
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Section label */}
            {!loading && products.length > 0 && (
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
                  style={{ color: BRAND, fontFamily: FONT_BODY }}
                >
                  {activeTag ? activeTag.name : 'All Products'}
                </span>
                <span
                  className="h-px flex-1"
                  style={{ backgroundColor: `${BRAND}33` }}
                />
              </div>
            )}

            {/* PRODUCTS */}
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-[#eee8dc] p-2 sm:p-3 animate-pulse"
                  >
                    <div className="h-32 sm:h-40 rounded-sm bg-[#f9f6ef]" />
                    <div className="px-1 pt-3 space-y-2">
                      <div className="h-3 bg-gray-100 rounded w-3/4 mx-auto" />
                      <div className="h-3 bg-gray-100 rounded w-1/2 mx-auto" />
                      <div className="h-8 bg-gray-100 rounded-full w-full mt-3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border bg-white/85 backdrop-blur-sm px-6 py-16 sm:py-20 text-center"
                style={{ borderColor: BORDER }}
              >
                <div
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border shadow-sm"
                  style={{
                    backgroundColor: BRAND_LIGHT,
                    borderColor: `${BRAND}33`,
                  }}
                >
                  <Package
                    className="h-7 w-7"
                    style={{ color: BRAND }}
                    strokeWidth={1.8}
                  />
                </div>

                <h2
                  className="text-[22px] sm:text-[28px] leading-tight tracking-[-0.02em] font-bold mb-2"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                >
                  No products{' '}
                  <span style={{ color: BRAND }}>found</span>
                </h2>

                <p
                  className="text-[13px] sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed"
                  style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                >
                  {activeTag
                    ? `We couldn't find any products in "${activeTag.name}". Try another collection or view all products.`
                    : 'Try adjusting your search or browse our collections.'}
                </p>

                {activeTagSlug && (
                  <button
                    onClick={() => handleTagClick(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 shadow-md"
                    style={{
                      backgroundColor: BRAND,
                      fontFamily: FONT_BODY,
                      boxShadow: `0 8px 22px -6px ${BRAND}88`,
                    }}
                  >
                    <Sparkles className="w-4 h-4" strokeWidth={2} />
                    Show All Products
                  </button>
                )}
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                  {products.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      isInCart={productsInCart[p.id] || false}
                      onCartStatusChange={onCartStatusChange}
                      onViewInCart={() => setIsCartOpen(true)}
                    />
                  ))}
                </div>

                {/* PAGINATION */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-1.5 mt-10">
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.max(p - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded-full disabled:opacity-40 text-xs font-medium transition-colors hover:border-[#2F686E] hover:text-[#2F686E]"
                      style={{
                        fontFamily: FONT_BODY,
                        borderColor: BORDER,
                        color: TEXT_PRIMARY,
                      }}
                    >
                      <ChevronLeft className="w-3 h-3" />
                      Prev
                    </button>
                    {[...Array(totalPages)].map((_, i) => {
                      const n = i + 1;
                      if (
                        n === 1 ||
                        n === totalPages ||
                        (n >= currentPage - 1 && n <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={n}
                            onClick={() => setCurrentPage(n)}
                            className={`min-w-[30px] h-8 text-xs font-semibold rounded-full transition-all ${
                              currentPage === n
                                ? 'text-white shadow-md'
                                : 'bg-white border text-[#354538] hover:border-[#2F686E] hover:text-[#2F686E]'
                            }`}
                            style={{
                              fontFamily: FONT_BODY,
                              backgroundColor:
                                currentPage === n ? BRAND : undefined,
                              borderColor:
                                currentPage === n ? 'transparent' : BORDER,
                              boxShadow:
                                currentPage === n
                                  ? `0 6px 18px -6px ${BRAND}88`
                                  : undefined,
                            }}
                          >
                            {n}
                          </button>
                        );
                      } else if (
                        n === currentPage - 2 ||
                        n === currentPage + 2
                      ) {
                        return (
                          <span
                            key={n}
                            className="text-xs"
                            style={{ color: TEXT_MUTED }}
                          >
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(p + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded-full disabled:opacity-40 text-xs font-medium transition-colors hover:border-[#2F686E] hover:text-[#2F686E]"
                      style={{
                        fontFamily: FONT_BODY,
                        borderColor: BORDER,
                        color: TEXT_PRIMARY,
                      }}
                    >
                      Next
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Trust badges */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="mt-12 pt-6 border-t"
                  style={{ borderColor: `${BRAND}22` }}
                >
                  <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full"
                        style={{ backgroundColor: BRAND_LIGHT }}
                      >
                        <Truck
                          className="h-4 w-4"
                          style={{ color: BRAND }}
                          strokeWidth={1.8}
                        />
                      </div>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                      >
                        Free Delivery
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full"
                        style={{ backgroundColor: MINT_GLOW }}
                      >
                        <ShieldCheck
                          className="h-4 w-4"
                          style={{ color: BRAND }}
                          strokeWidth={1.8}
                        />
                      </div>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                      >
                        Secure Checkout
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full"
                        style={{ backgroundColor: SUNNY_GLOW }}
                      >
                        <RotateCcw
                          className="h-4 w-4"
                          style={{ color: BRAND }}
                          strokeWidth={1.8}
                        />
                      </div>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                      >
                        7-Day Returns
                      </span>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </section>
      </main>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      <Footer />
      <WhatsAppButton />

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}