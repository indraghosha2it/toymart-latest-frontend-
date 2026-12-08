
// // components/sections/DealsSection.js
// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FaArrowRight } from 'react-icons/fa';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// export default function DealsSection() {
//   const [deals, setDeals] = useState([]);
//   const [filteredDeals, setFilteredDeals] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // ============================================================
//   // FETCH DEALS
//   // ============================================================
//   useEffect(() => {
//     fetchDeals();
//   }, []);

//   const fetchDeals = async () => {
//     try {
//       setIsLoading(true);
//       const response = await fetch(`${API_URL}/api/deals`);
//       const data = await response.json();

//       if (data.success) {
//         setDeals(data.data);
//         filterDeals(data.data);
//       }
//     } catch (error) {
//       console.error('Error fetching deals:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const filterDeals = (allDeals) => {
//     const now = new Date();
//     const active = allDeals.filter((deal) => {
//       if (!deal.isActive) return false;
//       if (deal.endDate) {
//         const endDate = new Date(deal.endDate);
//         if (endDate < now) return false;
//       }
//       return true;
//     });

//     active.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
//     setFilteredDeals(active);
//     setCurrentIndex(0);
//   };

//   // ============================================================
//   // AUTO-ROTATE — every 5 seconds
//   // ============================================================
//   useEffect(() => {
//     if (filteredDeals.length <= 1) return undefined;

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % filteredDeals.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [filteredDeals.length]);

//   // ============================================================
//   // NAVIGATION
//   // ============================================================
//   const total = filteredDeals.length;
//   const currentDeal = filteredDeals[currentIndex];

//   const nextSlide = () => {
//     if (total <= 1) return;
//     setCurrentIndex((prev) => (prev + 1) % total);
//   };

//   const prevSlide = () => {
//     if (total <= 1) return;
//     setCurrentIndex((prev) => (prev - 1 + total) % total);
//   };

//   const goToSlide = (index) => {
//     if (index === currentIndex) return;
//     setCurrentIndex(index);
//   };

//   // ============================================================
//   // LOADING
//   // ============================================================
//   if (isLoading) {
//     return (
//       <div className="py-4 bg-[#f8f7f2]">
//         <div className="">
//           <div className="flex justify-center items-center h-32">
//             <div className="w-8 h-8 border-4 border-[#8B9D83] border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (total === 0 || !currentDeal) {
//     return null;
//   }

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <section className="py-1 bg-[#f8f7f2] overflow-hidden">
//       <div className="">
//         {/* ======================================================
//             DEAL CARD — clean crossfade, no zoom, no slide
//         ====================================================== */}
//         <div className="relative w-full overflow-hidden">
//           {/* Static placeholder reserves vertical space */}
//           <div
//             className="w-full"
//             style={{
//               aspectRatio: '16/4',
//             }}
//             aria-hidden="true"
//           />

//           <AnimatePresence initial={false}>
//             <motion.div
//               key={currentDeal._id || currentIndex}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{
//                 duration: 1,
//                 ease: [0.4, 0, 0.2, 1],
//               }}
//               className="absolute inset-0"
//               style={{
//                 willChange: 'opacity',
//               }}
//             >
//               <div
//                 className="relative w-full h-full overflow-hidden shadow-sm"
//                 style={{
//                   backgroundColor: currentDeal.backgroundColor || '#e8eee4',
//                 }}
//               >
//                 {/* Background Image — plain, no overlay, no zoom */}
//                 <div className="absolute inset-0">
//                   <img
//                     src={currentDeal.image}
//                     alt={currentDeal.title || 'Deal'}
//                     className="w-full h-full object-cover"
//                     onError={(e) => {
//                       e.target.src = '/images/placeholder.jpg';
//                     }}
//                   />
//                 </div>

//                 {/* CTA Button — Centered at bottom */}
//                 {currentDeal.buttonText && (
//                   <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 sm:bottom-3 md:bottom-4">
//                     <Link
//                       href={currentDeal.buttonLink || '/products'}
//                       className="
//                         group/btn
//                         inline-flex
//                         items-center
//                         gap-0.5
//                         px-2 py-0.5
//                         sm:gap-2 sm:px-4 sm:py-1.5
//                         md:px-6 md:py-2
//                         bg-white
//                         text-[#B52036]
//                         font-semibold
//                         text-[7px] sm:text-[10px] md:text-xs
//                         tracking-[0.04em] sm:tracking-[0.08em]
//                         uppercase
//                         transition-all
//                         duration-300
//                         shadow-sm
//                         hover:shadow-lg
//                         hover:bg-[#B52036]
//                         hover:text-white
//                       "
//                     >
//                       <span className="font-semibold">
//                         {currentDeal.buttonText}
//                       </span>
//                       <FaArrowRight className="w-1 h-1 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 transition-transform group-hover/btn:translate-x-0.5" />
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* ======================================================
//             NAVIGATION ROW — Left Arrow | Dots | Right Arrow
//             Only shown if more than 1 deal
//         ====================================================== */}
//         {total > 1 && (
//           <div className="flex items-center justify-center gap-3 mt-1 sm:gap-4 sm:mt-1">
//             {/* Left Arrow — no background */}
//             <button
//               onClick={prevSlide}
//               aria-label="Previous deal"
//               className="
//                 flex items-center justify-center
//                 text-[#263b32]/70
//                 transition-colors duration-200
//                 hover:text-[#B52036]
//               "
//             >
//               <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7" />
//             </button>

