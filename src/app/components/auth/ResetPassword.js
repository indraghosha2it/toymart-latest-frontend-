

// // components/auth/ResetPassword.jsx
// 'use client';

// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import {
//   Lock,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Loader2,
//   CheckCircle,
// } from 'lucide-react';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';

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

// export default function ResetPassword({ email, otp, onBack }) {
//   const router = useRouter();
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     // Validate passwords match
//     if (password !== confirmPassword) {
//       toast.error('Password Mismatch', {
//         description: 'The passwords you entered do not match.',
//       });
//       setIsSubmitting(false);
//       return;
//     }

//     // Validate password strength
//     if (password.length < 8) {
//       toast.error('Weak Password', {
//         description: 'Password must be at least 8 characters long.',
//       });
//       setIsSubmitting(false);
//       return;
//     }

//     // Validate password has at least one number and one letter
//     const hasNumber = /\d/.test(password);
//     const hasLetter = /[a-zA-Z]/.test(password);

//     if (!hasNumber || !hasLetter) {
//       toast.error('Weak Password', {
//         description:
//           'Password must contain at least one letter and one number.',
//       });
//       setIsSubmitting(false);
//       return;
//     }

//     const loadingToast = toast.loading('Resetting password...');

//     try {
//       console.log('Sending reset request:', { email, otp, password: '***' });

//       const response = await fetch(
//         'http://localhost:5000/api/auth/reset-password',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             email,
//             otp,
//             password,
//           }),
//         }
//       );

//       const data = await response.json();
//       console.log('Reset response:', data);

//       toast.dismiss(loadingToast);

//       if (!response.ok) {
//         console.error('Reset failed:', data);
//         toast.error('Reset Failed', {
//           description: data.error || 'Could not reset password',
//         });
//         setIsSubmitting(false);
//         return;
//       }

//       // Success path
//       toast.success('Password Reset Successful!', {
//         description: 'You can now login with your new password.',
//         icon: '🔐',
//       });

//       // Clear any stored data
//       sessionStorage.removeItem('resetOTP');

//       // Close modal and redirect
//       setTimeout(() => {
//         window.location.href = '/login';
//       }, 1500);
//     } catch (error) {
//       toast.dismiss(loadingToast);
//       console.error('Reset error:', error);
//       toast.error('Connection Error', {
//         description: 'Unable to connect to server',
//       });
//       setIsSubmitting(false);
//     }
//   };

//   // ============================================================
//   // INLINE EYE ICON (kept from original)
//   // ============================================================
//   const EyeIcon = ({ isVisible }) => (
//     <svg
//       className="w-4 h-4"
//       fill="none"
//       stroke="currentColor"
//       viewBox="0 0 24 24"
//     >
//       {isVisible ? (
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth="2"
//           d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//         />
//       ) : (
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth="2"
//           d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
//         />
//       )}
//     </svg>
//   );

//   // ============================================================
//   // PASSWORD STRENGTH CHECK
//   // ============================================================
//   const checks = {
//     length: password.length >= 8,
//     letter: /[a-zA-Z]/.test(password),
//     number: /\d/.test(password),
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
//           <Lock className="w-6 h-6" style={{ color: BRAND }} />
//         </div>
//         <h2
//           className="text-2xl font-light mb-1.5"
//           style={{ fontFamily: FONT_HEADING, color: DARK_TEXT }}
//         >
//           Reset Password
//         </h2>
//         <p
//           className="text-sm leading-relaxed max-w-xs mx-auto"
//           style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//         >
//           Create a new password for
//           <br />
//           <span
//             className="font-semibold"
//             style={{ fontFamily: FONT_BODY, color: BRAND }}
//           >
//             {email}
//           </span>
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* New Password */}
//         <div>
//           <label
//             className="block text-[10px] font-semibold tracking-wider uppercase mb-1.5"
//             style={{
//               fontFamily: FONT_BODY,
//               color: MUTED_TEXT,
//               letterSpacing: '0.12em',
//             }}
//           >
//             New Password
//           </label>
//           <div className="relative group">
//             <Lock
//               className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors group-focus-within:text-[#CC1D34]"
//               style={{ color: `${MUTED_TEXT}99` }}
//             />
//             <input
//               type={showPassword ? 'text' : 'password'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               autoComplete="new-password"
//               className="w-full pl-10 pr-11 py-3 text-sm rounded-xl outline-none transition-all"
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
//               placeholder="Min. 8 characters with letters & numbers"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
//               style={{ color: `${MUTED_TEXT}99` }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.color = BRAND;
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.color = `${MUTED_TEXT}99`;
//               }}
//             >
//               <EyeIcon isVisible={showPassword} />
//             </button>
//           </div>
//         </div>

