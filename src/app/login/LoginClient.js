

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   User,
//   Phone,
//   ArrowRight,
//   Shield,
//   Sparkles,
//   Smartphone,
//   Home,
//   Building2,
//   MapPinned,
//   Leaf,
//   Globe,
//   CheckCircle,
// } from 'lucide-react';
// import Navbar from '../components/layout/Navbar';
// import GoogleLoginButton from '../components/GoogleLoginButton';
// import ForgotPasswordModal from '../components/auth/ForgotPasswordModal';
// import Footer from '../components/layout/Footer';
// import { useNavbar } from '@/app/hooks/useNavbar';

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

// // ============================================================
// // LOGO HELPER
// // ============================================================
// const getLogoUrl = (url) => {
//   if (!url) return '/logo.png';
//   if (url.includes('cloudinary.com')) {
//     const parts = url.split('/upload/');
//     if (parts.length === 2) {
//       return `${parts[0]}/upload/f_auto,q_auto:good,fl_preserve_transparency/${parts[1]}`;
//     }
//   }
//   return url;
// };

// // Product-related texts for rotation
// const productMessages = [
//   { text: 'Exclusive saree collection — handloom, batik & block print elegance.' },
//   { text: 'Timeless 3-piece sets crafted with traditional block print artistry.' },
//   { text: 'Handpicked sarees for weddings, festivals, and everyday elegance.' },
//   { text: 'Discover our batik collection — where heritage meets modern grace.' },
//   { text: 'Authentic Bangladeshi handloom sarees, woven with love and tradition.' },
//   { text: 'Complete ethnic wear — sarees, 3-piece sets, and unstitched kameez.' },
//   { text: 'Premium block print sarees that celebrate your timeless beauty.' },
//   { text: 'Celebrate every occasion with our exclusive batik & block print range.' },
// ];

// // Required field label
// const RequiredLabel = ({ children }) => (
//   <span>
//     {children}
//     <span className="text-[#CC1D34] ml-0.5">*</span>
//   </span>
// );

// // Compact form field wrapper
// const FormField = ({ label, icon: Icon, required, optional, children }) => (
//   <div>
//     <label
//       className="flex items-center gap-1 mb-0.5 text-[9px] font-semibold tracking-wider uppercase text-[#687169]"
//       style={{ fontFamily: FONT_BODY, letterSpacing: '0.1em' }}
//     >
//       {Icon && <Icon className="w-2.5 h-2.5 text-[#CC1D34]" />}
//       {required ? <RequiredLabel>{label}</RequiredLabel> : label}
//       {optional && (
//         <span className="text-[#8a938a] normal-case tracking-normal font-normal text-[8px] ml-0.5">
//           (optional)
//         </span>
//       )}
//     </label>
//     {children}
//   </div>
// );

// export default function AuthClient() {
//   const router = useRouter();
//   const { navbarData } = useNavbar();
//   const [activeTab, setActiveTab] = useState('login');
//   const [messageIndex, setMessageIndex] = useState(0);

//   // ============ LOGIN STATE ============
//   const [loginData, setLoginData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false,
//   });
//   const [isLoginSubmitting, setIsLoginSubmitting] = useState(false);
//   const [showLoginPassword, setShowLoginPassword] = useState(false);
//   const [showForgotPassword, setShowForgotPassword] = useState(false);

//   // ============ REGISTER STATE ============
//   const [registerData, setRegisterData] = useState({
//     contactPerson: '',
//     email: '',
//     phone: '',
//     whatsapp: '',
//     country: '',
//     address: '',
//     city: '',
//     zipCode: '',
//     password: '',
//     confirmPassword: '',
//     agreeToTerms: false,
//   });
//   const [isRegisterSubmitting, setIsRegisterSubmitting] = useState(false);
//   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // ============ OTP MODAL STATE ============
//   const [showOtpModal, setShowOtpModal] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [otpEmail, setOtpEmail] = useState('');
//   const [isVerifying, setIsVerifying] = useState(false);
//   const [resendDisabled, setResendDisabled] = useState(false);
//   const [countdown, setCountdown] = useState(0);
//   const timerRef = useRef(null);

//   // Rotate messages
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setMessageIndex((prev) => (prev + 1) % productMessages.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Load remembered email
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       const rememberedEmail = localStorage.getItem('rememberedEmail');
//       if (rememberedEmail) {
//         setLoginData((prev) => ({
//           ...prev,
//           email: rememberedEmail,
//           rememberMe: true,
//         }));
//       }
//     }
//   }, []);

//   useEffect(() => {
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, []);

//   // ============================================================
//   // HELPERS
//   // ============================================================
//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins.toString().padStart(2, '0')}:${secs
//       .toString()
//       .padStart(2, '0')}`;
//   };

//   const mergeGuestCart = async (token) => {
//     try {
//       const guestCartSessionId = localStorage.getItem('cartSessionId');
//       if (!guestCartSessionId) return null;

//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/cart/merge`, {
//         method: 'POST',
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json',
//           'x-session-id': guestCartSessionId,
//         },
//         body: JSON.stringify({ sessionId: guestCartSessionId }),
//       });

//       const data = await response.json();
//       if (data.success) {
//         localStorage.removeItem('cartSessionId');
//         window.dispatchEvent(new Event('cart-update'));
//         window.dispatchEvent(new Event('auth-change'));
//         return data.data;
//       }
//       return null;
//     } catch (error) {
//       console.error('❌ Merge cart error:', error);
//       return null;
//     }
//   };

//   const mergeGuestWishlist = async (token) => {
//     try {
//       const guestWishlistSessionId = localStorage.getItem('wishlistSessionId');
//       if (!guestWishlistSessionId) return null;

//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/wishlist/merge`, {
//         method: 'POST',
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json',
//           'x-session-id': guestWishlistSessionId,
//         },
//         body: JSON.stringify({ sessionId: guestWishlistSessionId }),
//       });

//       const data = await response.json();
//       if (data.success) {
//         localStorage.removeItem('wishlistSessionId');
//         window.dispatchEvent(new Event('wishlist-update'));
//         return data.data;
//       }
//       return null;
//     } catch (error) {
//       console.error('❌ Merge wishlist error:', error);
//       return null;
//     }
//   };

//   const getDashboardPath = (role) => {
//     switch (role) {
//       case 'super_admin':
//       case 'admin':
//       case 'moderator':
//         return '/authorize/dashboard';
//       case 'call_center_agent':
//         return '/agent/dashboard';
//       default:
//         return '/customer/dashboard';
//     }
//   };

//   const storeAuthData = (token, user) => {
//     if (typeof window !== 'undefined') {
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(user));

//       if (loginData.rememberMe) {
//         localStorage.setItem('rememberedEmail', loginData.email);
//       } else {
//         localStorage.removeItem('rememberedEmail');
//       }
//       return true;
//     }
//     return false;
//   };

//   // ============================================================
//   // LOGIN HANDLERS
//   // ============================================================
//   const handleLoginChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setLoginData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

//   const handleLoginSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoginSubmitting(true);

//     const loadingToast = toast.loading('Logging in...');

//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/auth/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: loginData.email,
//           password: loginData.password,
//         }),
//       });

//       const data = await response.json();
//       toast.dismiss(loadingToast);

//       if (!response.ok) {
//         if (data.requiresVerification) {
//           toast.info('Verify Your Email', {
//             description: 'Please check your email for verification code.',
//             duration: 5000,
//           });
//           setIsLoginSubmitting(false);
//           return;
//         }

//         if (data.error && data.error.includes('google')) {
//           toast.error('Google Account Detected', {
//             description:
//               'This account uses Google Sign-In. Please use the "Continue with Google" button.',
//             duration: 6000,
//           });
//           setIsLoginSubmitting(false);
//           return;
//         }

//         toast.error('Login failed', {
//           description:
//             data.error || 'Please check your credentials and try again.',
//           duration: 5000,
//         });
//         setIsLoginSubmitting(false);
//         return;
//       }

//       toast.success('Welcome back!', {
//         description: `Logged in as ${
//           data.user.contactPerson || data.user.email?.split('@')[0]
//         }`,
//         duration: 4000,
//       });

//       const storeSuccess = storeAuthData(data.token, data.user);
//       if (!storeSuccess) {
//         toast.error('Storage Error', {
//           description: 'Failed to save login session. Please try again.',
//         });
//         setIsLoginSubmitting(false);
//         return;
//       }

//       window.dispatchEvent(new Event('auth-change'));
//       await new Promise((resolve) => setTimeout(resolve, 300));

//       await mergeGuestCart(data.token);
//       await mergeGuestWishlist(data.token);

//       setTimeout(() => {
//         const dashboardPath = getDashboardPath(data.user.role);
//         window.location.href = dashboardPath;
//       }, 1500);
//     } catch (error) {
//       console.error('Login error:', error);
//       toast.dismiss(loadingToast);
//       toast.error('Connection Error', {
//         description: 'Unable to connect. Please try again!',
//         duration: 5000,
//       });
//       setIsLoginSubmitting(false);
//     }
//   };

