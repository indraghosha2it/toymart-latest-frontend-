

// 'use client';

// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import { useState, useEffect } from 'react';
// import {
//   FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaPhone, FaEnvelope,
//   FaMapMarkerAlt, FaClock, FaYoutube, FaLinkedinIn, FaPinterestP, FaTiktok,
//   FaHeart, FaTag, FaChevronDown, FaChevronUp
// } from 'react-icons/fa';

// // ============================================================
// // Fonts
// // ============================================================
// const FONT_FAMILY = "'Inter', 'Raleway', sans-serif";
// const FONT_FAMILY_BOLD = "'Inter', 'Raleway', sans-serif";
// const FONT_FAMILY_PLAYFAIR = "'Playfair Display', 'Georgia', serif";

// const SOCIAL_ICONS = {
//   facebook: FaFacebookF,
//   instagram: FaInstagram,
//   twitter: FaTwitter,
//   whatsapp: FaWhatsapp,
//   youtube: FaYoutube,
//   linkedin: FaLinkedinIn,
//   pinterest: FaPinterestP,
//   tiktok: FaTiktok,
// };

// const BG_COLOR = '#FDF4E3';
// const WHITE = '#FFFFFF';
// const ACCENT = '#F4C64E';

// // How many company links to show before collapsing behind "+N more"
// const COMPANY_LINKS_COLLAPSED = 6;

// // Light overlay over the background image so black text is readable
// // while the image is still clearly visible.
// const BG_OVERLAY = 'rgba(253, 244, 227, 0.55)'; // cream/white wash @ 55%

// export default function Footer() {
//   const currentYear = new Date().getFullYear();
//   const [footerData, setFooterData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [showAllCompanyLinks, setShowAllCompanyLinks] = useState(false);

