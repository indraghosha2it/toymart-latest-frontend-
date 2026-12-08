
// "use client";

// import React, { useEffect, useState } from "react";

// const banners = [
//   {
//     id: 1,
//     image: "/images/bannersale.jpg",
//     alt: "New season special offers",
//   },
// ];

// export default function BannerSale() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   useEffect(() => {
//     if (banners.length <= 1) return;
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % banners.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="w-full overflow-hidden">
//       <div className="w-full overflow-hidden">
//         <div
//           className="flex transition-transform duration-700 ease-in-out"
//           style={{ transform: `translateX(-${activeIndex * 100}%)` }}
//         >
//           {banners.map((banner) => (
//             <div key={banner.id} className="w-full flex-shrink-0">
//               <img
//                 src={banner.image}
//                 alt={banner.alt}
//                 className="block h-auto w-full object-cover"
//                 onError={(e) =>
//                   console.error("Banner failed:", banner.image, e)
//                 }
//                 onLoad={() => console.log("Banner loaded:", banner.image)}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import React, { useEffect, useState } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// FIXED BANNER HEIGHT (reduced) — full width, no max-width cap
// ============================================================
const BANNER_HEIGHT = 'clamp(120px, 20vw, 320px)'; // shorter banner

export default function BannerSale() {
  const [banners, setBanners] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // ============================================================
  // FETCH BANNERS FROM BACKEND
  // ============================================================
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_URL}/api/sale-banners`);
        const data = await response.json();

        if (data.success && Array.isArray(data.data)) {
          const sorted = [...data.data].sort(
            (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
          );
          setBanners(sorted);
          setActiveIndex(0);
        }
      } catch (error) {
        console.error('Error fetching sale banners:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // ============================================================
  // AUTO-ROTATE
  // ============================================================
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [banners.length]);

  // ============================================================
  // LOADING / EMPTY
  // ============================================================
  if (isLoading) {
    return (
      <section className="w-full overflow-hidden">
        <div
          className="flex w-full items-center justify-center bg-gray-50"
          style={{ height: BANNER_HEIGHT }}
        >
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-transparent" />
        </div>
      </section>
    );
  }

  if (!banners.length) return null;

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <section className="w-full overflow-hidden">
      {/* Full-width, fixed-height viewport */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: BANNER_HEIGHT }}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner._id} className="h-full w-full flex-shrink-0">
              <img
                src={banner.image}
                alt={banner.alt || 'Sale banner'}
                className="block h-full w-full object-cover"
                loading="lazy"
                onError={(e) =>
                  console.error('Banner failed:', banner.image, e)
                }
              />
            </div>
          ))}
        </div>

        {/* Dots indicator */}
        {banners.length > 1 && (
          <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center gap-1.5">
            {banners.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to banner ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-6' : 'w-1.5'
                }`}
                style={{
                  backgroundColor: i === activeIndex ? '#2f686e' : '#D4EDEE',
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}