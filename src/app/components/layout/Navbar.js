
// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import {
//   Search,
//   MapPin,
//   Phone,
//   Truck,
//   Menu,
//   Heart,
//   ShoppingBag,
//   User,
//   ChevronDown,
//   X,
//   Package,
//   LayoutDashboard,
//   Settings,
//   LogOut,
//   UserCircle,
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { toast } from 'sonner';

// import CartSidebar from '../CartSidebar';
// import OutletModal from '../OutletModal';
// import CategorySidebar from '../CategorySidebar';
// import { useNavbar } from '@/app/hooks/useNavbar';

// // ============================================================
// // API URL
// // ============================================================
// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// // ============================================================
// // THEME COLOR
// // ============================================================
// const ACCENT_COLOR = '#A7232E';

// export default function Navbar() {
//   // ============================================================
//   // HOOKS
//   // ============================================================
//   const { navbarData, loading: navbarLoading } = useNavbar();
//   const pathname = usePathname();
//   const router = useRouter();

//   // ============================================================
//   // STATES
//   // ============================================================
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [categorySidebarOpen, setCategorySidebarOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [outletModalOpen, setOutletModalOpen] = useState(false);

//   // Search states
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchResults, setSearchResults] = useState([]);
//   const [searchLoading, setSearchLoading] = useState(false);
//   const [showResults, setShowResults] = useState(false);

//   // User states
//   const [user, setUser] = useState(null);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const [authLoading, setAuthLoading] = useState(true);
//   const [profileImageError, setProfileImageError] = useState(false);

//   // ✅ Counts
//   const [cartCount, setCartCount] = useState(0);
//   const [wishlistCount, setWishlistCount] = useState(0);

//   // Mobile expansion state
//   const [expandedMobileCategory, setExpandedMobileCategory] = useState(null);

//   // Refs
//   const searchRef = useRef(null);
//   const mobileSearchRef = useRef(null);

//   // ============================================================
//   // STYLING - from backend
//   // ============================================================
//   const styles = navbarData?.styling || {
//     primaryColor: ACCENT_COLOR,
//     primaryLight: '#A8B8A0',
//     primaryDark: '#6B7D63',
//     backgroundColor: '#F1EFE3',
//     textColor: '#292725',
//     accentColor: '#d83a38',
//   };

//   // ============================================================
//   // SCROLL DETECTION
//   // ============================================================
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     handleScroll();

//     window.addEventListener('scroll', handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   // Close mobile menu on scroll (desktop only behavior — mobile menu is independent)
//   useEffect(() => {
//     if (
//       isScrolled &&
//       typeof window !== 'undefined' &&
//       window.innerWidth >= 1024
//     ) {
//       setMobileMenuOpen(false);
//     }
//   }, [isScrolled]);

//   // ============================================================
//   // CHECK USER STATE
//   // ============================================================
//   const checkUserState = () => {
//     if (typeof window !== 'undefined') {
//       const userData = localStorage.getItem('user');
//       if (userData) {
//         try {
//           const parsedUser = JSON.parse(userData);
//           setUser(parsedUser);
//           setProfileImageError(false);
//         } catch (error) {
//           console.error('Error parsing user data:', error);
//           setUser(null);
//         }
//       } else {
//         setUser(null);
//       }
//       setAuthLoading(false);
//     }
//   };

//   // ============================================================
//   // FETCH CART COUNT
//   // ============================================================
//   const fetchCartCount = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const headers = {};

//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//       } else {
//         const sessionId = localStorage.getItem('cartSessionId');
//         if (sessionId) {
//           headers['x-session-id'] = sessionId;
//         }
//       }

//       const response = await fetch(`${API_URL}/api/cart`, { headers });

//       if (response.ok) {
//         const data = await response.json();
//         setCartCount(data.data?.totalItems || 0);
//       } else {
//         setCartCount(0);
//       }
//     } catch (error) {
//       console.error('Fetch cart count error:', error);
//       setCartCount(0);
//     }
//   };

//   // ============================================================
//   // ✅ FETCH WISHLIST COUNT
//   // ============================================================
//   const fetchWishlistCount = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const headers = {};

//       if (token) {
//         headers['Authorization'] = `Bearer ${token}`;
//       } else {
//         const sessionId = localStorage.getItem('wishlistSessionId');
//         if (sessionId) {
//           headers['x-session-id'] = sessionId;
//         } else {
//           // No session — nothing to fetch yet
//           setWishlistCount(0);
//           return;
//         }
//       }

//       const response = await fetch(`${API_URL}/api/wishlist`, { headers });

//       if (response.ok) {
//         const data = await response.json();
//         setWishlistCount(data.data?.totalItems || 0);
//       } else {
//         setWishlistCount(0);
//       }
//     } catch (error) {
//       console.error('Fetch wishlist count error:', error);
//       setWishlistCount(0);
//     }
//   };

//   // ============================================================
//   // AUTH + CART + WISHLIST EVENTS
//   // ============================================================
//   useEffect(() => {
//     checkUserState();
//     fetchCartCount();
//     fetchWishlistCount();

//     const handleAuthChange = () => {
//       checkUserState();
//       fetchCartCount();
//       fetchWishlistCount();
//     };

//     const handleStorage = (e) => {
//       // Sync across tabs
//       if (
//         e.key === 'token' ||
//         e.key === 'cartSessionId' ||
//         e.key === 'wishlistSessionId'
//       ) {
//         fetchCartCount();
//         fetchWishlistCount();
//       }
//     };

//     window.addEventListener('auth-change', handleAuthChange);
//     window.addEventListener('focus', handleAuthChange);
//     window.addEventListener('cart-update', fetchCartCount);
//     window.addEventListener('wishlist-update', fetchWishlistCount);
//     window.addEventListener('storage', handleStorage);

//     return () => {
//       window.removeEventListener('auth-change', handleAuthChange);
//       window.removeEventListener('focus', handleAuthChange);
//       window.removeEventListener('cart-update', fetchCartCount);
//       window.removeEventListener('wishlist-update', fetchWishlistCount);
//       window.removeEventListener('storage', handleStorage);
//     };
//   }, []);

//   // Fetch cart + wishlist when pathname changes
//   useEffect(() => {
//     fetchCartCount();
//     fetchWishlistCount();
//   }, [pathname]);

//   // ============================================================
//   // CLOSE SEARCH ON OUTSIDE CLICK
//   // ============================================================
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (searchRef.current && !searchRef.current.contains(event.target)) {
//         setShowResults(false);
//         if (!event.target.closest('.search-trigger')) {
//           setSearchOpen(false);
//         }
//       }
//       if (
//         mobileSearchRef.current &&
//         !mobileSearchRef.current.contains(event.target)
//       ) {
//         // Keep mobile search query so user can continue typing
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // ============================================================
//   // PREVENT BODY SCROLL WHEN MOBILE MENU OPEN
//   // ============================================================
//   useEffect(() => {
//     if (mobileMenuOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [mobileMenuOpen]);

//   // ============================================================
//   // SEARCH
//   // ============================================================
//   const performSearch = async (query) => {
//     if (!query.trim()) {
//       setSearchResults([]);
//       setShowResults(false);
//       return;
//     }

//     setSearchLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/api/products?search=${encodeURIComponent(query)}&limit=5`
//       );
//       const data = await response.json();

//       if (data.success && data.data && data.data.length > 0) {
//         setSearchResults(data.data);
//         setShowResults(true);
//       } else {
//         setSearchResults([]);
//         setShowResults(false);
//       }
//     } catch (error) {
//       console.error('Search error:', error);
//       setSearchResults([]);
//       setShowResults(false);
//     } finally {
//       setSearchLoading(false);
//     }
//   };

//   // Search debounce
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery) {
//         performSearch(searchQuery);
//       } else {
//         setSearchResults([]);
//         setShowResults(false);
//       }
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [searchQuery]);

//   // Search submit
//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
//       setSearchOpen(false);
//       setSearchQuery('');
//       setShowResults(false);
//     }
//   };

//   // Search result click
//   const handleResultClick = (result) => {
//     const productId = result._id;
//     const productSlug = result.slug || productId;

//     if (productSlug) {
//       setSearchOpen(false);
//       setSearchQuery('');
//       setShowResults(false);
//       setTimeout(() => {
//         router.push(`/product/${productSlug}`);
//       }, 50);
//     } else {
//       router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
//     }
//   };

//   // ============================================================
//   // LOGOUT
//   // ============================================================
//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//     setCartCount(0);
//     setWishlistCount(0);
//     setUserMenuOpen(false);

//     window.dispatchEvent(new Event('cart-update'));
//     window.dispatchEvent(new Event('wishlist-update'));
//     window.dispatchEvent(new Event('auth-change'));

//     toast.success('Logged out successfully!');
//     router.push('/');
//   };

//   // ============================================================
//   // HELPER FUNCTIONS
//   // ============================================================
//   const getDashboardLink = () => {
//     if (!user) return '/';
//     if (['admin', 'super_admin', 'moderator'].includes(user.role)) {
//       return '/authorize/dashboard';
//     }
//     if (user.role === 'call_center_agent') {
//       return '/agent/dashboard';
//     }
//     return '/customer/dashboard';
//   };

//   const getSettingsLink = () => {
//     if (!user) return '/';
//     if (['admin', 'super_admin', 'moderator'].includes(user.role)) {
//       return '/authorize/settings';
//     }
//     if (user.role === 'call_center_agent') {
//       return '/agent/settings';
//     }
//     return '/customer/settings';
//   };

//   const getDisplayName = () => {
//     if (!user) return '';
//     return (
//       user.companyName ||
//       user.contactPerson ||
//       user.email?.split('@')[0] ||
//       'User'
//     );
//   };

//   const getInitials = () => {
//     if (!user) return 'U';
//     return getDisplayName().charAt(0).toUpperCase();
//   };

//   const getProfilePicture = () => {
//     return user?.profilePicture || user?.photoURL || null;
//   };

//   const getLogoUrl = (url) => {
//     if (!url) return '/logo.png';
//     if (url.includes('cloudinary.com')) {
//       const parts = url.split('/upload/');
//       if (parts.length === 2) {
//         return `${parts[0]}/upload/f_auto,q_auto:good,fl_preserve_transparency/${parts[1]}`;
//       }
//     }
//     return url;
//   };

//   const isActive = (path) => {
//     if (path === '/') return pathname === '/';
//     return pathname.startsWith(path);
//   };

