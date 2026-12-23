


// "use client";

// import React, { useEffect, useMemo, useState, useCallback } from "react";
// import Link from "next/link";
// import {
//   Heart,
//   Star,
//   ShoppingCart,
//   Eye,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
//   Zap,
//   CheckCircle
// } from "lucide-react";
// import { toast } from "sonner";
// import CartSidebar from "../CartSidebar";
// import BuyNowChoiceModal from "../BuyNowChoiceModal"; // adjust path if needed

// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
// const PRODUCTS_API = `${API_BASE}/api/products?limit=100&sort=newest&isActive=true`;

// // ============================================
// // RESPONSIVE PAGE SIZE
// // Desktop (>=lg): 4 per row → 4 per page
// // Mobile (<lg): 2 per row → 2 per page
// // ============================================
// const useProductsPerPage = () => {
//   const [perPage, setPerPage] = useState(4);

//   useEffect(() => {
//     const compute = () => {
//       // lg breakpoint = 1024px
//       const isSmall = window.matchMedia("(max-width: 1023px)").matches;
//       setPerPage(isSmall ? 2 : 4);
//     };
//     compute();
//     window.addEventListener("resize", compute);
//     return () => window.removeEventListener("resize", compute);
//   }, []);

//   return perPage;
// };

// // ============================================
// // HELPERS
// // ============================================
// const getDiscountPercent = (product) => {
//   const regular = Number(product?.regularPrice) || 0;
//   const discounted =
//     Number(product?.discountPrice) || Number(product?.price) || 0;
//   if (regular <= 0 || discounted <= 0 || discounted >= regular) return 0;
//   return Math.round(((regular - discounted) / regular) * 100);
// };

// const formatPrice = (price) =>
//   Number(price || 0).toLocaleString("en-BD", { maximumFractionDigits: 0 });

// const mapProduct = (p) => {
//   const images = Array.isArray(p.images)
//     ? p.images
//         .map((img) => (typeof img === "string" ? img : img?.url || null))
//         .filter(Boolean)
//     : [];

//   const hasVariants = Boolean(p.hasVariants);

//   // For variant products, root stockQuantity is usually 0.
//   // Sum stock across variantTypes → variants → subVariants.
//   const totalVariantStock = hasVariants
//     ? (p.variantTypes || []).reduce(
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

//   return {
//     id: p._id || p.id,
//     name: p.productName || p.name || "Product",
//     slug: p.slug,
//     images,
//     price:
//       Number(p.discountPrice) > 0 &&
//       Number(p.discountPrice) < Number(p.regularPrice)
//         ? Number(p.discountPrice)
//         : Number(p.regularPrice) || 0,
//     oldPrice: Number(p.regularPrice) || 0,
//     rating: Number(p.rating) || 0,
//     discount: getDiscountPercent(p),
//     stockQuantity: hasVariants
//       ? totalVariantStock
//       : Number(p.stockQuantity) || 0,
//     hasVariants,
//   };
// };

// // ============================================
// // CARD (unchanged)
// // ============================================
// function DiscountedProductCard({
//   product,
//   isInCart,
//   onCartStatusChange,
//   onViewInCart,
// }) {
//   const [isHovered, setIsHovered] = useState(false);
//   const [isLiked, setIsLiked] = useState(false);
//   const [likedLoading, setLikedLoading] = useState(false);
//   const [cartLoading, setCartLoading] = useState(false);
//   const [activeImageIndex, setActiveImageIndex] = useState(0);
//   const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

//   const productId = product.id;
//   const productSlug = product.slug || productId;
//   const isOutOfStock = product.stockQuantity <= 0;

//   const hasMultipleImages = product.images.length > 1;
//   const primaryImage = product.images[activeImageIndex] || "/placeholder-product.jpg";
//   const hoverImage = product.images[1] || primaryImage;

