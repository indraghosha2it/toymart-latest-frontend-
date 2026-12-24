
// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import Navbar from "../components/layout/Navbar";
// import Footer from "../components/layout/Footer";

// // ============================================================
// // TOYMART BRAND TOKENS
// // ============================================================
// const BRAND = "#2f686e";
// const BRAND_LIGHT = "#D4EDEE";
// const BRAND_SOFT_BG = "#F8FBFB";
// const PEACH_GLOW = "#FFEEE1";
// const MINT_GLOW = "#D0FAE7";
// const SUNNY_GLOW = "#FFF1BA";
// const SKY_GLOW = "#E6F4FA";
// const SKY_DEEP = "#D4EFF7";
// const TEXT_PRIMARY = "#1f2937";
// const TEXT_MUTED = "#6b7280";
// const BORDER = "#e5e7eb";

// const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
// const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
// const ABOUT_API = `${API_BASE}/api/about/page`;
// const CATEGORIES_API = `${API_BASE}/api/categories`;

// const FALLBACK_IMAGE =
//   "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300&h=300&fit=crop";

// const FALLBACK_CATEGORIES = [
//   { _id: "toys", name: "Toys", image: FALLBACK_IMAGE },
//   { _id: "educational", name: "Educational Toys", image: FALLBACK_IMAGE },
//   { _id: "baby", name: "Baby Toys", image: FALLBACK_IMAGE },
//   { _id: "outdoor", name: "Outdoor Toys", image: FALLBACK_IMAGE },
// ];

// const CIRCLE_BACKGROUNDS = [
//   PEACH_GLOW, SKY_GLOW, MINT_GLOW, SUNNY_GLOW,
//   SKY_DEEP, BRAND_LIGHT, PEACH_GLOW, SKY_GLOW,
// ];

// // ============================================================
// // DEFAULT FALLBACK DATA
// // ============================================================
// const DEFAULT_ABOUT = {
//   hero: {
//     leftImage: "/images/hero_teddy_left.jpg",
//     leftImageAlt: "Teddy bear holding a colorful gift box",
//     rightImage: "/images/hero_robot_right.jpg",
//     rightImageAlt: "Friendly toy robot playing with toys",
//     badge: "Welcome to Our Toy World",
//     title: "Welcome to the Wonderful World of",
//     highlightedText: "Toy Mart!",
//     description: "Where little imaginations grow and big adventures begin.",
//     primaryButton: { text: "Explore Our Toys", link: "/products", isActive: true },
//   },
//   ourStory: {
//     title: "Every Great Adventure Starts With a",
//     highlightedText: "Little Imagination.",
//     description: "",
//     leftImage: "/images/story_magic_box.jpg",
//     leftImageAlt: "A child opening a magical glowing toy box",
//     imageCaption: "Inside the Magical Toy Box",
//     cards: [
//       { title: "Why Toy Mart Was Started", description: "Toy Mart began at a kitchen table with a simple wish: to replace fleeting plastic clutter with thoughtfully crafted toys that turn everyday afternoons into unforgettable adventures." },
//       { title: "The Spark of Inspiration", description: "Inspired by the wide-eyed gasp of a child opening a wooden toy chest, we set out to build an online toy store that feels as magical as stepping into a neighborhood storybook shop." },
//       { title: "Our Passion for Pure Joy", description: "Every plush friend, wooden puzzle, and building set is chosen to nurture curiosity, encourage hands-on discovery, and fill homes with genuine laughter." },
//       { title: "Quality Toys for Every Family", description: "We believe safe, durable, imagination-fueling toys should be accessible to every family—never locked behind luxury price tags." },
//     ],
//   },
//   missionVision: {
//     badge: "🌟 Big Dreams, Little Hands",
//     title: "More Than Just Toys, We Create",
//     highlightedText: "Little Moments of Joy.",
//     mission: { badge: "🚀 Our Mission", title: "Sparking Curiosity Every Day", description: "Making learning, creativity, and fun accessible to every child.", image: "/images/mission_tower.jpg", imageAlt: "Child building a colorful tower with wooden blocks" },
//     vision: { badge: "☀️ Our Vision", title: "A World Built on Playtime", description: "Becoming a trusted destination for joyful childhood experiences.", image: "/images/vision_playground.jpg", imageAlt: "Children playing together in a pastel playground" },
//   },
//   whyParents: {
//     badge: "💚 Trusted by Families",
//     title: "Little Reasons to Love",
//     highlightedText: "Toy Mart!",
//     cards: [
//       { emoji: "🛡️", title: "Quality-Checked Toys", description: "Child-safe, non-toxic materials tested for endless rough-and-tumble play." },
//       { emoji: "💰", title: "Affordable Prices", description: "Honest, everyday family pricing so magic fits every birthday and milestone." },
//       { emoji: "🚚", title: "Reliable Delivery", description: "Speedy, carefully packed parcels arriving right on time for big surprises." },
//       { emoji: "😊", title: "Happy Customer Experience", description: "Easy browsing, gift wrapping options, and hassle-free returns for parents." },
//       { emoji: "🧩", title: "Toys That Inspire Learning", description: "Playful picks that build motor skills, problem-solving, and creative confidence." },
//       { emoji: "💬", title: "Friendly Customer Support", description: "Warm, helpful toy specialists ready to recommend the perfect gift." },
//     ],
//   },
//   toyUniverse: {
//     badge: "🌈 Explore Our Toy Universe",
//     title: "A Little Something for",
//     highlightedText: "Every Little Mind!",
//     rowHeader: "Browse Top Categories",
//   },
//   ourPromise: {
//     badge: "✅ Our Promise",
//     title: "Every Toy Carries a",
//     highlightedText: "Little Happiness.",
//     description: "When a Toy Mart box arrives on your doorstep, we want the excitement to start before the tape is even peeled. Here is our promise to every family:",
//     rightImage: "/images/promise_gift_box.jpg",
//     rightImageAlt: "Gift box opening with toys and confetti",
//     items: [
//       { emoji: "✅", text: "Quality products crafted and safety-checked for lasting play" },
//       { emoji: "💰", text: "Honest pricing with zero hidden surprises" },
//       { emoji: "🛍️", text: "A smooth, joyful shopping experience from click to unbox" },
//       { emoji: "😊", text: "Wholehearted customer satisfaction, guaranteed" },
//       { emoji: "🎉", text: "Bringing happiness and wonder to every family" },
//     ],
//   },
//   community: {
//     badge: "👨‍👩‍👧 Our Happy Community",
//     title: "Little Toys,",
//     highlightedText: "Big Smiles!",
//     cards: [
//       { emoji: "👨‍👩‍👧", count: "15000", suffix: "+", label: "Happy Families" },
//       { emoji: "🧩", count: "1200", suffix: "+", label: "Toy Collections" },
//       { emoji: "🚚", count: "48000", suffix: "+", label: "Successful Deliveries" },
//     ],
//   },
//   finalCta: {
//     badge: "🎉 Let the Fun Begin!",
//     title: "Little Toys. Big Adventures.",
//     highlightedText: "Endless Smiles!",
//     description: "Discover toys that inspire imagination, creativity, and endless happiness. Your next little adventure starts here!",
//     rightImage: "/images/cta_mascot_waving.jpg",
//     rightImageAlt: "Toy Mart mascot waving",
//     primaryButton: { text: "Shop Now", link: "/products", isActive: true },
//   },
// };

// // ============================================================
// // ANIMATIONS
// // ============================================================
// const fadeInUp = {
//   hidden: { opacity: 0, y: 12 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
// };

// const STORY_CARD_THEMES = [
//   { wrapper: { bg: "#F8FBFB", border: BORDER }, badge: { bg: BRAND, color: "#FFFFFF" }, ml: "md:ml-8" },
//   { wrapper: { bg: SKY_GLOW, border: `${BRAND}26` }, badge: { bg: SUNNY_GLOW, color: "#5B4E00" }, ml: "md:ml-16" },
//   { wrapper: { bg: MINT_GLOW, border: "#40665726" }, badge: { bg: "#406657", color: "#FFFFFF" }, ml: "md:ml-6" },
//   { wrapper: { bg: PEACH_GLOW, border: `${BRAND}26` }, badge: { bg: BRAND, color: "#FFFFFF" }, ml: "md:ml-12" },
// ];

// const WHY_CARD_THEMES = [
//   { bg: MINT_GLOW }, { bg: SKY_GLOW }, { bg: PEACH_GLOW },
//   { bg: SKY_DEEP }, { bg: SUNNY_GLOW }, { bg: BRAND_LIGHT },
// ];

// const PROMISE_ITEM_THEMES = [
//   { bg: MINT_GLOW }, { bg: SUNNY_GLOW }, { bg: SKY_GLOW }, { bg: PEACH_GLOW }, { bg: BRAND_LIGHT },
// ];