//   // Get navigation items from backend
//   const navItems =
//     navbarData?.items?.filter((item) => item.isActive !== false) || [];

//   // Toggle mobile category expansion
//   const toggleMobileCategory = (itemId) => {
//     setExpandedMobileCategory((prev) => (prev === itemId ? null : itemId));
//   };

//   // ============================================================
//   // LOADING
//   // ============================================================
//   if (authLoading || navbarLoading) {
//     return (
//       <div className="fixed top-0 z-50 w-full bg-[#F1EFE3]">
//         <div className="mx-auto flex h-16 max-w-[1600px] items-center px-4">
//           <div className="h-10 w-24 animate-pulse rounded bg-black/10" />
//           <div className="ml-auto flex gap-4">
//             <div className="h-8 w-8 animate-pulse rounded bg-black/10" />
//             <div className="h-8 w-8 animate-pulse rounded bg-black/10" />
//             <div className="h-8 w-8 animate-pulse rounded bg-black/10" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ============================================================
//   // RENDER NAV ITEM (Desktop)
//   // ============================================================
//   // const renderDesktopNavItem = (item, index, prefix = '') => {
//   //   const itemKey = `${prefix}${item.id || index}`;

//   //   // Category type with subcategories - show dropdown
//   //   if (
//   //     item.type === 'category' &&
//   //     item.category?.subcategories?.length > 0
//   //   ) {
//   //     const categoryUrl =
//   //       item.href ||
//   //       `/products?category=${item.category?.slug || item.category?._id}`;

//   //     return (
//   //       <div key={itemKey} className="group relative mr-5">
//   //         <Link
//   //           href={categoryUrl}
//   //           className={`flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//   //             item.highlight ? 'text-[#d83a38]' : 'text-[#292725]'
//   //           }`}
//   //         >
//   //           <span>{item.name}</span>
//   //           <ChevronDown
//   //             size={11}
//   //             strokeWidth={1.4}
//   //             className="transition-transform duration-200 group-hover:rotate-180"
//   //           />
//   //         </Link>

//   //         {/* Dropdown */}
//   //         <div className="invisible absolute left-0 top-full z-50 mt-1 min-w-[220px] rounded-lg border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
//   //           {item.category.subcategories.map((sub) => {
//   //             const subSlug = sub.slug || sub._id;
//   //             const hasChildren = sub.children?.length > 0;

//   //             if (hasChildren) {
//   //               return (
//   //                 <div key={sub._id || sub.id} className="group/sub relative">
//   //                   <Link
//   //                     href={`/products?category=${
//   //                       item.category.slug || item.category._id
//   //                     }&subcategory=${subSlug}`}
//   //                     className="flex items-center justify-between px-4 py-2 text-[12px] text-gray-700 transition hover:bg-gray-50 hover:text-[#A7232E]"
//   //                   >
//   //                     <span>{sub.name}</span>
//   //                     <ChevronDown size={12} className="-rotate-90" />
//   //                   </Link>

//   //                   <div className="invisible absolute left-full top-0 ml-1 min-w-[180px] rounded-lg border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover/sub:visible group-hover/sub:opacity-100">
//   //                     {sub.children.map((child) => (
//   //                       <Link
//   //                         key={child._id || child.id}
//   //                         href={`/products?category=${
//   //                           item.category.slug || item.category._id
//   //                         }&subcategory=${subSlug}&childSubcategory=${
//   //                           child.slug || child._id
//   //                         }`}
//   //                         className="block px-4 py-2 text-[12px] text-gray-600 transition hover:bg-gray-50 hover:text-[#A7232E]"
//   //                       >
//   //                         {child.name}
//   //                       </Link>
//   //                     ))}
//   //                   </div>
//   //                 </div>
//   //               );
//   //             }

//   //             return (
//   //               <Link
//   //                 key={sub._id || sub.id}
//   //                 href={`/products?category=${
//   //                   item.category.slug || item.category._id
//   //                 }&subcategory=${subSlug}`}
//   //                 className="block px-4 py-2 text-[12px] text-gray-700 transition hover:bg-gray-50 hover:text-[#A7232E]"
//   //               >
//   //                 {sub.name}
//   //               </Link>
//   //             );
//   //           })}
//   //         </div>
//   //       </div>
//   //     );
//   //   }

//   //   // Category type without subcategories
//   //   if (item.type === 'category' && item.category) {
//   //     const categoryUrl =
//   //       item.href ||
//   //       `/products?category=${item.category?.slug || item.category?._id}`;
//   //     return (
//   //       <Link
//   //         key={itemKey}
//   //         href={categoryUrl}
//   //         className={`group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//   //           item.highlight ? 'text-[#d83a38]' : 'text-[#292725]'
//   //         }`}
//   //       >
//   //         <span>{item.name}</span>
//   //       </Link>
//   //     );
//   //   }

//   //   // Normal link item
//   //   return (
//   //     <Link
//   //       key={itemKey}
//   //       href={item.href || '/'}
//   //       className={`group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//   //         item.highlight ? 'text-[#d83a38]' : 'text-[#292725]'
//   //       }`}
//   //     >
//   //       <span>{item.name}</span>
//   //     </Link>
//   //   );
//   // };

//   const renderDesktopNavItem = (item, index, prefix = '') => {
//   const itemKey = `${prefix}${item.id || index}`;

//   // Category type with subcategories - show dropdown
//   if (
//     item.type === 'category' &&
//     item.category?.subcategories?.length > 0
//   ) {
//     const categoryUrl =
//       item.href ||
//       `/products?category=${item.category?.slug || item.category?._id}`;

//     const active = isActive(item.href || '/products');

//     return (
//       <div key={itemKey} className="group relative mr-5">
//         <Link
//           href={categoryUrl}
//           className={`flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//             active
//               ? 'text-[#A7232E]'
//               : item.highlight
//                 ? 'text-[#d83a38]'
//                 : 'text-[#292725]'
//           }`}
//         >
//           <span>{item.name}</span>
//           <ChevronDown
//             size={11}
//             strokeWidth={1.4}
//             className="transition-transform duration-200 group-hover:rotate-180"
//           />
//         </Link>

//         {/* Dropdown */}
//         <div className="invisible absolute left-0 top-full z-50 mt-1 min-w-[220px] rounded-lg border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
//           {item.category.subcategories.map((sub) => {
//             const subSlug = sub.slug || sub._id;
//             const hasChildren = sub.children?.length > 0;

//             if (hasChildren) {
//               return (
//                 <div key={sub._id || sub.id} className="group/sub relative">
//                   <Link
//                     href={`/products?category=${
//                       item.category.slug || item.category._id
//                     }&subcategory=${subSlug}`}
//                     className="flex items-center justify-between px-4 py-2 text-[12px] text-gray-700 transition hover:bg-gray-50 hover:text-[#A7232E]"
//                   >
//                     <span>{sub.name}</span>
//                     <ChevronDown size={12} className="-rotate-90" />
//                   </Link>

//                   <div className="invisible absolute left-full top-0 ml-1 min-w-[180px] rounded-lg border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover/sub:visible group-hover/sub:opacity-100">
//                     {sub.children.map((child) => (
//                       <Link
//                         key={child._id || child.id}
//                         href={`/products?category=${
//                           item.category.slug || item.category._id
//                         }&subcategory=${subSlug}&childSubcategory=${
//                           child.slug || child._id
//                         }`}
//                         className="block px-4 py-2 text-[12px] text-gray-600 transition hover:bg-gray-50 hover:text-[#A7232E]"
//                       >
//                         {child.name}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               );
//             }

//             return (
//               <Link
//                 key={sub._id || sub.id}
//                 href={`/products?category=${
//                   item.category.slug || item.category._id
//                 }&subcategory=${subSlug}`}
//                 className="block px-4 py-2 text-[12px] text-gray-700 transition hover:bg-gray-50 hover:text-[#A7232E]"
//               >
//                 {sub.name}
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     );
//   }

//   // Category type without subcategories
//   if (item.type === 'category' && item.category) {
//     const categoryUrl =
//       item.href ||
//       `/products?category=${item.category?.slug || item.category?._id}`;

//     const active = isActive(item.href || '/products');

//     return (
//       <Link
//         key={itemKey}
//         href={categoryUrl}
//         className={`group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//           active
//             ? 'text-[#A7232E]'
//             : item.highlight
//               ? 'text-[#d83a38]'
//               : 'text-[#292725]'
//         }`}
//       >
//         <span>{item.name}</span>
//       </Link>
//     );
//   }

//   // Normal link item
//   const active = isActive(item.href || '/');

//   return (
//     <Link
//       key={itemKey}
//       href={item.href || '/'}
//       className={`group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] transition hover:text-[#A7232E] ${
//         active
//           ? 'text-[#A7232E]'
//           : item.highlight
//             ? 'text-[#d83a38]'
//             : 'text-[#292725]'
//       }`}
//     >
//       <span>{item.name}</span>
//     </Link>
//   );
// };

//   // ============================================================
//   // RENDER MOBILE NAV ITEM (inside sidebar)
//   // ============================================================
//   // const renderMobileNavItem = (item, index) => {
//   //   const itemKey = `mobile-${item.id || index}`;
//   //   const hasSubcategories =
//   //     item.type === 'category' && item.category?.subcategories?.length > 0;
//   //   const isExpanded = expandedMobileCategory === (item.id || index);

//   //   if (hasSubcategories) {
//   //     const categoryUrl =
//   //       item.href ||
//   //       `/products?category=${item.category?.slug || item.category?._id}`;

//   //     return (
//   //       <div key={itemKey}>
//   //         <div
//   //           className={`flex min-h-[48px] items-center justify-between border-b border-[#eeeeee] text-[13px] font-medium ${
//   //             item.highlight ? 'text-[#d83a38]' : 'text-[#292725]'
//   //           }`}
//   //         >
//   //           <Link
//   //             href={categoryUrl}
//   //             onClick={() => setMobileMenuOpen(false)}
//   //             className="flex-1 py-3"
//   //           >
//   //             {item.name}
//   //           </Link>
//   //           <button
//   //             onClick={() => toggleMobileCategory(item.id || index)}
//   //             className="p-3"
//   //             aria-label="Toggle subcategories"
//   //           >
//   //             <ChevronDown
//   //               size={16}
//   //               strokeWidth={1.6}
//   //               className={`transition-transform duration-200 ${
//   //                 isExpanded ? 'rotate-180' : ''
//   //               }`}
//   //             />
//   //           </button>
//   //         </div>

