

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import {
//   FaCheckCircle,
//   FaPrint,
//   FaDownload,
//   FaPhone,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaShoppingBag,
//   FaClock,
//   FaTruck,
//   FaFileInvoice,
//   FaHome,
//   FaStore,
//   FaUser,
//   FaSearch,
//   FaWhatsapp,
//   FaMapPin,
//   FaCity,
//   FaBuilding,
//   FaLocationArrow,
//   FaPalette,
//   FaHeadset,
//   FaChevronDown,
//   FaChevronUp,
//   FaCheck,
//   FaExclamationTriangle,
//   FaArrowRight,
//   FaGift,
//   FaHeart,
//   FaStar,
//   FaShieldAlt,
//   FaLeaf,
//   FaRocket,
//   FaTrophy,
//   FaSparkles,
//   FaUsers,
//   FaAward,
//   FaGlobe,
//   FaSmile,
//   FaGem,
//   FaHands,
//   FaSeedling,
//   FaCalendarAlt,
//   FaShippingFast,
//   FaUndo,
//   FaMoneyBillWave,
// } from 'react-icons/fa';
// import { toast } from 'sonner';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import { generateInvoicePDF } from '@/utils/invoicePDF';
// import { DotLottieReact } from '@lottiefiles/dotlottie-react';

// // ============================================================
// // TOY MART — PLAYFUL WARM PALETTE (shared with the order tracking page)
// // ============================================================
// const BRAND = '#3279B7';
// const BRAND_DARK = '#245B8A';
// const ACCENT = '#F4C64E';
// const SAGE = '#7FA88B';
// const SAGE_DARK = '#5E8469';
// const CREAM = '#FFFAF2';
// const CREAM_SOFT = '#FFFDF9';
// const BORDER = '#EFE6D8';
// const TEXT = '#2B2B2B';
// const MUTED = '#6B7280';

// const FONT_HEADING = "'Baloo 2', 'Fredoka', 'Nunito', sans-serif";
// const FONT_BODY = "'Nunito', 'Inter', sans-serif";

// // ============================================================
// // HELPER: Get color name
// // ============================================================
// const getColorName = (color) => {
//   const colorMap = {
//     '#000000': 'Black',
//     '#FFFFFF': 'White',
//     '#FF0000': 'Red',
//     '#00FF00': 'Green',
//     '#0000FF': 'Blue',
//     '#FFFF00': 'Yellow',
//     '#FF00FF': 'Magenta',
//     '#00FFFF': 'Cyan',
//     '#FFA500': 'Orange',
//     '#800080': 'Purple',
//     '#008000': 'Dark Green',
//     '#FFC0CB': 'Pink',
//     '#A52A2A': 'Brown',
//     '#808080': 'Gray',
//     '#C0C0C0': 'Silver',
//     '#4A90E2': 'Blue',
//     '#FF6B6B': 'Red',
//     '#4ECDC4': 'Teal',
//     '#45B7D1': 'Sky Blue',
//     '#96CEB4': 'Mint',
//     '#FFEAA7': 'Cream',
//     '#DDA0DD': 'Plum',
//     '#98D8C8': 'Seafoam',
//     '#F7DC6F': 'Gold',
//     '#BB8FCE': 'Lavender'
//   };
//   return colorMap[color] || color;
// };

// // ============================================================
// // ICON MAP
// // ============================================================
// const ICON_MAP = {
//   FaPhone,
//   FaEnvelope,
//   FaWhatsapp,
//   FaMapMarkerAlt,
//   FaHeadset,
//   FaHeart,
//   FaLeaf,
//   FaShippingFast,
//   FaShieldAlt,
//   FaStar,
//   FaUsers,
//   FaAward,
//   FaGlobe,
//   FaCheckCircle,
//   FaGift,
//   FaSmile,
//   FaRocket,
//   FaStore,
//   FaTrophy,
//   FaGem,
//   FaHands,
//   FaSeedling,
//   FaCalendarAlt,
//   FaMapPin,
//   FaTruck,
// };

// const getIcon = (iconName) => {
//   const Icon = ICON_MAP[iconName];
//   return Icon || FaStar;
// };

// export default function ThankYouClient() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const orderId = searchParams.get('orderId');
//   const sessionIdFromUrl = searchParams.get('sessionId');
//   const [order, setOrder] = useState(null);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [pdfLoading, setPdfLoading] = useState(false);
//   const invoiceRef = useRef(null);
//   const [expandedSections, setExpandedSections] = useState({
//     items: true,
//     details: false
//   });
  
//   const [footerData, setFooterData] = useState(null);
//   const [isFooterLoading, setIsFooterLoading] = useState(true);

//   useEffect(() => {
//     setIsLoggedIn(Boolean(localStorage.getItem('token')));
//   }, []);

//   // ============================================================
//   // FETCH FOOTER DATA — no hardcoded fallback, uses backend only
//   // ============================================================
//   useEffect(() => {
//     const fetchFooterData = async () => {
//       try {
//         setIsFooterLoading(true);
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//         const response = await fetch(`${apiUrl}/api/footer`);

//         if (!response.ok) {
//           throw new Error('Failed to fetch footer data');
//         }

//         const data = await response.json();

//         if (data.success && data.data) {
//           setFooterData(data.data);
//         } else {
//           setFooterData(null);
//         }
//       } catch (err) {
//         console.error('Error fetching footer data:', err);
//         setFooterData(null);
//       } finally {
//         setIsFooterLoading(false);
//       }
//     };

//     fetchFooterData();
//   }, []);

//   // ============================================================
//   // GET CONTACT ITEMS — reads ONLY from backend footer
//   // ============================================================
//   const getContactItems = () => {
//     if (!footerData) return [];

//     const contacts = [];
//     const company = footerData.company || {};
//     const contactColumn = footerData.columns?.find(col => col.type === 'contact');
//     const items = contactColumn?.items || [];

//     // --- Phone (from contact column item, or company.phone) ---
//     const phoneItem = items.find(item => item.type === 'phone');
//     const phoneValue = phoneItem?.value || company.phone;
//     if (phoneValue) {
//       const cleanPhone = phoneValue.replace(/[^0-9+]/g, '');
//       contacts.push({
//         icon: 'FaPhone',
//         label: 'Phone',
//         value: phoneValue,
//         link: `tel:${cleanPhone}`,
//         cleanValue: cleanPhone,
//         color: 'text-[#3279B7]'
//       });
//     }

//     // --- Email (from contact column item, or company.email) ---
//     const emailItem = items.find(item => item.type === 'email');
//     const emailValue = emailItem?.value || company.email;
//     if (emailValue) {
//       contacts.push({
//         icon: 'FaEnvelope',
//         label: 'Email',
//         value: emailValue,
//         link: `mailto:${emailValue}`,
//         cleanValue: emailValue,
//         color: 'text-[#3279B7]'
//       });
//     }

//     // --- WhatsApp (optional, only if present in footer) ---
//     const whatsappItem = items.find(item => item.type === 'whatsapp');
//     const whatsappValue = whatsappItem?.value || company.whatsapp;
//     if (whatsappValue) {
//       const cleanPhone = whatsappValue.replace(/[^0-9+]/g, '');
//       contacts.push({
//         icon: 'FaWhatsapp',
//         label: 'WhatsApp',
//         value: whatsappValue,
//         link: `https://wa.me/${cleanPhone}`,
//         cleanValue: cleanPhone,
//         color: 'text-[#5E8469]'
//       });
//     }

//     return contacts;
//   };

//   const handleContactClick = (contact) => {
//     if (contact.icon === 'FaPhone') {
//       const phoneNumber = contact.cleanValue || contact.link.replace('tel:', '');
//       try {
//         window.location.href = `tel:${phoneNumber}`;
//       } catch (err) {
//         try {
//           const link = document.createElement('a');
//           link.href = `tel:${phoneNumber}`;
//           link.style.display = 'none';
//           document.body.appendChild(link);
//           link.click();
//           setTimeout(() => {
//             document.body.removeChild(link);
//           }, 500);
//         } catch (err2) {
//           toast.info(`Call us at ${contact.value}`);
//         }
//       }
//     } else if (contact.icon === 'FaEnvelope') {
//       const email = contact.cleanValue || contact.link.replace('mailto:', '');
//       window.open(
//         `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,
//         '_blank',
//         'noopener,noreferrer'
//       );
//     } else if (contact.icon === 'FaWhatsapp') {
//       window.open(contact.link, '_blank', 'noopener,noreferrer');
//     } else {
//       window.open(contact.link, '_blank');
//     }
//   };

//   // ============================================================
//   // FETCH ORDER DETAILS
//   // ============================================================
//   useEffect(() => {
//     if (orderId) {
//       fetchOrderDetails();
//     } else {
//       setError('No order ID provided');
//       setLoading(false);
//     }
//   }, [orderId]);

//   const fetchOrderDetails = async () => {
//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const sessionId = sessionIdFromUrl || localStorage.getItem('cartSessionId');
//       const token = localStorage.getItem('token');
      
//       const headers = {};
      
//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//       }
      
//       if (sessionId) {
//         headers['x-session-id'] = sessionId;
//       }
      
//       const response = await fetch(`${apiUrl}/api/orders/${orderId}`, {
//         headers
//       });
      
//       const data = await response.json();
      
//       if (data.success) {
//         setOrder(data.data);
//       } else {
//         if (data.error === 'Unauthorized to view this order' && !token) {
//           const retryResponse = await fetch(`${apiUrl}/api/orders/${orderId}`);
//           const retryData = await retryResponse.json();
          
//           if (retryData.success) {
//             setOrder(retryData.data);
//             return;
//           }
//         }
        
//         setError(data.error || 'Failed to load order details');
//       }
//     } catch (error) {
//       console.error('Fetch order error:', error);
//       setError('Failed to load order details');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ============================================================
//   // DOWNLOAD PDF
//   // ============================================================
//   const downloadPDF = async () => {
//     if (!order || pdfLoading) return;

//     setPdfLoading(true);
//     try {
//       await generateInvoicePDF(order);
//       toast.success('Invoice downloaded successfully!');
//     } catch (error) {
//       console.error('PDF generation error:', error);
//       toast.error('Failed to generate PDF. Please try again.');
//     } finally {
//       setPdfLoading(false);
//     }
//   };

//   // ============================================================
//   // GET COLOR DISPLAY
//   // ============================================================
//   const getColorDisplay = (item) => {
//     if (item.colors && Array.isArray(item.colors) && item.colors.length > 0) {
//       const hasValidColors = item.colors.some(c => 
//         c.color && 
//         c.color !== 'null' && 
//         c.color !== '' && 
//         c.color !== 'undefined'
//       );
      
//       if (hasValidColors) {
//         return item.colors
//           .filter(c => c.color && c.color !== 'null' && c.color !== '' && c.color !== 'undefined')
//           .map(c => ({
//             color: c.color,
//             quantity: c.quantity || 0,
//             price: c.price || item.discountPrice || item.regularPrice
//           }));
//       }
//     }
    
//     if (item.selectedColor && 
//         item.selectedColor !== 'null' && 
//         item.selectedColor !== '' && 
//         item.selectedColor !== 'undefined') {
//       return [{
//         color: item.selectedColor,
//         quantity: item.quantity || 0,
//         price: item.discountPrice || item.regularPrice
//       }];
//     }
    
//     return [];
//   };

//   // ============================================================
//   // GROUP ITEMS WITH PROPER HIERARCHY
//   // ============================================================
//   const groupItemsForDisplay = (items) => {
//     if (!items || items.length === 0) return [];
    
//     const productGroups = {};
    
//     items.forEach(item => {
//       const productId = item.productId?.toString() || 'unknown';
      
//       if (!productGroups[productId]) {
//         productGroups[productId] = {
//           productId: productId,
//           productName: item.productName,
//           productSlug: item.productSlug || '',
//           image: item.image || '',
//           regularPrice: item.regularPrice,
//           discountPrice: item.discountPrice || 0,
//           unit: item.unit || 'pcs',
//           stockQuantity: item.stockQuantity || 0,
//           hasVariants: false,
//           hasSubVariants: false,
//           items: [],
//           variantDetails: item.variantDetails || []
//         };
//       }
      
//       productGroups[productId].items.push(item);
      
//       if (item.isVariant || item.isSubVariant || (item.variantDetails && item.variantDetails.length > 0)) {
//         productGroups[productId].hasVariants = true;
//       }
      
//       if (item.isSubVariant) {
//         productGroups[productId].hasSubVariants = true;
//       }
      
//       if (item.variantDetails && item.variantDetails.length > 0) {
//         item.variantDetails.forEach(variant => {
//           if (variant.subVariants && variant.subVariants.length > 0) {
//             productGroups[productId].hasSubVariants = true;
//           }
//         });
//       }
//     });
    
//     const result = [];
    
//     Object.values(productGroups).forEach(group => {
//       const baseItems = group.items.filter(item => 
//         !item.isVariant && 
//         !item.isSubVariant && 
//         item.isBaseProduct !== false
//       );
      
//       const variantItems = group.items.filter(item => 
//         item.isVariant === true && 
//         !item.isSubVariant
//       );
      
//       const subVariantItems = group.items.filter(item => 
//         item.isSubVariant === true
//       );
      
//       const hasNestedVariants = group.variantDetails && group.variantDetails.length > 0;
      
//       const rows = [];
//       const hasAnyVariants = variantItems.length > 0 || subVariantItems.length > 0 || hasNestedVariants;
      
//       // Base product row
//       if (baseItems.length > 0) {
//         let totalBaseQuantity = 0;
//         let totalBasePrice = 0;
//         let baseColor = null;
//         let hasBaseColor = false;
        
//         baseItems.forEach(item => {
//           const colorData = getColorDisplay(item);
//           const price = item.discountPrice || item.regularPrice || 0;
//           totalBaseQuantity += item.quantity || 0;
//           totalBasePrice += price * (item.quantity || 0);
          
//           if (colorData.length > 0 && !hasBaseColor) {
//             baseColor = colorData[0].color;
//             hasBaseColor = true;
//           }
//         });
        
//         let variantTotalQuantity = 0;
//         let variantTotalPrice = 0;
        
//         variantItems.forEach(v => {
//           const price = v.variantDiscountPrice > 0 ? v.variantDiscountPrice : 
//                        v.variantRegularPrice > 0 ? v.variantRegularPrice :
//                        v.discountPrice || v.regularPrice || 0;
//           variantTotalQuantity += v.quantity || 0;
//           variantTotalPrice += price * (v.quantity || 0);
//         });
        
//         subVariantItems.forEach(s => {
//           const price = s.variantDiscountPrice > 0 ? s.variantDiscountPrice : 
//                        s.variantRegularPrice > 0 ? s.variantRegularPrice :
//                        s.discountPrice || s.regularPrice || 0;
//           variantTotalQuantity += s.quantity || 0;
//           variantTotalPrice += price * (s.quantity || 0);
//         });
        
//         if (hasNestedVariants) {
//           group.variantDetails.forEach(v => {
//             if (v.subVariants && v.subVariants.length > 0) {
//               v.subVariants.forEach(s => {
//                 const price = s.subVariantDiscountPrice > 0 ? s.subVariantDiscountPrice :
//                              s.subVariantRegularPrice > 0 ? s.subVariantRegularPrice :
//                              v.variantRegularPrice || 0;
//                 variantTotalQuantity += s.quantity || 0;
//                 variantTotalPrice += price * (s.quantity || 0);
//               });
//             } else {
//               const price = v.variantDiscountPrice > 0 ? v.variantDiscountPrice :
//                            v.variantRegularPrice > 0 ? v.variantRegularPrice : 0;
//               variantTotalQuantity += v.quantity || 0;
//               variantTotalPrice += price * (v.quantity || 0);
//             }
//           });
//         }
        
//         const finalQuantity = hasAnyVariants ? variantTotalQuantity : totalBaseQuantity;
//         const finalTotal = hasAnyVariants ? variantTotalPrice : totalBasePrice;
        
//         rows.push({
//           type: 'base',
//           id: 'base',
//           name: group.productName,
//           displayName: group.productName,
//           image: group.image,
//           price: finalQuantity > 0 ? (finalTotal / finalQuantity) : 0,
//           quantity: finalQuantity,
//           total: finalTotal,
//           unit: group.unit || 'pcs',
//           color: baseColor,
//           hasColor: hasBaseColor,
//           isBase: true,
//           isVariant: false,
//           isSubVariant: false,
//           indent: 0,
//           badge: 'Product',
//           parentName: null,
//           grandParentName: null,
//           variantId: null,
//           subVariantId: null,
//           originalPrice: null,
//           hasDiscount: false,
//           variantName: null,
//           subVariantName: null,
//           showPrice: !hasAnyVariants
//         });
//       }
      
//       // Variant rows
//       variantItems.forEach(item => {
//         const colorData = getColorDisplay(item);
//         const hasColor = colorData.length > 0;
//         const price = item.variantDiscountPrice > 0 ? item.variantDiscountPrice : 
//                      item.variantRegularPrice > 0 ? item.variantRegularPrice :
//                      item.discountPrice || item.regularPrice || 0;
//         const quantity = item.quantity || 0;
//         const total = price * quantity;
//         const originalPrice = item.variantRegularPrice > 0 && item.variantDiscountPrice > 0 ? item.variantRegularPrice : null;
//         const hasDiscount = originalPrice && originalPrice > price;
        
//         rows.push({
//           type: 'variant',
//           id: item.variantId || `variant-${rows.length}`,
//           name: item.variantName || 'Variant',
//           displayName: item.variantName || 'Variant',
//           image: item.image || group.image,
//           price: price,
//           originalPrice: originalPrice,
//           hasDiscount: hasDiscount,
//           quantity: quantity,
//           total: total,
//           unit: group.unit || 'pcs',
//           color: hasColor ? colorData[0].color : null,
//           hasColor: hasColor,
//           isBase: false,
//           isVariant: true,
//           isSubVariant: false,
//           indent: 1,
//           parentName: group.productName,
//           badge: 'Variant',
//           variantId: item.variantId,
//           subVariantId: null,
//           grandParentName: null,
//           variantName: item.variantName,
//           subVariantName: null,
//           showPrice: true
//         });
//       });
      
//       // Sub-variant rows
//       subVariantItems.forEach(item => {
//         const colorData = getColorDisplay(item);
//         const hasColor = colorData.length > 0;
//         const price = item.variantDiscountPrice > 0 ? item.variantDiscountPrice : 
//                      item.variantRegularPrice > 0 ? item.variantRegularPrice :
//                      item.discountPrice || item.regularPrice || 0;
//         const quantity = item.quantity || 0;
//         const total = price * quantity;
//         const originalPrice = item.variantRegularPrice > 0 && item.variantDiscountPrice > 0 ? item.variantRegularPrice : null;
//         const hasDiscount = originalPrice && originalPrice > price;
        
//         let parentVariantName = item.variantName || 'Variant';
//         const parentVariant = variantItems.find(v => v.variantId === item.variantId);
//         if (parentVariant) {
//           parentVariantName = parentVariant.variantName || 'Variant';
//         }
        
//         rows.push({
//           type: 'subVariant',
//           id: item.subVariantId || `sub-${rows.length}`,
//           name: item.subVariantName || 'Sub-Variant',
//           displayName: item.subVariantName || 'Sub-Variant',
//           image: item.image || group.image,
//           price: price,
//           originalPrice: originalPrice,
//           hasDiscount: hasDiscount,
//           quantity: quantity,
//           total: total,
//           unit: group.unit || 'pcs',
//           color: hasColor ? colorData[0].color : null,
//           hasColor: hasColor,
//           isBase: false,
//           isVariant: false,
//           isSubVariant: true,
//           indent: 2,
//           parentName: parentVariantName,
//           grandParentName: group.productName,
//           badge: 'Sub',
//           variantId: item.variantId,
//           subVariantId: item.subVariantId,
//           variantName: parentVariantName,
//           subVariantName: item.subVariantName,
//           showPrice: true
//         });
//       });
      
//       // Process nested variantDetails
//       if (hasNestedVariants && rows.filter(r => r.isVariant || r.isSubVariant).length === 0) {
//         group.variantDetails.forEach(variant => {
//           const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;
          
//           if (hasSubVariants) {
//             rows.push({
//               type: 'variant',
//               id: variant.variantId || `variant-${rows.length}`,
//               name: variant.variantName || 'Variant',
//               displayName: variant.variantName || 'Variant',
//               image: variant.image || group.image,
//               price: 0,
//               originalPrice: null,
//               hasDiscount: false,
//               quantity: 0,
//               total: 0,
//               unit: group.unit || 'pcs',
//               color: variant.selectedColor || null,
//               hasColor: !!variant.selectedColor,
//               isBase: false,
//               isVariant: true,
//               isSubVariant: false,
//               indent: 1,
//               parentName: group.productName,
//               badge: 'Variant',
//               variantId: variant.variantId,
//               subVariantId: null,
//               grandParentName: null,
//               variantName: variant.variantName,
//               subVariantName: null,
//               isHeader: true,
//               showPrice: false
//             });
            
//             variant.subVariants.forEach(sub => {
//               const subPrice = sub.subVariantDiscountPrice > 0 ? sub.subVariantDiscountPrice :
//                               sub.subVariantRegularPrice > 0 ? sub.subVariantRegularPrice :
//                               variant.variantRegularPrice || 0;
//               const subQuantity = sub.quantity || 0;
//               const subTotal = subPrice * subQuantity;
//               const subOriginalPrice = sub.subVariantRegularPrice > 0 && sub.subVariantDiscountPrice > 0 ? sub.subVariantRegularPrice : null;
//               const subHasDiscount = subOriginalPrice && subOriginalPrice > subPrice;
              
//               rows.push({
//                 type: 'subVariant',
//                 id: sub.subVariantId || `sub-${rows.length}`,
//                 name: sub.subVariantName || 'Sub-Variant',
//                 displayName: sub.subVariantName || 'Sub-Variant',
//                 image: sub.image || variant.image || group.image,
//                 price: subPrice,
//                 originalPrice: subOriginalPrice,
//                 hasDiscount: subHasDiscount,
//                 quantity: subQuantity,
//                 total: subTotal,
//                 unit: group.unit || 'pcs',
//                 color: sub.selectedColor || variant.selectedColor || null,
//                 hasColor: !!(sub.selectedColor || variant.selectedColor),
//                 isBase: false,
//                 isVariant: false,
//                 isSubVariant: true,
//                 indent: 2,
//                 parentName: variant.variantName || 'Variant',
//                 grandParentName: group.productName,
//                 badge: 'Sub',
//                 variantId: variant.variantId,
//                 subVariantId: sub.subVariantId,
//                 variantName: variant.variantName,
//                 subVariantName: sub.subVariantName,
//                 showPrice: true
//               });
//             });
//           } else {
//             const price = variant.variantDiscountPrice > 0 ? variant.variantDiscountPrice :
//                          variant.variantRegularPrice > 0 ? variant.variantRegularPrice : 0;
//             const quantity = variant.quantity || 1;
//             const total = price * quantity;
//             const originalPrice = variant.variantRegularPrice > 0 && variant.variantDiscountPrice > 0 ? variant.variantRegularPrice : null;
//             const hasDiscount = originalPrice && originalPrice > price;
            
//             rows.push({
//               type: 'variant',
//               id: variant.variantId || `variant-${rows.length}`,
//               name: variant.variantName || 'Variant',
//               displayName: variant.variantName || 'Variant',
//               image: variant.image || group.image,
//               price: price,
//               originalPrice: originalPrice,
//               hasDiscount: hasDiscount,
//               quantity: quantity,
//               total: total,
//               unit: group.unit || 'pcs',
//               color: variant.selectedColor || null,
//               hasColor: !!variant.selectedColor,
//               isBase: false,
//               isVariant: true,
//               isSubVariant: false,
//               indent: 1,
//               parentName: group.productName,
//               badge: 'Variant',
//               variantId: variant.variantId,
//               subVariantId: null,
//               grandParentName: null,
//               variantName: variant.variantName,
//               subVariantName: null,
//               showPrice: true
//             });
//           }
//         });
//       }
      
//       // Fallback
//       if (rows.length === 0 && group.items.length > 0) {
//         const firstItem = group.items[0];
//         const colorData = getColorDisplay(firstItem);
//         const hasColor = colorData.length > 0;
//         const price = firstItem.discountPrice || firstItem.regularPrice || 0;
//         const quantity = firstItem.quantity || 0;
//         const total = price * quantity;
        
//         rows.push({
//           type: 'base',
//           id: 'base',
//           name: group.productName,
//           displayName: group.productName,
//           image: group.image,
//           price: price,
//           quantity: quantity,
//           total: total,
//           unit: group.unit || 'pcs',
//           color: hasColor ? colorData[0].color : null,
//           hasColor: hasColor,
//           isBase: true,
//           isVariant: false,
//           isSubVariant: false,
//           indent: 0,
//           badge: 'Product',
//           parentName: null,
//           grandParentName: null,
//           variantId: null,
//           subVariantId: null,
//           originalPrice: null,
//           hasDiscount: false,
//           variantName: null,
//           subVariantName: null,
//           showPrice: true
//         });
//       }
      
//       result.push({
//         productId: group.productId,
//         productName: group.productName,
//         image: group.image,
//         hasVariants: group.hasVariants,
//         hasSubVariants: group.hasSubVariants,
//         rows: rows,
//         totalQuantity: rows.reduce((sum, row) => sum + row.quantity, 0),
//         subtotal: rows.reduce((sum, row) => sum + row.total, 0)
//       });
//     });
    
//     return result;
//   };

//   // ============================================================
//   // GET STATUS LABEL
//   // ============================================================
//   const getStatusLabel = (status) => {
//     const labels = {
//       'placed': 'Order Placed',
//       'follow_up': 'Follow Up',
//       'accepted': 'Accepted',
//       'approved': 'Approved',
//       'hold': 'On Hold',
//       'ready_to_ship': 'Ready to Ship',
//       'courier_assigned': 'Courier Assigned',
//       'rejected': 'Rejected',
//       'cancelled': 'Cancelled',
//       'reminder': 'Reminder',
//       'processing': 'Processing',
//       'shipped': 'Shipped',
//       'out_for_delivery': 'Out for Delivery',
//       'delivered': 'Delivered',
//       'refunded': 'Refunded',
//       'failed': 'Failed',
//       'returned': 'Returned',
//       'partial_delivery': 'Partial Delivery'
//     };
//     return labels[status] || status;
//   };

//   // ============================================================
//   // ✅ GET STATUS COLOR — matches track page palette
//   // ============================================================
//   const getStatusColor = (status) => {
//     const colors = {
//       'placed': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'follow_up': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'accepted': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'approved': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'hold': 'text-amber-700 bg-amber-50 border-amber-200',
//       'ready_to_ship': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'courier_assigned': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'rejected': 'text-red-700 bg-red-50 border-red-200',
//       'cancelled': 'text-red-700 bg-red-50 border-red-200',
//       'reminder': 'text-amber-700 bg-amber-50 border-amber-200',
//       'processing': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'shipped': 'text-[#7FA88B] bg-[#E7F8EE] border-[#7FA88B]/25',
//       'out_for_delivery': 'text-orange-700 bg-orange-50 border-orange-200',
//       'delivered': 'text-[#5E8469] bg-[#E7F8EE] border-[#5E8469]/25',
//       'refunded': 'text-amber-700 bg-amber-50 border-amber-200',
//       'failed': 'text-red-700 bg-red-50 border-red-200',
//       'returned': 'text-purple-700 bg-purple-50 border-purple-200',
//       'partial_delivery': 'text-amber-700 bg-amber-50 border-amber-200'
//     };
//     return colors[status] || 'text-[#6B7280] bg-[#FFFAF2] border-[#EFE6D8]';
//   };

//   // ============================================================
//   // GET ICON COMPONENT
//   // ============================================================
//   const getIconComponent = (iconName, className = "w-3 h-3 sm:w-4 sm:h-4") => {
//     const icons = {
//       'FaPhone': <FaPhone className={className} />,
//       'FaEnvelope': <FaEnvelope className={className} />,
//       'FaWhatsapp': <FaWhatsapp className={className} />,
//       'FaMapMarkerAlt': <FaMapMarkerAlt className={className} />,
//       'FaHeadset': <FaHeadset className={className} />
//     };
//     return icons[iconName] || <FaPhone className={className} />;
//   };

//   // ============================================================
//   // GET ICON COLOR
//   // ============================================================
//   const getIconColor = (iconName) => {
//     const colors = {
//       'FaPhone': 'text-[#3279B7]',
//       'FaEnvelope': 'text-[#3279B7]',
//       'FaWhatsapp': 'text-[#5E8469]',
//       'FaMapMarkerAlt': 'text-[#3279B7]',
//       'FaHeadset': 'text-[#3279B7]'
//     };
//     return colors[iconName] || 'text-[#3279B7]';
//   };

//   // ============================================================
//   // ANIMATIONS
//   // ============================================================
//   const fadeUp = {
//     hidden: { opacity: 0, y: 35 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
//     }
//   };

//   const stagger = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1, delayChildren: 0.05 }
//     }
//   };

//   const scaleFade = {
//     hidden: { opacity: 0, scale: 0.94 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
//     }
//   };

//   // ============================================================
//   // LOADING STATE
//   // ============================================================
//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen pt-20 flex items-center justify-center" style={{ background: CREAM }}>
//           <div className="text-center">
//             <div className="mx-auto h-8 w-8 animate-spin rounded-full border-[3px] border-t-transparent" style={{ borderColor: BRAND, borderTopColor: 'transparent' }} />
//             <p className="mt-4 text-xs tracking-wide" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//               Loading your order...
//             </p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   // ============================================================
//   // ERROR STATE
//   // ============================================================
//   if (error || !order) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen pt-20" style={{ background: CREAM }}>
//           <div className="container mx-auto px-4 max-w-3xl text-center py-16">
//             <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border" style={{ borderColor: BORDER }}>
//               <div className="w-20 h-20 mx-auto mb-4 bg-red-50 rounded-full flex items-center justify-center border border-red-200">
//                 <FaExclamationTriangle className="w-10 h-10 text-red-500" />
//               </div>
//               <h2 className="text-2xl font-light mb-2" style={{ fontFamily: FONT_HEADING, color: TEXT }}>
//                 Order Not Found
//               </h2>
//               <p className="text-sm mb-6" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                 {error || 'Unable to load order details'}
//               </p>
//               <div className="flex flex-col sm:flex-row gap-3 justify-center">
//                 <Link 
//                   href="/" 
//                   className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white rounded-xl transition-all font-medium shadow-md hover:shadow-lg hover:opacity-90 text-sm uppercase tracking-[0.12em]"
//                   style={{
//                     background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                     fontFamily: FONT_BODY,
//                     boxShadow: '0 8px 24px -8px rgba(50,121,183,0.38)',
//                   }}
//                 >
//                   <FaHome className="w-4 h-4" />
//                   Return Home
//                 </Link>
//                 <Link 
//                   href="/track" 
//                   className="inline-flex items-center justify-center gap-2 px-6 py-3 border rounded-xl transition-colors font-medium text-sm"
//                   style={{ borderColor: BORDER, color: TEXT, fontFamily: FONT_BODY }}
//                 >
//                   <FaSearch className="w-4 h-4" />
//                   Track Order
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   // ============================================================
//   // RENDER
//   // ============================================================
//   const isCancelled = order.orderStatus === 'cancelled';
//   const isRejected = order.orderStatus === 'rejected';
//   const isPartialDelivery = order.orderStatus === 'partial_delivery';
//   const isReturnedOrder = order.orderStatus === 'returned';
  
//   // ✅ Returned items for the new table
//   const returnedItems = (order.deliveryItems || []).filter(
//     (di) => (di.returnedQuantity || 0) > 0
//   );

//   const returnedValue = returnedItems.reduce(
//     (sum, di) => sum + ((di.returnedQuantity || 0) * (di.unitPrice || 0)),
//     0
//   );

//   const netPaidAmount = (order.paidAmount && order.paidAmount > 0)
//     ? order.paidAmount
//     : Math.max(0, (order.total || 0) - returnedValue);

//   const showReturnedSection = returnedItems.length > 0 && (isPartialDelivery || isReturnedOrder);
  
//   const getStatusTimeline = () => {
//     if (!order.statusHistory || order.statusHistory.length === 0) {
//       return [
//         {
//           status: order.orderStatus,
//           label: getStatusLabel(order.orderStatus),
//           timestamp: order.createdAt,
//           isCurrent: true,
//           isCompleted: true,
//           color: getStatusColor(order.orderStatus)
//         }
//       ];
//     }
    
//     const uniqueStatuses = [];
//     const seen = new Set();
    
//     order.statusHistory.forEach(entry => {
//       if (!seen.has(entry.status)) {
//         seen.add(entry.status);
//         uniqueStatuses.push({
//           status: entry.status,
//           label: getStatusLabel(entry.status),
//           timestamp: entry.timestamp,
//           color: getStatusColor(entry.status)
//         });
//       }
//     });
    
//     const hasCurrentStatus = uniqueStatuses.some(s => s.status === order.orderStatus);
//     if (!hasCurrentStatus) {
//       uniqueStatuses.push({
//         status: order.orderStatus,
//         label: getStatusLabel(order.orderStatus),
//         timestamp: order.updatedAt || order.createdAt,
//         color: getStatusColor(order.orderStatus)
//       });
//     }
    
//     if (uniqueStatuses.length > 0) {
//       uniqueStatuses[uniqueStatuses.length - 1].isCurrent = true;
//       uniqueStatuses[uniqueStatuses.length - 1].isCompleted = true;
//     }
    
//     uniqueStatuses.forEach((s, index) => {
//       s.isCompleted = true;
//       if (index === uniqueStatuses.length - 1) {
//         s.isCurrent = true;
//       }
//     });
    
//     return uniqueStatuses;
//   };

//   const statusTimeline = getStatusTimeline();
//   const contactItems = getContactItems();
//   const groupedItems = groupItemsForDisplay(order.items || []);

//   // Toggle section
//   const toggleSection = (section) => {
//     setExpandedSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   return (
//     <>
//       <Navbar />
      
//       <main className="relative min-h-screen pt-16 pb-8 overflow-hidden" style={{ background: CREAM }}>
//         {/* Soft background shapes — matches track page */}
//         <div
//           className="pointer-events-none absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-30"
//           style={{ background: '#DDF2FF', top: '-200px', left: '-160px' }}
//         />
//         <div
//           className="pointer-events-none absolute w-[450px] h-[450px] rounded-full blur-[120px] opacity-25"
//           style={{ background: '#FFD95A', top: '120px', right: '-140px' }}
//         />

//         <div className="relative z-10 container mx-auto px-3 sm:px-4 max-w-4xl -mt-14">
          
//           {/* ============================================================
//               SUCCESS HEADER
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="text-center mb-6 sm:mb-8"
//           >
//            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-2 sm:mb-3">
//   <DotLottieReact
//     src="/animations/check mark.lottie"
//     loop={false}
//     autoplay
//     className="w-full h-full"
//   />
// </div>
          
           

//             <h1 
//               className="text-2xl sm:text-3xl font-light"
//               style={{ fontFamily: FONT_HEADING, color: TEXT }}
//             >
//               Thank You for Your Order! ✨
//             </h1>
            
//             <p 
//               className="text-xs sm:text-sm mt-2 max-w-md mx-auto"
//               style={{ fontFamily: FONT_BODY, color: MUTED }}
//             >
//               Your order has been placed successfully. We'll notify you when it ships.
//             </p>
//           </motion.div>

       
//           {isLoggedIn && Number(order.rewardPointsEarned) > 0 && (
//   <motion.div
//     initial="hidden"
//     animate="visible"
//     variants={fadeUp}
//     className="relative mb-4 overflow-hidden rounded-2xl border px-4 py-4 shadow-md sm:mb-6 sm:px-5 sm:py-5"
//     style={{
//       background:
//         'linear-gradient(135deg, #FFF8E5 0%, #FFEFC2 45%, #FFE6A7 100%)',
//       borderColor: '#F4C64E80',
//     }}
//   >
//     {/* Decorative floating sparkles */}
//     <span
//       aria-hidden="true"
//       className="pointer-events-none absolute -right-3 -top-3 text-4xl opacity-30 sm:text-5xl"
//       style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
//     >
//       ✨
//     </span>
//     <span
//       aria-hidden="true"
//       className="pointer-events-none absolute -bottom-4 -left-2 text-3xl opacity-20 sm:text-4xl"
//       style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
//     >
//       🎁
//     </span>
//     <span
//       aria-hidden="true"
//       className="pointer-events-none absolute right-10 bottom-2 text-lg opacity-25 sm:text-xl"
//       style={{ animation: 'floatSlow 6s ease-in-out infinite' }}
//     >
//       ⭐
//     </span>

//     {/* Soft glow blob */}
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full blur-2xl"
//       style={{ backgroundColor: '#FFD97A', opacity: 0.45 }}
//     />

//     <div className="relative flex items-start gap-3 sm:gap-4">
//       {/* Reward badge */}
//       <div
//         className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full shadow-md sm:h-14 sm:w-14"
//         style={{
//           background:
//             'linear-gradient(135deg, #F4C64E 0%, #E0A82E 100%)',
//           border: '3px solid #FFFFFF',
//         }}
//       >
//         <span className="text-xl sm:text-2xl" aria-hidden="true">
//           🏆
//         </span>
//       </div>

//       {/* Text content */}
//       <div className="min-w-0 flex-1">
//         <div className="flex flex-wrap items-center gap-2">
//           <p
//             className="text-sm font-extrabold leading-tight sm:text-base"
//             style={{ fontFamily: FONT_HEADING, color: TEXT }}
//           >
//             Congratulations! You&apos;ve earned
//           </p>
//           <span
//             className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold shadow-sm sm:text-sm"
//             style={{
//               background: '#FFFFFF',
//               color: '#B8860B',
//               border: '1px solid #F4C64E80',
//               fontFamily: FONT_HEADING,
//             }}
//           >
//             🪙 {Number(order.rewardPointsEarned).toLocaleString()}
//             <span className="hidden sm:inline">&nbsp;pts</span>
//           </span>
//         </div>

//         <p
//           className="mt-1.5 text-xs leading-relaxed sm:text-sm"
//           style={{ fontFamily: FONT_BODY, color: MUTED }}
//         >
//           Points will be added to your account after successful delivery and can
//           be redeemed on future purchases.
//         </p>
//       </div>
//     </div>

//     {/* Subtle bottom shine line */}
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-x-0 bottom-0 h-1"
//       style={{
//         background:
//           'linear-gradient(90deg, transparent, #F4C64E, transparent)',
//         opacity: 0.6,
//       }}
//     />
//   </motion.div>
// )}

//           {/* ============================================================
//               ORDER REFERENCE
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="relative bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-[0_20px_60px_-24px_rgba(50,121,183,0.16)] border"
//             style={{ borderColor: BORDER }}
//           >
//             <div
//               className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
//               style={{
//                 background: `linear-gradient(90deg, ${BRAND} 0%, ${ACCENT} 58%, ${SAGE} 100%)`,
//               }}
//             />

//             <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-1">
//               <div className="text-center sm:text-left">
//                 <p className="text-[10px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                   Order Reference
//                 </p>
//                 <p 
//                   className="text-base sm:text-lg font-medium" 
//                   style={{ fontFamily: FONT_HEADING, color: TEXT }}
//                 >
//                   #{order.orderNumber || order._id.slice(-8).toUpperCase()}
//                 </p>
//                 <p 
//                   className="text-[9px] sm:text-xs" 
//                   style={{ fontFamily: FONT_BODY, color: MUTED }}
//                 >
//                   Placed on {new Date(order.createdAt).toLocaleDateString('en-BD', {
//                     day: '2-digit',
//                     month: 'short',
//                     year: 'numeric',
//                     hour: '2-digit',
//                     minute: '2-digit'
//                   })}
//                 </p>
//               </div>
              
//               <div className="flex gap-2 flex-wrap justify-center">
//                 <button
//                   onClick={downloadPDF}
//                   disabled={pdfLoading}
//                   className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl transition-all border text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
//                   style={{
//                     background: '#E7F8EE',
//                     borderColor: `${SAGE}40`,
//                     color: TEXT,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   {pdfLoading ? (
//                     <>
//                       <span className="w-3 h-3 sm:w-4 sm:h-4 border-2 rounded-full animate-spin" style={{ borderColor: BRAND, borderTopColor: 'transparent' }}></span>
//                       <span className="hidden sm:inline">Generating...</span>
//                     </>
//                   ) : (
//                     <>
//                       <FaDownload className="w-3 h-3 sm:w-4 h-4" style={{ color: BRAND }} />
//                       <span className="hidden sm:inline">Download Invoice</span>
//                       <span className="sm:hidden">Invoice</span>
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </motion.div>

//           {/* ============================================================
//               TRACKING SECTION
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-sm border"
//             style={{ borderColor: BORDER }}
//           >
//             <div className="flex items-center gap-3">
//               <div
//                 className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0"
//                 style={{
//                   background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                 }}
//               >
//                 <FaTruck className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <h2 
//                   className="text-xs sm:text-sm font-medium"
//                   style={{ fontFamily: FONT_HEADING, color: TEXT }}
//                 >
//                   Track Your Order
//                 </h2>
//                 <p 
//                   className="text-[9px] sm:text-xs truncate"
//                   style={{ fontFamily: FONT_BODY, color: MUTED }}
//                 >
//                   Track your order status using your phone number
//                 </p>
//               </div>
//               <Link
//                 href="/track"
//                 className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-white rounded-xl transition-all text-[10px] sm:text-sm whitespace-nowrap font-semibold uppercase tracking-[0.08em] hover:opacity-90"
//                 style={{
//                   background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                   fontFamily: FONT_BODY,
//                   boxShadow: '0 8px 24px -8px rgba(50,121,183,0.38)',
//                 }}
//               >
//                 <FaSearch className="w-3 h-3 sm:w-4 sm:h-4" />
//                 <span className="hidden xs:inline">Track Order</span>
//                 <span className="xs:hidden">Track</span>
//               </Link>
//             </div>
//           </motion.div>

//           {/* ============================================================
//               ORDER DETAILS
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-sm border"
//             style={{ borderColor: BORDER }}
//             ref={invoiceRef}
//           >
//             {/* Header */}
//             <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
//               <h2 
//                 className="text-base sm:text-lg font-medium flex items-center gap-2" 
//                 style={{ fontFamily: FONT_HEADING, color: TEXT }}
//               >
//                 <FaFileInvoice className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: BRAND }} />
//                 Order Details
//               </h2>
//               <span
//                 className={`px-3 py-1 rounded-full text-[9px] sm:text-xs font-semibold uppercase tracking-[0.08em] border ${getStatusColor(order.orderStatus)}`}
//                 style={{ fontFamily: FONT_BODY }}
//               >
//                 {isRejected ? 'REJECTED' : isCancelled ? 'CANCELLED' : order.orderStatus.toUpperCase()}
//               </span>
//             </div>

//             {/* Partial Delivery Notice */}
//             {isPartialDelivery && (
//               <div
//                 className="mb-4 p-3 rounded-xl border"
//                 style={{
//                   background: 'rgba(245,158,11,0.06)',
//                   borderColor: 'rgba(245,158,11,0.35)',
//                 }}
//               >
//                 <div className="flex items-center gap-2 text-sm" style={{ color: '#b45309', fontFamily: FONT_BODY }}>
//                   <FaTruck className="w-4 h-4" />
//                   <span className="font-medium">Partial Delivery</span>
//                 </div>
//                 <p className="text-xs mt-1" style={{ color: '#92400e', fontFamily: FONT_BODY }}>
//                   Some items from this order were delivered and some were returned. See the Returned Items table below for details.
//                 </p>
//               </div>
//             )}

//             {/* Returned Notice */}
//             {isReturnedOrder && (
//               <div
//                 className="mb-4 p-3 rounded-xl border"
//                 style={{
//                   background: 'rgba(147,51,234,0.06)',
//                   borderColor: 'rgba(147,51,234,0.3)',
//                 }}
//               >
//                 <div className="flex items-center gap-2 text-sm" style={{ color: '#7e22ce', fontFamily: FONT_BODY }}>
//                   <FaUndo className="w-4 h-4" />
//                   <span className="font-medium">Order Returned</span>
//                 </div>
//                 <p className="text-xs mt-1" style={{ color: '#6b21a8', fontFamily: FONT_BODY }}>
//                   All items from this order were returned.
//                 </p>
//               </div>
//             )}

//             {/* Status Timeline */}
//             {!isCancelled && !isRejected && statusTimeline.length > 0 && (
//               <div className="mb-6">
//                 <div className="relative">
//                   <div className="flex items-start justify-between overflow-x-auto pb-3 gap-1 sm:gap-2">
//                     {statusTimeline.map((step, index) => {
//                       const isLast = index === statusTimeline.length - 1;
//                       const isCompleted = step.isCompleted;
//                       const isCurrent = step.isCurrent;
//                       const formattedTime = step.timestamp ? new Date(step.timestamp).toLocaleString('en-BD', {
//                         day: '2-digit',
//                         month: 'short',
//                         hour: '2-digit',
//                         minute: '2-digit'
//                       }) : '';
                      
//                       return (
//                         <div key={step.status} className="flex flex-col items-center flex-1 min-w-[70px] sm:min-w-[80px] relative">
//                           {!isLast && (
//                             <div
//                               className="absolute top-3 sm:top-4 left-[55%] sm:left-[60%] w-[70%] sm:w-[80%] h-0.5"
//                               style={{
//                                 background: isCompleted
//                                   ? `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`
//                                   : BORDER,
//                               }}
//                             />
//                           )}
                          
//                           <div
//                             className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[8px] sm:text-xs font-bold z-10 ${isCurrent ? 'ring-2 sm:ring-4' : ''}`}
//                             style={{
//                               background: isCompleted
//                                 ? `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`
//                                 : CREAM,
//                               color: isCompleted ? '#fff' : MUTED,
//                               boxShadow: isCompleted ? `0 4px 12px -2px rgba(50,121,183,0.28)` : 'none',
//                               ringColor: `${BRAND}33`,
//                             }}
//                           >
//                             {isCompleted ? <FaCheck className="w-3 h-3 sm:w-4 sm:h-4" /> : index + 1}
//                           </div>
                          
//                           <span
//                             className="text-[7px] sm:text-[9px] mt-1 sm:mt-1.5 text-center font-medium leading-tight"
//                             style={{
//                               fontFamily: FONT_BODY,
//                               color: isCompleted ? TEXT : `${MUTED}66`,
//                             }}
//                           >
//                             {step.label}
//                           </span>
                          
//                           {step.timestamp && (
//                             <span
//                               className="text-[6px] sm:text-[7px] mt-0.5 text-center max-w-[65px] sm:max-w-[90px] leading-tight"
//                               style={{ fontFamily: FONT_BODY, color: MUTED, opacity: 0.7 }}
//                             >
//                               {formattedTime}
//                             </span>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Customer & Delivery Info */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4">
//               <div
//                 className="p-3 sm:p-4 rounded-xl border"
//                 style={{ background: '#E7F8EE', borderColor: BORDER }}
//               >
//                 <p className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-2 sm:mb-3" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                   Customer Information
//                 </p>
//                 <div className="space-y-1.5 sm:space-y-2">
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Full Name</p>
//                     <p className="text-xs sm:text-sm font-medium break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.fullName}</p>
//                   </div>
//                   {order.customerInfo.email && (
//                     <div>
//                       <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Email</p>
//                       <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.email}</p>
//                     </div>
//                   )}
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Phone</p>
//                     <p className="text-xs sm:text-sm" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.phone}</p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Full Address</p>
//                     <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.address}</p>
//                   </div>
//                 </div>
//               </div>

//               <div
//                 className="p-3 sm:p-4 rounded-xl border"
//                 style={{ background: '#E7F8EE', borderColor: BORDER }}
//               >
//                 <p className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-2 sm:mb-3" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                   Delivery Address
//                 </p>
//                 <div className="space-y-1.5 sm:space-y-2">
//                   {order.customerInfo.area && (
//                     <div>
//                       <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Area/Union</p>
//                       <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.area}</p>
//                     </div>
//                   )}
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Upazila/Thana</p>
//                     <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.zone}</p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>District/City</p>
//                     <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.city}</p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Division</p>
//                     <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.division}</p>
//                   </div>
//                   {order.customerInfo.zipCode && (
//                     <div>
//                       <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Zip Code</p>
//                       <p className="text-xs sm:text-sm" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.zipCode}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Order Summary */}
//             <div
//               className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4 p-2 sm:p-3 rounded-lg border"
//               style={{ background: '#E7F8EE', borderColor: BORDER }}
//             >
//               <div>
//                 <p className="text-[8px] sm:text-[10px] uppercase tracking-wider" style={{ fontFamily: FONT_BODY, color: MUTED }}>Order ID</p>
//                 <p className="text-[10px] sm:text-sm font-mono font-medium break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>
//                   {order.orderNumber || order._id.slice(-8).toUpperCase()}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[8px] sm:text-[10px] uppercase tracking-wider" style={{ fontFamily: FONT_BODY, color: MUTED }}>Date</p>
//                 <p className="text-[10px] sm:text-sm font-medium" style={{ fontFamily: FONT_BODY, color: TEXT }}>
//                   {new Date(order.createdAt).toLocaleDateString('en-BD')}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[8px] sm:text-[10px] uppercase tracking-wider" style={{ fontFamily: FONT_BODY, color: MUTED }}>Payment</p>
//                 <p className="text-[10px] sm:text-sm font-medium capitalize" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.paymentMethod}</p>
//               </div>
//               <div>
//                 <p className="text-[8px] sm:text-[10px] uppercase tracking-wider" style={{ fontFamily: FONT_BODY, color: MUTED }}>Status</p>
//                 <p className="text-[10px] sm:text-sm font-medium capitalize" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.orderStatus}</p>
//               </div>
//             </div>

//             {/* ============================================================
//                 ITEMS TABLE
//             ============================================================ */}
//             <div className="mt-2">
//               <button
//                 onClick={() => toggleSection('items')}
//                 className="flex items-center justify-between w-full py-2 text-left border-b"
//                 style={{ borderColor: BORDER }}
//               >
//                 <span className="text-sm font-medium flex items-center gap-2" style={{ fontFamily: FONT_HEADING, color: TEXT }}>
//                   <FaShoppingBag className="w-4 h-4" style={{ color: BRAND }} />
//                   Order Items ({groupedItems.reduce((acc, g) => acc + g.rows.length, 0)} items)
//                 </span>
//                 {expandedSections.items ? (
//                   <FaChevronUp className="w-4 h-4" style={{ color: MUTED }} />
//                 ) : (
//                   <FaChevronDown className="w-4 h-4" style={{ color: MUTED }} />
//                 )}
//               </button>
              
//               {expandedSections.items && (
//                 <div className="overflow-x-auto mt-3">
//                   <table className="w-full text-[10px] sm:text-sm">
//                     <thead>
//                       <tr className="border-b" style={{ borderColor: BORDER }}>
//                         <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: TEXT }}>#</th>
//                         <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: TEXT }}>Product / Variant</th>
//                         <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: TEXT }}>Qty</th>
//                         <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: TEXT }}>Unit</th>
//                         <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: TEXT }}>Price</th>
//                         <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: TEXT }}>Total</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {groupedItems.map((productGroup, groupIndex) => {
//                         const rows = productGroup.rows || [];
//                         const hasVariants = productGroup.hasVariants;
                        
//                         if (rows.length === 0) return null;
                        
//                         let rowNumber = groupIndex + 1;
                        
//                         return rows.map((row, rowIndex) => {
//                           const indent = row.indent || 0;
//                           const paddingLeft = indent === 0 ? 'pl-1' : indent === 1 ? 'pl-4 sm:pl-5' : 'pl-7 sm:pl-9';
                          
//                           const showRowNumber = row.isBase ? rowNumber : '';
                          
//                           let badgeDisplay = null;
//                           if (row.badge) {
//                             badgeDisplay = (
//                               <span
//                                 className={`text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded ml-1 ${
//                                   row.badge === 'Product' ? 'bg-[#FFFAF2] text-[#6B7280]' :
//                                   row.badge === 'Variant' ? 'bg-purple-50 text-purple-700' :
//                                   row.badge === 'Sub' ? 'bg-blue-50 text-blue-700' : ''
//                                 }`}
//                                 style={{ fontFamily: FONT_BODY }}
//                               >
//                                 {row.badge}
//                               </span>
//                             );
//                           }
                          
//                           let discountDisplay = null;
//                           if (row.hasDiscount && row.originalPrice && row.originalPrice > row.price && row.showPrice !== false && !row.isHeader) {
//                             discountDisplay = (
//                               <span
//                                 className="text-[8px] sm:text-[9px] px-1 py-0.5 rounded"
//                                 style={{ background: '#E7F8EE', color: SAGE_DARK, fontFamily: FONT_BODY }}
//                               >
//                                 Save {Math.round(((row.originalPrice - row.price) / row.originalPrice) * 100)}%
//                               </span>
//                             );
//                           }
                          
//                           const hasColor = row.hasColor && row.color;
                          
//                           const showPrice = row.showPrice !== false && !row.isHeader && !(row.isBase && hasVariants);
//                           const price = row.price || 0;
//                           const originalPrice = row.originalPrice || null;
//                           const hasDiscount = row.hasDiscount || (originalPrice && originalPrice > price);
//                           const quantity = row.quantity || 0;
//                           const total = row.total || (price * quantity);
                          
//                           let displayName = row.displayName || row.name || 'Product';
//                           let fullDisplay = displayName;
                          
//                           const isHeaderRow = row.isHeader === true;
//                           const isBaseRow = row.isBase === true;
//                           const isVariantRow = row.isVariant === true && !row.isHeader;
//                           const isSubVariantRow = row.isSubVariant === true;
                          
//                           const rowImage = row.image || null;
                          
//                           return (
//                             <tr 
//                               key={`${groupIndex}-${rowIndex}`} 
//                               className={`border-b transition-colors hover:bg-[#FFFAF2]/60 ${
//                                 rowIndex === 0 ? 'border-t' : ''
//                               } ${isHeaderRow ? 'bg-[#FFFAF2]/40' : ''}`}
//                               style={{ borderColor: BORDER }}
//                             >
//                               <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                                 {showRowNumber}
//                               </td>
//                               <td className={`py-1.5 sm:py-2 px-1.5 sm:px-2 ${paddingLeft} align-middle`}>
//                                 <div className="flex items-center gap-1.5 sm:gap-2">
//                                   {rowImage ? (
//                                     <img 
//                                       src={rowImage} 
//                                       alt={displayName}
//                                       className={`rounded object-cover border flex-shrink-0 ${
//                                         indent === 0 ? 'w-6 h-6 sm:w-8 sm:h-8' : 
//                                         indent === 1 ? 'w-5 h-5 sm:w-6 sm:h-6' : 
//                                         'w-4 h-4 sm:w-5 sm:h-5'
//                                       }`}
//                                       style={{ borderColor: BORDER }}
//                                       onError={(e) => { 
//                                         e.target.src = 'https://via.placeholder.com/32?text=No+Image'; 
//                                       }}
//                                     />
//                                   ) : (
//                                     indent > 0 && (
//                                       <span className="text-[10px] sm:text-xs flex-shrink-0" style={{ color: `${MUTED}80` }}>▸</span>
//                                     )
//                                   )}
//                                   <div className="flex flex-wrap items-center gap-0.5 sm:gap-1">
//                                     <span
//                                       className={`break-words ${
//                                         isHeaderRow ? 'font-bold' :
//                                         isBaseRow ? 'font-semibold' : 
//                                         isVariantRow ? 'font-medium' : 
//                                         ''
//                                       } ${isHeaderRow ? 'text-xs sm:text-sm' : 'text-[9px] sm:text-xs'}`}
//                                       style={{
//                                         fontFamily: FONT_BODY,
//                                         color: isHeaderRow ? BRAND_DARK : indent === 1 ? BRAND : TEXT,
//                                       }}
//                                     >
//                                       {fullDisplay}
//                                     </span>
//                                     {badgeDisplay}
//                                     {discountDisplay}
//                                     {isHeaderRow && row.quantity === 0 && (
//                                       <span className="text-[8px] ml-1" style={{ fontFamily: FONT_BODY, color: `${MUTED}80` }}>(See sub variants below)</span>
//                                     )}
//                                     {isBaseRow && hasVariants && (
//                                       <span className="text-[8px] ml-1" style={{ fontFamily: FONT_BODY, color: `${MUTED}80` }}>(See variants below)</span>
//                                     )}
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 text-[9px] sm:text-xs font-medium align-middle" style={{ fontFamily: FONT_BODY, color: TEXT }}>
//                                 {isHeaderRow ? '-' : quantity}
//                               </td>
//                               <td className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                                 {row.unit || 'pcs'}
//                               </td>
//                               <td className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                                 {isHeaderRow || !showPrice ? '-' : (
//                                   hasDiscount ? (
//                                     <>
//                                       <span className="font-medium" style={{ color: SAGE_DARK }}>৳{price.toFixed(2)}</span>
//                                       <span className="line-through ml-1 text-[7px] sm:text-[8px]" style={{ color: `${MUTED}99` }}>৳{originalPrice.toFixed(2)}</span>
//                                     </>
//                                   ) : (
//                                     <>৳{price.toFixed(2)}</>
//                                   )
//                                 )}
//                               </td>
//                               <td className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-semibold text-[9px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: BRAND }}>
//                                 {isHeaderRow ? '-' : `৳${total.toFixed(2)}`}
//                               </td>
//                             </tr>
//                           );
//                         });
//                       })}
//                     </tbody>
//                     <tfoot>
//                       <tr className="border-t" style={{ borderColor: BORDER }}>
//                         <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                         <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Subtotal:</td>
//                         <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT }}>৳{order.subtotal.toFixed(2)}</td>
//                       </tr>
//                       <tr>
//                         <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                         <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Shipping:</td>
//                         <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT }}>৳{order.shippingCost.toFixed(2)}</td>
//                       </tr>
//                       {order.discount > 0 && (
//                         <tr>
//                           <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                           <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: SAGE_DARK }}>Discount:</td>
//                           <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: SAGE_DARK }}>-৳{order.discount.toFixed(2)}</td>
//                         </tr>
//                       )}
//                       <tr className="border-t-2" style={{ borderColor: BRAND }}>
//                         <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                         <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[9px] sm:text-sm" style={{ fontFamily: FONT_HEADING, color: TEXT }}>Total:</td>
//                         <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: BRAND }}>৳{order.total.toFixed(2)}</td>
//                       </tr>

//                       {/* ✅ Returned value + Net Paid rows — only when returns exist */}
//                       {showReturnedSection && (
//                         <>
//                           <tr>
//                             <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                             <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
//                               Returned:
//                             </td>
//                             <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
//                               -৳{returnedValue.toFixed(2)}
//                             </td>
//                           </tr>
//                           <tr className="border-t-2 border-double" style={{ borderColor: SAGE_DARK }}>
//                             <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
//                             <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[9px] sm:text-sm" style={{ fontFamily: FONT_HEADING, color: SAGE_DARK }}>
//                               Net Paid:
//                             </td>
//                             <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: SAGE_DARK }}>
//                               ৳{netPaidAmount.toFixed(2)}
//                             </td>
//                           </tr>
//                         </>
//                       )}
//                     </tfoot>
//                   </table>
//                 </div>
//               )}
//             </div>

//             {/* ============================================================
//                 ✅ RETURNED ITEMS TABLE (partial delivery / returned)
//             ============================================================ */}
//             {showReturnedSection && (
//               <div className="mt-6">
//                 <div className="flex items-center justify-between mb-2 border-b pb-2" style={{ borderColor: BORDER }}>
//                   <span className="text-sm font-medium flex items-center gap-2" style={{ fontFamily: FONT_HEADING, color: '#7e22ce' }}>
//                     <FaUndo className="w-4 h-4" />
//                     Returned Items ({returnedItems.length})
//                   </span>
//                   <span className="text-[10px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
//                     Value: ৳{returnedValue.toFixed(2)}
//                   </span>
//                 </div>

//                 <div
//                   className="rounded-xl border overflow-hidden"
//                   style={{
//                     borderColor: 'rgba(147,51,234,0.25)',
//                     background: 'rgba(147,51,234,0.04)',
//                   }}
//                 >
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-[10px] sm:text-sm">
//                       <thead>
//                         <tr
//                           className="border-b"
//                           style={{
//                             background: 'rgba(147,51,234,0.08)',
//                             borderColor: 'rgba(147,51,234,0.2)',
//                           }}
//                         >
//                           <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>#</th>
//                           <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Product / Variant</th>
//                           <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Returned</th>
//                           <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Price</th>
//                           <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-medium" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Total</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {returnedItems.map((di, idx) => {
//                           const label = [di.productName, di.variantName, di.subVariantName]
//                             .filter(Boolean)
//                             .join(' / ');
//                           const qty = di.returnedQuantity || 0;
//                           const unitPrice = di.unitPrice || 0;
//                           const lineTotal = qty * unitPrice;

//                           return (
//                             <tr
//                               key={di._id || idx}
//                               className="border-b last:border-0"
//                               style={{ borderColor: 'rgba(147,51,234,0.12)' }}
//                             >
//                               <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: MUTED }}>
//                                 {idx + 1}
//                               </td>
//                               <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 align-middle">
//                                 <div className="flex items-center gap-1.5 sm:gap-2">
//                                   {di.image ? (
//                                     <img
//                                       src={di.image}
//                                       alt={di.productName}
//                                       className="w-6 h-6 sm:w-8 sm:h-8 rounded object-cover flex-shrink-0"
//                                       style={{ borderColor: 'rgba(147,51,234,0.2)' }}
//                                       onError={(e) => {
//                                         e.target.src = 'https://via.placeholder.com/32?text=P';
//                                       }}
//                                     />
//                                   ) : (
//                                     <span
//                                       className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 flex items-center justify-center text-xs"
//                                       style={{ color: '#7e22ce' }}
//                                     >
//                                       ↺
//                                     </span>
//                                   )}
//                                   <div className="flex flex-wrap items-center gap-1 min-w-0">
//                                     <span
//                                       className="text-[9px] sm:text-xs font-medium break-words"
//                                       style={{ fontFamily: FONT_BODY, color: TEXT }}
//                                     >
//                                       {label}
//                                     </span>
//                                     <span
//                                       className="text-[7px] sm:text-[8px] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider"
//                                       style={{
//                                         background: 'rgba(147,51,234,0.12)',
//                                         color: '#7e22ce',
//                                         fontFamily: FONT_BODY,
//                                       }}
//                                     >
//                                       Returned
//                                     </span>
//                                     {di.selectedColor && (
//                                       <span
//                                         className="inline-block w-3 h-3 rounded-full border"
//                                         style={{
//                                           backgroundColor: di.selectedColor,
//                                           borderColor: BORDER,
//                                         }}
//                                         title={di.selectedColor}
//                                       />
//                                     )}
//                                   </div>
//                                 </div>
//                               </td>
//                               <td
//                                 className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold text-[10px] sm:text-sm align-middle"
//                                 style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}
//                               >
//                                 {qty}
//                               </td>
//                               <td
//                                 className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle"
//                                 style={{ fontFamily: FONT_BODY, color: MUTED }}
//                               >
//                                 ৳{unitPrice.toFixed(2)}
//                               </td>
//                               <td
//                                 className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-semibold text-[9px] sm:text-xs align-middle"
//                                 style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}
//                               >
//                                 ৳{lineTotal.toFixed(2)}
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                       <tfoot>
//                         <tr
//                           className="border-t-2"
//                           style={{
//                             background: 'rgba(147,51,234,0.06)',
//                             borderColor: 'rgba(147,51,234,0.3)',
//                           }}
//                         >
//                           <td colSpan="3" className="py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
//                             Returned Value:
//                           </td>
//                           <td colSpan="2" className="py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-sm" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
//                             ৳{returnedValue.toFixed(2)}
//                           </td>
//                         </tr>
//                         <tr
//                           className="border-t"
//                           style={{
//                             background: '#E7F8EE',
//                             borderColor: `${SAGE_DARK}4D`,
//                           }}
//                         >
//                           <td colSpan="3" className="py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: SAGE_DARK }}>
//                             Net Paid:
//                           </td>
//                           <td colSpan="2" className="py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: SAGE_DARK }}>
//                             ৳{netPaidAmount.toFixed(2)}
//                           </td>
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Payment Info */}
//             <div className="mt-3 pt-3 border-t flex flex-col sm:flex-row justify-between text-[10px] sm:text-sm gap-1 sm:gap-0" style={{ borderColor: BORDER }}>
//               <div>
//                 <span style={{ fontFamily: FONT_BODY, color: MUTED }}>Payment Method: </span>
//                 <span className="font-medium capitalize" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.paymentMethod}</span>
//               </div>
//               <div>
//                 <span style={{ fontFamily: FONT_BODY, color: MUTED }}>Payment Status: </span>
//                 <span
//                   className="font-semibold"
//                   style={{
//                     fontFamily: FONT_BODY,
//                     color: order.paymentStatus === 'paid' ? SAGE_DARK : BRAND,
//                   }}
//                 >
//                   {order.paymentStatus.toUpperCase()}
//                 </span>
//               </div>
//             </div>