//   useEffect(() => {
//     const fetchFooterData = async () => {
//       try {
//         setIsLoading(true);
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/footer`
//         );
//         if (!res.ok) throw new Error('Failed to fetch footer data');
//         const data = await res.json();
//         if (data.success && data.data) setFooterData(data.data);
//         else throw new Error('Invalid footer data');
//       } catch (err) {
//         console.error('Error fetching footer data:', err);
//         setFooterData(getDefaultFooterData());
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchFooterData();
//   }, []);

//   const getDefaultFooterData = () => ({
//     backgroundImage: '',
//     company: {
//       name: 'ToyMart',
//       tagline: 'Fun, Safe & Educational Toys for Every Child',
//       description:
//         "Discover a world of joy with our carefully curated collection of toys that spark imagination, encourage learning, and bring smiles to little faces across Bangladesh.",
//       logoUrl: '/images/logo3.png',
//     },
//     columns: [
//       {
//         id: 'd1', title: 'Company', type: 'links',
//         items: [
//           { id: 'l1', type: 'link', label: 'Home', url: '/' },
//           { id: 'l2', type: 'link', label: 'Shop All Toys', url: '/products' },
//           { id: 'l3', type: 'link', label: 'Track Order', url: '/track' },
//           { id: 'l4', type: 'link', label: 'About Us', url: '/about' },
//         ],
//       },
//       {
//         id: 'd2', title: 'Support', type: 'support',
//         items: [],
//         socialLinks: [
//           { platform: 'facebook', url: '#', active: true },
//           { platform: 'instagram', url: '#', active: true },
//         ],
//       },
//       {
//         id: 'd4', title: 'Contact Us', type: 'contact',
//         items: [
//           { id: 'c1', type: 'address', value: 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh' },
//           { id: 'c2', type: 'phone', value: '01747-708644' },
//           { id: 'c3', type: 'email', value: 'support@toymart.com' },
//           { id: 'c4', type: 'hours', value: 'Always Open • 24/7 Online Ordering' },
//         ],
//       },
//     ],
//     trustBadges: [], paymentMethods: [],
//     showTrustBadges: true, showPaymentMethods: true,
//     footerText: 'All rights reserved.', showCopyright: true,
//   });

//   const getSocialLinks = () => {
//     if (!footerData) return [];
//     const col = footerData.columns?.find((c) => c.type === 'support' || c.type === 'social');
//     return col?.socialLinks?.filter((l) => l.active) || [];
//   };

//   const openGmail = (email) =>
//     window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');

//   if (isLoading) {
//     return (
//       <footer className="relative overflow-hidden" style={{ background: BG_COLOR }}>
//         <div className="relative z-10 px-6 py-4">
//           <div className="flex items-center justify-center min-h-[100px]">
//             <div className="text-center">
//               <div
//                 className="inline-block w-7 h-7 border-4 rounded-full animate-spin"
//                 style={{ borderColor: 'rgba(0,0,0,0.15)', borderTopColor: WHITE }}
//               />
//               <p
//                 className="text-xs mt-2 font-medium"
//                 style={{ fontFamily: FONT_FAMILY, color: '#000000' }}
//               >
//                 Loading footer...
//               </p>
//             </div>
//           </div>
//         </div>
//       </footer>
//     );
//   }
//   if (!footerData) return null;

//   const company = footerData.company || {};
//   const socialLinks = getSocialLinks();
//   const hasLogo = company.logoUrl && company.logoUrl.trim() !== '';

//   const backgroundImage = (footerData.backgroundImage || '').trim();
//   const hasBackgroundImage = backgroundImage !== '';

//   // ============================================================
//   // TEXT — all black (upper + bottom bar)
//   // ============================================================
//   const TEXT_PRIMARY = '#000000';
//   const TEXT_STRONG = '#000000';
//   const TEXT_MUTED = 'rgba(0,0,0,0.82)';
//   const TEXT_FAINT = 'rgba(0,0,0,0.65)';
//   const BORDER_UPPER = 'rgba(0,0,0,0.18)';

//   const BOTTOM_TEXT = '#000000';
//   const BOTTOM_MUTED = 'rgba(0,0,0,0.80)';
//   const BORDER_BOTTOM = 'rgba(0,0,0,0.22)';

//   const HOVER_COLOR = '#000000';

//   // Lighter halo now that we have a light overlay — still helps on busy images
//   const textHalo = hasBackgroundImage
//     ? '0 1px 2px rgba(255,255,255,0.9), 0 0 6px rgba(255,255,255,0.75)'
//     : 'none';

//   const allColumns = footerData.columns || [];

//   // ---- LEFT SIDE: company column ----
//   const companyColumn =
//     allColumns.find((c) => c.type === 'links' && (c.title || '').toLowerCase().includes('company')) ||
//     allColumns.find((c) => (c.title || '').toLowerCase().includes('company')) ||
//     allColumns.find((c) => c.type === 'links') ||
//     null;

//   const companyLinks = (companyColumn?.items || [])
//     .filter((it) => it.type === 'link' || it.type === 'category')
//     .map((it) => ({
//       id: it.id || it._id || it.label || it.url,
//       label: it.label || it.category?.name || 'Untitled',
//       url: it.url || (it.category ? `/products?category=${it.category.slug || it.category._id}` : '#'),
//       isCategory: it.type === 'category',
//     }));

//   const hasOverflowLinks = companyLinks.length > COMPANY_LINKS_COLLAPSED;
//   const visibleCompanyLinks =
//     hasOverflowLinks && !showAllCompanyLinks
//       ? companyLinks.slice(0, COMPANY_LINKS_COLLAPSED)
//       : companyLinks;
//   const hiddenCount = companyLinks.length - COMPANY_LINKS_COLLAPSED;

//   // ---- RIGHT SIDE: contact column ----
//   const contactColumn =
//     allColumns.find((c) => c.type === 'contact') ||
//     allColumns.find((c) => (c.title || '').toLowerCase().includes('contact')) ||
//     null;

//   const contactItems = (contactColumn?.items || []).filter((it) =>
//     ['address', 'phone', 'email', 'hours'].includes(it.type)
//   );

//   // ---------- Renderers ----------
//   const renderContactRow = (item) => {
//     const icons = { address: FaMapMarkerAlt, phone: FaPhone, email: FaEnvelope, hours: FaClock };
//     const Icon = icons[item.type];
//     if (!Icon) return null;
//     const value = item.value || item.label || '';
//     if (!value) return null;

//     const rowStyle = {
//       fontFamily: FONT_FAMILY,
//       color: TEXT_MUTED,
//       fontWeight: 600,
//       textShadow: textHalo,
//       transition: 'transform 0.25s ease, color 0.25s ease',
//     };

//     const onEnter = (e) => {
//       e.currentTarget.style.color = HOVER_COLOR;
//       e.currentTarget.style.transform = 'scale(1.04)';
//       e.currentTarget.style.transformOrigin = 'left center';
//     };
//     const onLeave = (e) => {
//       e.currentTarget.style.color = TEXT_MUTED;
//       e.currentTarget.style.transform = 'scale(1)';
//     };

//     if (item.type === 'email') {
//       return (
//         <li key={item.id || item.type} className="leading-none">
//           <motion.button
//             onClick={() => openGmail(value)}
//             className="flex items-start gap-1.5 text-[12px] leading-tight text-left py-0"
//             style={rowStyle}
//             onMouseEnter={onEnter}
//             onMouseLeave={onLeave}
//           >
//             <Icon className="text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
//             <span className="break-all underline decoration-black/30 underline-offset-2 hover:decoration-black">
//               {value}
//             </span>
//           </motion.button>
//         </li>
//       );
//     }
//     if (item.type === 'address') {
//       return (
//         <li key={item.id || item.type} className="leading-none">
//           <motion.a
//             href={`https://maps.google.com/?q=${encodeURIComponent(value)}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-start gap-1.5 text-[12px] leading-tight"
//             style={rowStyle}
//             onMouseEnter={onEnter}
//             onMouseLeave={onLeave}
//           >
//             <Icon className="text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
//             <span>{value}</span>
//           </motion.a>
//         </li>
//       );
//     }
//     if (item.type === 'phone') {
//       return (
//         <li key={item.id || item.type} className="leading-none">
//           <motion.a
//             href={`tel:${value}`}
//             className="flex items-start gap-1.5 text-[12px] leading-tight"
//             style={rowStyle}
//             onMouseEnter={onEnter}
//             onMouseLeave={onLeave}
//           >
//             <Icon className="text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
//             <span>{value}</span>
//           </motion.a>
//         </li>
//       );
//     }
//     return (
//       <li key={item.id || item.type} className="leading-none">
//         <div
//           className="flex items-start gap-1.5 text-[12px] leading-tight"
//           style={rowStyle}
//         >
//           <Icon className="text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
//           <span>{value}</span>
//         </div>
//       </li>
//     );
//   };

