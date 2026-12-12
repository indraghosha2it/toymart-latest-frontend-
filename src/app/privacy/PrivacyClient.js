// 'use client';

// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import { useEffect, useState } from 'react';
// import {
//   FaCheckCircle,
//   FaArrowRight,
//   FaShieldAlt,
//   FaUsers,
//   FaEye,
//   FaLock,
//   FaCookie,
//   FaExclamationTriangle,
//   FaGlobe,
//   FaServer,
//   FaClock,
//   FaListUl,
//   FaShoppingBag,
//   FaEnvelope,
//   FaPhone,
//   FaChevronDown,
//   FaChevronUp,
//   FaHeart,
//   FaStar,
// } from 'react-icons/fa';
// import { GiSparkles } from 'react-icons/gi';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';

// // ============================================================
// // TOYMART BRAND TOKENS (matched to Terms page)
// // ============================================================
// const BRAND = '#2f686e';
// const BRAND_BLUE = '#3279B7';
// const BRAND_LIGHT = '#D4EDEE';
// const BRAND_SOFT_BG = '#F8FBFB';
// const TEXT_PRIMARY = '#1f2937';
// const TEXT_MUTED = '#6b7280';
// const TEXT_SOFT = '#9ca3af';
// const BORDER = '#e5e7eb';

// const FONT_HEADING =
//   "'Poppins', 'Inter', system-ui, -apple-system, sans-serif";
// const FONT_BODY =
//   "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

// // ============================================================
// // ANIMATIONS
// // ============================================================
// const fadeInUp = {
//   hidden: { opacity: 0, y: 12 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
// };

// const fadeInLeft = {
//   hidden: { opacity: 0, x: -14 },
//   visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.05, delayChildren: 0.02 },
//   },
// };

// // ============================================================
// // ICON MAP
// // ============================================================
// const ICON_MAP = {
//   FaShieldAlt,
//   FaShield: FaShieldAlt,
//   FaUsers,
//   FaEye,
//   FaLock,
//   FaCookie,
//   FaExclamationTriangle,
//   FaAlertCircle: FaExclamationTriangle,
//   FaGlobe,
//   FaServer,
//   FaClock,
// };

// const getIcon = (iconName) => ICON_MAP[iconName] || FaShieldAlt;

// // ============================================================
// // FALLBACK DATA
// // ============================================================
// function getDefaultData() {
//   return {
//     heroTitle: 'Privacy Policy',
//     heroDescription:
//       'Your trust matters. Here is exactly how we collect, use, and protect your data — in plain English.',
//     introText:
//       "Welcome to TOY Mart. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, app, or use our services.",
//     heroImage: '/images/contact-hero.jpg',
//     lastUpdated: new Date().toLocaleDateString('en-US', {
//       month: 'long',
//       day: 'numeric',
//       year: 'numeric',
//     }),
//     quickInfo: {
//       email: 'privacy@toymart.com',
//       phone: '+880 1XXXXXXXXX',
//       responseTime: 'Within 24 hours',
//     },
//     sections: [
//       {
//         id: 1,
//         title: 'Information We Collect',
//         icon: 'FaUsers',
//         description: 'The types of data we gather when you use TOY Mart.',
//         details: [
//           'Personal details you give us: name, email, phone, delivery address.',
//           'Order history and payment preferences (we never store full card numbers).',
//           'Device info, browser type, and pages you visit to help us improve.',
//         ],
//       },
//       {
//         id: 2,
//         title: 'How We Use Your Data',
//         icon: 'FaEye',
//         description: 'What we do with the information you share with us.',
//         details: [
//           'Process orders, deliver products, and provide customer support.',
//           'Personalize recommendations and improve your shopping experience.',
//           'Send order updates and, only with your consent, marketing messages.',
//         ],
//       },
//       {
//         id: 3,
//         title: 'Sharing & Disclosure',
//         icon: 'FaGlobe',
//         description: 'When and why we share information with others.',
//         details: [
//           'We share delivery details with courier partners to ship your order.',
//           'Payment processors receive only what is needed to complete transactions.',
//           'We never sell your personal data to third parties — ever.',
//         ],
//       },
//       {
//         id: 4,
//         title: 'Cookies & Tracking',
//         icon: 'FaCookie',
//         description: 'How we use cookies and how you can manage them.',
//         details: [
//           'Essential cookies keep your cart and login session working.',
//           'Analytics cookies help us understand how the site is used.',
//           'You can control cookies in your browser settings at any time.',
//         ],
//       },
//       {
//         id: 5,
//         title: 'Data Security',
//         icon: 'FaLock',
//         description: 'The measures we take to keep your data safe.',
//         details: [
//           'All data is encrypted in transit using industry-standard TLS.',
//           'Access to personal data is restricted to authorized staff only.',
//           'We regularly review our security practices and infrastructure.',
//         ],
//       },
//       {
//         id: 6,
//         title: 'Your Rights',
//         icon: 'FaShieldAlt',
//         description: 'What you can ask us to do with your data.',
//         details: [
//           'Request a copy of the personal data we hold about you.',
//           'Ask us to correct inaccurate information or delete your account.',
//           'Opt out of marketing communications at any time.',
//         ],
//       },
//       {
//         id: 7,
//         title: 'Data Retention',
//         icon: 'FaServer',
//         description: 'How long we keep your information.',
//         details: [
//           'Order records are kept as long as required by Bangladesh tax law.',
//           'Account data is deleted within 30 days of a verified deletion request.',
//           'Analytics data is aggregated and anonymized after 26 months.',
//         ],
//       },
//       {
//         id: 8,
//         title: 'Children\'s Privacy',
//         icon: 'FaUsers',
//         description: 'How we protect the privacy of younger users.',
//         details: [
//           'TOY Mart is intended for use by adults or with adult supervision.',
//           'We do not knowingly collect data from children under 13.',
//           'If you believe a child has shared data, contact us and we will remove it.',
//         ],
//       },
//       {
//         id: 9,
//         title: 'Important Notice',
//         icon: 'FaExclamationTriangle',
//         description: 'The key takeaway before you start shopping.',
//         details: [
//           'By using TOY Mart you confirm you have read this Privacy Policy.',
//           'If you have questions, our friendly support team is one click away.',
//           'This policy is governed by the laws of Bangladesh.',
//         ],
//       },
//     ],
//   };
// }

