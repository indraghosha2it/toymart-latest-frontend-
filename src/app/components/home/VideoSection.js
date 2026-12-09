

// 'use client';

// import { useState, useEffect, useRef, useMemo } from 'react';
// import {
//   Play,
//   X,
//   RectangleHorizontal,
//   RectangleVertical,
//   ChevronLeft,
//   ChevronRight,
//   Star,
// } from 'lucide-react';
// import Link from 'next/link';
// import { motion, AnimatePresence } from 'framer-motion';

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// const BRAND = '#CC1C34';

// // Desktop page size; mobile uses 2 (1 row of 2)
// const DESKTOP_VIDEOS_PER_PAGE = 5;
// const MOBILE_VIDEOS_PER_PAGE = 2;


// // ============================================================
// // HELPERS
// // ============================================================

// const getYouTubeVideoId = (url) => {
//   if (!url) return null;

//   const regex =
//     /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|shorts\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;

//   const match = url.match(regex);

//   return match ? match[1] : null;
// };

// const isPortraitVideo = (video) => {
//   if (!video) return false;

//   if (video.orientation) {
//     return video.orientation === 'portrait';
//   }

//   const url = (video.embedUrl || '').toLowerCase();

//   if (video.sourceType === 'instagram') return true;

//   if (
//     video.sourceType === 'youtube' &&
//     url.includes('/shorts/')
//   ) {
//     return true;
//   }

//   if (
//     video.sourceType === 'facebook' &&
//     (url.includes('/reel/') || url.includes('/reels/'))
//   ) {
//     return true;
//   }

//   return false;
// };

// const buildFacebookUrl = (
//   url,
//   { width = 400, autoplay = false } = {}
// ) =>
//   `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}` +
//   `&show_text=false&width=${Math.round(width)}&autoplay=${autoplay}` +
//   `&mute=1&allowfullscreen=true`;

// const getEmbedUrl = (
//   url,
//   sourceType,
//   portrait = false
// ) => {
//   if (!url) return '';

//   if (sourceType === 'youtube') {
//     const id = getYouTubeVideoId(url);

//     return id
//       ? `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`
//       : '';
//   }

//   if (sourceType === 'facebook') {
//     return buildFacebookUrl(url, {
//       width: portrait ? 420 : 720,
//       autoplay: true,
//     });
//   }

//   if (sourceType === 'instagram') {
//     const clean = url.replace(/\/+$/, '').split('?')[0];

//     return `${clean}/embed`;
//   }

//   return '';
// };

// const getYouTubeThumbnail = (url) => {
//   const id = getYouTubeVideoId(url);

//   if (!id) return '';

//   return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
// };

// // ============================================================
// // RESPONSIVE HOOK — how many cards per page
// // ============================================================

// function useVideosPerPage() {
//   const [perPage, setPerPage] = useState(DESKTOP_VIDEOS_PER_PAGE);

//   useEffect(() => {
//     if (typeof window === 'undefined') return;

//     const mq = window.matchMedia('(min-width: 640px)');

//     const update = () => {
//       setPerPage(
//         mq.matches
//           ? DESKTOP_VIDEOS_PER_PAGE
//           : MOBILE_VIDEOS_PER_PAGE
//       );
//     };

//     update();
//     mq.addEventListener('change', update);
//     return () => mq.removeEventListener('change', update);
//   }, []);

//   return perPage;
// }

// // ============================================================
// // PREVIEW CARD
// // ============================================================

// function VideoPreviewCard({ video, onOpen, index = 0 }) {
//   const cardRef = useRef(null);

//   const [isNear, setIsNear] = useState(false);

//   const isYouTube =
//     video.sourceType === 'youtube' && !!video.embedUrl;

//   const isFacebook =
//     video.sourceType === 'facebook' && !!video.embedUrl;

//   const thumbUrl = isYouTube
//     ? getYouTubeThumbnail(video.embedUrl)
//     : video.thumbnailUrl || '';

//   // ==========================================================
//   // FACEBOOK LAZY LOAD
//   // ==========================================================

//   useEffect(() => {
//     if (!isFacebook || !cardRef.current) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsNear(true);
//         }
//       },
//       { rootMargin: '300px' }
//     );

//     observer.observe(cardRef.current);

//     return () => observer.disconnect();
//   }, [isFacebook]);

//   // ==========================================================
//   // KEYBOARD
//   // ==========================================================

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter' || e.key === ' ') {
//       e.preventDefault();
//       onOpen();
//     }
//   };

//   return (
//     <motion.div
//       ref={cardRef}
//       role="button"
//       tabIndex={0}
//       onClick={onOpen}
//       onKeyDown={handleKeyDown}
//       initial={{ opacity: 0, y: 16 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{
//         duration: 0.4,
//         delay: index * 0.05,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       whileHover={{ y: -4 }}
//       className="
//         group relative w-full aspect-[9/16] cursor-pointer
//         rounded-2xl overflow-hidden
//         bg-[#0f1210]
//         ring-1 ring-black/5
//         shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.15)]
//         hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.25)]
//         transition-shadow duration-300
//         focus:outline-none
//         focus-visible:ring-2
//         focus-visible:ring-[#8B9D83]
//         focus-visible:ring-offset-2
//         focus-visible:ring-offset-[#f8f7f2]
//       "
//     >
//       {/* UPLOADED VIDEO */}
//       {video.sourceType === 'upload' && video.videoUrl && (
//         <video
//           src={`${video.videoUrl}#t=0.1`}
//           poster={video.thumbnailUrl || undefined}
//           className="w-full h-full object-contain bg-black"
//           muted
//           playsInline
//           preload="metadata"
//         />
//       )}

