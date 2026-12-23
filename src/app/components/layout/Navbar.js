

// 'use client';

// import Link from 'next/link';
// import { useState, useEffect, useRef } from 'react';
// import { usePathname, useRouter } from 'next/navigation';
// import {
//   ChevronDown,
//   LogOut,
//   Settings,
//   User,
//   LayoutDashboard,
//   ShoppingCart,
//   Search,
//   X,
//   Gift,
//   Flame,
//   Home,
//   Info,
//   Phone,
//   Menu,
//   UserCircle,
//   Heart,
//   Grid3x3,
//   Package,
//   Zap,
//   MapPin,
//   Store,
//   Truck,
//   Sparkles,
//   Flower2,
//   ShoppingBag,
// } from 'lucide-react';
// import { toast } from 'sonner';
// import CartSidebar from '../CartSidebar';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
// const ACCENT = '#2f686e';

// // ============================================================
// // ICON MAP — maps backend `icon` string to a Lucide component
// // ============================================================
// const ICON_MAP = {
//   Home,
//   Gift,
//   Flame,
//   Info,
//   Phone,
//   Package,
//   User,
//   Heart,
//   Sparkles,
//   Flower2,
//   ShoppingBag,
//   Truck,
//   Store,
//   Zap,
//   MapPin,
//   Grid3x3,
// };

// const getIcon = (name) => ICON_MAP[name] || Package;

// // ============================================================
// // DEFAULT FALLBACK NAV ITEMS (used if API fails)
// // ============================================================
// const FALLBACK_NAV_ITEMS = [
//   { id: 'home', name: 'Home', href: '/', type: 'link', icon: 'Home', order: 0 },
//   { id: 'toys', name: 'Toys', href: '/products', type: 'link', icon: 'Gift', order: 1 },
//   {
//     id: 'categories',
//     name: 'Categories',
//     type: 'dropdown',
//     icon: 'Grid3x3',
//     order: 2,
//     dropdownConfig: { enabled: true, showAllCategories: true, selectedCategoryIds: [] },
//     dropdownCategories: [],
//   },
//   {
//     id: 'flash',
//     name: 'Flash Sale',
//     href: '/flash-sale',
//     type: 'link',
//     icon: 'Flame',
//     badge: 'HOT',
//     order: 3,
//   },
//   { id: 'blog', name: 'Blog', href: '/blog', type: 'link', icon: 'Info', order: 4 },
//   { id: 'about', name: 'About', href: '/about', type: 'link', icon: 'Info', order: 5 },
//   { id: 'contact', name: 'Contact', href: '/contact', type: 'link', icon: 'Phone', order: 6 },
// ];

// const FALLBACK_PHRASES = [
//   'Search toys, brands, or age...',
//   'Search "RC cars"...',
//   'Search "soft toys"...',
//   'Search "STEM kits"...',
//   'Search "puzzles"...',
//   'Search by brand...',
// ];

// // ============================================================
// // LOGO
// // ============================================================
// function Logo({ className = '', logo }) {
//   if (logo?.logoUrl) {
//     return (
//       <Link href="/" className={`flex items-center justify-center ${className}`}>
//         <img
//           src={logo.logoUrl}
//           alt={logo.text || 'Brand'}
//           className="h-full w-full object-contain transition-transform hover:scale-105"
//         />
//       </Link>
//     );
//   }

//   const Icon = getIcon(logo?.icon || 'Flower2');
//   return (
//     <Link
//       href="/"
//       className={`flex items-center justify-center gap-2 ${className}`}
//     >
//       <Icon className="h-7 w-7 text-[#2f686e]" />
//       <span className="text-lg font-bold leading-none text-[#2f686e]">
//         {logo?.text || 'TOY Mart'}
//         {logo?.highlightText && (
//           <span className="ml-1 text-[#3279B7]">{logo.highlightText}</span>
//         )}
//       </span>
//     </Link>
//   );
// }

// // ============================================================
// // CATEGORY THUMB
// // ============================================================
// function CategoryThumb({ category, size = 'md' }) {
//   const [errored, setErrored] = useState(false);
//   const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
//   const src =
//     category?.image?.url ||
//     category?.image ||
//     category?.thumbnail ||
//     category?.coverImage ||
//     null;

//   const PALETTE = ['#2f686e', '#3279B7', '#7C3AED', '#0891B2', '#EA580C', '#16A34A'];
//   const color = PALETTE[(category?.name?.charCodeAt(0) || 0) % PALETTE.length];

//   if (src && !errored) {
//     return (
//       <img
//         src={src}
//         alt={category.name}
//         loading="lazy"
//         onError={() => setErrored(true)}
//         className={`${dim} shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover`}
//       />
//     );
//   }

//   return (
//     <div
//       className={`${dim} flex shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white`}
//       style={{ backgroundColor: color }}
//     >
//       {category?.name?.charAt(0)?.toUpperCase() || '?'}
//     </div>
//   );
// }

// // ============================================================
// // TYPEWRITER INPUT
// // ============================================================
// function TypewriterInput({
//   value,
//   onChange,
//   onSubmit,
//   phrases = FALLBACK_PHRASES,
//   typeSpeed = 60,
//   deleteSpeed = 30,
//   pauseMs = 1500,
//   className = '',
//   inputRef,
//   autoFocus = false,
//   showCancel = false,
//   onCancel = null,
// }) {
//   const [placeholder, setPlaceholder] = useState(phrases[0] || '');
//   const [phraseIndex, setPhraseIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(phrases[0]?.length || 0);
//   const [isDeleting, setIsDeleting] = useState(false);

//   useEffect(() => {
//     // Reset the animation if the phrase list changes
//     setPhraseIndex(0);
//     setCharIndex(phrases[0]?.length || 0);
//     setIsDeleting(false);
//     setPlaceholder(phrases[0] || '');
//   }, [phrases]);

//   useEffect(() => {
//     if (value) return;

//     const current = phrases[phraseIndex] || '';
//     let delay = isDeleting ? deleteSpeed : typeSpeed;

//     if (!isDeleting && charIndex === current.length) {
//       delay = pauseMs;
//       const t = setTimeout(() => setIsDeleting(true), delay);
//       return () => clearTimeout(t);
//     }

//     if (isDeleting && charIndex === 0) {
//       const t = setTimeout(() => {
//         setIsDeleting(false);
//         setPhraseIndex((i) => (i + 1) % phrases.length);
//         setCharIndex(0);
//       }, 300);
//       return () => clearTimeout(t);
//     }

//     const t = setTimeout(() => {
//       setCharIndex((c) => c + (isDeleting ? -1 : 1));
//     }, delay);

//     return () => clearTimeout(t);
//   }, [charIndex, isDeleting, phraseIndex, value, phrases, typeSpeed, deleteSpeed, pauseMs]);

//   useEffect(() => {
//     if (!value) {
//       const current = phrases[phraseIndex] || '';
//       setPlaceholder(current.slice(0, charIndex));
//     }
//   }, [charIndex, phraseIndex, value, phrases]);

//   return (
//     <form onSubmit={onSubmit} className="relative">
//       <input
//         ref={inputRef}
//         type="text"
//         value={value}
//         onChange={onChange}
//         placeholder={value ? '' : placeholder}
//         autoFocus={autoFocus}
//         className={className}
//       />
//       {showCancel && (
//         <button
//           type="button"
//           onClick={onCancel}
//           className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
//         >
//           Cancel
//         </button>
//       )}
//     </form>
//   );
// }