// // ============================================================
// // SUB-COMPONENTS
// // ============================================================
// function CircleCategory({ category, index }) {
//   const bgColor = CIRCLE_BACKGROUNDS[index % CIRCLE_BACKGROUNDS.length];
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 12 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4) }}
//       className="flex flex-col items-center"
//     >
//       <Link href={`/products?category=${category.slug || category._id}`} className="group flex flex-col items-center text-center">
//         <motion.div
//           whileHover={{ y: -5, scale: 1.05 }}
//           transition={{ duration: 0.3 }}
//           className="relative h-16 w-16 overflow-hidden rounded-full shadow-sm transition-shadow duration-300 group-hover:shadow-lg sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28"
//           style={{ backgroundColor: bgColor }}
//         >
//           <img
//             src={category.image || FALLBACK_IMAGE}
//             alt={category.name}
//             loading="lazy"
//             className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
//             onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMAGE; }}
//           />
//         </motion.div>
//         <h3
//           className="mt-2 max-w-[100px] text-center text-[11px] font-bold leading-5 transition-colors duration-300 group-hover:text-[#2f686e] sm:max-w-[120px] sm:text-xs md:text-sm"
//           style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//         >
//           {category.name}
//         </h3>
//       </Link>
//     </motion.div>
//   );
// }

// function CategorySkeleton() {
//   return (
//     <div className="flex flex-col items-center">
//       <div className="h-16 w-16 animate-pulse rounded-full bg-gray-200 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28" />
//       <div className="mt-2 h-3 w-16 animate-pulse rounded bg-gray-200" />
//     </div>
//   );
// }

// function PageSkeleton() {
//   return (
//     <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//       <div className="h-40 w-full animate-pulse rounded-2xl bg-gray-200" />
//       <div className="mt-4 h-6 w-1/2 animate-pulse rounded bg-gray-200" />
//       <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-gray-200" />
//     </div>
//   );
// }

// // ============================================================
// // MAIN
// // ============================================================
// export default function AboutClient() {
//   const [about, setAbout] = useState(DEFAULT_ABOUT);
//   const [aboutLoading, setAboutLoading] = useState(true);
//   const [categories, setCategories] = useState([]);
//   const [categoriesLoading, setCategoriesLoading] = useState(true);

//   useEffect(() => {
//     if (aboutLoading) return;
//     const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (reduceMotion || !("IntersectionObserver" in window)) return;

//     const counters = document.querySelectorAll(".stat-counter");
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (!entry.isIntersecting) return;
//           const element = entry.target;
//           const target = Number(element.getAttribute("data-target") || 0);
//           const suffix = element.getAttribute("data-suffix") || "";
//           const duration = 900;
//           let startTime = null;

//           const animate = (timestamp) => {
//             if (startTime === null) startTime = timestamp;
//             const progress = Math.min((timestamp - startTime) / duration, 1);
//             const current = Math.floor(progress * target);
//             element.textContent = current.toLocaleString() + suffix;
//             if (progress < 1) window.requestAnimationFrame(animate);
//             else element.textContent = target.toLocaleString() + suffix;
//           };
//           window.requestAnimationFrame(animate);
//           observer.unobserve(element);
//         });
//       },
//       { threshold: 0.3 }
//     );
//     counters.forEach((c) => observer.observe(c));
//     return () => observer.disconnect();
//   }, [aboutLoading, about.community?.cards?.length]);

//   useEffect(() => {
//     const fetchAbout = async () => {
//       try {
//         const res = await fetch(ABOUT_API);
//         if (!res.ok) throw new Error("Failed to fetch about");
//         const json = await res.json();
//         if (json?.success && json?.data) {
//           setAbout({
//             hero:          { ...DEFAULT_ABOUT.hero,          ...json.data.hero },
//             ourStory:      { ...DEFAULT_ABOUT.ourStory,      ...json.data.ourStory },
//             missionVision: { ...DEFAULT_ABOUT.missionVision, ...json.data.missionVision },
//             whyParents:    { ...DEFAULT_ABOUT.whyParents,    ...json.data.whyParents },
//             toyUniverse:   { ...DEFAULT_ABOUT.toyUniverse,   ...json.data.toyUniverse },
//             ourPromise:    { ...DEFAULT_ABOUT.ourPromise,    ...json.data.ourPromise },
//             community:     { ...DEFAULT_ABOUT.community,     ...json.data.community },
//             finalCta:      { ...DEFAULT_ABOUT.finalCta,      ...json.data.finalCta },
//           });
//         }
//       } catch (e) {
//         console.error("About fetch error:", e);
//       } finally {
//         setAboutLoading(false);
//       }
//     };
//     fetchAbout();
//   }, []);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await fetch(CATEGORIES_API);
//         if (!response.ok) throw new Error("Failed to fetch categories");
//         const result = await response.json();
//         const categoryData = Array.isArray(result) ? result : result.categories || result.data || [];
//         const formatted = categoryData.map((c) => ({
//           _id: c._id,
//           name: c.name,
//           image: c.image?.url || c.image || FALLBACK_IMAGE,
//           slug: c.slug,
//         }));
//         setCategories(formatted.length > 0 ? formatted : FALLBACK_CATEGORIES);
//       } catch (error) {
//         console.error("Category fetch error:", error);
//         setCategories(FALLBACK_CATEGORIES);
//       } finally {
//         setCategoriesLoading(false);
//       }
//     };
//     fetchCategories();
//   }, []);

//   const displayedCategories = categories.slice(0, 8);
//   const { hero, ourStory, missionVision, whyParents, toyUniverse, ourPromise, community, finalCta } = about;

//   const storyCards      = (ourStory?.cards || []).filter((c) => c.isActive !== false);
//   const whyCards        = (whyParents?.cards || []).filter((c) => c.isActive !== false);
//   const promiseItems    = (ourPromise?.items || []).filter((c) => c.isActive !== false);
//   const communityCards  = (community?.cards || []).filter((c) => c.isActive !== false);

//   const heroBtn     = hero?.primaryButton;
//   const finalCtaBtn = finalCta?.primaryButton;

//   return (
//     <>
//       <Navbar />

//       <main className="relative min-h-screen overflow-x-hidden bg-white" style={{ fontFamily: FONT_BODY }}>
     
//         {/* ======================================================
//     HERO — same bg as Contact page, tall images that don't
//     affect the hero height + entrance animations
// ====================================================== */}
// <section
//   id="hero"
//   className="relative overflow-hidden -mt-16"
//   style={{
//     background: `linear-gradient(180deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 55%, #F0FAFF 100%)`,
//   }}
// >
//   {/* Floating decorations (same feel as Contact hero) */}
//   <div
//     className="pointer-events-none absolute inset-0 mx-auto max-w-7xl"
//     aria-hidden="true"
//   >
//     <svg
//       className="absolute left-4 top-3 h-8 w-14 sm:left-10 sm:top-4 sm:h-12 sm:w-20"
//       viewBox="0 0 96 56"
//       fill="rgba(255,255,255,0.95)"
//       style={{ animation: "floatSlow 4.5s ease-in-out infinite" }}
//     >
//       <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
//     </svg>
//     <svg
//       className="absolute right-4 top-6 hidden h-8 w-12 sm:block sm:right-16 sm:top-10 sm:h-10 sm:w-16"
//       viewBox="0 0 96 56"
//       fill="rgba(255,255,255,0.85)"
//       style={{ animation: "floatSlow 5.2s ease-in-out infinite" }}
//     >
//       <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
//     </svg>
//     <svg
//       className="absolute left-1/2 top-4 h-5 w-5 sm:top-6 sm:h-7 sm:w-7"
//       viewBox="0 0 24 24"
//       fill={SUNNY_GLOW}
//       style={{ animation: "floatSlow 5.2s ease-in-out infinite" }}
//     >
//       <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
//     </svg>
//     <div className="absolute bottom-4 left-4 hidden -rotate-6 gap-1 lg:flex lg:bottom-6 lg:left-8">
//       {["T", "O", "Y"].map((letter, i) => (
//         <div
//           key={letter}
//           className="flex h-8 w-8 items-center justify-center rounded-md border-2 shadow-sm"
//           style={{
//             backgroundColor: [MINT_GLOW, SUNNY_GLOW, "#FFFFFF"][i],
//             borderColor: ["#40665766", "#5B4E0066", `${BRAND}4D`][i],
//           }}
//         >
//           <span
//             className="text-sm font-bold"
//             style={{
//               color: [BRAND, "#5B4E00", BRAND][i],
//               fontFamily: FONT_HEADING,
//             }}
//           >
//             {letter}
//           </span>
//         </div>
//       ))}
//     </div>
//   </div>

//   {/*
//     Fixed-height container:
//     - `relative`
//     - explicit height per breakpoint (so images never grow it)
//     - images are `absolute` inside → they can be any height
//       and still won't push the section taller
//   */}
//   <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//     {aboutLoading ? (
//       <PageSkeleton />
//     ) : (
//       <div className="relative flex h-[240px] items-center justify-center sm:h-[280px] md:h-[320px] lg:h-[360px]">

