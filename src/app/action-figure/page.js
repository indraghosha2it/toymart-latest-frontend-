

// 'use client';

// import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import {
//   Truck, ShieldCheck, Headset, Heart, ShoppingCart,
//   ChevronLeft, ChevronRight, ArrowRight, Flame, Star, Box,
//   Crown, Zap, Package, Eye, CheckCircle, AlertTriangle,
//   Loader2, SlidersHorizontal, X, Search,
// } from 'lucide-react';
// import { toast } from 'sonner';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import CartSidebar from '../components/CartSidebar';
// import BuyNowChoiceModal from '../components/BuyNowChoiceModal';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// // ============================================================
// // Helpers
// // ============================================================
// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const formatPrice = (price) =>
//   Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

// const detectHasVariants = (product) => {
//   if (!product) return false;
//   if (product.hasVariants === true) return true;
//   if (product.hasVariant === true) return true;
//   const variantTypes = Array.isArray(product.variantTypes)
//     ? product.variantTypes
//     : Array.isArray(product.variantOptions)
//       ? product.variantOptions
//       : [];
//   if (variantTypes.length > 0) return true;
//   return Array.isArray(product.variants) && product.variants.length > 0;
// };

// const normalizeProduct = (p) => {
//   if (!p) return null;
//   const id = p._id || p.productId || p.id;
//   if (!id) return null;
//   return {
//     ...p,
//     _id: id,
//     id,
//     productName: p.productName || p.name || 'Product',
//     slug: p.slug || id,
//     regularPrice: p.regularPrice ?? p.price ?? 0,
//     discountPrice: p.discountPrice ?? 0,
//     stockQuantity: p.stockQuantity ?? 0,
//     images:
//       p.images && p.images.length
//         ? p.images
//         : p.image
//           ? [{ url: p.image, isPrimary: true }]
//           : [],
//     categoryName: p.categoryName || '',
//     brand: p.brand || '',
//     rating: p.rating ?? 0,
//     reviewStats: p.reviewStats || { totalReviews: 0, averageRating: 0 },
//     animeCategory: p.animeCategory || null,
//   };
// };

// // ============================================================
// // ProductCard — vertical grid card
// // ============================================================
// // ============================================================
// // ProductCard — compact design matching the sale section
// // ============================================================
// function ProductCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isLiked, setIsLiked] = useState(false);
//   const [likedLoading, setLikedLoading] = useState(false);
//   const [cartLoading, setCartLoading] = useState(false);
//   const [buyNowLoading, setBuyNowLoading] = useState(false);
//   const [activeImageIndex, setActiveImageIndex] = useState(0);
//   const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

//   const productId = product?._id || product?.id || 'unknown';
//   const productName = product?.productName || product?.name || 'Product';
//   const productSlug = product?.slug || productId;
//   const regularPrice = Number(product?.regularPrice || product?.price || 0);
//   const discountPrice = Number(product?.discountPrice || 0);

//   // Normalize images to array of URLs
//   let productImages = [];
//   if (Array.isArray(product?.images)) {
//     productImages = product.images
//       .map((img) => (typeof img === 'string' ? img : img?.url || null))
//       .filter(Boolean);
//   }
//   if (!productImages.length && product?.image) {
//     productImages = [
//       typeof product.image === 'string' ? product.image : product.image?.url || '',
//     ].filter(Boolean);
//   }
//   if (!productImages.length) productImages = ['/placeholder-product.jpg'];

//   const hasMultipleImages = productImages.length > 1;
//   const primaryImage = productImages[activeImageIndex] || '/placeholder-product.jpg';
//   const hoverImage = productImages[1] || primaryImage;

//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;

//   const hasVariants = detectHasVariants(product);
//   const totalVariantStock = hasVariants
//     ? (product.variantTypes || []).reduce(
//         (sum, vt) =>
//           sum +
//           (vt.variants || []).reduce((vSum, v) => {
//             if (v.subVariants && v.subVariants.length > 0) {
//               return (
//                 vSum +
//                 v.subVariants.reduce(
//                   (svSum, sv) => svSum + (Number(sv.stockQuantity) || 0),
//                   0
//                 )
//               );
//             }
//             return vSum + (Number(v.stockQuantity) || 0);
//           }, 0),
//         0
//       )
//     : 0;

//   const effectiveStock = hasVariants
//     ? totalVariantStock
//     : Number(product?.stockQuantity || 0);
//   const isOutOfStock = effectiveStock <= 0;
//   const rating = product?.rating ? Number(product.rating) : 4.7;
//   const reviewCount =
//     product?.reviewStats?.totalReviews || product?.reviews?.length || 0;

//   useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

//   useEffect(() => {
//     const fetchWishlistState = async () => {
//       if (!productId || productId === 'unknown') return;
//       try {
//         const token = localStorage.getItem('token');
//         const sessionId = localStorage.getItem('wishlistSessionId');
//         if (!token && !sessionId) return;
//         const headers = {};
//         if (token) headers.Authorization = `Bearer ${token}`;
//         else headers['x-session-id'] = sessionId;
//         const response = await fetch(`${API_URL}/api/wishlist/check/${productId}`, {
//           headers,
//         });
//         const data = await response.json();
//         if (data.success) setIsLiked(data.data.inWishlist);
//       } catch (error) {
//         console.error('Wishlist check error:', error);
//       }
//     };
//     fetchWishlistState();
//   }, [productId]);

//   const handleToggleLike = async (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (likedLoading) return;
//     setLikedLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('wishlistSessionId');
//       if (!token && !sessionId) {
//         sessionId = `wish_session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
//         localStorage.setItem('wishlistSessionId', sessionId);
//       }
//       const headers = { 'Content-Type': 'application/json' };
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else headers['x-session-id'] = sessionId;
//       const response = await fetch(`${API_URL}/api/wishlist`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('wishlistSessionId', data.sessionId);
//         setIsLiked(data.isInWishlist);
//         toast.success(data.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist');
//         window.dispatchEvent(new Event('wishlist-update'));
//       } else {
//         toast.error(data.error || 'Failed to update wishlist');
//       }
//     } catch (error) {
//       console.error('Wishlist toggle error:', error);
//       toast.error('Network error. Please try again.');
//     } finally {
//       setLikedLoading(false);
//     }
//   };

//   const handleAddToCart = async (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (isInCart) {
//       onViewInCart?.();
//       return;
//     }
//     if (isOutOfStock) {
//       toast.error('Product is out of stock!');
//       return;
//     }
//     setCartLoading(true);
//     const toastId = toast.loading('Adding to cart...');
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;
//       const response = await fetch(`${API_URL}/api/cart`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('cartSessionId', data.sessionId);
//         toast.success('Added to cart!', { id: toastId });
//         setIsInCart(true);
//         onCartStatusChange?.(productId, true);
//         window.dispatchEvent(new Event('cart-update'));
//       } else {
//         toast.error(data.error || 'Failed to add to cart', { id: toastId });
//       }
//     } catch (error) {
//       console.error('Add to cart error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setCartLoading(false);
//     }
//   };

//   const completeBuyNow = async (mode) => {
//     if (buyNowLoading) return;
//     setBuyNowLoading(true);
//     const toastId = toast.loading('Preparing checkout...');
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/cart`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });
//       const data = await response.json();

//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('cartSessionId', data.sessionId);
//         setIsInCart(true);
//         onCartStatusChange?.(productId, true);
//         window.dispatchEvent(new Event('cart-update'));

//         sessionStorage.setItem(
//           'buyNow',
//           JSON.stringify({ productId, productName, productSlug, ts: Date.now() })
//         );

//         toast.success('Redirecting to checkout...', { id: toastId });
//         window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
//       } else {
//         toast.error(data.error || 'Failed to buy now', { id: toastId });
//       }
//     } catch (error) {
//       console.error('Buy now error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setBuyNowLoading(false);
//     }
//   };

//   const handleBuyNow = async (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (isOutOfStock) {
//       toast.error('Product is out of stock!');
//       return;
//     }
//     if (buyNowLoading) return;
//     setBuyNowLoading(true);
//     const toastId = toast.loading('Checking your cart...');
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       const headers = {};
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/cart`, { headers });
//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         toast.error(data.error || 'Failed to check your cart', { id: toastId });
//         return;
//       }
//       if (data.sessionId && !token)
//         localStorage.setItem('cartSessionId', data.sessionId);
//       toast.dismiss(toastId);

//       if (data.data?.items?.length > 0) {
//         setShowBuyNowChoice(true);
//         return;
//       }
//       await completeBuyNow('only');
//     } catch (error) {
//       console.error('Buy now cart check error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setBuyNowLoading(false);
//     }
//   };

//   const handleViewDetails = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     window.location.href = hasVariants
//       ? `/product/${productSlug}#variants`
//       : `/product/${productSlug}`;
//   };

//   const handlePrevImage = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (!hasMultipleImages) return;
//     setActiveImageIndex((prev) =>
//       (prev - 1 + productImages.length) % productImages.length
//     );
//   };
//   const handleNextImage = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (!hasMultipleImages) return;
//     setActiveImageIndex((prev) => (prev + 1) % productImages.length);
//   };

//   return (
//     <div
//       className="group relative overflow-hidden rounded-sm border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Discount badge */}
//       {discountPercent > 0 && (
//         <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
//           -{discountPercent}%
//         </span>
//       )}

//       {/* Wishlist + quick view */}
//       <div className="absolute right-3 top-3 z-30 flex flex-col gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100">
//         <button
//           type="button"
//           onClick={handleToggleLike}
//           disabled={likedLoading}
//           aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
//           className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
//         >
//           {likedLoading ? (
//             <Loader2 className="h-3.5 w-3.5 animate-spin" />
//           ) : (
//             <Heart
//               size={13}
//               className={isLiked ? 'fill-[#e84b5d] text-[#e84b5d]' : ''}
//             />
//           )}
//         </button>

//         <button
//           type="button"
//           onClick={handleViewDetails}
//           aria-label="Quick view"
//           className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#3279B7]"
//         >
//           <Eye size={13} />
//         </button>
//       </div>

//       {/* Out of stock overlay */}
//       {isOutOfStock && (
//         <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
//           <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
//             Out of Stock
//           </span>
//         </div>
//       )}

//       {/* Image */}
//       <Link href={`/product/${productSlug}`}>
//         <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#f9f6ef] sm:h-40">
//           <img
//             src={primaryImage}
//             alt={productName}
//             className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
//               isHovered && hasMultipleImages && activeImageIndex === 0
//                 ? 'opacity-0'
//                 : 'opacity-100 group-hover:scale-105'
//             }`}
//           />
//           {hasMultipleImages && activeImageIndex === 0 && (
//             <img
//               src={hoverImage}
//               alt={`${productName} alternate`}
//               className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
//                 isHovered ? 'opacity-100 scale-105' : 'opacity-0'
//               }`}
//             />
//           )}

//           {/* Image navigation arrows */}
//           {hasMultipleImages && (
//             <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
//               <button
//                 type="button"
//                 onClick={handlePrevImage}
//                 aria-label="Previous image"
//                 className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
//               >
//                 <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
//               </button>
//               <button
//                 type="button"
//                 onClick={handleNextImage}
//                 aria-label="Next image"
//                 className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
//               >
//                 <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
//               </button>
//             </div>
//           )}
//         </div>
//       </Link>

//       {/* Details */}
//       <div className="px-1 pt-3 text-center">
//         <Link href={`/product/${productSlug}`}>
//           <h3 className="truncate text-xs font-bold text-[#354538] sm:text-sm">
//             {productName}
//           </h3>
//         </Link>

//         <div className="mt-1 flex items-center justify-center gap-1">
//           <div className="flex text-[#efbd43]">
//             {[1, 2, 3, 4, 5].map((star) => (
//               <Star key={star} size={10} className="fill-current" />
//             ))}
//           </div>
//           <span className="text-[9px] text-gray-400">({rating.toFixed(1)})</span>
//         </div>

//         <div className="mt-2 flex items-center justify-center gap-2">
//           <span className="text-sm font-extrabold text-[#354538]">
//             Tk. {formatPrice(currentPrice)}
//           </span>
//           {discountPercent > 0 && (
//             <span className="text-[10px] text-gray-400 line-through">
//               Tk. {formatPrice(regularPrice)}
//             </span>
//           )}
//         </div>

//         {/* Action buttons */}
//         <div className="mt-3 flex items-center gap-1.5">
//           {hasVariants ? (
//             <button
//               type="button"
//               onClick={handleViewDetails}
//               disabled={isOutOfStock}
//               aria-label="Select variant"
//               className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//             >
//               <CheckCircle size={13} className="shrink-0" />
//               Select Variant
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={handleBuyNow}
//                 disabled={isOutOfStock || buyNowLoading}
//                 className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//               >
//                 {buyNowLoading ? (
//                   <Loader2 size={13} className="animate-spin" />
//                 ) : (
//                   <Zap size={13} className="shrink-0" />
//                 )}
//                 Buy Now
//               </button>

//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
//                   isInCart
//                     ? 'bg-[#2B7D4A] text-white'
//                     : 'border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]'
//                 }`}
//               >
//                 {cartLoading ? (
//                   <Loader2 size={13} className="animate-spin" />
//                 ) : (
//                   <ShoppingCart size={13} />
//                 )}
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       <BuyNowChoiceModal
//         isOpen={showBuyNowChoice}
//         product={product}
//         onClose={() => setShowBuyNowChoice(false)}
//         onBuyOnlyThis={() => {
//           setShowBuyNowChoice(false);
//           completeBuyNow('only');
//         }}
//         onBuyAllWithCart={() => {
//           setShowBuyNowChoice(false);
//           completeBuyNow('all');
//         }}
//       />
//     </div>
//   );
// }

// // ============================================================
// // JustArrivedListCard — compact horizontal list card
// // ============================================================
// function JustArrivedListCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
//   const [buyNowLoading, setBuyNowLoading] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [cartLoading, setCartLoading] = useState(false);
//   const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

//   const productId = product?._id || product?.id || 'unknown';
//   const productName = product?.productName || product?.name || 'Product';
//   const productSlug = product?.slug || productId;
//   const regularPrice = Number(product?.regularPrice || 0);
//   const discountPrice = Number(product?.discountPrice || 0);
//   const stockQuantity = Number(product?.stockQuantity || 0);

//   const hasVariants = detectHasVariants(product);
//   const totalVariantStock = hasVariants
//     ? (product.variantTypes || []).reduce(
//         (sum, vt) =>
//           sum +
//           (vt.variants || []).reduce((vSum, v) => {
//             if (v.subVariants?.length) {
//               return (
//                 vSum +
//                 v.subVariants.reduce(
//                   (svSum, sv) => svSum + (Number(sv.stockQuantity) || 0),
//                   0
//                 )
//               );
//             }
//             return vSum + (Number(v.stockQuantity) || 0);
//           }, 0),
//         0
//       )
//     : 0;
//   const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;
//   const isOutOfStock = effectiveStock <= 0;
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;
//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);