// // ============================================================
// // DESKTOP SEARCH
// // ============================================================
// function DesktopSearch({
//   searchRef,
//   searchQuery,
//   setSearchQuery,
//   searchLoading,
//   showResults,
//   searchResults,
//   handleSearchSubmit,
//   handleResultClick,
//   searchPhrases,
// }) {
//   return (
//     <div className="relative w-full" ref={searchRef}>
//       <TypewriterInput
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         onSubmit={handleSearchSubmit}
//         phrases={searchPhrases}
//         className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-12 text-[12.5px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2f686e] focus:bg-gray-50"
//       />

//       {searchLoading ? (
//         <div className="absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin rounded-full border-2 border-[#2f686e] border-t-transparent" />
//       ) : (
//         <button
//           type="submit"
//           aria-label="Submit search"
//           onClick={handleSearchSubmit}
//           className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#3279B7] text-white shadow-sm transition hover:bg-[#DF477F] hover:shadow-md"
//         >
//           <Search className="h-3.5 w-3.5" />
//         </button>
//       )}

//       {showResults && searchResults.length > 0 && (
//         <div className="absolute left-0 right-0 top-full z-[9999] mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-2xl">
//           {searchResults.map((p) => (
//             <button
//               key={p._id}
//               onClick={() => handleResultClick(p)}
//               className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-gray-50 last:border-0"
//             >
//               {p.images?.[0] ? (
//                 <img
//                   src={p.images[0]?.url || p.images[0]}
//                   alt={p.productName || p.name}
//                   className="h-12 w-12 rounded-lg bg-gray-100 object-cover"
//                 />
//               ) : (
//                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
//                   <Gift className="h-6 w-6 text-gray-400" />
//                 </div>
//               )}
//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-sm font-medium text-gray-800">
//                   {p.productName || p.name || p.title}
//                 </p>
//                 <p className="text-sm font-bold" style={{ color: ACCENT }}>
//                   ৳{p.discountPrice || p.regularPrice || p.price}
//                 </p>
//               </div>
//             </button>
//           ))}
//           <button
//             onClick={handleSearchSubmit}
//             className="w-full border-t border-gray-100 px-4 py-2.5 text-center text-sm font-semibold hover:bg-gray-50"
//             style={{ color: ACCENT }}
//           >
//             View all results for &quot;{searchQuery}&quot; →
//           </button>
//         </div>
//       )}

//       {showResults && !searchResults.length && searchQuery && !searchLoading && (
//         <div className="absolute left-0 right-0 top-full z-[9999] mt-2 rounded-xl border border-gray-100 bg-white p-4 text-center shadow-xl">
//           <p className="text-sm text-gray-500">
//             No products found for &quot;{searchQuery}&quot;
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// // ============================================================
// // RIGHT ICONS
// // ============================================================
// function RightIcons({
//   user,
//   userMenuOpen,
//   setUserMenuOpen,
//   cartCount,
//   wishlistCount,
//   getProfilePicture,
//   getDisplayName,
//   getDashboardLink,
//   getSettingsLink,
//   profileImageError,
//   setProfileImageError,
//   logout,
//   onOpenCart,
//   scrolled,
// }) {
//   return (
//     <div className="flex items-center gap-5">
//       <Link
//         href="/wishlist"
//         aria-label="Wishlist"
//         className={`group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition-all duration-300 hover:-translate-y-0.5 ${
//           scrolled ? 'pointer-events-none hidden opacity-0' : 'opacity-100'
//         }`}
//       >
//         <span className="relative flex h-6 items-center justify-center">
//           <Heart className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
//           {wishlistCount > 0 && (
//             <span
//               className="absolute -right-2 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white"
//               style={{ backgroundColor: '#3279B7' }}
//             >
//               {wishlistCount > 9 ? '9+' : wishlistCount}
//             </span>
//           )}
//         </span>
//         <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
//           Wishlist
//         </span>
//       </Link>

//       <Link
//         href="/track-order"
//         aria-label="Track Order"
//         className={`group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition-all duration-300 hover:-translate-y-0.5 ${
//           scrolled ? 'pointer-events-none hidden opacity-0' : 'opacity-100'
//         }`}
//       >
//         <span className="relative flex h-6 items-center justify-center">
//           <Package className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
//         </span>
//         <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
//           Track Order
//         </span>
//       </Link>

//       <button
//         type="button"
//         onClick={onOpenCart}
//         aria-label="Cart"
//         className="group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
//       >
//         <span className="relative flex h-6 items-center justify-center">
//           <ShoppingCart className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
//           {cartCount > 0 && (
//             <span
//               className="absolute -right-2 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white"
//               style={{ backgroundColor: '#3279B7' }}
//             >
//               {cartCount > 9 ? '9+' : cartCount}
//             </span>
//           )}
//         </span>
//         <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
//           Cart
//         </span>
//       </button>

//       {user ? (
//         <div className="relative">
//           <button
//             onClick={() => setUserMenuOpen(!userMenuOpen)}
//             className="group flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
//             aria-label="Account"
//           >
//             <span className="flex h-6 items-center justify-center">
//               {getProfilePicture() && !profileImageError ? (
//                 <img
//                   src={getProfilePicture()}
//                   alt={getDisplayName()}
//                   onError={() => setProfileImageError(true)}
//                   className="h-5 w-5 rounded-full border border-[#FFB6C1] object-cover"
//                 />
//               ) : (
//                 <UserCircle className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
//               )}
//             </span>
//             <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
//               Account
//             </span>
//           </button>
//           {userMenuOpen && (
//             <>
//               <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
//               <div className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
//                 <div className="border-b border-gray-100 bg-gradient-to-r from-[#3279B7] to-[#2F686E] px-4 py-3">
//                   <p className="truncate text-sm font-semibold text-white">{getDisplayName()}</p>
//                   <p className="truncate text-xs text-white/80">{user.email}</p>
//                 </div>
//                 <div className="py-1">
//                   <Link
//                     href={getDashboardLink()}
//                     onClick={() => setUserMenuOpen(false)}
//                     className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
//                   >
//                     <LayoutDashboard className="h-4 w-4" style={{ color: ACCENT }} />
//                     Dashboard
//                   </Link>
//                   <Link
//                     href={getSettingsLink()}
//                     onClick={() => setUserMenuOpen(false)}
//                     className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
//                   >
//                     <Settings className="h-4 w-4" style={{ color: ACCENT }} />
//                     Settings
//                   </Link>
//                   <div className="my-1 border-t border-gray-100" />
//                   <button
//                     onClick={() => {
//                       setUserMenuOpen(false);
//                       logout();
//                     }}
//                     className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
//                   >
//                     <LogOut className="h-4 w-4" />
//                     Logout
//                   </button>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       ) : (
//         <Link
//           href="/login"
//           aria-label="Account"
//           className="group flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition hover:-translate-y-0.5"
//         >
//           <span className="flex h-6 items-center justify-center">
//             <User className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
//           </span>
//           <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
//             Account
//           </span>
//         </Link>
//       )}
//     </div>
//   );
// }

// // ============================================================
// // NAV LINKS — RENDER FROM BACKEND ITEMS
// // ============================================================
// function NavLinks({
//   items,
//   isActive,
//   openDropdownId,
//   setOpenDropdownId,
//   dropdownRef,
//   router,
// }) {
//   const linkClass = (active) =>
//     `relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${
//       active
//         ? 'bg-[#D4EDEE] text-[#2f686e] shadow-sm'
//         : 'text-[#2f686e] hover:bg-[#D4EDEE]/60'
//     }`;

//   return (
//     <nav className="flex items-center gap-1">
//       {items.map((item) => {
//         const Icon = getIcon(item.icon);
//         const isDropdown = item.type === 'dropdown';
//         const dropdownCfg = item.dropdownConfig || {};
//         const dropdownCategories = item.dropdownCategories || [];

//         if (isDropdown) {
//           // Hide entirely if disabled
//           if (dropdownCfg.enabled === false) return null;
//           const open = openDropdownId === item.id;