//         {/* LEFT IMAGE — drop-in from top-left */}
//         <motion.div
//           initial={{ opacity: 0, y: -80, x: -40, rotate: -8 }}
//           animate={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
//           transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
//           className="absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block"
//           aria-hidden="true"
//         >
//           <div className="relative w-[150px] animate-float-gentle sm:w-[180px] md:w-[220px] lg:w-[250px]">
//             <img
//               src={hero?.leftImage || "/images/hero_teddy_left.jpg"}
//               alt={hero?.leftImageAlt || "Left image"}
//               className="h-auto w-full object-contain drop-shadow-md"
//               onError={(e) => {
//                 e.currentTarget.src = "/images/contact-hero.jpg";
//               }}
//             />
//           </div>
//         </motion.div>

//         {/* CENTER TEXT */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
//           className="relative z-10 flex max-w-2xl flex-col items-center gap-2.5 px-2 text-center sm:gap-3"
//         >
//           {hero?.badge && (
//             <span
//               className="inline-flex items-center gap-1.5 rounded-full border bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-sm sm:text-[11px]"
//               style={{
//                 color: BRAND,
//                 borderColor: `${BRAND}66`,
//                 fontFamily: FONT_BODY,
//               }}
//             >
//               <span>✨</span>
//               {hero.badge}
//             </span>
//           )}

//           <h1
//             className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl lg:text-[2.4rem]"
//             style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
//           >
//             {hero?.title}{" "}
//             {hero?.highlightedText && (
//               <span style={{ color: BRAND }}>{hero.highlightedText}</span>
//             )}
//           </h1>

//           {hero?.description && (
//             <p
//               className="max-w-xl text-[12px] leading-relaxed sm:text-[13px] md:text-sm"
//               style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
//             >
//               {hero.description}
//             </p>
//           )}

//           {heroBtn?.isActive !== false && heroBtn?.text && (
//             <div className="pt-1">
//               <Link
//                 href={heroBtn.link || "/products"}
//                 className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:px-6 sm:text-sm"
//                 style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//               >
//                 <span>🧸</span>
//                 {heroBtn.text}
//               </Link>
//             </div>
//           )}
//         </motion.div>

//         {/* RIGHT IMAGE — drop-in from top-right */}
//         <motion.div
//           initial={{ opacity: 0, y: -80, x: 40, rotate: 8 }}
//           animate={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
//           transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
//           className="absolute right-0 top-1/2 hidden -translate-y-1/2 sm:block"
//           aria-hidden="true"
//         >
//           <div className="relative w-[150px] animate-float-reverse sm:w-[180px] md:w-[220px] lg:w-[250px]">
//             <img
//               src={hero?.rightImage || "/images/hero_robot_right.jpg"}
//               alt={hero?.rightImageAlt || "Right image"}
//               className="h-auto w-full object-contain drop-shadow-md"
//               onError={(e) => {
//                 e.currentTarget.src = "/images/contact-hero.jpg";
//               }}
//             />
//           </div>
//         </motion.div>

//         {/* MOBILE — small images inline below text */}
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
//           className="absolute -bottom-10 left-2 block sm:hidden"
//           aria-hidden="true"
//         >
//           <img
//             src={hero?.leftImage || "/images/hero_teddy_left.jpg"}
//             alt=""
//             className="h-16 w-auto object-contain drop-shadow-sm"
//             onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//           />
//         </motion.div>
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
//           className="absolute -bottom-10 right-2 block sm:hidden"
//           aria-hidden="true"
//         >
//           <img
//             src={hero?.rightImage || "/images/hero_robot_right.jpg"}
//             alt=""
//             className="h-16 w-auto object-contain drop-shadow-sm"
//             onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//           />
//         </motion.div>
//       </div>
//     )}
//   </div>

//   {/* Cloud wave — same as Contact page */}
//   <div
//     className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none text-white"
//     aria-hidden="true"
//   >
//     <svg
//       className="h-6 w-full md:h-8"
//       viewBox="0 0 1440 80"
//       preserveAspectRatio="none"
//       fill="currentColor"
//     >
//       <path d="M0,48 C180,90 360,10 540,48 C720,86 900,12 1080,48 C1260,84 1350,36 1440,48 L1440,80 L0,80 Z" />
//     </svg>
//   </div>
// </section>

//         {/* ======================================================
//             OUR STORY — sticky left image working correctly
//         ====================================================== */}
//         <section id="our-story" className="relative py-8 sm:py-10 lg:py-12 bg-white" >
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="mb-6 max-w-3xl sm:mb-8">
//               <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {ourStory?.title}{" "}
//                 {ourStory?.highlightedText && <span style={{ color: BRAND }}>{ourStory.highlightedText}</span>}
//               </h2>
//             </div>

//             {/*
//               Sticky fix:
//               - `items-start` on the grid so columns don't stretch
//               - `self-start` on the sticky column
//               - `sticky top-24` inside that column
//               The sticky column can only stick within its parent's height —
//               since parent is the grid, it sticks until the right column ends.
//             */}
//             <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
//               <div className="lg:col-span-5 lg:self-start">
//                 <div className="lg:sticky lg:top-24">
//                   <div className="relative">
//                     <img
//                       src={ourStory?.leftImage || "/images/story_magic_box.jpg"}
//                       alt={ourStory?.leftImageAlt || "Story image"}
//                       className="h-56 w-full rounded-2xl object-cover shadow-md sm:h-72 lg:h-[360px]"
//                       onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//                     />
//                     {ourStory?.imageCaption && (
//                       <div
//                         className="mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1.5 shadow-sm"
//                         style={{ backgroundColor: SUNNY_GLOW, color: "#5B4E00", fontFamily: FONT_BODY }}
//                       >
//                         <span>📖</span>
//                         <span className="text-[11px] font-semibold sm:text-xs">{ourStory.imageCaption}</span>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="relative flex flex-col gap-4 lg:col-span-7">
//                 <svg
//                   className="pointer-events-none absolute bottom-8 left-8 top-8 hidden h-[calc(100%-4rem)] w-12 md:block"
//                   viewBox="0 0 64 500" fill="none" preserveAspectRatio="none" aria-hidden="true"
//                   style={{ color: `${BRAND}33` }}
//                 >
//                   <path d="M32 0 C 60 80, 4 160, 32 250 C 60 340, 4 420, 32 500" stroke="currentColor" strokeWidth="4" strokeDasharray="10 10" strokeLinecap="round" />
//                 </svg>

//                 {storyCards.map((item, idx) => {
//                   const theme = STORY_CARD_THEMES[idx % STORY_CARD_THEMES.length];
//                   return (
//                     <motion.article
//                       key={idx}
//                       initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
//                       className={`relative rounded-2xl border p-4 shadow-sm sm:p-5 md:p-6 ${theme.ml}`}
//                       style={{ backgroundColor: theme.wrapper.bg, borderColor: theme.wrapper.border, color: TEXT_PRIMARY }}
//                     >
//                       <div className="flex items-start gap-3">
//                         <span
//                           className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm sm:h-10 sm:w-10"
//                           style={{ backgroundColor: theme.badge.bg, color: theme.badge.color, fontFamily: FONT_HEADING }}
//                         >
//                           {idx + 1}
//                         </span>
//                         <div className="min-w-0">
//                           <h3 className="mb-1.5 text-base font-bold sm:text-lg" style={{ fontFamily: FONT_HEADING }}>
//                             {item.title}
//                           </h3>
//                           <p className="text-[13px] leading-relaxed sm:text-sm" style={{ fontFamily: FONT_BODY }}>
//                             {item.description}
//                           </p>
//                         </div>
//                       </div>
//                     </motion.article>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             MISSION & VISION
//         ====================================================== */}
//         <section id="mission-vision" className="bg-white py-8 sm:py-10 lg:py-14">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
//               {missionVision?.badge && (
//                 <span
//                   className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
//                   style={{ backgroundColor: SUNNY_GLOW, color: "#5B4E00", fontFamily: FONT_BODY }}
//                 >
//                   <span>🌟</span>
//                   {missionVision.badge.replace(/^[^\s]+\s/, "")}
//                 </span>
//               )}
//               <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {missionVision?.title}{" "}
//                 {missionVision?.highlightedText && <span style={{ color: BRAND }}>{missionVision.highlightedText}</span>}
//               </h2>
//             </div>

//             <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">
//               <motion.div
//                 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
//                 className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl p-4 shadow-md sm:p-5"
//                 style={{ backgroundColor: SKY_GLOW }}
//               >
//                 <div className="relative z-10">
//                   {missionVision?.mission?.badge && (
//                     <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold shadow-sm" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
//                       <span>🚀</span>
//                       {missionVision.mission.badge.replace(/^[^\s]+\s/, "")}
//                     </span>
//                   )}
//                   <h3 className="mb-1.5 text-lg font-bold sm:text-xl md:text-2xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                     {missionVision?.mission?.title}
//                   </h3>
//                   <p className="max-w-md text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                     {missionVision?.mission?.description}
//                   </p>
//                 </div>
//                 {missionVision?.mission?.image && (
//                   <div className="relative mt-1">
//                     <img
//                       src={missionVision.mission.image}
//                       alt={missionVision.mission.imageAlt || missionVision.mission.title}
//                       className="h-40 w-full rounded-lg object-cover shadow-sm sm:h-44 md:h-52"
//                       onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//                     />
//                   </div>
//                 )}
//               </motion.div>

