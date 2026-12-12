



// 'use client';

// import { motion, AnimatePresence } from 'framer-motion';
// import Link from 'next/link';
// import { useEffect, useState } from 'react';
// import {
//   FaMapMarkerAlt,
//   FaPhone,
//   FaEnvelope,
//   FaClock,
//   FaArrowRight,
//   FaCheckCircle,
//   FaChevronDown,
//   FaTruck,
//   FaBoxOpen,
//   FaCreditCard,
//   FaUndoAlt,
//   FaShieldAlt,
//   FaBoxes,
//   FaPaperPlane,
//   FaLock,
//   FaStar,
//   FaHeart,
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaPinterestP,
//   FaTiktok,
//   FaTwitter,
//   FaLinkedinIn,
//   FaSnapchat,
//   FaTelegram,
//   FaGithub,
//   FaViber,
//   FaFacebookMessenger,
//   FaQuestionCircle,
// } from 'react-icons/fa';
// import { GiSparkles } from 'react-icons/gi';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';

// // ============================================================
// // TOYMART BRAND TOKENS
// // ============================================================
// const BRAND = '#2f686e';
// const BRAND_LIGHT = '#D4EDEE';
// const BRAND_SOFT_BG = '#F8FBFB';
// const PEACH_GLOW = '#FFEEE1';
// const MINT_GLOW = '#D0FAE7';
// const SUNNY_GLOW = '#FFF1BA';
// const SKY_GLOW = '#E6F4FA';
// const SKY_DEEP = '#D4EFF7';
// const SKY_FORM = '#EFF8FC';
// const TEXT_PRIMARY = '#1f2937';
// const TEXT_MUTED = '#6b7280';
// const TEXT_SOFT = '#9ca3af';
// const BORDER = '#e5e7eb';

// const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
// const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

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
// const fadeInRight = {
//   hidden: { opacity: 0, x: 14 },
//   visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
// };

// // ============================================================
// // ICON MAPS
// // ============================================================
// const SOCIAL_ICON_MAP = {
//   facebook: FaFacebookF,
//   instagram: FaInstagram,
//   youtube: FaYoutube,
//   pinterest: FaPinterestP,
//   tiktok: FaTiktok,
//   x: FaTwitter,
//   twitter: FaTwitter,
//   linkedin: FaLinkedinIn,
//   snapchat: FaSnapchat,
//   telegram: FaTelegram,
//   github: FaGithub,
//   viber: FaViber,
//   messenger: FaFacebookMessenger,
// };

// const FAQ_ICON_MAP = {
//   FaTruck,
//   FaBoxOpen,
//   FaCreditCard,
//   FaUndoAlt,
//   FaShieldAlt,
//   FaBoxes,
//   FaQuestionCircle,
// };

// const FAQ_COLOR_MAP = {
//   peach: { bg: PEACH_GLOW, iconColor: BRAND },
//   mint: { bg: MINT_GLOW, iconColor: '#406657' },
//   sunny: { bg: SUNNY_GLOW, iconColor: '#5B4E00' },
// };

// // ============================================================
// // HELPERS — footer fallback
// // ============================================================
// function extractContactFromFooter(footerData) {
//   if (!footerData?.columns?.length) return null;
//   const contactColumn =
//     footerData.columns.find((c) => c.type === 'contact') ||
//     footerData.columns.find((c) =>
//       (c.title || '').toLowerCase().includes('contact')
//     ) ||
//     null;
//   const items = contactColumn?.items || [];
//   if (!items.length) return null;
//   const byType = (t) => items.find((it) => it.type === t)?.value || null;
//   return {
//     email: byType('email'),
//     phone: byType('phone'),
//     hours: byType('hours'),
//     address: byType('address'),
//   };
// }

// function extractSocialFromFooter(footerData) {
//   if (!footerData?.columns?.length) return [];
//   const col = footerData.columns.find(
//     (c) => c.type === 'support' || c.type === 'social'
//   );
//   return (col?.socialLinks || []).filter((l) => l.active);
// }

// // ============================================================
// // DEFAULT FALLBACKS
// // ============================================================
// const DEFAULT_HERO = {
//   rightImage: '/images/contact-hero.jpg',
//   badge: "We're here to help!",
//   title: "Let's Talk,",
//   highlightText: "Let's Play!",
//   description:
//     "Have a question about your little one's favorite toy? Need help with an order? We're always just a message away!",
//   primaryButtonText: 'Contact Us',
//   primaryButtonLink: '#contact-form',
//   secondaryButtonText: 'Explore Toys',
//   secondaryButtonLink: '/products',
//   trustBadge1: 'Parent-Trusted',
//   trustBadge2: 'Bangladesh-Wide Delivery',
// };

// const DEFAULT_CONTACT = {
//   address: 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh',
//   phone: '01747-708644',
//   email: 'support@toymart.com',
//   hours: 'Always Open • 24/7 Online Ordering',
// };

// const DEFAULT_FAQS = [
//   {
//     icon: 'FaTruck',
//     color: 'peach',
//     q: 'How long does delivery take?',
//     a: 'Inside Dhaka, most orders are delivered within 24 to 48 hours. Nationwide deliveries across Bangladesh typically arrive in 3 to 5 business days.',
//   },
//   {
//     icon: 'FaBoxOpen',
//     color: 'mint',
//     q: 'How can I track my order?',
//     a: 'Once your toy parcel ships, we send an SMS and email with your Order ID and live courier tracking link.',
//   },
//   {
//     icon: 'FaCreditCard',
//     color: 'sunny',
//     q: 'What payment methods do you accept?',
//     a: 'We accept Cash on Delivery (COD), bKash, Nagad, Rocket, and Visa/Mastercard debit or credit cards through our secure checkout.',
//   },
// ];

// const DEFAULT_CTA = {
//   badge: "Let's make playtime magical",
//   title: 'Let the Fun Begin!',
//   description:
//     'Discover amazing toys, create beautiful memories and bring endless smiles to your little ones — one joyful box at a time.',
//   primaryButtonText: 'Explore Our Toys',
//   primaryButtonLink: '/products',
//   secondaryButtonText: 'Talk to Us',
//   secondaryButtonLink: '#contact-form',
// };

// const DEFAULT_FORM = {
//   title: "We'd Love to Hear From You!",
//   description: "Fill in the form and we'll get back to you within 24 hours.",
//   successMessage: "Thank you! We'll get back to you within 24 hours.",
// };

// const DEFAULT_MAP = {
//   title: 'Come Find Us!',
//   embedCode: '',
// };

// // ============================================================
// // MAIN COMPONENT
// // ============================================================
// export default function ContactClient() {
//   const [data, setData] = useState(null);
//   const [openFaq, setOpenFaq] = useState(0);

//   useEffect(() => {
//     const fetchAll = async () => {
//       const apiUrl =
//         process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

//       // Fetch contact + footer in parallel (footer used as fallback)
//       const [contactRes, footerRes] = await Promise.allSettled([
//         fetch(`${apiUrl}/api/contact`).then((r) => r.json()),
//         fetch(`${apiUrl}/api/footer`).then((r) => r.json()),
//       ]);

//       const contact =
//         contactRes.status === 'fulfilled' &&
//         contactRes.value?.success &&
//         contactRes.value?.data
//           ? contactRes.value.data
//           : null;

//       const footer =
//         footerRes.status === 'fulfilled' &&
//         footerRes.value?.success &&
//         footerRes.value?.data
//           ? footerRes.value.data
//           : null;

//       // Build final resolved data with fallback priority:
//       //   1. Contact API
//       //   2. Footer API (contact info + socials only)
//       //   3. Hardcoded defaults
//       const footerContact = extractContactFromFooter(footer);
//       const footerSocials = extractSocialFromFooter(footer);

//       const hero = { ...DEFAULT_HERO, ...(contact?.hero || {}) };

//       const contactInfo = {
//         address:
//           contact?.contactInfo?.address ||
//           footerContact?.address ||
//           DEFAULT_CONTACT.address,
//         phone:
//           contact?.contactInfo?.phone ||
//           footerContact?.phone ||
//           DEFAULT_CONTACT.phone,
//         email:
//           contact?.contactInfo?.email ||
//           footerContact?.email ||
//           DEFAULT_CONTACT.email,
//         hours:
//           contact?.contactInfo?.hours ||
//           footerContact?.hours ||
//           DEFAULT_CONTACT.hours,
//       };

//       const socialLinks =
//         (contact?.socialLinks?.length ? contact.socialLinks : null) ||
//         footerSocials ||
//         [];

//       const map = { ...DEFAULT_MAP, ...(contact?.map || {}) };
//       const cta = { ...DEFAULT_CTA, ...(contact?.cta || {}) };
//       const form = { ...DEFAULT_FORM, ...(contact?.form || {}) };

//       const faqs =
//         contact?.faqs?.length ? contact.faqs : DEFAULT_FAQS;

//       setData({ hero, contactInfo, socialLinks, map, cta, form, faqs });
//     };

//     fetchAll();
//   }, []);

//   // Simple loading state
//   if (!data) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-screen items-center justify-center bg-white -mt-16">
//           <div className="text-center">
//             <div
//               className="mx-auto inline-block h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
//               style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
//             />
//             <p
//               className="mt-3 text-sm"
//               style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//             >
//               Loading contact page...
//             </p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   const { hero, contactInfo, socialLinks, map, cta, form, faqs } = data;

