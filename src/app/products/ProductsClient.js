
// 'use client';

// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import Link from 'next/link';
// import Image from 'next/image';
// import {
//   Search,
//   Grid,
//   List,
//   SlidersHorizontal,
//   X,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
//   ChevronDown,
//   Eye,
//   Package,
//   FolderTree,
//   Heart,
//   Building2,
//   ShoppingBag,
//   Star,
//   Sparkles
// } from 'lucide-react';
// import { toast } from 'sonner';
// import CartSidebar from '../components/CartSidebar';

// // ============================================================
// // THEME CONSTANTS
// // ============================================================
// const BRAND = '#CC1D34';
// const BG_CREAM = '#f7f4ef';
// const TEXT_DARK = '#29362f';
// const TEXT_MUTED = '#7e897e';
// const TEXT_BODY = '#687169';
// const SOFT_GREEN = '#edf1ea';
// const BORDER_SOFT = '#e2ddd4';

// const FONT_HEADING = "'Fraunces', 'Playfair Display', Georgia, serif";
// const FONT_BODY = " sans-serif";

// // ============================================================
// // LOADING BAR
// // ============================================================
// const LoadingBar = ({ isVisible }) => (
//   <div
//     className={`fixed top-0 left-0 w-full h-0.5 z-50 transition-opacity duration-300 ${
//       isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
//     }`}
//     style={{ backgroundColor: '#e9d5d8' }}
//   >
//     <div
//       className="h-full animate-loading-bar"
//       style={{ background: `linear-gradient(to right, ${BRAND}, #e07888)` }}
//     />
//   </div>
// );

// const getUnitLabel = (unit) => {
//   const units = {
//     pcs: 'pcs',
//     ton: 'ton',
//     other: 'unit',
//   };
//   return units[unit] || unit || 'pcs';
// };

// // ============================================================
// // HELPERS
// // ============================================================
// const formatPrice = (price) => {
//   if (!price) return '0';
//   const num = Number(price);
//   return num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
// };

// const truncateText = (text, limit = 60) => {
//   if (!text) return '';
//   if (text.length <= limit) return text;
//   return text.substring(0, limit) + '...';
// };

// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const ProductGridCard = ({
//   product,
//   router,
//   isInCart: propIsInCart,
//   onViewInCart,
//   onCartStatusChange,
// }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [imageErrors, setImageErrors] = useState({});
//   const [hasUserNavigated, setHasUserNavigated] = useState(false);
//   const [isLiked, setIsLiked] = useState(false);
//   const [likedLoading, setLikedLoading] = useState(false);

//   const productId = product?._id || product?.id || 'unknown';
//   const productName = product?.productName || product?.name || 'Product';
//   const productSlug = product?.slug || productId;
//   const regularPrice = Number(product?.regularPrice || product?.price || 0);
//   const discountPrice = Number(product?.discountPrice || 0);
//   const stockQuantity = Number(product?.stockQuantity || 0);

//   let productImages = [];
//   if (product?.images && Array.isArray(product.images)) {
//     productImages = product.images
//       .map((img) => {
//         if (typeof img === 'string') return img;
//         if (img?.url) return img.url;
//         return null;
//       })
//       .filter(Boolean);
//   }
//   if (productImages.length === 0 && product?.image) {
//     productImages = [
//       typeof product.image === 'string' ? product.image : product.image?.url || '',
//     ].filter(Boolean);
//   }
//   if (productImages.length === 0) productImages = ['/placeholder-product.jpg'];

//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;
//   const originalPrice = regularPrice;

//   const isLowStock =
//     product?.stockAlertQuantity > 0 && stockQuantity <= product.stockAlertQuantity;
//   const isOutOfStock = stockQuantity <= 0;

//   const rating = product?.rating ? Number(product.rating) : 4.7;
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating - fullStars >= 0.5;
//   const hasMultipleImages = productImages.length > 1;
//   const hasHoverImage = productImages.length > 1;

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth < 768);
//     check();
//     window.addEventListener('resize', check);
//     return () => window.removeEventListener('resize', check);
//   }, []);

//   useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

//   useEffect(() => {
//     if (!isHovered) {
//       setHasUserNavigated(false);
//       setActiveIndex(0);
//     }
//   }, [isHovered]);

//   useEffect(() => {
//     const fetchWishlistState = async () => {
//       if (!productId || productId === 'unknown') return;
//       try {
//         const token = localStorage.getItem('token');
//         const sessionId = localStorage.getItem('wishlistSessionId');
//         if (!token && !sessionId) return;
//         const headers = {};
//         if (token) headers['Authorization'] = `Bearer ${token}`;
//         else headers['x-session-id'] = sessionId;
//         const res = await fetch(
//           `http://localhost:5000/api/wishlist/check/${productId}`,
//           { headers }
//         );
//         const data = await res.json();
//         if (data.success) setIsLiked(data.data.inWishlist);
//       } catch (err) {
//         console.error('Wishlist check error:', err);
//       }
//     };
//     fetchWishlistState();
//   }, [productId]);

//   const handleToggleLike = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (likedLoading) return;
//     setLikedLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('wishlistSessionId');
//       if (!token && !sessionId) {
//         sessionId = `wish_session_${Date.now()}_${Math.random()
//           .toString(36)
//           .substr(2, 9)}`;
//         localStorage.setItem('wishlistSessionId', sessionId);
//       }
//       const headers = { 'Content-Type': 'application/json' };
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else headers['x-session-id'] = sessionId;

//       const response = await fetch('http://localhost:5000/api/wishlist', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('wishlistSessionId', data.sessionId);
//         setIsLiked(data.isInWishlist);
//         toast.success(
//           data.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist'
//         );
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

//   const nextImage = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     if (hasMultipleImages) {
//       setActiveIndex((p) => (p + 1) % productImages.length);
//       setHasUserNavigated(true);
//     }
//   };
//   const prevImage = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     if (hasMultipleImages) {
//       setActiveIndex((p) => (p - 1 + productImages.length) % productImages.length);
//       setHasUserNavigated(true);
//     }
//   };
//   const goToImage = (e, i) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     setActiveIndex(i);
//     setHasUserNavigated(true);
//   };
//   const handleImageError = (i) => setImageErrors((p) => ({ ...p, [i]: true }));

//   const getCurrentImage = () => {
//     if (isHovered && hasHoverImage && !isMobile && !hasUserNavigated) {
//       const hoverIndex = 1;
//       if (imageErrors[hoverIndex]) return productImages[0] || '/placeholder-product.jpg';
//       return productImages[hoverIndex] || productImages[0];
//     }
//     if (imageErrors[activeIndex]) return '/placeholder-product.jpg';
//     return productImages[activeIndex] || productImages[0];
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//     setHasUserNavigated(false);
//     setActiveIndex(0);
//   };

//   const handleAddToCart = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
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
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch('http://localhost:5000/api/cart', {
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

//   const handleViewDetails = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     router.push(`/product/${productSlug}`);
//   };

//   const renderStars = () => {
//     const stars = [];
//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star
//             key={i}
//             className="h-2.5 w-2.5 fill-current text-yellow-400 sm:h-3 sm:w-3"
//           />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(
//           <div key={i} className="relative h-2.5 w-2.5 sm:h-3 sm:w-3">
//             <Star className="absolute h-2.5 w-2.5 text-gray-200 sm:h-3 sm:w-3" />
//             <div className="absolute left-0 top-0 h-2.5 w-1/2 overflow-hidden sm:h-3">
//               <Star className="h-2.5 w-2.5 fill-current text-yellow-400 sm:h-3 sm:w-3" />
//             </div>
//           </div>
//         );
//       } else {
//         stars.push(
//           <Star
//             key={i}
//             className="h-2.5 w-2.5 text-gray-300 sm:h-3 sm:w-3"
//           />
//         );
//       }
//     }
//     return stars;
//   };

//   return (
//     <div
//       className="group h-full w-full"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={handleMouseLeave}
//     >
//       <Link href={`/product/${productSlug}`} className="block h-full">
//         <article className="relative flex h-full flex-col">
//           {/* IMAGE SECTION — aspect 0.79 like Featured */}
//           <div className="relative aspect-[0.79] w-full overflow-hidden bg-[#f5f5f5]">
//             <Image
//               src={getCurrentImage()}
//               alt={productName}
//               fill
//               sizes="(max-width: 640px) 48vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
//               className={`object-cover transition-transform duration-500 ease-out ${
//                 isHovered ? 'scale-[1.03]' : 'scale-100'
//               }`}
//               onError={() =>
//                 handleImageError(
//                   isHovered && hasHoverImage && !isMobile && !hasUserNavigated
//                     ? 1
//                     : activeIndex
//                 )
//               }
//               quality={90}
//             />

//             {/* Subtle darkening on hover */}
//             <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/[0.03]" />

//             {/* Radial gradient for icon visibility */}
//             <div
//               className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
//                 isMobile ? 'opacity-100' : isHovered ? 'opacity-100' : 'opacity-0'
//               }`}
//               style={{
//                 background:
//                   'radial-gradient(circle 130px at 100% 0%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.28) 35%, rgba(0,0,0,0.10) 65%, rgba(0,0,0,0) 100%)',
//               }}
//             />

//             {/* Discount badge */}
//             {discountPercent > 0 && (
//               <div className="absolute left-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#d92f45] text-white shadow-md">
//                 <span className="text-center text-[10px] font-bold leading-none">
//                   {discountPercent}%
//                   <br />
//                   OFF
//                 </span>
//               </div>
//             )}

//             {/* Out of stock */}
//             {isOutOfStock && (
//               <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55">
//                 <span className="rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white">
//                   Out of Stock
//                 </span>
//               </div>
//             )}

//             {/* Low stock */}
//             {!isOutOfStock && isLowStock && (
//               <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded bg-orange-500 px-2 py-1 text-[9px] font-medium text-white shadow-md">
//                 <AlertTriangle className="h-2.5 w-2.5" />
//                 <span>Only {stockQuantity} left</span>
//               </div>
//             )}

//             {/* HOVER ACTION ICONS — vertical stack top-right */}
//             <div
//               className={`absolute right-2.5 top-2.5 z-30 flex flex-col gap-2.5 transition-all duration-300 ease-out ${
//                 isMobile
//                   ? 'translate-x-0 opacity-100'
//                   : isHovered
//                   ? 'translate-x-0 opacity-100'
//                   : 'translate-x-3 opacity-0'
//               }`}
//             >
//               {/* Wishlist */}
//               <button
//                 type="button"
//                 onClick={handleToggleLike}
//                 disabled={likedLoading}
//                 aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
//                 className="group/btn flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-all duration-200 hover:scale-125 disabled:opacity-60"
//               >
//                 {likedLoading ? (
//                   <Loader2 className="h-5 w-5 animate-spin" />
//                 ) : (
//                   <Heart
//                     className={`h-5 w-5 transition-all duration-200 ${
//                       isLiked
//                         ? 'fill-[#d92f45] text-[#d92f45]'
//                         : 'fill-transparent text-white group-hover/btn:text-[#d92f45] group-hover/btn:fill-[#d92f45]'
//                     }`}
//                   />
//                 )}
//               </button>

//               {/* Cart */}
//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartStatusLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className={`flex items-center justify-center rounded-full transition-all duration-200 hover:scale-125 disabled:cursor-not-allowed disabled:opacity-60 ${
//                   isInCart
//                     ? 'h-6 w-6 bg-[#d92f45] text-white shadow-md'
//                     : 'h-5 w-5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]'
//                 }`}
//               >
//                 {cartStatusLoading ? (
//                   <Loader2
//                     className={`animate-spin ${
//                       isInCart ? 'h-3.5 w-3.5' : 'h-5 w-5'
//                     }`}
//                   />
//                 ) : (
//                   <ShoppingBag className={isInCart ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
//                 )}
//               </button>

//               {/* Eye / quick view */}
//               <button
//                 type="button"
//                 onClick={handleViewDetails}
//                 aria-label="Quick view"
//                 className="group/btn flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-all duration-200 hover:scale-125"
//               >
//                 <Eye className="h-5 w-5 transition-colors duration-200 group-hover/btn:text-[#d92f45]" />
//               </button>
//             </div>

//             {/* Image navigation dots */}
//             {hasMultipleImages && (
//               <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     prevImage(e);
//                   }}
//                   className="rounded-full p-0.5"
//                   aria-label="Previous image"
//                 >
//                   <ChevronLeft className="h-3 w-3 text-white drop-shadow-md sm:h-4 sm:w-4" />
//                 </button>

//                 <div className="flex items-center gap-1.5">
//                   {productImages.map((_, index) => (
//                     <button
//                       key={index}
//                       type="button"
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         goToImage(e, index);
//                       }}
//                       className={`rounded-full transition-all duration-200 ${
//                         activeIndex === index
//                           ? 'h-1.5 w-1.5 bg-white'
//                           : 'h-1 w-1 bg-white/50 hover:bg-white/80'
//                       }`}
//                       aria-label={`Go to image ${index + 1}`}
//                     />
//                   ))}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     nextImage(e);
//                   }}
//                   className="rounded-full p-0.5"
//                   aria-label="Next image"
//                 >
//                   <ChevronRight className="h-3 w-3 text-white drop-shadow-md sm:h-4 sm:w-4" />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* PRODUCT DETAILS — Featured style */}
//           <div className="pt-2">
//             <h3
//               className="line-clamp-2 min-h-[42px] text-[15px] font-normal leading-[1.35] text-[#292929] sm:text-[16px] lg:text-[17px]"
//               style={{ fontFamily: FONT_BODY }}
//               title={productName}
//             >
//               {truncateText(productName, 60)}
//             </h3>

//             <div className="mt-0.5 flex items-center gap-1">
//               <div className="flex items-center gap-0.5">{renderStars()}</div>
//               <span className="text-[11px] font-normal text-[#292929]">
//                 {rating.toFixed(1)}
//               </span>
//             </div>

//             <div className="-mt-1 flex items-center justify-between gap-2">
//               <p
//                 className="text-[16px] font-normal text-[#292929] sm:text-[17px]"
//                 style={{ fontFamily: FONT_BODY }}
//               >
//                 Tk. {formatPrice(currentPrice)}
//                 {discountPercent > 0 && (
//                   <span className="ml-2 text-[12px] text-gray-400 line-through">
//                     Tk. {formatPrice(originalPrice)}
//                   </span>
//                 )}
//               </p>

//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartStatusLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className={`flex shrink-0 items-center justify-center transition-all duration-200 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60 ${
//                   isInCart
//                     ? 'h-8 w-8 rounded-full bg-[#d92f45] text-white shadow-md'
//                     : isOutOfStock
//                     ? 'h-9 w-9 text-gray-300'
//                     : 'h-9 w-9 text-[#d92f45] hover:text-[#b82238]'
//                 }`}
//               >
//                 {cartStatusLoading ? (
//                   <Loader2
//                     className={`animate-spin ${
//                       isInCart ? 'h-4 w-4' : 'h-5 w-5'
//                     }`}
//                   />
//                 ) : (
//                   <ShoppingBag
//                     className={isInCart ? 'h-4 w-4' : 'h-5 w-5'}
//                     strokeWidth={1.8}
//                   />
//                 )}
//               </button>
//             </div>
//           </div>
//         </article>
//       </Link>
//     </div>
//   );
// };

// // ============================================================
// // PRODUCT LIST CARD
// // ============================================================
// const ProductListCard = ({
//   product,
//   router,
//   isInCart: propIsInCart,
//   onViewInCart,
//   onCartStatusChange,
// }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [imageErrors, setImageErrors] = useState({});
//   const [isLiked, setIsLiked] = useState(false);
//   const [likedLoading, setLikedLoading] = useState(false);

//   const productId = product?._id || product?.id || 'unknown';
//   const productName = product?.productName || product?.name || 'Product';
//   const productSlug = product?.slug || productId;
//   const regularPrice = Number(product?.regularPrice || product?.price || 0);
//   const discountPrice = Number(product?.discountPrice || 0);
//   const stockQuantity = Number(product?.stockQuantity || 0);

//   const brand = product?.brand
//     ? typeof product.brand === 'string'
//       ? product.brand
//       : product.brand?.name || product.brand?.title || 'General'
//     : product?.brandName || 'General';

//   const categoryName = product?.category?.name || product?.categoryName || '';

//   let productImages = [];
//   if (product?.images && Array.isArray(product.images)) {
//     productImages = product.images
//       .map((img) => {
//         if (typeof img === 'string') return img;
//         if (img?.url) return img.url;
//         return null;
//       })
//       .filter(Boolean);
//   }
//   if (productImages.length === 0 && product?.image) {
//     productImages = [
//       typeof product.image === 'string'
//         ? product.image
//         : product.image?.url || '',
//     ].filter(Boolean);
//   }
//   if (productImages.length === 0) productImages = ['/placeholder-product.jpg'];

//   let tagNames = [];
//   if (product?.tags && Array.isArray(product.tags)) {
//     tagNames = product.tags
//       .map((tag) => {
//         if (typeof tag === 'string') return tag;
//         if (tag?.name) return tag.name;
//         return null;
//       })
//       .filter(Boolean);
//   }
//   const primaryTag = tagNames[0] || null;

//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;
//   const originalPrice = regularPrice;

//   const isLowStock =
//     product?.stockAlertQuantity > 0 && stockQuantity <= product.stockAlertQuantity;
//   const isOutOfStock = stockQuantity <= 0;

//   const rating = product?.rating ? Number(product.rating) : 4.7;
//   const reviewCount =
//     product?.reviewStats?.totalReviews || product?.reviews?.length || 0;
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating - fullStars >= 0.5;
//   const hasMultipleImages = productImages.length > 1;

//   useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

//   useEffect(() => {
//     const fetchWishlistState = async () => {
//       if (!productId || productId === 'unknown') return;
//       try {
//         const token = localStorage.getItem('token');
//         const sessionId = localStorage.getItem('wishlistSessionId');
//         if (!token && !sessionId) return;
//         const headers = {};
//         if (token) headers['Authorization'] = `Bearer ${token}`;
//         else headers['x-session-id'] = sessionId;
//         const res = await fetch(
//           `http://localhost:5000/api/wishlist/check/${productId}`,
//           { headers }
//         );
//         const data = await res.json();
//         if (data.success) setIsLiked(data.data.inWishlist);
//       } catch (err) {
//         console.error('Wishlist check error:', err);
//       }
//     };
//     fetchWishlistState();
//   }, [productId]);

//   const handleToggleLike = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (likedLoading) return;
//     setLikedLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('wishlistSessionId');
//       if (!token && !sessionId) {
//         sessionId = `wish_session_${Date.now()}_${Math.random()
//           .toString(36)
//           .substr(2, 9)}`;
//         localStorage.setItem('wishlistSessionId', sessionId);
//       }
//       const headers = { 'Content-Type': 'application/json' };
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else headers['x-session-id'] = sessionId;

//       const response = await fetch('http://localhost:5000/api/wishlist', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId }),
//       });
//       const data = await response.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('wishlistSessionId', data.sessionId);
//         setIsLiked(data.isInWishlist);
//         toast.success(
//           data.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist'
//         );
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

//   const nextImage = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     if (hasMultipleImages)
//       setActiveIndex((prev) => (prev + 1) % productImages.length);
//   };
//   const prevImage = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     if (hasMultipleImages)
//       setActiveIndex(
//         (prev) => (prev - 1 + productImages.length) % productImages.length
//       );
//   };
//   const goToImage = (e, index) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     setActiveIndex(index);
//   };
//   const handleImageError = (index) =>
//     setImageErrors((prev) => ({ ...prev, [index]: true }));

//   const getCurrentImage = () => {
//     const image = productImages[activeIndex] || productImages[0];
//     if (imageErrors[activeIndex]) return '/placeholder-product.jpg';
//     return image;
//   };

//   const handleAddToCart = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (isInCart) {
//       if (onViewInCart) onViewInCart();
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
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch('http://localhost:5000/api/cart', {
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

//   const handleViewDetails = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     router.push(`/product/${productSlug}`);
//   };

//   const renderStars = () => {
//     const stars = [];
//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star key={i} className="h-3 w-3 fill-current text-yellow-400" />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(
//           <div key={i} className="relative h-3 w-3">
//             <Star className="absolute h-3 w-3 text-gray-200" />
//             <div className="absolute left-0 top-0 h-3 w-1/2 overflow-hidden">
//               <Star className="h-3 w-3 fill-current text-yellow-400" />
//             </div>
//           </div>
//         );
//       } else {
//         stars.push(<Star key={i} className="h-3 w-3 text-gray-300" />);
//       }
//     }
//     return stars;
//   };

//   const getDescription = () => {
//     const fullDesc = product.fullDescription?.replace(/<[^>]*>/g, '') || '';
//     const shortDesc = product.shortDescription?.replace(/<[^>]*>/g, '') || '';
//     const desc = fullDesc || shortDesc || 'No description available';
//     return desc.length > 110 ? desc.substring(0, 110) + '...' : desc;
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.4 }}
//       className="group w-full"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <Link href={`/product/${productSlug}`} className="block">
//         <article
//           className="relative flex flex-row gap-3 rounded-xl border bg-white p-2.5 transition-all duration-300 hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.12)] sm:gap-4 sm:p-3"
//           style={{ borderColor: BORDER_SOFT }}
//         >
//           {/* ============================================ */}
//           {/* LEFT: IMAGE with hover icons + arrows        */}
//           {/* ============================================ */}
//           <div className="relative h-[120px] w-[100px] shrink-0 overflow-hidden rounded-lg bg-[#f5f5f5] sm:h-[140px] sm:w-[115px] md:h-[155px] md:w-[125px]">
//             <img
//               src={getCurrentImage()}
//               alt={productName}
//               className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
//                 isHovered ? 'scale-105' : 'scale-100'
//               }`}
//               onError={() => handleImageError(activeIndex)}
//               loading="lazy"
//             />

//             {/* Dark gradient overlay on hover for icon visibility */}
//             <div
//               className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
//                 isHovered ? 'opacity-100' : 'opacity-0'
//               }`}
//               style={{
//                 background:
//                   'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.35) 100%)',
//               }}
//             />

//             {/* Discount badge */}
//             {discountPercent > 0 && (
//               <div className="absolute left-1.5 top-1.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#d92f45] text-white shadow-md">
//                 <span className="text-center text-[8px] font-bold leading-none">
//                   {discountPercent}%
//                   <br />
//                   OFF
//                 </span>
//               </div>
//             )}

//             {/* Out of stock */}
//             {isOutOfStock && (
//               <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55">
//                 <span className="rounded-full bg-black px-2 py-1 text-[9px] font-medium text-white">
//                   Out of Stock
//                 </span>
//               </div>
//             )}

//             {/* ============ HOVER ICONS (top-right) ============ */}
//             <div
//               className={`absolute right-1.5 top-1.5 z-30 flex flex-col gap-1.5 transition-all duration-300 ${
//                 isHovered
//                   ? 'translate-x-0 opacity-100'
//                   : 'translate-x-2 opacity-0'
//               }`}
//             >
//               {/* Love / wishlist */}
//               <button
//                 type="button"
//                 onClick={handleToggleLike}
//                 disabled={likedLoading}
//                 aria-label={
//                   isLiked ? 'Remove from wishlist' : 'Add to wishlist'
//                 }
//                 className="group/btn flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-all hover:scale-125 disabled:opacity-60"
//               >
//                 {likedLoading ? (
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                 ) : (
//                   <Heart
//                     className={`h-4 w-4 transition-all ${
//                       isLiked
//                         ? 'fill-[#d92f45] text-[#d92f45]'
//                         : 'fill-transparent text-white group-hover/btn:text-[#d92f45] group-hover/btn:fill-[#d92f45]'
//                     }`}
//                   />
//                 )}
//               </button>

//               {/* Cart */}
//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartStatusLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className={`flex items-center justify-center rounded-full transition-all hover:scale-125 disabled:cursor-not-allowed disabled:opacity-60 ${
//                   isInCart
//                     ? 'h-5 w-5 bg-[#d92f45] text-white shadow-md'
//                     : 'h-4 w-4 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]'
//                 }`}
//               >
//                 {cartStatusLoading ? (
//                   <Loader2
//                     className={`animate-spin ${
//                       isInCart ? 'h-3 w-3' : 'h-4 w-4'
//                     }`}
//                   />
//                 ) : (
//                   <ShoppingBag
//                     className={isInCart ? 'h-3 w-3' : 'h-4 w-4'}
//                   />
//                 )}
//               </button>

//               {/* View / quick view */}
//               <button
//                 type="button"
//                 onClick={handleViewDetails}
//                 aria-label="Quick view"
//                 className="group/btn flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-all hover:scale-125"
//               >
//                 <Eye className="h-4 w-4 transition-colors group-hover/btn:text-[#d92f45]" />
//               </button>
//             </div>

//             {/* ============ LEFT / RIGHT ARROWS ============ */}
//             {hasMultipleImages && isHovered && (
//               <>
//                 <button
//                   type="button"
//                   onClick={prevImage}
//                   aria-label="Previous image"
//                   className="absolute left-1 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-1 shadow-md transition-all hover:scale-110 hover:bg-white"
//                 >
//                   <ChevronLeft
//                     className="h-3 w-3"
//                     style={{ color: TEXT_DARK }}
//                   />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={nextImage}
//                   aria-label="Next image"
//                   className="absolute right-1 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-1 shadow-md transition-all hover:scale-110 hover:bg-white"
//                 >
//                   <ChevronRight
//                     className="h-3 w-3"
//                     style={{ color: TEXT_DARK }}
//                   />
//                 </button>
//               </>
//             )}
// {/* ============ Bottom row: arrows + dots (no bg) ============ */}
// {hasMultipleImages && (
//   <div className="absolute bottom-1.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5">
//     <button
//       type="button"
//       onClick={prevImage}
//       aria-label="Previous image"
//       className="flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] transition-transform hover:scale-125"
//     >
//       <ChevronLeft className="h-3.5 w-3.5" />
//     </button>

//     <div className="flex items-center gap-1">
//       {productImages.map((_, index) => (
//         <button
//           key={index}
//           type="button"
//           onClick={(e) => goToImage(e, index)}
//           className={`rounded-full transition-all ${
//             activeIndex === index
//               ? 'h-1 w-3.5 bg-white'
//               : 'h-1 w-1 bg-white/60 hover:bg-white/90'
//           }`}
//           aria-label={`Go to image ${index + 1}`}
//         />
//       ))}
//     </div>

//     <button
//       type="button"
//       onClick={nextImage}
//       aria-label="Next image"
//       className="flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] transition-transform hover:scale-125"
//     >
//       <ChevronRight className="h-3.5 w-3.5" />
//     </button>
//   </div>
// )}
//           </div>

//           {/* ============================================ */}
//           {/* RIGHT: DETAILS                               */}
//           {/* ============================================ */}
//           <div className="flex min-w-0 flex-1 flex-col">
//             {/* Brand · Category */}
//             <div className="mb-0.5 flex flex-wrap items-center gap-1.5">
//               <span
//                 className="text-[9px] font-semibold uppercase tracking-[0.14em]"
//                 style={{ color: BRAND, fontFamily: FONT_BODY }}
//               >
//                 {brand}
//               </span>
//               {categoryName && (
//                 <>
//                   <span
//                     className="h-1 w-1 rounded-full"
//                     style={{ backgroundColor: TEXT_MUTED }}
//                   />
//                   <span
//                     className="text-[9px] font-medium uppercase tracking-[0.14em]"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     {categoryName}
//                   </span>
//                 </>
//               )}
//             </div>

//             {/* Title */}
//             <h3
//               className="mb-0.5 line-clamp-2 text-[13px] font-semibold leading-snug sm:text-sm"
//               style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//               title={productName}
//             >
//               {productName}
//             </h3>

//             {/* Rating */}
//             <div className="mb-1 flex items-center gap-1.5">
//               <div className="flex items-center gap-0.5">{renderStars()}</div>
//               <span
//                 className="text-[10px] font-medium"
//                 style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//               >
//                 {rating.toFixed(1)}
//               </span>
//               {reviewCount > 0 && (
//                 <>
//                   <span style={{ color: TEXT_MUTED }}>•</span>
//                   <span
//                     className="text-[10px]"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     {reviewCount}
//                   </span>
//                 </>
//               )}
//             </div>

//             {/* Description (hidden on <sm) */}
//             <p
//               className="mb-1.5 hidden line-clamp-1 text-[11px] leading-relaxed sm:block"
//               style={{ color: TEXT_BODY, fontFamily: FONT_BODY }}
//             >
//               {getDescription()}
//             </p>

//             {/* Price + button (pushed to bottom) */}
//             <div className="mt-auto flex flex-wrap items-end justify-between gap-2">
//               <div className="flex items-baseline gap-1.5">
//                 <span
//                   className="text-base font-bold tracking-tight sm:text-lg"
//                   style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                 >
//                   ৳{formatPrice(currentPrice)}
//                 </span>
//                 {discountPercent > 0 && (
//                   <span
//                     className="text-[10px] line-through"
//                     style={{ color: TEXT_MUTED }}
//                   >
//                     ৳{formatPrice(originalPrice)}
//                   </span>
//                 )}
//                 {discountPercent > 0 && (
//                   <span
//                     className="rounded px-1.5 py-0.5 text-[9px] font-semibold text-white"
//                     style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     -{discountPercent}%
//                   </span>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartStatusLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className="flex h-8 items-center justify-center gap-1.5 rounded-full px-3.5 text-[10px] font-semibold text-white transition-all hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[11px]"
//                 style={{
//                   backgroundColor: isOutOfStock
//                     ? '#b5b5b5'
//                     : isInCart
//                     ? '#8f1729'
//                     : BRAND,
//                   fontFamily: FONT_BODY,
//                 }}
//               >
//                 {cartStatusLoading ? (
//                   <Loader2 className="h-3 w-3 animate-spin" />
//                 ) : (
//                   <>
//                     <ShoppingBag className="h-3 w-3" strokeWidth={2} />
//                     <span>{isInCart ? 'In Bag' : 'Add to Bag'}</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </article>
//       </Link>
//     </motion.div>
//   );
// };
// // ============================================================
// // RIGHT SIDEBAR FILTER PANEL
// // ============================================================
// const FilterSidebar = ({
//   isOpen,
//   onClose,
//   activeSection,
//   categories,
//   subcategories,
//   childSubcategories,
//   brands,
//   filters,
//   handleCategoryChange,
//   handleSubcategoryChange,
//   handleChildSubcategoryChange,
//   handleBrandChange,
//   minPriceInput,
//   maxPriceInput,
//   setMinPriceInput,
//   setMaxPriceInput,
//   applyPriceRange,
//   clearPriceRange,
//   getActiveFilterCount,
//   clearFilters,
//   selectedCategory,
//   showChildSubcategory,
// }) => {
//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             onClick={onClose}
//             className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px]"
//           />

//           <motion.aside
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ type: 'spring', stiffness: 320, damping: 32 }}
//             className="fixed right-0 top-0 z-[100] flex h-screen w-[85vw] flex-col shadow-2xl sm:w-[340px] lg:w-1/5 lg:min-w-[280px] lg:max-w-[340px]"
//             style={{ backgroundColor: BG_CREAM }}
//           >
//             <div
//               className="flex h-[56px] shrink-0 items-center justify-between border-b px-4"
//               style={{ borderColor: BORDER_SOFT }}
//             >
//               <div className="flex items-center gap-2">
//                 <SlidersHorizontal
//                   size={15}
//                   strokeWidth={1.6}
//                   style={{ color: BRAND }}
//                 />
//                 <h3
//                   className="text-[12px] font-semibold uppercase tracking-[0.08em]"
//                   style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                 >
//                   {activeSection === 'categories'
//                     ? 'Categories'
//                     : activeSection === 'price'
//                     ? 'Price Range'
//                     : activeSection === 'brands'
//                     ? 'Brands'
//                     : 'Filters'}
//                 </h3>
//               </div>
//               <button
//                 onClick={onClose}
//                 aria-label="Close filters"
//                 className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/5"
//                 style={{ color: TEXT_MUTED }}
//               >
//                 <X size={17} strokeWidth={1.8} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto p-4">
//               {getActiveFilterCount() > 0 && (
//                 <div className="mb-4 flex items-center justify-between">
//                   <span
//                     className="text-[10px] font-semibold uppercase tracking-[0.15em]"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     {getActiveFilterCount()} active
//                   </span>
//                   <button
//                     onClick={clearFilters}
//                     className="text-[11px] font-medium underline"
//                     style={{ color: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     Clear All
//                   </button>
//                 </div>
//               )}