//             {/* Dots */}
//             <div className="flex items-center gap-1.5">
//               {Array.from({ length: total }).map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => goToSlide(index)}
//                   aria-label={`Go to deal ${index + 1}`}
//                   className={`transition-all duration-300 ${
//                     index === currentIndex
//                       ? 'w-4 md:w-6 h-1.5 bg-[#B52036]'
//                       : 'w-1.5 h-1.5 bg-[#c5d5be] hover:bg-[#B52036]/40'
//                   }`}
//                 />
//               ))}
//             </div>

//             {/* Right Arrow — no background */}
//             <button
//               onClick={nextSlide}
//               aria-label="Next deal"
//               className="
//                 flex items-center justify-center
//                 text-[#263b32]/70
//                 transition-colors duration-200
//                 hover:text-[#B52036]
//               "
//             >
//               <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7" />
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


// components/sections/DealsSection.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const ACCENT = '#2f686e';
const LIGHT = '#D4EDEE';

const CARDS_PER_PAGE = 3;

export default function DealsSection() {
  const [filteredDeals, setFilteredDeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);

  // ============================================================
  // FETCH DEALS
  // ============================================================
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_URL}/api/deals`);
        const data = await response.json();

        if (data.success) {
          const now = new Date();
          const active = data.data.filter((deal) => {
            if (!deal.isActive) return false;
            if (deal.endDate) {
              const endDate = new Date(deal.endDate);
              if (endDate < now) return false;
            }
            return true;
          });

          active.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
          setFilteredDeals(active);
          setPage(0);
        }
      } catch (error) {
        console.error('Error fetching deals:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDeals();
  }, []);

  // ============================================================
  // PAGINATION
  // ============================================================
  const totalPages = Math.max(1, Math.ceil(filteredDeals.length / CARDS_PER_PAGE));
  const startIndex = page * CARDS_PER_PAGE;
  const visibleDeals = filteredDeals.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const nextPage = () => {
    if (page < totalPages - 1) setPage((p) => p + 1);
  };

  const prevPage = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (isLoading) {
    return (
      <section className="py-4">
        <div className="flex h-32 items-center justify-center">
          <div
            className="h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
            style={{ borderColor: ACCENT, borderTopColor: 'transparent' }}
          />
        </div>
      </section>
    );
  }

  if (!filteredDeals.length) return null;

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <section
      className="py-4 overflow-hidden"
      style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
    >
      <div className="relative mx-auto w-full max-w-[1450px] px-3 sm:px-5 lg:px-8">
        {/* ======================================================
            CARD GRID — exactly 3 cards per page
        ====================================================== */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {visibleDeals.map((deal, idx) => (
            <div
              key={deal._id || `${page}-${idx}`}
              className="relative w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm"
              style={{
                backgroundColor: deal.backgroundColor || '#ffffff',
                aspectRatio: '16/7',
              }}
            >
              {/* Background Image */}
              <img
                src={deal.image}
                alt={deal.title || 'Deal'}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.target.src = '/images/placeholder.jpg';
                }}
              />

              {/* CTA Button — bottom-left, styled like navbar buttons */}
              {deal.buttonText && (
                <div className="absolute bottom-2 left-2 z-20 sm:bottom-3 sm:left-3 md:bottom-4 md:left-4">
                  <Link
                    href={deal.buttonLink || '/products'}
                    className="group/btn inline-flex items-center gap-1 rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] shadow-sm transition-all duration-300 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[10px] md:px-5 md:py-2 md:text-xs"
                    style={{
                      backgroundColor: '#ffffff',
                      color: ACCENT,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = ACCENT;
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.color = ACCENT;
                    }}
                  >
                    <span>{deal.buttonText}</span>
                    <FaArrowRight className="h-1.5 w-1.5 transition-transform group-hover/btn:translate-x-0.5 sm:h-2 sm:w-2 md:h-2.5 md:w-2.5" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ======================================================
            PAGINATION ARROWS + DOTS
        ====================================================== */}
        {totalPages > 1 && (
          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevPage}
              disabled={page === 0}
              aria-label="Previous deals page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:w-10"
              style={{ color: ACCENT }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`Go to deals page ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? 'w-6' : 'w-1.5'
                  }`}
                  style={{
                    backgroundColor: i === page ? ACCENT : LIGHT,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={page >= totalPages - 1}
              aria-label="Next deals page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:w-10"
              style={{ color: ACCENT }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}