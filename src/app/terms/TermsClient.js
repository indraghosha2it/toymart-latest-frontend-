
// 'use client';

// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import { useEffect, useState } from 'react';
// import {
//   FaCheckCircle,
//   FaArrowRight,
//   FaFileContract,
//   FaUserShield,
//   FaCreditCard,
//   FaTruck,
//   FaShoppingBag,
//   FaHands,
//   FaLock,
//   FaExclamationTriangle,
//   FaBalanceScale,
//   FaListUl,
//   FaChevronDown,
//   FaChevronUp,
// } from 'react-icons/fa';
// import { GiSparkles } from 'react-icons/gi';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';

// // ============================================================
// // FONTS & COLORS — Nishita's Collection
// // ============================================================

// const BRAND = '#CC1D34';
// const BG_PRIMARY = '#f7f4ef';
// const BG_SOFT = '#edf1ea';
// const TEXT_PRIMARY = '#29362f';
// const TEXT_MUTED = '#687169';
// const TEXT_SOFT = '#7e897e';

// const FONT_SERIF = "Georgia, 'Times New Roman', serif";
// const FONT_BODY = "'Inter', system-ui, sans-serif";

// // ============================================================
// // ANIMATIONS
// // ============================================================

// const fadeInUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
// };

// const fadeInLeft = {
//   hidden: { opacity: 0, x: -40 },
//   visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.08, delayChildren: 0.05 },
//   },
// };

// // ============================================================
// // ICON MAP
// // ============================================================

// const ICON_MAP = {
//   FaFileContract,
//   FaShoppingBag,
//   FaCreditCard,
//   FaTruck,
//   FaHands,
//   FaUserShield,
//   FaLock,
//   FaBalanceScale,
//   FaExclamationTriangle,
// };

// const getIcon = (iconName) => ICON_MAP[iconName] || FaFileContract;

// // ============================================================
// // COMPONENT
// // ============================================================

// export default function TermsPage() {
//   const [termsData, setTermsData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeId, setActiveId] = useState(1);
//   const [mobileTocOpen, setMobileTocOpen] = useState(false);

//   useEffect(() => {
//     const fetchTermsData = async () => {
//       try {
//         setIsLoading(true);
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//         const response = await fetch(`${apiUrl}/api/terms`, {
//           method: 'GET',
//           headers: { 'Content-Type': 'application/json' },
//         });

//         if (!response.ok) throw new Error(`Failed to fetch terms: ${response.status}`);

//         const result = await response.json();

//         if (result.success && result.data) {
//           setTermsData(result.data);
//           if (result.data.sections?.length > 0) {
//             setActiveId(result.data.sections[0].id);
//           }
//         } else {
//           setTermsData(getDefaultData());
//         }
//       } catch (err) {
//         console.error('Error fetching terms:', err);
//         setTermsData(getDefaultData());
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchTermsData();
//   }, []);

//   const getDefaultData = () => ({
//     heroTitle: 'Terms & Conditions',
//     heroDescription:
//       'Please read these terms carefully before using our website and services.',
//     introText:
//       "Welcome to Nishita's Collection. These Terms & Conditions govern your use of our website and services.",
//     heroImage: '/images/contact-hero.jpg',
//     ctaImage: '/images/cta-bg.jpg',
//     lastUpdated: new Date().toLocaleDateString('en-US', {
//       month: 'long', day: 'numeric', year: 'numeric',
//     }),
//     sections: [],
//   });

//   // ----------------------------------------------------------
//   // TOC active-section tracker (same logic as working green page)
//   // ----------------------------------------------------------
//   useEffect(() => {
//     if (!termsData?.sections) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const id = entry.target.getAttribute('data-section-id');
//             if (id) setActiveId(Number(id));
//           }
//         });
//       },
//       { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
//     );

//     termsData.sections.forEach((section) => {
//       const el = document.getElementById(`section-${section.id}`);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [termsData]);

//   const handleTocClick = () => setMobileTocOpen(false);

//   if (isLoading) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-screen items-center justify-center bg-[#f7f4ef] -mt-20">
//           <div className="text-center">
//             <div className="mx-auto inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#7e897e] border-t-transparent" />
//             <p className="mt-3 text-sm text-[#687169]" style={{ fontFamily: FONT_BODY }}>
//               Loading...
//             </p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   const data = termsData || getDefaultData();
//   const { heroTitle, heroDescription, introText, heroImage, ctaImage, sections, lastUpdated } = data;