// // ============================================================
// // COMPONENT
// // ============================================================
// export default function PrivacyClient() {
//   const [privacyData, setPrivacyData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeId, setActiveId] = useState(1);
//   const [mobileTocOpen, setMobileTocOpen] = useState(false);

//   useEffect(() => {
//     const fetchPrivacyData = async () => {
//       try {
//         setIsLoading(true);
//         const apiUrl =
//           process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//         const response = await fetch(`${apiUrl}/api/privacy`, {
//           method: 'GET',
//           headers: { 'Content-Type': 'application/json' },
//         });

//         if (!response.ok)
//           throw new Error(`Failed to fetch privacy policy: ${response.status}`);

//         const result = await response.json();

//         if (result.success && result.data) {
//           setPrivacyData(result.data);
//           if (result.data.sections?.length > 0) {
//             setActiveId(result.data.sections[0].id);
//           }
//         } else {
//           setPrivacyData(getDefaultData());
//         }
//       } catch (err) {
//         console.error('Error fetching privacy policy:', err);
//         setPrivacyData(getDefaultData());
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchPrivacyData();
//   }, []);

//   useEffect(() => {
//     if (!privacyData?.sections?.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const id = entry.target.getAttribute('data-section-id');
//             if (id) setActiveId(Number(id));
//           }
//         });
//       },
//       { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
//     );

//     privacyData.sections.forEach((section) => {
//       const el = document.getElementById(`section-${section.id}`);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [privacyData]);

//   const handleTocClick = () => setMobileTocOpen(false);

//   if (isLoading) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-screen items-center justify-center bg-white -mt-20">
//           <div className="text-center">
//             <div
//               className="mx-auto inline-block h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
//               style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
//             />
//             <p
//               className="mt-3 text-sm"
//               style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//             >
//               Loading privacy policy...
//             </p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   const data = privacyData || getDefaultData();
//   const {
//     heroTitle,
//     heroDescription,
//     introText,
//     heroImage,
//     sections,
//     lastUpdated,
//     quickInfo,
//   } = data;

//   const quickInfoItems = [
//     {
//       icon: <FaEnvelope className="h-3 w-3" />,
//       label: 'Privacy Email',
//       value: quickInfo?.email || 'privacy@toymart.com',
//       link: `mailto:${quickInfo?.email || 'privacy@toymart.com'}`,
//     },
//     {
//       icon: <FaPhone className="h-3 w-3" />,
//       label: 'Privacy Hotline',
//       value: quickInfo?.phone || '+880 1XXXXXXXXX',
//       link: `tel:${quickInfo?.phone?.replace(/\s/g, '') || '+8801XXXXXXXXX'}`,
//     },
//     {
//       icon: <FaClock className="h-3 w-3" />,
//       label: 'Response Time',
//       value: quickInfo?.responseTime || 'Within 24 hours',
//     },
//   ];

//   return (
//     <>
//       <Navbar />

//       <main className="relative min-h-screen bg-white">
//         {/* ======================================================
//             HEADER — background image + left-aligned text
//         ====================================================== */}
//         <section
//           className="relative overflow-hidden border-b border-gray-100 -mt-16"
//           style={{
//             background:
//               'linear-gradient(135deg, #2f686e 0%, #3279B7 100%)',
//           }}
//         >
//           <img
//             src={heroImage || '/images/contact-hero.jpg'}
//             alt=""
//             className="absolute inset-0 h-full w-full object-cover"
//             aria-hidden="true"
//             onError={(e) => {
//               e.currentTarget.style.display = 'none';
//             }}
//           />

//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.15) 100%)',
//             }}
//           />

//           <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:h-56 sm:w-56" />

//           <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={fadeInLeft}
//               className="flex max-w-2xl flex-col items-start py-10 text-left sm:py-12 md:py-14"
//             >
//               <span
//                 className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm"
//                 style={{ fontFamily: FONT_BODY }}
//               >
//                 <FaShieldAlt className="h-2.5 w-2.5" />
//                 Privacy Policy
//               </span>

//               <h1
//                 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
//                 style={{ fontFamily: FONT_HEADING }}
//               >
//                 {heroTitle || 'Privacy Policy'}
//               </h1>

//               <div className="mt-2 mb-2 flex items-center gap-2">
//                 <span className="h-px w-8 bg-white/50" />
//                 <span className="h-1 w-1 rounded-full bg-white" />
//                 <span className="h-px w-8 bg-white/50" />
//               </div>

//               <p
//                 className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm"
//                 style={{ fontFamily: FONT_BODY }}
//               >
//                 {heroDescription ||
//                   'We are committed to protecting your personal data and being transparent about how we use it.'}
//               </p>
//             </motion.div>
//           </div>
//         </section>

