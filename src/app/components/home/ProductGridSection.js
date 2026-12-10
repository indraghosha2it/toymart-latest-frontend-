
// 'use client';

// import { useState, useEffect, useCallback, useRef } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   ShoppingBag,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
//   Star,
//   AlertTriangle,
//   Heart,
//   Eye
// } from 'lucide-react';
// import { toast } from 'sonner';
// import CartSidebar from '../CartSidebar';

// // ============================================================
// // Font Constants
// // ============================================================
// const FONT_FAMILY = "'Raleway', 'Inter', sans-serif";

// // ============================================================
// // Helpers
// // ============================================================
// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const truncateText = (text, limit = 25) => {
//   if (!text) return '';
//   if (text.length <= limit) return text;
//   return text.substring(0, limit) + '...';
// };

// const formatPrice = (price) => {
//   return price ? price.toFixed(0) : '0';
// };

// // ============================================================
// // Product Card — Matching Featured Design (white/black/red)
// // ============================================================
// const ProductCard = ({
//   product,
//   isInCart: propIsInCart,
//   onCartStatusChange,
//   onViewInCart,
// }) => {
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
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
//       typeof product.image === 'string'
//         ? product.image
//         : product.image?.url || '',
//     ].filter(Boolean);
//   }
//   if (productImages.length === 0) {
//     productImages = ['/placeholder-product.jpg'];
//   }

//   const hasHoverImage = productImages.length > 1;
//   const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
//   const currentPrice =
//     discountPrice > 0 && discountPrice < regularPrice
//       ? discountPrice
//       : regularPrice;
//   const originalPrice = regularPrice;

//   const isLowStock =
//     product?.stockAlertQuantity > 0 && stockQuantity <= product.stockAlertQuantity;
//   const isOutOfStock = stockQuantity <= 0;

//   const rating = product?.rating ? Number(product.rating) : 4.7;
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating - fullStars >= 0.5;
//   const hasMultipleImages = productImages.length > 1;

//   // ----------------------------------------------------------------
//   // Wishlist
//   // ----------------------------------------------------------------
//   // useEffect(() => {
//   //   if (typeof window === 'undefined') return;
//   //   try {
//   //     const liked = JSON.parse(localStorage.getItem('wishlist') || '[]');
//   //     setIsLiked(liked.includes(productId));
//   //   } catch (_) {}
//   // }, [productId]);

//     // ----------------------------------------------------------------
//   // Wishlist — fetch current state from API
//   // ----------------------------------------------------------------
//   useEffect(() => {
//     const fetchWishlistState = async () => {
//       if (!productId || productId === 'unknown') return;

//       try {
//         const token = localStorage.getItem('token');
//         const sessionId = localStorage.getItem('wishlistSessionId');

//         if (!token && !sessionId) return; // no session yet → not liked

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

//   // const handleToggleLike = (e) => {
//   //   e.preventDefault();
//   //   e.stopPropagation();
//   //   setLikedLoading(true);

//   //   try {
//   //     const liked = JSON.parse(localStorage.getItem('wishlist') || '[]');
//   //     let updated;
//   //     if (liked.includes(productId)) {
//   //       updated = liked.filter((id) => id !== productId);
//   //       setIsLiked(false);
//   //       toast.success('Removed from wishlist');
//   //     } else {
//   //       updated = [...liked, productId];
//   //       setIsLiked(true);
//   //       toast.success('Added to wishlist');
//   //     }
//   //     localStorage.setItem('wishlist', JSON.stringify(updated));
//   //     window.dispatchEvent(new Event('wishlist-update'));
//   //   } catch (error) {
//   //     toast.error('Failed to update wishlist');
//   //   } finally {
//   //     setLikedLoading(false);
//   //   }
//   // };

//     const handleToggleLike = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     if (likedLoading) return;
//     setLikedLoading(true);

//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('wishlistSessionId');

//       // Generate a guest session if none exists
//       if (!token && !sessionId) {
//         sessionId = `wish_session_${Date.now()}_${Math.random()
//           .toString(36)
//           .substr(2, 9)}`;
//         localStorage.setItem('wishlistSessionId', sessionId);
//       }

//       const headers = { 'Content-Type': 'application/json' };
//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//       } else {
//         headers['x-session-id'] = sessionId;
//       }