//   // ============================================================
//   // REGISTER HANDLERS
//   // ============================================================
//   const handleRegisterChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setRegisterData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault();
//     setIsRegisterSubmitting(true);

//     if (registerData.password !== registerData.confirmPassword) {
//       toast.error('Passwords do not match!');
//       setIsRegisterSubmitting(false);
//       return;
//     }

//     if (!registerData.agreeToTerms) {
//       toast.error('Please agree to the terms and conditions');
//       setIsRegisterSubmitting(false);
//       return;
//     }

//     const loadingToast = toast.loading('Creating your account...');

//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/auth/register`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           contactPerson: registerData.contactPerson,
//           email: registerData.email,
//           phone: registerData.phone,
//           whatsapp: registerData.whatsapp,
//           country: registerData.country,
//           address: registerData.address,
//           city: registerData.city,
//           zipCode: registerData.zipCode,
//           password: registerData.password,
//           role: 'customer',
//         }),
//       });

//       const data = await response.json();
//       toast.dismiss(loadingToast);

//       if (!response.ok) {
//         toast.error(data.error || 'Registration failed');
//         setIsRegisterSubmitting(false);
//         return;
//       }

//       toast.success('Account created!', {
//         description: 'Please enter the OTP sent to your email.',
//         duration: 4000,
//       });

//       setOtpEmail(registerData.email);
//       setShowOtpModal(true);
//       setOtp('');
//       setIsRegisterSubmitting(false);
//       startCountdown();
//     } catch (error) {
//       console.error('Registration error:', error);
//       toast.dismiss(loadingToast);
//       toast.error('Connection Error', {
//         description: 'Unable to connect to server. Please try again!',
//       });
//       setIsRegisterSubmitting(false);
//     }
//   };

//   // ============================================================
//   // OTP HANDLERS
//   // ============================================================
//   const handleVerifyOTP = async () => {
//     if (!otp || otp.length !== 6) {
//       toast.error('Please enter a valid 6-digit OTP');
//       return;
//     }

//     setIsVerifying(true);
//     const verifyingToast = toast.loading('Verifying OTP...');

//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/auth/verify-otp`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: otpEmail,
//           otp: otp,
//         }),
//       });

//       const data = await response.json();
//       toast.dismiss(verifyingToast);

//       if (!response.ok) {
//         toast.error(data.error || 'Invalid OTP');
//         setIsVerifying(false);
//         return;
//       }

//       localStorage.setItem('token', data.token);
//       localStorage.setItem('user', JSON.stringify(data.user));

//       toast.success('Email verified successfully!', {
//         description: "Welcome to Nishat's Collection!",
//       });

//       setShowOtpModal(false);

//       setTimeout(() => {
//         router.push('/customer/dashboard');
//       }, 1500);
//     } catch (error) {
//       console.error('OTP verification error:', error);
//       toast.dismiss(verifyingToast);
//       toast.error('Verification failed', {
//         description: 'Please try again',
//       });
//       setIsVerifying(false);
//     }
//   };

//   const handleResendOTP = async () => {
//     if (resendDisabled) return;

//     const resendToast = toast.loading('Resending OTP...');

//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//       const response = await fetch(`${apiUrl}/api/auth/resend-otp`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: otpEmail }),
//       });

//       const data = await response.json();
//       toast.dismiss(resendToast);

//       if (!response.ok) {
//         toast.error(data.error || 'Failed to resend OTP');
//         return;
//       }

//       toast.success('OTP resent!', {
//         description: 'Check your email for the new code.',
//       });

//       startCountdown();
//     } catch (error) {
//       console.error('Resend OTP error:', error);
//       toast.dismiss(resendToast);
//       toast.error('Failed to resend OTP');
//     }
//   };

//   const startCountdown = () => {
//     if (timerRef.current) {
//       clearInterval(timerRef.current);
//       timerRef.current = null;
//     }

//     setResendDisabled(true);
//     setCountdown(600);

//     timerRef.current = setInterval(() => {
//       setCountdown((prev) => {
//         if (prev <= 1) {
//           clearInterval(timerRef.current);
//           timerRef.current = null;
//           setResendDisabled(false);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//   };

//   // ============================================================
//   // GOOGLE HANDLERS
//   // ============================================================
//   const handleGoogleSuccess = async (data) => {
//     console.log('✅ Google sign in success:', data);

//     if (data.token) {
//       localStorage.setItem('token', data.token);
//       localStorage.setItem('user', JSON.stringify(data.user));
//       window.dispatchEvent(new Event('auth-change'));

//       await new Promise((resolve) => setTimeout(resolve, 300));
//       await mergeGuestCart(data.token);
//       await mergeGuestWishlist(data.token);

//       setTimeout(() => {
//         const dashboardPath = getDashboardPath(data.user.role);
//         window.location.href = dashboardPath;
//       }, 1500);

//       if (data.requiresAdditionalInfo) {
//         toast.success('Google Sign In Successful!', {
//           description: 'Please complete your profile to continue.',
//           duration: 4000,
//         });
//       } else {
//         toast.success('Welcome back!', {
//           description: `Logged in as ${
//             data.user.contactPerson || data.user.email?.split('@')[0]
//           }`,
//           duration: 4000,
//         });
//       }
//     }
//   };

//   const handleGoogleError = (error) => {
//     console.error('Google sign in error:', error);
//     toast.error('Google Sign In Failed', {
//       description: error || 'Unable to sign in with Google. Please try again.',
//     });
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-[calc(100vh-64px)] overflow-hidden relative flex items-center justify-center bg-[#f7f4ef]">
//         {/* Background Image */}
//         <div
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//           style={{
//             backgroundImage: 'url(/images/login-2.png)',
//           }}
//         />
//         {/* Light vignette only — keeps the image visible */}

//         {/* Decorative botanical elements */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute top-10 left-[5%] opacity-10 animate-float">
//             <Leaf className="w-8 h-8 text-white/30" />
//           </div>
//           <div className="absolute bottom-20 right-[8%] opacity-8 animate-float-delayed">
//             <Leaf className="w-10 h-10 text-white/25 rotate-45" />
//           </div>
//           <div className="absolute top-1/4 right-[3%] opacity-8 animate-float-slow">
//             <Leaf className="w-6 h-6 text-white/25 -rotate-12" />
//           </div>
//           <div className="absolute bottom-1/4 left-[3%] opacity-6 animate-float">
//             <Leaf className="w-7 h-7 text-white/20 -rotate-30" />
//           </div>
//         </div>

//         {/* Centered Card Container */}
//         <div className="relative z-10 w-full max-w-md mx-auto px-4 py-4">
//           {/* ==================================================
//               LOGO + WELCOME HEADER (COMPACT)
//           ================================================== */}
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//             className="text-center mb-3"
//           >
          
// <Link
//               href="/"
//               className="inline-flex items-center justify-center "
//             >
//               {navbarData?.logo?.logoUrl ? (
//                 <img
//                   src={getLogoUrl(navbarData.logo.logoUrl)}
//                   alt={navbarData.logo.text || 'Logo'}
//                   className="h-11 sm:h-12 w-auto max-w-[170px] object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center">
//                   <span
//                     className="text-[20px] font-light text-white tracking-[-0.02em]"
//                     style={{ fontFamily: FONT_HEADING }}
//                   >
//                     {navbarData?.logo?.text || "Nishat's Collection"}
//                   </span>
//                   {navbarData?.logo?.highlightText && (
//                     <span
//                       className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.3em]"
//                       style={{ fontFamily: FONT_BODY, color: '#FFD9DE' }}
//                     >
//                       {navbarData.logo.highlightText}
//                     </span>
//                   )}
//                 </div>
//               )}
//             </Link>
//             <h1
//               className="text-[22px] sm:text-[26px] font-light leading-tight tracking-[-0.02em] text-[#CC1D34] drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] -mt-2"
//               style={{ fontFamily: FONT_HEADING }}
//             >
//               {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
//             </h1>
//             <p
//               className="mt-0.5 text-[11px] text-black/80"
//               style={{ fontFamily: FONT_BODY }}
//             >
//               {activeTab === 'login'
//                 ? 'Sign in to continue your journey'
//                 : 'Join our community in just a minute'}
//             </p>
//           </motion.div>

//         <motion.div
//   initial={{ opacity: 0, y: 6 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.4, delay: 0.1 }}
//   className="flex justify-center mb-3"
// >
//   <div
//     className="inline-flex items-center gap-1 rounded-full p-1"
//     style={{
//       backgroundColor: '#ffffff',
//       border: '1px solid #e8e2d6',
//       boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.35)',
//     }}
//   >
//     {/* ============ SIGN IN TAB ============ */}
//     <button
//       type="button"
//       onClick={() => setActiveTab('login')}
//       className={`relative px-5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
//         activeTab === 'login'
//           ? 'text-white'
//           : 'text-[#687169] hover:text-[#29362f]'
//       }`}
//       style={{ fontFamily: FONT_BODY }}
//     >
//       {activeTab === 'login' && (
//         <motion.span
//           layoutId="authTabPill"
//           className="absolute inset-0 rounded-full"
//           style={{
//             background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//             boxShadow: '0 4px 12px -4px rgba(204, 29, 52, 0.5)',
//           }}
//           transition={{
//             type: 'spring',
//             stiffness: 380,
//             damping: 32,
//           }}
//         />
//       )}
//       <span className="relative z-10">Sign In</span>
//     </button>

//     {/* ============ SIGN UP TAB ============ */}
//     <button
//       type="button"
//       onClick={() => setActiveTab('register')}
//       className={`relative px-5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
//         activeTab === 'register'
//           ? 'text-white'
//           : 'text-[#687169] hover:text-[#29362f]'
//       }`}
//       style={{ fontFamily: FONT_BODY }}
//     >
//       {activeTab === 'register' && (
//         <motion.span
//           layoutId="authTabPill"
//           className="absolute inset-0 rounded-full"
//           style={{
//             background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//             boxShadow: '0 4px 12px -4px rgba(204, 29, 52, 0.5)',
//           }}
//           transition={{
//             type: 'spring',
//             stiffness: 380,
//             damping: 32,
//           }}
//         />
//       )}
//       <span className="relative z-10">Sign Up</span>
//     </button>
//   </div>
// </motion.div>

//           {/* ==================================================
//               AUTH CARD (COMPACT)
//           ================================================== */}
//         {/* <motion.div
//   initial={{ opacity: 0, y: 12 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.4, delay: 0.15 }}
//   className="relative bg-white rounded-2xl border-2 p-4 sm:p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]"
//   style={{
//     borderColor: BRAND,
//     boxShadow: `0 0 0 4px rgba(204, 29, 52, 0.08), 0 20px 60px -20px rgba(0, 0, 0, 0.5)`,
//   }}
// > */}

// <motion.div
//   initial={{ opacity: 0, y: 12 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.4, delay: 0.15 }}
//   className="relative bg-white rounded-2xl border border-[#e8e2d6] p-4 sm:p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]"
// >
          

//             <AnimatePresence mode="wait">
//               {/* ==================================================
//                   LOGIN FORM (COMPACT)
//               ================================================== */}
//               {activeTab === 'login' && (
//                 <motion.form
//                   key="login-form"
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -10 }}
//                   transition={{ duration: 0.2 }}
//                   onSubmit={handleLoginSubmit}
//                   className="space-y-2.5 mt-1"
//                 >
//                   {/* Email */}
//                   <div className="space-y-1">
//                     <label
//                       htmlFor="login-email"
//                       className="block text-[9px] font-semibold tracking-wider uppercase text-[#687169]"
//                       style={{ fontFamily: FONT_BODY, letterSpacing: '0.12em' }}
//                     >
//                       Email
//                     </label>
//                     <div className="relative group">
//                       <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-[#687169]/60 group-focus-within:text-[#CC1D34] transition-colors" />
//                       <input
//                         id="login-email"
//                         type="email"
//                         name="email"
//                         value={loginData.email}
//                         onChange={handleLoginChange}
//                         required
//                         className="w-full pl-9 pr-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="you@example.com"
//                       />
//                     </div>
//                   </div>