//   //         <AnimatePresence>
//   //           {isExpanded && (
//   //             <motion.div
//   //               initial={{ height: 0, opacity: 0 }}
//   //               animate={{ height: 'auto', opacity: 1 }}
//   //               exit={{ height: 0, opacity: 0 }}
//   //               transition={{ duration: 0.2 }}
//   //               className="overflow-hidden bg-gray-50"
//   //             >
//   //               <div className="py-1">
//   //                 {item.category.subcategories.map((sub) => {
//   //                   const subSlug = sub.slug || sub._id;
//   //                   return (
//   //                     <Link
//   //                       key={sub._id || sub.id}
//   //                       href={`/products?category=${
//   //                         item.category.slug || item.category._id
//   //                       }&subcategory=${subSlug}`}
//   //                       onClick={() => setMobileMenuOpen(false)}
//   //                       className="block px-6 py-2.5 text-[12px] text-gray-600 transition hover:bg-gray-100 hover:text-[#A7232E]"
//   //                     >
//   //                       {sub.name}
//   //                     </Link>
//   //                   );
//   //                 })}
//   //               </div>
//   //             </motion.div>
//   //           )}
//   //         </AnimatePresence>
//   //       </div>
//   //     );
//   //   }

//   //   return (
//   //     <Link
//   //       key={itemKey}
//   //       href={item.href || '/'}
//   //       onClick={() => setMobileMenuOpen(false)}
//   //       className={`flex min-h-[48px] items-center justify-between border-b border-[#eeeeee] text-[13px] font-medium ${
//   //         item.highlight ? 'text-[#d83a38]' : 'text-[#292725]'
//   //       }`}
//   //     >
//   //       <span>{item.name}</span>
//   //     </Link>
//   //   );
//   // };

//   const renderMobileNavItem = (item, index) => {
//   const itemKey = `mobile-${item.id || index}`;
//   const hasSubcategories =
//     item.type === 'category' && item.category?.subcategories?.length > 0;
//   const isExpanded = expandedMobileCategory === (item.id || index);

//   if (hasSubcategories) {
//     const categoryUrl =
//       item.href ||
//       `/products?category=${item.category?.slug || item.category?._id}`;
//     const active = isActive(item.href || '/products');

//     return (
//       <div key={itemKey}>
//         <div
//           className={`flex min-h-[48px] items-center justify-between border-b border-[#eeeeee] text-[13px] font-medium ${
//             active
//               ? 'text-[#A7232E]'
//               : item.highlight
//                 ? 'text-[#d83a38]'
//                 : 'text-[#292725]'
//           }`}
//         >
//           <Link
//             href={categoryUrl}
//             onClick={() => setMobileMenuOpen(false)}
//             className="flex-1 py-3"
//           >
//             {item.name}
//           </Link>
//           <button
//             onClick={() => toggleMobileCategory(item.id || index)}
//             className="p-3"
//             aria-label="Toggle subcategories"
//           >
//             <ChevronDown
//               size={16}
//               strokeWidth={1.6}
//               className={`transition-transform duration-200 ${
//                 isExpanded ? 'rotate-180' : ''
//               }`}
//             />
//           </button>
//         </div>

//         <AnimatePresence>
//           {isExpanded && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: 'auto', opacity: 1 }}
//               exit={{ height: 0, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               className="overflow-hidden bg-gray-50"
//             >
//               <div className="py-1">
//                 {item.category.subcategories.map((sub) => {
//                   const subSlug = sub.slug || sub._id;
//                   return (
//                     <Link
//                       key={sub._id || sub.id}
//                       href={`/products?category=${
//                         item.category.slug || item.category._id
//                       }&subcategory=${subSlug}`}
//                       onClick={() => setMobileMenuOpen(false)}
//                       className="block px-6 py-2.5 text-[12px] text-gray-600 transition hover:bg-gray-100 hover:text-[#A7232E]"
//                     >
//                       {sub.name}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     );
//   }

//   const active = isActive(item.href || '/');

//   return (
//     <Link
//       key={itemKey}
//       href={item.href || '/'}
//       onClick={() => setMobileMenuOpen(false)}
//       className={`flex min-h-[48px] items-center justify-between border-b border-[#eeeeee] text-[13px] font-medium ${
//         active
//           ? 'text-[#A7232E]'
//           : item.highlight
//             ? 'text-[#d83a38]'
//             : 'text-[#292725]'
//       }`}
//     >
//       <span>{item.name}</span>
//     </Link>
//   );
// };

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <>
//       {/* =====================================================
//           MOBILE HEADER
//       ===================================================== */}
//       <header
//         className={`
//           relative z-40 block w-full bg-[#F1EFE3] text-[#292725] lg:hidden
//           transition-all duration-300
//           ${isScrolled ? 'pt-0' : '-mt-16'}
//         `}
//       >
//         {/* MOBILE TOP ROW — hidden after scrolling */}
//         <div
//           className={`
//             overflow-hidden border-b border-[#dedcd2]
//             transition-all duration-300
//             ${
//               isScrolled
//                 ? 'max-h-0 border-b-0 opacity-0'
//                 : 'max-h-[42px] opacity-100'
//             }
//           `}
//         >
//           <div className="flex h-[42px] items-center gap-2 px-3">
//             {/* Search bar */}
//             <div className="relative flex-1" ref={mobileSearchRef}>
//               <form onSubmit={handleSearchSubmit} className="relative">
//                 <Search
//                   size={14}
//                   strokeWidth={1.5}
//                   className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#777]"
//                 />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search products..."
//                   className="
//                     h-[30px] w-full rounded-full
//                     border border-[#dedbd7]
//                     bg-white pl-8 pr-3
//                     text-[11px] text-[#333]
//                     outline-none
//                     focus:border-[#A7232E]
//                   "
//                 />
//               </form>

//               {showResults && searchResults.length > 0 && (
//                 <div className="absolute left-0 right-0 top-[38px] z-[9999] max-h-80 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-2xl">
//                   {searchResults.map((product) => (
//                     <button
//                       key={product._id}
//                       onMouseDown={(e) => {
//                         e.preventDefault();
//                         handleResultClick(product);
//                       }}
//                       className="
//                         flex w-full items-center gap-3
//                         border-b border-gray-100
//                         px-3 py-3 text-left
//                         transition hover:bg-gray-50
//                         last:border-0
//                       "
//                     >
//                       {product.images?.[0] ? (
//                         <img
//                           src={product.images[0]?.url || product.images[0]}
//                           alt={product.productName || product.name}
//                           className="h-12 w-12 rounded-lg bg-gray-100 object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
//                           <Package className="h-6 w-6 text-gray-400" />
//                         </div>
//                       )}
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-sm font-medium text-gray-900">
//                           {product.productName ||
//                             product.name ||
//                             product.title}
//                         </p>
//                         <p
//                           className="text-sm font-semibold"
//                           style={{ color: ACCENT_COLOR }}
//                         >
//                           ৳
//                           {product.discountPrice ||
//                             product.regularPrice ||
//                             product.price}
//                         </p>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Right icons */}
//             <div className="flex shrink-0 items-center gap-0.5">
//               {navbarData?.topBar?.phone && (
//                 <Link
//                   href={navbarData.topBar.phoneLink || '/contact'}
//                   aria-label="Call us"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//                 >
//                   <Phone size={16} strokeWidth={1.6} />
//                 </Link>
//               )}

//               {navbarData?.topBar?.showTrackOrder !== false && (
//                 <Link
//                   href={navbarData.topBar.trackOrderLink || '/track'}
//                   aria-label="Track order"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//                 >
//                   <Truck size={16} strokeWidth={1.6} />
//                 </Link>
//               )}

//               {navbarData?.topBar?.showOutlet !== false && (
//                 <button
//                   onClick={() => setOutletModalOpen(true)}
//                   aria-label="Our outlet"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//                 >
//                   <MapPin size={16} strokeWidth={1.6} />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* MOBILE BOTTOM ROW — becomes fixed on scroll */}
//         <div
//           className={`
//             border-b border-[#dedcd2] bg-[#F1EFE3]
//             transition-all duration-300
//             ${
//               isScrolled
//                 ? 'fixed left-0 right-0 top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.04)]'
//                 : 'relative'
//             }
//           `}
//         >
//           <div className="flex h-[48px] items-center px-3">
//             {/* Left: Menu + Logo */}
//             <div className="flex items-center gap-1">
//               <button
//                 type="button"
//                 onClick={() => setMobileMenuOpen(true)}
//                 aria-label="Open menu"
//                 className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//               >
//                 <Menu size={20} strokeWidth={1.6} />
//               </button>

//               <Link href="/" className="flex items-center pl-1">
//                 {navbarData?.logo?.logoUrl ? (
//                   <img
//                     src={getLogoUrl(navbarData.logo.logoUrl)}
//                     alt={navbarData.logo.text || 'Logo'}
//                     className={`
//                       w-auto object-contain transition-all duration-300
//                       ${
//                         isScrolled
//                           ? 'h-6 max-w-[90px]'
//                           : 'h-7 max-w-[100px]'
//                       }
//                     `}
//                   />
//                 ) : (
//                   <div className="flex flex-col leading-tight">
//                     <span
//                       className="text-[13px] font-bold"
//                       style={{ color: styles.textColor }}
//                     >
//                       {navbarData?.logo?.text || "Nishat's Collection"}
//                     </span>
//                     {navbarData?.logo?.highlightText && (
//                       <span
//                         className="text-[7px] font-medium tracking-widest"
//                         style={{ color: ACCENT_COLOR }}
//                       >
//                         {navbarData.logo.highlightText}
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </Link>
//             </div>

//             {/* Right: Wishlist + Bag + Account */}
//             <div className="ml-auto flex items-center gap-0.5">
//               {/* ✅ Wishlist with badge */}
//               <Link
//                 href="/wishlist"
//                 aria-label="Wishlist"
//                 className="relative flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//               >
//                 <Heart size={18} strokeWidth={1.5} />
//                 {wishlistCount > 0 && (
//                   <span
//                     className="absolute right-0 top-0 flex h-[14px] min-w-[14px] items-center justify-center rounded-full px-1 text-[8px] font-semibold text-white"
//                     style={{ backgroundColor: ACCENT_COLOR }}
//                   >
//                     {wishlistCount > 9 ? '9+' : wishlistCount}
//                   </span>
//                 )}
//               </Link>

