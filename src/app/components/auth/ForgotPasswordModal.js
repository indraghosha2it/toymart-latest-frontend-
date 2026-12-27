// // components/auth/ForgotPasswordModal.jsx
// 'use client';

// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { X } from 'lucide-react';
// import ForgotPassword from './ForgotPassword';
// import ResetOTPVerification from './ResetOTPVerification';
// import ResetPassword from './ResetPassword';

// export default function ForgotPasswordModal({ isOpen, onClose }) {
//   const [step, setStep] = useState('email'); // 'email', 'otp', 'reset'
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState(''); // Store OTP

//   if (!isOpen) return null;

//   const handleOTPSent = (userEmail) => {
//     setEmail(userEmail);
//     setStep('otp');
//   };

//   const handleOTPVerified = (verifiedOtp) => {
//     // Store the OTP when verified
//     setOtp(verifiedOtp);
//     sessionStorage.setItem('resetOTP', verifiedOtp);
//     setStep('reset');
//   };

//   const handleBack = () => {
//     if (step === 'otp') {
//       setStep('email');
//     } else if (step === 'reset') {
//       setStep('otp');
//     }
//   };

//   const handleClose = () => {
//     setStep('email');
//     setEmail('');
//     setOtp('');
//     sessionStorage.removeItem('resetOTP');
//     onClose();
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-50 overflow-y-auto">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={handleClose}
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm"
//           />

//           <div className="flex min-h-full items-center justify-center p-4">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.95, y: 20 }}
//               className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
//             >
//               <button
//                 onClick={handleClose}
//                 className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
//               >
//                 <X className="w-5 h-5 text-gray-600" />
//               </button>

//               <div className="p-8">
//                 {step === 'email' && (
//                   <ForgotPassword onOTPSent={handleOTPSent} onBack={handleClose} />
//                 )}

//                 {step === 'otp' && (
//                   <ResetOTPVerification 
//                     email={email}
//                     onBack={handleBack}
//                     onSuccess={handleOTPVerified}
//                   />
//                 )}

//                 {step === 'reset' && (
//                   <ResetPassword 
//                     email={email} 
//                     otp={otp}
//                     onBack={handleBack} 
//                   />
//                 )}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }


// components/auth/ForgotPasswordModal.jsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star } from 'lucide-react';
import ForgotPassword from './ForgotPassword';
import ResetOTPVerification from './ResetOTPVerification';
import ResetPassword from './ResetPassword';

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
  mintGlow: '#D0FAE7',
  sunnyGlow: '#FFF1BA',
  textPrimary: '#1f2937',
  textMuted: '#6b7280',
  textSoft: '#9ca3af',
  border: '#e5e7eb',
  white: '#FFFFFF',
  success: '#406657',
  star: '#DCBF00',
};

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

