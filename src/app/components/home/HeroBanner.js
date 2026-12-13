
// "use client";

// import { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import { AnimatePresence, motion } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // ============================================================
// // FALLBACKS
// // ============================================================
// const FALLBACK_SLIDES = [
//   {
//     id: "fallback-1",
//     bgImage: "/Images/Gemini_Generated_Image_bcjwhcbcjwhcbcjw.jpg",
//     ctaHref: "",
//     alt: "Outdoor play and adventure",
//   },
//   {
//     id: "fallback-2",
//     bgImage: "/Images/Gemini_Generated_Image_2z8xbd2z8xbd2z8x.jpg",
//     ctaHref: "",
//     alt: "Child enjoying playtime",
//   },
//   {
//     id: "fallback-3",
//     bgImage: "/Images/82fccc84-4876-44e7-8875-3f96e1d85ee4.webp",
//     ctaHref: "",
//     alt: "Educational toys and learning activities",
//   },
//   {
//     id: "fallback-4",
//     bgImage: "/Images/e597b7743bbc9c5f59d4ceeecbc84f52.jpg",
//     ctaHref: "",
//     alt: "Toys and playtime collection",
//   },
// ];

// const FALLBACK_FEATURES = [
//   { icon: "🛡️", title: "Safe & Ad-Free" },
//   { icon: "⭐", title: "Expert Curated" },
//   { icon: "📚", title: "Learn Through Play" },
//   { icon: "❤️", title: "For Ages 4–12" },
// ];

// const AUTOPLAY_INTERVAL = 5000;

// export default function HeroBanner() {
//   const [slides, setSlides] = useState(FALLBACK_SLIDES);
//   const [features, setFeatures] = useState(FALLBACK_FEATURES);
//   const [video, setVideo] = useState(null);
//   const [mediaMode, setMediaMode] = useState("image");

//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   const touchStartX = useRef(null);

//   // ============================================================
//   // FETCH BANNER
//   // ============================================================
//   useEffect(() => {
//     let isMounted = true;

//     const fetchBanner = async () => {
//       try {
//         const response = await fetch(`${API_URL}/api/banners/homepage`, {
//           cache: "no-store",
//         });
//         if (!response.ok) throw new Error("Failed to fetch banner");

//         const data = await response.json();
//         if (!isMounted) return;

//         if (data.success && data.data) {
//           const mode = data.data.mediaMode === "video" ? "video" : "image";
//           setMediaMode(mode);

//           // Video
//           const v = data.data.video;
//           if (mode === "video" && v && (v.videoUrl || v.youtubeId)) {
//             setVideo(v);
//           } else {
//             setVideo(null);
//           }

//           // Images
//           const incomingSlides = (data.data.slides || []).map((s, idx) => ({
//             id: s.id || `slide-${idx}`,
//             bgImage: s.bgImage || "/placeholder.jpg",
//             ctaHref: s.ctaHref || "",
//             alt: `Banner slide ${idx + 1}`,
//           }));
//           if (incomingSlides.length > 0) setSlides(incomingSlides);

//           // Features
//           const incomingFeatures = (data.data.features || []).map((f) => ({
//             icon: f.icon || "",
//             title: f.title || "",
//           }));
//           if (incomingFeatures.length > 0) setFeatures(incomingFeatures);
//         }
//       } catch (error) {
//         console.error("Banner fetch error:", error);
//       } finally {
//         if (isMounted) setIsLoading(false);
//       }
//     };

//     fetchBanner();
//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   // ============================================================
//   // CAROUSEL NAVIGATION
//   // ============================================================
//   const goToSlide = (index) => {
//     setCurrentSlide((index + slides.length) % slides.length);
//   };
//   const nextSlide = () =>
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   const prevSlide = () =>
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

//   useEffect(() => {
//     if (currentSlide >= slides.length) setCurrentSlide(0);
//   }, [slides.length, currentSlide]);

