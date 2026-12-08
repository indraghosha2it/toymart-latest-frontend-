
"use client";

import React, { useEffect, useState } from "react";

const banners = [
  {
    id: 1,
    image: "/images/bannersale.jpg",
    alt: "New season special offers",
  },
];

export default function BannerSale() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full overflow-hidden">
      <div className="w-full overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner.id} className="w-full flex-shrink-0">
              <img
                src={banner.image}
                alt={banner.alt}
                className="block h-auto w-full object-cover"
                onError={(e) =>
                  console.error("Banner failed:", banner.image, e)
                }
                onLoad={() => console.log("Banner loaded:", banner.image)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



