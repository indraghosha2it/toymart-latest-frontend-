
// // components/auth/ForgotPassword.jsx
// 'use client';

// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Mail, ArrowRight, Loader2, Sparkles } from 'lucide-react';
// import { toast } from 'sonner';

// // ============================================================
// // 🎨 NISHAT'S COLOR PALETTE
// // ============================================================
// const BRAND = '#CC1D34';
// const BRAND_DARK = '#8A2530';
// const ACCENT_SAGE = '#8B9D83';
// const DARK_TEXT = '#29362f';
// const MUTED_TEXT = '#687169';
// const CREAM_BG = '#f7f4ef';
// const CREAM_BORDER = '#e8e2d6';

// // Fonts
// const FONT_HEADING = "'Fraunces', serif";
// const FONT_BODY = "'Plus Jakarta Sans', 'Inter', sans-serif";

// export default function ForgotPassword({ onOTPSent, onBack }) {
//   const [email, setEmail] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     const loadingToast = toast.loading('Sending reset code...');

//     try {
//       const response = await fetch(
//         'http://localhost:5000/api/auth/forgot-password',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({ email }),
//         }
//       );

//       const data = await response.json();
//       toast.dismiss(loadingToast);

//       if (!response.ok) {
//         toast.error('Failed', {
//           description: data.error || 'Could not send reset code',
//         });
//         setIsSubmitting(false);
//         return;
//       }

//       toast.success('Reset Code Sent!', {
//         description: 'Please check your email for the OTP.',
//         icon: '📧',
//       });

//       onOTPSent(email);
//     } catch (error) {
//       toast.dismiss(loadingToast);
//       toast.error('Connection Error', {
//         description: 'Unable to connect to server',
//       });
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       className="space-y-5"
//     >
//       {/* Header */}
//       <div className="text-center">
//         <div
//           className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 shadow-inner"
//           style={{ backgroundColor: 'rgba(204, 29, 52, 0.10)' }}
//         >
//           <Sparkles className="w-6 h-6" style={{ color: BRAND }} />
//         </div>
//         <h2
//           className="text-2xl font-light mb-1.5"
//           style={{ fontFamily: FONT_HEADING, color: DARK_TEXT }}
//         >
//           Forgot Password?
//         </h2>
//         <p
//           className="text-sm leading-relaxed max-w-xs mx-auto"
//           style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//         >
//           Enter your email address and we'll send you an OTP to reset your
//           password.
//         </p>
//       </div>

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Email Field */}
//         <div>
//           <label
//             className="block text-[10px] font-semibold tracking-wider uppercase mb-1.5"
//             style={{
//               fontFamily: FONT_BODY,
//               color: MUTED_TEXT,
//               letterSpacing: '0.12em',
//             }}
//           >
//             Email Address
//           </label>
//           <div className="relative group">
//             <Mail
//               className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors group-focus-within:text-[#CC1D34]"
//               style={{ color: `${MUTED_TEXT}99` }}
//             />
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full pl-10 pr-4 py-3 text-sm rounded-xl outline-none transition-all"
//               style={{
//                 fontFamily: FONT_BODY,
//                 backgroundColor: CREAM_BG,
//                 border: `1px solid ${CREAM_BORDER}`,
//                 color: DARK_TEXT,
//               }}
//               onFocus={(e) => {
//                 e.currentTarget.style.backgroundColor = '#ffffff';
//                 e.currentTarget.style.borderColor = `${BRAND}80`;
//                 e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND}26`;
//               }}
//               onBlur={(e) => {
//                 e.currentTarget.style.backgroundColor = CREAM_BG;
//                 e.currentTarget.style.borderColor = CREAM_BORDER;
//                 e.currentTarget.style.boxShadow = 'none';
//               }}
//               placeholder="your@email.com"
//             />
//           </div>
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full py-3 px-4 text-white font-semibold text-[13px] rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
//           style={{
//             background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//             fontFamily: FONT_BODY,
//             letterSpacing: '0.05em',
//             boxShadow: `0 6px 18px -6px ${BRAND}66`,
//           }}
//           onMouseEnter={(e) => {
//             if (!isSubmitting) {
//               e.currentTarget.style.boxShadow = `0 10px 24px -8px ${BRAND}99`;
//               e.currentTarget.style.transform = 'translateY(-1px)';
//             }
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.boxShadow = `0 6px 18px -6px ${BRAND}66`;
//             e.currentTarget.style.transform = 'translateY(0)';
//           }}
//         >
//           {isSubmitting ? (
//             <>
//               <Loader2 className="w-4 h-4 animate-spin" />
//               Sending...
//             </>
//           ) : (
//             <>
//               Send Reset Code
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//             </>
//           )}
//         </button>