//   const image = product?.images?.[0]?.url || product?.image || '/placeholder-product.jpg';
//   const animeName =
//     product?.animeCategory?.name ||
//     product?.animeCategoryName ||
//     product?.categoryName ||
//     '';

//   useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

//   const completeBuyNow = async (mode, toastId) => {
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/cart`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
//         setIsInCart(true);
//         onCartStatusChange?.(productId, true);
//         window.dispatchEvent(new Event('cart-update'));
//         toast.success('Redirecting to checkout...', { id: toastId });
//         window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
//       } else {
//         toast.error(data.error || 'Failed', { id: toastId });
//       }
//     } catch (err) {
//       toast.error('Network error', { id: toastId });
//     }
//   };

//   const handleBuyNow = async (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (isOutOfStock) {
//       toast.error('Product is out of stock!');
//       return;
//     }
//     if (buyNowLoading) return;
//     setBuyNowLoading(true);
//     const toastId = toast.loading('Checking your cart...');
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       const headers = {};
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/cart`, { headers });
//       const data = await response.json();
//       if (!response.ok || !data.success) {
//         toast.error(data.error || 'Failed to check cart', { id: toastId });
//         return;
//       }
//       if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
//       toast.dismiss(toastId);

//       if (data.data?.items?.length > 0) {
//         setShowBuyNowChoice(true);
//         return;
//       }
//       await completeBuyNow('only', toastId);
//     } catch (error) {
//       console.error('Buy now error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setBuyNowLoading(false);
//     }
//   };

//   const handleAddToCart = async (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (isInCart) {
//       onViewInCart?.();
//       return;
//     }
//     if (isOutOfStock) {
//       toast.error('Product is out of stock!');
//       return;
//     }
//     setCartLoading(true);
//     const toastId = toast.loading('Adding to cart...');
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;
//       const response = await fetch(`${API_URL}/api/cart`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
//         toast.success('Added to cart!', { id: toastId });
//         setIsInCart(true);
//         onCartStatusChange?.(productId, true);
//         window.dispatchEvent(new Event('cart-update'));
//       } else {
//         toast.error(data.error || 'Failed to add to cart', { id: toastId });
//       }
//     } catch (error) {
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setCartLoading(false);
//     }
//   };

//   const handleDetails = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     window.location.href = hasVariants
//       ? `/product/${productSlug}#variants`
//       : `/product/${productSlug}`;
//   };

//   return (
//     <div className="group relative flex overflow-hidden rounded-md border border-[#efe6d8] bg-gradient-to-br from-[#FFFAF2] to-[#f7efe1] shadow-[0_2px_6px_rgba(120,90,40,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#e3d5bf] hover:shadow-[0_12px_28px_-10px_rgba(50,121,183,0.18),0_6px_16px_-8px_rgba(120,90,40,0.12)]">
//       <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3279B7] via-[#5aa0dc] to-[#3279B7] transition-transform duration-500 ease-out group-hover:scale-x-100" />

//       {/* IMAGE (left) */}
//       <Link
//         href={`/product/${productSlug}`}
//         className="relative h-[72px] w-[72px] flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf] sm:h-[84px] sm:w-[84px]"
//       >
//         <Image
//           src={image}
//           alt={productName}
//           fill
//           sizes="84px"
//           className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.07]"
//           quality={90}
//         />

//         <span className="absolute left-1 top-1 z-10 rounded-full bg-[#2DAA63] px-1.5 py-[1px] text-[8px] font-black text-white shadow">
//           NEW
//         </span>
//         {discountPercent > 0 && (
//           <span className="absolute bottom-1 left-1 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-1.5 py-[1px] text-[8px] font-bold text-white">
//             -{discountPercent}%
//           </span>
//         )}
//         {isOutOfStock && (
//           <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
//             <span className="rounded-full bg-[#252525] px-1.5 py-[1px] text-[8px] font-semibold text-white">
//               Out
//             </span>
//           </div>
//         )}
//       </Link>

//       {/* RIGHT — details + buttons */}
//       <div className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 sm:gap-3 sm:px-3">
//         <div className="min-w-0 flex-1">
//           <Link href={`/product/${productSlug}`}>
//             <h3 className="line-clamp-1 text-[11px] font-extrabold leading-tight text-gray-900 transition-colors group-hover:text-[#3279B7] sm:text-xs">
//               {productName}
//             </h3>
//           </Link>

//           <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
//             {animeName && (
//               <span className="inline-flex items-center rounded-full bg-[#3279B7]/10 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wide text-[#3279B7] sm:text-[9px]">
//                 {animeName}
//               </span>
//             )}
//             <span className="text-[11px] font-extrabold tracking-tight text-[#1f1f1f] sm:text-xs">
//               <span className="text-[8px] font-semibold text-[#8a7a63] sm:text-[9px]">
//                 Tk.
//               </span>{' '}
//               {formatPrice(currentPrice)}
//             </span>
//             {discountPercent > 0 && (
//               <span className="text-[8px] text-gray-400 line-through sm:text-[9px]">
//                 Tk. {formatPrice(regularPrice)}
//               </span>
//             )}
//           </div>
//         </div>

//         <div className="flex flex-shrink-0 flex-col items-end gap-1">
//           {hasVariants ? (
//             <button
//               type="button"
//               onClick={handleDetails}
//               disabled={isOutOfStock}
//               className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#3279B7] px-2 py-1 text-[9px] font-bold text-white shadow-[0_3px_8px_-2px_rgba(50,121,183,0.4)] transition-all hover:scale-105 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:px-2.5 sm:text-[10px]"
//             >
//               <CheckCircle className="h-2.5 w-2.5" />
//               Variant
//             </button>
//           ) : (
//             <button
//               type="button"
//               onClick={handleBuyNow}
//               disabled={isOutOfStock || buyNowLoading}
//               className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#3279B7] px-2 py-1 text-[9px] font-bold text-white shadow-[0_3px_8px_-2px_rgba(50,121,183,0.4)] transition-all hover:scale-105 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:px-2.5 sm:text-[10px]"
//             >
//               {buyNowLoading ? (
//                 <Loader2 className="h-2.5 w-2.5 animate-spin" />
//               ) : (
//                 <>
//                   <Zap className="h-2.5 w-2.5" />
//                   Buy Now
//                 </>
//               )}
//             </button>
//           )}

//           {!hasVariants && (
//             <button
//               type="button"
//               onClick={handleAddToCart}
//               disabled={isOutOfStock || cartLoading}
//               aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//               className={`flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-[3px] text-[8px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50 sm:text-[9px] ${
//                 isInCart
//                   ? 'bg-[#2B7D4A] text-white'
//                   : 'border border-[#3279B7]/40 bg-white text-[#3279B7] hover:bg-[#3279B7] hover:text-white'
//               }`}
//             >
//               {cartLoading ? (
//                 <Loader2 className="h-2.5 w-2.5 animate-spin" />
//               ) : (
//                 <ShoppingCart className="h-2.5 w-2.5" />
//               )}
//               {isInCart ? 'In Cart' : 'Add'}
//             </button>
//           )}
//         </div>
//       </div>

//       {showBuyNowChoice && (
//         <BuyNowChoiceModal
//           isOpen={showBuyNowChoice}
//           product={product}
//           onClose={() => setShowBuyNowChoice(false)}
//           onBuyOnlyThis={() => {
//             setShowBuyNowChoice(false);
//             completeBuyNow('only', null);
//           }}
//           onBuyAllWithCart={() => {
//             setShowBuyNowChoice(false);
//             completeBuyNow('all', null);
//           }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // Section heading
// // ============================================================
// function SectionHeading({ icon: Icon, title, subtitle, link, linkText, onLinkClick }) {
//   return (
//     <div className="mb-4 flex items-center justify-between gap-3">
//       <div className="flex min-w-0 items-center gap-2.5">
//         <Icon size={27} className="shrink-0 text-[#3279B7]" />
//         <div className="min-w-0">
//           <h2 className="text-lg font-extrabold leading-tight text-gray-900 sm:text-xl">
//             {title}
//           </h2>
//           {subtitle && (
//             <p className="mt-0.5 text-[11px] text-gray-500 sm:text-xs">{subtitle}</p>
//           )}
//         </div>
//       </div>

//       {onLinkClick ? (
//         <button
//           type="button"
//           onClick={onLinkClick}
//           className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#3279B7] transition hover:text-[#2F686E]"
//         >
//           {linkText || 'View All'}
//           <ArrowRight size={15} />
//         </button>
//       ) : (
//         link && (
//           <Link
//             href={link}
//             className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#3279B7] transition hover:text-[#2F686E]"
//           >
//             {linkText || 'View All'}
//             <ArrowRight size={15} />
//           </Link>
//         )
//       )}
//     </div>
//   );
// }

// // ============================================================
// // Collection Promo Banner Carousel (4s auto-rotate)
// // ============================================================
// function CollectionPromoBanner({ banners }) {
//   const [active, setActive] = useState(0);
//   const timerRef = useRef(null);
//   const count = banners.length;

//   const resetTimer = useCallback(() => {
//     if (timerRef.current) clearInterval(timerRef.current);
//     if (count > 1) {
//       timerRef.current = setInterval(() => {
//         setActive((prev) => (prev + 1) % count);
//       }, 4000);
//     }
//   }, [count]);

//   useEffect(() => {
//     resetTimer();
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, [resetTimer]);

//   const go = (dir) => {
//     setActive((prev) => (prev + dir + count) % count);
//     resetTimer();
//   };

//   if (!banners?.length) return null;
//   const b = banners[active] || banners[0];
//   const hasText = Boolean(
//     b.tagline ||
//       b.title ||
//       b.titleHighlight ||
//       b.description ||
//       b.text ||
//       (b.buttonLabel && b.buttonLink)
//   );

//    return (
//     <div className="relative">
//       {/* Banner */}
//       <div
//         className="relative flex min-h-[155px] items-center overflow-hidden rounded-2xl bg-[#07172F] bg-cover bg-center px-5 py-6 sm:min-h-[175px] sm:px-8 lg:min-h-[185px] lg:px-12"
//         style={{
//           backgroundImage: b.mediaUrl
//             ? `url('${b.mediaUrl}')`
//             : "url('/images/action-figures/collection-banner.jpg')",
//         }}
//       >
//         {hasText && (
//           <div className="absolute inset-0 bg-gradient-to-r from-[#06152B] via-[#06152B]/90 to-transparent" />
//         )}

//         {hasText && (
//           <div className="relative z-10 max-w-[400px] text-white">
//             {b.tagline && (
//               <span className="mb-2 inline-block rounded-full bg-[#FFD52D] px-3 py-1 text-[10px] font-black text-gray-900">
//                 {b.tagline}
//               </span>
//             )}
//             {(b.title || b.titleHighlight) && (
//               <h2 className="text-2xl font-black leading-tight sm:text-3xl">
//                 {b.title && <span className="block">{b.title}</span>}
//                 {b.titleHighlight && (
//                   <span className="block text-[#FFD52D]">{b.titleHighlight}</span>
//                 )}
//               </h2>
//             )}
//             {!b.title && !b.titleHighlight && b.text && (
//               <h2 className="text-2xl font-black leading-tight sm:text-3xl">{b.text}</h2>
//             )}
//             {b.description && (
//               <p className="mt-2 max-w-[320px] text-[10px] leading-relaxed text-white/90 sm:text-xs">
//                 {b.description}
//               </p>
//             )}
//             {b.buttonLabel && b.buttonLink && (
//               <Link
//                 href={b.buttonLink}
//                 className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FFD52D] px-4 py-2 text-[10px] font-extrabold text-gray-900 transition hover:scale-105"
//               >
//                 {b.buttonLabel}
//                 <ArrowRight size={13} />
//               </Link>
//             )}
//           </div>
//         )}

//         {/* Dots — inside at bottom center */}
//         {count > 1 && (
//           <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
//             {banners.map((_, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => {
//                   setActive(idx);
//                   resetTimer();
//                 }}
//                 aria-label={`Go to banner ${idx + 1}`}
//                 className={`h-1.5 rounded-full transition-all ${
//                   idx === active ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
//                 }`}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Arrows — just outside the banner edge, small gap, no bg */}
//       {count > 1 && (
//         <>
//           <button
//             type="button"
//             onClick={() => go(-1)}
//             aria-label="Previous banner"
//             className="absolute -left-6 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#3279B7] transition hover:scale-110 hover:text-[#1f5b8f] active:scale-95 sm:-left-7 sm:h-10 sm:w-10"
//           >
//             <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
//           </button>
//           <button
//             type="button"
//             onClick={() => go(1)}
//             aria-label="Next banner"
//             className="absolute -right-6 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#3279B7] transition hover:scale-110 hover:text-[#1f5b8f] active:scale-95 sm:-right-7 sm:h-10 sm:w-10"
//           >
//             <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// // ============================================================
// // Hero Section
// // ============================================================
// function HeroSection({ hero }) {
//   if (!hero?.enabled) return null;
//   const media = hero.mediaUrl;
//   const mediaType = hero.mediaType;

//   const hasText = Boolean(
//     hero.tagline ||
//       hero.title ||
//       hero.titleHighlight ||
//       hero.description ||
//       hero.text ||
//       (hero.buttonLabel && hero.buttonLink)
//   );

//   return (
//     <section className="relative isolate min-h-[260px] overflow-hidden bg-[#07172F] sm:min-h-[300px] lg:min-h-[340px]">
//       {mediaType === 'video' && media ? (
//         <video
//           className="absolute inset-0 -z-20 h-full w-full object-cover"
//           src={media}
//           autoPlay
//           muted
//           loop
//           playsInline
//         />
//       ) : (
//         <div
//           className="absolute inset-0 -z-20 bg-cover bg-center"
//           style={{
//             backgroundImage: media
//               ? `url('${media}')`
//               : "url('/images/action-hero.webp')",
//           }}
//         />
//       )}

//       {hasText && (
//         <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06152B] via-[#06152B]/90 to-transparent" />
//       )}

//       {hasText && (
//         <div className="mx-auto flex min-h-[260px] max-w-[1500px] items-center px-5 py-10 sm:min-h-[300px] sm:px-8 lg:min-h-[340px] lg:px-12">
//           <div className="max-w-[480px] text-white">
//             {hero.tagline && (
//               <span className="inline-block rounded-full bg-[#F6D329] px-4 py-1.5 text-[10px] font-black text-gray-900 sm:text-xs">
//                 {hero.tagline}
//               </span>
//             )}