//               {/* PRICE RANGE */}
//               {(activeSection === 'all' || activeSection === 'price') && (
//                 <div className="mb-6">
//                   <h4
//                     className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
//                     style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                   >
//                     Price Range
//                   </h4>

//                   <div className="space-y-2">
//                     <div className="flex items-center gap-2">
//                       <input
//                         type="text"
//                         inputMode="decimal"
//                         value={minPriceInput}
//                         onChange={(e) => {
//                           const v = e.target.value;
//                           if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPriceInput(v);
//                         }}
//                         placeholder="Min"
//                         className="w-full rounded border bg-white px-2.5 py-2 text-[12px] focus:outline-none"
//                         style={{ color: TEXT_DARK, borderColor: BORDER_SOFT }}
//                       />
//                       <span style={{ color: TEXT_MUTED }}>—</span>
//                       <input
//                         type="text"
//                         inputMode="decimal"
//                         value={maxPriceInput}
//                         onChange={(e) => {
//                           const v = e.target.value;
//                           if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
//                         }}
//                         placeholder="Max"
//                         className="w-full rounded border bg-white px-2.5 py-2 text-[12px] focus:outline-none"
//                         style={{ color: TEXT_DARK, borderColor: BORDER_SOFT }}
//                       />
//                     </div>

//                     <button
//                       onClick={applyPriceRange}
//                       disabled={!minPriceInput && !maxPriceInput}
//                       className="w-full rounded py-2 text-[12px] font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
//                       style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//                     >
//                       Apply
//                     </button>

//                     {(filters.priceRange.min || filters.priceRange.max) && (
//                       <div
//                         className="flex items-center justify-between rounded border p-2"
//                         style={{
//                           backgroundColor: SOFT_GREEN,
//                           borderColor: BORDER_SOFT,
//                         }}
//                       >
//                         <span
//                           className="text-[11px] font-medium"
//                           style={{ color: TEXT_DARK }}
//                         >
//                           Tk {filters.priceRange.min || '0'} — Tk{' '}
//                           {filters.priceRange.max || '∞'}
//                         </span>
//                         <button
//                           onClick={clearPriceRange}
//                           className="hover:opacity-70"
//                           style={{ color: BRAND }}
//                         >
//                           <X size={13} />
//                         </button>
//                       </div>
//                     )}
//                   </div>

//                   {activeSection === 'all' && (
//                     <div
//                       className="mt-6 border-t pt-5"
//                       style={{ borderColor: BORDER_SOFT }}
//                     />
//                   )}
//                 </div>
//               )}

//               {/* CATEGORIES */}
//               {(activeSection === 'all' || activeSection === 'categories') && (
//                 <div className="mb-6">
//                   <h4
//                     className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
//                     style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                   >
//                     Categories
//                   </h4>

//                   <div className="space-y-2">
//                     {categories.map((c) => (
//                       <label
//                         key={c._id}
//                         className="flex cursor-pointer items-center gap-2.5 py-0.5"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={filters.categories.includes(c._id)}
//                           onChange={() => handleCategoryChange(c._id)}
//                           className="h-4 w-4 rounded"
//                           style={{ accentColor: BRAND }}
//                         />
//                         <span
//                           className="text-[12.5px]"
//                           style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                         >
//                           {c.name}
//                         </span>
//                       </label>
//                     ))}
//                   </div>

//                   {selectedCategory && subcategories.length > 0 && (
//                     <div
//                       className="mt-4 border-t pt-4"
//                       style={{ borderColor: BORDER_SOFT }}
//                     >
//                       <h5
//                         className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em]"
//                         style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                       >
//                         Subcategories
//                       </h5>
//                       <div className="space-y-2">
//                         {subcategories.map((s) => (
//                           <label
//                             key={s._id}
//                             className="flex cursor-pointer items-center gap-2.5 py-0.5"
//                           >
//                             <input
//                               type="checkbox"
//                               checked={filters.subcategories.includes(s._id)}
//                               onChange={() => handleSubcategoryChange(s._id)}
//                               className="h-4 w-4 rounded"
//                               style={{ accentColor: BRAND }}
//                             />
//                             <span
//                               className="text-[12.5px]"
//                               style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                             >
//                               {s.name}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {showChildSubcategory && childSubcategories.length > 0 && (
//                     <div
//                       className="mt-4 border-t pt-4"
//                       style={{ borderColor: BORDER_SOFT }}
//                     >
//                       <h5
//                         className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em]"
//                         style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                       >
//                         Child Subcategories
//                       </h5>
//                       <div className="space-y-2">
//                         {childSubcategories.map((c) => (
//                           <label
//                             key={c._id}
//                             className="flex cursor-pointer items-center gap-2.5 py-0.5"
//                           >
//                             <input
//                               type="checkbox"
//                               checked={filters.childSubcategories.includes(c._id)}
//                               onChange={() => handleChildSubcategoryChange(c._id)}
//                               className="h-4 w-4 rounded"
//                               style={{ accentColor: BRAND }}
//                             />
//                             <span
//                               className="text-[12.5px]"
//                               style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                             >
//                               {c.name}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {activeSection === 'all' && (
//                     <div
//                       className="mt-6 border-t pt-5"
//                       style={{ borderColor: BORDER_SOFT }}
//                     />
//                   )}
//                 </div>
//               )}

//               {/* BRANDS */}
//               {(activeSection === 'all' || activeSection === 'brands') && (
//                 <div className="mb-6">
//                   <h4
//                     className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
//                     style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                   >
//                     Brands
//                   </h4>

//                   <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
//                     {brands.length === 0 ? (
//                       <p
//                         className="text-[12px]"
//                         style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                       >
//                         No brands available
//                       </p>
//                     ) : (
//                       brands.map((brand, i) => (
//                         <label
//                           key={brand._id || brand.name || i}
//                           className="flex cursor-pointer items-center gap-2.5 py-0.5"
//                         >
//                           <input
//                             type="checkbox"
//                             checked={filters.brands.includes(brand.name)}
//                             onChange={() => handleBrandChange(brand.name)}
//                             className="h-4 w-4 rounded"
//                             style={{ accentColor: BRAND }}
//                           />
//                           <span
//                             className="text-[12.5px]"
//                             style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                           >
//                             {brand.name}
//                           </span>
//                         </label>
//                       ))
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </motion.aside>
//         </>
//       )}
//     </AnimatePresence>
//   );
// };

// // ============================================================
// // MAIN PAGE
// // ============================================================
// export default function ProductsClient() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [viewMode, setViewMode] = useState('grid');
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [activeFilterSection, setActiveFilterSection] = useState('all');
//   const [subcategories, setSubcategories] = useState([]);
//   const [childSubcategories, setChildSubcategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [showChildSubcategory, setShowChildSubcategory] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [forceFetch, setForceFetch] = useState(0);
//   const [brands, setBrands] = useState([]);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');

//   const scrollPositionRef = useRef(0);
//   const searchTimerRef = useRef(null);

//   const lastProcessedAgeRef = useRef('');

//   const [filters, setFilters] = useState({
//     search: '',
//     categories: [],
//     subcategories: [],
//     childSubcategories: [],
//     brands: [],
//      ageGroup: '', 
//     priceRange: { min: '', max: '' },
//     sortBy: 'newest',
//   });

//   const [searchInput, setSearchInput] = useState('');
//   const [categories, setCategories] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalProducts, setTotalProducts] = useState(0);
//   const [minPriceInput, setMinPriceInput] = useState('');
//   const [maxPriceInput, setMaxPriceInput] = useState('');
//   const [initialCategorySet, setInitialCategorySet] = useState(false);

//   const ITEMS_PER_PAGE = 20;

//   const openCartSidebar = () => setIsCartOpen(true);
//   const closeCartSidebar = () => setIsCartOpen(false);

//   const saveScrollPosition = () => {
//     scrollPositionRef.current = window.scrollY;
//   };
//   const restoreScrollPosition = () => {
//     if (scrollPositionRef.current > 0) {
//       window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' });
//     }
//   };

//   const debouncedSearch = useCallback((val) => {
//     if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
//     searchTimerRef.current = setTimeout(() => {
//       saveScrollPosition();
//       setFilters((prev) => ({ ...prev, search: val }));
//       setCurrentPage(1);
//     }, 500);
//   }, []);

//   const handleSearchChange = (e) => {
//     const val = e.target.value;
//     setSearchInput(val);
//     debouncedSearch(val);
//   };

//   const handleClearSearch = () => {
//     setSearchInput('');
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, search: '' }));
//     setCurrentPage(1);
//   };

//   const openFilterSidebar = (section) => {
//     setActiveFilterSection(section);
//     setIsFilterOpen(true);
//   };

//   useEffect(() => {
//     fetchCategories();
//     fetchBrands();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/categories/with-products');
//       const data = await res.json();
//       if (data.success) setCategories(data.data);
//     } catch (err) {
//       console.error('Error fetching categories:', err);
//     }
//   };

//   const fetchBrands = async () => {
//     try {
//       const res = await fetch(
//         'http://localhost:5000/api/products/brands/with-products'
//       );
//       const data = await res.json();
//       if (data.success) setBrands(data.data);
//     } catch (err) {
//       console.error('Error fetching brands:', err);
//     }
//   };

//   // Fetch subcategories for a given category
//   const fetchSubcategories = async (categoryId) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/categories/${categoryId}/subcategories`
//       );
//       const data = await res.json();
//       if (data.success && Array.isArray(data.data.subcategories)) {
//         setSubcategories(data.data.subcategories);
//         return data.data.subcategories;
//       }
//       setSubcategories([]);
//       return [];
//     } catch (err) {
//       console.error(err);
//       setSubcategories([]);
//       return [];
//     }
//   };

//   // Fetch child subcategories for a given subcategory
//   const fetchChildSubcategories = async (categoryId, subcategoryId) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/categories/${categoryId}/subcategories/${subcategoryId}/children`
//       );
//       const data = await res.json();
//       if (data.success && Array.isArray(data.data.children)) {
//         setChildSubcategories(data.data.children);
//         setShowChildSubcategory(data.data.children.length > 0);
//         return data.data.children;
//       }
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//       return [];
//     } catch (err) {
//       console.error(err);
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//       return [];
//     }
//   };

// const lastProcessedUrlRef = useRef('');

// useEffect(() => {
//   if (categories.length === 0) return;

//   const categoryParam = searchParams.get('category');
//   const subcategoryParam = searchParams.get('subcategory');
//   const childParam = searchParams.get('childSubcategory');

//   // Signature of just the URL params
//   const urlSig = `${categoryParam || ''}|${subcategoryParam || ''}|${
//     childParam || ''
//   }`;