//               <motion.div
//                 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
//                 className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl p-4 shadow-md sm:p-5"
//                 style={{ backgroundColor: MINT_GLOW }}
//               >
//                 <div className="relative z-10">
//                   {missionVision?.vision?.badge && (
//                     <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold shadow-sm" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
//                       <span>☀️</span>
//                       {missionVision.vision.badge.replace(/^[^\s]+\s/, "")}
//                     </span>
//                   )}
//                   <h3 className="mb-1.5 text-lg font-bold sm:text-xl md:text-2xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                     {missionVision?.vision?.title}
//                   </h3>
//                   <p className="max-w-md text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                     {missionVision?.vision?.description}
//                   </p>
//                 </div>
//                 {missionVision?.vision?.image && (
//                   <div className="relative mt-1">
//                     <img
//                       src={missionVision.vision.image}
//                       alt={missionVision.vision.imageAlt || missionVision.vision.title}
//                       className="h-40 w-full rounded-lg object-cover shadow-sm sm:h-44 md:h-52"
//                       onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//                     />
//                   </div>
//                 )}
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             WHY PARENTS
//         ====================================================== */}
//         <section id="why-parents" className="relative overflow-hidden py-8 sm:py-10 lg:py-14" style={{ backgroundColor: BRAND_SOFT_BG }}>
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
//               {whyParents?.badge && (
//                 <span
//                   className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
//                   style={{ backgroundColor: `${BRAND}1A`, color: BRAND, fontFamily: FONT_BODY }}
//                 >
//                   <span>💚</span>
//                   {whyParents.badge.replace(/^[^\s]+\s/, "")}
//                 </span>
//               )}
//               <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {whyParents?.title}{" "}
//                 {whyParents?.highlightedText && <span style={{ color: BRAND }}>{whyParents.highlightedText}</span>}
//               </h2>
//             </div>

//             <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
//               {whyCards.map((item, idx) => {
//                 const theme = WHY_CARD_THEMES[idx % WHY_CARD_THEMES.length];
//                 return (
//                   <motion.div
//                     key={idx}
//                     initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
//                     className="group flex h-full flex-col items-center rounded-2xl border bg-white p-4 text-center shadow-sm transition-transform hover:-translate-y-1 sm:p-5"
//                     style={{ borderColor: BORDER }}
//                   >
//                     <div
//                       className="mb-2 flex items-center justify-center rounded-full text-3xl shadow-sm transition-transform group-hover:scale-105 sm:text-4xl"
//                       style={{ backgroundColor: theme.bg, width: "4.5rem", height: "4.5rem" }}
//                     >
//                       <span aria-hidden="true">{item.emoji}</span>
//                     </div>
//                     <h3 className="mb-1 text-sm font-bold sm:text-base" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                       {item.title}
//                     </h3>
//                     <p className="text-[12px] leading-relaxed sm:text-[13px]" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                       {item.description}
//                     </p>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             TOY UNIVERSE
//         ====================================================== */}
//         <section id="toy-universe" className="bg-white py-8 sm:py-10 lg:py-14">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
//               {toyUniverse?.badge && (
//                 <span
//                   className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
//                   style={{ backgroundColor: SKY_GLOW, color: BRAND, fontFamily: FONT_BODY }}
//                 >
//                   <span>🌈</span>
//                   {toyUniverse.badge.replace(/^[^\s]+\s/, "")}
//                 </span>
//               )}
//               <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {toyUniverse?.title}{" "}
//                 {toyUniverse?.highlightedText && <span style={{ color: BRAND }}>{toyUniverse.highlightedText}</span>}
//               </h2>
//             </div>

//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="text-base font-bold sm:text-lg" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {toyUniverse?.rowHeader || "Browse Top Categories"}
//               </h3>
//               {categories.length > 8 && (
//                 <Link href="/products" className="text-sm font-semibold transition-colors hover:underline" style={{ color: BRAND }}>
//                   View All
//                 </Link>
//               )}
//             </div>

//             <div className="grid grid-cols-4 justify-items-center gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-x-4">
//               {categoriesLoading
//                 ? Array.from({ length: 8 }).map((_, index) => <CategorySkeleton key={index} />)
//                 : displayedCategories.map((category, index) => (
//                     <CircleCategory key={category._id} category={category} index={index} />
//                   ))}
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             OUR PROMISE — right image height matches left column
//         ====================================================== */}
//         <section id="our-promise" className="py-8 sm:py-10 lg:py-14" style={{ backgroundColor: BRAND_SOFT_BG }}>
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             {/*
//               `items-stretch` so both columns have equal height.
//               Right column is `relative` with `min-h-[320px]` and an absolutely-
//               positioned image filling it → image height == left column height.
//             */}
//             <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-8">
//               <div className="order-2 flex flex-col gap-3 lg:order-1 lg:col-span-6">
//                 <div>
//                   {ourPromise?.badge && (
//                     <span
//                       className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
//                       style={{ backgroundColor: MINT_GLOW, color: "#1F3D32", fontFamily: FONT_BODY }}
//                     >
//                       <span>✅</span>
//                       {ourPromise.badge.replace(/^[^\s]+\s/, "")}
//                     </span>
//                   )}
//                   <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                     {ourPromise?.title}{" "}
//                     {ourPromise?.highlightedText && <span style={{ color: BRAND }}>{ourPromise.highlightedText}</span>}
//                   </h2>
//                 </div>
//                 {ourPromise?.description && (
//                   <p className="text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                     {ourPromise.description}
//                   </p>
//                 )}

//                 <ul className="flex flex-col gap-2">
//                   {promiseItems.map((item, i) => {
//                     const theme = PROMISE_ITEM_THEMES[i % PROMISE_ITEM_THEMES.length];
//                     return (
//                       <li key={i} className="flex items-center gap-3 rounded-xl border bg-white p-2.5 shadow-sm" style={{ borderColor: BORDER }}>
//                         <span
//                           className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
//                           style={{ backgroundColor: theme.bg }}
//                         >
//                           {item.emoji}
//                         </span>
//                         <span className="text-[12px] font-semibold leading-snug sm:text-[13px]" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
//                           {item.text}
//                         </span>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>

//               {/* RIGHT IMAGE — fills the row height (matches left column) */}
//               <div className="order-1 lg:order-2 lg:col-span-6">
//                 <div className="relative h-56 w-full overflow-hidden rounded-xl shadow-md sm:h-72 lg:h-full lg:min-h-[420px]">
//                   <img
//                     src={ourPromise?.rightImage || "/images/promise_gift_box.jpg"}
//                     alt={ourPromise?.rightImageAlt || "Promise image"}
//                     className="absolute inset-0 h-full w-full object-cover"
//                     onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             COMMUNITY
//         ====================================================== */}
//         <section id="community" className="py-8 sm:py-10 lg:py-14" style={{ backgroundColor: SKY_GLOW }}>
//           <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
//               {community?.badge && (
//                 <span
//                   className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm"
//                   style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
//                 >
//                   <span>👨‍👩‍👧</span>
//                   {community.badge.replace(/^[^\s]+\s/, "")}
//                 </span>
//               )}
//               <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                 {community?.title}{" "}
//                 {community?.highlightedText && <span style={{ color: BRAND }}>{community.highlightedText}</span>}
//               </h2>
//             </div>

//             <div
//               className="grid grid-cols-1 gap-4 sm:grid-cols-3"
//               style={{ gridTemplateColumns: `repeat(${Math.min(communityCards.length || 3, 3)}, minmax(0, 1fr))` }}
//             >
//               {communityCards.map((card, idx) => {
//                 const num = Number(String(card.count).replace(/,/g, "")) || 0;
//                 return (
//                   <div
//                     key={idx}
//                     className="flex flex-col items-center rounded-2xl border bg-white p-4 text-center shadow-sm sm:p-5"
//                     style={{ borderColor: BORDER }}
//                   >
//                     <span className="mb-1.5 text-2xl">{card.emoji}</span>
//                     <div
//                       className="stat-counter mb-1 text-2xl font-extrabold tabular-nums sm:text-3xl"
//                       style={{ color: BRAND, fontFamily: FONT_HEADING }}
//                       data-target={num}
//                       data-suffix={card.suffix || ""}
//                     >
//                       {num.toLocaleString()}
//                       {card.suffix || ""}
//                     </div>
//                     <div className="text-[11px] font-semibold uppercase tracking-wider sm:text-xs" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                       {card.label}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             FINAL CTA
//         ====================================================== */}
//         <section id="final-cta" className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div
//               className="relative grid grid-cols-1 items-center gap-5 overflow-hidden rounded-3xl p-5 shadow-lg sm:p-6 lg:grid-cols-12 lg:p-8"
//               style={{ background: `linear-gradient(135deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 45%, #C9E9F4 100%)` }}
//             >
//               <div className="pointer-events-none absolute inset-0" aria-hidden="true">
//                 <span className="absolute left-6 top-6 text-xl animate-twinkle">⭐</span>
//                 <span className="absolute right-8 top-10 text-lg animate-twinkle" style={{ animationDelay: "0.6s" }}>✨</span>
//                 <span className="absolute bottom-6 left-10 text-lg animate-float-gentle" style={{ opacity: 0.5 }}>🎈</span>
//               </div>

