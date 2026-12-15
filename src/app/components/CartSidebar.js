

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import { DotLottieReact } from '@lottiefiles/dotlottie-react';
// import {
//   ShoppingCart,
//   Trash2,
//   Plus,
//   Minus,
//   X,
//   CreditCard,
//   ShieldCheck,
//   Loader2,
//   ChevronRight,
//   AlertCircle,
//   AlertTriangle,
//   ShoppingBag,
//   Scale,
//   Check,
//   Palette,
//   Zap,
//   Package,
//   Layers,
//   Circle,
//   ChevronDown,
//   ChevronUp,
//   Gift,
//   Tag,
//   Eye,
//   ShoppingBasket,
//   Image as ImageIcon,
//   ChevronLeft,
// } from 'lucide-react';
// import { toast } from 'sonner';

// /* =========================================================
//    DESIGN TOKENS — aligned with site's Videos page + CTA
// ========================================================= */
// const BRAND = '#CC1D34';
// const BRAND_DARK = '#A7232E';
// const CREAM = '#F1EFE3';
// const PAGE_BG = '#f7f4ef';
// const TEXT_MAIN = '#29362f';
// const TEXT_MUTED = '#7e897e';
// const TEXT_SOFT = '#5a6660';
// const BORDER_SOFT = 'rgba(41, 54, 47, 0.08)';

// const FONT_HEADING = "'Fraunces', 'Playfair Display', Georgia, serif";
// const FONT_BODY = "'Plus Jakarta Sans', 'Inter', sans-serif";

// // Keep the same API for compatibility with existing helper calls
// const FONT_FAMILY = FONT_BODY;

// /* =========================================================
//    HELPERS (unchanged)
// ========================================================= */
// const getUnitLabel = (unit) => {
//   const units = { pcs: 'pcs', ton: 'ton', other: 'unit' };
//   return units[unit] || unit;
// };

// const getColorName = (color) => {
//   const colorMap = {
//     '#000000': 'Black', '#FFFFFF': 'White', '#FF0000': 'Red',
//     '#00FF00': 'Green', '#0000FF': 'Blue', '#FFFF00': 'Yellow',
//     '#FF00FF': 'Magenta', '#00FFFF': 'Cyan', '#FFA500': 'Orange',
//     '#800080': 'Purple', '#008000': 'Dark Green', '#FFC0CB': 'Pink',
//     '#A52A2A': 'Brown', '#808080': 'Gray', '#C0C0C0': 'Silver',
//     '#4A90E2': 'Blue', '#FF6B6B': 'Red', '#4ECDC4': 'Teal',
//     '#45B7D1': 'Sky Blue', '#96CEB4': 'Mint', '#FFEAA7': 'Cream',
//     '#DDA0DD': 'Plum', '#98D8C8': 'Seafoam', '#F7DC6F': 'Gold',
//     '#BB8FCE': 'Lavender',
//   };
//   return colorMap[color] || color;
// };

// const recalculateTotals = (items) => {
//   const validItems = items.filter(
//     (item) => typeof item.quantity === 'number' && item.quantity > 0
//   );
//   const totalItems = validItems.reduce(
//     (sum, item) => sum + (item.quantity || 0),
//     0
//   );
//   const subtotal = validItems.reduce((sum, item) => {
//     let price = 0;
//     const isSubVariant = !!(
//       item.subVariantId &&
//       item.subVariantId !== 'null' &&
//       item.subVariantId !== ''
//     );
//     const isVariant = !!(
//       item.variantId &&
//       item.variantId !== 'null' &&
//       item.variantId !== ''
//     );

//     if (isSubVariant) {
//       if (item.variantDiscountPrice > 0) price = item.variantDiscountPrice;
//       else if (item.variantRegularPrice > 0)
//         price = item.variantRegularPrice;
//     } else if (isVariant) {
//       if (item.variantDiscountPrice > 0) price = item.variantDiscountPrice;
//       else if (item.variantRegularPrice > 0)
//         price = item.variantRegularPrice;
//     }

//     if (price === 0) {
//       if (item.discountPrice > 0) price = item.discountPrice;
//       else price = item.regularPrice || 0;
//     }
//     return sum + price * (item.quantity || 0);
//   }, 0);
//   return { totalItems, subtotal };
// };

// const groupItemsByProduct = (items) => {
//   const grouped = {};

//   items.forEach((item) => {
//     const productId = item.productId.toString();

//     if (!grouped[productId]) {
//       grouped[productId] = {
//         productId: item.productId,
//         productName: item.productName,
//         productSlug: item.productSlug,
//         image: item.image,
//         regularPrice: item.regularPrice,
//         discountPrice: item.discountPrice,
//         unit: item.unit || 'pcs',
//         hasVariants: item.hasVariants || false,
//         variants: [],
//         totalQuantity: 0,
//         subtotal: 0,
//         variantTypes: item.variantTypes || [],
//       };
//     }

//     const isSubVariant = !!(
//       item.subVariantId &&
//       item.subVariantId !== 'null' &&
//       item.subVariantId !== ''
//     );
//     const isVariant = !!(
//       item.variantId &&
//       item.variantId !== 'null' &&
//       item.variantId !== ''
//     );

//     let price = 0;

//     if (isSubVariant) {
//       if (item.variantDiscountPrice > 0)
//         price = Number(item.variantDiscountPrice);
//       else if (item.variantRegularPrice > 0)
//         price = Number(item.variantRegularPrice);
//     } else if (isVariant) {
//       if (item.variantDiscountPrice > 0)
//         price = Number(item.variantDiscountPrice);
//       else if (item.variantRegularPrice > 0)
//         price = Number(item.variantRegularPrice);
//     }

//     if (price === 0 && item.quantity > 0) {
//       if (item.discountPrice > 0) price = Number(item.discountPrice);
//       else price = Number(item.regularPrice) || 0;
//     }

//     let imageToUse = null;

//     if (isSubVariant) {
//       if (
//         item.variantImage &&
//         item.variantImage !== '' &&
//         item.variantImage !== 'https://via.placeholder.com/32'
//       )
//         imageToUse = item.variantImage;
//       else if (
//         item.image &&
//         item.image !== '' &&
//         item.image !== 'https://via.placeholder.com/32'
//       )
//         imageToUse = item.image;
//     } else if (isVariant) {
//       if (
//         item.variantImage &&
//         item.variantImage !== '' &&
//         item.variantImage !== 'https://via.placeholder.com/32'
//       )
//         imageToUse = item.variantImage;
//       else if (
//         item.image &&
//         item.image !== '' &&
//         item.image !== 'https://via.placeholder.com/32'
//       )
//         imageToUse = item.image;
//     }

//     if (!imageToUse) imageToUse = item.image || null;

//     const isVariantOrSub = isVariant || isSubVariant;

//     const displayRegularPrice = isVariantOrSub
//       ? Number(item.variantRegularPrice) || 0
//       : Number(item.regularPrice) || 0;

//     const displayDiscountPrice = isVariantOrSub
//       ? Number(item.variantDiscountPrice) || 0
//       : Number(item.discountPrice) || 0;

//     const variantInfo = {
//       itemId: item._id,
//       quantity: item.quantity,
//       selectedColor: item.selectedColor || null,
//       variantId: item.variantId || null,
//       variantName: item.variantName || null,
//       variantType: item.variantType || null,
//       subVariantId: item.subVariantId || null,
//       subVariantName: item.subVariantName || null,
//       variantRegularPrice: Number(item.variantRegularPrice) || 0,
//       variantDiscountPrice: Number(item.variantDiscountPrice) || 0,
//       stockQuantity: item.stockQuantity || 0,
//       image: imageToUse,
//       price: price,
//       productImage: item.image,
//       regularPrice: displayRegularPrice,
//       discountPrice: displayDiscountPrice,
//       hasVariants: item.hasVariants || false,
//       isSubVariant: isSubVariant,
//       isVariant: isVariant,
//       isBaseProduct: !isVariant && !isSubVariant,
//     };

//     grouped[productId].variants.push(variantInfo);
//     grouped[productId].totalQuantity += item.quantity;
//     grouped[productId].subtotal += price * item.quantity;
//   });

//   return Object.values(grouped);
// };

// /* =========================================================
//    MAIN CART SIDEBAR COMPONENT
// ========================================================= */
// export default function CartSidebar({ isOpen, onClose }) {
//   const router = useRouter();
//   const [cart, setCart] = useState({ items: [], totalItems: 0, subtotal: 0 });
//   const [loading, setLoading] = useState(true);
//   const [updatingItems, setUpdatingItems] = useState({});
//   const [isClearing, setIsClearing] = useState(false);
//   const [showClearModal, setShowClearModal] = useState(false);
//   const [productVariants, setProductVariants] = useState({});
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [addingVariant, setAddingVariant] = useState({});
//   const [expandedProducts, setExpandedProducts] = useState({});

//   const isMounted = useRef(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     setIsLoggedIn(!!token);
//   }, []);

//   useEffect(() => {
//     const handleAuthChange = () => {
//       const token = localStorage.getItem('token');
//       const newIsLoggedIn = !!token;
//       setIsLoggedIn(newIsLoggedIn);
//       if (newIsLoggedIn && isOpen) fetchCart();
//     };

//     window.addEventListener('auth-change', handleAuthChange);
//     window.addEventListener('storage', (e) => {
//       if (e.key === 'token') handleAuthChange();
//     });

//     return () => {
//       window.removeEventListener('auth-change', handleAuthChange);
//       window.removeEventListener('storage', handleAuthChange);
//     };
//   }, [isOpen]);

//   const fetchProductDetails = async (items) => {
//     if (!items || items.length === 0) return {};
//     const uniqueProductIds = [...new Set(items.map((item) => item.productId))];
//     if (uniqueProductIds.length === 0) return {};

//     try {
//       const productData = {};
//       for (const productId of uniqueProductIds) {
//         const response = await fetch(
//           `http://localhost:5000/api/products/${productId}`
//         );
//         const data = await response.json();
//         if (data.success) {
//           const product = data.data.product;
//           productData[productId] = {
//             colors: product.colors || [],
//             variantTypes: product.variantTypes || [],
//             hasVariants: product.hasVariants || false,
//             images: product.images || [],
//           };
//         }
//       }
//       return productData;
//     } catch (error) {
//       console.error('Error fetching product details:', error);
//       return {};
//     }
//   };

//   const fetchCart = async () => {
//     if (!isMounted.current) return;

//     try {
//       const token = localStorage.getItem('token');
//       let sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};

//       if (!token && !sessionId) {
//         sessionId = `guest_${Date.now()}_${Math.random()
//           .toString(36)
//           .substring(7)}`;
//         localStorage.setItem('cartSessionId', sessionId);
//       }

//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//         const response = await fetch(
//           'http://localhost:5000/api/cart/user',
//           { headers }
//         );
//         const data = await response.json();

//         if (!isMounted.current) return;

//         if (data.success) {
//           setCart(data.data);
//           const details = await fetchProductDetails(data.data.items || []);
//           setProductVariants(details);
//         } else {
//           setCart({ items: [], totalItems: 0, subtotal: 0 });
//         }
//       } else if (sessionId) {
//         headers['x-session-id'] = sessionId;
//         const response = await fetch('http://localhost:5000/api/cart', {
//           headers,
//         });
//         const data = await response.json();

//         if (!isMounted.current) return;

//         if (data.success) {
//           setCart(data.data);
//           const details = await fetchProductDetails(data.data.items || []);
//           setProductVariants(details);
//         } else {
//           if (
//             data.error === 'Session not found' ||
//             data.error === 'Invalid session'
//           ) {
//             localStorage.removeItem('cartSessionId');
//             await fetchCart();
//             return;
//           }
//           setCart({ items: [], totalItems: 0, subtotal: 0 });
//         }
//       }
//     } catch (error) {
//       console.error('Fetch cart error:', error);
//       if (isMounted.current) setCart({ items: [], totalItems: 0, subtotal: 0 });
//     } finally {
//       if (isMounted.current) setLoading(false);
//     }
//   };

//   useEffect(() => {
//     isMounted.current = true;
//     return () => {
//       isMounted.current = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (isOpen) {
//       setLoading(true);
//       fetchCart();
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (isOpen) fetchCart();
//     };
//     window.addEventListener('cart-update', handleCartUpdate);
//     return () =>
//       window.removeEventListener('cart-update', handleCartUpdate);
//   }, [isOpen]);

//   const updateQuantity = async (itemId, newQuantity) => {
//     if (isNaN(newQuantity) || newQuantity === null || newQuantity === '')
//       return;

//     const parsedQuantity = parseInt(newQuantity, 10);

//     if (parsedQuantity < 1) {
//       removeItem(itemId);
//       return;
//     }

//     const currentItem = cart.items.find((item) => item._id === itemId);
//     if (currentItem && parsedQuantity > currentItem.stockQuantity) {
//       toast.error(`Only ${currentItem.stockQuantity} items available`);
//       return;
//     }

//     setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
//     const previousCart = { ...cart };