//             {(hero.title || hero.titleHighlight || hero.text) && (
//               <h1 className="mt-3 text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
//                 {hero.title && <span>{hero.title} </span>}
//                 {hero.titleHighlight && (
//                   <span className="block text-[#FFD52D]">{hero.titleHighlight}</span>
//                 )}
//                 {!hero.title && !hero.titleHighlight && hero.text && (
//                   <span>{hero.text}</span>
//                 )}
//               </h1>
//             )}

//             {hero.description && (
//               <p className="mt-3 max-w-[350px] text-xs leading-relaxed text-white/90 sm:text-sm">
//                 {hero.description}
//               </p>
//             )}

//             <div className="mt-5 flex flex-wrap gap-3">
//               {hero.buttonLabel && hero.buttonLink && (
//                 <Link
//                   href={hero.buttonLink}
//                   className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3279B7] to-[#2698D5] px-5 py-2.5 text-[11px] font-bold text-white shadow-lg transition hover:scale-105"
//                 >
//                   {hero.buttonLabel}
//                   <ArrowRight size={15} />
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

// // ============================================================
// // Main Page
// // ============================================================
// export default function ActionFiguresPage() {
//   const [homepage, setHomepage] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [homepageLoading, setHomepageLoading] = useState(true);
//   const [homepageError, setHomepageError] = useState('');

//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [search, setSearch] = useState('');
//   const containerRef = useRef(null);
//   const arrivalRef = useRef(null);
//   const allSectionRef = useRef(null);

//   const [mobileStartIndex, setMobileStartIndex] = useState(0);
//   const mobileItemsPerView = 2;

//   // Just Arrived carousel — 6 per page
//   const [justArrivedStart, setJustArrivedStart] = useState(0);
//   const JUST_ARRIVED_VISIBLE = 6;