//   return (
//     <>
//       <Navbar />

//       {/* ⚠️ NOTE: NO `overflow-hidden` on <main> — that would break the sticky sidebar */}
//       <main className="relative min-h-screen bg-[#f7f4ef]">

//         {/* ======================================================
//             HERO
//         ====================================================== */}
//         <section className="relative overflow-hidden bg-[#f7f4ef] -mt-16">
//           <div className="absolute inset-0">
//             <div
//               className="absolute inset-0 bg-cover bg-center"
//               style={{ backgroundImage: `url('${heroImage || '/images/contact-hero.jpg'}')` }}
//             />
//             <div className="absolute inset-0 bg-black/10" />
//             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/75 to-transparent" />
//           </div>

//           <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl sm:h-72 sm:w-72" />

//           <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={fadeInLeft}
//               className="mx-auto flex min-h-[180px] max-w-2xl flex-col items-center py-8 text-center sm:min-h-[220px] sm:py-12 md:min-h-[260px] md:py-16"
//             >
//               <div className="mb-2 flex items-center justify-center gap-2 sm:mb-3">
//                 <span className="h-px w-6 bg-white/70 sm:w-8" />
//                 <span
//                   className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/85 sm:text-[10px] md:text-xs"
//                   style={{ fontFamily: FONT_BODY }}
//                 >
//                   Legal Agreement
//                 </span>
//                 <span className="h-px w-6 bg-white/70 sm:w-8" />
//               </div>

//               <h1
//                 className="text-2xl leading-[1.05] font-normal text-white sm:text-3xl md:text-4xl lg:text-5xl"
//                 style={{ fontFamily: FONT_SERIF }}
//               >
//                 {heroTitle || 'Terms & Conditions'}
//               </h1>

//               <div className="mt-3 mb-2 flex items-center justify-center gap-2 sm:mt-4 sm:mb-3">
//                 <span className="h-px w-10 bg-white/50 sm:w-14" />
//                 <span className="h-1 w-1 rounded-full bg-white" />
//                 <span className="h-px w-10 bg-white/50 sm:w-14" />
//               </div>

//               <p
//                 className="mx-auto max-w-lg text-[10px] leading-5 text-white/90 sm:text-[11px] sm:leading-6 md:text-xs md:leading-7"
//                 style={{ fontFamily: FONT_BODY }}
//               >
//                 {heroDescription || 'Please read these terms carefully before using our website and services.'}
//               </p>
//             </motion.div>
//           </div>
//         </section>

//         {/* ======================================================
//             BODY — TOC + Content
//         ====================================================== */}
//         <section className="py-8 sm:py-10 lg:py-16" style={{ backgroundColor: BG_PRIMARY }}>
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">

//             {/* Mobile TOC */}
//             {sections?.length > 0 && (
//               <div className="mb-6 lg:hidden">
//                 <button
//                   type="button"
//                   onClick={() => setMobileTocOpen((v) => !v)}
//                   className="flex w-full items-center justify-between rounded-xl border border-[#e2ddd4] bg-white px-4 py-3 text-left transition-colors hover:bg-[#f0f5ed]"
//                 >
//                   <span
//                     className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                   >
//                     <FaListUl className="h-3.5 w-3.5" style={{ color: BRAND }} />
//                     On this page
//                     <span className="text-xs font-normal text-gray-400">
//                       ({sections.length})
//                     </span>
//                   </span>
//                   {mobileTocOpen ? (
//                     <FaChevronUp className="h-3.5 w-3.5" style={{ color: BRAND }} />
//                   ) : (
//                     <FaChevronDown className="h-3.5 w-3.5" style={{ color: BRAND }} />
//                   )}
//                 </button>

//                 {mobileTocOpen && (
//                   <nav className="mt-2 overflow-hidden rounded-xl border border-[#e2ddd4] bg-white">
//                     <ul className="divide-y divide-[#e2ddd4]">
//                       {sections.map((section) => (
//                         <li key={section.id}>
//                           <a
//                             href={`#section-${section.id}`}
//                             onClick={handleTocClick}
//                             className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-[#f0f5ed]"
//                             style={{
//                               fontFamily: FONT_BODY,
//                               color: activeId === section.id ? BRAND : TEXT_MUTED,
//                               fontWeight: activeId === section.id ? 500 : 400,
//                             }}
//                           >
//                             <span
//                               className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded border border-[#e2ddd4] text-[10px] font-semibold"
//                               style={{ color: BRAND }}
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