//             {order.customerInfo.note && (
//               <div
//                 className="mt-3 p-2 sm:p-3 rounded-xl border"
//                 style={{ background: '#E7F8EE', borderColor: BORDER }}
//               >
//                 <p className="text-[10px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: MUTED }}>Order Note</p>
//                 <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT }}>{order.customerInfo.note}</p>
//               </div>
//             )}
//           </motion.div>

//           {/* ============================================================
//               ACTION BUTTONS
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
//           >
//             {isLoggedIn && (
//               <Link
//                 href="/customer/dashboard"
//                 className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-all font-semibold uppercase tracking-[0.12em] shadow-md hover:shadow-lg hover:opacity-90 text-sm border"
//                 style={{
//                   background: CREAM_SOFT,
//                   color: BRAND_DARK,
//                   borderColor: BORDER,
//                   fontFamily: FONT_BODY,
//                 }}
//               >
//                 <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
//                 Go to Dashboard
//               </Link>
//             )}
//             <Link 
//               href="/products" 
//               className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-white rounded-xl transition-all font-semibold uppercase tracking-[0.12em] shadow-md hover:shadow-lg hover:opacity-90 text-sm"
//               style={{
//                 background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                 fontFamily: FONT_BODY,
//                 boxShadow: '0 8px 24px -8px rgba(50,121,183,0.38)',
//               }}
//             >
//               <FaShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
//               Continue Shopping
//             </Link>
//           </motion.div>

