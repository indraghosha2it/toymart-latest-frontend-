
// "use client";

// import React, { useEffect, useState, useMemo } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// const REVIEWS_PER_PAGE = 3;

// export default function ReviewsSection() {
//   const [reviews, setReviews] = useState([]);
//   const [section, setSection] = useState({
//     backgroundImage: "",
//     isActive: true,
//   });
//   const [isLoading, setIsLoading] = useState(true);
//   const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
//   const [page, setPage] = useState(0);

//   // ============================================================
//   // FETCH
//   // ============================================================
//   useEffect(() => {
//     let isMounted = true;

//     const fetchReviews = async () => {
//       try {
//         const res = await fetch(`${API_URL}/api/review-section`, {
//           cache: "no-store",
//         });

//         if (!res.ok) throw new Error("Failed to fetch reviews");

//         const data = await res.json();
//         if (!isMounted) return;

//         if (!data.success || !data.data) {
//           throw new Error(data.error || "Failed to fetch review section");
//         }

//         const incomingSection = data.data.section || {};

//         setReviews(
//           Array.isArray(data.data.reviews) ? data.data.reviews : []
//         );
//         setSection({
//           backgroundImage: incomingSection.backgroundImage || "",
//           isActive: incomingSection.isActive !== false,
//         });
//         setPage(0);
//       } catch (err) {
//         console.error("Reviews fetch error:", err);
//       } finally {
//         if (isMounted) {
//           setIsLoading(false);
//           setHasLoadedOnce(true);
//         }
//       }
//     };

//     fetchReviews();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   // ============================================================
//   // SLIDING-WINDOW PAGINATION
//   // ============================================================
//   // The number of "steps" we can slide the window.
//   // e.g. 5 reviews, 3 per page → 3 windows (0-2, 1-3, 2-4)
//   // e.g. 4 reviews, 3 per page → 2 windows (0-2, 1-3)
//   // e.g. 3 reviews, 3 per page → 1 window  (0-2)
//   const maxStartIndex = Math.max(0, reviews.length - REVIEWS_PER_PAGE);
//   const totalWindows = maxStartIndex + 1;

//   const visibleReviews = useMemo(() => {
//     const start = Math.min(page, maxStartIndex);
//     return reviews.slice(start, start + REVIEWS_PER_PAGE);
//   }, [reviews, page, maxStartIndex]);

//   // Clamp page if reviews change
//   useEffect(() => {
//     if (page > maxStartIndex) setPage(maxStartIndex);
//   }, [maxStartIndex, page]);

//   const nextPage = () => {
//     if (page < maxStartIndex) setPage((p) => p + 1);
//   };
//   const prevPage = () => {
//     if (page > 0) setPage((p) => p - 1);
//   };

//   // ============================================================
//   // EARLY RETURNS
//   // ============================================================
//   if (hasLoadedOnce && !section.isActive) return null;

//   if (isLoading && !hasLoadedOnce) {
//     return (
//       <section className="w-full bg-[#fffaf1] px-5 py-8">
//         <div className="mx-auto max-w-5xl">
//           <div className="mx-auto mb-5 h-6 w-64 animate-pulse rounded bg-[#eee7dc]" />
//           <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 px-5 sm:grid-cols-3">
//             {[1, 2, 3].map((i) => (
//               <div
//                 key={i}
//                 className="h-28 animate-pulse rounded-xl bg-white shadow-sm"
//               />
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <section className="relative isolate w-full overflow-hidden bg-[#fffaf1] px-4 py-5 sm:py-7">
//       {/* Background Image */}
//       {section.backgroundImage && (
//         <div
//           className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
//           style={{
//             backgroundImage: `url('${section.backgroundImage}')`,
//           }}
//         />
//       )}

//       <div className="absolute inset-0 -z-10 bg-[#fffaf1]/20" />