//             {/* Grid: sticky sidebar (desktop) + content */}
//             <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[240px_1fr] lg:gap-14">

//               {/* Desktop sticky sidebar */}
//               <aside className="hidden lg:block">
//                 <div className="sticky top-28">
//                   <div
//                     className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                   >
//                     <FaListUl className="h-3.5 w-3.5" style={{ color: BRAND }} />
//                     On this page
//                   </div>
//                   <nav className="space-y-1 border-l border-[#e2ddd4]">
//                     {sections?.map((section) => (
//                       <a
//                         key={section.id}
//                         href={`#section-${section.id}`}
//                         className="block -ml-px border-l py-1.5 pl-4 pr-2 text-sm transition-colors"
//                         style={{
//                           fontFamily: FONT_BODY,
//                           borderColor: activeId === section.id ? BRAND : 'transparent',
//                           color: activeId === section.id ? BRAND : TEXT_MUTED,
//                           fontWeight: activeId === section.id ? 500 : 400,
//                         }}
//                       >
//                         {String(section.id).padStart(2, '0')}. {section.title}
//                       </a>
//                     ))}
//                   </nav>
//                 </div>
//               </aside>

//               {/* Content */}
//               <motion.div
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 variants={staggerContainer}
//               >
//                 <motion.p
//                   variants={fadeInUp}
//                   className="mb-6 border-b border-[#e2ddd4] pb-6 text-xs leading-relaxed sm:mb-8 sm:pb-8 sm:text-sm lg:text-base"
//                   style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                 >
//                   {introText}
//                 </motion.p>

//                 {sections?.map((section) => {
//                   const Icon = getIcon(section.icon);
//                   return (
//                     <motion.div
//                       key={section.id}
//                       variants={fadeInUp}
//                       id={`section-${section.id}`}
//                       data-section-id={section.id}
//                       className="mb-8 scroll-mt-24 sm:mb-10 lg:mb-12 lg:scroll-mt-28"
//                     >
//                       <div className="mb-3 flex items-start gap-2.5 sm:mb-4 sm:gap-3 lg:gap-4">
//                         <div
//                           className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-[#e2ddd4] bg-white text-[10px] font-semibold sm:h-9 sm:w-9 sm:text-xs"
//                           style={{ color: BRAND, fontFamily: FONT_BODY }}
//                         >
//                           {String(section.id).padStart(2, '0')}
//                         </div>
//                         <div className="flex-1 pt-1">
//                           <h2
//                             className="flex items-start gap-2 text-base font-normal leading-tight sm:text-lg lg:text-xl"
//                             style={{ color: TEXT_PRIMARY, fontFamily: FONT_SERIF }}
//                           >
//                             <Icon
//                               className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 sm:h-4 sm:w-4"
//                               style={{ color: BRAND }}
//                             />
//                             {section.title}
//                           </h2>
//                         </div>
//                       </div>

//                       <div className="pl-10 sm:pl-12">
//                         <p
//                           className="mb-3 text-xs leading-relaxed sm:mb-4 sm:text-sm lg:text-base"
//                           style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                         >
//                           {section.description}
//                         </p>

//                         <ul className="space-y-2 sm:space-y-2.5">
//                           {section.details?.map((detail, idx) => (
//                             <li
//                               key={idx}
//                               className="flex items-start gap-2 text-xs leading-relaxed sm:gap-2.5 sm:text-sm"
//                               style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                             >
//                               <FaCheckCircle
//                                 className="mt-0.5 h-3 w-3 flex-shrink-0 sm:h-3.5 sm:w-3.5"
//                                 style={{ color: BRAND }}
//                               />
//                               <span>{detail}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>

//                       <div className="mt-6 border-t border-[#e2ddd4] sm:mt-8" />
//                     </motion.div>
//                   );
//                 })}

