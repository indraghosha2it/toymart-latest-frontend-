// 'use client';

// import { useState, useEffect, useCallback, useRef } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import {
//   ShoppingCart,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
//   Star,
//   AlertTriangle,
//   Heart,
//   Eye,
//   CheckCircle,
//   Zap,
//   Package,
//   Sparkles,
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

// // ============================================================
// // ProductCard — exact copy of ProductGridSection's ProductCard
// // ============================================================
// function ProductCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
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

//         {/* IMAGE */}
//         <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]">
//           <Link href={`/product/${productSlug}`} className="absolute inset-0">
//             <Image
//               src={getCurrentImage()}
//               alt={productName}
//               fill
//               sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
//               className="object-contain p-3 drop-shadow-[0_6px_14px_rgba(0,0,0,0.06)] transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:p-4"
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
//             <span className="absolute left-2 top-2 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-2 py-0.5 text-[9px] font-bold tracking-wide text-white shadow-[0_4px_10px_rgba(232,75,93,0.35)]">
//               -{discountPercent}%
//             </span>
//           )}
//           {isOutOfStock && (
//             <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
//               <span className="rounded-full border border-white/40 bg-[#252525] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-lg">
//                 Out of Stock
//               </span>
//             </div>
//           )}
//           {!isOutOfStock && isLowStock && (
//             <span className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-1.5 py-0.5 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
//               <AlertTriangle className="h-2.5 w-2.5" /> {effectiveStock} left
//             </span>
//           )}

//           <div
//             className={`absolute right-2 top-2 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
//           >
//             <button
//               type="button"
//               onClick={handleToggleLike}
//               disabled={likedLoading}
//               aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
//               className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_3px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#e84b5d]/30 hover:text-[#e84b5d] hover:shadow-[0_5px_12px_rgba(232,75,93,0.2)] disabled:opacity-60"
//             >
//               {likedLoading ? (
//                 <Loader2 className="h-3 w-3 animate-spin" />
//               ) : (
//                 <Heart
//                   className={`h-3 w-3 transition-transform ${
//                     isLiked ? 'fill-[#e84b5d] text-[#e84b5d] scale-110' : ''
//                   }`}
//                 />
//               )}
//             </button>
//             <button
//               type="button"
//               onClick={handleViewDetails}
//               aria-label="Quick view"
//               className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_3px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3279B7]/30 hover:text-[#3279B7] hover:shadow-[0_5px_12px_rgba(50,121,183,0.2)]"
//             >
//               <Eye className="h-3 w-3" />
//             </button>
//           </div>

//           {hasMultipleImages && (
//             <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
//               <button
//                 type="button"
//                 onClick={(event) => changeImage(event, 'prev')}
//                 aria-label="Previous image"
//                 className="rounded-full p-0.5 transition-transform duration-200 hover:scale-125"
//               >
//                 <ChevronLeft className="h-4 w-4 text-[#1f1f1f] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]" />
//               </button>
//               <button
//                 type="button"
//                 onClick={(event) => changeImage(event, 'next')}
//                 aria-label="Next image"
//                 className="rounded-full p-0.5 transition-transform duration-200 hover:scale-125"
//               >
//                 <ChevronRight className="h-4 w-4 text-[#1f1f1f] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]" />
//               </button>
//             </div>
//           )}
//         </div>

//         {/* DETAILS */}
//         <div className="relative flex flex-1 flex-col px-2.5 pb-2.5 pt-2 sm:px-3">
//           <Link href={`/product/${productSlug}`} className="min-h-[34px]">
//             <h3 className="line-clamp-2 text-[12px] font-medium leading-[1.4] text-[#2b2b2b] transition-colors duration-300 group-hover:text-[#3279B7] sm:text-[13px]">
//               {productName}
//             </h3>
//           </Link>

//           <div className="mt-1 flex items-center gap-1">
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

//           <div className="mt-1.5 flex w-full min-w-0 items-center justify-between gap-1 border-t border-[#efe6d8]/70 pt-2">
//             {/* PRICE */}
//             <div className="min-w-0 flex-1 overflow-hidden">
//               <p className="whitespace-nowrap text-[10px] font-bold tracking-tight text-[#1f1f1f] sm:text-[12px] lg:text-[14px]">
//                 <span className="text-[9px] font-semibold text-[#8a7a63] sm:text-[10px]">Tk.</span>{' '}
//                 {formatPrice(currentPrice)}
//               </p>

//               {discountPercent > 0 && (
//                 <p className="whitespace-nowrap text-[9px] text-gray-400 line-through sm:text-[10px]">
//                   Tk. {formatPrice(regularPrice)}
//                 </p>
//               )}
//             </div>