//                   {/* Password */}
//                   <div className="space-y-1">
//                     <div className="flex justify-between items-center">
//                       <label
//                         htmlFor="login-password"
//                         className="block text-[9px] font-semibold tracking-wider uppercase text-[#687169]"
//                         style={{
//                           fontFamily: FONT_BODY,
//                           letterSpacing: '0.12em',
//                         }}
//                       >
//                         Password
//                       </label>
//                       <button
//                         type="button"
//                         onClick={() => setShowForgotPassword(true)}
//                         className="text-[9px] font-medium text-[#687169] hover:text-[#CC1D34] transition-colors"
//                         style={{ fontFamily: FONT_BODY }}
//                       >
//                         Forgot?
//                       </button>
//                     </div>
//                     <div className="relative group">
//                       <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-[#687169]/60 group-focus-within:text-[#CC1D34] transition-colors" />
//                       <input
//                         id="login-password"
//                         type={showLoginPassword ? 'text' : 'password'}
//                         name="password"
//                         value={loginData.password}
//                         onChange={handleLoginChange}
//                         required
//                         className="w-full pl-9 pr-9 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="Your password"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowLoginPassword(!showLoginPassword)}
//                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#687169]/60 hover:text-[#29362f] transition-colors"
//                       >
//                         {showLoginPassword ? (
//                           <EyeOff className="w-3.5 h-3.5" />
//                         ) : (
//                           <Eye className="w-3.5 h-3.5" />
//                         )}
//                       </button>
//                     </div>
//                   </div>

               

//                   {/* Submit */}
//                   <motion.button
//                     whileHover={{ scale: 1.01 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="submit"
//                     disabled={isLoginSubmitting}
//                     className="w-full py-2.5 px-4 text-white font-semibold rounded-lg transition-all duration-300 shadow-md shadow-[#CC1D34]/25 hover:shadow-lg hover:shadow-[#CC1D34]/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-[13px]"
//                     style={{
//                       background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                       fontFamily: FONT_BODY,
//                       letterSpacing: '0.05em',
//                     }}
//                   >
//                     {isLoginSubmitting ? (
//                       <>
//                         <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         Signing in...
//                       </>
//                     ) : (
//                       <>
//                         Sign In
//                         <ArrowRight className="w-3.5 h-3.5" />
//                       </>
//                     )}
//                   </motion.button>

//                   {/* Divider */}
//                   <div className="relative my-2">
//                     <div className="absolute inset-0 flex items-center">
//                       <div className="w-full border-t border-[#e8e2d6]" />
//                     </div>
//                     <div className="relative flex justify-center">
//                       <span
//                         className="px-2 bg-white text-[#687169]/60 text-[9px] font-medium uppercase tracking-wider"
//                         style={{ fontFamily: FONT_BODY }}
//                       >
//                         OR
//                       </span>
//                     </div>
//                   </div>

//                   {/* Google */}
//                   <GoogleLoginButton
//                     mode="login"
//                     onSuccess={handleGoogleSuccess}
//                     onError={handleGoogleError}
//                   />

//                   {/* Switch to register */}
//                   <div className="text-center pt-1">
//                     <p
//                       className="text-[11px] text-[#687169]"
//                       style={{ fontFamily: FONT_BODY }}
//                     >
//                       Don't have an account?{' '}
//                       <button
//                         type="button"
//                         onClick={() => setActiveTab('register')}
//                         className="text-[#CC1D34] hover:text-[#8A2530] transition-colors font-semibold inline-flex items-center gap-1"
//                       >
//                         Sign Up
//                         <ArrowRight className="w-2.5 h-2.5" />
//                       </button>
//                     </p>
//                   </div>
//                 </motion.form>
//               )}

//               {/* ==================================================
//                   REGISTER FORM (COMPACT)
//               ================================================== */}
//               {activeTab === 'register' && (
//                 <motion.form
//                   key="register-form"
//                   initial={{ opacity: 0, x: 10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: 10 }}
//                   transition={{ duration: 0.2 }}
//                   onSubmit={handleRegisterSubmit}
//                   className="space-y-2.5 mt-1"
//                 >
//                   {/* Two-column grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2.5 gap-y-2.5">
//                     {/* Full Name */}
//                     <FormField label="Full Name" icon={User} required>
//                       <input
//                         type="text"
//                         name="contactPerson"
//                         value={registerData.contactPerson}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="Your name"
//                       />
//                     </FormField>

//                     {/* Email */}
//                     <FormField label="Email Address" icon={Mail} required>
//                       <input
//                         type="email"
//                         name="email"
//                         value={registerData.email}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="your@email.com"
//                       />
//                     </FormField>

//                     {/* Phone */}
//                     <FormField label="Phone Number" icon={Phone} required>
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={registerData.phone}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="01XXXXXXXXX"
//                       />
//                     </FormField>

//                     {/* WhatsApp */}
//                     <FormField label="WhatsApp" icon={Smartphone} optional>
//                       <input
//                         type="tel"
//                         name="whatsapp"
//                         value={registerData.whatsapp}
//                         onChange={handleRegisterChange}
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="+880-1XXXXXXXXX"
//                       />
//                     </FormField>

//                     {/* Country */}
//                     <FormField label="Country" icon={Globe} required>
//                       <input
//                         type="text"
//                         name="country"
//                         value={registerData.country}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="Bangladesh"
//                       />
//                     </FormField>

//                     {/* City */}
//                     <FormField label="City" icon={Building2} required>
//                       <input
//                         type="text"
//                         name="city"
//                         value={registerData.city}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="Dhaka"
//                       />
//                     </FormField>

//                     {/* Address */}
//                     <FormField label="Street Address" icon={Home} required>
//                       <input
//                         type="text"
//                         name="address"
//                         value={registerData.address}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="Address"
//                       />
//                     </FormField>