//       {/* YOUTUBE THUMBNAIL */}
//       {isYouTube && (
//         <>
//           {thumbUrl ? (
//             <img
//               src={thumbUrl}
//               alt={video.title || 'Video'}
//               className="
//                 absolute inset-0
//                 w-full h-full
//                 object-cover
//                 bg-black
//                 transition-transform duration-700
//                 group-hover:scale-[1.04]
//               "
//               onError={(e) => {
//                 const id = getYouTubeVideoId(video.embedUrl);

//                 if (id && !e.target.dataset.fallback) {
//                   e.target.dataset.fallback = '1';
//                   e.target.src =
//                     `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
//                 }
//               }}
//             />
//           ) : (
//             <div className="absolute inset-0 bg-black" />
//           )}
//         </>
//       )}

//       {/* FACEBOOK */}
//       {isFacebook && (
//         <>
//           {thumbUrl ? (
//             <img
//               src={thumbUrl}
//               alt={video.title || 'Video'}
//               className="
//                 absolute inset-0
//                 w-full h-full
//                 object-cover
//                 bg-black
//               "
//             />
//           ) : (
//             <div className="
//               absolute inset-0
//               bg-gradient-to-br
//               from-[#8B9D83]
//               to-[#6b7d63]
//             " />
//           )}

//           {isNear && (
//             <iframe
//               src={buildFacebookUrl(video.embedUrl, {
//                 width: 420,
//                 autoplay: false,
//               })}
//               title={video.title || 'Video'}
//               loading="lazy"
//               scrolling="no"
//               frameBorder="0"
//               className="
//                 absolute inset-0
//                 w-full h-full
//                 pointer-events-none
//               "
//               allow="
//                 autoplay;
//                 encrypted-media;
//                 picture-in-picture
//               "
//             />
//           )}
//         </>
//       )}

//       {/* INSTAGRAM / UNKNOWN */}
//       {!video.sourceType ||
//       (!isYouTube &&
//         !isFacebook &&
//         video.sourceType !== 'upload') ? (
//         <>
//           {thumbUrl ? (
//             <img
//               src={thumbUrl}
//               alt={video.title || 'Video'}
//               className="
//                 w-full h-full
//                 object-contain
//                 bg-black
//               "
//             />
//           ) : (
//             <div className="
//               w-full h-full
//               bg-gradient-to-br
//               from-[#8B9D83]
//               to-[#6b7d63]
//             " />
//           )}
//         </>
//       ) : null}

//       {/* SUBTLE NEUTRAL SCRIM */}
//       <div className="
//         absolute inset-0
//         pointer-events-none
//         bg-gradient-to-t
//         from-black/70
//         via-black/5
//         to-black/10
//       " />

//       {/* PLAY BUTTON */}
//       <div className="
//         absolute inset-0
//         flex items-center
//         justify-center
//       ">
//         <motion.button
//           type="button"
//           onClick={(e) => {
//             e.stopPropagation();
//             onOpen();
//           }}
//           aria-label="Play video"
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.94 }}
//           className="
//             w-11 h-11
//             rounded-full
//             bg-white/95
//             backdrop-blur-sm
//             flex items-center
//             justify-center
//             shadow-lg
//             ring-1 ring-black/5
//             transition-all duration-200
//             opacity-90
//             group-hover:opacity-100
//             focus:outline-none
//             focus-visible:ring-2
//             focus-visible:ring-white
//           "
//         >
//           <Play
//             className="w-4 h-4 ml-0.5"
//             style={{ color: BRAND }}
//             fill={BRAND}
//           />
//         </motion.button>
//       </div>

//       {/* BOTTOM INFO */}
//       <div className="
//         absolute
//         bottom-0
//         left-0
//         right-0
//         p-3
//         text-left
//         pointer-events-none
//       ">
//         {video.title && (
//           <p className="
//             text-[13px]
//             font-medium
//             text-white
//             leading-snug
//             line-clamp-2
//             drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]
//           ">
//             {video.title}
//           </p>
//         )}
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // MAIN
// // ============================================================

// export default function VideoSection({
//   title = 'Watch Our Videos',
// }) {
//   const [videos, setVideos] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeVideo, setActiveVideo] = useState(null);
//   const [portraitOverride, setPortraitOverride] =
//     useState(null);
//   const [currentPage, setCurrentPage] = useState(1);

//   // Responsive page size: 2 on mobile, 5 on desktop
//   const videosPerPage = useVideosPerPage();

//   // ==========================================================
//   // FILTER: 'all'  → all featured videos
//   //         other  → featured videos of that type only
//   // ==========================================================

//   const [activeType, setActiveType] = useState('all');

//   // ==========================================================
//   // FETCH VIDEOS
//   // ==========================================================