//             {/* BUTTONS */}
//             <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-1.5">
//               {hasVariants ? (
//                 <button
//                   type="button"
//                   onClick={handleViewDetails}
//                   disabled={isOutOfStock}
//                   aria-label="Select variant"
//                   className="flex h-6 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-[#3279B7] px-1.5 text-[8px] font-semibold text-white shadow-[0_3px_10px_rgba(50,121,183,0.25)] transition-all duration-300 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:gap-1 sm:px-2 sm:text-[10px] md:h-8 md:px-2.5 md:text-[11px]"
//                 >
//                   <CheckCircle className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
//                   <span>Select Variant</span>
//                 </button>
//               ) : (
//                 <>
//                   <button
//                     type="button"
//                     onClick={handleBuyNow}
//                     disabled={isOutOfStock || buyNowLoading}
//                     aria-label="Buy now"
//                     className="flex h-6 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-[#3279B7] px-1.5 text-[8px] font-semibold text-white shadow-[0_3px_10px_rgba(50,121,183,0.25)] transition-all duration-300 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:gap-1 sm:px-2 sm:text-[10px] md:h-8 md:px-2.5 md:text-[11px]"
//                   >
//                     {buyNowLoading ? (
//                       <Loader2 className="h-2.5 w-2.5 animate-spin" />
//                     ) : (
//                       <>
//                         <Zap className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
//                         <span>Buy Now</span>
//                       </>
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleAddToCart}
//                     disabled={isOutOfStock || cartStatusLoading}
//                     aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                     className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:w-7 md:h-8 md:w-8 ${
//                       isInCart
//                         ? 'bg-[#2B7D4A] text-white'
//                         : 'border border-[#3279B7]/30 bg-white text-[#3279B7]'
//                     }`}
//                   >
//                     {cartStatusLoading ? (
//                       <Loader2 className="h-2.5 w-2.5 animate-spin sm:h-3 sm:w-3" />
//                     ) : (
//                       <ShoppingCart className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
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
// // Page
// // ============================================================
// export default function ActionFigurePage() {
//   const router = useRouter();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const containerRef = useRef(null);

//   const [mobileStartIndex, setMobileStartIndex] = useState(0);
//   const mobileItemsPerView = 2;

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     setMobileStartIndex(0);
//   }, [products]);

//   const checkCartStatus = async (productsList) => {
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
//       else {
//         const empty = {};
//         productIds.forEach((id) => (empty[id] = false));
//         setProductsInCart(empty);
//       }
//     } catch (err) {
//       console.error('Error checking cart status:', err);
//       const empty = {};
//       productIds.forEach((id) => (empty[id] = false));
//       setProductsInCart(empty);
//     }
//   };

//   useEffect(() => {
//     const fetchProducts = async () => {
//       setLoading(true);
//       setError('');
//       try {
//         // Try with the query param first
//         let res = await fetch(
//           `${API_URL}/api/products?animatedFigure=true&limit=100&isActive=true`
//         );
//         let data = await res.json();

//         let list = [];
//         if (data.success && Array.isArray(data.data)) {
//           list = data.data;
//         }

//         // If the backend ignored the animatedFigure filter, fetch all and filter client-side
//         if (!list.some((p) => p.animatedFigure === true) && list.length > 0) {
//           const allRes = await fetch(`${API_URL}/api/products?limit=200&isActive=true`);
//           const allData = await allRes.json();
//           if (allData.success && Array.isArray(allData.data)) {
//             list = allData.data.filter((p) => p.animatedFigure === true);
//           }
//         }

//         // Final client-side safety filter (even if backend returned some)
//         list = list.filter((p) => p.animatedFigure === true);

//         setProducts(list);
//         await checkCartStatus(list);
//       } catch (err) {
//         console.error('Error fetching action figures:', err);
//         setError('Failed to load products');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (products.length > 0) checkCartStatus(products);
//     };
//     window.addEventListener('cart-update', handleCartUpdate);
//     return () => window.removeEventListener('cart-update', handleCartUpdate);
//   }, [products]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   // Same 6-per-row grid as ProductGridSection
//   const itemsPerRow = 6;
//   const totalPages = Math.ceil(products.length / itemsPerRow);
//   const currentProducts = products.slice(
//     currentIndex * itemsPerRow,
//     (currentIndex + 1) * itemsPerRow
//   );

//   const handleMobileNext = () => {
//     const maxStart = Math.max(0, products.length - mobileItemsPerView);
//     if (mobileStartIndex < maxStart) {
//       setMobileStartIndex(Math.min(mobileStartIndex + mobileItemsPerView, maxStart));
//     }
//   };
//   const handleMobilePrev = () => {
//     if (mobileStartIndex > 0) {
//       setMobileStartIndex(Math.max(mobileStartIndex - mobileItemsPerView, 0));
//     }
//   };
//   const mobileVisibleProducts = products.slice(
//     mobileStartIndex,
//     mobileStartIndex + mobileItemsPerView
//   );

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

//   const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
//   const showMobilePrev = mobileStartIndex > 0;
//   const showMobileNext = mobileStartIndex + mobileItemsPerView < products.length;

//   return (
//     <>
//       <Navbar />