//   const FooterLink = ({ href, external, children }) => {
//     const cls = 'group/link relative inline-flex w-fit items-center';
//     const style = {
//       fontFamily: FONT_FAMILY,
//       color: TEXT_MUTED,
//       fontWeight: 600,
//       textShadow: textHalo,
//       transition: 'transform 0.25s ease, color 0.25s ease',
//       transformOrigin: 'left center',
//       lineHeight: '1.25',
//     };
//     const underline = (
//       <span
//         aria-hidden="true"
//         className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/link:scale-x-100"
//         style={{ backgroundColor: HOVER_COLOR }}
//       />
//     );
//     const onEnter = (e) => {
//       e.currentTarget.style.color = HOVER_COLOR;
//       e.currentTarget.style.transform = 'scale(1.06)';
//     };
//     const onLeave = (e) => {
//       e.currentTarget.style.color = TEXT_MUTED;
//       e.currentTarget.style.transform = 'scale(1)';
//     };
//     if (external) {
//       return (
//         <a
//           href={href}
//           target="_blank"
//           rel="noopener noreferrer"
//           className={cls}
//           style={style}
//           onMouseEnter={onEnter}
//           onMouseLeave={onLeave}
//         >
//           {children}
//           {underline}
//         </a>
//       );
//     }
//     return (
//       <Link
//         href={href}
//         className={cls}
//         style={style}
//         onMouseEnter={onEnter}
//         onMouseLeave={onLeave}
//       >
//         {children}
//         {underline}
//       </Link>
//     );
//   };

//   return (
//     <footer
//       role="contentinfo"
//       className="relative overflow-hidden"
//       style={{
//         backgroundColor: hasBackgroundImage ? 'transparent' : BG_COLOR,
//       }}
//     >
//       {/* Background image + light overlay so black text stays readable */}
//       {hasBackgroundImage && (
//         <div className="absolute inset-0 z-0">
//           <div
//             className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//             style={{ backgroundImage: `url('${backgroundImage}')` }}
//           />
//           {/* Light overlay — image still visible, text readable */}
//           <div
//             className="absolute inset-0"
//             style={{ backgroundColor: BG_OVERLAY }}
//           />
//         </div>
//       )}

//       <div className="relative z-10 w-full">
//         {/* ================= UPPER SECTION ================= */}
//         <div className="relative mx-auto max-w-7xl px-6 pt-5 pb-2 sm:px-10 lg:px-14 lg:pt-6 lg:pb-3">
//           <div
//             className="grid grid-cols-1 gap-5 lg:items-start lg:gap-x-0"
//             style={{
//               gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr)',
//             }}
//           >
//             {/* ============ LEFT: COMPANY COLUMN ============ */}
//             <div
//               className="order-3 lg:order-1"
//               style={{
//                 justifySelf: 'end',
//                 paddingLeft: 'clamp(2rem, 12vw, 10rem)',
//                 paddingRight: 'clamp(0.75rem, 2vw, 1.5rem)',
//               }}
//             >
//               <h3
//                 className="mb-1.5 text-[12px] font-extrabold uppercase tracking-wider text-right lg:text-left"
//                 style={{
//                   fontFamily: FONT_FAMILY_BOLD,
//                   color: TEXT_STRONG,
//                   textShadow: textHalo,
//                 }}
//               >
//                 {companyColumn?.title || 'Company'}
//               </h3>

//               <ul className="flex flex-col items-start m-0 p-0 leading-none">
//                 {visibleCompanyLinks.map((item, idx) => (
//                   <li
//                     key={item.id}
//                     className={`leading-none ${idx > 0 ? 'mt-[3px]' : ''}`}
//                   >
//                     <FooterLink href={item.url}>
//                       <span className="flex items-center gap-1 text-[12px]">
//                         {item.isCategory && (
//                           <FaTag className="text-[7px] opacity-80" style={{ color: TEXT_PRIMARY }} />
//                         )}
//                         {item.label}
//                       </span>
//                     </FooterLink>
//                   </li>
//                 ))}

//                 {companyLinks.length === 0 && (
//                   <li
//                     className="text-[11px] italic"
//                     style={{ fontFamily: FONT_FAMILY, color: TEXT_FAINT, textShadow: textHalo }}
//                   >
//                     No links added
//                   </li>
//                 )}

//                 {hasOverflowLinks && (
//                   <li className="mt-[5px]">
//                     <button
//                       type="button"
//                       onClick={() => setShowAllCompanyLinks((v) => !v)}
//                       aria-expanded={showAllCompanyLinks}
//                       className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full transition-all duration-200"
//                       style={{
//                         fontFamily: FONT_FAMILY_BOLD,
//                         color: TEXT_PRIMARY,
//                         background: 'rgba(255,255,255,0.9)',
//                         border: `1px solid ${BORDER_UPPER}`,
//                         textShadow: 'none',
//                         cursor: 'pointer',
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.background = '#000';
//                         e.currentTarget.style.color = '#fff';
//                         e.currentTarget.style.borderColor = '#000';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
//                         e.currentTarget.style.color = TEXT_PRIMARY;
//                         e.currentTarget.style.borderColor = BORDER_UPPER;
//                       }}
//                     >
//                       {showAllCompanyLinks ? (
//                         <>
//                           <FaChevronUp className="text-[8px]" />
//                           Show less
//                         </>
//                       ) : (
//                         <>
//                           <FaChevronDown className="text-[8px]" />
//                           +{hiddenCount} more
//                         </>
//                       )}
//                     </button>
//                   </li>
//                 )}
//               </ul>
//             </div>

