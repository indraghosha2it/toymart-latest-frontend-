

// 'use client';

// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import {
//   ArrowRight,
//   Search,
//   Shapes,
//   Blocks,
//   Bot,
//   Lightbulb,
// } from 'lucide-react';

// const ageCategories = [
//   {
//     age: '0-2 years',
//     title: 'Early Senses',
//     icon: Search,
//     bg: '#FCE9E8',
//     iconColor: '#E58B73',
//     href: '/products?ageGroup=0-2',
//   },
//   {
//     age: '3-5 years',
//     title: 'Curious Minds',
//     icon: Blocks,
//     bg: '#FFF0D9',
//     iconColor: '#D99B43',
//     href: '/products?ageGroup=3-5',
//   },
//   {
//     age: '6-10 years',
//     title: 'Skill Builders',
//     icon: Shapes,
//     bg: '#E9F3EE',
//     iconColor: '#579B82',
//     href: '/products?ageGroup=6-10',
//   },
//   {
//     age: '11-14 years',
//     title: 'Young Creators',
//     icon: Bot,
//     bg: '#F0E9F7',
//     iconColor: '#9874BC',
//     href: '/products?ageGroup=11-14',
//   },
//   {
//     age: '14+ years',
//     title: 'Creative Innovators',
//     icon: Lightbulb,
//     bg: '#E8F0FA',
//     iconColor: '#648BC2',
//     href: `/products?ageGroup=${encodeURIComponent('14+')}`,
//   },
// ];

// export default function ToyAgeSection() {
//   return (
//     <section className="py-6 md:py-10 bg-gradient-to-b from-white to-[#FFF9F0] overflow-hidden">
//       <div className="container mx-auto px-4 max-w-7xl">

//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4 lg:gap-5 items-center">

//           {/* LEFT SIDE - BANNER IMAGE */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="relative w-full overflow-hidden rounded-2xl group"
//           >
//             <img
//               src="/Images/toyage.png"
//               alt="Discover Toys by Age"
//               className="block w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
//             />
//           </motion.div>

//           {/* RIGHT SIDE - 5 AGE CARDS */}
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">

//             {ageCategories.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <motion.div
//                   key={item.age}
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.45,
//                     delay: index * 0.1,
//                   }}
//                   whileHover={{ y: -5 }}
//                   className="h-full min-w-0"
//                 >
//                   <Link
//                     href={item.href}
//                     className="relative flex flex-col items-center justify-center text-center h-full min-h-[145px] sm:min-h-[165px] lg:min-h-[175px] rounded-2xl p-2 sm:p-3 overflow-hidden transition-all duration-300 hover:shadow-lg border border-white/70"
//                     style={{
//                       backgroundColor: item.bg,
//                     }}
//                   >

//                     {/* ICON */}
//                     <motion.div
//                       whileHover={{
//                         rotate: 8,
//                         scale: 1.12,
//                       }}
//                       transition={{ duration: 0.3 }}
//                       className="mb-2 sm:mb-3"
//                     >
//                       <Icon
//                         size={32}
//                         strokeWidth={1.8}
//                         style={{
//                           color: item.iconColor,
//                         }}
//                       />
//                     </motion.div>

//                     {/* AGE */}
//                     <h3
//                       className="text-base sm:text-lg lg:text-xl font-bold text-[#2D3A5C]"
//                       style={{
//                         fontFamily: "'Fredoka One', 'Comic Neue', cursive",
//                       }}
//                     >
//                       {item.age}
//                     </h3>

//                     {/* DESCRIPTION */}
//                     <p
//                       className="text-[10px] sm:text-xs font-medium text-[#555B65] mt-1"
//                       style={{
//                         fontFamily: "'Comic Neue', 'Quicksand', sans-serif",
//                       }}
//                     >
//                       {item.title}
//                     </p>

//                     {/* ARROW */}
//                     <motion.div
//                       whileHover={{ scale: 1.15 }}
//                       className="mt-2 sm:mt-3 flex items-center justify-center w-7 h-7 rounded-full bg-white/80 shadow-sm"
//                     >
//                       <ArrowRight
//                         size={15}
//                         className="text-[#2D3A5C]"
//                       />
//                     </motion.div>

//                   </Link>
//                 </motion.div>
//               );
//             })}

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Shapes,
  Blocks,
  Bot,
  Lightbulb,
} from 'lucide-react';

const ageCategories = [
  {
    age: '0-2 years',
    title: 'Early Senses',
    icon: Search,
    bg: '#FCE9E8',
    iconColor: '#E58B73',
    href: '/products?ageGroup=0-2',
  },
  {
    age: '3-5 years',
    title: 'Curious Minds',
    icon: Blocks,
    bg: '#FFF0D9',
    iconColor: '#D99B43',
    href: '/products?ageGroup=3-5',
  },
  {
    age: '6-10 years',
    title: 'Skill Builders',
    icon: Shapes,
    bg: '#E9F3EE',
    iconColor: '#579B82',
    href: '/products?ageGroup=6-10',
  },
  {
    age: '11-14 years',
    title: 'Young Creators',
    icon: Bot,
    bg: '#F0E9F7',
    iconColor: '#9874BC',
    href: '/products?ageGroup=11-14',
  },
  {
    age: '14+ years',
    title: 'Creative Innovators',
    icon: Lightbulb,
    bg: '#E8F0FA',
    iconColor: '#648BC2',
    href: `/products?ageGroup=${encodeURIComponent('14+')}`,
  },
];