//               <div className="relative z-10 flex flex-col items-start gap-3 lg:col-span-6">
//                 {finalCta?.badge && (
//                   <span
//                     className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm"
//                     style={{ backgroundColor: SUNNY_GLOW, color: "#5B4E00", fontFamily: FONT_BODY }}
//                   >
//                     <span>🎉</span>
//                     {finalCta.badge.replace(/^[^\s]+\s/, "")}
//                   </span>
//                 )}
//                 <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-[2.5rem]" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
//                   {finalCta?.title}{" "}
//                   {finalCta?.highlightedText && <span style={{ color: BRAND }}>{finalCta.highlightedText}</span>}
//                 </h2>
//                 {finalCta?.description && (
//                   <p className="max-w-lg text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
//                     {finalCta.description}
//                   </p>
//                 )}
//                 {finalCtaBtn?.isActive !== false && finalCtaBtn?.text && (
//                   <Link
//                     href={finalCtaBtn.link || "/products"}
//                     className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
//                     style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
//                   >
//                     <span>🏪</span>
//                     {finalCtaBtn.text}
//                   </Link>
//                 )}
//               </div>

//               <div className="flex justify-center lg:col-span-6">
//                 <div className="w-full max-w-sm animate-float-gentle">
//                   <img
//                     src={finalCta?.rightImage || "/images/cta_mascot_waving.jpg"}
//                     alt={finalCta?.rightImageAlt || "CTA image"}
//                     className="h-56 w-full object-contain sm:h-64 md:h-72"
//                     onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
//                   />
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




"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// ============================================================
// TOYMART BRAND TOKENS
// ============================================================
const BRAND = "#2f686e";
const BRAND_LIGHT = "#D4EDEE";
const BRAND_SOFT_BG = "#F8FBFB";
const PEACH_GLOW = "#FFEEE1";
const MINT_GLOW = "#D0FAE7";
const SUNNY_GLOW = "#FFF1BA";
const SKY_GLOW = "#E6F4FA";
const SKY_DEEP = "#D4EFF7";
const TEXT_PRIMARY = "#1f2937";
const TEXT_MUTED = "#6b7280";
const BORDER = "#e5e7eb";

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const ABOUT_API = `${API_BASE}/api/about/page`;
const CATEGORIES_API = `${API_BASE}/api/categories`;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300&h=300&fit=crop";

const FALLBACK_CATEGORIES = [
  { _id: "toys", name: "Toys", image: FALLBACK_IMAGE },
  { _id: "educational", name: "Educational Toys", image: FALLBACK_IMAGE },
  { _id: "baby", name: "Baby Toys", image: FALLBACK_IMAGE },
  { _id: "outdoor", name: "Outdoor Toys", image: FALLBACK_IMAGE },
];

const CIRCLE_BACKGROUNDS = [
  PEACH_GLOW, SKY_GLOW, MINT_GLOW, SUNNY_GLOW,
  SKY_DEEP, BRAND_LIGHT, PEACH_GLOW, SKY_GLOW,
];

// ============================================================
// DEFAULT FALLBACK DATA
// ============================================================
const DEFAULT_ABOUT = {
  hero: {
    leftImage: "/images/hero_teddy_left.jpg",
    leftImageAlt: "Teddy bear holding a colorful gift box",
    rightImage: "/images/hero_robot_right.jpg",
    rightImageAlt: "Friendly toy robot playing with toys",
    badge: "Welcome to Our Toy World",
    title: "Welcome to the Wonderful World of",
    highlightedText: "Toy Mart!",
    description: "Where little imaginations grow and big adventures begin.",
    primaryButton: { text: "Explore Our Toys", link: "/products", isActive: true },
  },
  ourStory: {
    title: "Every Great Adventure Starts With a",
    highlightedText: "Little Imagination.",
    description: "",
    leftImage: "/images/story_magic_box.jpg",
    leftImageAlt: "A child opening a magical glowing toy box",
    imageCaption: "Inside the Magical Toy Box",
    cards: [
      { title: "Why Toy Mart Was Started", description: "Toy Mart began at a kitchen table with a simple wish: to replace fleeting plastic clutter with thoughtfully crafted toys that turn everyday afternoons into unforgettable adventures." },
      { title: "The Spark of Inspiration", description: "Inspired by the wide-eyed gasp of a child opening a wooden toy chest, we set out to build an online toy store that feels as magical as stepping into a neighborhood storybook shop." },
      { title: "Our Passion for Pure Joy", description: "Every plush friend, wooden puzzle, and building set is chosen to nurture curiosity, encourage hands-on discovery, and fill homes with genuine laughter." },
      { title: "Quality Toys for Every Family", description: "We believe safe, durable, imagination-fueling toys should be accessible to every family—never locked behind luxury price tags." },
    ],
  },
  missionVision: {
    badge: "🌟 Big Dreams, Little Hands",
    title: "More Than Just Toys, We Create",
    highlightedText: "Little Moments of Joy.",
    mission: { badge: "🚀 Our Mission", title: "Sparking Curiosity Every Day", description: "Making learning, creativity, and fun accessible to every child.", image: "/images/mission_tower.jpg", imageAlt: "Child building a colorful tower with wooden blocks" },
    vision: { badge: "☀️ Our Vision", title: "A World Built on Playtime", description: "Becoming a trusted destination for joyful childhood experiences.", image: "/images/vision_playground.jpg", imageAlt: "Children playing together in a pastel playground" },
  },
  whyParents: {
    badge: "💚 Trusted by Families",
    title: "Little Reasons to Love",
    highlightedText: "Toy Mart!",
    cards: [
      { emoji: "🛡️", title: "Quality-Checked Toys", description: "Child-safe, non-toxic materials tested for endless rough-and-tumble play." },
      { emoji: "💰", title: "Affordable Prices", description: "Honest, everyday family pricing so magic fits every birthday and milestone." },
      { emoji: "🚚", title: "Reliable Delivery", description: "Speedy, carefully packed parcels arriving right on time for big surprises." },
      { emoji: "😊", title: "Happy Customer Experience", description: "Easy browsing, gift wrapping options, and hassle-free returns for parents." },
      { emoji: "🧩", title: "Toys That Inspire Learning", description: "Playful picks that build motor skills, problem-solving, and creative confidence." },
      { emoji: "💬", title: "Friendly Customer Support", description: "Warm, helpful toy specialists ready to recommend the perfect gift." },
    ],
  },
  toyUniverse: {
    badge: "🌈 Explore Our Toy Universe",
    title: "A Little Something for",
    highlightedText: "Every Little Mind!",
    rowHeader: "Browse Top Categories",
  },
  ourPromise: {
    badge: "✅ Our Promise",
    title: "Every Toy Carries a",
    highlightedText: "Little Happiness.",
    description: "When a Toy Mart box arrives on your doorstep, we want the excitement to start before the tape is even peeled. Here is our promise to every family:",
    rightImage: "/images/promise_gift_box.jpg",
    rightImageAlt: "Gift box opening with toys and confetti",
    items: [
      { emoji: "✅", text: "Quality products crafted and safety-checked for lasting play" },
      { emoji: "💰", text: "Honest pricing with zero hidden surprises" },
      { emoji: "🛍️", text: "A smooth, joyful shopping experience from click to unbox" },
      { emoji: "😊", text: "Wholehearted customer satisfaction, guaranteed" },
      { emoji: "🎉", text: "Bringing happiness and wonder to every family" },
    ],
  },
  community: {
    badge: "👨‍👩‍👧 Our Happy Community",
    title: "Little Toys,",
    highlightedText: "Big Smiles!",
    cards: [
      { emoji: "👨‍👩‍👧", count: "15000", suffix: "+", label: "Happy Families" },
      { emoji: "🧩", count: "1200", suffix: "+", label: "Toy Collections" },
      { emoji: "🚚", count: "48000", suffix: "+", label: "Successful Deliveries" },
    ],
  },
  finalCta: {
    badge: "🎉 Let the Fun Begin!",
    title: "Little Toys. Big Adventures.",
    highlightedText: "Endless Smiles!",
    description: "Discover toys that inspire imagination, creativity, and endless happiness. Your next little adventure starts here!",
    rightImage: "/images/cta_mascot_waving.jpg",
    rightImageAlt: "Toy Mart mascot waving",
    primaryButton: { text: "Shop Now", link: "/products", isActive: true },
  },
};

