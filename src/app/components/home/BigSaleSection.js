
// 'use client';

// import { useState, useEffect, useCallback } from 'react';
// import Link from 'next/link';
// import { motion, useReducedMotion } from 'framer-motion';
// import {
//   ShoppingBag,
//   Loader2,
//   ShoppingCart,
//   ChevronLeft,
//   ChevronRight,
// } from 'lucide-react';
// import { toast } from 'sonner';
// import CartSidebar from '../CartSidebar';

// // Font constants
// const FONT_FAMILY = "'Raleway', 'Inter', sans-serif";
// const FONT_FAMILY_PLAYFAIR = "'Playfair Display', 'Georgia', serif";

// // Design tokens
// const INK = '#17130F';
// const IVORY = '#F8F5EF';
// const STONE = '#EFEAE0';
// const RED = '#D92F45';

// const calculateDiscountPercentage = (regularPrice, discountPrice) => {
//   if (regularPrice && discountPrice && discountPrice < regularPrice) {
//     return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
//   }
//   return 0;
// };

// const formatPrice = (price) => (price ? price.toFixed(0) : '0');

// // ============================================================
// // SALE BANNER
// // Reduced sizes on mobile + no gap above
// // ============================================================
// function SaleBannerCompact({ maxDiscount }) {
//   const prefersReducedMotion = useReducedMotion();
//   const discount =
//     maxDiscount && maxDiscount > 0 ? Math.round(maxDiscount) : 40;

//   return (
//     <section className="flex h-full w-full items-center justify-center py-2 sm:py-4 lg:py-6 -mt-8 md:-mt-10">
//       <motion.div
//         className="mx-auto flex w-full max-w-[320px] flex-col items-center px-2 sm:max-w-[380px] sm:px-3 lg:max-w-[420px]"
//         animate={
//           prefersReducedMotion
//             ? { scale: 1 }
//             : {
//                 scale: [1, 1.05, 1],
//               }
//         }
//         transition={
//           prefersReducedMotion
//             ? { duration: 0 }
//             : {
//                 duration: 3.5,
//                 ease: 'easeInOut',
//                 repeat: Infinity,
//                 repeatType: 'loop',
//               }
//         }
//       >
//         {/* SALE */}
//         <h2
//           className="mb-2 font-serif text-[30px] leading-none tracking-[-1.5px] text-black sm:mb-3 sm:text-[44px] lg:mb-4 lg:text-[60px]"
//           style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//         >
//           SALE
//         </h2>

//         {/* MAIN SALE BOX */}
//         <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
//           {/* MAIN CONTENT */}
//           <div className="flex w-full">
//             {/* UPTO — BLACK */}
//             <div className="flex h-[64px] w-[57%] items-center justify-center bg-black sm:h-[95px] lg:h-[130px]">
//               <span
//                 className="font-serif text-[34px] font-bold leading-none tracking-[-2px] text-white sm:text-[52px] sm:tracking-[-3px] lg:text-[78px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 UPTO
//               </span>
//             </div>

//             {/* 40% OFF */}
//             <div className="relative flex h-[64px] w-[43%] items-center justify-center overflow-hidden border border-black bg-white sm:h-[95px] lg:h-[130px]">
//               <span
//                 className="relative z-10 font-serif text-[40px] font-bold leading-none tracking-[-3px] text-[#cf2029] sm:text-[62px] sm:tracking-[-5px] lg:text-[92px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 {discount}
//               </span>

//               <span
//                 className="relative z-20 -ml-1 self-start pt-0.5 font-serif text-[20px] font-bold leading-none text-[#202020] sm:-ml-1.5 sm:pt-1 sm:text-[30px] lg:text-[46px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 %
//               </span>

//               <span
//                 className="absolute bottom-[4px] right-[5px] z-20 font-serif text-[11px] font-bold leading-none text-[#202020] sm:bottom-[6px] sm:right-[8px] sm:text-[17px] lg:bottom-[10px] lg:right-[13px] lg:text-[26px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 OFF
//               </span>
//             </div>
//           </div>