//           return (
//             <div key={item.id} className="relative" ref={dropdownRef}>
//               <button
//                 onClick={() => setOpenDropdownId(open ? null : item.id)}
//                 className={linkClass(open)}
//                 style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
//               >
//                 <Icon className="h-3.5 w-3.5" />
//                 <span>{item.name}</span>
//                 {item.badge && (
//                   <span className="ml-1 rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
//                     {item.badge}
//                   </span>
//                 )}
//                 <ChevronDown
//                   className={`h-3 w-3 transition-transform ${
//                     open ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>

//               {open && (
//                 <>
//                   <div
//                     className="fixed inset-0 z-40"
//                     onClick={() => setOpenDropdownId(null)}
//                   />
//                   <div className="absolute left-0 top-[calc(100%+2px)] z-50 w-[320px] overflow-hidden rounded-sm border border-gray-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.10)]">
//                     <div className="border-b border-gray-100 bg-white px-4 py-2.5">
//                       <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
//                         Shop by {item.name}
//                       </p>
//                     </div>

//                     {dropdownCategories.length ? (
//                       <div className="max-h-[360px] overflow-y-auto py-1">
//                         {dropdownCategories.map((c) => (
//                           <Link
//                             key={c._id}
//                             href={`/products?category=${c._id}`}
//                             onClick={(event) => {
//                               event.preventDefault();
//                               setOpenDropdownId(null);
//                               window.location.assign(`/products?category=${encodeURIComponent(c._id)}`);
//                             }}
//                             className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[#F4FAFA]"
//                           >
//                             <CategoryThumb category={c} size="sm" />
//                             <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-gray-700 group-hover:text-[#2f686e]">
//                               {c.name}
//                             </span>
//                             <span className="text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
//                               →
//                             </span>
//                           </Link>
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="px-5 py-10 text-center text-sm text-gray-400">
//                         No categories available
//                       </div>
//                     )}

//                     <div className="border-t border-gray-100 bg-gray-50 px-3 py-2">
//                       <Link
//                         href="/products"
//                         onClick={() => setOpenDropdownId(null)}
//                         className="flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold text-[#2f686e] transition hover:bg-white"
//                       >
//                         Browse all products
//                         <span>→</span>
//                       </Link>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           );
//         }

//         // Normal link / category link
//         return (
//           <Link
//             key={item.id}
//             href={item.href || '/products'}
//             className={linkClass(isActive(item.href || '/'))}
//             style={{ fontFamily: "'Comic Neue', 'Poppins', sans-serif" }}
//           >
//             <Icon className="h-3.5 w-3.5" />
//             <span>{item.name}</span>
//             {item.badge && (
//               <span className="ml-1 rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
//                 {item.badge}
//               </span>
//             )}
//           </Link>
//         );
//       })}
//     </nav>
//   );
// }

// // ============================================================
// // MAIN NAVBAR
// // ============================================================
// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchResults, setSearchResults] = useState([]);
//   const [searchLoading, setSearchLoading] = useState(false);
//   const [showResults, setShowResults] = useState(false);
//   const [user, setUser] = useState(null);
//   const [cartCount, setCartCount] = useState(0);
//   const [wishlistCount, setWishlistCount] = useState(0);
//   const [authLoading, setAuthLoading] = useState(true);
//   const [scrolled, setScrolled] = useState(false);
//   const [profileImageError, setProfileImageError] = useState(false);
//   const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // Backend-driven navbar config
//   const [navConfig, setNavConfig] = useState({
//     items: FALLBACK_NAV_ITEMS,
//     logo: { text: 'TOY Mart', highlightText: 'Mart', icon: 'Flower2', logoUrl: '' },
//     searchPlaceholders: FALLBACK_PHRASES,
//   });

//   const [openDropdownId, setOpenDropdownId] = useState(null);

//   const searchRef = useRef(null);
//   const mobileSearchRef = useRef(null);
//   const dropdownRef = useRef(null);
//   const pathname = usePathname();
//   const router = useRouter();

//   /* ---------------- Fetch navbar config ---------------- */
//   useEffect(() => {
//     let cancelled = false;
//     const fetchNavbar = async () => {
//       try {
//         const res = await fetch(`${API_URL}/api/navbar`);
//         const data = await res.json();
//         if (cancelled) return;

//         if (data.success && data.data) {
//           const items = (data.data.items || [])
//             .filter((i) => i.isActive !== false)
//             .sort((a, b) => (a.order || 0) - (b.order || 0));

//           setNavConfig({
//             items: items.length ? items : FALLBACK_NAV_ITEMS,
//             logo: data.data.logo || {
//               text: 'TOY Mart',
//               highlightText: 'Mart',
//               icon: 'Flower2',
//               logoUrl: '',
//             },
//             searchPlaceholders:
//               Array.isArray(data.data.searchPlaceholders) &&
//               data.data.searchPlaceholders.length > 0
//                 ? data.data.searchPlaceholders
//                 : FALLBACK_PHRASES,
//           });
//         }
//       } catch (e) {
//         console.error('Error fetching navbar:', e);
//         // Keep fallback in place
//       }
//     };

//     fetchNavbar();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   /* ---------------- Outside clicks ---------------- */
//   useEffect(() => {
//     const handler = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target))
//         setOpenDropdownId(null);
//       if (searchRef.current && !searchRef.current.contains(e.target))
//         setShowResults(false);
//       if (
//         mobileSearchRef.current &&
//         !mobileSearchRef.current.contains(e.target)
//       )
//         setShowResults(false);
//     };
//     document.addEventListener('mousedown', handler);
//     return () => document.removeEventListener('mousedown', handler);
//   }, []);

//   /* ---------------- Scroll ---------------- */
//   useEffect(() => {
//     let ticking = false;
//     const onScroll = () => {
//       if (!ticking) {
//         requestAnimationFrame(() => {
//           setScrolled(window.scrollY > 40);
//           ticking = false;
//         });
//         ticking = true;
//       }
//     };
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   /* ---------------- Body scroll lock ---------------- */
//   useEffect(() => {
//     document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
//     if (!isMenuOpen) setMobileCategoriesOpen(false);
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [isMenuOpen]);

//   /* ---------------- User / Cart / Wishlist ---------------- */
//   const checkUserState = () => {
//     if (typeof window === 'undefined') return;
//     const raw = localStorage.getItem('user');
//     if (raw) {
//       try {
//         setUser(JSON.parse(raw));
//         setProfileImageError(false);
//       } catch {
//         setUser(null);
//       }
//     } else setUser(null);
//     setAuthLoading(false);
//   };