//       <main className="min-h-screen bg-white">
//         <div className="mx-auto w-full max-w-[1450px] px-3 py-6 sm:px-4 sm:py-8 lg:px-8">
//           {/* HERO / HEADER */}
//           <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h1 className="text-[22px] font-extrabold tracking-tight text-[#172b42] sm:text-[28px]">
//                   Action Figures
//                 </h1>
//                 <Sparkles className="h-5 w-5 text-[#e6bd35]" />
//               </div>
//               <p className="mt-0.5 text-[12px] text-[#626b75] sm:text-sm">
//                 Collectible action figures — pose them, display them, love them.
//               </p>
//             </div>
//             <Link
//               href="/products"
//               className="shrink-0 pb-1 text-[11px] font-semibold text-[#d94b75] transition hover:text-[#ad3159] sm:text-xs"
//             >
//               All Products <span aria-hidden="true">→</span>
//             </Link>
//           </div>

//           {/* LOADING */}
//           {loading && (
//             <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
//               {Array.from({ length: 6 }).map((_, i) => (
//                 <div
//                   key={i}
//                   className="flex flex-col rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-2.5"
//                 >
//                   <div className="aspect-square w-full animate-pulse rounded-xl bg-[#f0e9dc]" />
//                   <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-[#f0e9dc]" />
//                   <div className="mt-1 h-3 w-1/2 animate-pulse rounded bg-[#f0e9dc]" />
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* ERROR */}
//           {!loading && error && (
//             <div className="rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] py-16 text-center">
//               <Package className="mx-auto mb-3 h-12 w-12 text-[#626b75]" />
//               <p className="mb-3 text-sm text-[#4a5560]">{error}</p>
//               <button
//                 onClick={() => window.location.reload()}
//                 className="rounded-full bg-[#3279B7] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2868a0]"
//               >
//                 Retry
//               </button>
//             </div>
//           )}

//           {/* EMPTY */}
//           {!loading && !error && products.length === 0 && (
//             <div className="rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] py-16 text-center">
//               <Package className="mx-auto mb-3 h-12 w-12 text-[#626b75]" />
//               <p className="mb-3 text-sm text-[#4a5560]">
//                 No action figures available right now.
//               </p>
//               <Link
//                 href="/products"
//                 className="inline-block rounded-full bg-[#3279B7] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2868a0]"
//               >
//                 Browse All Products
//               </Link>
//             </div>
//           )}

//           {/* PRODUCTS */}
//           {!loading && !error && products.length > 0 && (
//             <div ref={containerRef} className="relative">
//               {/* LEFT ARROW */}
//               {totalPages > 1 && (
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentIndex === 0}
//                   aria-label="Previous products"
//                   className={`absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
//                     currentIndex > 0
//                       ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
//                       : 'pointer-events-none opacity-0'
//                   }`}
//                 >
//                   <ChevronLeft className="h-5 w-5" />
//                 </button>
//               )}

//               {/* DESKTOP GRID */}
//               <div className="hidden md:block">
//                 <div className={`grid ${gridCols} gap-2.5 sm:gap-3`}>
//                   {currentProducts.map((product) => {
//                     const productId = product._id || product.id;
//                     return (
//                       <ProductCard
//                         key={productId}
//                         product={product}
//                         isInCart={productsInCart[productId] || false}
//                         onCartStatusChange={onCartStatusChange}
//                         onViewInCart={() => setIsCartOpen(true)}
//                       />
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* MOBILE GRID */}
//               <div className="md:hidden">
//                 <div className="flex gap-2.5 overflow-hidden">
//                   {mobileVisibleProducts.map((product) => {
//                     const productId = product._id || product.id;
//                     return (
//                       <div key={productId} className="w-[48%] flex-shrink-0">
//                         <ProductCard
//                           product={product}
//                           isInCart={productsInCart[productId] || false}
//                           onCartStatusChange={onCartStatusChange}
//                           onViewInCart={() => setIsCartOpen(true)}
//                         />
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* RIGHT ARROW */}
//               {totalPages > 1 && (
//                 <button
//                   type="button"
//                   onClick={handleNext}
//                   disabled={currentIndex === totalPages - 1}
//                   aria-label="Next products"
//                   className={`absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
//                     currentIndex < totalPages - 1
//                       ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
//                       : 'pointer-events-none opacity-0'
//                   }`}
//                 >
//                   <ChevronRight className="h-5 w-5" />
//                 </button>
//               )}

//               {/* DESKTOP DOTS */}
//               {totalPages > 1 && (
//                 <div className="hidden md:flex items-center justify-center mt-4 gap-1.5">
//                   {Array.from({ length: totalPages }).map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setCurrentIndex(index)}
//                       aria-label={`Go to page ${index + 1}`}
//                       className={`h-1.5 rounded-full transition-all duration-300 ${
//                         index === currentIndex
//                           ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
//                           : 'w-1.5 bg-gray-300 hover:bg-gray-400'
//                       }`}
//                     />
//                   ))}
//                 </div>
//               )}