//     setCart((prevCart) => {
//       const updatedItems = prevCart.items.map((item) => {
//         if (item._id === itemId)
//           return { ...item, quantity: parsedQuantity };
//         return item;
//       });
//       const { totalItems, subtotal } = recalculateTotals(updatedItems);
//       return { ...prevCart, items: updatedItems, totalItems, subtotal };
//     });

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(
//         `http://localhost:5000/api/cart/${itemId}`,
//         {
//           method: 'PUT',
//           headers,
//           body: JSON.stringify({ quantity: parsedQuantity }),
//         }
//       );

//       const data = await response.json();

//       if (data.success) {
//         setCart(data.data);
//         window.dispatchEvent(new Event('cart-update'));
//       } else {
//         setCart(previousCart);
//         toast.error(data.error || 'Failed to update');
//       }
//     } catch (error) {
//       console.error('Update error:', error);
//       setCart(previousCart);
//       toast.error('Failed to update');
//     } finally {
//       setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
//     }
//   };

//   const removeItem = async (itemId) => {
//     setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
//     const previousCart = { ...cart };

//     setCart((prevCart) => {
//       const updatedItems = prevCart.items.filter(
//         (item) => item._id !== itemId
//       );
//       const { totalItems, subtotal } = recalculateTotals(updatedItems);
//       return { ...prevCart, items: updatedItems, totalItems, subtotal };
//     });

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(
//         `http://localhost:5000/api/cart/${itemId}`,
//         { method: 'DELETE', headers }
//       );

//       const data = await response.json();

//       if (data.success) {
//         setCart(data.data);
//         window.dispatchEvent(new Event('cart-update'));
//         toast.success('Item removed');
//       } else {
//         setCart(previousCart);
//         toast.error(data.error || 'Failed to remove');
//       }
//     } catch (error) {
//       console.error('Remove error:', error);
//       setCart(previousCart);
//       toast.error('Failed to remove');
//     } finally {
//       setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
//     }
//   };

//   const removeProduct = async (productId) => {
//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const response = await fetch(
//         `http://localhost:5000/api/cart/product/${productId}`,
//         { method: 'DELETE', headers }
//       );

//       const data = await response.json();

//       if (data.success) {
//         setCart(data.data);
//         window.dispatchEvent(new Event('cart-update'));
//         toast.success('Product removed from cart');
//       } else {
//         toast.error(data.error || 'Failed to remove product');
//       }
//     } catch (error) {
//       console.error('Remove product error:', error);
//       toast.error('Failed to remove product');
//     }
//   };

//   const addVariantToCart = async (productId, variant) => {
//     const hasSubVariants =
//       variant.subVariants && variant.subVariants.length > 0;
//     const key = `${productId}_${variant.id}`;
//     setAddingVariant((prev) => ({ ...prev, [key]: true }));

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const variantImage = variant.image || variant.images?.[0] || null;
//       const variantRegularPrice = variant.regularPrice || 0;
//       const variantDiscountPrice = variant.discountPrice || 0;

//       if (hasSubVariants && variant.subVariants.length > 0) {
//         const firstSubVariant = variant.subVariants[0];

//         const response = await fetch('http://localhost:5000/api/cart', {
//           method: 'POST',
//           headers,
//           body: JSON.stringify({
//             productId,
//             quantity: 1,
//             variantId: variant.id,
//             variantName: variant.name,
//             variantType: variant.type,
//             subVariantId: firstSubVariant.id,
//             subVariantName: firstSubVariant.name,
//             selectedColor:
//               firstSubVariant.color || variant.color || null,
//             variantRegularPrice:
//               firstSubVariant.regularPrice || variantRegularPrice,
//             variantDiscountPrice:
//               firstSubVariant.discountPrice || variantDiscountPrice,
//             image: firstSubVariant.images?.[0] || variantImage,
//             variantImage: firstSubVariant.images?.[0] || variantImage,
//           }),
//         });

//         const data = await response.json();

//         if (data.success) {
//           if (data.sessionId && !token)
//             localStorage.setItem('cartSessionId', data.sessionId);
//           setCart(data.data);
//           window.dispatchEvent(new Event('cart-update'));
//           toast.success(
//             `${firstSubVariant.name} (${variant.name}) added to cart`
//           );
//         } else {
//           toast.error(data.error || 'Failed to add variant');
//         }
//       } else {
//         const response = await fetch('http://localhost:5000/api/cart', {
//           method: 'POST',
//           headers,
//           body: JSON.stringify({
//             productId,
//             quantity: 1,
//             variantId: variant.id,
//             variantName: variant.name,
//             variantType: variant.type,
//             selectedColor: variant.color || null,
//             variantRegularPrice,
//             variantDiscountPrice,
//             image: variantImage,
//             variantImage,
//           }),
//         });

//         const data = await response.json();

//         if (data.success) {
//           if (data.sessionId && !token)
//             localStorage.setItem('cartSessionId', data.sessionId);
//           setCart(data.data);
//           window.dispatchEvent(new Event('cart-update'));
//           toast.success(`${variant.name} added to cart`);
//         } else {
//           toast.error(data.error || 'Failed to add variant');
//         }
//       }
//     } catch (error) {
//       console.error('Add variant error:', error);
//       toast.error('Failed to add variant');
//     } finally {
//       setAddingVariant((prev) => ({ ...prev, [key]: false }));
//     }
//   };

//   const addSpecificSubVariantToCart = async (
//     productId,
//     variantId,
//     subVariant,
//     parentVariantName,
//     parentVariantType
//   ) => {
//     const key = `${productId}_${variantId}_${subVariant.id}`;
//     setAddingVariant((prev) => ({ ...prev, [key]: true }));

//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = { 'Content-Type': 'application/json' };

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;

//       const subVariantImage =
//         subVariant.image || subVariant.images?.[0] || null;
//       const subVariantRegularPrice = subVariant.regularPrice || 0;
//       const subVariantDiscountPrice = subVariant.discountPrice || 0;

//       const response = await fetch('http://localhost:5000/api/cart', {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({
//           productId,
//           quantity: 1,
//           variantId,
//           variantName: parentVariantName,
//           variantType: parentVariantType,
//           subVariantId: subVariant.id,
//           subVariantName: subVariant.name,
//           selectedColor: subVariant.color || null,
//           variantRegularPrice: subVariantRegularPrice,
//           variantDiscountPrice: subVariantDiscountPrice,
//           image: subVariantImage,
//           variantImage: subVariantImage,
//         }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         if (data.sessionId && !token)
//           localStorage.setItem('cartSessionId', data.sessionId);
//         setCart(data.data);
//         window.dispatchEvent(new Event('cart-update'));
//         toast.success(
//           `${subVariant.name} (${parentVariantName}) added to cart`
//         );
//       } else {
//         toast.error(data.error || 'Failed to add sub-variant');
//       }
//     } catch (error) {
//       console.error('Add sub-variant error:', error);
//       toast.error('Failed to add sub-variant');
//     } finally {
//       setAddingVariant((prev) => ({ ...prev, [key]: false }));
//     }
//   };

//   const clearCart = async () => {
//     setIsClearing(true);
//     try {
//       const token = localStorage.getItem('token');
//       const sessionId = localStorage.getItem('cartSessionId');
//       const headers = {};

//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else if (sessionId) headers['x-session-id'] = sessionId;
//       else {
//         toast.error('No session found');
//         setIsClearing(false);
//         return;
//       }

//       const response = await fetch('http://localhost:5000/api/cart', {
//         method: 'DELETE',
//         headers,
//       });

//       const data = await response.json();

//       if (data.success) {
//         setCart({ items: [], totalItems: 0, subtotal: 0 });
//         window.dispatchEvent(new Event('cart-update'));
//         toast.success('Cart cleared successfully');
//         setShowClearModal(false);
//       } else {
//         toast.error(data.error || 'Failed to clear cart');
//       }
//     } catch (error) {
//       console.error('Clear cart error:', error);
//       toast.error('Failed to clear cart');
//     } finally {
//       setIsClearing(false);
//     }
//   };

//   const proceedToCheckout = () => {
//     if (!cart?.items?.length) {
//       toast.error('Your cart is empty');
//       return;
//     }

//     const itemsNeedingColor = cart.items.filter((item) => {
//       const productDetail = productVariants[item.productId];
//       if (
//         !productDetail ||
//         !productDetail.colors ||
//         productDetail.colors.length === 0
//       )
//         return false;

//       const hasValidColor =
//         item.selectedColor &&
//         item.selectedColor !== '' &&
//         item.selectedColor !== null &&
//         item.selectedColor !== 'null' &&
//         item.selectedColor !== 'undefined';

//       return !hasValidColor;
//     });

//     const itemsNeedingVariant = cart.items.filter((item) => {
//       const productDetail = productVariants[item.productId];
//       if (productDetail && productDetail.hasVariants) {
//         return (
//           !item.variantId ||
//           item.variantId === '' ||
//           item.variantId === 'null'
//         );
//       }
//       return false;
//     });

//     const outOfStockItems = cart.items.filter(
//       (item) => item.stockQuantity <= 0
//     );

//     if (itemsNeedingColor.length > 0) {
//       toast.error(
//         <div className="space-y-1">
//           <p className="font-semibold">Please select colors for:</p>
//           <ul className="text-xs space-y-0.5 list-disc list-inside">
//             {itemsNeedingColor.slice(0, 3).map((item, i) => (
//               <li key={i}>{item.productName}</li>
//             ))}
//             {itemsNeedingColor.length > 3 && (
//               <li>
//                 And {itemsNeedingColor.length - 3} more item(s)...
//               </li>
//             )}
//           </ul>
//           <p className="text-xs text-gray-500 mt-1">
//             Click on a color swatch to select
//           </p>
//         </div>,
//         { duration: 5000 }
//       );
//       return;
//     }

//     if (itemsNeedingVariant.length > 0) {
//       toast.error(
//         <div className="space-y-1">
//           <p className="font-semibold">Please select variants for:</p>
//           <ul className="text-xs space-y-0.5 list-disc list-inside">
//             {itemsNeedingVariant.slice(0, 3).map((item, i) => (
//               <li key={i}>{item.productName}</li>
//             ))}
//             {itemsNeedingVariant.length > 3 && (
//               <li>
//                 And {itemsNeedingVariant.length - 3} more item(s)...
//               </li>
//             )}
//           </ul>
//           <p className="text-xs text-gray-500 mt-1">
//             Please update variant selections in product page
//           </p>
//         </div>,
//         { duration: 5000 }
//       );
//       return;
//     }

//     if (outOfStockItems.length > 0) {
//       toast.error(
//         <div className="space-y-1">
//           <p className="font-semibold">
//             Some items are out of stock:
//           </p>
//           <ul className="text-xs space-y-0.5 list-disc list-inside">
//             {outOfStockItems.slice(0, 3).map((item, i) => (
//               <li key={i}>{item.productName}</li>
//             ))}
//             {outOfStockItems.length > 3 && (
//               <li>
//                 And {outOfStockItems.length - 3} more item(s)...
//               </li>
//             )}
//           </ul>
//           <p className="text-xs text-gray-500 mt-1">
//             Please remove these items to proceed
//           </p>
//         </div>,
//         { duration: 5000 }
//       );
//       return;
//     }

//     onClose();
//     router.push('/checkout');
//   };

//   const handleShopNow = () => {
//     onClose();
//     router.push('/products');
//   };

//   const groupedProducts =
//     cart.items.length > 0 ? groupItemsByProduct(cart.items) : [];

//   const hasMissingColors = cart.items.some((item) => {
//     const productDetail = productVariants[item.productId];
//     if (
//       !productDetail ||
//       !productDetail.colors ||
//       productDetail.colors.length === 0
//     )
//       return false;

//     const hasValidColor =
//       item.selectedColor &&
//       item.selectedColor !== '' &&
//       item.selectedColor !== null &&
//       item.selectedColor !== 'null' &&
//       item.selectedColor !== 'undefined';

//     return !hasValidColor;
//   });

//   const hasMissingVariants = cart.items.some((item) => {
//     const productDetail = productVariants[item.productId];
//     if (productDetail && productDetail.hasVariants) {
//       if (
//         !item.variantId ||
//         item.variantId === '' ||
//         item.variantId === 'null'
//       ) {
//         const hasValidVariant = cart.items.some(
//           (other) =>
//             other.productId.toString() === item.productId.toString() &&
//             other.variantId &&
//             other.variantId !== '' &&
//             other.variantId !== 'null'
//         );
//         if (hasValidVariant) return false;
//         return true;
//       }
//       return false;
//     }
//     return false;
//   });

//   const hasOutOfStockItems = cart.items.some(
//     (item) => item.stockQuantity <= 0
//   );
//   const canCheckout =
//     !hasMissingColors &&
//     !hasMissingVariants &&
//     !hasOutOfStockItems &&
//     cart.items.length > 0;

//   const toggleProductExpand = (productId) => {
//     setExpandedProducts((prev) => ({
//       ...prev,
//       [productId]: !prev[productId],
//     }));
//   };

//   const getAvailableVariants = (productId, productDetail) => {
//     if (!productDetail?.variantTypes) return [];

//     const cartVariantIds = cart.items
//       .filter((item) => item.productId.toString() === productId)
//       .map((item) => item.variantId)
//       .filter((id) => id);

//     const available = [];
//     productDetail.variantTypes.forEach((vt) => {
//       vt.variants.forEach((v) => {
//         if (!cartVariantIds.includes(v.id)) {
//           available.push({ ...v, type: vt.type });
//         }
//       });
//     });
//     return available;
//   };

//   const getAvailableSubVariants = (productId, variantId, productDetail) => {
//     if (!productDetail?.variantTypes) return [];

//     let targetVariant = null;
//     productDetail.variantTypes.forEach((vt) => {
//       vt.variants.forEach((v) => {
//         if (v.id === variantId) targetVariant = v;
//       });
//     });

//     if (!targetVariant || !targetVariant.subVariants) return [];

//     const cartSubVariantIds = cart.items
//       .filter(
//         (item) =>
//           item.productId.toString() === productId &&
//           item.variantId === variantId &&
//           item.subVariantId
//       )
//       .map((item) => item.subVariantId)
//       .filter((id) => id && id !== 'null' && id !== '');

//     return targetVariant.subVariants.filter(
//       (sv) => !cartSubVariantIds.includes(sv.id)
//     );
//   };

//   const productHasVariants = (productId) => {
//     const detail = productVariants[productId];
//     return detail?.hasVariants || false;
//   };

//   const variantHasSubVariants = (variantId, productDetail) => {
//     if (!productDetail?.variantTypes) return false;

//     for (const vt of productDetail.variantTypes) {
//       for (const v of vt.variants || []) {
//         if (
//           v.id === variantId &&
//           v.subVariants &&
//           v.subVariants.length > 0
//         ) {
//           return true;
//         }
//       }
//     }
//     return false;
//   };

//   /* =========================================================
//      RENDER
//   ========================================================= */
//   return (
//     <>
//       {/* Backdrop */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 bg-[#18221d]/60 backdrop-blur-md z-[9998]"
//           />
//         )}
//       </AnimatePresence>

//       {/* Sidebar */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ type: 'tween', duration: 0.3 }}
//             className="fixed right-0 top-0 h-full bg-[#f7f4ef] shadow-2xl z-[9999] flex flex-col w-[88%] sm:w-[420px] md:w-[460px] lg:w-[33.333%]"
//           >
//             {/* ============ HEADER ============ */}
//             <div className="relative flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f7f4ef] border-b border-[#29362f]/8 flex-shrink-0">
//               <div className="flex items-center gap-2.5">
//                 <div
//                   className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-[0_4px_14px_-4px_rgba(204,29,52,0.5)]"
//                   style={{ backgroundColor: BRAND }}
//                 >
//                   <ShoppingBag
//                     className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white"
//                     strokeWidth={1.8}
//                   />
//                 </div>
//                 <div>
//                   <h2
//                     className="text-[15px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#29362f] leading-tight"
//                     style={{ fontFamily: FONT_HEADING }}
//                   >
//                     Shopping Bag
//                   </h2>
//                   <p
//                     className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#7e897e] mt-0.5"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     Nishat&apos;s CREATION
//                   </p>
//                 </div>
//                 {cart.totalItems > 0 && (
//                   <span
//                     className="text-white text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full shadow-sm"
//                     style={{
//                       backgroundColor: BRAND,
//                       fontFamily: FONT_BODY,
//                     }}
//                   >
//                     {cart.totalItems}
//                   </span>
//                 )}
//               </div>
//               <button
//                 onClick={onClose}
//                 aria-label="Close cart"
//                 className="p-1.5 sm:p-2 rounded-full text-[#7e897e] hover:text-[#29362f] hover:bg-[#29362f]/5 transition-colors"
//               >
//                 <X className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
//               </button>
//             </div>

//             {/* ============ CART ITEMS ============ */}
//             <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3 sm:py-4 bg-[#f7f4ef]">
//               {loading ? (
//                 <div className="flex items-center justify-center py-20">
//                   <Loader2
//                     className="w-7 h-7 sm:w-8 sm:h-8 animate-spin"
//                     style={{ color: BRAND }}
//                   />
//                 </div>
//             ) : cart.items.length === 0 ? (
//   /* Empty state — aligned top, tighter spacing */
//   <div className="flex h-full flex-col items-center justify-start text-center px-4 pt-6 pb-6">
//     <div
//       className="flex items-center justify-center"
//       style={{ width: 180, height: 180, marginBottom: 0 }}
//     >
//       <DotLottieReact
//         src="/animations/Supermarket Cart.lottie"
//         loop
//         autoplay
//         style={{ width: '100%', height: '100%' }}
//       />
//     </div>
//     <h3
//       className="text-base sm:text-lg font-medium tracking-[-0.02em] text-[#29362f]"
//       style={{ fontFamily: FONT_HEADING, marginTop: -12 }}
//     >
//       Your bag is empty
//     </h3>
//     <p
//       className="text-[11px] sm:text-xs text-[#7e897e] max-w-[240px] mx-auto leading-relaxed"
//       style={{ fontFamily: FONT_BODY, marginTop: 4, marginBottom: 20 }}
//     >
//       Looks like you haven&apos;t added anything yet.
//     </p>
//     <button
//       onClick={handleShopNow}
//       className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 text-white font-semibold text-[11px] sm:text-xs uppercase tracking-[0.14em] rounded-full transition-all hover:opacity-90 shadow-[0_6px_20px_-6px_rgba(204,29,52,0.55)]"
//       style={{
//         backgroundColor: BRAND,
//         fontFamily: FONT_BODY,
//       }}
//     >
//       <ShoppingBag
//         className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//         strokeWidth={2}
//       />
//       Start Shopping
//     </button>
//   </div>
// ) : (
//                 <div className="space-y-3 sm:space-y-3.5">
//                   {groupedProducts.map((productGroup) => {
//                     const productDetail =
//                       productVariants[productGroup.productId];
//                     const productImage =
//                       productDetail?.images?.[0]?.url ||
//                       productGroup.image ||
//                       null;
//                     const availableVariants = getAvailableVariants(
//                       productGroup.productId,
//                       productDetail
//                     );
//                     const hasVariants = productHasVariants(
//                       productGroup.productId
//                     );
//                     const isProductExpanded =
//                       expandedProducts[productGroup.productId] !== false;

//                     const variantItems = hasVariants
//                       ? productGroup.variants.filter(
//                           (v) => !v.isBaseProduct
//                         )
//                       : productGroup.variants;

//                     if (
//                       variantItems.length === 0 &&
//                       availableVariants.length === 0
//                     )
//                       return null;

//                     const showProductHeader = hasVariants;

//                     return (
//                       <div
//                         key={productGroup.productId}
//                         className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#29362f]/8 overflow-hidden transition-all hover:border-[#29362f]/15 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_24px_-12px_rgba(41,54,47,0.08)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(41,54,47,0.12)]"
//                       >
//                         {/* -------- Product Header (variants only) -------- */}
//                         {showProductHeader && (
//                           <div className="flex items-start gap-2.5 p-3 sm:p-3.5 bg-[#F1EFE3]/60 border-b border-[#29362f]/6">
//                             <Link
//                               href={`/product/${
//                                 productGroup.productSlug ||
//                                 productGroup.productId
//                               }`}
//                             >
//                               <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#29362f]/8 bg-white flex-shrink-0">
//                                 <img
//                                   src={
//                                     productImage ||
//                                     'https://via.placeholder.com/64?text=Product'
//                                   }
//                                   alt={productGroup.productName}
//                                   className="w-full h-full object-contain p-1"
//                                   onError={(e) => {
//                                     e.target.src =
//                                       'https://via.placeholder.com/64?text=Product';
//                                   }}
//                                 />
//                               </div>
//                             </Link>

//                             <div className="flex-1 min-w-0">
//                               <Link
//                                 href={`/product/${
//                                   productGroup.productSlug ||
//                                   productGroup.productId
//                                 }`}
//                               >
//                                 <h3
//                                   className="text-[13px] sm:text-sm font-medium tracking-[-0.01em] text-[#29362f] hover:text-[#CC1D34] transition-colors line-clamp-2 leading-snug"
//                                   style={{ fontFamily: FONT_HEADING }}
//                                   title={productGroup.productName}
//                                 >
//                                   {productGroup.productName}
//                                 </h3>
//                               </Link>

//                               <div className="flex items-center gap-2 mt-1 flex-wrap">
//                                 <span
//                                   className="text-[14px] sm:text-base font-semibold tracking-[-0.02em]"
//                                   style={{
//                                     color: BRAND,
                                   
//                                   }}
//                                 >
//                                   ৳
//                                   {productGroup.subtotal.toFixed(2)}
//                                 </span>
//                                 {productGroup.discountPrice > 0 &&
//                                   productGroup.discountPrice <
//                                     productGroup.regularPrice && (
//                                     <span
//                                       className="text-[10px] sm:text-[11px] text-[#7e897e] line-through"
//                                       style={{ fontFamily: FONT_BODY }}
//                                     >
//                                       ৳
//                                       {productGroup.regularPrice.toFixed(
//                                         2
//                                       )}
//                                     </span>
//                                   )}
//                                 <span
//                                   className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] text-[#5a6660] bg-[#F1EFE3] px-1.5 py-0.5 rounded-full"
//                                   style={{ fontFamily: FONT_BODY }}
//                                 >
//                                   <Scale
//                                     className="w-2.5 h-2.5"
//                                     strokeWidth={1.6}
//                                   />
//                                   /{getUnitLabel(productGroup.unit)}
//                                 </span>
//                                 {variantItems.length > 0 && (
//                                   <span
//                                     className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] text-[#5a6660] bg-[#F1EFE3] px-1.5 py-0.5 rounded-full"
//                                     style={{ fontFamily: FONT_BODY }}
//                                   >
//                                     <Layers
//                                       className="w-2.5 h-2.5"
//                                       strokeWidth={1.6}
//                                     />
//                                     {variantItems.length}{' '}
//                                     {variantItems.length > 1
//                                       ? 'items'
//                                       : 'item'}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>

//                             <div className="flex items-center gap-0.5">
//                               {hasVariants && (
//                                 <button
//                                   onClick={() =>
//                                     toggleProductExpand(
//                                       productGroup.productId
//                                     )
//                                   }
//                                   className="p-1 rounded-full text-[#7e897e] hover:text-[#29362f] hover:bg-[#29362f]/5 transition-colors"
//                                   aria-label="Toggle variants"
//                                 >
//                                   {isProductExpanded ? (
//                                     <ChevronUp
//                                       className="w-3.5 h-3.5"
//                                       strokeWidth={1.8}
//                                     />
//                                   ) : (
//                                     <ChevronDown
//                                       className="w-3.5 h-3.5"
//                                       strokeWidth={1.8}
//                                     />
//                                   )}
//                                 </button>
//                               )}
//                               <button
//                                 onClick={() =>
//                                   removeProduct(
//                                     productGroup.productId
//                                   )
//                                 }
//                                 className="p-1 rounded-full text-[#7e897e]/70 hover:text-[#CC1D34] hover:bg-[#CC1D34]/5 transition-colors flex-shrink-0"
//                                 title="Remove product"
//                                 aria-label="Remove product"
//                               >
//                                 <Trash2
//                                   className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                                   strokeWidth={1.7}
//                                 />
//                               </button>
//                             </div>
//                           </div>
//                         )}

//                         {/* -------- Items -------- */}
//                         {(!hasVariants || isProductExpanded) && (
//                           <div className="p-2.5 sm:p-3 space-y-2.5">
//                             {/* Non-variant products */}
//                             {!hasVariants && (
//                               <div className="space-y-2">
//                                 {variantItems.map((variant) => {
//                                   const price =
//                                     variant.discountPrice > 0 &&
//                                     variant.discountPrice <
//                                       variant.regularPrice
//                                       ? variant.discountPrice
//                                       : variant.regularPrice;
//                                   const hasDiscount =
//                                     variant.discountPrice > 0 &&
//                                     variant.discountPrice <
//                                       variant.regularPrice;
//                                   const originalPrice =
//                                     variant.regularPrice;

//                                   return (
//                                     <div
//                                       key={variant.itemId}
//                                       className="bg-white/70 rounded-xl border border-[#29362f]/6 p-2.5 hover:border-[#29362f]/12 transition-all"
//                                     >
//                                       <div className="flex items-center gap-2.5">
//                                         <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#29362f]/8 flex-shrink-0 bg-[#F1EFE3]">
//                                           <img
//                                             src={
//                                               variant.image ||
//                                               productImage ||
//                                               'https://via.placeholder.com/40?text=P'
//                                             }
//                                             alt={
//                                               productGroup.productName
//                                             }
//                                             className="w-full h-full object-cover"
//                                             onError={(e) => {
//                                               e.target.src =
//                                                 'https://via.placeholder.com/40?text=P';
//                                             }}
//                                           />
//                                         </div>

//                                         <div className="flex-1 min-w-0">
//                                           <span
//                                             className="text-[12px] sm:text-[13px] font-medium text-[#29362f] leading-snug line-clamp-2 block"
//                                             style={{
//                                               fontFamily: FONT_BODY,
//                                             }}
//                                           >
//                                             {productGroup.productName}
//                                           </span>
//                                           <div className="flex items-center gap-1.5 mt-1 flex-wrap">
//                                             <span
//                                               className="text-[13px] sm:text-sm font-semibold tracking-[-0.01em]"
//                                               style={{
//                                                 color: BRAND,
                                               
//                                               }}
//                                             >
//                                               ৳
//                                               {Number(
//                                                 price
//                                               ).toFixed(2)}
//                                             </span>
//                                             {hasDiscount && (
//                                               <span
//                                                 className="text-[10px] text-[#7e897e] line-through"
//                                                 style={{
//                                                   fontFamily:
//                                                     FONT_BODY,
//                                                 }}
//                                               >
//                                                 ৳
//                                                 {Number(
//                                                   originalPrice
//                                                 ).toFixed(2)}
//                                               </span>
//                                             )}
//                                             {hasDiscount && (
//                                               <span
//                                                 className="text-[9px] font-semibold text-[#5a6660] bg-[#F1EFE3] px-1.5 py-0.5 rounded-full"
//                                                 style={{
//                                                   fontFamily:
//                                                     FONT_BODY,
//                                                 }}
//                                               >
//                                                 {Math.round(
//                                                   ((originalPrice -
//                                                     price) /
//                                                     originalPrice) *
//                                                     100
//                                                 )}
//                                                 % off
//                                               </span>
//                                             )}
//                                           </div>
//                                         </div>

//                                         <div className="flex items-center border border-[#29362f]/10 rounded-full overflow-hidden bg-white flex-shrink-0">
//                                           <button
//                                             onClick={() => {
//                                               const newQty = Math.max(
//                                                 1,
//                                                 variant.quantity - 1
//                                               );
//                                               updateQuantity(
//                                                 variant.itemId,
//                                                 newQty
//                                               );
//                                             }}
//                                             disabled={
//                                               updatingItems[
//                                                 variant.itemId
//                                               ] ||
//                                               variant.quantity <= 1
//                                             }
//                                             className="w-7 h-7 flex items-center justify-center hover:bg-[#F1EFE3] disabled:opacity-40 transition-colors text-[#5a6660] hover:text-[#29362f]"
//                                             aria-label="Decrease"
//                                           >
//                                             <Minus
//                                               className="w-2.5 h-2.5"
//                                               strokeWidth={2.2}
//                                             />
//                                           </button>

//                                           <span
//                                             className="w-8 text-center text-[12px] font-semibold text-[#29362f]"
//                                             style={{
//                                               fontFamily: FONT_BODY,
//                                             }}
//                                           >
//                                             {variant.quantity}
//                                           </span>

//                                           <button
//                                             onClick={() => {
//                                               const newQty =
//                                                 variant.quantity + 1;
//                                               if (
//                                                 newQty <=
//                                                 variant.stockQuantity
//                                               ) {
//                                                 updateQuantity(
//                                                   variant.itemId,
//                                                   newQty
//                                                 );
//                                               } else {
//                                                 toast.error(
//                                                   `Only ${variant.stockQuantity} items available`
//                                                 );
//                                               }
//                                             }}
//                                             disabled={
//                                               updatingItems[
//                                                 variant.itemId
//                                               ] ||
//                                               variant.quantity >=
//                                                 variant.stockQuantity
//                                             }
//                                             className="w-7 h-7 flex items-center justify-center hover:bg-[#F1EFE3] disabled:opacity-40 transition-colors text-[#5a6660] hover:text-[#29362f]"
//                                             aria-label="Increase"
//                                           >
//                                             <Plus
//                                               className="w-2.5 h-2.5"
//                                               strokeWidth={2.2}
//                                             />
//                                           </button>
//                                         </div>

//                                         <button
//                                           onClick={() =>
//                                             removeItem(variant.itemId)
//                                           }
//                                           disabled={
//                                             updatingItems[
//                                               variant.itemId
//                                             ]
//                                           }
//                                           className="p-1 rounded-full text-[#7e897e]/60 hover:text-[#CC1D34] hover:bg-[#CC1D34]/5 transition-colors flex-shrink-0 disabled:opacity-40"
//                                           title="Remove"
//                                           aria-label="Remove"
//                                         >
//                                           <X
//                                             className="w-3 h-3"
//                                             strokeWidth={2}
//                                           />
//                                         </button>
//                                       </div>
//                                     </div>
//                                   );
//                                 })}
//                               </div>
//                             )}

//                             {/* Variant products */}
//                             {hasVariants && (
//                               <>
//                                 {Object.entries(
//                                   variantItems.reduce((acc, v) => {
//                                     const key =
//                                       v.variantId || 'no-variant';
//                                     if (!acc[key]) acc[key] = [];
//                                     acc[key].push(v);
//                                     return acc;
//                                   }, {})
//                                 ).map(([variantId, items]) => {
//                                   const representative = items[0];
//                                   const availableSubVariants =
//                                     getAvailableSubVariants(
//                                       productGroup.productId,
//                                       variantId,
//                                       productDetail
//                                     );
//                                   const hasSubVariants =
//                                     variantHasSubVariants(
//                                       variantId,
//                                       productDetail
//                                     );

//                                   return (
//                                     <div
//                                       key={variantId}
//                                       className="rounded-xl border border-[#29362f]/8 bg-[#F1EFE3]/40 overflow-hidden"
//                                     >
//                                       <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-[#29362f]/6">
//                                         <Layers
//                                           className="w-3 h-3 flex-shrink-0"
//                                           style={{ color: BRAND }}
//                                           strokeWidth={1.9}
//                                         />
//                                         <span
//                                           className="text-[11px] font-semibold text-[#29362f] tracking-[-0.005em]"
//                                           style={{
//                                             fontFamily: FONT_BODY,
//                                           }}
//                                         >
//                                           {representative.variantName ||
//                                             'Variant'}
//                                         </span>
//                                         {representative.selectedColor && (
//                                           <Circle
//                                             className="w-2.5 h-2.5 flex-shrink-0"
//                                             strokeWidth={1.8}
//                                             style={{
//                                               color:
//                                                 representative.selectedColor,
//                                               fill: representative.selectedColor,
//                                             }}
//                                           />
//                                         )}
//                                         <span
//                                           className="text-[9px] text-[#7e897e] ml-auto uppercase tracking-[0.1em]"
//                                           style={{
//                                             fontFamily: FONT_BODY,
//                                           }}
//                                         >
//                                           {items.filter(
//                                             (i) => !i.isBaseProduct
//                                           ).length}{' '}
//                                           {items.filter(
//                                             (i) => !i.isBaseProduct
//                                           ).length > 1
//                                             ? 'options'
//                                             : 'option'}
//                                         </span>
//                                       </div>

//                                       <div className="p-2 space-y-2">
//                                         {items
//                                           .filter(
//                                             (v) => !v.isBaseProduct
//                                           )
//                                           .map((variant, index) => {
//                                             const isSubVariant =
//                                               variant.isSubVariant;
//                                             return (
//                                               <div
//                                                 key={
//                                                   variant.itemId ||
//                                                   `variant-${index}-${variant.variantId}`
//                                                 }
//                                                 className={
//                                                   isSubVariant
//                                                     ? 'ml-3 pl-2.5 border-l-2 border-[#CC1D34]/20'
//                                                     : ''
//                                                 }
//                                               >
//                                                 <div className="bg-white/80 rounded-xl border border-[#29362f]/6 p-2.5 hover:border-[#29362f]/12 transition-all">
//                                                   <div className="flex items-center gap-2.5">
//                                                     <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#29362f]/8 flex-shrink-0 bg-[#F1EFE3]">
//                                                       <img
//                                                         src={
//                                                           variant.image ||
//                                                           productImage ||
//                                                           'https://via.placeholder.com/40?text=V'
//                                                         }
//                                                         alt={
//                                                           variant.variantName ||
//                                                           'Variant'
//                                                         }
//                                                         className="w-full h-full object-cover"
//                                                         onError={(
//                                                           e
//                                                         ) => {
//                                                           e.target.src =
//                                                             'https://via.placeholder.com/40?text=V';
//                                                         }}
//                                                       />
//                                                     </div>

//                                                     <div className="flex-1 min-w-0">
//                                                       <div className="flex items-center gap-1.5 flex-wrap">
//                                                         <span
//                                                           className="text-[12px] font-medium text-[#29362f]"
//                                                           style={{
//                                                             fontFamily:
//                                                               FONT_BODY,
//                                                           }}
//                                                         >
//                                                           {variant.isSubVariant
//                                                             ? variant.subVariantName
//                                                             : variant.variantName}
//                                                         </span>
//                                                         {variant.selectedColor && (
//                                                           <span
//                                                             className="inline-flex items-center gap-1 text-[9px] text-[#5a6660]"
//                                                             style={{
//                                                               fontFamily:
//                                                                 FONT_BODY,
//                                                             }}
//                                                           >
//                                                             <Circle
//                                                               className="w-2.5 h-2.5"
//                                                               strokeWidth={
//                                                                 1.8
//                                                               }
//                                                               style={{
//                                                                 color:
//                                                                   variant.selectedColor,
//                                                                 fill: variant.selectedColor,
//                                                               }}
//                                                             />
//                                                             {getColorName(
//                                                               variant.selectedColor
//                                                             )}
//                                                           </span>
//                                                         )}
//                                                         {variant.isSubVariant && (
//                                                           <span
//                                                             className="text-[8px] font-semibold uppercase tracking-wider bg-[#29362f]/6 text-[#5a6660] px-1.5 py-0.5 rounded-full"
//                                                             style={{
//                                                               fontFamily:
//                                                                 FONT_BODY,
//                                                             }}
//                                                           >
//                                                             Sub
//                                                           </span>
//                                                         )}
//                                                         {variant.isVariant &&
//                                                           !variant.isSubVariant && (
//                                                             <span
//                                                               className="text-[8px] font-semibold uppercase tracking-wider text-white px-1.5 py-0.5 rounded-full"
//                                                               style={{
//                                                                 backgroundColor:
//                                                                   BRAND,
//                                                                 fontFamily:
//                                                                   FONT_BODY,
//                                                               }}
//                                                             >
//                                                               Variant
//                                                             </span>
//                                                           )}
//                                                       </div>
//                                                       <div className="flex items-center gap-1.5 mt-1 flex-wrap">
//                                                         <span
//                                                           className="text-[13px] font-semibold tracking-[-0.01em]"
//                                                           style={{
//                                                             color: BRAND,
                                                            
//                                                           }}
//                                                         >
//                                                           ৳
//                                                           {Number(
//                                                             variant.price
//                                                           ).toFixed(2)}
//                                                         </span>
//                                                         {variant.discountPrice >
//                                                           0 &&
//                                                           variant.discountPrice <
//                                                             variant.regularPrice && (
//                                                             <span
//                                                               className="text-[10px] text-[#7e897e] line-through"
//                                                               style={{
//                                                                 fontFamily:
//                                                                   FONT_BODY,
//                                                               }}
//                                                             >
//                                                               ৳
//                                                               {Number(
//                                                                 variant.regularPrice
//                                                               ).toFixed(
//                                                                 2
//                                                               )}
//                                                             </span>
//                                                           )}
//                                                         {variant.discountPrice >
//                                                           0 &&
//                                                           variant.discountPrice <
//                                                             variant.regularPrice && (
//                                                             <span
//                                                               className="text-[9px] font-semibold text-[#5a6660] bg-[#F1EFE3] px-1.5 py-0.5 rounded-full"
//                                                               style={{
//                                                                 fontFamily:
//                                                                   FONT_BODY,
//                                                               }}
//                                                             >
//                                                               {Math.round(
//                                                                 ((variant.regularPrice -
//                                                                   variant.discountPrice) /
//                                                                   variant.regularPrice) *
//                                                                   100
//                                                               )}
//                                                               % off
//                                                             </span>
//                                                           )}
//                                                       </div>
//                                                     </div>

//                                                     <div className="flex items-center border border-[#29362f]/10 rounded-full overflow-hidden bg-white flex-shrink-0">
//                                                       <button
//                                                         onClick={() => {
//                                                           const newQty =
//                                                             Math.max(
//                                                               1,
//                                                               variant.quantity -
//                                                                 1
//                                                             );
//                                                           updateQuantity(
//                                                             variant.itemId,
//                                                             newQty
//                                                           );
//                                                         }}
//                                                         disabled={
//                                                           updatingItems[
//                                                             variant.itemId
//                                                           ] ||
//                                                           variant.quantity <=
//                                                             1
//                                                         }
//                                                         className="w-7 h-7 flex items-center justify-center hover:bg-[#F1EFE3] disabled:opacity-40 transition-colors text-[#5a6660] hover:text-[#29362f]"
//                                                         aria-label="Decrease"
//                                                       >
//                                                         <Minus
//                                                           className="w-2.5 h-2.5"
//                                                           strokeWidth={
//                                                             2.2
//                                                           }
//                                                         />
//                                                       </button>

//                                                       <span
//                                                         className="w-8 text-center text-[12px] font-semibold text-[#29362f]"
//                                                         style={{
//                                                           fontFamily:
//                                                             FONT_BODY,
//                                                         }}
//                                                       >
//                                                         {variant.quantity}
//                                                       </span>

//                                                       <button
//                                                         onClick={() => {
//                                                           const newQty =
//                                                             variant.quantity +
//                                                             1;
//                                                           if (
//                                                             newQty <=
//                                                             variant.stockQuantity
//                                                           ) {
//                                                             updateQuantity(
//                                                               variant.itemId,
//                                                               newQty
//                                                             );
//                                                           } else {
//                                                             toast.error(
//                                                               `Only ${variant.stockQuantity} items available`
//                                                             );
//                                                           }
//                                                         }}
//                                                         disabled={
//                                                           updatingItems[
//                                                             variant.itemId
//                                                           ] ||
//                                                           variant.quantity >=
//                                                             variant.stockQuantity
//                                                         }
//                                                         className="w-7 h-7 flex items-center justify-center hover:bg-[#F1EFE3] disabled:opacity-40 transition-colors text-[#5a6660] hover:text-[#29362f]"
//                                                         aria-label="Increase"
//                                                       >
//                                                         <Plus
//                                                           className="w-2.5 h-2.5"
//                                                           strokeWidth={
//                                                             2.2
//                                                           }
//                                                         />
//                                                       </button>
//                                                     </div>

//                                                     <button
//                                                       onClick={() =>
//                                                         removeItem(
//                                                           variant.itemId
//                                                         )
//                                                       }
//                                                       disabled={
//                                                         updatingItems[
//                                                           variant.itemId
//                                                         ]
//                                                       }
//                                                       className="p-1 rounded-full text-[#7e897e]/60 hover:text-[#CC1D34] hover:bg-[#CC1D34]/5 transition-colors flex-shrink-0 disabled:opacity-40"
//                                                       title="Remove"
//                                                       aria-label="Remove"
//                                                     >
//                                                       <X
//                                                         className="w-3 h-3"
//                                                         strokeWidth={2}
//                                                       />
//                                                     </button>
//                                                   </div>
//                                                 </div>
//                                               </div>
//                                             );
//                                           })}

//                                         {/* Available sub-variants */}
//                                         {hasSubVariants &&
//                                           availableSubVariants.length >
//                                             0 && (
//                                             <div className="ml-3 pl-2.5 border-l-2 border-dashed border-[#29362f]/12 pt-1.5">
//                                               <p
//                                                 className="text-[9px] uppercase tracking-[0.14em] text-[#7e897e] mb-1.5"
//                                                 style={{
//                                                   fontFamily:
//                                                     FONT_BODY,
//                                                 }}
//                                               >
//                                                 Add sub-variant
//                                               </p>
//                                               <div className="flex flex-wrap gap-1.5">
//                                                 {availableSubVariants.map(
//                                                   (subVariant) => {
//                                                     const isAdding =
//                                                       addingVariant[
//                                                         `${productGroup.productId}_${variantId}_${subVariant.id}`
//                                                       ];
//                                                     return (
//                                                       <button
//                                                         key={
//                                                           subVariant.id
//                                                         }
//                                                         onClick={() =>
//                                                           addSpecificSubVariantToCart(
//                                                             productGroup.productId,
//                                                             variantId,
//                                                             subVariant,
//                                                             representative.variantName,
//                                                             representative.variantType
//                                                           )
//                                                         }
//                                                         disabled={
//                                                           isAdding
//                                                         }
//                                                         className="text-[10px] px-2.5 py-1 rounded-full border border-[#29362f]/15 hover:border-[#CC1D34] text-[#29362f] hover:text-[#CC1D34] transition-all flex items-center gap-1.5 disabled:opacity-50 bg-white/80"
//                                                         style={{
//                                                           fontFamily:
//                                                             FONT_BODY,
//                                                         }}
//                                                       >
//                                                         {isAdding ? (
//                                                           <Loader2
//                                                             className="w-2.5 h-2.5 animate-spin"
//                                                             strokeWidth={
//                                                               2
//                                                             }
//                                                           />
//                                                         ) : (
//                                                           <Plus
//                                                             className="w-2.5 h-2.5"
//                                                             strokeWidth={
//                                                               2.2
//                                                             }
//                                                           />
//                                                         )}
//                                                         {
//                                                           subVariant.name
//                                                         }
//                                                         {subVariant.color && (
//                                                           <span
//                                                             className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-black/10"
//                                                             style={{
//                                                               backgroundColor:
//                                                                 subVariant.color,
//                                                             }}
//                                                           />
//                                                         )}
//                                                       </button>
//                                                     );
//                                                   }
//                                                 )}
//                                               </div>
//                                             </div>
//                                           )}
//                                       </div>
//                                     </div>
//                                   );
//                                 })}
//                               </>
//                             )}

//                             {/* Add more variants */}
//                             {hasVariants &&
//                               availableVariants.length > 0 && (
//                                 <div
//                                   className={
//                                     variantItems.filter(
//                                       (v) => !v.isBaseProduct
//                                     ).length > 0
//                                       ? 'pt-2 border-t border-[#29362f]/6'
//                                       : ''
//                                   }
//                                 >
//                                   <p
//                                     className="text-[9px] uppercase tracking-[0.14em] text-[#7e897e] mb-2"
//                                     style={{
//                                       fontFamily: FONT_BODY,
//                                     }}
//                                   >
//                                     {variantItems.filter(
//                                       (v) => !v.isBaseProduct
//                                     ).length === 0
//                                       ? 'Select a variant'
//                                       : 'Add more variants'}
//                                   </p>
//                                   <div className="flex flex-wrap gap-1.5">
//                                     {availableVariants.map((v) => {
//                                       const isAdding =
//                                         addingVariant[
//                                           `${productGroup.productId}_${v.id}`
//                                         ];
//                                       const hasSubVar =
//                                         v.subVariants &&
//                                         v.subVariants.length > 0;

//                                       return (
//                                         <button
//                                           key={v.id}
//                                           onClick={() => {
//                                             addVariantToCart(
//                                               productGroup.productId,
//                                               {
//                                                 id: v.id,
//                                                 name: v.name,
//                                                 type: v.type,
//                                                 color: v.color,
//                                                 regularPrice:
//                                                   v.regularPrice || 0,
//                                                 discountPrice:
//                                                   v.discountPrice || 0,
//                                                 image:
//                                                   v.images?.[0] ||
//                                                   null,
//                                                 images:
//                                                   v.images || [],
//                                                 subVariants:
//                                                   v.subVariants || [],
//                                               }
//                                             );
//                                           }}
//                                           disabled={isAdding}
//                                           className={`text-[10px] px-2.5 py-1 rounded-full border transition-all flex items-center gap-1.5 disabled:opacity-50 ${
//                                             hasSubVar
//                                               ? 'border-amber-300/60 bg-amber-50/80 text-amber-800 hover:border-amber-400'
//                                               : 'border-[#29362f]/15 text-[#29362f] hover:border-[#CC1D34] hover:text-[#CC1D34] hover:bg-white/60'
//                                           }`}
//                                           style={{
//                                             fontFamily: FONT_BODY,
//                                           }}
//                                         >
//                                           {isAdding ? (
//                                             <Loader2
//                                               className="w-2.5 h-2.5 animate-spin"
//                                               strokeWidth={2}
//                                             />
//                                           ) : (
//                                             <Plus
//                                               className="w-2.5 h-2.5"
//                                               strokeWidth={2.2}
//                                             />
//                                           )}
//                                           {v.name}
//                                           {v.color && (
//                                             <span
//                                               className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-black/10"
//                                               style={{
//                                                 backgroundColor:
//                                                   v.color,
//                                               }}
//                                             />
//                                           )}
//                                           {hasSubVar && (
//                                             <span
//                                               className="text-[8px] bg-amber-200/70 text-amber-800 px-1.5 py-0.5 rounded-full font-semibold"
//                                               style={{
//                                                 fontFamily:
//                                                   FONT_BODY,
//                                               }}
//                                             >
//                                               {v.subVariants.length} sub
//                                             </span>
//                                           )}
//                                         </button>
//                                       );
//                                     })}
//                                   </div>
//                                 </div>
//                               )}

//                             {/* No variants */}
//                             {hasVariants &&
//                               variantItems.filter(
//                                 (v) => !v.isBaseProduct
//                               ).length === 0 &&
//                               availableVariants.length === 0 && (
//                                 <div
//                                   className="text-center py-6 text-[#7e897e] text-xs"
//                                   style={{ fontFamily: FONT_BODY }}
//                                 >
//                                   <AlertCircle
//                                     className="w-5 h-5 mx-auto mb-1.5 text-[#7e897e]/50"
//                                     strokeWidth={1.6}
//                                   />
//                                   <p>
//                                     No variants available for this
//                                     product
//                                   </p>
//                                 </div>
//                               )}
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}

//                   <button
//                     onClick={() => setShowClearModal(true)}
//                     disabled={isClearing}
//                     className="text-[#7e897e] hover:text-[#CC1D34] text-[11px] uppercase tracking-[0.14em] transition-colors mt-3 block text-center w-full py-2 hover:bg-[#CC1D34]/5 rounded-full"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     {isClearing ? (
//                       <span className="flex items-center justify-center gap-2">
//                         <Loader2
//                           className="w-3.5 h-3.5 animate-spin"
//                           style={{ color: BRAND }}
//                           strokeWidth={2}
//                         />
//                         Clearing...
//                       </span>
//                     ) : (
//                       'Clear Bag'
//                     )}
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* ============ FOOTER / SUMMARY ============ */}
//             {cart.items.length > 0 && (
//               <div className="border-t border-[#29362f]/8 px-4 sm:px-5 py-4 bg-[#f7f4ef] flex-shrink-0">
//                 {(hasMissingColors ||
//                   hasMissingVariants ||
//                   hasOutOfStockItems) && (
//                   <div className="mb-3.5 p-3 rounded-xl bg-amber-50/70 border border-amber-200/60">
//                     {hasMissingColors && (
//                       <div className="flex items-start gap-2 mb-2 last:mb-0">
//                         <AlertCircle
//                           className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5"
//                           strokeWidth={1.9}
//                         />
//                         <div>
//                           <p
//                             className="text-[11px] text-amber-800 font-semibold"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Please select colors for all items
//                           </p>
//                           <p
//                             className="text-[10px] text-amber-700/80 mt-0.5"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Click on color swatches above to select
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                     {hasMissingVariants && (
//                       <div className="flex items-start gap-2 mb-2 last:mb-0">
//                         <AlertCircle
//                           className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5"
//                           strokeWidth={1.9}
//                         />
//                         <div>
//                           <p
//                             className="text-[11px] text-amber-800 font-semibold"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Please select variants for all items
//                           </p>
//                           <p
//                             className="text-[10px] text-amber-700/80 mt-0.5"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Update variant selections in product page
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                     {hasOutOfStockItems && (
//                       <div className="flex items-start gap-2 last:mb-0">
//                         <AlertCircle
//                           className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5"
//                           strokeWidth={1.9}
//                         />
//                         <div>
//                           <p
//                             className="text-[11px] text-red-700 font-semibold"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Some items are out of stock
//                           </p>
//                           <p
//                             className="text-[10px] text-red-600/80 mt-0.5"
//                             style={{ fontFamily: FONT_BODY }}
//                           >
//                             Remove out of stock items to proceed
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 {/* Total row */}
//                 <div className="flex items-end justify-between mb-4">
//                   <div>
//                     <span
//                       className="text-[10px] uppercase tracking-[0.2em] text-[#7e897e] block mb-1"
//                       style={{ fontFamily: FONT_BODY }}
//                     >
//                       Subtotal
//                     </span>
//                     <span
//                       className="text-[11px] text-[#5a6660]"
//                       style={{ fontFamily: FONT_BODY }}
//                     >
//                       {cart.totalItems}{' '}
//                       {cart.totalItems === 1 ? 'item' : 'items'}
//                     </span>
//                   </div>
//                   <span
//                     className="text-2xl sm:text-[28px] font-medium tracking-[-0.03em] leading-none "
//                     style={{
//                       color: TEXT_MAIN,
                      
//                     }}
//                   >
//                     ৳{cart.subtotal.toFixed(2)}
//                   </span>
//                 </div>

//                 {/* Trust badges */}
//                 <div className="grid grid-cols-2 gap-2 mb-4">
//                   <div
//                     className="flex items-center gap-2 text-[10px] text-[#5a6660] bg-white/60 rounded-full px-3 py-2 border border-[#29362f]/6"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     <ShieldCheck
//                       className="w-3.5 h-3.5 flex-shrink-0"
//                       style={{ color: BRAND }}
//                       strokeWidth={1.9}
//                     />
//                     <span className="truncate">
//                       Secure &amp; 7-day returns
//                     </span>
//                   </div>
//                   <div
//                     className="flex items-center gap-2 text-[10px] text-[#5a6660] bg-white/60 rounded-full px-3 py-2 border border-[#29362f]/6"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     <Zap
//                       className="w-3.5 h-3.5 flex-shrink-0"
//                       style={{ color: BRAND }}
//                       strokeWidth={1.9}
//                     />
//                     <span className="truncate">Fast shipping</span>
//                   </div>
//                 </div>

//                 {/* Checkout */}
//                 <button
//                   onClick={proceedToCheckout}
//                   disabled={!canCheckout}
//                   className={`w-full py-3.5 font-semibold rounded-full transition-all flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] ${
//                     !canCheckout
//                       ? 'bg-[#29362f]/8 text-[#7e897e] cursor-not-allowed'
//                       : 'text-white hover:opacity-90 shadow-[0_8px_24px_-8px_rgba(204,29,52,0.6)] hover:shadow-[0_10px_30px_-8px_rgba(204,29,52,0.75)] hover:-translate-y-0.5'
//                   }`}
//                   style={{
//                     backgroundColor: canCheckout ? BRAND : undefined,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   <CreditCard
//                     className="w-3.5 h-3.5"
//                     strokeWidth={2}
//                   />
//                   {!canCheckout
//                     ? 'Complete Your Selection'
//                     : 'Proceed to Checkout'}
//                   {canCheckout && (
//                     <ChevronRight
//                       className="w-3.5 h-3.5"
//                       strokeWidth={2.2}
//                     />
//                   )}
//                 </button>
//               </div>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ============ CLEAR CART MODAL ============ */}
//       <AnimatePresence>
//         {showClearModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-[#18221d]/70 backdrop-blur-md z-[10000] flex items-center justify-center p-4"
//             onClick={() => setShowClearModal(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.92, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.92, opacity: 0, y: 8 }}
//               transition={{
//                 type: 'spring',
//                 damping: 25,
//                 stiffness: 300,
//               }}
//               className="bg-[#f7f4ef] rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-[#29362f]/8"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="p-7">
//                 <div className="flex items-center justify-center mb-5">
//                   <div
//                     className="w-14 h-14 rounded-full flex items-center justify-center"
//                     style={{ backgroundColor: `${BRAND}14` }}
//                   >
//                     <AlertTriangle
//                       className="w-7 h-7"
//                       style={{ color: BRAND }}
//                       strokeWidth={1.8}
//                     />
//                   </div>
//                 </div>

//                 <h3
//                   className="text-[22px] font-medium text-center tracking-[-0.02em] mb-2"
//                   style={{
//                     color: TEXT_MAIN,
//                     fontFamily: FONT_HEADING,
//                   }}
//                 >
//                   Clear your bag?
//                 </h3>

//                 <p
//                   className="text-center mb-7 text-[12px] leading-relaxed max-w-[300px] mx-auto"
//                   style={{
//                     color: TEXT_MUTED,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   All items will be removed from your shopping bag. This
//                   action cannot be undone.
//                 </p>

//                 <div className="flex gap-3">
//                   <button
//                     onClick={() => setShowClearModal(false)}
//                     className="flex-1 px-4 py-3 border border-[#29362f]/15 text-[#29362f] font-medium text-[11px] uppercase tracking-[0.14em] rounded-full hover:bg-[#29362f]/5 transition-colors"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={clearCart}
//                     disabled={isClearing}
//                     className="flex-1 px-4 py-3 text-white font-medium text-[11px] uppercase tracking-[0.14em] rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:opacity-90 shadow-[0_6px_18px_-6px_rgba(204,29,52,0.55)]"
//                     style={{
//                       backgroundColor: BRAND,
//                       fontFamily: FONT_BODY,
//                     }}
//                   >
//                     {isClearing ? (
//                       <>
//                         <Loader2
//                           className="w-3.5 h-3.5 animate-spin"
//                           strokeWidth={2}
//                         />
//                         Clearing
//                       </>
//                     ) : (
//                       'Yes, Clear'
//                     )}
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }


'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  X,
  CreditCard,
  ShieldCheck,
  Loader2,
  ChevronRight,
  AlertCircle,
  AlertTriangle,
  ShoppingBag,
  Scale,
  Check,
  Palette,
  Zap,
  Package,
  Layers,
  Circle,
  ChevronDown,
  ChevronUp,
  Gift,
  Tag,
  Eye,
  ShoppingBasket,
  Image as ImageIcon,
  ChevronLeft,
} from 'lucide-react';
import { toast } from 'sonner';

/* =========================================================
   TOYMART BRAND TOKENS
========================================================= */
const BRAND = '#3279B7';
const BRAND_DARK = '#2868a0';
const CREAM = '#FFFAF2';
const PAGE_BG = '#FFF9F0';
const TEXT_MAIN = '#172b42';
const TEXT_MUTED = '#626b75';
const TEXT_SOFT = '#4a5560';
const BORDER_SOFT = '#efe6d8';

const FONT_HEADING = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const FONT_FAMILY = FONT_BODY;

/* =========================================================
   HELPERS (unchanged)
========================================================= */
const getUnitLabel = (unit) => {
  const units = { pcs: 'pcs', ton: 'ton', other: 'unit' };
  return units[unit] || unit;
};

const getColorName = (color) => {
  const colorMap = {
    '#000000': 'Black', '#FFFFFF': 'White', '#FF0000': 'Red',
    '#00FF00': 'Green', '#0000FF': 'Blue', '#FFFF00': 'Yellow',
    '#FF00FF': 'Magenta', '#00FFFF': 'Cyan', '#FFA500': 'Orange',
    '#800080': 'Purple', '#008000': 'Dark Green', '#FFC0CB': 'Pink',
    '#A52A2A': 'Brown', '#808080': 'Gray', '#C0C0C0': 'Silver',
    '#4A90E2': 'Blue', '#FF6B6B': 'Red', '#4ECDC4': 'Teal',
    '#45B7D1': 'Sky Blue', '#96CEB4': 'Mint', '#FFEAA7': 'Cream',
    '#DDA0DD': 'Plum', '#98D8C8': 'Seafoam', '#F7DC6F': 'Gold',
    '#BB8FCE': 'Lavender',
  };
  return colorMap[color] || color;
};

const recalculateTotals = (items) => {
  const validItems = items.filter(
    (item) => typeof item.quantity === 'number' && item.quantity > 0
  );
  const totalItems = validItems.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0
  );
  const subtotal = validItems.reduce((sum, item) => {
    let price = 0;
    const isSubVariant = !!(
      item.subVariantId &&
      item.subVariantId !== 'null' &&
      item.subVariantId !== ''
    );
    const isVariant = !!(
      item.variantId &&
      item.variantId !== 'null' &&
      item.variantId !== ''
    );

    if (isSubVariant) {
      if (item.variantDiscountPrice > 0) price = item.variantDiscountPrice;
      else if (item.variantRegularPrice > 0)
        price = item.variantRegularPrice;
    } else if (isVariant) {
      if (item.variantDiscountPrice > 0) price = item.variantDiscountPrice;
      else if (item.variantRegularPrice > 0)
        price = item.variantRegularPrice;
    }

    if (price === 0) {
      if (item.discountPrice > 0) price = item.discountPrice;
      else price = item.regularPrice || 0;
    }
    return sum + price * (item.quantity || 0);
  }, 0);
  return { totalItems, subtotal };
};

const groupItemsByProduct = (items) => {
  const grouped = {};

  items.forEach((item) => {
    const productId = item.productId.toString();

    if (!grouped[productId]) {
      grouped[productId] = {
        productId: item.productId,
        productName: item.productName,
        productSlug: item.productSlug,
        image: item.image,
        regularPrice: item.regularPrice,
        discountPrice: item.discountPrice,
        unit: item.unit || 'pcs',
        hasVariants: item.hasVariants || false,
        variants: [],
        totalQuantity: 0,
        subtotal: 0,
        variantTypes: item.variantTypes || [],
      };
    }

    const isSubVariant = !!(
      item.subVariantId &&
      item.subVariantId !== 'null' &&
      item.subVariantId !== ''
    );
    const isVariant = !!(
      item.variantId &&
      item.variantId !== 'null' &&
      item.variantId !== ''
    );

    let price = 0;

    if (isSubVariant) {
      if (item.variantDiscountPrice > 0)
        price = Number(item.variantDiscountPrice);
      else if (item.variantRegularPrice > 0)
        price = Number(item.variantRegularPrice);
    } else if (isVariant) {
      if (item.variantDiscountPrice > 0)
        price = Number(item.variantDiscountPrice);
      else if (item.variantRegularPrice > 0)
        price = Number(item.variantRegularPrice);
    }

    if (price === 0 && item.quantity > 0) {
      if (item.discountPrice > 0) price = Number(item.discountPrice);
      else price = Number(item.regularPrice) || 0;
    }

    let imageToUse = null;

    if (isSubVariant) {
      if (
        item.variantImage &&
        item.variantImage !== '' &&
        item.variantImage !== 'https://via.placeholder.com/32'
      )
        imageToUse = item.variantImage;
      else if (
        item.image &&
        item.image !== '' &&
        item.image !== 'https://via.placeholder.com/32'
      )
        imageToUse = item.image;
    } else if (isVariant) {
      if (
        item.variantImage &&
        item.variantImage !== '' &&
        item.variantImage !== 'https://via.placeholder.com/32'
      )
        imageToUse = item.variantImage;
      else if (
        item.image &&
        item.image !== '' &&
        item.image !== 'https://via.placeholder.com/32'
      )
        imageToUse = item.image;
    }

    if (!imageToUse) imageToUse = item.image || null;

    const isVariantOrSub = isVariant || isSubVariant;

    const displayRegularPrice = isVariantOrSub
      ? Number(item.variantRegularPrice) || 0
      : Number(item.regularPrice) || 0;

    const displayDiscountPrice = isVariantOrSub
      ? Number(item.variantDiscountPrice) || 0
      : Number(item.discountPrice) || 0;

    const variantInfo = {
      itemId: item._id,
      quantity: item.quantity,
      selectedColor: item.selectedColor || null,
      variantId: item.variantId || null,
      variantName: item.variantName || null,
      variantType: item.variantType || null,
      subVariantId: item.subVariantId || null,
      subVariantName: item.subVariantName || null,
      variantRegularPrice: Number(item.variantRegularPrice) || 0,
      variantDiscountPrice: Number(item.variantDiscountPrice) || 0,
      stockQuantity: item.stockQuantity || 0,
      image: imageToUse,
      price: price,
      productImage: item.image,
      regularPrice: displayRegularPrice,
      discountPrice: displayDiscountPrice,
      hasVariants: item.hasVariants || false,
      isSubVariant: isSubVariant,
      isVariant: isVariant,
      isBaseProduct: !isVariant && !isSubVariant,
    };

    grouped[productId].variants.push(variantInfo);
    grouped[productId].totalQuantity += item.quantity;
    grouped[productId].subtotal += price * item.quantity;
  });

  return Object.values(grouped);
};

/* =========================================================
   MAIN CART SIDEBAR COMPONENT
========================================================= */
export default function CartSidebar({ isOpen, onClose }) {
  const router = useRouter();
  const [cart, setCart] = useState({ items: [], totalItems: 0, subtotal: 0 });
  const [loading, setLoading] = useState(true);
  const [updatingItems, setUpdatingItems] = useState({});
  const [isClearing, setIsClearing] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [productVariants, setProductVariants] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [addingVariant, setAddingVariant] = useState({});
  const [expandedProducts, setExpandedProducts] = useState({});

  const isMounted = useRef(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    const handleAuthChange = () => {
      const token = localStorage.getItem('token');
      const newIsLoggedIn = !!token;
      setIsLoggedIn(newIsLoggedIn);
      if (newIsLoggedIn && isOpen) fetchCart();
    };

    window.addEventListener('auth-change', handleAuthChange);
    window.addEventListener('storage', (e) => {
      if (e.key === 'token') handleAuthChange();
    });

    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, [isOpen]);

  const fetchProductDetails = async (items) => {
    if (!items || items.length === 0) return {};
    const uniqueProductIds = [...new Set(items.map((item) => item.productId))];
    if (uniqueProductIds.length === 0) return {};

    try {
      const productData = {};
      for (const productId of uniqueProductIds) {
        const response = await fetch(
          `http://localhost:5000/api/products/${productId}`
        );
        const data = await response.json();
        if (data.success) {
          const product = data.data.product;
          productData[productId] = {
            colors: product.colors || [],
            variantTypes: product.variantTypes || [],
            hasVariants: product.hasVariants || false,
            images: product.images || [],
          };
        }
      }
      return productData;
    } catch (error) {
      console.error('Error fetching product details:', error);
      return {};
    }
  };

  const fetchCart = async () => {
    if (!isMounted.current) return;

    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      const headers = {};

      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random()
          .toString(36)
          .substring(7)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
        const response = await fetch(
          'http://localhost:5000/api/cart/user',
          { headers }
        );
        const data = await response.json();

        if (!isMounted.current) return;

        if (data.success) {
          setCart(data.data);
          const details = await fetchProductDetails(data.data.items || []);
          setProductVariants(details);
        } else {
          setCart({ items: [], totalItems: 0, subtotal: 0 });
        }
      } else if (sessionId) {
        headers['x-session-id'] = sessionId;
        const response = await fetch('http://localhost:5000/api/cart', {
          headers,
        });
        const data = await response.json();

        if (!isMounted.current) return;

        if (data.success) {
          setCart(data.data);
          const details = await fetchProductDetails(data.data.items || []);
          setProductVariants(details);
        } else {
          if (
            data.error === 'Session not found' ||
            data.error === 'Invalid session'
          ) {
            localStorage.removeItem('cartSessionId');
            await fetchCart();
            return;
          }
          setCart({ items: [], totalItems: 0, subtotal: 0 });
        }
      }
    } catch (error) {
      console.error('Fetch cart error:', error);
      if (isMounted.current) setCart({ items: [], totalItems: 0, subtotal: 0 });
    } finally {
      if (isMounted.current) setLoading(false);
    }
  };

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetchCart();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (isOpen) fetchCart();
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () =>
      window.removeEventListener('cart-update', handleCartUpdate);
  }, [isOpen]);

  const updateQuantity = async (itemId, newQuantity) => {
    if (isNaN(newQuantity) || newQuantity === null || newQuantity === '')
      return;

    const parsedQuantity = parseInt(newQuantity, 10);

    if (parsedQuantity < 1) {
      removeItem(itemId);
      return;
    }

    const currentItem = cart.items.find((item) => item._id === itemId);
    if (currentItem && parsedQuantity > currentItem.stockQuantity) {
      toast.error(`Only ${currentItem.stockQuantity} items available`);
      return;
    }

    setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
    const previousCart = { ...cart };

    setCart((prevCart) => {
      const updatedItems = prevCart.items.map((item) => {
        if (item._id === itemId)
          return { ...item, quantity: parsedQuantity };
        return item;
      });
      const { totalItems, subtotal } = recalculateTotals(updatedItems);
      return { ...prevCart, items: updatedItems, totalItems, subtotal };
    });

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(
        `http://localhost:5000/api/cart/${itemId}`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ quantity: parsedQuantity }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCart(data.data);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        setCart(previousCart);
        toast.error(data.error || 'Failed to update');
      }
    } catch (error) {
      console.error('Update error:', error);
      setCart(previousCart);
      toast.error('Failed to update');
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  const removeItem = async (itemId) => {
    setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
    const previousCart = { ...cart };

    setCart((prevCart) => {
      const updatedItems = prevCart.items.filter(
        (item) => item._id !== itemId
      );
      const { totalItems, subtotal } = recalculateTotals(updatedItems);
      return { ...prevCart, items: updatedItems, totalItems, subtotal };
    });

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(
        `http://localhost:5000/api/cart/${itemId}`,
        { method: 'DELETE', headers }
      );

      const data = await response.json();

      if (data.success) {
        setCart(data.data);
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Item removed');
      } else {
        setCart(previousCart);
        toast.error(data.error || 'Failed to remove');
      }
    } catch (error) {
      console.error('Remove error:', error);
      setCart(previousCart);
      toast.error('Failed to remove');
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  const removeProduct = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(
        `http://localhost:5000/api/cart/product/${productId}`,
        { method: 'DELETE', headers }
      );

      const data = await response.json();

      if (data.success) {
        setCart(data.data);
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Product removed from cart');
      } else {
        toast.error(data.error || 'Failed to remove product');
      }
    } catch (error) {
      console.error('Remove product error:', error);
      toast.error('Failed to remove product');
    }
  };

  const addVariantToCart = async (productId, variant) => {
    const hasSubVariants =
      variant.subVariants && variant.subVariants.length > 0;
    const key = `${productId}_${variant.id}`;
    setAddingVariant((prev) => ({ ...prev, [key]: true }));

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const variantImage = variant.image || variant.images?.[0] || null;
      const variantRegularPrice = variant.regularPrice || 0;
      const variantDiscountPrice = variant.discountPrice || 0;

      if (hasSubVariants && variant.subVariants.length > 0) {
        const firstSubVariant = variant.subVariants[0];

        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            productId,
            quantity: 1,
            variantId: variant.id,
            variantName: variant.name,
            variantType: variant.type,
            subVariantId: firstSubVariant.id,
            subVariantName: firstSubVariant.name,
            selectedColor:
              firstSubVariant.color || variant.color || null,
            variantRegularPrice:
              firstSubVariant.regularPrice || variantRegularPrice,
            variantDiscountPrice:
              firstSubVariant.discountPrice || variantDiscountPrice,
            image: firstSubVariant.images?.[0] || variantImage,
            variantImage: firstSubVariant.images?.[0] || variantImage,
          }),
        });

        const data = await response.json();

        if (data.success) {
          if (data.sessionId && !token)
            localStorage.setItem('cartSessionId', data.sessionId);
          setCart(data.data);
          window.dispatchEvent(new Event('cart-update'));
          toast.success(
            `${firstSubVariant.name} (${variant.name}) added to cart`
          );
        } else {
          toast.error(data.error || 'Failed to add variant');
        }
      } else {
        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            productId,
            quantity: 1,
            variantId: variant.id,
            variantName: variant.name,
            variantType: variant.type,
            selectedColor: variant.color || null,
            variantRegularPrice,
            variantDiscountPrice,
            image: variantImage,
            variantImage,
          }),
        });

        const data = await response.json();

        if (data.success) {
          if (data.sessionId && !token)
            localStorage.setItem('cartSessionId', data.sessionId);
          setCart(data.data);
          window.dispatchEvent(new Event('cart-update'));
          toast.success(`${variant.name} added to cart`);
        } else {
          toast.error(data.error || 'Failed to add variant');
        }
      }
    } catch (error) {
      console.error('Add variant error:', error);
      toast.error('Failed to add variant');
    } finally {
      setAddingVariant((prev) => ({ ...prev, [key]: false }));
    }
  };

  const addSpecificSubVariantToCart = async (
    productId,
    variantId,
    subVariant,
    parentVariantName,
    parentVariantType
  ) => {
    const key = `${productId}_${variantId}_${subVariant.id}`;
    setAddingVariant((prev) => ({ ...prev, [key]: true }));

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const subVariantImage =
        subVariant.image || subVariant.images?.[0] || null;
      const subVariantRegularPrice = subVariant.regularPrice || 0;
      const subVariantDiscountPrice = subVariant.discountPrice || 0;

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          productId,
          quantity: 1,
          variantId,
          variantName: parentVariantName,
          variantType: parentVariantType,
          subVariantId: subVariant.id,
          subVariantName: subVariant.name,
          selectedColor: subVariant.color || null,
          variantRegularPrice: subVariantRegularPrice,
          variantDiscountPrice: subVariantDiscountPrice,
          image: subVariantImage,
          variantImage: subVariantImage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        setCart(data.data);
        window.dispatchEvent(new Event('cart-update'));
        toast.success(
          `${subVariant.name} (${parentVariantName}) added to cart`
        );
      } else {
        toast.error(data.error || 'Failed to add sub-variant');
      }
    } catch (error) {
      console.error('Add sub-variant error:', error);
      toast.error('Failed to add sub-variant');
    } finally {
      setAddingVariant((prev) => ({ ...prev, [key]: false }));
    }
  };

  const clearCart = async () => {
    setIsClearing(true);
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};

      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      else {
        toast.error('No session found');
        setIsClearing(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (data.success) {
        setCart({ items: [], totalItems: 0, subtotal: 0 });
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Cart cleared successfully');
        setShowClearModal(false);
      } else {
        toast.error(data.error || 'Failed to clear cart');
      }
    } catch (error) {
      console.error('Clear cart error:', error);
      toast.error('Failed to clear cart');
    } finally {
      setIsClearing(false);
    }
  };

  const proceedToCheckout = () => {
    if (!cart?.items?.length) {
      toast.error('Your cart is empty');
      return;
    }

    const itemsNeedingColor = cart.items.filter((item) => {
      const productDetail = productVariants[item.productId];
      if (
        !productDetail ||
        !productDetail.colors ||
        productDetail.colors.length === 0
      )
        return false;

      const hasValidColor =
        item.selectedColor &&
        item.selectedColor !== '' &&
        item.selectedColor !== null &&
        item.selectedColor !== 'null' &&
        item.selectedColor !== 'undefined';

      return !hasValidColor;
    });

    const itemsNeedingVariant = cart.items.filter((item) => {
      const productDetail = productVariants[item.productId];
      if (productDetail && productDetail.hasVariants) {
        return (
          !item.variantId ||
          item.variantId === '' ||
          item.variantId === 'null'
        );
      }
      return false;
    });

    const outOfStockItems = cart.items.filter(
      (item) => item.stockQuantity <= 0
    );

    if (itemsNeedingColor.length > 0) {
      toast.error(
        <div className="space-y-1">
          <p className="font-semibold">Please select colors for:</p>
          <ul className="text-xs space-y-0.5 list-disc list-inside">
            {itemsNeedingColor.slice(0, 3).map((item, i) => (
              <li key={i}>{item.productName}</li>
            ))}
            {itemsNeedingColor.length > 3 && (
              <li>
                And {itemsNeedingColor.length - 3} more item(s)...
              </li>
            )}
          </ul>
          <p className="text-xs text-gray-500 mt-1">
            Click on a color swatch to select
          </p>
        </div>,
        { duration: 5000 }
      );
      return;
    }

    if (itemsNeedingVariant.length > 0) {
      toast.error(
        <div className="space-y-1">
          <p className="font-semibold">Please select variants for:</p>
          <ul className="text-xs space-y-0.5 list-disc list-inside">
            {itemsNeedingVariant.slice(0, 3).map((item, i) => (
              <li key={i}>{item.productName}</li>
            ))}
            {itemsNeedingVariant.length > 3 && (
              <li>
                And {itemsNeedingVariant.length - 3} more item(s)...
              </li>
            )}
          </ul>
          <p className="text-xs text-gray-500 mt-1">
            Please update variant selections in product page
          </p>
        </div>,
        { duration: 5000 }
      );
      return;
    }

    if (outOfStockItems.length > 0) {
      toast.error(
        <div className="space-y-1">
          <p className="font-semibold">
            Some items are out of stock:
          </p>
          <ul className="text-xs space-y-0.5 list-disc list-inside">
            {outOfStockItems.slice(0, 3).map((item, i) => (
              <li key={i}>{item.productName}</li>
            ))}
            {outOfStockItems.length > 3 && (
              <li>
                And {outOfStockItems.length - 3} more item(s)...
              </li>
            )}
          </ul>
          <p className="text-xs text-gray-500 mt-1">
            Please remove these items to proceed
          </p>
        </div>,
        { duration: 5000 }
      );
      return;
    }

    onClose();
    router.push('/checkout');
  };

  const handleShopNow = () => {
    onClose();
    router.push('/products');
  };

  const groupedProducts =
    cart.items.length > 0 ? groupItemsByProduct(cart.items) : [];

  const hasMissingColors = cart.items.some((item) => {
    const productDetail = productVariants[item.productId];
    if (
      !productDetail ||
      !productDetail.colors ||
      productDetail.colors.length === 0
    )
      return false;

    const hasValidColor =
      item.selectedColor &&
      item.selectedColor !== '' &&
      item.selectedColor !== null &&
      item.selectedColor !== 'null' &&
      item.selectedColor !== 'undefined';

    return !hasValidColor;
  });

  const hasMissingVariants = cart.items.some((item) => {
    const productDetail = productVariants[item.productId];
    if (productDetail && productDetail.hasVariants) {
      if (
        !item.variantId ||
        item.variantId === '' ||
        item.variantId === 'null'
      ) {
        const hasValidVariant = cart.items.some(
          (other) =>
            other.productId.toString() === item.productId.toString() &&
            other.variantId &&
            other.variantId !== '' &&
            other.variantId !== 'null'
        );
        if (hasValidVariant) return false;
        return true;
      }
      return false;
    }
    return false;
  });

  const hasOutOfStockItems = cart.items.some(
    (item) => item.stockQuantity <= 0
  );
  const canCheckout =
    !hasMissingColors &&
    !hasMissingVariants &&
    !hasOutOfStockItems &&
    cart.items.length > 0;

  const toggleProductExpand = (productId) => {
    setExpandedProducts((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const getAvailableVariants = (productId, productDetail) => {
    if (!productDetail?.variantTypes) return [];

    const cartVariantIds = cart.items
      .filter((item) => item.productId.toString() === productId)
      .map((item) => item.variantId)
      .filter((id) => id);

    const available = [];
    productDetail.variantTypes.forEach((vt) => {
      vt.variants.forEach((v) => {
        if (!cartVariantIds.includes(v.id)) {
          available.push({ ...v, type: vt.type });
        }
      });
    });
    return available;
  };

  const getAvailableSubVariants = (productId, variantId, productDetail) => {
    if (!productDetail?.variantTypes) return [];

    let targetVariant = null;
    productDetail.variantTypes.forEach((vt) => {
      vt.variants.forEach((v) => {
        if (v.id === variantId) targetVariant = v;
      });
    });

    if (!targetVariant || !targetVariant.subVariants) return [];

    const cartSubVariantIds = cart.items
      .filter(
        (item) =>
          item.productId.toString() === productId &&
          item.variantId === variantId &&
          item.subVariantId
      )
      .map((item) => item.subVariantId)
      .filter((id) => id && id !== 'null' && id !== '');

    return targetVariant.subVariants.filter(
      (sv) => !cartSubVariantIds.includes(sv.id)
    );
  };

  const productHasVariants = (productId) => {
    const detail = productVariants[productId];
    return detail?.hasVariants || false;
  };

  const variantHasSubVariants = (variantId, productDetail) => {
    if (!productDetail?.variantTypes) return false;

    for (const vt of productDetail.variantTypes) {
      for (const v of vt.variants || []) {
        if (
          v.id === variantId &&
          v.subVariants &&
          v.subVariants.length > 0
        ) {
          return true;
        }
      }
    }
    return false;
  };

  /* =========================================================
     RENDER
  ========================================================= */
  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#172b42]/50 backdrop-blur-md z-[9998]"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full shadow-2xl z-[9999] flex flex-col w-[88%] sm:w-[400px] md:w-[440px] lg:w-[32%]"
            style={{ backgroundColor: PAGE_BG }}
          >
            {/* ============ HEADER ============ */}
            <div
              className="relative flex items-center justify-between px-3.5 sm:px-4 py-3 border-b flex-shrink-0"
              style={{
                backgroundColor: PAGE_BG,
                borderColor: BORDER_SOFT,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shadow-[0_4px_14px_-4px_rgba(50,121,183,0.5)]"
                  style={{ backgroundColor: BRAND }}
                >
                  <ShoppingBag
                    className="w-4 h-4 text-white"
                    strokeWidth={1.8}
                  />
                </div>
                <div>
                  <h2
                    className="text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] leading-tight"
                    style={{
                      color: TEXT_MAIN,
                      fontFamily: FONT_HEADING,
                    }}
                  >
                    Toy Cart
                  </h2>
                  <p
                    className="text-[9px] uppercase tracking-[0.14em] mt-0.5"
                    style={{
                      color: TEXT_MUTED,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    ToyMart
                  </p>
                </div>
                {cart.totalItems > 0 && (
                  <span
                    className="text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-sm shadow-sm"
                    style={{
                      backgroundColor: BRAND,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    {cart.totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="p-1.5 rounded-sm transition-colors hover:bg-[#172b42]/5"
                style={{ color: TEXT_MUTED }}
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* ============ CART ITEMS ============ */}
            <div
              className="flex-1 overflow-y-auto px-2.5 sm:px-3 py-2.5 sm:py-3"
              style={{ backgroundColor: PAGE_BG }}
            >
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2
                    className="w-7 h-7 animate-spin"
                    style={{ color: BRAND }}
                  />
                </div>
              ) : cart.items.length === 0 ? (
                /* Empty state */
                <div className="flex h-full flex-col items-center justify-start text-center px-4 pt-6 pb-6">
                  <div
                    className="flex items-center justify-center"
                    style={{ width: 160, height: 160, marginBottom: 0 }}
                  >
                    <DotLottieReact
                      src="/animations/Supermarket Cart.lottie"
                      loop
                      autoplay
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>
                  <h3
                    className="text-base font-semibold tracking-[-0.01em]"
                    style={{
                      color: TEXT_MAIN,
                      fontFamily: FONT_HEADING,
                      marginTop: -12,
                    }}
                  >
                    Your cart is empty
                  </h3>
                  <p
                    className="text-xs max-w-[220px] mx-auto leading-relaxed"
                    style={{
                      color: TEXT_MUTED,
                      fontFamily: FONT_BODY,
                      marginTop: 4,
                      marginBottom: 16,
                    }}
                  >
                    Looks like you haven&apos;t added anything yet.
                  </p>
                  <button
                    onClick={handleShopNow}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-white font-semibold text-xs uppercase tracking-[0.1em] rounded-sm transition-all hover:opacity-90 shadow-[0_6px_20px_-6px_rgba(50,121,183,0.55)]"
                    style={{
                      backgroundColor: BRAND,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    <ShoppingBag
                      className="w-3.5 h-3.5"
                      strokeWidth={2}
                    />
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-2 sm:space-y-2.5">
                  {groupedProducts.map((productGroup) => {
                    const productDetail =
                      productVariants[productGroup.productId];
                    const productImage =
                      productDetail?.images?.[0]?.url ||
                      productGroup.image ||
                      null;
                    const availableVariants = getAvailableVariants(
                      productGroup.productId,
                      productDetail
                    );
                    const hasVariants = productHasVariants(
                      productGroup.productId
                    );
                    const isProductExpanded =
                      expandedProducts[productGroup.productId] !== false;

                    const variantItems = hasVariants
                      ? productGroup.variants.filter(
                          (v) => !v.isBaseProduct
                        )
                      : productGroup.variants;

                    if (
                      variantItems.length === 0 &&
                      availableVariants.length === 0
                    )
                      return null;

                    const showProductHeader = hasVariants;

                    return (
                      <div
                        key={productGroup.productId}
                        className="rounded-sm border overflow-hidden transition-all"
                        style={{
                          backgroundColor: CREAM,
                          borderColor: BORDER_SOFT,
                        }}
                      >
                        {/* -------- Product Header (variants only) -------- */}
                        {showProductHeader && (
                          <div
                            className="flex items-start gap-2 px-2.5 py-2 border-b"
                            style={{
                              backgroundColor: '#fbf6ee',
                              borderColor: BORDER_SOFT,
                            }}
                          >
                            <Link
                              href={`/product/${
                                productGroup.productSlug ||
                                productGroup.productId
                              }`}
                            >
                              <div
                                className="w-12 h-12 rounded-sm overflow-hidden border bg-white flex-shrink-0"
                                style={{ borderColor: BORDER_SOFT }}
                              >
                                <img
                                  src={
                                    productImage ||
                                    'https://via.placeholder.com/48?text=P'
                                  }
                                  alt={productGroup.productName}
                                  className="w-full h-full object-contain p-0.5"
                                  onError={(e) => {
                                    e.target.src =
                                      'https://via.placeholder.com/48?text=P';
                                  }}
                                />
                              </div>
                            </Link>

                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/product/${
                                  productGroup.productSlug ||
                                  productGroup.productId
                                }`}
                              >
                                <h3
                                  className="text-[12px] font-semibold tracking-[-0.005em] hover:text-[#3279B7] transition-colors truncate leading-snug"
                                  style={{
                                    color: TEXT_MAIN,
                                    fontFamily: FONT_HEADING,
                                  }}
                                  title={productGroup.productName}
                                >
                                  {productGroup.productName}
                                </h3>
                              </Link>

                              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                <span
                                  className="text-[13px] font-semibold tracking-[-0.01em]"
                                  style={{ color: BRAND }}
                                >
                                  ৳
                                  {productGroup.subtotal.toFixed(2)}
                                </span>
                                {productGroup.discountPrice > 0 &&
                                  productGroup.discountPrice <
                                    productGroup.regularPrice && (
                                    <span
                                      className="text-[10px] line-through"
                                      style={{
                                        color: TEXT_MUTED,
                                        fontFamily: FONT_BODY,
                                      }}
                                    >
                                      ৳
                                      {productGroup.regularPrice.toFixed(
                                        2
                                      )}
                                    </span>
                                  )}
                                <span
                                  className="inline-flex items-center gap-0.5 text-[9px] px-1 py-0.5 rounded-sm"
                                  style={{
                                    color: TEXT_SOFT,
                                    backgroundColor: CREAM,
                                    fontFamily: FONT_BODY,
                                  }}
                                >
                                  <Scale
                                    className="w-2.5 h-2.5"
                                    strokeWidth={1.6}
                                  />
                                  /{getUnitLabel(productGroup.unit)}
                                </span>
                                {variantItems.length > 0 && (
                                  <span
                                    className="inline-flex items-center gap-0.5 text-[9px] px-1 py-0.5 rounded-sm"
                                    style={{
                                      color: TEXT_SOFT,
                                      backgroundColor: CREAM,
                                      fontFamily: FONT_BODY,
                                    }}
                                  >
                                    <Layers
                                      className="w-2.5 h-2.5"
                                      strokeWidth={1.6}
                                    />
                                    {variantItems.length}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-0.5">
                              {hasVariants && (
                                <button
                                  onClick={() =>
                                    toggleProductExpand(
                                      productGroup.productId
                                    )
                                  }
                                  className="p-1 rounded-sm transition-colors hover:bg-[#172b42]/5"
                                  style={{ color: TEXT_MUTED }}
                                  aria-label="Toggle variants"
                                >
                                  {isProductExpanded ? (
                                    <ChevronUp
                                      className="w-3.5 h-3.5"
                                      strokeWidth={1.8}
                                    />
                                  ) : (
                                    <ChevronDown
                                      className="w-3.5 h-3.5"
                                      strokeWidth={1.8}
                                    />
                                  )}
                                </button>
                              )}
                              <button
                                onClick={() =>
                                  removeProduct(
                                    productGroup.productId
                                  )
                                }
                                className="p-1 rounded-sm transition-colors hover:bg-[#e84b5d]/5 hover:text-[#e84b5d] flex-shrink-0"
                                style={{ color: `${TEXT_MUTED}cc` }}
                                title="Remove product"
                                aria-label="Remove product"
                              >
                                <Trash2
                                  className="w-3.5 h-3.5"
                                  strokeWidth={1.7}
                                />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* -------- Items -------- */}
                        {(!hasVariants || isProductExpanded) && (
                          <div className="p-2 space-y-2">
                            {/* Non-variant products */}
                            {!hasVariants && (
                              <div className="space-y-1.5">
                                {variantItems.map((variant) => {
                                  const price =
                                    variant.discountPrice > 0 &&
                                    variant.discountPrice <
                                      variant.regularPrice
                                      ? variant.discountPrice
                                      : variant.regularPrice;
                                  const hasDiscount =
                                    variant.discountPrice > 0 &&
                                    variant.discountPrice <
                                      variant.regularPrice;
                                  const originalPrice =
                                    variant.regularPrice;

                                  return (
                                    <div
                                      key={variant.itemId}
                                      className="rounded-sm border p-2 transition-all"
                                      style={{
                                        backgroundColor: '#ffffffb3',
                                        borderColor: BORDER_SOFT,
                                      }}
                                    >
                                      <div className="flex items-center gap-2">
                                        <div
                                          className="w-10 h-10 rounded-sm overflow-hidden border flex-shrink-0"
                                          style={{
                                            borderColor: BORDER_SOFT,
                                            backgroundColor: CREAM,
                                          }}
                                        >
                                          <img
                                            src={
                                              variant.image ||
                                              productImage ||
                                              'https://via.placeholder.com/40?text=P'
                                            }
                                            alt={
                                              productGroup.productName
                                            }
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                              e.target.src =
                                                'https://via.placeholder.com/40?text=P';
                                            }}
                                          />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                        <Link
      href={`/product/${
        productGroup.productSlug || productGroup.productId
      }`}
      className="block min-w-0"
    >
      <span
        className="text-[12px] font-medium leading-snug truncate block hover:text-[#3279B7] transition-colors"
        style={{ color: TEXT_MAIN, fontFamily: FONT_BODY }}
        title={productGroup.productName}
      >
        {productGroup.productName}
      </span>
    </Link>
                                          <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                                            <span
                                              className="text-[12px] font-semibold tracking-[-0.005em]"
                                              style={{ color: BRAND }}
                                            >
                                              ৳
                                              {Number(
                                                price
                                              ).toFixed(2)}
                                            </span>
                                            {hasDiscount && (
                                              <span
                                                className="text-[10px] line-through"
                                                style={{
                                                  color: TEXT_MUTED,
                                                  fontFamily:
                                                    FONT_BODY,
                                                }}
                                              >
                                                ৳
                                                {Number(
                                                  originalPrice
                                                ).toFixed(2)}
                                              </span>
                                            )}
                                            {hasDiscount && (
                                              <span
                                                className="text-[9px] font-semibold px-1 py-0.5 rounded-sm"
                                                style={{
                                                  color: TEXT_SOFT,
                                                  backgroundColor: CREAM,
                                                  fontFamily:
                                                    FONT_BODY,
                                                }}
                                              >
                                                {Math.round(
                                                  ((originalPrice -
                                                    price) /
                                                    originalPrice) *
                                                    100
                                                )}
                                                % off
                                              </span>
                                            )}
                                          </div>
                                        </div>

                                        <div
                                          className="flex items-center border rounded-sm overflow-hidden bg-white flex-shrink-0"
                                          style={{
                                            borderColor: BORDER_SOFT,
                                          }}
                                        >
                                          <button
                                            onClick={() => {
                                              const newQty = Math.max(
                                                1,
                                                variant.quantity - 1
                                              );
                                              updateQuantity(
                                                variant.itemId,
                                                newQty
                                              );
                                            }}
                                            disabled={
                                              updatingItems[
                                                variant.itemId
                                              ] ||
                                              variant.quantity <= 1
                                            }
                                            className="w-6 h-6 flex items-center justify-center disabled:opacity-40 transition-colors hover:bg-[#efe6d8]"
                                            style={{ color: TEXT_SOFT }}
                                            aria-label="Decrease"
                                          >
                                            <Minus
                                              className="w-2.5 h-2.5"
                                              strokeWidth={2.2}
                                            />
                                          </button>

                                          <span
                                            className="w-7 text-center text-[11px] font-semibold"
                                            style={{
                                              color: TEXT_MAIN,
                                              fontFamily: FONT_BODY,
                                            }}
                                          >
                                            {variant.quantity}
                                          </span>

                                          <button
                                            onClick={() => {
                                              const newQty =
                                                variant.quantity + 1;
                                              if (
                                                newQty <=
                                                variant.stockQuantity
                                              ) {
                                                updateQuantity(
                                                  variant.itemId,
                                                  newQty
                                                );
                                              } else {
                                                toast.error(
                                                  `Only ${variant.stockQuantity} items available`
                                                );
                                              }
                                            }}
                                            disabled={
                                              updatingItems[
                                                variant.itemId
                                              ] ||
                                              variant.quantity >=
                                                variant.stockQuantity
                                            }
                                            className="w-6 h-6 flex items-center justify-center disabled:opacity-40 transition-colors hover:bg-[#efe6d8]"
                                            style={{ color: TEXT_SOFT }}
                                            aria-label="Increase"
                                          >
                                            <Plus
                                              className="w-2.5 h-2.5"
                                              strokeWidth={2.2}
                                            />
                                          </button>
                                        </div>

                                        <button
                                          onClick={() =>
                                            removeItem(variant.itemId)
                                          }
                                          disabled={
                                            updatingItems[
                                              variant.itemId
                                            ]
                                          }
                                          className="p-1 rounded-sm transition-colors hover:bg-[#e84b5d]/5 hover:text-[#e84b5d] flex-shrink-0 disabled:opacity-40"
                                          style={{ color: `${TEXT_MUTED}99` }}
                                          title="Remove"
                                          aria-label="Remove"
                                        >
                                          <X
                                            className="w-3 h-3"
                                            strokeWidth={2}
                                          />
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Variant products */}
                            {hasVariants && (
                              <>
                                {Object.entries(
                                  variantItems.reduce((acc, v) => {
                                    const key =
                                      v.variantId || 'no-variant';
                                    if (!acc[key]) acc[key] = [];
                                    acc[key].push(v);
                                    return acc;
                                  }, {})
                                ).map(([variantId, items]) => {
                                  const representative = items[0];
                                  const availableSubVariants =
                                    getAvailableSubVariants(
                                      productGroup.productId,
                                      variantId,
                                      productDetail
                                    );
                                  const hasSubVariants =
                                    variantHasSubVariants(
                                      variantId,
                                      productDetail
                                    );

                                  return (
                                    <div
                                      key={variantId}
                                      className="rounded-sm border overflow-hidden"
                                      style={{
                                        backgroundColor: `${CREAM}cc`,
                                        borderColor: BORDER_SOFT,
                                      }}
                                    >
                                      <div
                                        className="flex items-center gap-1.5 px-2.5 py-1 border-b"
                                        style={{
                                          borderColor: BORDER_SOFT,
                                        }}
                                      >
                                        <Layers
                                          className="w-3 h-3 flex-shrink-0"
                                          style={{ color: BRAND }}
                                          strokeWidth={1.9}
                                        />
                                        <span
                                          className="text-[11px] font-semibold tracking-[-0.005em] truncate"
                                          style={{
                                            color: TEXT_MAIN,
                                            fontFamily: FONT_BODY,
                                          }}
                                        >
                                          {representative.variantName ||
                                            'Variant'}
                                        </span>
                                        {representative.selectedColor && (
                                          <Circle
                                            className="w-2.5 h-2.5 flex-shrink-0"
                                            strokeWidth={1.8}
                                            style={{
                                              color:
                                                representative.selectedColor,
                                              fill: representative.selectedColor,
                                            }}
                                          />
                                        )}
                                        <span
                                          className="text-[9px] ml-auto uppercase tracking-[0.08em]"
                                          style={{
                                            color: TEXT_MUTED,
                                            fontFamily: FONT_BODY,
                                          }}
                                        >
                                          {items.filter(
                                            (i) => !i.isBaseProduct
                                          ).length}
                                        </span>
                                      </div>

                                      <div className="p-1.5 space-y-1.5">
                                        {items
                                          .filter(
                                            (v) => !v.isBaseProduct
                                          )
                                          .map((variant, index) => {
                                            const isSubVariant =
                                              variant.isSubVariant;
                                            return (
                                              <div
                                                key={
                                                  variant.itemId ||
                                                  `variant-${index}-${variant.variantId}`
                                                }
                                                className={
                                                  isSubVariant
                                                    ? 'ml-2.5 pl-2 border-l-2 border-[#3279B7]/25'
                                                    : ''
                                                }
                                              >
                                                <div
                                                  className="rounded-sm border p-2 transition-all"
                                                  style={{
                                                    backgroundColor:
                                                      '#ffffffb3',
                                                    borderColor:
                                                      BORDER_SOFT,
                                                  }}
                                                >
                                                  <div className="flex items-center gap-2">
                                                    <div
                                                      className="w-9 h-9 rounded-sm overflow-hidden border flex-shrink-0"
                                                      style={{
                                                        borderColor:
                                                          BORDER_SOFT,
                                                        backgroundColor:
                                                          CREAM,
                                                      }}
                                                    >
                                                      <img
                                                        src={
                                                          variant.image ||
                                                          productImage ||
                                                          'https://via.placeholder.com/36?text=V'
                                                        }
                                                        alt={
                                                          variant.variantName ||
                                                          'Variant'
                                                        }
                                                        className="w-full h-full object-cover"
                                                        onError={(
                                                          e
                                                        ) => {
                                                          e.target.src =
                                                            'https://via.placeholder.com/36?text=V';
                                                        }}
                                                      />
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                      <div className="flex items-center gap-1 flex-wrap">
                                                        <span
                                                          className="text-[11px] font-medium truncate"
                                                          style={{
                                                            color:
                                                              TEXT_MAIN,
                                                            fontFamily:
                                                              FONT_BODY,
                                                          }}
                                                          title={
                                                            variant.isSubVariant
                                                              ? variant.subVariantName
                                                              : variant.variantName
                                                          }
                                                        >
                                                          {variant.isSubVariant
                                                            ? variant.subVariantName
                                                            : variant.variantName}
                                                        </span>
                                                        {variant.selectedColor && (
                                                          <span
                                                            className="inline-flex items-center gap-0.5 text-[9px]"
                                                            style={{
                                                              color:
                                                                TEXT_SOFT,
                                                              fontFamily:
                                                                FONT_BODY,
                                                            }}
                                                          >
                                                            <Circle
                                                              className="w-2 h-2"
                                                              strokeWidth={
                                                                1.8
                                                              }
                                                              style={{
                                                                color:
                                                                  variant.selectedColor,
                                                                fill: variant.selectedColor,
                                                              }}
                                                            />
                                                          </span>
                                                        )}
                                                        {variant.isSubVariant && (
                                                          <span
                                                            className="text-[8px] font-semibold uppercase tracking-wider px-1 py-0.5 rounded-sm"
                                                            style={{
                                                              color:
                                                                TEXT_SOFT,
                                                              backgroundColor:
                                                                '#172b420f',
                                                              fontFamily:
                                                                FONT_BODY,
                                                            }}
                                                          >
                                                            Sub
                                                          </span>
                                                        )}
                                                        {variant.isVariant &&
                                                          !variant.isSubVariant && (
                                                            <span
                                                              className="text-[8px] font-semibold uppercase tracking-wider text-white px-1 py-0.5 rounded-sm"
                                                              style={{
                                                                backgroundColor:
                                                                  BRAND,
                                                                fontFamily:
                                                                  FONT_BODY,
                                                              }}
                                                            >
                                                              Var
                                                            </span>
                                                          )}
                                                      </div>
                                                      <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                                                        <span
                                                          className="text-[12px] font-semibold tracking-[-0.005em]"
                                                          style={{
                                                            color: BRAND,
                                                          }}
                                                        >
                                                          ৳
                                                          {Number(
                                                            variant.price
                                                          ).toFixed(2)}
                                                        </span>
                                                        {variant.discountPrice >
                                                          0 &&
                                                          variant.discountPrice <
                                                            variant.regularPrice && (
                                                            <span
                                                              className="text-[10px] line-through"
                                                              style={{
                                                                color:
                                                                  TEXT_MUTED,
                                                                fontFamily:
                                                                  FONT_BODY,
                                                              }}
                                                            >
                                                              ৳
                                                              {Number(
                                                                variant.regularPrice
                                                              ).toFixed(
                                                                2
                                                              )}
                                                            </span>
                                                          )}
                                                      </div>
                                                    </div>

                                                    <div
                                                      className="flex items-center border rounded-sm overflow-hidden bg-white flex-shrink-0"
                                                      style={{
                                                        borderColor:
                                                          BORDER_SOFT,
                                                      }}
                                                    >
                                                      <button
                                                        onClick={() => {
                                                          const newQty =
                                                            Math.max(
                                                              1,
                                                              variant.quantity -
                                                                1
                                                            );
                                                          updateQuantity(
                                                            variant.itemId,
                                                            newQty
                                                          );
                                                        }}
                                                        disabled={
                                                          updatingItems[
                                                            variant.itemId
                                                          ] ||
                                                          variant.quantity <=
                                                            1
                                                        }
                                                        className="w-6 h-6 flex items-center justify-center disabled:opacity-40 transition-colors hover:bg-[#efe6d8]"
                                                        style={{
                                                          color: TEXT_SOFT,
                                                        }}
                                                        aria-label="Decrease"
                                                      >
                                                        <Minus
                                                          className="w-2.5 h-2.5"
                                                          strokeWidth={
                                                            2.2
                                                          }
                                                        />
                                                      </button>

                                                      <span
                                                        className="w-7 text-center text-[11px] font-semibold"
                                                        style={{
                                                          color:
                                                            TEXT_MAIN,
                                                          fontFamily:
                                                            FONT_BODY,
                                                        }}
                                                      >
                                                        {variant.quantity}
                                                      </span>

                                                      <button
                                                        onClick={() => {
                                                          const newQty =
                                                            variant.quantity +
                                                            1;
                                                          if (
                                                            newQty <=
                                                            variant.stockQuantity
                                                          ) {
                                                            updateQuantity(
                                                              variant.itemId,
                                                              newQty
                                                            );
                                                          } else {
                                                            toast.error(
                                                              `Only ${variant.stockQuantity} items available`
                                                            );
                                                          }
                                                        }}
                                                        disabled={
                                                          updatingItems[
                                                            variant.itemId
                                                          ] ||
                                                          variant.quantity >=
                                                            variant.stockQuantity
                                                        }
                                                        className="w-6 h-6 flex items-center justify-center disabled:opacity-40 transition-colors hover:bg-[#efe6d8]"
                                                        style={{
                                                          color: TEXT_SOFT,
                                                        }}
                                                        aria-label="Increase"
                                                      >
                                                        <Plus
                                                          className="w-2.5 h-2.5"
                                                          strokeWidth={
                                                            2.2
                                                          }
                                                        />
                                                      </button>
                                                    </div>

                                                    <button
                                                      onClick={() =>
                                                        removeItem(
                                                          variant.itemId
                                                        )
                                                      }
                                                      disabled={
                                                        updatingItems[
                                                          variant.itemId
                                                        ]
                                                      }
                                                      className="p-1 rounded-sm transition-colors hover:bg-[#e84b5d]/5 hover:text-[#e84b5d] flex-shrink-0 disabled:opacity-40"
                                                      style={{
                                                        color: `${TEXT_MUTED}99`,
                                                      }}
                                                      title="Remove"
                                                      aria-label="Remove"
                                                    >
                                                      <X
                                                        className="w-3 h-3"
                                                        strokeWidth={2}
                                                      />
                                                    </button>
                                                  </div>
                                                </div>
                                              </div>
                                            );
                                          })}

                                        {/* Available sub-variants */}
                                        {hasSubVariants &&
                                          availableSubVariants.length >
                                            0 && (
                                            <div className="ml-2.5 pl-2 border-l-2 border-dashed border-[#efe6d8] pt-1">
                                              <p
                                                className="text-[9px] uppercase tracking-[0.1em] mb-1"
                                                style={{
                                                  color: TEXT_MUTED,
                                                  fontFamily:
                                                    FONT_BODY,
                                                }}
                                              >
                                                Add sub
                                              </p>
                                              <div className="flex flex-wrap gap-1">
                                                {availableSubVariants.map(
                                                  (subVariant) => {
                                                    const isAdding =
                                                      addingVariant[
                                                        `${productGroup.productId}_${variantId}_${subVariant.id}`
                                                      ];
                                                    return (
                                                      <button
                                                        key={
                                                          subVariant.id
                                                        }
                                                        onClick={() =>
                                                          addSpecificSubVariantToCart(
                                                            productGroup.productId,
                                                            variantId,
                                                            subVariant,
                                                            representative.variantName,
                                                            representative.variantType
                                                          )
                                                        }
                                                        disabled={
                                                          isAdding
                                                        }
                                                        className="text-[10px] px-2 py-0.5 rounded-sm border transition-all flex items-center gap-1 disabled:opacity-50 hover:border-[#3279B7] hover:text-[#3279B7]"
                                                        style={{
                                                          borderColor:
                                                            BORDER_SOFT,
                                                          color:
                                                            TEXT_MAIN,
                                                          backgroundColor:
                                                            '#ffffffcc',
                                                          fontFamily:
                                                            FONT_BODY,
                                                        }}
                                                      >
                                                        {isAdding ? (
                                                          <Loader2
                                                            className="w-2.5 h-2.5 animate-spin"
                                                            strokeWidth={
                                                              2
                                                            }
                                                          />
                                                        ) : (
                                                          <Plus
                                                            className="w-2.5 h-2.5"
                                                            strokeWidth={
                                                              2.2
                                                            }
                                                          />
                                                        )}
                                                        {subVariant.name}
                                                      </button>
                                                    );
                                                  }
                                                )}
                                              </div>
                                            </div>
                                          )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </>
                            )}

                            {/* Add more variants */}
                            {hasVariants &&
                              availableVariants.length > 0 && (
                                <div
                                  className={
                                    variantItems.filter(
                                      (v) => !v.isBaseProduct
                                    ).length > 0
                                      ? 'pt-1.5 border-t'
                                      : ''
                                  }
                                  style={{
                                    borderColor: BORDER_SOFT,
                                  }}
                                >
                                  <p
                                    className="text-[9px] uppercase tracking-[0.1em] mb-1.5"
                                    style={{
                                      color: TEXT_MUTED,
                                      fontFamily: FONT_BODY,
                                    }}
                                  >
                                    {variantItems.filter(
                                      (v) => !v.isBaseProduct
                                    ).length === 0
                                      ? 'Select a variant'
                                      : 'Add more'}
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {availableVariants.map((v) => {
                                      const isAdding =
                                        addingVariant[
                                          `${productGroup.productId}_${v.id}`
                                        ];
                                      const hasSubVar =
                                        v.subVariants &&
                                        v.subVariants.length > 0;

                                      return (
                                        <button
                                          key={v.id}
                                          onClick={() => {
                                            addVariantToCart(
                                              productGroup.productId,
                                              {
                                                id: v.id,
                                                name: v.name,
                                                type: v.type,
                                                color: v.color,
                                                regularPrice:
                                                  v.regularPrice || 0,
                                                discountPrice:
                                                  v.discountPrice || 0,
                                                image:
                                                  v.images?.[0] ||
                                                  null,
                                                images:
                                                  v.images || [],
                                                subVariants:
                                                  v.subVariants || [],
                                              }
                                            );
                                          }}
                                          disabled={isAdding}
                                          className={`text-[10px] px-2 py-0.5 rounded-sm border transition-all flex items-center gap-1 disabled:opacity-50 ${
                                            hasSubVar
                                              ? 'border-amber-300/60 bg-amber-50/80 text-amber-800 hover:border-amber-400'
                                              : 'hover:border-[#3279B7] hover:text-[#3279B7] hover:bg-white/60'
                                          }`}
                                          style={{
                                            borderColor: hasSubVar
                                              ? undefined
                                              : BORDER_SOFT,
                                            color: hasSubVar
                                              ? undefined
                                              : TEXT_MAIN,
                                            fontFamily: FONT_BODY,
                                          }}
                                        >
                                          {isAdding ? (
                                            <Loader2
                                              className="w-2.5 h-2.5 animate-spin"
                                              strokeWidth={2}
                                            />
                                          ) : (
                                            <Plus
                                              className="w-2.5 h-2.5"
                                              strokeWidth={2.2}
                                            />
                                          )}
                                          {v.name}
                                          {hasSubVar && (
                                            <span
                                              className="text-[8px] bg-amber-200/70 text-amber-800 px-1 py-0.5 rounded-sm font-semibold"
                                              style={{
                                                fontFamily:
                                                  FONT_BODY,
                                              }}
                                            >
                                              {v.subVariants.length}
                                            </span>
                                          )}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                            {/* No variants */}
                            {hasVariants &&
                              variantItems.filter(
                                (v) => !v.isBaseProduct
                              ).length === 0 &&
                              availableVariants.length === 0 && (
                                <div
                                  className="text-center py-4 text-xs"
                                  style={{
                                    color: TEXT_MUTED,
                                    fontFamily: FONT_BODY,
                                  }}
                                >
                                  <AlertCircle
                                    className="w-4 h-4 mx-auto mb-1 opacity-50"
                                    strokeWidth={1.6}
                                  />
                                  <p>
                                    No variants available
                                  </p>
                                </div>
                              )}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <button
                    onClick={() => setShowClearModal(true)}
                    disabled={isClearing}
                    className="text-[10px] uppercase tracking-[0.1em] transition-colors mt-2 block text-center w-full py-1.5 rounded-sm hover:bg-[#e84b5d]/5 hover:text-[#e84b5d]"
                    style={{
                      color: TEXT_MUTED,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    {isClearing ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2
                          className="w-3 h-3 animate-spin"
                          style={{ color: BRAND }}
                          strokeWidth={2}
                        />
                        Clearing...
                      </span>
                    ) : (
                      'Clear Cart'
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* ============ FOOTER / SUMMARY ============ */}
            {cart.items.length > 0 && (
              <div
                className="border-t px-3 sm:px-4 py-3 flex-shrink-0"
                style={{
                  backgroundColor: PAGE_BG,
                  borderColor: BORDER_SOFT,
                }}
              >
                {(hasMissingColors ||
                  hasMissingVariants ||
                  hasOutOfStockItems) && (
                  <div className="mb-2.5 p-2 rounded-sm bg-amber-50/70 border border-amber-200/60">
                    {hasMissingColors && (
                      <div className="flex items-start gap-2 mb-1.5 last:mb-0">
                        <AlertCircle
                          className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5"
                          strokeWidth={1.9}
                        />
                        <div>
                          <p
                            className="text-[11px] text-amber-800 font-semibold"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Please select colors
                          </p>
                        </div>
                      </div>
                    )}
                    {hasMissingVariants && (
                      <div className="flex items-start gap-2 mb-1.5 last:mb-0">
                        <AlertCircle
                          className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5"
                          strokeWidth={1.9}
                        />
                        <div>
                          <p
                            className="text-[11px] text-amber-800 font-semibold"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Please select variants
                          </p>
                        </div>
                      </div>
                    )}
                    {hasOutOfStockItems && (
                      <div className="flex items-start gap-2 last:mb-0">
                        <AlertCircle
                          className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-0.5"
                          strokeWidth={1.9}
                        />
                        <div>
                          <p
                            className="text-[11px] text-red-700 font-semibold"
                            style={{ fontFamily: FONT_BODY }}
                          >
                            Some items are out of stock
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Total row */}
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-[0.14em] block mb-0.5"
                      style={{
                        color: TEXT_MUTED,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      Subtotal
                    </span>
                    <span
                      className="text-[11px]"
                      style={{
                        color: TEXT_SOFT,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      {cart.totalItems}{' '}
                      {cart.totalItems === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <span
                    className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-none"
                    style={{ color: TEXT_MAIN }}
                  >
                    ৳{cart.subtotal.toFixed(2)}
                  </span>
                </div>

               

                {/* Checkout */}
                <button
                  onClick={proceedToCheckout}
                  disabled={!canCheckout}
                  className={`w-full py-3 font-semibold rounded-sm transition-all flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.12em] ${
                    !canCheckout
                      ? 'bg-[#172b42]/8 cursor-not-allowed'
                      : 'text-white hover:opacity-90 shadow-[0_6px_20px_-6px_rgba(50,121,183,0.6)] hover:-translate-y-0.5'
                  }`}
                  style={{
                    backgroundColor: canCheckout ? BRAND : undefined,
                    color: canCheckout ? undefined : TEXT_MUTED,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <CreditCard
                    className="w-3.5 h-3.5"
                    strokeWidth={2}
                  />
                  {!canCheckout
                    ? 'Complete Your Selection'
                    : 'Proceed to Checkout'}
                  {canCheckout && (
                    <ChevronRight
                      className="w-3.5 h-3.5"
                      strokeWidth={2.2}
                    />
                  )}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ CLEAR CART MODAL ============ */}
      <AnimatePresence>
        {showClearModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#172b42]/60 backdrop-blur-md z-[10000] flex items-center justify-center p-4"
            onClick={() => setShowClearModal(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 8 }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 300,
              }}
              className="rounded-sm shadow-2xl max-w-sm w-full overflow-hidden border"
              style={{
                backgroundColor: PAGE_BG,
                borderColor: BORDER_SOFT,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5">
                <div className="flex items-center justify-center mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${BRAND}14` }}
                  >
                    <AlertTriangle
                      className="w-6 h-6"
                      style={{ color: BRAND }}
                      strokeWidth={1.8}
                    />
                  </div>
                </div>

                <h3
                  className="text-lg font-semibold text-center tracking-[-0.01em] mb-1.5"
                  style={{
                    color: TEXT_MAIN,
                    fontFamily: FONT_HEADING,
                  }}
                >
                  Clear your bag?
                </h3>

                <p
                  className="text-center mb-5 text-[12px] leading-relaxed max-w-[260px] mx-auto"
                  style={{
                    color: TEXT_MUTED,
                    fontFamily: FONT_BODY,
                  }}
                >
                  All items will be removed. This action cannot be undone.
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowClearModal(false)}
                    className="flex-1 px-3 py-2.5 border font-medium text-[11px] uppercase tracking-[0.1em] rounded-sm transition-colors hover:bg-[#172b42]/5"
                    style={{
                      borderColor: BORDER_SOFT,
                      color: TEXT_MAIN,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={clearCart}
                    disabled={isClearing}
                    className="flex-1 px-3 py-2.5 text-white font-medium text-[11px] uppercase tracking-[0.1em] rounded-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 hover:opacity-90 shadow-[0_6px_18px_-6px_rgba(50,121,183,0.55)]"
                    style={{
                      backgroundColor: BRAND,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    {isClearing ? (
                      <>
                        <Loader2
                          className="w-3 h-3 animate-spin"
                          strokeWidth={2}
                        />
                        Clearing
                      </>
                    ) : (
                      'Yes, Clear'
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}