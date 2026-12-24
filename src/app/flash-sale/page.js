// 'use client';

// import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import {
//   ShoppingCart, Loader2, ChevronLeft, ChevronRight, Star,
//   AlertTriangle, Heart, Eye, Zap, CheckCircle, Search, X,
//   SlidersHorizontal, Flame,
// } from 'lucide-react';
// import { toast } from 'sonner';
// import Navbar from '@/app/components/layout/Navbar';
// import Footer from '@/app/components/layout/Footer';
// import CartSidebar from '@/app/components/CartSidebar';
// import BuyNowChoiceModal from '@/app/components/BuyNowChoiceModal';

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

// // ============================================================
// // Product card — matches FeaturedProductCard design
// // ============================================================
// function FlashSaleProductCard({
//   product, isInCart: propIsInCart, onCartStatusChange, onViewInCart,
// }) {
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [imageErrors, setImageErrors] = useState({});
//   const [hasUserNavigated, setHasUserNavigated] = useState(false);
//   const [isLiked, setIsLiked] = useState(false);
//   const [likedLoading, setLikedLoading] = useState(false);
//   const [buyNowLoading, setBuyNowLoading] = useState(false);
//   const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

//   const productId = product?._id || product?.id || 'unknown';
//   const productName = product?.productName || product?.name || 'Product';
//   const productSlug = product?.slug || productId;
//   const regularPrice = Number(product?.regularPrice || product?.price || 0);
//   const discountPrice = Number(product?.discountPrice || 0);
//   const stockQuantity = Number(product?.stockQuantity || 0);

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
//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;

//   const hasVariants = Boolean(product?.hasVariants);
//   const totalVariantStock = hasVariants
//     ? (product.variantTypes || []).reduce((sum, vt) => {
//         return (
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
//           }, 0)
//         );
//       }, 0)
//     : 0;

//   const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;
//   const isLowStock =
//     product?.stockAlertQuantity > 0 && effectiveStock <= product.stockAlertQuantity;
//   const isOutOfStock = effectiveStock <= 0;
//   const rating = product?.rating ? Number(product.rating) : 4.7;
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating - fullStars >= 0.5;

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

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
//         const response = await fetch(`${API_URL}/api/wishlist/check/${productId}`, { headers });
//         const data = await response.json();
//         if (data.success) setIsLiked(data.data.inWishlist);
//       } catch (error) {
//         console.error('Wishlist check error:', error);
//       }
//     };
//     fetchWishlistState();
//   }, [productId]);

//   useEffect(() => {
//     if (!isHovered) {
//       setHasUserNavigated(false);
//       setActiveIndex(0);
//     }
//   }, [isHovered]);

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
//     if (isInCart) { onViewInCart?.(); return; }
//     if (isOutOfStock) { toast.error('Product is out of stock!'); return; }
//     setCartStatusLoading(true);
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
//         method: 'POST', headers,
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
//       setCartStatusLoading(false);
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
//         method: 'POST', headers,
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
//     if (isOutOfStock) { toast.error('Product is out of stock!'); return; }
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
//     window.location.href = `/product/${productSlug}#variants`;
//   };

//   const getCurrentImage = () => {
//     const imageIndex =
//       isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
//         ? 1
//         : activeIndex;
//     return imageErrors[imageIndex]
//       ? '/placeholder-product.jpg'
//       : productImages[imageIndex] || productImages[0];
//   };

//   const changeImage = (event, direction) => {
//     event.preventDefault();
//     event.stopPropagation();
//     if (!hasMultipleImages) return;
//     setActiveIndex((previous) =>
//       direction === 'next'
//         ? (previous + 1) % productImages.length
//         : (previous - 1 + productImages.length) % productImages.length
//     );
//     setHasUserNavigated(true);
//   };

//   const renderStars = () =>
//     Array.from({ length: 5 }, (_, index) => (
//       <Star
//         key={index}
//         className={`h-3 w-3 ${
//           index < fullStars
//             ? 'fill-amber-400 text-amber-400'
//             : index === fullStars && hasHalfStar
//             ? 'fill-amber-400/50 text-amber-400'
//             : 'fill-gray-100 text-gray-200'
//         }`}
//       />
//     ));

//   const actionVisibility = isMobile
//     ? 'translate-y-0 opacity-100'
//     : 'translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100';