const STEPS = [
  { key: 'email', label: 'Email' },
  { key: 'otp', label: 'Verify' },
  { key: 'reset', label: 'Reset' },
];

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [step, setStep] = useState('email'); // 'email' | 'otp' | 'reset'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  if (!isOpen) return null;

  const handleOTPSent = (userEmail) => {
    setEmail(userEmail);
    setStep('otp');
  };

  const handleOTPVerified = (verifiedOtp) => {
    setOtp(verifiedOtp);
    sessionStorage.setItem('resetOTP', verifiedOtp);
    setStep('reset');
  };

  const handleBack = () => {
    if (step === 'otp') setStep('email');
    else if (step === 'reset') setStep('otp');
  };

  const handleClose = () => {
    setStep('email');
    setEmail('');
    setOtp('');
    sessionStorage.removeItem('resetOTP');
    onClose();
  };

  const stepIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop — deep teal with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(27, 64, 69, 0.6)' }}
          />

          <div className="flex min-h-full items-center justify-center p-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(50,121,183,0.35),0_12px_30px_-12px_rgba(0,0,0,0.15)]"
              style={{ fontFamily: FONT_BODY }}
            >
              {/* ============================================================
                  HEADER — blue → teal gradient band
                  ============================================================ */}
              <div
                className="relative overflow-hidden px-5 pt-4 pb-4 sm:px-6"
                style={{
                  background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.teal} 65%, ${BRAND.tealDeep} 100%)`,
                }}
              >
                {/* Soft blobs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-30"
                  style={{ background: BRAND.mintGlow, filter: 'blur(24px)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full opacity-25"
                  style={{ background: BRAND.sunnyGlow, filter: 'blur(24px)' }}
                />

                {/* Brand chip + close */}
                <div className="relative flex items-center justify-between">
                  <div
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.14)',
                      borderColor: 'rgba(255,255,255,0.28)',
                      color: '#fff',
                      fontFamily: FONT_BODY,
                    }}
                  >
                    <Star className="h-2.5 w-2.5" style={{ color: BRAND.sunnyGlow }} />
                    <span>ToyMart Account</span>
                  </div>

                  <button
                    onClick={handleClose}
                    aria-label="Close"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Title + description */}
                <div className="relative mt-3">
                  <h2
                    className="text-xl font-black leading-tight text-white sm:text-[22px]"
                    style={{ fontFamily: FONT_HEADING }}
                  >
                    {step === 'email' && 'Forgot your password?'}
                    {step === 'otp' && 'Verify the code'}
                    {step === 'reset' && 'Set a new password'}
                  </h2>
                  <p
                    className="mt-1 text-[12px]"
                    style={{ color: 'rgba(255,255,255,0.85)' }}
                  >
                    {step === 'email' && 'We’ll email you a 6-digit code.'}
                    {step === 'otp' && `Code sent to ${email || 'your email'}`}
                    {step === 'reset' && 'Choose a strong password.'}
                  </p>
                </div>

                {/* Step indicator */}
                <div className="relative mt-3 flex items-center gap-1.5">
                  {STEPS.map((s, i) => {
                    const active = i === stepIndex;
                    const done = i < stepIndex;
                    return (
                      <div key={s.key} className="flex flex-1 items-center gap-1.5">
                        <div
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition"
                          style={{
                            backgroundColor: active
                              ? BRAND.sunnyGlow
                              : done
                                ? '#ffffff'
                                : 'rgba(255,255,255,0.18)',
                            color: active
                              ? '#5B4E00'
                              : done
                                ? BRAND.blue
                                : 'rgba(255,255,255,0.75)',
                          }}
                        >
                          {done ? '✓' : i + 1}
                        </div>
                        <span
                          className="text-[9px] font-semibold uppercase tracking-wider"
                          style={{
                            color: active
                              ? BRAND.sunnyGlow
                              : done
                                ? '#ffffff'
                                : 'rgba(255,255,255,0.65)',
                          }}
                        >
                          {s.label}
                        </span>
                        {i < STEPS.length - 1 && (
                          <div
                            className="h-px flex-1"
                            style={{
                              backgroundColor: done
                                ? 'rgba(255,255,255,0.7)'
                                : 'rgba(255,255,255,0.25)',
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ============================================================
                  BODY — blue-soft + teal-soft corner glows
                  ============================================================ */}
              <div
                className="relative px-5 py-4 sm:px-6"
                style={{
                  backgroundColor: BRAND.blueSoft,
                  backgroundImage: `radial-gradient(circle at 100% 0%, ${BRAND.blueLight} 0%, transparent 55%), radial-gradient(circle at 0% 100%, ${BRAND.tealSoft} 0%, transparent 55%)`,
                }}
              >
                {step === 'email' && (
                  <ForgotPassword onOTPSent={handleOTPSent} onBack={handleClose} />
                )}

                {step === 'otp' && (
                  <ResetOTPVerification
                    email={email}
                    onBack={handleBack}
                    onSuccess={handleOTPVerified}
                  />
                )}

                {step === 'reset' && (
                  <ResetPassword email={email} otp={otp} onBack={handleBack} />
                )}
              </div>

              {/* ============================================================
                  FOOTER — trust line
                  ============================================================ */}
              <div
                className="flex items-center justify-center gap-1.5 border-t px-5 py-2.5 sm:px-6"
                style={{
                  backgroundColor: BRAND.white,
                  borderColor: BRAND.border,
                }}
              >
                <Star
                  className="h-3 w-3"
                  style={{ color: BRAND.star }}
                  fill="currentColor"
                />
                <span
                  className="text-[10px] font-semibold"
                  style={{ color: BRAND.success, letterSpacing: '0.02em' }}
                >
                  Parent-Trusted • Bangladesh-Wide Delivery
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}