//           {/* REFLECTION */}
//           <div
//             className="pointer-events-none flex w-full origin-top scale-y-[-1] opacity-[0.14]"
//             style={{
//               maskImage:
//                 'linear-gradient(to bottom, black 0%, transparent 75%)',
//               WebkitMaskImage:
//                 'linear-gradient(to bottom, black 0%, transparent 75%)',
//             }}
//           >
//             <div className="flex h-[64px] w-[57%] items-center justify-center bg-gradient-to-b from-gray-300 to-white sm:h-[95px] lg:h-[130px]">
//               <span
//                 className="font-serif text-[34px] font-bold leading-none tracking-[-2px] text-white sm:text-[52px] sm:tracking-[-3px] lg:text-[78px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 UPTO
//               </span>
//             </div>

//             <div className="relative flex h-[64px] w-[43%] items-center justify-center overflow-hidden bg-white sm:h-[95px] lg:h-[130px]">
//               <span
//                 className="font-serif text-[40px] font-bold leading-none tracking-[-3px] text-[#cf2029] sm:text-[62px] sm:tracking-[-5px] lg:text-[92px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 {discount}
//               </span>

//               <span
//                 className="-ml-1 self-start pt-0.5 font-serif text-[20px] font-bold leading-none text-[#202020] sm:-ml-1.5 sm:pt-1 sm:text-[30px] lg:text-[46px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 %
//               </span>

//               <span
//                 className="absolute bottom-[4px] right-[5px] font-serif text-[11px] font-bold leading-none text-[#202020] sm:bottom-[6px] sm:right-[8px] sm:text-[17px] lg:bottom-[10px] lg:right-[13px] lg:text-[26px]"
//                 style={{ fontFamily: FONT_FAMILY_PLAYFAIR }}
//               >
//                 OFF
//               </span>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }

// // ============================================================
// // PRODUCT CARD (unchanged)
// // ============================================================
// const OfferProductCard = ({
//   product,
//   isInCart: propIsInCart,
//   onCartStatusChange,
//   onViewInCart,
//   index,
// }) => {
//   const [cartStatusLoading, setCartStatusLoading] = useState(false);
//   const [isInCart, setIsInCart] = useState(propIsInCart || false);
//   const [isHovered, setIsHovered] = useState(false);
//   const prefersReducedMotion = useReducedMotion();
//   const discountPercent = calculateDiscountPercentage(
//     product.regularPrice,
//     product.discountPrice
//   );
//   const productImage =
//     product.images?.[0]?.url ||
//     product.images?.[0] ||
//     'https://via.placeholder.com/400?text=Product';

//   useEffect(() => {
//     setIsInCart(propIsInCart || false);
//   }, [propIsInCart]);

//   const handleAddToCart = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     if (isInCart) {
//       onViewInCart();
//       return;
//     }

//     if (product.stockQuantity <= 0) {
//       toast.error('Product is out of stock!');
//       return;
//     }

//     setCartStatusLoading(true);
//     const toastId = toast.loading('Adding to bag...');

//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');

//       const headers = { 'Content-Type': 'application/json' };

//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }

//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//       } else if (sessionId) {
//         headers['x-session-id'] = sessionId;
//       }

//       const response = await fetch('http://localhost:5000/api/cart', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({ productId: product._id, quantity: 1 }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         if (data.sessionId && !token) {
//           localStorage.setItem('cartSessionId', data.sessionId);
//         }
//         toast.success('Added to bag!', { id: toastId });
//         setIsInCart(true);
//         if (onCartStatusChange) onCartStatusChange(product._id, true);
//         window.dispatchEvent(new Event('cart-update'));
//       } else {
//         toast.error(data.error || 'Failed to add to bag', { id: toastId });
//       }
//     } catch (error) {
//       console.error('Add to cart error:', error);
//       toast.error('Network error. Please try again.', { id: toastId });
//     } finally {
//       setCartStatusLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{
//         duration: prefersReducedMotion ? 0 : 0.45,
//         delay: prefersReducedMotion ? 0 : (index % 6) * 0.04,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="group relative aspect-[3/4] overflow-hidden rounded-[10px] sm:aspect-[4/5]"
//       style={{ backgroundColor: STONE }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <Link href={`/product/${product.slug || product._id}`} className="block h-full">
//         <img
//           src={productImage}
//           alt={product.productName}
//           className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
//           onError={(e) => {
//             e.target.onerror = null;
//             e.target.src = 'https://via.placeholder.com/400?text=Product';
//           }}
//           loading="lazy"
//         />

//         <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