//   return (
//     <div
//       className="group h-full w-full"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => {
//         setIsHovered(false);
//         setHasUserNavigated(false);
//         setActiveIndex(0);
//       }}
//     >
//       <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] shadow-[0_2px_8px_rgba(120,90,40,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#e3d5bf] hover:shadow-[0_18px_40px_-12px_rgba(50,121,183,0.18),0_8px_20px_-8px_rgba(120,90,40,0.12)]">
//         <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3279B7] via-[#5aa0dc] to-[#3279B7] transition-transform duration-500 ease-out group-hover:scale-x-100" />

//         <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]">
//           <Link href={`/product/${productSlug}`} className="absolute inset-0">
//             <Image
//               src={getCurrentImage()}
//               alt={productName}
//               fill
//               sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
//               className="object-contain p-4 drop-shadow-[0_6px_14px_rgba(0,0,0,0.06)] transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:p-5"
//               onError={() => {
//                 const index =
//                   isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
//                     ? 1
//                     : activeIndex;
//                 setImageErrors((previous) => ({ ...previous, [index]: true }));
//               }}
//               quality={90}
//             />
//           </Link>

//           <span className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/[0.035] via-transparent to-transparent" />

//           {discountPercent > 0 && (
//             <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-[0_4px_10px_rgba(232,75,93,0.35)]">
//               -{discountPercent}%
//             </span>
//           )}
//           {isOutOfStock && (
//             <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
//               <span className="rounded-full border border-white/40 bg-[#252525] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg">
//                 Out of Stock
//               </span>
//             </div>
//           )}
//           {!isOutOfStock && isLowStock && (
//             <span className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-1 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
//               <AlertTriangle className="h-3 w-3" /> Only {effectiveStock} left
//             </span>
//           )}

//           <div className={`absolute right-2.5 top-2.5 z-30 flex flex-col gap-2 transition-all duration-300 ${actionVisibility}`}>
//             <button
//               type="button"
//               onClick={handleToggleLike}
//               disabled={likedLoading}
//               aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#e84b5d]/30 hover:text-[#e84b5d] hover:shadow-[0_6px_16px_rgba(232,75,93,0.2)] disabled:opacity-60"
//             >
//               {likedLoading ? (
//                 <Loader2 className="h-4 w-4 animate-spin" />
//               ) : (
//                 <Heart className={`h-4 w-4 transition-transform ${isLiked ? 'fill-[#e84b5d] text-[#e84b5d] scale-110' : ''}`} />
//               )}
//             </button>
//             <button
//               type="button"
//               onClick={handleViewDetails}
//               aria-label="Quick view"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3279B7]/30 hover:text-[#3279B7] hover:shadow-[0_6px_16px_rgba(50,121,183,0.2)]"
//             >
//               <Eye className="h-4 w-4" />
//             </button>
//           </div>

//           {hasMultipleImages && (
//             <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
//               <button
//                 type="button"
//                 onClick={(event) => changeImage(event, 'prev')}
//                 aria-label="Previous image"
//                 className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
//               >
//                 <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
//               </button>
//               <button
//                 type="button"
//                 onClick={(event) => changeImage(event, 'next')}
//                 aria-label="Next image"
//                 className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
//               >
//                 <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
//               </button>
//             </div>
//           )}
//         </div>

//         <div className="relative flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-3.5">
//           <Link href={`/product/${productSlug}`} className="min-h-[36px]">
//             <h3 className="line-clamp-2 text-[12px] font-medium leading-[1.45] text-[#2b2b2b] transition-colors duration-300 group-hover:text-[#3279B7] sm:text-[13px]">
//               {productName}
//             </h3>
//           </Link>
//           <div className="mt-1.5 flex items-center gap-1">
//             <div className="flex items-center gap-0.5">{renderStars()}</div>
//             <span className="text-[10px] font-medium text-gray-600">
//               {rating.toFixed(1)}
//             </span>
//             {product?.reviewCount > 0 && (
//               <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
//             )}
//           </div>

//           <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#efe6d8]/70 pt-2.5">
//             <div className="min-w-0 shrink">
//               <p className="text-[14px] font-bold tracking-tight text-[#1f1f1f] sm:text-[15px]">
//                 <span className="text-[10px] font-semibold text-[#8a7a63]">Tk.</span>{' '}
//                 {formatPrice(currentPrice)}
//               </p>
//               {discountPercent > 0 && (
//                 <p className="text-[10px] text-gray-400 line-through">
//                   Tk. {formatPrice(regularPrice)}
//                 </p>
//               )}
//             </div>