//       const response = await fetch('http://localhost:5000/api/wishlist', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         // Save returned sessionId (first-time guests)
//         if (data.sessionId && !token) {
//           localStorage.setItem('wishlistSessionId', data.sessionId);
//         }

//         const nowLiked = data.isInWishlist;
//         setIsLiked(nowLiked);

//         toast.success(
//           nowLiked ? 'Added to wishlist' : 'Removed from wishlist'
//         );

//         // ✅ Notify Navbar to refetch count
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

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     setIsInCart(propIsInCart || false);
//   }, [propIsInCart]);

//   useEffect(() => {
//     if (!isHovered) {
//       setHasUserNavigated(false);
//       setActiveIndex(0);
//     }
//   }, [isHovered]);

//   const nextImage = (e) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     if (hasMultipleImages) {
//       setActiveIndex((prev) => (prev + 1) % productImages.length);
//       setHasUserNavigated(true);
//     }
//   };

//   const prevImage = (e) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     if (hasMultipleImages) {
//       setActiveIndex(
//         (prev) => (prev - 1 + productImages.length) % productImages.length
//       );
//       setHasUserNavigated(true);
//     }
//   };

//   const goToImage = (e, index) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     setActiveIndex(index);
//     setHasUserNavigated(true);
//   };

//   const handleImageError = (index) => {
//     setImageErrors((prev) => ({ ...prev, [index]: true }));
//   };

//   const getCurrentImage = () => {
//     if (isHovered && hasHoverImage && !isMobile && !hasUserNavigated) {
//       const hoverIndex = 1;
//       const image = productImages[hoverIndex] || productImages[0];
//       if (imageErrors[hoverIndex]) {
//         return productImages[0] || '/placeholder-product.jpg';
//       }
//       return image;
//     }
//     const image = productImages[activeIndex] || productImages[0];
//     if (imageErrors[activeIndex]) {
//       return '/placeholder-product.jpg';
//     }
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

//       if (token) {
//         headers.Authorization = `Bearer ${token}`;
//       } else if (sessionId) {
//         headers['x-session-id'] = sessionId;
//       }

//       const response = await fetch('http://localhost:5000/api/cart', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         if (data.sessionId && !token) {
//           localStorage.setItem('cartSessionId', data.sessionId);
//         }
//         toast.success('Added to cart!', { id: toastId });
//         setIsInCart(true);
//         if (onCartStatusChange) onCartStatusChange(productId, true);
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
//     window.location.href = `/product/${productSlug}`;
//   };

//   const renderStars = () => {
//     const stars = [];
//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star key={i} className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current text-yellow-400" />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(
//           <div key={i} className="relative h-2.5 w-2.5 sm:h-3 sm:w-3">
//             <Star className="absolute h-2.5 w-2.5 sm:h-3 sm:w-3 text-gray-200" />
//             <div className="absolute left-0 top-0 h-2.5 w-2.5 sm:h-3 sm:w-3 w-1/2 overflow-hidden">
//               <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current text-yellow-400" />
//             </div>
//           </div>
//         );
//       } else {
//         stars.push(
//           <Star key={i} className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-gray-300" />
//         );
//       }
//     }
//     return stars;
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//     setHasUserNavigated(false);
//     setActiveIndex(0);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.4 }}
//       className="group w-full h-full"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={handleMouseLeave}
//     >
//       <Link href={`/product/${productSlug}`} className="block h-full">
//         <article
//           className="
//             relative flex h-full flex-col
//             bg-white
//             border border-gray-200
//             rounded-md
//             overflow-hidden
//             transition-all duration-300
//             hover:border-[#d92f45]
//             hover:shadow-[0_8px_24px_rgba(217,47,69,0.10)]
//           "
//         >
//           {/* PRODUCT IMAGE */}
//           <div className="relative w-full aspect-[0.79] overflow-hidden bg-[#fafafa]">
//             <Image
//               src={getCurrentImage()}
//               alt={productName}
//               fill
//               sizes="(max-width: 640px) 82vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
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

//             <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/[0.03]" />

//             {/* Top-right radial shade */}
//             <div
//               className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
//                 isMobile ? 'opacity-100' : isHovered ? 'opacity-100' : 'opacity-0'
//               }`}
//               style={{
//                 background:
//                   'radial-gradient(circle 130px at 100% 0%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.28) 35%, rgba(0,0,0,0.10) 65%, rgba(0,0,0,0) 100%)',
//               }}
//             />