//         {discountPercent > 0 && (
//           <div
//             className="absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border sm:h-9 sm:w-9"
//             style={{
//               borderColor: 'rgba(248,245,239,0.4)',
//               backgroundColor: 'rgba(23,19,15,0.85)',
//             }}
//           >
//             <span
//               className="text-[10px] font-semibold sm:text-[11px]"
//               style={{ fontFamily: FONT_FAMILY, color: IVORY }}
//             >
//               -{discountPercent}%
//             </span>
//           </div>
//         )}

//         <div className="absolute inset-x-2 bottom-2 z-10 sm:inset-x-2.5 sm:bottom-2.5">
//           <h3
//             className="text-[10px] font-medium leading-tight text-white line-clamp-1 sm:text-[11px] md:text-[12px]"
//             style={{ fontFamily: FONT_FAMILY }}
//           >
//             {product.productName}
//           </h3>

//           <div className="mt-1 flex items-center justify-between gap-1.5">
//             <div className="flex items-baseline gap-1.5">
//               <span
//                 className="text-[12px] font-semibold text-white sm:text-[13px] md:text-[14px]"
//                 style={{ fontFamily: FONT_FAMILY }}
//               >
//                 Tk. {formatPrice(product.discountPrice || product.regularPrice)}
//               </span>
//               {product.discountPrice > 0 && (
//                 <span
//                   className="text-[9px] text-white/55 line-through sm:text-[10px]"
//                   style={{ fontFamily: FONT_FAMILY }}
//                 >
//                   Tk. {formatPrice(product.regularPrice)}
//                 </span>
//               )}
//             </div>

//             <button
//               onClick={handleAddToCart}
//               disabled={cartStatusLoading}
//               aria-label={isInCart ? 'View in bag' : 'Add to bag'}
//               className={`hidden shrink-0 items-center justify-center rounded-full p-1.5 shadow-sm transition-all duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex ${
//                 isHovered ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
//               }`}
//               style={{ backgroundColor: IVORY, color: INK }}
//               onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = RED)}
//               onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = IVORY)}
//             >
//               {cartStatusLoading ? (
//                 <Loader2 className="h-3 w-3 animate-spin" />
//               ) : isInCart ? (
//                 <ShoppingCart className="h-3 w-3" />
//               ) : (
//                 <ShoppingBag className="h-3 w-3" />
//               )}
//             </button>

//             <button
//               onClick={handleAddToCart}
//               disabled={cartStatusLoading}
//               aria-label={isInCart ? 'View in bag' : 'Add to bag'}
//               className="flex shrink-0 items-center justify-center rounded-full p-1 shadow-sm sm:hidden"
//               style={{ backgroundColor: IVORY, color: INK }}
//             >
//               {cartStatusLoading ? (
//                 <Loader2 className="h-2.5 w-2.5 animate-spin" />
//               ) : isInCart ? (
//                 <ShoppingCart className="h-2.5 w-2.5" />
//               ) : (
//                 <ShoppingBag className="h-2.5 w-2.5" />
//               )}
//             </button>
//           </div>
//         </div>
//       </Link>
//     </motion.div>
//   );
// };

// // ============================================================
// // MAIN OFFER SECTION
// // ============================================================
// export default function OfferSection() {
//   const [allProducts, setAllProducts] = useState([]);
//   const [currentPage, setCurrentPage] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [productsInCart, setProductsInCart] = useState({});

//   const ITEMS_PER_PAGE = 4;

//   const getCurrentProducts = () => {
//     if (allProducts.length === 0) return [];
//     const start = currentPage * ITEMS_PER_PAGE;
//     const end = Math.min(start + ITEMS_PER_PAGE, allProducts.length);
//     return allProducts.slice(start, end);
//   };

//   const totalPages = Math.ceil(allProducts.length / ITEMS_PER_PAGE);
//   const maxDiscount = allProducts[0]?.discountPercent || 0;

//   const checkCartStatus = async (productsList) => {
//     if (!productsList || productsList.length === 0) return;

//     const productIds = productsList.map((p) => p._id);
//     const token = localStorage.getItem('token');
//     let sessionId = localStorage.getItem('cartSessionId');

//     const headers = {};

//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
//       localStorage.setItem('cartSessionId', sessionId);
//     }

//     if (token) headers['Authorization'] = `Bearer ${token}`;
//     else if (sessionId) headers['x-session-id'] = sessionId;
//     else {
//       const empty = {};
//       productIds.forEach((id) => (empty[id] = false));
//       setProductsInCart(empty);
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:5000/api/cart/check-status', {
//         method: 'POST',
//         headers: { ...headers, 'Content-Type': 'application/json' },
//         body: JSON.stringify({ productIds }),
//       });
//       const data = await response.json();
//       if (data.success) setProductsInCart(data.data);
//     } catch (error) {
//       console.error('Error checking cart status:', error);
//     }
//   };