//   const fetchCartCount = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const headers = {};
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else {
//         const sid = localStorage.getItem('cartSessionId');
//         if (sid) headers['x-session-id'] = sid;
//       }
//       const res = await fetch(`${API_URL}/api/cart`, { headers });
//       if (res.ok) {
//         const data = await res.json();
//         setCartCount(data.data?.totalItems || 0);
//       } else setCartCount(0);
//     } catch {
//       setCartCount(0);
//     }
//   };

//   const fetchWishlistCount = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const headers = {};
//       if (token) headers['Authorization'] = `Bearer ${token}`;
//       else {
//         const sid = localStorage.getItem('wishlistSessionId');
//         if (sid) headers['x-session-id'] = sid;
//         else {
//           setWishlistCount(0);
//           return;
//         }
//       }
//       const res = await fetch(`${API_URL}/api/wishlist`, { headers });
//       if (res.ok) {
//         const data = await res.json();
//         setWishlistCount(data.data?.totalItems || 0);
//       } else setWishlistCount(0);
//     } catch {
//       setWishlistCount(0);
//     }
//   };

//   useEffect(() => {
//     checkUserState();
//     fetchCartCount();
//     fetchWishlistCount();
//     const auth = () => {
//       checkUserState();
//       fetchCartCount();
//       fetchWishlistCount();
//     };
//     window.addEventListener('auth-change', auth);
//     window.addEventListener('focus', auth);
//     window.addEventListener('cart-update', fetchCartCount);
//     window.addEventListener('wishlist-update', fetchWishlistCount);
//     return () => {
//       window.removeEventListener('auth-change', auth);
//       window.removeEventListener('focus', auth);
//       window.removeEventListener('cart-update', fetchCartCount);
//       window.removeEventListener('wishlist-update', fetchWishlistCount);
//     };
//   }, []);

//   useEffect(() => {
//     fetchCartCount();
//     fetchWishlistCount();
//   }, [pathname]);

//   /* ---------------- Search ---------------- */
//   const performSearch = async (q) => {
//     if (!q.trim()) {
//       setSearchResults([]);
//       setShowResults(false);
//       return;
//     }
//     setSearchLoading(true);
//     try {
//       const res = await fetch(
//         `${API_URL}/api/products?search=${encodeURIComponent(q)}&limit=5`
//       );
//       const data = await res.json();
//       if (data.success && data.data?.length) {
//         setSearchResults(data.data);
//         setShowResults(true);
//       } else {
//         setSearchResults([]);
//         setShowResults(false);
//       }
//     } catch {
//       setSearchResults([]);
//       setShowResults(false);
//     } finally {
//       setSearchLoading(false);
//     }
//   };

//   useEffect(() => {
//     const t = setTimeout(() => {
//       if (searchQuery) performSearch(searchQuery);
//       else {
//         setSearchResults([]);
//         setShowResults(false);
//       }
//     }, 300);
//     return () => clearTimeout(t);
//   }, [searchQuery]);

//   const handleSearchSubmit = (e) => {
//     if (e && e.preventDefault) e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
//       setSearchOpen(false);
//       setSearchQuery('');
//       setShowResults(false);
//     }
//   };

//   const handleResultClick = (p) => {
//     const identifier = p.slug || p._id;
//     if (identifier) {
//       router.push(`/product/${identifier}`);
//     } else {
//       router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
//     }
//     setSearchOpen(false);
//     setSearchQuery('');
//     setShowResults(false);
//   };

//   /* ---------------- Logout / helpers ---------------- */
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
//     toast.success('🎉 Logged out successfully!');
//     router.push('/');
//   };

//   const getDashboardLink = () => {
//     if (!user) return '/';
//     switch (user.role) {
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

//   const getSettingsLink = () => {
//     if (!user) return '/';
//     switch (user.role) {
//       case 'super_admin':
//       case 'admin':
//       case 'moderator':
//         return '/authorize/settings';
//       case 'call_center_agent':
//         return '/agent/settings';
//       default:
//         return '/customer/settings';
//     }
//   };

//   const getDisplayName = () =>
//     user?.companyName ||
//     user?.contactPerson ||
//     user?.email?.split('@')[0] ||
//     'Toy Lover';

//   const getInitials = () =>
//     user ? getDisplayName().charAt(0).toUpperCase() : '🎈';
//   const getProfilePicture = () =>
//     user?.profilePicture || user?.photoURL || null;

//   const isActive = (p) =>
//     p === '/' ? pathname === '/' : pathname.startsWith(p);

//   if (authLoading) {
//     return (
//       <div className="fixed top-0 z-50 w-full bg-white">
//         <div className="mx-auto flex h-16 max-w-[1600px] items-center px-4">
//           <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
//           <div className="ml-auto flex gap-3">
//             <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
//             <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
//             <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* ---------------- Props bundles ---------------- */
//   const rightIconsProps = {
//     user,
//     userMenuOpen,
//     setUserMenuOpen,
//     cartCount,
//     wishlistCount,
//     getProfilePicture,
//     getDisplayName,
//     getDashboardLink,
//     getSettingsLink,
//     profileImageError,
//     setProfileImageError,
//     logout,
//     onOpenCart: () => setIsCartOpen(true),
//     scrolled,
//   };

//   const navLinksProps = {
//     items: navConfig.items,
//     isActive,
//     openDropdownId,
//     setOpenDropdownId,
//     dropdownRef,
//     router,
//   };

//   const desktopSearchProps = {
//     searchRef,
//     searchQuery,
//     setSearchQuery,
//     searchLoading,
//     showResults,
//     searchResults,
//     handleSearchSubmit,
//     handleResultClick,
//     searchPhrases: navConfig.searchPlaceholders,
//   };

//   return (
//     <>
//       {/* =========================================================
//           DESKTOP HEADER
//       ========================================================= */}
//       <header
//         className={`relative z-40 hidden w-full bg-white lg:block transition-all duration-300  md:-mt-16 ${
//           scrolled ? 'pointer-events-none opacity-0' : 'opacity-100'
//         }`}
//       >
//         <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
//           <div className="flex">
//             <div className="flex w-[150px] shrink-0 items-center justify-center border-r border-gray-100">
//               <Logo className="h-[96px] w-[144px]" logo={navConfig.logo} />
//             </div>

//             <div className="flex-1">
//               <div className="flex h-[44px] items-center gap-6 border-b border-gray-100 pl-6 pr-0">
//                 <div className="mx-auto w-full max-w-[560px]">
//                   <DesktopSearch {...desktopSearchProps} />
//                 </div>
//                 <div className="shrink-0">
//                   <RightIcons {...rightIconsProps} />
//                 </div>
//               </div>

//               <div className="flex h-[56px] items-center justify-center pl-6">
//                 <NavLinks {...navLinksProps} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* =========================================================
//           STICKY NAVBAR
//       ========================================================= */}
//       <div
//         className={`fixed left-0 right-0 top-0 z-50 hidden border-b border-gray-100 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 lg:block ${
//           scrolled
//             ? 'translate-y-0 opacity-100'
//             : '-translate-y-full pointer-events-none opacity-0'
//         }`}
//       >
//         <div className="mx-auto flex h-[48px] max-w-[1600px] items-center gap-4 px-4 lg:px-8">
//           <Logo className="h-[42px] w-[94px] shrink-0" logo={navConfig.logo} />
//           <div className="flex flex-1 justify-center">
//             <NavLinks {...navLinksProps} />
//           </div>
//           <div className="shrink-0">
//             <RightIcons {...rightIconsProps} />
//           </div>
//         </div>
//       </div>

//       {/* =========================================================
//           MOBILE HEADER
//       ========================================================= */}
//       <header
//         className={`relative z-40 block w-full bg-white lg:hidden transition-all duration-300 -mt-16 ${
//           scrolled
//             ? 'fixed left-0 right-0 top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.04)]'
//             : ''
//         }`}
//       >
//         <div className="flex h-[52px] items-center px-3">
//           <div className="flex items-center gap-1">
//             <button
//               onClick={() => setIsMenuOpen(true)}
//               aria-label="Open menu"
//               className="flex h-8 w-8 items-center justify-center rounded-full text-[#2f686e] hover:bg-gray-100"
//             >
//               <Menu size={18} />
//             </button>
//             <Link href="/" className="flex items-center pl-1">
//               {navConfig.logo?.logoUrl ? (
//                 <div className="h-7 w-20 overflow-hidden">
//                   <img
//                     src={navConfig.logo.logoUrl}
//                     alt={navConfig.logo.text || 'Brand'}
//                     className="h-full w-full object-contain"
//                   />
//                 </div>
//               ) : (
//                 <span className="text-sm font-bold text-[#2f686e]">
//                   {navConfig.logo?.text || 'TOY Mart'}
//                 </span>
//               )}
//             </Link>
//           </div>

//           <div className="ml-auto flex items-center gap-1">
//             <button
//               onClick={() => setSearchOpen(!searchOpen)}
//               aria-label="Search"
//               className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
//             >
//               <Search size={16} style={{ color: ACCENT }} />
//             </button>

//             <Link
//               href="/wishlist"
//               aria-label="Wishlist"
//               className={`relative h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 ${
//                 scrolled ? 'hidden' : 'flex'
//               }`}
//             >
//               <Heart size={16} style={{ color: ACCENT }} />
//               {wishlistCount > 0 && (
//                 <span
//                   className="absolute right-0 top-1 flex h-[13px] min-w-[13px] items-center justify-center rounded-full px-1 text-[8px] font-bold text-white shadow-sm ring-1 ring-white"
//                   style={{ backgroundColor: '#3279B7' }}
//                 >
//                   {wishlistCount > 9 ? '9+' : wishlistCount}
//                 </span>
//               )}
//             </Link>

//             <Link
//               href="/track-order"
//               aria-label="Track Order"
//               className={`h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 ${
//                 scrolled ? 'hidden' : 'flex'
//               }`}
//             >
//               <Package size={16} style={{ color: ACCENT }} />
//             </Link>

//             <button
//               type="button"
//               onClick={() => setIsCartOpen(true)}
//               aria-label="Cart"
//               className="relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
//             >
//               <ShoppingCart size={16} style={{ color: ACCENT }} />
//               {cartCount > 0 && (
//                 <span
//                   className="absolute right-0 top-1 flex h-[13px] min-w-[13px] items-center justify-center rounded-full px-1 text-[8px] font-bold text-white shadow-sm ring-1 ring-white"
//                   style={{ backgroundColor: '#3279B7' }}
//                 >
//                   {cartCount > 9 ? '9+' : cartCount}
//                 </span>
//               )}
//             </button>

//             {user ? (
//               <Link
//                 href={getDashboardLink()}
//                 className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
//               >
//                 {getProfilePicture() && !profileImageError ? (
//                   <img
//                     src={getProfilePicture()}
//                     alt={getDisplayName()}
//                     onError={() => setProfileImageError(true)}
//                     className="h-5 w-5 rounded-full object-cover"
//                   />
//                 ) : (
//                   <UserCircle size={16} style={{ color: ACCENT }} />
//                 )}
//               </Link>
//             ) : (
//               <Link
//                 href="/login"
//                 className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
//               >
//                 <User size={16} style={{ color: ACCENT }} />
//               </Link>
//             )}
//           </div>
//         </div>

//         {searchOpen && (
//           <div className="border-t border-gray-100 bg-white p-3" ref={mobileSearchRef}>
//             <TypewriterInput
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               onSubmit={handleSearchSubmit}
//               autoFocus
//               showCancel
//               onCancel={() => {
//                 setSearchOpen(false);
//                 setSearchQuery('');
//                 setShowResults(false);
//               }}
//               className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-20 text-sm outline-none placeholder:text-gray-400 focus:border-[#2f686e] focus:bg-gray-50"
//               phrases={navConfig.searchPlaceholders}
//             />

//             {showResults && searchResults.length > 0 && (
//               <div className="mt-3 max-h-60 overflow-y-auto rounded-xl bg-white shadow-lg">
//                 {searchResults.slice(0, 5).map((p) => (
//                   <button
//                     key={p._id}
//                     onClick={() => handleResultClick(p)}
//                     className="flex w-full items-center gap-3 border-b border-gray-100 px-3 py-2.5 text-left hover:bg-gray-50 last:border-0"
//                   >
//                     {p.images?.[0] ? (
//                       <img
//                         src={p.images[0]?.url || p.images[0]}
//                         alt={p.productName}
//                         className="h-10 w-10 rounded-lg object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
//                         <Gift className="h-5 w-5 text-gray-400" />
//                       </div>
//                     )}
//                     <div className="flex-1 min-w-0">
//                       <p className="truncate text-sm font-medium">
//                         {p.productName || p.name}
//                       </p>
//                       <p className="text-xs font-bold" style={{ color: ACCENT }}>
//                         ৳{p.discountPrice || p.regularPrice || p.price}
//                       </p>
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}
//       </header>