//   return (
//     <>
//       <Navbar />

//       <main className="relative min-h-screen bg-white">
//         {/* ======================================================
//             HERO
//         ====================================================== */}
//         <section
//           className="relative overflow-hidden -mt-16"
//           style={{
//             background: `linear-gradient(180deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 55%, #F0FAFF 100%)`,
//           }}
//         >
//           {/* Floating decorations */}
//           <div
//             className="pointer-events-none absolute inset-0 mx-auto max-w-7xl"
//             aria-hidden="true"
//           >
//             <svg
//               className="absolute left-10 top-4 hidden h-12 w-20 sm:block"
//               viewBox="0 0 96 56"
//               fill="rgba(255,255,255,0.95)"
//               style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
//             >
//               <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
//             </svg>
//             <svg
//               className="absolute right-16 top-10 hidden h-10 w-16 md:block"
//               viewBox="0 0 96 56"
//               fill="rgba(255,255,255,0.85)"
//               style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
//             >
//               <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
//             </svg>
//             <svg
//               className="absolute left-1/2 top-6 h-7 w-7"
//               viewBox="0 0 24 24"
//               fill={SUNNY_GLOW}
//               style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
//             >
//               <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
//             </svg>
//             <svg
//               className="absolute right-12 top-4 hidden h-16 w-10 md:block"
//               viewBox="0 0 48 80"
//               fill="none"
//               style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
//             >
//               <ellipse cx="24" cy="24" rx="18" ry="22" fill={MINT_GLOW} opacity="0.7" />
//               <ellipse cx="24" cy="24" rx="18" ry="22" stroke="#406657" strokeWidth="2.5" />
//               <path d="M24 46 L21 51 L27 51 Z" fill="#406657" />
//               <path d="M24 51 Q28 62 22 76" stroke="#406657" strokeWidth="2" strokeLinecap="round" />
//             </svg>
//             <div className="absolute bottom-6 left-8 hidden -rotate-6 gap-1 lg:flex">
//               {['T', 'O', 'Y'].map((letter, i) => (
//                 <div
//                   key={letter}
//                   className="flex h-8 w-8 items-center justify-center rounded-md border-2 shadow-sm"
//                   style={{
//                     backgroundColor: [MINT_GLOW, SUNNY_GLOW, '#FFFFFF'][i],
//                     borderColor: ['#40665766', '#5B4E0066', `${BRAND}4D`][i],
//                   }}
//                 >
//                   <span
//                     className="text-sm font-bold"
//                     style={{
//                       color: [BRAND, '#5B4E00', BRAND][i],
//                       fontFamily: FONT_HEADING,
//                     }}
//                   >
//                     {letter}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 items-center gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
//               {/* Left */}
//               <motion.div
//                 initial="hidden"
//                 animate="visible"
//                 variants={fadeInLeft}
//                 className="flex flex-col items-start gap-3 lg:col-span-6"
//               >
//                 <span
//                   className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider shadow-sm -rotate-1"
//                   style={{
//                     color: BRAND,
//                     borderColor: `${BRAND}66`,
//                     fontFamily: FONT_BODY,
//                   }}
//                 >
//                   <FaStar className="h-2.5 w-2.5" style={{ color: '#DCBF00' }} />
//                   {hero.badge}
//                 </span>

//                 <h1
//                   className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl"
//                   style={{ fontFamily: FONT_HEADING }}
//                 >
//                   {hero.title}{' '}
//                   <span
//                     className="inline-block rounded-md px-2 py-0.5 -rotate-1 shadow-sm"
//                     style={{ backgroundColor: SUNNY_GLOW, color: '#5B4E00' }}
//                   >
//                     {hero.highlightText}
//                   </span>
//                 </h1>

//                 <p
//                   className="max-w-xl text-[13px] leading-relaxed sm:text-sm"
//                   style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                 >
//                   {hero.description}
//                 </p>

//                 <div className="flex flex-wrap items-center gap-2 pt-1">
//                   {hero.primaryButtonText && (
//                     <Link
//                       href={hero.primaryButtonLink || '#contact-form'}
//                       className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 px-5 py-2 text-[13px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
//                       style={{
//                         backgroundColor: BRAND,
//                         borderColor: BRAND,
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       {hero.primaryButtonText}
//                     </Link>
//                   )}
//                   {hero.secondaryButtonText && (
//                     <Link
//                       href={hero.secondaryButtonLink || '/products'}
//                       className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 bg-white px-5 py-2 text-[13px] font-semibold shadow-sm transition hover:-translate-y-0.5"
//                       style={{
//                         color: '#406657',
//                         borderColor: '#4066574D',
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       {hero.secondaryButtonText}
//                     </Link>
//                   )}
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2 pt-1">
//                   {hero.trustBadge1 && (
//                     <span
//                       className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
//                       style={{
//                         backgroundColor: 'rgba(255,255,255,0.85)',
//                         color: TEXT_MUTED,
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       <FaCheckCircle className="h-2.5 w-2.5" style={{ color: '#406657' }} />
//                       {hero.trustBadge1}
//                     </span>
//                   )}
//                   {hero.trustBadge2 && (
//                     <span
//                       className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
//                       style={{
//                         backgroundColor: 'rgba(255,255,255,0.85)',
//                         color: TEXT_MUTED,
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       <FaTruck className="h-2.5 w-2.5" style={{ color: BRAND }} />
//                       {hero.trustBadge2}
//                     </span>
//                   )}
//                 </div>
//               </motion.div>

//               {/* Right — image */}
//               <div className="relative flex justify-center lg:col-span-6">
//                 <div className="relative w-full max-w-sm lg:max-w-md">
//                   <div className="relative flex items-center justify-center">
//                     {hero.rightImage && (
//                       <img
//                         src={hero.rightImage}
//                         alt="Contact hero"
//                         className="w-full max-h-[220px] object-contain sm:max-h-[260px] md:max-h-[300px]"
//                         onError={(e) => {
//                           e.currentTarget.style.display = 'none';
//                         }}
//                       />
//                     )}

//                     {/* Floating support pill */}
//                     <div
//                       className="absolute -bottom-1 left-0 hidden items-center gap-2 rounded-lg border bg-white px-2.5 py-1.5 shadow-lg sm:flex"
//                       style={{ borderColor: BORDER }}
//                     >
//                       <div
//                         className="flex h-7 w-7 items-center justify-center rounded-md"
//                         style={{ backgroundColor: MINT_GLOW, color: '#406657' }}
//                       >
//                         <FaHeart className="h-3 w-3" />
//                       </div>
//                       <div className="flex flex-col">
//                         <span className="text-[9px]" style={{ color: TEXT_MUTED }}>
//                           Parent Support
//                         </span>
//                         <span
//                           className="text-[11px] font-semibold"
//                           style={{ color: TEXT_PRIMARY }}
//                         >
//                           Fast &amp; Friendly
//                         </span>
//                       </div>
//                     </div>

//                     {/* Floating star */}
//                     <div
//                       className="absolute -top-1 right-0 hidden h-10 w-10 items-center justify-center rounded-full border-4 bg-white shadow-lg sm:flex"
//                       style={{
//                         borderColor: SUNNY_GLOW,
//                         animation: 'floatSlow 5.2s ease-in-out infinite',
//                       }}
//                       aria-hidden="true"
//                     >
//                       <FaStar className="h-3.5 w-3.5" style={{ color: '#DCBF00' }} />
//                     </div>

//                     {/* Floating heart */}
//                     <div
//                       className="absolute right-2 top-1/2 hidden h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md md:flex"
//                       style={{
//                         backgroundColor: PEACH_GLOW,
//                         animation: 'floatSlow 4.8s ease-in-out infinite',
//                       }}
//                       aria-hidden="true"
//                     >
//                       <FaHeart className="h-2.5 w-2.5" style={{ color: BRAND }} />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Cloud wave */}
//           <div
//             className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none text-white"
//             aria-hidden="true"
//           >
//             <svg
//               className="h-6 w-full md:h-8"
//               viewBox="0 0 1440 80"
//               preserveAspectRatio="none"
//               fill="currentColor"
//             >
//               <path d="M0,48 C180,90 360,10 540,48 C720,86 900,12 1080,48 C1260,84 1350,36 1440,48 L1440,80 L0,80 Z" />
//             </svg>
//           </div>
//         </section>

//         {/* ======================================================
//             FORM + CONTACT INFO
//         ====================================================== */}
//         <section
//           id="contact-form"
//           className="scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12"
//         >
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 lg:grid-cols-[7fr_5fr] lg:gap-10">
//               <ContactFormSection form={form} />

//               {/* RIGHT — CONTACT INFO */}
//               <motion.aside
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 variants={fadeInRight}
//                 className="flex flex-col gap-4"
//               >
//                 <div>
//                   <h2
//                     className="text-xl font-bold sm:text-2xl"
//                     style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//                   >
//                     Contact Information
//                   </h2>
//                   <p
//                     className="mt-1.5 text-[13px] leading-relaxed"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     Reach us through any of these channels — our team is always
//                     happy to help.
//                   </p>
//                 </div>