//   // Autoplay only in image mode
//   useEffect(() => {
//     if (mediaMode !== "image") return;
//     if (isPaused || slides.length <= 1) return;
//     const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
//     return () => clearInterval(timer);
//   }, [isPaused, slides.length, mediaMode]);

//   // ============================================================
//   // TOUCH SWIPE
//   // ============================================================
//   const handleTouchStart = (event) => {
//     touchStartX.current = event.touches[0].clientX;
//   };
//   const handleTouchEnd = (event) => {
//     if (touchStartX.current === null) return;
//     const difference =
//       touchStartX.current - event.changedTouches[0].clientX;
//     if (Math.abs(difference) > 50) {
//       if (difference > 0) nextSlide();
//       else prevSlide();
//     }
//     touchStartX.current = null;
//   };

//   // ============================================================
//   // CLICK
//   // ============================================================
//   const handleSlideClick = (slide) => {
//     if (!slide?.ctaHref) return;
//     window.location.href = slide.ctaHref;
//   };

//   const handleVideoClick = () => {
//     if (!video?.ctaHref) return;
//     window.location.href = video.ctaHref;
//   };

//   // ============================================================
//   // LOADING
//   // ============================================================
//   if (isLoading) {
//     return (
//       <section
//         aria-label="Featured banners"
//         className="relative w-full bg-white"
//       >
//         <div className="relative aspect-[16/7] min-h-[190px] max-h-[520px] w-full overflow-hidden bg-gray-100 sm:aspect-[16/6] lg:aspect-[16/5.2]">
//           <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
//         </div>
//       </section>
//     );
//   }

//   const isVideoMode =
//     mediaMode === "video" &&
//     video &&
//     (video.source === "youtube" ? video.youtubeId : video.videoUrl);

//   if (!isVideoMode && !slides.length) return null;

//   const activeSlide = slides[currentSlide];

//   // YouTube embed URL
//   const youtubeSrc =
//     isVideoMode && video.source === "youtube" && video.youtubeId
//       ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=${
//           video.autoplay ? 1 : 0
//         }&mute=${video.muted ? 1 : 0}&loop=${
//           video.loop ? 1 : 0
//         }&playlist=${video.youtubeId}&controls=1&playsinline=1&rel=0&modestbranding=1`
//       : "";

//   return (
//     <section
//       aria-label="Featured banners"
//       className="relative w-full bg-white"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       onTouchStart={handleTouchStart}
//       onTouchEnd={handleTouchEnd}
//     >
//       {/* HERO */}
//       <div className="relative aspect-[16/7] min-h-[190px] max-h-[520px] w-full overflow-hidden bg-gray-100 sm:aspect-[16/6] lg:aspect-[16/5.2]">
//         {/* ---------- VIDEO MODE ---------- */}
//         {isVideoMode ? (
//           <div
//             className={`absolute inset-0 ${
//               video.ctaHref ? "cursor-pointer" : ""
//             }`}
//             onClick={handleVideoClick}
//             role={video.ctaHref ? "link" : undefined}
//             tabIndex={video.ctaHref ? 0 : undefined}
//             onKeyDown={(e) => {
//               if (
//                 video.ctaHref &&
//                 (e.key === "Enter" || e.key === " ")
//               ) {
//                 e.preventDefault();
//                 handleVideoClick();
//               }
//             }}
//           >
//             {video.source === "youtube" ? (
//               <iframe
//                 key={video.youtubeId}
//                 src={youtubeSrc}
//                 title="Hero video"
//                 className="absolute inset-0 h-full w-full"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                 allowFullScreen
//               />
//             ) : (
//               <video
//                 key={video.videoUrl}
//                 className="absolute inset-0 h-full w-full object-cover"
//                 src={video.videoUrl}
//                 poster={video.posterImage || undefined}
//                 autoPlay={video.autoplay !== false}
//                 muted={video.muted !== false}
//                 loop={video.loop !== false}
//                 playsInline
//                 controls={false}
//               />
//             )}
//           </div>
//         ) : (
//           /* ---------- IMAGE MODE (existing carousel) ---------- */
//           <AnimatePresence initial={false}>
//             <motion.div
//               key={activeSlide.id}
//               className={`absolute inset-0 ${
//                 activeSlide.ctaHref ? "cursor-pointer" : ""
//               }`}
//               initial={{ opacity: 0, scale: 1.025 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{
//                 opacity: { duration: 0.8, ease: "easeInOut" },
//                 scale: { duration: 5, ease: "linear" },
//               }}
//               onClick={() => handleSlideClick(activeSlide)}
//               role={activeSlide.ctaHref ? "link" : undefined}
//               tabIndex={activeSlide.ctaHref ? 0 : undefined}
//               onKeyDown={(e) => {
//                 if (
//                   activeSlide.ctaHref &&
//                   (e.key === "Enter" || e.key === " ")
//                 ) {
//                   e.preventDefault();
//                   handleSlideClick(activeSlide);
//                 }
//               }}
//             >
//               <Image
//                 src={activeSlide.bgImage}
//                 alt={activeSlide.alt}
//                 fill
//                 priority={currentSlide === 0}
//                 sizes="100vw"
//                 className="object-cover object-center"
//               />
//             </motion.div>
//           </AnimatePresence>
//         )}