//   const [selectedAnime, setSelectedAnime] = useState([]);
//   const [minPriceInput, setMinPriceInput] = useState('');
//   const [maxPriceInput, setMaxPriceInput] = useState('');
//   const [appliedPrice, setAppliedPrice] = useState({ min: '', max: '' });
//   const [allPage, setAllPage] = useState(1);
//   const ALL_ITEMS_PER_PAGE = 15;

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     const fetchAll = async () => {
//       setHomepageLoading(true);
//       setHomepageError('');
//       try {
//         const [hpRes, catRes] = await Promise.all([
//           fetch(`${API_URL}/api/action-figure/homepage`),
//           fetch(`${API_URL}/api/anime-categories`),
//         ]);

//         const hpJson = await hpRes.json();
//         if (hpJson.success && hpJson.data) {
//           setHomepage(hpJson.data);
//         } else {
//           setHomepageError(hpJson.error || 'Failed to load homepage');
//         }

//         const catJson = await catRes.json();
//         if (catJson.success && Array.isArray(catJson.data)) {
//           setCategories(catJson.data);
//         }
//       } catch (err) {
//         console.error('Homepage load error:', err);
//         setHomepageError('Failed to load homepage');
//       } finally {
//         setHomepageLoading(false);
//       }
//     };
//     fetchAll();
//   }, []);

//   const checkCartStatus = useCallback(async (productsList) => {
//     if (!productsList || productsList.length === 0) return;
//     const productIds = productsList.map((p) => p._id || p.id).filter(Boolean);
//     if (productIds.length === 0) return;

//     const token = localStorage.getItem('token');
//     const sessionId = localStorage.getItem('cartSessionId');

//     const headers = {};
//     if (token) headers['Authorization'] = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;
//     else {
//       const empty = {};
//       productIds.forEach((id) => (empty[id] = false));
//       setProductsInCart(empty);
//       return;
//     }

//     try {
//       const response = await fetch(`${API_URL}/api/cart/check-status`, {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await response.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (err) {
//       console.error('Error checking cart status:', err);
//     }
//   }, []);

//   const getTrendingList = useMemo(
//     () => (homepage?.trending?.products || []).map(normalizeProduct).filter(Boolean),
//     [homepage]
//   );
//   const getJustArrivedList = useMemo(
//     () => (homepage?.justArrived?.products || []).map(normalizeProduct).filter(Boolean),
//     [homepage]
//   );
//   const getAllProductsList = useMemo(
//     () => (homepage?.allProducts?.products || []).map(normalizeProduct).filter(Boolean),
//     [homepage]
//   );

//   const allKnownProducts = useMemo(() => {
//     if (!homepage) return [];
//     const map = new Map();
//     [
//       ...getTrendingList,
//       ...getJustArrivedList,
//       ...getAllProductsList,
//       ...(homepage.customSections || []).flatMap((s) =>
//         (s.products || []).map(normalizeProduct).filter(Boolean)
//       ),
//     ].forEach((p) => {
//       if (p?._id) map.set(p._id, p);
//     });
//     return Array.from(map.values());
//   }, [homepage, getTrendingList, getJustArrivedList, getAllProductsList]);

//   useEffect(() => {
//     if (allKnownProducts.length) checkCartStatus(allKnownProducts);
//   }, [allKnownProducts, checkCartStatus]);

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (allKnownProducts.length) checkCartStatus(allKnownProducts);
//     };
//     window.addEventListener('cart-update', handleCartUpdate);
//     return () => window.removeEventListener('cart-update', handleCartUpdate);
//   }, [allKnownProducts, checkCartStatus]);

//   const allProductPool = useMemo(() => {
//     const base = getAllProductsList;
//     if (!search.trim()) return base;
//     const q = search.toLowerCase();
//     return base.filter(
//       (p) =>
//         (p.productName || p.name || '').toLowerCase().includes(q) ||
//         (p.categoryName || '').toLowerCase().includes(q) ||
//         (p.brand || '').toLowerCase().includes(q)
//     );
//   }, [getAllProductsList, search]);

//   const allFiltered = useMemo(() => {
//     let list = allProductPool;

//     if (selectedAnime.length > 0) {
//       list = list.filter((p) => {
//         const animeId = p.animeCategory?._id || p.animeCategory || p.animeCategoryId;
//         if (animeId && selectedAnime.includes(String(animeId))) return true;
//         return false;
//       });
//     }

//     const min = appliedPrice.min ? Number(appliedPrice.min) : 0;
//     const max = appliedPrice.max ? Number(appliedPrice.max) : Infinity;
//     list = list.filter((p) => {
//       const dp = Number(p.discountPrice) || 0;
//       const rp = Number(p.regularPrice) || 0;
//       const price = dp > 0 && dp < rp ? dp : rp;
//       return price >= min && price <= max;
//     });

//     return list;
//   }, [allProductPool, selectedAnime, appliedPrice]);

//   const allTotalPages = Math.max(1, Math.ceil(allFiltered.length / ALL_ITEMS_PER_PAGE));
//   const allPaginated = allFiltered.slice(
//     (allPage - 1) * ALL_ITEMS_PER_PAGE,
//     allPage * ALL_ITEMS_PER_PAGE
//   );

//   useEffect(() => {
//     setAllPage(1);
//   }, [selectedAnime, appliedPrice, search]);

//   const trendingList = useMemo(() => {
//     if (!search.trim()) return getTrendingList;
//     const q = search.toLowerCase();
//     return getTrendingList.filter(
//       (p) =>
//         (p.productName || p.name || '').toLowerCase().includes(q) ||
//         (p.categoryName || '').toLowerCase().includes(q) ||
//         (p.brand || '').toLowerCase().includes(q)
//     );
//   }, [getTrendingList, search]);

//   const itemsPerRow = 6;
//   const totalPages = Math.ceil(trendingList.length / itemsPerRow);
//   const currentProducts = trendingList.slice(
//     currentIndex * itemsPerRow,
//     (currentIndex + 1) * itemsPerRow
//   );

//   useEffect(() => {
//     setCurrentIndex(0);
//     setMobileStartIndex(0);
//   }, [homepage]);

//   const handleNext = () => {
//     if (currentIndex < totalPages - 1) {
//       setCurrentIndex(currentIndex + 1);
//       if (isMobile && containerRef.current) {
//         containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       }
//     }
//   };
//   const handlePrev = () => {
//     if (currentIndex > 0) {
//       setCurrentIndex(currentIndex - 1);
//       if (isMobile && containerRef.current) {
//         containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       }
//     }
//   };

//   const handleMobileNext = () => {
//     const maxStart = Math.max(0, trendingList.length - mobileItemsPerView);
//     if (mobileStartIndex < maxStart) {
//       setMobileStartIndex(Math.min(mobileStartIndex + mobileItemsPerView, maxStart));
//     }
//   };
//   const handleMobilePrev = () => {
//     if (mobileStartIndex > 0) {
//       setMobileStartIndex(Math.max(mobileStartIndex - mobileItemsPerView, 0));
//     }
//   };
//   const mobileVisibleProducts = trendingList.slice(
//     mobileStartIndex,
//     mobileStartIndex + mobileItemsPerView
//   );

//   const justArrivedList = useMemo(() => {
//     if (!search.trim()) return getJustArrivedList;
//     const q = search.toLowerCase();
//     return getJustArrivedList.filter(
//       (p) =>
//         (p.productName || p.name || '').toLowerCase().includes(q) ||
//         (p.categoryName || '').toLowerCase().includes(q) ||
//         (p.brand || '').toLowerCase().includes(q)
//     );
//   }, [getJustArrivedList, search]);

//   // Just Arrived carousel helpers
//   const justArrivedMaxStart = Math.max(
//     0,
//     justArrivedList.length - JUST_ARRIVED_VISIBLE
//   );
//   const canGoPrevJA = justArrivedStart > 0;
//   const canGoNextJA = justArrivedStart < justArrivedMaxStart;
//   const justArrivedVisible = justArrivedList.slice(
//     justArrivedStart,
//     justArrivedStart + JUST_ARRIVED_VISIBLE
//   );
//   const handleJA_Prev = () =>
//     setJustArrivedStart((s) => Math.max(0, s - 1));
//   const handleJA_Next = () =>
//     setJustArrivedStart((s) => Math.min(justArrivedMaxStart, s + 1));

//   useEffect(() => {
//     setJustArrivedStart(0);
//   }, [justArrivedList.length]);

//   const toggleAnimeCategory = (id) => {
//     setSelectedAnime((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };
//   const applyPriceRange = () => {
//     setAppliedPrice({ min: minPriceInput, max: maxPriceInput });
//   };
//   const clearPriceRange = () => {
//     setMinPriceInput('');
//     setMaxPriceInput('');
//     setAppliedPrice({ min: '', max: '' });
//   };
//   const clearAllFilters = () => {
//     setSelectedAnime([]);
//     clearPriceRange();
//   };

//   const handleAnimeTileClick = (catId) => {
//     setSelectedAnime([catId]);
//     setTimeout(() => {
//       allSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }, 100);
//   };

//   const universes = useMemo(() => {
//     const counts = new Map(
//       (homepage?.animeUniverses || []).map((u) => [String(u.id), u.productCount || 0])
//     );
//     return categories.map((c) => ({
//       id: c._id,
//       name: c.name,
//       image: c.image?.url || '',
//       productCount: counts.get(String(c._id)) || 0,
//     }));
//   }, [homepage, categories]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
//   const showMobilePrev = mobileStartIndex > 0;
//   const showMobileNext = mobileStartIndex + mobileItemsPerView < trendingList.length;

//   if (homepageLoading) {
//     return (
//       <>
//         <Navbar />
//         <main className="min-h-screen bg-white">
//           <div className="flex min-h-[60vh] items-center justify-center">
//             <Loader2 className="h-8 w-8 animate-spin text-[#3279B7]" />
//           </div>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (!homepage) {
//     return (
//       <>
//         <Navbar />
//         <main className="min-h-screen bg-white">
//           <div className="mx-auto max-w-[1500px] px-4 py-16 text-center text-sm text-gray-500">
//             {homepageError || 'Unable to load action figures.'}
//           </div>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   const renderHero = () => <HeroSection key="hero" hero={homepage.hero} />;

//   const renderAnimeUniverse = () => {
//     if (homepage.animeUniverse?.enabled === false) return null;
//     if (!universes.length) return null;
//     return (
//       <section
//         key="animeUniverse"
//         className="mx-auto max-w-[1500px] px-4 pb-5 pt-5 sm:px-6 lg:px-8"
//       >
//         <SectionHeading
//           icon={Zap}
//           title={homepage.animeUniverse?.title || 'Shop by Anime Universe'}
//           linkText="Explore All"
//           onLinkClick={() => {
//             clearAllFilters();
//             allSectionRef.current?.scrollIntoView({
//               behavior: 'smooth',
//               block: 'start',
//             });
//           }}
//         />
//         <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide sm:gap-3">
//           {universes.map((cat) => (
//             <button
//               key={cat.id}
//               type="button"
//               onClick={() => handleAnimeTileClick(cat.id)}
//               className="group relative h-[115px] w-[115px] shrink-0 overflow-hidden rounded-xl bg-gray-100 shadow-sm sm:h-[140px] sm:w-[140px]"
//             >
//               {cat.image ? (
//                 <img
//                   src={cat.image}
//                   alt={cat.name}
//                   loading="lazy"
//                   className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                 />
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3279B7] to-[#2F686E] text-white">
//                   <Box size={36} />
//                 </div>
//               )}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
//               <span className="absolute bottom-2 left-1 right-1 text-center text-[11px] font-black leading-tight text-white drop-shadow-md sm:text-xs">
//                 {cat.name}
//               </span>
//             </button>
//           ))}
//         </div>
//       </section>
//     );
//   };

//   const renderTrending = () => {
//     if (homepage.trending?.enabled === false) return null;
//     if (!trendingList.length) return null;

//     return (
//       <section
//         key="trending"
//         className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8"
//       >
//         <SectionHeading
//           icon={Flame}
//           title={homepage.trending?.title || 'Trending Figures'}
//           subtitle={homepage.trending?.description || ''}
//         />

//         <div ref={containerRef} className="relative">
//           {totalPages > 1 && (
//             <button
//               type="button"
//               onClick={handlePrev}
//               disabled={currentIndex === 0}
//               aria-label="Previous products"
//               className={`absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
//                 currentIndex > 0
//                   ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
//                   : 'pointer-events-none opacity-0'
//               }`}
//             >
//               <ChevronLeft className="h-5 w-5" />
//             </button>
//           )}

//           <div className="hidden md:block">
//             <div className={`grid ${gridCols} gap-2.5 sm:gap-3`}>
//               {currentProducts.map((product) => {
//                 const pid = product._id || product.id;
//                 return (
//                   <ProductCard
//                     key={pid}
//                     product={product}
//                     isInCart={productsInCart[pid] || false}
//                     onCartStatusChange={onCartStatusChange}
//                     onViewInCart={() => setIsCartOpen(true)}
//                   />
//                 );
//               })}
//             </div>
//           </div>

//           <div className="md:hidden">
//             <div className="flex gap-2.5 overflow-hidden">
//               {mobileVisibleProducts.map((product) => {
//                 const pid = product._id || product.id;
//                 return (
//                   <div key={pid} className="w-[48%] flex-shrink-0">
//                     <ProductCard
//                       product={product}
//                       isInCart={productsInCart[pid] || false}
//                       onCartStatusChange={onCartStatusChange}
//                       onViewInCart={() => setIsCartOpen(true)}
//                     />
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {totalPages > 1 && (
//             <button
//               type="button"
//               onClick={handleNext}
//               disabled={currentIndex === totalPages - 1}
//               aria-label="Next products"
//               className={`absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
//                 currentIndex < totalPages - 1
//                   ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
//                   : 'pointer-events-none opacity-0'
//               }`}
//             >
//               <ChevronRight className="h-5 w-5" />
//             </button>
//           )}

//           {totalPages > 1 && (
//             <div className="mt-4 hidden items-center justify-center gap-1.5 md:flex">
//               {Array.from({ length: totalPages }).map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentIndex(index)}
//                   aria-label={`Go to page ${index + 1}`}
//                   className={`h-1.5 rounded-full transition-all duration-300 ${
//                     index === currentIndex
//                       ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
//                       : 'w-1.5 bg-gray-300 hover:bg-gray-400'
//                   }`}
//                 />
//               ))}
//             </div>
//           )}

//           {isMobile && trendingList.length > mobileItemsPerView && (
//             <div className="mt-3 flex items-center justify-center gap-4 md:hidden">
//               <button
//                 onClick={handleMobilePrev}
//                 disabled={!showMobilePrev}
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
//                 aria-label="Previous products"
//               >
//                 <ChevronLeft className="h-4 w-4" />
//               </button>
//               <div className="flex items-center gap-1.5">
//                 {Array.from({
//                   length: Math.ceil(trendingList.length / mobileItemsPerView),
//                 }).map((_, index) => {
//                   const isActive =
//                     Math.floor(mobileStartIndex / mobileItemsPerView) === index;
//                   return (
//                     <button
//                       key={index}
//                       onClick={() => {
//                         const newStart = index * mobileItemsPerView;
//                         setMobileStartIndex(
//                           Math.min(newStart, trendingList.length - mobileItemsPerView)
//                         );
//                       }}
//                       aria-label={`Go to page ${index + 1}`}
//                       className={`h-1.5 rounded-full transition-all duration-300 ${
//                         isActive
//                           ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
//                           : 'w-1.5 bg-gray-300 hover:bg-gray-400'
//                       }`}
//                     />
//                   );
//                 })}
//               </div>
//               <button
//                 onClick={handleMobileNext}
//                 disabled={!showMobileNext}
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
//                 aria-label="Next products"
//               >
//                 <ChevronRight className="h-4 w-4" />
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     );
//   };

//   const renderCollectionBanners = () => {
//     if (homepage.collectionBanners?.enabled === false) return null;
//     const banners = homepage.collectionBanners?.banners || [];
//     if (!banners.length) return null;
//     return (
//       <section
//         key="collectionBanners"
//         className="mx-auto max-w-[1500px] px-4 py-3 sm:px-6 lg:px-8"
//       >
//         <CollectionPromoBanner banners={banners} />
//       </section>
//     );
//   };

//   const renderAllProducts = () => {
//     if (homepage.allProducts?.enabled === false) return null;

//     return (
//       <section
//         key="allProducts"
//         ref={allSectionRef}
//         className="mx-auto max-w-[1500px] scroll-mt-24 px-4 py-4 sm:px-6 lg:px-8"
//       >
//         <SectionHeading
//           icon={Box}
//           title={homepage.allProducts?.title || 'All Action Figures'}
//           subtitle={`${allFiltered.length} figure${
//             allFiltered.length === 1 ? '' : 's'
//           } available`}
//         />

//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr]">
//           <aside className="hidden lg:block">
//             <div className="sticky top-16 rounded-sm border border-[#efe6d8] bg-[#FFFAF2] p-4 shadow-sm">
//               <div className="mb-4 flex items-center justify-between">
//                 <h3 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#172b42]">
//                   <SlidersHorizontal className="h-3.5 w-3.5 text-[#3279B7]" />
//                   Filters
//                 </h3>
//                 {(selectedAnime.length > 0 ||
//                   appliedPrice.min ||
//                   appliedPrice.max) && (
//                   <button
//                     type="button"
//                     onClick={clearAllFilters}
//                     className="text-[10px] font-semibold text-[#e84b5d] hover:underline"
//                   >
//                     Clear
//                   </button>
//                 )}
//               </div>

//               <div className="mb-5">
//                 <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#626b75]">
//                   Anime Category
//                 </h4>
//                 <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
//                   {categories.length === 0 ? (
//                     <p className="text-[11px] text-[#626b75]">No categories</p>
//                   ) : (
//                     categories.map((cat) => (
//                       <label
//                         key={cat._id}
//                         className="flex cursor-pointer items-center gap-2 py-0.5"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedAnime.includes(cat._id)}
//                           onChange={() => toggleAnimeCategory(cat._id)}
//                           className="h-4 w-4 rounded"
//                           style={{ accentColor: '#3279B7' }}
//                         />
//                         <span className="text-[12px] text-[#2b2b2b]">
//                           {cat.name}
//                         </span>
//                       </label>
//                     ))
//                   )}
//                 </div>
//               </div>

//               <div className="border-t border-[#efe6d8] pt-4">
//                 <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#626b75]">
//                   Price Range
//                 </h4>
//                 <div className="flex items-center gap-1.5">
//                   <input
//                     type="text"
//                     inputMode="decimal"
//                     value={minPriceInput}
//                     onChange={(e) => {
//                       const v = e.target.value;
//                       if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPriceInput(v);
//                     }}
//                     placeholder="Min"
//                     className="w-full rounded-lg border border-[#efe6d8] bg-white px-2 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#3279B7]/30"
//                   />
//                   <span className="text-[#626b75]">—</span>
//                   <input
//                     type="text"
//                     inputMode="decimal"
//                     value={maxPriceInput}
//                     onChange={(e) => {
//                       const v = e.target.value;
//                       if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
//                     }}
//                     placeholder="Max"
//                     className="w-full rounded-lg border border-[#efe6d8] bg-white px-2 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#3279B7]/30"
//                   />
//                 </div>
//                 <button
//                   type="button"
//                   onClick={applyPriceRange}
//                   disabled={!minPriceInput && !maxPriceInput}
//                   className="mt-2 w-full rounded-lg bg-[#3279B7] py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   Apply
//                 </button>

//                 {(appliedPrice.min || appliedPrice.max) && (
//                   <div className="mt-2 flex items-center justify-between rounded-lg border border-[#efe6d8] bg-white p-2">
//                     <span className="text-[11px] font-medium text-[#2b2b2b]">
//                       Tk {appliedPrice.min || '0'} — Tk {appliedPrice.max || '∞'}
//                     </span>
//                     <button
//                       type="button"
//                       onClick={clearPriceRange}
//                       className="text-[#3279B7] hover:text-[#e84b5d]"
//                       aria-label="Clear price"
//                     >
//                       <X className="h-3 w-3" />
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </aside>

//           <div className="min-w-0">
//             {(selectedAnime.length > 0 ||
//               appliedPrice.min ||
//               appliedPrice.max) && (
//               <div className="mb-3 flex flex-wrap items-center gap-2">
//                 <span className="text-[11px] font-semibold text-[#626b75]">
//                   Active:
//                 </span>
//                 {selectedAnime.map((id) => {
//                   const cat = categories.find((c) => c._id === id);
//                   if (!cat) return null;
//                   return (
//                     <button
//                       key={id}
//                       type="button"
//                       onClick={() => toggleAnimeCategory(id)}
//                       className="group flex items-center gap-1.5 rounded-full border border-[#3279B7] bg-white px-2.5 py-1 text-[11px] text-[#3279B7] hover:opacity-80"
//                     >
//                       <span className="font-medium">{cat.name}</span>
//                       <X className="h-3 w-3" />
//                     </button>
//                   );
//                 })}
//                 {(appliedPrice.min || appliedPrice.max) && (
//                   <button
//                     type="button"
//                     onClick={clearPriceRange}
//                     className="group flex items-center gap-1.5 rounded-full border border-[#3279B7] bg-white px-2.5 py-1 text-[11px] text-[#3279B7] hover:opacity-80"
//                   >
//                     <span className="font-medium">
//                       Tk {appliedPrice.min || '0'} — {appliedPrice.max || '∞'}
//                     </span>
//                     <X className="h-3 w-3" />
//                   </button>
//                 )}
//                 <button
//                   type="button"
//                   onClick={clearAllFilters}
//                   className="text-[11px] text-[#626b75] underline hover:text-[#3279B7]"
//                 >
//                   Clear all
//                 </button>
//               </div>
//             )}

//             {allPaginated.length === 0 ? (
//               <div className="rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] py-16 text-center">
//                 <Package className="mx-auto mb-3 h-12 w-12 text-[#626b75]" />
//                 <p className="mb-3 text-sm text-[#4a5560]">
//                   No figures match your filters.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={clearAllFilters}
//                   className="rounded-full bg-[#3279B7] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2868a0]"
//                 >
//                   Clear filters
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-5">
//                   {allPaginated.map((product) => {
//                     const pid = product._id || product.id;
//                     return (
//                       <ProductCard
//                         key={pid}
//                         product={product}
//                         isInCart={productsInCart[pid] || false}
//                         onCartStatusChange={onCartStatusChange}
//                         onViewInCart={() => setIsCartOpen(true)}
//                       />
//                     );
//                   })}
//                 </div>

//                 {allTotalPages > 1 && (
//                   <div className="mt-8 flex items-center justify-center gap-1.5 border-t border-[#efe6d8] pt-5">
//                     <button
//                       type="button"
//                       onClick={() => setAllPage(Math.max(1, allPage - 1))}
//                       disabled={allPage === 1}
//                       className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d8] bg-white text-[#626b75] shadow-sm transition hover:border-[#3279B7] hover:text-[#3279B7] disabled:cursor-not-allowed disabled:opacity-30"
//                       aria-label="Previous page"
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </button>

//                     {Array.from({ length: allTotalPages }).map((_, i) => {
//                       const p = i + 1;
//                       if (
//                         p === 1 ||
//                         p === allTotalPages ||
//                         (p >= allPage - 1 && p <= allPage + 1)
//                       ) {
//                         return (
//                           <button
//                             key={i}
//                             type="button"
//                             onClick={() => setAllPage(p)}
//                             className={`h-9 w-9 rounded-full text-[12px] font-bold transition ${
//                               allPage === p
//                                 ? 'bg-[#3279B7] text-white'
//                                 : 'border border-[#efe6d8] bg-white text-[#172b42] hover:border-[#3279B7]'
//                             }`}
//                           >
//                             {p}
//                           </button>
//                         );
//                       } else if (p === allPage - 2 || p === allPage + 2) {
//                         return (
//                           <span key={i} className="px-1 text-xs text-[#626b75]">
//                             …
//                           </span>
//                         );
//                       }
//                       return null;
//                     })}

//                     <button
//                       type="button"
//                       onClick={() => setAllPage(Math.min(allTotalPages, allPage + 1))}
//                       disabled={allPage === allTotalPages}
//                       className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d8] bg-white text-[#626b75] shadow-sm transition hover:border-[#3279B7] hover:text-[#3279B7] disabled:cursor-not-allowed disabled:opacity-30"
//                       aria-label="Next page"
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </section>
//     );
//   };

//   // ============================================================
//   // Individual renderers (fallback when the pair is disabled)
//   // ============================================================
//   const renderJustArrivedAlone = () => {
//     if (homepage.justArrived?.enabled === false) return null;
//     if (!justArrivedList.length) return null;

//     return (
//       <section
//         key="justArrived"
//         className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8"
//       >
//         <div className="mb-5 flex items-end justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-2.5">
//             <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3279B7] to-[#2698D5] shadow-[0_6px_18px_-4px_rgba(50,121,183,0.5)]">
//               <Star size={20} className="text-white" />
//             </div>
//             <div className="min-w-0">
//               <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3279B7]">
//                 Fresh Off the Shelf
//               </p>
//               <h2 className="mt-0.5 text-lg font-extrabold leading-tight text-gray-900 sm:text-xl">
//                 {homepage.justArrived?.title || 'Just Arrived!'}
//               </h2>
//             </div>
//           </div>

//           {justArrivedList.length > JUST_ARRIVED_VISIBLE && (
//             <div className="flex shrink-0 items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={handleJA_Prev}
//                 disabled={!canGoPrevJA}
//                 aria-label="Previous"
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce7ff] bg-white text-[#3279B7] shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#3279B7]"
//               >
//                 <ChevronLeft className="h-4 w-4" />
//               </button>
//               <button
//                 type="button"
//                 onClick={handleJA_Next}
//                 disabled={!canGoNextJA}
//                 aria-label="Next"
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce7ff] bg-white text-[#3279B7] shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#3279B7]"
//               >
//                 <ChevronRight className="h-4 w-4" />
//               </button>
//             </div>
//           )}
//         </div>

//         {/* 3 per row · 6 visible · slides 1 at a time */}
//         <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-3">
//           {justArrivedVisible.map((product) => {
//             const pid = product._id || product.id;
//             return (
//               <JustArrivedListCard
//                 key={pid}
//                 product={product}
//                 isInCart={productsInCart[pid] || false}
//                 onCartStatusChange={onCartStatusChange}
//                 onViewInCart={() => setIsCartOpen(true)}
//               />
//             );
//           })}
//         </div>
//       </section>
//     );
//   };

//   const renderWhyShopAlone = () => {
//     if (homepage.whyShop?.enabled === false) return null;
//     const cards = homepage.whyShop?.cards || [];
//     if (!cards.length) return null;

//     return (
//       <section
//         key="whyShop"
//         className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8"
//       >
//         <div className="mb-4 flex items-center gap-2">
//           <ShieldCheck size={23} className="text-[#3279B7]" />
//           <h2 className="text-base font-extrabold sm:text-lg">
//             {homepage.whyShop?.title || 'Why Shop With Toy Mart?'}
//           </h2>
//         </div>

//         <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
//           {cards.map((card, idx) => (
//             <div
//               key={idx}
//               className="flex items-center gap-2 border-gray-200 sm:border-l sm:px-3"
//             >
//               <span className="shrink-0 text-[27px] leading-none">
//                 {card.icon || '⭐'}
//               </span>
//               <div>
//                 <h3 className="text-[10px] font-extrabold text-gray-800 sm:text-xs">
//                   {card.title}
//                 </h3>
//                 {card.description && (
//                   <p className="mt-0.5 text-[9px] text-gray-500 sm:text-[10px]">
//                     {card.description}
//                   </p>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     );
//   };

//   // ============================================================
//   // COMBINED: Just Arrived (left ~70%) + Why Shop (right ~30%)
//   // ============================================================
//   const renderJustArrivedAndWhyShop = () => {
//     const jaEnabled = homepage.justArrived?.enabled !== false;
//     const wsEnabled = homepage.whyShop?.enabled !== false;
//     const hasJA = jaEnabled && justArrivedList.length > 0;
//     const wsCards = homepage.whyShop?.cards || [];
//     const hasWS = wsEnabled && wsCards.length > 0;

//     if (!hasJA && !hasWS) return null;
//     if (!hasJA) return renderWhyShopAlone();
//     if (!hasWS) return renderJustArrivedAlone();

//     return (
//       <section
//         key="justArrived+whyShop"
//         className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8"
//       >
//         <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
//           {/* LEFT — Just Arrived */}
//           <div className="min-w-0">
//             <div className="flex h-full flex-col rounded-2xl border border-[#dce7ff] bg-gradient-to-br from-[#f8fbff] to-[#edf6ff] p-5 shadow-[0_8px_20px_rgba(27,65,130,0.06)] sm:p-6">
//               <div className="mb-5 flex items-end justify-between gap-3">
//                 <div className="flex min-w-0 items-center gap-2.5">
//                   <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3279B7] to-[#2698D5] shadow-[0_6px_18px_-4px_rgba(50,121,183,0.5)]">
//                     <Star size={20} className="text-white" />
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3279B7]">
//                       Fresh Off the Shelf
//                     </p>
//                     <h2 className="mt-0.5 text-lg font-extrabold leading-tight text-gray-900 sm:text-xl">
//                       {homepage.justArrived?.title || 'Just Arrived!'}
//                     </h2>
//                   </div>
//                 </div>

//                 {justArrivedList.length > JUST_ARRIVED_VISIBLE && (
//                   <div className="flex shrink-0 items-center gap-1.5">
//                     <button
//                       type="button"
//                       onClick={handleJA_Prev}
//                       disabled={!canGoPrevJA}
//                       aria-label="Previous"
//                       className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce7ff] bg-white text-[#3279B7] shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#3279B7]"
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </button>
//                     <button
//                       type="button"
//                       onClick={handleJA_Next}
//                       disabled={!canGoNextJA}
//                       aria-label="Next"
//                       className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce7ff] bg-white text-[#3279B7] shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#3279B7]"
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {/* 3 per row · 6 visible · slides 1 at a time */}
//               {/* 2 columns × 3 rows = 6 cards · slides 1 at a time */}
// <div className="grid flex-1 grid-cols-1 content-start gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-x-4">
//   {justArrivedVisible.map((product) => {
//                   const pid = product._id || product.id;
//                   return (
//                     <JustArrivedListCard
//                       key={pid}
//                       product={product}
//                       isInCart={productsInCart[pid] || false}
//                       onCartStatusChange={onCartStatusChange}
//                       onViewInCart={() => setIsCartOpen(true)}
//                     />
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* RIGHT — Why Shop */}
//           <aside className="min-w-0">
//             <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce7ff] bg-gradient-to-br from-[#eef6ff] to-[#f7faff] p-5 shadow-[0_8px_20px_rgba(27,65,130,0.06)] sm:p-6">
//               <div className="mb-4 flex items-center gap-3 border-b border-[#d6e5fb] pb-4">
//                 <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border-[3px] border-[#55a8ef] text-[#398bd9]">
//                   <ShieldCheck size={22} />
//                 </div>
//                 <h2 className="text-base font-extrabold leading-tight text-gray-900 sm:text-lg">
//                   {homepage.whyShop?.title || 'Why Shop With Toy Mart?'}
//                 </h2>
//               </div>