//       {/* =========================================================
//           MOBILE SIDEBAR
//       ========================================================= */}
//       <div
//         className={`fixed inset-0 z-[100] lg:hidden ${
//           isMenuOpen ? 'visible' : 'invisible'
//         }`}
//       >
//         <div
//           className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
//             isMenuOpen ? 'opacity-100' : 'opacity-0'
//           }`}
//           onClick={() => setIsMenuOpen(false)}
//         />
//         <div
//           className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out ${
//             isMenuOpen ? 'translate-x-0' : 'translate-x-full'
//           }`}
//         >
//           <div className="flex h-full flex-col">
//             <div className="flex items-center justify-between border-b border-gray-100 p-4">
//               {navConfig.logo?.logoUrl ? (
//                 <div className="h-9 w-24">
//                   <img
//                     src={navConfig.logo.logoUrl}
//                     alt={navConfig.logo.text || 'Brand'}
//                     className="h-full w-full object-contain"
//                   />
//                 </div>
//               ) : (
//                 <span className="text-base font-bold text-[#2f686e]">
//                   {navConfig.logo?.text || 'TOY Mart'}
//                 </span>
//               )}
//               <button
//                 onClick={() => setIsMenuOpen(false)}
//                 className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
//               >
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto py-4">
//               {user && (
//                 <div className="mx-4 mb-4 rounded-xl bg-gradient-to-r from-[#2f686e]/10 to-[#FFB6C1]/10 p-3">
//                   <div className="flex items-center gap-3">
//                     {getProfilePicture() && !profileImageError ? (
//                       <img
//                         src={getProfilePicture()}
//                         alt={getDisplayName()}
//                         className="h-10 w-10 rounded-full border-2 border-[#2f686e] object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f686e] font-bold text-white">
//                         {getInitials()}
//                       </div>
//                     )}
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-sm font-bold text-gray-800">
//                         {getDisplayName()}
//                       </p>
//                       <p className="truncate text-xs text-gray-500">
//                         {user.email}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               <div className="space-y-1 px-3">
//                 {navConfig.items.map((item) => {
//                   const Icon = getIcon(item.icon);
//                   const isDropdown = item.type === 'dropdown';

//                   if (isDropdown) {
//                     const cfg = item.dropdownConfig || {};
//                     if (cfg.enabled === false) return null;
//                     const dropdownCategories = item.dropdownCategories || [];

//                     return (
//                       <div key={item.id}>
//                         <button
//                           onClick={() =>
//                             setMobileCategoriesOpen(!mobileCategoriesOpen)
//                           }
//                           className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
//                             mobileCategoriesOpen
//                               ? 'bg-[#D4EDEE] text-[#2f686e]'
//                               : 'text-gray-700 hover:bg-gray-100'
//                           }`}
//                         >
//                           <div className="flex items-center gap-3">
//                             <Icon className="h-5 w-5" />
//                             <span>{item.name}</span>
//                             {item.badge && (
//                               <span className="rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
//                                 {item.badge}
//                               </span>
//                             )}
//                           </div>
//                           <ChevronDown
//                             className={`h-4 w-4 transition-transform ${
//                               mobileCategoriesOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </button>

