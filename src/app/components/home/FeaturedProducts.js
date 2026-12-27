

// 'use client';

// import { useState, useEffect, useCallback, useRef } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import {
//   ShoppingCart,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
//   Star,
//   AlertTriangle,
//   Heart,
//   Eye,
//   Zap,
//   CheckCircle

// } from 'lucide-react';
// import { toast } from 'sonner';
// import CartSidebar from '../CartSidebar';
// import BuyNowChoiceModal from '../BuyNowChoiceModal'; // adjust path if needed

// const API_URL = 'http://localhost:5000';

// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const formatPrice = (price) =>
//   Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

// /* ============================================================
//    PRODUCT CARD
//    ============================================================ */
// function FeaturedProductCard({
//   product,
//   isInCart: propIsInCart,
//   onCartStatusChange,
//   onViewInCart,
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

//   // ------------------------------------------------------------
//   // VARIANT DETECTION + STOCK CALCULATION
//   // ------------------------------------------------------------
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
//         sessionId = `wish_session_${Date.now()}_${Math.random()
//           .toString(36)
//           .slice(2, 11)}`;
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
//         const nowLiked = data.isInWishlist;
//         setIsLiked(nowLiked);
//         toast.success(nowLiked ? 'Added to wishlist' : 'Removed from wishlist');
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
//       setCartStatusLoading(false);
//     }
//   };

//  // Actual "add to cart + redirect" step
// const completeBuyNow = async (mode) => {
//   if (buyNowLoading) return;
//   setBuyNowLoading(true);

//   const toastId = toast.loading('Preparing checkout...');
//   try {
//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');
//     const headers = { 'Content-Type': 'application/json' };
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;

//     const response = await fetch(`${API_URL}/api/cart`, {
//       method: 'POST',
//       headers,
//       body: JSON.stringify({ productId, quantity: 1 }),
//     });
//     const data = await response.json();

//     if (data.success) {
//       if (data.sessionId && !token)
//         localStorage.setItem('cartSessionId', data.sessionId);
//       setIsInCart(true);
//       onCartStatusChange?.(productId, true);
//       window.dispatchEvent(new Event('cart-update'));

//       sessionStorage.setItem(
//         'buyNow',
//         JSON.stringify({ productId, productName, productSlug, ts: Date.now() })
//       );

//       toast.success('Redirecting to checkout...', { id: toastId });
//       window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
//     } else {
//       toast.error(data.error || 'Failed to buy now', { id: toastId });
//     }
//   } catch (error) {
//     console.error('Buy now error:', error);
//     toast.error('Network error. Please try again.', { id: toastId });
//   } finally {
//     setBuyNowLoading(false);
//   }
// };

// // Entry point: check cart, then either open modal or go straight to checkout
// const handleBuyNow = async (event) => {
//   event.preventDefault();
//   event.stopPropagation();

//   if (isOutOfStock) {
//     toast.error('Product is out of stock!');
//     return;
//   }
//   if (buyNowLoading) return;

//   setBuyNowLoading(true);
//   const toastId = toast.loading('Checking your cart...');

//   try {
//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }
//     const headers = {};
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else headers['x-session-id'] = sessionId;

//     const response = await fetch(`${API_URL}/api/cart`, { headers });
//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       toast.error(data.error || 'Failed to check your cart', { id: toastId });
//       return;
//     }
//     if (data.sessionId && !token)
//       localStorage.setItem('cartSessionId', data.sessionId);

//     toast.dismiss(toastId);

//     if (data.data?.items?.length > 0) {
//       setShowBuyNowChoice(true);     // cart has items → ask user
//       return;
//     }

//     await completeBuyNow('only');     // empty cart → straight to checkout
//   } catch (error) {
//     console.error('Buy now cart check error:', error);
//     toast.error('Network error. Please try again.', { id: toastId });
//   } finally {
//     setBuyNowLoading(false);
//   }
// };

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

//           <div
//             className={`absolute right-2.5 top-2.5 z-30 flex flex-col gap-2 transition-all duration-300 ${actionVisibility}`}
//           >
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
//                 <Heart
//                   className={`h-4 w-4 transition-transform ${
//                     isLiked ? 'fill-[#e84b5d] text-[#e84b5d] scale-110' : ''
//                   }`}
//                 />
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
//               <span className="text-[10px] text-gray-400">
//                 ({product.reviewCount})
//               </span>
//             )}
//           </div>

//           <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#efe6d8]/70 pt-2.5">
//             {/* Price */}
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