//               <button
//                 onClick={() => setIsCartOpen(true)}
//                 aria-label="Shopping bag"
//                 className="relative flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//               >
//                 <ShoppingBag size={18} strokeWidth={1.5} />
//                 {cartCount > 0 && (
//                   <span
//                     className="absolute right-0 top-0 flex h-[14px] min-w-[14px] items-center justify-center rounded-full px-1 text-[8px] font-semibold text-white"
//                     style={{ backgroundColor: ACCENT_COLOR }}
//                   >
//                     {cartCount > 9 ? '9+' : cartCount}
//                   </span>
//                 )}
//               </button>

//               {user ? (
//                 <Link
//                   href={getDashboardLink()}
//                   aria-label="Account"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//                 >
//                   {getProfilePicture() && !profileImageError ? (
//                     <img
//                       src={getProfilePicture()}
//                       alt={getDisplayName()}
//                       onError={() => setProfileImageError(true)}
//                       className="h-5 w-5 rounded-full object-cover"
//                     />
//                   ) : (
//                     <UserCircle size={18} strokeWidth={1.5} />
//                   )}
//                 </Link>
//               ) : (
//                 <Link
//                   href="/login"
//                   aria-label="Account"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-[#292725] transition hover:bg-black/5"
//                 >
//                   <User size={18} strokeWidth={1.5} />
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* SPACER — matches new bottom row height (48) */}
//         <div
//           className={`
//             transition-[height] duration-300 ease-out
//             ${isScrolled ? 'h-[48px]' : 'h-0'}
//           `}
//           aria-hidden="true"
//         />
//       </header>

//       {/* =====================================================
//           DESKTOP HEADER (hidden below lg)
//       ===================================================== */}
//       <header
//         className={`
//           relative z-40 hidden w-full bg-[#F1EFE3] text-[#292725] lg:-mt-16 lg:block
//           transition-all duration-300
//           ${
//             isScrolled
//               ? 'pointer-events-none opacity-0'
//               : 'opacity-100'
//           }
//         `}
//       >
//         {/* LOGO */}
//         <Link
//           href="/"
//           className="absolute left-4 top-0 z-30 flex h-[89px] w-[100px] items-center justify-center lg:left-7"
//         >
//           {navbarData?.logo?.logoUrl ? (
//             <img
//               src={getLogoUrl(navbarData.logo.logoUrl)}
//               alt={navbarData.logo.text || 'Logo'}
//               className="h-auto max-h-[78px] w-auto max-w-[90px] object-contain"
//             />
//           ) : (
//             <div className="flex flex-col items-center">
//               <span
//                 className="text-lg font-bold"
//                 style={{ color: styles.textColor }}
//               >
//                 {navbarData?.logo?.text || "Nishat's Collection"}
//               </span>
//               {navbarData?.logo?.highlightText && (
//                 <span
//                   className="text-[10px] font-medium tracking-widest"
//                   style={{ color: ACCENT_COLOR }}
//                 >
//                   {navbarData.logo.highlightText}
//                 </span>
//               )}
//             </div>
//           )}
//         </Link>

//         {/* TOP NAVBAR */}
//         <div className="border-b border-[#dedcd2]">
//           <div className="relative mx-auto flex h-[46px] max-w-[1600px] items-center px-4 lg:px-7">
//             <div className="w-[100px] shrink-0" />

//             {/* SEARCH */}
//             <div className="absolute left-1/2 top-1/2 w-[320px] -translate-x-1/2 -translate-y-1/2">
//               <div className="relative w-full" ref={searchRef}>
//                 {!searchOpen ? (
//                   <button
//                     type="button"
//                     onClick={() => setSearchOpen(true)}
//                     className="search-trigger flex h-[33px] w-full items-center rounded-[8px] border border-[#dedbd7] bg-white pl-9 pr-3 text-left transition hover:border-[#A7232E]"
//                   >
//                     <Search
//                       size={15}
//                       strokeWidth={1.4}
//                       className="absolute left-3 text-[#777]"
//                     />
//                     <span className="text-[11px] text-[#999]">
//                       Search products here
//                     </span>
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <form onSubmit={handleSearchSubmit}>
//                       <Search
//                         size={15}
//                         strokeWidth={1.4}
//                         className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777]"
//                       />
//                       <input
//                         type="text"
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                         placeholder="Search products here"
//                         className="h-[33px] w-full rounded-[8px] border border-[#A7232E] bg-white pl-9 pr-16 text-[11px] text-[#333] outline-none"
//                         autoFocus
//                       />
//                       <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
//                         {searchLoading ? (
//                           <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#A7232E] border-t-transparent" />
//                         ) : (
//                           <button type="submit" className="p-1">
//                             <Search size={14} className="text-[#777]" />
//                           </button>
//                         )}
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setSearchOpen(false);
//                             setSearchQuery('');
//                             setShowResults(false);
//                           }}
//                           className="p-1"
//                         >
//                           <X size={14} className="text-[#777]" />
//                         </button>
//                       </div>
//                     </form>

//                     {showResults && searchResults.length > 0 && (
//                       <div className="absolute top-full left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-2xl z-[9999]">
//                         {searchResults.map((product) => (
//                           <button
//                             key={product._id}
//                             onMouseDown={(e) => {
//                               e.preventDefault();
//                               handleResultClick(product);
//                             }}
//                             className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-gray-50 last:border-0"
//                           >
//                             {product.images?.[0] ? (
//                               <img
//                                 src={
//                                   product.images[0]?.url ||
//                                   product.images[0]
//                                 }
//                                 alt={product.productName || product.name}
//                                 className="h-10 w-10 rounded-lg object-cover bg-gray-100"
//                               />
//                             ) : (
//                               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
//                                 <Package className="h-5 w-5 text-gray-400" />
//                               </div>
//                             )}
//                             <div className="flex-1 min-w-0">
//                               <p className="truncate text-sm font-medium text-gray-900">
//                                 {product.productName ||
//                                   product.name ||
//                                   product.title}
//                               </p>
//                               <p
//                                 className="text-sm font-semibold"
//                                 style={{ color: ACCENT_COLOR }}
//                               >
//                                 ৳
//                                 {product.discountPrice ||
//                                   product.regularPrice ||
//                                   product.price}
//                               </p>
//                             </div>
//                           </button>
//                         ))}
//                         <button
//                           onClick={handleSearchSubmit}
//                           className="w-full px-4 py-3 text-center text-sm font-medium border-t border-gray-100 transition hover:bg-gray-50"
//                           style={{ color: ACCENT_COLOR }}
//                         >
//                           View all results for &quot;{searchQuery}&quot; →
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* TOP INFO */}
//             <div className="ml-auto hidden items-center gap-6 lg:flex">
//               {navbarData?.topBar?.phone && (
//                 <Link
//                   href={navbarData.topBar.phoneLink || '/contact'}
//                   className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#292725] transition hover:text-[#A7232E]"
//                 >
//                   <Phone size={17} strokeWidth={1.4} />
//                   <span>{navbarData.topBar.phone}</span>
//                 </Link>
//               )}

//               {navbarData?.topBar?.showOutlet !== false && (
//                 <button
//                   onClick={() => setOutletModalOpen(true)}
//                   className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#292725] transition hover:text-[#A7232E]"
//                 >
//                   <MapPin size={17} strokeWidth={1.4} />
//                   <span>
//                     {navbarData?.topBar?.outletText || 'Our Outlet'}
//                   </span>
//                 </button>
//               )}

//               {navbarData?.topBar?.showTrackOrder !== false && (
//                 <Link
//                   href={navbarData.topBar.trackOrderLink || '/track'}
//                   className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#292725] transition hover:text-[#A7232E]"
//                 >
//                   <Truck size={19} strokeWidth={1.4} />
//                   <span>
//                     {navbarData?.topBar?.trackOrderText || 'Track Order'}
//                   </span>
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM NAVBAR */}
//         <div className="border-b border-[#dedcd2]">
//           <div className="mx-auto flex h-[43px] max-w-[1600px] items-center px-4 lg:px-7">
//             <div className="w-[100px] shrink-0" />

//             <nav className="hidden items-center lg:flex">
//               <button
//                 type="button"
//                 onClick={() => setCategorySidebarOpen(true)}
//                 className="group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium tracking-[-0.1px] text-[#292725] transition hover:text-[#A7232E]"
//               >
//                 <Menu size={17} strokeWidth={1.6} className="mr-[2px]" />
//                 <span>ALL</span>
//               </button>

//               {navItems.map((item, index) =>
//                 renderDesktopNavItem(item, index, 'desktop-')
//               )}
//             </nav>

//             <div className="ml-auto flex items-center gap-4">
//               {/* ✅ Wishlist with badge */}
//               <Link
//                 href="/wishlist"
//                 aria-label="Wishlist"
//                 className="relative text-[#292725] transition hover:text-[#A7232E]"
//               >
//                 <Heart size={20} strokeWidth={1.4} />
//                 {wishlistCount > 0 && (
//                   <span
//                     className="absolute -right-2 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-semibold text-white"
//                     style={{ backgroundColor: ACCENT_COLOR }}
//                   >
//                     {wishlistCount > 9 ? '9+' : wishlistCount}
//                   </span>
//                 )}
//               </Link>

//               <button
//                 onClick={() => setIsCartOpen(true)}
//                 aria-label="Shopping bag"
//                 className="relative text-[#292725] transition hover:text-[#A7232E]"
//               >
//                 <ShoppingBag size={19} strokeWidth={1.4} />
//                 {cartCount > 0 && (
//                   <span
//                     className="absolute -right-2 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-semibold text-white"
//                     style={{ backgroundColor: ACCENT_COLOR }}
//                   >
//                     {cartCount > 9 ? '9+' : cartCount}
//                   </span>
//                 )}
//               </button>

//               {user ? (
//                 <div className="relative">
//                   <button
//                     onClick={() => setUserMenuOpen(!userMenuOpen)}
//                     className="flex items-center justify-center"
//                     aria-label="Account"
//                   >
//                     {getProfilePicture() && !profileImageError ? (
//                       <img
//                         src={getProfilePicture()}
//                         alt={getDisplayName()}
//                         onError={() => setProfileImageError(true)}
//                         className="h-6 w-6 rounded-full object-cover"
//                       />
//                     ) : (
//                       <UserCircle size={20} strokeWidth={1.4} />
//                     )}
//                   </button>