//             {/* ============ CENTER: BRAND ============ */}
//             <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:px-6">
//               {hasLogo && (
//                 <img
//                   src={company.logoUrl}
//                   alt={company.name || 'Logo'}
//                   className="mb-1.5 h-10 w-auto object-contain sm:h-12"
//                 />
//               )}

//               <div className="flex items-center justify-center gap-2 sm:gap-3">
//                 <span
//                   className="h-[2px] w-5 sm:w-8 rounded-full"
//                   style={{
//                     background: `linear-gradient(to left, ${TEXT_PRIMARY}, transparent)`,
//                   }}
//                 />
//                 <h2
//                   className="text-[13px] sm:text-base font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.22em]"
//                   style={{
//                     fontFamily: FONT_FAMILY_PLAYFAIR,
//                     color: TEXT_STRONG,
//                     textShadow: textHalo,
//                   }}
//                 >
//                   {company.name || 'ToyMart'}
//                 </h2>
//                 <span
//                   className="h-[2px] w-5 sm:w-8 rounded-full"
//                   style={{
//                     background: `linear-gradient(to right, ${TEXT_PRIMARY}, transparent)`,
//                   }}
//                 />
//               </div>

//               {company.tagline && (
//                 <p
//                   className="mt-1 max-w-sm text-[11px] sm:text-[12px] italic font-semibold"
//                   style={{
//                     fontFamily: FONT_FAMILY,
//                     color: TEXT_FAINT,
//                     textShadow: textHalo,
//                   }}
//                 >
//                   {company.tagline}
//                 </p>
//               )}

//               {company.description && (
//                 <p
//                   className="mt-1 max-w-md text-[10.5px] sm:text-[11px] leading-snug font-semibold"
//                   style={{
//                     fontFamily: FONT_FAMILY,
//                     color: TEXT_MUTED,
//                     textShadow: textHalo,
//                   }}
//                 >
//                   {company.description}
//                 </p>
//               )}

//               {socialLinks.length > 0 && (
//                 <div className="mt-2 flex items-center justify-center gap-1.5">
//                   {socialLinks.map((social, i) => {
//                     const Icon = SOCIAL_ICONS[social.platform];
//                     if (!Icon) return null;
//                     const socialBg = 'rgba(255,255,255,0.85)';
//                     return (
//                       <motion.a
//                         key={social.platform || i}
//                         href={social.url || '#'}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label={social.platform}
//                         className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 group"
//                         style={{
//                           background: socialBg,
//                           border: `1px solid ${BORDER_UPPER}`,
//                           textShadow: 'none',
//                           transition: 'transform 0.25s ease, background 0.25s ease, border-color 0.25s ease',
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = '#000';
//                           e.currentTarget.style.borderColor = '#000';
//                           e.currentTarget.style.transform = 'scale(1.12)';
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = socialBg;
//                           e.currentTarget.style.borderColor = BORDER_UPPER;
//                           e.currentTarget.style.transform = 'scale(1)';
//                         }}
//                       >
//                         <Icon
//                           size={11}
//                           className="transition-colors group-hover:!text-white"
//                           style={{ color: TEXT_PRIMARY }}
//                         />
//                       </motion.a>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>

//             {/* ============ RIGHT: CONTACT US COLUMN ============ */}
//             <div
//               className="order-2 lg:order-3"
//               style={{
//                 justifySelf: 'start',
//                 paddingRight: 'clamp(2rem, 12vw, 10rem)',
//                 paddingLeft: 'clamp(0.75rem, 2vw, 1.5rem)',
//               }}
//             >
//               <h3
//                 className="mb-1.5 text-[12px] font-extrabold uppercase tracking-wider"
//                 style={{
//                   fontFamily: FONT_FAMILY_BOLD,
//                   color: TEXT_STRONG,
//                   textShadow: textHalo,
//                 }}
//               >
//                 {contactColumn?.title || 'Contact Us'}
//               </h3>
//               <ul className="flex flex-col items-start m-0 p-0 leading-none space-y-[3px]">
//                 {contactItems.map(renderContactRow)}
//                 {contactItems.length === 0 && (
//                   <li
//                     className="text-[11px] italic"
//                     style={{ fontFamily: FONT_FAMILY, color: TEXT_FAINT, textShadow: textHalo }}
//                   >
//                     No contact info added
//                   </li>
//                 )}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* ================= BOTTOM BAR ================= */}
//         <div
//           className="relative mx-auto flex max-w-7xl flex-col gap-1 border-t px-6 py-2 text-[10.5px] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14"
//           style={{
//             borderColor: BORDER_BOTTOM,
//             fontFamily: FONT_FAMILY,
//             color: BOTTOM_MUTED,
//             fontWeight: 600,
//             textShadow: textHalo,
//           }}
//         >
//           {footerData.showCopyright !== false && (
//             <span style={{ color: BOTTOM_MUTED }}>
//               © {currentYear}{' '}
//               <span style={{ color: BOTTOM_TEXT, fontWeight: 700 }}>
//                 {company.name || 'ToyMart'}
//               </span>
//               . {footerData.footerText || 'All rights reserved.'}
//             </span>
//           )}