//   useEffect(() => {
//     const fetchWishlistState = async () => {
//       if (!productId) return;
//       try {
//         const token = localStorage.getItem("token");
//         const sessionId = localStorage.getItem("wishlistSessionId");
//         if (!token && !sessionId) return;
//         const headers = {};
//         if (token) headers.Authorization = `Bearer ${token}`;
//         else headers["x-session-id"] = sessionId;
//         const res = await fetch(
//           `${API_BASE}/api/wishlist/check/${productId}`,
//           { headers }
//         );
//         const data = await res.json();
//         if (data.success) setIsLiked(data.data.inWishlist);
//       } catch (err) {
//         console.error("Wishlist check error:", err);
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
//       const token = localStorage.getItem("token");
//       let sessionId = localStorage.getItem("wishlistSessionId");
//       if (!token && !sessionId) {
//         sessionId = `wish_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem("wishlistSessionId", sessionId);
//       }
//       const headers = { "Content-Type": "application/json" };
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else headers["x-session-id"] = sessionId;
//       const res = await fetch(`${API_BASE}/api/wishlist`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({ productId }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem("wishlistSessionId", data.sessionId);
//         setIsLiked(data.isInWishlist);
//         toast.success(
//           data.isInWishlist ? "Added to wishlist" : "Removed from wishlist"
//         );
//         window.dispatchEvent(new Event("wishlist-update"));
//       } else {
//         toast.error(data.error || "Failed to update wishlist");
//       }
//     } catch (err) {
//       console.error("Wishlist toggle error:", err);
//       toast.error("Network error. Please try again.");
//     } finally {
//       setLikedLoading(false);
//     }
//   };

//   const handleAddToCart = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (isInCart) {
//       onViewInCart?.();
//       return;
//     }
//     if (isOutOfStock) {
//       toast.error("Product is out of stock!");
//       return;
//     }
//     setCartLoading(true);
//     const toastId = toast.loading("Adding to cart...");
//     try {
//       const token = localStorage.getItem("token");
//       let sessionId = localStorage.getItem("cartSessionId");
//       const headers = { "Content-Type": "application/json" };
//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//         localStorage.setItem("cartSessionId", sessionId);
//       }
//       if (token) headers.Authorization = `Bearer ${token}`;
//       else if (sessionId) headers["x-session-id"] = sessionId;

//       const res = await fetch(`${API_BASE}/api/cart`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({ productId, quantity: 1 }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem("cartSessionId", data.sessionId);
//         toast.success("Added to cart!", { id: toastId });
//         onCartStatusChange?.(productId, true);
//         window.dispatchEvent(new Event("cart-update"));
//       } else {
//         toast.error(data.error || "Failed to add to cart", { id: toastId });
//       }
//     } catch (err) {
//       console.error("Add to cart error:", err);
//       toast.error("Network error. Please try again.", { id: toastId });
//     } finally {
//       setCartLoading(false);
//     }
//   };

//   // ✅ BUY NOW — add to cart then navigate to checkout with buyNow flag
//   // The actual "add to cart + redirect" step (used when cart is empty OR user chose "all")
// const completeBuyNow = async (mode) => {
//   if (cartLoading) return;
//   setCartLoading(true);
//   const toastId = toast.loading("Preparing checkout...");

//   try {
//     const token = localStorage.getItem("token");
//     let sessionId = localStorage.getItem("cartSessionId");
//     const headers = { "Content-Type": "application/json" };
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem("cartSessionId", sessionId);
//     }
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else if (sessionId) headers["x-session-id"] = sessionId;

//     const res = await fetch(`${API_BASE}/api/cart`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ productId, quantity: 1 }),
//     });
//     const data = await res.json();

//     if (data.success) {
//       if (data.sessionId && !token)
//         localStorage.setItem("cartSessionId", data.sessionId);

//       onCartStatusChange?.(productId, true);
//       window.dispatchEvent(new Event("cart-update"));

//       sessionStorage.setItem(
//         "buyNow",
//         JSON.stringify({
//           productId,
//           productName: product.name,
//           productSlug,
//           ts: Date.now(),
//         })
//       );