//         {/* Arrows (image mode only) */}
//         {mediaMode === "image" && slides.length > 1 && (
//           <>
//             <button
//               type="button"
//               onClick={prevSlide}
//               aria-label="Previous banner"
//               className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#4A8A90] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white sm:left-5 sm:h-11 sm:w-11"
//             >
//               <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
//             </button>
//             <button
//               type="button"
//               onClick={nextSlide}
//               aria-label="Next banner"
//               className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#4A8A90] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white sm:right-5 sm:h-11 sm:w-11"
//             >
//               <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
//             </button>
//           </>
//         )}

//         {/* Dots (image mode only) */}
//         {mediaMode === "image" && slides.length > 1 && (
//           <div className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-14">
//             {slides.map((slide, index) => (
//               <button
//                 key={slide.id}
//                 type="button"
//                 onClick={() => goToSlide(index)}
//                 aria-label={`Go to banner ${index + 1}`}
//                 aria-current={index === currentSlide ? "true" : undefined}
//                 className={`h-2 rounded-full transition-all duration-500 ${
//                   index === currentSlide
//                     ? "w-7 bg-white shadow-md"
//                     : "w-2 bg-white/60 hover:bg-white"
//                 }`}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* FEATURE BAR */}
//       {features.length > 0 && (
//         <section className="relative z-20 mx-auto -mt-8 w-full max-w-[900px] px-4 sm:-mt-9">
//           <div className="grid grid-cols-2 rounded-[50px] border border-[#dcefe8] bg-white p-[10px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] md:grid-cols-4">
//             {features.map((feature, idx) => (
//               <div
//                 key={`${feature.title}-${idx}`}
//                 className="flex items-center justify-center gap-[7px] px-1 py-2 text-center text-[#34566b] sm:px-2"
//               >
//                 <span className="shrink-0 text-[17px] sm:text-[19px]">
//                   {feature.icon}
//                 </span>
//                 <span className="text-[10px] font-bold sm:text-xs md:text-[13px]">
//                   {feature.title}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </section>
//       )}
//     </section>
//   );
// }




"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ============================================================
// FALLBACKS
// ============================================================
const FALLBACK_SLIDES = [
  {
    id: "fallback-1",
    bgImage: "/Images/Gemini_Generated_Image_bcjwhcbcjwhcbcjw.jpg",
    ctaHref: "",
    alt: "Outdoor play and adventure",
  },
  {
    id: "fallback-2",
    bgImage: "/Images/Gemini_Generated_Image_2z8xbd2z8xbd2z8x.jpg",
    ctaHref: "",
    alt: "Child enjoying playtime",
  },
  {
    id: "fallback-3",
    bgImage: "/Images/82fccc84-4876-44e7-8875-3f96e1d85ee4.webp",
    ctaHref: "",
    alt: "Educational toys and learning activities",
  },
  {
    id: "fallback-4",
    bgImage: "/Images/e597b7743bbc9c5f59d4ceeecbc84f52.jpg",
    ctaHref: "",
    alt: "Toys and playtime collection",
  },
];