//           {/* ============================================================
//               SUPPORT INFO — shows ONLY if footer has contacts
//           ============================================================ */}
//           {contactItems.length > 0 && (
//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={fadeUp}
//               className="mt-6 text-center"
//             >
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <FaLeaf className="w-3 h-3" style={{ color: SAGE }} />
//                 <p
//                   className="text-[10px] uppercase tracking-[0.2em] font-semibold"
//                   style={{ fontFamily: FONT_BODY, color: MUTED }}
//                 >
//                   Need help? Contact support
//                 </p>
//                 <FaLeaf className="w-3 h-3" style={{ color: SAGE }} />
//               </div>
//               <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-2">
//                 {contactItems.map((contact, index) => (
//                   <button
//                     key={index}
//                     onClick={() => handleContactClick(contact)}
//                     className={`flex items-center gap-1 hover:opacity-80 text-xs sm:text-sm transition-colors ${getIconColor(contact.icon)}`}
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     {getIconComponent(contact.icon, "w-3 h-3 sm:w-4 sm:h-4")}
//                     <span className="hidden xs:inline">{contact.label}</span>
//                     <span className="xs:hidden">
//                       {contact.label === 'Phone' ? 'Call' : 
//                        contact.label === 'Email' ? 'Email' : 
//                        contact.label === 'WhatsApp' ? 'WhatsApp' : contact.label}
//                     </span>
//                   </button>
//                 ))}
//               </div>
//             </motion.div>
//           )}