//                     {/* Zip Code */}
//                     <FormField label="Zip Code" icon={MapPinned} required>
//                       <input
//                         type="text"
//                         name="zipCode"
//                         value={registerData.zipCode}
//                         onChange={handleRegisterChange}
//                         required
//                         className="w-full px-3 py-2 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                         style={{ fontFamily: FONT_BODY }}
//                         placeholder="10001"
//                       />
//                     </FormField>

//                     {/* Password */}
//                     <FormField label="Password" icon={Lock} required>
//                       <div className="relative">
//                         <input
//                           type={showRegisterPassword ? 'text' : 'password'}
//                           name="password"
//                           value={registerData.password}
//                           onChange={handleRegisterChange}
//                           required
//                           minLength="8"
//                           className="w-full px-3 py-2 pr-8 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                           style={{ fontFamily: FONT_BODY }}
//                           placeholder="Min. 8 chars"
//                         />
//                         <button
//                           type="button"
//                           onClick={() =>
//                             setShowRegisterPassword(!showRegisterPassword)
//                           }
//                           className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-[#687169]/60 hover:text-[#29362f] transition-colors"
//                         >
//                           {showRegisterPassword ? (
//                             <EyeOff className="w-3 h-3" />
//                           ) : (
//                             <Eye className="w-3 h-3" />
//                           )}
//                         </button>
//                       </div>
//                     </FormField>

//                     {/* Confirm Password */}
//                     <FormField label="Confirm Password" icon={Lock} required>
//                       <div className="relative">
//                         <input
//                           type={showConfirmPassword ? 'text' : 'password'}
//                           name="confirmPassword"
//                           value={registerData.confirmPassword}
//                           onChange={handleRegisterChange}
//                           required
//                           minLength="8"
//                           className="w-full px-3 py-2 pr-8 text-[13px] bg-[#f7f4ef] border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/50 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 focus:bg-white transition-all"
//                           style={{ fontFamily: FONT_BODY }}
//                           placeholder="Re-enter"
//                         />
//                         <button
//                           type="button"
//                           onClick={() =>
//                             setShowConfirmPassword(!showConfirmPassword)
//                           }
//                           className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-[#687169]/60 hover:text-[#29362f] transition-colors"
//                         >
//                           {showConfirmPassword ? (
//                             <EyeOff className="w-3 h-3" />
//                           ) : (
//                             <Eye className="w-3 h-3" />
//                           )}
//                         </button>
//                       </div>
//                     </FormField>
//                   </div>

//                   {/* Terms */}
//                   <div className="pt-0.5">
//                     <label className="flex items-start gap-1.5 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         name="agreeToTerms"
//                         checked={registerData.agreeToTerms}
//                         onChange={handleRegisterChange}
//                         className="mt-0.5 rounded border-[#e8e2d6] text-[#CC1D34] focus:ring-2 focus:ring-[#CC1D34]/40 w-3.5 h-3.5 cursor-pointer"
//                       />
//                       <span
//                         className="text-[10px] text-[#687169] leading-snug"
//                         style={{ fontFamily: FONT_BODY }}
//                       >
//                         I agree to the{' '}
//                         <Link
//                           href="/terms"
//                           className="text-[#CC1D34] hover:text-[#8A2530] transition-colors font-semibold"
//                         >
//                           Terms
//                         </Link>{' '}
//                         and{' '}
//                         <Link
//                           href="/privacy"
//                           className="text-[#CC1D34] hover:text-[#8A2530] transition-colors font-semibold"
//                         >
//                           Privacy Policy
//                         </Link>
//                       </span>
//                     </label>
//                   </div>

//                   {/* Submit */}
//                   <motion.button
//                     whileHover={{ scale: 1.01 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="submit"
//                     disabled={
//                       isRegisterSubmitting || !registerData.agreeToTerms
//                     }
//                     className="w-full py-2.5 px-4 text-white font-semibold rounded-lg transition-all duration-300 shadow-md shadow-[#CC1D34]/25 hover:shadow-lg hover:shadow-[#CC1D34]/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-[13px]"
//                     style={{
//                       background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                       fontFamily: FONT_BODY,
//                       letterSpacing: '0.05em',
//                     }}
//                   >
//                     {isRegisterSubmitting ? (
//                       <>
//                         <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         Creating...
//                       </>
//                     ) : (
//                       <>
//                         Create Account
//                         <ArrowRight className="w-3.5 h-3.5" />
//                       </>
//                     )}
//                   </motion.button>

//                   {/* Divider */}
//                   <div className="relative my-2">
//                     <div className="absolute inset-0 flex items-center">
//                       <div className="w-full border-t border-[#e8e2d6]" />
//                     </div>
//                     <div className="relative flex justify-center">
//                       <span
//                         className="px-2 bg-white text-[#687169]/60 text-[9px] font-medium uppercase tracking-wider"
//                         style={{ fontFamily: FONT_BODY }}
//                       >
//                         OR
//                       </span>
//                     </div>
//                   </div>

//                   {/* Google */}
//                   <GoogleLoginButton
//                     mode="signup"
//                     onSuccess={handleGoogleSuccess}
//                     onError={handleGoogleError}
//                   />

//                   {/* Switch to login */}
//                   <div className="text-center pt-1">
//                     <p
//                       className="text-[11px] text-[#687169]"
//                       style={{ fontFamily: FONT_BODY }}
//                     >
//                       Already have an account?{' '}
//                       <button
//                         type="button"
//                         onClick={() => setActiveTab('login')}
//                         className="text-[#CC1D34] hover:text-[#8A2530] transition-colors font-semibold inline-flex items-center gap-1"
//                       >
//                         Sign In
//                         <ArrowRight className="w-2.5 h-2.5" />
//                       </button>
//                     </p>
//                   </div>
//                 </motion.form>
//               )}
//             </AnimatePresence>
//           </motion.div>

//         {/* ==================================================
//     TRUST BADGES (COMPACT) — Dark text, minimal
// ================================================== */}
// <motion.div
//   initial={{ opacity: 0 }}
//   animate={{ opacity: 1 }}
//   transition={{ duration: 0.4, delay: 0.3 }}
//   className="flex items-center justify-center gap-3 mt-4"
// >
//   <div className="flex items-center gap-1">
//     <Shield className="w-2.5 h-2.5" style={{ color: BRAND }} />
//     <span
//       className="text-[8px] tracking-[0.15em] uppercase font-semibold drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
//       style={{ fontFamily: FONT_BODY, color: '#29362f' }}
//     >
//       Secure
//     </span>
//   </div>
//   <div className="w-px h-2.5" style={{ backgroundColor: '#e8e2d6' }} />
//   <div className="flex items-center gap-1">
//     <Lock className="w-2.5 h-2.5" style={{ color: BRAND }} />
//     <span
//       className="text-[8px] tracking-[0.15em] uppercase font-semibold drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
//       style={{ fontFamily: FONT_BODY, color: '#29362f' }}
//     >
//       Encrypted
//     </span>
//   </div>
//   <div className="w-px h-2.5" style={{ backgroundColor: '#e8e2d6' }} />
//   <div className="flex items-center gap-1">
//     <Shield className="w-2.5 h-2.5" style={{ color: BRAND }} />
//     <span
//       className="text-[8px] tracking-[0.15em] uppercase font-semibold drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
//       style={{ fontFamily: FONT_BODY, color: '#29362f' }}
//     >
//       Protected
//     </span>
//   </div>
// </motion.div>

//           {/* ==================================================
//               ROTATING PRODUCT MESSAGES (COMPACT)
//           ================================================== */}
//           <motion.div
//             initial={{ opacity: 0, y: 6 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.35 }}
//             className="text-center mt-4"
//           >
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={messageIndex}
//                 initial={{ opacity: 0, y: 6 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -6 }}
//                 transition={{ duration: 0.4 }}
//               >
//                 <div className="flex items-center justify-center gap-2 px-4">
//                   <Sparkles className="w-3 h-3 text-[#C01E33] flex-shrink-0" />
//                   <p
//                     className="text-[10px] text-[#972330] font-light max-w-md drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     {productMessages[messageIndex].text}
//                   </p>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             <div className="flex justify-center gap-1.5 mt-2">
//               {productMessages.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setMessageIndex(i)}
//                   className={`transition-all duration-300 rounded-full ${
//                     i === messageIndex
//                       ? 'w-4 h-0.5 bg-[#FFD9DE]'
//                       : 'w-0.5 h-0.5 bg-white/40 hover:bg-white/70'
//                   }`}
//                   aria-label={`Message ${i + 1}`}
//                 />
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         {/* ==================================================
//             OTP VERIFICATION MODAL
//         ================================================== */}
//         <AnimatePresence>
//           {showOtpModal && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 flex items-center justify-center p-4"
//               style={{
//                 background: 'rgba(24,34,29,0.85)',
//                 backdropFilter: 'blur(12px)',
//               }}
//               onClick={() => !isVerifying && setShowOtpModal(false)}
//             >
//               <motion.div
//                 initial={{ scale: 0.9, opacity: 0, y: 20 }}
//                 animate={{ scale: 1, opacity: 1, y: 0 }}
//                 exit={{ scale: 0.9, opacity: 0, y: 20 }}
//                 transition={{ type: 'spring', damping: 25, stiffness: 300 }}
//                 className="relative bg-[#f7f4ef] rounded-2xl border border-[#e8e2d6] p-5 sm:p-6 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.6)] max-w-sm w-full"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {/* Top accent stripe */}
//                 <div
//                   className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
//                   style={{
//                     background: `linear-gradient(90deg, ${BRAND} 0%, ${BRAND_DARK} 50%, ${ACCENT_SAGE} 100%)`,
//                   }}
//                 />