const FALLBACK_FEATURES = [
  { icon: "🛡️", title: "Safe & Ad-Free" },
  { icon: "⭐", title: "Expert Curated" },
  { icon: "📚", title: "Learn Through Play" },
  { icon: "❤️", title: "For Ages 4–12" },
];

const AUTOPLAY_INTERVAL = 5000;

export default function HeroBanner() {
  const [slides, setSlides] = useState(FALLBACK_SLIDES);
  const [features, setFeatures] = useState(FALLBACK_FEATURES);
  const [video, setVideo] = useState(null);
  const [mediaMode, setMediaMode] = useState("image");

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const touchStartX = useRef(null);

  // ============================================================
  // FETCH BANNER
  // ============================================================
  useEffect(() => {
    let isMounted = true;

    const fetchBanner = async () => {
      try {
        const response = await fetch(`${API_URL}/api/banners/homepage`, {
          cache: "no-store",
        });

        if (!response.ok) throw new Error("Failed to fetch banner");

        const data = await response.json();
        if (!isMounted) return;

        if (data.success && data.data) {
          const mode = data.data.mediaMode === "video" ? "video" : "image";
          setMediaMode(mode);

          // Video
          const v = data.data.video;
          if (mode === "video" && v && (v.videoUrl || v.youtubeId)) {
            setVideo(v);
          } else {
            setVideo(null);
          }

          // Images
          const incomingSlides = (data.data.slides || []).map((s, idx) => ({
            id: s.id || `slide-${idx}`,
            bgImage: s.bgImage || "/placeholder.jpg",
            ctaHref: s.ctaHref || "",
            alt: `Banner slide ${idx + 1}`,
          }));

          if (incomingSlides.length > 0) setSlides(incomingSlides);

          // Features
          const incomingFeatures = (data.data.features || []).map((f) => ({
            icon: f.icon || "",
            title: f.title || "",
          }));

          if (incomingFeatures.length > 0) setFeatures(incomingFeatures);
        }
      } catch (error) {
        console.error("Banner fetch error:", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchBanner();

    return () => {
      isMounted = false;
    };
  }, []);

  // ============================================================
  // CAROUSEL NAVIGATION
  // ============================================================
  const goToSlide = (index) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (currentSlide >= slides.length) setCurrentSlide(0);
  }, [slides.length, currentSlide]);

  // Autoplay only in image mode
  useEffect(() => {
    if (mediaMode !== "image") return;
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused, slides.length, mediaMode]);

  // ============================================================
  // TOUCH SWIPE
  // ============================================================
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const difference =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 50) {
      if (difference > 0) nextSlide();
      else prevSlide();
    }

    touchStartX.current = null;
  };

  // ============================================================
  // CLICK
  // ============================================================
  const handleSlideClick = (slide) => {
    if (!slide?.ctaHref) return;
    window.location.href = slide.ctaHref;
  };

  const handleVideoClick = () => {
    if (!video?.ctaHref) return;
    window.location.href = video.ctaHref;
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (isLoading) {
    return (
      <section
        aria-label="Featured banners"
        className="relative w-full bg-white"
      >
        <div className="relative aspect-[16/7] min-h-[190px] max-h-[520px] w-full overflow-hidden bg-gray-100 sm:aspect-[16/6] lg:aspect-[16/5.2]">
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
        </div>
      </section>
    );
  }

  const isVideoMode =
    mediaMode === "video" &&
    video &&
    (video.source === "youtube" ? video.youtubeId : video.videoUrl);

  if (!isVideoMode && !slides.length) return null;

  const activeSlide = slides[currentSlide];

  // YouTube embed URL
  const youtubeSrc =
    isVideoMode && video.source === "youtube" && video.youtubeId
      ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=${
          video.autoplay ? 1 : 0
        }&mute=${video.muted ? 1 : 0}&loop=${
          video.loop ? 1 : 0
        }&playlist=${video.youtubeId}&controls=1&playsinline=1&rel=0&modestbranding=1`
      : "";

  return (
    <section
      aria-label="Featured banners"
      className="relative w-full bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* HERO */}
      <div className="relative aspect-[16/7] min-h-[190px] max-h-[520px] w-full overflow-hidden bg-gray-100 sm:aspect-[16/6] lg:aspect-[16/5.2]">

        {/* ---------- VIDEO MODE ---------- */}
        {isVideoMode ? (
          <div
            className={`absolute inset-0 ${
              video.ctaHref ? "cursor-pointer" : ""
            }`}
            onClick={handleVideoClick}
            role={video.ctaHref ? "link" : undefined}
            tabIndex={video.ctaHref ? 0 : undefined}
            onKeyDown={(e) => {
              if (
                video.ctaHref &&
                (e.key === "Enter" || e.key === " ")
              ) {
                e.preventDefault();
                handleVideoClick();
              }
            }}
          >
            {video.source === "youtube" ? (
              <iframe
                key={video.youtubeId}
                src={youtubeSrc}
                title="Hero video"
                className="absolute inset-0 h-full w-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
             <video
  key={video.videoUrl}
  className="absolute inset-0 h-full w-full object-cover"
  src={video.videoUrl}
  poster={video.posterImage || undefined}
  autoPlay={video.autoplay !== false}
  muted={video.muted !== false}
  loop={video.loop !== false}
  playsInline
  controls={false}
/>
            )}
          </div>
        ) : (
          /* ---------- IMAGE MODE (existing carousel) ---------- */
          <AnimatePresence initial={false}>
            <motion.div
              key={activeSlide.id}
              className={`absolute inset-0 ${
                activeSlide.ctaHref ? "cursor-pointer" : ""
              }`}
              initial={{ opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 5, ease: "linear" },
              }}
              onClick={() => handleSlideClick(activeSlide)}
              role={activeSlide.ctaHref ? "link" : undefined}
              tabIndex={activeSlide.ctaHref ? 0 : undefined}
              onKeyDown={(e) => {
                if (
                  activeSlide.ctaHref &&
                  (e.key === "Enter" || e.key === " ")
                ) {
                  e.preventDefault();
                  handleSlideClick(activeSlide);
                }
              }}
            >
              <Image
                src={activeSlide.bgImage}
                alt={activeSlide.alt}
                fill
                priority={currentSlide === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Arrows (image mode only) */}
        {mediaMode === "image" && slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous banner"
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#4A8A90] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white sm:left-5 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner"
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#4A8A90] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white sm:right-5 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </>
        )}

        {/* Dots (image mode only) */}
        {mediaMode === "image" && slides.length > 1 && (
          <div className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-14">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to banner ${index + 1}`}
                aria-current={index === currentSlide ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? "w-7 bg-white shadow-md"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* FEATURE BAR */}
      {features.length > 0 && (
        <section className="relative z-20 mx-auto -mt-[17px] w-full max-w-[900px] px-2 sm:-mt-9 sm:px-4">
          <div className="grid grid-cols-4 rounded-[50px] border border-[#dcefe8] bg-white p-1 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:p-[10px]">
            {features.map((feature, idx) => (
              <div
                key={`${feature.title}-${idx}`}
                className="flex min-w-0 items-center justify-center gap-[2px] whitespace-nowrap px-0 py-1 text-center text-[#34566b] sm:gap-[7px] sm:px-2 sm:py-2"
              >
                <span className="shrink-0 text-[10px] leading-none sm:text-[19px]">
                  {feature.icon}
                </span>

                <span className="whitespace-nowrap text-[7px] font-bold leading-tight sm:text-xs md:text-[13px]">
                  {feature.title}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