//                         {mobileCategoriesOpen && (
//                           <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-[#D4EDEE] pl-2.5">
//                             {dropdownCategories.length ? (
//                               dropdownCategories.map((c) => (
//                                 <Link
//                                   key={c._id}
//                                   href={`/products?category=${c._id}`}
//                                   onClick={(event) => {
//                                     event.preventDefault();
//                                     setIsMenuOpen(false);
//                                     setMobileCategoriesOpen(false);
//                                     window.location.assign(`/products?category=${encodeURIComponent(c._id)}`);
//                                   }}
//                                   className="group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-[#F4FAFA]"
//                                 >
//                                   <CategoryThumb category={c} size="sm" />
//                                   <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-gray-700 group-hover:text-[#2f686e]">
//                                     {c.name}
//                                   </span>
//                                   <span className="text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
//                                     →
//                                   </span>
//                                 </Link>
//                               ))
//                             ) : (
//                               <p className="px-3 py-2 text-xs text-gray-400">
//                                 No categories available
//                               </p>
//                             )}
//                           </div>
//                         )}
//                       </div>
//                     );
//                   }

//                   return (
//                     <Link
//                       key={item.id}
//                       href={item.href || '/products'}
//                       onClick={() => setIsMenuOpen(false)}
//                       className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
//                         isActive(item.href || '/')
//                           ? 'bg-[#2f686e] text-white'
//                           : 'text-gray-700 hover:bg-gray-100'
//                       }`}
//                     >
//                       <div className="flex items-center gap-3">
//                         <Icon className="h-5 w-5" />
//                         <span>{item.name}</span>
//                       </div>
//                       {item.badge && (
//                         <span
//                           className={`rounded-full px-2 py-0.5 text-xs ${
//                             isActive(item.href || '/')
//                               ? 'bg-white text-[#2f686e]'
//                               : 'bg-[#3279B7] text-white'
//                           }`}
//                         >
//                           {item.badge}
//                         </span>
//                       )}
//                     </Link>
//                   );
//                 })}
//               </div>

//               <div className="mx-4 my-4 h-px bg-gray-200" />

//               {!user ? (
//                 <div className="space-y-2 px-4">
//                   <Link
//                     href="/login"
//                     onClick={() => setIsMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
//                   >
//                     <User className="w-4 h-4" />
//                     Sign In
//                   </Link>
//                   <Link
//                     href="/register"
//                     onClick={() => setIsMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold bg-[#2f686e] text-white shadow-md hover:bg-[#3A7A80] transition-all"
//                   >
//                     <UserCircle className="w-4 h-4" />
//                     Register
//                   </Link>
//                 </div>
//               ) : (
//                 <div className="space-y-2 px-4">
//                   <Link
//                     href={getDashboardLink()}
//                     onClick={() => setIsMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
//                   >
//                     <LayoutDashboard className="w-4 h-4" />
//                     Dashboard
//                   </Link>
//                   <Link
//                     href={getSettingsLink()}
//                     onClick={() => setIsMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold border-2 border-[#2f686e] text-[#2f686e] hover:bg-[#2f686e] hover:text-white transition-all"
//                   >
//                     <Settings className="w-4 h-4" />
//                     Settings
//                   </Link>
//                   <button
//                     onClick={() => {
//                       setIsMenuOpen(false);
//                       logout();
//                     }}
//                     className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-bold bg-red-500 text-white hover:bg-red-600 transition-all"
//                   >
//                     <LogOut className="w-4 h-4" />
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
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
  Package,
  Zap,
  MapPin,
  Store,
  Truck,
  Sparkles,
  Flower2,
  ShoppingBag,
} from 'lucide-react';
import { toast } from 'sonner';
import CartSidebar from '../CartSidebar';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const ACCENT = '#2f686e';
// Keep navbar typography independent of page-specific font imports.
const NAV_FONT = 'Spline Sans, sans-serif';

// ============================================================
// ICON MAP — maps backend `icon` string to a Lucide component
// ============================================================
const ICON_MAP = {
  Home,
  Gift,
  Flame,
  Info,
  Phone,
  Package,
  User,
  Heart,
  Sparkles,
  Flower2,
  ShoppingBag,
  Truck,
  Store,
  Zap,
  MapPin,
  Grid3x3,
};

const getIcon = (name) => ICON_MAP[name] || Package;

// ============================================================
// DEFAULT FALLBACK NAV ITEMS (used if API fails)
// ============================================================
const FALLBACK_NAV_ITEMS = [
  { id: 'home', name: 'Home', href: '/', type: 'link', icon: 'Home', order: 0 },
  { id: 'toys', name: 'Toys', href: '/products', type: 'link', icon: 'Gift', order: 1 },
  {
    id: 'categories',
    name: 'Categories',
    type: 'dropdown',
    icon: 'Grid3x3',
    order: 2,
    dropdownConfig: { enabled: true, showAllCategories: true, selectedCategoryIds: [] },
    dropdownCategories: [],
  },
  {
    id: 'flash',
    name: 'Flash Sale',
    href: '/flash-sale',
    type: 'link',
    icon: 'Flame',
    badge: 'HOT',
    order: 3,
  },
  { id: 'blog', name: 'Blog', href: '/blog', type: 'link', icon: 'Info', order: 4 },
  { id: 'about', name: 'About', href: '/about', type: 'link', icon: 'Info', order: 5 },
  { id: 'contact', name: 'Contact', href: '/contact', type: 'link', icon: 'Phone', order: 6 },
];

const FALLBACK_PHRASES = [
  'Search toys, brands, or age...',
  'Search "RC cars"...',
  'Search "soft toys"...',
  'Search "STEM kits"...',
  'Search "puzzles"...',
  'Search by brand...',
];

// ============================================================
// LOGO
// ============================================================
function Logo({ className = '', logo }) {
  if (logo?.logoUrl) {
    return (
      <Link href="/" className={`flex items-center justify-center ${className}`}>
        <img
          src={logo.logoUrl}
          alt={logo.text || 'Brand'}
          className="h-full w-full object-contain transition-transform hover:scale-105"
        />
      </Link>
    );
  }

  const Icon = getIcon(logo?.icon || 'Flower2');
  return (
    <Link
      href="/"
      className={`flex items-center justify-center gap-2 ${className}`}
    >
      <Icon className="h-7 w-7 text-[#2f686e]" />
      <span className="text-lg font-bold leading-none text-[#2f686e]">
        {logo?.text || 'TOY Mart'}
        {logo?.highlightText && (
          <span className="ml-1 text-[#3279B7]">{logo.highlightText}</span>
        )}
      </span>
    </Link>
  );
}

// ============================================================
// CATEGORY THUMB
// ============================================================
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

// ============================================================
// TYPEWRITER INPUT
// ============================================================
function TypewriterInput({
  value,
  onChange,
  onSubmit,
  phrases = FALLBACK_PHRASES,
  typeSpeed = 60,
  deleteSpeed = 30,
  pauseMs = 1500,
  className = '',
  inputRef,
  autoFocus = false,
  showCancel = false,
  onCancel = null,
}) {
  const [placeholder, setPlaceholder] = useState(phrases[0] || '');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(phrases[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Reset the animation if the phrase list changes
    setPhraseIndex(0);
    setCharIndex(phrases[0]?.length || 0);
    setIsDeleting(false);
    setPlaceholder(phrases[0] || '');
  }, [phrases]);

  useEffect(() => {
    if (value) return;

    const current = phrases[phraseIndex] || '';
    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay = pauseMs;
      const t = setTimeout(() => setIsDeleting(true), delay);
      return () => clearTimeout(t);
    }

    if (isDeleting && charIndex === 0) {
      const t = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
        setCharIndex(0);
      }, 300);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setCharIndex((c) => c + (isDeleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(t);
  }, [charIndex, isDeleting, phraseIndex, value, phrases, typeSpeed, deleteSpeed, pauseMs]);

  useEffect(() => {
    if (!value) {
      const current = phrases[phraseIndex] || '';
      setPlaceholder(current.slice(0, charIndex));
    }
  }, [charIndex, phraseIndex, value, phrases]);

  return (
    <form onSubmit={onSubmit} className="relative">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={value ? '' : placeholder}
        autoFocus={autoFocus}
        className={className}
      />
      {showCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
        >
          Cancel
        </button>
      )}
    </form>
  );
}