//   useEffect(() => {
//     const fetchVideos = async () => {
//       try {
//         setIsLoading(true);

//         const response = await fetch(
//           `${API_URL}/api/videos`
//         );

//         const data = await response.json();

//         if (data.success && data.data.length > 0) {
//           setVideos(data.data);
//         }
//       } catch (error) {
//         console.error(
//           'Error fetching videos:',
//           error
//         );
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchVideos();
//   }, []);

//   // ==========================================================
//   // ONLY FEATURED VIDEOS
//   // ==========================================================

//   const featuredVideos = useMemo(
//     () => videos.filter((v) => v.isFeatured === true),
//     [videos]
//   );

//   // ==========================================================
//   // UNIQUE TYPES AMONG FEATURED VIDEOS
//   // ==========================================================

//   const videoTypes = useMemo(() => {
//     const types = featuredVideos
//       .map((v) => (v.type || '').trim().toLowerCase())
//       .filter(Boolean);

//     const unique = Array.from(new Set(types));

//     unique.sort((a, b) => a.localeCompare(b));

//     return unique;
//   }, [featuredVideos]);

//   // ==========================================================
//   // ENSURE ACTIVE TYPE IS VALID
//   // ==========================================================

//   useEffect(() => {
//     if (activeType === 'all') return;

//     if (!videoTypes.includes(activeType)) {
//       setActiveType('all');
//     }
//   }, [videoTypes, activeType]);

//   // ==========================================================
//   // FILTERED FEATURED VIDEOS
//   // ==========================================================

//   const filteredVideos = useMemo(() => {
//     if (activeType === 'all') return featuredVideos;

//     return featuredVideos.filter(
//       (v) =>
//         (v.type || '').trim().toLowerCase() ===
//         activeType
//     );
//   }, [featuredVideos, activeType]);

//   // ==========================================================
//   // PAGINATION (uses responsive page size)
//   // ==========================================================

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredVideos.length / videosPerPage)
//   );

//   const paginatedVideos = useMemo(() => {
//     const start = (currentPage - 1) * videosPerPage;

//     return filteredVideos.slice(
//       start,
//       start + videosPerPage
//     );
//   }, [filteredVideos, currentPage, videosPerPage]);

//   // Reset page when filter / count / page size changes
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeType, filteredVideos.length, videosPerPage]);

//   // ==========================================================
//   // OPEN VIDEO
//   // ==========================================================

//   const openVideo = (video) => {
//     setPortraitOverride(null);
//     setActiveVideo(video);
//   };

//   // ==========================================================
//   // BODY SCROLL
//   // ==========================================================

//   useEffect(() => {
//     document.body.style.overflow =
//       activeVideo ? 'hidden' : '';

//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [activeVideo]);

//   // ==========================================================
//   // ESCAPE
//   // ==========================================================

//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape') {
//         setActiveVideo(null);
//       }
//     };

//     if (activeVideo) {
//       window.addEventListener('keydown', onKey);
//     }

//     return () =>
//       window.removeEventListener('keydown', onKey);
//   }, [activeVideo]);

//   // ==========================================================
//   // LOADING
//   // ==========================================================

//   if (isLoading) {
//     return (
//       <section className="py-12 bg-[#f8f7f2]">
//         <div className="flex justify-center items-center h-32">
//           <div className="
//             w-8 h-8
//             border-4
//             border-[#8B9D83]
//             border-t-transparent
//             rounded-full
//             animate-spin
//           " />
//         </div>
//       </section>
//     );
//   }

//   // Hide whole section if no featured videos exist
//   if (featuredVideos.length === 0) {
//     return null;
//   }

//   // ==========================================================
//   // MODAL TYPES
//   // ==========================================================

//   const isUploadModal =
//     activeVideo &&
//     activeVideo.sourceType === 'upload' &&
//     activeVideo.videoUrl;

//   const isFacebookModal =
//     activeVideo &&
//     activeVideo.sourceType === 'facebook';

//   const portrait =
//     portraitOverride !== null
//       ? portraitOverride
//       : isPortraitVideo(activeVideo);

//   const embedBoxClass =
//     isFacebookModal
//       ? 'w-[min(92vw,520px)] h-[min(80vh,860px)]'
//       : portrait
//       ? 'h-[80vh] max-h-[80vh] aspect-[9/16] max-w-[90vw]'
//       : 'w-[min(90vw,900px)] aspect-video max-h-[80vh]';

//   // Options for the toggle: 'all' + each featured type
//   const filterOptions = ['all', ...videoTypes];

//   return (
//     <>
//       {/* ======================================================
//           VIDEO SECTION
//           ====================================================== */}

//       <section className="py-6 md:py-10 bg-[#f8f7f2] -mt-16 md:-mt-4">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6">

//           {/* HEADER */}
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="text-center mb-2 md:mb-4"
//           >
//             <h2 className="
//               text-2xl
//               md:text-3xl
//               font-semibold
//               font- serif
//               tracking-tight
//               text-[#263b32]
//             ">
//               {title}
//             </h2>

//             <div
//               className="w-12 h-0.5 mx-auto mt-3 rounded-full"
//               style={{ backgroundColor: BRAND }}
//             />
//           </motion.div>

