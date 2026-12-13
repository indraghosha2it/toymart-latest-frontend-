
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Search,
  Shapes,
  Blocks,
  Bot,
} from 'lucide-react';

const ageCategories = [
  {
    age: '0-2 years',
    title: 'Early Senses',
    icon: Search,
    bg: '#FCE9E8',
    iconColor: '#E58B73',
    href: '/products?ageGroup=0-2',   // <-- CHANGED
  },
  {
    age: '3-5 years',
    title: 'Curious Minds',
    icon: Blocks,
    bg: '#FFF0D9',
    iconColor: '#D99B43',
    href: '/products?ageGroup=3-5',   // <-- CHANGED
  },
  {
    age: '6-10 years',
    title: 'Skill Builders',
    icon: Shapes,
    bg: '#E9F3EE',
    iconColor: '#579B82',
    href: '/products?ageGroup=6-10',  // <-- CHANGED
  },
  {
    age: '11-14 years',
    title: 'Young Creators',
    icon: Bot,
    bg: '#F0E9F7',
    iconColor: '#9874BC',
    href: '/products?ageGroup=11-14', // <-- CHANGED
  },
];

export default function ToyAgeSection() {
  return (
    <section className="py-6 md:py-10 bg-gradient-to-b from-white to-[#FFF9F0] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.95fr] gap-4 lg:gap-5 items-center">

          {/* LEFT SIDE - FULL BANNER IMAGE */}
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
              className="block w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </motion.div>

          {/* RIGHT SIDE - AGE CARDS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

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
                  className="h-full"
                >
                  <Link
                    href={item.href}
                    className="relative flex flex-col items-center justify-center text-center h-full min-h-[155px] sm:min-h-[180px] lg:min-h-[175px] rounded-2xl p-3 sm:p-4 overflow-hidden transition-all duration-300 hover:shadow-lg border border-white/70"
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
                      className="mb-3"
                    >
                      <Icon
                        size={36}
                        strokeWidth={1.8}
                        style={{
                          color: item.iconColor,
                        }}
                      />
                    </motion.div>

                    {/* AGE */}
                    <h3
                      className="text-lg sm:text-xl md:text-2xl font-bold text-[#2D3A5C]"
                      style={{
                        fontFamily: "'Fredoka One', 'Comic Neue', cursive",
                      }}
                    >
                      {item.age}
                    </h3>

                    {/* DESCRIPTION */}
                    <p
                      className="text-[10px] sm:text-xs md:text-sm font-medium text-[#555B65] mt-1"
                      style={{
                        fontFamily: "'Comic Neue', 'Quicksand', sans-serif",
                      }}
                    >
                      {item.title}
                    </p>

                    {/* ARROW */}
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="mt-3 flex items-center justify-center w-7 h-7 rounded-full bg-white/80 shadow-sm"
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