//             <div className="flex items-center gap-1.5">
//               {hasVariants ? (
//                 <button
//                   type="button"
//                   onClick={handleViewDetails}
//                   disabled={isOutOfStock}
//                   aria-label="Select variant"
//                   className="group/select relative flex h-9 min-w-[120px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#3279B7] px-4 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/select:opacity-100" />
//                   <CheckCircle className="relative h-4 w-4" />
//                   <span className="relative">Select Variant</span>
//                 </button>
//               ) : (
//                 <>
//                   <button
//                     type="button"
//                     onClick={handleBuyNow}
//                     disabled={isOutOfStock || buyNowLoading}
//                     aria-label="Buy now"
//                     className="group/buy relative flex h-9 min-w-[92px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#3279B7] px-4 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/buy:opacity-100" />
//                     {buyNowLoading ? (
//                       <Loader2 className="relative h-4 w-4 animate-spin" />
//                     ) : (
//                       <Zap className="relative h-4 w-4" />
//                     )}
//                     <span className="relative">Buy Now</span>
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleAddToCart}
//                     disabled={isOutOfStock || cartStatusLoading}
//                     aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                     className={`group/cart relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 ${
//                       isInCart
//                         ? 'bg-[#2B7D4A] text-white shadow-[0_4px_12px_rgba(43,125,74,0.35)] hover:shadow-[0_6px_18px_rgba(43,125,74,0.5)]'
//                         : 'border border-[#3279B7]/30 bg-white text-[#3279B7] shadow-[0_4px_12px_rgba(50,121,183,0.12)] hover:border-[#3279B7] hover:shadow-[0_6px_18px_rgba(50,121,183,0.25)]'
//                     }`}
//                   >
//                     <span
//                       className={`absolute inset-0 opacity-0 transition-opacity duration-300 ${
//                         isInCart
//                           ? 'bg-gradient-to-br from-white/20 to-transparent'
//                           : 'bg-gradient-to-br from-[#3279B7]/5 to-transparent'
//                       } group-hover/cart:opacity-100`}
//                     />
//                     {cartStatusLoading ? (
//                       <Loader2 className="relative h-4 w-4 animate-spin" />
//                     ) : (
//                       <ShoppingCart className="relative h-4 w-4" />
//                     )}
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </article>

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
// // Main page
// // ============================================================
// export default function FlashSalePage() {
//   const [allProducts, setAllProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [productsInCart, setProductsInCart] = useState({});
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // Filters
//   const [searchTerm, setSearchTerm] = useState('');
//   const [minPrice, setMinPrice] = useState('');
//   const [maxPrice, setMaxPrice] = useState('');
//   const [appliedMin, setAppliedMin] = useState('');
//   const [appliedMax, setAppliedMax] = useState('');
//   const [sort, setSort] = useState('default'); // default | price_asc | price_desc | newest
//   const [page, setPage] = useState(1);
//   const PRODUCTS_PER_PAGE = 20;

//   // Fetch flash-sale tagged products
//   useEffect(() => {
//     const fetchFlashSale = async () => {
//       setLoading(true);
//       setError('');
//       try {
//         // Fetch all active products, filter by flash-sale tag or promotion
//       const res = await fetch(
//   `${API_URL}/api/products?promotion=flash-sale&limit=500&isActive=true`
// );
// const data = await res.json();
// if (!data.success || !Array.isArray(data.data)) {
//   setError('Failed to load flash sale products');
//   setLoading(false);
//   return;
// }

// // Safeguard — filter strictly by promotion
// const flashSaleProducts = data.data.filter(
//   (p) => p.promotion === 'flash-sale'
// );

// setAllProducts(flashSaleProducts);
//       } catch (err) {
//         console.error('Flash sale load error:', err);
//         setError('Failed to load flash sale products');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFlashSale();
//   }, []);

//   // Cart status
//   const checkCartStatus = useCallback(async (productsList) => {
//     if (!productsList?.length) return;
//     const productIds = productsList
//       .map((p) => p._id || p.id)
//       .filter(Boolean);
//     if (!productIds.length) return;

//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');
//     const headers = {};
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;

//     try {
//       const res = await fetch(`${API_URL}/api/cart/check-status`, {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await res.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (err) {
//       console.error('Cart status error:', err);
//     }
//   }, []);