//       toast.success("Redirecting to checkout...", { id: toastId });
//       window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
//     } else {
//       toast.error(data.error || "Failed to buy now", { id: toastId });
//     }
//   } catch (err) {
//     console.error("Buy now error:", err);
//     toast.error("Network error. Please try again.", { id: toastId });
//   } finally {
//     setCartLoading(false);
//   }
// };

// // Entry point: check cart, then either open modal or go straight to checkout
// const handleBuyNow = async (e) => {
//   e.preventDefault();
//   e.stopPropagation();
//   if (isOutOfStock) {
//     toast.error("Product is out of stock!");
//     return;
//   }
//   if (cartLoading) return;

//   setCartLoading(true);
//   const toastId = toast.loading("Checking your cart...");

//   try {
//     const token = localStorage.getItem("token");
//     let sessionId = localStorage.getItem("cartSessionId");
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem("cartSessionId", sessionId);
//     }
//     const headers = {};
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else headers["x-session-id"] = sessionId;

//     const res = await fetch(`${API_BASE}/api/cart`, { headers });
//     const data = await res.json();

//     if (!res.ok || !data.success) {
//       toast.error(data.error || "Failed to check your cart", { id: toastId });
//       return;
//     }

//     if (data.sessionId && !token)
//       localStorage.setItem("cartSessionId", data.sessionId);

//     toast.dismiss(toastId);

//     if (data.data?.items?.length > 0) {
//       setShowBuyNowChoice(true);   // cart has items → ask user
//       return;
//     }

//     await completeBuyNow("only");  // empty cart → straight to checkout
//   } catch (err) {
//     console.error("Buy now cart check error:", err);
//     toast.error("Network error. Please try again.", { id: toastId });
//   } finally {
//     setCartLoading(false);
//   }
// };

//  const handleViewDetails = (e) => {
//   e.preventDefault();
//   e.stopPropagation();
//   window.location.href = product.hasVariants
//     ? `/product/${productSlug}#variants`
//     : `/product/${productSlug}`;
// };

//   // ✅ Image navigation — small arrows over the image
//   const handlePrevImage = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!hasMultipleImages) return;
//     setActiveImageIndex((prev) =>
//       (prev - 1 + product.images.length) % product.images.length
//     );
//   };
//   const handleNextImage = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!hasMultipleImages) return;
//     setActiveImageIndex((prev) => (prev + 1) % product.images.length);
//   };

//   return (
//     <div
//       className="group relative overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
//         -{product.discount}%
//       </span>

//       <div className="absolute right-3 top-3 z-30 flex flex-col gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100">
//         <button
//           type="button"
//           onClick={handleToggleLike}
//           disabled={likedLoading}
//           aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
//           className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
//         >
//           {likedLoading ? (
//             <Loader2 className="h-3.5 w-3.5 animate-spin" />
//           ) : (
//             <Heart
//               size={13}
//               className={isLiked ? "fill-[#e84b5d] text-[#e84b5d]" : ""}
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

//       {isOutOfStock && (
//         <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
//           <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
//             Out of Stock
//           </span>
//         </div>
//       )}

//          <Link href={`/product/${productSlug}`}>
//         <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-[#f9f6ef] sm:h-40">
//           <img
//             src={primaryImage}
//             alt={product.name}
//             className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
//               isHovered && product.images.length > 1 && activeImageIndex === 0
//                 ? "opacity-0"
//                 : "opacity-100 group-hover:scale-105"
//             }`}
//           />
//           {product.images.length > 1 && activeImageIndex === 0 && (
//             <img
//               src={hoverImage}
//               alt={`${product.name} alternate`}
//               className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
//                 isHovered ? "opacity-100 scale-105" : "opacity-0"
//               }`}
//             />
//           )}

//           {/* ✅ Small arrows at bottom-center — appear on hover, no big background */}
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

//       <div className="px-1 pt-3 text-center">
//         <Link href={`/product/${productSlug}`}>
//           <h3 className="truncate text-xs font-bold text-[#354538] sm:text-sm">
//             {product.name}
//           </h3>
//         </Link>