//                 {/* Important Notice */}
//                 <motion.div
//                   variants={fadeInUp}
//                   className="mt-4 rounded-xl border border-[#e2ddd4] bg-white p-5 shadow-sm sm:p-6 lg:p-8"
//                 >
//                   <div className="flex items-start gap-3 sm:gap-4">
//                     <div
//                       className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9"
//                       style={{ backgroundColor: BG_SOFT }}
//                     >
//                       <FaExclamationTriangle
//                         className="h-3.5 w-3.5 sm:h-4 sm:w-4"
//                         style={{ color: BRAND }}
//                       />
//                     </div>
//                     <div className="min-w-0">
//                       <h3
//                         className="mb-2 text-sm font-normal sm:text-base"
//                         style={{ color: TEXT_PRIMARY, fontFamily: FONT_SERIF }}
//                       >
//                         Important Notice
//                       </h3>
//                       <p
//                         className="text-xs leading-relaxed sm:text-sm"
//                         style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                       >
//                         These Terms & Conditions are a legal agreement between you and
//                         Nishita's Collection. By using our Platform, you acknowledge that you have
//                         read, understood, and agree to be bound by these Terms. If you have any
//                         questions, please contact our support team.
//                       </p>
//                       <div className="mt-3 flex flex-wrap gap-4 sm:mt-4 sm:gap-5">
//                         <Link
//                           href="/contact"
//                           className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
//                           style={{ color: BRAND, fontFamily: FONT_BODY }}
//                         >
//                           Contact Us
//                           <FaArrowRight className="h-3 w-3" />
//                         </Link>
//                         <Link
//                           href="/privacy"
//                           className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
//                           style={{ color: BRAND, fontFamily: FONT_BODY }}
//                         >
//                           Privacy Policy
//                           <FaArrowRight className="h-3 w-3" />
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {lastUpdated && (
//                   <motion.p
//                     variants={fadeInUp}
//                     className="mt-5 text-right text-[10px] sm:mt-6 sm:text-xs"
//                     style={{ color: TEXT_SOFT, fontFamily: FONT_BODY }}
//                   >
//                     Last Updated: {lastUpdated}
//                   </motion.p>
//                 )}
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             CTA
//         ====================================================== */}
//         <section className="relative overflow-hidden">
//           <div className="relative min-h-[200px] sm:min-h-[240px] md:min-h-[280px]">
//             {ctaImage && (
//               <img
//                 src={ctaImage}
//                 alt="Have questions"
//                 className="absolute inset-0 h-full w-full object-cover"
//               />
//             )}

//             <div className="absolute inset-0 bg-[#F1EFE3]/75" />

//             <div className="relative z-10 flex min-h-[200px] items-center justify-center px-4 text-center sm:min-h-[240px] sm:px-5 md:min-h-[280px]">
//               <div className="max-w-xl" style={{ color: TEXT_PRIMARY }}>
//                 <GiSparkles
//                   className="mx-auto mb-2.5 opacity-70 sm:mb-3"
//                   size={18}
//                   strokeWidth={1.2}
//                   style={{ color: BRAND }}
//                 />
//                 <h2
//                   className="text-xl sm:text-2xl md:text-3xl"
//                   style={{ fontFamily: FONT_SERIF }}
//                 >
//                   Have Questions About Our Terms?
//                 </h2>
//                 <p
//                   className="mx-auto mt-2.5 max-w-md text-[11px] leading-5 sm:mt-3 sm:text-xs md:text-sm"
//                   style={{ color: '#5a6660', fontFamily: FONT_BODY }}
//                 >
//                   Our team is here to help you understand our policies and ensure your
//                   experience is seamless.
//                 </p>

//                 <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
//                   <Link
//                     href="/contact"
//                     className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium text-white transition hover:opacity-90 sm:px-5 sm:py-2.5"
//                     style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     <FaArrowRight className="h-3 w-3" />
//                     Contact Support
//                   </Link>
//                   <Link
//                     href="/products"
//                     className="inline-flex items-center gap-2 rounded-full border border-[#29362f]/25 px-4 py-2 text-[11px] font-medium transition hover:bg-[#29362f]/5 sm:px-5 sm:py-2.5"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                   >
//                     <FaShoppingBag className="h-3 w-3" />
//                     Start Shopping
//                   </Link>
//                 </div>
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
  FaFileContract,
  FaUserShield,
  FaCreditCard,
  FaTruck,
  FaShoppingBag,
  FaHands,
  FaLock,
  FaExclamationTriangle,
  FaBalanceScale,
  FaListUl,
  FaChevronDown,
  FaChevronUp,
  FaHeart,
  FaStar,
} from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// ============================================================
// TOYMART BRAND TOKENS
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
  FaFileContract,
  FaShoppingBag,
  FaCreditCard,
  FaTruck,
  FaHands,
  FaUserShield,
  FaLock,
  FaBalanceScale,
  FaExclamationTriangle,
};