export default function ToyAgeSection() {
  const [currentPage, setCurrentPage] = useState(0);

  // Three slider pages
  const totalPages = 3;

  // Custom pagination:
  // Page 1: Cards 1 and 2
  // Page 2: Cards 3 and 4
  // Page 3: Cards 4 and 5
  const visibleCategories =
    currentPage === 0
      ? ageCategories.slice(0, 2)
      : currentPage === 1
      ? ageCategories.slice(2, 4)
      : ageCategories.slice(3, 5);

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className="py-5 md:py-10 bg-gradient-to-b from-white to-[#FFF9F0] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-3 lg:gap-5 items-center">

          {/* LEFT SIDE - BANNER IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full overflow-hidden rounded-2xl group"
          >
            <img
              src="/Images/toyage.png"
              alt="Discover Toys by Age"
              className="block w-full h-auto max-h-[150px] sm:max-h-[190px] lg:max-h-none object-contain lg:object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </motion.div>

          {/* MOBILE - 2 CARD SLIDER */}
          <div className="lg:hidden w-full">

            <div className="grid grid-cols-2 gap-3">

              <AnimatePresence mode="wait">
                {visibleCategories.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.age}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                      className="min-w-0"
                    >
                      <Link
                        href={item.href}
                        className="relative flex flex-col items-center justify-center text-center min-h-[155px] sm:min-h-[175px] rounded-2xl p-3 overflow-hidden transition-all duration-300 hover:shadow-lg border border-white/70"
                        style={{
                          backgroundColor: item.bg,
                        }}
                      >

                        {/* ICON */}
                        <motion.div
                          whileHover={{
                            rotate: 8,
                            scale: 1.12,
                          }}
                          transition={{ duration: 0.3 }}
                          className="mb-2 sm:mb-3"
                        >
                          <Icon
                            size={32}
                            strokeWidth={1.8}
                            style={{ color: item.iconColor }}
                          />
                        </motion.div>

                        {/* AGE */}
                        <h3
                          className="text-base sm:text-lg font-bold text-[#2D3A5C]"
                          style={{
                            fontFamily: "'Fredoka One', 'Comic Neue', cursive",
                          }}
                        >
                          {item.age}
                        </h3>

                        {/* DESCRIPTION */}
                        <p
                          className="text-[10px] sm:text-xs font-medium text-[#555B65] mt-1"
                          style={{
                            fontFamily: "'Comic Neue', 'Quicksand', sans-serif",
                          }}
                        >
                          {item.title}
                        </p>

                        {/* ARROW */}
                        <div className="mt-2 flex items-center justify-center w-7 h-7 rounded-full bg-white/80 shadow-sm">
                          <ArrowRight
                            size={15}
                            className="text-[#2D3A5C]"
                          />
                        </div>

                      </Link>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

            </div>

            {/* SLIDER CONTROLS */}
            <div className="flex items-center justify-center gap-5 mt-4">

              {/* PREVIOUS */}
              <button
                type="button"
                onClick={prevPage}
                disabled={currentPage === 0}
                aria-label="Previous age categories"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 text-[#2D3A5C] disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-[#F0E9F7]"
              >
                <ChevronLeft size={20} />
              </button>

              {/* PAGE INDICATORS */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentPage(index)}
                    aria-label={`Go to page ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentPage === index
                        ? 'w-6 bg-[#3279B7]'
                        : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* NEXT */}
              <button
                type="button"
                onClick={nextPage}
                disabled={currentPage === totalPages - 1}
                aria-label="Next age categories"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 text-[#2D3A5C] disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-[#F0E9F7]"
              >
                <ChevronRight size={20} />
              </button>

            </div>
          </div>

          {/* DESKTOP - ORIGINAL 5 CARD GRID */}
          <div className="hidden lg:grid grid-cols-5 gap-2 sm:gap-3">

            {ageCategories.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.age}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="h-full min-w-0"
                >
                  <Link
                    href={item.href}
                    className="relative flex flex-col items-center justify-center text-center h-full min-h-[175px] rounded-2xl p-2 sm:p-3 overflow-hidden transition-all duration-300 hover:shadow-lg border border-white/70"
                    style={{
                      backgroundColor: item.bg,
                    }}
                  >

                    {/* ICON */}
                    <motion.div
                      whileHover={{
                        rotate: 8,
                        scale: 1.12,
                      }}
                      transition={{ duration: 0.3 }}
                      className="mb-2 sm:mb-3"
                    >
                      <Icon
                        size={32}
                        strokeWidth={1.8}
                        style={{
                          color: item.iconColor,
                        }}
                      />
                    </motion.div>

                    {/* AGE */}
                    <h3
                      className="text-base sm:text-lg lg:text-xl font-bold text-[#2D3A5C]"
                      style={{
                        fontFamily: "'Fredoka One', 'Comic Neue', cursive",
                      }}
                    >
                      {item.age}
                    </h3>

                    {/* DESCRIPTION */}
                    <p
                      className="text-[10px] sm:text-xs font-medium text-[#555B65] mt-1"
                      style={{
                        fontFamily: "'Comic Neue', 'Quicksand', sans-serif",
                      }}
                    >
                      {item.title}
                    </p>

                    {/* ARROW */}
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="mt-2 sm:mt-3 flex items-center justify-center w-7 h-7 rounded-full bg-white/80 shadow-sm"
                    >
                      <ArrowRight
                        size={15}
                        className="text-[#2D3A5C]"
                      />
                    </motion.div>

                  </Link>
                </motion.div>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
}
