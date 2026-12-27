
// // components/auth/ResetOTPVerification.jsx
// 'use client';

// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { toast } from 'sonner';
// import { Loader2, Mail } from 'lucide-react';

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

// export default function ResetOTPVerification({ email, onBack, onSuccess }) {
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [timer, setTimer] = useState(600);
//   const [canResend, setCanResend] = useState(false);

//   // Timer effect
//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => {
//         setTimer((prev) => prev - 1);
//       }, 1000);
//       return () => clearInterval(interval);
//     } else {
//       setCanResend(true);
//     }
//   }, [timer]);

//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const handleChange = (index, value) => {
//     if (value.length > 1) return;

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value !== '' && index < 5) {
//       const nextInput = document.getElementById(`reset-otp-${index + 1}`);
//       if (nextInput) nextInput.focus();
//     }
//   };

//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
//       const prevInput = document.getElementById(`reset-otp-${index - 1}`);
//       if (prevInput) prevInput.focus();
//     }
//   };

//   const handlePaste = (e) => {
//     e.preventDefault();
//     const pastedData = e.clipboardData
//       .getData('text')
//       .slice(0, 6)
//       .split('');
//     const newOtp = [...otp];

//     pastedData.forEach((value, index) => {
//       if (index < 6 && /^\d+$/.test(value)) {
//         newOtp[index] = value;
//       }
//     });

//     setOtp(newOtp);

//     const lastFilledIndex = newOtp.findLastIndex((val) => val !== '');
//     if (lastFilledIndex < 5) {
//       document
//         .getElementById(`reset-otp-${lastFilledIndex + 1}`)
//         ?.focus();
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const otpString = otp.join('');
//     if (otpString.length !== 6) {
//       toast.error('Invalid OTP', {
//         description: 'Please enter all 6 digits',
//       });
//       return;
//     }

//     setIsSubmitting(true);
//     const loadingToast = toast.loading('Verifying OTP...');

//     try {
//       console.log('📤 Sending password reset OTP verification for:', email);

//       const response = await fetch(
//         'http://localhost:5000/api/auth/verify-reset-otp',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             email,
//             otp: otpString,
//           }),
//         }
//       );

//       console.log('📥 Response status:', response.status);

//       const data = await response.json();
//       console.log('📥 Response data:', data);

//       toast.dismiss(loadingToast);

//       if (!response.ok) {
//         toast.error('Verification Failed', {
//           description: data.error || 'Invalid OTP',
//         });
//         setIsSubmitting(false);
//         return;
//       }

//       console.log('✅ OTP verified successfully');

//       toast.success('OTP Verified!', {
//         description: 'Please set your new password',
//       });

//       onSuccess(otpString);
//     } catch (error) {
//       console.error('❌ Network/Connection error:', error);
//       toast.dismiss(loadingToast);
//       toast.error('Connection Error', {
//         description: 'Unable to connect to server',
//       });
//       setIsSubmitting(false);
//     }
//   };

//   const handleResendOTP = async () => {
//     if (!canResend) return;

//     const loadingToast = toast.loading('Sending new OTP...');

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
//           description: data.error || 'Could not resend OTP',
//         });
//         return;
//       }

//       toast.success('OTP Resent!', {
//         description: 'Please check your email',
//       });

//       setTimer(600);
//       setCanResend(false);
//     } catch (error) {
//       toast.dismiss(loadingToast);
//       toast.error('Connection Error', {
//         description: 'Unable to connect to server',
//       });
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="space-y-5"
//     >
//       {/* Header */}
//       <div className="text-center">
//         <div
//           className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 shadow-inner"
//           style={{ backgroundColor: 'rgba(204, 29, 52, 0.10)' }}
//         >
//           <Mail className="w-6 h-6" style={{ color: BRAND }} />
//         </div>
//         <h2
//           className="text-2xl font-light mb-1.5"
//           style={{ fontFamily: FONT_HEADING, color: DARK_TEXT }}
//         >
//           Enter Reset Code
//         </h2>
//         <p
//           className="text-sm leading-relaxed max-w-xs mx-auto"
//           style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//         >
//           We've sent a 6-digit code to
//           <br />
//           <span
//             className="font-semibold"
//             style={{ fontFamily: FONT_BODY, color: BRAND }}
//           >
//             {email}
//           </span>
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* OTP Inputs */}
//         <div className="flex justify-center gap-2">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               id={`reset-otp-${index}`}
//               type="text"
//               inputMode="numeric"
//               maxLength={1}
//               value={digit}
//               onChange={(e) => handleChange(index, e.target.value)}
//               onKeyDown={(e) => handleKeyDown(index, e)}
//               onPaste={index === 0 ? handlePaste : undefined}
//               required
//               className="w-11 h-11 text-center text-lg font-semibold rounded-lg outline-none transition-all"
//               style={{
//                 fontFamily: FONT_BODY,
//                 backgroundColor: CREAM_BG,
//                 border: `2px solid ${CREAM_BORDER}`,
//                 color: DARK_TEXT,
//               }}
//               onFocus={(e) => {
//                 e.currentTarget.style.backgroundColor = '#ffffff';
//                 e.currentTarget.style.borderColor = BRAND;
//                 e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND}26`;
//               }}
//               onBlur={(e) => {
//                 e.currentTarget.style.backgroundColor = CREAM_BG;
//                 e.currentTarget.style.borderColor = CREAM_BORDER;
//                 e.currentTarget.style.boxShadow = 'none';
//               }}
//             />
//           ))}
//         </div>

//         {/* Timer */}
//         <div className="text-center">
//           <p
//             className="text-sm"
//             style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//           >
//             Time remaining:{' '}
//             <span className="font-semibold" style={{ color: BRAND }}>
//               {formatTime(timer)}
//             </span>
//           </p>
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full py-3 px-4 text-white font-semibold text-[13px] rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
//               Verifying...
//             </>
//           ) : (
//             'Verify OTP'
//           )}
//         </button>