//           {/* TOGGLE — All + featured types only
//               - On mobile: single line, horizontally scrollable
//               - On desktop: centered, wraps if needed */}
//           {filterOptions.length > 1 && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.4, delay: 0.1 }}
//               className="
//                 mb-8
//                 md:mb-10
//                 -mx-4
//                 px-4
//                 sm:mx-0
//                 sm:px-0
//               "
//             >
//             <div
//   className="
//     flex
//     sm:justify-center
//     overflow-x-auto
//     -webkit-overflow-scrolling-touch
//   "
//   style={{
//     scrollbarWidth: 'none',       // Firefox
//     msOverflowStyle: 'none',      // legacy IE/Edge
//   }}
// >
//   <style>{`
//     .hide-scrollbar::-webkit-scrollbar { display: none; }
//   `}</style>
//                 <div className="
//                   inline-flex
//                   items-center
//                   gap-1
//                   p-1
//                   rounded-full
//                   bg-white/80
//                   backdrop-blur
//                   border
//                   border-black/5
//                   shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]
//                   shrink-0
//                 ">
//                   {filterOptions.map((type) => {
//                     const isActive = type === activeType;
//                     const label =
//                       type === 'all' ? 'All Featured' : type;

//                     return (
//                       <button
//                         key={type}
//                         type="button"
//                         onClick={() => setActiveType(type)}
//                         aria-pressed={isActive}
//                         className={`
//                           relative
//                           px-4
//                           sm:px-5
//                           py-2
//                           rounded-full
//                           text-[11px]
//                           sm:text-xs
//                           font-semibold
//                           uppercase
//                           tracking-[0.08em]
//                           whitespace-nowrap
//                           transition-colors
//                           duration-200
//                           focus:outline-none
//                           focus-visible:ring-2
//                           focus-visible:ring-[#8B9D83]
//                           focus-visible:ring-offset-2
//                           focus-visible:ring-offset-[#f8f7f2]
//                           ${
//                             isActive
//                               ? 'text-white'
//                               : 'text-[#263b32]/70 hover:text-[#263b32]'
//                           }
//                         `}
//                       >
//                         {isActive && (
//                           <motion.span
//                             layoutId="activeFeaturedTypePill"
//                             className="
//                               absolute inset-0
//                               rounded-full
//                               shadow-[0_2px_8px_-2px_rgba(204,28,52,0.5)]
//                             "
//                             style={{ backgroundColor: BRAND }}
//                             transition={{
//                               type: 'spring',
//                               stiffness: 380,
//                               damping: 32,
//                             }}
//                           />
//                         )}

//                         <span className="
//                           relative z-10
//                           flex items-center gap-1.5
//                         ">
//                           {type === 'all' && (
//                             <Star
//                               className="w-3 h-3"
//                               fill={
//                                 isActive
//                                   ? 'currentColor'
//                                   : 'none'
//                               }
//                             />
//                           )}
//                           {label}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* VIDEO GRID — 2 cols mobile, more on larger screens */}
//           {paginatedVideos.length > 0 ? (
//             <motion.div
//               layout
//               className="
//                 grid
//                 grid-cols-2
//                 sm:grid-cols-3
//                 md:grid-cols-4
//                 lg:grid-cols-5
//                 gap-3
//                 sm:gap-4
//               "
//             >
//               <AnimatePresence mode="popLayout">
//                 {paginatedVideos.map((video, i) => (
//                   <VideoPreviewCard
//                     key={video._id}
//                     video={video}
//                     index={i}
//                     onOpen={() => openVideo(video)}
//                   />
//                 ))}
//               </AnimatePresence>
//             </motion.div>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.35 }}
//               className="
//                 text-center
//                 py-12
//                 text-[#263b32]/50
//                 text-sm
//               "
//             >
//               No featured videos in this category yet.
//             </motion.div>
//           )}

//           {/* PAGINATION — left arrow · View All · right arrow */}
//         <div className="
//   flex
//   items-center
//   justify-center
//   gap-2
//   sm:gap-3
//   mt-8
//   md:mt-10
//   -mb-15 md:-mb-1
// ">
//   {/* LEFT ARROW — white bg */}
//   <button
//     onClick={() =>
//       setCurrentPage((p) =>
//         Math.max(1, p - 1)
//       )
//     }
//     disabled={currentPage === 1}
//     aria-label="Previous page"
//     className="
//       w-10 h-10
//       flex items-center
//       justify-center
//       rounded-full
//       bg-white
//       ring-1 ring-black/5
//       text-[#263b32]
//       shadow-[0_1px_2px_rgba(0,0,0,0.04)]
//       hover:bg-[#f0f5ed]
//       disabled:opacity-40
//       disabled:cursor-not-allowed
//       disabled:hover:bg-white
//       transition-all
//       duration-200
//     "
//   >
//     <ChevronLeft className="w-5 h-5" />
//   </button>

