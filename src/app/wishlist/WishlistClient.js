

// 'use client';

// import { useState, useEffect, useCallback, useRef } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Trash2,
//   Loader2,
//   Heart,
//   Eye,
//   ShoppingCart,
//   Star,
//   Sparkles,
//   ShieldCheck,
//   Truck,
//   RotateCcw,
//   ChevronLeft,
//   ChevronRight,
//   Zap,
//   CheckCircle
// } from 'lucide-react';
// import { toast } from 'sonner';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import WhatsAppButton from '../components/layout/WhatsAppButton';

// /* =========================================================
//    TOYMART DESIGN TOKENS
// ========================================================= */
// const BRAND = '#2f686e';
// const BRAND_LIGHT = '#D4EDEE';
// const BRAND_SOFT_BG = '#F8FBFB';
// const PEACH_GLOW = '#FFEEE1';
// const MINT_GLOW = '#D0FAE7';
// const SUNNY_GLOW = '#FFF1BA';
// const SKY_GLOW = '#E6F4FA';
// const SKY_DEEP = '#D4EFF7';
// const TEXT_PRIMARY = '#1f2937';
// const TEXT_MUTED = '#6b7280';
// const BORDER = '#e5e7eb';

// const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
// const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// /* Floating toy decorations */
// const FLOATING_TOYS = [
//   { icon: '🎈', left: '4%',  top: '14%', delay: 0,   duration: 9  },
//   { icon: '🧸', left: '94%', top: '22%', delay: 1.2, duration: 11 },
//   { icon: '⭐', left: '8%',  top: '72%', delay: 0.6, duration: 10 },
//   { icon: '🎨', left: '92%', top: '68%', delay: 2,   duration: 12 },
//   { icon: '🚀', left: '12%', top: '44%', delay: 1.5, duration: 8  },
//   { icon: '🎁', left: '88%', top: '42%', delay: 0.9, duration: 10 },
// ];

// /* =========================================================
//    HELPERS
// ========================================================= */
// const formatPrice = (price) =>
//   Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const truncateText = (text, limit = 60) => {
//   if (!text) return '';
//   if (text.length <= limit) return text;
//   return text.substring(0, limit) + '…';
// };

// /* =========================================================
//    WISHLIST CARD — matches DiscountedProductCard layout
// ========================================================= */
// const WishlistCard = ({
//   item,
//   router,
//   onRemove,
//   isInCart,
//   onAddToCart,
//   onViewCart
// }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isRemoving, setIsRemoving] = useState(false);
//   const [imageErrors, setImageErrors] = useState({});
//   const [hasUserNavigated, setHasUserNavigated] = useState(false);

//   const productId = item.productId;
//   const productName = item.productName || 'Product';
//   const productSlug = item.productSlug || productId;
//   const regularPrice = Number(item.regularPrice || 0);
//   const discountPrice = Number(item.discountPrice || 0);
//   const stockQuantity = Number(item.stockQuantity || 0);

//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice
//       ? discountPrice
//       : regularPrice;
//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);

//   let productImages = [];
//   if (Array.isArray(item.images) && item.images.length > 0) {
//     productImages = item.images
//       .map((img) => (typeof img === 'string' ? img : img?.url || null))
//       .filter(Boolean);
//   }
//   if (!productImages.length && item.image) {
//     productImages = [
//       typeof item.image === 'string' ? item.image : item.image?.url || ''
//     ].filter(Boolean);
//   }
//   if (!productImages.length) productImages = ['/placeholder-product.jpg'];

//   const hasMultipleImages = productImages.length > 1;
//   const isOutOfStock = stockQuantity <= 0;
//   const isLowStock =
//     item?.stockAlertQuantity > 0 && stockQuantity <= item.stockAlertQuantity;
//   const rating = item.rating ? Number(item.rating) : 4.7;
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating - fullStars >= 0.5;

