// 'use client';

// import { useState, useEffect } from 'react';
// import { FaWhatsapp, FaFacebookMessenger } from 'react-icons/fa';

// export default function FloatingContactButton() {
//   const [config, setConfig] = useState(null);

//   useEffect(() => {
//     let cancelled = false;

//     const load = async () => {
//       try {
//         const res = await fetch('http://localhost:5000/api/floating-contact/settings', {
//           cache: 'no-store'
//         });
//         const result = await res.json();
//         if (!cancelled && result.success) {
//           setConfig(result.data);
//         }
//       } catch (err) {
//         // Silent fallback — no button shown
//         console.error('Floating contact load error:', err);
//       }
//     };

//     load();
//     return () => { cancelled = true; };
//   }, []);

//   if (!config || config.activeButton === 'none') return null;

//   // ---------- WhatsApp ----------
//   if (config.activeButton === 'whatsapp') {
//     if (!config.whatsappNumber) return null;
//     const message = config.whatsappMessage || "Hello! I'm interested in your products.";
//     const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         onClick={() => console.log('WhatsApp button clicked')}
//         className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
//         aria-label="Chat on WhatsApp"
//       >
//         <FaWhatsapp className="w-7 h-7" />
//         <span className="absolute right-16 bg-gray-800 text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
//           Chat on WhatsApp
//         </span>
//       </a>
//     );
//   }

//   // ---------- Messenger ----------
//   if (config.activeButton === 'messenger') {
//     if (!config.messengerPageUsername) return null;
//     const message = config.messengerMessage || "Hello! I'm interested in your products.";
//     const url = `https://m.me/${config.messengerPageUsername}?text=${encodeURIComponent(message)}`;

//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         onClick={() => console.log('Messenger button clicked')}
//         className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#0084FF] hover:bg-[#0073E0] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
//         aria-label="Chat on Messenger"
//       >
//         <FaFacebookMessenger className="w-7 h-7" />
//         <span className="absolute right-16 bg-gray-800 text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
//           Chat on Messenger
//         </span>
//       </a>
//     );
//   }

//   return null;
// }

'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FaWhatsapp, FaFacebookMessenger } from 'react-icons/fa';

// Paths where the floating button should NOT appear
const HIDDEN_PREFIXES = ['/authorize', '/customer', '/agent'];

export default function FloatingContactButton() {
  const pathname = usePathname();
  const [config, setConfig] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  // Hide on admin/customer/agent routes
  const isHidden = HIDDEN_PREFIXES.some(prefix =>
    pathname === prefix || pathname?.startsWith(prefix + '/')
  );

  useEffect(() => {
    if (isHidden) return;
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/floating-contact/settings', {
          cache: 'no-store'
        });
        const result = await res.json();
        if (!cancelled && result.success) {
          setConfig(result.data);
        }
      } catch (err) {
        console.error('Floating contact load error:', err);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [isHidden]);

  if (isHidden) return null;
  if (!config || config.activeButton === 'none') return null;

  const isWhatsApp = config.activeButton === 'whatsapp';
  const isMessenger = config.activeButton === 'messenger';

  if (isWhatsApp && !config.whatsappNumber) return null;
  if (isMessenger && !config.messengerPageUsername) return null;

  const message = isWhatsApp
    ? config.whatsappMessage || "Hello! I'm interested in your products."
    : config.messengerMessage || "Hello! I'm interested in your products.";

  const url = isWhatsApp
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`
    : `https://m.me/${config.messengerPageUsername}?text=${encodeURIComponent(message)}`;

  const label = isWhatsApp ? 'Chat on WhatsApp' : 'Chat on Messenger';
  const bgClass = isWhatsApp
    ? 'bg-gradient-to-br from-[#25D366] via-[#20BD5A] to-[#128C7E]'
    : 'bg-gradient-to-br from-[#0084FF] via-[#0073E0] to-[#0062C4]';

  return (
    <>
      <style jsx global>{`
        @keyframes fcb-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes fcb-wiggle {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-12deg); }
          40% { transform: rotate(10deg); }
          60% { transform: rotate(-8deg); }
          80% { transform: rotate(6deg); }
        }
        @keyframes fcb-shine {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(220%) skewX(-20deg); }
        }
        .fcb-float { animation: fcb-float 2.8s ease-in-out infinite; }
        .fcb-btn:hover .fcb-icon { animation: fcb-wiggle 0.6s ease-in-out; }
        .fcb-shine {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 9999px;
          pointer-events: none;
        }
        .fcb-shine::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 40%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.5),
            transparent
          );
          animation: fcb-shine 3.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fcb-float, .fcb-btn:hover .fcb-icon, .fcb-shine::before {
            animation: none !important;
          }
        }
      `}</style>

      <div
        className="fixed bottom-3 right-3 sm:bottom-6 md:right-4 z-50 flex items-center gap-3"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Tooltip bubble */}
        <div
          className={`relative transition-all duration-300 ${
            showTooltip
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-3 pointer-events-none'
          }`}
        >
          <div className="relative bg-white text-gray-800 text-xs sm:text-sm font-semibold py-1.5 sm:py-2 pl-3 sm:pl-4 pr-4 sm:pr-5 rounded-2xl shadow-xl border-2 border-gray-100 whitespace-nowrap">
            <span className="mr-1">👋</span>
            {label}
            <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r-2 border-t-2 border-gray-100 rotate-45" />
          </div>
        </div>

        {/* Button */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => console.log(isWhatsApp ? 'WhatsApp clicked' : 'Messenger clicked')}
          className="fcb-btn fcb-float relative flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.35)] hover:shadow-[0_15px_35px_-5px_rgba(0,0,0,0.45)] transition-shadow duration-300 group"
          aria-label={label}
        >
          {/* Gradient body */}
          <span
            className={`absolute inset-0 rounded-full ${bgClass} ring-2 ring-white/60`}
          />

          {/* Shine sweep */}
          <span className="fcb-shine" />

          {/* Icon */}
          <span className="fcb-icon relative z-10 flex items-center justify-center">
            {isWhatsApp ? (
              <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-md" />
            ) : (
              <FaFacebookMessenger className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-md" />
            )}
          </span>

          {/* Online dot */}
          <span className="absolute -bottom-0.5 -right-0.5 z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-green-400 border-2 border-white animate-pulse" />
        </a>
      </div>
    </>
  );
}