//   useEffect(() => {
//     if (allProducts.length) checkCartStatus(allProducts);
//   }, [allProducts, checkCartStatus]);

//   useEffect(() => {
//     const handle = () => {
//       if (allProducts.length) checkCartStatus(allProducts);
//     };
//     window.addEventListener('cart-update', handle);
//     window.addEventListener('auth-change', handle);
//     return () => {
//       window.removeEventListener('cart-update', handle);
//       window.removeEventListener('auth-change', handle);
//     };
//   }, [allProducts, checkCartStatus]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   // Apply filters + sort
//   const filtered = useMemo(() => {
//     let list = [...allProducts];

//     // search
//     if (searchTerm.trim()) {
//       const q = searchTerm.toLowerCase().trim();
//       list = list.filter((p) =>
//         (p.productName || p.name || '').toLowerCase().includes(q) ||
//         (p.skuCode || '').toLowerCase().includes(q) ||
//         (p.brand || '').toLowerCase().includes(q)
//       );
//     }

//     // price range
//     const min = appliedMin !== '' ? Number(appliedMin) : 0;
//     const max = appliedMax !== '' ? Number(appliedMax) : Infinity;
//     list = list.filter((p) => {
//       const dp = Number(p.discountPrice) || 0;
//       const rp = Number(p.regularPrice) || 0;
//       const price = dp > 0 && dp < rp ? dp : rp;
//       return price >= min && price <= max;
//     });

//     // sort
//     if (sort === 'price_asc') {
//       list.sort((a, b) => {
//         const pa = (Number(a.discountPrice) > 0 && Number(a.discountPrice) < Number(a.regularPrice))
//           ? Number(a.discountPrice) : Number(a.regularPrice) || 0;
//         const pb = (Number(b.discountPrice) > 0 && Number(b.discountPrice) < Number(b.regularPrice))
//           ? Number(b.discountPrice) : Number(b.regularPrice) || 0;
//         return pa - pb;
//       });
//     } else if (sort === 'price_desc') {
//       list.sort((a, b) => {
//         const pa = (Number(a.discountPrice) > 0 && Number(a.discountPrice) < Number(a.regularPrice))
//           ? Number(a.discountPrice) : Number(a.regularPrice) || 0;
//         const pb = (Number(b.discountPrice) > 0 && Number(b.discountPrice) < Number(b.regularPrice))
//           ? Number(b.discountPrice) : Number(b.regularPrice) || 0;
//         return pb - pa;
//       });
//     } else if (sort === 'newest') {
//       list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
//     }

//     return list;
//   }, [allProducts, searchTerm, appliedMin, appliedMax, sort]);

//   // Pagination
//   const totalPages = Math.max(1, Math.ceil(filtered.length / PRODUCTS_PER_PAGE));
//   const paginated = filtered.slice(
//     (page - 1) * PRODUCTS_PER_PAGE,
//     page * PRODUCTS_PER_PAGE
//   );

//   // Reset page when filters change
//   useEffect(() => {
//     setPage(1);
//   }, [searchTerm, appliedMin, appliedMax, sort]);

//   // Clamp page when it goes out of range
//   useEffect(() => {
//     if (page > totalPages) setPage(totalPages);
//   }, [page, totalPages]);

//   const applyPriceFilter = () => {
//     setAppliedMin(minPrice);
//     setAppliedMax(maxPrice);
//   };
//   const clearFilters = () => {
//     setSearchTerm('');
//     setMinPrice('');
//     setMaxPrice('');
//     setAppliedMin('');
//     setAppliedMax('');
//     setSort('default');
//   };

//   // ============================================================
//   // Render
//   // ============================================================
//   return (
//     <>
//       <Navbar />
//       <main className="-mt-20 min-h-screen overflow-x-hidden bg-white text-gray-900">
//         {/* HERO */}
//               {/* HERO — same dark gradient, centered, compact */}
//               {/* HERO — same dark gradient, centered, compact */}
//         <section className="relative -mt-16 isolate overflow-hidden bg-gradient-to-br from-[#07172F] via-[#0b2547] to-[#06152B] pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-10">
//           <div
//             className="absolute inset-0 -z-10 opacity-30"
//             style={{
//               backgroundImage:
//                 'radial-gradient(circle at 20% 30%, rgba(246,211,41,0.35), transparent 45%), radial-gradient(circle at 80% 70%, rgba(50,121,183,0.45), transparent 55%)',
//             }}
//           />
//           <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
//             <div className="flex flex-col items-center text-center">
//               <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6D329] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-gray-900 sm:text-xs">
//                 <Flame className="h-3 w-3" /> Limited Time
//               </span>