//       <div className="relative z-10 mx-auto w-full max-w-6xl">
//         {/* Heading */}
//         <div className="mb-5 text-center">
//           <h2 className="text-base font-extrabold tracking-tight text-[#343a32] sm:text-lg md:text-xl">
//             What Parents Say
//             <span className="ml-2 text-[#f4a49b]">♥</span>
//           </h2>
//         </div>

//         {/* Reviews Container */}
//         <div className="mx-auto w-full max-w-4xl px-3 sm:px-8 lg:px-4">
//           <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3 sm:gap-3">
//             {visibleReviews.map((review) => {
//               const photo = review.profilePhoto || "";
//               const initial = (review.name || "?")
//                 .charAt(0)
//                 .toUpperCase();
//               const rating = Math.max(
//                 0,
//                 Math.min(5, Number(review.rating) || 5)
//               );

//               return (
//                 <div
//                   key={review._id || review.name}
//                   className="flex min-w-0 flex-col justify-between rounded-xl border border-[#eee9df] bg-white/95 p-3 shadow-[0_3px_12px_rgba(80,70,50,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-3.5"
//                 >
//                   <div>
//                     <div className="mb-1 text-lg font-serif leading-none text-[#e8b6a7]">
//                       “
//                     </div>
//                     <div
//                       className="line-clamp-3 min-h-[48px] text-[10px] leading-[1.65] text-[#66665e] sm:text-[10px] md:text-[11px]"
//                       dangerouslySetInnerHTML={{
//                         __html: review.review || "",
//                       }}
//                     />
//                   </div>

//                   <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f1eee8] pt-2.5">
//                     <div className="flex min-w-0 items-center gap-2">
//                       {photo ? (
//                         <img
//                           src={photo}
//                           alt={review.name || "Customer"}
//                           className="h-7 w-7 shrink-0 rounded-full border border-[#f1e4d7] object-cover"
//                           onError={(e) => {
//                             e.currentTarget.style.display = "none";
//                             const fallback =
//                               e.currentTarget.nextElementSibling;
//                             if (fallback) fallback.style.display = "flex";
//                           }}
//                         />
//                       ) : null}

//                       <div
//                         className="h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f8ede3] text-[10px] font-bold text-[#b07a62]"
//                         style={{ display: photo ? "none" : "flex" }}
//                       >
//                         {initial}
//                       </div>

//                       <div className="min-w-0">
//                         <h4 className="truncate text-[10px] font-bold text-[#343a32] sm:text-[11px]">
//                           {review.name}
//                         </h4>
//                         {review.relationship && (
//                           <p className="mt-0.5 truncate text-[9px] text-[#99968d]">
//                             {review.relationship}
//                           </p>
//                         )}
//                       </div>
//                     </div>

//                     <div className="shrink-0 whitespace-nowrap text-[10px] tracking-[1px] text-[#e9b63d]">
//                       {Array.from({ length: 5 }, (_, i) => (
//                         <span
//                           key={i}
//                           className={i < rating ? "" : "opacity-25"}
//                         >
//                           ★
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ======================================================
//             NAVIGATION: arrows + dots (only if more than 3 reviews)
//         ====================================================== */}
//         {totalWindows > 1 && (
//           <div className="mt-4 flex items-center justify-center gap-3">
//             <button
//               type="button"
//               onClick={prevPage}
//               disabled={page === 0}
//               aria-label="Previous reviews"
//               className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eee9df] bg-white text-[#6d9e8d] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
//             >
//               <ChevronLeft className="h-4 w-4" />
//             </button>

//             <div className="flex items-center gap-1.5">
//               {Array.from({ length: totalWindows }, (_, i) => (
//                 <button
//                   key={i}
//                   type="button"
//                   onClick={() => setPage(i)}
//                   aria-label={`Go to reviews window ${i + 1}`}
//                   className={`h-1.5 rounded-full transition-all duration-300 ${
//                     i === page ? "w-6" : "w-1.5"
//                   }`}
//                   style={{
//                     backgroundColor:
//                       i === page ? "#6d9e8d" : "#e8c9b6",
//                   }}
//                 />
//               ))}
//             </div>