//             {/* Discount Badge — Red */}
//             {discountPercent > 0 && (
//               <div className="absolute left-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#d92f45] text-white shadow-md">
//                 <span className="text-[10px] font-bold leading-none text-center">
//                   {discountPercent}%
//                   <br />
//                   OFF
//                 </span>
//               </div>
//             )}

//             {/* Out of Stock */}
//             {isOutOfStock && (
//               <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55">
//                 <span className="rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white">
//                   Out of Stock
//                 </span>
//               </div>
//             )}

//             {/* Low Stock */}
//             {!isOutOfStock && isLowStock && (
//               <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded bg-orange-500 px-2 py-1 text-[9px] font-medium text-white shadow-md">
//                 <AlertTriangle className="h-2.5 w-2.5" />
//                 <span className="hidden xs:inline">Only {stockQuantity} left</span>
//                 <span className="xs:hidden">{stockQuantity} left</span>
//               </div>
//             )}

//             {/* Hover action icons */}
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
//                   <Loader2 className={`animate-spin ${isInCart ? 'h-3.5 w-3.5' : 'h-5 w-5'}`} />
//                 ) : (
//                   <ShoppingBag className={isInCart ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
//                 )}
//               </button>

//               {/* View */}
//               <button
//                 type="button"
//                 onClick={handleViewDetails}
//                 aria-label="Quick view"
//                 className="group/btn flex items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-all duration-200 hover:scale-125"
//               >
//                 <Eye className="h-5 w-5 transition-colors duration-200 group-hover/btn:text-[#d92f45]" />
//               </button>
//             </div>

//             {/* Image navigation */}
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
//                   <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 text-white drop-shadow-md" />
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
//                   <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 text-white drop-shadow-md" />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* PRODUCT DETAILS */}
//           <div className="flex flex-1 flex-col px-3 pt-2 pb-3">
//             <h3
//               className="
//                 min-h-[42px]
//                 text-[14px]
//                 font-normal
//                 leading-[1.35]
//                 text-[#1a1a1a]
//                 sm:text-[15px]
//                 lg:text-[16px]
//                 line-clamp-2
//               "
//               style={{ fontFamily: FONT_FAMILY }}
//               title={productName}
//             >
//               {truncateText(productName, 60)}
//             </h3>

//             <div className="mt-0.5 flex items-center gap-1">
//               <div className="flex items-center gap-0.5">{renderStars()}</div>
//               <span
//                 className="text-[11px] font-normal text-gray-600"
//                 style={{ fontFamily: FONT_FAMILY }}
//               >
//                 {rating.toFixed(1)}
//               </span>
//             </div>

//             <div className="mt-1 flex items-center justify-between gap-2">
//               <p
//                 className="text-[15px] font-semibold text-[#1a1a1a] sm:text-[16px]"
//                 style={{ fontFamily: FONT_FAMILY }}
//               >
//                 Tk. {formatPrice(currentPrice)}
//                 {discountPercent > 0 && (
//                   <span className="ml-2 text-[11px] font-normal text-gray-400 line-through">
//                     Tk. {formatPrice(originalPrice)}
//                   </span>
//                 )}
//               </p>