const getIcon = (iconName) => ICON_MAP[iconName] || FaFileContract;

// ============================================================
// FALLBACK DATA
// ============================================================
function getDefaultData() {
  return {
    heroTitle: 'Terms & Conditions',
    heroDescription:
      'Plain-English terms — no legalese, no surprises. Just how we work together.',
    introText:
      "Welcome to TOY Mart! By using our website, app, or services you agree to these Terms & Conditions. We've kept them short and friendly — because legal stuff shouldn't feel scary.",
    heroImage: '/images/contact-hero.jpg',
    lastUpdated: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    sections: [
      {
        id: 1,
        title: 'Introduction',
        icon: 'FaFileContract',
        description: 'Quick overview of who we are and what these terms cover.',
        details: [
          'These terms apply to all visitors, shoppers, and registered users of TOY Mart.',
          'By browsing our site you accept these terms in full.',
          "We may update these terms occasionally — you'll always find the latest version here.",
        ],
      },
      {
        id: 2,
        title: 'Your Account',
        icon: 'FaUserShield',
        description: 'How your account works and what we expect from each other.',
        details: [
          'Keep your login details safe — never share your password.',
          'Provide accurate info (email, phone, address) so we can reach you.',
          'You are responsible for all activity under your account.',
        ],
      },
      {
        id: 3,
        title: 'Orders & Payments',
        icon: 'FaCreditCard',
        description: 'How placing an order and paying for it works.',
        details: [
          'All prices are in Bangladeshi Taka (৳) and include applicable taxes.',
          'We accept bKash, Nagad, Rocket, Visa, Mastercard, and Cash on Delivery.',
          'Order confirmation does not guarantee acceptance — acceptance happens when we ship.',
        ],
      },
      {
        id: 4,
        title: 'Shipping & Delivery',
        icon: 'FaTruck',
        description: 'When and how your toys will reach you.',
        details: [
          'Typical delivery: 1–3 business days in Dhaka, 3–7 days outside Dhaka.',
          'Delays from weather or strikes can happen — we will always inform you.',
          'Please double-check your delivery address — shipped orders cannot be redirected for free.',
        ],
      },
      {
        id: 5,
        title: 'Returns & Refunds',
        icon: 'FaShoppingBag',
        description: "If something isn't right, here's how to fix it.",
        details: [
          'Return most items within 7 days of delivery if unused and in original packaging.',
          'Refunds to online payments arrive within 5–10 business days after inspection.',
          'Hygiene-sensitive items cannot be returned — this is marked on the product page.',
        ],
      },
      {
        id: 6,
        title: 'Using Our Site Fairly',
        icon: 'FaHands',
        description: 'A few simple rules so everyone has a great experience.',
        details: [
          "Please don't scrape our data, post fake reviews, or attempt to hack our systems.",
          'Reviews must be honest, respectful, and free of offensive content.',
          'Accounts that violate these rules may be suspended or terminated.',
        ],
      },
      {
        id: 7,
        title: 'Privacy & Security',
        icon: 'FaLock',
        description: 'How we protect your data and your trust.',
        details: [
          'Your personal information is protected using industry-standard security.',
          'We never sell your data to third parties.',
          'See our Privacy Policy for full details on data collection and your rights.',
        ],
      },
      {
        id: 8,
        title: 'Liability Limits',
        icon: 'FaBalanceScale',
        description: 'What we are and are not responsible for.',
        details: [
          'We are not liable for indirect damages (e.g., lost profits, lost time).',
          'Our maximum liability for any purchase equals what you paid for that product.',
          'Your statutory rights as a consumer are always protected by law.',
        ],
      },
      {
        id: 9,
        title: 'Important Notice',
        icon: 'FaExclamationTriangle',
        description: 'The key takeaway before you start shopping.',
        details: [
          'By using TOY Mart you confirm you have read and accepted these Terms.',
          'If you have questions, our friendly support team is one click away.',
          'These terms are governed by the laws of Bangladesh.',
        ],
      },
    ],
  };
}