// ============================================================
// ANIMATIONS
// ============================================================
const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const STORY_CARD_THEMES = [
  { wrapper: { bg: "#F8FBFB", border: BORDER }, badge: { bg: BRAND, color: "#FFFFFF" }, ml: "md:ml-8" },
  { wrapper: { bg: SKY_GLOW, border: `${BRAND}26` }, badge: { bg: SUNNY_GLOW, color: "#5B4E00" }, ml: "md:ml-16" },
  { wrapper: { bg: MINT_GLOW, border: "#40665726" }, badge: { bg: "#406657", color: "#FFFFFF" }, ml: "md:ml-6" },
  { wrapper: { bg: PEACH_GLOW, border: `${BRAND}26` }, badge: { bg: BRAND, color: "#FFFFFF" }, ml: "md:ml-12" },
];

const WHY_CARD_THEMES = [
  { bg: MINT_GLOW }, { bg: SKY_GLOW }, { bg: PEACH_GLOW },
  { bg: SKY_DEEP }, { bg: SUNNY_GLOW }, { bg: BRAND_LIGHT },
];

const PROMISE_ITEM_THEMES = [
  { bg: MINT_GLOW }, { bg: SUNNY_GLOW }, { bg: SKY_GLOW }, { bg: PEACH_GLOW }, { bg: BRAND_LIGHT },
];

// ============================================================
// SUB-COMPONENTS
// ============================================================
function CircleCategory({ category, index }) {
  const bgColor = CIRCLE_BACKGROUNDS[index % CIRCLE_BACKGROUNDS.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4) }}
      className="flex flex-col items-center"
    >
      <Link href={`/products?category=${category.slug || category._id}`} className="group flex flex-col items-center text-center">
        <motion.div
          whileHover={{ y: -5, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative h-16 w-16 overflow-hidden rounded-full shadow-sm transition-shadow duration-300 group-hover:shadow-lg sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28"
          style={{ backgroundColor: bgColor }}
        >
          <img
            src={category.image || FALLBACK_IMAGE}
            alt={category.name}
            loading="lazy"
            className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMAGE; }}
          />
        </motion.div>
        <h3
          className="mt-2 max-w-[100px] text-center text-[11px] font-bold leading-5 transition-colors duration-300 group-hover:text-[#2f686e] sm:max-w-[120px] sm:text-xs md:text-sm"
          style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
        >
          {category.name}
        </h3>
      </Link>
    </motion.div>
  );
}

function CategorySkeleton() {
  return (
    <div className="flex flex-col items-center">
      <div className="h-16 w-16 animate-pulse rounded-full bg-gray-200 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28" />
      <div className="mt-2 h-3 w-16 animate-pulse rounded bg-gray-200" />
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-40 w-full animate-pulse rounded-2xl bg-gray-200" />
      <div className="mt-4 h-6 w-1/2 animate-pulse rounded bg-gray-200" />
      <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-gray-200" />
    </div>
  );
}