//         {/* Back to Login */}
//         <button
//           type="button"
//           onClick={onBack}
//           className="w-full text-[11px] font-medium transition-colors text-center"
//           style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.color = BRAND;
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.color = MUTED_TEXT;
//           }}
//         >
//           ← Back to Login
//         </button>
//       </form>
//     </motion.div>
//   );
// }

// components/auth/ForgotPassword.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

// ============================================================
// TOYMART BRAND — #3279B7 + #2F686E
// ============================================================
const BRAND = {
  blue: '#3279B7',
  blueDark: '#2868a0',
  teal: '#2F686E',
  tealDark: '#25565b',
  blueSoft: '#EFF6FC',
  tealSoft: '#E6F4F4',
  textPrimary: '#1f2937',
  textMuted: '#6b7280',
  textSoft: '#9ca3af',
  border: '#e5e7eb',
  white: '#ffffff',
  success: '#406657',
};

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

export default function ForgotPassword({ onOTPSent, onBack }) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const loadingToast = toast.loading('Sending reset code...');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/forgot-password',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (!response.ok) {
        toast.error('Failed', {
          description: data.error || 'Could not send reset code',
        });
        setIsSubmitting(false);
        return;
      }

      toast.success('Reset Code Sent!', {
        description: 'Please check your email for the OTP.',
        icon: '📧',
      });

      onOTPSent(email);
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error('Connection Error', {
        description: 'Unable to connect to server',
      });
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="text-center">
        <div
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl shadow-[0_6px_18px_-6px_rgba(50,121,183,0.5)]"
          style={{
            background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.teal} 100%)`,
          }}
        >
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <h3
          className="mt-2.5 text-lg font-black leading-tight"
          style={{ fontFamily: FONT_HEADING, color: BRAND.textPrimary }}
        >
          Forgot Password?
        </h3>
        <p
          className="mx-auto mt-1 max-w-[280px] text-[12px] leading-relaxed"
          style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
        >
          Enter your email and we&apos;ll send you a 6-digit code to reset your password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Email field */}
        <div>
          <label
            className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          >
            Email Address
          </label>
          <div className="group relative">
            <Mail
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors"
              style={{ color: BRAND.textSoft }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none transition-all"
              style={{
                fontFamily: FONT_BODY,
                backgroundColor: BRAND.blueSoft,
                border: `1px solid ${BRAND.border}`,
                color: BRAND.textPrimary,
              }}
              onFocus={(e) => {
                e.currentTarget.style.backgroundColor = BRAND.white;
                e.currentTarget.style.borderColor = BRAND.blue;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND.blue}26`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.backgroundColor = BRAND.blueSoft;
                e.currentTarget.style.borderColor = BRAND.border;
                e.currentTarget.style.boxShadow = 'none';
              }}
              placeholder="your@email.com"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold text-white transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.teal} 100%)`,
            fontFamily: FONT_BODY,
            letterSpacing: '0.02em',
            boxShadow: `0 6px 18px -6px ${BRAND.blue}66`,
          }}
          onMouseEnter={(e) => {
            if (!isSubmitting) {
              e.currentTarget.style.boxShadow = `0 10px 24px -8px ${BRAND.blue}99`;
              e.currentTarget.style.transform = 'translateY(-1px)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 6px 18px -6px ${BRAND.blue}66`;
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Reset Code
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>

        {/* Back */}
        <button
          type="button"
          onClick={onBack}
          className="w-full text-center text-[11px] font-medium transition-colors"
          style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = BRAND.blue;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = BRAND.textMuted;
          }}
        >
          ← Back to Login
        </button>
      </form>
    </motion.div>
  );
}