//               <div className="relative z-10 flex flex-1 flex-col justify-center gap-4">
//                 {wsCards.map((card, idx) => (
//                   <div key={idx} className="flex items-center gap-3">
//                     <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#e3efff] text-2xl leading-none">
//                       {card.icon || '⭐'}
//                     </div>
//                     <div className="min-w-0">
//                       <h3 className="text-sm font-extrabold leading-tight text-gray-900">
//                         {card.title}
//                       </h3>
//                       {card.description && (
//                         <p className="mt-0.5 text-[11px] leading-snug text-gray-600">
//                           {card.description}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <span className="pointer-events-none absolute -bottom-16 -right-12 h-32 w-48 rounded-full bg-[#8ac8ff] opacity-30" />
//             </div>
//           </aside>
//         </div>
//       </section>
//     );
//   };

//   const renderCustomSection = (sec) => {
//     if (!sec || sec.enabled === false) return null;
//     const list = (sec.products || []).map(normalizeProduct).filter(Boolean);
//     if (!list.length) return null;

//     return (
//       <section
//         key={`custom:${sec.id}`}
//         className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8"
//       >
//         <SectionHeading icon={Crown} title={sec.title || 'Collection'} />
//         <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
//           {list.map((product) => {
//             const pid = product._id || product.id;
//             return (
//               <ProductCard
//                 key={pid}
//                 product={product}
//                 isInCart={productsInCart[pid] || false}
//                 onCartStatusChange={onCartStatusChange}
//                 onViewInCart={() => setIsCartOpen(true)}
//               />
//             );
//           })}
//         </div>
//       </section>
//     );
//   };

//   const sectionRenderers = {
//     hero: renderHero,
//     animeUniverse: renderAnimeUniverse,
//     trending: renderTrending,
//     collectionBanners: renderCollectionBanners,
//     allProducts: renderAllProducts,
//   };

//   const customMap = new Map((homepage.customSections || []).map((s) => [s.id, s]));
//   const order = homepage.sectionOrder || [];

//   return (
//     <>
//       <Navbar />
//       {/* <main className="-mt-20 min-h-screen overflow-hidden bg-white text-gray-900"> */}
//       <main className="-mt-20 min-h-screen bg-white text-gray-900">
//         {(() => {
//           const jaEnabled = homepage.justArrived?.enabled !== false;
//           const wsEnabled = homepage.whyShop?.enabled !== false;
//           const jaHasProducts = (homepage.justArrived?.products || []).length > 0;
//           const wsHasCards = (homepage.whyShop?.cards || []).length > 0;
//           const bothPresent =
//             jaEnabled && wsEnabled && jaHasProducts && wsHasCards;

//           let combinedKeyIndex = order.indexOf('justArrivedWhyShop');
//           if (combinedKeyIndex === -1) {
//             const jaIndex = order.indexOf('justArrived');
//             const wsIndex = order.indexOf('whyShop');
//             if (jaIndex !== -1 && wsIndex !== -1) {
//               combinedKeyIndex = Math.min(jaIndex, wsIndex);
//             } else if (jaIndex !== -1) {
//               combinedKeyIndex = jaIndex;
//             } else if (wsIndex !== -1) {
//               combinedKeyIndex = wsIndex;
//             }
//           }
//           const combinedAt =
//             (bothPresent || (!bothPresent && jaEnabled) || (!bothPresent && wsEnabled)) &&
//             combinedKeyIndex !== -1
//               ? combinedKeyIndex
//               : -1;

//           let combinedRendered = false;

//           return order.map((key, i) => {
//             if (i === combinedAt && !combinedRendered) {
//               combinedRendered = true;
//               return (
//                 <div key="justArrived+whyShop">
//                   {renderJustArrivedAndWhyShop()}
//                 </div>
//               );
//             }

//             if (
//               key === 'justArrivedWhyShop' ||
//               key === 'justArrived' ||
//               key === 'whyShop'
//             ) {
//               return null;
//             }

//             if (sectionRenderers[key]) {
//               return <div key={key}>{sectionRenderers[key]()}</div>;
//             }
//             if (key.startsWith('custom:')) {
//               const id = key.replace('custom:', '');
//               const sec = customMap.get(id);
//               if (!sec) return null;
//               return renderCustomSection(sec);
//             }
//             return null;
//           });
//         })()}

//         <div className="relative h-[55px] overflow-hidden bg-[#DDF3FF]">
//           <svg
//             viewBox="0 0 1440 100"
//             preserveAspectRatio="none"
//             className="absolute inset-0 h-full w-full"
//           >
//             <path
//               d="M0,50 C180,110 300,0 480,35 C650,75 760,100 920,45 C1090,-5 1270,10 1440,55 L1440,100 L0,100 Z"
//               fill="#3279B7"
//             />
//           </svg>
//         </div>
//       </main>
//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//       <Footer />
//     </>
//   );
// }


'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Truck, ShieldCheck, Headset, Heart, ShoppingCart,
  ChevronLeft, ChevronRight, ArrowRight, Flame, Star, Box,
  Crown, Zap, Package, Eye, CheckCircle, AlertTriangle,
  Loader2, SlidersHorizontal, X, Search,
} from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CartSidebar from '../components/CartSidebar';
import BuyNowChoiceModal from '../components/BuyNowChoiceModal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// Helpers
// ============================================================
const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};

const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

const detectHasVariants = (product) => {
  if (!product) return false;
  if (product.hasVariants === true) return true;
  if (product.hasVariant === true) return true;
  const variantTypes = Array.isArray(product.variantTypes)
    ? product.variantTypes
    : Array.isArray(product.variantOptions)
      ? product.variantOptions
      : [];
  if (variantTypes.length > 0) return true;
  return Array.isArray(product.variants) && product.variants.length > 0;
};

const normalizeProduct = (p) => {
  if (!p) return null;
  const id = p._id || p.productId || p.id;
  if (!id) return null;
  return {
    ...p,
    _id: id,
    id,
    productName: p.productName || p.name || 'Product',
    slug: p.slug || id,
    regularPrice: p.regularPrice ?? p.price ?? 0,
    discountPrice: p.discountPrice ?? 0,
    stockQuantity: p.stockQuantity ?? 0,
    images:
      p.images && p.images.length
        ? p.images
        : p.image
          ? [{ url: p.image, isPrimary: true }]
          : [],
    categoryName: p.categoryName || '',
    brand: p.brand || '',
    rating: p.rating ?? 0,
    reviewStats: p.reviewStats || { totalReviews: 0, averageRating: 0 },
    animeCategory: p.animeCategory || null,
  };
};