//                   {userMenuOpen && (
//                     <>
//                       <div
//                         className="fixed inset-0 z-40"
//                         onClick={() => setUserMenuOpen(false)}
//                       />
//                       <div className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
//                         <div className="border-b border-gray-100 bg-[#F5EDE3] px-4 py-3">
//                           <p className="truncate text-sm font-semibold text-gray-900">
//                             {getDisplayName()}
//                           </p>
//                           <p className="truncate text-xs text-gray-500">
//                             {user.email}
//                           </p>
//                         </div>
//                         <div className="py-2">
//                           <button
//                             onClick={() => {
//                               setUserMenuOpen(false);
//                               router.push(getDashboardLink());
//                             }}
//                             className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
//                           >
//                             <LayoutDashboard
//                               className="h-4 w-4"
//                               style={{ color: ACCENT_COLOR }}
//                             />
//                             <span>Dashboard</span>
//                           </button>
//                           <button
//                             onClick={() => {
//                               setUserMenuOpen(false);
//                               router.push(getSettingsLink());
//                             }}
//                             className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
//                           >
//                             <Settings
//                               className="h-4 w-4"
//                               style={{ color: ACCENT_COLOR }}
//                             />
//                             <span>Settings</span>
//                           </button>
//                           <div className="my-1 border-t border-gray-100" />
//                           <button
//                             onClick={() => {
//                               setUserMenuOpen(false);
//                               logout();
//                             }}
//                             className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 transition hover:bg-red-50"
//                           >
//                             <LogOut className="h-4 w-4" />
//                             <span>Logout</span>
//                           </button>
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <Link
//                   href="/login"
//                   aria-label="Account"
//                   className="text-[#292725] transition hover:text-[#A7232E]"
//                 >
//                   <User size={20} strokeWidth={1.4} />
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* =====================================================
//           STICKY NAVBAR AFTER SCROLL (DESKTOP ONLY)
//       ===================================================== */}
//       <div
//         className={`
//           fixed left-0 right-0 top-0 z-50 hidden border-b border-[#dedcd2] bg-[#F1EFE3] lg:block
//           shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300
//           ${
//             isScrolled
//               ? 'translate-y-0 opacity-100'
//               : '-translate-y-full pointer-events-none opacity-0'
//           }
//         `}
//       >
//         <div className="mx-auto flex h-[52px] max-w-[1600px] items-center px-4 lg:px-7">
//           <Link
//             href="/"
//             className="flex h-full w-[100px] shrink-0 items-center justify-start"
//           >
//             {navbarData?.logo?.logoUrl ? (
//               <img
//                 src={getLogoUrl(navbarData.logo.logoUrl)}
//                 alt="Logo"
//                 className="max-h-[44px] max-w-[70px] object-contain"
//               />
//             ) : (
//               <div className="flex flex-col">
//                 <span
//                   className="text-sm font-bold"
//                   style={{ color: styles.textColor }}
//                 >
//                   {navbarData?.logo?.text || "Nishat's Collection"}
//                 </span>
//               </div>
//             )}
//           </Link>

//           <nav className="hidden items-center lg:flex">
//             <button
//               type="button"
//               onClick={() => setCategorySidebarOpen(true)}
//               className="group mr-5 flex items-center gap-[3px] whitespace-nowrap text-[12px] font-medium text-[#292725] transition hover:text-[#A7232E]"
//             >
//               <Menu size={17} strokeWidth={1.6} className="mr-[2px]" />
//               ALL
//             </button>

//             {navItems.map((item, index) =>
//               renderDesktopNavItem(item, index, 'sticky-')
//             )}
//           </nav>

//           <div className="ml-auto flex items-center gap-4">
//             {/* ✅ Wishlist with badge */}
//             <Link
//               href="/wishlist"
//               aria-label="Wishlist"
//               className="relative text-[#292725] transition hover:text-[#A7232E]"
//             >
//               <Heart size={20} strokeWidth={1.4} />
//               {wishlistCount > 0 && (
//                 <span
//                   className="absolute -right-2 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-semibold text-white"
//                   style={{ backgroundColor: ACCENT_COLOR }}
//                 >
//                   {wishlistCount > 9 ? '9+' : wishlistCount}
//                 </span>
//               )}
//             </Link>

//             <button
//               onClick={() => setIsCartOpen(true)}
//               aria-label="Shopping bag"
//               className="relative text-[#292725] transition hover:text-[#A7232E]"
//             >
//               <ShoppingBag size={19} strokeWidth={1.4} />
//               {cartCount > 0 && (
//                 <span
//                   className="absolute -right-2 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-semibold text-white"
//                   style={{ backgroundColor: ACCENT_COLOR }}
//                 >
//                   {cartCount > 9 ? '9+' : cartCount}
//                 </span>
//               )}
//             </button>
//             {user ? (
//               <div className="relative">
//                 <button
//                   onClick={() => setUserMenuOpen(!userMenuOpen)}
//                   className="flex items-center justify-center"
//                   aria-label="Account"
//                 >
//                   {getProfilePicture() && !profileImageError ? (
//                     <img
//                       src={getProfilePicture()}
//                       alt={getDisplayName()}
//                       onError={() => setProfileImageError(true)}
//                       className="h-6 w-6 rounded-full object-cover"
//                     />
//                   ) : (
//                     <UserCircle size={20} strokeWidth={1.4} />
//                   )}
//                 </button>
//                 {userMenuOpen && (
//                   <>
//                     <div
//                       className="fixed inset-0 z-40"
//                       onClick={() => setUserMenuOpen(false)}
//                     />
//                     <div className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
//                       <div className="border-b border-gray-100 bg-[#F5EDE3] px-4 py-3">
//                         <p className="truncate text-sm font-semibold text-gray-900">
//                           {getDisplayName()}
//                         </p>
//                         <p className="truncate text-xs text-gray-500">
//                           {user.email}
//                         </p>
//                       </div>
//                       <div className="py-2">
//                         <button
//                           onClick={() => {
//                             setUserMenuOpen(false);
//                             router.push(getDashboardLink());
//                           }}
//                           className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
//                         >
//                           <LayoutDashboard
//                             className="h-4 w-4"
//                             style={{ color: ACCENT_COLOR }}
//                           />
//                           <span>Dashboard</span>
//                         </button>
//                         <button
//                           onClick={() => {
//                             setUserMenuOpen(false);
//                             router.push(getSettingsLink());
//                           }}
//                           className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
//                         >
//                           <Settings
//                             className="h-4 w-4"
//                             style={{ color: ACCENT_COLOR }}
//                           />
//                           <span>Settings</span>
//                         </button>
//                         <div className="my-1 border-t border-gray-100" />
//                         <button
//                           onClick={() => {
//                             setUserMenuOpen(false);
//                             logout();
//                           }}
//                           className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 transition hover:bg-red-50"
//                         >
//                           <LogOut className="h-4 w-4" />
//                           <span>Logout</span>
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             ) : (
//               <Link
//                 href="/login"
//                 aria-label="Account"
//                 className="text-[#292725] transition hover:text-[#A7232E]"
//               >
//                 <User size={20} strokeWidth={1.4} />
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* =====================================================
//           MOBILE SIDEBAR MENU
//       ===================================================== */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               onClick={() => setMobileMenuOpen(false)}
//               className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-sm lg:hidden"
//             />

//             {/* Sidebar */}
//             <motion.aside
//               initial={{ x: '-100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '-100%' }}
//               transition={{ type: 'spring', stiffness: 320, damping: 32 }}
//               className="fixed left-0 top-0 z-[100] flex h-screen w-[85vw] max-w-[360px] flex-col bg-white shadow-2xl lg:hidden"
//             >
//               {/* Header */}
//               <div className="flex h-[56px] shrink-0 items-center justify-between border-b border-gray-200 px-4">
//                 <span className="text-sm font-semibold uppercase tracking-wide text-[#292725]">
//                   Menu
//                 </span>
//                 <button
//                   onClick={() => setMobileMenuOpen(false)}
//                   aria-label="Close menu"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100"
//                 >
//                   <X size={20} strokeWidth={1.8} />
//                 </button>
//               </div>

//               {/* Nav Items */}
//               <div className="flex-1 overflow-y-auto">
//                 <nav className="flex flex-col px-2 py-2">
//                   {/* ALL CATEGORIES — expands inline */}
//                   <div>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         toggleMobileCategory('__all_categories__')
//                       }
//                       className="flex min-h-[48px] w-full items-center justify-between rounded-lg px-3 text-left text-[13px] font-semibold text-[#292725] transition hover:bg-gray-50"
//                     >
//                       <span>ALL CATEGORIES</span>
//                       <ChevronDown
//                         size={16}
//                         strokeWidth={1.8}
//                         className={`transition-transform duration-200 ${
//                           expandedMobileCategory === '__all_categories__'
//                             ? 'rotate-180'
//                             : ''
//                         }`}
//                       />
//                     </button>

//                     <AnimatePresence initial={false}>
//                       {expandedMobileCategory === '__all_categories__' && (
//                         <motion.div
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: 'auto', opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.25, ease: 'easeOut' }}
//                           className="overflow-hidden"
//                         >
//                           <div className="mb-2 ml-3 border-l border-[#eeeeee] py-1 pl-2">
//                             {(navbarData?.categories || []).length === 0 ? (
//                               <p className="px-3 py-3 text-[12px] text-gray-400">
//                                 No categories found.
//                               </p>
//                             ) : (
//                               (navbarData?.categories || []).map(
//                                 (category) => {
//                                   const categoryId =
//                                     category._id || category.id;
//                                   const categorySlug =
//                                     category.slug || categoryId;
//                                   const hasSubcategories =
//                                     category.subcategories?.length > 0;
//                                   const catKey = `cat-${categoryId}`;
//                                   const isCatExpanded =
//                                     expandedMobileCategory === catKey;

//                                   return (
//                                     <div key={categoryId}>
//                                       {/* Category row */}
//                                       <div className="flex items-center justify-between">
//                                         <Link
//                                           href={`/products?category=${categorySlug}`}
//                                           onClick={() =>
//                                             setMobileMenuOpen(false)
//                                           }
//                                           className="flex-1 rounded-md px-3 py-2.5 text-[12.5px] font-medium text-[#292725] transition hover:bg-gray-50 hover:text-[#A7232E]"
//                                         >
//                                           {category.name}
//                                         </Link>