//           <span className="flex flex-wrap items-center gap-x-4 gap-y-1" style={{ color: BOTTOM_MUTED }}>
//             <span className="inline-flex items-center gap-1">
//               Made with
//               <FaHeart className="text-[8px]" style={{ color: ACCENT }} />
//               for little ones
//             </span>

//             {footerData.showPaymentMethods !== false &&
//               footerData.paymentMethods?.length > 0 && (
//                 <span className="inline-flex items-center gap-1">
//                   Secure:
//                   <span className="flex gap-1">
//                     {footerData.paymentMethods
//                       .filter((pm) => pm.active)
//                       .map((pm) => (
//                         <span
//                           key={pm.method}
//                           className="rounded px-1.5 py-0.5 text-[9px] font-semibold"
//                           style={{
//                             color: BOTTOM_TEXT,
//                             background: 'rgba(255,255,255,0.85)',
//                             border: `1px solid ${BORDER_BOTTOM}`,
//                             textShadow: 'none',
//                           }}
//                         >
//                           {pm.method.charAt(0).toUpperCase() + pm.method.slice(1)}
//                         </span>
//                       ))}
//                   </span>
//                 </span>
//               )}
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }



'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaPhone, FaEnvelope,
  FaMapMarkerAlt, FaClock, FaYoutube, FaLinkedinIn, FaPinterestP, FaTiktok,
  FaHeart, FaTag, FaChevronDown, FaChevronUp
} from 'react-icons/fa';

// ============================================================
// Fonts
// ============================================================
const FONT_FAMILY = "'Inter', 'Raleway', sans-serif";
const FONT_FAMILY_BOLD = "'Inter', 'Raleway', sans-serif";
const FONT_FAMILY_PLAYFAIR = "'Playfair Display', 'Georgia', serif";

const SOCIAL_ICONS = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaTwitter,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
  linkedin: FaLinkedinIn,
  pinterest: FaPinterestP,
  tiktok: FaTiktok,
};

const BG_COLOR = '#FDF4E3';
const WHITE = '#FFFFFF';
const ACCENT = '#F4C64E';

// How many company links to show before collapsing behind "+N more"
const COMPANY_LINKS_COLLAPSED = 6;