//             {/* Actions: Buy Now (wider) + Cart  OR  Select Variant */}
//             <div className="flex items-center gap-1.5">
//               {hasVariants ? (
//                <button
//   type="button"
//   onClick={handleViewDetails}
//   disabled={isOutOfStock}
//   aria-label="Select variant"
//   className="group/select relative flex h-9 min-w-[120px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#3279B7] px-4 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
// >
//   <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/select:opacity-100" />
//   <CheckCircle className="relative h-4 w-4" />
//   <span className="relative">Select Variant</span>
// </button>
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

// /* ============================================================
//    OUTER — FEATURED PRODUCTS SLIDER
//    ============================================================ */
// export default function FeaturedProducts() {
//   const sliderRef = useRef(null);
//   const [products, setProducts] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(false);
//   const [activePage, setActivePage] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);

//   const checkCartStatus = useCallback(async (productsList) => {
//     if (!productsList?.length) return;
//     const productIds = productsList.map((item) => item._id || item.id).filter(Boolean);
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
//       const response = await fetch(`${API_URL}/api/cart/check-status`, {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await response.json();
//       if (data.success) setProductsInCart(data.data);
//       else {
//         const empty = {};
//         productIds.forEach((id) => {
//           empty[id] = false;
//         });
//         setProductsInCart(empty);
//       }
//     } catch (error) {
//       console.error('Error checking cart status:', error);
//       const empty = {};
//       productIds.forEach((id) => {
//         empty[id] = false;
//       });
//       setProductsInCart(empty);
//     }
//   }, []);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       setIsLoading(true);
//       try {
//         const response = await fetch(`${API_URL}/api/products?isFeatured=true&limit=50`);
//         const data = await response.json();
//         if (data.success) {
//           const filtered = data.data.filter((item) => item.isActive !== false);
//           setProducts(filtered);
//           await checkCartStatus(filtered);
//         }
//       } catch (error) {
//         console.error('Error fetching featured products:', error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [checkCartStatus]);

//   const updateCartStatus = useCallback(async () => {
//     if (products.length) await checkCartStatus(products);
//   }, [products, checkCartStatus]);

//   useEffect(() => {
//     const handleCartUpdate = () => updateCartStatus();
//     window.addEventListener('cart-update', handleCartUpdate);
//     window.addEventListener('auth-change', handleCartUpdate);
//     return () => {
//       window.removeEventListener('cart-update', handleCartUpdate);
//       window.removeEventListener('auth-change', handleCartUpdate);
//     };
//   }, [updateCartStatus]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((previous) => ({ ...previous, [productId]: isInCart }));
//   }, []);

//   const updateSlider = useCallback(() => {
//     const slider = sliderRef.current;
//     if (!slider) return;
//     const { scrollLeft, scrollWidth, clientWidth } = slider;
//     const tolerance = 10;
//     const maxScroll = Math.max(0, scrollWidth - clientWidth);
//     setCanScrollLeft(scrollLeft > tolerance);
//     setCanScrollRight(scrollLeft < maxScroll - tolerance);
//     setActivePage(clientWidth ? Math.round(scrollLeft / clientWidth) : 0);
//     setTotalPages(Math.max(1, Math.ceil(scrollWidth / Math.max(clientWidth, 1))));
//   }, []);

//   useEffect(() => {
//     const slider = sliderRef.current;
//     if (!slider || isLoading || !products.length) return;
//     updateSlider();
//     const observer = new ResizeObserver(updateSlider);
//     observer.observe(slider);
//     slider.addEventListener('scroll', updateSlider, { passive: true });
//     return () => {
//       slider.removeEventListener('scroll', updateSlider);
//       observer.disconnect();
//     };
//   }, [products, isLoading, updateSlider]);

//   const scrollSlider = (direction) => {
//     const slider = sliderRef.current;
//     if (!slider) return;
//     slider.scrollBy({
//       left: direction === 'left' ? -slider.clientWidth : slider.clientWidth,
//       behavior: 'smooth',
//     });
//   };

//   const goToPage = (page) => {
//     const slider = sliderRef.current;
//     if (!slider) return;
//     slider.scrollTo({ left: page * slider.clientWidth, behavior: 'smooth' });
//   };

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[300px] items-center justify-center bg-white">
//         <Loader2 className="h-8 w-8 animate-spin text-[#3279B7]" />
//       </div>
//     );
//   }
//   if (!products.length) return null;

