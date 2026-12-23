

// // components/sections/DealsSection.js
// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { FaArrowRight } from 'react-icons/fa';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// const ACCENT = '#2f686e';
// const LIGHT = '#D4EDEE';

// const CARDS_PER_PAGE = 3;

// export default function DealsSection() {
//   const [filteredDeals, setFilteredDeals] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [page, setPage] = useState(0);

//   // ============================================================
//   // FETCH DEALS
//   // ============================================================
//   useEffect(() => {
//     const fetchDeals = async () => {
//       try {
//         setIsLoading(true);
//         const response = await fetch(`${API_URL}/api/deals`);
//         const data = await response.json();

//         if (data.success) {
//           const now = new Date();
//           const active = data.data.filter((deal) => {
//             if (!deal.isActive) return false;
//             if (deal.endDate) {
//               const endDate = new Date(deal.endDate);
//               if (endDate < now) return false;
//             }
//             return true;
//           });

//           active.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
//           setFilteredDeals(active);
//           setPage(0);
//         }
//       } catch (error) {
//         console.error('Error fetching deals:', error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchDeals();
//   }, []);

//   // ============================================================
//   // PAGINATION
//   // ============================================================
//   const totalPages = Math.max(1, Math.ceil(filteredDeals.length / CARDS_PER_PAGE));
//   const startIndex = page * CARDS_PER_PAGE;
//   const visibleDeals = filteredDeals.slice(startIndex, startIndex + CARDS_PER_PAGE);

//   const nextPage = () => {
//     if (page < totalPages - 1) setPage((p) => p + 1);
//   };

//   const prevPage = () => {
//     if (page > 0) setPage((p) => p - 1);
//   };

//   // ============================================================
//   // LOADING
//   // ============================================================
//   if (isLoading) {
//     return (
//       <section className="py-4">
//         <div className="flex h-32 items-center justify-center">
//           <div
//             className="h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
//             style={{ borderColor: ACCENT, borderTopColor: 'transparent' }}
//           />
//         </div>
//       </section>
//     );
//   }

//   if (!filteredDeals.length) return null;

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <section
//       className="py-4 overflow-hidden"
//       style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
//     >
//       <div className="relative mx-auto w-full max-w-[1450px] px-3 sm:px-5 lg:px-8">
//         {/* ======================================================
//             CARD GRID — exactly 3 cards per page
//         ====================================================== */}
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
//           {visibleDeals.map((deal, idx) => (
//             <div
//               key={deal._id || `${page}-${idx}`}
//               className="relative w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm"
//               style={{
//                 backgroundColor: deal.backgroundColor || '#ffffff',
//                 aspectRatio: '16/7',
//               }}
//             >
//               {/* Background Image */}
//               <img
//                 src={deal.image}
//                 alt={deal.title || 'Deal'}
//                 className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
//                 onError={(e) => {
//                   e.target.src = '/images/placeholder.jpg';
//                 }}
//               />

//               {/* CTA Button — bottom-left, styled like navbar buttons */}
//               {deal.buttonText && (
//                 <div className="absolute bottom-2 left-2 z-20 sm:bottom-3 sm:left-3 md:bottom-4 md:left-4">
//                   <Link
//                     href={deal.buttonLink || '/products'}
//                     className="group/btn inline-flex items-center gap-1 rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] shadow-sm transition-all duration-300 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[10px] md:px-5 md:py-2 md:text-xs"
//                     style={{
//                       backgroundColor: '#ffffff',
//                       color: ACCENT,
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.backgroundColor = ACCENT;
//                       e.currentTarget.style.color = '#ffffff';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.backgroundColor = '#ffffff';
//                       e.currentTarget.style.color = ACCENT;
//                     }}
//                   >
//                     <span>{deal.buttonText}</span>
//                     <FaArrowRight className="h-1.5 w-1.5 transition-transform group-hover/btn:translate-x-0.5 sm:h-2 sm:w-2 md:h-2.5 md:w-2.5" />
//                   </Link>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* ======================================================
//             PAGINATION ARROWS + DOTS
//         ====================================================== */}
//         {totalPages > 1 && (
//           <div className="mt-3 flex items-center justify-center gap-3">
//             <button
//               type="button"
//               onClick={prevPage}
//               disabled={page === 0}
//               aria-label="Previous deals page"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:w-10"
//               style={{ color: ACCENT }}
//             >
//               <ChevronLeft className="h-5 w-5" />
//             </button>

//             {/* Dots */}
//             <div className="flex items-center gap-1.5">
//               {Array.from({ length: totalPages }, (_, i) => (
//                 <button
//                   key={i}
//                   type="button"
//                   onClick={() => setPage(i)}
//                   aria-label={`Go to deals page ${i + 1}`}
//                   className={`h-1.5 rounded-full transition-all duration-300 ${
//                     i === page ? 'w-6' : 'w-1.5'
//                   }`}
//                   style={{
//                     backgroundColor: i === page ? ACCENT : LIGHT,
//                   }}
//                 />
//               ))}
//             </div>

//             <button
//               type="button"
//               onClick={nextPage}
//               disabled={page >= totalPages - 1}
//               aria-label="Next deals page"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:w-10"
//               style={{ color: ACCENT }}
//             >
//               <ChevronRight className="h-5 w-5" />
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

// Cards per page on desktop
const CARDS_PER_PAGE = 3;

// How many cards are visible at the current viewport width.
// Small devices (< lg / 1024px)  -> 1 card per page
// Large devices (>= lg / 1024px) -> 3 cards per page
function getCardsPerView() {
  if (typeof window === 'undefined') return 1;
  return window.innerWidth < 1024 ? 1 : CARDS_PER_PAGE;
}

export default function DealsSection() {
  const [filteredDeals, setFilteredDeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);
  // Default to 1 so mobile never flashes 3 cards before the effect runs
  const [cardsPerView, setCardsPerView] = useState(1);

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
  // RESPONSIVE CARDS-PER-VIEW
  // ============================================================
  useEffect(() => {
    const update = () => {
      const next = getCardsPerView();
      setCardsPerView((prev) => {
        if (prev === next) return prev;
        setPage(0);
        return next;
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // ============================================================
  // PAGINATION
  // ============================================================
  const totalPages = Math.max(1, Math.ceil(filteredDeals.length / cardsPerView));
  const startIndex = page * cardsPerView;
  const visibleDeals = filteredDeals.slice(startIndex, startIndex + cardsPerView);

  useEffect(() => {
    if (page > totalPages - 1) setPage(totalPages - 1);
  }, [page, totalPages]);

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
            CARD GRID — 1 card below lg, 3 cards at lg+
        ====================================================== */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
          {visibleDeals.map((deal, idx) => (
            <div
              key={deal._id || `${page}-${idx}`}
              className="relative w-full overflow-hidden rounded-md border border-gray-100 shadow-sm"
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