//               {/* Price row cart icon */}
//               <button
//                 type="button"
//                 onClick={handleAddToCart}
//                 disabled={isOutOfStock || cartStatusLoading}
//                 aria-label={isInCart ? 'View in cart' : 'Add to cart'}
//                 className={`
//                   flex shrink-0 items-center justify-center
//                   transition-all duration-200
//                   hover:scale-110
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                   ${isInCart
//                     ? 'h-8 w-8 rounded-full bg-[#d92f45] text-white shadow-md'
//                     : isOutOfStock
//                     ? 'h-9 w-9 text-gray-300'
//                     : 'h-9 w-9 text-[#d92f45] hover:text-[#b82238]'
//                   }
//                 `}
//               >
//                 {cartStatusLoading ? (
//                   <Loader2 className={`animate-spin ${isInCart ? 'h-4 w-4' : 'h-5 w-5'}`} />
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
//     </motion.div>
//   );
// };

// // ============================================================
// // Main Product Grid Section
// // ============================================================
// export default function ProductGridSection({
//   title,
//   description,
//   products = [],
//   itemsPerRow = 6,
//   showViewAll = true,
//   viewAllLink = '/products',
//   sectionBadge = 'Products',
// }) {
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const sliderRef = useRef(null);
//   const containerRef = useRef(null);

//   // Mobile scroll state
//   const [mobileStartIndex, setMobileStartIndex] = useState(0);
//   const mobileItemsPerView = 2;

//   // ------------------------------------------------------------
//   // Mobile detection
//   // ------------------------------------------------------------
//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     setMobileStartIndex(0);
//   }, [products]);

//   // ------------------------------------------------------------
//   // Cart status
//   // ------------------------------------------------------------
//   const checkCartStatus = async (productsList) => {
//     if (!productsList || productsList.length === 0) return;

//     const productIds = productsList.map((p) => p._id || p.id).filter(Boolean);
//     if (productIds.length === 0) return;

//     const token = localStorage.getItem('token');
//     const sessionId = localStorage.getItem('cartSessionId');

//     const headers = {};
//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//     } else if (sessionId) {
//       headers['x-session-id'] = sessionId;
//     } else {
//       const emptyCartStatus = {};
//       productIds.forEach((id) => (emptyCartStatus[id] = false));
//       setProductsInCart(emptyCartStatus);
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:5000/api/cart/check-status', {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });

//       const data = await response.json();
//       if (data.success) {
//         setProductsInCart(data.data);
//       } else {
//         const emptyCartStatus = {};
//         productIds.forEach((id) => (emptyCartStatus[id] = false));
//         setProductsInCart(emptyCartStatus);
//       }
//     } catch (error) {
//       console.error('Error checking cart status:', error);
//       const emptyCartStatus = {};
//       productIds.forEach((id) => (emptyCartStatus[id] = false));
//       setProductsInCart(emptyCartStatus);
//     }
//   };

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (products.length > 0) checkCartStatus(products);
//     };

//     window.addEventListener('cart-update', handleCartUpdate);
//     return () => {
//       window.removeEventListener('cart-update', handleCartUpdate);
//     };
//   }, [products]);

//   useEffect(() => {
//     if (products.length > 0) checkCartStatus(products);
//   }, [products]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   const openCartSidebar = () => setIsCartOpen(true);
//   const closeCartSidebar = () => setIsCartOpen(false);

//   if (!products || products.length === 0) return null;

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

//   // 6 columns on xl, 4 on lg, 3 on md, 2 on mobile
//   const gridCols =
//     'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6';

//   const showMobilePrev = mobileStartIndex > 0;
//   const showMobileNext = mobileStartIndex + mobileItemsPerView < products.length;

//   return (
//     <>
//       <section className="w-full bg-white py-6 sm:py-8 md:py-12" ref={containerRef}>
//         <div className="mx-auto w-full max-w-[1450px] px-3 sm:px-4 lg:px-8">

//           {/* SECTION HEADER */}
//           <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
//             <div>
//               <h2
//                 className="text-xl sm:text-2xl md:text-3xl font-light text-[#1a1a1a] tracking-tight leading-[1.1]"
//                 style={{ fontFamily: FONT_FAMILY }}
//               >
//                 {title || 'Our Products'}
//               </h2>
//               {description && (
//                 <p
//                   className="text-[11px] sm:text-xs md:text-sm text-gray-500 mt-1"
//                   style={{ fontFamily: FONT_FAMILY }}
//                 >
//                   {description}
//                 </p>
//               )}
//               <div className="mt-2 h-[2px] w-12 bg-[#d92f45]" />
//             </div>
//           </div>

//           {/* PRODUCTS CAROUSEL WITH ARROWS */}
//           <div className="relative">

//             {/* LEFT ARROW */}
//             {totalPages > 1 && (
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 disabled={currentIndex === 0}
//                 aria-label="Previous products"
//                 className={`
//                   absolute left-0 top-1/2 -translate-y-1/2 z-10
//                   hidden md:flex
//                   items-center justify-center
//                   -ml-8
//                   w-8 h-8 rounded-full
//                   bg-white border border-[#d92f45]/30 shadow-md
//                   transition-all duration-200
//                   ${currentIndex > 0
//                     ? 'cursor-pointer hover:bg-[#d92f45] hover:text-white hover:border-[#d92f45]'
//                     : 'opacity-40 cursor-not-allowed'
//                   }
//                 `}
//               >
//                 <ChevronLeft className="w-4 h-4" />
//               </button>
//             )}

//             {/* DESKTOP GRID — 6 per page */}
//             <div className="hidden md:block">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={currentIndex}
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -20 }}
//                   transition={{ duration: 0.4 }}
//                   className={`grid ${gridCols} gap-3 sm:gap-4`}
//                 >
//                   {currentProducts.map((product) => {
//                     const productId = product._id || product.id;
//                     return (
//                       <ProductCard
//                         key={productId}
//                         product={product}
//                         isInCart={productsInCart[productId] || false}
//                         onCartStatusChange={onCartStatusChange}
//                         onViewInCart={openCartSidebar}
//                       />
//                     );
//                   })}
//                 </motion.div>
//               </AnimatePresence>
//             </div>