//         {/* ======================================================
//             BODY — sticky sidebar + content
//         ====================================================== */}
//         <section
//           className="py-6 sm:py-8 lg:py-10"
//           style={{ backgroundColor: BRAND_SOFT_BG }}
//         >
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             {/* Mobile TOC */}
//             {sections?.length > 0 && (
//               <div className="mb-4 lg:hidden">
//                 <button
//                   type="button"
//                   onClick={() => setMobileTocOpen((v) => !v)}
//                   className="flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left transition hover:bg-gray-50"
//                   style={{ borderColor: BORDER }}
//                 >
//                   <span
//                     className="flex items-center gap-2 text-xs font-semibold"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                   >
//                     <FaListUl
//                       className="h-3 w-3"
//                       style={{ color: BRAND }}
//                     />
//                     On this page
//                     <span className="text-[10px] font-normal text-gray-400">
//                       ({sections.length})
//                     </span>
//                   </span>
//                   {mobileTocOpen ? (
//                     <FaChevronUp
//                       className="h-3 w-3"
//                       style={{ color: BRAND }}
//                     />
//                   ) : (
//                     <FaChevronDown
//                       className="h-3 w-3"
//                       style={{ color: BRAND }}
//                     />
//                   )}
//                 </button>

//                 {mobileTocOpen && (
//                   <nav className="mt-2 overflow-hidden rounded-lg border border-gray-200 bg-white">
//                     <ul className="divide-y divide-gray-100">
//                       {sections.map((section) => (
//                         <li key={section.id}>
//                           <a
//                             href={`#section-${section.id}`}
//                             onClick={handleTocClick}
//                             className="flex items-center gap-2 px-3 py-2 text-xs transition hover:bg-gray-50"
//                             style={{
//                               fontFamily: FONT_BODY,
//                               color:
//                                 activeId === section.id ? BRAND : TEXT_MUTED,
//                               fontWeight:
//                                 activeId === section.id ? 600 : 400,
//                             }}
//                           >
//                             <span
//                               className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded text-[9px] font-bold"
//                               style={{
//                                 backgroundColor:
//                                   activeId === section.id
//                                     ? BRAND_LIGHT
//                                     : '#f3f4f6',
//                                 color: BRAND,
//                               }}
//                             >
//                               {String(section.id).padStart(2, '0')}
//                             </span>
//                             <span className="truncate">{section.title}</span>
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   </nav>
//                 )}
//               </div>
//             )}

//             {/* Desktop layout */}
//             <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[220px_1fr] lg:gap-10">
//               {/* ============ STICKY SIDEBAR ============ */}
//               <aside className="hidden lg:block">
//                 <div className="sticky top-20">
//                   <div
//                     className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                   >
//                     <FaListUl
//                       className="h-3 w-3"
//                       style={{ color: BRAND }}
//                     />
//                     On this page
//                   </div>

//                   <nav className="space-y-0.5 border-l border-gray-200">
//                     {sections?.map((section) => {
//                       const active = activeId === section.id;
//                       return (
//                         <a
//                           key={section.id}
//                           href={`#section-${section.id}`}
//                           className="-ml-px flex items-center gap-2 border-l-2 py-1.5 pl-2.5 pr-2 text-[12px] transition-colors"
//                           style={{
//                             fontFamily: FONT_BODY,
//                             borderColor: active ? BRAND : 'transparent',
//                             color: active ? BRAND : TEXT_MUTED,
//                             fontWeight: active ? 600 : 400,
//                           }}
//                         >
//                           <span
//                             className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded text-[8px] font-bold"
//                             style={{
//                               backgroundColor: active
//                                 ? BRAND_LIGHT
//                                 : '#f3f4f6',
//                               color: active ? BRAND : '#9ca3af',
//                             }}
//                           >
//                             {String(section.id).padStart(2, '0')}
//                           </span>
//                           <span className="truncate">{section.title}</span>
//                         </a>
//                       );
//                     })}
//                   </nav>

//                   {/* Quick contact card */}
//                   <div
//                     className="mt-4 rounded-lg p-3"
//                     style={{ backgroundColor: BRAND_LIGHT }}
//                   >
//                     <div className="mb-1 flex items-center gap-1.5">
//                       <FaHeart
//                         className="h-3 w-3"
//                         style={{ color: BRAND }}
//                       />
//                       <p
//                         className="text-[11px] font-semibold"
//                         style={{ color: BRAND, fontFamily: FONT_BODY }}
//                       >
//                         Privacy questions?
//                       </p>
//                     </div>
//                     <p
//                       className="mb-2 text-[11px] leading-relaxed"
//                       style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                     >
//                       Our privacy team responds within 24 hours.
//                     </p>
//                     <Link
//                       href="/contact"
//                       className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white transition hover:opacity-90"
//                       style={{
//                         backgroundColor: BRAND,
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       Contact Team
//                       <FaArrowRight className="h-2 w-2" />
//                     </Link>
//                   </div>

//                   {/* Quick info items */}
//                   <div className="mt-3 space-y-1.5">
//                     {quickInfoItems.map((item, idx) => (
//                       <div
//                         key={idx}
//                         className="flex items-center gap-2 rounded-md border bg-white px-2 py-1.5 text-[10px]"
//                         style={{ borderColor: BORDER, fontFamily: FONT_BODY }}
//                       >
//                         <span style={{ color: BRAND }}>{item.icon}</span>
//                         <span style={{ color: TEXT_MUTED }}>{item.label}:</span>
//                         {item.link ? (
//                           <a
//                             href={item.link}
//                             className="truncate font-medium hover:underline"
//                             style={{ color: TEXT_PRIMARY }}
//                           >
//                             {item.value}
//                           </a>
//                         ) : (
//                           <span
//                             className="truncate font-medium"
//                             style={{ color: TEXT_PRIMARY }}
//                           >
//                             {item.value}
//                           </span>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </aside>