//   return (
//     <>
//       <section className="w-full bg-white py-7 sm:py-9 lg:py-10">
//         <div className="mx-auto w-full max-w-[1450px] px-3 sm:px-5 lg:px-8">
//           <div className="mb-4 flex items-end justify-between gap-3">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h2 className="text-[20px] font-extrabold tracking-tight text-[#172b42] sm:text-[24px]">
//                   Featured Products
//                 </h2>
//                 <span className="text-xl leading-none text-[#e6bd35]">✦</span>
//               </div>
//               <p className="mt-0.5 text-[11px] text-[#626b75] sm:text-xs">
//                 Handpicked favorites for happy little explorers!
//               </p>
//             </div>
//             <Link
//               href="/products"
//               className="shrink-0 pb-1 text-[11px] font-semibold text-[#d94b75] transition hover:text-[#ad3159] sm:text-xs"
//             >
//               View All <span aria-hidden="true">→</span>
//             </Link>
//           </div>

//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => scrollSlider('left')}
//               disabled={!canScrollLeft}
//               aria-label="Previous featured products"
//               className="absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)] disabled:pointer-events-none disabled:opacity-0 sm:flex"
//             >
//               <ChevronLeft className="h-5 w-5" />
//             </button>

//             <div
//               ref={sliderRef}
//               className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2"
//               style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//             >
//               {products.map((product) => (
//                 <div
//                   key={product._id || product.id}
//                   className="w-[calc((100%-12px)/2)] shrink-0 snap-start sm:w-[calc((100%-24px)/3)] md:w-[calc((100%-36px)/4)] lg:w-[calc((100%-48px)/5)]"
//                 >
//                   <FeaturedProductCard
//                     product={product}
//                     isInCart={productsInCart[product._id || product.id] || false}
//                     onCartStatusChange={onCartStatusChange}
//                     onViewInCart={() => setIsCartOpen(true)}
//                   />
//                 </div>
//               ))}
//             </div>

//             <button
//               type="button"
//               onClick={() => scrollSlider('right')}
//               disabled={!canScrollRight}
//               aria-label="Next featured products"
//               className="absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)] disabled:pointer-events-none disabled:opacity-0 sm:flex"
//             >
//               <ChevronRight className="h-5 w-5" />
//             </button>

//             {totalPages > 1 && (
//               <div className="mt-4 flex items-center justify-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => scrollSlider('left')}
//                   disabled={!canScrollLeft}
//                   aria-label="Previous products"
//                   className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30 sm:hidden"
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </button>
//                 <div className="flex items-center gap-1.5">
//                   {Array.from({ length: totalPages }, (_, page) => (
//                     <button
//                       key={page}
//                       type="button"
//                       onClick={() => goToPage(page)}
//                       aria-label={`Go to slide ${page + 1}`}
//                       className={`h-1.5 rounded-full transition-all duration-300 ${
//                         activePage === page
//                           ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
//                           : 'w-1.5 bg-gray-300 hover:bg-gray-400'
//                       }`}
//                     />
//                   ))}
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => scrollSlider('right')}
//                   disabled={!canScrollRight}
//                   aria-label="Next products"
//                   className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30 sm:hidden"
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>
//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//     </>
//   );
// }



'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShoppingCart,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Star,
  AlertTriangle,
  Heart,
  Eye,
  Zap,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';
import CartSidebar from '../CartSidebar';
import BuyNowChoiceModal from '../BuyNowChoiceModal';

const API_URL = 'http://localhost:5000';

const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};

const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

/* ============================================================
   PRODUCT CARD
   ============================================================ */