//         {/* Confirm Password */}
//         <div>
//           <label
//             className="block text-[10px] font-semibold tracking-wider uppercase mb-1.5"
//             style={{
//               fontFamily: FONT_BODY,
//               color: MUTED_TEXT,
//               letterSpacing: '0.12em',
//             }}
//           >
//             Confirm New Password
//           </label>
//           <div className="relative group">
//             <Lock
//               className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors group-focus-within:text-[#CC1D34]"
//               style={{ color: `${MUTED_TEXT}99` }}
//             />
//             <input
//               type={showConfirmPassword ? 'text' : 'password'}
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               required
//               autoComplete="new-password"
//               className="w-full pl-10 pr-11 py-3 text-sm rounded-xl outline-none transition-all"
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
//               placeholder="Re-enter password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
//               style={{ color: `${MUTED_TEXT}99` }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.color = BRAND;
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.color = `${MUTED_TEXT}99`;
//               }}
//             >
//               <EyeIcon isVisible={showConfirmPassword} />
//             </button>
//           </div>
//         </div>

//         {/* Password Requirements */}
//         <div
//           className="text-xs p-3 rounded-xl"
//           style={{
//             backgroundColor: CREAM_BG,
//             border: `1px solid ${CREAM_BORDER}`,
//           }}
//         >
//           <p
//             className="font-semibold mb-1.5 text-[11px] uppercase tracking-wider"
//             style={{ fontFamily: FONT_BODY, color: DARK_TEXT, letterSpacing: '0.1em' }}
//           >
//             Password must contain:
//           </p>
//           <ul
//             className="space-y-1"
//             style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//           >
//             <li
//               className="flex items-center gap-1.5 transition-colors"
//               style={{
//                 color: checks.length ? BRAND : MUTED_TEXT,
//                 fontWeight: checks.length ? 600 : 400,
//               }}
//             >
//               <span
//                 className="inline-block w-3 h-3 rounded-full flex-shrink-0"
//                 style={{
//                   backgroundColor: checks.length ? BRAND : 'transparent',
//                   border: `1px solid ${
//                     checks.length ? BRAND : CREAM_BORDER
//                   }`,
//                 }}
//               />
//               At least 8 characters
//             </li>
//             <li
//               className="flex items-center gap-1.5 transition-colors"
//               style={{
//                 color: checks.letter ? BRAND : MUTED_TEXT,
//                 fontWeight: checks.letter ? 600 : 400,
//               }}
//             >
//               <span
//                 className="inline-block w-3 h-3 rounded-full flex-shrink-0"
//                 style={{
//                   backgroundColor: checks.letter ? BRAND : 'transparent',
//                   border: `1px solid ${
//                     checks.letter ? BRAND : CREAM_BORDER
//                   }`,
//                 }}
//               />
//               At least one letter
//             </li>
//             <li
//               className="flex items-center gap-1.5 transition-colors"
//               style={{
//                 color: checks.number ? BRAND : MUTED_TEXT,
//                 fontWeight: checks.number ? 600 : 400,
//               }}
//             >
//               <span
//                 className="inline-block w-3 h-3 rounded-full flex-shrink-0"
//                 style={{
//                   backgroundColor: checks.number ? BRAND : 'transparent',
//                   border: `1px solid ${
//                     checks.number ? BRAND : CREAM_BORDER
//                   }`,
//                 }}
//               />
//               At least one number
//             </li>
//           </ul>
//         </div>

//         {/* Submit */}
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
//               Resetting...
//             </>
//           ) : (
//             <>
//               Reset Password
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
//           ← Back
//         </button>
//       </form>
//     </motion.div>
//   );
// }



// components/auth/ResetPassword.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