//               {/* ============ CONTENT ============ */}
//               <motion.div
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 variants={staggerContainer}
//               >
//                 {/* Intro */}
//                 <motion.p
//                   variants={fadeInUp}
//                   className="mb-4 rounded-xl border bg-white p-4 text-[13px] leading-relaxed"
//                   style={{
//                     borderColor: BORDER,
//                     color: TEXT_PRIMARY,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   {introText}
//                 </motion.p>

//                 {/* Sections */}
//                 {sections?.map((section) => {
//                   const Icon = getIcon(section.icon);
//                   return (
//                     <motion.div
//                       key={section.id}
//                       variants={fadeInUp}
//                       id={`section-${section.id}`}
//                       data-section-id={section.id}
//                       className="mb-3 scroll-mt-20 rounded-xl border bg-white p-4 sm:mb-4 sm:p-5"
//                       style={{ borderColor: BORDER }}
//                     >
//                       <div className="mb-2 flex items-start gap-2.5">
//                         <div
//                           className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
//                           style={{ backgroundColor: BRAND_LIGHT }}
//                         >
//                           <Icon
//                             className="h-3.5 w-3.5"
//                             style={{ color: BRAND }}
//                           />
//                         </div>
//                         <div className="flex-1 pt-0.5">
//                           <p
//                             className="text-[9px] font-semibold uppercase tracking-wider mb-0.5"
//                             style={{
//                               color: TEXT_SOFT,
//                               fontFamily: FONT_BODY,
//                             }}
//                           >
//                             Section {String(section.id).padStart(2, '0')}
//                           </p>
//                           <h2
//                             className="text-base font-bold leading-tight sm:text-lg"
//                             style={{
//                               color: TEXT_PRIMARY,
//                               fontFamily: FONT_HEADING,
//                             }}
//                           >
//                             {section.title}
//                           </h2>
//                         </div>
//                       </div>

//                       {section.description && (
//                         <p
//                           className="mb-2 text-[13px] leading-relaxed"
//                           style={{
//                             color: TEXT_MUTED,
//                             fontFamily: FONT_BODY,
//                           }}
//                         >
//                           {section.description}
//                         </p>
//                       )}

//                       {section.details?.length > 0 && (
//                         <ul className="space-y-1.5">
//                           {section.details.map((detail, idx) => (
//                             <li
//                               key={idx}
//                               className="flex items-start gap-2 text-[13px] leading-relaxed"
//                               style={{
//                                 color: TEXT_PRIMARY,
//                                 fontFamily: FONT_BODY,
//                               }}
//                             >
//                               <FaCheckCircle
//                                 className="mt-0.5 h-3 w-3 flex-shrink-0"
//                                 style={{ color: BRAND }}
//                               />
//                               <span>{detail}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </motion.div>
//                   );
//                 })}

//                 {/* Important Notice */}
//                 <motion.div
//                   variants={fadeInUp}
//                   className="mt-1 rounded-xl border p-4 sm:p-5"
//                   style={{
//                     borderColor: BORDER,
//                     background:
//                       'linear-gradient(135deg, #FFF7F9 0%, #F4FAFA 100%)',
//                   }}
//                 >
//                   <div className="flex items-start gap-2.5">
//                     <div
//                       className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
//                       style={{ backgroundColor: '#FFF1E5' }}
//                     >
//                       <FaExclamationTriangle
//                         className="h-3.5 w-3.5"
//                         style={{ color: '#D97706' }}
//                       />
//                     </div>
//                     <div className="min-w-0">
//                       <h3
//                         className="mb-1 text-sm font-bold"
//                         style={{
//                           color: TEXT_PRIMARY,
//                           fontFamily: FONT_HEADING,
//                         }}
//                       >
//                         A quick reminder
//                       </h3>
//                       <p
//                         className="text-[13px] leading-relaxed"
//                         style={{
//                           color: TEXT_MUTED,
//                           fontFamily: FONT_BODY,
//                         }}
//                       >
//                         This Privacy Policy is a legal agreement between you and{' '}
//                         <b>TOY Mart</b>. By using our platform you confirm
//                         you&apos;ve read and agree to how we handle your data.
//                         If anything is unclear, reach out — we&apos;re always
//                         happy to help.
//                       </p>
//                       <div className="mt-2 flex flex-wrap gap-3">
//                         <Link
//                           href="/contact"
//                           className="inline-flex items-center gap-1 text-[11px] font-semibold transition hover:opacity-80"
//                           style={{
//                             color: BRAND,
//                             fontFamily: FONT_BODY,
//                           }}
//                         >
//                           Contact Us
//                           <FaArrowRight className="h-2 w-2" />
//                         </Link>
//                         <Link
//                           href="/terms"
//                           className="inline-flex items-center gap-1 text-[11px] font-semibold transition hover:opacity-80"
//                           style={{
//                             color: BRAND,
//                             fontFamily: FONT_BODY,
//                           }}
//                         >
//                           Terms & Conditions
//                           <FaArrowRight className="h-2 w-2" />
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {lastUpdated && (
//                   <motion.p
//                     variants={fadeInUp}
//                     className="mt-3 text-right text-[10px]"
//                     style={{
//                       color: TEXT_SOFT,
//                       fontFamily: FONT_BODY,
//                     }}
//                   >
//                     Last updated: {lastUpdated}
//                   </motion.p>
//                 )}
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             CTA — compact gradient block
//         ====================================================== */}
//         <section className="bg-white py-6 sm:py-8">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div
//               className="mx-auto max-w-3xl overflow-hidden rounded-2xl p-6 text-center sm:p-7"
//               style={{
//                 background:
//                   'linear-gradient(135deg, #D4EDEE 0%, #FFF5F7 100%)',
//               }}
//             >
//               <GiSparkles
//                 className="mx-auto mb-2"
//                 size={16}
//                 style={{ color: BRAND }}
//               />
//               <h2
//                 className="text-base font-bold sm:text-lg"
//                 style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
//               >
//                 Have questions about your privacy?
//               </h2>
//               <p
//                 className="mx-auto mt-1 max-w-sm text-xs leading-relaxed"
//                 style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//               >
//                 Our privacy team is here to help you understand how we protect
//                 your data and keep your experience smooth and joyful.
//               </p>

//               <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
//                 <Link
//                   href="/contact"
//                   className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
//                   style={{
//                     backgroundColor: BRAND,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   <FaArrowRight className="h-2.5 w-2.5" />
//                   Contact Privacy Team
//                 </Link>
//                 <Link
//                   href="/products"
//                   className="inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-1.5 text-xs font-semibold transition hover:bg-gray-50"
//                   style={{
//                     color: TEXT_PRIMARY,
//                     borderColor: BORDER,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   <FaShoppingBag
//                     className="h-2.5 w-2.5"
//                     style={{ color: BRAND }}
//                   />
//                   Start Shopping
//                 </Link>
//               </div>

//               <div
//                 className="mt-4 flex items-center justify-center gap-1 text-[10px]"
//                 style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//               >
//                 <FaStar className="h-2.5 w-2.5" style={{ color: '#F59E0B' }} />
//                 Trusted by thousands of happy families in Bangladesh
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// }




'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
  FaUsers,
  FaEye,
  FaLock,
  FaCookie,
  FaExclamationTriangle,
  FaGlobe,
  FaServer,
  FaClock,
  FaListUl,
  FaShoppingBag,
  FaEnvelope,
  FaPhone,
  FaChevronDown,
  FaChevronUp,
  FaHeart,
  FaStar,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// ============================================================
// TOYMART BRAND TOKENS (matched to Terms page)
// ============================================================
const BRAND = '#2f686e';
const BRAND_BLUE = '#3279B7';
const BRAND_LIGHT = '#D4EDEE';
const BRAND_SOFT_BG = '#F8FBFB';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const TEXT_SOFT = '#9ca3af';
const BORDER = '#e5e7eb';

const FONT_HEADING =
  "'Poppins', 'Inter', system-ui, -apple-system, sans-serif";
const FONT_BODY =
  "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

// ============================================================
// ANIMATIONS
// ============================================================
const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.02 },
  },
};