//             <button
//               type="button"
//               onClick={nextPage}
//               disabled={page >= maxStartIndex}
//               aria-label="Next reviews"
//               className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eee9df] bg-white text-[#6d9e8d] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
//             >
//               <ChevronRight className="h-4 w-4" />
//             </button>
//           </div>
//         )}

//         {/* Static dots when only one window */}
//         {totalWindows <= 1 && reviews.length > 0 && (
//           <div className="mt-4 flex items-center justify-center gap-1.5">
//             <span className="h-1.5 w-1.5 rounded-full bg-[#6d9e8d]" />
//             <span className="h-1 w-1 rounded-full bg-[#e8c9b6]" />
//             <span className="h-1 w-1 rounded-full bg-[#e8c9b6]" />
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


"use client";

import React, { useEffect, useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const REVIEWS_PER_PAGE = 3;

// Cards visible per page at the current viewport:
// small devices (< sm / 640px) -> 1 card
// sm and up                   -> 3 cards
function getReviewsPerView() {
  if (typeof window === "undefined") return 1;
  return window.innerWidth < 640 ? 1 : REVIEWS_PER_PAGE;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [section, setSection] = useState({
    backgroundImage: "",
    isActive: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(1);

  // ============================================================
  // FETCH
  // ============================================================
  useEffect(() => {
    let isMounted = true;

    const fetchReviews = async () => {
      try {
        const res = await fetch(`${API_URL}/api/review-section`, {
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Failed to fetch reviews");

        const data = await res.json();
        if (!isMounted) return;

        if (!data.success || !data.data) {
          throw new Error(data.error || "Failed to fetch review section");
        }

        const incomingSection = data.data.section || {};

        setReviews(
          Array.isArray(data.data.reviews) ? data.data.reviews : []
        );
        setSection({
          backgroundImage: incomingSection.backgroundImage || "",
          isActive: incomingSection.isActive !== false,
        });
        setPage(0);
      } catch (err) {
        console.error("Reviews fetch error:", err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setHasLoadedOnce(true);
        }
      }
    };

    fetchReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  // ============================================================
  // RESPONSIVE PER-VIEW
  // ============================================================
  useEffect(() => {
    const update = () => {
      const next = getReviewsPerView();
      setPerView((prev) => {
        if (prev === next) return prev;
        setPage(0);
        return next;
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // ============================================================
  // SLIDING-WINDOW PAGINATION
  // ============================================================
  // Number of "steps" we can slide the window.
  // e.g. 5 reviews, 3 per view → 3 windows (0-2, 1-3, 2-4)
  // e.g. 4 reviews, 3 per view → 2 windows (0-2, 1-3)
  // e.g. 3 reviews, 3 per view → 1 window  (0-2)
  // On mobile (1 per view) → reviews.length windows
  const maxStartIndex = Math.max(0, reviews.length - perView);
  const totalWindows = maxStartIndex + 1;

  const visibleReviews = useMemo(() => {
    const start = Math.min(page, maxStartIndex);
    return reviews.slice(start, start + perView);
  }, [reviews, page, maxStartIndex, perView]);

  // Clamp page if reviews/perView change
  useEffect(() => {
    if (page > maxStartIndex) setPage(maxStartIndex);
  }, [maxStartIndex, page]);

  const nextPage = () => {
    if (page < maxStartIndex) setPage((p) => p + 1);
  };
  const prevPage = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  // ============================================================
  // EARLY RETURNS
  // ============================================================
  if (hasLoadedOnce && !section.isActive) return null;

  if (isLoading && !hasLoadedOnce) {
    return (
      <section className="w-full bg-[#fffaf1] px-5 py-8">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-5 h-6 w-64 animate-pulse rounded bg-[#eee7dc]" />
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 px-5 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl bg-white shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#fffaf1] px-4 py-5 sm:py-7">
      {/* Background Image */}
      {section.backgroundImage && (
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${section.backgroundImage}')`,
          }}
        />
      )}

      <div className="absolute inset-0 -z-10 bg-[#fffaf1]/20" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Heading */}
        <div className="mb-5 text-center">
          <h2 className="text-base font-extrabold tracking-tight text-[#343a32] sm:text-lg md:text-xl">
            What Parents Say
            <span className="ml-2 text-[#f4a49b]">♥</span>
          </h2>
        </div>

        {/* Reviews Container */}
        <div className="mx-auto w-full max-w-4xl px-3 sm:px-8 lg:px-4">
          {/* 1 card on mobile, 3 cards on sm+ */}
          <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3 sm:gap-3">
            {visibleReviews.map((review) => {
              const photo = review.profilePhoto || "";
              const initial = (review.name || "?")
                .charAt(0)
                .toUpperCase();
              const rating = Math.max(
                0,
                Math.min(5, Number(review.rating) || 5)
              );

              return (
                <div
                  key={review._id || review.name}
                  className="flex min-w-0 flex-col justify-between rounded-xl border border-[#eee9df] bg-white/95 p-3 shadow-[0_3px_12px_rgba(80,70,50,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-3.5"
                >
                  <div>
                    <div className="mb-1 text-lg font-serif leading-none text-[#e8b6a7]">
                      “
                    </div>
                    <div
                      className="line-clamp-3 min-h-[48px] text-[10px] leading-[1.65] text-[#66665e] sm:text-[10px] md:text-[11px]"
                      dangerouslySetInnerHTML={{
                        __html: review.review || "",
                      }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f1eee8] pt-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      {photo ? (
                        <img
                          src={photo}
                          alt={review.name || "Customer"}
                          className="h-7 w-7 shrink-0 rounded-full border border-[#f1e4d7] object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback =
                              e.currentTarget.nextElementSibling;
                            if (fallback) fallback.style.display = "flex";
                          }}
                        />
                      ) : null}

                      <div
                        className="h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f8ede3] text-[10px] font-bold text-[#b07a62]"
                        style={{ display: photo ? "none" : "flex" }}
                      >
                        {initial}
                      </div>

                      <div className="min-w-0">
                        <h4 className="truncate text-[10px] font-bold text-[#343a32] sm:text-[11px]">
                          {review.name}
                        </h4>
                        {review.relationship && (
                          <p className="mt-0.5 truncate text-[9px] text-[#99968d]">
                            {review.relationship}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 whitespace-nowrap text-[10px] tracking-[1px] text-[#e9b63d]">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span
                          key={i}
                          className={i < rating ? "" : "opacity-25"}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================================
            NAVIGATION: arrows + dots
            - mobile: shows arrows whenever there are 2+ reviews
              (1 card per view)
            - sm+: shows arrows only when more than 3 reviews
        ====================================================== */}
        {totalWindows > 1 && (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevPage}
              disabled={page === 0}
              aria-label="Previous reviews"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eee9df] bg-white text-[#6d9e8d] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalWindows }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`Go to reviews window ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? "w-6" : "w-1.5"
                  }`}
                  style={{
                    backgroundColor:
                      i === page ? "#6d9e8d" : "#e8c9b6",
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={page >= maxStartIndex}
              aria-label="Next reviews"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eee9df] bg-white text-[#6d9e8d] shadow-sm transition hover:shadow disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Static dots when only one window */}
        {totalWindows <= 1 && reviews.length > 0 && (
          <div className="mt-4 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6d9e8d]" />
            <span className="h-1 w-1 rounded-full bg-[#e8c9b6]" />
            <span className="h-1 w-1 rounded-full bg-[#e8c9b6]" />
          </div>
        )}
      </div>
    </section>
  );
}