//         <div className="mt-1 flex items-center justify-center gap-1">
//           <div className="flex text-[#efbd43]">
//             {[1, 2, 3, 4, 5].map((star) => (
//               <Star key={star} size={10} className="fill-current" />
//             ))}
//           </div>
//           <span className="text-[9px] text-gray-400">
//             ({product.rating})
//           </span>
//         </div>

//         <div className="mt-2 flex items-center justify-center gap-2">
//           <span className="text-sm font-extrabold text-[#354538]">
//             ${product.price}
//           </span>
//           {product.discount > 0 && (
//             <span className="text-[10px] text-gray-400 line-through">
//               ${product.oldPrice}
//             </span>
//           )}
//         </div>

//         {/* ✅ Buy Now (left, full width) + Cart icon (right) */}
//         {/* ✅ Buy Now + Cart  OR  Select Variant */}
// <div className="mt-3 flex items-center gap-1.5">
//   {product.hasVariants ? (
//     <button
//       type="button"
//       onClick={handleViewDetails}
//       disabled={isOutOfStock}
//       aria-label="Select variant"
//       className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//     >
//       <CheckCircle size={13} className="shrink-0" />
//       Select Variant
//     </button>
//   ) : (
//     <>
//       <button
//         type="button"
//         onClick={handleBuyNow}
//         disabled={isOutOfStock || cartLoading}
//         className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
//       >
//         {cartLoading ? (
//           <Loader2 size={13} className="animate-spin" />
//         ) : (
//           <Zap size={13} className="shrink-0" />
//         )}
//         Buy Now
//       </button>

//       <button
//         type="button"
//         onClick={handleAddToCart}
//         disabled={isOutOfStock || cartLoading}
//         aria-label={isInCart ? "View in cart" : "Add to cart"}
//         className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
//           isInCart
//             ? "bg-[#2B7D4A] text-white"
//             : "border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]"
//         }`}
//       >
//         {cartLoading ? (
//           <Loader2 size={13} className="animate-spin" />
//         ) : (
//           <ShoppingCart size={13} />
//         )}
//       </button>
//     </>
//   )}
// </div>

// <BuyNowChoiceModal
//   isOpen={showBuyNowChoice}
//   product={{ productName: product.name }}
//   onClose={() => setShowBuyNowChoice(false)}
//   onBuyOnlyThis={() => {
//     setShowBuyNowChoice(false);
//     completeBuyNow("only");
//   }}
//   onBuyAllWithCart={() => {
//     setShowBuyNowChoice(false);
//     completeBuyNow("all");
//   }}
// />
//       </div>
//     </div>
//   );
// }

// // ============================================
// // MAIN SECTION
// // ============================================
// export default function DiscountedProducts() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [productsInCart, setProductsInCart] = useState({});
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   const productsPerPage = useProductsPerPage();
//   const [page, setPage] = useState(0);

//   // Sliding window: no empty slots ever
//   const maxStartIndex = Math.max(0, products.length - productsPerPage);
//   const totalWindows = maxStartIndex + 1;

//   const visibleProducts = useMemo(() => {
//     const start = Math.min(page, maxStartIndex);
//     return products.slice(start, start + productsPerPage);
//   }, [products, page, maxStartIndex, productsPerPage]);

//   useEffect(() => {
//     if (page > maxStartIndex) setPage(maxStartIndex);
//   }, [maxStartIndex, page]);

//   // Reset window when screen size changes page-size
//   useEffect(() => {
//     setPage(0);
//   }, [productsPerPage]);

//   const nextPage = () => {
//     if (page < maxStartIndex) setPage((p) => p + 1);
//   };
//   const prevPage = () => {
//     if (page > 0) setPage((p) => p - 1);
//   };

//   const checkCartStatus = useCallback(async (productList) => {
//     if (!productList?.length) return;
//     const ids = productList.map((p) => p.id).filter(Boolean);
//     if (!ids.length) return;

//     const token = localStorage.getItem("token");
//     let sessionId = localStorage.getItem("cartSessionId");
//     const headers = {};
//     if (!token && !sessionId) {
//       sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
//       localStorage.setItem("cartSessionId", sessionId);
//     }
//     if (token) headers.Authorization = `Bearer ${token}`;
//     else if (sessionId) headers["x-session-id"] = sessionId;