// ============================================================
// ICON MAP
// ============================================================
const ICON_MAP = {
  FaShieldAlt,
  FaShield: FaShieldAlt,
  FaUsers,
  FaEye,
  FaLock,
  FaCookie,
  FaExclamationTriangle,
  FaAlertCircle: FaExclamationTriangle,
  FaGlobe,
  FaServer,
  FaClock,
};

const getIcon = (iconName) => ICON_MAP[iconName] || FaShieldAlt;

// ============================================================
// FALLBACK DATA
// ============================================================
function getDefaultData() {
  return {
    heroTitle: 'Privacy Policy',
    heroDescription:
      'Your trust matters. Here is exactly how we collect, use, and protect your data — in plain English.',
    introText:
      "Welcome to TOY Mart. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, app, or use our services.",
    heroImage: '/images/contact-hero.jpg',
    lastUpdated: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    quickInfo: {
      email: 'privacy@toymart.com',
      phone: '+880 1XXXXXXXXX',
      responseTime: 'Within 24 hours',
    },
    sections: [
      {
        id: 1,
        title: 'Information We Collect',
        icon: 'FaUsers',
        description: 'The types of data we gather when you use TOY Mart.',
        details: [
          'Personal details you give us: name, email, phone, delivery address.',
          'Order history and payment preferences (we never store full card numbers).',
          'Device info, browser type, and pages you visit to help us improve.',
        ],
      },
      {
        id: 2,
        title: 'How We Use Your Data',
        icon: 'FaEye',
        description: 'What we do with the information you share with us.',
        details: [
          'Process orders, deliver products, and provide customer support.',
          'Personalize recommendations and improve your shopping experience.',
          'Send order updates and, only with your consent, marketing messages.',
        ],
      },
      {
        id: 3,
        title: 'Sharing & Disclosure',
        icon: 'FaGlobe',
        description: 'When and why we share information with others.',
        details: [
          'We share delivery details with courier partners to ship your order.',
          'Payment processors receive only what is needed to complete transactions.',
          'We never sell your personal data to third parties — ever.',
        ],
      },
      {
        id: 4,
        title: 'Cookies & Tracking',
        icon: 'FaCookie',
        description: 'How we use cookies and how you can manage them.',
        details: [
          'Essential cookies keep your cart and login session working.',
          'Analytics cookies help us understand how the site is used.',
          'You can control cookies in your browser settings at any time.',
        ],
      },
      {
        id: 5,
        title: 'Data Security',
        icon: 'FaLock',
        description: 'The measures we take to keep your data safe.',
        details: [
          'All data is encrypted in transit using industry-standard TLS.',
          'Access to personal data is restricted to authorized staff only.',
          'We regularly review our security practices and infrastructure.',
        ],
      },
      {
        id: 6,
        title: 'Your Rights',
        icon: 'FaShieldAlt',
        description: 'What you can ask us to do with your data.',
        details: [
          'Request a copy of the personal data we hold about you.',
          'Ask us to correct inaccurate information or delete your account.',
          'Opt out of marketing communications at any time.',
        ],
      },
      {
        id: 7,
        title: 'Data Retention',
        icon: 'FaServer',
        description: 'How long we keep your information.',
        details: [
          'Order records are kept as long as required by Bangladesh tax law.',
          'Account data is deleted within 30 days of a verified deletion request.',
          'Analytics data is aggregated and anonymized after 26 months.',
        ],
      },
      {
        id: 8,
        title: "Children's Privacy",
        icon: 'FaUsers',
        description: 'How we protect the privacy of younger users.',
        details: [
          'TOY Mart is intended for use by adults or with adult supervision.',
          'We do not knowingly collect data from children under 13.',
          'If you believe a child has shared data, contact us and we will remove it.',
        ],
      },
      {
        id: 9,
        title: 'Important Notice',
        icon: 'FaExclamationTriangle',
        description: 'The key takeaway before you start shopping.',
        details: [
          'By using TOY Mart you confirm you have read this Privacy Policy.',
          'If you have questions, our friendly support team is one click away.',
          'This policy is governed by the laws of Bangladesh.',
        ],
      },
    ],
  };
}