//           {/* ============================================================
//               BRAND FOOTER
//           ============================================================ */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="mt-8 text-center"
//           >
//             <div
//               className="flex items-center justify-center gap-2 text-[8px] sm:text-[10px] uppercase tracking-[0.2em]"
//               style={{ fontFamily: FONT_BODY, color: TEXT }}
//             >
//               <FaHeart className="text-[10px] sm:text-xs" style={{ color: BRAND }} />
//               <span>Play • Learn • Imagine</span>
//               <FaHeart className="text-[10px] sm:text-xs" style={{ color: BRAND }} />
//             </div>
//           </motion.div>

//         </div>
//       </main>

//       <Footer />
//     </>
//   );
// }




'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaPrint,
  FaDownload,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShoppingBag,
  FaClock,
  FaTruck,
  FaFileInvoice,
  FaHome,
  FaStore,
  FaUser,
  FaSearch,
  FaWhatsapp,
  FaMapPin,
  FaCity,
  FaBuilding,
  FaLocationArrow,
  FaPalette,
  FaHeadset,
  FaChevronDown,
  FaChevronUp,
  FaCheck,
  FaExclamationTriangle,
  FaArrowRight,
  FaGift,
  FaHeart,
  FaStar,
  FaShieldAlt,
  FaLeaf,
  FaRocket,
  FaTrophy,
  FaSparkles,
  FaUsers,
  FaAward,
  FaGlobe,
  FaSmile,
  FaGem,
  FaHands,
  FaSeedling,
  FaCalendarAlt,
  FaShippingFast,
  FaUndo,
  FaMoneyBillWave,
} from 'react-icons/fa';
import { toast } from 'sonner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { generateInvoicePDF } from '@/utils/invoicePDF';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