// ============================================================
// DESKTOP SEARCH
// ============================================================
function DesktopSearch({
  searchRef,
  searchQuery,
  setSearchQuery,
  searchLoading,
  showResults,
  searchResults,
  handleSearchSubmit,
  handleResultClick,
  searchPhrases,
}) {
  return (
    <div className="relative w-full" ref={searchRef}>
      <TypewriterInput
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onSubmit={handleSearchSubmit}
        phrases={searchPhrases}
        className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-12 text-[12.5px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2f686e] focus:bg-gray-50"
      />

      {searchLoading ? (
        <div className="absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin rounded-full border-2 border-[#2f686e] border-t-transparent" />
      ) : (
        <button
          type="submit"
          aria-label="Submit search"
          onClick={handleSearchSubmit}
          className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#3279B7] text-white shadow-sm transition hover:bg-[#DF477F] hover:shadow-md"
        >
          <Search className="h-3.5 w-3.5" />
        </button>
      )}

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
          <p className="text-sm text-gray-500">
            No products found for &quot;{searchQuery}&quot;
          </p>
        </div>
      )}
    </div>
  );
}

// ============================================================
// RIGHT ICONS
// ============================================================
function RightIcons({
  user,
  userMenuOpen,
  setUserMenuOpen,
  cartCount,
  wishlistCount,
  getProfilePicture,
  getDisplayName,
  getDashboardLink,
  getSettingsLink,
  profileImageError,
  setProfileImageError,
  logout,
  onOpenCart,
  scrolled,
}) {
  return (
    <div className="flex items-center gap-5">
      <Link
        href="/wishlist"
        aria-label="Wishlist"
        className={`group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition-all duration-300 hover:-translate-y-0.5 ${
          scrolled ? 'pointer-events-none hidden opacity-0' : 'opacity-100'
        }`}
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
        href="/track"
        aria-label="Track Order"
        className={`group relative flex min-w-[42px] flex-col items-center justify-center gap-1 text-center transition-all duration-300 hover:-translate-y-0.5 ${
          scrolled ? 'pointer-events-none hidden opacity-0' : 'opacity-100'
        }`}
      >
        <span className="relative flex h-6 items-center justify-center">
          <Package className="h-[19px] w-[19px]" style={{ color: ACCENT }} />
        </span>
        <span className="text-[10px] font-semibold leading-none text-gray-600 transition group-hover:text-[#2f686e]">
          Track Order
        </span>
      </Link>

      <button
        type="button"
        onClick={onOpenCart}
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
      </button>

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
                <div className="border-b border-gray-100 bg-gradient-to-r from-[#3279B7] to-[#2F686E] px-4 py-3">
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
}

// ============================================================
// NAV LINKS — RENDER FROM BACKEND ITEMS
// ============================================================
function NavLinks({
  items,
  isActive,
  openDropdownId,
  setOpenDropdownId,
}) {
  const linkClass = (active) =>
    `relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${
      active
        ? 'bg-[#D4EDEE] text-[#2f686e] shadow-sm'
        : 'text-[#2f686e] hover:bg-[#D4EDEE]/60'
    }`;

  return (
    <nav className="flex items-center gap-1">
      {items.map((item) => {
        const Icon = getIcon(item.icon);
        const isDropdown = item.type === 'dropdown';
        const dropdownCfg = item.dropdownConfig || {};
        const dropdownCategories = item.dropdownCategories || [];

        if (isDropdown) {
          // Hide entirely if disabled
          if (dropdownCfg.enabled === false) return null;
          const open = openDropdownId === item.id;

          return (
            <div key={item.id} className="relative" data-nav-dropdown>
              <button
                onClick={() => setOpenDropdownId(open ? null : item.id)}
                className={linkClass(open)}
                style={{ fontFamily: NAV_FONT }}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.name}</span>
                {item.badge && (
                  <span className="ml-1 rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
                    {item.badge}
                  </span>
                )}
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${
                    open ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {open && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setOpenDropdownId(null)}
                  />
                  <div className="absolute left-0 top-[calc(100%+2px)] z-50 w-[320px] overflow-hidden rounded-sm border border-gray-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.10)]">
                    <div className="border-b border-gray-100 bg-white px-4 py-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                        Shop by {item.name}
                      </p>
                    </div>

                    {dropdownCategories.length ? (
                      <div className="max-h-[360px] overflow-y-auto py-1">
                        {dropdownCategories.map((c) => (
                          <Link
                            key={c._id}
                            href={`/products?category=${encodeURIComponent(c._id)}`}
                            onClick={() => setOpenDropdownId(null)}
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
                        No categories available
                      </div>
                    )}

                    <div className="border-t border-gray-100 bg-gray-50 px-3 py-2">
                      <Link
                        href="/products"
                        onClick={() => setOpenDropdownId(null)}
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
          );
        }

        // Normal link / category link
        return (
          <Link
            key={item.id}
            href={item.href || '/products'}
            className={linkClass(isActive(item.href || '/'))}
            style={{ fontFamily: NAV_FONT }}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{item.name}</span>
            {item.badge && (
              <span className="ml-1 rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

// ============================================================
// MAIN NAVBAR
// ============================================================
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
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Backend-driven navbar config
  const [navConfig, setNavConfig] = useState({
    items: FALLBACK_NAV_ITEMS,
    logo: { text: 'TOY Mart', highlightText: 'Mart', icon: 'Flower2', logoUrl: '' },
    searchPlaceholders: FALLBACK_PHRASES,
  });

  const [openDropdownId, setOpenDropdownId] = useState(null);

  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  /* ---------------- Fetch navbar config ---------------- */
  useEffect(() => {
    let cancelled = false;
    const fetchNavbar = async () => {
      try {
        const res = await fetch(`${API_URL}/api/navbar`);
        const data = await res.json();
        if (cancelled) return;

        if (data.success && data.data) {
          const items = (data.data.items || [])
            .filter((i) => i.isActive !== false)
            .sort((a, b) => (a.order || 0) - (b.order || 0));

          setNavConfig({
            items: items.length ? items : FALLBACK_NAV_ITEMS,
            logo: data.data.logo || {
              text: 'TOY Mart',
              highlightText: 'Mart',
              icon: 'Flower2',
              logoUrl: '',
            },
            searchPlaceholders:
              Array.isArray(data.data.searchPlaceholders) &&
              data.data.searchPlaceholders.length > 0
                ? data.data.searchPlaceholders
                : FALLBACK_PHRASES,
          });
        }
      } catch (e) {
        console.error('Error fetching navbar:', e);
        // Keep fallback in place
      }
    };

    fetchNavbar();
    return () => {
      cancelled = true;
    };
  }, []);

  /* ---------------- Outside clicks ---------------- */
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('[data-nav-dropdown]')) setOpenDropdownId(null);

      const inDesktop = searchRef.current?.contains(e.target);
      const inMobile = mobileSearchRef.current?.contains(e.target);
      if (!inDesktop && !inMobile) setShowResults(false);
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
      const res = await fetch(`${API_URL}/api/cart`, { headers });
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
      const res = await fetch(`${API_URL}/api/wishlist`, { headers });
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
        `${API_URL}/api/products?search=${encodeURIComponent(q)}&limit=5`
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
    if (e && e.preventDefault) e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
      setShowResults(false);
    }
  };

  const handleResultClick = (p) => {
    const identifier = p.slug || p._id;
    if (identifier) {
      router.push(`/product/${identifier}`);
    } else {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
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
      case 'moderator':
        return '/authorize/dashboard';
      case 'call_center_agent':
        return '/agent/dashboard';
      default:
        return '/customer/dashboard';
    }
  };

  const getSettingsLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'super_admin':
      case 'admin':
      case 'moderator':
        return '/authorize/settings';
      case 'call_center_agent':
        return '/agent/settings';
      default:
        return '/customer/settings';
    }
  };

  const getDisplayName = () =>
    user?.companyName ||
    user?.contactPerson ||
    user?.email?.split('@')[0] ||
    'Toy Lover';

  const getInitials = () =>
    user ? getDisplayName().charAt(0).toUpperCase() : '🎈';
  const getProfilePicture = () =>
    user?.profilePicture || user?.photoURL || null;

  const isActive = (p) =>
    p === '/' ? pathname === '/' : pathname.startsWith(p);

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

  /* ---------------- Props bundles ---------------- */
  const rightIconsProps = {
    user,
    userMenuOpen,
    setUserMenuOpen,
    cartCount,
    wishlistCount,
    getProfilePicture,
    getDisplayName,
    getDashboardLink,
    getSettingsLink,
    profileImageError,
    setProfileImageError,
    logout,
    onOpenCart: () => setIsCartOpen(true),
    scrolled,
  };

  const navLinksProps = {
    items: navConfig.items,
    isActive,
    openDropdownId,
    setOpenDropdownId,
  };

  const desktopSearchProps = {
    searchRef,
    searchQuery,
    setSearchQuery,
    searchLoading,
    showResults,
    searchResults,
    handleSearchSubmit,
    handleResultClick,
    searchPhrases: navConfig.searchPlaceholders,
  };

  return (
    <>
      {/* =========================================================
          DESKTOP HEADER
      ========================================================= */}
      <header
        className={`relative z-40 hidden w-full bg-white lg:block transition-all duration-300  md:-mt-16 ${
          scrolled ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        style={{ fontFamily: NAV_FONT }}
      >
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
          <div className="flex">
            <div className="flex w-[150px] shrink-0 items-center justify-center border-r border-gray-100">
              <Logo className="h-[96px] w-[144px]" logo={navConfig.logo} />
            </div>

            <div className="flex-1">
              <div className="flex h-[44px] items-center gap-6 border-b border-gray-100 pl-6 pr-0">
                <div className="mx-auto w-full max-w-[560px]">
                  <DesktopSearch {...desktopSearchProps} />
                </div>
                <div className="shrink-0">
                  <RightIcons {...rightIconsProps} />
                </div>
              </div>

              <div className="flex h-[56px] items-center justify-center pl-6">
                <NavLinks {...navLinksProps} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          STICKY NAVBAR
      ========================================================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-50 hidden border-b border-gray-100 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 lg:block ${
          scrolled
            ? 'translate-y-0 opacity-100'
            : '-translate-y-full pointer-events-none opacity-0'
        }`}
        style={{ fontFamily: NAV_FONT }}
      >
        <div className="mx-auto flex h-[48px] max-w-[1600px] items-center gap-4 px-4 lg:px-8">
          <Logo className="h-[42px] w-[94px] shrink-0" logo={navConfig.logo} />
          <div className="flex flex-1 justify-center">
            <NavLinks {...navLinksProps} />
          </div>
          <div className="shrink-0">
            <RightIcons {...rightIconsProps} />
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE HEADER
      ========================================================= */}
      <header
        className={`relative z-40 block w-full bg-white lg:hidden transition-all duration-300 -mt-16 ${
          scrolled
            ? 'fixed left-0 right-0 top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.04)]'
            : ''
        }`}
        style={{ fontFamily: NAV_FONT }}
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
              {navConfig.logo?.logoUrl ? (
                <div className="h-7 w-20 overflow-hidden">
                  <img
                    src={navConfig.logo.logoUrl}
                    alt={navConfig.logo.text || 'Brand'}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <span className="text-sm font-bold text-[#2f686e]">
                  {navConfig.logo?.text || 'TOY Mart'}
                </span>
              )}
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

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`relative h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 ${
                scrolled ? 'hidden' : 'flex'
              }`}
            >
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

            <Link
              href="/track"
              aria-label="Track Order"
              className={`h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 ${
                scrolled ? 'hidden' : 'flex'
              }`}
            >
              <Package size={16} style={{ color: ACCENT }} />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
              className="relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <ShoppingCart size={16} style={{ color: ACCENT }} />
              {cartCount > 0 && (
                <span
                  className="absolute right-0 top-1 flex h-[13px] min-w-[13px] items-center justify-center rounded-full px-1 text-[8px] font-bold text-white shadow-sm ring-1 ring-white"
                  style={{ backgroundColor: '#3279B7' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            {user ? (
              <Link
                href={getDashboardLink()}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
              >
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
              <Link
                href="/login"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
              >
                <User size={16} style={{ color: ACCENT }} />
              </Link>
            )}
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-gray-100 bg-white p-3" ref={mobileSearchRef}>
            <TypewriterInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onSubmit={handleSearchSubmit}
              autoFocus
              showCancel
              onCancel={() => {
                setSearchOpen(false);
                setSearchQuery('');
                setShowResults(false);
              }}
              className="h-[36px] w-full rounded-full border border-gray-200 bg-gray-100 pl-4 pr-20 text-sm outline-none placeholder:text-gray-400 focus:border-[#2f686e] focus:bg-gray-50"
              phrases={navConfig.searchPlaceholders}
            />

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
                      <p className="truncate text-sm font-medium">
                        {p.productName || p.name}
                      </p>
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
          MOBILE SIDEBAR
      ========================================================= */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden ${
          isMenuOpen ? 'visible' : 'invisible'
        }`}
      >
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
              {navConfig.logo?.logoUrl ? (
                <div className="h-9 w-24">
                  <img
                    src={navConfig.logo.logoUrl}
                    alt={navConfig.logo.text || 'Brand'}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <span className="text-base font-bold text-[#2f686e]">
                  {navConfig.logo?.text || 'TOY Mart'}
                </span>
              )}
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
                      <p className="truncate text-sm font-bold text-gray-800">
                        {getDisplayName()}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1 px-3">
                {navConfig.items.map((item) => {
                  const Icon = getIcon(item.icon);
                  const isDropdown = item.type === 'dropdown';

                  if (isDropdown) {
                    const cfg = item.dropdownConfig || {};
                    if (cfg.enabled === false) return null;
                    const dropdownCategories = item.dropdownCategories || [];

                    return (
                      <div key={item.id}>
                        <button
                          onClick={() =>
                            setMobileCategoriesOpen(!mobileCategoriesOpen)
                          }
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                            mobileCategoriesOpen
                              ? 'bg-[#D4EDEE] text-[#2f686e]'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5" />
                            <span>{item.name}</span>
                            {item.badge && (
                              <span className="rounded-full bg-[#3279B7] px-1.5 py-0.5 text-[9px] font-black text-white">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileCategoriesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {mobileCategoriesOpen && (
                          <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-[#D4EDEE] pl-2.5">
                            {dropdownCategories.length ? (
                              dropdownCategories.map((c) => (
                                <Link
                                  key={c._id}
                                  href={`/products?category=${encodeURIComponent(c._id)}`}
                                  onClick={() => {
                                    setIsMenuOpen(false);
                                    setMobileCategoriesOpen(false);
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
                            ) : (
                              <p className="px-3 py-2 text-xs text-gray-400">
                                No categories available
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      href={item.href || '/products'}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                        isActive(item.href || '/')
                          ? 'bg-[#2f686e] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${
                            isActive(item.href || '/')
                              ? 'bg-white text-[#2f686e]'
                              : 'bg-[#3279B7] text-white'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mx-4 my-4 h-px bg-gray-200" />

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
                    onClick={() => {
                      setIsMenuOpen(false);
                      logout();
                    }}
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

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