//                 <div className="text-center mb-4 mt-1">
//                   <div
//                     className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2.5 shadow-inner"
//                     style={{ backgroundColor: 'rgba(204,29,52,0.10)' }}
//                   >
//                     <Mail className="w-5 h-5" style={{ color: BRAND }} />
//                   </div>
//                   <h3
//                     className="text-[18px] font-light text-[#29362f] mb-0.5"
//                     style={{ fontFamily: FONT_HEADING }}
//                   >
//                     Verify Your Email
//                   </h3>
//                   <p
//                     className="text-[11px] text-[#687169]"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     Code sent to
//                     <br />
//                     <span className="font-semibold" style={{ color: BRAND }}>
//                       {otpEmail}
//                     </span>
//                   </p>
//                 </div>

//                 <div className="mb-3">
//                   <label
//                     className="block text-[9px] font-semibold tracking-wider uppercase text-[#687169] mb-1.5 text-center"
//                     style={{ fontFamily: FONT_BODY, letterSpacing: '0.12em' }}
//                   >
//                     Enter 6-Digit Code
//                   </label>
//                   <input
//                     type="text"
//                     maxLength="6"
//                     value={otp}
//                     onChange={(e) =>
//                       setOtp(e.target.value.replace(/\D/g, ''))
//                     }
//                     placeholder="000000"
//                     className="w-full px-4 py-2.5 text-center text-xl tracking-[0.4em] bg-white border border-[#e8e2d6] rounded-lg text-[#29362f] placeholder-[#687169]/30 focus:outline-none focus:ring-2 focus:ring-[#CC1D34]/40 focus:border-[#CC1D34]/50 transition-all font-mono"
//                     style={{ fontFamily: FONT_BODY }}
//                     autoFocus
//                     disabled={isVerifying}
//                   />
//                 </div>

//                 <button
//                   onClick={handleVerifyOTP}
//                   disabled={isVerifying || otp.length !== 6}
//                   className="w-full py-2.5 px-4 text-white font-semibold rounded-lg transition-all duration-300 shadow-md shadow-[#CC1D34]/25 hover:shadow-lg hover:shadow-[#CC1D34]/40 disabled:opacity-50 text-[13px] flex items-center justify-center gap-2"
//                   style={{
//                     background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
//                     fontFamily: FONT_BODY,
//                     letterSpacing: '0.05em',
//                   }}
//                 >
//                   {isVerifying ? (
//                     <>
//                       <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                       Verifying...
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle className="w-3.5 h-3.5" />
//                       Verify & Continue
//                     </>
//                   )}
//                 </button>

//                 <div className="mt-3 text-center">
//                   <button
//                     onClick={handleResendOTP}
//                     disabled={resendDisabled}
//                     className="text-[10px] font-medium transition-colors disabled:opacity-50"
//                     style={{
//                       fontFamily: FONT_BODY,
//                       color: resendDisabled ? '#8a938a' : BRAND,
//                     }}
//                   >
//                     {resendDisabled
//                       ? `Resend in ${formatTime(countdown)}`
//                       : 'Resend OTP'}
//                   </button>
//                 </div>

//                 <div className="mt-3 pt-3 border-t border-[#e8e2d6]">
//                   <button
//                     onClick={() => {
//                       if (timerRef.current) {
//                         clearInterval(timerRef.current);
//                         timerRef.current = null;
//                       }
//                       setShowOtpModal(false);
//                     }}
//                     disabled={isVerifying}
//                     className="w-full text-[10px] text-[#8a938a] hover:text-[#687169] transition-colors"
//                     style={{ fontFamily: FONT_BODY }}
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* ==================================================
//             FORGOT PASSWORD MODAL
//         ================================================== */}
//         <ForgotPasswordModal
//           isOpen={showForgotPassword}
//           onClose={() => setShowForgotPassword(false)}
//         />
//       </div>

//       <Footer />

//       {/* Floating animations */}
//       <style jsx>{`
//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0px) rotate(0deg);
//           }
//           50% {
//             transform: translateY(-10px) rotate(3deg);
//           }
//         }
//         @keyframes float-delayed {
//           0%,
//           100% {
//             transform: translateY(0px) rotate(0deg);
//           }
//           50% {
//             transform: translateY(-8px) rotate(-2deg);
//           }
//         }
//         @keyframes float-slow {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-12px);
//           }
//         }
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//         .animate-float-delayed {
//           animation: float-delayed 7s ease-in-out infinite;
//         }
//         .animate-float-slow {
//           animation: float-slow 8s ease-in-out infinite;
//         }
//       `}</style>
//     </>
//   );
// }




'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ArrowRight,
  Shield,
  Sparkles,
  Smartphone,
  Home,
  Building2,
  MapPinned,
  Globe,
  CheckCircle,
  Gift,
  Star,
  Rocket,
  Heart,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import GoogleLoginButton from '../components/GoogleLoginButton';
import ForgotPasswordModal from '../components/auth/ForgotPasswordModal';
import Footer from '../components/layout/Footer';
import { useNavbar } from '@/app/hooks/useNavbar';

// ============================================================
// 🎨 NISHAT'S COLOR PALETTE
// ============================================================
const BRAND = '#CC1D34';
const BRAND_DARK = '#8A2530';
const ACCENT_SAGE = '#8B9D83';
const DARK_TEXT = '#29362f';
const MUTED_TEXT = '#687169';
const CREAM_BG = '#f7f4ef';
const CREAM_BORDER = '#e8e2d6';

// ============================================================
// 🎈 TOYMART-STYLE FUN PALETTE
// ============================================================
const BLUE = '#4F9DFF';
const ORANGE = '#FF7B54';
const YELLOW = '#FFD93D';
const PINK = '#FFB6C1';
const TEAL = '#4A8A90';

const FONT_HEADING = "'Fraunces', serif";
const FONT_BODY = "'Plus Jakarta Sans', 'Inter', sans-serif";
const FONT_FUN = "'Comic Neue', 'Comic Sans MS', cursive";
const FONT_DISPLAY = "'Fredoka One', 'Comic Neue', cursive";

// ============================================================
// LOGO HELPER
// ============================================================
const getLogoUrl = (url) => {
  if (!url) return '/logo.png';
  if (url.includes('cloudinary.com')) {
    const parts = url.split('/upload/');
    if (parts.length === 2) {
      return `${parts[0]}/upload/f_auto,q_auto:good,fl_preserve_transparency/${parts[1]}`;
    }
  }
  return url;
};

// Product-related texts for rotation
const productMessages = [
  { text: 'Exclusive saree collection — handloom, batik & block print elegance.' },
  { text: 'Timeless 3-piece sets crafted with traditional block print artistry.' },
  { text: 'Handpicked sarees for weddings, festivals, and everyday elegance.' },
  { text: 'Discover our batik collection — where heritage meets modern grace.' },
  { text: 'Authentic Bangladeshi handloom sarees, woven with love and tradition.' },
  { text: 'Complete ethnic wear — sarees, 3-piece sets, and unstitched kameez.' },
  { text: 'Premium block print sarees that celebrate your timeless beauty.' },
  { text: 'Celebrate every occasion with our exclusive batik & block print range.' },
];

// Required field label
const RequiredLabel = ({ children }) => (
  <span>
    {children}
    <span className="text-[#CC1D34] ml-0.5">*</span>
  </span>
);

// Compact form field wrapper
const FormField = ({ label, icon: Icon, required, optional, children }) => (
  <div>
    <label
      className="flex items-center gap-1 mb-0.5 text-[10px] font-bold tracking-wider uppercase text-gray-700"
      style={{ fontFamily: FONT_FUN }}
    >
      {Icon && <Icon className="w-2.5 h-2.5 text-[#CC1D34]" />}
      {required ? <RequiredLabel>{label}</RequiredLabel> : label}
      {optional && (
        <span className="text-gray-400 normal-case tracking-normal font-normal text-[8px] ml-0.5">
          (optional)
        </span>
      )}
    </label>
    {children}
  </div>
);

// Reusable input style (ToyMart playful rounded)
const INPUT_CLASS =
  'w-full px-3 py-2.5 text-[13px] text-gray-700 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4F9DFF] focus:ring-2 focus:ring-[#4F9DFF]/20 focus:bg-white transition-all';