// ============================================================
// TOYMART BRAND TOKENS  (mirrors components/contact/ContactClient.jsx)
// ============================================================
const BRAND = '#2f686e';           // Primary teal
const BRAND_DARK = '#25565b';      // Deep teal
const BRAND_LIGHT = '#D4EDEE';     // Soft teal
const BRAND_SOFT_BG = '#F8FBFB';   // Page-soft background
const PEACH_GLOW = '#FFEEE1';      // Peach accent
const MINT_GLOW = '#D0FAE7';       // Mint accent
const SUNNY_GLOW = '#FFF1BA';      // Sunny accent
const SKY_GLOW = '#E6F4FA';        // Sky light
const SKY_DEEP = '#D4EFF7';        // Sky deep
const SKY_FORM = '#EFF8FC';        // Form surface
const TEXT_PRIMARY = '#1f2937';    // Ink
const TEXT_MUTED = '#6b7280';      // Muted gray
const TEXT_SOFT = '#9ca3af';       // Soft gray
const BORDER = '#e5e7eb';          // Hairline
const SUCCESS = '#406657';         // Green for success
const DANGER = '#BA1A1A';          // Red for errors
const STAR = '#DCBF00';            // Gold star

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

// ============================================================
// HELPER: Get color name
// ============================================================
const getColorName = (color) => {
  const colorMap = {
    '#000000': 'Black',
    '#FFFFFF': 'White',
    '#FF0000': 'Red',
    '#00FF00': 'Green',
    '#0000FF': 'Blue',
    '#FFFF00': 'Yellow',
    '#FF00FF': 'Magenta',
    '#00FFFF': 'Cyan',
    '#FFA500': 'Orange',
    '#800080': 'Purple',
    '#008000': 'Dark Green',
    '#FFC0CB': 'Pink',
    '#A52A2A': 'Brown',
    '#808080': 'Gray',
    '#C0C0C0': 'Silver',
    '#4A90E2': 'Blue',
    '#FF6B6B': 'Red',
    '#4ECDC4': 'Teal',
    '#45B7D1': 'Sky Blue',
    '#96CEB4': 'Mint',
    '#FFEAA7': 'Cream',
    '#DDA0DD': 'Plum',
    '#98D8C8': 'Seafoam',
    '#F7DC6F': 'Gold',
    '#BB8FCE': 'Lavender'
  };
  return colorMap[color] || color;
};

// ============================================================
// ICON MAP
// ============================================================
const ICON_MAP = {
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaHeadset,
  FaHeart,
  FaLeaf,
  FaShippingFast,
  FaShieldAlt,
  FaStar,
  FaUsers,
  FaAward,
  FaGlobe,
  FaCheckCircle,
  FaGift,
  FaSmile,
  FaRocket,
  FaStore,
  FaTrophy,
  FaGem,
  FaHands,
  FaSeedling,
  FaCalendarAlt,
  FaMapPin,
  FaTruck,
};

const getIcon = (iconName) => {
  const Icon = ICON_MAP[iconName];
  return Icon || FaStar;
};