// Light overlay over the background image so black text is readable
// while the image is still clearly visible.
const BG_OVERLAY = 'rgba(253, 244, 227, 0.55)'; // cream/white wash @ 55%

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [footerData, setFooterData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAllCompanyLinks, setShowAllCompanyLinks] = useState(false);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/footer`
        );
        if (!res.ok) throw new Error('Failed to fetch footer data');
        const data = await res.json();
        if (data.success && data.data) setFooterData(data.data);
        else throw new Error('Invalid footer data');
      } catch (err) {
        console.error('Error fetching footer data:', err);
        setFooterData(getDefaultFooterData());
      } finally {
        setIsLoading(false);
      }
    };
    fetchFooterData();
  }, []);

  const getDefaultFooterData = () => ({
    backgroundImage: '',
    company: {
      name: 'ToyMart',
      tagline: 'Fun, Safe & Educational Toys for Every Child',
      description:
        "Discover a world of joy with our carefully curated collection of toys that spark imagination, encourage learning, and bring smiles to little faces across Bangladesh.",
      logoUrl: '/images/logo3.png',
    },
    columns: [
      {
        id: 'd1', title: 'Company', type: 'links',
        items: [
          { id: 'l1', type: 'link', label: 'Home', url: '/' },
          { id: 'l2', type: 'link', label: 'Shop All Toys', url: '/products' },
          { id: 'l3', type: 'link', label: 'Track Order', url: '/track' },
          { id: 'l4', type: 'link', label: 'About Us', url: '/about' },
        ],
      },
      {
        id: 'd2', title: 'Support', type: 'support',
        items: [],
        socialLinks: [
          { platform: 'facebook', url: '#', active: true },
          { platform: 'instagram', url: '#', active: true },
        ],
      },
      {
        id: 'd4', title: 'Contact Us', type: 'contact',
        items: [
          { id: 'c1', type: 'address', value: 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh' },
          { id: 'c2', type: 'phone', value: '01747-708644' },
          { id: 'c3', type: 'email', value: 'support@toymart.com' },
          { id: 'c4', type: 'hours', value: 'Always Open • 24/7 Online Ordering' },
        ],
      },
    ],
    trustBadges: [], paymentMethods: [],
    showTrustBadges: true, showPaymentMethods: true,
    footerText: 'All rights reserved.', showCopyright: true,
  });

  const getSocialLinks = () => {
    if (!footerData) return [];
    const col = footerData.columns?.find((c) => c.type === 'support' || c.type === 'social');
    return col?.socialLinks?.filter((l) => l.active) || [];
  };

  const openGmail = (email) =>
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');

  if (isLoading) {
    return (
      <footer className="relative overflow-hidden" style={{ background: BG_COLOR }}>
        <div className="relative z-10 px-6 py-4">
          <div className="flex items-center justify-center min-h-[100px]">
            <div className="text-center">
              <div
                className="inline-block w-7 h-7 border-4 rounded-full animate-spin"
                style={{ borderColor: 'rgba(0,0,0,0.15)', borderTopColor: WHITE }}
              />
              <p
                className="text-xs mt-2 font-medium"
                style={{ fontFamily: FONT_FAMILY, color: '#000000' }}
              >
                Loading footer...
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  if (!footerData) return null;

  const company = footerData.company || {};
  const socialLinks = getSocialLinks();
  const hasLogo = company.logoUrl && company.logoUrl.trim() !== '';

  const backgroundImage = (footerData.backgroundImage || '').trim();
  const hasBackgroundImage = backgroundImage !== '';

  // ============================================================
  // TEXT — all black (upper + bottom bar)
  // ============================================================
  const TEXT_PRIMARY = '#000000';
  const TEXT_STRONG = '#000000';
  const TEXT_MUTED = 'rgba(0,0,0,0.82)';
  const TEXT_FAINT = 'rgba(0,0,0,0.65)';
  const BORDER_UPPER = 'rgba(0,0,0,0.18)';

  const BOTTOM_TEXT = '#000000';
  const BOTTOM_MUTED = 'rgba(0,0,0,0.80)';
  const BORDER_BOTTOM = 'rgba(0,0,0,0.22)';

  const HOVER_COLOR = '#000000';

  // Lighter halo now that we have a light overlay — still helps on busy images
  const textHalo = hasBackgroundImage
    ? '0 1px 2px rgba(255,255,255,0.9), 0 0 6px rgba(255,255,255,0.75)'
    : 'none';

  const allColumns = footerData.columns || [];

  // ---- LEFT SIDE: company column ----
  const companyColumn =
    allColumns.find((c) => c.type === 'links' && (c.title || '').toLowerCase().includes('company')) ||
    allColumns.find((c) => (c.title || '').toLowerCase().includes('company')) ||
    allColumns.find((c) => c.type === 'links') ||
    null;

  const companyLinks = (companyColumn?.items || [])
    .filter((it) => it.type === 'link' || it.type === 'category')
    .map((it) => ({
      id: it.id || it._id || it.label || it.url,
      label: it.label || it.category?.name || 'Untitled',
      url: it.url || (it.category ? `/products?category=${it.category.slug || it.category._id}` : '#'),
      isCategory: it.type === 'category',
    }));

  const hasOverflowLinks = companyLinks.length > COMPANY_LINKS_COLLAPSED;
  const visibleCompanyLinks =
    hasOverflowLinks && !showAllCompanyLinks
      ? companyLinks.slice(0, COMPANY_LINKS_COLLAPSED)
      : companyLinks;
  const hiddenCount = companyLinks.length - COMPANY_LINKS_COLLAPSED;

  // ---- RIGHT SIDE: contact column ----
  const contactColumn =
    allColumns.find((c) => c.type === 'contact') ||
    allColumns.find((c) => (c.title || '').toLowerCase().includes('contact')) ||
    null;

  const contactItems = (contactColumn?.items || []).filter((it) =>
    ['address', 'phone', 'email', 'hours'].includes(it.type)
  );

  // ---------- Renderers ----------
  const renderContactRow = (item) => {
    const icons = { address: FaMapMarkerAlt, phone: FaPhone, email: FaEnvelope, hours: FaClock };
    const Icon = icons[item.type];
    if (!Icon) return null;
    const value = item.value || item.label || '';
    if (!value) return null;

    const rowStyle = {
      fontFamily: FONT_FAMILY,
      color: TEXT_MUTED,
      fontWeight: 600,
      textShadow: textHalo,
      transition: 'transform 0.25s ease, color 0.25s ease',
    };

    const onEnter = (e) => {
      e.currentTarget.style.color = HOVER_COLOR;
      e.currentTarget.style.transform = 'scale(1.04)';
      e.currentTarget.style.transformOrigin = 'left center';
    };
    const onLeave = (e) => {
      e.currentTarget.style.color = TEXT_MUTED;
      e.currentTarget.style.transform = 'scale(1)';
    };

    if (item.type === 'email') {
      return (
        <li key={item.id || item.type} className="leading-none">
          <motion.button
            onClick={() => openGmail(value)}
            className="flex items-start gap-1.5 text-[11px] sm:text-[12px] leading-tight text-left py-0"
            style={rowStyle}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
          >
            <Icon className="text-[10px] sm:text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
            <span className="break-all underline decoration-black/30 underline-offset-2 hover:decoration-black">
              {value}
            </span>
          </motion.button>
        </li>
      );
    }
    if (item.type === 'address') {
      return (
        <li key={item.id || item.type} className="leading-none">
          <motion.a
            href={`https://maps.google.com/?q=${encodeURIComponent(value)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-1.5 text-[11px] sm:text-[12px] leading-tight"
            style={rowStyle}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
          >
            <Icon className="text-[10px] sm:text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
            <span>{value}</span>
          </motion.a>
        </li>
      );
    }
    if (item.type === 'phone') {
      return (
        <li key={item.id || item.type} className="leading-none">
          <motion.a
            href={`tel:${value}`}
            className="flex items-start gap-1.5 text-[11px] sm:text-[12px] leading-tight"
            style={rowStyle}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
          >
            <Icon className="text-[10px] sm:text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
            <span>{value}</span>
          </motion.a>
        </li>
      );
    }
    return (
      <li key={item.id || item.type} className="leading-none">
        <div
          className="flex items-start gap-1.5 text-[11px] sm:text-[12px] leading-tight"
          style={rowStyle}
        >
          <Icon className="text-[10px] sm:text-[11px] flex-shrink-0 mt-0.5" style={{ color: TEXT_PRIMARY }} />
          <span>{value}</span>
        </div>
      </li>
    );
  };

  const FooterLink = ({ href, external, children }) => {
    const cls = 'group/link relative inline-flex w-fit items-center';
    const style = {
      fontFamily: FONT_FAMILY,
      color: TEXT_MUTED,
      fontWeight: 600,
      textShadow: textHalo,
      transition: 'transform 0.25s ease, color 0.25s ease',
      transformOrigin: 'left center',
      lineHeight: '1.25',
    };
    const underline = (
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/link:scale-x-100"
        style={{ backgroundColor: HOVER_COLOR }}
      />
    );
    const onEnter = (e) => {
      e.currentTarget.style.color = HOVER_COLOR;
      e.currentTarget.style.transform = 'scale(1.06)';
    };
    const onLeave = (e) => {
      e.currentTarget.style.color = TEXT_MUTED;
      e.currentTarget.style.transform = 'scale(1)';
    };
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          style={style}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          {children}
          {underline}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cls}
        style={style}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        {children}
        {underline}
      </Link>
    );
  };

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden"
      style={{
        backgroundColor: hasBackgroundImage ? 'transparent' : BG_COLOR,
      }}
    >
      {/* Background image + light overlay so black text stays readable */}
      {hasBackgroundImage && (
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${backgroundImage}')` }}
          />
          {/* Light overlay — image still visible, text readable */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: BG_OVERLAY }}
          />
        </div>
      )}

      <div className="relative z-10 w-full">
        {/* ================= UPPER SECTION ================= */}
        <div className="relative mx-auto max-w-7xl px-4 pt-4 pb-2 sm:px-10 sm:pt-5 lg:px-14 lg:pt-6 lg:pb-3">
          {/* 
            MOBILE (< lg): flex-col with:
              - Brand (order-1) on top
              - Wrapper (order-2) as 2-col grid: Company 50% | Contact 50%
            DESKTOP (lg+): exact original 3-col grid via lg:grid
          */}
          <div
            className="flex flex-col gap-4 lg:grid lg:items-start lg:gap-x-0"
            style={{
              gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr)',
            }}
          >
            {/* ============ CENTER: BRAND (mobile order-1, desktop order-2) ============ */}
            <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:px-6">
              {hasLogo && (
                <img
                  src={company.logoUrl}
                  alt={company.name || 'Logo'}
                  className="mb-1.5 h-9 w-auto object-contain sm:h-10 lg:h-12"
                />
              )}

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <span
                  className="h-[2px] w-4 sm:w-6 lg:w-8 rounded-full"
                  style={{
                    background: `linear-gradient(to left, ${TEXT_PRIMARY}, transparent)`,
                  }}
                />
                <h2
                  className="text-[12px] sm:text-[13px] lg:text-base font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.22em]"
                  style={{
                    fontFamily: FONT_FAMILY_PLAYFAIR,
                    color: TEXT_STRONG,
                    textShadow: textHalo,
                  }}
                >
                  {company.name || 'ToyMart'}
                </h2>
                <span
                  className="h-[2px] w-4 sm:w-6 lg:w-8 rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${TEXT_PRIMARY}, transparent)`,
                  }}
                />
              </div>

              {company.tagline && (
                <p
                  className="mt-1 max-w-xs sm:max-w-sm lg:max-w-sm text-[10px] sm:text-[11px] lg:text-[12px] italic font-semibold"
                  style={{
                    fontFamily: FONT_FAMILY,
                    color: TEXT_FAINT,
                    textShadow: textHalo,
                  }}
                >
                  {company.tagline}
                </p>
              )}

              {company.description && (
                <p
                  className="mt-1 max-w-xs sm:max-w-md lg:max-w-md text-[9.5px] sm:text-[10.5px] lg:text-[11px] leading-snug font-semibold px-2 sm:px-0"
                  style={{
                    fontFamily: FONT_FAMILY,
                    color: TEXT_MUTED,
                    textShadow: textHalo,
                  }}
                >
                  {company.description}
                </p>
              )}

              {socialLinks.length > 0 && (
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  {socialLinks.map((social, i) => {
                    const Icon = SOCIAL_ICONS[social.platform];
                    if (!Icon) return null;
                    const socialBg = 'rgba(255,255,255,0.85)';
                    return (
                      <motion.a
                        key={social.platform || i}
                        href={social.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.platform}
                        className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 group"
                        style={{
                          background: socialBg,
                          border: `1px solid ${BORDER_UPPER}`,
                          textShadow: 'none',
                          transition: 'transform 0.25s ease, background 0.25s ease, border-color 0.25s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#000';
                          e.currentTarget.style.borderColor = '#000';
                          e.currentTarget.style.transform = 'scale(1.12)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = socialBg;
                          e.currentTarget.style.borderColor = BORDER_UPPER;
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <Icon
                          size={11}
                          className="transition-colors group-hover:!text-white"
                          style={{ color: TEXT_PRIMARY }}
                        />
                      </motion.a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ============ MOBILE 50/50 ROW / DESKTOP: contents (direct grid items) ============ */}
            <div className="order-2 grid grid-cols-2 gap-3 lg:contents">
              {/* ============ LEFT: COMPANY COLUMN ============ */}
              <div
                className="min-w-0 w-full lg:order-1"
                style={{
                  justifySelf: 'end',
                  paddingLeft: 'clamp(2rem, 12vw, 10rem)',
                  paddingRight: 'clamp(0.75rem, 2vw, 1.5rem)',
                }}
              >
                <h3
                  className="mb-1.5 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-right lg:text-left"
                  style={{
                    fontFamily: FONT_FAMILY_BOLD,
                    color: TEXT_STRONG,
                    textShadow: textHalo,
                  }}
                >
                  {companyColumn?.title || 'Company'}
                </h3>

                <ul className="flex flex-col items-start m-0 p-0 leading-none">
                  {visibleCompanyLinks.map((item, idx) => (
                    <li
                      key={item.id}
                      className={`leading-none ${idx > 0 ? 'mt-[3px]' : ''}`}
                    >
                      <FooterLink href={item.url}>
                        <span className="flex items-center gap-1 text-[11px] sm:text-[12px]">
                          {item.isCategory && (
                            <FaTag className="text-[7px] opacity-80" style={{ color: TEXT_PRIMARY }} />
                          )}
                          {item.label}
                        </span>
                      </FooterLink>
                    </li>
                  ))}

                  {companyLinks.length === 0 && (
                    <li
                      className="text-[10px] sm:text-[11px] italic"
                      style={{ fontFamily: FONT_FAMILY, color: TEXT_FAINT, textShadow: textHalo }}
                    >
                      No links added
                    </li>
                  )}

                  {hasOverflowLinks && (
                    <li className="mt-[5px]">
                      <button
                        type="button"
                        onClick={() => setShowAllCompanyLinks((v) => !v)}
                        aria-expanded={showAllCompanyLinks}
                        className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full transition-all duration-200"
                        style={{
                          fontFamily: FONT_FAMILY_BOLD,
                          color: TEXT_PRIMARY,
                          background: 'rgba(255,255,255,0.9)',
                          border: `1px solid ${BORDER_UPPER}`,
                          textShadow: 'none',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#000';
                          e.currentTarget.style.color = '#fff';
                          e.currentTarget.style.borderColor = '#000';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                          e.currentTarget.style.color = TEXT_PRIMARY;
                          e.currentTarget.style.borderColor = BORDER_UPPER;
                        }}
                      >
                        {showAllCompanyLinks ? (
                          <>
                            <FaChevronUp className="text-[8px]" />
                            Show less
                          </>
                        ) : (
                          <>
                            <FaChevronDown className="text-[8px]" />
                            +{hiddenCount} more
                          </>
                        )}
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              {/* ============ RIGHT: CONTACT US COLUMN ============ */}
              <div
                className="min-w-0 w-full lg:order-3"
                style={{
                  justifySelf: 'start',
                  paddingRight: 'clamp(2rem, 12vw, 10rem)',
                  paddingLeft: 'clamp(0.75rem, 2vw, 1.5rem)',
                }}
              >
                <h3
                  className="mb-1.5 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider"
                  style={{
                    fontFamily: FONT_FAMILY_BOLD,
                    color: TEXT_STRONG,
                    textShadow: textHalo,
                  }}
                >
                  {contactColumn?.title || 'Contact Us'}
                </h3>
                <ul className="flex flex-col items-start m-0 p-0 leading-none space-y-[3px]">
                  {contactItems.map(renderContactRow)}
                  {contactItems.length === 0 && (
                    <li
                      className="text-[10px] sm:text-[11px] italic"
                      style={{ fontFamily: FONT_FAMILY, color: TEXT_FAINT, textShadow: textHalo }}
                    >
                      No contact info added
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div
          className="relative mx-auto flex max-w-7xl flex-col gap-1 border-t px-4 py-2 text-[10px] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:text-[10.5px] lg:px-14"
          style={{
            borderColor: BORDER_BOTTOM,
            fontFamily: FONT_FAMILY,
            color: BOTTOM_MUTED,
            fontWeight: 600,
            textShadow: textHalo,
          }}
        >
          {footerData.showCopyright !== false && (
            <span style={{ color: BOTTOM_MUTED }} className="text-center sm:text-left">
              © {currentYear}{' '}
              <span style={{ color: BOTTOM_TEXT, fontWeight: 700 }}>
                {company.name || 'ToyMart'}
              </span>
              . {footerData.footerText || 'All rights reserved.'}
            </span>
          )}

          <span className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-start" style={{ color: BOTTOM_MUTED }}>
            <span className="inline-flex items-center gap-1">
              Made with
              <FaHeart className="text-[8px]" style={{ color: ACCENT }} />
              for little ones
            </span>

            {footerData.showPaymentMethods !== false &&
              footerData.paymentMethods?.length > 0 && (
                <span className="inline-flex items-center gap-1">
                  Secure:
                  <span className="flex gap-1">
                    {footerData.paymentMethods
                      .filter((pm) => pm.active)
                      .map((pm) => (
                        <span
                          key={pm.method}
                          className="rounded px-1.5 py-0.5 text-[9px] font-semibold"
                          style={{
                            color: BOTTOM_TEXT,
                            background: 'rgba(255,255,255,0.85)',
                            border: `1px solid ${BORDER_BOTTOM}`,
                            textShadow: 'none',
                          }}
                        >
                          {pm.method.charAt(0).toUpperCase() + pm.method.slice(1)}
                        </span>
                      ))}
                  </span>
                </span>
              )}
          </span>
        </div>
      </div>
    </footer>
  );
}