//               <h1 className="mt-3 text-2xl font-black leading-[1.08] tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Flash <span className="text-[#FFD52D]">Sale</span>
//               </h1>

//               <p className="mt-2 max-w-md text-xs leading-relaxed text-white/90 sm:text-sm">
//                 Grab them before they&apos;re gone. Deep discounts on our hottest anime figures — this sale won&apos;t last long.
//               </p>

//               <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
//                 <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[#2DAA63]" />
//                 {loading
//                   ? 'Loading...'
//                   : `${filtered.length} deal${filtered.length === 1 ? '' : 's'} live now`}
//               </div>
//             </div>
//           </div>
//         </section>
//         {/* FILTERS + PRODUCTS */}
//         <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
//           {/* Filters bar */}
//           <div className="mb-6 rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-4 shadow-sm sm:p-5">
//             <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#626b75]">
//               <SlidersHorizontal className="h-3.5 w-3.5 text-[#3279B7]" />
//               Filters
//               {(searchTerm || appliedMin || appliedMax || sort !== 'default') && (
//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="ml-auto text-[10px] font-semibold text-[#e84b5d] hover:underline"
//                 >
//                   Clear all
//                 </button>
//               )}
//             </div>

//             <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
//               {/* Search */}
//               <div className="relative lg:col-span-2">
//                 <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Search flash sale products..."
//                   className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-9 text-sm focus:border-[#3279B7] focus:outline-none"
//                 />
//                 {searchTerm && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchTerm('')}
//                     className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
//                   >
//                     <X className="h-3.5 w-3.5" />
//                   </button>
//                 )}
//               </div>

//               {/* Price range */}
//               <div className="flex items-center gap-2">
//                 <input
//                   type="text"
//                   inputMode="decimal"
//                   value={minPrice}
//                   onChange={(e) => {
//                     const v = e.target.value;
//                     if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPrice(v);
//                   }}
//                   placeholder="Min ৳"
//                   className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-[#3279B7] focus:outline-none"
//                 />
//                 <span className="text-gray-400">—</span>
//                 <input
//                   type="text"
//                   inputMode="decimal"
//                   value={maxPrice}
//                   onChange={(e) => {
//                     const v = e.target.value;
//                     if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPrice(v);
//                   }}
//                   placeholder="Max ৳"
//                   className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-[#3279B7] focus:outline-none"
//                 />
//                 <button
//                   type="button"
//                   onClick={applyPriceFilter}
//                   disabled={!minPrice && !maxPrice}
//                   className="rounded-lg bg-[#3279B7] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   Go
//                 </button>
//               </div>

//               {/* Sort */}
//               <select
//                 value={sort}
//                 onChange={(e) => setSort(e.target.value)}
//                 className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-[#3279B7] focus:outline-none"
//               >
//                 <option value="default">Sort: Featured</option>
//                 <option value="price_asc">Price: Low → High</option>
//                 <option value="price_desc">Price: High → Low</option>
//                 <option value="newest">Newest Arrivals</option>
//               </select>
//             </div>