//   const updateCartStatus = useCallback(async () => {
//     if (allProducts.length === 0) return;
//     await checkCartStatus(allProducts);
//   }, [allProducts]);

//   useEffect(() => {
//     const fetchSaleProducts = async () => {
//       setIsLoading(true);
//       try {
//         const response = await fetch(
//           'http://localhost:5000/api/products?limit=100&populateTags=true'
//         );
//         const data = await response.json();

//         if (data.success) {
//           const discountedProducts = data.data
//             .filter(
//               (p) =>
//                 p.discountPrice > 0 &&
//                 p.discountPrice < p.regularPrice &&
//                 p.isActive !== false
//             )
//             .map((p) => ({
//               ...p,
//               discountPercent: calculateDiscountPercentage(
//                 p.regularPrice,
//                 p.discountPrice
//               ),
//             }))
//             .sort((a, b) => b.discountPercent - a.discountPercent);

//           setAllProducts(discountedProducts);
//           await checkCartStatus(discountedProducts);
//         }
//       } catch (error) {
//         console.error('Error fetching sale products:', error);
//         setAllProducts([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchSaleProducts();
//   }, []);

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
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   const openCartSidebar = () => setIsCartOpen(true);
//   const closeCartSidebar = () => setIsCartOpen(false);

//   const handlePrev = () => setCurrentPage((p) => Math.max(0, p - 1));
//   const handleNext = () => setCurrentPage((p) => Math.min(totalPages - 1, p + 1));

//   const currentProducts = getCurrentProducts();
//   const hasPrev = currentPage > 0;
//   const hasNext = currentPage < totalPages - 1;

//   if (isLoading) {
//     return (
//       <section className="w-full py-6 sm:py-8" style={{ backgroundColor: IVORY }}>
//         <div className="mx-auto max-w-[1500px] px-3 sm:px-4 md:px-6 lg:px-10">
//           <div className="grid grid-cols-1 gap-4 lg:grid-cols-[380px_1fr] lg:gap-6 lg:items-stretch">
//             <div
//               className="min-h-[220px] animate-pulse rounded-[10px] sm:min-h-[280px] lg:min-h-[420px]"
//               style={{ backgroundColor: STONE }}
//             />
//             <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
//               {[...Array(4)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="aspect-[4/5] animate-pulse rounded-[10px]"
//                   style={{ backgroundColor: STONE }}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (allProducts.length === 0) {
//     if (typeof window !== 'undefined') {
//       console.warn(
//         '[OfferSection] No discounted products found. Section hidden. ' +
//           'Ensure some products have discountPrice > 0 and discountPrice < regularPrice.'
//       );
//     }
//     return null;
//   }

//   return (
//     <>
//       <section
//         id="sale-products"
//         className="w-full py-6 sm:py-6 md:py-2 -mb-10 md:-mb-32"
//         style={{ backgroundColor: IVORY }}
//       >
//         <div className="mx-auto max-w-[1500px] px-3 sm:px-4 md:px-6 lg:px-10">
//           {totalPages > 1 && (
//             <div className="mb-3 flex items-center justify-end sm:mb-5 md:mb-6">
//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={handlePrev}
//                   disabled={!hasPrev}
//                   aria-label="Previous products"
//                   className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
//                   style={{
//                     borderColor: hasPrev
//                       ? 'rgba(23,19,15,0.2)'
//                       : 'rgba(23,19,15,0.08)',
//                     color: hasPrev ? INK : 'rgba(23,19,15,0.25)',
//                   }}
//                   onMouseEnter={(e) => {
//                     if (hasPrev) {
//                       e.currentTarget.style.borderColor = RED;
//                       e.currentTarget.style.color = RED;
//                     }
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = hasPrev
//                       ? 'rgba(23,19,15,0.2)'
//                       : 'rgba(23,19,15,0.08)';
//                     e.currentTarget.style.color = hasPrev
//                       ? INK
//                       : 'rgba(23,19,15,0.25)';
//                   }}
//                 >
//                   <ChevronLeft className="h-3.5 w-3.5" />
//                 </button>
//                 <button
//                   onClick={handleNext}
//                   disabled={!hasNext}
//                   aria-label="Next products"
//                   className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
//                   style={{
//                     borderColor: hasNext
//                       ? 'rgba(23,19,15,0.2)'
//                       : 'rgba(23,19,15,0.08)',
//                     color: hasNext ? INK : 'rgba(23,19,15,0.25)',
//                   }}
//                   onMouseEnter={(e) => {
//                     if (hasNext) {
//                       e.currentTarget.style.borderColor = RED;
//                       e.currentTarget.style.color = RED;
//                     }
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = hasNext
//                       ? 'rgba(23,19,15,0.2)'
//                       : 'rgba(23,19,15,0.08)';
//                     e.currentTarget.style.color = hasNext
//                       ? INK
//                       : 'rgba(23,19,15,0.25)';
//                   }}
//                 >
//                   <ChevronRight className="h-3.5 w-3.5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[380px_1fr] lg:gap-6 xl:grid-cols-[420px_1fr] lg:items-stretch">
//             <div className="flex items-stretch justify-center lg:min-h-[420px]">
//               <SaleBannerCompact maxDiscount={maxDiscount} />
//             </div>