//   {/* VIEW ALL — brand red */}
//   <Link
//     href="/videos"
//     className="
//       inline-flex items-center gap-1.5
//       px-5 sm:px-7
//       py-2.5 sm:py-3
//       rounded-full
//       text-white
//       text-[10px] sm:text-xs
//       font-semibold
//       uppercase
//       tracking-[0.1em]
//       whitespace-nowrap
//       shadow-[0_2px_10px_-2px_rgba(204,28,52,0.5)]
//       hover:-translate-y-0.5
//       hover:shadow-[0_4px_14px_-2px_rgba(204,28,52,0.6)]
//       transition-all
//       duration-200
//       focus:outline-none
//       focus-visible:ring-2
//       focus-visible:ring-[#CC1C34]
//       focus-visible:ring-offset-2
//       focus-visible:ring-offset-[#f8f7f2]
//     "
//     style={{ backgroundColor: BRAND }}
//   >
//     View All
//   </Link>

//   {/* RIGHT ARROW — white bg */}
//   <button
//     onClick={() =>
//       setCurrentPage((p) =>
//         Math.min(totalPages, p + 1)
//       )
//     }
//     disabled={currentPage === totalPages}
//     aria-label="Next page"
//     className="
//       w-10 h-10
//       flex items-center
//       justify-center
//       rounded-full
//       bg-white
//       ring-1 ring-black/5
//       text-[#263b32]
//       shadow-[0_1px_2px_rgba(0,0,0,0.04)]
//       hover:bg-[#f0f5ed]
//       disabled:opacity-40
//       disabled:cursor-not-allowed
//       disabled:hover:bg-white
//       transition-all
//       duration-200
//     "
//   >
//     <ChevronRight className="w-5 h-5" />
//   </button>
// </div>
//         </div>
//       </section>

//       {/* ======================================================
//           MODAL
//           ====================================================== */}

//       <AnimatePresence>
//         {activeVideo && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             className="
//               fixed inset-0
//               z-[9999]
//               flex
//               items-center
//               justify-center
//               p-4
//               bg-black/85
//               backdrop-blur-sm
//             "
//             onClick={() => setActiveVideo(null)}
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.96 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.96 }}
//               transition={{ duration: 0.2 }}
//               onClick={(e) => e.stopPropagation()}
//               className="
//                 relative
//                 flex
//                 flex-col
//                 items-center
//                 max-w-[90vw]
//                 max-h-[90vh]
//               "
//             >
//               {/* MODAL CONTROLS */}
//               <div className="
//                 absolute
//                 -top-12
//                 right-0
//                 flex
//                 items-center
//                 gap-1
//               ">
//                 {!isUploadModal && !isFacebookModal && (
//                   <button
//                     onClick={() =>
//                       setPortraitOverride(!portrait)
//                     }
//                     className="
//                       p-2
//                       text-white/80
//                       hover:text-white
//                       transition-colors
//                     "
//                     aria-label={
//                       portrait
//                         ? 'Switch to landscape'
//                         : 'Switch to portrait'
//                     }
//                     title={
//                       portrait
//                         ? 'Switch to landscape'
//                         : 'Switch to portrait'
//                     }
//                   >
//                     {portrait ? (
//                       <RectangleHorizontal className="w-6 h-6" />
//                     ) : (
//                       <RectangleVertical className="w-6 h-6" />
//                     )}
//                   </button>
//                 )}

//                 <button
//                   onClick={() => setActiveVideo(null)}
//                   className="
//                     p-2
//                     text-white/80
//                     hover:text-white
//                     transition-colors
//                   "
//                   aria-label="Close"
//                 >
//                   <X className="w-6 h-6" />
//                 </button>
//               </div>

//               {/* VIDEO */}
//               <div className="
//                 bg-black
//                 rounded-2xl
//                 overflow-hidden
//                 shadow-2xl
//                 flex
//                 items-center
//                 justify-center
//                 relative
//                 z-10
//               ">
//                 {isUploadModal ? (
//                   <video
//                     src={activeVideo.videoUrl}
//                     className="
//                       max-w-[90vw]
//                       max-h-[80vh]
//                       w-auto
//                       h-auto
//                     "
//                     controls
//                     autoPlay
//                     playsInline
//                   />
//                 ) : (
//                   <div className={embedBoxClass}>
//                     <iframe
//                       key={`${activeVideo._id}-${portrait ? 'p' : 'l'}-modal`}
//                       src={getEmbedUrl(
//                         activeVideo.embedUrl,
//                         activeVideo.sourceType,
//                         portrait
//                       )}
//                       className="w-full h-full"
//                       scrolling="no"
//                       frameBorder="0"
//                       allow="
//                         autoplay;
//                         encrypted-media;
//                         picture-in-picture;
//                         clipboard-write;
//                         fullscreen
//                       "
//                       allowFullScreen
//                       style={{
//                         pointerEvents: 'auto',
//                         touchAction: 'auto',
//                       }}
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* TITLE */}
//               {activeVideo.title && (
//                 <p className="
//                   mt-3
//                   text-center
//                   text-white
//                   text-sm
//                   md:text-base
//                   font-medium
//                   max-w-md
//                   truncate
//                 ">
//                   {activeVideo.title}
//                 </p>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  ExternalLink,
  Quote,
  Video as VideoIcon,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '';