//                 <div className="flex flex-col gap-2.5">
//                   <ContactInfoCard
//                     icon={FaMapMarkerAlt}
//                     title="Visit Our Store"
//                     value={contactInfo.address}
//                     hint="Get Directions"
//                     link={`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`}
//                     bg="#E6F4FA"
//                     iconColor={BRAND}
//                   />
//                   <ContactInfoCard
//                     icon={FaPhone}
//                     title="Call Us"
//                     value={contactInfo.phone}
//                     hint="Tap to call"
//                     link={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
//                     bg="#EAFBF2"
//                     iconColor="#406657"
//                   />
//                   <ContactInfoCard
//                     icon={FaEnvelope}
//                     title="Email Us"
//                     value={contactInfo.email}
//                     hint="Send a message"
//                     link={`mailto:${contactInfo.email}`}
//                     bg="#FFFBE6"
//                     iconColor="#5B4E00"
//                   />
//                   <ContactInfoCard
//                     icon={FaClock}
//                     title="Working Hours"
//                     value={contactInfo.hours}
//                     hint="Ready to assist"
//                     link={null}
//                     bg="#FFF4EA"
//                     iconColor={BRAND}
//                   />
//                 </div>

//                 {socialLinks.length > 0 && (
//                   <div className="mt-1">
//                     <p
//                       className="mb-2 text-[11px] font-semibold uppercase tracking-wider"
//                       style={{ color: TEXT_SOFT, fontFamily: FONT_BODY }}
//                     >
//                       Follow Us
//                     </p>
//                     <div className="flex flex-wrap gap-2">
//                       {socialLinks.map((s, i) => {
//                         const Icon =
//                           SOCIAL_ICON_MAP[(s.platform || '').toLowerCase()];
//                         if (!Icon) return null;
//                         return (
//                           <a
//                             key={s.platform || i}
//                             href={s.url || '#'}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             aria-label={s.platform}
//                             className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//                             style={{ backgroundColor: BRAND }}
//                           >
//                             <Icon className="h-3 w-3" />
//                           </a>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}
//               </motion.aside>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             MAP
//         ====================================================== */}
//         <MapSection
//           title={map.title}
//           embedCode={map.embedCode}
//           address={contactInfo.address}
//           phone={contactInfo.phone}
//           hours={contactInfo.hours}
//         />

//         {/* ======================================================
//             FAQ
//         ====================================================== */}
//         {faqs.length > 0 && (
//           <section
//             className="py-8 sm:py-10 lg:py-12"
//             style={{ backgroundColor: BRAND_SOFT_BG }}
//           >
//             <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
//               <div className="mb-6 text-center">
//                 <h2
//                   className="text-xl font-bold sm:text-2xl"
//                   style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//                 >
//                   Got Questions? We&apos;ve Got Answers!
//                 </h2>
//                 <p
//                   className="mx-auto mt-2 max-w-xl text-[13px] leading-relaxed"
//                   style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                 >
//                   Quick answers for parents about delivery, tracking, payments,
//                   and toy returns across Bangladesh.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 {faqs.map((faq, idx) => {
//                   const Icon = FAQ_ICON_MAP[faq.icon] || FaQuestionCircle;
//                   const colors =
//                     FAQ_COLOR_MAP[faq.color] || FAQ_COLOR_MAP.peach;
//                   const isOpen = openFaq === idx;
//                   return (
//                     <div
//                       key={idx}
//                       className="overflow-hidden rounded-xl border bg-white"
//                       style={{ borderColor: BORDER }}
//                     >
//                       <button
//                         type="button"
//                         onClick={() => setOpenFaq(isOpen ? -1 : idx)}
//                         className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-gray-50"
//                         aria-expanded={isOpen}
//                       >
//                         <div className="flex items-center gap-3">
//                           <div
//                             className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full"
//                             style={{
//                               backgroundColor: colors.bg,
//                               color: colors.iconColor,
//                             }}
//                           >
//                             <Icon className="h-3.5 w-3.5" />
//                           </div>
//                           <span
//                             className="text-[13px] font-semibold"
//                             style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                           >
//                             {faq.q}
//                           </span>
//                         </div>
//                         <FaChevronDown
//                           className="h-3 w-3 flex-shrink-0 transition-transform"
//                           style={{
//                             color: BRAND,
//                             transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                           }}
//                         />
//                       </button>
//                       {isOpen && (
//                         <div className="px-4 pb-4 pl-16">
//                           <p
//                             className="text-[13px] leading-relaxed"
//                             style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                           >
//                             {faq.a}
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* ======================================================
//             CTA
//         ====================================================== */}
//         <section className="bg-white py-8 sm:py-10 lg:py-12">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div
//               className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-7 shadow-xl sm:p-10"
//               style={{
//                 background: `linear-gradient(135deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 45%, #C9E9F4 100%)`,
//               }}
//             >
//               <div className="pointer-events-none absolute inset-0" aria-hidden="true">
//                 <FaStar
//                   className="absolute left-6 top-6 h-5 w-5"
//                   style={{
//                     color: SUNNY_GLOW,
//                     animation: 'floatSlow 4s ease-in-out infinite',
//                   }}
//                 />
//                 <FaStar
//                   className="absolute right-8 top-10 h-4 w-4"
//                   style={{
//                     color: '#DCBF00',
//                     animation: 'floatSlow 5.5s ease-in-out infinite',
//                   }}
//                 />
//                 <FaHeart
//                   className="absolute bottom-6 left-10 h-4 w-4"
//                   style={{
//                     color: '#406657',
//                     opacity: 0.4,
//                     animation: 'floatSlow 6s ease-in-out infinite',
//                   }}
//                 />
//                 <GiSparkles
//                   className="absolute bottom-8 right-8 h-6 w-6"
//                   style={{
//                     color: BRAND,
//                     opacity: 0.5,
//                     animation: 'floatSlow 4.8s ease-in-out infinite',
//                   }}
//                 />
//                 <div
//                   className="absolute -left-12 -top-12 h-32 w-32 rounded-full blur-2xl"
//                   style={{ backgroundColor: MINT_GLOW, opacity: 0.55 }}
//                 />
//                 <div
//                   className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full blur-2xl"
//                   style={{ backgroundColor: SUNNY_GLOW, opacity: 0.55 }}
//                 />
//               </div>

//               <div className="relative flex flex-col items-center gap-3 text-center">
//                 {cta.badge && (
//                   <div
//                     className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
//                     style={{ color: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     <GiSparkles className="h-3 w-3" />
//                     {cta.badge}
//                   </div>
//                 )}

//                 <h2
//                   className="text-xl font-extrabold leading-tight sm:text-2xl md:text-3xl"
//                   style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//                 >
//                   {cta.title}
//                 </h2>
//                 {cta.description && (
//                   <p
//                     className="max-w-md text-[13px] leading-relaxed sm:text-sm"
//                     style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//                   >
//                     {cta.description}
//                   </p>
//                 )}

//                 <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
//                   {cta.primaryButtonText && (
//                     <Link
//                       href={cta.primaryButtonLink || '/products'}
//                       className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
//                       style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//                     >
//                       {cta.primaryButtonText}
//                       <FaArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
//                     </Link>
//                   )}
//                   {cta.secondaryButtonText && (
//                     <Link
//                       href={cta.secondaryButtonLink || '#contact-form'}
//                       className="inline-flex items-center gap-2 rounded-full border-2 bg-white px-6 py-3 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
//                       style={{
//                         color: TEXT_PRIMARY,
//                         borderColor: `${BRAND}4D`,
//                         fontFamily: FONT_BODY,
//                       }}
//                     >
//                       <FaEnvelope className="h-3 w-3" style={{ color: BRAND }} />
//                       {cta.secondaryButtonText}
//                     </Link>
//                   )}
//                 </div>

//                 <div
//                   className="mt-1 flex items-center gap-1.5 text-[10px]"
//                   style={{ color: TEXT_MUTED }}
//                 >
//                   <FaStar className="h-2.5 w-2.5" style={{ color: '#DCBF00' }} />
//                   Trusted by thousands of happy families in Bangladesh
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

// // ============================================================
// // CONTACT INFO CARD
// // ============================================================
// function ContactInfoCard({ icon: Icon, title, value, hint, link, bg, iconColor }) {
//   const Wrapper = link ? 'a' : 'div';
//   const wrapperProps = link
//     ? {
//         href: link,
//         target: link.startsWith('http') ? '_blank' : undefined,
//         rel: link.startsWith('http') ? 'noopener noreferrer' : undefined,
//       }
//     : {};

//   return (
//     <Wrapper
//       {...wrapperProps}
//       className="group flex items-start gap-3 rounded-xl border p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//       style={{ borderColor: `${iconColor}26`, backgroundColor: bg }}
//     >
//       <div
//         className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-sm"
//         style={{ color: iconColor }}
//       >
//         <Icon className="h-4 w-4" />
//       </div>
//       <div className="min-w-0 flex-1">
//         <p
//           className="text-[13px] font-bold"
//           style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//         >
//           {title}
//         </p>
//         <p
//           className="mt-0.5 break-words text-[12px] leading-snug"
//           style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//         >
//           {value}
//         </p>
//         {hint && (
//           <p
//             className="mt-1 flex items-center gap-1 text-[10px] font-semibold"
//             style={{ color: iconColor, fontFamily: FONT_BODY }}
//           >
//             {hint}
//             {link && (
//               <FaArrowRight className="h-2 w-2 transition group-hover:translate-x-0.5" />
//             )}
//           </p>
//         )}
//       </div>
//     </Wrapper>
//   );
// }