// ============================================================
// MAIN
// ============================================================
export default function AboutClient() {
  const [about, setAbout] = useState(DEFAULT_ABOUT);
  const [aboutLoading, setAboutLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    if (aboutLoading) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const counters = document.querySelectorAll(".stat-counter");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          const target = Number(element.getAttribute("data-target") || 0);
          const suffix = element.getAttribute("data-suffix") || "";
          const duration = 900;
          let startTime = null;

          const animate = (timestamp) => {
            if (startTime === null) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = Math.floor(progress * target);
            element.textContent = current.toLocaleString() + suffix;
            if (progress < 1) window.requestAnimationFrame(animate);
            else element.textContent = target.toLocaleString() + suffix;
          };
          window.requestAnimationFrame(animate);
          observer.unobserve(element);
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [aboutLoading, about.community?.cards?.length]);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await fetch(ABOUT_API);
        if (!res.ok) throw new Error("Failed to fetch about");
        const json = await res.json();
        if (json?.success && json?.data) {
          setAbout({
            hero:          { ...DEFAULT_ABOUT.hero,          ...json.data.hero },
            ourStory:      { ...DEFAULT_ABOUT.ourStory,      ...json.data.ourStory },
            missionVision: { ...DEFAULT_ABOUT.missionVision, ...json.data.missionVision },
            whyParents:    { ...DEFAULT_ABOUT.whyParents,    ...json.data.whyParents },
            toyUniverse:   { ...DEFAULT_ABOUT.toyUniverse,   ...json.data.toyUniverse },
            ourPromise:    { ...DEFAULT_ABOUT.ourPromise,    ...json.data.ourPromise },
            community:     { ...DEFAULT_ABOUT.community,     ...json.data.community },
            finalCta:      { ...DEFAULT_ABOUT.finalCta,      ...json.data.finalCta },
          });
        }
      } catch (e) {
        console.error("About fetch error:", e);
      } finally {
        setAboutLoading(false);
      }
    };
    fetchAbout();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(CATEGORIES_API);
        if (!response.ok) throw new Error("Failed to fetch categories");
        const result = await response.json();
        const categoryData = Array.isArray(result) ? result : result.categories || result.data || [];
        const formatted = categoryData.map((c) => ({
          _id: c._id,
          name: c.name,
          image: c.image?.url || c.image || FALLBACK_IMAGE,
          slug: c.slug,
        }));
        setCategories(formatted.length > 0 ? formatted : FALLBACK_CATEGORIES);
      } catch (error) {
        console.error("Category fetch error:", error);
        setCategories(FALLBACK_CATEGORIES);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const displayedCategories = categories.slice(0, 8);
  const { hero, ourStory, missionVision, whyParents, toyUniverse, ourPromise, community, finalCta } = about;

  const storyCards      = (ourStory?.cards || []).filter((c) => c.isActive !== false);
  const whyCards        = (whyParents?.cards || []).filter((c) => c.isActive !== false);
  const promiseItems    = (ourPromise?.items || []).filter((c) => c.isActive !== false);
  const communityCards  = (community?.cards || []).filter((c) => c.isActive !== false);

  const heroBtn     = hero?.primaryButton;
  const finalCtaBtn = finalCta?.primaryButton;

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-x-clip bg-white" style={{ fontFamily: FONT_BODY }}>
        {/* ======================================================
            HERO — super compact, images capped in height
        ====================================================== */}
        {/* ======================================================
    HERO — same bg as Contact page, tall images that don't
    affect the hero height + entrance animations
====================================================== */}
<section
  id="hero"
  className="relative overflow-hidden -mt-16"
  style={{
    background: `linear-gradient(180deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 55%, #F0FAFF 100%)`,
  }}
>
  {/* Floating decorations (same feel as Contact hero) */}
  <div
    className="pointer-events-none absolute inset-0 mx-auto max-w-7xl"
    aria-hidden="true"
  >
    <svg
      className="absolute left-4 top-3 h-8 w-14 sm:left-10 sm:top-4 sm:h-12 sm:w-20"
      viewBox="0 0 96 56"
      fill="rgba(255,255,255,0.95)"
      style={{ animation: "floatSlow 4.5s ease-in-out infinite" }}
    >
      <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
    </svg>
    <svg
      className="absolute right-4 top-6 hidden h-8 w-12 sm:block sm:right-16 sm:top-10 sm:h-10 sm:w-16"
      viewBox="0 0 96 56"
      fill="rgba(255,255,255,0.85)"
      style={{ animation: "floatSlow 5.2s ease-in-out infinite" }}
    >
      <path d="M24 48h48a14 14 0 0 0 3-27.7A20 20 0 0 0 36 14a16 16 0 0 0-12 34z" />
    </svg>
    <svg
      className="absolute left-1/2 top-4 h-5 w-5 sm:top-6 sm:h-7 sm:w-7"
      viewBox="0 0 24 24"
      fill={SUNNY_GLOW}
      style={{ animation: "floatSlow 5.2s ease-in-out infinite" }}
    >
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
    <div className="absolute bottom-4 left-4 hidden -rotate-6 gap-1 lg:flex lg:bottom-6 lg:left-8">
      {["T", "O", "Y"].map((letter, i) => (
        <div
          key={letter}
          className="flex h-8 w-8 items-center justify-center rounded-md border-2 shadow-sm"
          style={{
            backgroundColor: [MINT_GLOW, SUNNY_GLOW, "#FFFFFF"][i],
            borderColor: ["#40665766", "#5B4E0066", `${BRAND}4D`][i],
          }}
        >
          <span
            className="text-sm font-bold"
            style={{
              color: [BRAND, "#5B4E00", BRAND][i],
              fontFamily: FONT_HEADING,
            }}
          >
            {letter}
          </span>
        </div>
      ))}
    </div>
  </div>

  {/*
    Fixed-height container:
    - `relative`
    - explicit height per breakpoint (so images never grow it)
    - images are `absolute` inside → they can be any height
      and still won't push the section taller
  */}
  <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {aboutLoading ? (
      <PageSkeleton />
    ) : (
      <div className="relative flex h-[260px] items-center justify-center sm:h-[280px] md:h-[320px] lg:h-[360px]">

        {/* LEFT IMAGE — drop-in from top-left */}
        <motion.div
          initial={{ opacity: 0, y: -80, x: -40, rotate: -8 }}
          animate={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block"
          aria-hidden="true"
        >
          <div className="relative w-[150px] animate-float-gentle sm:w-[180px] md:w-[220px] lg:w-[250px]">
            <img
              src={hero?.leftImage || "/images/hero_teddy_left.jpg"}
              alt={hero?.leftImageAlt || "Left image"}
              className="h-auto w-full object-contain drop-shadow-md"
              onError={(e) => {
                e.currentTarget.src = "/images/contact-hero.jpg";
              }}
            />
          </div>
        </motion.div>

        {/* CENTER TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
          className="relative z-10 flex max-w-2xl flex-col items-center gap-2.5 px-2 text-center sm:gap-3"
        >
          {hero?.badge && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-sm sm:text-[11px]"
              style={{
                color: BRAND,
                borderColor: `${BRAND}66`,
                fontFamily: FONT_BODY,
              }}
            >
              <span>✨</span>
              {hero.badge}
            </span>
          )}

          <h1
            className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl lg:text-[2.4rem]"
            style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
          >
            {hero?.title}{" "}
            {hero?.highlightedText && (
              <span style={{ color: BRAND }}>{hero.highlightedText}</span>
            )}
          </h1>

          {hero?.description && (
            <p
              className="max-w-xl text-[12px] leading-relaxed sm:text-[13px] md:text-sm"
              style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
            >
              {hero.description}
            </p>
          )}

          {heroBtn?.isActive !== false && heroBtn?.text && (
            <div className="pt-1">
              <Link
                href={heroBtn.link || "/products"}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:px-6 sm:text-sm"
                style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
              >
                <span>🧸</span>
                {heroBtn.text}
              </Link>
            </div>
          )}
        </motion.div>

        {/* RIGHT IMAGE — drop-in from top-right */}
        <motion.div
          initial={{ opacity: 0, y: -80, x: 40, rotate: 8 }}
          animate={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 sm:block"
          aria-hidden="true"
        >
          <div className="relative w-[150px] animate-float-reverse sm:w-[180px] md:w-[220px] lg:w-[250px]">
            <img
              src={hero?.rightImage || "/images/hero_robot_right.jpg"}
              alt={hero?.rightImageAlt || "Right image"}
              className="h-auto w-full object-contain drop-shadow-md"
              onError={(e) => {
                e.currentTarget.src = "/images/contact-hero.jpg";
              }}
            />
          </div>
        </motion.div>

        {/* MOBILE — small images inline below text */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="absolute bottom-0 left-1 block sm:hidden"
          aria-hidden="true"
        >
          <img
            src={hero?.leftImage || "/images/hero_teddy_left.jpg"}
            alt=""
            className="h-24 w-auto max-w-[42vw] object-contain drop-shadow-sm"
            onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="absolute bottom-0 right-1 block sm:hidden"
          aria-hidden="true"
        >
          <img
            src={hero?.rightImage || "/images/hero_robot_right.jpg"}
            alt=""
            className="h-24 w-auto max-w-[42vw] object-contain drop-shadow-sm"
            onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
          />
        </motion.div>
      </div>
    )}
  </div>

  {/* Cloud wave — same as Contact page */}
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
            OUR STORY — sticky left image working correctly
        ====================================================== */}
       
<section id="our-story" className="relative bg-white py-6 sm:py-8 lg:py-10">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-4 max-w-3xl sm:mb-6">
      <h2
        className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl"
        style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
      >
        {ourStory?.title}{" "}
        {ourStory?.highlightedText && (
          <span style={{ color: BRAND }}>
            {ourStory.highlightedText}
          </span>
        )}
      </h2>
    </div>

    <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-8">
      {/* Left sticky image and compact promise card */}
      <div className="relative lg:col-span-5">
        <div className="lg:sticky lg:top-20">
          {/* Story image */}
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src={ourStory?.leftImage || "/images/story_magic_box.jpg"}
              alt={ourStory?.leftImageAlt || "Toy Mart story"}
              className="h-56 w-full object-cover sm:h-72 lg:h-[360px]"
              onError={(e) => {
                e.currentTarget.src = "/images/contact-hero.jpg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-3 left-3">
              <span className="rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-gray-800 shadow-sm">
                ✨ Made for Little Moments
              </span>
            </div>
          </div>

          {/* Compact Toy Mart promise card */}
          {/* Compact Toy Mart Promise Card */}
<div className="relative mt-3 overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-100 p-3.5 shadow-sm sm:p-4">
  <div className="pointer-events-none absolute -right-3 -top-5 text-6xl opacity-[0.08]">
    🎈
  </div>

  <div className="relative">
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-lg shadow-sm">
        🎁
      </div>

      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-amber-700">
          The Toy Mart Promise
        </p>
        <h3
          className="text-base font-extrabold leading-tight sm:text-lg"
          style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
        >
          Little Toys, <span style={{ color: BRAND }}>Big Dreams!</span>
        </h3>
      </div>
    </div>

    <p
      className="mt-1.5 text-[11px] leading-relaxed text-gray-600 sm:text-xs"
      style={{ fontFamily: FONT_BODY }}
    >
      Toys that spark creativity, inspire learning, and make childhood unforgettable.
    </p>

    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-amber-200/80 pt-2.5">
      {[
        { icon: "🛡️", label: "Safe Toys" },
        { icon: "🧠", label: "Learning" },
        { icon: "💖", label: "Happiness" },
      ].map((item, index) => (
        <div key={index} className="flex items-center gap-1">
          <span className="text-sm">{item.icon}</span>
          <span className="text-[9px] font-bold text-gray-700 sm:text-[10px]">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>
        </div>
      </div>

      {/* Right story cards */}
      <div className="relative flex flex-col gap-3 lg:col-span-7">
        <svg
          className="pointer-events-none absolute bottom-8 left-8 top-8 hidden h-[calc(100%-4rem)] w-12 md:block"
          viewBox="0 0 64 500"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ color: `${BRAND}33` }}
        >
          <path
            d="M32 0 C 60 80, 4 160, 32 250 C 60 340, 4 420, 32 500"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
        </svg>

        {storyCards.map((item, idx) => {
          const theme = STORY_CARD_THEMES[idx % STORY_CARD_THEMES.length];

          return (
            <motion.article
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className={`relative rounded-2xl border p-3.5 shadow-sm sm:p-5 md:p-6 ${theme.ml}`}
              style={{
                backgroundColor: theme.wrapper.bg,
                borderColor: theme.wrapper.border,
                color: TEXT_PRIMARY,
              }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm sm:h-10 sm:w-10"
                  style={{
                    backgroundColor: theme.badge.bg,
                    color: theme.badge.color,
                    fontFamily: FONT_HEADING,
                  }}
                >
                  {idx + 1}
                </span>

                <div className="min-w-0">
                  <h3
                    className="mb-1.5 text-base font-bold sm:text-lg"
                    style={{ fontFamily: FONT_HEADING }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[13px] leading-relaxed sm:text-sm"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </div>
</section>


        {/* ======================================================
            MISSION & VISION
        ====================================================== */}
        <section id="mission-vision" className="bg-white py-6 sm:py-8 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-6">
              {missionVision?.badge && (
                <span
                  className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: SUNNY_GLOW, color: "#5B4E00", fontFamily: FONT_BODY }}
                >
                  <span>🌟</span>
                  {missionVision.badge.replace(/^[^\s]+\s/, "")}
                </span>
              )}
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                {missionVision?.title}{" "}
                {missionVision?.highlightedText && <span style={{ color: BRAND }}>{missionVision.highlightedText}</span>}
              </h2>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-3 sm:gap-4 lg:grid-cols-2">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl p-4 shadow-md sm:p-5"
                style={{ backgroundColor: SKY_GLOW }}
              >
                <div className="relative z-10">
                  {missionVision?.mission?.badge && (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold shadow-sm" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
                      <span>🚀</span>
                      {missionVision.mission.badge.replace(/^[^\s]+\s/, "")}
                    </span>
                  )}
                  <h3 className="mb-1.5 text-lg font-bold sm:text-xl md:text-2xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                    {missionVision?.mission?.title}
                  </h3>
                  <p className="max-w-md text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                    {missionVision?.mission?.description}
                  </p>
                </div>
                {missionVision?.mission?.image && (
                  <div className="relative mt-1">
                    <img
                      src={missionVision.mission.image}
                      alt={missionVision.mission.imageAlt || missionVision.mission.title}
                      className="h-40 w-full rounded-lg object-cover shadow-sm sm:h-44 md:h-52"
                      onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
                    />
                  </div>
                )}
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl p-4 shadow-md sm:p-5"
                style={{ backgroundColor: MINT_GLOW }}
              >
                <div className="relative z-10">
                  {missionVision?.vision?.badge && (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold shadow-sm" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
                      <span>☀️</span>
                      {missionVision.vision.badge.replace(/^[^\s]+\s/, "")}
                    </span>
                  )}
                  <h3 className="mb-1.5 text-lg font-bold sm:text-xl md:text-2xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                    {missionVision?.vision?.title}
                  </h3>
                  <p className="max-w-md text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                    {missionVision?.vision?.description}
                  </p>
                </div>
                {missionVision?.vision?.image && (
                  <div className="relative mt-1">
                    <img
                      src={missionVision.vision.image}
                      alt={missionVision.vision.imageAlt || missionVision.vision.title}
                      className="h-40 w-full rounded-lg object-cover shadow-sm sm:h-44 md:h-52"
                      onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
                    />
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ======================================================
            WHY PARENTS
        ====================================================== */}
        <section id="why-parents" className="relative overflow-hidden py-6 sm:py-8 lg:py-10" style={{ backgroundColor: BRAND_SOFT_BG }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-6">
              {whyParents?.badge && (
                <span
                  className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: `${BRAND}1A`, color: BRAND, fontFamily: FONT_BODY }}
                >
                  <span>💚</span>
                  {whyParents.badge.replace(/^[^\s]+\s/, "")}
                </span>
              )}
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                {whyParents?.title}{" "}
                {whyParents?.highlightedText && <span style={{ color: BRAND }}>{whyParents.highlightedText}</span>}
              </h2>
            </div>

            <div className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">
              {whyCards.map((item, idx) => {
                const theme = WHY_CARD_THEMES[idx % WHY_CARD_THEMES.length];
                return (
                  <motion.div
                    key={idx}
                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                    className="group flex h-full min-w-0 flex-col items-center rounded-xl border bg-white p-2.5 text-center shadow-sm transition-transform hover:-translate-y-1 sm:rounded-2xl sm:p-4 lg:p-5"
                    style={{ borderColor: BORDER }}
                  >
                    <div
                      className="mb-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl shadow-sm transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:text-3xl lg:h-[4.5rem] lg:w-[4.5rem] lg:text-4xl"
                      style={{ backgroundColor: theme.bg }}
                    >
                      <span aria-hidden="true">{item.emoji}</span>
                    </div>
                    <h3 className="mb-1 text-[12px] font-bold leading-snug sm:text-sm lg:text-base" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                      {item.title}
                    </h3>
                    <p className="text-[10px] leading-snug sm:text-[12px] lg:text-[13px]" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            TOY UNIVERSE
        ====================================================== */}
        <section id="toy-universe" className="bg-white py-8 sm:py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-6">
              {toyUniverse?.badge && (
                <span
                  className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: SKY_GLOW, color: BRAND, fontFamily: FONT_BODY }}
                >
                  <span>🌈</span>
                  {toyUniverse.badge.replace(/^[^\s]+\s/, "")}
                </span>
              )}
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                {toyUniverse?.title}{" "}
                {toyUniverse?.highlightedText && <span style={{ color: BRAND }}>{toyUniverse.highlightedText}</span>}
              </h2>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold sm:text-lg" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                {toyUniverse?.rowHeader || "Browse Top Categories"}
              </h3>
              {categories.length > 8 && (
                <Link href="/products" className="text-sm font-semibold transition-colors hover:underline" style={{ color: BRAND }}>
                  View All
                </Link>
              )}
            </div>

            <div className="grid grid-cols-4 justify-items-center gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-x-4">
              {categoriesLoading
                ? Array.from({ length: 8 }).map((_, index) => <CategorySkeleton key={index} />)
                : displayedCategories.map((category, index) => (
                    <CircleCategory key={category._id} category={category} index={index} />
                  ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            OUR PROMISE — right image height matches left column
        ====================================================== */}
        <section id="our-promise" className="py-6 sm:py-8 lg:py-10" style={{ backgroundColor: BRAND_SOFT_BG }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/*
              `items-stretch` so both columns have equal height.
              Right column is `relative` with `min-h-[320px]` and an absolutely-
              positioned image filling it → image height == left column height.
            */}
            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-7">
              <div className="order-2 flex flex-col gap-3 lg:order-1 lg:col-span-6">
                <div>
                  {ourPromise?.badge && (
                    <span
                      className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ backgroundColor: MINT_GLOW, color: "#1F3D32", fontFamily: FONT_BODY }}
                    >
                      <span>✅</span>
                      {ourPromise.badge.replace(/^[^\s]+\s/, "")}
                    </span>
                  )}
                  <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                    {ourPromise?.title}{" "}
                    {ourPromise?.highlightedText && <span style={{ color: BRAND }}>{ourPromise.highlightedText}</span>}
                  </h2>
                </div>
                {ourPromise?.description && (
                  <p className="text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                    {ourPromise.description}
                  </p>
                )}

                <ul className="flex flex-col gap-2">
                  {promiseItems.map((item, i) => {
                    const theme = PROMISE_ITEM_THEMES[i % PROMISE_ITEM_THEMES.length];
                    return (
                      <li key={i} className="flex items-center gap-3 rounded-xl border bg-white p-2.5 shadow-sm" style={{ borderColor: BORDER }}>
                        <span
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
                          style={{ backgroundColor: theme.bg }}
                        >
                          {item.emoji}
                        </span>
                        <span className="text-[12px] font-semibold leading-snug sm:text-[13px]" style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}>
                          {item.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* RIGHT IMAGE — fills the row height (matches left column) */}
              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="relative h-56 w-full overflow-hidden rounded-xl shadow-md sm:h-72 lg:h-full lg:min-h-[420px]">
                  <img
                    src={ourPromise?.rightImage || "/images/promise_gift_box.jpg"}
                    alt={ourPromise?.rightImageAlt || "Promise image"}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            COMMUNITY
        ====================================================== */}
        <section id="community" className="py-6 sm:py-8 lg:py-10" style={{ backgroundColor: SKY_GLOW }}>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-6">
              {community?.badge && (
                <span
                  className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                >
                  <span>👨‍👩‍👧</span>
                  {community.badge.replace(/^[^\s]+\s/, "")}
                </span>
              )}
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                {community?.title}{" "}
                {community?.highlightedText && <span style={{ color: BRAND }}>{community.highlightedText}</span>}
              </h2>
            </div>

            <div
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
              style={{ gridTemplateColumns: `repeat(${Math.min(communityCards.length || 3, 3)}, minmax(0, 1fr))` }}
            >
              {communityCards.map((card, idx) => {
                const num = Number(String(card.count).replace(/,/g, "")) || 0;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center rounded-2xl border bg-white p-4 text-center shadow-sm sm:p-5"
                    style={{ borderColor: BORDER }}
                  >
                    <span className="mb-1.5 text-2xl">{card.emoji}</span>
                    <div
                      className="stat-counter mb-1 text-2xl font-extrabold tabular-nums sm:text-3xl"
                      style={{ color: BRAND, fontFamily: FONT_HEADING }}
                      data-target={num}
                      data-suffix={card.suffix || ""}
                    >
                      {num.toLocaleString()}
                      {card.suffix || ""}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider sm:text-xs" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                      {card.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            FINAL CTA
        ====================================================== */}
        <section id="final-cta" className="relative overflow-hidden bg-white py-6 sm:py-8 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className="relative grid grid-cols-1 items-center gap-5 overflow-hidden rounded-3xl p-5 shadow-lg sm:p-6 lg:grid-cols-12 lg:p-8"
              style={{ background: `linear-gradient(135deg, ${SKY_GLOW} 0%, ${SKY_DEEP} 45%, #C9E9F4 100%)` }}
            >
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute left-6 top-6 text-xl animate-twinkle">⭐</span>
                <span className="absolute right-8 top-10 text-lg animate-twinkle" style={{ animationDelay: "0.6s" }}>✨</span>
                <span className="absolute bottom-6 left-10 text-lg animate-float-gentle" style={{ opacity: 0.5 }}>🎈</span>
              </div>

              <div className="relative z-10 flex flex-col items-start gap-3 lg:col-span-6">
                {finalCta?.badge && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shadow-sm"
                    style={{ backgroundColor: SUNNY_GLOW, color: "#5B4E00", fontFamily: FONT_BODY }}
                  >
                    <span>🎉</span>
                    {finalCta.badge.replace(/^[^\s]+\s/, "")}
                  </span>
                )}
                <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-[2.5rem]" style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}>
                  {finalCta?.title}{" "}
                  {finalCta?.highlightedText && <span style={{ color: BRAND }}>{finalCta.highlightedText}</span>}
                </h2>
                {finalCta?.description && (
                  <p className="max-w-lg text-[13px] leading-relaxed sm:text-sm" style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}>
                    {finalCta.description}
                  </p>
                )}
                {finalCtaBtn?.isActive !== false && finalCtaBtn?.text && (
                  <Link
                    href={finalCtaBtn.link || "/products"}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ backgroundColor: BRAND, fontFamily: FONT_BODY }}
                  >
                    <span>🏪</span>
                    {finalCtaBtn.text}
                  </Link>
                )}
              </div>

              <div className="flex justify-center lg:col-span-6">
                <div className="w-full max-w-sm animate-float-gentle">
                  <img
                    src={finalCta?.rightImage || "/images/cta_mascot_waving.jpg"}
                    alt={finalCta?.rightImageAlt || "CTA image"}
                    className="h-56 w-full object-contain sm:h-64 md:h-72"
                    onError={(e) => { e.currentTarget.src = "/images/contact-hero.jpg"; }}
                  />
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