//     try {
//       const res = await fetch(`${API_BASE}/api/cart/check-status`, {
//         method: "POST",
//         headers: { ...headers, "Content-Type": "application/json" },
//         body: JSON.stringify({ productIds: ids }),
//       });
//       const data = await res.json();
//       if (data.success) setProductsInCart(data.data);
//       else {
//         const empty = {};
//         ids.forEach((id) => (empty[id] = false));
//         setProductsInCart(empty);
//       }
//     } catch (err) {
//       console.error("Cart status check error:", err);
//       const empty = {};
//       ids.forEach((id) => (empty[id] = false));
//       setProductsInCart(empty);
//     }
//   }, []);

//   useEffect(() => {
//     let isMounted = true;

//     const fetchDiscountedProducts = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const res = await fetch(PRODUCTS_API, {
//           headers: { Accept: "application/json" },
//           cache: "no-store",
//         });

//         const contentType = res.headers.get("content-type") || "";
//         if (!contentType.includes("application/json")) {
//           const preview = await res.text();
//           console.error(
//             `[DiscountedProducts] Non-JSON response from ${PRODUCTS_API}`,
//             "\nContent-Type:", contentType,
//             "\nStatus:", res.status,
//             "\nBody (first 300 chars):", preview.slice(0, 300)
//           );
//           throw new Error(
//             `API returned ${res.status} (${contentType || "no content-type"}).`
//           );
//         }

//         const json = await res.json();
//         if (!res.ok || !json?.success) {
//           throw new Error(json?.error || `Request failed (${res.status})`);
//         }

//         const rawList = Array.isArray(json.data) ? json.data : [];
//         const discounted = rawList.filter((p) => getDiscountPercent(p) > 0);
//         discounted.sort(
//           (a, b) => getDiscountPercent(b) - getDiscountPercent(a)
//         );

//         // Keep up to 20 so pagination is meaningful
//         const top = discounted.slice(0, 20).map(mapProduct);
//         if (isMounted) {
//           setProducts(top);
//           await checkCartStatus(top);
//           setPage(0);
//         }
//       } catch (err) {
//         console.error("[DiscountedProducts] Fetch failed:", err);
//         if (isMounted) setError(err.message || "Something went wrong");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     fetchDiscountedProducts();
//     return () => {
//       isMounted = false;
//     };
//   }, [checkCartStatus]);

//   const updateCartStatus = useCallback(async () => {
//     if (products.length) await checkCartStatus(products);
//   }, [products, checkCartStatus]);

//   useEffect(() => {
//     const handle = () => updateCartStatus();
//     window.addEventListener("cart-update", handle);
//     window.addEventListener("auth-change", handle);
//     return () => {
//       window.removeEventListener("cart-update", handle);
//       window.removeEventListener("auth-change", handle);
//     };
//   }, [updateCartStatus]);

//   const onCartStatusChange = useCallback((productId, isInCart) => {
//     setProductsInCart((prev) => ({ ...prev, [productId]: isInCart }));
//   }, []);

//   const topDiscountPercent = useMemo(() => {
//     if (!products.length) return 0;
//     return Math.max(...products.map((p) => p.discount || 0));
//   }, [products]);