// ============================================================
// TOYMART BRAND — #3279B7 + #2F686E
// ============================================================
const BRAND = {
  blue: '#3279B7',
  blueDark: '#2868a0',
  blueDeep: '#1f4f7a',
  blueSoft: '#EFF6FC',
  blueLight: '#D6E8F7',
  teal: '#2F686E',
  tealDark: '#25565b',
  tealDeep: '#1b4045',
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

export default function ResetPassword({ email, otp, onBack }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (password !== confirmPassword) {
      toast.error('Password Mismatch', {
        description: 'The passwords you entered do not match.',
      });
      setIsSubmitting(false);
      return;
    }

    if (password.length < 8) {
      toast.error('Weak Password', {
        description: 'Password must be at least 8 characters long.',
      });
      setIsSubmitting(false);
      return;
    }

    const hasNumber = /\d/.test(password);
    const hasLetter = /[a-zA-Z]/.test(password);
    if (!hasNumber || !hasLetter) {
      toast.error('Weak Password', {
        description: 'Password must contain at least one letter and one number.',
      });
      setIsSubmitting(false);
      return;
    }

    const loadingToast = toast.loading('Resetting password...');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/reset-password',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp, password }),
        }
      );

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (!response.ok) {
        toast.error('Reset Failed', {
          description: data.error || 'Could not reset password',
        });
        setIsSubmitting(false);
        return;
      }

      toast.success('Password Reset Successful!', {
        description: 'You can now login with your new password.',
        icon: '🔐',
      });

      sessionStorage.removeItem('resetOTP');

      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('Reset error:', error);
      toast.error('Connection Error', {
        description: 'Unable to connect to server',
      });
      setIsSubmitting(false);
    }
  };

  // Eye icon — inline SVG
  const EyeIcon = ({ isVisible }) => (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {isVisible ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
        />
      )}
    </svg>
  );

  // Password strength checks
  const checks = {
    length: password.length >= 8,
    letter: /[a-zA-Z]/.test(password),
    number: /\d/.test(password),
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
          <Lock className="h-5 w-5 text-white" />
        </div>
        <h3
          className="mt-2.5 text-lg font-black leading-tight"
          style={{ fontFamily: FONT_HEADING, color: BRAND.textPrimary }}
        >
          Reset Password
        </h3>
        <p
          className="mx-auto mt-1 max-w-[280px] text-[12px] leading-relaxed"
          style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
        >
          Create a new password for
          <br />
          <span className="font-semibold" style={{ color: BRAND.blue }}>
            {email}
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* New Password */}
        <div>
          <label
            className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          >
            New Password
          </label>
          <div className="group relative">
            <Lock
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors"
              style={{ color: BRAND.textSoft }}
            />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="w-full rounded-xl py-2.5 pl-9 pr-10 text-sm outline-none transition-all"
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
              placeholder="Min. 8 characters, letters & numbers"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
              style={{ color: BRAND.textSoft }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = BRAND.blue;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = BRAND.textSoft;
              }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <EyeIcon isVisible={showPassword} />
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label
            className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          >
            Confirm New Password
          </label>
          <div className="group relative">
            <Lock
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors"
              style={{ color: BRAND.textSoft }}
            />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="w-full rounded-xl py-2.5 pl-9 pr-10 text-sm outline-none transition-all"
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
              placeholder="Re-enter password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
              style={{ color: BRAND.textSoft }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = BRAND.blue;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = BRAND.textSoft;
              }}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              <EyeIcon isVisible={showConfirmPassword} />
            </button>
          </div>
        </div>

        {/* Password requirements */}
        <div
          className="rounded-md p-3 text-xs"
          style={{
            backgroundColor: BRAND.white,
            border: `1px solid ${BRAND.border}`,
          }}
        >
          <p
            className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          >
            Password must contain
          </p>
          <ul
            className="space-y-1"
            style={{ fontFamily: FONT_BODY }}
          >
            <li
              className="flex items-center gap-2 text-[12px] transition-colors"
              style={{
                color: checks.length ? BRAND.blue : BRAND.textMuted,
                fontWeight: checks.length ? 600 : 400,
              }}
            >
              <span
                className="inline-flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-black"
                style={{
                  backgroundColor: checks.length ? BRAND.blue : 'transparent',
                  border: `1.5px solid ${
                    checks.length ? BRAND.blue : BRAND.border
                  }`,
                  color: checks.length ? BRAND.white : 'transparent',
                }}
              >
                {checks.length ? '✓' : ''}
              </span>
              At least 8 characters
            </li>
            <li
              className="flex items-center gap-2 text-[12px] transition-colors"
              style={{
                color: checks.letter ? BRAND.blue : BRAND.textMuted,
                fontWeight: checks.letter ? 600 : 400,
              }}
            >
              <span
                className="inline-flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-black"
                style={{
                  backgroundColor: checks.letter ? BRAND.blue : 'transparent',
                  border: `1.5px solid ${
                    checks.letter ? BRAND.blue : BRAND.border
                  }`,
                  color: checks.letter ? BRAND.white : 'transparent',
                }}
              >
                {checks.letter ? '✓' : ''}
              </span>
              At least one letter
            </li>
            <li
              className="flex items-center gap-2 text-[12px] transition-colors"
              style={{
                color: checks.number ? BRAND.blue : BRAND.textMuted,
                fontWeight: checks.number ? 600 : 400,
              }}
            >
              <span
                className="inline-flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-black"
                style={{
                  backgroundColor: checks.number ? BRAND.blue : 'transparent',
                  border: `1.5px solid ${
                    checks.number ? BRAND.blue : BRAND.border
                  }`,
                  color: checks.number ? BRAND.white : 'transparent',
                }}
              >
                {checks.number ? '✓' : ''}
              </span>
              At least one number
            </li>
          </ul>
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
              Resetting...
            </>
          ) : (
            <>
              Reset Password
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
          ← Back
        </button>
      </form>
    </motion.div>
  );
}