//               {/* MOBILE ARROWS + DOTS */}
//               {isMobile && products.length > mobileItemsPerView && (
//                 <div className="flex items-center justify-center gap-4 mt-3 md:hidden">
//                   <button
//                     onClick={handleMobilePrev}
//                     disabled={!showMobilePrev}
//                     className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
//                     aria-label="Previous products"
//                   >
//                     <ChevronLeft className="h-4 w-4" />
//                   </button>
//                   <div className="flex items-center gap-1.5">
//                     {Array.from({
//                       length: Math.ceil(products.length / mobileItemsPerView),
//                     }).map((_, index) => {
//                       const isActive =
//                         Math.floor(mobileStartIndex / mobileItemsPerView) === index;
//                       return (
//                         <button
//                           key={index}
//                           onClick={() => {
//                             const newStart = index * mobileItemsPerView;
//                             setMobileStartIndex(
//                               Math.min(newStart, products.length - mobileItemsPerView)
//                             );
//                           }}
//                           aria-label={`Go to page ${index + 1}`}
//                           className={`h-1.5 rounded-full transition-all duration-300 ${
//                             isActive
//                               ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
//                               : 'w-1.5 bg-gray-300 hover:bg-gray-400'
//                           }`}
//                         />
//                       );
//                     })}
//                   </div>
//                   <button
//                     onClick={handleMobileNext}
//                     disabled={!showMobileNext}
//                     className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
//                     aria-label="Next products"
//                   >
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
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
  Truck,
  ShieldCheck,
  Headset,
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Flame,
  Star,
  Box,
  Crown,
  Menu,
  X,
  Check,
  Zap,
  Package,
  Eye,
  CheckCircle,
  AlertTriangle,
  Loader2,
  TrendingUp,
  Sparkles,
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