//   // Loading
//   if (loading) {
//     return (
//       <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-5 text-center">
//             <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//               Sweet Deals for Your Little One
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//             </h2>
//             <p className="mt-1 text-xs text-[#88877c]">
//               Adorable favorites at prices you'll love!
//             </p>
//           </div>
//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
//             {[1, 2, 3, 4].map((n) => (
//               <div
//                 key={n}
//                 className="h-64 animate-pulse rounded-2xl border border-[#eee8dc] bg-white"
//               />
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (error || products.length === 0) {
//     return (
//       <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-5 text-center">
//             <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//               Sweet Deals for Your Little One
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//             </h2>
//             <p className="mt-1 text-xs text-[#88877c]">
//               {error ? error : "No discounted products available right now."}
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="w-full overflow-hidden bg-[#fffaf2] px-4 py-8 sm:px-6 lg:px-10">
//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-5 text-center">
//             <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#344638] sm:text-2xl">
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//               Sweet Deals for Your Little One
//               <Star className="h-5 w-5 fill-[#f4c64e] text-[#f4c64e]" />
//             </h2>
//             <p className="mt-1 text-xs text-[#88877c]">
//               Adorable favorites at prices you'll love!
//             </p>
//           </div>

//           {/* MOBILE-ONLY: promo banner on top-center */}
//           <div className="mb-4 lg:hidden">
//             <div className="relative mx-auto h-56 w-full max-w-sm overflow-hidden rounded-3xl bg-[#f9f6ef]">
//               <img
//                 src="/images/hug2.png"
//                 alt="Happy child hugging a teddy bear"
//                 className="absolute inset-0 h-full w-full object-contain object-center"
//               />
//               <div className="absolute inset-0 z-10 flex items-center justify-center">
//                 <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#FFE6A7] shadow-md">
//                   <p className="text-[10px] font-semibold text-[#6c7353]">
//                     Up to
//                   </p>
//                   <h2 className="text-3xl font-black leading-none text-[#254a5c]">
//                     {topDiscountPercent}%
//                   </h2>
//                   <span className="text-[11px] font-extrabold text-[#254a5c]">
//                     OFF
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Desktop layout: grid + absolute promo (UNCHANGED) */}
//           <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-12">
//             <div className="lg:col-span-8">
//               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                 {visibleProducts.map((product) => (
//                   <DiscountedProductCard
//                     key={product.id}
//                     product={product}
//                     isInCart={productsInCart[product.id] || false}
//                     onCartStatusChange={onCartStatusChange}
//                     onViewInCart={() => setIsCartOpen(true)}
//                   />
//                 ))}
//               </div>

//               {/* Arrows below the product grid (inside the col-span-8) */}
//               {totalWindows > 1 && (
//                 <div className="mt-5 flex items-center justify-center gap-3">
//                   <button
//                     type="button"
//                     onClick={prevPage}
//                     disabled={page === 0}
//                     aria-label="Previous products"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee8dc] bg-white text-[#344638] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
//                   >
//                     <ChevronLeft className="h-5 w-5" />
//                   </button>

//                   <div className="flex items-center gap-1.5">
//                     {Array.from({ length: totalWindows }, (_, i) => (
//                       <button
//                         key={i}
//                         type="button"
//                         onClick={() => setPage(i)}
//                         aria-label={`Go to products window ${i + 1}`}
//                         className={`h-1.5 rounded-full transition-all duration-300 ${
//                           i === page ? "w-6" : "w-1.5"
//                         }`}
//                         style={{
//                           backgroundColor:
//                             i === page ? "#3279B7" : "#cfd8e3",
//                         }}
//                       />
//                     ))}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={nextPage}
//                     disabled={page >= maxStartIndex}
//                     aria-label="Next products"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee8dc] bg-white text-[#344638] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
//                   >
//                     <ChevronRight className="h-5 w-5" />
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Promo banner — EXACTLY the original desktop styling */}
//             <div className="hidden lg:absolute lg:-top-12 lg:right-0 lg:bottom-auto lg:block lg:h-[calc(100%+3rem)] lg:w-[42%] lg:translate-x-[3rem] relative min-h-[440px] overflow-hidden rounded-l-3xl rounded-r-none">
//               <img
//                 src="/images/hug2.png"
//                 alt="Happy child hugging a teddy bear"
//                 className="absolute inset-0 h-full w-full object-contain object-center"
//               />