// ============================================================
// COMPONENT
// ============================================================
export default function TermsPage() {
  const [termsData, setTermsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeId, setActiveId] = useState(1);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const fetchTermsData = async () => {
      try {
        setIsLoading(true);
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        const response = await fetch(`${apiUrl}/api/terms`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok)
          throw new Error(`Failed to fetch terms: ${response.status}`);

        const result = await response.json();

        if (result.success && result.data) {
          setTermsData(result.data);
          if (result.data.sections?.length > 0) {
            setActiveId(result.data.sections[0].id);
          }
        } else {
          setTermsData(getDefaultData());
        }
      } catch (err) {
        console.error('Error fetching terms:', err);
        setTermsData(getDefaultData());
      } finally {
        setIsLoading(false);
      }
    };

    fetchTermsData();
  }, []);

  useEffect(() => {
    if (!termsData?.sections?.length) return;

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

    termsData.sections.forEach((section) => {
      const el = document.getElementById(`section-${section.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [termsData]);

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
              Loading...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const data = termsData || getDefaultData();
  const {
    heroTitle,
    heroDescription,
    introText,
    heroImage,
    sections,
    lastUpdated,
  } = data;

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
            // Fallback gradient shows if the image fails to load
            background:
              'linear-gradient(135deg, #2f686e 0%, #3279B7 100%)',
          }}
        >
          {/* Background image layer */}
          <img
            src={heroImage || '/images/contact-hero.jpg'}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
            onError={(e) => {
              // If image fails, hide it — the gradient fallback shows through
              e.currentTarget.style.display = 'none';
            }}
          />

          {/* Overlay — dark on left, lighter on right for readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.15) 100%)',
            }}
          />

          {/* Subtle decorative glow */}
          <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:h-56 sm:w-56" />

          {/* Content — left-aligned */}
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
              className="flex max-w-2xl flex-col items-start py-10 text-left sm:py-12 md:py-14"
            >
              {/* Pill */}
              <span
                className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm"
                style={{ fontFamily: FONT_BODY }}
              >
                <FaFileContract className="h-2.5 w-2.5" />
                Legal Agreement
              </span>

              {/* Title */}
              <h1
                className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
                style={{ fontFamily: FONT_HEADING }}
              >
                {heroTitle || 'Terms & Conditions'}
              </h1>

              {/* Divider */}
              <div className="mt-2 mb-2 flex items-center gap-2">
                <span className="h-px w-8 bg-white/50" />
                <span className="h-1 w-1 rounded-full bg-white" />
                <span className="h-px w-8 bg-white/50" />
              </div>

              {/* Description */}
              <p
                className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm"
                style={{ fontFamily: FONT_BODY }}
              >
                {heroDescription ||
                  'Plain-English terms so you always know where you stand.'}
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
                    <FaListUl
                      className="h-3 w-3"
                      style={{ color: BRAND }}
                    />
                    On this page
                    <span className="text-[10px] font-normal text-gray-400">
                      ({sections.length})
                    </span>
                  </span>
                  {mobileTocOpen ? (
                    <FaChevronUp
                      className="h-3 w-3"
                      style={{ color: BRAND }}
                    />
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
                    <FaListUl
                      className="h-3 w-3"
                      style={{ color: BRAND }}
                    />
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

                  {/* Sidebar CTA */}
                  <div
                    className="mt-4 rounded-lg p-3"
                    style={{ backgroundColor: BRAND_LIGHT }}
                  >
                    <div className="mb-1 flex items-center gap-1.5">
                      <FaHeart
                        className="h-3 w-3"
                        style={{ color: BRAND }}
                      />
                      <p
                        className="text-[11px] font-semibold"
                        style={{ color: BRAND, fontFamily: FONT_BODY }}
                      >
                        Need a hand?
                      </p>
                    </div>
                    <p
                      className="mb-2 text-[11px] leading-relaxed"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                    >
                      Our team loves helping out — reach us anytime.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white transition hover:opacity-90"
                      style={{
                        backgroundColor: BRAND,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      Contact Support
                      <FaArrowRight className="h-2 w-2" />
                    </Link>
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
                        These Terms & Conditions are a legal agreement between
                        you and <b>TOY Mart</b>. By using our platform you
                        confirm you&apos;ve read and agree to them. If anything
                        is unclear, reach out — we&apos;re always happy to help.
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
                          href="/privacy"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold transition hover:opacity-80"
                          style={{
                            color: BRAND,
                            fontFamily: FONT_BODY,
                          }}
                        >
                          Privacy Policy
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
                Have questions about our terms?
              </h2>
              <p
                className="mx-auto mt-1 max-w-sm text-xs leading-relaxed"
                style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
              >
                We&apos;re here to help you understand our policies and make
                sure your experience is smooth and joyful.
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
                  Contact Support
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