//             {/* Active chips */}
//             {(appliedMin || appliedMax) && (
//               <div className="mt-3 flex flex-wrap items-center gap-2">
//                 <span className="text-[11px] font-semibold text-[#626b75]">Active:</span>
//                 <button
//                   type="button"
//                   onClick={() => { setAppliedMin(''); setAppliedMax(''); setMinPrice(''); setMaxPrice(''); }}
//                   className="group flex items-center gap-1.5 rounded-full border border-[#3279B7] bg-white px-2.5 py-1 text-[11px] text-[#3279B7] hover:opacity-80"
//                 >
//                   <span className="font-medium">
//                     Tk {appliedMin || '0'} — {appliedMax || '∞'}
//                   </span>
//                   <X className="h-3 w-3" />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Loading */}
//           {loading ? (
//             <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//               {Array.from({ length: 10 }).map((_, i) => (
//                 <div key={i} className="flex flex-col rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-3">
//                   <div className="aspect-square w-full animate-pulse rounded-xl bg-[#f0e9dc]" />
//                   <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-[#f0e9dc]" />
//                   <div className="mt-1 h-3 w-1/2 animate-pulse rounded bg-[#f0e9dc]" />
//                 </div>
//               ))}
//             </div>
//           ) : error ? (
//             <div className="rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] py-16 text-center">
//               <p className="text-sm text-[#626b75]">{error}</p>
//               <button
//                 type="button"
//                 onClick={clearFilters}
//                 className="mt-3 rounded-full bg-[#3279B7] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2868a0]"
//               >
//                 Retry
//               </button>
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] py-16 text-center">
//               <Flame className="mx-auto mb-3 h-12 w-12 text-[#626b75]" />
//               <p className="text-sm font-semibold text-[#2b2b2b]">
//                 {allProducts.length === 0
//                   ? 'No flash sale products available right now.'
//                   : 'No products match your filters.'}
//               </p>
//               {allProducts.length > 0 && (
//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="mt-3 rounded-full bg-[#3279B7] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2868a0]"
//                 >
//                   Clear filters
//                 </button>
//               )}
//             </div>
//           ) : (
//             <>
//               {/* Product grid — matches Featured card layout */}
//               <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//                 {paginated.map((product) => {
//                   const pid = product._id || product.id;
//                   return (
//                     <FlashSaleProductCard
//                       key={pid}
//                       product={product}
//                       isInCart={productsInCart[pid] || false}
//                       onCartStatusChange={onCartStatusChange}
//                       onViewInCart={() => setIsCartOpen(true)}
//                     />
//                   );
//                 })}
//               </div>

//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <div className="mt-8 flex items-center justify-center gap-1.5 border-t border-[#efe6d8] pt-5">
//                   <button
//                     type="button"
//                     onClick={() => setPage(Math.max(1, page - 1))}
//                     disabled={page === 1}
//                     aria-label="Previous page"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d8] bg-white text-[#626b75] shadow-sm transition hover:border-[#3279B7] hover:text-[#3279B7] disabled:cursor-not-allowed disabled:opacity-30"
//                   >
//                     <ChevronLeft className="h-4 w-4" />
//                   </button>

//                   {Array.from({ length: totalPages }).map((_, i) => {
//                     const p = i + 1;
//                     if (
//                       p === 1 ||
//                       p === totalPages ||
//                       (p >= page - 1 && p <= page + 1)
//                     ) {
//                       return (
//                         <button
//                           key={i}
//                           type="button"
//                           onClick={() => setPage(p)}
//                           className={`h-9 w-9 rounded-full text-[12px] font-bold transition ${
//                             page === p
//                               ? 'bg-[#3279B7] text-white'
//                               : 'border border-[#efe6d8] bg-white text-[#172b42] hover:border-[#3279B7]'
//                           }`}
//                         >
//                           {p}
//                         </button>
//                       );
//                     } else if (p === page - 2 || p === page + 2) {
//                       return (
//                         <span key={i} className="px-1 text-xs text-[#626b75]">
//                           …
//                         </span>
//                       );
//                     }
//                     return null;
//                   })}

//                   <button
//                     type="button"
//                     onClick={() => setPage(Math.min(totalPages, page + 1))}
//                     disabled={page === totalPages}
//                     aria-label="Next page"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d8] bg-white text-[#626b75] shadow-sm transition hover:border-[#3279B7] hover:text-[#3279B7] disabled:cursor-not-allowed disabled:opacity-30"
//                   >
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 </div>
//               )}
//             </>
//           )}
//         </section>
//       </main>
//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//       <Footer />
//     </>
//   );
// }


// app/flash-sale/page.js
import { Suspense } from 'react';
import FlashSaleClient from './FlashSaleClient';

