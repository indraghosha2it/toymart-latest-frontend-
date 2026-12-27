'use client';

import { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Loader2,
  ChevronRight,
  TrendingUp,
  ArrowRight,
  Eye,
  ChevronUp,
  ChevronLeft,
  AlertTriangle,
  X,
  Heart,
  Star,
  ShoppingCart,
  Zap,
  CheckCircle,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { toast } from 'sonner';
import CartSidebar from '../components/CartSidebar';

/* =========================================================
   TOYMART DESIGN TOKENS
========================================================= */
const BRAND = '#3279B7';
const BRAND_DARK = '#245B8A';
const BRAND_SOFT = '#FFFAF2';
const BRAND_ACCENT = '#F4C64E';
const TEXT_MAIN = '#2B2B2B';
const TEXT_MUTED = '#6b7280';
const BORDER = '#efe6d8';
const IMG_BG = '#f9f6ef';

const FONT_HEADING = "'Baloo 2', 'Fredoka', 'Poppins', sans-serif";
const FONT_BODY = "'Nunito', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

/* =========================================================
   HELPERS
========================================================= */
const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

const truncateText = (text, limit = 60) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '…';
};

const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};

/* =========================================================
   LOADING BAR
========================================================= */
const LoadingBar = ({ isVisible }) => (
  <div
    className={`fixed top-0 left-0 w-full h-0.5 z-50 transition-opacity duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}
    style={{ backgroundColor: `${BRAND}33` }}
  >
    <div
      className="h-full animate-loading-bar"
      style={{
        background: `linear-gradient(to right, ${BRAND}, ${BRAND_DARK})`,
      }}
    />
  </div>
);

/* =========================================================
   PRODUCT CARD — mirrors FeaturedProductCard design
========================================================= */
const ProductGridCard = ({
  product,
  router,
  isInCart: propIsInCart,
  onViewInCart,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cartStatusLoading, setCartStatusLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [imageErrors, setImageErrors] = useState({});
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);

  const productId = product?._id || product?.id || 'unknown';
  const productName = product?.productName || product?.name || 'Product';
  const productSlug = product?.slug || productId;
  const regularPrice = Number(product?.regularPrice || product?.price || 0);
  const discountPrice = Number(product?.discountPrice || 0);
  const stockQuantity = Number(product?.stockQuantity || 0);

  let productImages = [];
  if (Array.isArray(product?.images)) {
    productImages = product.images
      .map((img) => (typeof img === 'string' ? img : img?.url || null))
      .filter(Boolean);
  }
  if (!productImages.length && product?.image) {
    productImages = [
      typeof product.image === 'string' ? product.image : product.image?.url || '',
    ].filter(Boolean);
  }
  if (!productImages.length) productImages = ['/placeholder-product.jpg'];

  const hasMultipleImages = productImages.length > 1;
  const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;
  const isLowStock =
    product?.stockAlertQuantity > 0 && stockQuantity <= product.stockAlertQuantity;
  const isOutOfStock = stockQuantity <= 0;
  const rating = product?.rating ? Number(product.rating) : 4.7;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const hasVariants = Boolean(product?.hasVariants);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

  useEffect(() => {
    if (!isHovered) {
      setHasUserNavigated(false);
      setActiveIndex(0);
    }
  }, [isHovered]);

  // Wishlist (localStorage — unchanged behavior)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const liked = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setIsLiked(liked.includes(productId));
    } catch (_) {}
  }, [productId]);

  const handleToggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedLoading(true);
    try {
      const liked = JSON.parse(localStorage.getItem('wishlist') || '[]');
      let updated;
      if (liked.includes(productId)) {
        updated = liked.filter((id) => id !== productId);
        setIsLiked(false);
        toast.success('Removed from wishlist');
      } else {
        updated = [...liked, productId];
        setIsLiked(true);
        toast.success('Added to wishlist');
      }
      localStorage.setItem('wishlist', JSON.stringify(updated));
      window.dispatchEvent(new Event('wishlist-update'));
    } catch (error) {
      toast.error('Failed to update wishlist');
    } finally {
      setLikedLoading(false);
    }
  };

  const changeImage = (e, direction) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!hasMultipleImages) return;
    setActiveIndex((prev) =>
      direction === 'next'
        ? (prev + 1) % productImages.length
        : (prev - 1 + productImages.length) % productImages.length
    );
    setHasUserNavigated(true);
  };

  const goToImage = (e, index) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setActiveIndex(index);
    setHasUserNavigated(true);
  };

  const getCurrentImage = () => {
    const imageIndex =
      isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
        ? 1
        : activeIndex;
    if (imageErrors[imageIndex]) return '/placeholder-product.jpg';
    return productImages[imageIndex] || productImages[0];
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCart) {
      if (onViewInCart) onViewInCart();
      return;
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    setCartStatusLoading(true);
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
      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        toast.success('Added to cart!', { id: toastId });
        setIsInCart(true);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartStatusLoading(false);
    }
  };

  const navigateToProduct = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    router.push(`/product/${productSlug}`);
  };

  const renderStars = () =>
    Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-3 w-3 ${
          index < fullStars
            ? 'fill-amber-400 text-amber-400'
            : index === fullStars && hasHalfStar
            ? 'fill-amber-400/50 text-amber-400'
            : 'fill-gray-100 text-gray-200'
        }`}
      />
    ));

  // Small devices: always show Love + View icons. Desktop: hover-reveal.
  const actionVisibility = isMobile
    ? 'translate-y-0 opacity-100'
    : 'translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100';

  return (
    <div
      className="group h-full w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHasUserNavigated(false);
        setActiveIndex(0);
      }}
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] shadow-[0_2px_8px_rgba(120,90,40,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#e3d5bf] hover:shadow-[0_18px_40px_-12px_rgba(50,121,183,0.18),0_8px_20px_-8px_rgba(120,90,40,0.12)]">
        {/* Top accent line */}
        <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3279B7] via-[#5aa0dc] to-[#3279B7] transition-transform duration-500 ease-out group-hover:scale-x-100" />

        {/* IMAGE */}
        <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]">
          <Link href={`/product/${productSlug}`} className="absolute inset-0">
            <Image
              src={getCurrentImage()}
              alt={productName}
              fill
              sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
              className="object-contain p-4 drop-shadow-[0_6px_14px_rgba(0,0,0,0.06)] transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:p-5"
              onError={() => {
                const index =
                  isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
                    ? 1
                    : activeIndex;
                setImageErrors((prev) => ({ ...prev, [index]: true }));
              }}
              quality={90}
            />
          </Link>

          <span className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/[0.035] via-transparent to-transparent" />

          {/* Discount badge */}
          {discountPercent > 0 && (
            <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-[0_4px_10px_rgba(232,75,93,0.35)]">
              -{discountPercent}%
            </span>
          )}

          {/* Out of stock */}
          {isOutOfStock && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
              <span className="rounded-full border border-white/40 bg-[#252525] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg">
                Out of Stock
              </span>
            </div>
          )}

          {/* Low stock */}
          {!isOutOfStock && isLowStock && (
            <span className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-1 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
              <AlertTriangle className="h-3 w-3" /> Only {stockQuantity} left
            </span>
          )}

          {/* Floating action icons */}
          <div
            className={`absolute right-2.5 top-2.5 z-30 flex flex-col gap-2 transition-all duration-300 ${actionVisibility}`}
          >
            <button
              type="button"
              onClick={handleToggleLike}
              disabled={likedLoading}
              aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#e84b5d]/30 hover:text-[#e84b5d] hover:shadow-[0_6px_16px_rgba(232,75,93,0.2)] disabled:opacity-60"
            >
              {likedLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Heart
                  className={`h-4 w-4 transition-transform ${
                    isLiked ? 'fill-[#e84b5d] text-[#e84b5d] scale-110' : ''
                  }`}
                />
              )}
            </button>

            <button
              type="button"
              onClick={navigateToProduct}
              aria-label="Quick view"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3279B7]/30 hover:text-[#3279B7] hover:shadow-[0_6px_16px_rgba(50,121,183,0.2)]"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {/* Image navigation arrows (hover on desktop, dots on mobile) */}
          {hasMultipleImages && (
            <div className="absolute inset-x-0 bottom-2 z-20 hidden items-center justify-center gap-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex">
              <button
                type="button"
                onClick={(e) => changeImage(e, 'prev')}
                aria-label="Previous image"
                className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={(e) => changeImage(e, 'next')}
                aria-label="Next image"
                className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
              </button>
            </div>
          )}

          {hasMultipleImages && isMobile && (
            <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
              {productImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => goToImage(e, index)}
                  aria-label={`Go to image ${index + 1}`}
                  className={`rounded-full transition-all duration-200 ${
                    activeIndex === index
                      ? 'h-1.5 w-1.5 bg-white'
                      : 'h-1 w-1 bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="relative flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-3.5">
          <Link href={`/product/${productSlug}`} className="min-h-[36px]">
            <h3
              className="line-clamp-2 text-[12px] font-medium leading-[1.45] text-[#2b2b2b] transition-colors duration-300 group-hover:text-[#3279B7] sm:text-[13px]"
              style={{ fontFamily: FONT_BODY }}
              title={productName}
            >
              {productName}
            </h3>
          </Link>

          <div className="mt-1.5 flex items-center gap-1">
            <div className="flex items-center gap-0.5">{renderStars()}</div>
            <span className="text-[10px] font-medium text-gray-600">
              {rating.toFixed(1)}
            </span>
          </div>

          <div className="mt-2 flex w-full min-w-0 items-center justify-between gap-1 border-t border-[#efe6d8]/70 pt-2.5 sm:gap-2">
            <div className="min-w-0 flex-1 overflow-hidden">
              <p className="whitespace-nowrap text-[11px] font-bold tracking-tight text-[#1f1f1f] sm:text-[14px] sm:whitespace-normal sm:text-[15px]">
                <span className="text-[9px] font-semibold text-[#8a7a63] sm:text-[10px]">Tk.</span>{' '}
                {formatPrice(currentPrice)}
              </p>
              {discountPercent > 0 && (
                <p className="whitespace-nowrap text-[9px] text-gray-400 line-through sm:text-[10px]">
                  Tk. {formatPrice(regularPrice)}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              {hasVariants ? (
                <button
                  type="button"
                  onClick={navigateToProduct}
                  disabled={isOutOfStock}
                  aria-label="Select variant"
                  className="group/select relative flex h-7 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap overflow-hidden rounded-full bg-[#3279B7] px-2 text-[9px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:gap-1 sm:px-2.5 sm:text-[11px] lg:h-9 lg:px-3 lg:text-[12px]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/select:opacity-100" />
                  <CheckCircle className="relative h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                  <span className="relative">Select Variant</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={navigateToProduct}
                    disabled={isOutOfStock}
                    aria-label="Buy now"
                    className="group/buy relative flex h-7 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap overflow-hidden rounded-full bg-[#3279B7] px-2 text-[9px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:gap-1 sm:px-2.5 sm:text-[11px] lg:h-9 lg:px-3 lg:text-[12px]"
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/buy:opacity-100" />
                    <Zap className="relative h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                    <span className="relative">Buy Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={isOutOfStock || cartStatusLoading}
                    aria-label={isInCart ? 'View in cart' : 'Add to cart'}
                    className={`group/cart relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:w-8 lg:h-9 lg:w-9 ${
                      isInCart
                        ? 'bg-[#2B7D4A] text-white shadow-[0_4px_12px_rgba(43,125,74,0.35)] hover:shadow-[0_6px_18px_rgba(43,125,74,0.5)]'
                        : 'border border-[#3279B7]/30 bg-white text-[#3279B7] shadow-[0_4px_12px_rgba(50,121,183,0.12)] hover:border-[#3279B7] hover:shadow-[0_6px_18px_rgba(50,121,183,0.25)]'
                    }`}
                  >
                    <span
                      className={`absolute inset-0 opacity-0 transition-opacity duration-300 ${
                        isInCart
                          ? 'bg-gradient-to-br from-white/20 to-transparent'
                          : 'bg-gradient-to-br from-[#3279B7]/5 to-transparent'
                      } group-hover/cart:opacity-100`}
                    />
                    {cartStatusLoading ? (
                      <Loader2 className="relative h-3 w-3 animate-spin sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                    ) : (
                      <ShoppingCart className="relative h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

/* =========================================================
   CATEGORY CARD — ToyMart style
========================================================= */
function CategoryCard({ category, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.4) }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="flex-shrink-0 w-56 sm:w-72 md:w-80 lg:w-96"
    >
      <Link href={`/products?category=${category._id}`}>
        <motion.div
          className="cursor-pointer group/card flex h-32 sm:h-40 md:h-38 overflow-hidden rounded-2xl"
          style={{
            background: isHovered ? BRAND : BRAND_SOFT,
            border: `1px solid ${BORDER}`,
            boxShadow: isHovered
              ? '0 12px 40px rgba(50, 121, 183, 0.25)'
              : '0 2px 8px rgba(120,90,40,0.04)',
            transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
            transition: 'all 0.3s ease',
          }}
        >
          <div className="flex-1 p-3 sm:p-4 md:p-5 flex flex-col justify-between">
            <div>
              <h3
                className="text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300 line-clamp-2"
                style={{
                  color: isHovered ? '#FFFFFF' : TEXT_MAIN,
                  fontFamily: FONT_HEADING,
                }}
              >
                {category.name}
              </h3>
              <p
                className="text-[10px] sm:text-xs mt-0.5 sm:mt-1 line-clamp-3 transition-colors duration-300"
                style={{
                  color: isHovered ? 'rgba(255,255,255,0.85)' : TEXT_MUTED,
                  fontFamily: FONT_BODY,
                }}
              >
                {category.description || 'Premium products for your needs'}
              </p>
            </div>

            <div className="flex items-center gap-2 mt-2 sm:mt-3">
              <span
                className="text-[10px] sm:text-xs font-medium flex items-center gap-1 transition-all duration-300 group-hover:gap-2"
                style={{
                  color: isHovered ? '#FFFFFF' : BRAND,
                  fontFamily: FONT_BODY,
                }}
              >
                Browse
                <ArrowRight
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: isHovered ? '#FFFFFF' : BRAND }}
                />
              </span>
              <div
                className="w-6 sm:w-8 h-0.5 rounded-full transition-all duration-300"
                style={{
                  background: isHovered
                    ? 'linear-gradient(to right, rgba(255,255,255,0.5), rgba(255,255,255,0.1))'
                    : `linear-gradient(to right, ${BRAND}, rgba(50,121,183,0.1))`,
                }}
              />
            </div>
          </div>

          <div className="w-[40%] h-full flex-shrink-0 overflow-hidden relative p-1.5 sm:p-2">
            <div className="w-full h-full overflow-hidden rounded-lg">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'https://images.unsplash.com/photo-1609091839311-d34b4f9d9c3a?w=400&h=400&fit=crop';
                }}
              />
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: isHovered
                  ? 'linear-gradient(to left, rgba(50,121,183,0.15), transparent)'
                  : 'linear-gradient(to left, rgba(0,0,0,0.05), transparent)',
                transition: 'all 0.3s ease',
              }}
            />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

/* =========================================================
   ANIMATED ARROW
========================================================= */
function AnimatedArrow({ show, direction, onClick, Icon }) {
  if (!show) return null;
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-300 p-1 ${
        direction === 'left' ? '-left-5' : '-right-5'
      }`}
      style={{ color: BRAND }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      <Icon className="w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9" strokeWidth={1.5} />
    </motion.button>
  );
}

/* =========================================================
   SEARCH CONTENT
========================================================= */
function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(query);
  const [displayCount, setDisplayCount] = useState(8);
  const [showAll, setShowAll] = useState(false);
  const [categories, setCategories] = useState([]);
  const [productsInCart, setProductsInCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [forceFetch, setForceFetch] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const scrollContainerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    if (query) performSearch(query);
    else setLoading(false);
  }, [query]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    if (!value.trim()) {
      setResults([]);
      setCategories([]);
      router.push('/search');
      return;
    }
    searchTimeoutRef.current = setTimeout(() => {
      router.push(`/search?q=${encodeURIComponent(value)}`);
      performSearch(value);
    }, 500);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (searchInput.trim()) {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
      router.push(`/search?q=${encodeURIComponent(searchInput)}`);
      performSearch(searchInput);
    }
  };

  const performSearch = async (searchQuery) => {
    if (!searchQuery || !searchQuery.trim()) {
      setResults([]);
      setCategories([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/products?search=${encodeURIComponent(
          searchQuery
        )}&limit=50`
      );
      const data = await response.json();
      if (data.success) {
        setResults(data.data);
        await fetchRelatedCategories(searchQuery);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedCategories = async (searchQuery) => {
    try {
      const response = await fetch('http://localhost:5000/api/categories');
      const data = await response.json();
      if (data.success) {
        const matchedCategories = data.data
          .filter(
            (category) =>
              category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              category.description
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase())
          )
          .map((cat) => ({
            _id: cat._id,
            name: cat.name,
            description: cat.description || 'Premium products for your needs',
            image:
              cat.image?.url ||
              `https://images.unsplash.com/photo-1609091839311-d34b4f9d9c3a?w=400&h=400&fit=crop`,
            slug: cat.slug,
            productCount: cat.productCount || 0,
          }));
        setCategories(matchedCategories.slice(0, 8));
        setTimeout(() => checkScroll(), 100);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 20);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.children[0]?.offsetWidth || 200;
      const gap = 16;
      const scrollAmount = (cardWidth + gap) * 2;
      const newScrollLeft =
        direction === 'left'
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
      window.addEventListener('resize', checkScroll);
      return () => {
        container.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, [categories]);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, []);

  const handleShowMore = () => {
    setDisplayCount((prev) => prev + 8);
    setShowAll(true);
  };

  const handleShowLess = () => {
    setDisplayCount(8);
    setShowAll(false);
    const productsSection = document.getElementById('products-section');
    if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const checkAllProductsCartStatus = async () => {
      if (results.length === 0) return;
      const productIds = results.map((p) => p._id);
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      try {
        const response = await fetch('http://localhost:5000/api/cart/check-status', {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ productIds }),
        });
        const data = await response.json();
        if (data.success) setProductsInCart(data.data);
      } catch (error) {
        console.error('Error checking cart status:', error);
      }
    };
    checkAllProductsCartStatus();
  }, [results, forceFetch]);

  useEffect(() => {
    const handleCartUpdate = async () => {
      if (results.length === 0) return;
      const productIds = results.map((p) => p._id);
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      try {
        const response = await fetch('http://localhost:5000/api/cart/check-status', {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ productIds }),
        });
        const data = await response.json();
        if (data.success) setProductsInCart(data.data);
      } catch (error) {
        console.error('Error refreshing cart status:', error);
      }
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [results]);

  const openCartSidebar = () => setIsCartOpen(true);
  const closeCartSidebar = () => setIsCartOpen(false);
  const displayedProducts = results.slice(0, displayCount);

  return (
    <>
      <LoadingBar isVisible={loading} />
      <Navbar />

      {/* ================= HERO ================= */}
      <div
        style={{
          background: `linear-gradient(160deg, #E6F4FA 0%, #D0FAE7 25%, #FFF1BA 60%, #FFEEE1 100%)`,
        }}
      >
        <div className="container mx-auto px-4 max-w-7xl py-8 md:py-10">
          <div className="flex flex-col items-center">
            <h1
              className="text-2xl md:text-4xl font-extrabold tracking-[-1px] text-center"
              style={{ fontFamily: FONT_HEADING, color: TEXT_MAIN }}
            >
              Search <span style={{ color: BRAND }}>Results</span>
            </h1>

            <p
              className="text-center text-sm mt-1.5"
              style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
            >
              {loading
                ? 'Searching...'
                : `Found ${results.length} ${
                    results.length === 1 ? 'result' : 'results'
                  } for`}
            </p>

            {/* Search bar */}
            <div className="w-full max-w-2xl mt-5">
              <form onSubmit={handleSearchSubmit}>
                <div
                  className="relative flex items-center bg-white rounded-full shadow-sm overflow-hidden transition-all"
                  style={{ border: `1px solid ${BORDER}` }}
                >
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search toys, games & more..."
                    value={searchInput}
                    onChange={handleSearchChange}
                    className="w-full pl-11 pr-28 py-2.5 text-sm border-0 focus:outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                    style={{ fontFamily: FONT_BODY }}
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setResults([]);
                        setCategories([]);
                        router.push('/search');
                      }}
                      className="absolute right-14 p-1.5 text-gray-400 hover:text-[#3279B7] rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 text-white text-xs font-semibold rounded-full transition-all hover:shadow-lg"
                    style={{ fontFamily: FONT_BODY, backgroundColor: BRAND }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = BRAND_DARK)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = BRAND)
                    }
                  >
                    Search
                  </button>
                </div>
              </form>

              {query && !loading && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-sm"
                  style={{ border: `1px solid ${BORDER}` }}
                >
                  <span className="text-[10px] text-gray-500" style={{ fontFamily: FONT_BODY }}>
                    Showing results for:
                  </span>
                  <span className="font-semibold text-xs" style={{ fontFamily: FONT_BODY, color: BRAND }}>
                    "{query}"
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= RESULTS ================= */}
      <div className="py-8 md:py-12 bg-[#FFFDF9] -mt-6">
        <div className="container mx-auto px-4 max-w-7xl">
          {!loading && results.length > 0 && (
            <div className="mb-4">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                style={{ backgroundColor: `${BRAND}0D`, border: `1px solid ${BRAND}33` }}
              >
                <TrendingUp className="w-3.5 h-3.5" style={{ color: BRAND }} />
                <span className="text-[10px]" style={{ fontFamily: FONT_BODY, color: BRAND }}>
                  {results.length} {results.length === 1 ? 'result' : 'results'} found
                </span>
              </div>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-16 md:py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 rounded-full" style={{ borderColor: `${BRAND}33` }} />
                <div
                  className="absolute top-0 left-0 w-16 h-16 border-4 rounded-full border-t-transparent animate-spin"
                  style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
                />
              </div>
              <p className="mt-4 text-base animate-pulse" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                Searching through our collection...
              </p>
            </div>
          )}

          {!loading && results.length === 0 && searchInput && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 bg-white rounded-2xl"
              style={{ border: `1px solid ${BORDER}` }}
            >
              <div
                className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                style={{ backgroundColor: `${BRAND}0D` }}
              >
                <Search className="w-10 h-10" style={{ color: BRAND }} />
              </div>
              <h2 className="text-2xl font-extrabold mb-2" style={{ fontFamily: FONT_HEADING, color: TEXT_MAIN }}>
                No results found
              </h2>
              <p className="text-base mb-6 max-w-md mx-auto px-4" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                We couldn't find anything matching "{searchInput}". Try different keywords or browse our categories.
              </p>
              <Link
                href="/products"
                className="inline-block px-6 py-2 text-white font-semibold rounded-full transition-all hover:shadow-lg"
                style={{ fontFamily: FONT_BODY, backgroundColor: BRAND }}
              >
                Browse Products
              </Link>
            </motion.div>
          )}

          {!loading && results.length === 0 && !searchInput && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 bg-white rounded-2xl"
              style={{ border: `1px solid ${BORDER}` }}
            >
              <div
                className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                style={{ backgroundColor: `${BRAND}0D` }}
              >
                <Search className="w-10 h-10" style={{ color: BRAND }} />
              </div>
              <h2 className="text-2xl font-extrabold mb-2" style={{ fontFamily: FONT_HEADING, color: TEXT_MAIN }}>
                Search for Products
              </h2>
              <p className="text-base mb-6 max-w-md mx-auto px-4" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                Type in the search box above to find products and categories.
              </p>
            </motion.div>
          )}

          {!loading && results.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
              id="products-section"
            >
              <div className="mb-8 flex w-full items-center gap-4 sm:mb-10">
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
                <h2
                  className="whitespace-nowrap text-center text-[16px] font-extrabold uppercase tracking-[-0.5px] sm:text-[20px] lg:text-[24px]"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_MAIN }}
                >
                  Products ({results.length})
                </h2>
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
                {displayedProducts.map((product) => (
                  <ProductGridCard
                    key={product._id}
                    product={product}
                    router={router}
                    isInCart={productsInCart[product._id] || false}
                    onViewInCart={openCartSidebar}
                  />
                ))}
              </div>

              {results.length > 8 && (
                <div className="flex justify-center mt-8 gap-4">
                  {displayCount < results.length && (
                    <button
                      onClick={handleShowMore}
                      className="px-6 py-2 text-white font-semibold rounded-full transition-all hover:shadow-lg flex items-center gap-2"
                      style={{ fontFamily: FONT_BODY, backgroundColor: BRAND }}
                    >
                      <span>Show More Products</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                  {displayCount > 8 && (
                    <button
                      onClick={handleShowLess}
                      className="px-6 py-2 font-semibold rounded-full transition-all flex items-center gap-2"
                      style={{
                        fontFamily: FONT_BODY,
                        backgroundColor: `${BRAND}0D`,
                        color: BRAND,
                        border: `1px solid ${BRAND}33`,
                      }}
                    >
                      <ChevronUp className="w-4 h-4" />
                      <span>Show Less</span>
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {!loading && categories.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="mb-8 flex w-full items-center gap-4">
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
                <h2
                  className="whitespace-nowrap text-center text-[16px] font-extrabold uppercase tracking-[-0.5px] sm:text-[20px] lg:text-[24px]"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_MAIN }}
                >
                  Browse Categories
                </h2>
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
              </div>

              <p className="text-sm mb-4 -mt-4" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                {categories.length} categories related to your search
              </p>

              <div className="relative group px-2">
                <AnimatedArrow
                  show={showLeftArrow}
                  direction="left"
                  onClick={() => scroll('left')}
                  Icon={ChevronLeft}
                />
                <AnimatedArrow
                  show={showRightArrow}
                  direction="right"
                  onClick={() => scroll('right')}
                  Icon={ChevronRight}
                />

                <div
                  ref={scrollContainerRef}
                  className="flex overflow-x-auto gap-3 sm:gap-5 pb-4 scroll-smooth"
                  style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    WebkitOverflowScrolling: 'touch',
                  }}
                >
                  {categories.map((category, index) => (
                    <CategoryCard
                      key={category._id || index}
                      category={category}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />
      <Footer />

      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}

/* =========================================================
   PAGE WRAPPER
========================================================= */
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9]">
          <Navbar />
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: BRAND }} />
          </div>
          <Footer />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