// ============================================================
// HELPERS — extract contact info from footer API payload
// ============================================================
function extractContactFromFooter(footerData) {
  if (!footerData?.columns?.length) return null;

  // Same lookup logic your Footer uses:
  const contactColumn =
    footerData.columns.find((c) => c.type === 'contact') ||
    footerData.columns.find((c) =>
      (c.title || '').toLowerCase().includes('contact')
    ) ||
    null;

  const items = contactColumn?.items || [];
  if (!items.length) return null;

  const byType = (t) => items.find((it) => it.type === t)?.value || null;

  return {
    email: byType('email'),
    phone: byType('phone'),
    hours: byType('hours'),
    address: byType('address'),
  };
}

// ============================================================
// COMPONENT
// ============================================================
export default function PrivacyClient() {
  const [privacyData, setPrivacyData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeId, setActiveId] = useState(1);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Footer contact info (email / phone / hours / address)
  const [footerContact, setFooterContact] = useState(null);

  useEffect(() => {
    const fetchPrivacyData = async () => {
      try {
        setIsLoading(true);
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        const response = await fetch(`${apiUrl}/api/privacy`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok)
          throw new Error(`Failed to fetch privacy policy: ${response.status}`);

        const result = await response.json();

        if (result.success && result.data) {
          setPrivacyData(result.data);
          if (result.data.sections?.length > 0) {
            setActiveId(result.data.sections[0].id);
          }
        } else {
          setPrivacyData(getDefaultData());
        }
      } catch (err) {
        console.error('Error fetching privacy policy:', err);
        setPrivacyData(getDefaultData());
      } finally {
        setIsLoading(false);
      }
    };

    // Fetch footer data in parallel and extract contact info
    const fetchFooterContact = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        const res = await fetch(`${apiUrl}/api/footer`);
        if (!res.ok) throw new Error('Failed to fetch footer data');
        const result = await res.json();
        if (result.success && result.data) {
          setFooterContact(extractContactFromFooter(result.data));
        }
      } catch (err) {
        console.error('Error fetching footer contact:', err);
      }
    };

    fetchPrivacyData();
    fetchFooterContact();
  }, []);

  useEffect(() => {
    if (!privacyData?.sections?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section-id');
            if (id) setActiveId(Number(id));
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    privacyData.sections.forEach((section) => {
      const el = document.getElementById(`section-${section.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [privacyData]);

  const handleTocClick = () => setMobileTocOpen(false);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-white -mt-20">
          <div className="text-center">
            <div
              className="mx-auto inline-block h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
              style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
            />
            <p
              className="mt-3 text-sm"
              style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
            >
              Loading privacy policy...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const data = privacyData || getDefaultData();
  const {
    heroTitle,
    heroDescription,
    introText,
    heroImage,
    sections,
    lastUpdated,
    quickInfo,
  } = data;

  // ============================================================
  // QUICK INFO — priority:
  //   1. Footer API (email/phone/hours)   ← source of truth
  //   2. Privacy API quickInfo
  //   3. Hardcoded defaults
  // ============================================================
  const resolvedEmail =
    footerContact?.email || quickInfo?.email || 'privacy@toymart.com';
  const resolvedPhone =
    footerContact?.phone || quickInfo?.phone || '+880 1XXXXXXXXX';
  const resolvedResponseTime =
    footerContact?.hours || quickInfo?.responseTime || 'Within 24 hours';
  const resolvedAddress = footerContact?.address || null;

  const quickInfoItems = [
    {
      icon: <FaEnvelope className="h-3 w-3" />,
      label: 'Email Us',
      value: resolvedEmail,
      link: `mailto:${resolvedEmail}`,
    },
    {
      icon: <FaPhone className="h-3 w-3" />,
      label: 'Hotline Number',
      value: resolvedPhone,
      link: `tel:${resolvedPhone.replace(/\s/g, '')}`,
    },
   
 
 
  ];

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-white">
        {/* ======================================================
            HEADER — background image + left-aligned text
        ====================================================== */}
        <section
          className="relative overflow-hidden border-b border-gray-100 -mt-16"
          style={{
            background: 'linear-gradient(135deg, #2f686e 0%, #3279B7 100%)',
          }}
        >
          <img
            src={heroImage || '/images/contact-hero.jpg'}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.15) 100%)',
            }}
          />

          <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:h-56 sm:w-56" />

          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
              className="flex max-w-2xl flex-col items-start py-10 text-left sm:py-12 md:py-14"
            >
              <span
                className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm"
                style={{ fontFamily: FONT_BODY }}
              >
                <FaShieldAlt className="h-2.5 w-2.5" />
                Privacy Policy
              </span>

              <h1
                className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
                style={{ fontFamily: FONT_HEADING }}
              >
                {heroTitle || 'Privacy Policy'}
              </h1>

              <div className="mt-2 mb-2 flex items-center gap-2">
                <span className="h-px w-8 bg-white/50" />
                <span className="h-1 w-1 rounded-full bg-white" />
                <span className="h-px w-8 bg-white/50" />
              </div>

              <p
                className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm"
                style={{ fontFamily: FONT_BODY }}
              >
                {heroDescription ||
                  'We are committed to protecting your personal data and being transparent about how we use it.'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ======================================================
            BODY — sticky sidebar + content
        ====================================================== */}
        <section
          className="py-6 sm:py-8 lg:py-10"
          style={{ backgroundColor: BRAND_SOFT_BG }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile TOC */}
            {sections?.length > 0 && (
              <div className="mb-4 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left transition hover:bg-gray-50"
                  style={{ borderColor: BORDER }}
                >
                  <span
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                  >
                    <FaListUl className="h-3 w-3" style={{ color: BRAND }} />
                    On this page
                    <span className="text-[10px] font-normal text-gray-400">
                      ({sections.length})
                    </span>
                  </span>
                  {mobileTocOpen ? (
                    <FaChevronUp className="h-3 w-3" style={{ color: BRAND }} />
                  ) : (
                    <FaChevronDown
                      className="h-3 w-3"
                      style={{ color: BRAND }}
                    />
                  )}
                </button>

                {mobileTocOpen && (
                  <nav className="mt-2 overflow-hidden rounded-lg border border-gray-200 bg-white">
                    <ul className="divide-y divide-gray-100">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#section-${section.id}`}
                            onClick={handleTocClick}
                            className="flex items-center gap-2 px-3 py-2 text-xs transition hover:bg-gray-50"
                            style={{
                              fontFamily: FONT_BODY,
                              color:
                                activeId === section.id ? BRAND : TEXT_MUTED,
                              fontWeight:
                                activeId === section.id ? 600 : 400,
                            }}
                          >
                            <span
                              className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded text-[9px] font-bold"
                              style={{
                                backgroundColor:
                                  activeId === section.id
                                    ? BRAND_LIGHT
                                    : '#f3f4f6',
                                color: BRAND,
                              }}
                            >
                              {String(section.id).padStart(2, '0')}
                            </span>
                            <span className="truncate">{section.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            )}

            {/* Desktop layout */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[220px_1fr] lg:gap-10">
              {/* ============ STICKY SIDEBAR ============ */}
              <aside className="hidden lg:block">
                <div className="sticky top-20">
                  <div
                    className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                  >
                    <FaListUl className="h-3 w-3" style={{ color: BRAND }} />
                    On this page
                  </div>

                  <nav className="space-y-0.5 border-l border-gray-200">
                    {sections?.map((section) => {
                      const active = activeId === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#section-${section.id}`}
                          className="-ml-px flex items-center gap-2 border-l-2 py-1.5 pl-2.5 pr-2 text-[12px] transition-colors"
                          style={{
                            fontFamily: FONT_BODY,
                            borderColor: active ? BRAND : 'transparent',
                            color: active ? BRAND : TEXT_MUTED,
                            fontWeight: active ? 600 : 400,
                          }}
                        >
                          <span
                            className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded text-[8px] font-bold"
                            style={{
                              backgroundColor: active
                                ? BRAND_LIGHT
                                : '#f3f4f6',
                              color: active ? BRAND : '#9ca3af',
                            }}
                          >
                            {String(section.id).padStart(2, '0')}
                          </span>
                          <span className="truncate">{section.title}</span>
                        </a>
                      );
                    })}
                  </nav>

                  {/* Quick contact card */}
                  <div
                    className="mt-4 rounded-lg p-3"
                    style={{ backgroundColor: BRAND_LIGHT }}
                  >
                    <div className="mb-1 flex items-center gap-1.5">
                      <FaHeart className="h-3 w-3" style={{ color: BRAND }} />
                      <p
                        className="text-[11px] font-semibold"
                        style={{ color: BRAND, fontFamily: FONT_BODY }}
                      >
                        Privacy questions?
                      </p>
                    </div>
                    <p
                      className="mb-2 text-[11px] leading-relaxed"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                    >
                      Our privacy team responds within 24 hours.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white transition hover:opacity-90"
                      style={{
                        backgroundColor: BRAND,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      Contact Team
                      <FaArrowRight className="h-2 w-2" />
                    </Link>
                  </div>

                  {/* Quick info items — sourced from footer data */}
                  <div className="mt-3 space-y-1.5">
                    {quickInfoItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-md border bg-white px-2 py-1.5 text-[10px]"
                        style={{ borderColor: BORDER, fontFamily: FONT_BODY }}
                      >
                        <span style={{ color: BRAND }}>{item.icon}</span>
                        <span style={{ color: TEXT_MUTED }}>
                          {item.label}:
                        </span>
                        {item.link ? (
                          <a
                            href={item.link}
                            target={item.link.startsWith('http') ? '_blank' : undefined}
                            rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="truncate font-medium hover:underline"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span
                            className="truncate font-medium"
                            style={{ color: TEXT_PRIMARY }}
                          >
                            {item.value}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* ============ CONTENT ============ */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                {/* Intro */}
                <motion.p
                  variants={fadeInUp}
                  className="mb-4 rounded-xl border bg-white p-4 text-[13px] leading-relaxed"
                  style={{
                    borderColor: BORDER,
                    color: TEXT_PRIMARY,
                    fontFamily: FONT_BODY,
                  }}
                >
                  {introText}
                </motion.p>

                {/* Sections */}
                {sections?.map((section) => {
                  const Icon = getIcon(section.icon);
                  return (
                    <motion.div
                      key={section.id}
                      variants={fadeInUp}
                      id={`section-${section.id}`}
                      data-section-id={section.id}
                      className="mb-3 scroll-mt-20 rounded-xl border bg-white p-4 sm:mb-4 sm:p-5"
                      style={{ borderColor: BORDER }}
                    >
                      <div className="mb-2 flex items-start gap-2.5">
                        <div
                          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: BRAND_LIGHT }}
                        >
                          <Icon
                            className="h-3.5 w-3.5"
                            style={{ color: BRAND }}
                          />
                        </div>
                        <div className="flex-1 pt-0.5">
                          <p
                            className="text-[9px] font-semibold uppercase tracking-wider mb-0.5"
                            style={{
                              color: TEXT_SOFT,
                              fontFamily: FONT_BODY,
                            }}
                          >
                            Section {String(section.id).padStart(2, '0')}
                          </p>
                          <h2
                            className="text-base font-bold leading-tight sm:text-lg"
                            style={{
                              color: TEXT_PRIMARY,
                              fontFamily: FONT_HEADING,
                            }}
                          >
                            {section.title}
                          </h2>
                        </div>
                      </div>

                      {section.description && (
                        <p
                          className="mb-2 text-[13px] leading-relaxed"
                          style={{
                            color: TEXT_MUTED,
                            fontFamily: FONT_BODY,
                          }}
                        >
                          {section.description}
                        </p>
                      )}

                      {section.details?.length > 0 && (
                        <ul className="space-y-1.5">
                          {section.details.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[13px] leading-relaxed"
                              style={{
                                color: TEXT_PRIMARY,
                                fontFamily: FONT_BODY,
                              }}
                            >
                              <FaCheckCircle
                                className="mt-0.5 h-3 w-3 flex-shrink-0"
                                style={{ color: BRAND }}
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  );
                })}

                {/* Important Notice */}
                <motion.div
                  variants={fadeInUp}
                  className="mt-1 rounded-xl border p-4 sm:p-5"
                  style={{
                    borderColor: BORDER,
                    background:
                      'linear-gradient(135deg, #FFF7F9 0%, #F4FAFA 100%)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: '#FFF1E5' }}
                    >
                      <FaExclamationTriangle
                        className="h-3.5 w-3.5"
                        style={{ color: '#D97706' }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="mb-1 text-sm font-bold"
                        style={{
                          color: TEXT_PRIMARY,
                          fontFamily: FONT_HEADING,
                        }}
                      >
                        A quick reminder
                      </h3>
                      <p
                        className="text-[13px] leading-relaxed"
                        style={{
                          color: TEXT_MUTED,
                          fontFamily: FONT_BODY,
                        }}
                      >
                        This Privacy Policy is a legal agreement between you and{' '}
                        <b>TOY Mart</b>. By using our platform you confirm
                        you&apos;ve read and agree to how we handle your data.
                        If anything is unclear, reach out — we&apos;re always
                        happy to help.
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold transition hover:opacity-80"
                          style={{
                            color: BRAND,
                            fontFamily: FONT_BODY,
                          }}
                        >
                          Contact Us
                          <FaArrowRight className="h-2 w-2" />
                        </Link>
                        <Link
                          href="/terms"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold transition hover:opacity-80"
                          style={{
                            color: BRAND,
                            fontFamily: FONT_BODY,
                          }}
                        >
                          Terms & Conditions
                          <FaArrowRight className="h-2 w-2" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {lastUpdated && (
                  <motion.p
                    variants={fadeInUp}
                    className="mt-3 text-right text-[10px]"
                    style={{
                      color: TEXT_SOFT,
                      fontFamily: FONT_BODY,
                    }}
                  >
                    Last updated: {lastUpdated}
                  </motion.p>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ======================================================
            CTA — compact gradient block
        ====================================================== */}
        <section className="bg-white py-6 sm:py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="mx-auto max-w-3xl overflow-hidden rounded-2xl p-6 text-center sm:p-7"
              style={{
                background:
                  'linear-gradient(135deg, #D4EDEE 0%, #FFF5F7 100%)',
              }}
            >
              <GiSparkles
                className="mx-auto mb-2"
                size={16}
                style={{ color: BRAND }}
              />
              <h2
                className="text-base font-bold sm:text-lg"
                style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
              >
                Have questions about your privacy?
              </h2>
              <p
                className="mx-auto mt-1 max-w-sm text-xs leading-relaxed"
                style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
              >
                Our privacy team is here to help you understand how we protect
                your data and keep your experience smooth and joyful.
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
                  style={{
                    backgroundColor: BRAND,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <FaArrowRight className="h-2.5 w-2.5" />
                  Contact Privacy Team
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-1.5 text-xs font-semibold transition hover:bg-gray-50"
                  style={{
                    color: TEXT_PRIMARY,
                    borderColor: BORDER,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <FaShoppingBag
                    className="h-2.5 w-2.5"
                    style={{ color: BRAND }}
                  />
                  Start Shopping
                </Link>
              </div>

              <div
                className="mt-4 flex items-center justify-center gap-1 text-[10px]"
                style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
              >
                <FaStar className="h-2.5 w-2.5" style={{ color: '#F59E0B' }} />
                Trusted by thousands of happy families in Bangladesh
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}