//   const hasVariants = Boolean(item?.hasVariants);

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     if (!isHovered) {
//       setHasUserNavigated(false);
//       setActiveIndex(0);
//     }
//   }, [isHovered]);

//   // ============================================================
//   // IMAGE DISPLAY LOGIC — clean crossfade, no blank gaps
//   // ============================================================
//   // Default: show activeIndex image.
//   // On hover (desktop, no manual nav yet): show image[1] if available,
//   // otherwise just keep image[0]. This avoids the blank-flash bug from
//   // the previous version where both images briefly went opacity-0.
//   const displayIndex =
//     isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
//       ? 1
//       : activeIndex;

//   const currentImage =
//     imageErrors[displayIndex]
//       ? '/placeholder-product.jpg'
//       : productImages[displayIndex] || productImages[0];

//   const changeImage = (e, direction) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     if (!hasMultipleImages) return;
//     setActiveIndex((prev) =>
//       direction === 'next'
//         ? (prev + 1) % productImages.length
//         : (prev - 1 + productImages.length) % productImages.length
//     );
//     setHasUserNavigated(true);
//   };

//   const handleRemove = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsRemoving(true);
//     await onRemove(item._id);
//     setIsRemoving(false);
//   };

//   const handleAddToCart = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (isInCart) {
//       onViewCart(e);
//       return;
//     }
//     if (isOutOfStock) {
//       toast.error('Product is out of stock!');
//       return;
//     }
//     setCartStatusLoading(true);
//     await onAddToCart(productId);
//     setCartStatusLoading(false);
//   };

//   const handleViewDetails = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     router.push(
//       hasVariants
//         ? `/product/${productSlug}#variants`
//         : `/product/${productSlug}`
//     );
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
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 16 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
//       className="group h-full w-full"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => {
//         setIsHovered(false);
//         setHasUserNavigated(false);
//         setActiveIndex(0);
//       }}
//     >
//       <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3">
//         {/* Discount badge */}
//         {discountPercent > 0 && (
//           <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
//             -{discountPercent}%
//           </span>
//         )}

//         {/* Floating action icons */}
//         <div
//           className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
//         >
//           <button
//             type="button"
//             onClick={handleRemove}
//             disabled={isRemoving}
//             aria-label="Remove from wishlist"
//             className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
//           >
//             {isRemoving ? (
//               <Loader2 className="h-3.5 w-3.5 animate-spin" />
//             ) : (
//               <Heart
//                 size={13}
//                 className="fill-[#e84b5d] text-[#e84b5d]"
//               />
//             )}
//           </button>

//           <button
//             type="button"
//             onClick={handleViewDetails}
//             aria-label="Quick view"
//             className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#2F686E]"
//           >
//             <Eye size={13} />
//           </button>
//         </div>

//         {/* Out of stock */}
//         {isOutOfStock && (
//           <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
//             <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
//               Out of Stock
//             </span>
//           </div>
//         )}

//         {/* Low stock */}
//         {!isOutOfStock && isLowStock && (
//           <span className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-1 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
//             Only {stockQuantity} left
//           </span>
//         )}

//         {/* Image */}
//         <Link href={`/product/${productSlug}`}>
//           <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#f9f6ef] sm:h-40">
//             <img
//               key={displayIndex}
//               src={currentImage}
//               alt={productName}
//               className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
//                 isHovered ? 'scale-105' : 'scale-100'
//               }`}
//               onError={() => {
//                 setImageErrors((prev) => ({ ...prev, [displayIndex]: true }));
//               }}
//             />

//             {hasMultipleImages && (
//               <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
//                 <button
//                   type="button"
//                   onClick={(e) => changeImage(e, 'prev')}
//                   aria-label="Previous image"
//                   className="flex h-6 w-6 items-center justify-center rounded-full text-[#2F686E] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
//                 >
//                   <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={(e) => changeImage(e, 'next')}
//                   aria-label="Next image"
//                   className="flex h-6 w-6 items-center justify-center rounded-full text-[#2F686E] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
//                 >
//                   <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
//                 </button>
//               </div>
//             )}
//           </div>
//         </Link>

//         {/* Details */}
//         <div className="px-1 pt-3 text-center">
//           <Link href={`/product/${productSlug}`}>
//             <h3
//               className="truncate text-xs font-bold text-[#354538] sm:text-sm"
//               style={{ fontFamily: FONT_HEADING }}
//               title={productName}
//             >
//               {truncateText(productName, 60)}
//             </h3>
//           </Link>

//           {/* Rating */}
//           <div className="mt-1 flex items-center justify-center gap-1">
//             <div className="flex text-[#efbd43]">{renderStars()}</div>
//             <span className="text-[9px] text-gray-400">
//               ({rating.toFixed(1)})
//             </span>
//           </div>

//           {/* Price */}
//           <div className="mt-2 flex items-center justify-center gap-2">
//             <span
//               className="text-sm font-extrabold text-[#354538]"
//               style={{ fontFamily: FONT_BODY }}
//             >
//               Tk. {formatPrice(currentPrice)}
//             </span>
//             {discountPercent > 0 && (
//               <span className="text-[10px] text-gray-400 line-through">
//                 Tk. {formatPrice(regularPrice)}
//               </span>
//             )}
//           </div>

//           {/* Actions — teal buttons (#2F686E) */}
//           <div className="mt-3 flex items-center gap-1.5">
//             {hasVariants ? (
//               <button
//                 type="button"
//                 onClick={handleViewDetails}
//                 disabled={isOutOfStock}
//                 aria-label="Select variant"
//                 className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2F686E] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#25565c] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//               >
//                 <CheckCircle size={13} className="shrink-0" />
//                 Select Variant
//               </button>
//             ) : (
//               <>
//                 <button
//                   type="button"
//                   onClick={handleViewDetails}
//                   disabled={isOutOfStock}
//                   className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2F686E] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#25565c] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//                 >
//                   <Zap size={13} className="shrink-0" />
//                   Buy Now
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleAddToCart}
//                   disabled={isOutOfStock || cartStatusLoading}
//                   aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                   className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
//                     isInCart
//                       ? 'bg-[#2B7D4A] text-white'
//                       : 'border border-[#2F686E]/30 bg-white text-[#2F686E] hover:border-[#2F686E]'
//                   }`}
//                 >
//                   {cartStatusLoading ? (
//                     <Loader2 size={13} className="animate-spin" />
//                   ) : (
//                     <ShoppingCart size={13} />
//                   )}
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </article>
//     </motion.div>
//   );
// };