//   // Signature including the loaded data so we retry when data arrives
//   const fullSig = `${urlSig}::${subcategories.length}::${childSubcategories.length}`;

//   if (lastProcessedUrlRef.current === fullSig) return;
//   lastProcessedUrlRef.current = fullSig;

//   // -------- Resolve everything --------
//   if (!categoryParam) {
//     setFilters((prev) => {
//       if (
//         prev.categories.length === 0 &&
//         prev.subcategories.length === 0 &&
//         prev.childSubcategories.length === 0
//       ) {
//         return prev; // no change
//       }
//       return {
//         ...prev,
//         categories: [],
//         subcategories: [],
//         childSubcategories: [],
//       };
//     });
//     setActiveCategoryFilter('all');
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//     return;
//   }

//   const matchedCategory = categories.find(
//     (cat) => cat._id === categoryParam || cat.slug === categoryParam
//   );
//   if (!matchedCategory) return;

//   const newCategoryId = matchedCategory._id;
//   let newSubcategoryId = null;
//   let newChildId = null;

//   if (subcategoryParam) {
//     let matchedSub = subcategories.find(
//       (s) => s._id === subcategoryParam || s.slug === subcategoryParam
//     );
//     if (!matchedSub && matchedCategory.subcategories) {
//       matchedSub = matchedCategory.subcategories.find(
//         (s) => s._id === subcategoryParam || s.slug === subcategoryParam
//       );
//     }
//     if (matchedSub) {
//       newSubcategoryId = matchedSub._id;

//       if (childParam) {
//         let matchedChild = matchedSub.children?.find(
//           (c) => c._id === childParam || c.slug === childParam
//         );
//         if (!matchedChild) {
//           matchedChild = childSubcategories.find(
//             (c) => c._id === childParam || c.slug === childParam
//           );
//         }
//         if (matchedChild) {
//           newChildId = matchedChild._id;
//         } else if (newSubcategoryId) {
//           // Trigger fetch — will re-run effect when children arrive
//           fetchChildSubcategories(newCategoryId, newSubcategoryId);
//           // Invalidate signature so next run re-checks
//           lastProcessedUrlRef.current = '';
//           return;
//         }
//       }
//     }
//   }

//   // -------- Apply --------
//   setFilters((prev) => {
//     const sameCat = prev.categories[0] === newCategoryId;
//     const sameSub =
//       (prev.subcategories[0] || null) === (newSubcategoryId || null);
//     const sameChild =
//       (prev.childSubcategories[0] || null) === (newChildId || null);

//     if (sameCat && sameSub && sameChild) return prev; // no change

//     return {
//       ...prev,
//       categories: [newCategoryId],
//       subcategories: newSubcategoryId ? [newSubcategoryId] : [],
//       childSubcategories: newChildId ? [newChildId] : [],
//     };
//   });

//   setActiveCategoryFilter(newCategoryId);
//   setCurrentPage(1);
//   setForceFetch((prev) => prev + 1);
//   // eslint-disable-next-line
// }, [searchParams, categories, subcategories, childSubcategories]);


//  useEffect(() => {
//     const ageParam = searchParams.get('ageGroup') || '';
//     if (lastProcessedAgeRef.current === ageParam) return;
//     lastProcessedAgeRef.current = ageParam;

//     setFilters((prev) =>
//       prev.ageGroup === ageParam ? prev : { ...prev, ageGroup: ageParam }
//     );
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   }, [searchParams]);


//   // ------------------------------------------------------------
//   // When filters.categories changes → fetch subcategories
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (filters.categories.length === 1) {
//       const categoryId = filters.categories[0];
//       setSelectedCategory(categoryId);
//       fetchSubcategories(categoryId);
//     } else {
//       setSubcategories([]);
//       setSelectedCategory(null);
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//     }
//     // eslint-disable-next-line
//   }, [filters.categories]);

//   // ------------------------------------------------------------
//   // When filters.subcategories has 1 item → fetch children
//   // (do NOT clear children here — that's handled by the toggle handlers)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     const categoryId = filters.categories[0] || null;
//     if (filters.subcategories.length === 1 && categoryId) {
//       const subcategoryId = filters.subcategories[0];
//       fetchChildSubcategories(categoryId, subcategoryId);
//     }
//     // eslint-disable-next-line
//   }, [filters.subcategories, filters.categories]);

//   // ------------------------------------------------------------
//   // Initial category set from URL
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (categories.length > 0 && !initialCategorySet) {
//       const categoryParam = searchParams.get('category');
//       if (categoryParam) {
//         const matched = categories.find(
//           (cat) => cat._id === categoryParam || cat.slug === categoryParam
//         );
//         if (matched) {
//           setFilters((prev) => ({ ...prev, categories: [matched._id] }));
//           setActiveCategoryFilter(matched._id);
//         }
//       }
//       setInitialCategorySet(true);
//     }
//   }, [categories, searchParams]);

//   // ------------------------------------------------------------
//   // Fetch products when filters change
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (initialCategorySet) fetchProducts();
//     // eslint-disable-next-line
//   }, [
//     filters.categories,
//     filters.subcategories,
//     filters.childSubcategories,
//     filters.brands,
//      filters.ageGroup,  
//     filters.priceRange,
//     filters.search,
//     filters.sortBy,
//     currentPage,
//     initialCategorySet,
//     forceFetch,
//   ]);

//   useEffect(() => {
//     if (!loading) restoreScrollPosition();
//   }, [loading]);

//   // ------------------------------------------------------------
//   // Cart status check
//   // ------------------------------------------------------------
//   const checkAllProductsCartStatus = async (productIds) => {
//     if (!productIds || productIds.length === 0) return;
//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }
//     const headers = {};
//     if (token) headers['Authorization'] = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;

//     try {
//       const res = await fetch('http://localhost:5000/api/cart/check-status', {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await res.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (err) {
//       console.error('Error checking cart status:', err);
//     }
//   };

//   useEffect(() => {
//     if (products.length > 0) {
//       const ids = products.map((p) => p._id);
//       checkAllProductsCartStatus(ids);
//     }
//   }, [products]);

//   useEffect(() => {
//     const refresh = async () => {
//       if (products.length === 0) return;
//       const ids = products.map((p) => p._id);
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;
//       try {
//         const res = await fetch('http://localhost:5000/api/cart/check-status', {
//           method: 'POST',
//           headers: { ...headers, 'Content-Type': 'application/json' },
//           body: JSON.stringify({ productIds: ids }),
//         });
//         const data = await res.json();
//         if (data.success) setProductsInCart(data.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     const handler = () => refresh();
//     window.addEventListener('cart-update', handler);
//     return () => window.removeEventListener('cart-update', handler);
//   }, [products]);

//   // ------------------------------------------------------------
//   // Navbar event: category filter changed
//   // ------------------------------------------------------------
//   useEffect(() => {
//     const handleCategoryFilterChange = (event) => {
//       const categoryId = event.detail?.categoryId;
//       const url = new URL(window.location.href);
//       url.searchParams.delete('subcategory');
//       url.searchParams.delete('childSubcategory');

//       if (categoryId) {
//         saveScrollPosition();
//         setFilters((prev) => ({
//           ...prev,
//           categories: [categoryId],
//           subcategories: [],
//           childSubcategories: [],
//         }));
//         setActiveCategoryFilter(categoryId);
//         setCurrentPage(1);
//         setForceFetch((prev) => prev + 1);
//         url.searchParams.set('category', categoryId);
//       } else if (event.detail?.categoryId === null) {
//         saveScrollPosition();
//         setFilters((prev) => ({
//           ...prev,
//           categories: [],
//           subcategories: [],
//           childSubcategories: [],
//         }));
//         setActiveCategoryFilter('all');
//         setCurrentPage(1);
//         setForceFetch((prev) => prev + 1);
//         url.searchParams.delete('category');
//       }
//       window.history.pushState({}, '', url);
//     };
//     window.addEventListener('categoryFilterChanged', handleCategoryFilterChange);
//     return () =>
//       window.removeEventListener('categoryFilterChanged', handleCategoryFilterChange);
//   }, []);

//   // ------------------------------------------------------------
//   // Fetch products
//   // ------------------------------------------------------------
//   const fetchProducts = async () => {
//     setLoading(true);
//     try {
//       const q = new URLSearchParams();
//       q.append('page', currentPage);
//       q.append('limit', ITEMS_PER_PAGE);
//       if (filters.search) q.append('search', filters.search);
//       if (filters.categories.length > 0)
//         filters.categories.forEach((c) => q.append('category', c));
//       if (filters.subcategories.length > 0)
//         filters.subcategories.forEach((s) => q.append('subcategory', s));
//       if (filters.childSubcategories.length > 0)
//         filters.childSubcategories.forEach((c) => q.append('childSubcategory', c));
//       if (filters.brands.length > 0)
//         filters.brands.forEach((b) => q.append('brand', b));
//       if (filters.ageGroup) q.append('ageGroup', filters.ageGroup);
//       if (filters.priceRange.min) q.append('minPrice', filters.priceRange.min);
//       if (filters.priceRange.max) q.append('maxPrice', filters.priceRange.max);

//       let sort = 'newest';
//       switch (filters.sortBy) {
//         case 'price_low':
//           sort = 'price_asc';
//           break;
//         case 'price_high':
//           sort = 'price_desc';
//           break;
//         case 'name_asc':
//           sort = 'name_asc';
//           break;
//         default:
//           sort = 'newest';
//       }
//       q.append('sort', sort);

//       const res = await fetch(`http://localhost:5000/api/products?${q.toString()}`);
//       const data = await res.json();
//       if (data.success) {
//         setProducts(data.data || []);
//         setTotalPages(data.pagination?.pages || 1);
//         setTotalProducts(data.pagination?.total || 0);
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ------------------------------------------------------------
//   // Category change (sidebar)
//   // ------------------------------------------------------------
//   const handleCategoryChange = (categoryId) => {
//     saveScrollPosition();
//     setFilters((prev) => {
//       const next = prev.categories.includes(categoryId)
//         ? prev.categories.filter((id) => id !== categoryId)
//         : [...prev.categories, categoryId];
//       return { ...prev, categories: next, subcategories: [], childSubcategories: [] };
//     });
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);

//     const isSelected = !filters.categories.includes(categoryId);
//     const newCategory = isSelected ? categoryId : null;
//     setActiveCategoryFilter(newCategory || 'all');
//     const params = new URLSearchParams(window.location.search);
//     if (newCategory) params.set('category', newCategory);
//     else params.delete('category');
//     params.delete('subcategory');
//     params.delete('childSubcategory');
//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );
//     window.dispatchEvent(
//       new CustomEvent('categoryFilterChanged', { detail: { categoryId: newCategory } })
//     );
//   };

//   const handleRemoveCategory = (categoryId) => {
//     saveScrollPosition();
//     setFilters((prev) => ({
//       ...prev,
//       categories: prev.categories.filter((id) => id !== categoryId),
//       subcategories: [],
//       childSubcategories: [],
//     }));
//     setSubcategories([]);
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setActiveCategoryFilter('all');
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     params.delete('category');
//     params.delete('subcategory');
//     params.delete('childSubcategory');
//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );
//     window.dispatchEvent(
//       new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } })
//     );
//   };

//   // ------------------------------------------------------------
//   // Subcategory change (sidebar) — updates URL + fetches children
//   // ------------------------------------------------------------
//   const handleSubcategoryChange = (subId) => {
//     saveScrollPosition();

//     const isCurrentlySelected = filters.subcategories.includes(subId);
//     const nextSubs = isCurrentlySelected
//       ? filters.subcategories.filter((id) => id !== subId)
//       : [...filters.subcategories, subId];

//     setFilters((prev) => ({
//       ...prev,
//       subcategories: nextSubs,
//       childSubcategories: [], // reset children when sub list changes
//     }));
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);

//     // Update URL
//     const params = new URLSearchParams(window.location.search);
//     params.delete('childSubcategory');

//     if (nextSubs.length === 0) {
//       params.delete('subcategory');
//     } else {
//       params.set('subcategory', subId);
//     }

//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );

//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveSubcategory = (subId) => {
//     saveScrollPosition();

//     setFilters((prev) => ({
//       ...prev,
//       subcategories: prev.subcategories.filter((id) => id !== subId),
//       childSubcategories: [],
//     }));
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);

//     const params = new URLSearchParams(window.location.search);
//     params.delete('subcategory');
//     params.delete('childSubcategory');

//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );

//     setForceFetch((prev) => prev + 1);
//   };

//   // ------------------------------------------------------------
//   // Child subcategory change (sidebar) — updates URL
//   // ------------------------------------------------------------
//   const handleChildSubcategoryChange = (cid) => {
//     saveScrollPosition();

//     const isCurrentlySelected = filters.childSubcategories.includes(cid);
//     const nextChildren = isCurrentlySelected
//       ? filters.childSubcategories.filter((id) => id !== cid)
//       : [...filters.childSubcategories, cid];

//     setFilters((prev) => ({
//       ...prev,
//       childSubcategories: nextChildren,
//     }));
//     setCurrentPage(1);

//     const params = new URLSearchParams(window.location.search);

//     // Ensure subcategory is in URL for context
//     if (filters.subcategories[0] && !params.get('subcategory')) {
//       params.set('subcategory', filters.subcategories[0]);
//     }

//     if (nextChildren.length === 0) {
//       params.delete('childSubcategory');
//     } else {
//       params.set('childSubcategory', cid);
//     }

//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );

//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveChildSubcategory = (cid) => {
//     saveScrollPosition();

//     setFilters((prev) => ({
//       ...prev,
//       childSubcategories: prev.childSubcategories.filter((id) => id !== cid),
//     }));
//     setCurrentPage(1);

//     const params = new URLSearchParams(window.location.search);
//     params.delete('childSubcategory');

//     window.history.pushState(
//       {},
//       '',
//       `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
//     );

//     setForceFetch((prev) => prev + 1);
//   };