function FeaturedProductCard({
  product,
  isInCart: propIsInCart,
  onCartStatusChange,
  onViewInCart,
}) {
  const [cartStatusLoading, setCartStatusLoading] = useState(false);
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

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

  const hasVariants = Boolean(product?.hasVariants);

  const totalVariantStock = hasVariants
    ? (product.variantTypes || []).reduce((sum, vt) => {
        return (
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
          }, 0)
        );
      }, 0)
    : 0;

  const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;

  const isLowStock =
    product?.stockAlertQuantity > 0 && effectiveStock <= product.stockAlertQuantity;
  const isOutOfStock = effectiveStock <= 0;
  const rating = product?.rating ? Number(product.rating) : 4.7;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  useEffect(() => {
    if (!isHovered) {
      setHasUserNavigated(false);
      setActiveIndex(0);
    }
  }, [isHovered]);

  const handleToggleLike = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (likedLoading) return;
    setLikedLoading(true);
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('wishlistSessionId');
      if (!token && !sessionId) {
        sessionId = `wish_session_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 11)}`;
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
        const nowLiked = data.isInWishlist;
        setIsLiked(nowLiked);
        toast.success(nowLiked ? 'Added to wishlist' : 'Removed from wishlist');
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
      setCartStatusLoading(false);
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
    window.location.href = `/product/${productSlug}#variants`;
  };

  const getCurrentImage = () => {
    const imageIndex =
      isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
        ? 1
        : activeIndex;
    return imageErrors[imageIndex]
      ? '/placeholder-product.jpg'
      : productImages[imageIndex] || productImages[0];
  };

  const changeImage = (event, direction) => {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveIndex((previous) =>
      direction === 'next'
        ? (previous + 1) % productImages.length
        : (previous - 1 + productImages.length) % productImages.length
    );
    setHasUserNavigated(true);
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

  // Small devices: always show love + view icons over the image.
  // Desktop: reveal on hover.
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
        <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3279B7] via-[#5aa0dc] to-[#3279B7] transition-transform duration-500 ease-out group-hover:scale-x-100" />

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
                setImageErrors((previous) => ({ ...previous, [index]: true }));
              }}
              quality={90}
            />
          </Link>

          <span className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/[0.035] via-transparent to-transparent" />

          {discountPercent > 0 && (
            <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-[0_4px_10px_rgba(232,75,93,0.35)]">
              -{discountPercent}%
            </span>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
              <span className="rounded-full border border-white/40 bg-[#252525] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg">
                Out of Stock
              </span>
            </div>
          )}
          {!isOutOfStock && isLowStock && (
            <span className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-1 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
              <AlertTriangle className="h-3 w-3" /> Only {effectiveStock} left
            </span>
          )}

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
              onClick={handleViewDetails}
              aria-label="Quick view"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3279B7]/30 hover:text-[#3279B7] hover:shadow-[0_6px_16px_rgba(50,121,183,0.2)]"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {hasMultipleImages && (
            <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <button
                type="button"
                onClick={(event) => changeImage(event, 'prev')}
                aria-label="Previous image"
                className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={(event) => changeImage(event, 'next')}
                aria-label="Next image"
                className="flex h-7 w-7 items-center justify-center text-black transition-transform hover:scale-110"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>

        <div className="relative flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-3.5">
          <Link href={`/product/${productSlug}`} className="min-h-[36px]">
            <h3 className="line-clamp-2 text-[12px] font-medium leading-[1.45] text-[#2b2b2b] transition-colors duration-300 group-hover:text-[#3279B7] sm:text-[13px]">
              {productName}
            </h3>
          </Link>
          <div className="mt-1.5 flex items-center gap-1">
            <div className="flex items-center gap-0.5">{renderStars()}</div>
            <span className="text-[10px] font-medium text-gray-600">
              {rating.toFixed(1)}
            </span>
            {product?.reviewCount > 0 && (
              <span className="text-[10px] text-gray-400">
                ({product.reviewCount})
              </span>
            )}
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

            <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-1.5">
              {hasVariants ? (
                <button
                  type="button"
                  onClick={handleViewDetails}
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
                    onClick={handleBuyNow}
                    disabled={isOutOfStock || buyNowLoading}
                    aria-label="Buy now"
                    className="group/buy relative flex h-7 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap overflow-hidden rounded-full bg-[#3279B7] px-2 text-[9px] font-semibold text-white shadow-[0_4px_12px_rgba(50,121,183,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2868a0] hover:shadow-[0_6px_18px_rgba(50,121,183,0.45)] disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:gap-1 sm:px-2.5 sm:text-[11px] lg:h-9 lg:px-3 lg:text-[12px]"
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/buy:opacity-100" />
                    {buyNowLoading ? (
                      <Loader2 className="relative h-3 w-3 animate-spin sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                    ) : (
                      <Zap className="relative h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                    )}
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

/* ============================================================
   OUTER — FEATURED PRODUCTS SLIDER
   ============================================================ */
export default function FeaturedProducts() {
  const sliderRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const MAX_DOTS = 3;

  const checkCartStatus = useCallback(async (productsList) => {
    if (!productsList?.length) return;
    const productIds = productsList.map((item) => item._id || item.id).filter(Boolean);
    if (!productIds.length) return;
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
      const response = await fetch(`${API_URL}/api/cart/check-status`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds }),
      });
      const data = await response.json();
      if (data.success) setProductsInCart(data.data);
      else {
        const empty = {};
        productIds.forEach((id) => {
          empty[id] = false;
        });
        setProductsInCart(empty);
      }
    } catch (error) {
      console.error('Error checking cart status:', error);
      const empty = {};
      productIds.forEach((id) => {
        empty[id] = false;
      });
      setProductsInCart(empty);
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${API_URL}/api/products?isFeatured=true&limit=50`);
        const data = await response.json();
        if (data.success) {
          const filtered = data.data.filter((item) => item.isActive !== false);
          setProducts(filtered);
          await checkCartStatus(filtered);
        }
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [checkCartStatus]);

  const updateCartStatus = useCallback(async () => {
    if (products.length) await checkCartStatus(products);
  }, [products, checkCartStatus]);

  useEffect(() => {
    const handleCartUpdate = () => updateCartStatus();
    window.addEventListener('cart-update', handleCartUpdate);
    window.addEventListener('auth-change', handleCartUpdate);
    return () => {
      window.removeEventListener('cart-update', handleCartUpdate);
      window.removeEventListener('auth-change', handleCartUpdate);
    };
  }, [updateCartStatus]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((previous) => ({ ...previous, [productId]: isInCart }));
  }, []);

  const updateSlider = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const { scrollLeft, scrollWidth, clientWidth } = slider;
    const tolerance = 10;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    setCanScrollLeft(scrollLeft > tolerance);
    setCanScrollRight(scrollLeft < maxScroll - tolerance);
    setActivePage(clientWidth ? Math.round(scrollLeft / clientWidth) : 0);
    setTotalPages(Math.max(1, Math.ceil(scrollWidth / Math.max(clientWidth, 1))));
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || isLoading || !products.length) return;
    updateSlider();
    const observer = new ResizeObserver(updateSlider);
    observer.observe(slider);
    slider.addEventListener('scroll', updateSlider, { passive: true });
    return () => {
      slider.removeEventListener('scroll', updateSlider);
      observer.disconnect();
    };
  }, [products, isLoading, updateSlider]);

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({
      left: direction === 'left' ? -slider.clientWidth : slider.clientWidth,
      behavior: 'smooth',
    });
  };

  const goToPage = (page) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollTo({ left: page * slider.clientWidth, behavior: 'smooth' });
  };

  // ---- Capped dots (max 3) ----
  const dotCount = Math.min(totalPages, MAX_DOTS);
  const activeDot =
    totalPages <= 1
      ? 0
      : Math.round((activePage / Math.max(1, totalPages - 1)) * (dotCount - 1));

  const goToDot = (i) => {
    if (dotCount <= 1) return;
    const target = Math.round((i / (dotCount - 1)) * (totalPages - 1));
    goToPage(Math.max(0, Math.min(totalPages - 1, target)));
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-[#3279B7]" />
      </div>
    );
  }
  if (!products.length) return null;

  return (
    <>
      <section className="w-full bg-white py-7 sm:py-9 lg:py-10">
        <div className="mx-auto w-full max-w-[1450px] px-3 sm:px-5 lg:px-8">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[20px] font-extrabold tracking-tight text-[#172b42] sm:text-[24px]">
                  Featured Products
                </h2>
                <span className="text-xl leading-none text-[#e6bd35]">✦</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#626b75] sm:text-xs">
                Handpicked favorites for happy little explorers!
              </p>
            </div>
            <Link
              href="/products"
              className="shrink-0 pb-1 text-[11px] font-semibold text-[#d94b75] transition hover:text-[#ad3159] sm:text-xs"
            >
              View All <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollSlider('left')}
              disabled={!canScrollLeft}
              aria-label="Previous featured products"
              className="absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)] disabled:pointer-events-none disabled:opacity-0 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={sliderRef}
              className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {products.map((product) => (
                <div
                  key={product._id || product.id}
                  className="w-[calc((100%-12px)/2)] shrink-0 snap-start sm:w-[calc((100%-24px)/3)] md:w-[calc((100%-36px)/4)] lg:w-[calc((100%-48px)/5)]"
                >
                  <FeaturedProductCard
                    product={product}
                    isInCart={productsInCart[product._id || product.id] || false}
                    onCartStatusChange={onCartStatusChange}
                    onViewInCart={() => setIsCartOpen(true)}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollSlider('right')}
              disabled={!canScrollRight}
              aria-label="Next featured products"
              className="absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)] disabled:pointer-events-none disabled:opacity-0 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {totalPages > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSlider('left')}
                  disabled={!canScrollLeft}
                  aria-label="Previous products"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30 sm:hidden"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Capped dots (max 3) */}
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: dotCount }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goToDot(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeDot === i
                          ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
                          : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollSlider('right')}
                  disabled={!canScrollRight}
                  aria-label="Next products"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30 sm:hidden"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