export default function ThankYouClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const sessionIdFromUrl = searchParams.get('sessionId');
  const [order, setOrder] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const invoiceRef = useRef(null);
  const [expandedSections, setExpandedSections] = useState({
    items: true,
    details: false
  });

  const [footerData, setFooterData] = useState(null);
  const [isFooterLoading, setIsFooterLoading] = useState(true);

  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem('token')));
  }, []);

  // ============================================================
  // FETCH FOOTER DATA — no hardcoded fallback, uses backend only
  // ============================================================
  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setIsFooterLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        const response = await fetch(`${apiUrl}/api/footer`);

        if (!response.ok) {
          throw new Error('Failed to fetch footer data');
        }

        const data = await response.json();

        if (data.success && data.data) {
          setFooterData(data.data);
        } else {
          setFooterData(null);
        }
      } catch (err) {
        console.error('Error fetching footer data:', err);
        setFooterData(null);
      } finally {
        setIsFooterLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  // ============================================================
  // GET CONTACT ITEMS — reads ONLY from backend footer
  // ============================================================
  const getContactItems = () => {
    if (!footerData) return [];

    const contacts = [];
    const company = footerData.company || {};
    const contactColumn = footerData.columns?.find(col => col.type === 'contact');
    const items = contactColumn?.items || [];

    // --- Phone (from contact column item, or company.phone) ---
    const phoneItem = items.find(item => item.type === 'phone');
    const phoneValue = phoneItem?.value || company.phone;
    if (phoneValue) {
      const cleanPhone = phoneValue.replace(/[^0-9+]/g, '');
      contacts.push({
        icon: 'FaPhone',
        label: 'Phone',
        value: phoneValue,
        link: `tel:${cleanPhone}`,
        cleanValue: cleanPhone,
        color: `text-[${BRAND}]`
      });
    }

    // --- Email (from contact column item, or company.email) ---
    const emailItem = items.find(item => item.type === 'email');
    const emailValue = emailItem?.value || company.email;
    if (emailValue) {
      contacts.push({
        icon: 'FaEnvelope',
        label: 'Email',
        value: emailValue,
        link: `mailto:${emailValue}`,
        cleanValue: emailValue,
        color: `text-[${BRAND}]`
      });
    }

    // --- WhatsApp (optional, only if present in footer) ---
    const whatsappItem = items.find(item => item.type === 'whatsapp');
    const whatsappValue = whatsappItem?.value || company.whatsapp;
    if (whatsappValue) {
      const cleanPhone = whatsappValue.replace(/[^0-9+]/g, '');
      contacts.push({
        icon: 'FaWhatsapp',
        label: 'WhatsApp',
        value: whatsappValue,
        link: `https://wa.me/${cleanPhone}`,
        cleanValue: cleanPhone,
        color: `text-[${SUCCESS}]`
      });
    }

    return contacts;
  };

  const handleContactClick = (contact) => {
    if (contact.icon === 'FaPhone') {
      const phoneNumber = contact.cleanValue || contact.link.replace('tel:', '');
      try {
        window.location.href = `tel:${phoneNumber}`;
      } catch (err) {
        try {
          const link = document.createElement('a');
          link.href = `tel:${phoneNumber}`;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          setTimeout(() => {
            document.body.removeChild(link);
          }, 500);
        } catch (err2) {
          toast.info(`Call us at ${contact.value}`);
        }
      }
    } else if (contact.icon === 'FaEnvelope') {
      const email = contact.cleanValue || contact.link.replace('mailto:', '');
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (contact.icon === 'FaWhatsapp') {
      window.open(contact.link, '_blank', 'noopener,noreferrer');
    } else {
      window.open(contact.link, '_blank');
    }
  };

  // ============================================================
  // FETCH ORDER DETAILS
  // ============================================================
  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    } else {
      setError('No order ID provided');
      setLoading(false);
    }
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const sessionId = sessionIdFromUrl || localStorage.getItem('cartSessionId');
      const token = localStorage.getItem('token');

      const headers = {};

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      if (sessionId) {
        headers['x-session-id'] = sessionId;
      }

      const response = await fetch(`${apiUrl}/api/orders/${orderId}`, {
        headers
      });

      const data = await response.json();

      if (data.success) {
        setOrder(data.data);
      } else {
        if (data.error === 'Unauthorized to view this order' && !token) {
          const retryResponse = await fetch(`${apiUrl}/api/orders/${orderId}`);
          const retryData = await retryResponse.json();

          if (retryData.success) {
            setOrder(retryData.data);
            return;
          }
        }

        setError(data.error || 'Failed to load order details');
      }
    } catch (error) {
      console.error('Fetch order error:', error);
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // DOWNLOAD PDF
  // ============================================================
  const downloadPDF = async () => {
    if (!order || pdfLoading) return;

    setPdfLoading(true);
    try {
      await generateInvoicePDF(order);
      toast.success('Invoice downloaded successfully!');
    } catch (error) {
      console.error('PDF generation error:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setPdfLoading(false);
    }
  };

  // ============================================================
  // GET COLOR DISPLAY
  // ============================================================
  const getColorDisplay = (item) => {
    if (item.colors && Array.isArray(item.colors) && item.colors.length > 0) {
      const hasValidColors = item.colors.some(c =>
        c.color &&
        c.color !== 'null' &&
        c.color !== '' &&
        c.color !== 'undefined'
      );

      if (hasValidColors) {
        return item.colors
          .filter(c => c.color && c.color !== 'null' && c.color !== '' && c.color !== 'undefined')
          .map(c => ({
            color: c.color,
            quantity: c.quantity || 0,
            price: c.price || item.discountPrice || item.regularPrice
          }));
      }
    }

    if (item.selectedColor &&
        item.selectedColor !== 'null' &&
        item.selectedColor !== '' &&
        item.selectedColor !== 'undefined') {
      return [{
        color: item.selectedColor,
        quantity: item.quantity || 0,
        price: item.discountPrice || item.regularPrice
      }];
    }

    return [];
  };

  // ============================================================
  // GROUP ITEMS WITH PROPER HIERARCHY
  // ============================================================
  const groupItemsForDisplay = (items) => {
    if (!items || items.length === 0) return [];

    const productGroups = {};

    items.forEach(item => {
      const productId = item.productId?.toString() || 'unknown';

      if (!productGroups[productId]) {
        productGroups[productId] = {
          productId: productId,
          productName: item.productName,
          productSlug: item.productSlug || '',
          image: item.image || '',
          regularPrice: item.regularPrice,
          discountPrice: item.discountPrice || 0,
          unit: item.unit || 'pcs',
          stockQuantity: item.stockQuantity || 0,
          hasVariants: false,
          hasSubVariants: false,
          items: [],
          variantDetails: item.variantDetails || []
        };
      }

      productGroups[productId].items.push(item);

      if (item.isVariant || item.isSubVariant || (item.variantDetails && item.variantDetails.length > 0)) {
        productGroups[productId].hasVariants = true;
      }

      if (item.isSubVariant) {
        productGroups[productId].hasSubVariants = true;
      }

      if (item.variantDetails && item.variantDetails.length > 0) {
        item.variantDetails.forEach(variant => {
          if (variant.subVariants && variant.subVariants.length > 0) {
            productGroups[productId].hasSubVariants = true;
          }
        });
      }
    });

    const result = [];

    Object.values(productGroups).forEach(group => {
      const baseItems = group.items.filter(item =>
        !item.isVariant &&
        !item.isSubVariant &&
        item.isBaseProduct !== false
      );

      const variantItems = group.items.filter(item =>
        item.isVariant === true &&
        !item.isSubVariant
      );

      const subVariantItems = group.items.filter(item =>
        item.isSubVariant === true
      );

      const hasNestedVariants = group.variantDetails && group.variantDetails.length > 0;

      const rows = [];
      const hasAnyVariants = variantItems.length > 0 || subVariantItems.length > 0 || hasNestedVariants;

      // Base product row
      if (baseItems.length > 0) {
        let totalBaseQuantity = 0;
        let totalBasePrice = 0;
        let baseColor = null;
        let hasBaseColor = false;

        baseItems.forEach(item => {
          const colorData = getColorDisplay(item);
          const price = item.discountPrice || item.regularPrice || 0;
          totalBaseQuantity += item.quantity || 0;
          totalBasePrice += price * (item.quantity || 0);

          if (colorData.length > 0 && !hasBaseColor) {
            baseColor = colorData[0].color;
            hasBaseColor = true;
          }
        });

        let variantTotalQuantity = 0;
        let variantTotalPrice = 0;

        variantItems.forEach(v => {
          const price = v.variantDiscountPrice > 0 ? v.variantDiscountPrice :
                       v.variantRegularPrice > 0 ? v.variantRegularPrice :
                       v.discountPrice || v.regularPrice || 0;
          variantTotalQuantity += v.quantity || 0;
          variantTotalPrice += price * (v.quantity || 0);
        });

        subVariantItems.forEach(s => {
          const price = s.variantDiscountPrice > 0 ? s.variantDiscountPrice :
                       s.variantRegularPrice > 0 ? s.variantRegularPrice :
                       s.discountPrice || s.regularPrice || 0;
          variantTotalQuantity += s.quantity || 0;
          variantTotalPrice += price * (s.quantity || 0);
        });

        if (hasNestedVariants) {
          group.variantDetails.forEach(v => {
            if (v.subVariants && v.subVariants.length > 0) {
              v.subVariants.forEach(s => {
                const price = s.subVariantDiscountPrice > 0 ? s.subVariantDiscountPrice :
                             s.subVariantRegularPrice > 0 ? s.subVariantRegularPrice :
                             v.variantRegularPrice || 0;
                variantTotalQuantity += s.quantity || 0;
                variantTotalPrice += price * (s.quantity || 0);
              });
            } else {
              const price = v.variantDiscountPrice > 0 ? v.variantDiscountPrice :
                           v.variantRegularPrice > 0 ? v.variantRegularPrice : 0;
              variantTotalQuantity += v.quantity || 0;
              variantTotalPrice += price * (v.quantity || 0);
            }
          });
        }

        const finalQuantity = hasAnyVariants ? variantTotalQuantity : totalBaseQuantity;
        const finalTotal = hasAnyVariants ? variantTotalPrice : totalBasePrice;

        rows.push({
          type: 'base',
          id: 'base',
          name: group.productName,
          displayName: group.productName,
          image: group.image,
          price: finalQuantity > 0 ? (finalTotal / finalQuantity) : 0,
          quantity: finalQuantity,
          total: finalTotal,
          unit: group.unit || 'pcs',
          color: baseColor,
          hasColor: hasBaseColor,
          isBase: true,
          isVariant: false,
          isSubVariant: false,
          indent: 0,
          badge: 'Product',
          parentName: null,
          grandParentName: null,
          variantId: null,
          subVariantId: null,
          originalPrice: null,
          hasDiscount: false,
          variantName: null,
          subVariantName: null,
          showPrice: !hasAnyVariants
        });
      }

      // Variant rows
      variantItems.forEach(item => {
        const colorData = getColorDisplay(item);
        const hasColor = colorData.length > 0;
        const price = item.variantDiscountPrice > 0 ? item.variantDiscountPrice :
                     item.variantRegularPrice > 0 ? item.variantRegularPrice :
                     item.discountPrice || item.regularPrice || 0;
        const quantity = item.quantity || 0;
        const total = price * quantity;
        const originalPrice = item.variantRegularPrice > 0 && item.variantDiscountPrice > 0 ? item.variantRegularPrice : null;
        const hasDiscount = originalPrice && originalPrice > price;

        rows.push({
          type: 'variant',
          id: item.variantId || `variant-${rows.length}`,
          name: item.variantName || 'Variant',
          displayName: item.variantName || 'Variant',
          image: item.image || group.image,
          price: price,
          originalPrice: originalPrice,
          hasDiscount: hasDiscount,
          quantity: quantity,
          total: total,
          unit: group.unit || 'pcs',
          color: hasColor ? colorData[0].color : null,
          hasColor: hasColor,
          isBase: false,
          isVariant: true,
          isSubVariant: false,
          indent: 1,
          parentName: group.productName,
          badge: 'Variant',
          variantId: item.variantId,
          subVariantId: null,
          grandParentName: null,
          variantName: item.variantName,
          subVariantName: null,
          showPrice: true
        });
      });

      // Sub-variant rows
      subVariantItems.forEach(item => {
        const colorData = getColorDisplay(item);
        const hasColor = colorData.length > 0;
        const price = item.variantDiscountPrice > 0 ? item.variantDiscountPrice :
                     item.variantRegularPrice > 0 ? item.variantRegularPrice :
                     item.discountPrice || item.regularPrice || 0;
        const quantity = item.quantity || 0;
        const total = price * quantity;
        const originalPrice = item.variantRegularPrice > 0 && item.variantDiscountPrice > 0 ? item.variantRegularPrice : null;
        const hasDiscount = originalPrice && originalPrice > price;

        let parentVariantName = item.variantName || 'Variant';
        const parentVariant = variantItems.find(v => v.variantId === item.variantId);
        if (parentVariant) {
          parentVariantName = parentVariant.variantName || 'Variant';
        }

        rows.push({
          type: 'subVariant',
          id: item.subVariantId || `sub-${rows.length}`,
          name: item.subVariantName || 'Sub-Variant',
          displayName: item.subVariantName || 'Sub-Variant',
          image: item.image || group.image,
          price: price,
          originalPrice: originalPrice,
          hasDiscount: hasDiscount,
          quantity: quantity,
          total: total,
          unit: group.unit || 'pcs',
          color: hasColor ? colorData[0].color : null,
          hasColor: hasColor,
          isBase: false,
          isVariant: false,
          isSubVariant: true,
          indent: 2,
          parentName: parentVariantName,
          grandParentName: group.productName,
          badge: 'Sub',
          variantId: item.variantId,
          subVariantId: item.subVariantId,
          variantName: parentVariantName,
          subVariantName: item.subVariantName,
          showPrice: true
        });
      });

      // Process nested variantDetails
      if (hasNestedVariants && rows.filter(r => r.isVariant || r.isSubVariant).length === 0) {
        group.variantDetails.forEach(variant => {
          const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;

          if (hasSubVariants) {
            rows.push({
              type: 'variant',
              id: variant.variantId || `variant-${rows.length}`,
              name: variant.variantName || 'Variant',
              displayName: variant.variantName || 'Variant',
              image: variant.image || group.image,
              price: 0,
              originalPrice: null,
              hasDiscount: false,
              quantity: 0,
              total: 0,
              unit: group.unit || 'pcs',
              color: variant.selectedColor || null,
              hasColor: !!variant.selectedColor,
              isBase: false,
              isVariant: true,
              isSubVariant: false,
              indent: 1,
              parentName: group.productName,
              badge: 'Variant',
              variantId: variant.variantId,
              subVariantId: null,
              grandParentName: null,
              variantName: variant.variantName,
              subVariantName: null,
              isHeader: true,
              showPrice: false
            });

            variant.subVariants.forEach(sub => {
              const subPrice = sub.subVariantDiscountPrice > 0 ? sub.subVariantDiscountPrice :
                              sub.subVariantRegularPrice > 0 ? sub.subVariantRegularPrice :
                              variant.variantRegularPrice || 0;
              const subQuantity = sub.quantity || 0;
              const subTotal = subPrice * subQuantity;
              const subOriginalPrice = sub.subVariantRegularPrice > 0 && sub.subVariantDiscountPrice > 0 ? sub.subVariantRegularPrice : null;
              const subHasDiscount = subOriginalPrice && subOriginalPrice > subPrice;

              rows.push({
                type: 'subVariant',
                id: sub.subVariantId || `sub-${rows.length}`,
                name: sub.subVariantName || 'Sub-Variant',
                displayName: sub.subVariantName || 'Sub-Variant',
                image: sub.image || variant.image || group.image,
                price: subPrice,
                originalPrice: subOriginalPrice,
                hasDiscount: subHasDiscount,
                quantity: subQuantity,
                total: subTotal,
                unit: group.unit || 'pcs',
                color: sub.selectedColor || variant.selectedColor || null,
                hasColor: !!(sub.selectedColor || variant.selectedColor),
                isBase: false,
                isVariant: false,
                isSubVariant: true,
                indent: 2,
                parentName: variant.variantName || 'Variant',
                grandParentName: group.productName,
                badge: 'Sub',
                variantId: variant.variantId,
                subVariantId: sub.subVariantId,
                variantName: variant.variantName,
                subVariantName: sub.subVariantName,
                showPrice: true
              });
            });
          } else {
            const price = variant.variantDiscountPrice > 0 ? variant.variantDiscountPrice :
                         variant.variantRegularPrice > 0 ? variant.variantRegularPrice : 0;
            const quantity = variant.quantity || 1;
            const total = price * quantity;
            const originalPrice = variant.variantRegularPrice > 0 && variant.variantDiscountPrice > 0 ? variant.variantRegularPrice : null;
            const hasDiscount = originalPrice && originalPrice > price;

            rows.push({
              type: 'variant',
              id: variant.variantId || `variant-${rows.length}`,
              name: variant.variantName || 'Variant',
              displayName: variant.variantName || 'Variant',
              image: variant.image || group.image,
              price: price,
              originalPrice: originalPrice,
              hasDiscount: hasDiscount,
              quantity: quantity,
              total: total,
              unit: group.unit || 'pcs',
              color: variant.selectedColor || null,
              hasColor: !!variant.selectedColor,
              isBase: false,
              isVariant: true,
              isSubVariant: false,
              indent: 1,
              parentName: group.productName,
              badge: 'Variant',
              variantId: variant.variantId,
              subVariantId: null,
              grandParentName: null,
              variantName: variant.variantName,
              subVariantName: null,
              showPrice: true
            });
          }
        });
      }

      // Fallback
      if (rows.length === 0 && group.items.length > 0) {
        const firstItem = group.items[0];
        const colorData = getColorDisplay(firstItem);
        const hasColor = colorData.length > 0;
        const price = firstItem.discountPrice || firstItem.regularPrice || 0;
        const quantity = firstItem.quantity || 0;
        const total = price * quantity;

        rows.push({
          type: 'base',
          id: 'base',
          name: group.productName,
          displayName: group.productName,
          image: group.image,
          price: price,
          quantity: quantity,
          total: total,
          unit: group.unit || 'pcs',
          color: hasColor ? colorData[0].color : null,
          hasColor: hasColor,
          isBase: true,
          isVariant: false,
          isSubVariant: false,
          indent: 0,
          badge: 'Product',
          parentName: null,
          grandParentName: null,
          variantId: null,
          subVariantId: null,
          originalPrice: null,
          hasDiscount: false,
          variantName: null,
          subVariantName: null,
          showPrice: true
        });
      }

      result.push({
        productId: group.productId,
        productName: group.productName,
        image: group.image,
        hasVariants: group.hasVariants,
        hasSubVariants: group.hasSubVariants,
        rows: rows,
        totalQuantity: rows.reduce((sum, row) => sum + row.quantity, 0),
        subtotal: rows.reduce((sum, row) => sum + row.total, 0)
      });
    });

    return result;
  };

  // ============================================================
  // GET STATUS LABEL
  // ============================================================
  const getStatusLabel = (status) => {
    const labels = {
      'placed': 'Order Placed',
      'follow_up': 'Follow Up',
      'accepted': 'Accepted',
      'approved': 'Approved',
      'hold': 'On Hold',
      'ready_to_ship': 'Ready to Ship',
      'courier_assigned': 'Courier Assigned',
      'rejected': 'Rejected',
      'cancelled': 'Cancelled',
      'reminder': 'Reminder',
      'processing': 'Processing',
      'shipped': 'Shipped',
      'out_for_delivery': 'Out for Delivery',
      'delivered': 'Delivered',
      'refunded': 'Refunded',
      'failed': 'Failed',
      'returned': 'Returned',
      'partial_delivery': 'Partial Delivery'
    };
    return labels[status] || status;
  };

  // ============================================================
  // GET STATUS COLOR — ToyMart palette
  // ============================================================
  const getStatusColor = (status) => {
    const colors = {
      'placed': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'follow_up': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'accepted': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'approved': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'hold': 'text-amber-700 bg-amber-50 border-amber-200',
      'ready_to_ship': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'courier_assigned': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'rejected': 'text-red-700 bg-red-50 border-red-200',
      'cancelled': 'text-red-700 bg-red-50 border-red-200',
      'reminder': 'text-amber-700 bg-amber-50 border-amber-200',
      'processing': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'shipped': `text-[${BRAND}] bg-[${SKY_FORM}] border-[${BRAND}]/25`,
      'out_for_delivery': 'text-orange-700 bg-orange-50 border-orange-200',
      'delivered': `text-[${SUCCESS}] bg-[${MINT_GLOW}] border-[${SUCCESS}]/25`,
      'refunded': 'text-amber-700 bg-amber-50 border-amber-200',
      'failed': 'text-red-700 bg-red-50 border-red-200',
      'returned': 'text-purple-700 bg-purple-50 border-purple-200',
      'partial_delivery': 'text-amber-700 bg-amber-50 border-amber-200'
    };
    return colors[status] || `text-[${TEXT_MUTED}] bg-[${BRAND_SOFT_BG}] border-[${BORDER}]`;
  };

  // ============================================================
  // GET ICON COMPONENT
  // ============================================================
  const getIconComponent = (iconName, className = "w-3 h-3 sm:w-4 sm:h-4") => {
    const icons = {
      'FaPhone': <FaPhone className={className} />,
      'FaEnvelope': <FaEnvelope className={className} />,
      'FaWhatsapp': <FaWhatsapp className={className} />,
      'FaMapMarkerAlt': <FaMapMarkerAlt className={className} />,
      'FaHeadset': <FaHeadset className={className} />
    };
    return icons[iconName] || <FaPhone className={className} />;
  };

  // ============================================================
  // GET ICON COLOR
  // ============================================================
  const getIconColor = (iconName) => {
    const colors = {
      'FaPhone': `text-[${BRAND}]`,
      'FaEnvelope': `text-[${BRAND}]`,
      'FaWhatsapp': `text-[${SUCCESS}]`,
      'FaMapMarkerAlt': `text-[${BRAND}]`,
      'FaHeadset': `text-[${BRAND}]`
    };
    return colors[iconName] || `text-[${BRAND}]`;
  };

  // ============================================================
  // ANIMATIONS
  // ============================================================
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 }
    }
  };

  const scaleFade = {
    hidden: { opacity: 0, scale: 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  // ============================================================
  // LOADING STATE
  // ============================================================
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-20 flex items-center justify-center" style={{ background: SKY_GLOW }}>
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-[3px] border-t-transparent" style={{ borderColor: BRAND, borderTopColor: 'transparent' }} />
            <p className="mt-4 text-xs tracking-wide" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
              Loading your order...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ============================================================
  // ERROR STATE
  // ============================================================
  if (error || !order) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-20" style={{ background: SKY_GLOW }}>
          <div className="container mx-auto px-4 max-w-3xl text-center py-16">
            <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border" style={{ borderColor: BORDER }}>
              <div className="w-20 h-20 mx-auto mb-4 bg-red-50 rounded-full flex items-center justify-center border border-red-200">
                <FaExclamationTriangle className="w-10 h-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}>
                Order Not Found
              </h2>
              <p className="text-sm mb-6" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                {error || 'Unable to load order details'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white rounded-full transition-all font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm uppercase tracking-[0.12em]"
                  style={{
                    background: BRAND,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <FaHome className="w-4 h-4" />
                  Return Home
                </Link>
                <Link
                  href="/track"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 rounded-full transition-colors font-semibold text-sm"
                  style={{ borderColor: `${BRAND}4D`, color: BRAND, fontFamily: FONT_BODY }}
                >
                  <FaSearch className="w-4 h-4" />
                  Track Order
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  const isCancelled = order.orderStatus === 'cancelled';
  const isRejected = order.orderStatus === 'rejected';
  const isPartialDelivery = order.orderStatus === 'partial_delivery';
  const isReturnedOrder = order.orderStatus === 'returned';

  // Returned items for the new table
  const returnedItems = (order.deliveryItems || []).filter(
    (di) => (di.returnedQuantity || 0) > 0
  );

  const returnedValue = returnedItems.reduce(
    (sum, di) => sum + ((di.returnedQuantity || 0) * (di.unitPrice || 0)),
    0
  );

  const netPaidAmount = (order.paidAmount && order.paidAmount > 0)
    ? order.paidAmount
    : Math.max(0, (order.total || 0) - returnedValue);

  const showReturnedSection = returnedItems.length > 0 && (isPartialDelivery || isReturnedOrder);

  const getStatusTimeline = () => {
    if (!order.statusHistory || order.statusHistory.length === 0) {
      return [
        {
          status: order.orderStatus,
          label: getStatusLabel(order.orderStatus),
          timestamp: order.createdAt,
          isCurrent: true,
          isCompleted: true,
          color: getStatusColor(order.orderStatus)
        }
      ];
    }

    const uniqueStatuses = [];
    const seen = new Set();

    order.statusHistory.forEach(entry => {
      if (!seen.has(entry.status)) {
        seen.add(entry.status);
        uniqueStatuses.push({
          status: entry.status,
          label: getStatusLabel(entry.status),
          timestamp: entry.timestamp,
          color: getStatusColor(entry.status)
        });
      }
    });

    const hasCurrentStatus = uniqueStatuses.some(s => s.status === order.orderStatus);
    if (!hasCurrentStatus) {
      uniqueStatuses.push({
        status: order.orderStatus,
        label: getStatusLabel(order.orderStatus),
        timestamp: order.updatedAt || order.createdAt,
        color: getStatusColor(order.orderStatus)
      });
    }

    if (uniqueStatuses.length > 0) {
      uniqueStatuses[uniqueStatuses.length - 1].isCurrent = true;
      uniqueStatuses[uniqueStatuses.length - 1].isCompleted = true;
    }

    uniqueStatuses.forEach((s, index) => {
      s.isCompleted = true;
      if (index === uniqueStatuses.length - 1) {
        s.isCurrent = true;
      }
    });

    return uniqueStatuses;
  };

  const statusTimeline = getStatusTimeline();
  const contactItems = getContactItems();
  const groupedItems = groupItemsForDisplay(order.items || []);

  // Toggle section
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen pt-16 pb-8 overflow-hidden" style={{ background: SKY_GLOW }}>
        {/* Soft background shapes */}
        <div
          className="pointer-events-none absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-30"
          style={{ background: PEACH_GLOW, top: '-200px', left: '-160px' }}
        />
        <div
          className="pointer-events-none absolute w-[450px] h-[450px] rounded-full blur-[120px] opacity-25"
          style={{ background: SUNNY_GLOW, top: '120px', right: '-140px' }}
        />
        <div
          className="pointer-events-none absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-20"
          style={{ background: MINT_GLOW, bottom: '80px', left: '30%' }}
        />

        <div className="relative z-10 container mx-auto px-3 sm:px-4 max-w-4xl -mt-14">

          {/* ============================================================
              SUCCESS HEADER
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-center mb-6 sm:mb-8"
          >
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-2 sm:mb-3">
              <DotLottieReact
                src="/animations/check mark.lottie"
                loop={false}
                autoplay
                className="w-full h-full"
              />
            </div>


            <h1
              className="text-2xl sm:text-3xl font-bold leading-tight"
              style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
            >
              Thank You for Your Order!{' '}
              <span
                className="inline-block rounded-md px-2 py-0.5 -rotate-1 shadow-sm"
                style={{ backgroundColor: SUNNY_GLOW, color: '#5B4E00' }}
              >
                ✨
              </span>
            </h1>

            <p
              className="text-xs sm:text-sm mt-2 max-w-md mx-auto"
              style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
            >
              Your order has been placed successfully. We&apos;ll notify you when it ships.
            </p>
          </motion.div>

          {/* ============================================================
              REWARD POINTS BANNER
          ============================================================ */}
          {isLoggedIn && Number(order.rewardPointsEarned) > 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="relative mb-4 overflow-hidden rounded-2xl border px-4 py-4 shadow-md sm:mb-6 sm:px-5 sm:py-5"
              style={{
                background:
                  'linear-gradient(135deg, #FFF8E5 0%, #FFEFC2 45%, #FFE6A7 100%)',
                borderColor: '#F4C64E80',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 text-4xl opacity-30 sm:text-5xl"
                style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
              >
                ✨
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-2 text-3xl opacity-20 sm:text-4xl"
                style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
              >
                🎁
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-10 bottom-2 text-lg opacity-25 sm:text-xl"
                style={{ animation: 'floatSlow 6s ease-in-out infinite' }}
              >
                ⭐
              </span>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full blur-2xl"
                style={{ backgroundColor: '#FFD97A', opacity: 0.45 }}
              />

              <div className="relative flex items-start gap-3 sm:gap-4">
                <div
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full shadow-md sm:h-14 sm:w-14"
                  style={{
                    background: 'linear-gradient(135deg, #F4C64E 0%, #E0A82E 100%)',
                    border: '3px solid #FFFFFF',
                  }}
                >
                  <span className="text-xl sm:text-2xl" aria-hidden="true">🏆</span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className="text-sm font-extrabold leading-tight sm:text-base"
                      style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                    >
                      Congratulations! You&apos;ve earned
                    </p>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold shadow-sm sm:text-sm"
                      style={{
                        background: '#FFFFFF',
                        color: '#B8860B',
                        border: '1px solid #F4C64E80',
                        fontFamily: FONT_HEADING,
                      }}
                    >
                      🪙 {Number(order.rewardPointsEarned).toLocaleString()}
                      <span className="hidden sm:inline">&nbsp;pts</span>
                    </span>
                  </div>

                  <p
                    className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                    style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
                  >
                    Points will be added to your account after successful delivery and can
                    be redeemed on future purchases.
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1"
                style={{
                  background: 'linear-gradient(90deg, transparent, #F4C64E, transparent)',
                  opacity: 0.6,
                }}
              />
            </motion.div>
          )}

          {/* ============================================================
              ORDER REFERENCE
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-[0_20px_60px_-24px_rgba(47,104,110,0.16)] border"
            style={{ borderColor: BORDER }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
              style={{
                background: `linear-gradient(90deg, ${BRAND} 0%, ${SUNNY_GLOW} 58%, ${SUCCESS} 100%)`,
              }}
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-1">
              <div className="text-center sm:text-left">
                <p className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_SOFT }}>
                  Order Reference
                </p>
                <p
                  className="text-base sm:text-lg font-bold"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                >
                  #{order.orderNumber || order._id.slice(-8).toUpperCase()}
                </p>
                <p
                  className="text-[9px] sm:text-xs"
                  style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
                >
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-BD', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>

              <div className="flex gap-2 flex-wrap justify-center">
                <button
                  onClick={downloadPDF}
                  disabled={pdfLoading}
                  className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all border-2 text-xs sm:text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
                  style={{
                    background: MINT_GLOW,
                    borderColor: `${SUCCESS}4D`,
                    color: SUCCESS,
                    fontFamily: FONT_BODY,
                  }}
                >
                  {pdfLoading ? (
                    <>
                      <span className="w-3 h-3 sm:w-4 sm:h-4 border-2 rounded-full animate-spin" style={{ borderColor: BRAND, borderTopColor: 'transparent' }}></span>
                      <span className="hidden sm:inline">Generating...</span>
                    </>
                  ) : (
                    <>
                      <FaDownload className="w-3 h-3 sm:w-4 h-4" style={{ color: SUCCESS }} />
                      <span className="hidden sm:inline">Download Invoice</span>
                      <span className="sm:hidden">Invoice</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* ============================================================
              TRACKING SECTION
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-sm border"
            style={{ borderColor: BORDER }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: BRAND }}
              >
                <FaTruck className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h2
                  className="text-xs sm:text-sm font-bold"
                  style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                >
                  Track Your Order
                </h2>
                <p
                  className="text-[9px] sm:text-xs truncate"
                  style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
                >
                  Track your order status using your phone number
                </p>
              </div>
              <Link
                href="/track"
                className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-white rounded-full transition-all text-[10px] sm:text-sm whitespace-nowrap font-semibold uppercase tracking-[0.08em] hover:-translate-y-0.5 shadow-md"
                style={{
                  background: BRAND,
                  fontFamily: FONT_BODY,
                }}
              >
                <FaSearch className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">Track Order</span>
                <span className="xs:hidden">Track</span>
              </Link>
            </div>
          </motion.div>

          {/* ============================================================
              ORDER DETAILS
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="bg-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-sm border"
            style={{ borderColor: BORDER }}
            ref={invoiceRef}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2
                className="text-base sm:text-lg font-bold flex items-center gap-2"
                style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
              >
                <FaFileInvoice className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: BRAND }} />
                Order Details
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-[9px] sm:text-xs font-semibold uppercase tracking-[0.08em] border ${getStatusColor(order.orderStatus)}`}
                style={{ fontFamily: FONT_BODY }}
              >
                {isRejected ? 'REJECTED' : isCancelled ? 'CANCELLED' : order.orderStatus.toUpperCase()}
              </span>
            </div>

            {/* Partial Delivery Notice */}
            {isPartialDelivery && (
              <div
                className="mb-4 p-3 rounded-xl border"
                style={{
                  background: 'rgba(245,158,11,0.06)',
                  borderColor: 'rgba(245,158,11,0.35)',
                }}
              >
                <div className="flex items-center gap-2 text-sm" style={{ color: '#b45309', fontFamily: FONT_BODY }}>
                  <FaTruck className="w-4 h-4" />
                  <span className="font-semibold">Partial Delivery</span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#92400e', fontFamily: FONT_BODY }}>
                  Some items from this order were delivered and some were returned. See the Returned Items table below for details.
                </p>
              </div>
            )}

            {/* Returned Notice */}
            {isReturnedOrder && (
              <div
                className="mb-4 p-3 rounded-xl border"
                style={{
                  background: 'rgba(147,51,234,0.06)',
                  borderColor: 'rgba(147,51,234,0.3)',
                }}
              >
                <div className="flex items-center gap-2 text-sm" style={{ color: '#7e22ce', fontFamily: FONT_BODY }}>
                  <FaUndo className="w-4 h-4" />
                  <span className="font-semibold">Order Returned</span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#6b21a8', fontFamily: FONT_BODY }}>
                  All items from this order were returned.
                </p>
              </div>
            )}

            {/* Status Timeline */}
            {!isCancelled && !isRejected && statusTimeline.length > 0 && (
              <div className="mb-6">
                <div className="relative">
                  <div className="flex items-start justify-between overflow-x-auto pb-3 gap-1 sm:gap-2">
                    {statusTimeline.map((step, index) => {
                      const isLast = index === statusTimeline.length - 1;
                      const isCompleted = step.isCompleted;
                      const isCurrent = step.isCurrent;
                      const formattedTime = step.timestamp ? new Date(step.timestamp).toLocaleString('en-BD', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : '';

                      return (
                        <div key={step.status} className="flex flex-col items-center flex-1 min-w-[70px] sm:min-w-[80px] relative">
                          {!isLast && (
                            <div
                              className="absolute top-3 sm:top-4 left-[55%] sm:left-[60%] w-[70%] sm:w-[80%] h-0.5"
                              style={{
                                background: isCompleted
                                  ? `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`
                                  : BORDER,
                              }}
                            />
                          )}

                          <div
                            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[8px] sm:text-xs font-bold z-10 ${isCurrent ? 'ring-2 sm:ring-4' : ''}`}
                            style={{
                              background: isCompleted ? BRAND : SKY_FORM,
                              color: isCompleted ? '#fff' : TEXT_MUTED,
                              boxShadow: isCompleted ? `0 4px 12px -2px rgba(47,104,110,0.28)` : 'none',
                              ringColor: `${BRAND}33`,
                            }}
                          >
                            {isCompleted ? <FaCheck className="w-3 h-3 sm:w-4 sm:h-4" /> : index + 1}
                          </div>

                          <span
                            className="text-[7px] sm:text-[9px] mt-1 sm:mt-1.5 text-center font-semibold leading-tight"
                            style={{
                              fontFamily: FONT_BODY,
                              color: isCompleted ? TEXT_PRIMARY : `${TEXT_MUTED}66`,
                            }}
                          >
                            {step.label}
                          </span>

                          {step.timestamp && (
                            <span
                              className="text-[6px] sm:text-[7px] mt-0.5 text-center max-w-[65px] sm:max-w-[90px] leading-tight"
                              style={{ fontFamily: FONT_BODY, color: TEXT_MUTED, opacity: 0.7 }}
                            >
                              {formattedTime}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Customer & Delivery Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4">
              <div
                className="p-3 sm:p-4 rounded-xl border"
                style={{ background: SKY_FORM, borderColor: `${BRAND}1A` }}
              >
                <p className="text-[10px] sm:text-xs uppercase tracking-wider font-bold mb-2 sm:mb-3" style={{ fontFamily: FONT_BODY, color: BRAND }}>
                  Customer Information
                </p>
                <div className="space-y-1.5 sm:space-y-2">
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Full Name</p>
                    <p className="text-xs sm:text-sm font-semibold break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.fullName}</p>
                  </div>
                  {order.customerInfo.email && (
                    <div>
                      <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Email</p>
                      <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.email}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Phone</p>
                    <p className="text-xs sm:text-sm" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Full Address</p>
                    <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.address}</p>
                  </div>
                </div>
              </div>

              <div
                className="p-3 sm:p-4 rounded-xl border"
                style={{ background: SKY_FORM, borderColor: `${BRAND}1A` }}
              >
                <p className="text-[10px] sm:text-xs uppercase tracking-wider font-bold mb-2 sm:mb-3" style={{ fontFamily: FONT_BODY, color: BRAND }}>
                  Delivery Address
                </p>
                <div className="space-y-1.5 sm:space-y-2">
                  {order.customerInfo.area && (
                    <div>
                      <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Area/Union</p>
                      <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.area}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Upazila/Thana</p>
                    <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.zone}</p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>District/City</p>
                    <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.city}</p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Division</p>
                    <p className="text-xs sm:text-sm break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.division}</p>
                  </div>
                  {order.customerInfo.zipCode && (
                    <div>
                      <p className="text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Zip Code</p>
                      <p className="text-xs sm:text-sm" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.zipCode}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4 p-2 sm:p-3 rounded-lg border"
              style={{ background: SKY_FORM, borderColor: `${BRAND}1A` }}
            >
              <div>
                <p className="text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_SOFT }}>Order ID</p>
                <p className="text-[10px] sm:text-sm font-mono font-semibold break-words" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>
                  {order.orderNumber || order._id.slice(-8).toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_SOFT }}>Date</p>
                <p className="text-[10px] sm:text-sm font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>
                  {new Date(order.createdAt).toLocaleDateString('en-BD')}
                </p>
              </div>
              <div>
                <p className="text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_SOFT }}>Payment</p>
                <p className="text-[10px] sm:text-sm font-semibold capitalize" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.paymentMethod}</p>
              </div>
              <div>
                <p className="text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: FONT_BODY, color: TEXT_SOFT }}>Status</p>
                <p className="text-[10px] sm:text-sm font-semibold capitalize" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.orderStatus}</p>
              </div>
            </div>

            {/* ============================================================
                ITEMS TABLE
            ============================================================ */}
            <div className="mt-2">
              <button
                onClick={() => toggleSection('items')}
                className="flex items-center justify-between w-full py-2 text-left border-b"
                style={{ borderColor: BORDER }}
              >
                <span className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}>
                  <FaShoppingBag className="w-4 h-4" style={{ color: BRAND }} />
                  Order Items ({groupedItems.reduce((acc, g) => acc + g.rows.length, 0)} items)
                </span>
                {expandedSections.items ? (
                  <FaChevronUp className="w-4 h-4" style={{ color: BRAND }} />
                ) : (
                  <FaChevronDown className="w-4 h-4" style={{ color: BRAND }} />
                )}
              </button>

              {expandedSections.items && (
                <div className="overflow-x-auto mt-3">
                  <table className="w-full text-[10px] sm:text-sm">
                    <thead>
                      <tr className="border-b" style={{ borderColor: BORDER, background: BRAND_SOFT_BG }}>
                        <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: BRAND }}>#</th>
                        <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: BRAND }}>Product / Variant</th>
                        <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: BRAND }}>Qty</th>
                        <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: BRAND }}>Unit</th>
                        <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: BRAND }}>Price</th>
                        <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: BRAND }}>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedItems.map((productGroup, groupIndex) => {
                        const rows = productGroup.rows || [];
                        const hasVariants = productGroup.hasVariants;

                        if (rows.length === 0) return null;

                        let rowNumber = groupIndex + 1;

                        return rows.map((row, rowIndex) => {
                          const indent = row.indent || 0;
                          const paddingLeft = indent === 0 ? 'pl-1' : indent === 1 ? 'pl-4 sm:pl-5' : 'pl-7 sm:pl-9';

                          const showRowNumber = row.isBase ? rowNumber : '';

                          let badgeDisplay = null;
                          if (row.badge) {
                            badgeDisplay = (
                              <span
                                className={`text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded ml-1 font-semibold ${
                                  row.badge === 'Product' ? 'bg-[#FFFAF2] text-[#6B7280]' :
                                  row.badge === 'Variant' ? 'bg-purple-50 text-purple-700' :
                                  row.badge === 'Sub' ? 'bg-blue-50 text-blue-700' : ''
                                }`}
                                style={{ fontFamily: FONT_BODY }}
                              >
                                {row.badge}
                              </span>
                            );
                          }

                          let discountDisplay = null;
                          if (row.hasDiscount && row.originalPrice && row.originalPrice > row.price && row.showPrice !== false && !row.isHeader) {
                            discountDisplay = (
                              <span
                                className="text-[8px] sm:text-[9px] px-1 py-0.5 rounded font-semibold"
                                style={{ background: MINT_GLOW, color: SUCCESS, fontFamily: FONT_BODY }}
                              >
                                Save {Math.round(((row.originalPrice - row.price) / row.originalPrice) * 100)}%
                              </span>
                            );
                          }

                          const hasColor = row.hasColor && row.color;

                          const showPrice = row.showPrice !== false && !row.isHeader && !(row.isBase && hasVariants);
                          const price = row.price || 0;
                          const originalPrice = row.originalPrice || null;
                          const hasDiscount = row.hasDiscount || (originalPrice && originalPrice > price);
                          const quantity = row.quantity || 0;
                          const total = row.total || (price * quantity);

                          let displayName = row.displayName || row.name || 'Product';
                          let fullDisplay = displayName;

                          const isHeaderRow = row.isHeader === true;
                          const isBaseRow = row.isBase === true;
                          const isVariantRow = row.isVariant === true && !row.isHeader;
                          const isSubVariantRow = row.isSubVariant === true;

                          const rowImage = row.image || null;

                          return (
                            <tr
                              key={`${groupIndex}-${rowIndex}`}
                              className={`border-b transition-colors hover:bg-[#F8FBFB] ${
                                rowIndex === 0 ? 'border-t' : ''
                              } ${isHeaderRow ? 'bg-[#F8FBFB]' : ''}`}
                              style={{ borderColor: BORDER }}
                            >
                              <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                                {showRowNumber}
                              </td>
                              <td className={`py-1.5 sm:py-2 px-1.5 sm:px-2 ${paddingLeft} align-middle`}>
                                <div className="flex items-center gap-1.5 sm:gap-2">
                                  {rowImage ? (
                                    <img
                                      src={rowImage}
                                      alt={displayName}
                                      className={`rounded-lg object-cover border flex-shrink-0 ${
                                        indent === 0 ? 'w-6 h-6 sm:w-8 sm:h-8' :
                                        indent === 1 ? 'w-5 h-5 sm:w-6 sm:h-6' :
                                        'w-4 h-4 sm:w-5 sm:h-5'
                                      }`}
                                      style={{ borderColor: BORDER }}
                                      onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/32?text=No+Image';
                                      }}
                                    />
                                  ) : (
                                    indent > 0 && (
                                      <span className="text-[10px] sm:text-xs flex-shrink-0" style={{ color: `${TEXT_MUTED}80` }}>▸</span>
                                    )
                                  )}
                                  <div className="flex flex-wrap items-center gap-0.5 sm:gap-1">
                                    <span
                                      className={`break-words ${
                                        isHeaderRow ? 'font-bold' :
                                        isBaseRow ? 'font-bold' :
                                        isVariantRow ? 'font-semibold' :
                                        ''
                                      } ${isHeaderRow ? 'text-xs sm:text-sm' : 'text-[9px] sm:text-xs'}`}
                                      style={{
                                        fontFamily: FONT_BODY,
                                        color: isHeaderRow ? BRAND_DARK : indent === 1 ? BRAND : TEXT_PRIMARY,
                                      }}
                                    >
                                      {fullDisplay}
                                    </span>
                                    {badgeDisplay}
                                    {discountDisplay}
                                    {isHeaderRow && row.quantity === 0 && (
                                      <span className="text-[8px] ml-1" style={{ fontFamily: FONT_BODY, color: `${TEXT_MUTED}80` }}>(See sub variants below)</span>
                                    )}
                                    {isBaseRow && hasVariants && (
                                      <span className="text-[8px] ml-1" style={{ fontFamily: FONT_BODY, color: `${TEXT_MUTED}80` }}>(See variants below)</span>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 text-[9px] sm:text-xs font-semibold align-middle" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>
                                {isHeaderRow ? '-' : quantity}
                              </td>
                              <td className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                                {row.unit || 'pcs'}
                              </td>
                              <td className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                                {isHeaderRow || !showPrice ? '-' : (
                                  hasDiscount ? (
                                    <>
                                      <span className="font-semibold" style={{ color: SUCCESS }}>৳{price.toFixed(2)}</span>
                                      <span className="line-through ml-1 text-[7px] sm:text-[8px]" style={{ color: `${TEXT_MUTED}99` }}>৳{originalPrice.toFixed(2)}</span>
                                    </>
                                  ) : (
                                    <>৳{price.toFixed(2)}</>
                                  )
                                )}
                              </td>
                              <td className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold text-[9px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: BRAND }}>
                                {isHeaderRow ? '-' : `৳${total.toFixed(2)}`}
                              </td>
                            </tr>
                          );
                        });
                      })}
                    </tbody>
                    <tfoot>
                      <tr className="border-t" style={{ borderColor: BORDER }}>
                        <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                        <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Subtotal:</td>
                        <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>৳{order.subtotal.toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                        <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Shipping:</td>
                        <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>৳{order.shippingCost.toFixed(2)}</td>
                      </tr>
                      {order.discount > 0 && (
                        <tr>
                          <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                          <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: SUCCESS }}>Discount:</td>
                          <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs" style={{ fontFamily: FONT_BODY, color: SUCCESS }}>-৳{order.discount.toFixed(2)}</td>
                        </tr>
                      )}
                      <tr className="border-t-2" style={{ borderColor: BRAND }}>
                        <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                        <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[9px] sm:text-sm" style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}>Total:</td>
                        <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: BRAND }}>৳{order.total.toFixed(2)}</td>
                      </tr>

                      {showReturnedSection && (
                        <>
                          <tr>
                            <td colSpan="5" className="py-0.5 sm:py-1 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                            <td colSpan="2" className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
                              Returned:
                            </td>
                            <td className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-right text-[8px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
                              -৳{returnedValue.toFixed(2)}
                            </td>
                          </tr>
                          <tr className="border-t-2 border-double" style={{ borderColor: SUCCESS }}>
                            <td colSpan="5" className="py-1.5 sm:py-2 px-1.5 sm:px-2 hidden sm:table-cell"></td>
                            <td colSpan="2" className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[9px] sm:text-sm" style={{ fontFamily: FONT_HEADING, color: SUCCESS }}>
                              Net Paid:
                            </td>
                            <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: SUCCESS }}>
                              ৳{netPaidAmount.toFixed(2)}
                            </td>
                          </tr>
                        </>
                      )}
                    </tfoot>
                  </table>
                </div>
              )}
            </div>

            {/* ============================================================
                RETURNED ITEMS TABLE
            ============================================================ */}
            {showReturnedSection && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2 border-b pb-2" style={{ borderColor: BORDER }}>
                  <span className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: FONT_HEADING, color: '#7e22ce' }}>
                    <FaUndo className="w-4 h-4" />
                    Returned Items ({returnedItems.length})
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
                    Value: ৳{returnedValue.toFixed(2)}
                  </span>
                </div>

                <div
                  className="rounded-xl border overflow-hidden"
                  style={{
                    borderColor: 'rgba(147,51,234,0.25)',
                    background: 'rgba(147,51,234,0.04)',
                  }}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-[10px] sm:text-sm">
                      <thead>
                        <tr
                          className="border-b"
                          style={{
                            background: 'rgba(147,51,234,0.08)',
                            borderColor: 'rgba(147,51,234,0.2)',
                          }}
                        >
                          <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>#</th>
                          <th className="text-left py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Product / Variant</th>
                          <th className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Returned</th>
                          <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold hidden sm:table-cell" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Price</th>
                          <th className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {returnedItems.map((di, idx) => {
                          const label = [di.productName, di.variantName, di.subVariantName]
                            .filter(Boolean)
                            .join(' / ');
                          const qty = di.returnedQuantity || 0;
                          const unitPrice = di.unitPrice || 0;
                          const lineTotal = qty * unitPrice;

                          return (
                            <tr
                              key={di._id || idx}
                              className="border-b last:border-0"
                              style={{ borderColor: 'rgba(147,51,234,0.12)' }}
                            >
                              <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs align-middle" style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>
                                {idx + 1}
                              </td>
                              <td className="py-1.5 sm:py-2 px-1.5 sm:px-2 align-middle">
                                <div className="flex items-center gap-1.5 sm:gap-2">
                                  {di.image ? (
                                    <img
                                      src={di.image}
                                      alt={di.productName}
                                      className="w-6 h-6 sm:w-8 sm:h-8 rounded object-cover flex-shrink-0"
                                      style={{ borderColor: 'rgba(147,51,234,0.2)' }}
                                      onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/32?text=P';
                                      }}
                                    />
                                  ) : (
                                    <span
                                      className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 flex items-center justify-center text-xs"
                                      style={{ color: '#7e22ce' }}
                                    >
                                      ↺
                                    </span>
                                  )}
                                  <div className="flex flex-wrap items-center gap-1 min-w-0">
                                    <span
                                      className="text-[9px] sm:text-xs font-semibold break-words"
                                      style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}
                                    >
                                      {label}
                                    </span>
                                    <span
                                      className="text-[7px] sm:text-[8px] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider"
                                      style={{
                                        background: 'rgba(147,51,234,0.12)',
                                        color: '#7e22ce',
                                        fontFamily: FONT_BODY,
                                      }}
                                    >
                                      Returned
                                    </span>
                                    {di.selectedColor && (
                                      <span
                                        className="inline-block w-3 h-3 rounded-full border"
                                        style={{
                                          backgroundColor: di.selectedColor,
                                          borderColor: BORDER,
                                        }}
                                        title={di.selectedColor}
                                      />
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td
                                className="text-center py-1.5 sm:py-2 px-1.5 sm:px-2 font-bold text-[10px] sm:text-sm align-middle"
                                style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}
                              >
                                {qty}
                              </td>
                              <td
                                className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 text-[8px] sm:text-xs hidden sm:table-cell align-middle"
                                style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
                              >
                                ৳{unitPrice.toFixed(2)}
                              </td>
                              <td
                                className="text-right py-1.5 sm:py-2 px-1.5 sm:px-2 font-semibold text-[9px] sm:text-xs align-middle"
                                style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}
                              >
                                ৳{lineTotal.toFixed(2)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr
                          className="border-t-2"
                          style={{
                            background: 'rgba(147,51,234,0.06)',
                            borderColor: 'rgba(147,51,234,0.3)',
                          }}
                        >
                          <td colSpan="3" className="py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
                            Returned Value:
                          </td>
                          <td colSpan="2" className="py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-sm" style={{ fontFamily: FONT_BODY, color: '#7e22ce' }}>
                            ৳{returnedValue.toFixed(2)}
                          </td>
                        </tr>
                        <tr
                          className="border-t"
                          style={{
                            background: MINT_GLOW,
                            borderColor: `${SUCCESS}4D`,
                          }}
                        >
                          <td colSpan="3" className="py-2 px-1.5 sm:px-2 text-right text-[9px] sm:text-xs font-semibold" style={{ fontFamily: FONT_BODY, color: SUCCESS }}>
                            Net Paid:
                          </td>
                          <td colSpan="2" className="py-2 px-1.5 sm:px-2 text-right font-bold text-[10px] sm:text-lg" style={{ fontFamily: FONT_HEADING, color: SUCCESS }}>
                            ৳{netPaidAmount.toFixed(2)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Info */}
            <div className="mt-3 pt-3 border-t flex flex-col sm:flex-row justify-between text-[10px] sm:text-sm gap-1 sm:gap-0" style={{ borderColor: BORDER }}>
              <div>
                <span style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Payment Method: </span>
                <span className="font-semibold capitalize" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.paymentMethod}</span>
              </div>
              <div>
                <span style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}>Payment Status: </span>
                <span
                  className="font-bold"
                  style={{
                    fontFamily: FONT_BODY,
                    color: order.paymentStatus === 'paid' ? SUCCESS : BRAND,
                  }}
                >
                  {order.paymentStatus.toUpperCase()}
                </span>
              </div>
            </div>

            {order.customerInfo.note && (
              <div
                className="mt-3 p-2 sm:p-3 rounded-xl border"
                style={{ background: PEACH_GLOW, borderColor: `${BRAND}1A` }}
              >
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: FONT_BODY, color: BRAND }}>Order Note</p>
                <p className="text-xs sm:text-sm break-words mt-1" style={{ fontFamily: FONT_BODY, color: TEXT_PRIMARY }}>{order.customerInfo.note}</p>
              </div>
            )}
          </motion.div>

          {/* ============================================================
              ACTION BUTTONS
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
          >
            {isLoggedIn && (
              <Link
                href="/customer/dashboard"
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all font-semibold uppercase tracking-[0.12em] shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm border-2"
                style={{
                  background: '#FFFFFF',
                  color: BRAND,
                  borderColor: `${BRAND}4D`,
                  fontFamily: FONT_BODY,
                }}
              >
                <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
                Go to Dashboard
              </Link>
            )}
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-white rounded-full transition-all font-semibold uppercase tracking-[0.12em] shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm"
              style={{
                background: BRAND,
                fontFamily: FONT_BODY,
              }}
            >
              <FaShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              Continue Shopping
            </Link>
          </motion.div>

          {/* ============================================================
              SUPPORT INFO
          ============================================================ */}
          {contactItems.length > 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <FaLeaf className="w-3 h-3" style={{ color: SUCCESS }} />
                <p
                  className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                  style={{ fontFamily: FONT_BODY, color: TEXT_MUTED }}
                >
                  Need help? Contact support
                </p>
                <FaLeaf className="w-3 h-3" style={{ color: SUCCESS }} />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-2">
                {contactItems.map((contact, index) => (
                  <button
                    key={index}
                    onClick={() => handleContactClick(contact)}
                    className={`flex items-center gap-1 hover:opacity-80 text-xs sm:text-sm transition-colors font-semibold ${getIconColor(contact.icon)}`}
                    style={{ fontFamily: FONT_BODY }}
                  >
                    {getIconComponent(contact.icon, "w-3 h-3 sm:w-4 sm:h-4")}
                    <span className="hidden xs:inline">{contact.label}</span>
                    <span className="xs:hidden">
                      {contact.label === 'Phone' ? 'Call' :
                       contact.label === 'Email' ? 'Email' :
                       contact.label === 'WhatsApp' ? 'WhatsApp' : contact.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ============================================================
              BRAND FOOTER
          ============================================================ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 text-center"
          >
            <div
              className="flex items-center justify-center gap-2 text-[8px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold"
              style={{ fontFamily: FONT_BODY, color: BRAND }}
            >
              <FaHeart className="text-[10px] sm:text-xs" style={{ color: BRAND }} />
              <span>Play • Learn • Imagine</span>
              <FaHeart className="text-[10px] sm:text-xs" style={{ color: BRAND }} />
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </>
  );
}