//         {/* Back & Resend */}
//         <div className="flex items-center justify-between">
//           <button
//             type="button"
//             onClick={onBack}
//             className="text-[11px] font-medium transition-colors"
//             style={{ fontFamily: FONT_BODY, color: MUTED_TEXT }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.color = BRAND;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.color = MUTED_TEXT;
//             }}
//           >
//             ← Back
//           </button>

//           <button
//             type="button"
//             onClick={handleResendOTP}
//             disabled={!canResend}
//             className="text-[11px] font-semibold transition-colors"
//             style={{
//               fontFamily: FONT_BODY,
//               color: canResend ? BRAND : `${MUTED_TEXT}66`,
//               cursor: canResend ? 'pointer' : 'not-allowed',
//             }}
//             onMouseEnter={(e) => {
//               if (canResend) {
//                 e.currentTarget.style.textDecoration = 'underline';
//                 e.currentTarget.style.color = BRAND_DARK;
//               }
//             }}
//             onMouseLeave={(e) => {
//               if (canResend) {
//                 e.currentTarget.style.textDecoration = 'none';
//                 e.currentTarget.style.color = BRAND;
//               }
//             }}
//           >
//             Resend OTP
//           </button>
//         </div>
//       </form>
//     </motion.div>
//   );
// }


// components/auth/ResetOTPVerification.jsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Loader2, Mail } from 'lucide-react';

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

export default function ResetOTPVerification({ email, onBack, onSuccess }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timer, setTimer] = useState(600);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== '' && index < 5) {
      document.getElementById(`reset-otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      document.getElementById(`reset-otp-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData('text')
      .slice(0, 6)
      .split('');
    const newOtp = [...otp];
    pastedData.forEach((value, index) => {
      if (index < 6 && /^\d+$/.test(value)) newOtp[index] = value;
    });
    setOtp(newOtp);
    const lastFilledIndex = newOtp.findLastIndex((val) => val !== '');
    if (lastFilledIndex < 5) {
      document.getElementById(`reset-otp-${lastFilledIndex + 1}`)?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      toast.error('Invalid OTP', {
        description: 'Please enter all 6 digits',
      });
      return;
    }

    setIsSubmitting(true);
    const loadingToast = toast.loading('Verifying OTP...');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/verify-reset-otp',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp: otpString }),
        }
      );

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (!response.ok) {
        toast.error('Verification Failed', {
          description: data.error || 'Invalid OTP',
        });
        setIsSubmitting(false);
        return;
      }

      toast.success('OTP Verified!', {
        description: 'Please set your new password',
      });

      onSuccess(otpString);
    } catch (error) {
      console.error('Network error:', error);
      toast.dismiss(loadingToast);
      toast.error('Connection Error', {
        description: 'Unable to connect to server',
      });
      setIsSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    const loadingToast = toast.loading('Sending new OTP...');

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
          description: data.error || 'Could not resend OTP',
        });
        return;
      }

      toast.success('OTP Resent!', {
        description: 'Please check your email',
      });

      setTimer(600);
      setCanResend(false);
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error('Connection Error', {
        description: 'Unable to connect to server',
      });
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
      {/* Header — compact */}
      <div className="text-center">
        <div
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl shadow-[0_6px_18px_-6px_rgba(50,121,183,0.5)]"
          style={{
            background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.teal} 100%)`,
          }}
        >
          <Mail className="h-5 w-5 text-white" />
        </div>
        <h3
          className="mt-2.5 text-lg font-black leading-tight"
          style={{ fontFamily: FONT_HEADING, color: BRAND.textPrimary }}
        >
          Enter Reset Code
        </h3>
        <p
          className="mx-auto mt-1 max-w-[280px] text-[12px] leading-relaxed"
          style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
        >
          We&apos;ve sent a 6-digit code to
          <br />
          <span className="font-semibold" style={{ color: BRAND.blue }}>
            {email}
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* OTP Inputs */}
        <div className="flex justify-center gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`reset-otp-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              required
              className="h-11 w-10 text-center text-lg font-bold rounded-xl outline-none transition-all"
              style={{
                fontFamily: FONT_BODY,
                backgroundColor: BRAND.blueSoft,
                border: `2px solid ${BRAND.border}`,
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
            />
          ))}
        </div>

        {/* Timer */}
        <div className="text-center">
          <p
            className="text-[12px]"
            style={{ fontFamily: FONT_BODY, color: BRAND.textMuted }}
          >
            Time remaining:{' '}
            <span className="font-bold" style={{ color: BRAND.blue }}>
              {formatTime(timer)}
            </span>
          </p>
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
              Verifying...
            </>
          ) : (
            'Verify OTP'
          )}
        </button>

        {/* Back & Resend */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="text-[11px] font-medium transition-colors"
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

          <button
            type="button"
            onClick={handleResendOTP}
            disabled={!canResend}
            className="text-[11px] font-semibold transition-colors"
            style={{
              fontFamily: FONT_BODY,
              color: canResend ? BRAND.blue : BRAND.textSoft,
              cursor: canResend ? 'pointer' : 'not-allowed',
            }}
            onMouseEnter={(e) => {
              if (canResend) {
                e.currentTarget.style.textDecoration = 'underline';
                e.currentTarget.style.color = BRAND.teal;
              }
            }}
            onMouseLeave={(e) => {
              if (canResend) {
                e.currentTarget.style.textDecoration = 'none';
                e.currentTarget.style.color = BRAND.blue;
              }
            }}
          >
            Resend OTP
          </button>
        </div>
      </form>
    </motion.div>
  );
}