//                                         {hasSubcategories && (
//                                           <button
//                                             type="button"
//                                             onClick={() =>
//                                               toggleMobileCategory(
//                                                 catKey
//                                               )
//                                             }
//                                             aria-label="Toggle subcategories"
//                                             className="flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#A7232E]"
//                                           >
//                                             <ChevronDown
//                                               size={14}
//                                               strokeWidth={1.8}
//                                               className={`transition-transform duration-200 ${
//                                                 isCatExpanded
//                                                   ? 'rotate-180'
//                                                   : ''
//                                               }`}
//                                             />
//                                           </button>
//                                         )}
//                                       </div>

//                                       {/* Subcategories */}
//                                       <AnimatePresence initial={false}>
//                                         {hasSubcategories &&
//                                           isCatExpanded && (
//                                             <motion.div
//                                               initial={{
//                                                 height: 0,
//                                                 opacity: 0,
//                                               }}
//                                               animate={{
//                                                 height: 'auto',
//                                                 opacity: 1,
//                                               }}
//                                               exit={{
//                                                 height: 0,
//                                                 opacity: 0,
//                                               }}
//                                               transition={{
//                                                 duration: 0.2,
//                                                 ease: 'easeOut',
//                                               }}
//                                               className="overflow-hidden"
//                                             >
//                                               <div className="ml-3 border-l border-[#eeeeee] py-0.5 pl-2">
//                                                 {category.subcategories.map(
//                                                   (sub) => {
//                                                     const subId =
//                                                       sub._id || sub.id;
//                                                     const subSlug =
//                                                       sub.slug || subId;
//                                                     const hasChildren =
//                                                       sub.children?.length >
//                                                       0;
//                                                     const subKey = `sub-${subId}`;
//                                                     const isSubExpanded =
//                                                       expandedMobileCategory ===
//                                                       subKey;

//                                                     return (
//                                                       <div key={subId}>
//                                                         <div className="flex items-center justify-between">
//                                                           <Link
//                                                             href={`/products?category=${categorySlug}&subcategory=${subSlug}`}
//                                                             onClick={() =>
//                                                               setMobileMenuOpen(
//                                                                 false
//                                                               )
//                                                             }
//                                                             className="flex-1 rounded-md px-3 py-2 text-[12px] text-gray-600 transition hover:bg-gray-50 hover:text-[#A7232E]"
//                                                           >
//                                                             {sub.name}
//                                                           </Link>

//                                                           {hasChildren && (
//                                                             <button
//                                                               type="button"
//                                                               onClick={() =>
//                                                                 toggleMobileCategory(
//                                                                   subKey
//                                                                 )
//                                                               }
//                                                               aria-label="Toggle child subcategories"
//                                                               className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#A7232E]"
//                                                             >
//                                                               <ChevronDown
//                                                                 size={12}
//                                                                 strokeWidth={
//                                                                   1.8
//                                                                 }
//                                                                 className={`transition-transform duration-200 ${
//                                                                   isSubExpanded
//                                                                     ? 'rotate-180'
//                                                                     : ''
//                                                                 }`}
//                                                               />
//                                                             </button>
//                                                           )}
//                                                         </div>

//                                                         {/* Child subcategories */}
//                                                         <AnimatePresence
//                                                           initial={false}
//                                                         >
//                                                           {hasChildren &&
//                                                             isSubExpanded && (
//                                                               <motion.div
//                                                                 initial={{
//                                                                   height: 0,
//                                                                   opacity: 0,
//                                                                 }}
//                                                                 animate={{
//                                                                   height:
//                                                                     'auto',
//                                                                   opacity: 1,
//                                                                 }}
//                                                                 exit={{
//                                                                   height: 0,
//                                                                   opacity: 0,
//                                                                 }}
//                                                                 transition={{
//                                                                   duration: 0.2,
//                                                                   ease: 'easeOut',
//                                                                 }}
//                                                                 className="overflow-hidden"
//                                                               >
//                                                                 <div className="ml-3 border-l border-[#eeeeee] py-0.5 pl-2">
//                                                                   {sub.children.map(
//                                                                     (
//                                                                       child
//                                                                     ) => {
//                                                                       const childId =
//                                                                         child._id ||
//                                                                         child.id;
//                                                                       const childSlug =
//                                                                         child.slug ||
//                                                                         childId;
//                                                                       return (
//                                                                         <Link
//                                                                           key={
//                                                                             childId
//                                                                           }
//                                                                           href={`/products?category=${categorySlug}&subcategory=${subSlug}&childSubcategory=${childSlug}`}
//                                                                           onClick={() =>
//                                                                             setMobileMenuOpen(
//                                                                               false
//                                                                             )
//                                                                           }
//                                                                           className="block rounded-md px-3 py-1.5 text-[11.5px] text-gray-500 transition hover:bg-gray-50 hover:text-[#A7232E]"
//                                                                         >
//                                                                           {
//                                                                             child.name
//                                                                           }
//                                                                         </Link>
//                                                                       );
//                                                                     }
//                                                                   )}
//                                                                 </div>
//                                                               </motion.div>
//                                                             )}
//                                                         </AnimatePresence>
//                                                       </div>
//                                                     );
//                                                   }
//                                                 )}
//                                               </div>
//                                             </motion.div>
//                                           )}
//                                       </AnimatePresence>
//                                     </div>
//                                   );
//                                 }
//                               )
//                             )}
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Nav items */}
//                   {navItems.map((item, index) =>
//                     renderMobileNavItem(item, index)
//                   )}
//                 </nav>
//               </div>

//               {/* Footer — user / auth */}
//               <div className="shrink-0 border-t border-gray-200 p-4">
//                 {user ? (
//                   <div className="space-y-2">
//                     <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
//                       {getProfilePicture() && !profileImageError ? (
//                         <img
//                           src={getProfilePicture()}
//                           alt={getDisplayName()}
//                           onError={() => setProfileImageError(true)}
//                           className="h-9 w-9 rounded-full object-cover"
//                         />
//                       ) : (
//                         <div
//                           className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white"
//                           style={{ backgroundColor: ACCENT_COLOR }}
//                         >
//                           {getInitials()}
//                         </div>
//                       )}
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-sm font-medium text-[#292725]">
//                           {getDisplayName()}
//                         </p>
//                         <p className="truncate text-xs text-gray-500">
//                           {user.email}
//                         </p>
//                       </div>
//                     </div>

//                     <button
//                       onClick={() => {
//                         setMobileMenuOpen(false);
//                         router.push(getDashboardLink());
//                       }}
//                       className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#292725] transition hover:bg-gray-50"
//                     >
//                       <LayoutDashboard
//                         size={16}
//                         style={{ color: ACCENT_COLOR }}
//                       />
//                       <span>Dashboard</span>
//                     </button>

//                     <button
//                       onClick={() => {
//                         setMobileMenuOpen(false);
//                         router.push(getSettingsLink());
//                       }}
//                       className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#292725] transition hover:bg-gray-50"
//                     >
//                       <Settings
//                         size={16}
//                         style={{ color: ACCENT_COLOR }}
//                       />
//                       <span>Settings</span>
//                     </button>

//                     <button
//                       onClick={() => {
//                         setMobileMenuOpen(false);
//                         logout();
//                       }}
//                       className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-500 transition hover:bg-red-50"
//                     >
//                       <LogOut size={16} />
//                       <span>Logout</span>
//                     </button>
//                   </div>
//                 ) : (
//                   <Link
//                     href="/login"
//                     onClick={() => setMobileMenuOpen(false)}
//                     className="flex w-full items-center justify-center rounded-lg py-3 text-sm font-medium text-white transition hover:opacity-90"
//                     style={{ backgroundColor: ACCENT_COLOR }}
//                   >
//                     Sign In
//                   </Link>
//                 )}
//               </div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>

//       {/* =====================================================
//           CATEGORY SIDEBAR (desktop "ALL" button only)
//       ===================================================== */}
//       <CategorySidebar
//         isOpen={categorySidebarOpen}
//         onClose={() => setCategorySidebarOpen(false)}
//         categories={navbarData?.categories || []}
//       />

//       {/* =====================================================
//           OUTLET MODAL
//       ===================================================== */}
//       <OutletModal
//         isOpen={outletModalOpen}
//         onClose={() => setOutletModalOpen(false)}
//         outlet={navbarData?.outlet}
//       />

//       {/* =====================================================
//           CART SIDEBAR
//       ===================================================== */}
//       <CartSidebar
//         isOpen={isCartOpen}
//         onClose={() => setIsCartOpen(false)}
//       />
//     </>
//   );
// }



'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  LogOut,
  Settings,
  User,
  LayoutDashboard,
  ShoppingCart,
  Search,
  X,
  Gift,
  Flame,
  Home,
  Info,
  Phone,
  Menu,
  UserCircle,
  Heart,
  Grid3x3,
} from 'lucide-react';
import { toast } from 'sonner';

const ACCENT = '#2f686e';
const PINK = '#FFB6C1';
const LIGHT = '#D4EDEE';

/* Shared logo (one element, spans both desktop rows) */
function Logo({ className = '' }) {
  return (
    <Link href="/" className={`flex items-center justify-center ${className}`}>
      <img
        src="https://i.ibb.co.com/DPz8BcQm/favicon-ico.png"
        alt="ToyMart"
        className="h-full w-full object-contain transition-transform hover:scale-105"
      />
    </Link>
  );
}