//             {/* MOBILE GRID */}
//             <div className="md:hidden">
//               <div className="flex gap-3 overflow-hidden">
//                 {mobileVisibleProducts.map((product) => {
//                   const productId = product._id || product.id;
//                   return (
//                     <div key={productId} className="w-[48%] flex-shrink-0">
//                       <ProductCard
//                         product={product}
//                         isInCart={productsInCart[productId] || false}
//                         onCartStatusChange={onCartStatusChange}
//                         onViewInCart={openCartSidebar}
//                       />
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* RIGHT ARROW */}
//             {totalPages > 1 && (
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 disabled={currentIndex === totalPages - 1}
//                 aria-label="Next products"
//                 className={`
//                   absolute right-0 top-1/2 -translate-y-1/2 z-10
//                   hidden md:flex
//                   items-center justify-center
//                   w-8 h-8 rounded-full
//                   bg-white border border-[#d92f45]/30 shadow-md
//                   -mr-8
//                   transition-all duration-200
//                   ${currentIndex < totalPages - 1
//                     ? 'cursor-pointer hover:bg-[#d92f45] hover:text-white hover:border-[#d92f45]'
//                     : 'opacity-40 cursor-not-allowed'
//                   }
//                 `}
//               >
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {/* DESKTOP DOTS */}
//           {totalPages > 1 && (
//             <div className="hidden md:flex items-center justify-center mt-8 gap-2">
//               {Array.from({ length: totalPages }).map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentIndex(index)}
//                   aria-label={`Go to page ${index + 1}`}
//                   className={`rounded-full transition-all duration-300 ${
//                     index === currentIndex
//                       ? 'w-6 h-[6px] bg-[#d92f45]'
//                       : 'w-[6px] h-[6px] bg-[#d92f45]/30 hover:bg-[#d92f45]/60'
//                   }`}
//                 />
//               ))}
//             </div>
//           )}

//           {/* MOBILE ARROWS + DOTS */}
//           {isMobile && products.length > mobileItemsPerView && (
//             <div className="flex items-center justify-center gap-4 mt-4 md:hidden">
//               <button
//                 onClick={handleMobilePrev}
//                 disabled={!showMobilePrev}
//                 className={`
//                   flex items-center justify-center
//                   w-8 h-8
//                   transition-all duration-200
//                   text-[#d92f45]
//                   ${showMobilePrev ? 'hover:text-[#b82238]' : 'opacity-30 cursor-not-allowed'}
//                 `}
//                 aria-label="Previous products"
//               >
//                 <ChevronLeft className="w-5 h-5" />
//               </button>

//               <div className="flex items-center gap-1.5">
//                 {Array.from({
//                   length: Math.ceil(products.length / mobileItemsPerView),
//                 }).map((_, index) => {
//                   const isActive =
//                     Math.floor(mobileStartIndex / mobileItemsPerView) === index;
//                   return (
//                     <button
//                       key={index}
//                       onClick={() => {
//                         const newStart = index * mobileItemsPerView;
//                         setMobileStartIndex(
//                           Math.min(newStart, products.length - mobileItemsPerView)
//                         );
//                       }}
//                       aria-label={`Go to page ${index + 1}`}
//                       className={`rounded-full transition-all duration-300 ${
//                         isActive
//                           ? 'w-5 h-[5px] bg-[#d92f45]'
//                           : 'w-[5px] h-[5px] bg-[#d92f45]/30 hover:bg-[#d92f45]/60'
//                       }`}
//                     />
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={handleMobileNext}
//                 disabled={!showMobileNext}
//                 className={`
//                   flex items-center justify-center
//                   w-8 h-8
//                   transition-all duration-200
//                   text-[#d92f45]
//                   ${showMobileNext ? 'hover:text-[#b82238]' : 'opacity-30 cursor-not-allowed'}
//                 `}
//                 aria-label="Next products"
//               >
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             </div>
//           )}
//         </div>
//       </section>