export default function AuthClient() {
  const router = useRouter();
  const { navbarData } = useNavbar();
  const [activeTab, setActiveTab] = useState('login');
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('tab') === 'register') {
      setActiveTab('register');
    }
  }, []);

  // ============ LOGIN STATE ============
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [isLoginSubmitting, setIsLoginSubmitting] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // ============ REGISTER STATE ============
  const [registerData, setRegisterData] = useState({
    contactPerson: '',
    email: '',
    phone: '',
    whatsapp: '',
    country: '',
    address: '',
    city: '',
    zipCode: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [isRegisterSubmitting, setIsRegisterSubmitting] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ============ OTP MODAL STATE ============
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpEmail, setOtpEmail] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const timerRef = useRef(null);

  // Rotate messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % productMessages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Load remembered email
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const rememberedEmail = localStorage.getItem('rememberedEmail');
      if (rememberedEmail) {
        setLoginData((prev) => ({
          ...prev,
          email: rememberedEmail,
          rememberMe: true,
        }));
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // ============================================================
  // HELPERS
  // ============================================================
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const mergeGuestCart = async (token) => {
    try {
      const guestCartSessionId = localStorage.getItem('cartSessionId');
      if (!guestCartSessionId) return null;

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/cart/merge`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-session-id': guestCartSessionId,
        },
        body: JSON.stringify({ sessionId: guestCartSessionId }),
      });

      const data = await response.json();
      if (data.success) {
        localStorage.removeItem('cartSessionId');
        window.dispatchEvent(new Event('cart-update'));
        window.dispatchEvent(new Event('auth-change'));
        return data.data;
      }
      return null;
    } catch (error) {
      console.error('❌ Merge cart error:', error);
      return null;
    }
  };

  const mergeGuestWishlist = async (token) => {
    try {
      const guestWishlistSessionId = localStorage.getItem('wishlistSessionId');
      if (!guestWishlistSessionId) return null;

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/wishlist/merge`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-session-id': guestWishlistSessionId,
        },
        body: JSON.stringify({ sessionId: guestWishlistSessionId }),
      });

      const data = await response.json();
      if (data.success) {
        localStorage.removeItem('wishlistSessionId');
        window.dispatchEvent(new Event('wishlist-update'));
        return data.data;
      }
      return null;
    } catch (error) {
      console.error('❌ Merge wishlist error:', error);
      return null;
    }
  };

  const getDashboardPath = (role) => {
    switch (role) {
      case 'super_admin':
      case 'admin':
      case 'moderator':
        return '/authorize/dashboard';
      case 'call_center_agent':
        return '/agent/dashboard';
      default:
        return '/customer/dashboard';
    }
  };

  const storeAuthData = (token, user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      if (loginData.rememberMe) {
        localStorage.setItem('rememberedEmail', loginData.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      return true;
    }
    return false;
  };

  // ============================================================
  // LOGIN HANDLERS
  // ============================================================
  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoginSubmitting(true);

    const loadingToast = toast.loading('Logging in...');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password,
        }),
      });

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (!response.ok) {
        if (data.requiresVerification) {
          toast.info('Verify Your Email', {
            description: 'Please check your email for verification code.',
            duration: 5000,
          });
          setIsLoginSubmitting(false);
          return;
        }

        if (data.error && data.error.includes('google')) {
          toast.error('Google Account Detected', {
            description:
              'This account uses Google Sign-In. Please use the "Continue with Google" button.',
            duration: 6000,
          });
          setIsLoginSubmitting(false);
          return;
        }

        toast.error('Login failed', {
          description:
            data.error || 'Please check your credentials and try again.',
          duration: 5000,
        });
        setIsLoginSubmitting(false);
        return;
      }

      toast.success('Welcome back!', {
        description: `Logged in as ${
          data.user.contactPerson || data.user.email?.split('@')[0]
        }`,
        duration: 4000,
      });

      const storeSuccess = storeAuthData(data.token, data.user);
      if (!storeSuccess) {
        toast.error('Storage Error', {
          description: 'Failed to save login session. Please try again.',
        });
        setIsLoginSubmitting(false);
        return;
      }

      window.dispatchEvent(new Event('auth-change'));
      await new Promise((resolve) => setTimeout(resolve, 300));

      await mergeGuestCart(data.token);
      await mergeGuestWishlist(data.token);

      setTimeout(() => {
        const dashboardPath = getDashboardPath(data.user.role);
        window.location.href = dashboardPath;
      }, 1500);
    } catch (error) {
      console.error('Login error:', error);
      toast.dismiss(loadingToast);
      toast.error('Connection Error', {
        description: 'Unable to connect. Please try again!',
        duration: 5000,
      });
      setIsLoginSubmitting(false);
    }
  };

  // ============================================================
  // REGISTER HANDLERS
  // ============================================================
  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setIsRegisterSubmitting(true);

    if (registerData.password !== registerData.confirmPassword) {
      toast.error('Passwords do not match!');
      setIsRegisterSubmitting(false);
      return;
    }

    if (!registerData.agreeToTerms) {
      toast.error('Please agree to the terms and conditions');
      setIsRegisterSubmitting(false);
      return;
    }

    const loadingToast = toast.loading('Creating your account...');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactPerson: registerData.contactPerson,
          email: registerData.email,
          phone: registerData.phone,
          whatsapp: registerData.whatsapp,
          country: registerData.country,
          address: registerData.address,
          city: registerData.city,
          zipCode: registerData.zipCode,
          password: registerData.password,
          role: 'customer',
        }),
      });

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (!response.ok) {
        toast.error(data.error || 'Registration failed');
        setIsRegisterSubmitting(false);
        return;
      }

      toast.success('Account created!', {
        description: 'Please enter the OTP sent to your email.',
        duration: 4000,
      });

      setOtpEmail(registerData.email);
      setShowOtpModal(true);
      setOtp('');
      setIsRegisterSubmitting(false);
      startCountdown();
    } catch (error) {
      console.error('Registration error:', error);
      toast.dismiss(loadingToast);
      toast.error('Connection Error', {
        description: 'Unable to connect to server. Please try again!',
      });
      setIsRegisterSubmitting(false);
    }
  };

  // ============================================================
  // OTP HANDLERS
  // ============================================================
  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setIsVerifying(true);
    const verifyingToast = toast.loading('Verifying OTP...');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: otpEmail,
          otp: otp,
        }),
      });

      const data = await response.json();
      toast.dismiss(verifyingToast);

      if (!response.ok) {
        toast.error(data.error || 'Invalid OTP');
        setIsVerifying(false);
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      toast.success('Email verified successfully!', {
        description: "Welcome to Nishat's Collection!",
      });

      setShowOtpModal(false);

      setTimeout(() => {
        router.push('/customer/dashboard');
      }, 1500);
    } catch (error) {
      console.error('OTP verification error:', error);
      toast.dismiss(verifyingToast);
      toast.error('Verification failed', {
        description: 'Please try again',
      });
      setIsVerifying(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendDisabled) return;

    const resendToast = toast.loading('Resending OTP...');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpEmail }),
      });

      const data = await response.json();
      toast.dismiss(resendToast);

      if (!response.ok) {
        toast.error(data.error || 'Failed to resend OTP');
        return;
      }

      toast.success('OTP resent!', {
        description: 'Check your email for the new code.',
      });

      startCountdown();
    } catch (error) {
      console.error('Resend OTP error:', error);
      toast.dismiss(resendToast);
      toast.error('Failed to resend OTP');
    }
  };

  const startCountdown = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setResendDisabled(true);
    setCountdown(600);

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setResendDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // ============================================================
  // GOOGLE HANDLERS
  // ============================================================
  const handleGoogleSuccess = async (data) => {
    console.log('✅ Google sign in success:', data);

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('auth-change'));

      await new Promise((resolve) => setTimeout(resolve, 300));
      await mergeGuestCart(data.token);
      await mergeGuestWishlist(data.token);

      setTimeout(() => {
        const dashboardPath = getDashboardPath(data.user.role);
        window.location.href = dashboardPath;
      }, 1500);

      if (data.requiresAdditionalInfo) {
        toast.success('Google Sign In Successful!', {
          description: 'Please complete your profile to continue.',
          duration: 4000,
        });
      } else {
        toast.success('Welcome back!', {
          description: `Logged in as ${
            data.user.contactPerson || data.user.email?.split('@')[0]
          }`,
          duration: 4000,
        });
      }
    }
  };

  const handleGoogleError = (error) => {
    console.error('Google sign in error:', error);
    toast.error('Google Sign In Failed', {
      description: error || 'Unable to sign in with Google. Please try again.',
    });
  };

  // Floating emoji elements (ToyMart style)
  const floatingElements = [
    { icon: '🌸', x: '5%', y: '10%', delay: 0, duration: 8 },
    { icon: '🧵', x: '85%', y: '15%', delay: 1, duration: 10 },
    { icon: '🎨', x: '10%', y: '75%', delay: 2, duration: 9 },
    { icon: '✨', x: '90%', y: '70%', delay: 0.5, duration: 11 },
    { icon: '💐', x: '15%', y: '45%', delay: 1.5, duration: 7 },
    { icon: '🌺', x: '80%', y: '40%', delay: 2.5, duration: 12 },
    { icon: '🪡', x: '45%', y: '85%', delay: 3, duration: 6 },
    { icon: '⭐', x: '70%', y: '90%', delay: 0.8, duration: 9 },
    { icon: '🎁', x: '30%', y: '20%', delay: 1.8, duration: 8 },
    { icon: '🌟', x: '60%', y: '55%', delay: 2.2, duration: 10 },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-[#4F9DFF]/10 via-[#FF7B54]/5 to-[#FFD93D]/10 overflow-hidden relative flex items-center justify-center py-8">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="fabric" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="3" fill="#4F9DFF" opacity="0.5" />
                <circle cx="30" cy="30" r="2" fill="#FF7B54" opacity="0.5" />
                <circle cx="50" cy="15" r="2.5" fill="#FFD93D" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fabric)" />
          </svg>
        </div>

        {/* Floating Emojis Animation */}
        {floatingElements.map((item, idx) => (
          <motion.div
            key={idx}
            className="absolute hidden lg:block text-3xl pointer-events-none"
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -30, 0, 30, 0],
              x: [0, 10, -10, 5, 0],
              rotate: [0, 15, -15, 10, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {item.icon}
          </motion.div>
        ))}

        {/* Centered Card Container */}
        <div className="relative z-10 w-full max-w-md mx-auto px-4">
          {/* ==================================================
              LOGO + WELCOME HEADER
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="text-center mb-3"
          >
            <Link href="/" className="inline-flex items-center justify-center">
              {navbarData?.logo?.logoUrl ? (
                <img
                  src={getLogoUrl(navbarData.logo.logoUrl)}
                  alt={navbarData.logo.text || 'Logo'}
                  className="h-11 sm:h-12 w-auto max-w-[170px] object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <span
                    className="text-[22px] font-bold bg-gradient-to-r from-[#4F9DFF] via-[#FF7B54] to-[#FFD93D] bg-clip-text text-transparent"
                    style={{ fontFamily: FONT_DISPLAY }}
                  >
                    {navbarData?.logo?.text || "Nishat's Collection"}
                  </span>
                  {navbarData?.logo?.highlightText && (
                    <span
                      className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.3em]"
                      style={{ fontFamily: FONT_BODY, color: BRAND }}
                    >
                      {navbarData.logo.highlightText}
                    </span>
                  )}
                </div>
              )}
            </Link>
            <h1
              className="mt-1 text-2xl sm:text-3xl font-bold bg-[#3279B7] bg-clip-text text-transparent leading-tight"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <div className="flex items-center justify-center gap-2 mb-1 mt-1">
              <Sparkles className="w-3 h-3 text-[#FFD93D] animate-pulse" />
              <p
                className="text-gray-600 text-xs"
                style={{ fontFamily: FONT_FUN }}
              >
                {activeTab === 'login'
                  ? 'Sign in to continue your journey'
                  : 'Join our community in just a minute'}
              </p>
              <Sparkles className="w-3 h-3 text-[#FFD93D] animate-pulse" />
            </div>
          </motion.div>

          {/* ==================================================
              FUN TAB TOGGLE (ToyMart style)
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex justify-center mb-3"
          >
            <div
              className="inline-flex items-center gap-1 rounded-full p-1"
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid rgba(255, 217, 61, 0.6)',
                boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.25)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`relative px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  activeTab === 'login'
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
                style={{ fontFamily: FONT_FUN }}
              >
                {activeTab === 'login' && (
                  <motion.span
                    layoutId="authTabPill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, #3279B7 0%, #2F686E 100%)`,
                      boxShadow: '0 4px 12px -4px rgba(79, 157, 255, 0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">Sign In</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`relative px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  activeTab === 'register'
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
                style={{ fontFamily: FONT_FUN }}
              >
                {activeTab === 'register' && (
                  <motion.span
                    layoutId="authTabPill"
                    className="absolute inset-0 rounded-full"
                    style={{
                    background: `linear-gradient(135deg, #3279B7 0%, #2F686E 100%)`,
                      boxShadow: '0 4px 12px -4px rgba(79, 157, 255, 0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">Sign Up</span>
              </button>
            </div>
          </motion.div>

          {/* ==================================================
              AUTH CARD (ToyMart style)
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative bg-white rounded-3xl shadow-2xl p-4 sm:p-5 border-2 border-[#FFD93D]/40"
          >
            <AnimatePresence mode="wait">
              {/* ==================================================
                  LOGIN FORM
              ================================================== */}
              {activeTab === 'login' && (
                <motion.form
                  key="login-form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLoginSubmit}
                  className="space-y-3"
                >
                  {/* Email */}
                  <div className="space-y-1">
                    <label
                      htmlFor="login-email"
                      className="block text-[10px] font-bold uppercase tracking-wider text-gray-700"
                      style={{ fontFamily: FONT_FUN }}
                    >
                      📧 Your Email
                    </label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#4F9DFF] transition-colors" />
                      <input
                        id="login-email"
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required
                        className={`${INPUT_CLASS} pl-10`}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label
                        htmlFor="login-password"
                        className="block text-[10px] font-bold uppercase tracking-wider text-gray-700"
                        style={{ fontFamily: FONT_FUN }}
                      >
                        🔒 Secret Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className="text-[10px] font-semibold text-[#4A8A90] hover:text-[#276167] transition-colors"
                        style={{ fontFamily: FONT_FUN }}
                      >
                        Forgot? 🤔
                      </button>
                    </div>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#4F9DFF] transition-colors" />
                      <input
                        id="login-password"
                        type={showLoginPassword ? 'text' : 'password'}
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                        className={`${INPUT_CLASS} pl-10 pr-10`}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="Enter your secret password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#4F9DFF] transition-colors"
                      >
                        {showLoginPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoginSubmitting}
                    className="w-full py-2.5 px-4 text-white font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                    style={{
                      background: `linear-gradient(135deg, #3279B7 0%, #2F686E 100%)`,
                      fontFamily: FONT_DISPLAY,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {isLoginSubmitting ? (
                      <>
                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        🚀 Let's Go!
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>

                  {/* Divider */}
                  <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t-2 border-dashed border-gray-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span
                        className="px-3 bg-white text-gray-500 text-[10px]"
                        style={{ fontFamily: FONT_FUN }}
                      >
                        or continue with
                      </span>
                    </div>
                  </div>

                  {/* Google */}
                  <GoogleLoginButton
                    mode="login"
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                  />

                  {/* Switch to register */}
                  <div className="text-center pt-1">
                    <p
                      className="text-[11px] text-gray-600"
                      style={{ fontFamily: FONT_FUN }}
                    >
                      Don't have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('register')}
                        className="text-[#4A8A90] hover:text-[#276167] transition-colors font-bold inline-flex items-center gap-1"
                      >
                        Sign Up 🎁
                        <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    </p>
                  </div>
                </motion.form>
              )}

              {/* ==================================================
                  REGISTER FORM
              ================================================== */}
              {activeTab === 'register' && (
                <motion.form
                  key="register-form"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleRegisterSubmit}
                  className="space-y-2.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2.5 gap-y-2.5">
                    {/* Full Name */}
                    <FormField label="Full Name" icon={User} required>
                      <input
                        type="text"
                        name="contactPerson"
                        value={registerData.contactPerson}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="Your name"
                      />
                    </FormField>

                    {/* Email */}
                    <FormField label="Email Address" icon={Mail} required>
                      <input
                        type="email"
                        name="email"
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="your@email.com"
                      />
                    </FormField>

                    {/* Phone */}
                    <FormField label="Phone Number" icon={Phone} required>
                      <input
                        type="tel"
                        name="phone"
                        value={registerData.phone}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="01XXXXXXXXX"
                      />
                    </FormField>

                    {/* WhatsApp */}
                    <FormField label="WhatsApp" icon={Smartphone} optional>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={registerData.whatsapp}
                        onChange={handleRegisterChange}
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="+880-1XXXXXXXXX"
                      />
                    </FormField>

                    {/* Country */}
                    <FormField label="Country" icon={Globe} required>
                      <input
                        type="text"
                        name="country"
                        value={registerData.country}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="Bangladesh"
                      />
                    </FormField>

                    {/* City */}
                    <FormField label="City" icon={Building2} required>
                      <input
                        type="text"
                        name="city"
                        value={registerData.city}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="Dhaka"
                      />
                    </FormField>

                    {/* Address */}
                    <FormField label="Street Address" icon={Home} required>
                      <input
                        type="text"
                        name="address"
                        value={registerData.address}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="Address"
                      />
                    </FormField>

                    {/* Zip Code */}
                    <FormField label="Zip Code" icon={MapPinned} required>
                      <input
                        type="text"
                        name="zipCode"
                        value={registerData.zipCode}
                        onChange={handleRegisterChange}
                        required
                        className={INPUT_CLASS}
                        style={{ fontFamily: FONT_FUN }}
                        placeholder="10001"
                      />
                    </FormField>

                    {/* Password */}
                    <FormField label="Password" icon={Lock} required>
                      <div className="relative">
                        <input
                          type={showRegisterPassword ? 'text' : 'password'}
                          name="password"
                          value={registerData.password}
                          onChange={handleRegisterChange}
                          required
                          minLength="8"
                          className={`${INPUT_CLASS} pr-9`}
                          style={{ fontFamily: FONT_FUN }}
                          placeholder="Min. 8 chars"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowRegisterPassword(!showRegisterPassword)
                          }
                          className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#4F9DFF] transition-colors"
                        >
                          {showRegisterPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </FormField>

                    {/* Confirm Password */}
                    <FormField label="Confirm Password" icon={Lock} required>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={registerData.confirmPassword}
                          onChange={handleRegisterChange}
                          required
                          minLength="8"
                          className={`${INPUT_CLASS} pr-9`}
                          style={{ fontFamily: FONT_FUN }}
                          placeholder="Re-enter"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#4F9DFF] transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </FormField>
                  </div>

                  {/* Terms */}
                  <div className="pt-0.5">
                    <label className="flex items-start gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={registerData.agreeToTerms}
                        onChange={handleRegisterChange}
                        className="mt-0.5 rounded border-gray-300 text-[#4F9DFF] focus:ring-2 focus:ring-[#4F9DFF]/40 w-3.5 h-3.5 cursor-pointer"
                      />
                      <span
                        className="text-[10px] text-gray-600 leading-snug"
                        style={{ fontFamily: FONT_FUN }}
                      >
                        I agree to the{' '}
                        <Link
                          href="/terms"
                          className="text-[#4A8A90] hover:text-[#276167] transition-colors font-bold"
                        >
                          Terms
                        </Link>{' '}
                        and{' '}
                        <Link
                          href="/privacy"
                          className="text-[#4A8A90] hover:text-[#276167] transition-colors font-bold"
                        >
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={
                      isRegisterSubmitting || !registerData.agreeToTerms
                    }
                    className="w-full py-2.5 px-4 text-white font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                    style={{
                      background: `linear-gradient(135deg, #3279B7 0%, #2F686E 100%)`,
                      fontFamily: FONT_DISPLAY,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {isRegisterSubmitting ? (
                      <>
                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        Create Account 🎁
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>

                  {/* Divider */}
                  <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t-2 border-dashed border-gray-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span
                        className="px-3 bg-white text-gray-500 text-[10px]"
                        style={{ fontFamily: FONT_FUN }}
                      >
                        or continue with
                      </span>
                    </div>
                  </div>

                  {/* Google */}
                  <GoogleLoginButton
                    mode="signup"
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                  />

                  {/* Switch to login */}
                  <div className="text-center pt-1">
                    <p
                      className="text-[11px] text-gray-600"
                      style={{ fontFamily: FONT_FUN }}
                    >
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('login')}
                        className="text-[#4A8A90] hover:text-[#276167] transition-colors font-bold inline-flex items-center gap-1"
                      >
                        Sign In
                        <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ==================================================
              TRUST BADGES
          ================================================== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mt-4"
          >
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3" style={{ color: TEAL }} />
              <span
                className="text-[9px] tracking-[0.15em] uppercase font-bold text-gray-700"
                style={{ fontFamily: FONT_FUN }}
              >
                Secure
              </span>
            </div>
            <div className="w-px h-3 bg-gray-300" />
            <div className="flex items-center gap-1">
              <Lock className="w-3 h-3" style={{ color: TEAL }} />
              <span
                className="text-[9px] tracking-[0.15em] uppercase font-bold text-gray-700"
                style={{ fontFamily: FONT_FUN }}
              >
                Encrypted
              </span>
            </div>
            <div className="w-px h-3 bg-gray-300" />
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3" style={{ color: TEAL }} />
              <span
                className="text-[9px] tracking-[0.15em] uppercase font-bold text-gray-700"
                style={{ fontFamily: FONT_FUN }}
              >
                Protected
              </span>
            </div>
          </motion.div>

          {/* ==================================================
              ROTATING PRODUCT MESSAGES
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-center mt-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={messageIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-center gap-2 px-4">
                  <Sparkles className="w-3 h-3 text-[#FFD93D] flex-shrink-0" />
                  <p
                    className="text-[10px] text-[#972330] font-medium max-w-md"
                    style={{ fontFamily: FONT_FUN }}
                  >
                    {productMessages[messageIndex].text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-1.5 mt-2">
              {productMessages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMessageIndex(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === messageIndex
                      ? 'w-4 h-1 bg-[#FF7B54]'
                      : 'w-1 h-1 bg-gray-400 hover:bg-gray-600'
                  }`}
                  aria-label={`Message ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* ==================================================
              FUN BANNER
          ================================================== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 bg-gradient-to-r from-[#FFD93D] to-[#FF7B54] rounded-2xl p-2 text-center shadow-lg"
          >
            <p
              className="text-white font-bold text-xs flex items-center justify-center gap-1"
              style={{ fontFamily: FONT_FUN }}
            >
              <Sparkles className="w-3 h-3" />
              🎉 New customers get 10% OFF on first purchase! 🎉
              <Sparkles className="w-3 h-3" />
            </p>
          </motion.div>
        </div>

        {/* ==================================================
            OTP VERIFICATION MODAL
        ================================================== */}
        <AnimatePresence>
          {showOtpModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{
                background: 'rgba(24,34,29,0.75)',
                backdropFilter: 'blur(12px)',
              }}
              onClick={() => !isVerifying && setShowOtpModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative bg-white rounded-3xl border-2 border-[#FFD93D]/50 p-5 sm:p-6 shadow-2xl max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[4px] rounded-t-3xl"
                  style={{
                    background: `linear-gradient(90deg, ${BLUE} 0%, ${ORANGE} 50%, ${YELLOW} 100%)`,
                  }}
                />

                <div className="text-center mb-4 mt-1">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2.5 shadow-inner"
                    style={{ backgroundColor: 'rgba(79,157,255,0.10)' }}
                  >
                    <Mail className="w-6 h-6" style={{ color: BLUE }} />
                  </div>
                  <h3
                    className="text-xl font-bold bg-gradient-to-r from-[#4F9DFF] to-[#FF7B54] bg-clip-text text-transparent mb-0.5"
                    style={{ fontFamily: FONT_DISPLAY }}
                  >
                    Verify Your Email
                  </h3>
                  <p
                    className="text-[11px] text-gray-600"
                    style={{ fontFamily: FONT_FUN }}
                  >
                    Code sent to
                    <br />
                    <span className="font-bold" style={{ color: BRAND }}>
                      {otpEmail}
                    </span>
                  </p>
                </div>

                <div className="mb-3">
                  <label
                    className="block text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1.5 text-center"
                    style={{ fontFamily: FONT_FUN }}
                  >
                    Enter 6-Digit Code
                  </label>
                  <input
                    type="text"
                    maxLength="6"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, ''))
                    }
                    placeholder="000000"
                    className="w-full px-4 py-2.5 text-center text-xl tracking-[0.4em] bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#4F9DFF] focus:ring-2 focus:ring-[#4F9DFF]/20 focus:bg-white transition-all font-mono"
                    autoFocus
                    disabled={isVerifying}
                  />
                </div>

                <button
                  onClick={handleVerifyOTP}
                  disabled={isVerifying || otp.length !== 6}
                  className="w-full py-2.5 px-4 text-white font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50 text-sm flex items-center justify-center gap-2"
                  style={{
                    background: `linear-gradient(135deg, ${TEAL} 0%, ${PINK} 100%)`,
                    fontFamily: FONT_DISPLAY,
                    letterSpacing: '0.05em',
                  }}
                >
                  {isVerifying ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Verify & Continue
                    </>
                  )}
                </button>

                <div className="mt-3 text-center">
                  <button
                    onClick={handleResendOTP}
                    disabled={resendDisabled}
                    className="text-[10px] font-semibold transition-colors disabled:opacity-50"
                    style={{
                      fontFamily: FONT_FUN,
                      color: resendDisabled ? '#9ca3af' : BRAND,
                    }}
                  >
                    {resendDisabled
                      ? `Resend in ${formatTime(countdown)}`
                      : 'Resend OTP'}
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => {
                      if (timerRef.current) {
                        clearInterval(timerRef.current);
                        timerRef.current = null;
                      }
                      setShowOtpModal(false);
                    }}
                    disabled={isVerifying}
                    className="w-full text-[10px] text-gray-500 hover:text-gray-700 transition-colors"
                    style={{ fontFamily: FONT_FUN }}
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* ==================================================
            FORGOT PASSWORD MODAL
        ================================================== */}
        <ForgotPasswordModal
          isOpen={showForgotPassword}
          onClose={() => setShowForgotPassword(false)}
        />
      </div>

      <Footer />

      {/* Google Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&family=Fredoka+One&display=swap');
      `}</style>
    </>
  );
}