// Loading fallback for ToyMart flash sale page
function FlashSaleLoading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-4 sm:p-5">
          <div className="h-4 w-24 animate-pulse rounded bg-[#f0e9dc]" />
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-[#f0e9dc]" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-3"
            >
              <div className="aspect-square w-full animate-pulse rounded-xl bg-[#f0e9dc]" />
              <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-[#f0e9dc]" />
              <div className="mt-1 h-3 w-1/2 animate-pulse rounded bg-[#f0e9dc]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ToyMart - Flash Sale SEO Metadata
export const metadata = {
  title: "Flash Sale | Discounted Toys & Anime Action Figures  - Limited Time Deals",
  description:
    "Grab ToyMart's hottest flash sale deals before they're gone! Deep discounts on anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",
  keywords: [
    // Primary flash sale keywords
    "flash sale toys bangladesh",
    "flash sale anime figures bd",
    "toymart flash sale",
    "discount toys bangladesh",
    "toys sale bd",
    "kids toys discount bangladesh",
    "online toy sale bangladesh",
    "toy deals bangladesh",
    "best toy deals bd",
    "limited time toy offers bangladesh",

    // Anime action figure sale
    "anime action figure sale bangladesh",
    "anime figure discount bd",
    "action figure sale bangladesh",
    "collectible anime figures sale bd",
    "discount anime figurine bangladesh",
    "cheap anime figure bd",
    "anime figure deal bangladesh",
    "anime figure offer bd",
    "buy anime figure discount bangladesh",
    "anime collectibles sale bd",

    // Superhero & Western figures sale
    "marvel action figure sale bangladesh",
    "dc action figure discount bd",
    "superhero toy sale bangladesh",
    "spiderman figure discount bd",
    "batman figure sale bangladesh",
    "avengers toy deal bd",

    // General toy categories on sale
    "doll sale bangladesh",
    "barbie doll discount bd",
    "soft toy sale bangladesh",
    "teddy bear discount bd",
    "plush toy deal bangladesh",
    "building blocks sale bangladesh",
    "lego blocks discount bd",
    "stem toy sale bangladesh",
    "remote control car sale bangladesh",
    "rc car discount bd",
    "toy car sale bangladesh",
    "baby toy sale bangladesh",
    "toddler toy discount bd",
    "educational toy sale bangladesh",
    "learning toy discount bd",
    "puzzle game sale bangladesh",
    "board game discount bd",
    "outdoor toy sale bangladesh",
    "kids bicycle discount bd",
    "art toy sale bangladesh",
    "craft kit discount bd",

    // Gift & occasion
    "kids gift sale bangladesh",
    "birthday gift discount bd",
    "eid toy sale bangladesh",
    "party favor sale bd",
    "children day toy deal bangladesh",
    "anime gift sale bangladesh",

    // Shopping intent
    "buy toys discount bangladesh",
    "cheap toys online bd",
    "best toy deals bangladesh",
    "toy sale online bd",
    "discount toy store bangladesh",
    "affordable toys bangladesh",
    "budget toys bd",

    // Payment & delivery
    "cod toys sale bangladesh",
    "bkash toy deal bd",
    "nagad toy sale",
    "free delivery toy sale dhaka",
    "cash on delivery toy discount bangladesh",

    // Seasonal
    "eid flash sale toys bangladesh",
    "puja toy sale bd",
    "new year toy deals",
    "birthday toy sale bangladesh",
  ],
  openGraph: {
    title: "ToyMart Flash Sale - Discounted Anime Action Figures & Toys Bangladesh",
    description:
      "Limited time deals on anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. Deep discounts, 100% original. COD & bKash/Nagad accepted.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd') + '/flash-sale',
    siteName: "ToyMart",
    images: [
      {
        url: '/flash-sale-og-toymart.jpg',
        width: 1200,
        height: 630,
        alt: "ToyMart Flash Sale - Discounted Anime Action Figures & Toys | Bangladesh",
      },
    ],
    type: 'website',
    locale: 'en_BD',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ToyMartBD',
    creator: '@ToyMartBD',
    title: "ToyMart Flash Sale - Discounted Anime Action Figures & Toys",
    description:
      "Limited time deals on anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 100% original. COD & bKash/Nagad available.",
    images: ['/flash-sale-twitter-toymart.jpg'],
  },
  alternates: {
    canonical: '/flash-sale',
    languages: {
      'en': '/flash-sale',
      'bn': '/bn/flash-sale',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  other: {
    'application-name': 'ToyMart Flash Sale',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'price-range': '300-15000 BDT',
    'target-audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
    'product-category':
      'Flash Sale, Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys',
    'authenticity': '100% Original Anime Figures & Toys',
    'return-policy': '7 Days Return Policy',
    'product-types':
      'Discounted Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'condition': 'New, Original, Brand New',
    'special-features': 'Limited Time Flash Sale, Deep Discounts, Anime Action Figures, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
    'sale-type': 'Limited Time Flash Sale',
    'discount-info': 'Up to 60% off on selected items',
  },
};

// Server component with Suspense for ToyMart flash sale page
export default function FlashSalePage() {
  return (
    <Suspense fallback={<FlashSaleLoading />}>
      <FlashSaleClient />
    </Suspense>
  );
}