// // ============================================================
// // CONTACT FORM
// // ============================================================
// function ContactFormSection({ form }) {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: '',
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formStatus, setFormStatus] = useState({
//     submitted: false,
//     success: false,
//     message: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setFormStatus({ submitted: true, success: false, message: 'Sending...' });
//     setIsSubmitting(true);

//     try {
//       const apiUrl =
//         process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/contact`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           name: formData.name,
//           email: formData.email,
//           phone: formData.phone,
//           subject: formData.subject || 'General Inquiry',
//           message: formData.message,
//         }),
//       });

//       const data = await response.json();

//       if (response.ok && data.success) {
//         setFormStatus({
//           submitted: true,
//           success: true,
//           message: data.message || form.successMessage,
//         });
//         setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

//         setTimeout(() => {
//           setFormStatus({ submitted: false, success: false, message: '' });
//         }, 5000);
//       } else {
//         throw new Error(data.error || 'Failed to send message');
//       }
//     } catch (error) {
//       console.error('Contact form error:', error);
//       setFormStatus({
//         submitted: true,
//         success: false,
//         message:
//           error.message || 'Failed to send message. Please try again later.',
//       });
//       setTimeout(() => {
//         setFormStatus({ submitted: false, success: false, message: '' });
//       }, 5000);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <motion.div
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       variants={fadeInUp}
//       className="rounded-2xl border p-5 shadow-sm sm:p-6"
//       style={{
//         borderColor: `${BRAND}1A`,
//         backgroundColor: SKY_FORM,
//       }}
//     >
//       <h2
//         className="text-xl font-bold sm:text-2xl"
//         style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//       >
//         {form.title}
//       </h2>
//       <p
//         className="mt-1.5 text-[13px] leading-relaxed"
//         style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//       >
//         {form.description}
//       </p>

//       <AnimatePresence mode="wait">
//         {formStatus.submitted && formStatus.success ? (
//           <motion.div
//             key="success"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.95 }}
//             className="mt-5 rounded-xl border p-5 text-center"
//             style={{ borderColor: '#4066574D', backgroundColor: MINT_GLOW }}
//           >
//             <div
//               className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full"
//               style={{ backgroundColor: '#FFFFFF99' }}
//             >
//               <FaCheckCircle className="h-7 w-7" style={{ color: '#406657' }} />
//             </div>
//             <h3
//               className="mb-1 text-base font-bold"
//               style={{ color: '#1F3D32', fontFamily: FONT_HEADING }}
//             >
//               Message Sent!
//             </h3>
//             <p
//               className="mb-4 text-[12px] leading-relaxed"
//               style={{ color: '#406657', fontFamily: FONT_BODY }}
//             >
//               {formStatus.message}
//             </p>
//             <button
//               onClick={() =>
//                 setFormStatus({ submitted: false, success: false, message: '' })
//               }
//               className="text-[11px] font-semibold hover:underline"
//               style={{ color: BRAND, fontFamily: FONT_BODY }}
//             >
//               Send Another Message →
//             </button>
//           </motion.div>
//         ) : (
//           <form
//             key="form"
//             onSubmit={handleSubmit}
//             className="mt-4 flex flex-col gap-3"
//           >
//             <PillInput
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               placeholder="Your Full Name"
//             />

//             <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
//               <PillInput
//                 type="tel"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 placeholder="Phone Number"
//               />
//               <PillInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 placeholder="Your Email"
//               />
//             </div>

//             <PillInput
//               type="text"
//               name="subject"
//               value={formData.subject}
//               onChange={handleChange}
//               placeholder="Subject (optional)"
//             />

//             <textarea
//               name="message"
//               value={formData.message}
//               onChange={handleChange}
//               required
//               rows="5"
//               placeholder="Message"
//               className="w-full resize-none rounded-2xl border bg-white px-4 py-3 text-[13px] outline-none transition sm:px-5 sm:py-4 sm:text-sm"
//               style={{
//                 borderColor: BORDER,
//                 color: TEXT_PRIMARY,
//                 fontFamily: FONT_BODY,
//               }}
//               onFocus={(e) => {
//                 e.currentTarget.style.borderColor = BRAND;
//                 e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND_LIGHT}`;
//               }}
//               onBlur={(e) => {
//                 e.currentTarget.style.borderColor = BORDER;
//                 e.currentTarget.style.boxShadow = 'none';
//               }}
//             />

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:h-12 sm:text-sm"
//               style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//             >
//               {isSubmitting ? (
//                 <>
//                   <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                   Sending...
//                 </>
//               ) : (
//                 <>
//                   Send My Message
//                   <FaPaperPlane className="h-3 w-3" />
//                 </>
//               )}
//             </button>

//             <p
//               className="flex items-center justify-center gap-1.5 text-[10px]"
//               style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//             >
//               <FaLock className="h-2.5 w-2.5" style={{ color: '#406657' }} />
//               Your information is safe with us.
//             </p>

//             {formStatus.submitted &&
//               !formStatus.success &&
//               formStatus.message !== 'Sending...' && (
//                 <motion.div
//                   initial={{ opacity: 0, y: -5 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="rounded-xl border p-3 text-center"
//                   style={{ borderColor: '#BA1A1A4D', backgroundColor: '#FFDAD6' }}
//                 >
//                   <p
//                     className="text-[11px]"
//                     style={{ color: '#BA1A1A', fontFamily: FONT_BODY }}
//                   >
//                     {formStatus.message}
//                   </p>
//                 </motion.div>
//               )}
//           </form>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }

// function PillInput({ type, name, value, onChange, required, placeholder }) {
//   return (
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       placeholder={placeholder}
//       className="h-11 w-full rounded-full border bg-white px-4 text-[13px] outline-none transition sm:h-12 sm:px-5 sm:text-sm"
//       style={{
//         borderColor: BORDER,
//         color: TEXT_PRIMARY,
//         fontFamily: FONT_BODY,
//       }}
//       onFocus={(e) => {
//         e.currentTarget.style.borderColor = BRAND;
//         e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND_LIGHT}`;
//       }}
//       onBlur={(e) => {
//         e.currentTarget.style.borderColor = BORDER;
//         e.currentTarget.style.boxShadow = 'none';
//       }}
//     />
//   );
// }

// // ============================================================
// // MAP — uses API embedCode if available, else stylized fallback
// // ============================================================
// function MapSection({ title, embedCode, address, phone, hours }) {
//   // Extract src from iframe code or use raw URL
//   let mapSrc = embedCode || '';
//   if (mapSrc.includes('src="')) {
//     const m = mapSrc.match(/src="([^"]+)"/);
//     if (m && m[1]) mapSrc = m[1];
//   }
//   const hasValidMap = mapSrc.startsWith('http');

//   return (
//     <section
//       id="find-store"
//       className="scroll-mt-24 py-8 sm:py-10 lg:py-12"
//       style={{ backgroundColor: SKY_GLOW }}
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="mx-auto mb-6 max-w-xl text-center">
//           <h2
//             className="text-xl font-bold sm:text-2xl"
//             style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//           >
//             {title || 'Come Find Us!'}
//           </h2>
//           <p
//             className="mt-2 text-[13px] leading-relaxed"
//             style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//           >
//             We&apos;d love to welcome you to our little world of toys.
//           </p>
//         </div>

//         <div
//           className="mx-auto grid max-w-6xl grid-cols-1 gap-4 overflow-hidden rounded-2xl border bg-white p-3 shadow-sm lg:grid-cols-[9fr_3fr]"
//           style={{ borderColor: BORDER }}
//         >
//           <div
//             className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-xl border"
//             style={{ backgroundColor: `${MINT_GLOW}66`, borderColor: BORDER }}
//           >
//             {hasValidMap ? (
//               <iframe
//                 title={title || 'Store Location'}
//                 src={mapSrc}
//                 className="absolute inset-0 h-full w-full border-0"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//               />
//             ) : (
//               // Stylized fallback map (matches design when no embed is set)
//               <>
//                 <svg
//                   className="absolute inset-0 h-full w-full opacity-70"
//                   viewBox="0 0 800 450"
//                   preserveAspectRatio="xMidYMid slice"
//                   aria-hidden="true"
//                 >
//                   <rect width="800" height="450" fill="none" />
//                   <path d="M0 120 Q 220 140 400 90 T 800 130" stroke="#FFFFFF" strokeWidth="18" fill="none" />
//                   <path d="M0 300 Q 300 260 520 330 T 800 280" stroke="#FFFFFF" strokeWidth="14" fill="none" />
//                   <path d="M180 0 Q 210 220 160 450" stroke="#FFFFFF" strokeWidth="16" fill="none" />
//                   <path d="M560 0 Q 530 200 600 450" stroke="#FFFFFF" strokeWidth="12" fill="none" />
//                   <circle cx="380" cy="215" r="85" fill={SKY_DEEP} opacity="0.8" />
//                 </svg>

//                 <div className="relative z-10 flex flex-col items-center gap-2">
//                   <div
//                     className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 shadow-lg"
//                     style={{ borderColor: BORDER }}
//                   >
//                     <div
//                       className="flex h-8 w-8 items-center justify-center rounded-md"
//                       style={{ backgroundColor: BRAND_LIGHT, color: BRAND }}
//                     >
//                       <FaMapMarkerAlt className="h-3 w-3" />
//                     </div>
//                     <div className="flex flex-col">
//                       <span
//                         className="text-[11px] font-semibold"
//                         style={{ color: TEXT_PRIMARY }}
//                       >
//                         Toy Mart Flagship Store
//                       </span>
//                       <span className="text-[10px]" style={{ color: TEXT_MUTED }}>
//                         {address}
//                       </span>
//                     </div>
//                   </div>
//                   <div
//                     className="flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg"
//                     style={{ backgroundColor: BRAND }}
//                   >
//                     <FaMapMarkerAlt className="h-4 w-4" />
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>

//           <div
//             className="flex flex-col justify-between gap-4 rounded-xl border bg-white p-5"
//             style={{ borderColor: BORDER }}
//           >
//             <div className="flex flex-col gap-4">
//               <h3
//                 className="text-sm font-bold"
//                 style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//               >
//                 Store Details
//               </h3>
//               <DetailRow icon={FaMapMarkerAlt} iconColor={BRAND} label="Store Address" value={address} />
//               <DetailRow icon={FaPhone} iconColor="#406657" label="Phone Number" value={phone} />
//               <DetailRow icon={FaClock} iconColor="#5B4E00" label="Business Hours" value={hours} />
//             </div>

//             <a
//               href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
//               style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//             >
//               <FaMapMarkerAlt className="h-3 w-3" />
//               Get Directions
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function DetailRow({ icon: Icon, iconColor, label, value }) {
//   return (
//     <div className="flex items-start gap-2.5">
//       <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" style={{ color: iconColor }} />
//       <div className="flex flex-col">
//         <span
//           className="text-[10px] font-semibold uppercase tracking-wider"
//           style={{ color: TEXT_SOFT, fontFamily: FONT_BODY }}
//         >
//           {label}
//         </span>
//         <span
//           className="text-[12px] leading-snug"
//           style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//         >
//           {value}
//         </span>
//       </div>
//     </div>
//   );
// }





'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaTruck,
  FaBoxOpen,
  FaCreditCard,
  FaUndoAlt,
  FaShieldAlt,
  FaBoxes,
  FaPaperPlane,
  FaLock,
  FaStar,
  FaHeart,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
  FaTiktok,
  FaTwitter,
  FaLinkedinIn,
  FaSnapchat,
  FaTelegram,
  FaGithub,
  FaViber,
  FaFacebookMessenger,
  FaQuestionCircle,
} from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// ============================================================
// TOYMART BRAND TOKENS
// ============================================================
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const BRAND_SOFT_BG = '#F8FBFB';
const PEACH_GLOW = '#FFEEE1';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const SKY_DEEP = '#D4EFF7';
const SKY_FORM = '#EFF8FC';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const TEXT_SOFT = '#9ca3af';
const BORDER = '#e5e7eb';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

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
const fadeInRight = {
  hidden: { opacity: 0, x: 14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// ============================================================
// ICON MAPS
// ============================================================
const SOCIAL_ICON_MAP = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  pinterest: FaPinterestP,
  tiktok: FaTiktok,
  x: FaTwitter,
  twitter: FaTwitter,
  linkedin: FaLinkedinIn,
  snapchat: FaSnapchat,
  telegram: FaTelegram,
  github: FaGithub,
  viber: FaViber,
  messenger: FaFacebookMessenger,
};

const FAQ_ICON_MAP = {
  FaTruck,
  FaBoxOpen,
  FaCreditCard,
  FaUndoAlt,
  FaShieldAlt,
  FaBoxes,
  FaQuestionCircle,
};

const FAQ_COLOR_MAP = {
  peach: { bg: PEACH_GLOW, iconColor: BRAND },
  mint: { bg: MINT_GLOW, iconColor: '#406657' },
  sunny: { bg: SUNNY_GLOW, iconColor: '#5B4E00' },
};

// ============================================================
// HELPERS — footer fallback
// ============================================================
function extractContactFromFooter(footerData) {
  if (!footerData?.columns?.length) return null;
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

function extractSocialFromFooter(footerData) {
  if (!footerData?.columns?.length) return [];
  const col = footerData.columns.find(
    (c) => c.type === 'support' || c.type === 'social'
  );
  return (col?.socialLinks || []).filter((l) => l.active);
}

// ============================================================
// DEFAULT FALLBACKS
// ============================================================
const DEFAULT_HERO = {
  rightImage: '/images/contact-hero.jpg',
  badge: "We're here to help!",
  title: "Let's Talk,",
  highlightText: "Let's Play!",
  description:
    "Have a question about your little one's favorite toy? Need help with an order? We're always just a message away!",
  primaryButtonText: 'Contact Us',
  primaryButtonLink: '#contact-form',
  secondaryButtonText: 'Explore Toys',
  secondaryButtonLink: '/products',
  trustBadge1: 'Parent-Trusted',
  trustBadge2: 'Bangladesh-Wide Delivery',
};

const DEFAULT_CONTACT = {
  address: 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh',
  phone: '01747-708644',
  email: 'support@toymart.com',
  hours: 'Always Open • 24/7 Online Ordering',
};

const DEFAULT_FAQS = [
  {
    icon: 'FaTruck',
    color: 'peach',
    q: 'How long does delivery take?',
    a: 'Inside Dhaka, most orders are delivered within 24 to 48 hours. Nationwide deliveries across Bangladesh typically arrive in 3 to 5 business days.',
  },
  {
    icon: 'FaBoxOpen',
    color: 'mint',
    q: 'How can I track my order?',
    a: 'Once your toy parcel ships, we send an SMS and email with your Order ID and live courier tracking link.',
  },
  {
    icon: 'FaCreditCard',
    color: 'sunny',
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD), bKash, Nagad, Rocket, and Visa/Mastercard debit or credit cards through our secure checkout.',
  },
];

const DEFAULT_CTA = {
  badge: "Let's make playtime magical",
  title: 'Let the Fun Begin!',
  description:
    'Discover amazing toys, create beautiful memories and bring endless smiles to your little ones — one joyful box at a time.',
  primaryButtonText: 'Explore Our Toys',
  primaryButtonLink: '/products',
  secondaryButtonText: 'Talk to Us',
  secondaryButtonLink: '#contact-form',
};

const DEFAULT_FORM = {
  title: "We'd Love to Hear From You!",
  description: "Fill in the form and we'll get back to you within 24 hours.",
  successMessage: "Thank you! We'll get back to you within 24 hours.",
};

const DEFAULT_MAP = {
  title: 'Come Find Us!',
  embedCode: '',
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function ContactClient() {
  const [data, setData] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const fetchAll = async () => {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

      const [contactRes, footerRes] = await Promise.allSettled([
        fetch(`${apiUrl}/api/contact`).then((r) => r.json()),
        fetch(`${apiUrl}/api/footer`).then((r) => r.json()),
      ]);

      const contact =
        contactRes.status === 'fulfilled' &&
        contactRes.value?.success &&
        contactRes.value?.data
          ? contactRes.value.data
          : null;

      const footer =
        footerRes.status === 'fulfilled' &&
        footerRes.value?.success &&
        footerRes.value?.data
          ? footerRes.value.data
          : null;

      const footerContact = extractContactFromFooter(footer);
      const footerSocials = extractSocialFromFooter(footer);

      const hero = { ...DEFAULT_HERO, ...(contact?.hero || {}) };

      const contactInfo = {
        address:
          contact?.contactInfo?.address ||
          footerContact?.address ||
          DEFAULT_CONTACT.address,
        phone:
          contact?.contactInfo?.phone ||
          footerContact?.phone ||
          DEFAULT_CONTACT.phone,
        email:
          contact?.contactInfo?.email ||
          footerContact?.email ||
          DEFAULT_CONTACT.email,
        hours:
          contact?.contactInfo?.hours ||
          footerContact?.hours ||
          DEFAULT_CONTACT.hours,
      };

      const socialLinks =
        (contact?.socialLinks?.length ? contact.socialLinks : null) ||
        footerSocials ||
        [];

      const map = { ...DEFAULT_MAP, ...(contact?.map || {}) };
      const cta = { ...DEFAULT_CTA, ...(contact?.cta || {}) };
      const form = { ...DEFAULT_FORM, ...(contact?.form || {}) };

      const faqs =
        contact?.faqs?.length ? contact.faqs : DEFAULT_FAQS;

      setData({ hero, contactInfo, socialLinks, map, cta, form, faqs });
    };

    fetchAll();
  }, []);

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-white -mt-16">
          <div className="text-center">
            <div
              className="mx-auto inline-block h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
              style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
            />
            <p
              className="mt-3 text-sm"
              style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
            >
              Loading contact page...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const { hero, contactInfo, socialLinks, map, cta, form, faqs } = data;

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-white">
        {/* ======================================================
            HERO — text left / image right at ALL breakpoints
        ====================================================== */}
        <section
          className="relative overflow-hidden -mt-16"
          style={{
            background: `linear-gradient(180deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 55%, #F0FAFF 100%)`,
          }}
        >
          {/* Floating decorations */}
          <div
            className="pointer-events-none absolute inset-0 mx-auto max-w-7xl"
            aria-hidden="true"
          >
            <svg
              className="absolute left-4 top-3 h-8 w-14 sm:left-10 sm:top-4 sm:h-12 sm:w-20"
              viewBox="0 0 96 56"
              fill="rgba(255,255,255,0.95)"
              style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
            >
              <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
            </svg>
            <svg
              className="absolute right-4 top-6 hidden h-8 w-12 sm:block sm:right-16 sm:top-10 sm:h-10 sm:w-16"
              viewBox="0 0 96 56"
              fill="rgba(255,255,255,0.85)"
              style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
            >
              <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
            </svg>
            <svg
              className="absolute left-1/2 top-4 h-5 w-5 sm:top-6 sm:h-7 sm:w-7"
              viewBox="0 0 24 24"
              fill={SUNNY_GLOW}
              style={{ animation: 'floatSlow 5.2s ease-in-out infinite' }}
            >
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
            <svg
              className="absolute right-3 top-2 hidden h-12 w-8 sm:block sm:right-12 sm:top-4 sm:h-16 sm:w-10"
              viewBox="0 0 48 80"
              fill="none"
              style={{ animation: 'floatSlow 4.5s ease-in-out infinite' }}
            >
              <ellipse cx="24" cy="24" rx="18" ry="22" fill={MINT_GLOW} opacity="0.7" />
              <ellipse cx="24" cy="24" rx="18" ry="22" stroke="#406657" strokeWidth="2.5" />
              <path d="M24 46 L21 51 L27 51 Z" fill="#406657" />
              <path d="M24 51 Q28 62 22 76" stroke="#406657" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="absolute bottom-4 left-4 hidden -rotate-6 gap-1 lg:flex lg:bottom-6 lg:left-8">
              {['T', 'O', 'Y'].map((letter, i) => (
                <div
                  key={letter}
                  className="flex h-8 w-8 items-center justify-center rounded-md border-2 shadow-sm"
                  style={{
                    backgroundColor: [MINT_GLOW, SUNNY_GLOW, '#FFFFFF'][i],
                    borderColor: ['#40665766', '#5B4E0066', `${BRAND}4D`][i],
                  }}
                >
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: [BRAND, '#5B4E00', BRAND][i],
                      fontFamily: FONT_HEADING,
                    }}
                  >
                    {letter}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* ⬇ 2-column grid at ALL breakpoints: text | image */}
            <div className="grid grid-cols-[minmax(0,1fr)_120px] items-center gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_180px] sm:gap-5 sm:py-8 md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-12 lg:gap-8 lg:py-12">
              {/* Left — text */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInLeft}
                className="flex min-w-0 flex-col items-start gap-3 lg:col-span-6"
              >
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider shadow-sm -rotate-1 sm:px-3 sm:text-[10px]"
                  style={{
                    color: BRAND,
                    borderColor: `${BRAND}66`,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <FaStar
                    className="h-2 w-2 sm:h-2.5 sm:w-2.5"
                    style={{ color: '#DCBF00' }}
                  />
                  {hero.badge}
                </span>

                <h1
                  className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl"
                  style={{ fontFamily: FONT_HEADING }}
                >
                  {hero.title}{' '}
                  <span
                    className="inline-block rounded-md px-2 py-0.5 -rotate-1 shadow-sm"
                    style={{ backgroundColor: SUNNY_GLOW, color: '#5B4E00' }}
                  >
                    {hero.highlightText}
                  </span>
                </h1>

                <p
                  className="max-w-xl text-[12px] leading-relaxed sm:text-[13px] lg:text-sm"
                  style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                >
                  {hero.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {hero.primaryButtonText && (
                    <Link
                      href={hero.primaryButtonLink || '#contact-form'}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-[12px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:px-5 sm:py-2 sm:text-[13px]"
                      style={{
                        backgroundColor: BRAND,
                        borderColor: BRAND,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      {hero.primaryButtonText}
                    </Link>
                  )}
                  {hero.secondaryButtonText && (
                    <Link
                      href={hero.secondaryButtonLink || '/products'}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 bg-white px-4 py-1.5 text-[12px] font-semibold shadow-sm transition hover:-translate-y-0.5 sm:px-5 sm:py-2 sm:text-[13px]"
                      style={{
                        color: '#406657',
                        borderColor: '#4066574D',
                        fontFamily: FONT_BODY,
                      }}
                    >
                      {hero.secondaryButtonText}
                    </Link>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {hero.trustBadge1 && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold sm:px-2.5 sm:text-[10px]"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.85)',
                        color: TEXT_MUTED,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      <FaCheckCircle
                        className="h-2 w-2 sm:h-2.5 sm:w-2.5"
                        style={{ color: '#406657' }}
                      />
                      {hero.trustBadge1}
                    </span>
                  )}
                  {hero.trustBadge2 && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold sm:px-2.5 sm:text-[10px]"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.85)',
                        color: TEXT_MUTED,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      <FaTruck
                        className="h-2 w-2 sm:h-2.5 sm:w-2.5"
                        style={{ color: BRAND }}
                      />
                      {hero.trustBadge2}
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Right — image */}
              <div className="relative flex justify-center lg:col-span-6">
                <div className="relative w-full">
                  <div className="relative flex items-center justify-center">
                    {hero.rightImage && (
                      <img
                        src={hero.rightImage}
                        alt="Contact hero"
                        className="w-full max-h-[120px] object-contain sm:max-h-[180px] md:max-h-[240px] lg:max-h-[300px]"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}

                    {/* Floating support pill — smaller on mobile */}
                    <div
                      className="absolute -bottom-1 left-0 flex items-center gap-1 rounded-md border bg-white px-1.5 py-1 shadow-lg sm:gap-2 sm:rounded-lg sm:px-2.5 sm:py-1.5"
                      style={{ borderColor: BORDER }}
                    >
                      <div
                        className="flex h-5 w-5 items-center justify-center rounded sm:h-7 sm:w-7 sm:rounded-md"
                        style={{ backgroundColor: MINT_GLOW, color: '#406657' }}
                      >
                        <FaHeart className="h-2 w-2 sm:h-3 sm:w-3" />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="text-[7px] sm:text-[9px]"
                          style={{ color: TEXT_MUTED }}
                        >
                          Parent Support
                        </span>
                        <span
                          className="text-[8px] font-semibold sm:text-[11px]"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Fast &amp; Friendly
                        </span>
                      </div>
                    </div>

                    {/* Floating star — smaller */}
                    <div
                      className="absolute -top-1 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-white shadow-lg sm:h-10 sm:w-10 sm:border-4"
                      style={{
                        borderColor: SUNNY_GLOW,
                        animation: 'floatSlow 5.2s ease-in-out infinite',
                      }}
                      aria-hidden="true"
                    >
                      <FaStar
                        className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5"
                        style={{ color: '#DCBF00' }}
                      />
                    </div>

                    {/* Floating heart — hidden on mobile */}
                    <div
                      className="absolute right-2 top-1/2 hidden h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md md:flex"
                      style={{
                        backgroundColor: PEACH_GLOW,
                        animation: 'floatSlow 4.8s ease-in-out infinite',
                      }}
                      aria-hidden="true"
                    >
                      <FaHeart
                        className="h-2.5 w-2.5"
                        style={{ color: BRAND }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cloud wave */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none text-white"
            aria-hidden="true"
          >
            <svg
              className="h-6 w-full md:h-8"
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0,48 C180,90 360,10 540,48 C720,86 900,12 1080,48 C1260,84 1350,36 1440,48 L1440,80 L0,80 Z" />
            </svg>
          </div>
        </section>

        {/* ======================================================
            FORM + CONTACT INFO
        ====================================================== */}
        <section
          id="contact-form"
          className="scroll-mt-24 bg-white py-6 sm:py-8 lg:py-12"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 lg:grid-cols-[7fr_5fr] lg:gap-10">
              <ContactFormSection form={form} />

              {/* RIGHT — CONTACT INFO */}
              <motion.aside
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInRight}
                className="flex flex-col gap-4"
              >
                <div>
                  <h2
                    className="text-lg font-bold sm:text-xl lg:text-2xl"
                    style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                  >
                    Contact Information
                  </h2>
                  <p
                    className="mt-1.5 text-[12px] leading-relaxed sm:text-[13px]"
                    style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                  >
                    Reach us through any of these channels — our team is always
                    happy to help.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <ContactInfoCard
                    icon={FaMapMarkerAlt}
                    title="Visit Our Store"
                    value={contactInfo.address}
                    hint="Get Directions"
                    link={`https://maps.google.com/?q=${encodeURIComponent(
                      contactInfo.address
                    )}`}
                    bg="#E6F4FA"
                    iconColor={BRAND}
                  />
                  <ContactInfoCard
                    icon={FaPhone}
                    title="Call Us"
                    value={contactInfo.phone}
                    hint="Tap to call"
                    link={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                    bg="#EAFBF2"
                    iconColor="#406657"
                  />
                  <ContactInfoCard
                    icon={FaEnvelope}
                    title="Email Us"
                    value={contactInfo.email}
                    hint="Send a message"
                    link={`mailto:${contactInfo.email}`}
                    bg="#FFFBE6"
                    iconColor="#5B4E00"
                  />
                  <ContactInfoCard
                    icon={FaClock}
                    title="Working Hours"
                    value={contactInfo.hours}
                    hint="Ready to assist"
                    link={null}
                    bg="#FFF4EA"
                    iconColor={BRAND}
                  />
                </div>

                {socialLinks.length > 0 && (
                  <div className="mt-1">
                    <p
                      className="mb-2 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]"
                      style={{ color: TEXT_SOFT, fontFamily: FONT_BODY }}
                    >
                      Follow Us
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {socialLinks.map((s, i) => {
                        const Icon =
                          SOCIAL_ICON_MAP[(s.platform || '').toLowerCase()];
                        if (!Icon) return null;
                        return (
                          <a
                            key={s.platform || i}
                            href={s.url || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.platform}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:h-8 sm:w-8"
                            style={{ backgroundColor: BRAND }}
                          >
                            <Icon className="h-3 w-3" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            MAP — edge-to-edge on mobile, 9:3 on desktop
        ====================================================== */}
        <MapSection
          title={map.title}
          embedCode={map.embedCode}
          address={contactInfo.address}
          phone={contactInfo.phone}
          hours={contactInfo.hours}
        />

        {/* ======================================================
            FAQ
        ====================================================== */}
        {faqs.length > 0 && (
          <section
            className="py-6 sm:py-8 lg:py-12"
            style={{ backgroundColor: BRAND_SOFT_BG }}
          >
            <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <div className="mb-5 text-center sm:mb-6">
                <h2
                  className="text-lg font-bold sm:text-xl lg:text-2xl"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  Got Questions? We&apos;ve Got Answers!
                </h2>
                <p
                  className="mx-auto mt-2 max-w-xl text-[12px] leading-relaxed sm:text-[13px]"
                  style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                >
                  Quick answers for parents about delivery, tracking, payments,
                  and toy returns across Bangladesh.
                </p>
              </div>

              <div className="space-y-2">
                {faqs.map((faq, idx) => {
                  const Icon = FAQ_ICON_MAP[faq.icon] || FaQuestionCircle;
                  const colors =
                    FAQ_COLOR_MAP[faq.color] || FAQ_COLOR_MAP.peach;
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border bg-white"
                      style={{ borderColor: BORDER }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-2 p-3 text-left transition hover:bg-gray-50 sm:gap-3 sm:p-4"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div
                            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full sm:h-9 sm:w-9"
                            style={{
                              backgroundColor: colors.bg,
                              color: colors.iconColor,
                            }}
                          >
                            <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </div>
                          <span
                            className="text-[12px] font-semibold leading-snug sm:text-[13px]"
                            style={{
                              color: TEXT_PRIMARY,
                              fontFamily: FONT_BODY,
                            }}
                          >
                            {faq.q}
                          </span>
                        </div>
                        <FaChevronDown
                          className="h-3 w-3 flex-shrink-0 transition-transform"
                          style={{
                            color: BRAND,
                            transform: isOpen
                              ? 'rotate(180deg)'
                              : 'rotate(0deg)',
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-3 pl-11 sm:px-4 sm:pb-4 sm:pl-16">
                          <p
                            className="text-[12px] leading-relaxed sm:text-[13px]"
                            style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                          >
                            {faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ======================================================
            CTA
        ====================================================== */}
        <section className="bg-white py-6 sm:py-8 lg:py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl p-5 shadow-xl sm:rounded-3xl sm:p-7 lg:p-10"
              style={{
                background: `linear-gradient(135deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 45%, #C9E9F4 100%)`,
              }}
            >
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <FaStar
                  className="absolute left-4 top-4 h-3 w-3 sm:left-6 sm:top-6 sm:h-5 sm:w-5"
                  style={{
                    color: SUNNY_GLOW,
                    animation: 'floatSlow 4s ease-in-out infinite',
                  }}
                />
                <FaStar
                  className="absolute right-5 top-6 h-3 w-3 sm:right-8 sm:top-10 sm:h-4 sm:w-4"
                  style={{
                    color: '#DCBF00',
                    animation: 'floatSlow 5.5s ease-in-out infinite',
                  }}
                />
                <FaHeart
                  className="absolute bottom-4 left-6 h-3 w-3 sm:bottom-6 sm:left-10 sm:h-4 sm:w-4"
                  style={{
                    color: '#406657',
                    opacity: 0.4,
                    animation: 'floatSlow 6s ease-in-out infinite',
                  }}
                />
                <GiSparkles
                  className="absolute bottom-5 right-5 h-4 w-4 sm:bottom-8 sm:right-8 sm:h-6 sm:w-6"
                  style={{
                    color: BRAND,
                    opacity: 0.5,
                    animation: 'floatSlow 4.8s ease-in-out infinite',
                  }}
                />
                <div
                  className="absolute -left-12 -top-12 h-24 w-24 rounded-full blur-2xl sm:h-32 sm:w-32"
                  style={{ backgroundColor: MINT_GLOW, opacity: 0.55 }}
                />
                <div
                  className="absolute -bottom-16 -right-16 h-28 w-28 rounded-full blur-2xl sm:h-40 sm:w-40"
                  style={{ backgroundColor: SUNNY_GLOW, opacity: 0.55 }}
                />
              </div>

              <div className="relative flex flex-col items-center gap-2.5 text-center sm:gap-3">
                {cta.badge && (
                  <div
                    className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider backdrop-blur-sm sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[10px]"
                    style={{ color: BRAND, fontFamily: FONT_BODY }}
                  >
                    <GiSparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    {cta.badge}
                  </div>
                )}

                <h2
                  className="text-lg font-extrabold leading-tight sm:text-xl md:text-2xl lg:text-3xl"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  {cta.title}
                </h2>
                {cta.description && (
                  <p
                    className="max-w-md text-[12px] leading-relaxed sm:text-[13px] lg:text-sm"
                    style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
                  >
                    {cta.description}
                  </p>
                )}

                <div className="mt-2 flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-2.5">
                  {cta.primaryButtonText && (
                    <Link
                      href={cta.primaryButtonLink || '/products'}
                      className="group inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:px-6 sm:py-3 sm:text-sm"
                      style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
                    >
                      {cta.primaryButtonText}
                      <FaArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                    </Link>
                  )}
                  {cta.secondaryButtonText && (
                    <Link
                      href={cta.secondaryButtonLink || '#contact-form'}
                      className="inline-flex items-center justify-center gap-2 rounded-full border-2 bg-white px-4 py-2.5 text-[12px] font-bold shadow-sm transition hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm"
                      style={{
                        color: TEXT_PRIMARY,
                        borderColor: `${BRAND}4D`,
                        fontFamily: FONT_BODY,
                      }}
                    >
                      <FaEnvelope
                        className="h-3 w-3"
                        style={{ color: BRAND }}
                      />
                      {cta.secondaryButtonText}
                    </Link>
                  )}
                </div>

                <div
                  className="mt-1 flex items-center gap-1 text-[9px] sm:gap-1.5 sm:text-[10px]"
                  style={{ color: TEXT_MUTED }}
                >
                  <FaStar
                    className="h-2 w-2 sm:h-2.5 sm:w-2.5"
                    style={{ color: '#DCBF00' }}
                  />
                  Trusted by thousands of happy families in Bangladesh
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

// ============================================================
// CONTACT INFO CARD
// ============================================================
function ContactInfoCard({
  icon: Icon,
  title,
  value,
  hint,
  link,
  bg,
  iconColor,
}) {
  const Wrapper = link ? 'a' : 'div';
  const wrapperProps = link
    ? {
        href: link,
        target: link.startsWith('http') ? '_blank' : undefined,
        rel: link.startsWith('http') ? 'noopener noreferrer' : undefined,
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="group flex items-start gap-2.5 rounded-xl border p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-3 sm:p-3.5"
      style={{ borderColor: `${iconColor}26`, backgroundColor: bg }}
    >
      <div
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-sm sm:h-10 sm:w-10"
        style={{ color: iconColor }}
      >
        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className="text-[12px] font-bold sm:text-[13px]"
          style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
        >
          {title}
        </p>
        <p
          className="mt-0.5 break-words text-[11px] leading-snug sm:text-[12px]"
          style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
        >
          {value}
        </p>
        {hint && (
          <p
            className="mt-1 flex items-center gap-1 text-[9px] font-semibold sm:text-[10px]"
            style={{ color: iconColor, fontFamily: FONT_BODY }}
          >
            {hint}
            {link && (
              <FaArrowRight className="h-2 w-2 transition group-hover:translate-x-0.5" />
            )}
          </p>
        )}
      </div>
    </Wrapper>
  );
}

// ============================================================
// CONTACT FORM
// ============================================================
function ContactFormSection({ form }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: true, success: false, message: 'Sending...' });
    setIsSubmitting(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject || 'General Inquiry',
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormStatus({
          submitted: true,
          success: true,
          message: data.message || form.successMessage,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });

        setTimeout(() => {
          setFormStatus({ submitted: false, success: false, message: '' });
        }, 5000);
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setFormStatus({
        submitted: true,
        success: false,
        message:
          error.message || 'Failed to send message. Please try again later.',
      });
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="rounded-2xl border p-4 shadow-sm sm:p-5 lg:p-6"
      style={{
        borderColor: `${BRAND}1A`,
        backgroundColor: SKY_FORM,
      }}
    >
      <h2
        className="text-lg font-bold sm:text-xl lg:text-2xl"
        style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
      >
        {form.title}
      </h2>
      <p
        className="mt-1.5 text-[12px] leading-relaxed sm:text-[13px]"
        style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
      >
        {form.description}
      </p>

      <AnimatePresence mode="wait">
        {formStatus.submitted && formStatus.success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-4 rounded-xl border p-4 text-center sm:mt-5 sm:p-5"
            style={{ borderColor: '#4066574D', backgroundColor: MINT_GLOW }}
          >
            <div
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14"
              style={{ backgroundColor: '#FFFFFF99' }}
            >
              <FaCheckCircle
                className="h-6 w-6 sm:h-7 sm:w-7"
                style={{ color: '#406657' }}
              />
            </div>
            <h3
              className="mb-1 text-sm font-bold sm:text-base"
              style={{ color: '#1F3D32', fontFamily: FONT_HEADING }}
            >
              Message Sent!
            </h3>
            <p
              className="mb-4 text-[11px] leading-relaxed sm:text-[12px]"
              style={{ color: '#406657', fontFamily: FONT_BODY }}
            >
              {formStatus.message}
            </p>
            <button
              onClick={() =>
                setFormStatus({ submitted: false, success: false, message: '' })
              }
              className="text-[10px] font-semibold hover:underline sm:text-[11px]"
              style={{ color: BRAND, fontFamily: FONT_BODY }}
            >
              Send Another Message →
            </button>
          </motion.div>
        ) : (
          <form
            key="form"
            onSubmit={handleSubmit}
            className="mt-4 flex flex-col gap-3"
          >
            <PillInput
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Full Name"
            />

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <PillInput
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Phone Number"
              />
              <PillInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
              />
            </div>

            <PillInput
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject (optional)"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Message"
              className="w-full resize-none rounded-2xl border bg-white px-4 py-3 text-[12px] outline-none transition sm:px-5 sm:py-4 sm:text-[13px]"
              style={{
                borderColor: BORDER,
                color: TEXT_PRIMARY,
                fontFamily: FONT_BODY,
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = BRAND;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND_LIGHT}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = BORDER;
                e.currentTarget.style.boxShadow = 'none';
              }}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full text-[12px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:h-12 sm:text-[13px]"
              style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Sending...
                </>
              ) : (
                <>
                  Send My Message
                  <FaPaperPlane className="h-3 w-3" />
                </>
              )}
            </button>

            <p
              className="flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px]"
              style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
            >
              <FaLock className="h-2.5 w-2.5" style={{ color: '#406657' }} />
              Your information is safe with us.
            </p>

            {formStatus.submitted &&
              !formStatus.success &&
              formStatus.message !== 'Sending...' && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border p-3 text-center"
                  style={{
                    borderColor: '#BA1A1A4D',
                    backgroundColor: '#FFDAD6',
                  }}
                >
                  <p
                    className="text-[10px] sm:text-[11px]"
                    style={{ color: '#BA1A1A', fontFamily: FONT_BODY }}
                  >
                    {formStatus.message}
                  </p>
                </motion.div>
              )}
          </form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PillInput({ type, name, value, onChange, required, placeholder }) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="h-11 w-full rounded-full border bg-white px-4 text-[12px] outline-none transition sm:h-12 sm:px-5 sm:text-[13px]"
      style={{
        borderColor: BORDER,
        color: TEXT_PRIMARY,
        fontFamily: FONT_BODY,
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = BRAND;
        e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND_LIGHT}`;
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = BORDER;
        e.currentTarget.style.boxShadow = 'none';
      }}
    />
  );
}


function MapSection({ title, embedCode, address, phone, hours }) {
  let mapSrc = embedCode || '';

  // Extract the Google Maps URL if the admin saved a complete iframe.
  if (mapSrc.includes('<iframe')) {
    const match = mapSrc.match(/src=["']([^"']+)["']/i);
    if (match?.[1]) mapSrc = match[1];
  }

  mapSrc = mapSrc.trim();

  const hasValidMap =
    mapSrc.startsWith('https://') || mapSrc.startsWith('http://');

  return (
    <section
      id="find-store"
      className="scroll-mt-24 py-6 sm:py-8 lg:py-12"
      style={{ backgroundColor: SKY_GLOW }}
    >
      {/* Heading */}
      <div className="mx-auto mb-4 max-w-xl px-4 text-center sm:mb-6">
        <h2
          className="text-lg font-bold sm:text-xl lg:text-2xl"
          style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
        >
          {title || 'Come Find Us!'}
        </h2>

        <p
          className="mt-1.5 text-[12px] leading-relaxed sm:mt-2 sm:text-[13px]"
          style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
        >
          We'd love to welcome you to our little world of toys.
        </p>
      </div>

      {/* Map and Store Details */}
      <div className="w-full min-w-0 px-0 sm:mx-auto sm:max-w-6xl sm:px-6 lg:px-8">
        <div
          className="grid w-full min-w-0 grid-cols-1 gap-3 border-0 bg-transparent p-0 shadow-none sm:gap-4 sm:rounded-2xl sm:border sm:bg-white sm:p-3 sm:shadow-sm lg:grid-cols-[9fr_3fr]"
          style={{ borderColor: BORDER }}
        >
          {/* Google Map */}
          <div
            className="relative block h-[280px] w-full min-w-0 overflow-hidden border-0 sm:h-[320px] sm:rounded-xl sm:border lg:min-h-[340px]"
            style={{
              backgroundColor: `${MINT_GLOW}66`,
              borderColor: BORDER,
              width: '100%',
            }}
          >
            {hasValidMap ? (
              <iframe
                title={title || 'Toy Mart Store Location'}
                src={mapSrc}
                width="100%"
                height="100%"
                className="!absolute !inset-0 !block !h-full !w-full !max-w-none border-0"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: 'block',
                  width: '100%',
                  minWidth: '100%',
                  maxWidth: 'none',
                  height: '100%',
                  border: 0,
                  margin: 0,
                  padding: 0,
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <>
                <svg
                  className="absolute inset-0 h-full w-full opacity-70"
                  viewBox="0 0 800 450"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="800" height="450" fill="none" />

                  <path
                    d="M0 120 Q 220 140 400 90 T 800 130"
                    stroke="#FFFFFF"
                    strokeWidth="18"
                    fill="none"
                  />

                  <path
                    d="M0 300 Q 300 260 520 330 T 800 280"
                    stroke="#FFFFFF"
                    strokeWidth="14"
                    fill="none"
                  />

                  <path
                    d="M180 0 Q 210 220 160 450"
                    stroke="#FFFFFF"
                    strokeWidth="16"
                    fill="none"
                  />

                  <path
                    d="M560 0 Q 530 200 600 450"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                    fill="none"
                  />

                  <circle
                    cx="380"
                    cy="215"
                    r="85"
                    fill={SKY_DEEP}
                    opacity="0.8"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div
                    className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 shadow-lg"
                    style={{ borderColor: BORDER }}
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-md"
                      style={{
                        backgroundColor: BRAND_LIGHT,
                        color: BRAND,
                      }}
                    >
                      <FaMapMarkerAlt className="h-3 w-3" />
                    </div>

                    <div className="flex flex-col">
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: TEXT_PRIMARY }}
                      >
                        Toy Mart Flagship Store
                      </span>

                      <span
                        className="text-[10px]"
                        style={{ color: TEXT_MUTED }}
                      >
                        {address}
                      </span>
                    </div>
                  </div>

                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg"
                    style={{ backgroundColor: BRAND }}
                  >
                    <FaMapMarkerAlt className="h-4 w-4" />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Store Details */}
          <div
            className="mx-4 flex min-w-0 flex-col justify-between gap-3 rounded-xl border bg-white p-4 sm:mx-0 sm:gap-4 sm:p-5"
            style={{ borderColor: BORDER }}
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              <h3
                className="text-sm font-bold"
                style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
              >
                Store Details
              </h3>

              <DetailRow
                icon={FaMapMarkerAlt}
                iconColor={BRAND}
                label="Store Address"
                value={address}
              />

              <DetailRow
                icon={FaPhone}
                iconColor="#406657"
                label="Phone Number"
                value={phone}
              />

              <DetailRow
                icon={FaClock}
                iconColor="#5B4E00"
                label="Business Hours"
                value={hours}
              />
            </div>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:px-5 sm:text-xs"
              style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
            >
              <FaMapMarkerAlt className="h-3 w-3" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailRow({ icon: Icon, iconColor, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon
        className="mt-0.5 h-3.5 w-3.5 flex-shrink-0"
        style={{ color: iconColor }}
      />
      <div className="flex flex-col">
        <span
          className="text-[9px] font-semibold uppercase tracking-wider sm:text-[10px]"
          style={{ color: TEXT_SOFT, fontFamily: FONT_BODY }}
        >
          {label}
        </span>
        <span
          className="text-[11px] leading-snug sm:text-[12px]"
          style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}