// ============================================================
// ProductCard — vertical grid card
// ============================================================
function ProductCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

  const productId = product?._id || product?.id || 'unknown';
  const productName = product?.productName || product?.name || 'Product';
  const productSlug = product?.slug || productId;
  const regularPrice = Number(product?.regularPrice || product?.price || 0);
  const discountPrice = Number(product?.discountPrice || 0);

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
  const primaryImage = productImages[activeImageIndex] || '/placeholder-product.jpg';
  const hoverImage = productImages[1] || primaryImage;

  const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;

  const hasVariants = detectHasVariants(product);
  const totalVariantStock = hasVariants
    ? (product.variantTypes || []).reduce(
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

  const effectiveStock = hasVariants
    ? totalVariantStock
    : Number(product?.stockQuantity || 0);
  const isOutOfStock = effectiveStock <= 0;
  const rating = product?.rating ? Number(product.rating) : 4.7;
  const reviewCount =
    product?.reviewStats?.totalReviews || product?.reviews?.length || 0;

  useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId || productId === 'unknown') return;
      try {
        const token = localStorage.getItem('token');
        const sessionId = localStorage.getItem('wishlistSessionId');
        if (!token && !sessionId) return;
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        else headers['x-session-id'] = sessionId;
        const response = await fetch(`${API_URL}/api/wishlist/check/${productId}`, {
          headers,
        });
        const data = await response.json();
        if (data.success) setIsLiked(data.data.inWishlist);
      } catch (error) {
        console.error('Wishlist check error:', error);
      }
    };
    fetchWishlistState();
  }, [productId]);

  const handleToggleLike = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (likedLoading) return;
    setLikedLoading(true);
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('wishlistSessionId');
      if (!token && !sessionId) {
        sessionId = `wish_session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
        localStorage.setItem('wishlistSessionId', sessionId);
      }
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;
      const response = await fetch(`${API_URL}/api/wishlist`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('wishlistSessionId', data.sessionId);
        setIsLiked(data.isInWishlist);
        toast.success(data.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist');
        window.dispatchEvent(new Event('wishlist-update'));
      } else {
        toast.error(data.error || 'Failed to update wishlist');
      }
    } catch (error) {
      console.error('Wishlist toggle error:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setLikedLoading(false);
    }
  };

  const handleAddToCart = async (event) => {
    event.preventDefault();
    event.stopPropagation();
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
      const response = await fetch(`${API_URL}/api/cart`, {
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
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const completeBuyNow = async (mode) => {
    if (buyNowLoading) return;
    setBuyNowLoading(true);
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

      const response = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        setIsInCart(true);
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));

        sessionStorage.setItem(
          'buyNow',
          JSON.stringify({ productId, productName, productSlug, ts: Date.now() })
        );

        toast.success('Redirecting to checkout...', { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
      } else {
        toast.error(data.error || 'Failed to buy now', { id: toastId });
      }
    } catch (error) {
      console.error('Buy now error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleBuyNow = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    if (buyNowLoading) return;
    setBuyNowLoading(true);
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

      const response = await fetch(`${API_URL}/api/cart`, { headers });
      const data = await response.json();

      if (!response.ok || !data.success) {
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
    } catch (error) {
      console.error('Buy now cart check error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleViewDetails = (event) => {
    event.preventDefault();
    event.stopPropagation();
    window.location.href = hasVariants
      ? `/product/${productSlug}#variants`
      : `/product/${productSlug}`;
  };

  const handlePrevImage = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) =>
      (prev - 1 + productImages.length) % productImages.length
    );
  };
  const handleNextImage = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev + 1) % productImages.length);
  };

  return (
    <div
      className="group relative overflow-hidden rounded-sm border border-[#E7E5DF] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Discount badge */}
      {discountPercent > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#F0445E] px-2 py-1 text-[9px] font-bold text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Wishlist + quick view */}
      <div className="absolute right-3 top-3 z-30 flex flex-col gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100">
        <button
          type="button"
          onClick={handleToggleLike}
          disabled={likedLoading}
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#777487] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#F0445E] disabled:opacity-60"
        >
          {likedLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Heart
              size={13}
              className={isLiked ? 'fill-[#F0445E] text-[#F0445E]' : ''}
            />
          )}
        </button>

        <button
          type="button"
          onClick={handleViewDetails}
          aria-label="Quick view"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#777487] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#6D28D9]"
        >
          <Eye size={13} />
        </button>
      </div>

      {/* Out of stock overlay */}
      {isOutOfStock && (
        <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
          <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
            Out of Stock
          </span>
        </div>
      )}

      {/* Image */}
      <Link href={`/product/${productSlug}`}>
        <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#F3F1E9] sm:h-40">
          <img
            src={primaryImage}
            alt={productName}
            className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
              isHovered && hasMultipleImages && activeImageIndex === 0
                ? 'opacity-0'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {hasMultipleImages && activeImageIndex === 0 && (
            <img
              src={hoverImage}
              alt={`${productName} alternate`}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0'
              }`}
            />
          )}

          {/* Image navigation arrows */}
          {hasMultipleImages && (
            <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#6D28D9] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#6D28D9] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="px-1 pt-3 text-center">
        <Link href={`/product/${productSlug}`}>
          <h3 className="truncate text-xs font-bold text-[#19152B] sm:text-sm">
            {productName}
          </h3>
        </Link>

        <div className="mt-1 flex items-center justify-center gap-1">
          <div className="flex text-[#F6D329]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={10} className="fill-current" />
            ))}
          </div>
          <span className="text-[9px] text-gray-400">({rating.toFixed(1)})</span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="text-sm font-extrabold text-[#19152B]">
            Tk. {formatPrice(currentPrice)}
          </span>
          {discountPercent > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              Tk. {formatPrice(regularPrice)}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-3 flex items-center gap-1.5">
          {hasVariants ? (
            <button
              type="button"
              onClick={handleViewDetails}
              disabled={isOutOfStock}
              aria-label="Select variant"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F6D329] px-2 py-2 text-[10px] font-bold text-[#19152B] transition hover:bg-[#E5C01D] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
            >
              <CheckCircle size={13} className="shrink-0" />
              Select Variant
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={isOutOfStock || buyNowLoading}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F6D329] px-2 py-2 text-[10px] font-bold text-[#19152B] transition hover:bg-[#E5C01D] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
              >
                {buyNowLoading ? (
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
                    ? 'border border-[#F6D329] bg-[#19152B] text-[#F6D329]'
                    : 'border border-[#19152B] bg-white text-[#19152B] hover:border-[#19152B]'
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
        product={product}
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
  );
}

// ============================================================
// JustArrivedListCard — compact horizontal list card
// ============================================================
function JustArrivedListCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [cartLoading, setCartLoading] = useState(false);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

  const productId = product?._id || product?.id || 'unknown';
  const productName = product?.productName || product?.name || 'Product';
  const productSlug = product?.slug || productId;
  const regularPrice = Number(product?.regularPrice || 0);
  const discountPrice = Number(product?.discountPrice || 0);
  const stockQuantity = Number(product?.stockQuantity || 0);

  const hasVariants = detectHasVariants(product);
  const totalVariantStock = hasVariants
    ? (product.variantTypes || []).reduce(
        (sum, vt) =>
          sum +
          (vt.variants || []).reduce((vSum, v) => {
            if (v.subVariants?.length) {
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
  const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;
  const isOutOfStock = effectiveStock <= 0;
  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;
  const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);

  const image = product?.images?.[0]?.url || product?.image || '/placeholder-product.jpg';
  const animeName =
    product?.animeCategory?.name ||
    product?.animeCategoryName ||
    product?.categoryName ||
    '';

  useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

  const completeBuyNow = async (mode, toastId) => {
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

      const response = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
        setIsInCart(true);
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Redirecting to checkout...', { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
      } else {
        toast.error(data.error || 'Failed', { id: toastId });
      }
    } catch (err) {
      toast.error('Network error', { id: toastId });
    }
  };

  const handleBuyNow = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    if (buyNowLoading) return;
    setBuyNowLoading(true);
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

      const response = await fetch(`${API_URL}/api/cart`, { headers });
      const data = await response.json();
      if (!response.ok || !data.success) {
        toast.error(data.error || 'Failed to check cart', { id: toastId });
        return;
      }
      if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
      toast.dismiss(toastId);

      if (data.data?.items?.length > 0) {
        setShowBuyNowChoice(true);
        return;
      }
      await completeBuyNow('only', toastId);
    } catch (error) {
      console.error('Buy now error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleAddToCart = async (event) => {
    event.preventDefault();
    event.stopPropagation();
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
      const response = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
        toast.success('Added to cart!', { id: toastId });
        setIsInCart(true);
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const handleDetails = (event) => {
    event.preventDefault();
    event.stopPropagation();
    window.location.href = hasVariants
      ? `/product/${productSlug}#variants`
      : `/product/${productSlug}`;
  };

  return (
    <div className="group relative flex overflow-hidden rounded-md border border-[#E7E5DF] bg-gradient-to-br from-[#F3F1E9] to-[#F3F1E9] shadow-[0_2px_6px_rgba(120,90,40,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#e3d5bf] hover:shadow-[0_12px_28px_-10px_rgba(50,121,183,0.18),0_6px_16px_-8px_rgba(120,90,40,0.12)]">
      <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#F6D329] via-[#6D28D9] to-[#F6D329] transition-transform duration-500 ease-out group-hover:scale-x-100" />

      {/* IMAGE (left) */}
      <Link
        href={`/product/${productSlug}`}
        className="relative h-[72px] w-[72px] flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#F3F1E9] to-[#F3F1E9] sm:h-[84px] sm:w-[84px]"
      >
        <Image
          src={image}
          alt={productName}
          fill
          sizes="84px"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.07]"
          quality={90}
        />

        <span className="absolute left-1 top-1 z-10 rounded-full bg-[#6D28D9] px-1.5 py-[1px] text-[8px] font-black text-white shadow">
          NEW
        </span>
        {discountPercent > 0 && (
          <span className="absolute bottom-1 left-1 z-10 rounded-full bg-gradient-to-r from-[#F0445E] to-[#D92D48] px-1.5 py-[1px] text-[8px] font-bold text-white">
            -{discountPercent}%
          </span>
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
            <span className="rounded-full bg-[#252525] px-1.5 py-[1px] text-[8px] font-semibold text-white">
              Out
            </span>
          </div>
        )}
      </Link>

      {/* RIGHT — details + buttons */}
      <div className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 sm:gap-3 sm:px-3">
        <div className="min-w-0 flex-1">
          <Link href={`/product/${productSlug}`}>
            <h3 className="line-clamp-1 text-[11px] font-extrabold leading-tight text-[#19152B] transition-colors group-hover:text-[#6D28D9] sm:text-xs">
              {productName}
            </h3>
          </Link>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            {animeName && (
              <span className="inline-flex items-center rounded-full bg-[#6D28D9]/10 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wide text-[#6D28D9] sm:text-[9px]">
                {animeName}
              </span>
            )}
            <span className="text-[11px] font-extrabold tracking-tight text-[#19152B] sm:text-xs">
              <span className="text-[8px] font-semibold text-[#777487] sm:text-[9px]">
                Tk.
              </span>{' '}
              {formatPrice(currentPrice)}
            </span>
            {discountPercent > 0 && (
              <span className="text-[8px] text-gray-400 line-through sm:text-[9px]">
                Tk. {formatPrice(regularPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-shrink-0 flex-col items-end gap-1">
          {hasVariants ? (
            <button
              type="button"
              onClick={handleDetails}
              disabled={isOutOfStock}
              className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#F6D329] px-2 py-1 text-[9px] font-bold text-[#19152B] shadow-[0_3px_8px_-2px_rgba(246,211,41,0.4)] transition-all hover:scale-105 hover:bg-[#E5C01D] disabled:cursor-not-allowed disabled:opacity-50 sm:px-2.5 sm:text-[10px]"
            >
              <CheckCircle className="h-2.5 w-2.5" />
              Variant
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={isOutOfStock || buyNowLoading}
              className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#F6D329] px-2 py-1 text-[9px] font-bold text-[#19152B] shadow-[0_3px_8px_-2px_rgba(246,211,41,0.4)] transition-all hover:scale-105 hover:bg-[#E5C01D] disabled:cursor-not-allowed disabled:opacity-50 sm:px-2.5 sm:text-[10px]"
            >
              {buyNowLoading ? (
                <Loader2 className="h-2.5 w-2.5 animate-spin" />
              ) : (
                <>
                  <Zap className="h-2.5 w-2.5" />
                  Buy Now
                </>
              )}
            </button>
          )}

          {!hasVariants && (
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock || cartLoading}
              aria-label={isInCart ? 'View in cart' : 'Add to cart'}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-[3px] text-[8px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50 sm:text-[9px] ${
                isInCart
                  ? 'border border-[#F6D329] bg-[#19152B] text-[#F6D329]'
                  : 'border border-[#19152B] bg-white text-[#19152B] hover:border-[#19152B]'
              }`}
            >
              {cartLoading ? (
                <Loader2 className="h-2.5 w-2.5 animate-spin" />
              ) : (
                <ShoppingCart className="h-2.5 w-2.5" />
              )}
              {isInCart ? 'In Cart' : 'Add'}
            </button>
          )}
        </div>
      </div>

      {showBuyNowChoice && (
        <BuyNowChoiceModal
          isOpen={showBuyNowChoice}
          product={product}
          onClose={() => setShowBuyNowChoice(false)}
          onBuyOnlyThis={() => {
            setShowBuyNowChoice(false);
            completeBuyNow('only', null);
          }}
          onBuyAllWithCart={() => {
            setShowBuyNowChoice(false);
            completeBuyNow('all', null);
          }}
        />
      )}
    </div>
  );
}

// ============================================================
// Section heading
// ============================================================
function SectionHeading({ icon: Icon, title, subtitle, link, linkText, onLinkClick }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <Icon size={27} className="shrink-0 text-[#6D28D9]" />
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold leading-tight text-[#19152B] sm:text-xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-gray-500 sm:text-xs">{subtitle}</p>
          )}
        </div>
      </div>

      {onLinkClick ? (
        <button
          type="button"
          onClick={onLinkClick}
          className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#6D28D9] transition hover:text-[#19152B]"
        >
          {linkText || 'View All'}
          <ArrowRight size={15} />
        </button>
      ) : (
        link && (
          <Link
            href={link}
            className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#6D28D9] transition hover:text-[#19152B]"
          >
            {linkText || 'View All'}
            <ArrowRight size={15} />
          </Link>
        )
      )}
    </div>
  );
}

// ============================================================
// Collection Promo Banner Carousel (4s auto-rotate)
// ============================================================
function CollectionPromoBanner({ banners }) {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);
  const count = banners.length;

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (count > 1) {
      timerRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % count);
      }, 4000);
    }
  }, [count]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  const go = (dir) => {
    setActive((prev) => (prev + dir + count) % count);
    resetTimer();
  };

  if (!banners?.length) return null;
  const b = banners[active] || banners[0];
  const hasText = Boolean(
    b.tagline ||
      b.title ||
      b.titleHighlight ||
      b.description ||
      b.text ||
      (b.buttonLabel && b.buttonLink)
  );

  return (
    <div className="relative">
      {/* Banner — FIXED height across all viewports so text/button never changes it */}
      <div
        className="relative flex h-[170px] items-center overflow-hidden rounded-2xl bg-[#19152B] bg-cover bg-center px-5 py-4 sm:h-[190px] sm:px-8 lg:h-[210px] lg:px-12"
        style={{
          backgroundImage: b.mediaUrl
            ? `url('${b.mediaUrl}')`
            : "url('/images/action-figures/collection-banner.jpg')",
        }}
      >
        {hasText && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#19152B] via-[#19152B]/90 to-transparent" />
        )}

        {hasText && (
          <div className="relative z-10 flex h-full max-w-[400px] flex-col justify-center text-white">
            {b.tagline && (
              <span className="mb-2 inline-block w-fit rounded-full bg-[#FFD52D] px-3 py-1 text-[10px] font-black text-[#19152B]">
                {b.tagline}
              </span>
            )}
            {(b.title || b.titleHighlight) && (
              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                {b.title && <span className="block">{b.title}</span>}
                {b.titleHighlight && (
                  <span className="block text-[#FFD52D]">{b.titleHighlight}</span>
                )}
              </h2>
            )}
            {!b.title && !b.titleHighlight && b.text && (
              <h2 className="text-2xl font-black leading-tight sm:text-3xl">{b.text}</h2>
            )}
            {b.description && (
              <p className="mt-2 line-clamp-2 max-w-[320px] text-[10px] leading-relaxed text-white/90 sm:text-xs">
                {b.description}
              </p>
            )}
            {b.buttonLabel && b.buttonLink && (
              <Link
                href={b.buttonLink}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#FFD52D] px-4 py-2 text-[10px] font-extrabold text-[#19152B] transition hover:scale-105"
              >
                {b.buttonLabel}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        )}

        {/* Dots — inside at bottom center */}
        {count > 1 && (
          <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActive(idx);
                  resetTimer();
                }}
                aria-label={`Go to banner ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === active ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Arrows — just outside the banner edge, small gap, no bg */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous banner"
            className="absolute -left-6 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#6D28D9] transition hover:scale-110 hover:text-[#19152B] active:scale-95 sm:-left-7 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next banner"
            className="absolute -right-6 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#6D28D9] transition hover:scale-110 hover:text-[#19152B] active:scale-95 sm:-right-7 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
          </button>
        </>
      )}
    </div>
  );
}

// ============================================================
// Hero Section
// ============================================================
function HeroSection({ hero }) {
  if (!hero?.enabled) return null;
  const media = hero.mediaUrl;
  const mediaType = hero.mediaType;

  const hasText = Boolean(
    hero.tagline ||
      hero.title ||
      hero.titleHighlight ||
      hero.description ||
      hero.text ||
      (hero.buttonLabel && hero.buttonLink)
  );

  return (
    <section className="relative isolate min-h-[260px] overflow-hidden bg-[#19152B] sm:min-h-[300px] lg:min-h-[340px]">
      {mediaType === 'video' && media ? (
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src={media}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: media
              ? `url('${media}')`
              : "url('/images/action-hero.webp')",
          }}
        />
      )}

      {hasText && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#19152B] via-[#19152B]/90 to-transparent" />
      )}

      {hasText && (
        <div className="mx-auto flex min-h-[260px] max-w-[1500px] items-center px-5 py-10 sm:min-h-[300px] sm:px-8 lg:min-h-[340px] lg:px-12">
          <div className="max-w-[480px] text-white">
            {hero.tagline && (
              <span className="inline-block rounded-full bg-[#F6D329] px-4 py-1.5 text-[10px] font-black text-[#19152B] sm:text-xs">
                {hero.tagline}
              </span>
            )}

            {(hero.title || hero.titleHighlight || hero.text) && (
              <h1 className="mt-3 text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                {hero.title && <span>{hero.title} </span>}
                {hero.titleHighlight && (
                  <span className="block text-[#FFD52D]">{hero.titleHighlight}</span>
                )}
                {!hero.title && !hero.titleHighlight && hero.text && (
                  <span>{hero.text}</span>
                )}
              </h1>
            )}

            {hero.description && (
              <p className="mt-3 max-w-[350px] text-xs leading-relaxed text-white/90 sm:text-sm">
                {hero.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              {hero.buttonLabel && hero.buttonLink && (
                <Link
                  href={hero.buttonLink}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F6D329] to-[#E5C01D] px-5 py-2.5 text-[11px] font-bold text-[#19152B] shadow-lg transition hover:scale-105"
                >
                  {hero.buttonLabel}
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================
// Main Page
// ============================================================
export default function ActionFiguresPage() {
  const [homepage, setHomepage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [homepageLoading, setHomepageLoading] = useState(true);
  const [homepageError, setHomepageError] = useState('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);
  const arrivalRef = useRef(null);
  const allSectionRef = useRef(null);

  const [mobileStartIndex, setMobileStartIndex] = useState(0);
  const mobileItemsPerView = 2;

  // Just Arrived carousel — 6 per page
  const [justArrivedStart, setJustArrivedStart] = useState(0);
  const JUST_ARRIVED_VISIBLE = 6;

  const [selectedAnime, setSelectedAnime] = useState([]);
  const [minPriceInput, setMinPriceInput] = useState('');
  const [maxPriceInput, setMaxPriceInput] = useState('');
  const [appliedPrice, setAppliedPrice] = useState({ min: '', max: '' });
  const [allPage, setAllPage] = useState(1);
  const ALL_ITEMS_PER_PAGE = 15;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      setHomepageLoading(true);
      setHomepageError('');
      try {
        const [hpRes, catRes] = await Promise.all([
          fetch(`${API_URL}/api/action-figure/homepage`),
          fetch(`${API_URL}/api/anime-categories`),
        ]);

        const hpJson = await hpRes.json();
        if (hpJson.success && hpJson.data) {
          setHomepage(hpJson.data);
        } else {
          setHomepageError(hpJson.error || 'Failed to load homepage');
        }

        const catJson = await catRes.json();
        if (catJson.success && Array.isArray(catJson.data)) {
          setCategories(catJson.data);
        }
      } catch (err) {
        console.error('Homepage load error:', err);
        setHomepageError('Failed to load homepage');
      } finally {
        setHomepageLoading(false);
      }
    };
    fetchAll();
  }, []);

  const checkCartStatus = useCallback(async (productsList) => {
    if (!productsList || productsList.length === 0) return;
    const productIds = productsList.map((p) => p._id || p.id).filter(Boolean);
    if (productIds.length === 0) return;

    const token = localStorage.getItem('token');
    const sessionId = localStorage.getItem('cartSessionId');

    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    else if (sessionId) headers['x-session-id'] = sessionId;
    else {
      const empty = {};
      productIds.forEach((id) => (empty[id] = false));
      setProductsInCart(empty);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/cart/check-status`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds }),
      });
      const data = await response.json();
      if (data.success) setProductsInCart(data.data);
    } catch (err) {
      console.error('Error checking cart status:', err);
    }
  }, []);

  const getTrendingList = useMemo(
    () => (homepage?.trending?.products || []).map(normalizeProduct).filter(Boolean),
    [homepage]
  );
  const getJustArrivedList = useMemo(
    () => (homepage?.justArrived?.products || []).map(normalizeProduct).filter(Boolean),
    [homepage]
  );
  const getAllProductsList = useMemo(
    () => (homepage?.allProducts?.products || []).map(normalizeProduct).filter(Boolean),
    [homepage]
  );

  const allKnownProducts = useMemo(() => {
    if (!homepage) return [];
    const map = new Map();
    [
      ...getTrendingList,
      ...getJustArrivedList,
      ...getAllProductsList,
      ...(homepage.customSections || []).flatMap((s) =>
        (s.products || []).map(normalizeProduct).filter(Boolean)
      ),
    ].forEach((p) => {
      if (p?._id) map.set(p._id, p);
    });
    return Array.from(map.values());
  }, [homepage, getTrendingList, getJustArrivedList, getAllProductsList]);

  useEffect(() => {
    if (allKnownProducts.length) checkCartStatus(allKnownProducts);
  }, [allKnownProducts, checkCartStatus]);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (allKnownProducts.length) checkCartStatus(allKnownProducts);
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [allKnownProducts, checkCartStatus]);

  const allProductPool = useMemo(() => {
    const base = getAllProductsList;
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (p) =>
        (p.productName || p.name || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    );
  }, [getAllProductsList, search]);

  const allFiltered = useMemo(() => {
    let list = allProductPool;

    if (selectedAnime.length > 0) {
      list = list.filter((p) => {
        const animeId = p.animeCategory?._id || p.animeCategory || p.animeCategoryId;
        if (animeId && selectedAnime.includes(String(animeId))) return true;
        return false;
      });
    }

    const min = appliedPrice.min ? Number(appliedPrice.min) : 0;
    const max = appliedPrice.max ? Number(appliedPrice.max) : Infinity;
    list = list.filter((p) => {
      const dp = Number(p.discountPrice) || 0;
      const rp = Number(p.regularPrice) || 0;
      const price = dp > 0 && dp < rp ? dp : rp;
      return price >= min && price <= max;
    });

    return list;
  }, [allProductPool, selectedAnime, appliedPrice]);

  const allTotalPages = Math.max(1, Math.ceil(allFiltered.length / ALL_ITEMS_PER_PAGE));
  const allPaginated = allFiltered.slice(
    (allPage - 1) * ALL_ITEMS_PER_PAGE,
    allPage * ALL_ITEMS_PER_PAGE
  );

  useEffect(() => {
    setAllPage(1);
  }, [selectedAnime, appliedPrice, search]);

  const trendingList = useMemo(() => {
    if (!search.trim()) return getTrendingList;
    const q = search.toLowerCase();
    return getTrendingList.filter(
      (p) =>
        (p.productName || p.name || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    );
  }, [getTrendingList, search]);

  const itemsPerRow = 6;
  const totalPages = Math.ceil(trendingList.length / itemsPerRow);
  const currentProducts = trendingList.slice(
    currentIndex * itemsPerRow,
    (currentIndex + 1) * itemsPerRow
  );

  useEffect(() => {
    setCurrentIndex(0);
    setMobileStartIndex(0);
  }, [homepage]);

  const handleNext = () => {
    if (currentIndex < totalPages - 1) {
      setCurrentIndex(currentIndex + 1);
      if (isMobile && containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      if (isMobile && containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleMobileNext = () => {
    const maxStart = Math.max(0, trendingList.length - mobileItemsPerView);
    if (mobileStartIndex < maxStart) {
      setMobileStartIndex(Math.min(mobileStartIndex + mobileItemsPerView, maxStart));
    }
  };
  const handleMobilePrev = () => {
    if (mobileStartIndex > 0) {
      setMobileStartIndex(Math.max(mobileStartIndex - mobileItemsPerView, 0));
    }
  };
  const mobileVisibleProducts = trendingList.slice(
    mobileStartIndex,
    mobileStartIndex + mobileItemsPerView
  );

  const justArrivedList = useMemo(() => {
    if (!search.trim()) return getJustArrivedList;
    const q = search.toLowerCase();
    return getJustArrivedList.filter(
      (p) =>
        (p.productName || p.name || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    );
  }, [getJustArrivedList, search]);

  // Just Arrived carousel helpers
  const justArrivedMaxStart = Math.max(
    0,
    justArrivedList.length - JUST_ARRIVED_VISIBLE
  );
  const canGoPrevJA = justArrivedStart > 0;
  const canGoNextJA = justArrivedStart < justArrivedMaxStart;
  const justArrivedVisible = justArrivedList.slice(
    justArrivedStart,
    justArrivedStart + JUST_ARRIVED_VISIBLE
  );
  const handleJA_Prev = () =>
    setJustArrivedStart((s) => Math.max(0, s - 1));
  const handleJA_Next = () =>
    setJustArrivedStart((s) => Math.min(justArrivedMaxStart, s + 1));

  useEffect(() => {
    setJustArrivedStart(0);
  }, [justArrivedList.length]);

  const toggleAnimeCategory = (id) => {
    setSelectedAnime((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const applyPriceRange = () => {
    setAppliedPrice({ min: minPriceInput, max: maxPriceInput });
  };
  const clearPriceRange = () => {
    setMinPriceInput('');
    setMaxPriceInput('');
    setAppliedPrice({ min: '', max: '' });
  };
  const clearAllFilters = () => {
    setSelectedAnime([]);
    clearPriceRange();
  };

  const handleAnimeTileClick = (catId) => {
    setSelectedAnime([catId]);
    setTimeout(() => {
      allSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const universes = useMemo(() => {
    const counts = new Map(
      (homepage?.animeUniverses || []).map((u) => [String(u.id), u.productCount || 0])
    );
    return categories.map((c) => ({
      id: c._id,
      name: c.name,
      image: c.image?.url || '',
      productCount: counts.get(String(c._id)) || 0,
    }));
  }, [homepage, categories]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
  const showMobilePrev = mobileStartIndex > 0;
  const showMobileNext = mobileStartIndex + mobileItemsPerView < trendingList.length;

  if (homepageLoading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#FFFDF5]">
          <div className="flex min-h-[60vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#6D28D9]" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!homepage) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#FFFDF5]">
          <div className="mx-auto max-w-[1500px] px-4 py-16 text-center text-sm text-gray-500">
            {homepageError || 'Unable to load action figures.'}
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const renderHero = () => <HeroSection key="hero" hero={homepage.hero} />;

  const renderAnimeUniverse = () => {
    if (homepage.animeUniverse?.enabled === false) return null;
    if (!universes.length) return null;
    return (
      <section
        key="animeUniverse"
        className="mx-auto max-w-[1500px] px-4 pb-5 pt-5 sm:px-6 lg:px-8"
      >
        <SectionHeading
          icon={Zap}
          title={homepage.animeUniverse?.title || 'Shop by Anime Universe'}
          linkText="Explore All"
          onLinkClick={() => {
            clearAllFilters();
            allSectionRef.current?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
        />
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide sm:gap-3">
          {universes.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleAnimeTileClick(cat.id)}
              className="group relative h-[115px] w-[115px] shrink-0 overflow-hidden rounded-xl bg-gray-100 shadow-sm sm:h-[140px] sm:w-[140px]"
            >
              {cat.image ? (
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F6D329] to-[#4C1D95] text-white">
                  <Box size={36} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="absolute bottom-2 left-1 right-1 text-center text-[11px] font-black leading-tight text-white drop-shadow-md sm:text-xs">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>
    );
  };

  const renderTrending = () => {
    if (homepage.trending?.enabled === false) return null;
    if (!trendingList.length) return null;

    return (
      <section
        key="trending"
        className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          icon={Flame}
          title={homepage.trending?.title || 'Trending Figures'}
          subtitle={homepage.trending?.description || ''}
        />

        <div ref={containerRef} className="relative">
          {totalPages > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous products"
              className={`absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#E7E5DF] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
                currentIndex > 0
                  ? 'hover:border-[#F6D329] hover:bg-[#F6D329] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <div className="hidden md:block">
            <div className={`grid ${gridCols} gap-2.5 sm:gap-3`}>
              {currentProducts.map((product) => {
                const pid = product._id || product.id;
                return (
                  <ProductCard
                    key={pid}
                    product={product}
                    isInCart={productsInCart[pid] || false}
                    onCartStatusChange={onCartStatusChange}
                    onViewInCart={() => setIsCartOpen(true)}
                  />
                );
              })}
            </div>
          </div>

          <div className="md:hidden">
            <div className="flex gap-2.5 overflow-hidden">
              {mobileVisibleProducts.map((product) => {
                const pid = product._id || product.id;
                return (
                  <div key={pid} className="w-[48%] flex-shrink-0">
                    <ProductCard
                      product={product}
                      isInCart={productsInCart[pid] || false}
                      onCartStatusChange={onCartStatusChange}
                      onViewInCart={() => setIsCartOpen(true)}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {totalPages > 1 && (
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === totalPages - 1}
              aria-label="Next products"
              className={`absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#E7E5DF] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
                currentIndex < totalPages - 1
                  ? 'hover:border-[#F6D329] hover:bg-[#F6D329] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {totalPages > 1 && (
            <div className="mt-4 hidden items-center justify-center gap-1.5 md:flex">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to page ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-6 bg-gradient-to-r from-[#F6D329] to-[#6D28D9]'
                      : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}

          {isMobile && trendingList.length > mobileItemsPerView && (
            <div className="mt-3 flex items-center justify-center gap-4 md:hidden">
              <button
                onClick={handleMobilePrev}
                disabled={!showMobilePrev}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#19152B] shadow-sm transition hover:bg-[#F6D329] hover:text-[#19152B] disabled:opacity-30"
                aria-label="Previous products"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {Array.from({
                  length: Math.ceil(trendingList.length / mobileItemsPerView),
                }).map((_, index) => {
                  const isActive =
                    Math.floor(mobileStartIndex / mobileItemsPerView) === index;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        const newStart = index * mobileItemsPerView;
                        setMobileStartIndex(
                          Math.min(newStart, trendingList.length - mobileItemsPerView)
                        );
                      }}
                      aria-label={`Go to page ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-gradient-to-r from-[#F6D329] to-[#6D28D9]'
                          : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  );
                })}
              </div>
              <button
                onClick={handleMobileNext}
                disabled={!showMobileNext}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#19152B] shadow-sm transition hover:bg-[#F6D329] hover:text-[#19152B] disabled:opacity-30"
                aria-label="Next products"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    );
  };

  const renderCollectionBanners = () => {
    if (homepage.collectionBanners?.enabled === false) return null;
    const banners = homepage.collectionBanners?.banners || [];
    if (!banners.length) return null;
    return (
      <section
        key="collectionBanners"
        className="mx-auto max-w-[1500px] px-4 py-3 sm:px-6 lg:px-8"
      >
        <CollectionPromoBanner banners={banners} />
      </section>
    );
  };

  const renderAllProducts = () => {
    if (homepage.allProducts?.enabled === false) return null;

    return (
      <section
        key="allProducts"
        ref={allSectionRef}
        className="mx-auto max-w-[1500px] scroll-mt-24 px-4 py-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          icon={Box}
          title={homepage.allProducts?.title || 'All Action Figures'}
          subtitle={`${allFiltered.length} figure${
            allFiltered.length === 1 ? '' : 's'
          } available`}
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-16 rounded-sm border border-[#E7E5DF] bg-[#F3F1E9] p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#19152B]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#6D28D9]" />
                  Filters
                </h3>
                {(selectedAnime.length > 0 ||
                  appliedPrice.min ||
                  appliedPrice.max) && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-[10px] font-semibold text-[#F0445E] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="mb-5">
                <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#777487]">
                  Anime Category
                </h4>
                <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
                  {categories.length === 0 ? (
                    <p className="text-[11px] text-[#777487]">No categories</p>
                  ) : (
                    categories.map((cat) => (
                      <label
                        key={cat._id}
                        className="flex cursor-pointer items-center gap-2 py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={selectedAnime.includes(cat._id)}
                          onChange={() => toggleAnimeCategory(cat._id)}
                          className="h-4 w-4 rounded"
                          style={{ accentColor: '#6D28D9' }}
                        />
                        <span className="text-[12px] text-[#19152B]">
                          {cat.name}
                        </span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              <div className="border-t border-[#E7E5DF] pt-4">
                <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#777487]">
                  Price Range
                </h4>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={minPriceInput}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPriceInput(v);
                    }}
                    placeholder="Min"
                    className="w-full rounded-lg border border-[#E7E5DF] bg-white px-2 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/30"
                  />
                  <span className="text-[#777487]">—</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={maxPriceInput}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
                    }}
                    placeholder="Max"
                    className="w-full rounded-lg border border-[#E7E5DF] bg-white px-2 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/30"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyPriceRange}
                  disabled={!minPriceInput && !maxPriceInput}
                  className="mt-2 w-full rounded-lg bg-[#F6D329] py-1.5 text-[12px] font-semibold text-[#19152B] transition hover:bg-[#E5C01D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Apply
                </button>

                {(appliedPrice.min || appliedPrice.max) && (
                  <div className="mt-2 flex items-center justify-between rounded-lg border border-[#E7E5DF] bg-white p-2">
                    <span className="text-[11px] font-medium text-[#19152B]">
                      Tk {appliedPrice.min || '0'} — Tk {appliedPrice.max || '∞'}
                    </span>
                    <button
                      type="button"
                      onClick={clearPriceRange}
                      className="text-[#19152B] hover:text-[#F0445E]"
                      aria-label="Clear price"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            {(selectedAnime.length > 0 ||
              appliedPrice.min ||
              appliedPrice.max) && (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-[#777487]">
                  Active:
                </span>
                {selectedAnime.map((id) => {
                  const cat = categories.find((c) => c._id === id);
                  if (!cat) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleAnimeCategory(id)}
                      className="group flex items-center gap-1.5 rounded-full border border-[#F6D329] bg-white px-2.5 py-1 text-[11px] text-[#F6D329] hover:opacity-80"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <X className="h-3 w-3" />
                    </button>
                  );
                })}
                {(appliedPrice.min || appliedPrice.max) && (
                  <button
                    type="button"
                    onClick={clearPriceRange}
                    className="group flex items-center gap-1.5 rounded-full border border-[#F6D329] bg-white px-2.5 py-1 text-[11px] text-[#F6D329] hover:opacity-80"
                  >
                    <span className="font-medium">
                      Tk {appliedPrice.min || '0'} — {appliedPrice.max || '∞'}
                    </span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[11px] text-[#777487] underline hover:text-[#F6D329]"
                >
                  Clear all
                </button>
              </div>
            )}

            {allPaginated.length === 0 ? (
              <div className="rounded-2xl border border-[#E7E5DF] bg-[#F3F1E9] py-16 text-center">
                <Package className="mx-auto mb-3 h-12 w-12 text-[#777487]" />
                <p className="mb-3 text-sm text-[#777487]">
                  No figures match your filters.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-full bg-[#F6D329] px-4 py-1.5 text-xs font-semibold text-[#19152B] hover:bg-[#E5C01D]"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-5">
                  {allPaginated.map((product) => {
                    const pid = product._id || product.id;
                    return (
                      <ProductCard
                        key={pid}
                        product={product}
                        isInCart={productsInCart[pid] || false}
                        onCartStatusChange={onCartStatusChange}
                        onViewInCart={() => setIsCartOpen(true)}
                      />
                    );
                  })}
                </div>

                {allTotalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-1.5 border-t border-[#E7E5DF] pt-5">
                    <button
                      type="button"
                      onClick={() => setAllPage(Math.max(1, allPage - 1))}
                      disabled={allPage === 1}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#777487] shadow-sm transition hover:border-[#F6D329] hover:text-[#F6D329] disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    {Array.from({ length: allTotalPages }).map((_, i) => {
                      const p = i + 1;
                      if (
                        p === 1 ||
                        p === allTotalPages ||
                        (p >= allPage - 1 && p <= allPage + 1)
                      ) {
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setAllPage(p)}
                            className={`h-9 w-9 rounded-full text-[12px] font-bold transition ${
                              allPage === p
                                ? 'bg-[#F6D329] text-[#19152B]'
                                : 'border border-[#E7E5DF] bg-white text-[#19152B] hover:border-[#F6D329]'
                            }`}
                          >
                            {p}
                          </button>
                        );
                      } else if (p === allPage - 2 || p === allPage + 2) {
                        return (
                          <span key={i} className="px-1 text-xs text-[#777487]">
                            …
                          </span>
                        );
                      }
                      return null;
                    })}

                    <button
                      type="button"
                      onClick={() => setAllPage(Math.min(allTotalPages, allPage + 1))}
                      disabled={allPage === allTotalPages}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#777487] shadow-sm transition hover:border-[#F6D329] hover:text-[#F6D329] disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Next page"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    );
  };

  // ============================================================
  // Individual renderers (fallback when the pair is disabled)
  // ============================================================
  const renderJustArrivedAlone = () => {
    if (homepage.justArrived?.enabled === false) return null;
    if (!justArrivedList.length) return null;

    return (
      <section
        key="justArrived"
        className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex items-end justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F6D329] to-[#E5C01D] shadow-[0_6px_18px_-4px_rgba(50,121,183,0.5)]">
              <Star size={20} className="text-[#19152B]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#19152B]">
                Fresh Off the Shelf
              </p>
              <h2 className="mt-0.5 text-lg font-extrabold leading-tight text-[#19152B] sm:text-xl">
                {homepage.justArrived?.title || 'Just Arrived!'}
              </h2>
            </div>
          </div>

          {justArrivedList.length > JUST_ARRIVED_VISIBLE && (
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleJA_Prev}
                disabled={!canGoPrevJA}
                aria-label="Previous"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#6D28D9] shadow-sm transition hover:bg-[#6D28D9] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#6D28D9]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleJA_Next}
                disabled={!canGoNextJA}
                aria-label="Next"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#6D28D9] shadow-sm transition hover:bg-[#6D28D9] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#6D28D9]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-3">
          {justArrivedVisible.map((product) => {
            const pid = product._id || product.id;
            return (
              <JustArrivedListCard
                key={pid}
                product={product}
                isInCart={productsInCart[pid] || false}
                onCartStatusChange={onCartStatusChange}
                onViewInCart={() => setIsCartOpen(true)}
              />
            );
          })}
        </div>
      </section>
    );
  };

  const renderWhyShopAlone = () => {
    if (homepage.whyShop?.enabled === false) return null;
    const cards = homepage.whyShop?.cards || [];
    if (!cards.length) return null;

    return (
      <section
        key="whyShop"
        className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8"
      >
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck size={23} className="text-[#6D28D9]" />
          <h2 className="text-base font-extrabold text-[#19152B] sm:text-lg">
            {homepage.whyShop?.title || 'Why Shop With Toy Mart?'}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 border-gray-200 sm:border-l sm:px-3"
            >
              <span className="shrink-0 text-[27px] leading-none">
                {card.icon || '⭐'}
              </span>
              <div>
                <h3 className="text-[10px] font-extrabold text-[#19152B] sm:text-xs">
                  {card.title}
                </h3>
                {card.description && (
                  <p className="mt-0.5 text-[9px] text-gray-500 sm:text-[10px]">
                    {card.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  // ============================================================
  // COMBINED: Just Arrived (left ~70%) + Why Shop (right ~30%)
  // ============================================================
  const renderJustArrivedAndWhyShop = () => {
    const jaEnabled = homepage.justArrived?.enabled !== false;
    const wsEnabled = homepage.whyShop?.enabled !== false;
    const hasJA = jaEnabled && justArrivedList.length > 0;
    const wsCards = homepage.whyShop?.cards || [];
    const hasWS = wsEnabled && wsCards.length > 0;

    if (!hasJA && !hasWS) return null;
    if (!hasJA) return renderWhyShopAlone();
    if (!hasWS) return renderJustArrivedAlone();

    return (
      <section
        key="justArrived+whyShop"
        className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
          {/* LEFT — Just Arrived */}
          <div className="min-w-0">
            <div className="flex h-full flex-col rounded-2xl border border-[#E7E5DF] bg-gradient-to-br from-[#FFFDF5] to-[#F3F1E9] p-5 shadow-[0_8px_20px_rgba(27,65,130,0.06)] sm:p-6">
              <div className="mb-5 flex items-end justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F6D329] to-[#E5C01D] shadow-[0_6px_18px_-4px_rgba(50,121,183,0.5)]">
                    <Star size={20} className="text-[#19152B]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#19152B]">
                      Fresh Off the Shelf
                    </p>
                    <h2 className="mt-0.5 text-lg font-extrabold leading-tight text-[#19152B] sm:text-xl">
                      {homepage.justArrived?.title || 'Just Arrived!'}
                    </h2>
                  </div>
                </div>

                {justArrivedList.length > JUST_ARRIVED_VISIBLE && (
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleJA_Prev}
                      disabled={!canGoPrevJA}
                      aria-label="Previous"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#6D28D9] shadow-sm transition hover:bg-[#6D28D9] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#6D28D9]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleJA_Next}
                      disabled={!canGoNextJA}
                      aria-label="Next"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5DF] bg-white text-[#6D28D9] shadow-sm transition hover:bg-[#6D28D9] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#6D28D9]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid flex-1 grid-cols-1 content-start gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-x-4">
                {justArrivedVisible.map((product) => {
                  const pid = product._id || product.id;
                  return (
                    <JustArrivedListCard
                      key={pid}
                      product={product}
                      isInCart={productsInCart[pid] || false}
                      onCartStatusChange={onCartStatusChange}
                      onViewInCart={() => setIsCartOpen(true)}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — Why Shop */}
          <aside className="min-w-0">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#29233F] bg-gradient-to-br from-[#19152B] to-[#29233F] p-5 text-white shadow-[0_8px_20px_rgba(25,21,43,0.16)] sm:p-6">
              <div className="mb-4 flex items-center gap-3 border-b border-white/15 pb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border-[3px] border-[#6D28D9] text-[#6D28D9]">
                  <ShieldCheck size={22} />
                </div>
                <h2 className="text-base font-extrabold leading-tight text-white sm:text-lg">
                  {homepage.whyShop?.title || 'Why Shop With Toy Mart?'}
                </h2>
              </div>

              <div className="relative z-10 flex flex-1 flex-col justify-center gap-4">
                {wsCards.map((card, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#F6D329] text-2xl leading-none">
                      {card.icon || '⭐'}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold leading-tight text-white">
                        {card.title}
                      </h3>
                      {card.description && (
                        <p className="mt-0.5 text-[11px] leading-snug text-white/70">
                          {card.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <span className="pointer-events-none absolute -bottom-16 -right-12 h-32 w-48 rounded-full bg-[#F6D329] opacity-30" />
            </div>
          </aside>
        </div>
      </section>
    );
  };

  const renderCustomSection = (sec) => {
    if (!sec || sec.enabled === false) return null;
    const list = (sec.products || []).map(normalizeProduct).filter(Boolean);
    if (!list.length) return null;

    return (
      <section
        key={`custom:${sec.id}`}
        className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8"
      >
        <SectionHeading icon={Crown} title={sec.title || 'Collection'} />
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
          {list.map((product) => {
            const pid = product._id || product.id;
            return (
              <ProductCard
                key={pid}
                product={product}
                isInCart={productsInCart[pid] || false}
                onCartStatusChange={onCartStatusChange}
                onViewInCart={() => setIsCartOpen(true)}
              />
            );
          })}
        </div>
      </section>
    );
  };

  const sectionRenderers = {
    hero: renderHero,
    animeUniverse: renderAnimeUniverse,
    trending: renderTrending,
    collectionBanners: renderCollectionBanners,
    allProducts: renderAllProducts,
  };

  const customMap = new Map((homepage.customSections || []).map((s) => [s.id, s]));
  const order = homepage.sectionOrder || [];

  return (
    <>
      <Navbar />
      <main className="-mt-20 min-h-screen bg-[#FFFDF5] text-[#19152B]">
        {(() => {
          const jaEnabled = homepage.justArrived?.enabled !== false;
          const wsEnabled = homepage.whyShop?.enabled !== false;
          const jaHasProducts = (homepage.justArrived?.products || []).length > 0;
          const wsHasCards = (homepage.whyShop?.cards || []).length > 0;
          const bothPresent =
            jaEnabled && wsEnabled && jaHasProducts && wsHasCards;

          let combinedKeyIndex = order.indexOf('justArrivedWhyShop');
          if (combinedKeyIndex === -1) {
            const jaIndex = order.indexOf('justArrived');
            const wsIndex = order.indexOf('whyShop');
            if (jaIndex !== -1 && wsIndex !== -1) {
              combinedKeyIndex = Math.min(jaIndex, wsIndex);
            } else if (jaIndex !== -1) {
              combinedKeyIndex = jaIndex;
            } else if (wsIndex !== -1) {
              combinedKeyIndex = wsIndex;
            }
          }
          const combinedAt =
            (bothPresent || (!bothPresent && jaEnabled) || (!bothPresent && wsEnabled)) &&
            combinedKeyIndex !== -1
              ? combinedKeyIndex
              : -1;

          let combinedRendered = false;

          return order.map((key, i) => {
            if (i === combinedAt && !combinedRendered) {
              combinedRendered = true;
              return (
                <div key="justArrived+whyShop">
                  {renderJustArrivedAndWhyShop()}
                </div>
              );
            }

            if (
              key === 'justArrivedWhyShop' ||
              key === 'justArrived' ||
              key === 'whyShop'
            ) {
              return null;
            }

            if (sectionRenderers[key]) {
              return <div key={key}>{sectionRenderers[key]()}</div>;
            }
            if (key.startsWith('custom:')) {
              const id = key.replace('custom:', '');
              const sec = customMap.get(id);
              if (!sec) return null;
              return renderCustomSection(sec);
            }
            return null;
          });
        })()}

        <div className="relative h-[55px] overflow-hidden bg-[#F3F1E9]">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M0,50 C180,110 300,0 480,35 C650,75 760,100 920,45 C1090,-5 1270,10 1440,55 L1440,100 L0,100 Z"
              fill="#F6D329"
            />
          </svg>
        </div>
      </main>
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Footer />
    </>
  );
}