//   // ------------------------------------------------------------
//   // Brand, price, clear, pagination
//   // ------------------------------------------------------------
//   const handleBrandChange = (brand) => {
//     saveScrollPosition();
//     setFilters((prev) => {
//       const next = prev.brands.includes(brand)
//         ? prev.brands.filter((b) => b !== brand)
//         : [...prev.brands, brand];
//       return { ...prev, brands: next };
//     });
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveBrand = (brand) => {
//     saveScrollPosition();
//     setFilters((prev) => ({
//       ...prev,
//       brands: prev.brands.filter((b) => b !== brand),
//     }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const applyPriceRange = () => {
//     saveScrollPosition();
//     setFilters((prev) => ({
//       ...prev,
//       priceRange: { min: minPriceInput || '', max: maxPriceInput || '' },
//     }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const clearPriceRange = () => {
//     saveScrollPosition();
//     setMinPriceInput('');
//     setMaxPriceInput('');
//     setFilters((prev) => ({ ...prev, priceRange: { min: '', max: '' } }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const clearFilters = () => {
//     saveScrollPosition();
//     setSearchInput('');
//     setFilters({
//       search: '',
//       categories: [],
//       subcategories: [],
//       childSubcategories: [],
//       brands: [],
//       priceRange: { min: '', max: '' },
//       sortBy: 'newest',
//     });
//     setSubcategories([]);
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setActiveCategoryFilter('all');
//     setMinPriceInput('');
//     setMaxPriceInput('');
//     setCurrentPage(1);
//     window.history.pushState({}, '', window.location.pathname);
//     window.dispatchEvent(
//       new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } })
//     );
//     setForceFetch((prev) => prev + 1);
//   };

//   const handlePageChange = (newPage) => {
//     saveScrollPosition();
//     setCurrentPage(newPage);
//   };

//   const getActiveFilterCount = () => {
//     let count = 0;
//     if (filters.search) count++;
//     if (filters.categories.length > 0) count += filters.categories.length;
//     if (filters.subcategories.length > 0) count += filters.subcategories.length;
//     if (filters.childSubcategories.length > 0)
//       count += filters.childSubcategories.length;
//     if (filters.brands.length > 0) count += filters.brands.length;
//     if (filters.priceRange.min || filters.priceRange.max) count++;
//     return count;
//   };

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   useEffect(() => {
//     return () => {
//       if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
//     };
//   }, []);

//   // ------------------------------------------------------------
//   // Active filter items for the pills row
//   // ------------------------------------------------------------
//   const activeFilterItems = (() => {
//     const items = [];

//     if (filters.search) {
//       items.push({
//         key: `search-${filters.search}`,
//         label: `Search: "${filters.search}"`,
//         onRemove: handleClearSearch,
//       });
//     }

//     filters.categories.forEach((catId) => {
//       const c = categories.find((x) => x._id === catId);
//       if (c) {
//         items.push({
//           key: `cat-${catId}`,
//           label: c.name,
//           onRemove: () => handleRemoveCategory(catId),
//         });
//       }
//     });

//     filters.subcategories.forEach((subId) => {
//       const s = subcategories.find((x) => x._id === subId);
//       if (s) {
//         items.push({
//           key: `sub-${subId}`,
//           label: s.name,
//           onRemove: () => handleRemoveSubcategory(subId),
//         });
//       }
//     });

//     filters.childSubcategories.forEach((cid) => {
//       const c = childSubcategories.find((x) => x._id === cid);
//       if (c) {
//         items.push({
//           key: `child-${cid}`,
//           label: c.name,
//           onRemove: () => handleRemoveChildSubcategory(cid),
//         });
//       }
//     });

//     filters.brands.forEach((brand, i) => {
//       items.push({
//         key: `brand-${brand || i}`,
//         label: brand,
//         onRemove: () => handleRemoveBrand(brand),
//       });
//     });

//     if (filters.priceRange.min || filters.priceRange.max) {
//       items.push({
//         key: 'price',
//         label: `Tk ${filters.priceRange.min || '0'} - ${
//           filters.priceRange.max || '∞'
//         }`,
//         onRemove: clearPriceRange,
//       });
//     }

//     return items;
//   })();

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <>
//       <LoadingBar isVisible={loading} />
//       <Navbar />

//       <main className="relative min-h-screen" style={{ backgroundColor: BG_CREAM }}>
//         {/* BANNER */}
//         <section className="relative h-[140px] overflow-hidden sm:h-[170px] -mt-16">
//           <Image
//             src="/images/probg.jpg"
//             alt="Shop banner"
//             fill
//             priority
//             className="object-cover object-center"
//             sizes="100vw"
//           />
//           <div className="absolute inset-0 bg-black/40" />
//           <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
//             <h1
//               className="mb-3 text-[20px] font-semibold tracking-wide text-white sm:text-[26px]"
//               style={{ fontFamily: FONT_HEADING }}
//             >
//               SHOP ALL PRODUCTS
//             </h1>
//             <div className="w-full max-w-md">
//               <div className="relative flex items-center overflow-hidden rounded-full border border-white/20 bg-white shadow-sm">
//                 <Search
//                   className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2"
//                   style={{ color: TEXT_MUTED }}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   value={searchInput}
//                   onChange={handleSearchChange}
//                   className="w-full bg-transparent py-2.5 pl-11 pr-11 text-sm focus:outline-none"
//                   style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//                 />
//                 {searchInput && (
//                   <button
//                     onClick={handleClearSearch}
//                     className="absolute right-4 rounded-full p-1"
//                     style={{ color: TEXT_MUTED }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* BREADCRUMB */}
//         <div className="px-4 pt-4 sm:px-6 lg:px-10">
//           <div
//             className="flex items-center gap-2 text-[11px] sm:text-xs"
//             style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//           >
//             <Link href="/" className="hover:underline">
//               Home
//             </Link>
//             <span>/</span>
//             <span>Products</span>
//             {filters.categories.length > 0 && (
//               <>
//                 <span>/</span>
//                 <span style={{ color: TEXT_DARK }}>
//                   {categories.find((c) => c._id === filters.categories[0])?.name ||
//                     'Category'}
//                 </span>
//               </>
//             )}
//           </div>
//         </div>

//         {/* FILTER BAR */}
//         <div className="px-4 pb-4 pt-3 sm:px-6 lg:px-10">
//           <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
//             <span
//               className="mr-1 shrink-0 text-xs font-semibold sm:text-sm"
//               style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}
//             >
//               Filters:
//             </span>

//             <button
//               type="button"
//               onClick={() => openFilterSidebar('all')}
//               className="flex h-[31px] w-[47px] shrink-0 items-center justify-center border transition"
//               style={{
//                 borderColor: TEXT_DARK,
//                 color: TEXT_DARK,
//                 backgroundColor: '#fff',
//               }}
//               aria-label="Open all filters"
//             >
//               <SlidersHorizontal size={17} strokeWidth={1.5} />
//             </button>

//             <button
//               type="button"
//               onClick={() => openFilterSidebar('categories')}
//               className="flex h-[31px] shrink-0 items-center gap-2 border px-3 text-xs transition sm:text-sm"
//               style={{
//                 borderColor: TEXT_DARK,
//                 color: TEXT_DARK,
//                 backgroundColor: '#fff',
//                 fontFamily: FONT_BODY,
//               }}
//             >
//               <span>Categories</span>
//               <ChevronDown size={13} strokeWidth={1.5} />
//             </button>

//             <button
//               type="button"
//               onClick={() => openFilterSidebar('price')}
//               className="flex h-[31px] shrink-0 items-center gap-2 border px-3 text-xs transition sm:text-sm"
//               style={{
//                 borderColor: TEXT_DARK,
//                 color: TEXT_DARK,
//                 backgroundColor: '#fff',
//                 fontFamily: FONT_BODY,
//               }}
//             >
//               <span>Price Range</span>
//               <ChevronDown size={13} strokeWidth={1.5} />
//             </button>

//             <button
//               type="button"
//               onClick={() => openFilterSidebar('brands')}
//               className="flex h-[31px] shrink-0 items-center gap-2 border px-3 text-xs transition sm:text-sm"
//               style={{
//                 borderColor: TEXT_DARK,
//                 color: TEXT_DARK,
//                 backgroundColor: '#fff',
//                 fontFamily: FONT_BODY,
//               }}
//             >
//               <span>Brands</span>
//               <ChevronDown size={13} strokeWidth={1.5} />
//             </button>
//           </div>
//         </div>

//         {/* TOOLBAR */}
//       {/* TOOLBAR */}
// <div className="px-4 pb-4 sm:px-6 lg:px-10">
//   <div className="flex flex-wrap items-center justify-between gap-3">
//     {/* LEFT: Grid/List toggle (desktop only) + item count */}
//     <div className="flex items-center gap-1">
//       <div className="hidden items-center gap-1 md:flex">
//         <button
//           type="button"
//           onClick={() => setViewMode('grid')}
//           className="flex h-[31px] w-[31px] items-center justify-center transition"
//           style={
//             viewMode === 'grid'
//               ? { backgroundColor: BRAND, color: '#fff' }
//               : {
//                   border: `1px solid ${BORDER_SOFT}`,
//                   color: TEXT_MUTED,
//                   backgroundColor: '#fff',
//                 }
//           }
//           aria-label="Grid view"
//         >
//           <Grid size={14} />
//         </button>
//         <button
//           type="button"
//           onClick={() => setViewMode('list')}
//           className="flex h-[31px] w-[31px] items-center justify-center transition"
//           style={
//             viewMode === 'list'
//               ? { backgroundColor: BRAND, color: '#fff' }
//               : {
//                   border: `1px solid ${BORDER_SOFT}`,
//                   color: TEXT_MUTED,
//                   backgroundColor: '#fff',
//                 }
//           }
//           aria-label="List view"
//         >
//           <List size={14} />
//         </button>
//       </div>

//     </div>

//     {/* RIGHT: Sort dropdown */}
//     <label
//       className="flex items-center gap-2 text-[11px]"
//       style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//     >
//       <span>Sort By:</span>
//       <select
//         value={filters.sortBy}
//         onChange={(e) => {
//           const val = e.target.value;
//           setFilters((prev) => ({ ...prev, sortBy: val }));
//           setCurrentPage(1);
//         }}
//         className="border bg-white px-2 py-1.5 text-[11px] focus:outline-none"
//         style={{
//           borderColor: BORDER_SOFT,
//           color: TEXT_DARK,
//           fontFamily: FONT_BODY,
//         }}
//       >
//         <option value="newest">Newest</option>
//         <option value="price_low">Price: Low → High</option>
//         <option value="price_high">Price: High → Low</option>
//         <option value="name_asc">Name: A → Z</option>
//       </select>
//     </label>
//   </div>
// </div>

//         {/* ACTIVE FILTERS */}
//         {activeFilterItems.length > 0 && (
//           <div className="px-4 pb-4 sm:px-6 lg:px-10">
//             <div className="flex flex-wrap items-center gap-2">
//               <span
//                 className="text-[11px] font-semibold"
//                 style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//               >
//                 Active:
//               </span>

//               {activeFilterItems.map((item) => (
//                 <button
//                   key={item.key}
//                   type="button"
//                   onClick={item.onRemove}
//                   className="group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all hover:opacity-80"
//                   style={{
//                     borderColor: BRAND,
//                     color: BRAND,
//                     backgroundColor: '#fff',
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   <span className="font-medium">{item.label}</span>
//                   <X
//                     size={11}
//                     strokeWidth={2.5}
//                     className="transition-transform group-hover:scale-125"
//                   />
//                 </button>
//               ))}

//               <button
//                 type="button"
//                 onClick={clearFilters}
//                 className="text-[11px] underline"
//                 style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//               >
//                 Clear all
//               </button>
//             </div>
//           </div>
//         )}

//         {/* PRODUCTS */}
//         <div className="px-4 pb-16 sm:px-6 lg:px-10">
//           {loading ? (
//             <div
//               className={
//                 viewMode === 'grid'
//                   ? 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5'
//                   : 'grid grid-cols-1 gap-5'
//               }
//             >
//               {[...Array(10)].map((_, i) => (
//                 <div key={i} className="animate-pulse">
//                   <div className="aspect-[3/4] w-full bg-[#f0f0f2]" />
//                   <div className="pt-2.5">
//                     <div className="mb-2 h-3 w-3/4 rounded bg-gray-100" />
//                     <div className="h-3 w-1/2 rounded bg-gray-100" />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : products.length === 0 ? (
//             <div
//               className="rounded-2xl border bg-white py-16 text-center"
//               style={{ borderColor: BORDER_SOFT }}
//             >
//               <Package
//                 className="mx-auto mb-3 h-12 w-12"
//                 style={{ color: TEXT_MUTED }}
//               />
//               <p
//                 className="mb-3 text-sm"
//                 style={{ color: TEXT_BODY, fontFamily: FONT_BODY }}
//               >
//                 No products found
//               </p>
//               <button
//                 onClick={clearFilters}
//                 className="rounded-full px-4 py-1.5 text-xs font-medium text-white"
//                 style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//               >
//                 Clear Filters
//               </button>
//             </div>
//           ) : (
//             <>
//               {viewMode === 'grid' ? (
//                 <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5">
//                   {products.map((p) => (
//                     <ProductGridCard
//                       key={p._id}
//                       product={p}
//                       router={router}
//                       isInCart={productsInCart[p._id] || false}
//                       onViewInCart={openCartSidebar}
//                       onCartStatusChange={onCartStatusChange}
//                     />
//                   ))}
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   {products.map((p) => (
//                     <ProductListCard
//                       key={p._id}
//                       product={p}
//                       router={router}
//                       isInCart={productsInCart[p._id] || false}
//                       onViewInCart={openCartSidebar}
//                       onCartStatusChange={onCartStatusChange}
//                     />
//                   ))}
//                 </div>
//               )}

//               {totalPages > 1 && (
//                 <div
//                   className="mt-12 flex items-center justify-center border-t pt-6"
//                   style={{ borderColor: BORDER_SOFT }}
//                 >
//                   <div className="flex items-center gap-1">
//                     <button
//                       type="button"
//                       onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
//                       disabled={currentPage === 1}
//                       className="flex h-8 w-8 items-center justify-center border disabled:cursor-not-allowed disabled:opacity-30"
//                       style={{
//                         borderColor: BORDER_SOFT,
//                         color: TEXT_MUTED,
//                         backgroundColor: '#fff',
//                       }}
//                     >
//                       <ChevronLeft size={12} />
//                     </button>
//                     {[...Array(totalPages)].map((_, i) => {
//                       const p = i + 1;
//                       if (
//                         p === 1 ||
//                         p === totalPages ||
//                         (p >= currentPage - 1 && p <= currentPage + 1)
//                       ) {
//                         return (
//                           <button
//                             key={i}
//                             type="button"
//                             onClick={() => handlePageChange(p)}
//                             className={`h-8 w-8 text-[10px] font-medium transition ${
//                               currentPage === p ? 'text-white' : ''
//                             }`}
//                             style={
//                               currentPage === p
//                                 ? { backgroundColor: BRAND }
//                                 : {
//                                     border: `1px solid ${BORDER_SOFT}`,
//                                     color: TEXT_DARK,
//                                     backgroundColor: '#fff',
//                                   }
//                             }
//                           >
//                             {p}
//                           </button>
//                         );
//                       } else if (
//                         p === currentPage - 2 ||
//                         p === currentPage + 2
//                       ) {
//                         return (
//                           <span
//                             key={i}
//                             className="text-xs"
//                             style={{ color: TEXT_MUTED }}
//                           >
//                             ...
//                           </span>
//                         );
//                       }
//                       return null;
//                     })}
//                     <button
//                       type="button"
//                       onClick={() =>
//                         handlePageChange(Math.min(currentPage + 1, totalPages))
//                       }
//                       disabled={currentPage === totalPages}
//                       className="flex h-8 w-8 items-center justify-center border disabled:cursor-not-allowed disabled:opacity-30"
//                       style={{
//                         borderColor: BORDER_SOFT,
//                         color: TEXT_MUTED,
//                         backgroundColor: '#fff',
//                       }}
//                     >
//                       <ChevronRight size={12} />
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </main>

//       {/* RIGHT SIDEBAR */}
//       <FilterSidebar
//         isOpen={isFilterOpen}
//         onClose={() => setIsFilterOpen(false)}
//         activeSection={activeFilterSection}
//         categories={categories}
//         subcategories={subcategories}
//         childSubcategories={childSubcategories}
//         brands={brands}
//         filters={filters}
//         handleCategoryChange={handleCategoryChange}
//         handleSubcategoryChange={handleSubcategoryChange}
//         handleChildSubcategoryChange={handleChildSubcategoryChange}
//         handleBrandChange={handleBrandChange}
//         minPriceInput={minPriceInput}
//         maxPriceInput={maxPriceInput}
//         setMinPriceInput={setMinPriceInput}
//         setMaxPriceInput={setMaxPriceInput}
//         applyPriceRange={applyPriceRange}
//         clearPriceRange={clearPriceRange}
//         getActiveFilterCount={getActiveFilterCount}
//         clearFilters={clearFilters}
//         selectedCategory={selectedCategory}
//         showChildSubcategory={showChildSubcategory}
//       />

//       <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />

//       <Footer />

//       <style jsx>{`
//         @keyframes loading-bar {
//           0% {
//             transform: translateX(-100%);
//           }
//           50% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(100%);
//           }
//         }
//         .animate-loading-bar {
//           animation: loading-bar 1.5s ease-in-out infinite;
//         }
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//         .scrollbar-hide {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>
//     </>
//   );
// }


'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Grid,
  List,
  SlidersHorizontal,
  X,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Eye,
  Package,
  FolderTree,
  Heart,
  Building2,
  ShoppingBag,
  Star,
  Sparkles,
  AlertTriangle,
  Zap,
  ShoppingCart,
} from 'lucide-react';
import { toast } from 'sonner';
import CartSidebar from '../components/CartSidebar';

// ============================================================
// KIDS TOYMART THEME
// ============================================================
const BRAND = '#3279B7';
const BRAND_DARK = '#2868a0';
const BRAND_SOFT = '#eaf3fb';
const BG_CREAM = '#FFF9F0';
const BG_CARD = '#FFFAF2';
const TEXT_DARK = '#172b42';
const TEXT_MUTED = '#626b75';
const TEXT_BODY = '#4a5560';
const BORDER_SOFT = '#efe6d8';
const ACCENT_PINK = '#e84b5d';
const ACCENT_GREEN = '#2B7D4A';

const FONT_HEADING = "'Fredoka One', 'Comic Neue', cursive";
const FONT_BODY = "'Quicksand', 'Comic Neue', 'Inter', sans-serif";

// ============================================================
// LOADING BAR
// ============================================================
const LoadingBar = ({ isVisible }) => (
  <div
    className={`fixed top-0 left-0 w-full h-0.5 z-50 transition-opacity duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}
    style={{ backgroundColor: '#cfe3f5' }}
  >
    <div
      className="h-full animate-loading-bar"
      style={{ background: `linear-gradient(to right, ${BRAND}, #5aa0dc)` }}
    />
  </div>
);

const getUnitLabel = (unit) => {
  const units = { pcs: 'pcs', ton: 'ton', other: 'unit' };
  return units[unit] || unit || 'pcs';
};

// ============================================================
// HELPERS
// ============================================================
const formatPrice = (price) => {
  if (!price) return '0';
  const num = Number(price);
  return num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

const truncateText = (text, limit = 60) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '...';
};

const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};


const ProductGridCard = ({
  product,
  router,
  isInCart: propIsInCart,
  onViewInCart,
  onCartStatusChange,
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
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const productId = product?._id || product?.id || "unknown";
  const productName = product?.productName || product?.name || "Product";
  const productSlug = product?.slug || productId;

  const regularPrice = Number(product?.regularPrice || product?.price || 0);
  const discountPrice = Number(product?.discountPrice || 0);
  const stockQuantity = Number(product?.stockQuantity || 0);

  let productImages = [];

  if (Array.isArray(product?.images)) {
    productImages = product.images
      .map((img) =>
        typeof img === "string" ? img : img?.url || null
      )
      .filter(Boolean);
  }

  if (productImages.length === 0 && product?.image) {
    productImages = [
      typeof product.image === "string"
        ? product.image
        : product.image?.url || "",
    ].filter(Boolean);
  }

  if (productImages.length === 0) {
    productImages = ["/placeholder-product.jpg"];
  }

  const discountPercent = calculateDiscountPercentage(
    regularPrice,
    discountPrice
  );

  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice
      ? discountPrice
      : regularPrice;

  const originalPrice = regularPrice;

  const isLowStock =
    product?.stockAlertQuantity > 0 &&
    stockQuantity <= product.stockAlertQuantity;

  const isOutOfStock = stockQuantity <= 0;

  const rating = product?.rating ? Number(product.rating) : 4.7;

  const reviewCount =
    product?.reviewStats?.totalReviews ||
    product?.reviews?.length ||
    product?.reviewCount ||
    0;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const hasMultipleImages = productImages.length > 1;

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-BD", {
      maximumFractionDigits: 0,
    });

  // Responsive detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);

    check();
    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    setIsInCart(propIsInCart || false);
  }, [propIsInCart]);

  // Reset image when mouse leaves
  useEffect(() => {
    if (!isHovered) {
      setHasUserNavigated(false);
      setActiveIndex(0);
    }
  }, [isHovered]);

  // Wishlist status
  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId || productId === "unknown") return;

      try {
        const token = localStorage.getItem("token");
        const sessionId = localStorage.getItem("wishlistSessionId");

        if (!token && !sessionId) return;

        const headers = {};

        if (token) {
          headers.Authorization = `Bearer ${token}`;
        } else {
          headers["x-session-id"] = sessionId;
        }

        const res = await fetch(
          `${API_BASE}/api/wishlist/check/${productId}`,
          { headers }
        );

        const data = await res.json();

        if (data.success) {
          setIsLiked(data.data.inWishlist);
        }
      } catch (err) {
        console.error("Wishlist check error:", err);
      }
    };

    fetchWishlistState();
  }, [productId, API_BASE]);

  // Toggle wishlist
  const handleToggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (likedLoading) return;

    setLikedLoading(true);

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("wishlistSessionId");

      if (!token && !sessionId) {
        sessionId = `wish_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("wishlistSessionId", sessionId);
      }

      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/wishlist`, {
        method: "POST",
        headers,
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("wishlistSessionId", data.sessionId);
        }

        setIsLiked(data.isInWishlist);

        toast.success(
          data.isInWishlist
            ? "Added to wishlist"
            : "Removed from wishlist"
        );

        window.dispatchEvent(new Event("wishlist-update"));
      } else {
        toast.error(data.error || "Failed to update wishlist");
      }
    } catch (error) {
      console.error("Wishlist toggle error:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLikedLoading(false);
    }
  };

  // Image navigation
  const nextImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();

    if (hasMultipleImages) {
      setActiveIndex((p) => (p + 1) % productImages.length);
      setHasUserNavigated(true);
    }
  };

  const prevImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();

    if (hasMultipleImages) {
      setActiveIndex(
        (p) => (p - 1 + productImages.length) % productImages.length
      );

      setHasUserNavigated(true);
    }
  };

  const handleImageError = (i) => {
    setImageErrors((p) => ({ ...p, [i]: true }));
  };

  const getCurrentImage = () => {
    if (
      isHovered &&
      hasMultipleImages &&
      !isMobile &&
      !hasUserNavigated
    ) {
      if (imageErrors[1]) {
        return productImages[0] || "/placeholder-product.jpg";
      }

      return productImages[1] || productImages[0];
    }

    if (imageErrors[activeIndex]) {
      return "/placeholder-product.jpg";
    }

    return productImages[activeIndex] || productImages[0];
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setHasUserNavigated(false);
    setActiveIndex(0);
  };

  // Add to cart
  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInCart) {
      onViewInCart?.();
      return;
    }

    if (isOutOfStock) {
      toast.error("Product is out of stock!");
      return;
    }

    setCartStatusLoading(true);

    const toastId = toast.loading("Adding to cart...");

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");

      const headers = {
        "Content-Type": "application/json",
      };

      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("cartSessionId", sessionId);
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/cart`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("cartSessionId", data.sessionId);
        }

        toast.success("Added to cart!", { id: toastId });

        setIsInCart(true);
        onCartStatusChange?.(productId, true);

        window.dispatchEvent(new Event("cart-update"));
      } else {
        toast.error(data.error || "Failed to add to cart", {
          id: toastId,
        });
      }
    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error("Network error. Please try again.", {
        id: toastId,
      });
    } finally {
      setCartStatusLoading(false);
    }
  };

  // Buy now
  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOutOfStock) {
      toast.error("Product is out of stock!");
      return;
    }

    if (buyNowLoading) return;

    setBuyNowLoading(true);

    const toastId = toast.loading("Preparing checkout...");

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");

      const headers = {
        "Content-Type": "application/json",
      };

      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("cartSessionId", sessionId);
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/cart`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("cartSessionId", data.sessionId);
        }

        setIsInCart(true);
        onCartStatusChange?.(productId, true);

        window.dispatchEvent(new Event("cart-update"));

        sessionStorage.setItem(
          "buyNow",
          JSON.stringify({
            productId,
            productName,
            productSlug,
            ts: Date.now(),
          })
        );

        toast.success("Redirecting to checkout...", {
          id: toastId,
        });

        window.location.href = `/checkout?buyNow=${productId}`;
      } else {
        toast.error(data.error || "Failed to buy now", {
          id: toastId,
        });
      }
    } catch (error) {
      console.error("Buy now error:", error);

      toast.error("Network error. Please try again.", {
        id: toastId,
      });
    } finally {
      setBuyNowLoading(false);
    }
  };

  // Quick view
  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();

    router.push(`/product/${productSlug}`);
  };

  // Rating stars
  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className="h-2.5 w-2.5 fill-current text-[#efbd43] sm:h-3 sm:w-3"
      />
    ));
  };

  return (
    <div
      className="group relative h-full w-full overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Discount badge */}
      {discountPercent > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Wishlist and Quick View */}
      <div
        className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${
          isMobile
            ? "opacity-100"
            : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={handleToggleLike}
          disabled={likedLoading}
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
        >
          {likedLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Heart
              size={13}
              className={
                isLiked ? "fill-[#e84b5d] text-[#e84b5d]" : ""
              }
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

      {/* Image section */}
      <Link href={`/product/${productSlug}`}>
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#f9f6ef]">
          <Image
            src={getCurrentImage()}
            alt={productName}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
            quality={90}
            onError={() =>
              handleImageError(
                isHovered && !isMobile && !hasUserNavigated
                  ? 1
                  : activeIndex
              )
            }
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105 sm:p-3"
          />

          {/* Out of stock */}
          {isOutOfStock && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/40">
              <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
                Out of Stock
              </span>
            </div>
          )}

          {/* Low stock */}
          {!isOutOfStock && isLowStock && (
            <span className="absolute bottom-2 left-2 z-10 rounded-full bg-orange-500 px-2 py-1 text-[9px] font-semibold text-white">
              {stockQuantity} left
            </span>
          )}

          {/* Image navigation arrows */}
          {hasMultipleImages && (
            <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </Link>

      {/* Details section */}
      <div className="px-1 pt-3 text-center">
        <Link href={`/product/${productSlug}`}>
          <h3 className="truncate text-xs font-bold text-[#354538] sm:text-sm">
            {productName}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-1 flex items-center justify-center gap-1">
          <div className="flex items-center text-[#efbd43]">
            {renderStars()}
          </div>

          <span className="text-[9px] text-gray-400">
            ({rating.toFixed(1)})
          </span>
        </div>

        {/* Price */}
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="text-sm font-extrabold text-[#354538]">
            Tk. {formatPrice(currentPrice)}
          </span>

          {discountPercent > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              Tk. {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Buy Now + Cart */}
        <div className="mt-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={isOutOfStock || buyNowLoading}
            className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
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
            disabled={isOutOfStock || cartStatusLoading}
            aria-label={isInCart ? "View in cart" : "Add to cart"}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
              isInCart
                ? "bg-[#2B7D4A] text-white"
                : "border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]"
            }`}
          >
            {cartStatusLoading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <ShoppingCart size={13} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};



const ProductListCard = ({
  product,
  router,
  isInCart: propIsInCart,
  onViewInCart,
  onCartStatusChange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cartStatusLoading, setCartStatusLoading] = useState(false);
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [imageErrors, setImageErrors] = useState({});
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const productId = product?._id || product?.id || "unknown";
  const productName = product?.productName || product?.name || "Product";
  const productSlug = product?.slug || productId;

  const regularPrice = Number(product?.regularPrice || product?.price || 0);
  const discountPrice = Number(product?.discountPrice || 0);
  const stockQuantity = Number(product?.stockQuantity || 0);

  const brand = product?.brand
    ? typeof product.brand === "string"
      ? product.brand
      : product.brand?.name || product.brand?.title || "General"
    : product?.brandName || "General";

  const categoryName =
    product?.category?.name || product?.categoryName || "";

  let productImages = [];

  if (Array.isArray(product?.images)) {
    productImages = product.images
      .map((img) =>
        typeof img === "string" ? img : img?.url || null
      )
      .filter(Boolean);
  }

  if (productImages.length === 0 && product?.image) {
    productImages = [
      typeof product.image === "string"
        ? product.image
        : product.image?.url || "",
    ].filter(Boolean);
  }

  if (productImages.length === 0) {
    productImages = ["/placeholder-product.jpg"];
  }

  const discountPercent = calculateDiscountPercentage(
    regularPrice,
    discountPrice
  );

  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice
      ? discountPrice
      : regularPrice;

  const originalPrice = regularPrice;

  const isLowStock =
    product?.stockAlertQuantity > 0 &&
    stockQuantity <= product.stockAlertQuantity;

  const isOutOfStock = stockQuantity <= 0;

  const rating = product?.rating ? Number(product.rating) : 4.7;

  const reviewCount =
    product?.reviewStats?.totalReviews ||
    product?.reviews?.length ||
    product?.reviewCount ||
    0;

  const hasMultipleImages = productImages.length > 1;

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-BD", {
      maximumFractionDigits: 0,
    });

  useEffect(() => {
    setIsInCart(propIsInCart || false);
  }, [propIsInCart]);

  // Wishlist status
  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId || productId === "unknown") return;

      try {
        const token = localStorage.getItem("token");
        const sessionId = localStorage.getItem("wishlistSessionId");

        if (!token && !sessionId) return;

        const headers = {};

        if (token) {
          headers.Authorization = `Bearer ${token}`;
        } else {
          headers["x-session-id"] = sessionId;
        }

        const res = await fetch(
          `${API_BASE}/api/wishlist/check/${productId}`,
          { headers }
        );

        const data = await res.json();

        if (data.success) {
          setIsLiked(data.data.inWishlist);
        }
      } catch (err) {
        console.error("Wishlist check error:", err);
      }
    };

    fetchWishlistState();
  }, [productId, API_BASE]);

  // Toggle wishlist
  const handleToggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (likedLoading) return;

    setLikedLoading(true);

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("wishlistSessionId");

      if (!token && !sessionId) {
        sessionId = `wish_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("wishlistSessionId", sessionId);
      }

      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/wishlist`, {
        method: "POST",
        headers,
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("wishlistSessionId", data.sessionId);
        }

        setIsLiked(data.isInWishlist);

        toast.success(
          data.isInWishlist
            ? "Added to wishlist"
            : "Removed from wishlist"
        );

        window.dispatchEvent(new Event("wishlist-update"));
      } else {
        toast.error(data.error || "Failed to update wishlist");
      }
    } catch (error) {
      console.error("Wishlist toggle error:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLikedLoading(false);
    }
  };

  // Image navigation
  const nextImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();

    if (hasMultipleImages) {
      setActiveIndex((prev) => (prev + 1) % productImages.length);
    }
  };

  const prevImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();

    if (hasMultipleImages) {
      setActiveIndex(
        (prev) =>
          (prev - 1 + productImages.length) % productImages.length
      );
    }
  };

  const handleImageError = (index) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const getCurrentImage = () => {
    const image = productImages[activeIndex] || productImages[0];

    if (imageErrors[activeIndex]) {
      return "/placeholder-product.jpg";
    }

    return image;
  };

  // Add to cart
  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInCart) {
      onViewInCart?.();
      return;
    }

    if (isOutOfStock) {
      toast.error("Product is out of stock!");
      return;
    }

    setCartStatusLoading(true);

    const toastId = toast.loading("Adding to cart...");

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");

      const headers = {
        "Content-Type": "application/json",
      };

      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("cartSessionId", sessionId);
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/cart`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("cartSessionId", data.sessionId);
        }

        toast.success("Added to cart!", { id: toastId });

        setIsInCart(true);
        onCartStatusChange?.(productId, true);

        window.dispatchEvent(new Event("cart-update"));
      } else {
        toast.error(data.error || "Failed to add to cart", {
          id: toastId,
        });
      }
    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error("Network error. Please try again.", {
        id: toastId,
      });
    } finally {
      setCartStatusLoading(false);
    }
  };

  // Buy now
  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOutOfStock) {
      toast.error("Product is out of stock!");
      return;
    }

    if (buyNowLoading) return;

    setBuyNowLoading(true);

    const toastId = toast.loading("Preparing checkout...");

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");

      const headers = {
        "Content-Type": "application/json",
      };

      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;

        localStorage.setItem("cartSessionId", sessionId);
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        headers["x-session-id"] = sessionId;
      }

      const response = await fetch(`${API_BASE}/api/cart`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem("cartSessionId", data.sessionId);
        }

        setIsInCart(true);
        onCartStatusChange?.(productId, true);

        window.dispatchEvent(new Event("cart-update"));

        sessionStorage.setItem(
          "buyNow",
          JSON.stringify({
            productId,
            productName,
            productSlug,
            ts: Date.now(),
          })
        );

        toast.success("Redirecting to checkout...", {
          id: toastId,
        });

        window.location.href = `/checkout?buyNow=${productId}`;
      } else {
        toast.error(data.error || "Failed to buy now", {
          id: toastId,
        });
      }
    } catch (error) {
      console.error("Buy now error:", error);

      toast.error("Network error. Please try again.", {
        id: toastId,
      });
    } finally {
      setBuyNowLoading(false);
    }
  };

  // Quick view
  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();

    router.push(`/product/${productSlug}`);
  };

  // Product description
  const getDescription = () => {
    const fullDesc =
      product.fullDescription?.replace(/<[^>]*>/g, "") || "";

    const shortDesc =
      product.shortDescription?.replace(/<[^>]*>/g, "") || "";

    const desc =
      fullDesc || shortDesc || "No description available";

    return desc.length > 110
      ? desc.substring(0, 110) + "..."
      : desc;
  };

  // Rating stars
  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className="h-2.5 w-2.5 fill-current text-[#efbd43] sm:h-3 sm:w-3"
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${productSlug}`} className="block">
        <article className="relative flex flex-row gap-3 rounded-2xl border border-[#eee8dc] bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-4 sm:p-3">

          {/* Product Image */}
          <div className="relative h-[120px] w-[100px] shrink-0 overflow-hidden rounded-md bg-[#f9f6ef] sm:h-[140px] sm:w-[115px] md:h-[155px] md:w-[125px]">
            <img
              src={getCurrentImage()}
              alt={productName}
              className={`h-full w-full object-contain p-1 transition-transform duration-500 ease-out ${
                isHovered ? "scale-105" : "scale-100"
              }`}
              onError={() => handleImageError(activeIndex)}
              loading="lazy"
            />

            {/* Discount Badge */}
          {discountPercent > 0 && (
  <div className="absolute left-0.5 top-0.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#F18E83] text-[8px] font-bold text-white shadow-sm">
    {discountPercent}% <br/> off
  </div>
)}

            {/* Out of Stock */}
            {isOutOfStock && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/40">
                <span className="rounded-full bg-[#252525] px-2 py-1 text-[9px] font-semibold text-white">
                  Out of Stock
                </span>
              </div>
            )}

            {/* Low Stock */}
            {!isOutOfStock && isLowStock && (
              <span className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-orange-500 px-2 py-1 text-[9px] font-semibold text-white">
                Only {stockQuantity} left
              </span>
            )}

            {/* Wishlist and Quick View */}
            <div
              className={`absolute right-1.5 top-1.5 z-30 flex flex-col gap-1.5 transition-all duration-300 ${
                isHovered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={handleToggleLike}
                disabled={likedLoading}
                aria-label={
                  isLiked ? "Remove from wishlist" : "Add to wishlist"
                }
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
              >
                {likedLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Heart
                    size={13}
                    className={
                      isLiked ? "fill-[#e84b5d] text-[#e84b5d]" : ""
                    }
                  />
                )}
              </button>

              <button
                type="button"
                onClick={handleViewDetails}
                aria-label="Quick view"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm transition hover:scale-110 hover:text-[#3279B7]"
              >
                <Eye size={13} />
              </button>
            </div>

            {/* Bottom Image Arrows - No Dots */}
            {hasMultipleImages && (
  <div className="absolute bottom-1.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-5">
    <button
      type="button"
      onClick={prevImage}
      aria-label="Previous image"
      className="flex items-center justify-center text-[#3279B7] transition-transform hover:scale-125"
    >
      <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
    </button>

    <button
      type="button"
      onClick={nextImage}
      aria-label="Next image"
      className="flex items-center justify-center text-[#3279B7] transition-transform hover:scale-125"
    >
      <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
    </button>
  </div>
)}
          </div>

          {/* Product Details */}
          <div className="flex min-w-0 flex-1 flex-col py-0.5">

            {/* Brand and Category */}
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span
                className="text-[9px] font-bold uppercase tracking-wider"
                style={{
                  color: "#789080",
                  fontFamily: FONT_BODY,
                }}
              >
                {brand}
              </span>

              {categoryName && (
                <>
                  <span className="h-1 w-1 rounded-full bg-[#b8bdae]" />

                  <span
                    className="text-[9px] font-medium uppercase tracking-wider"
                    style={{
                      color: "#999f93",
                      fontFamily: FONT_BODY,
                    }}
                  >
                    {categoryName}
                  </span>
                </>
              )}
            </div>

            {/* Product Name */}
            <h3
              className="mb-1 line-clamp-2 text-sm font-bold leading-snug tracking-tight sm:text-base"
              style={{
                color: "#354538",
                fontFamily: FONT_BODY,
              }}
              title={productName}
            >
              {productName}
            </h3>

            {/* Rating */}
            <div className="mb-1.5 flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {renderStars()}
              </div>

              <span
                className="text-[10px] font-medium"
                style={{
                  color: "#354538",
                  fontFamily: FONT_BODY,
                }}
              >
                {rating.toFixed(1)}
              </span>

              {reviewCount > 0 && (
                <>
                  <span className="text-[#b8bdae]">•</span>

                  <span
                    className="text-[10px]"
                    style={{
                      color: "#999f93",
                      fontFamily: FONT_BODY,
                    }}
                  >
                    {reviewCount}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p
              className="mb-2 hidden line-clamp-2 text-[11px] leading-relaxed sm:block"
              style={{
                color: "#777f72",
                fontFamily: FONT_BODY,
              }}
            >
              {getDescription()}
            </p>

            {/* Price and Buttons */}
            <div className="mt-auto flex flex-wrap items-end justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-1.5">
                <span
                  className="text-base font-extrabold tracking-tight sm:text-lg"
                  style={{
                    color: "#354538",
                    fontFamily: FONT_BODY,
                  }}
                >
                  Tk. {formatPrice(currentPrice)}
                </span>

                {discountPercent > 0 && (
                  <span
                    className="text-[10px] line-through"
                    style={{ color: "#999f93" }}
                  >
                    Tk. {formatPrice(originalPrice)}
                  </span>
                )}
              </div>

              {/* Buy Now and Cart */}
              <div className="flex items-center gap-1.5">

                {/* Buy Now */}
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={isOutOfStock || buyNowLoading}
                  className="flex h-8 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-3.5 text-[10px] font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-xs"
                  style={{ fontFamily: FONT_BODY }}
                >
                  {buyNowLoading ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Zap className="h-3 w-3" />
                  )}

                  <span>Buy Now</span>
                </button>

                {/* Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock || cartStatusLoading}
                  aria-label={isInCart ? "View in cart" : "Add to cart"}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition-all duration-300 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isInCart
                      ? "bg-[#2B7D4A] text-white"
                      : "border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]"
                  }`}
                >
                  {cartStatusLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ShoppingCart className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
};

// ============================================================
// MOBILE FILTER DRAWER (kept)
// ============================================================
const FilterSidebar = ({
  isOpen,
  onClose,
  activeSection,
  categories,
  subcategories,
  childSubcategories,
  brands,
  filters,
  handleCategoryChange,
  handleSubcategoryChange,
  handleChildSubcategoryChange,
  handleBrandChange,
  minPriceInput,
  maxPriceInput,
  setMinPriceInput,
  setMaxPriceInput,
  applyPriceRange,
  clearPriceRange,
  getActiveFilterCount,
  clearFilters,
  selectedCategory,
  showChildSubcategory,
  side = 'right'
}) => {
  const slideFrom = side === 'left' ? '-100%' : '100%';   // ← NEW
  const positionClass = side === 'left' ? 'left-0' : 'right-0';  // ← NEW

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px]"
          />

            <motion.aside
            initial={{ x: slideFrom }}          // ← uses slideFrom
            animate={{ x: 0 }}
            exit={{ x: slideFrom }}             // ← uses slideFrom
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`fixed ${positionClass} top-0 z-[100] flex h-screen w-[85vw] flex-col shadow-2xl sm:w-[340px]`}  // ← uses positionClass
            style={{ backgroundColor: BG_CREAM }}
          >
            <div
              className="flex h-[56px] shrink-0 items-center justify-between border-b px-4"
              style={{ borderColor: BORDER_SOFT }}
            >
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={15} strokeWidth={1.8} style={{ color: BRAND }} />
                <h3
                  className="text-[12px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}
                >
                  {activeSection === 'categories'
                    ? 'Categories'
                    : activeSection === 'price'
                    ? 'Price Range'
                    : activeSection === 'brands'
                    ? 'Brands'
                    : 'Filters'}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/5"
                style={{ color: TEXT_MUTED }}
              >
                <X size={17} strokeWidth={1.8} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {getActiveFilterCount() > 0 && (
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                  >
                    {getActiveFilterCount()} active
                  </span>
                  <button
                    onClick={clearFilters}
                    className="text-[11px] font-semibold underline"
                    style={{ color: BRAND, fontFamily: FONT_BODY }}
                  >
                    Clear All
                  </button>
                </div>
              )}

              {(activeSection === 'all' || activeSection === 'price') && (
                <div className="mb-6">
                  <h4
                    className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}
                  >
                    Price Range
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={minPriceInput}
                        onChange={(e) => {
                          const v = e.target.value;
                          if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPriceInput(v);
                        }}
                        placeholder="Min"
                        className="w-full rounded-lg border bg-white px-2.5 py-2 text-[12px] focus:outline-none"
                        style={{ color: TEXT_DARK, borderColor: BORDER_SOFT }}
                      />
                      <span style={{ color: TEXT_MUTED }}>—</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={maxPriceInput}
                        onChange={(e) => {
                          const v = e.target.value;
                          if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
                        }}
                        placeholder="Max"
                        className="w-full rounded-lg border bg-white px-2.5 py-2 text-[12px] focus:outline-none"
                        style={{ color: TEXT_DARK, borderColor: BORDER_SOFT }}
                      />
                    </div>
                    <button
                      onClick={applyPriceRange}
                      disabled={!minPriceInput && !maxPriceInput}
                      className="w-full rounded-lg py-2 text-[12px] font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
                      style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}

              {(activeSection === 'all' || activeSection === 'categories') && (
                <div className="mb-6">
                  <h4
                    className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}
                  >
                    Categories
                  </h4>
                  <div className="space-y-2">
                    {categories.map((c) => (
                      <label key={c._id} className="flex cursor-pointer items-center gap-2.5 py-0.5">
                        <input
                          type="checkbox"
                          checked={filters.categories.includes(c._id)}
                          onChange={() => handleCategoryChange(c._id)}
                          className="h-4 w-4 rounded"
                          style={{ accentColor: BRAND }}
                        />
                        <span className="text-[12.5px]" style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}>
                          {c.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {(activeSection === 'all' || activeSection === 'brands') && (
                <div className="mb-6">
                  <h4
                    className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}
                  >
                    Brands
                  </h4>
                  <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                    {brands.map((b, i) => (
                      <label key={b._id || b.name || i} className="flex cursor-pointer items-center gap-2.5 py-0.5">
                        <input
                          type="checkbox"
                          checked={filters.brands.includes(b.name)}
                          onChange={() => handleBrandChange(b.name)}
                          className="h-4 w-4 rounded"
                          style={{ accentColor: BRAND }}
                        />
                        <span className="text-[12.5px]" style={{ color: TEXT_DARK, fontFamily: FONT_BODY }}>
                          {b.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

// ============================================================
// MAIN PAGE
// ============================================================
// export default function ProductsClient() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [viewMode, setViewMode] = useState('grid');
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [activeFilterSection, setActiveFilterSection] = useState('all');
//   const [subcategories, setSubcategories] = useState([]);
//   const [childSubcategories, setChildSubcategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [showChildSubcategory, setShowChildSubcategory] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [forceFetch, setForceFetch] = useState(0);
//   const [brands, setBrands] = useState([]);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
//   const [openDropdown, setOpenDropdown] = useState(null); // 'category' | 'price' | 'brand' | null
//   const dropdownRef = useRef(null);

//   const scrollPositionRef = useRef(0);
//   const searchTimerRef = useRef(null);
//   const lastProcessedAgeRef = useRef('');

//   const [filters, setFilters] = useState({
//     search: '',
//     categories: [],
//     subcategories: [],
//     childSubcategories: [],
//     brands: [],
//     ageGroup: '',
//     priceRange: { min: '', max: '' },
//     sortBy: 'newest',
//   });

//   const [searchInput, setSearchInput] = useState('');
//   const [categories, setCategories] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalProducts, setTotalProducts] = useState(0);
//   const [minPriceInput, setMinPriceInput] = useState('');
//   const [maxPriceInput, setMaxPriceInput] = useState('');
//   const [initialCategorySet, setInitialCategorySet] = useState(false);

//   const ITEMS_PER_PAGE = 20;

//   const openCartSidebar = () => setIsCartOpen(true);
//   const closeCartSidebar = () => setIsCartOpen(false);

//   const saveScrollPosition = () => {
//     scrollPositionRef.current = window.scrollY;
//   };
//   const restoreScrollPosition = () => {
//     if (scrollPositionRef.current > 0) {
//       window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' });
//     }
//   };

//   const debouncedSearch = useCallback((val) => {
//     if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
//     searchTimerRef.current = setTimeout(() => {
//       saveScrollPosition();
//       setFilters((prev) => ({ ...prev, search: val }));
//       setCurrentPage(1);
//     }, 500);
//   }, []);

//   const handleSearchChange = (e) => {
//     const val = e.target.value;
//     setSearchInput(val);
//     debouncedSearch(val);
//   };

//   const handleClearSearch = () => {
//     setSearchInput('');
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, search: '' }));
//     setCurrentPage(1);
//   };

//   const openFilterSidebar = (section) => {
//     setActiveFilterSection(section);
//     setIsFilterOpen(true);
//   };

//   // Close dropdowns when clicking outside
//   useEffect(() => {
//     const onDocClick = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener('mousedown', onDocClick);
//     return () => document.removeEventListener('mousedown', onDocClick);
//   }, []);

//   useEffect(() => {
//     fetchCategories();
//     fetchBrands();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/categories/with-products');
//       const data = await res.json();
//       if (data.success) setCategories(data.data);
//     } catch (err) {
//       console.error('Error fetching categories:', err);
//     }
//   };

//   const fetchBrands = async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/products/brands/with-products');
//       const data = await res.json();
//       if (data.success) setBrands(data.data);
//     } catch (err) {
//       console.error('Error fetching brands:', err);
//     }
//   };

//   const fetchSubcategories = async (categoryId) => {
//     try {
//       const res = await fetch(`http://localhost:5000/api/categories/${categoryId}/subcategories`);
//       const data = await res.json();
//       if (data.success && Array.isArray(data.data.subcategories)) {
//         setSubcategories(data.data.subcategories);
//         return data.data.subcategories;
//       }
//       setSubcategories([]);
//       return [];
//     } catch (err) {
//       console.error(err);
//       setSubcategories([]);
//       return [];
//     }
//   };

//   const fetchChildSubcategories = async (categoryId, subcategoryId) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/categories/${categoryId}/subcategories/${subcategoryId}/children`
//       );
//       const data = await res.json();
//       if (data.success && Array.isArray(data.data.children)) {
//         setChildSubcategories(data.data.children);
//         setShowChildSubcategory(data.data.children.length > 0);
//         return data.data.children;
//       }
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//       return [];
//     } catch (err) {
//       console.error(err);
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//       return [];
//     }
//   };

//   const lastProcessedUrlRef = useRef('');

//   useEffect(() => {
//     if (categories.length === 0) return;
//     const categoryParam = searchParams.get('category');
//     const subcategoryParam = searchParams.get('subcategory');
//     const childParam = searchParams.get('childSubcategory');
//     const urlSig = `${categoryParam || ''}|${subcategoryParam || ''}|${childParam || ''}`;
//     const fullSig = `${urlSig}::${subcategories.length}::${childSubcategories.length}`;
//     if (lastProcessedUrlRef.current === fullSig) return;
//     lastProcessedUrlRef.current = fullSig;

//     if (!categoryParam) {
//       setFilters((prev) => {
//         if (prev.categories.length === 0 && prev.subcategories.length === 0 && prev.childSubcategories.length === 0) {
//           return prev;
//         }
//         return { ...prev, categories: [], subcategories: [], childSubcategories: [] };
//       });
//       setActiveCategoryFilter('all');
//       setCurrentPage(1);
//       setForceFetch((prev) => prev + 1);
//       return;
//     }

//     const matchedCategory = categories.find((cat) => cat._id === categoryParam || cat.slug === categoryParam);
//     if (!matchedCategory) return;

//     const newCategoryId = matchedCategory._id;
//     let newSubcategoryId = null;
//     let newChildId = null;

//     if (subcategoryParam) {
//       let matchedSub = subcategories.find((s) => s._id === subcategoryParam || s.slug === subcategoryParam);
//       if (!matchedSub && matchedCategory.subcategories) {
//         matchedSub = matchedCategory.subcategories.find((s) => s._id === subcategoryParam || s.slug === subcategoryParam);
//       }
//       if (matchedSub) {
//         newSubcategoryId = matchedSub._id;
//         if (childParam) {
//           let matchedChild = matchedSub.children?.find((c) => c._id === childParam || c.slug === childParam);
//           if (!matchedChild) {
//             matchedChild = childSubcategories.find((c) => c._id === childParam || c.slug === childParam);
//           }
//           if (matchedChild) {
//             newChildId = matchedChild._id;
//           } else if (newSubcategoryId) {
//             fetchChildSubcategories(newCategoryId, newSubcategoryId);
//             lastProcessedUrlRef.current = '';
//             return;
//           }
//         }
//       }
//     }

//     setFilters((prev) => {
//       const sameCat = prev.categories[0] === newCategoryId;
//       const sameSub = (prev.subcategories[0] || null) === (newSubcategoryId || null);
//       const sameChild = (prev.childSubcategories[0] || null) === (newChildId || null);
//       if (sameCat && sameSub && sameChild) return prev;
//       return {
//         ...prev,
//         categories: [newCategoryId],
//         subcategories: newSubcategoryId ? [newSubcategoryId] : [],
//         childSubcategories: newChildId ? [newChildId] : [],
//       };
//     });

//     setActiveCategoryFilter(newCategoryId);
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//     // eslint-disable-next-line
//   }, [searchParams, categories, subcategories, childSubcategories]);

//   useEffect(() => {
//     const ageParam = searchParams.get('ageGroup') || '';
//     if (lastProcessedAgeRef.current === ageParam) return;
//     lastProcessedAgeRef.current = ageParam;
//     setFilters((prev) => (prev.ageGroup === ageParam ? prev : { ...prev, ageGroup: ageParam }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   }, [searchParams]);

//   useEffect(() => {
//     if (filters.categories.length === 1) {
//       const categoryId = filters.categories[0];
//       setSelectedCategory(categoryId);
//       fetchSubcategories(categoryId);
//     } else {
//       setSubcategories([]);
//       setSelectedCategory(null);
//       setChildSubcategories([]);
//       setShowChildSubcategory(false);
//     }
//     // eslint-disable-next-line
//   }, [filters.categories]);

//   useEffect(() => {
//     const categoryId = filters.categories[0] || null;
//     if (filters.subcategories.length === 1 && categoryId) {
//       fetchChildSubcategories(categoryId, filters.subcategories[0]);
//     }
//     // eslint-disable-next-line
//   }, [filters.subcategories, filters.categories]);

//   useEffect(() => {
//     if (categories.length > 0 && !initialCategorySet) {
//       const categoryParam = searchParams.get('category');
//       if (categoryParam) {
//         const matched = categories.find((cat) => cat._id === categoryParam || cat.slug === categoryParam);
//         if (matched) {
//           setFilters((prev) => ({ ...prev, categories: [matched._id] }));
//           setActiveCategoryFilter(matched._id);
//         }
//       }
//       setInitialCategorySet(true);
//     }
//   }, [categories, searchParams]);

//   useEffect(() => {
//     if (initialCategorySet) fetchProducts();
//     // eslint-disable-next-line
//   }, [
//     filters.categories,
//     filters.subcategories,
//     filters.childSubcategories,
//     filters.brands,
//     filters.ageGroup,
//     filters.priceRange,
//     filters.search,
//     filters.sortBy,
//     currentPage,
//     initialCategorySet,
//     forceFetch,
//   ]);

//   useEffect(() => {
//     if (!loading) restoreScrollPosition();
//   }, [loading]);

//   const checkAllProductsCartStatus = async (productIds) => {
//     if (!productIds || productIds.length === 0) return;
//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }
//     const headers = {};
//     if (token) headers['Authorization'] = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;
//     try {
//       const res = await fetch('http://localhost:5000/api/cart/check-status', {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await res.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (err) {
//       console.error('Error checking cart status:', err);
//     }
//   };

//   useEffect(() => {
//     if (products.length > 0) {
//       checkAllProductsCartStatus(products.map((p) => p._id));
//     }
//   }, [products]);

//   useEffect(() => {
//     const refresh = async () => {
//       if (products.length === 0) return;
//       const ids = products.map((p) => p._id);
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;
//       try {
//         const res = await fetch('http://localhost:5000/api/cart/check-status', {
//           method: 'POST',
//           headers: { ...headers, 'Content-Type': 'application/json' },
//           body: JSON.stringify({ productIds: ids }),
//         });
//         const data = await res.json();
//         if (data.success) setProductsInCart(data.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     const handler = () => refresh();
//     window.addEventListener('cart-update', handler);
//     return () => window.removeEventListener('cart-update', handler);
//   }, [products]);

//   useEffect(() => {
//     const handleCategoryFilterChange = (event) => {
//       const categoryId = event.detail?.categoryId;
//       const url = new URL(window.location.href);
//       url.searchParams.delete('subcategory');
//       url.searchParams.delete('childSubcategory');
//       if (categoryId) {
//         saveScrollPosition();
//         setFilters((prev) => ({ ...prev, categories: [categoryId], subcategories: [], childSubcategories: [] }));
//         setActiveCategoryFilter(categoryId);
//         setCurrentPage(1);
//         setForceFetch((prev) => prev + 1);
//         url.searchParams.set('category', categoryId);
//       } else if (event.detail?.categoryId === null) {
//         saveScrollPosition();
//         setFilters((prev) => ({ ...prev, categories: [], subcategories: [], childSubcategories: [] }));
//         setActiveCategoryFilter('all');
//         setCurrentPage(1);
//         setForceFetch((prev) => prev + 1);
//         url.searchParams.delete('category');
//       }
//       window.history.pushState({}, '', url);
//     };
//     window.addEventListener('categoryFilterChanged', handleCategoryFilterChange);
//     return () => window.removeEventListener('categoryFilterChanged', handleCategoryFilterChange);
//   }, []);

//   const fetchProducts = async () => {
//     setLoading(true);
//     try {
//       const q = new URLSearchParams();
//       q.append('page', currentPage);
//       q.append('limit', ITEMS_PER_PAGE);
//       if (filters.search) q.append('search', filters.search);
//       if (filters.categories.length > 0) filters.categories.forEach((c) => q.append('category', c));
//       if (filters.subcategories.length > 0) filters.subcategories.forEach((s) => q.append('subcategory', s));
//       if (filters.childSubcategories.length > 0) filters.childSubcategories.forEach((c) => q.append('childSubcategory', c));
//       if (filters.brands.length > 0) filters.brands.forEach((b) => q.append('brand', b));
//       if (filters.ageGroup) q.append('ageGroup', filters.ageGroup);
//       if (filters.priceRange.min) q.append('minPrice', filters.priceRange.min);
//       if (filters.priceRange.max) q.append('maxPrice', filters.priceRange.max);

//       let sort = 'newest';
//       switch (filters.sortBy) {
//         case 'price_low':
//           sort = 'price_asc';
//           break;
//         case 'price_high':
//           sort = 'price_desc';
//           break;
//         case 'name_asc':
//           sort = 'name_asc';
//           break;
//         default:
//           sort = 'newest';
//       }
//       q.append('sort', sort);

//       const res = await fetch(`http://localhost:5000/api/products?${q.toString()}`);
//       const data = await res.json();
//       if (data.success) {
//         setProducts(data.data || []);
//         setTotalPages(data.pagination?.pages || 1);
//         setTotalProducts(data.pagination?.total || 0);
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCategoryChange = (categoryId) => {
//     saveScrollPosition();
//     setFilters((prev) => {
//       const next = prev.categories.includes(categoryId)
//         ? prev.categories.filter((id) => id !== categoryId)
//         : [...prev.categories, categoryId];
//       return { ...prev, categories: next, subcategories: [], childSubcategories: [] };
//     });
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);
//     const isSelected = !filters.categories.includes(categoryId);
//     const newCategory = isSelected ? categoryId : null;
//     setActiveCategoryFilter(newCategory || 'all');
//     const params = new URLSearchParams(window.location.search);
//     if (newCategory) params.set('category', newCategory);
//     else params.delete('category');
//     params.delete('subcategory');
//     params.delete('childSubcategory');
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: newCategory } }));
//   };

//   const handleRemoveCategory = (categoryId) => {
//     saveScrollPosition();
//     setFilters((prev) => ({
//       ...prev,
//       categories: prev.categories.filter((id) => id !== categoryId),
//       subcategories: [],
//       childSubcategories: [],
//     }));
//     setSubcategories([]);
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setActiveCategoryFilter('all');
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     params.delete('category');
//     params.delete('subcategory');
//     params.delete('childSubcategory');
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } }));
//   };

//   const handleSubcategoryChange = (subId) => {
//     saveScrollPosition();
//     const isCurrentlySelected = filters.subcategories.includes(subId);
//     const nextSubs = isCurrentlySelected
//       ? filters.subcategories.filter((id) => id !== subId)
//       : [...filters.subcategories, subId];
//     setFilters((prev) => ({ ...prev, subcategories: nextSubs, childSubcategories: [] }));
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     params.delete('childSubcategory');
//     if (nextSubs.length === 0) params.delete('subcategory');
//     else params.set('subcategory', subId);
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveSubcategory = (subId) => {
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, subcategories: prev.subcategories.filter((id) => id !== subId), childSubcategories: [] }));
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     params.delete('subcategory');
//     params.delete('childSubcategory');
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleChildSubcategoryChange = (cid) => {
//     saveScrollPosition();
//     const isCurrentlySelected = filters.childSubcategories.includes(cid);
//     const nextChildren = isCurrentlySelected
//       ? filters.childSubcategories.filter((id) => id !== cid)
//       : [...filters.childSubcategories, cid];
//     setFilters((prev) => ({ ...prev, childSubcategories: nextChildren }));
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     if (filters.subcategories[0] && !params.get('subcategory')) {
//       params.set('subcategory', filters.subcategories[0]);
//     }
//     if (nextChildren.length === 0) params.delete('childSubcategory');
//     else params.set('childSubcategory', cid);
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveChildSubcategory = (cid) => {
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, childSubcategories: prev.childSubcategories.filter((id) => id !== cid) }));
//     setCurrentPage(1);
//     const params = new URLSearchParams(window.location.search);
//     params.delete('childSubcategory');
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleBrandChange = (brand) => {
//     saveScrollPosition();
//     setFilters((prev) => {
//       const next = prev.brands.includes(brand) ? prev.brands.filter((b) => b !== brand) : [...prev.brands, brand];
//       return { ...prev, brands: next };
//     });
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleRemoveBrand = (brand) => {
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, brands: prev.brands.filter((b) => b !== brand) }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const applyPriceRange = () => {
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, priceRange: { min: minPriceInput || '', max: maxPriceInput || '' } }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//     setOpenDropdown(null);
//   };

//   const clearPriceRange = () => {
//     saveScrollPosition();
//     setMinPriceInput('');
//     setMaxPriceInput('');
//     setFilters((prev) => ({ ...prev, priceRange: { min: '', max: '' } }));
//     setCurrentPage(1);
//     setForceFetch((prev) => prev + 1);
//   };

//   const clearFilters = () => {
//     saveScrollPosition();
//     setSearchInput('');
//     setFilters({
//       search: '',
//       categories: [],
//       subcategories: [],
//       childSubcategories: [],
//       brands: [],
//       ageGroup: '',
//       priceRange: { min: '', max: '' },
//       sortBy: 'newest',
//     });
//     setSubcategories([]);
//     setChildSubcategories([]);
//     setShowChildSubcategory(false);
//     setActiveCategoryFilter('all');
//     setMinPriceInput('');
//     setMaxPriceInput('');
//     setCurrentPage(1);
//     lastProcessedAgeRef.current = '';
//     window.history.pushState({}, '', window.location.pathname);
//     window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } }));
//     setForceFetch((prev) => prev + 1);
//   };

//   const handleAgeTabChange = (age) => {
//     saveScrollPosition();
//     setFilters((prev) => ({ ...prev, ageGroup: age }));
//     setCurrentPage(1);
//     lastProcessedAgeRef.current = age;
//     const params = new URLSearchParams(window.location.search);
//     if (age) params.set('ageGroup', age);
//     else params.delete('ageGroup');
//     window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
//   };

//   const handlePageChange = (newPage) => {
//     saveScrollPosition();
//     setCurrentPage(newPage);
//   };

//   const getActiveFilterCount = () => {
//     let count = 0;
//     if (filters.search) count++;
//     if (filters.categories.length > 0) count += filters.categories.length;
//     if (filters.subcategories.length > 0) count += filters.subcategories.length;
//     if (filters.childSubcategories.length > 0) count += filters.childSubcategories.length;
//     if (filters.brands.length > 0) count += filters.brands.length;
//     if (filters.ageGroup) count++;
//     if (filters.priceRange.min || filters.priceRange.max) count++;
//     return count;
//   };

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   useEffect(() => {
//     return () => {
//       if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
//     };
//   }, []);

//   const activeFilterItems = (() => {
//     const items = [];
//     if (filters.search) {
//       items.push({
//         key: `search-${filters.search}`,
//         label: `Search: "${filters.search}"`,
//         onRemove: handleClearSearch,
//       });
//     }
//     filters.categories.forEach((catId) => {
//       const c = categories.find((x) => x._id === catId);
//       if (c) items.push({ key: `cat-${catId}`, label: c.name, onRemove: () => handleRemoveCategory(catId) });
//     });
//     filters.subcategories.forEach((subId) => {
//       const s = subcategories.find((x) => x._id === subId);
//       if (s) items.push({ key: `sub-${subId}`, label: s.name, onRemove: () => handleRemoveSubcategory(subId) });
//     });
//     filters.childSubcategories.forEach((cid) => {
//       const c = childSubcategories.find((x) => x._id === cid);
//       if (c) items.push({ key: `child-${cid}`, label: c.name, onRemove: () => handleRemoveChildSubcategory(cid) });
//     });
//     filters.brands.forEach((brand, i) => {
//       items.push({ key: `brand-${brand || i}`, label: brand, onRemove: () => handleRemoveBrand(brand) });
//     });
//     if (filters.ageGroup) {
//       items.push({
//         key: `age-${filters.ageGroup}`,
//         label: `Age: ${filters.ageGroup} years`,
//         onRemove: () => handleAgeTabChange(''),
//       });
//     }
//     if (filters.priceRange.min || filters.priceRange.max) {
//       items.push({
//         key: 'price',
//         label: `Tk ${filters.priceRange.min || '0'} - ${filters.priceRange.max || '∞'}`,
//         onRemove: clearPriceRange,
//       });
//     }
//     return items;
//   })();

//   const AGE_TABS = [
//     { value: '', label: 'All' },
//     { value: '0-2', label: '0-2 Years' },
//     { value: '3-5', label: '3-5 Years' },
//     { value: '6-10', label: '6-10 Years' },
//     { value: '11-14', label: '11-14 Years' },
//     { value: '14+', label: '14+ Years' },
//   ];

//   const toggleDropdown = (name) => {
//     setOpenDropdown((prev) => (prev === name ? null : name));
//   };

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <>
//       <LoadingBar isVisible={loading} />
//       <Navbar />

//       <main className="relative min-h-screen" style={{ backgroundColor: BG_CREAM, fontFamily: FONT_BODY }}>
//         <div className="mx-auto max-w-[1500px] px-4 pt-6 sm:px-6 lg:px-8 -mt-16">

//           {/* BREADCRUMB */}
//           <div className="mb-3 flex items-center gap-2 text-[11px] sm:text-xs" style={{ color: TEXT_MUTED }}>
//             <Link href="/" className="hover:underline">Home</Link>
//             <span>/</span>
//             <span style={{ color: TEXT_DARK }}>All Toys</span>
//             {filters.categories.length > 0 && (
//               <>
//                 <span>/</span>
//                 <span style={{ color: TEXT_DARK }}>
//                   {categories.find((c) => c._id === filters.categories[0])?.name || 'Category'}
//                 </span>
//               </>
//             )}
//           </div>

//           {/* HEADER + SEARCH (search on top, under All Toys) */}
//           <div className="mb-5">
//             <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
//               All Toys
//             </h1>
//             <p className="mt-1 max-w-3xl text-sm leading-relaxed" style={{ color: TEXT_BODY }}>
//               Explore our full collection of toys for every age. Filter by category, age group, price, or brand to find the perfect pick.
//             </p>

//             {/* Search bar right under header */}
//             <div className="mt-3 flex w-full max-w-2xl items-center gap-2">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: TEXT_MUTED }} />
//                 <input
//                   type="text"
//                   placeholder="Search toys..."
//                   value={searchInput}
//                   onChange={handleSearchChange}
//                   className="w-full rounded-full border bg-white py-2.5 pl-10 pr-10 text-[13px] focus:outline-none focus:ring-2"
//                   style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
//                 />
//                 {searchInput && (
//                   <button
//                     onClick={handleClearSearch}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5"
//                     style={{ color: TEXT_MUTED }}
//                     aria-label="Clear search"
//                   >
//                     <X className="h-3.5 w-3.5" />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* MAIN LAYOUT */}
//           <div className="grid grid-cols-1 gap-6 pb-16 lg:grid-cols-[260px_1fr]">

//           <aside className="hidden lg:block">
//   <div
//     className="sticky top-18 max-h-[calc(100vh-7rem)] overflow-y-auto border bg-white p-4 custom-scroll"
//     style={{ borderColor: BORDER_SOFT }}
//   >
//     {/* CATEGORY */}
//     <div className="mb-5">
//       <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
//         Category
//       </h3>
//       <div className="space-y-1.5">
//         {categories.length === 0 ? (
//           <p className="text-[12px]" style={{ color: TEXT_MUTED }}>Loading...</p>
//         ) : (
//           categories.map((c) => (
//             <label key={c._id} className="flex cursor-pointer items-center gap-2 py-0.5">
//               <input
//                 type="checkbox"
//                 checked={filters.categories.includes(c._id)}
//                 onChange={() => handleCategoryChange(c._id)}
//                 className="h-4 w-4"
//                 style={{ accentColor: BRAND }}
//               />
//               <span className="text-[12.5px]" style={{ color: TEXT_DARK }}>{c.name}</span>
//             </label>
//           ))
//         )}
//       </div>
//       {selectedCategory && subcategories.length > 0 && (
//         <div className="mt-3 border-t pt-3" style={{ borderColor: BORDER_SOFT }}>
//           <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_MUTED, fontFamily: FONT_HEADING }}>
//             Subcategories
//           </h4>
//           <div className="space-y-1.5">
//             {subcategories.map((s) => (
//               <label key={s._id} className="flex cursor-pointer items-center gap-2 py-0.5">
//                 <input
//                   type="checkbox"
//                   checked={filters.subcategories.includes(s._id)}
//                   onChange={() => handleSubcategoryChange(s._id)}
//                   className="h-4 w-4"
//                   style={{ accentColor: BRAND }}
//                 />
//                 <span className="text-[12px]" style={{ color: TEXT_DARK }}>{s.name}</span>
//               </label>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>

//     {/* PRICE RANGE */}
//     <div className="mb-5 border-t pt-4" style={{ borderColor: BORDER_SOFT }}>
//       <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
//         Price Range
//       </h3>
//       <div className="flex items-center gap-1.5">
//         <input
//           type="text"
//           inputMode="decimal"
//           value={minPriceInput}
//           onChange={(e) => {
//             const v = e.target.value;
//             if (v === '' || /^\d*\.?\d*$/.test(v)) setMinPriceInput(v);
//           }}
//           placeholder="Min"
//           className="w-full border bg-white px-2 py-1.5 text-[12px] focus:outline-none"
//           style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
//         />
//         <span style={{ color: TEXT_MUTED }}>—</span>
//         <input
//           type="text"
//           inputMode="decimal"
//           value={maxPriceInput}
//           onChange={(e) => {
//             const v = e.target.value;
//             if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
//           }}
//           placeholder="Max"
//           className="w-full border bg-white px-2 py-1.5 text-[12px] focus:outline-none"
//           style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
//         />
//       </div>
//       <button
//         onClick={applyPriceRange}
//         disabled={!minPriceInput && !maxPriceInput}
//         className="mt-2 w-full py-1.5 text-[12px] font-semibold text-white disabled:opacity-50"
//         style={{ backgroundColor: BRAND }}
//       >
//         Apply
//       </button>
//       {(filters.priceRange.min || filters.priceRange.max) && (
//         <div className="mt-2 flex items-center justify-between border p-1.5" style={{ backgroundColor: BRAND_SOFT, borderColor: BORDER_SOFT }}>
//           <span className="text-[11px] font-medium" style={{ color: TEXT_DARK }}>
//             Tk {filters.priceRange.min || '0'} — Tk {filters.priceRange.max || '∞'}
//           </span>
//           <button onClick={clearPriceRange} style={{ color: BRAND }} aria-label="Clear price">
//             <X size={12} />
//           </button>
//         </div>
//       )}
//     </div>

//     {/* BRAND */}
//     <div className="mb-4 border-t pt-4" style={{ borderColor: BORDER_SOFT }}>
//       <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
//         Brand
//       </h3>
//       <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
//         {brands.length === 0 ? (
//           <p className="text-[12px]" style={{ color: TEXT_MUTED }}>No brands</p>
//         ) : (
//           brands.map((b, i) => (
//             <label key={b._id || b.name || i} className="flex cursor-pointer items-center gap-2 py-0.5">
//               <input
//                 type="checkbox"
//                 checked={filters.brands.includes(b.name)}
//                 onChange={() => handleBrandChange(b.name)}
//                 className="h-4 w-4"
//                 style={{ accentColor: BRAND }}
//               />
//               <span className="text-[12.5px]" style={{ color: TEXT_DARK }}>{b.name}</span>
//             </label>
//           ))
//         )}
//       </div>
//     </div>

//     {getActiveFilterCount() > 0 && (
//       <button
//         onClick={clearFilters}
//         className="w-full border py-1.5 text-[11px] font-semibold"
//         style={{ borderColor: BRAND, color: BRAND }}
//       >
//         Clear all filters
//       </button>
//     )}
//   </div>
// </aside>

//             {/* RIGHT COLUMN */}
//             <div className="min-w-0">
//               {/* STICKY AGE TABS + SORT (attached directly under navbar, no gap) */}
//              <div
//   className="sticky top-[51px] z-30 mb-4 bg-white/95 p-3 backdrop-blur-md shadow-sm"
//   style={{ borderBottom: `1px solid ${BORDER_SOFT}` }}
// >
//   <div className="flex flex-wrap items-center justify-between gap-3">
//     {/* LEFT: AGE TABS */}
//     <div className="flex flex-wrap items-center gap-1.5">
//       {AGE_TABS.map((tab) => {
//         const active = (filters.ageGroup || '') === tab.value;
//         return (
//           <button
//             key={tab.value || 'all'}
//             type="button"
//             onClick={() => handleAgeTabChange(tab.value)}
//             className="border px-3 py-1 text-[12px] font-semibold transition"
//             style={
//               active
//                 ? { backgroundColor: BRAND, color: '#fff', borderColor: BRAND }
//                 : { borderColor: BORDER_SOFT, color: TEXT_DARK, backgroundColor: '#fff' }
//             }
//           >
//             {tab.label}
//           </button>
//         );
//       })}
//     </div>

//     {/* RIGHT: SORT + GRID/LIST TOGGLE */}
//     <div className="flex items-center gap-2">
//       {/* SORT */}
//       <select
//         value={filters.sortBy}
//         onChange={(e) => {
//           const val = e.target.value;
//           saveScrollPosition();
//           setFilters((prev) => ({ ...prev, sortBy: val }));
//           setCurrentPage(1);
//         }}
//         className="border bg-white px-2 py-1.5 text-[11px] focus:outline-none"
//         style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
//       >
//         <option value="newest">Newest</option>
//         <option value="price_low">Price: Low → High</option>
//         <option value="price_high">Price: High → Low</option>
//         <option value="name_asc">Name: A → Z</option>
//       </select>

//       {/* GRID / LIST TOGGLE — placed after sort dropdown */}
//       <div className="flex items-center gap-1">
//         <button
//           type="button"
//           onClick={() => setViewMode('grid')}
//           className="flex h-8 w-8 items-center justify-center transition"
//           style={
//             viewMode === 'grid'
//               ? { backgroundColor: BRAND, color: '#fff' }
//               : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_MUTED, backgroundColor: '#fff' }
//           }
//           aria-label="Grid view"
//         >
//           <Grid size={14} />
//         </button>
//         <button
//           type="button"
//           onClick={() => setViewMode('list')}
//           className="flex h-8 w-8 items-center justify-center transition"
//           style={
//             viewMode === 'list'
//               ? { backgroundColor: BRAND, color: '#fff' }
//               : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_MUTED, backgroundColor: '#fff' }
//           }
//           aria-label="List view"
//         >
//           <List size={14} />
//         </button>
//       </div>
//     </div>
//   </div>
// </div>

//               {/* ACTIVE FILTERS */}
//               {activeFilterItems.length > 0 && (
//                 <div className="mb-4 flex flex-wrap items-center gap-2">
//                   <span className="text-[11px] font-semibold" style={{ color: TEXT_MUTED }}>Active:</span>
//                   {activeFilterItems.map((item) => (
//                     <button
//                       key={item.key}
//                       type="button"
//                       onClick={item.onRemove}
//                       className="group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all hover:opacity-80"
//                       style={{ borderColor: BRAND, color: BRAND, backgroundColor: '#fff' }}
//                     >
//                       <span className="font-medium">{item.label}</span>
//                       <X size={11} strokeWidth={2.5} className="transition-transform group-hover:scale-125" />
//                     </button>
//                   ))}
//                   <button onClick={clearFilters} className="text-[11px] underline" style={{ color: TEXT_MUTED }}>
//                     Clear all
//                   </button>
//                 </div>
//               )}

//               {/* PRODUCTS */}
//               <div>
//                 {loading ? (
//                   <div
//                     className={
//                       viewMode === 'grid'
//                         ? 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5'
//                         : 'grid grid-cols-1 gap-5'
//                     }
//                   >
//                     {[...Array(10)].map((_, i) => (
//                       <div key={i} className="animate-pulse">
//                         <div className="aspect-square w-full rounded-2xl" style={{ backgroundColor: '#f0e9dc' }} />
//                         <div className="pt-2.5">
//                           <div className="mb-2 h-3 w-3/4 rounded bg-gray-100" />
//                           <div className="h-3 w-1/2 rounded bg-gray-100" />
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : products.length === 0 ? (
//                   <div className="rounded-2xl border bg-white py-16 text-center" style={{ borderColor: BORDER_SOFT }}>
//                     <Package className="mx-auto mb-3 h-12 w-12" style={{ color: TEXT_MUTED }} />
//                     <p className="mb-3 text-sm" style={{ color: TEXT_BODY }}>No products found</p>
//                     <button
//                       onClick={clearFilters}
//                       className="rounded-full px-4 py-1.5 text-xs font-semibold text-white"
//                       style={{ backgroundColor: BRAND }}
//                     >
//                       Clear Filters
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     {viewMode === 'grid' ? (
//                       <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5">
//                         {products.map((p) => (
//                           <ProductGridCard
//                             key={p._id}
//                             product={p}
//                             router={router}
//                             isInCart={productsInCart[p._id] || false}
//                             onViewInCart={openCartSidebar}
//                             onCartStatusChange={onCartStatusChange}
//                           />
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="space-y-3">
//                         {products.map((p) => (
//                           <ProductListCard
//                             key={p._id}
//                             product={p}
//                             router={router}
//                             isInCart={productsInCart[p._id] || false}
//                             onViewInCart={openCartSidebar}
//                             onCartStatusChange={onCartStatusChange}
//                           />
//                         ))}
//                       </div>
//                     )}

//                     {totalPages > 1 && (
//                       <div className="mt-12 flex items-center justify-center border-t pt-6" style={{ borderColor: BORDER_SOFT }}>
//                         <div className="flex items-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
//                             disabled={currentPage === 1}
//                             className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-30"
//                             style={{ borderColor: BORDER_SOFT, color: TEXT_MUTED, backgroundColor: '#fff' }}
//                           >
//                             <ChevronLeft size={12} />
//                           </button>
//                           {[...Array(totalPages)].map((_, i) => {
//                             const p = i + 1;
//                             if (p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1)) {
//                               return (
//                                 <button
//                                   key={i}
//                                   type="button"
//                                   onClick={() => handlePageChange(p)}
//                                   className={`h-8 w-8 rounded-lg text-[10px] font-bold transition ${currentPage === p ? 'text-white' : ''}`}
//                                   style={
//                                     currentPage === p
//                                       ? { backgroundColor: BRAND }
//                                       : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_DARK, backgroundColor: '#fff' }
//                                   }
//                                 >
//                                   {p}
//                                 </button>
//                               );
//                             } else if (p === currentPage - 2 || p === currentPage + 2) {
//                               return (
//                                 <span key={i} className="text-xs" style={{ color: TEXT_MUTED }}>...</span>
//                               );
//                             }
//                             return null;
//                           })}
//                           <button
//                             type="button"
//                             onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
//                             disabled={currentPage === totalPages}
//                             className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-30"
//                             style={{ borderColor: BORDER_SOFT, color: TEXT_MUTED, backgroundColor: '#fff' }}
//                           >
//                             <ChevronRight size={12} />
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       <FilterSidebar
//         isOpen={isFilterOpen}
//         onClose={() => setIsFilterOpen(false)}
//         activeSection={activeFilterSection}
//         categories={categories}
//         subcategories={subcategories}
//         childSubcategories={childSubcategories}
//         brands={brands}
//         filters={filters}
//         handleCategoryChange={handleCategoryChange}
//         handleSubcategoryChange={handleSubcategoryChange}
//         handleChildSubcategoryChange={handleChildSubcategoryChange}
//         handleBrandChange={handleBrandChange}
//         minPriceInput={minPriceInput}
//         maxPriceInput={maxPriceInput}
//         setMinPriceInput={setMinPriceInput}
//         setMaxPriceInput={setMaxPriceInput}
//         applyPriceRange={applyPriceRange}
//         clearPriceRange={clearPriceRange}
//         getActiveFilterCount={getActiveFilterCount}
//         clearFilters={clearFilters}
//         selectedCategory={selectedCategory}
//         showChildSubcategory={showChildSubcategory}
//       />

//       <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />

//       <Footer />

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Quicksand:wght@400;500;600;700&family=Comic+Neue:wght@400;700&display=swap');
//       `}</style>

//       <style jsx>{`
//         @keyframes loading-bar {
//           0% { transform: translateX(-100%); }
//           50% { transform: translateX(0); }
//           100% { transform: translateX(100%); }
//         }
//         .animate-loading-bar {
//           animation: loading-bar 1.5s ease-in-out infinite;
//         }
//         .custom-scroll::-webkit-scrollbar {
//           width: 4px;
//         }
//         .custom-scroll::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb {
//           background: #d8d2c8;
//           border-radius: 4px;
//         }
//       `}</style>
//     </>
//   );
// }





export default function ProductsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilterSection, setActiveFilterSection] = useState('all');
  const [subcategories, setSubcategories] = useState([]);
  const [childSubcategories, setChildSubcategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showChildSubcategory, setShowChildSubcategory] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const [forceFetch, setForceFetch] = useState(0);
  const [brands, setBrands] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const scrollPositionRef = useRef(0);
  const searchTimerRef = useRef(null);
  const lastProcessedAgeRef = useRef('');

  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    subcategories: [],
    childSubcategories: [],
    brands: [],
    ageGroup: '',
    priceRange: { min: '', max: '' },
    sortBy: 'newest',
  });

  const [searchInput, setSearchInput] = useState('');
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [minPriceInput, setMinPriceInput] = useState('');
  const [maxPriceInput, setMaxPriceInput] = useState('');
  const [initialCategorySet, setInitialCategorySet] = useState(false);

  const ITEMS_PER_PAGE = 20;

  const openCartSidebar = () => setIsCartOpen(true);
  const closeCartSidebar = () => setIsCartOpen(false);

  const saveScrollPosition = () => {
    scrollPositionRef.current = window.scrollY;
  };
  const restoreScrollPosition = () => {
    if (scrollPositionRef.current > 0) {
      window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' });
    }
  };

  const debouncedSearch = useCallback((val) => {
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      saveScrollPosition();
      setFilters((prev) => ({ ...prev, search: val }));
      setCurrentPage(1);
    }, 500);
  }, []);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    debouncedSearch(val);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, search: '' }));
    setCurrentPage(1);
  };

  const openFilterSidebar = (section) => {
    setActiveFilterSection(section);
    setIsFilterOpen(true);
  };

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/categories/with-products');
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchBrands = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products/brands/with-products');
      const data = await res.json();
      if (data.success) setBrands(data.data);
    } catch (err) {
      console.error('Error fetching brands:', err);
    }
  };

  const fetchSubcategories = async (categoryId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/categories/${categoryId}/subcategories`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data.subcategories)) {
        setSubcategories(data.data.subcategories);
        return data.data.subcategories;
      }
      setSubcategories([]);
      return [];
    } catch (err) {
      console.error(err);
      setSubcategories([]);
      return [];
    }
  };

  const fetchChildSubcategories = async (categoryId, subcategoryId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/categories/${categoryId}/subcategories/${subcategoryId}/children`
      );
      const data = await res.json();
      if (data.success && Array.isArray(data.data.children)) {
        setChildSubcategories(data.data.children);
        setShowChildSubcategory(data.data.children.length > 0);
        return data.data.children;
      }
      setChildSubcategories([]);
      setShowChildSubcategory(false);
      return [];
    } catch (err) {
      console.error(err);
      setChildSubcategories([]);
      setShowChildSubcategory(false);
      return [];
    }
  };

  const lastProcessedUrlRef = useRef('');

  useEffect(() => {
    if (categories.length === 0) return;
    const categoryParam = searchParams.get('category');
    const subcategoryParam = searchParams.get('subcategory');
    const childParam = searchParams.get('childSubcategory');
    const urlSig = `${categoryParam || ''}|${subcategoryParam || ''}|${childParam || ''}`;
    const fullSig = `${urlSig}::${subcategories.length}::${childSubcategories.length}`;
    if (lastProcessedUrlRef.current === fullSig) return;
    lastProcessedUrlRef.current = fullSig;

    if (!categoryParam) {
      setFilters((prev) => {
        if (prev.categories.length === 0 && prev.subcategories.length === 0 && prev.childSubcategories.length === 0) {
          return prev;
        }
        return { ...prev, categories: [], subcategories: [], childSubcategories: [] };
      });
      setActiveCategoryFilter('all');
      setCurrentPage(1);
      setForceFetch((prev) => prev + 1);
      return;
    }

    const matchedCategory = categories.find((cat) => cat._id === categoryParam || cat.slug === categoryParam);
    if (!matchedCategory) return;

    const newCategoryId = matchedCategory._id;
    let newSubcategoryId = null;
    let newChildId = null;

    if (subcategoryParam) {
      let matchedSub = subcategories.find((s) => s._id === subcategoryParam || s.slug === subcategoryParam);
      if (!matchedSub && matchedCategory.subcategories) {
        matchedSub = matchedCategory.subcategories.find((s) => s._id === subcategoryParam || s.slug === subcategoryParam);
      }
      if (matchedSub) {
        newSubcategoryId = matchedSub._id;
        if (childParam) {
          let matchedChild = matchedSub.children?.find((c) => c._id === childParam || c.slug === childParam);
          if (!matchedChild) {
            matchedChild = childSubcategories.find((c) => c._id === childParam || c.slug === childParam);
          }
          if (matchedChild) {
            newChildId = matchedChild._id;
          } else if (newSubcategoryId) {
            fetchChildSubcategories(newCategoryId, newSubcategoryId);
            lastProcessedUrlRef.current = '';
            return;
          }
        }
      }
    }

    setFilters((prev) => {
      const sameCat = prev.categories[0] === newCategoryId;
      const sameSub = (prev.subcategories[0] || null) === (newSubcategoryId || null);
      const sameChild = (prev.childSubcategories[0] || null) === (newChildId || null);
      if (sameCat && sameSub && sameChild) return prev;
      return {
        ...prev,
        categories: [newCategoryId],
        subcategories: newSubcategoryId ? [newSubcategoryId] : [],
        childSubcategories: newChildId ? [newChildId] : [],
      };
    });

    setActiveCategoryFilter(newCategoryId);
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
    // eslint-disable-next-line
  }, [searchParams, categories, subcategories, childSubcategories]);

  useEffect(() => {
    const ageParam = searchParams.get('ageGroup') || '';
    if (lastProcessedAgeRef.current === ageParam) return;
    lastProcessedAgeRef.current = ageParam;
    setFilters((prev) => (prev.ageGroup === ageParam ? prev : { ...prev, ageGroup: ageParam }));
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
  }, [searchParams]);

  useEffect(() => {
    if (filters.categories.length === 1) {
      const categoryId = filters.categories[0];
      setSelectedCategory(categoryId);
      fetchSubcategories(categoryId);
    } else {
      setSubcategories([]);
      setSelectedCategory(null);
      setChildSubcategories([]);
      setShowChildSubcategory(false);
    }
    // eslint-disable-next-line
  }, [filters.categories]);

  useEffect(() => {
    const categoryId = filters.categories[0] || null;
    if (filters.subcategories.length === 1 && categoryId) {
      fetchChildSubcategories(categoryId, filters.subcategories[0]);
    }
    // eslint-disable-next-line
  }, [filters.subcategories, filters.categories]);

  useEffect(() => {
    if (categories.length > 0 && !initialCategorySet) {
      const categoryParam = searchParams.get('category');
      if (categoryParam) {
        const matched = categories.find((cat) => cat._id === categoryParam || cat.slug === categoryParam);
        if (matched) {
          setFilters((prev) => ({ ...prev, categories: [matched._id] }));
          setActiveCategoryFilter(matched._id);
        }
      }
      setInitialCategorySet(true);
    }
  }, [categories, searchParams]);

  useEffect(() => {
    if (initialCategorySet) fetchProducts();
    // eslint-disable-next-line
  }, [
    filters.categories,
    filters.subcategories,
    filters.childSubcategories,
    filters.brands,
    filters.ageGroup,
    filters.priceRange,
    filters.search,
    filters.sortBy,
    currentPage,
    initialCategorySet,
    forceFetch,
  ]);

  useEffect(() => {
    if (!loading) restoreScrollPosition();
  }, [loading]);

  const checkAllProductsCartStatus = async (productIds) => {
    if (!productIds || productIds.length === 0) return;
    const token = localStorage.getItem('token');
    let sessionId = localStorage.getItem('cartSessionId');
    if (!token && !sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      localStorage.setItem('cartSessionId', sessionId);
    }
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    else if (sessionId) headers['x-session-id'] = sessionId;
    try {
      const res = await fetch('http://localhost:5000/api/cart/check-status', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds }),
      });
      const data = await res.json();
      if (data.success) setProductsInCart(data.data);
    } catch (err) {
      console.error('Error checking cart status:', err);
    }
  };

  useEffect(() => {
    if (products.length > 0) {
      checkAllProductsCartStatus(products.map((p) => p._id));
    }
  }, [products]);

  useEffect(() => {
    const refresh = async () => {
      if (products.length === 0) return;
      const ids = products.map((p) => p._id);
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      try {
        const res = await fetch('http://localhost:5000/api/cart/check-status', {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ productIds: ids }),
        });
        const data = await res.json();
        if (data.success) setProductsInCart(data.data);
      } catch (err) {
        console.error(err);
      }
    };
    const handler = () => refresh();
    window.addEventListener('cart-update', handler);
    return () => window.removeEventListener('cart-update', handler);
  }, [products]);

  useEffect(() => {
    const handleCategoryFilterChange = (event) => {
      const categoryId = event.detail?.categoryId;
      const url = new URL(window.location.href);
      url.searchParams.delete('subcategory');
      url.searchParams.delete('childSubcategory');
      if (categoryId) {
        saveScrollPosition();
        setFilters((prev) => ({ ...prev, categories: [categoryId], subcategories: [], childSubcategories: [] }));
        setActiveCategoryFilter(categoryId);
        setCurrentPage(1);
        setForceFetch((prev) => prev + 1);
        url.searchParams.set('category', categoryId);
      } else if (event.detail?.categoryId === null) {
        saveScrollPosition();
        setFilters((prev) => ({ ...prev, categories: [], subcategories: [], childSubcategories: [] }));
        setActiveCategoryFilter('all');
        setCurrentPage(1);
        setForceFetch((prev) => prev + 1);
        url.searchParams.delete('category');
      }
      window.history.pushState({}, '', url);
    };
    window.addEventListener('categoryFilterChanged', handleCategoryFilterChange);
    return () => window.removeEventListener('categoryFilterChanged', handleCategoryFilterChange);
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      q.append('page', currentPage);
      q.append('limit', ITEMS_PER_PAGE);
      if (filters.search) q.append('search', filters.search);
      if (filters.categories.length > 0) filters.categories.forEach((c) => q.append('category', c));
      if (filters.subcategories.length > 0) filters.subcategories.forEach((s) => q.append('subcategory', s));
      if (filters.childSubcategories.length > 0) filters.childSubcategories.forEach((c) => q.append('childSubcategory', c));
      if (filters.brands.length > 0) filters.brands.forEach((b) => q.append('brand', b));
      if (filters.ageGroup) q.append('ageGroup', filters.ageGroup);
      if (filters.priceRange.min) q.append('minPrice', filters.priceRange.min);
      if (filters.priceRange.max) q.append('maxPrice', filters.priceRange.max);

      let sort = 'newest';
      switch (filters.sortBy) {
        case 'price_low':
          sort = 'price_asc';
          break;
        case 'price_high':
          sort = 'price_desc';
          break;
        case 'name_asc':
          sort = 'name_asc';
          break;
        default:
          sort = 'newest';
      }
      q.append('sort', sort);

      const res = await fetch(`http://localhost:5000/api/products?${q.toString()}`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.data || []);
        setTotalPages(data.pagination?.pages || 1);
        setTotalProducts(data.pagination?.total || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (categoryId) => {
    saveScrollPosition();
    setFilters((prev) => {
      const next = prev.categories.includes(categoryId)
        ? prev.categories.filter((id) => id !== categoryId)
        : [...prev.categories, categoryId];
      return { ...prev, categories: next, subcategories: [], childSubcategories: [] };
    });
    setChildSubcategories([]);
    setShowChildSubcategory(false);
    setCurrentPage(1);
    const isSelected = !filters.categories.includes(categoryId);
    const newCategory = isSelected ? categoryId : null;
    setActiveCategoryFilter(newCategory || 'all');
    const params = new URLSearchParams(window.location.search);
    if (newCategory) params.set('category', newCategory);
    else params.delete('category');
    params.delete('subcategory');
    params.delete('childSubcategory');
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: newCategory } }));
  };

  const handleRemoveCategory = (categoryId) => {
    saveScrollPosition();
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.filter((id) => id !== categoryId),
      subcategories: [],
      childSubcategories: [],
    }));
    setSubcategories([]);
    setChildSubcategories([]);
    setShowChildSubcategory(false);
    setActiveCategoryFilter('all');
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    params.delete('category');
    params.delete('subcategory');
    params.delete('childSubcategory');
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } }));
  };

  const handleSubcategoryChange = (subId) => {
    saveScrollPosition();
    const isCurrentlySelected = filters.subcategories.includes(subId);
    const nextSubs = isCurrentlySelected
      ? filters.subcategories.filter((id) => id !== subId)
      : [...filters.subcategories, subId];
    setFilters((prev) => ({ ...prev, subcategories: nextSubs, childSubcategories: [] }));
    setChildSubcategories([]);
    setShowChildSubcategory(false);
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    params.delete('childSubcategory');
    if (nextSubs.length === 0) params.delete('subcategory');
    else params.set('subcategory', subId);
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    setForceFetch((prev) => prev + 1);
  };

  const handleRemoveSubcategory = (subId) => {
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, subcategories: prev.subcategories.filter((id) => id !== subId), childSubcategories: [] }));
    setChildSubcategories([]);
    setShowChildSubcategory(false);
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    params.delete('subcategory');
    params.delete('childSubcategory');
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    setForceFetch((prev) => prev + 1);
  };

  const handleChildSubcategoryChange = (cid) => {
    saveScrollPosition();
    const isCurrentlySelected = filters.childSubcategories.includes(cid);
    const nextChildren = isCurrentlySelected
      ? filters.childSubcategories.filter((id) => id !== cid)
      : [...filters.childSubcategories, cid];
    setFilters((prev) => ({ ...prev, childSubcategories: nextChildren }));
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    if (filters.subcategories[0] && !params.get('subcategory')) {
      params.set('subcategory', filters.subcategories[0]);
    }
    if (nextChildren.length === 0) params.delete('childSubcategory');
    else params.set('childSubcategory', cid);
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    setForceFetch((prev) => prev + 1);
  };

  const handleRemoveChildSubcategory = (cid) => {
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, childSubcategories: prev.childSubcategories.filter((id) => id !== cid) }));
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    params.delete('childSubcategory');
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    setForceFetch((prev) => prev + 1);
  };

  const handleBrandChange = (brand) => {
    saveScrollPosition();
    setFilters((prev) => {
      const next = prev.brands.includes(brand) ? prev.brands.filter((b) => b !== brand) : [...prev.brands, brand];
      return { ...prev, brands: next };
    });
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
  };

  const handleRemoveBrand = (brand) => {
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, brands: prev.brands.filter((b) => b !== brand) }));
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
  };

  const applyPriceRange = () => {
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, priceRange: { min: minPriceInput || '', max: maxPriceInput || '' } }));
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
    setOpenDropdown(null);
  };

  const clearPriceRange = () => {
    saveScrollPosition();
    setMinPriceInput('');
    setMaxPriceInput('');
    setFilters((prev) => ({ ...prev, priceRange: { min: '', max: '' } }));
    setCurrentPage(1);
    setForceFetch((prev) => prev + 1);
  };

  const clearFilters = () => {
    saveScrollPosition();
    setSearchInput('');
    setFilters({
      search: '',
      categories: [],
      subcategories: [],
      childSubcategories: [],
      brands: [],
      ageGroup: '',
      priceRange: { min: '', max: '' },
      sortBy: 'newest',
    });
    setSubcategories([]);
    setChildSubcategories([]);
    setShowChildSubcategory(false);
    setActiveCategoryFilter('all');
    setMinPriceInput('');
    setMaxPriceInput('');
    setCurrentPage(1);
    lastProcessedAgeRef.current = '';
    window.history.pushState({}, '', window.location.pathname);
    window.dispatchEvent(new CustomEvent('categoryFilterChanged', { detail: { categoryId: null } }));
    setForceFetch((prev) => prev + 1);
  };

  const handleAgeTabChange = (age) => {
    saveScrollPosition();
    setFilters((prev) => ({ ...prev, ageGroup: age }));
    setCurrentPage(1);
    lastProcessedAgeRef.current = age;
    const params = new URLSearchParams(window.location.search);
    if (age) params.set('ageGroup', age);
    else params.delete('ageGroup');
    window.history.pushState({}, '', `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handlePageChange = (newPage) => {
    saveScrollPosition();
    setCurrentPage(newPage);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.categories.length > 0) count += filters.categories.length;
    if (filters.subcategories.length > 0) count += filters.subcategories.length;
    if (filters.childSubcategories.length > 0) count += filters.childSubcategories.length;
    if (filters.brands.length > 0) count += filters.brands.length;
    if (filters.ageGroup) count++;
    if (filters.priceRange.min || filters.priceRange.max) count++;
    return count;
  };

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, []);

  const activeFilterItems = (() => {
    const items = [];
    if (filters.search) {
      items.push({
        key: `search-${filters.search}`,
        label: `Search: "${filters.search}"`,
        onRemove: handleClearSearch,
      });
    }
    filters.categories.forEach((catId) => {
      const c = categories.find((x) => x._id === catId);
      if (c) items.push({ key: `cat-${catId}`, label: c.name, onRemove: () => handleRemoveCategory(catId) });
    });
    filters.subcategories.forEach((subId) => {
      const s = subcategories.find((x) => x._id === subId);
      if (s) items.push({ key: `sub-${subId}`, label: s.name, onRemove: () => handleRemoveSubcategory(subId) });
    });
    filters.childSubcategories.forEach((cid) => {
      const c = childSubcategories.find((x) => x._id === cid);
      if (c) items.push({ key: `child-${cid}`, label: c.name, onRemove: () => handleRemoveChildSubcategory(cid) });
    });
    filters.brands.forEach((brand, i) => {
      items.push({ key: `brand-${brand || i}`, label: brand, onRemove: () => handleRemoveBrand(brand) });
    });
    if (filters.ageGroup) {
      items.push({
        key: `age-${filters.ageGroup}`,
        label: `Age: ${filters.ageGroup} years`,
        onRemove: () => handleAgeTabChange(''),
      });
    }
    if (filters.priceRange.min || filters.priceRange.max) {
      items.push({
        key: 'price',
        label: `Tk ${filters.priceRange.min || '0'} - ${filters.priceRange.max || '∞'}`,
        onRemove: clearPriceRange,
      });
    }
    return items;
  })();

  const AGE_TABS = [
    { value: '', label: 'All' },
    { value: '0-2', label: '0-2' },
    { value: '3-5', label: '3-5' },
    { value: '6-10', label: '6-10' },
    { value: '11-14', label: '11-14' },
    { value: '14+', label: '14+' },
  ];

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <>
      <LoadingBar isVisible={loading} />
      <Navbar />

      <main className="relative min-h-screen" style={{ backgroundColor: BG_CREAM, fontFamily: FONT_BODY }}>
        <div className="mx-auto max-w-[1500px] px-4 pt-6 sm:px-6 lg:px-8 -mt-16">

          {/* BREADCRUMB */}
          <div className="mb-3 flex items-center gap-2 text-[11px] sm:text-xs" style={{ color: TEXT_MUTED }}>
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span style={{ color: TEXT_DARK }}>All Toys</span>
            {filters.categories.length > 0 && (
              <>
                <span>/</span>
                <span style={{ color: TEXT_DARK }}>
                  {categories.find((c) => c._id === filters.categories[0])?.name || 'Category'}
                </span>
              </>
            )}
          </div>

          {/* HEADER + SEARCH */}
          <div className="mb-5">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
              All Toys
            </h1>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed" style={{ color: TEXT_BODY }}>
              Explore our full collection of toys for every age. Filter by category, age group, price, or brand to find the perfect pick.
            </p>

            {/* Search bar */}
            <div className="mt-3 flex w-full max-w-2xl items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: TEXT_MUTED }} />
                <input
                  type="text"
                  placeholder="Search toys..."
                  value={searchInput}
                  onChange={handleSearchChange}
                  className="w-full rounded-full border bg-white py-2.5 pl-10 pr-10 text-[13px] focus:outline-none focus:ring-2"
                  style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
                />
                {searchInput && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5"
                    style={{ color: TEXT_MUTED }}
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ============================================ */}
          {/* MOBILE ACTION BAR (hidden on lg)             */}
          {/* Filters button + Newest dropdown             */}
          {/* ============================================ */}
          <div className="mb-3 flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => openFilterSidebar('all')}
              className="flex h-[38px] flex-1 items-center justify-center gap-1.5 border bg-white text-[12px] font-semibold"
              style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
            >
              <SlidersHorizontal size={14} strokeWidth={1.8} />
              Filters
              {getActiveFilterCount() > 0 && (
                <span
                  className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  {getActiveFilterCount()}
                </span>
              )}
            </button>

            <select
              value={filters.sortBy}
              onChange={(e) => {
                const val = e.target.value;
                saveScrollPosition();
                setFilters((prev) => ({ ...prev, sortBy: val }));
                setCurrentPage(1);
              }}
              className="h-[38px] border bg-white px-2 text-[11px] focus:outline-none"
              style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
            >
              <option value="newest">Newest</option>
              <option value="price_low">Price: Low → High</option>
              <option value="price_high">Price: High → Low</option>
              <option value="name_asc">Name: A → Z</option>
            </select>
          </div>

          {/* ============================================ */}
          {/* MOBILE STICKY AGE TABS (hidden on lg)        */}
          {/* ============================================ */}
          <div
            className="sticky top-[2px] z-30 -mx-4 mb-4 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-sm lg:hidden"
            style={{ borderBottom: `1px solid ${BORDER_SOFT}` }}
          >
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              {AGE_TABS.map((tab) => {
                const active = (filters.ageGroup || '') === tab.value;
                return (
                  <button
                    key={tab.value || 'all'}
                    type="button"
                    onClick={() => handleAgeTabChange(tab.value)}
                    className="shrink-0 border px-3 py-1 text-[12px] font-semibold transition"
                    style={
                      active
                        ? { backgroundColor: BRAND, color: '#fff', borderColor: BRAND }
                        : { borderColor: BORDER_SOFT, color: TEXT_DARK, backgroundColor: '#fff' }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN LAYOUT */}
          <div className="grid grid-cols-1 gap-6 pb-16 lg:grid-cols-[260px_1fr]">

            {/* LEFT SIDEBAR (desktop only) */}
            <aside className="hidden lg:block">
              <div
                className="sticky top-18 max-h-[calc(100vh-7rem)] overflow-y-auto border bg-white p-4 custom-scroll"
                style={{ borderColor: BORDER_SOFT }}
              >
                {/* CATEGORY */}
                <div className="mb-5">
                  <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
                    Category
                  </h3>
                  <div className="space-y-1.5">
                    {categories.length === 0 ? (
                      <p className="text-[12px]" style={{ color: TEXT_MUTED }}>Loading...</p>
                    ) : (
                      categories.map((c) => (
                        <label key={c._id} className="flex cursor-pointer items-center gap-2 py-0.5">
                          <input
                            type="checkbox"
                            checked={filters.categories.includes(c._id)}
                            onChange={() => handleCategoryChange(c._id)}
                            className="h-4 w-4"
                            style={{ accentColor: BRAND }}
                          />
                          <span className="text-[12.5px]" style={{ color: TEXT_DARK }}>{c.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                  {selectedCategory && subcategories.length > 0 && (
                    <div className="mt-3 border-t pt-3" style={{ borderColor: BORDER_SOFT }}>
                      <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_MUTED, fontFamily: FONT_HEADING }}>
                        Subcategories
                      </h4>
                      <div className="space-y-1.5">
                        {subcategories.map((s) => (
                          <label key={s._id} className="flex cursor-pointer items-center gap-2 py-0.5">
                            <input
                              type="checkbox"
                              checked={filters.subcategories.includes(s._id)}
                              onChange={() => handleSubcategoryChange(s._id)}
                              className="h-4 w-4"
                              style={{ accentColor: BRAND }}
                            />
                            <span className="text-[12px]" style={{ color: TEXT_DARK }}>{s.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* PRICE RANGE */}
                <div className="mb-5 border-t pt-4" style={{ borderColor: BORDER_SOFT }}>
                  <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
                    Price Range
                  </h3>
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
                      className="w-full border bg-white px-2 py-1.5 text-[12px] focus:outline-none"
                      style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
                    />
                    <span style={{ color: TEXT_MUTED }}>—</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={maxPriceInput}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (v === '' || /^\d*\.?\d*$/.test(v)) setMaxPriceInput(v);
                      }}
                      placeholder="Max"
                      className="w-full border bg-white px-2 py-1.5 text-[12px] focus:outline-none"
                      style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
                    />
                  </div>
                  <button
                    onClick={applyPriceRange}
                    disabled={!minPriceInput && !maxPriceInput}
                    className="mt-2 w-full py-1.5 text-[12px] font-semibold text-white disabled:opacity-50"
                    style={{ backgroundColor: BRAND }}
                  >
                    Apply
                  </button>
                  {(filters.priceRange.min || filters.priceRange.max) && (
                    <div className="mt-2 flex items-center justify-between border p-1.5" style={{ backgroundColor: BRAND_SOFT, borderColor: BORDER_SOFT }}>
                      <span className="text-[11px] font-medium" style={{ color: TEXT_DARK }}>
                        Tk {filters.priceRange.min || '0'} — Tk {filters.priceRange.max || '∞'}
                      </span>
                      <button onClick={clearPriceRange} style={{ color: BRAND }} aria-label="Clear price">
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>

                {/* BRAND */}
                <div className="mb-4 border-t pt-4" style={{ borderColor: BORDER_SOFT }}>
                  <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TEXT_DARK, fontFamily: FONT_HEADING }}>
                    Brand
                  </h3>
                  <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                    {brands.length === 0 ? (
                      <p className="text-[12px]" style={{ color: TEXT_MUTED }}>No brands</p>
                    ) : (
                      brands.map((b, i) => (
                        <label key={b._id || b.name || i} className="flex cursor-pointer items-center gap-2 py-0.5">
                          <input
                            type="checkbox"
                            checked={filters.brands.includes(b.name)}
                            onChange={() => handleBrandChange(b.name)}
                            className="h-4 w-4"
                            style={{ accentColor: BRAND }}
                          />
                          <span className="text-[12.5px]" style={{ color: TEXT_DARK }}>{b.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>

                {getActiveFilterCount() > 0 && (
                  <button
                    onClick={clearFilters}
                    className="w-full border py-1.5 text-[11px] font-semibold"
                    style={{ borderColor: BRAND, color: BRAND }}
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </aside>

            {/* RIGHT COLUMN */}
            <div className="min-w-0">
              {/* DESKTOP STICKY AGE TABS + SORT (hidden on mobile) */}
              <div
                className="sticky top-[51px] z-30 mb-4 hidden bg-white/95 p-3 backdrop-blur-md shadow-sm lg:block"
                style={{ borderBottom: `1px solid ${BORDER_SOFT}` }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* LEFT: AGE TABS */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {AGE_TABS.map((tab) => {
                      const active = (filters.ageGroup || '') === tab.value;
                      return (
                        <button
                          key={tab.value || 'all'}
                          type="button"
                          onClick={() => handleAgeTabChange(tab.value)}
                          className="border px-3 py-1 text-[12px] font-semibold transition"
                          style={
                            active
                              ? { backgroundColor: BRAND, color: '#fff', borderColor: BRAND }
                              : { borderColor: BORDER_SOFT, color: TEXT_DARK, backgroundColor: '#fff' }
                          }
                        >
                          {tab.label === 'All' ? 'All' : `${tab.label} Years`}
                        </button>
                      );
                    })}
                  </div>

                  {/* RIGHT: SORT + GRID/LIST TOGGLE */}
                  <div className="flex items-center gap-2">
                    <select
                      value={filters.sortBy}
                      onChange={(e) => {
                        const val = e.target.value;
                        saveScrollPosition();
                        setFilters((prev) => ({ ...prev, sortBy: val }));
                        setCurrentPage(1);
                      }}
                      className="border bg-white px-2 py-1.5 text-[11px] focus:outline-none"
                      style={{ borderColor: BORDER_SOFT, color: TEXT_DARK }}
                    >
                      <option value="newest">Newest</option>
                      <option value="price_low">Price: Low → High</option>
                      <option value="price_high">Price: High → Low</option>
                      <option value="name_asc">Name: A → Z</option>
                    </select>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setViewMode('grid')}
                        className="flex h-8 w-8 items-center justify-center transition"
                        style={
                          viewMode === 'grid'
                            ? { backgroundColor: BRAND, color: '#fff' }
                            : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_MUTED, backgroundColor: '#fff' }
                        }
                        aria-label="Grid view"
                      >
                        <Grid size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('list')}
                        className="flex h-8 w-8 items-center justify-center transition"
                        style={
                          viewMode === 'list'
                            ? { backgroundColor: BRAND, color: '#fff' }
                            : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_MUTED, backgroundColor: '#fff' }
                        }
                        aria-label="List view"
                      >
                        <List size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTIVE FILTERS */}
              {activeFilterItems.length > 0 && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold" style={{ color: TEXT_MUTED }}>Active:</span>
                  {activeFilterItems.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={item.onRemove}
                      className="group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all hover:opacity-80"
                      style={{ borderColor: BRAND, color: BRAND, backgroundColor: '#fff' }}
                    >
                      <span className="font-medium">{item.label}</span>
                      <X size={11} strokeWidth={2.5} className="transition-transform group-hover:scale-125" />
                    </button>
                  ))}
                  <button onClick={clearFilters} className="text-[11px] underline" style={{ color: TEXT_MUTED }}>
                    Clear all
                  </button>
                </div>
              )}

              {/* PRODUCTS */}
              <div>
                {loading ? (
                  <div
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5'
                        : 'grid grid-cols-1 gap-5'
                    }
                  >
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="aspect-square w-full rounded-2xl" style={{ backgroundColor: '#f0e9dc' }} />
                        <div className="pt-2.5">
                          <div className="mb-2 h-3 w-3/4 rounded bg-gray-100" />
                          <div className="h-3 w-1/2 rounded bg-gray-100" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : products.length === 0 ? (
                  <div className="rounded-2xl border bg-white py-16 text-center" style={{ borderColor: BORDER_SOFT }}>
                    <Package className="mx-auto mb-3 h-12 w-12" style={{ color: TEXT_MUTED }} />
                    <p className="mb-3 text-sm" style={{ color: TEXT_BODY }}>No products found</p>
                    <button
                      onClick={clearFilters}
                      className="rounded-full px-4 py-1.5 text-xs font-semibold text-white"
                      style={{ backgroundColor: BRAND }}
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <>
                    {viewMode === 'grid' ? (
                      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5">
                        {products.map((p) => (
                          <ProductGridCard
                            key={p._id}
                            product={p}
                            router={router}
                            isInCart={productsInCart[p._id] || false}
                            onViewInCart={openCartSidebar}
                            onCartStatusChange={onCartStatusChange}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {products.map((p) => (
                          <ProductListCard
                            key={p._id}
                            product={p}
                            router={router}
                            isInCart={productsInCart[p._id] || false}
                            onViewInCart={openCartSidebar}
                            onCartStatusChange={onCartStatusChange}
                          />
                        ))}
                      </div>
                    )}

                    {totalPages > 1 && (
                      <div className="mt-12 flex items-center justify-center border-t pt-6" style={{ borderColor: BORDER_SOFT }}>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                            disabled={currentPage === 1}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-30"
                            style={{ borderColor: BORDER_SOFT, color: TEXT_MUTED, backgroundColor: '#fff' }}
                          >
                            <ChevronLeft size={12} />
                          </button>
                          {[...Array(totalPages)].map((_, i) => {
                            const p = i + 1;
                            if (p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1)) {
                              return (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => handlePageChange(p)}
                                  className={`h-8 w-8 rounded-lg text-[10px] font-bold transition ${currentPage === p ? 'text-white' : ''}`}
                                  style={
                                    currentPage === p
                                      ? { backgroundColor: BRAND }
                                      : { border: `1px solid ${BORDER_SOFT}`, color: TEXT_DARK, backgroundColor: '#fff' }
                                  }
                                >
                                  {p}
                                </button>
                              );
                            } else if (p === currentPage - 2 || p === currentPage + 2) {
                              return (
                                <span key={i} className="text-xs" style={{ color: TEXT_MUTED }}>...</span>
                              );
                            }
                            return null;
                          })}
                          <button
                            type="button"
                            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-30"
                            style={{ borderColor: BORDER_SOFT, color: TEXT_MUTED, backgroundColor: '#fff' }}
                          >
                            <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE FILTER DRAWER — opens from LEFT on small, stays as-is on desktop */}
      <FilterSidebar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        activeSection={activeFilterSection}
        categories={categories}
        subcategories={subcategories}
        childSubcategories={childSubcategories}
        brands={brands}
        filters={filters}
        handleCategoryChange={handleCategoryChange}
        handleSubcategoryChange={handleSubcategoryChange}
        handleChildSubcategoryChange={handleChildSubcategoryChange}
        handleBrandChange={handleBrandChange}
        minPriceInput={minPriceInput}
        maxPriceInput={maxPriceInput}
        setMinPriceInput={setMinPriceInput}
        setMaxPriceInput={setMaxPriceInput}
        applyPriceRange={applyPriceRange}
        clearPriceRange={clearPriceRange}
        getActiveFilterCount={getActiveFilterCount}
        clearFilters={clearFilters}
        selectedCategory={selectedCategory}
        showChildSubcategory={showChildSubcategory}
        side="left"
      />

      <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />

      <Footer />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Quicksand:wght@400;500;600;700&family=Comic+Neue:wght@400;700&display=swap');
      `}</style>

      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #d8d2c8;
          border-radius: 4px;
        }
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