function CategoryThumb({ category, size = 'md' }) {
  const [errored, setErrored] = useState(false);
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const src =
    category?.image?.url ||
    category?.image ||
    category?.thumbnail ||
    category?.coverImage ||
    null;

  const PALETTE = ['#2f686e', '#3279B7', '#7C3AED', '#0891B2', '#EA580C', '#16A34A'];
  const color = PALETTE[(category?.name?.charCodeAt(0) || 0) % PALETTE.length];

  if (src && !errored) {
    return (
      <img
        src={src}
        alt={category.name}
        loading="lazy"
        onError={() => setErrored(true)}
        className={`${dim} shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover`}
      />
    );
  }

  return (
    <div
      className={`${dim} flex shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white`}
      style={{ backgroundColor: color }}
    >
      {category?.name?.charAt(0)?.toUpperCase() || '?'}
    </div>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [authLoading, setAuthLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [profileImageError, setProfileImageError] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);

  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const categoriesRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  /* ---------------- Categories ---------------- */
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setCategoriesLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/categories');
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (e) {
      console.error(e);
      setCategories([
        { _id: '1', name: 'Educational Toys', slug: 'educational-toys' },
        { _id: '2', name: 'Baby Toys', slug: 'baby-toys' },
        { _id: '3', name: 'RC Cars', slug: 'rc-cars' },
        { _id: '4', name: 'Soft Toys', slug: 'soft-toys' },
        { _id: '5', name: 'STEM Kits', slug: 'stem-kits' },
        { _id: '6', name: 'Puzzles', slug: 'puzzles' },
        { _id: '7', name: 'Art Supplies', slug: 'art-supplies' },
        { _id: '8', name: 'Outdoor Toys', slug: 'outdoor-toys' },
        { _id: '9', name: 'Board Games', slug: 'board-games' },
        { _id: '10', name: 'Action Figures', slug: 'action-figures' },
        { _id: '11', name: 'Dolls', slug: 'dolls' },
        { _id: '12', name: 'Musical Toys', slug: 'musical-toys' },
      ]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  /* ---------------- Outside clicks ---------------- */
  useEffect(() => {
    const handler = (e) => {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target))
        setCategoriesDropdownOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target))
        setShowResults(false);
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(e.target))
        setShowResults(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ---------------- Scroll ---------------- */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------------- Body scroll lock ---------------- */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    if (!isMenuOpen) setMobileCategoriesOpen(false);
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  /* ---------------- User / Cart / Wishlist ---------------- */
  const checkUserState = () => {
    if (typeof window === 'undefined') return;
    const raw = localStorage.getItem('user');
    if (raw) {
      try {
        setUser(JSON.parse(raw));
        setProfileImageError(false);
      } catch {
        setUser(null);
      }
    } else setUser(null);
    setAuthLoading(false);
  };

  const fetchCartCount = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else {
        const sid = localStorage.getItem('cartSessionId');
        if (sid) headers['x-session-id'] = sid;
      }
      const res = await fetch('http://localhost:5000/api/cart', { headers });
      if (res.ok) {
        const data = await res.json();
        setCartCount(data.data?.totalItems || 0);
      } else setCartCount(0);
    } catch {
      setCartCount(0);
    }
  };

  const fetchWishlistCount = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else {
        const sid = localStorage.getItem('wishlistSessionId');
        if (sid) headers['x-session-id'] = sid;
        else {
          setWishlistCount(0);
          return;
        }
      }
      const res = await fetch('http://localhost:5000/api/wishlist', { headers });
      if (res.ok) {
        const data = await res.json();
        setWishlistCount(data.data?.totalItems || 0);
      } else setWishlistCount(0);
    } catch {
      setWishlistCount(0);
    }
  };

  useEffect(() => {
    checkUserState();
    fetchCartCount();
    fetchWishlistCount();
    const auth = () => {
      checkUserState();
      fetchCartCount();
      fetchWishlistCount();
    };
    window.addEventListener('auth-change', auth);
    window.addEventListener('focus', auth);
    window.addEventListener('cart-update', fetchCartCount);
    window.addEventListener('wishlist-update', fetchWishlistCount);
    return () => {
      window.removeEventListener('auth-change', auth);
      window.removeEventListener('focus', auth);
      window.removeEventListener('cart-update', fetchCartCount);
      window.removeEventListener('wishlist-update', fetchWishlistCount);
    };
  }, []);

  useEffect(() => {
    fetchCartCount();
    fetchWishlistCount();
  }, [pathname]);

  /* ---------------- Search ---------------- */
  const performSearch = async (q) => {
    if (!q.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    setSearchLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/products?search=${encodeURIComponent(q)}&limit=5`
      );
      const data = await res.json();
      if (data.success && data.data?.length) {
        setSearchResults(data.data);
        setShowResults(true);
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    } catch {
      setSearchResults([]);
      setShowResults(false);
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      if (searchQuery) performSearch(searchQuery);
      else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
      setShowResults(false);
    }
  };

  const handleResultClick = (p) => {
    if (p._id) router.push(`/productDetails?id=${p._id}`);
    else router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    setSearchOpen(false);
    setSearchQuery('');
    setShowResults(false);
  };

  /* ---------------- Logout / helpers ---------------- */
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCartCount(0);
    setWishlistCount(0);
    setUserMenuOpen(false);
    window.dispatchEvent(new Event('cart-update'));
    window.dispatchEvent(new Event('wishlist-update'));
    window.dispatchEvent(new Event('auth-change'));
    toast.success('🎉 Logged out successfully!');
    router.push('/');
  };

 const getDashboardLink = () => {
  if (!user) return '/';
  switch (user.role) {
    case 'super_admin':
    case 'admin':
    case 'moderator': return '/authorize/dashboard';
    case 'call_center_agent': return '/agent/dashboard';
    default: return '/customer/dashboard';
  }
};

const getSettingsLink = () => {
  if (!user) return '/';
  switch (user.role) {
    case 'super_admin':
    case 'admin':
    case 'moderator': return '/authorize/settings';
    case 'call_center_agent': return '/agent/settings';
    default: return '/customer/settings';
  }
};

  const getDisplayName = () =>
    user?.companyName ||
    user?.contactPerson ||
    user?.email?.split('@')[0] ||
    'Toy Lover';

  const getInitials = () => (user ? getDisplayName().charAt(0).toUpperCase() : '🎈');
  const getProfilePicture = () => user?.profilePicture || user?.photoURL || null;

  const isActive = (p) =>
    p === '/' ? pathname === '/' : pathname.startsWith(p);

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Toys', href: '/products', icon: Gift },
    { name: 'Flash Sale', href: '/flash-sale', icon: Flame, badge: 'HOT' },
    { name: 'Blog', href: '/blog', icon: Info },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  if (authLoading) {
    return (
      <div className="fixed top-0 z-50 w-full bg-white">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center px-4">
          <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
          <div className="ml-auto flex gap-3">
            <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
            <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
            <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  /* =============== Shared search UI =============== */
  const DesktopSearch = () => (
    <div className="relative w-full" ref={searchRef}>
      <form onSubmit={handleSearchSubmit} className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search toys, brands, or age..."
          className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-12 text-[12.5px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2f686e] focus:bg-gray-50"
        />
        {searchLoading ? (
          <div className="absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin rounded-full border-2 border-[#2f686e] border-t-transparent" />
        ) : (
          <button
            type="submit"
            aria-label="Submit search"
            className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#3279B7] text-white shadow-sm transition hover:bg-[#DF477F] hover:shadow-md"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
        )}
      </form>

      {showResults && searchResults.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-[9999] mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-2xl">
          {searchResults.map((p) => (
            <button
              key={p._id}
              onClick={() => handleResultClick(p)}
              className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-gray-50 last:border-0"
            >
              {p.images?.[0] ? (
                <img
                  src={p.images[0]?.url || p.images[0]}
                  alt={p.productName || p.name}
                  className="h-12 w-12 rounded-lg bg-gray-100 object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                  <Gift className="h-6 w-6 text-gray-400" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-800">
                  {p.productName || p.name || p.title}
                </p>
                <p className="text-sm font-bold" style={{ color: ACCENT }}>
                  ৳{p.discountPrice || p.regularPrice || p.price}
                </p>
              </div>
            </button>
          ))}
          <button
            onClick={handleSearchSubmit}
            className="w-full border-t border-gray-100 px-4 py-2.5 text-center text-sm font-semibold hover:bg-gray-50"
            style={{ color: ACCENT }}
          >
            View all results for &quot;{searchQuery}&quot; →
          </button>
        </div>
      )}

      {showResults && !searchResults.length && searchQuery && !searchLoading && (
        <div className="absolute left-0 right-0 top-full z-[9999] mt-2 rounded-xl border border-gray-100 bg-white p-4 text-center shadow-xl">
          <p className="text-sm text-gray-500">No products found for &quot;{searchQuery}&quot;</p>
        </div>
      )}
    </div>
  );

  /* =============== Shared right icons (desktop) =============== */
  const RightIcons = () => (
    <div className="flex items-center gap-5">
      <Link
        href="/wishlist"
        aria-label="Wishlist"
        className="group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
      >
        <span className="relative flex h-6 items-center justify-center">
          <Heart className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
          {wishlistCount > 0 && (
            <span
              className="absolute -right-2 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white"
              style={{ backgroundColor: '#3279B7' }}
            >
              {wishlistCount > 9 ? '9+' : wishlistCount}
            </span>
          )}
        </span>
        <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
          Wishlist
        </span>
      </Link>

      <Link
        href="/cart"
        aria-label="Cart"
        className="group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
      >
        <span className="relative flex h-6 items-center justify-center">
          <ShoppingCart className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
          {cartCount > 0 && (
            <span
              className="absolute -right-2 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white"
              style={{ backgroundColor: '#3279B7' }}
            >
              {cartCount > 9 ? '9+' : cartCount}
            </span>
          )}
        </span>
        <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
          Cart
        </span>
      </Link>

      {user ? (
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="group flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
            aria-label="Account"
          >
            <span className="flex h-6 items-center justify-center">
              {getProfilePicture() && !profileImageError ? (
                <img
                  src={getProfilePicture()}
                  alt={getDisplayName()}
                  onError={() => setProfileImageError(true)}
                  className="h-5 w-5 rounded-full border border-[#FFB6C1] object-cover"
                />
              ) : (
                <UserCircle className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
              )}
            </span>
            <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
              Account
            </span>
          </button>
          {userMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
              <div className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                <div className="border-b border-gray-100 bg-gradient-to-r from-[#2f686e] to-[#FFB6C1] px-4 py-3">
                  <p className="truncate text-sm font-semibold text-white">{getDisplayName()}</p>
                  <p className="truncate text-xs text-white/80">{user.email}</p>
                </div>
                <div className="py-1">
                  <Link
                    href={getDashboardLink()}
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <LayoutDashboard className="h-4 w-4" style={{ color: ACCENT }} />
                    Dashboard
                  </Link>
                 <Link
  href={getSettingsLink()}
  onClick={() => setUserMenuOpen(false)}
  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
>
  <Settings className="h-4 w-4" style={{ color: ACCENT }} />
  Settings
</Link>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      logout();
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <Link
          href="/login"
          aria-label="Account"
          className="group flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
        >
          <span className="flex h-6 items-center justify-center">
            <User className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
          </span>
          <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
            Account
          </span>
        </Link>
      )}
    </div>
  );

  /* =============== Nav links (shared) =============== */
  const NavLinks = () => (
    <nav className="flex items-center gap-1">
      {navItems.slice(0, 2).map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${
            isActive(item.href)
              ? 'bg-[#D4EDEE] text-[#2f686e] shadow-sm'
              : 'text-[#2f686e] hover:bg-[#D4EDEE]/60'
          }`}
          style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
        >
          <item.icon className="h-3.5 w-3.5" />
          <span>{item.name}</span>
        </Link>
      ))}

      {/* Categories dropdown */}
      <div className="relative" ref={categoriesRef}>
        <button
          onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${
            categoriesDropdownOpen
              ? 'bg-[#D4EDEE] text-[#2f686e] shadow-sm'
              : 'text-[#2f686e] hover:bg-[#D4EDEE]/60'
          }`}
          style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
        >
          <Grid3x3 className="h-3.5 w-3.5" />
          <span>Categories</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform ${categoriesDropdownOpen ? 'rotate-180' : ''}`}
          />
        </button>

                  {categoriesDropdownOpen && (
          <>
            <div className=" fixed inset-0 z-40" onClick={() => setCategoriesDropdownOpen(false)} />
            <div className="absolute left-0 top-[calc(100%+2px)] z-50 w-[320px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.10)]">
              {/* Header */}
              <div className="border-b border-gray-100 bg-white px-4 py-2.5 ">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Shop by Category
                </p>
              </div>

              {/* List */}
              {categoriesLoading ? (
                <div className="px-5 py-10 text-center">
                  <div className="mx-auto h-7 w-7 animate-spin rounded-full border-[3px] border-[#2f686e] border-t-transparent" />
                  <p className="mt-3 text-xs text-gray-400">Loading...</p>
                </div>
              ) : categories.length ? (
                <div className="max-h-[360px] overflow-y-auto py-1">
                  {categories.map((c) => (
                    <Link
                      key={c._id}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCategoriesDropdownOpen(false);
                        window.location.href = `/products?category=${c._id}`;
                      }}
                      className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[#F4FAFA]"
                    >
                      <CategoryThumb category={c} size="sm" />
                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-gray-700 group-hover:text-[#2f686e]">
                        {c.name}
                      </span>
                      <span className="text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="px-5 py-10 text-center text-sm text-gray-400">
                  No categories found
                </div>
              )}

              {/* Footer */}
              <div className="border-t border-gray-100 bg-gray-50 px-3 py-2">
                <Link
                  href="/products"
                  onClick={() => setCategoriesDropdownOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold text-[#2f686e] transition hover:bg-white"
                >
                  Browse all products
                  <span>→</span>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {navItems.slice(2).map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${
            isActive(item.href)
              ? 'bg-[#D4EDEE] text-[#2f686e] shadow-sm'
              : 'text-[#2f686e] hover:bg-[#D4EDEE]/60'
          }`}
          style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
        >
          <item.icon className="h-3.5 w-3.5" />
          <span>{item.name}</span>
          {item.badge && (
            <span className="ml-1 rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
              {item.badge}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
    
         {/* =========================================================
          DESKTOP HEADER — ONE shared logo spanning both rows
          Row 1 (44px): [ logo col 150 ][ search centered ][ icons ]
          Row 2 (56px): [ logo col 150 ][    nav centered        ]
      ========================================================= */}
      <header
        className={`relative z-40 hidden w-full bg-white lg:block transition-all duration-300 -mt-16 ${
          scrolled ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
          <div className="flex">
            {/* === SHARED LOGO COLUMN (spans both rows) — bigger === */}
            <div className="flex w-[150px] shrink-0 items-center justify-center border-r border-gray-100">
              <Logo className="h-[96px] w-[144px]" />
            </div>

            {/* === RIGHT SIDE: two stacked rows === */}
            <div className="flex-1">
              {/* Row 1: search + icons — shorter (44px) */}
              <div className="flex h-[44px] items-center gap-6 border-b border-gray-100 pl-6 pr-0">
                <div className="mx-auto w-full max-w-[560px]">
                  <DesktopSearch />
                </div>
                <div className="shrink-0">
                  <RightIcons />
                </div>
              </div>

              {/* Row 2: nav centered — taller (56px) */}
              <div className="flex h-[56px] items-center justify-center pl-6">
                <NavLinks />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          STICKY NAVBAR (after scroll): logo | nav | icons — 48px
      ========================================================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-50 hidden border-b border-gray-100 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 lg:block ${
          scrolled ? 'translate-y-0 opacity-100' : '-translate-y-full pointer-events-none opacity-0'
        }`}
      >
        <div className="mx-auto flex h-[48px] max-w-[1600px] items-center gap-4 px-4 lg:px-8">
          <Logo className="h-[42px] w-[94px] shrink-0" />
          <div className="flex flex-1 justify-center">
            <NavLinks />
          </div>
          <div className="shrink-0">
            <RightIcons />
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE HEADER — 52px
      ========================================================= */}
      <header
        className={`relative z-40 block w-full bg-white lg:hidden transition-all duration-300 ${
          scrolled ? 'fixed left-0 right-0 top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.04)]' : ''
        }`}
      >
        <div className="flex h-[52px] items-center px-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#2f686e] hover:bg-gray-100"
            >
              <Menu size={18} />
            </button>
            <Link href="/" className="flex items-center pl-1">
              <div className="h-7 w-20 overflow-hidden">
                <img
                  src="/Images/favicon-ico.png"
                  alt="ToyMart"
                  className="h-full w-full object-contain"
                />
              </div>
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <Search size={16} style={{ color: ACCENT }} />
            </button>
            <Link href="/wishlist" className="relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100">
              <Heart size={16} style={{ color: ACCENT }} />
              {wishlistCount > 0 && (
                <span
                  className="absolute right-0 top-1 flex h-[13px] min-w-[13px] items-center justify-center rounded-full px-1 text-[8px] font-bold text-white shadow-sm ring-1 ring-white"
                  style={{ backgroundColor: '#3279B7' }}
                >
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100">
              <ShoppingCart size={16} style={{ color: ACCENT }} />
              {cartCount > 0 && (
                <span
                  className="absolute right-0 top-1 flex h-[13px] min-w-[13px] items-center justify-center rounded-full px-1 text-[8px] font-bold text-white shadow-sm ring-1 ring-white"
                  style={{ backgroundColor: '#3279B7' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <Link href={getDashboardLink()} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100">
                {getProfilePicture() && !profileImageError ? (
                  <img
                    src={getProfilePicture()}
                    alt={getDisplayName()}
                    onError={() => setProfileImageError(true)}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle size={16} style={{ color: ACCENT }} />
                )}
              </Link>
            ) : (
              <Link href="/login" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100">
                <User size={16} style={{ color: ACCENT }} />
              </Link>
            )}
          </div>
        </div>

        {/* Mobile search dropdown */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white p-3" ref={mobileSearchRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search toys, brands, or age..."
                autoFocus
                className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-20 text-sm outline-none focus:border-[#2f686e] focus:bg-gray-50"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                  setShowResults(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
              >
                Cancel
              </button>
            </form>

            {showResults && searchResults.length > 0 && (
              <div className="mt-3 max-h-60 overflow-y-auto rounded-xl bg-white shadow-lg">
                {searchResults.slice(0, 5).map((p) => (
                  <button
                    key={p._id}
                    onClick={() => handleResultClick(p)}
                    className="flex w-full items-center gap-3 border-b border-gray-100 px-3 py-2.5 text-left hover:bg-gray-50 last:border-0"
                  >
                    {p.images?.[0] ? (
                      <img
                        src={p.images[0]?.url || p.images[0]}
                        alt={p.productName}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                        <Gift className="h-5 w-5 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium">{p.productName || p.name}</p>
                      <p className="text-xs font-bold" style={{ color: ACCENT }}>
                        ৳{p.discountPrice || p.regularPrice || p.price}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      {/* =========================================================
          MOBILE SIDEBAR MENU
      ========================================================= */}
      <div className={`fixed inset-0 z-[100] lg:hidden ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-gray-100 p-4">
              <div className="h-9 w-24">
                <img src="https://i.ibb.co.com/DPz8BcQm/favicon-ico.png" alt="ToyMart" className="h-full w-full object-contain" />
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {user && (
                <div className="mx-4 mb-4 rounded-xl bg-gradient-to-r from-[#2f686e]/10 to-[#FFB6C1]/10 p-3">
                  <div className="flex items-center gap-3">
                    {getProfilePicture() && !profileImageError ? (
                      <img
                        src={getProfilePicture()}
                        alt={getDisplayName()}
                        className="h-10 w-10 rounded-full border-2 border-[#2f686e] object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f686e] font-bold text-white">
                        {getInitials()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-gray-800">{getDisplayName()}</p>
                      <p className="truncate text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1 px-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive(item.href) ? 'bg-[#2f686e] text-white' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          isActive(item.href) ? 'bg-white text-[#2f686e]' : 'bg-[#3279B7] text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}

                <div>
                  <button
                    onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                      mobileCategoriesOpen ? 'bg-[#D4EDEE] text-[#2f686e]' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Grid3x3 className="h-5 w-5" />
                      <span>Categories</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileCategoriesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                                      {mobileCategoriesOpen && (
                    <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-[#D4EDEE] pl-2.5">
                      {categoriesLoading ? (
                        <div className="px-3 py-4 text-center">
                          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#2f686e] border-t-transparent" />
                        </div>
                      ) : (
                        categories.map((c) => (
                          <Link
                            key={c._id}
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsMenuOpen(false);
                              setMobileCategoriesOpen(false);
                              window.location.href = `/products?category=${c._id}`;
                            }}
                            className="group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-[#F4FAFA]"
                          >
                            <CategoryThumb category={c} size="sm" />
                            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-gray-700 group-hover:text-[#2f686e]">
                              {c.name}
                            </span>
                            <span className="text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
                              →
                            </span>
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="mx-4 my-4 h-px bg-gray-200" />

                         {/* Auth Buttons */}
              {!user ? (
                <div className="space-y-2 px-4">
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
                  >
                    <User className="w-4 h-4" />
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold bg-[#2f686e] text-white shadow-md hover:bg-[#3A7A80] transition-all"
                  >
                    <UserCircle className="w-4 h-4" />
                    Register
                  </Link>
                </div>
              ) : (
                <div className="space-y-2 px-4">
                  <Link
                    href={getDashboardLink()}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <Link
                    href={getSettingsLink()}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                  <button
                    onClick={() => { setIsMenuOpen(false); logout(); }}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold bg-red-500 text-white hover:bg-red-600 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Spacer: mobile 52 / desktop 48+40=88 */}
           {/* Spacer: mobile 52 / desktop 44+56=100 */}
      {/* <div className="h-[52px] lg:h-[100px]" aria-hidden="true" /> */}
    </>
  );
}