//             <div className="flex flex-col">
//               <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4 -mt-20 md:-mt-0.5">
//                 {currentProducts.map((product, index) => (
//                   <OfferProductCard
//                     key={`${product._id}-${currentPage}-${index}`}
//                     product={product}
//                     index={index}
//                     isInCart={productsInCart[product._id] || false}
//                     onCartStatusChange={onCartStatusChange}
//                     onViewInCart={openCartSidebar}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />
//     </>
//   );
// }

"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { Heart, Star, ShoppingCart, Eye, Loader2 } from "lucide-react";
import { toast } from "sonner";
import CartSidebar from "../CartSidebar";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const PRODUCTS_API = `${API_BASE}/api/products?limit=100&sort=newest&isActive=true`;

// ============================================
// HELPERS
// ============================================
const getDiscountPercent = (product) => {
  const regular = Number(product?.regularPrice) || 0;
  const discounted =
    Number(product?.discountPrice) || Number(product?.price) || 0;
  if (regular <= 0 || discounted <= 0 || discounted >= regular) return 0;
  return Math.round(((regular - discounted) / regular) * 100);
};

const formatPrice = (price) =>
  Number(price || 0).toLocaleString("en-BD", { maximumFractionDigits: 0 });

const mapProduct = (p) => {
  const images = Array.isArray(p.images)
    ? p.images
        .map((img) => (typeof img === "string" ? img : img?.url || null))
        .filter(Boolean)
    : [];
  return {
    id: p._id || p.id,
    name: p.productName || p.name || "Product",
    slug: p.slug,
    images,
    price:
      Number(p.discountPrice) > 0 && Number(p.discountPrice) < Number(p.regularPrice)
        ? Number(p.discountPrice)
        : Number(p.regularPrice) || 0,
    oldPrice: Number(p.regularPrice) || 0,
    rating: Number(p.rating) || 0,
    discount: getDiscountPercent(p),
    stockQuantity: Number(p.stockQuantity) || 0,
  };
};