//       <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />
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
  CheckCircle,
   Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import CartSidebar from '../CartSidebar';

const API_URL = 'http://localhost:5000';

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

  const handleBuyNow = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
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
        window.location.href = `/checkout?buyNow=${productId}`;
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

  const handleViewDetails = (event) => {
    event.preventDefault();
    event.stopPropagation();
    window.location.href = `/product/${productSlug}`;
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
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] shadow-[0_2px_8px_rgba(120,90,40,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#e3d5bf] hover:shadow-[0_18px_40px_-12px_rgba(50,121,183,0.18),0_8px_20px_-8px_rgba(120,90,40,0.12)]">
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
              <AlertTriangle className="h-2.5 w-2.5" /> {stockQuantity} left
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
            {product?.reviewCount > 0 && (
              <span className="text-[10px] text-gray-400">
                ({product.reviewCount})
              </span>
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

    {/* BUY NOW */}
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

    {/* CART */}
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

  </div>
</div>

        </div>
      </article>
    </div>
  );
}

// ============================================================
// Main ProductGridSection
// ============================================================
export default function ProductGridSection({
  title,
  description,
  products = [],
  itemsPerRow = 6,
  viewAllLink,
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [productsInCart, setProductsInCart] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  const [mobileStartIndex, setMobileStartIndex] = useState(0);
  const mobileItemsPerView = 2;

  // Mobile detection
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
    } catch (error) {
      console.error('Error checking cart status:', error);
      const empty = {};
      productIds.forEach((id) => (empty[id] = false));
      setProductsInCart(empty);
    }
  };

  useEffect(() => {
    const handleCartUpdate = () => {
      if (products.length > 0) checkCartStatus(products);
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [products]);

  useEffect(() => {
    if (products.length > 0) checkCartStatus(products);
  }, [products]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  if (!products || products.length === 0) return null;

  const totalPages = Math.ceil(products.length / itemsPerRow);
  const currentProducts = products.slice(
    currentIndex * itemsPerRow,
    (currentIndex + 1) * itemsPerRow
  );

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

  const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6';

  const showMobilePrev = mobileStartIndex > 0;
  const showMobileNext = mobileStartIndex + mobileItemsPerView < products.length;

  return (
    <>
      <section className="w-full bg-white py-4 sm:py-5 md:py-7" ref={containerRef}>
        <div className="mx-auto w-full max-w-[1450px] px-3 sm:px-4 lg:px-8">
          {/* HEADER — compact, View All only when viewAllLink provided */}
          <div className="flex items-end justify-between gap-3 mb-3 sm:mb-4">
            <div>
              <h2 className="text-[20px] font-extrabold tracking-tight text-[#172b42] sm:text-[24px]">
                {title || 'Our Products'}
              </h2>
              {description && (
                <p className="mt-0.5 text-[11px] text-[#626b75] sm:text-xs">
                  {description}
                </p>
              )}
            </div>
            {viewAllLink && (
              <Link
                href={viewAllLink}
                className="shrink-0 pb-1 text-[11px] font-semibold text-[#d94b75] transition hover:text-[#ad3159] sm:text-xs"
              >
                View All <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>

          <div className="relative">
            {/* LEFT ARROW */}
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

            {/* DESKTOP GRID */}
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

            {/* MOBILE GRID */}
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

            {/* RIGHT ARROW */}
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
          </div>

          {/* DESKTOP DOTS */}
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

          {/* MOBILE ARROWS + DOTS */}
          {isMobile && products.length > mobileItemsPerView && (
            <div className="flex items-center justify-center gap-4 mt-3 md:hidden">
              <button
                onClick={handleMobilePrev}
                disabled={!showMobilePrev}
                className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30`}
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
                className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dccb] bg-white text-gray-600 shadow-sm transition hover:bg-[#3279B7] hover:text-white disabled:opacity-30`}
                aria-label="Next products"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}