//               <div className="absolute inset-y-0 left-0 z-10 flex w-[65%] flex-col justify-center px-5 pb-10 pl-10 sm:px-6">
//                 <div className="mt-24 ml-16 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#FFE6A7] shadow-md backdrop-blur-sm">
//                   <p className="text-xs font-semibold text-[#6c7353]">
//                     Up to
//                   </p>
//                   <h2 className="text-4xl font-black leading-none text-[#254a5c] sm:text-5xl">
//                     {topDiscountPercent}%
//                   </h2>
//                   <span className="text-sm font-extrabold text-[#254a5c]">
//                     OFF
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//     </>
//   );
// }



"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import {
  Heart,
  Star,
  ShoppingCart,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner";
import CartSidebar from "../CartSidebar";
import BuyNowChoiceModal from "../BuyNowChoiceModal"; // adjust path if needed

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const PRODUCTS_API = `${API_BASE}/api/products?limit=100&sort=newest&isActive=true`;

const MAX_DOTS = 3;

// ============================================
// RESPONSIVE PAGE SIZE
// Desktop (>=lg): 4 per row → 4 per page
// Mobile (<lg): 2 per row → 2 per page
// ============================================
const useProductsPerPage = () => {
  const [perPage, setPerPage] = useState(4);

  useEffect(() => {
    const compute = () => {
      const isSmall = window.matchMedia("(max-width: 1023px)").matches;
      setPerPage(isSmall ? 2 : 4);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return perPage;
};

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
    name: p.productName || p.name || "Product",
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
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const productId = product.id;
  const productSlug = product.slug || productId;
  const isOutOfStock = product.stockQuantity <= 0;

  const hasMultipleImages = product.images.length > 1;
  const primaryImage = product.images[activeImageIndex] || "/placeholder-product.jpg";
  const hoverImage = product.images[1] || primaryImage;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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

  const completeBuyNow = async (mode) => {
    if (cartLoading) return;
    setCartLoading(true);
    const toastId = toast.loading("Preparing checkout...");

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

        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event("cart-update"));

        sessionStorage.setItem(
          "buyNow",
          JSON.stringify({
            productId,
            productName: product.name,
            productSlug,
            ts: Date.now(),
          })
        );

        toast.success("Redirecting to checkout...", { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
      } else {
        toast.error(data.error || "Failed to buy now", { id: toastId });
      }
    } catch (err) {
      console.error("Buy now error:", err);
      toast.error("Network error. Please try again.", { id: toastId });
    } finally {
      setCartLoading(false);
    }
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      toast.error("Product is out of stock!");
      return;
    }
    if (cartLoading) return;

    setCartLoading(true);
    const toastId = toast.loading("Checking your cart...");

    try {
      const token = localStorage.getItem("token");
      let sessionId = localStorage.getItem("cartSessionId");
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem("cartSessionId", sessionId);
      }
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers["x-session-id"] = sessionId;

      const res = await fetch(`${API_BASE}/api/cart`, { headers });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.error || "Failed to check your cart", { id: toastId });
        return;
      }

      if (data.sessionId && !token)
        localStorage.setItem("cartSessionId", data.sessionId);

      toast.dismiss(toastId);

      if (data.data?.items?.length > 0) {
        setShowBuyNowChoice(true);
        return;
      }

      await completeBuyNow("only");
    } catch (err) {
      console.error("Buy now cart check error:", err);
      toast.error("Network error. Please try again.", { id: toastId });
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
    setActiveImageIndex((prev) =>
      (prev - 1 + product.images.length) % product.images.length
    );
  };
  const handleNextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  // Small devices: always show love + view icons. Desktop: hover-reveal.
  const actionVisibility = isMobile
    ? "opacity-100"
    : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
        -{product.discount}%
      </span>

      <div
        className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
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
      </div>

      {isOutOfStock && (
        <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
          <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
            Out of Stock
          </span>
        </div>
      )}

      <Link href={`/product/${productSlug}`}>
        <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-[#f9f6ef] sm:h-40">
          <img
            src={primaryImage}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
              isHovered && product.images.length > 1 && activeImageIndex === 0
                ? "opacity-0"
                : "opacity-100 group-hover:scale-105"
            }`}
          />
          {product.images.length > 1 && activeImageIndex === 0 && (
            <img
              src={hoverImage}
              alt={`${product.name} alternate`}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                isHovered ? "opacity-100 scale-105" : "opacity-0"
              }`}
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
                aria-label={isInCart ? "View in cart" : "Add to cart"}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
                  isInCart
                    ? "bg-[#2B7D4A] text-white"
                    : "border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]"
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

        <BuyNowChoiceModal
          isOpen={showBuyNowChoice}
          product={{ productName: product.name }}
          onClose={() => setShowBuyNowChoice(false)}
          onBuyOnlyThis={() => {
            setShowBuyNowChoice(false);
            completeBuyNow("only");
          }}
          onBuyAllWithCart={() => {
            setShowBuyNowChoice(false);
            completeBuyNow("all");
          }}
        />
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

  const productsPerPage = useProductsPerPage();
  const [page, setPage] = useState(0);

  const maxStartIndex = Math.max(0, products.length - productsPerPage);
  const totalWindows = maxStartIndex + 1;

  const visibleProducts = useMemo(() => {
    const start = Math.min(page, maxStartIndex);
    return products.slice(start, start + productsPerPage);
  }, [products, page, maxStartIndex, productsPerPage]);

  useEffect(() => {
    if (page > maxStartIndex) setPage(maxStartIndex);
  }, [maxStartIndex, page]);

  useEffect(() => {
    setPage(0);
  }, [productsPerPage]);

  const nextPage = () => {
    if (page < maxStartIndex) setPage((p) => p + 1);
  };
  const prevPage = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  // ---- Capped dots (max 3) ----
  const dotCount = Math.min(totalWindows, MAX_DOTS);
  const activeDot =
    totalWindows <= 1
      ? 0
      : Math.round((page / Math.max(1, maxStartIndex)) * (dotCount - 1));

  const goToDot = (i) => {
    if (dotCount <= 1) return;
    const target = Math.round((i / (dotCount - 1)) * maxStartIndex);
    setPage(Math.max(0, Math.min(maxStartIndex, target)));
  };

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

        const top = discounted.slice(0, 20).map(mapProduct);
        if (isMounted) {
          setProducts(top);
          await checkCartStatus(top);
          setPage(0);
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

          <div className="mb-4 lg:hidden">
            <div className="relative mx-auto h-56 w-full max-w-sm overflow-hidden rounded-3xl bg-[#f9f6ef]">
              <img
                src="/images/hug2.png"
                alt="Happy child hugging a teddy bear"
                className="absolute inset-0 h-full w-full object-contain object-center"
              />
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#FFE6A7] shadow-md">
                  <p className="text-[10px] font-semibold text-[#6c7353]">
                    Up to
                  </p>
                  <h2 className="text-3xl font-black leading-none text-[#254a5c]">
                    {topDiscountPercent}%
                  </h2>
                  <span className="text-[11px] font-extrabold text-[#254a5c]">
                    OFF
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {visibleProducts.map((product) => (
                  <DiscountedProductCard
                    key={product.id}
                    product={product}
                    isInCart={productsInCart[product.id] || false}
                    onCartStatusChange={onCartStatusChange}
                    onViewInCart={() => setIsCartOpen(true)}
                  />
                ))}
              </div>

              {totalWindows > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={prevPage}
                    disabled={page === 0}
                    aria-label="Previous products"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee8dc] bg-white text-[#344638] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {/* Capped dots (max 3) */}
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: dotCount }, (_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => goToDot(i)}
                        aria-label={`Go to products window ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeDot ? "w-6" : "w-1.5"
                        }`}
                        style={{
                          backgroundColor:
                            i === activeDot ? "#3279B7" : "#cfd8e3",
                        }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={nextPage}
                    disabled={page >= maxStartIndex}
                    aria-label="Next products"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee8dc] bg-white text-[#344638] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="hidden lg:absolute lg:-top-12 lg:right-0 lg:bottom-auto lg:block lg:h-[calc(100%+3rem)] lg:w-[42%] lg:translate-x-[3rem] relative min-h-[440px] overflow-hidden rounded-l-3xl rounded-r-none">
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