// ============================================================
// ProductCard — exact copy of ProductGridSection's ProductCard
// ============================================================
function ProductCard({ product, isInCart: propIsInCart, onCartStatusChange, onViewInCart }) {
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

  const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;

  const isLowStock =
    product?.stockAlertQuantity > 0 && effectiveStock <= product.stockAlertQuantity;
  const isOutOfStock = effectiveStock <= 0;
  const rating = product?.rating ? Number(product.rating) : 4.7;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const reviewCount =
    product?.reviewStats?.totalReviews || product?.reviews?.length || 0;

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
    window.location.href = hasVariants
      ? `/product/${productSlug}#variants`
      : `/product/${productSlug}`;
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
      <article className="relative  flex h-full flex-col overflow-hidden rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] shadow-[0_2px_8px_rgba(120,90,40,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#e3d5bf] hover:shadow-[0_18px_40px_-12px_rgba(50,121,183,0.18),0_8px_20px_-8px_rgba(120,90,40,0.12)]">
        <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3279B7] via-[#5aa0dc] to-[#3279B7] transition-transform duration-500 ease-out group-hover:scale-x-100" />

        {/* IMAGE */}
        <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]">
          <Link href={`/product/${productSlug}`} className="absolute inset-0">
            <Image
              src={getCurrentImage()}
              alt={productName}
              fill
              sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
              className="object-contain p-3 drop-shadow-[0_6px_14px_rgba(0,0,0,0.06)] transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:p-4"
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
            <span className="absolute left-2 top-2 z-10 rounded-full bg-gradient-to-r from-[#e84b5d] to-[#d63a4d] px-2 py-0.5 text-[9px] font-bold tracking-wide text-white shadow-[0_4px_10px_rgba(232,75,93,0.35)]">
              -{discountPercent}%
            </span>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
              <span className="rounded-full border border-white/40 bg-[#252525] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-lg">
                Out of Stock
              </span>
            </div>
          )}
          {!isOutOfStock && isLowStock && (
            <span className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-1.5 py-0.5 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
              <AlertTriangle className="h-2.5 w-2.5" /> {effectiveStock} left
            </span>
          )}

          <div
            className={`absolute right-2 top-2 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
          >
            <button
              type="button"
              onClick={handleToggleLike}
              disabled={likedLoading}
              aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_3px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#e84b5d]/30 hover:text-[#e84b5d] hover:shadow-[0_5px_12px_rgba(232,75,93,0.2)] disabled:opacity-60"
            >
              {likedLoading ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Heart
                  className={`h-3 w-3 transition-transform ${
                    isLiked ? 'fill-[#e84b5d] text-[#e84b5d] scale-110' : ''
                  }`}
                />
              )}
            </button>
            <button
              type="button"
              onClick={handleViewDetails}
              aria-label="Quick view"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-600 shadow-[0_3px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3279B7]/30 hover:text-[#3279B7] hover:shadow-[0_5px_12px_rgba(50,121,183,0.2)]"
            >
              <Eye className="h-3 w-3" />
            </button>
          </div>

          {hasMultipleImages && (
            <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
              <button
                type="button"
                onClick={(event) => changeImage(event, 'prev')}
                aria-label="Previous image"
                className="rounded-full p-0.5 transition-transform duration-200 hover:scale-125"
              >
                <ChevronLeft className="h-4 w-4 text-[#1f1f1f] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]" />
              </button>
              <button
                type="button"
                onClick={(event) => changeImage(event, 'next')}
                aria-label="Next image"
                className="rounded-full p-0.5 transition-transform duration-200 hover:scale-125"
              >
                <ChevronRight className="h-4 w-4 text-[#1f1f1f] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]" />
              </button>
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="relative flex flex-1 flex-col px-2.5 pb-2.5 pt-2 sm:px-3">
          <Link href={`/product/${productSlug}`} className="min-h-[34px]">
            <h3 className="line-clamp-2 text-[12px] font-medium leading-[1.4] text-[#2b2b2b] transition-colors duration-300 group-hover:text-[#3279B7] sm:text-[13px]">
              {productName}
            </h3>
          </Link>

          <div className="mt-1 flex items-center gap-1">
            <div className="flex items-center gap-0.5">{renderStars()}</div>
            <span className="text-[10px] font-medium text-gray-600">
              {rating.toFixed(1)}
            </span>
            {reviewCount > 0 && (
              <span className="text-[10px] text-gray-400">({reviewCount})</span>
            )}
          </div>

          <div className="mt-1.5 flex w-full min-w-0 items-center justify-between gap-1 border-t border-[#efe6d8]/70 pt-2">
            {/* PRICE */}
            <div className="min-w-0 flex-1 overflow-hidden">
              <p className="whitespace-nowrap text-[10px] font-bold tracking-tight text-[#1f1f1f] sm:text-[12px] lg:text-[14px]">
                <span className="text-[9px] font-semibold text-[#8a7a63] sm:text-[10px]">Tk.</span>{' '}
                {formatPrice(currentPrice)}
              </p>

              {discountPercent > 0 && (
                <p className="whitespace-nowrap text-[9px] text-gray-400 line-through sm:text-[10px]">
                  Tk. {formatPrice(regularPrice)}
                </p>
              )}
            </div>

            {/* BUTTONS */}
            <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-1.5">
              {hasVariants ? (
                <button
                  type="button"
                  onClick={handleViewDetails}
                  disabled={isOutOfStock}
                  aria-label="Select variant"
                  className="flex h-6 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-[#3279B7] px-1.5 text-[8px] font-semibold text-white shadow-[0_3px_10px_rgba(50,121,183,0.25)] transition-all duration-300 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:gap-1 sm:px-2 sm:text-[10px] md:h-8 md:px-2.5 md:text-[11px]"
                >
                  <CheckCircle className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
                  <span>Select Variant</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={isOutOfStock || buyNowLoading}
                    aria-label="Buy now"
                    className="flex h-6 shrink-0 items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-[#3279B7] px-1.5 text-[8px] font-semibold text-white shadow-[0_3px_10px_rgba(50,121,183,0.25)] transition-all duration-300 hover:bg-[#2868a0] disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:gap-1 sm:px-2 sm:text-[10px] md:h-8 md:px-2.5 md:text-[11px]"
                  >
                    {buyNowLoading ? (
                      <Loader2 className="h-2.5 w-2.5 animate-spin" />
                    ) : (
                      <>
                        <Zap className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
                        <span>Buy Now</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={isOutOfStock || cartStatusLoading}
                    aria-label={isInCart ? 'View in cart' : 'Add to cart'}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:h-7 sm:w-7 md:h-8 md:w-8 ${
                      isInCart
                        ? 'bg-[#2B7D4A] text-white'
                        : 'border border-[#3279B7]/30 bg-white text-[#3279B7]'
                    }`}
                  >
                    {cartStatusLoading ? (
                      <Loader2 className="h-2.5 w-2.5 animate-spin sm:h-3 sm:w-3" />
                    ) : (
                      <ShoppingCart className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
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

// ============================================================
// Section heading
// ============================================================
function SectionHeading({ icon: Icon, title, subtitle, link, linkText }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <Icon size={27} className="shrink-0 text-[#3279B7]" />
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold leading-tight text-gray-900 sm:text-xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-gray-500 sm:text-xs">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {link && (
        <Link
          href={link}
          className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#3279B7] transition hover:text-[#2F686E]"
        >
          {linkText || 'View All'}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

// ============================================================
// Page
// ============================================================
export default function ActionFiguresPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);
  const arrivalRef = useRef(null);

  const [mobileStartIndex, setMobileStartIndex] = useState(0);
  const mobileItemsPerView = 2;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    setMobileStartIndex(0);
  }, [products]);

  // Cart status
  const checkCartStatus = async (productsList) => {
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
      else {
        const empty = {};
        productIds.forEach((id) => (empty[id] = false));
        setProductsInCart(empty);
      }
    } catch (err) {
      console.error('Error checking cart status:', err);
      const empty = {};
      productIds.forEach((id) => (empty[id] = false));
      setProductsInCart(empty);
    }
  };

  // Fetch animatedFigure products + categories
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch products — try query param first, fall back to client-side filter
        let res = await fetch(
          `${API_URL}/api/products?animatedFigure=true&limit=100&isActive=true`
        );
        let data = await res.json();

        let list = [];
        if (data.success && Array.isArray(data.data)) {
          list = data.data;
        }

        // If the backend ignored the query param, fetch all and filter locally
        if (!list.some((p) => p.animatedFigure === true)) {
          const allRes = await fetch(
            `${API_URL}/api/products?limit=200&isActive=true`
          );
          const allData = await allRes.json();
          if (allData.success && Array.isArray(allData.data)) {
            list = allData.data;
          }
        }

        list = list.filter((p) => p.animatedFigure === true);

        setProducts(list);
        await checkCartStatus(list);

        // Fetch categories (for "Shop by Anime Universe")
       // Fetch anime categories (public endpoint)