// /* =========================================================
//    MAIN WISHLIST PAGE
// ========================================================= */
// export default function WishlistClient() {
//   const router = useRouter();
//   const [wishlist, setWishlist] = useState({ items: [], totalItems: 0 });
//   const [loading, setLoading] = useState(true);
//   const [isClearing, setIsClearing] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const fetchInProgress = useRef(false);

//   const fetchWishlist = useCallback(async (silent = false) => {
//     if (fetchInProgress.current) return;
//     fetchInProgress.current = true;
//     if (!silent) setLoading(true);

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('wishlistSessionId');
//       const headers = {};
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/wishlist`, { headers });
//       const data = await response.json();
//       if (data.success) setWishlist(data.data);
//       else setWishlist({ items: [], totalItems: 0 });
//     } catch (error) {
//       console.error('Fetch wishlist error:', error);
//       if (!silent) toast.error('Failed to load wishlist');
//     } finally {
//       fetchInProgress.current = false;
//       if (!silent) setLoading(false);
//     }
//   }, []);

//   const fetchCartStatus = useCallback(async () => {
//     if (wishlist.items.length === 0) return;
//     const productIds = wishlist.items.map((item) => item.productId);
//     const token = localStorage.getItem('token');
//     const sessionId = localStorage.getItem('cartSessionId');

//     const headers = {};
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;

//     try {
//       const response = await fetch(`${API_URL}/api/cart/check-status`, {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds })
//       });
//       const data = await response.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (error) {
//       console.error('Error checking cart status:', error);
//     }
//   }, [wishlist.items]);

//   useEffect(() => {
//     fetchWishlist();
//   }, [fetchWishlist]);

//   useEffect(() => {
//     if (wishlist.items.length > 0) fetchCartStatus();
//   }, [wishlist.items, fetchCartStatus]);

//   useEffect(() => {
//     const handleCartUpdate = () => fetchCartStatus();
//     const handleWishlistUpdate = () => fetchWishlist(true);
//     window.addEventListener('cart-update', handleCartUpdate);
//     window.addEventListener('wishlist-update', handleWishlistUpdate);
//     return () => {
//       window.removeEventListener('cart-update', handleCartUpdate);
//       window.removeEventListener('wishlist-update', handleWishlistUpdate);
//     };
//   }, [fetchWishlist, fetchCartStatus]);

//   const addToCart = async (productId) => {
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
//         body: JSON.stringify({ productId, quantity: 1 })
//       });
//       const data = await response.json();

//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('cartSessionId', data.sessionId);
//         toast.success('Added to cart', { id: toastId });
//         window.dispatchEvent(new Event('cart-update'));
//         fetchCartStatus();
//       } else {
//         toast.error(data.error || 'Failed to add to cart', { id: toastId });
//       }
//     } catch (error) {
//       console.error('Add to cart error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     }
//   };

//   const removeFromWishlist = async (itemId) => {
//     const previousWishlist = { ...wishlist };
//     setWishlist((prev) => ({
//       ...prev,
//       items: prev.items.filter((item) => item._id !== itemId),
//       totalItems: prev.totalItems - 1
//     }));

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('wishlistSessionId');
//       const headers = {};
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/wishlist/${itemId}`, {
//         method: 'DELETE',
//         headers
//       });
//       const data = await response.json();

//       if (data.success) {
//         setWishlist(data.data);
//         window.dispatchEvent(new Event('wishlist-update'));
//         toast.success('Removed from wishlist');
//       } else {
//         setWishlist(previousWishlist);
//         toast.error(data.error || 'Failed to remove item');
//       }
//     } catch (error) {
//       console.error('Remove from wishlist error:', error);
//       setWishlist(previousWishlist);
//       toast.error('Failed to remove item');
//     }
//   };

//   const clearWishlist = async () => {
//     if (!confirm('Are you sure you want to clear your wishlist?')) return;
//     setIsClearing(true);
//     const previousWishlist = { ...wishlist };
//     setWishlist({ items: [], totalItems: 0 });

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('wishlistSessionId');
//       const headers = {};
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(`${API_URL}/api/wishlist`, {
//         method: 'DELETE',
//         headers
//       });
//       const data = await response.json();

//       if (data.success) {
//         window.dispatchEvent(new Event('wishlist-update'));
//         toast.success('Wishlist cleared');
//       } else {
//         setWishlist(previousWishlist);
//         toast.error(data.error || 'Failed to clear wishlist');
//       }
//     } catch (error) {
//       console.error('Clear wishlist error:', error);
//       setWishlist(previousWishlist);
//       toast.error('Failed to clear wishlist');
//     } finally {
//       setIsClearing(false);
//     }
//   };

//   const viewCart = (e) => {
//     e.stopPropagation();
//     router.push('/cart');
//   };

//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div
//           className="min-h-screen pt-20"
//           style={{ background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 30%, ${SKY_DEEP} 70%, #EAF6FC 100%)` }}
//         >
//           <div className="container mx-auto px-4 max-w-[1400px]">
//             <div className="flex items-center justify-center py-16">
//               <Loader2 className="w-6 h-6 animate-spin" style={{ color: BRAND }} />
//             </div>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   const hasItems = wishlist?.items?.length > 0;

//   return (
//     <>
//       <Navbar />

//       {/* PAGE WRAPPER — playful kid-friendly gradient */}
//       <main
//         className="min-h-screen -mt-36 relative overflow-clip"
//         style={{
//           fontFamily: FONT_BODY,
//           background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 18%, ${MINT_GLOW} 42%, ${SUNNY_GLOW} 68%, ${PEACH_GLOW} 88%, #EAF6FC 100%)`
//         }}
//       >
//         {/* Floating toy decorations */}
//         <div className="pointer-events-none absolute inset-0" aria-hidden="true">
//           {FLOATING_TOYS.map((t, i) => (
//             <motion.span
//               key={i}
//               className="absolute text-2xl opacity-20 sm:text-3xl"
//               style={{ left: t.left, top: t.top }}
//               animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
//               transition={{
//                 duration: t.duration,
//                 delay: t.delay,
//                 repeat: Infinity,
//                 ease: 'easeInOut'
//               }}
//             >
//               {t.icon}
//             </motion.span>
//           ))}
//         </div>

//         {/* HERO */}
//         <section className="relative pt-28 pb-6 sm:pt-32 sm:pb-8">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
//             <motion.div
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//               className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4"
//             >
//               <div className="max-w-xl">
//                 <div className="flex items-center gap-2.5 mb-2">
//                   <span className="h-px w-6" style={{ backgroundColor: BRAND }} />
//                   <span
//                     className="text-[10px] font-semibold uppercase tracking-[0.24em]"
//                     style={{ color: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     Saved Collection
//                   </span>
//                 </div>

//                 <h1
//                   className="text-[28px] sm:text-[34px] md:text-[42px] leading-[1.05] tracking-[-0.02em] font-bold"
//                   style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
//                 >
//                   Your{' '}
//                   <span style={{ color: BRAND }}>Wishlist</span>
//                 </h1>

//                 {hasItems && (
//                   <p
//                     className="mt-2 text-[13px]"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     {wishlist.totalItems}{' '}
//                     {wishlist.totalItems === 1 ? 'item' : 'items'} saved for later
//                   </p>
//                 )}
//               </div>

//               {hasItems && (
//                 <button
//                   onClick={clearWishlist}
//                   disabled={isClearing}
//                   className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 disabled:opacity-50 hover:scale-105"
//                   style={{
//                     fontFamily: FONT_BODY,
//                     color: '#e84b5d',
//                     backgroundColor: 'white',
//                     border: '1px solid rgba(232,75,93,0.3)',
//                     boxShadow: '0 2px 8px rgba(232,75,93,0.12)'
//                   }}
//                 >
//                   {isClearing ? (
//                     <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                   ) : (
//                     <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
//                   )}
//                   Clear All
//                 </button>
//               )}
//             </motion.div>
//           </div>
//         </section>

//         {/* CONTENT */}
//         <section className="relative pb-16">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
//             {!hasItems ? (
//               <motion.div
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//                 className="relative overflow-hidden rounded-3xl border bg-white/85 backdrop-blur-sm px-6 py-16 sm:py-20 text-center"
//                 style={{ borderColor: BORDER }}
//               >
//                 <div
//                   className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border shadow-sm"
//                   style={{ backgroundColor: BRAND_LIGHT, borderColor: `${BRAND}33` }}
//                 >
//                   <Heart
//                     className="h-7 w-7"
//                     style={{ color: BRAND }}
//                     strokeWidth={1.8}
//                   />
//                 </div>

//                 <h2
//                   className="text-[22px] sm:text-[28px] leading-tight tracking-[-0.02em] font-bold mb-2"
//                   style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
//                 >
//                   Nothing saved{' '}
//                   <span style={{ color: BRAND }}>yet</span>
//                 </h2>

//                 <p
//                   className="text-[13px] sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed"
//                   style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                 >
//                   Tap the heart on any product to save it here for later. Your
//                   favorite toys will be waiting right here!
//                 </p>

//                 <Link
//                   href="/products"
//                   className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 shadow-md"
//                   style={{
//                     backgroundColor: BRAND,
//                     fontFamily: FONT_BODY,
//                     boxShadow: `0 8px 22px -6px ${BRAND}88`
//                   }}
//                 >
//                   <Sparkles className="w-4 h-4" strokeWidth={2} />
//                   Explore Collection
//                 </Link>
//               </motion.div>
//             ) : (
//               <>
//                 {/* Section label */}
//                 <div className="mb-5 flex items-center gap-3">
//                   <span
//                     className="text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
//                     style={{ color: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     Saved Pieces
//                   </span>
//                   <span className="h-px flex-1" style={{ backgroundColor: `${BRAND}33` }} />
//                 </div>

//                 {/* GRID */}
//                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
//                   <AnimatePresence mode="popLayout">
//                     {wishlist.items.map((item) => (
//                       <WishlistCard
//                         key={item._id}
//                         item={item}
//                         router={router}
//                         onRemove={removeFromWishlist}
//                         isInCart={productsInCart[item.productId] || false}
//                         onAddToCart={addToCart}
//                         onViewCart={viewCart}
//                       />
//                     ))}
//                   </AnimatePresence>
//                 </div>

//                 {/* Trust badges */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 12 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.25, duration: 0.5 }}
//                   className="mt-12 pt-6 border-t"
//                   style={{ borderColor: `${BRAND}22` }}
//                 >
//                   <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
//                     <div className="flex items-center gap-2">
//                       <div
//                         className="flex h-8 w-8 items-center justify-center rounded-full"
//                         style={{ backgroundColor: BRAND_LIGHT }}
//                       >
//                         <Truck className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
//                       </div>
//                       <span
//                         className="text-[11px] font-semibold uppercase tracking-[0.14em]"
//                         style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                       >
//                         Free Delivery
//                       </span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <div
//                         className="flex h-8 w-8 items-center justify-center rounded-full"
//                         style={{ backgroundColor: MINT_GLOW }}
//                       >
//                         <ShieldCheck className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
//                       </div>
//                       <span
//                         className="text-[11px] font-semibold uppercase tracking-[0.14em]"
//                         style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                       >
//                         Secure Checkout
//                       </span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <div
//                         className="flex h-8 w-8 items-center justify-center rounded-full"
//                         style={{ backgroundColor: SUNNY_GLOW }}
//                       >
//                         <RotateCcw className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
//                       </div>
//                       <span
//                         className="text-[11px] font-semibold uppercase tracking-[0.14em]"
//                         style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                       >
//                         7-Day Returns
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>
//               </>
//             )}
//           </div>
//         </section>
//       </main>

//       <Footer />
//       <WhatsAppButton />
//     </>
//   );
// }




'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trash2,
  Loader2,
  Heart,
  Eye,
  ShoppingCart,
  Star,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import BuyNowChoiceModal from '../components/BuyNowChoiceModal'; // adjust path if needed

/* =========================================================
   TOYMART DESIGN TOKENS
========================================================= */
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
const BORDER = '#e5e7eb';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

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
const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};

const truncateText = (text, limit = 60) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '…';
};

/* =========================================================
   WISHLIST CARD — matches DiscountedProductCard layout
   + Buy Now with cart-choice modal
========================================================= */
const WishlistCard = ({
  item,
  router,
  onRemove,
  isInCart,
  onAddToCart,
  onViewCart
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cartStatusLoading, setCartStatusLoading] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  const productId = item.productId;
  const productName = item.productName || 'Product';
  const productSlug = item.productSlug || productId;
  const regularPrice = Number(item.regularPrice || 0);
  const discountPrice = Number(item.discountPrice || 0);
  const stockQuantity = Number(item.stockQuantity || 0);

  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice
      ? discountPrice
      : regularPrice;
  const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);

  let productImages = [];
  if (Array.isArray(item.images) && item.images.length > 0) {
    productImages = item.images
      .map((img) => (typeof img === 'string' ? img : img?.url || null))
      .filter(Boolean);
  }
  if (!productImages.length && item.image) {
    productImages = [
      typeof item.image === 'string' ? item.image : item.image?.url || ''
    ].filter(Boolean);
  }
  if (!productImages.length) productImages = ['/placeholder-product.jpg'];

  const hasMultipleImages = productImages.length > 1;
  const isOutOfStock = stockQuantity <= 0;
  const isLowStock =
    item?.stockAlertQuantity > 0 && stockQuantity <= item.stockAlertQuantity;
  const rating = item.rating ? Number(item.rating) : 4.7;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  const hasVariants = Boolean(item?.hasVariants);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isHovered) {
      setHasUserNavigated(false);
      setActiveIndex(0);
    }
  }, [isHovered]);

  // ============================================================
  // IMAGE DISPLAY LOGIC — clean crossfade, no blank gaps
  // ============================================================
  const displayIndex =
    isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
      ? 1
      : activeIndex;

  const currentImage =
    imageErrors[displayIndex]
      ? '/placeholder-product.jpg'
      : productImages[displayIndex] || productImages[0];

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

  const handleRemove = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRemoving(true);
    await onRemove(item._id);
    setIsRemoving(false);
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCart) {
      onViewCart(e);
      return;
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    setCartStatusLoading(true);
    await onAddToCart(productId);
    setCartStatusLoading(false);
  };

  /* ---------- BUY NOW (with cart-choice modal) ---------- */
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

      const res = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 })
      });
      const data = await res.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);

        window.dispatchEvent(new Event('cart-update'));

        sessionStorage.setItem(
          'buyNow',
          JSON.stringify({
            productId,
            productName,
            productSlug,
            ts: Date.now()
          })
        );

        toast.success('Redirecting to checkout...', { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(
          productId
        )}&buyNowMode=${mode}`;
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

  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();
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

      const res = await fetch(`${API_URL}/api/cart`, { headers });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.error || 'Failed to check your cart', { id: toastId });
        return;
      }

      if (data.sessionId && !token)
        localStorage.setItem('cartSessionId', data.sessionId);

      toast.dismiss(toastId);

      // If cart already has items → ask the user how to proceed
      if (data.data?.items?.length > 0) {
        setShowBuyNowChoice(true);
        return;
      }

      // Otherwise → straight to checkout with only this product
      await completeBuyNow('only');
    } catch (error) {
      console.error('Buy now cart check error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(
      hasVariants
        ? `/product/${productSlug}#variants`
        : `/product/${productSlug}`
    );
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
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHasUserNavigated(false);
        setActiveIndex(0);
      }}
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3">
        {/* Discount badge */}
        {discountPercent > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
            -{discountPercent}%
          </span>
        )}

        {/* Floating action icons */}
        <div
          className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
        >
          <button
            type="button"
            onClick={handleRemove}
            disabled={isRemoving}
            aria-label="Remove from wishlist"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
          >
            {isRemoving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Heart
                size={13}
                className="fill-[#e84b5d] text-[#e84b5d]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={handleViewDetails}
            aria-label="Quick view"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#2F686E]"
          >
            <Eye size={13} />
          </button>
        </div>

        {/* Out of stock */}
        {isOutOfStock && (
          <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
            <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
              Out of Stock
            </span>
          </div>
        )}

        {/* Low stock */}
        {!isOutOfStock && isLowStock && (
          <span className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-1 text-[9px] font-semibold text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
            Only {stockQuantity} left
          </span>
        )}

        {/* Image */}
        <Link href={`/product/${productSlug}`}>
          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#f9f6ef] sm:h-40">
            <img
              key={displayIndex}
              src={currentImage}
              alt={productName}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                isHovered ? 'scale-105' : 'scale-100'
              }`}
              onError={() => {
                setImageErrors((prev) => ({ ...prev, [displayIndex]: true }));
              }}
            />

            {hasMultipleImages && (
              <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={(e) => changeImage(e, 'prev')}
                  aria-label="Previous image"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#2F686E] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={(e) => changeImage(e, 'next')}
                  aria-label="Next image"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#2F686E] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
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
            <h3
              className="truncate text-xs font-bold text-[#354538] sm:text-sm"
              style={{ fontFamily: FONT_HEADING }}
              title={productName}
            >
              {truncateText(productName, 60)}
            </h3>
          </Link>

          {/* Rating */}
          <div className="mt-1 flex items-center justify-center gap-1">
            <div className="flex text-[#efbd43]">{renderStars()}</div>
            <span className="text-[9px] text-gray-400">
              ({rating.toFixed(1)})
            </span>
          </div>

          {/* Price */}
          <div className="mt-2 flex items-center justify-center gap-2">
            <span
              className="text-sm font-extrabold text-[#354538]"
              style={{ fontFamily: FONT_BODY }}
            >
              Tk. {formatPrice(currentPrice)}
            </span>
            {discountPercent > 0 && (
              <span className="text-[10px] text-gray-400 line-through">
                Tk. {formatPrice(regularPrice)}
              </span>
            )}
          </div>

          {/* Actions — teal buttons (#2F686E) */}
          <div className="mt-3 flex items-center gap-1.5">
            {hasVariants ? (
              <button
                type="button"
                onClick={handleViewDetails}
                disabled={isOutOfStock}
                aria-label="Select variant"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2F686E] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#25565c] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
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
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2F686E] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#25565c] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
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
                  aria-label={isInCart ? 'View in cart' : 'Add to cart'}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isInCart
                      ? 'bg-[#2B7D4A] text-white'
                      : 'border border-[#2F686E]/30 bg-white text-[#2F686E] hover:border-[#2F686E]'
                  }`}
                >
                  {cartStatusLoading ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <ShoppingCart size={13} />
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Buy Now choice modal */}
        <BuyNowChoiceModal
          isOpen={showBuyNowChoice}
          product={{ productName }}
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
      </article>
    </motion.div>
  );
};