// ============================================
// CARD
// ============================================
function DiscountedProductCard({
  product,
  isInCart,
  onCartStatusChange,
  onViewInCart,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);

  const productId = product.id;
  const productSlug = product.slug || productId;
  const isOutOfStock = product.stockQuantity <= 0;

  // Primary image, hover falls back to second image if available
  const primaryImage = product.images[0] || "/placeholder-product.jpg";
  const hoverImage = product.images[1] || primaryImage;
  const displayImage = isHovered ? hoverImage : primaryImage;

  // ============================================
  // WISHLIST STATUS CHECK
  // ============================================
  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId) return;
      try {
        const token = localStorage.getItem("token");
        const sessionId = localStorage.getItem("wishlistSessionId");
        if (!token && !sessionId) return;
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        else headers["x-session-id"] = sessionId;
        const res = await fetch(
          `${API_BASE}/api/wishlist/check/${productId}`,
          { headers }
        );
        const data = await res.json();
        if (data.success) setIsLiked(data.data.inWishlist);
      } catch (err) {
        console.error("Wishlist check error:", err);
      }
    };
    fetchWishlistState();
  }, [productId]);

  // ============================================
  // WISHLIST TOGGLE
  // ============================================
  const handleToggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (likedLoading) return;
    setLikedLoading(true);
    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("wishlistSessionId");
      if (!token && !sessionId) {
        sessionId = `wish_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem("wishlistSessionId", sessionId);
      }
      const headers = { "Content-Type": "application/json" };
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers["x-session-id"] = sessionId;
      const res = await fetch(`${API_BASE}/api/wishlist`, {
        method: "POST",
        headers,
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem("wishlistSessionId", data.sessionId);
        setIsLiked(data.isInWishlist);
        toast.success(
          data.isInWishlist ? "Added to wishlist" : "Removed from wishlist"
        );
        window.dispatchEvent(new Event("wishlist-update"));
      } else {
        toast.error(data.error || "Failed to update wishlist");
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setLikedLoading(false);
    }
  };

  // ============================================
  // ADD TO CART
  // ============================================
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
    setCartLoading(true);
    const toastId = toast.loading("Adding to cart...");
    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");
      const headers = { "Content-Type": "application/json" };
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem("cartSessionId", sessionId);
      }
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers["x-session-id"] = sessionId;

      const res = await fetch(`${API_BASE}/api/cart`, {
        method: "POST",
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem("cartSessionId", data.sessionId);
        toast.success("Added to cart!", { id: toastId });
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event("cart-update"));
      } else {
        toast.error(data.error || "Failed to add to cart", { id: toastId });
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      toast.error("Network error. Please try again.", { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  // ============================================
  // VIEW DETAILS
  // ============================================
  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = `/product/${productSlug}`;
  };

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Discount badge */}
      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
        -{product.discount}%
      </span>

      {/* Hover-only action icons (top-right) */}
      <div className="absolute right-3 top-3 z-30 flex flex-col gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100">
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
              className={isLiked ? "fill-[#e84b5d] text-[#e84b5d]" : ""}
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

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock || cartLoading}
          aria-label={isInCart ? "View in cart" : "Add to cart"}
          className={`flex h-7 w-7 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60 ${
            isInCart
              ? "bg-[#3279B7] text-white"
              : "bg-white/95 text-[#789080] hover:bg-[#3279B7] hover:text-white"
          }`}
        >
          {cartLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ShoppingCart size={13} />
          )}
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

      {/* Product image — swaps on hover */}
      <Link href={`/products/${productSlug}`}>
        <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-[#f9f6ef] sm:h-40">
          <img
            src={primaryImage}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
              isHovered && product.images.length > 1
                ? "opacity-0"
                : "opacity-100 group-hover:scale-110"
            }`}
          />
          {product.images.length > 1 && (
            <img
              src={hoverImage}
              alt={`${product.name} alternate`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                isHovered ? "opacity-100 scale-110" : "opacity-0"
              }`}
            />
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="px-1 pt-3 text-center">
        <Link href={`/products/${productSlug}`}>
          <h3 className="truncate text-xs font-bold text-[#354538] sm:text-sm">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1 flex items-center justify-center gap-1">
          <div className="flex text-[#efbd43]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={10} className="fill-current" />
            ))}
          </div>
          <span className="text-[9px] text-gray-400">
            ({product.rating})
          </span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="text-sm font-extrabold text-[#354538]">
            ${product.price}
          </span>
          {product.discount > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>

        {/* Add to cart button — same shape as original, only color changed */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock || cartLoading}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
        >
          {cartLoading ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <ShoppingCart size={13} />
          )}
          {isInCart ? "View in Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

// ============================================
// MAIN SECTION
// ============================================
export default function DiscountedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [productsInCart, setProductsInCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Cart status check
  const checkCartStatus = useCallback(async (productList) => {
    if (!productList?.length) return;
    const ids = productList.map((p) => p.id).filter(Boolean);
    if (!ids.length) return;

    const token = localStorage.getItem("token");
    let sessionId = localStorage.getItem("cartSessionId");
    const headers = {};
    if (!token && !sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem("cartSessionId", sessionId);
    }
    if (token) headers.Authorization = `Bearer ${token}`;
    else if (sessionId) headers["x-session-id"] = sessionId;

    try {
      const res = await fetch(`${API_BASE}/api/cart/check-status`, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ productIds: ids }),
      });
      const data = await res.json();
      if (data.success) setProductsInCart(data.data);
      else {
        const empty = {};
        ids.forEach((id) => (empty[id] = false));
        setProductsInCart(empty);
      }
    } catch (err) {
      console.error("Cart status check error:", err);
      const empty = {};
      ids.forEach((id) => (empty[id] = false));
      setProductsInCart(empty);
    }
  }, []);

  // Fetch discounted products
  useEffect(() => {
    let isMounted = true;

    const fetchDiscountedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(PRODUCTS_API, {
          headers: { Accept: "application/json" },
          cache: "no-store",
        });

        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          const preview = await res.text();
          console.error(
            `[DiscountedProducts] Non-JSON response from ${PRODUCTS_API}`,
            "\nContent-Type:", contentType,
            "\nStatus:", res.status,
            "\nBody (first 300 chars):", preview.slice(0, 300)
          );
          throw new Error(
            `API returned ${res.status} (${contentType || "no content-type"}).`
          );
        }

        const json = await res.json();
        if (!res.ok || !json?.success) {
          throw new Error(json?.error || `Request failed (${res.status})`);
        }

        const rawList = Array.isArray(json.data) ? json.data : [];
        const discounted = rawList.filter((p) => getDiscountPercent(p) > 0);
        discounted.sort(
          (a, b) => getDiscountPercent(b) - getDiscountPercent(a)
        );

        const top4 = discounted.slice(0, 4).map(mapProduct);
        if (isMounted) {
          setProducts(top4);
          await checkCartStatus(top4);
        }
      } catch (err) {
        console.error("[DiscountedProducts] Fetch failed:", err);
        if (isMounted) setError(err.message || "Something went wrong");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDiscountedProducts();
    return () => {
      isMounted = false;
    };
  }, [checkCartStatus]);

  // Listen for cart / auth changes
  const updateCartStatus = useCallback(async () => {
    if (products.length) await checkCartStatus(products);
  }, [products, checkCartStatus]);

  useEffect(() => {
    const handle = () => updateCartStatus();
    window.addEventListener("cart-update", handle);
    window.addEventListener("auth-change", handle);
    return () => {
      window.removeEventListener("cart-update", handle);
      window.removeEventListener("auth-change", handle);
    };
  }, [updateCartStatus]);

  const onCartStatusChange = useCallback((productId, isInCart) => {
    setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
  }, []);

  const topDiscountPercent = useMemo(() => {
    if (!products.length) return 0;
    return Math.max(...products.map((p) => p.discount || 0));
  }, [products]);

  // Loading state
  if (loading) {
    return (
      <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 text-center">
            <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
              Sweet Deals for Your Little One
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
            </h2>
            <p className="mt-1 text-xs text-[#88877c]">
              Adorable favorites at prices you'll love!
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-2xl border border-[#eee8dc] bg-white"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Empty / error state
  if (error || products.length === 0) {
    return (
      <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 text-center">
            <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
              Sweet Deals for Your Little One
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
            </h2>
            <p className="mt-1 text-xs text-[#88877c]">
              {error ? error : "No discounted products available right now."}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 text-center">
            <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
              Sweet Deals for Your Little One
              <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
            </h2>
            <p className="mt-1 text-xs text-[#88877c]">
              Adorable favorites at prices you'll love!
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
              {products.map((product) => (
                <DiscountedProductCard
                  key={product.id}
                  product={product}
                  isInCart={productsInCart[product.id] || false}
                  onCartStatusChange={onCartStatusChange}
                  onViewInCart={() => setIsCartOpen(true)}
                />
              ))}
            </div>

            {/* Promotional Banner */}
            <div className="relative min-h-[440px] overflow-hidden rounded-l-3xl rounded-r-none lg:absolute lg:-top-12 lg:right-0 lg:bottom-auto lg:h-[calc(100%+3rem)] lg:w-[42%] lg:translate-x-[3rem]">
              <img
                src="/images/hug2.png"
                alt="Happy child hugging a teddy bear"
                className="absolute inset-0 h-full w-full object-contain object-center"
              />

              <div className="absolute inset-y-0 left-0 z-10 flex w-[65%] flex-col justify-center px-5 pb-10 pl-10 sm:px-6">
                <div className="mt-24 ml-16 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#FFE6A7] shadow-md backdrop-blur-sm">
                  <p className="text-xs font-semibold text-[#6c7353]">
                    Up to
                  </p>
                  <h2 className="text-4xl font-black leading-none text-[#254a5c] sm:text-5xl">
                    {topDiscountPercent}%
                  </h2>
                  <span className="text-sm font-extrabold text-[#254a5c]">
                    OFF
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}