try {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const catRes = await fetch(`${API_URL}/api/anime-categories`, { headers });
  const catData = await catRes.json();
  if (catData.success && Array.isArray(catData.data)) {
    setCategories(catData.data);
  }
} catch (e) {
  console.error('Anime categories fetch failed:', e);
}
      } catch (err) {
        console.error('Error fetching action figures:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (products.length > 0) checkCartStatus(products);
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [products]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  // ---- Filtering by search ----
  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        (p.productName || p.name || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    );
  }, [products, search]);

  const trendingProducts = filteredProducts.slice(0, 8);
  const newArrivals = filteredProducts.slice(0, 5);

  // ---- Pagination (6 per row, same as ProductGridSection) ----
  const itemsPerRow = 6;
  const totalPages = Math.ceil(trendingProducts.length / itemsPerRow);
  const currentProducts = trendingProducts.slice(
    currentIndex * itemsPerRow,
    (currentIndex + 1) * itemsPerRow
  );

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
    const maxStart = Math.max(0, products.length - mobileItemsPerView);
    if (mobileStartIndex < maxStart) {
      setMobileStartIndex(Math.min(mobileStartIndex + mobileItemsPerView, maxStart));
    }
  };
  const handleMobilePrev = () => {
    if (mobileStartIndex > 0) {
      setMobileStartIndex(Math.max(mobileStartIndex - mobileItemsPerView, 0));
    }
  };
  const mobileVisibleProducts = products.slice(
    mobileStartIndex,
    mobileStartIndex + mobileItemsPerView
  );

  const scrollArrivals = (direction) => {
    if (!arrivalRef.current) return;
    arrivalRef.current.scrollBy({
      left: direction === 'right' ? 260 : -260,
      behavior: 'smooth',
    });
  };

  const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
  const showMobilePrev = mobileStartIndex > 0;
  const showMobileNext = mobileStartIndex + mobileItemsPerView < products.length;

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-white text-gray-900 -mt-20">
        {/* HERO BANNER */}
        <section className="relative isolate min-h-[260px] overflow-hidden bg-[#07172F] sm:min-h-[300px] lg:min-h-[340px]">
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/action-hero.webp')",
            }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06152B] via-[#06152B]/90 to-transparent" />

          <div className="mx-auto flex min-h-[260px] max-w-[1500px] items-center px-5 py-10 sm:min-h-[300px] sm:px-8 lg:min-h-[340px] lg:px-12">
            <div className="max-w-[480px] text-white">
              <span className="inline-block rounded-full bg-[#F6D329] px-4 py-1.5 text-[10px] font-black text-gray-900 sm:text-xs">
                TOY MART EXCLUSIVE COLLECTION
              </span>

              <h1 className="mt-3 text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Bring Your Favorite
                <span className="block text-[#FFD52D]">
                  Heroes to Life
                </span>
              </h1>

              <p className="mt-3 max-w-[350px] text-xs leading-relaxed text-white/90 sm:text-sm">
                Discover legendary anime characters, iconic action figures and
                collectible statues for every fan.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3279B7] to-[#2698D5] px-5 py-2.5 text-[11px] font-bold text-white shadow-lg transition hover:scale-105"
                >
                  Explore Collection
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/products?sort=best-selling"
                  className="rounded-full border border-white/70 px-5 py-2.5 text-[11px] font-bold text-white transition hover:bg-white hover:text-gray-900"
                >
                  Shop Best Sellers
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SHOP BY CATEGORY */}
        {categories.length > 0 && (
          <section className="mx-auto max-w-[1500px] px-4 pb-5 pt-5 sm:px-6 lg:px-8">
            <SectionHeading
              icon={Zap}
              title="Shop by Anime Universe"
              link="/categories"
              linkText="Explore All"
            />

            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide sm:gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/products?category=${cat._id}`}
                  className="group relative h-[115px] w-[115px] shrink-0 overflow-hidden rounded-xl bg-gray-100 shadow-sm sm:h-[140px] sm:w-[140px]"
                >
                  {cat.image?.url ? (
  <img
    src={cat.image.url}
    alt={cat.name}
    loading="lazy"
    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
  />
) : (
  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3279B7] to-[#2F686E] text-white">
    <Box size={36} />
  </div>
)}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                  <span className="absolute bottom-2 left-1 right-1 text-center text-[11px] font-black leading-tight text-white drop-shadow-md sm:text-xs">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* TRENDING FIGURES */}
        <section className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Flame}
            title="Trending Figures"
            subtitle="The characters everyone is talking about!"
            link="/products?sort=trending"
            linkText="View All"
          />

          {loading ? (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-2.5"
                >
                  <div className="aspect-square w-full animate-pulse rounded-xl bg-[#f0e9dc]" />
                  <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-[#f0e9dc]" />
                  <div className="mt-1 h-3 w-1/2 animate-pulse rounded bg-[#f0e9dc]" />
                </div>
              ))}
            </div>
          ) : trendingProducts.length > 0 ? (
            <div ref={containerRef} className="relative">
              {totalPages > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous products"
                  className={`absolute -left-1 top-[38%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
                    currentIndex > 0
                      ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
                      : 'pointer-events-none opacity-0'
                  }`}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="hidden md:block">
                <div className={`grid ${gridCols} gap-2.5 sm:gap-3`}>
                  {currentProducts.map((product) => {
                    const productId = product._id || product.id;
                    return (
                      <ProductCard
                        key={productId}
                        product={product}
                        isInCart={productsInCart[productId] || false}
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
                    const productId = product._id || product.id;
                    return (
                      <div key={productId} className="w-[48%] flex-shrink-0">
                        <ProductCard
                          product={product}
                          isInCart={productsInCart[productId] || false}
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
                  className={`absolute -right-1 top-[38%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#e6dccb] bg-white/95 text-gray-700 shadow-[0_6px_18px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:flex ${
                    currentIndex < totalPages - 1
                      ? 'hover:border-[#3279B7] hover:bg-[#3279B7] hover:text-white hover:shadow-[0_8px_22px_rgba(50,121,183,0.3)]'
                      : 'pointer-events-none opacity-0'
                  }`}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}

              {totalPages > 1 && (
                <div className="hidden md:flex items-center justify-center mt-4 gap-1.5">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`Go to page ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
                          : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              )}

              {isMobile && products.length > mobileItemsPerView && (
                <div className="flex items-center justify-center gap-4 mt-3 md:hidden">
                  <button
                    onClick={handleMobilePrev}
                    disabled={!showMobilePrev}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
                    aria-label="Previous products"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {Array.from({
                      length: Math.ceil(products.length / mobileItemsPerView),
                    }).map((_, index) => {
                      const isActive =
                        Math.floor(mobileStartIndex / mobileItemsPerView) === index;
                      return (
                        <button
                          key={index}
                          onClick={() => {
                            const newStart = index * mobileItemsPerView;
                            setMobileStartIndex(
                              Math.min(newStart, products.length - mobileItemsPerView)
                            );
                          }}
                          aria-label={`Go to page ${index + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-6 bg-gradient-to-r from-[#3279B7] to-[#5aa0dc]'
                              : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <button
                    onClick={handleMobileNext}
                    disabled={!showMobileNext}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30"
                    aria-label="Next products"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-gray-50 py-12 text-center text-sm text-gray-500">
              {error || 'No action figures available yet.'}
            </div>
          )}
        </section>

        {/* EXPLORE BY FIGURE TYPE */}
        <section className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8">
          <SectionHeading icon={Box} title="Explore by Figure Type" />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                name: 'Action Figures',
                subtitle: 'Poseable Heroes',
                image: '/images/action-figures/type-action.png',
                color: 'bg-orange-50',
                link: '/products?type=action-figures',
              },
              {
                name: 'PVC Figures',
                subtitle: 'Detailed Character Models',
                image: '/images/action-figures/type-pvc.png',
                color: 'bg-amber-50',
                link: '/products?type=pvc-figures',
              },
              {
                name: 'Resin Statues',
                subtitle: 'Premium Display Pieces',
                image: '/images/action-figures/type-resin.png',
                color: 'bg-indigo-50',
                link: '/products?type=resin-statues',
              },
              {
                name: 'Mini Figures',
                subtitle: 'Small Collectibles',
                image: '/images/action-figures/type-mini.png',
                color: 'bg-pink-50',
                link: '/products?type=mini-figures',
              },
            ].map((type) => (
              <Link
                key={type.name}
                href={type.link}
                className={`group relative flex min-h-[105px] items-center gap-2 overflow-hidden rounded-xl ${type.color} p-2.5 transition hover:-translate-y-1 hover:shadow-md sm:min-h-[125px] sm:gap-3 sm:p-3`}
              >
                <div className="h-[85px] w-[48%] shrink-0 sm:h-[105px]">
                  <img
                    src={type.image}
                    alt={type.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[11px] font-extrabold text-gray-900 sm:text-sm">
                    {type.name}
                  </h3>
                  <p className="mt-1 text-[9px] leading-snug text-gray-700 sm:text-xs">
                    {type.subtitle}
                  </p>

                  <div className="mt-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#3279B7] shadow-sm transition group-hover:bg-[#3279B7] group-hover:text-white">
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* COLLECTION PROMO BANNER */}
        <section className="mx-auto max-w-[1500px] px-4 py-3 sm:px-6 lg:px-8">
          <div
            className="relative flex min-h-[155px] items-center overflow-hidden rounded-2xl bg-[#07172F] bg-cover bg-center px-5 py-6 sm:min-h-[175px] sm:px-8 lg:min-h-[185px] lg:px-12"
            style={{
              backgroundImage: "url('/images/action-figures/collection-banner.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#06152B] via-[#06152B]/90 to-transparent" />

            <div className="relative z-10 max-w-[400px] text-white">
              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                Legends Deserve
                <span className="block text-[#FFD52D]">
                  a Place in Your Collection
                </span>
              </h2>

              <p className="mt-2 max-w-[320px] text-[10px] leading-relaxed text-white/90 sm:text-xs">
                From legendary pirates to powerful warriors, discover figures
                inspired by your favorite anime universes.
              </p>

              <Link
                href="/products?category=anime-figures"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FFD52D] px-4 py-2 text-[10px] font-extrabold text-gray-900 transition hover:scale-105"
              >
                Discover Collection
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* JUST ARRIVED */}
        {newArrivals.length > 0 && (
          <section className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-2">
              <SectionHeading
                icon={Star}
                title="Just Arrived!"
                link="/products?sort=newest"
                linkText="View All New Arrivals"
              />

              <div className="mb-4 hidden items-center gap-2 sm:flex">
                <button
                  onClick={() => scrollArrivals('left')}
                  className="rounded-full border border-gray-200 p-2 transition hover:bg-blue-50"
                  aria-label="Previous products"
                >
                  <ChevronRight className="rotate-180" size={17} />
                </button>
                <button
                  onClick={() => scrollArrivals('right')}
                  className="rounded-full border border-gray-200 p-2 transition hover:bg-blue-50"
                  aria-label="Next products"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            <div
              ref={arrivalRef}
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 scrollbar-hide"
            >
              {newArrivals.map((product) => {
                const id = product._id || product.id;
                const name = product.productName || product.name || 'Product';
                const price =
                  Number(product.discountPrice) > 0 &&
                  Number(product.discountPrice) < Number(product.regularPrice)
                    ? Number(product.discountPrice)
                    : Number(product.regularPrice) || 0;
                const image =
                  product.images?.[0]?.url ||
                  product.image ||
                  '/placeholder-product.jpg';

                return (
                  <div
                    key={id}
                    className="group relative flex min-w-[190px] snap-start items-center gap-2 overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-sm transition hover:shadow-md sm:min-w-[220px] lg:min-w-0 lg:flex-1"
                  >
                    <span className="absolute left-2 top-2 z-10 rounded-full bg-[#2DAA63] px-2 py-0.5 text-[8px] font-black text-white">
                      NEW
                    </span>

                    <Link
                      href={`/product/${product.slug || id}`}
                      className="h-[85px] w-[43%] shrink-0 sm:h-[95px]"
                    >
                      <img
                        src={image}
                        alt={name}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 self-end pb-1">
                      <Link href={`/product/${product.slug || id}`}>
                        <h3 className="line-clamp-1 text-[10px] font-extrabold text-gray-900 sm:text-xs">
                          {name}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[8px] text-gray-500 sm:text-[9px]">
                          {product.categoryName || product.brand || ''}
                        </p>
                      </Link>

                      <p className="mt-1 text-xs font-extrabold text-[#3279B7]">
                        Tk. {formatPrice(price)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* PREMIUM COLLECTORS BANNER */}
        <section className="mx-auto max-w-[1500px] px-4 py-3 sm:px-6 lg:px-8">
          <div
            className="relative flex min-h-[155px] items-center overflow-hidden rounded-2xl bg-[#090E2B] bg-cover bg-center px-5 py-6 sm:min-h-[175px] sm:px-8 lg:min-h-[185px] lg:px-12"
            style={{
              backgroundImage: "url('/images/action-figures/premium-banner.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#070E29] via-[#070E29]/85 to-transparent" />

            <div className="relative z-10 max-w-[390px] text-white">
              <h2 className="flex items-center gap-2 text-2xl font-black text-[#FFD52D] sm:text-3xl">
                <Crown size={27} />
                For the True Collectors
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-white/90 sm:text-sm">
                Exceptional details. Iconic characters.
                <br />
                Collectibles worth showing off.
              </p>

              <Link
                href="/products?type=premium"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FFD52D] px-5 py-2.5 text-[10px] font-extrabold text-gray-900 transition hover:scale-105"
              >
                Explore Premium
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* WHY SHOP WITH US */}
        <section className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={23} className="text-[#3279B7]" />
            <h2 className="text-base font-extrabold sm:text-lg">
              Why Shop With Toy Mart?
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Authentic Products',
                description: 'Quality-focused collectibles.',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Reliable delivery across BD.',
              },
              {
                icon: Package,
                title: 'Secure Packaging',
                description: 'Careful packaging.',
              },
              {
                icon: Headset,
                title: 'Customer Support',
                description: "We're here to help.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-2 border-gray-200 sm:border-l sm:px-3"
              >
                <feature.icon size={27} className="shrink-0 text-[#3279B7]" />

                <div>
                  <h3 className="text-[10px] font-extrabold text-gray-800 sm:text-xs">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 text-[9px] text-gray-500 sm:text-[10px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM DECORATIVE WAVE */}
        <div className="relative h-[55px] overflow-hidden bg-[#DDF3FF]">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M0,50 C180,110 300,0 480,35 C650,75 760,100 920,45 C1090,-5 1270,10 1440,55 L1440,100 L0,100 Z"
              fill="#3279B7"
            />
          </svg>
        </div>
      </main>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Footer />
    </>
  );
}