/* =========================================================
   MAIN WISHLIST PAGE
========================================================= */
export default function WishlistClient() {
  const router = useRouter();
  const [wishlist, setWishlist] = useState({ items: [], totalItems: 0 });
  const [loading, setLoading] = useState(true);
  const [isClearing, setIsClearing] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const fetchInProgress = useRef(false);

  const fetchWishlist = useCallback(async (silent = false) => {
    if (fetchInProgress.current) return;
    fetchInProgress.current = true;
    if (!silent) setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('wishlistSessionId');
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(`${API_URL}/api/wishlist`, { headers });
      const data = await response.json();
      if (data.success) setWishlist(data.data);
      else setWishlist({ items: [], totalItems: 0 });
    } catch (error) {
      console.error('Fetch wishlist error:', error);
      if (!silent) toast.error('Failed to load wishlist');
    } finally {
      fetchInProgress.current = false;
      if (!silent) setLoading(false);
    }
  }, []);

  const fetchCartStatus = useCallback(async () => {
    if (wishlist.items.length === 0) return;
    const productIds = wishlist.items.map((item) => item.productId);
    const token = localStorage.getItem('token');
    const sessionId = localStorage.getItem('cartSessionId');

    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    else if (sessionId) headers['x-session-id'] = sessionId;

    try {
      const response = await fetch(`${API_URL}/api/cart/check-status`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds })
      });
      const data = await response.json();
      if (data.success) setProductsInCart(data.data);
    } catch (error) {
      console.error('Error checking cart status:', error);
    }
  }, [wishlist.items]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    if (wishlist.items.length > 0) fetchCartStatus();
  }, [wishlist.items, fetchCartStatus]);

  useEffect(() => {
    const handleCartUpdate = () => fetchCartStatus();
    const handleWishlistUpdate = () => fetchWishlist(true);
    window.addEventListener('cart-update', handleCartUpdate);
    window.addEventListener('wishlist-update', handleWishlistUpdate);
    return () => {
      window.removeEventListener('cart-update', handleCartUpdate);
      window.removeEventListener('wishlist-update', handleWishlistUpdate);
    };
  }, [fetchWishlist, fetchCartStatus]);

  const addToCart = async (productId) => {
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
        body: JSON.stringify({ productId, quantity: 1 })
      });
      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        toast.success('Added to cart', { id: toastId });
        window.dispatchEvent(new Event('cart-update'));
        fetchCartStatus();
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    }
  };

  const removeFromWishlist = async (itemId) => {
    const previousWishlist = { ...wishlist };
    setWishlist((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item._id !== itemId),
      totalItems: prev.totalItems - 1
    }));

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('wishlistSessionId');
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(`${API_URL}/api/wishlist/${itemId}`, {
        method: 'DELETE',
        headers
      });
      const data = await response.json();

      if (data.success) {
        setWishlist(data.data);
        window.dispatchEvent(new Event('wishlist-update'));
        toast.success('Removed from wishlist');
      } else {
        setWishlist(previousWishlist);
        toast.error(data.error || 'Failed to remove item');
      }
    } catch (error) {
      console.error('Remove from wishlist error:', error);
      setWishlist(previousWishlist);
      toast.error('Failed to remove item');
    }
  };

  const clearWishlist = async () => {
    if (!confirm('Are you sure you want to clear your wishlist?')) return;
    setIsClearing(true);
    const previousWishlist = { ...wishlist };
    setWishlist({ items: [], totalItems: 0 });

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('wishlistSessionId');
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(`${API_URL}/api/wishlist`, {
        method: 'DELETE',
        headers
      });
      const data = await response.json();

      if (data.success) {
        window.dispatchEvent(new Event('wishlist-update'));
        toast.success('Wishlist cleared');
      } else {
        setWishlist(previousWishlist);
        toast.error(data.error || 'Failed to clear wishlist');
      }
    } catch (error) {
      console.error('Clear wishlist error:', error);
      setWishlist(previousWishlist);
      toast.error('Failed to clear wishlist');
    } finally {
      setIsClearing(false);
    }
  };

  const viewCart = (e) => {
    e.stopPropagation();
    router.push('/cart');
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div
          className="min-h-screen pt-20"
          style={{ background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 30%, ${SKY_DEEP} 70%, #EAF6FC 100%)` }}
        >
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin" style={{ color: BRAND }} />
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const hasItems = wishlist?.items?.length > 0;

  return (
    <>
      <Navbar />

      {/* PAGE WRAPPER — playful kid-friendly gradient */}
      <main
        className="min-h-screen -mt-36 relative overflow-clip"
        style={{
          fontFamily: FONT_BODY,
          background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 18%, ${MINT_GLOW} 42%, ${SUNNY_GLOW} 68%, ${PEACH_GLOW} 88%, #EAF6FC 100%)`
        }}
      >
        {/* Floating toy decorations */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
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
                ease: 'easeInOut'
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
              className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="h-px w-6" style={{ backgroundColor: BRAND }} />
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                    style={{ color: BRAND, fontFamily: FONT_BODY }}
                  >
                    Saved Collection
                  </span>
                </div>

                <h1
                  className="text-[28px] sm:text-[34px] md:text-[42px] leading-[1.05] tracking-[-0.02em] font-bold"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                >
                  Your{' '}
                  <span style={{ color: BRAND }}>Wishlist</span>
                </h1>

                {hasItems && (
                  <p
                    className="mt-2 text-[13px]"
                    style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                  >
                    {wishlist.totalItems}{' '}
                    {wishlist.totalItems === 1 ? 'item' : 'items'} saved for later
                  </p>
                )}
              </div>

              {hasItems && (
                <button
                  onClick={clearWishlist}
                  disabled={isClearing}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 disabled:opacity-50 hover:scale-105"
                  style={{
                    fontFamily: FONT_BODY,
                    color: '#e84b5d',
                    backgroundColor: 'white',
                    border: '1px solid rgba(232,75,93,0.3)',
                    boxShadow: '0 2px 8px rgba(232,75,93,0.12)'
                  }}
                >
                  {isClearing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                  )}
                  Clear All
                </button>
              )}
            </motion.div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="relative pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
            {!hasItems ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border bg-white/85 backdrop-blur-sm px-6 py-16 sm:py-20 text-center"
                style={{ borderColor: BORDER }}
              >
                <div
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border shadow-sm"
                  style={{ backgroundColor: BRAND_LIGHT, borderColor: `${BRAND}33` }}
                >
                  <Heart
                    className="h-7 w-7"
                    style={{ color: BRAND }}
                    strokeWidth={1.8}
                  />
                </div>

                <h2
                  className="text-[22px] sm:text-[28px] leading-tight tracking-[-0.02em] font-bold mb-2"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                >
                  Nothing saved{' '}
                  <span style={{ color: BRAND }}>yet</span>
                </h2>

                <p
                  className="text-[13px] sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed"
                  style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                >
                  Tap the heart on any product to save it here for later. Your
                  favorite toys will be waiting right here!
                </p>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 shadow-md"
                  style={{
                    backgroundColor: BRAND,
                    fontFamily: FONT_BODY,
                    boxShadow: `0 8px 22px -6px ${BRAND}88`
                  }}
                >
                  <Sparkles className="w-4 h-4" strokeWidth={2} />
                  Explore Collection
                </Link>
              </motion.div>
            ) : (
              <>
                {/* Section label */}
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
                    style={{ color: BRAND, fontFamily: FONT_BODY }}
                  >
                    Saved Pieces
                  </span>
                  <span className="h-px flex-1" style={{ backgroundColor: `${BRAND}33` }} />
                </div>

                {/* GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                  <AnimatePresence mode="popLayout">
                    {wishlist.items.map((item) => (
                      <WishlistCard
                        key={item._id}
                        item={item}
                        router={router}
                        onRemove={removeFromWishlist}
                        isInCart={productsInCart[item.productId] || false}
                        onAddToCart={addToCart}
                        onViewCart={viewCart}
                      />
                    ))}
                  </AnimatePresence>
                </div>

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
                        <Truck className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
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
                        <ShieldCheck className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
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
                        <RotateCcw className="h-4 w-4" style={{ color: BRAND }} strokeWidth={1.8} />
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

      <Footer />
      <WhatsAppButton />
    </>
  );
}