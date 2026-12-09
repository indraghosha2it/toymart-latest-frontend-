

// 'use client';

// import React, { useEffect, useState } from 'react';
// import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// export default function ScrollCharacter() {
//   const [travel, setTravel] = useState(0);
//   const [charWidth, setCharWidth] = useState(0);

//   const { scrollYProgress } = useScroll();
//   const shouldReduceMotion = useReducedMotion();

//   useEffect(() => {
//     const measure = () => {
//       const isMobile = window.innerWidth < 640;
//       // 👇 Bigger: 240px mobile / 380px desktop (was 200 / 320)
//       const width = isMobile ? 240 : 380;
//       setCharWidth(width);
//       setTravel(Math.max(0, window.innerWidth - width - 8));
//     };

//     measure();
//     window.addEventListener('resize', measure);
//     return () => window.removeEventListener('resize', measure);
//   }, []);

//   const x = useTransform(scrollYProgress, [0, 1], [0, travel]);
//   const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0]);
//   const visible = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
//   const combinedOpacity = useTransform([opacity, visible], ([o, v]) => o * v);

//   return (
//     <motion.div
//       aria-hidden="true"
//       // 👇 Lifted off the bottom edge with bottom-4 / sm:bottom-6
//       //    -mb-8 / sm:-mb-10 hides the GIF's transparent bottom padding
// className="pointer-events-none fixed -bottom-4 sm:-bottom-6 left-0 z-[60] select-none leading-none -mb-8 sm:-mb-10"   style={{
//         x: shouldReduceMotion ? 0 : x,
//         opacity: shouldReduceMotion ? 1 : combinedOpacity,
//         width: charWidth || 380,
//       }}
//     >
//       <img
//         src="/animations/scroll-character.gif"
//         alt=""
//         draggable={false}
//         style={{
//           width: '100%',
//           height: 'auto',
//           display: 'block',
//           verticalAlign: 'bottom',
//         }}
//       />
//     </motion.div>
//   );
// }

'use client';

import React, { useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useAnimationControls,
} from 'framer-motion';

export default function ScrollCharacter() {
  const [travel, setTravel] = useState(0);
  const [charWidth, setCharWidth] = useState(0);

  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const jumpControls = useAnimationControls();

  useEffect(() => {
    const measure = () => {
      const isMobile = window.innerWidth < 640;
      const width = isMobile ? 120 : 190;
      setCharWidth(width);
      setTravel(Math.max(0, window.innerWidth - width - 8));
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, travel]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0]);
  const visible = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
  const combinedOpacity = useTransform([opacity, visible], ([o, v]) => o * v);

  const handleJump = () => {
    if (shouldReduceMotion) return;

    jumpControls.start({
      y: [0, -200, 0],
      scaleY: [1, 0.85, 1.1, 1],
      scaleX: [1, 1.15, 0.9, 1],
      transition: {
        duration: 0.7,
        times: [0, 0.45, 0.8, 1],
        ease: 'easeOut',
      },
    });
  };

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-4 sm:bottom-6 left-0 z-[60] select-none leading-none -mb-6 sm:-mb-8"
      style={{
        x: shouldReduceMotion ? 0 : x,
        opacity: shouldReduceMotion ? 1 : combinedOpacity,
        width: charWidth || 190,
      }}
    >
      <motion.div
        animate={jumpControls}
        onClick={handleJump}
        className="pointer-events-auto cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleJump();
          }
        }}
        aria-label="Make the cat jump"
      >
        <img
          src="/animations/jendigitalart-cat-133.gif"
          alt=""
          draggable={false}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            verticalAlign: 'bottom',
          }}
        />
      </motion.div>
    </motion.div>
  );
}