// Toy Mart palette
const BRAND = '#3279B7';
const TITLE = '#344638';
const MUTED = '#88877c';
const BG = '#fffaf2';
const STAR = '#f4c64e';
const CARD_BORDER = '#eee8dc';
const SOFT_BG = '#f9f6ef';

const DESKTOP_REVIEWS_PER_PAGE = 5;
const MOBILE_REVIEWS_PER_PAGE = 2;

// ============================================================
// HELPERS
// ============================================================
const resolveProductLink = (link) => {
  if (!link) return '';
  if (/^https?:\/\//i.test(link)) return link;
  return `${APP_URL.replace(/\/+$/, '')}/${link.replace(/^\/+/, '')}`;
};

function useReviewsPerPage() {
  const [perPage, setPerPage] = useState(DESKTOP_REVIEWS_PER_PAGE);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () =>
      setPerPage(mq.matches ? DESKTOP_REVIEWS_PER_PAGE : MOBILE_REVIEWS_PER_PAGE);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return perPage;
}

// ============================================================
// CARD
// ============================================================
function ReviewCard({ review, onOpen, isActive, onClose, onExpand, index = 0 }) {
  const isVideo = review.mediaKind === 'video';
  const hasMedia = !!review.mediaUrl;

  const handleKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !isActive) {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.div
      layout
      layoutId={`review-card-${review._id}`}
      role={isActive ? undefined : 'button'}
      tabIndex={isActive ? -1 : 0}
      onClick={isActive ? undefined : onOpen}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        layout: { type: 'spring', stiffness: 320, damping: 32 },
        duration: 0.4,
        delay: isActive ? 0 : index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={isActive ? undefined : { y: -4 }}
      className={`
        group relative w-full aspect-[9/16]
        rounded-2xl overflow-hidden
        bg-[#0f1210]
        ring-1 ring-black/5
        shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.15)]
        hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.25)]
        transition-shadow duration-300
        ${isActive ? 'cursor-default' : 'cursor-pointer'}
        focus:outline-none focus-visible:ring-2
        focus-visible:ring-[#3279B7]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#fffaf2]
      `}
    >
      {isActive && isVideo ? (
        <div className="absolute inset-0 bg-black">
          <video
            src={review.mediaUrl}
            className="w-full h-full object-contain"
            controls
            autoPlay
            playsInline
          />

          <div className="absolute top-2 right-2 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand();
              }}
              aria-label="Expand to full screen"
              title="Expand"
              className="
                p-1.5 rounded-full
                bg-black/60 text-white/90 backdrop-blur-sm
                hover:bg-black/80 hover:text-white transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white
              "
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label="Close player"
              title="Close"
              className="
                p-1.5 rounded-full
                bg-black/60 text-white/90 backdrop-blur-sm
                hover:bg-black/80 hover:text-white transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white
              "
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <>
          {hasMedia && isVideo && (
            <video
              src={`${review.mediaUrl}#t=0.1`}
              className="w-full h-full object-cover bg-black"
              muted
              playsInline
              preload="metadata"
            />
          )}

          {hasMedia && !isVideo && (
            <img
              src={review.mediaUrl}
              alt={review.productName || 'Review'}
              className="
                absolute inset-0 w-full h-full object-cover bg-black
                transition-transform duration-700 group-hover:scale-[1.04]
              "
            />
          )}

          {!hasMedia && (
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${SOFT_BG} 0%, #efe6d2 100%)`,
              }}
            />
          )}

          <div
            className="
              absolute top-2 left-2 z-10
              inline-flex items-center gap-1
              rounded-full
              bg-black/55 backdrop-blur-sm
              px-2 py-0.5
              text-[10px] font-semibold text-white
              uppercase tracking-wider
            "
          >
            {isVideo ? (
              <><VideoIcon className="w-3 h-3" /> Video</>
            ) : (
              <><ImageIcon className="w-3 h-3" /> Photo</>
            )}
          </div>

          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/85 via-black/10 to-black/10" />

          {isVideo && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                aria-label="Play video"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                className="
                  pointer-events-auto
                  w-11 h-11 rounded-full
                  bg-white/95 backdrop-blur-sm
                  flex items-center justify-center
                  shadow-lg ring-1 ring-black/5
                  transition-all duration-200
                  opacity-90 group-hover:opacity-100
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-white
                "
              >
                <Play
                  className="w-4 h-4 ml-0.5"
                  style={{ color: BRAND }}
                  fill={BRAND}
                />
              </motion.button>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
            {review.productName && (
              <p className="
                text-[13px] font-semibold text-white
                leading-snug line-clamp-2
                drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]
              ">
                {review.productName}
              </p>
            )}

            {review.sentBy && (
              <p className="
                mt-0.5 text-[11px] text-white/75 truncate
                drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]
              ">
                — {review.sentBy}
              </p>
            )}

            {!isVideo && review.message && (
              <p className="
                mt-1 text-[10.5px] italic text-white/70 line-clamp-2
                drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]
              ">
                <Quote className="inline w-2.5 h-2.5 mr-0.5 -mt-0.5" />
                {review.message}
              </p>
            )}

            {review.productLink && (
              <a
                href={resolveProductLink(review.productLink)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="
                  mt-2 inline-flex items-center gap-1
                  rounded-full px-2.5 py-1
                  text-[10px] font-semibold uppercase tracking-wider text-white
                  shadow-[0_2px_8px_-2px_rgba(50,121,183,0.5)]
                  hover:-translate-y-0.5 transition-transform duration-200
                "
                style={{ backgroundColor: BRAND }}
              >
                <ExternalLink className="w-3 h-3" />
                View Product
              </a>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}

// ============================================================
// FULLSCREEN MODAL
// ============================================================
function FullScreenModal({ review, onClose }) {
  if (!review) return null;
  const isVideo = review.mediaKind === 'video';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="
        fixed inset-0 z-[9999] flex items-center justify-center
        p-4 bg-black/90 backdrop-blur-sm
      "
      onClick={onClose}
    >
      {/* X — pinned to top-right of the viewport */}
      <button
        onClick={onClose}
        className="
          fixed top-4 right-4 z-[10000]
          p-2.5 rounded-full
          bg-white/10 backdrop-blur text-white/90
          hover:bg-white/20 hover:text-white transition-colors
          focus:outline-none focus-visible:ring-2 focus-visible:ring-white
        "
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center max-w-[95vw] max-h-[95vh]"
      >
        <div className="bg-black rounded-2xl shadow-2xl flex items-center justify-center">
          {isVideo ? (
            <video
              src={review.mediaUrl}
              className="max-w-[95vw] max-h-[80vh] w-auto h-auto"
              controls
              autoPlay
              playsInline
            />
          ) : (
            <img
              src={review.mediaUrl}
              alt={review.productName || 'Review'}
              className="block max-w-[95vw] max-h-[80vh] w-auto h-auto object-contain rounded-2xl"
            />
          )}
        </div>

        <div className="mt-3 max-w-md text-center">
          {review.productName && (
            <p className="text-white text-sm md:text-base font-medium truncate">
              {review.productName}
            </p>
          )}
          {review.sentBy && (
            <p className="text-white/70 text-xs mt-1">— {review.sentBy}</p>
          )}
          {!isVideo && review.message && (
            <p className="text-white/70 text-xs italic mt-2 line-clamp-3">
              “{review.message}”
            </p>
          )}
          {review.productLink && (
            <a
              href={resolveProductLink(review.productLink)}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-3 inline-flex items-center gap-1.5
                rounded-full px-4 py-2
                text-[10px] font-semibold uppercase tracking-wider text-white
                shadow-[0_2px_10px_-2px_rgba(50,121,183,0.5)]
                hover:-translate-y-0.5 transition-transform duration-200
              "
              style={{ backgroundColor: BRAND }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Product
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ============================================================
// MAIN
// ============================================================
export default function VideoReviewSection({ className = '' }) {
  const [section, setSection] = useState({ title: '', description: '' });
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('all');

  const [inlineVideoId, setInlineVideoId] = useState(null);
  const [fullScreenReview, setFullScreenReview] = useState(null);

  const reviewsPerPage = useReviewsPerPage();

  // FETCH
  useEffect(() => {
    let isMounted = true;

    const fetchAll = async () => {
      try {
        setIsLoading(true);

        const combined = await fetch(
          `${API_URL}/api/video-reviews/page`
        ).catch(() => null);

        if (combined && combined.ok) {
          const json = await combined.json();
          if (json.success && json.data && isMounted) {
            setSection(json.data.section || { title: '', description: '' });
            setReviews(
              Array.isArray(json.data.reviews) ? json.data.reviews : []
            );
            return;
          }
        }

        const [sectionRes, reviewsRes] = await Promise.all([
          fetch(`${API_URL}/api/video-reviews/section`).catch(() => null),
          fetch(`${API_URL}/api/video-reviews`).catch(() => null),
        ]);

        if (!isMounted) return;

        if (sectionRes && sectionRes.ok) {
          const s = await sectionRes.json();
          if (s.success && s.data) {
            setSection({
              title: s.data.title || '',
              description: s.data.description || '',
            });
          }
        }

        if (reviewsRes && reviewsRes.ok) {
          const r = await reviewsRes.json();
          if (r.success) {
            setReviews(Array.isArray(r.data) ? r.data : []);
          }
        }
      } catch (err) {
        console.error('Error fetching video reviews:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchAll();
    return () => {
      isMounted = false;
    };
  }, []);

  // FILTER + PAGINATE
  const counts = useMemo(() => {
    const video = reviews.filter((r) => r.mediaKind === 'video').length;
    const image = reviews.filter((r) => r.mediaKind === 'image').length;
    return { all: reviews.length, video, image };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (activeTab === 'all') return reviews;
    return reviews.filter((r) => r.mediaKind === activeTab);
  }, [reviews, activeTab]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReviews.length / reviewsPerPage)
  );

  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * reviewsPerPage;
    return filteredReviews.slice(start, start + reviewsPerPage);
  }, [filteredReviews, currentPage, reviewsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
    setInlineVideoId(null);
  }, [activeTab, reviewsPerPage]);

  // OPEN
  const openReview = (review) => {
    if (review.mediaKind === 'video') {
      setInlineVideoId(review._id);
    } else {
      setFullScreenReview(review);
    }
  };

  const expandInlineToFullscreen = () => {
    const r = reviews.find((x) => x._id === inlineVideoId);
    if (!r) return;
    setInlineVideoId(null);
    setFullScreenReview(r);
  };

  // ESC + SCROLL LOCK
  useEffect(() => {
    document.body.style.overflow = fullScreenReview ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [fullScreenReview]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (fullScreenReview) setFullScreenReview(null);
        else if (inlineVideoId) setInlineVideoId(null);
      }
    };
    if (fullScreenReview || inlineVideoId) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [fullScreenReview, inlineVideoId]);

  // LOADING
  if (isLoading) {
    return (
      <section className={`py-10 ${className}`} style={{ backgroundColor: BG }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-center items-center h-32">
            <div
              className="w-8 h-8 border-4 rounded-full animate-spin"
              style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
            />
          </div>
        </div>
      </section>
    );
  }

  if (!section.title && reviews.length === 0) return null;

  const tabs = [
    { key: 'all', label: 'All Reviews', count: counts.all, icon: Star },
    { key: 'video', label: 'Video Reviews', count: counts.video, icon: VideoIcon },
    { key: 'image', label: 'Image Reviews', count: counts.image, icon: ImageIcon },
  ].filter((t) => t.key === 'all' || t.count > 0);

  const showArrows = totalPages > 1;

  return (
    <>
      <section
        className={`py-10 md:py-14 ${className}`}
        style={{ backgroundColor: BG }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          {/* HEADER + TABS */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 md:mb-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl text-left"
            >
              <div className="inline-flex items-center gap-1.5 mb-2">
                <Star className="w-4 h-4" style={{ fill: STAR, color: STAR }} />
                <span
                  className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em]"
                  style={{ color: BRAND }}
                >
                  Customer Love
                </span>
              </div>

              {section.title && (
                <h2
                  className="text-2xl md:text-3xl font-extrabold tracking-tight"
                  style={{ color: TITLE }}
                >
                  {section.title}
                </h2>
              )}

              {section.description && (
                <p
                  className="mt-2 text-sm md:text-base leading-relaxed"
                  style={{ color: MUTED }}
                >
                  {section.description}
                </p>
              )}
            </motion.div>

            {tabs.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="shrink-0 -mx-4 px-4 lg:mx-0 lg:px-0 overflow-x-auto scrollbar-hide"
              >
                <div
                  className="
                    inline-flex items-center gap-1 p-1
                    rounded-full bg-white border
                    shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]
                  "
                  style={{ borderColor: CARD_BORDER }}
                >
                  {tabs.map(({ key, label, icon: Icon }) => {
                    const isActive = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTab(key)}
                        aria-pressed={isActive}
                        className={`
                          relative px-4 sm:px-5 py-2 rounded-full
                          text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em]
                          whitespace-nowrap transition-colors duration-200
                          focus:outline-none focus-visible:ring-2
                          ${isActive ? 'text-white' : ''}
                        `}
                        style={{
                          color: isActive ? '#fff' : '#6b7280',
                        }}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeReviewTab"
                            className="absolute inset-0 rounded-full"
                            style={{
                              backgroundColor: BRAND,
                              boxShadow: '0 2px 8px -2px rgba(50,121,183,0.5)',
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <Icon
                            className="w-3 h-3"
                            fill={key === 'all' && isActive ? 'currentColor' : 'none'}
                          />
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* GRID + INLINE ARROWS */}
          {paginatedReviews.length > 0 ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* LEFT ARROW */}
              {showArrows && (
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  aria-label="Previous reviews"
                  className="
                    shrink-0
                    w-9 h-9 sm:w-10 sm:h-10
                    flex items-center justify-center rounded-full
                    bg-white ring-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]
                    hover:bg-[#f4f0e6]
                    disabled:opacity-40 disabled:cursor-not-allowed
                    transition-all duration-200
                  "
                  style={{ color: TITLE, borderColor: CARD_BORDER }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* GRID */}
              <motion.div
                layout
                className="
                  flex-1 min-w-0
                  grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
                  gap-3 sm:gap-4
                "
              >
                <AnimatePresence mode="popLayout">
                  {paginatedReviews.map((review, i) => (
                    <ReviewCard
                      key={review._id}
                      review={review}
                      index={i}
                      isActive={inlineVideoId === review._id}
                      onOpen={() => openReview(review)}
                      onClose={() => setInlineVideoId(null)}
                      onExpand={expandInlineToFullscreen}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* RIGHT ARROW */}
              {showArrows && (
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  aria-label="Next reviews"
                  className="
                    shrink-0
                    w-9 h-9 sm:w-10 sm:h-10
                    flex items-center justify-center rounded-full
                    bg-white ring-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]
                    hover:bg-[#f4f0e6]
                    disabled:opacity-40 disabled:cursor-not-allowed
                    transition-all duration-200
                  "
                  style={{ color: TITLE, borderColor: CARD_BORDER }}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-center py-12 text-sm"
              style={{ color: MUTED }}
            >
              No reviews yet.
            </motion.div>
          )}
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
      <AnimatePresence>
        {fullScreenReview && (
          <FullScreenModal
            review={fullScreenReview}
            onClose={() => setFullScreenReview(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}