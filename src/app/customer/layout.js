
// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import { 
//   LayoutDashboard, 
//   ShoppingBag, 
//   MessageSquare,
//   Settings, 
//   LogOut,
//   Menu,
//   ChevronDown,
//   ChevronRight,
//   Star,
//   Sparkles,
//   Gift,
//   Heart,
//   Award,
//   Cpu,
//   Store,
//   Zap,
//   User
// } from 'lucide-react';
// import DynamicLogo from '../components/DynamicLogo';

// export default function CustomerLayout({ children }) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const pathname = usePathname();
//   const router = useRouter();

//   // Helper function to normalize pathname (remove trailing slash)
//   const normalizePath = (path) => {
//     if (path && path !== '/' && path.endsWith('/')) {
//       return path.slice(0, -1);
//     }
//     return path;
//   };

//   // Helper function to check if a route is active
//   const isActive = (href) => {
//     const currentPath = normalizePath(pathname);
    
//     if (href === '/customer/dashboard') {
//       return currentPath === '/customer/dashboard';
//     }
    
//     if (href === '/customer/orders') {
//       return currentPath === '/customer/orders' || 
//              currentPath.startsWith('/customer/orders/');
//     }
    
//     if (href === '/customer/my-reviews') {
//       return currentPath === '/customer/my-reviews';
//     }
    
//     if (href === '/products') {
//       return currentPath === '/products' || 
//              currentPath.startsWith('/products/');
//     }

//      if (href === '/customer/my-points') {
//       return currentPath === '/customer/my-points';
//     }
    
//     if (href === '/customer/settings') {
//       return currentPath === '/customer/settings' || 
//              currentPath.startsWith('/customer/settings/');
//     }
    
//     return false;
//   };

//   // Navigation click handler
//   const handleNavigation = (href) => {
//     setSidebarOpen(false);
//     router.push(href);
//   };

//   useEffect(() => {
//     document.body.style.margin = '0';
//     document.body.style.padding = '0';
    
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     if (!token || !userData) {
//       logout();
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(userData);
      
//       if (parsedUser.role !== 'customer') {
//         logout();
//         return;
//       }

//       setUser(parsedUser);
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       logout();
//     } finally {
//       setIsLoading(false);
//     }
//   }, [router]);

//   const navigation = [
//     { name: 'Dashboard', href: '/customer/dashboard', icon: LayoutDashboard },
//     { name: 'My Orders', href: '/customer/orders', icon: ShoppingBag },
//     { name: 'Browse Products', href: '/products', icon: Store },
//     { name: 'My Reward Points', href: '/customer/my-points', icon: Store },
//     { name: 'My Reviews', href: '/customer/my-reviews', icon: MessageSquare },
//     { name: 'Settings', href: '/customer/settings', icon: Settings }
//   ];

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     router.push('/login');
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-[#CF1B34] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-[#6b6b6b] font-medium">Loading Customer Dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <style jsx global>{`
//         html, body {
//           margin: 0 !important;
//           padding: 0 !important;
//           overflow-x: hidden;
//           font-family: 'Raleway', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
//         }
//         * {
//           box-sizing: border-box;
//         }
//       `}</style>
      
//       <div className="min-h-screen bg-[#fdfdfd]" style={{ margin: 0, padding: 0 }}>
//         {/* Mobile sidebar backdrop */}
//         {sidebarOpen && (
//           <div 
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar - White + Red Theme */}
//         <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl border-r border-[#e6e6e6] transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
//           sidebarOpen ? 'translate-x-0' : '-translate-x-full'
//         }`}>
//           {/* Sidebar header with dynamic logo */}
//           <div className="h-20 flex items-center justify-center px-6 border-b border-[#e6e6e6] bg-white">
//             <DynamicLogo 
//               className="justify-center"
//               textClassName="text-xl font-bold text-[#1a1a1a]"
//               iconClassName="w-8 h-8 text-[#CF1B34]"
//               linkClassName="justify-center"
//             />
//           </div>

//           {/* User info - In sidebar below header */}
//           {user && (
//             <div className="px-4 py-4 border-b border-[#e6e6e6] bg-[#fafafa]">
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-lg bg-gradient-to-r from-[#a81428] to-[#CF1B34]">
//                   {user.companyName?.charAt(0) || user.contactPerson?.charAt(0) || user.email?.charAt(0)}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-[#1a1a1a] truncate">
//                     {user.companyName || user.contactPerson || 'Customer User'}
//                   </p>
//                   <p className="text-xs text-[#6b6b6b] truncate mt-0.5">
//                     {user.email}
//                   </p>
//                   <div className="flex items-center gap-1.5 mt-1.5">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#CF1B34]"></span>
//                     <span className="text-xs font-medium text-[#CF1B34]">
//                       Customer
//                     </span>
//                     <Sparkles className="w-3 h-3 text-[#CF1B34] ml-1" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Navigation */}
//           <nav className="px-3 py-4 h-[calc(100vh-11rem)] overflow-y-auto pb-24 custom-scroll">
//             <div className="flex items-center gap-2 px-3 mb-4">
//               <Sparkles className="w-3 h-3 text-[#CF1B34]" />
//               <p className="text-xs font-semibold text-[#CF1B34]/70 uppercase tracking-wider">CUSTOMER MENU</p>
//             </div>
//             <div className="space-y-1">
//               {navigation.map((item) => {
//                 const active = isActive(item.href);
//                 return (
//                   <div
//                     key={item.name}
//                     onClick={() => handleNavigation(item.href)}
//                     className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
//                       active
//                         ? 'bg-gradient-to-r from-[#a81428] to-[#CF1B34] text-white shadow-md shadow-[#CF1B34]/20'
//                         : 'text-[#1a1a1a] hover:bg-[#faf0f1]'
//                     }`}
//                   >
//                     <div className="flex items-center gap-3">
//                       <item.icon className={`w-5 h-5 ${
//                         active ? 'text-white' : 'text-[#CF1B34]'
//                       }`} />
//                       <span>{item.name}</span>
//                     </div>
//                     {active && <ChevronRight className="w-4 h-4 text-white" />}
//                   </div>
//                 );
//               })}
//             </div>
//           </nav>

//           {/* Logout button at bottom */}
//           <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#e6e6e6] bg-white">
//             <button
//               onClick={logout}
//               className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1a1a] rounded-xl hover:bg-[#faf0f1] hover:text-[#CF1B34] w-full transition-all group"
//             >
//               <div className="w-8 h-8 rounded-lg bg-[#faf0f1] group-hover:bg-[#f5dcdf] flex items-center justify-center">
//                 <LogOut className="w-4 h-4 text-[#CF1B34]" />
//               </div>
//               <span>Logout</span>
//             </button>
//           </div>
//         </div>

//         {/* Main content */}
//         <div className="lg:ml-72 min-h-screen -mt-16">
//           {/* Top header - White + Red Theme */}
//           <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e6e6e6] shadow-sm" style={{ margin: 0 }}>
//             <div className="px-4 sm:px-6 lg:px-8" style={{ margin: 0 }}>
//               <div className="flex items-center justify-between h-20" style={{ margin: 0 }}>
//                 {/* Left section */}
//                 <div className="flex items-center gap-3">
//                   <button
//                     onClick={() => setSidebarOpen(true)}
//                     className="lg:hidden w-10 h-10 rounded-lg bg-[#faf0f1] flex items-center justify-center text-[#CF1B34] hover:bg-[#f5dcdf] transition-colors"
//                   >
//                     <Menu className="w-5 h-5" />
//                   </button>
                  
//                   {/* Dynamic Logo in header (visible on mobile when sidebar closed) */}
//                   <div className="lg:hidden">
//                     <DynamicLogo 
//                       textClassName="text-lg font-bold text-[#1a1a1a]"
//                       iconClassName="w-6 h-6 text-[#CF1B34]"
//                     />
//                   </div>
                  
//                   {/* Welcome Message */}
//                   {user && (
//                     <div className="hidden lg:flex items-center gap-2">
//                       <span className="text-lg md:text-2xl font-light text-[#1a1a1a]">Welcome back,</span>
//                       <span className="text-lg md:text-2xl font-medium text-[#CF1B34]">
//                         {user.companyName || user.contactPerson || 'Customer'}
//                       </span>
//                       <Sparkles className="w-5 h-5 text-[#CF1B34] hidden md:block" />
                      
//                       {/* Role badge in header */}
//                       <span className="ml-2 text-xs font-medium px-2 py-1 rounded-full border bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30 hidden md:inline-flex items-center gap-1">
//                         <User className="w-3 h-3" />
//                         Customer
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Right section */}
//                 <div className="flex items-center gap-3">
//                   <Link 
//                     href="/" 
//                     className="w-10 h-10 rounded-lg bg-[#faf0f1] flex items-center justify-center text-[#CF1B34] hover:bg-[#f5dcdf] transition-colors group"
//                     title="Go to Homepage"
//                   >
//                     <Store className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                   </Link>

//                   {/* User Dropdown */}
//                   {user && (
//                     <div className="relative">
//                       <button
//                         onClick={() => setUserMenuOpen(!userMenuOpen)}
//                         className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-lg hover:bg-[#faf0f1] transition-colors"
//                       >
//                         <div className="text-right hidden md:block">
//                           <p className="text-sm font-medium text-[#1a1a1a]">{user.companyName || user.contactPerson || 'Customer'}</p>
//                           <p className="text-xs text-[#6b6b6b]">{user.email}</p>
//                         </div>
//                         <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-[#a81428] to-[#CF1B34] shadow-md shadow-[#CF1B34]/20">
//                           {user.companyName?.charAt(0) || user.contactPerson?.charAt(0) || user.email?.charAt(0)}
//                         </div>
//                         <ChevronDown className={`w-4 h-4 text-[#CF1B34] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
//                       </button>

//                       {/* Dropdown Menu */}
//                       {userMenuOpen && (
//                         <>
//                           <div 
//                             className="fixed inset-0 z-40"
//                             onClick={() => setUserMenuOpen(false)}
//                           />
//                           <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-[#e6e6e6] py-2 z-50">
//                             <div className="px-4 py-3 border-b border-[#e6e6e6] bg-[#fafafa] rounded-t-2xl">
//                               <p className="text-sm font-semibold text-[#1a1a1a]">{user.companyName || user.contactPerson || 'Customer'}</p>
//                               <p className="text-xs text-[#6b6b6b] truncate mt-0.5">{user.email}</p>
//                               <div className="flex items-center gap-2 mt-2">
//                                 <span className="px-2 py-0.5 text-xs font-medium rounded-full border bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30">
//                                   Customer
//                                 </span>
//                                 <Sparkles className="w-3 h-3 text-[#CF1B34]" />
//                               </div>
//                             </div>
                            
//                             <div
//                               onClick={() => {
//                                 setUserMenuOpen(false);
//                                 handleNavigation('/customer/settings');
//                               }}
//                               className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a] hover:bg-[#faf0f1] transition-colors cursor-pointer"
//                             >
//                               <Settings className="w-4 h-4 text-[#CF1B34]" />
//                               <span>Settings</span>
//                             </div>
                            
//                             <button
//                               onClick={() => {
//                                 setUserMenuOpen(false);
//                                 logout();
//                               }}
//                               className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#CF1B34] hover:bg-[#faf0f1] transition-colors w-full text-left border-t border-[#e6e6e6] mt-1 pt-2 rounded-b-2xl"
//                             >
//                               <LogOut className="w-4 h-4" />
//                               <span>Logout</span>
//                             </button>
//                           </div>
//                         </>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </header>

//           {/* Page content */}
//           <main className="" style={{ margin: 0, padding: 0 }}>
//             {children}
//           </main>
//         </div>
//       </div>

//       {/* Add custom scrollbar styles - Red */}
//       <style jsx>{`
//         .custom-scroll::-webkit-scrollbar {
//           width: 5px;
//         }
//         .custom-scroll::-webkit-scrollbar-track {
//           background: #f1f1f1;
//           border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb {
//           background: linear-gradient(to bottom, #CF1B34, #a81428);
//           border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb:hover {
//           background: linear-gradient(to bottom, #a81428, #8a0f1f);
//         }
//       `}</style>
//     </>
//   );
// }


'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  MessageSquare,
  Settings, 
  LogOut,
  Menu,
  ChevronDown,
  ChevronRight,
  Star,
  Sparkles,
  Gift,
  Heart,
  Award,
  Cpu,
  Store,
  Zap,
  User
} from 'lucide-react';
import DynamicLogo from '../components/DynamicLogo';

export default function CustomerLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  // Helper function to normalize pathname (remove trailing slash)
  const normalizePath = (path) => {
    if (path && path !== '/' && path.endsWith('/')) {
      return path.slice(0, -1);
    }
    return path;
  };

  // Helper function to check if a route is active
  const isActive = (href) => {
    const currentPath = normalizePath(pathname);
    
    if (href === '/customer/dashboard') {
      return currentPath === '/customer/dashboard';
    }
    
    if (href === '/customer/orders') {
      return currentPath === '/customer/orders' || 
             currentPath.startsWith('/customer/orders/');
    }
    
    if (href === '/customer/my-reviews') {
      return currentPath === '/customer/my-reviews';
    }
    
    if (href === '/products') {
      return currentPath === '/products' || 
             currentPath.startsWith('/products/');
    }

     if (href === '/customer/my-points') {
      return currentPath === '/customer/my-points';
    }
    
    if (href === '/customer/settings') {
      return currentPath === '/customer/settings' || 
             currentPath.startsWith('/customer/settings/');
    }
    
    return false;
  };

  // Navigation click handler
  const handleNavigation = (href) => {
    setSidebarOpen(false);
    router.push(href);
  };

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      logout();
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      
      if (parsedUser.role !== 'customer') {
        logout();
        return;
      }

      setUser(parsedUser);
    } catch (error) {
      console.error('Error parsing user data:', error);
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const navigation = [
    { name: 'Dashboard', href: '/customer/dashboard', icon: LayoutDashboard },
    { name: 'My Orders', href: '/customer/orders', icon: ShoppingBag },
    { name: 'Browse Products', href: '/products', icon: Store },
    { name: 'My Reward Points', href: '/customer/my-points', icon: Store },
    { name: 'My Reviews', href: '/customer/my-reviews', icon: MessageSquare },
    { name: 'Settings', href: '/customer/settings', icon: Settings }
  ];

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3279B7] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6b6b6b] font-medium">Loading Customer Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style jsx global>{`
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          overflow-x: hidden;
          font-family: 'Raleway', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        * {
          box-sizing: border-box;
        }
      `}</style>
      
      <div className="min-h-screen bg-[#fdfdfd]" style={{ margin: 0, padding: 0 }}>
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar - White + ToyMart Blue */}
        <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl border-r border-[#e6e6e6] transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          {/* Sidebar header with dynamic logo */}
          <div className="h-20 flex items-center justify-center px-6 border-b border-[#e6e6e6] bg-white">
            <DynamicLogo 
              className="justify-center"
              textClassName="text-xl font-bold text-[#1a1a1a]"
              iconClassName="w-8 h-8 text-[#3279B7]"
              linkClassName="justify-center"
            />
          </div>

          {/* User info - In sidebar below header */}
          {user && (
            <div className="px-4 py-4 border-b border-[#e6e6e6] bg-[#fafafa]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-lg bg-gradient-to-r from-[#2662a0] to-[#3279B7]">
                  {user.companyName?.charAt(0) || user.contactPerson?.charAt(0) || user.email?.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a1a1a] truncate">
                    {user.companyName || user.contactPerson || 'Customer User'}
                  </p>
                  <p className="text-xs text-[#6b6b6b] truncate mt-0.5">
                    {user.email}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3279B7]"></span>
                    <span className="text-xs font-medium text-[#3279B7]">
                      Customer
                    </span>
                    <Sparkles className="w-3 h-3 text-[#3279B7] ml-1" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="px-3 py-4 h-[calc(100vh-11rem)] overflow-y-auto pb-24 custom-scroll">
            <div className="flex items-center gap-2 px-3 mb-4">
              <Sparkles className="w-3 h-3 text-[#3279B7]" />
              <p className="text-xs font-semibold text-[#3279B7]/70 uppercase tracking-wider">CUSTOMER MENU</p>
            </div>
            <div className="space-y-1">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <div
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#2662a0] to-[#3279B7] text-white shadow-md shadow-[#3279B7]/20'
                        : 'text-[#1a1a1a] hover:bg-[#eaf3fb]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${
                        active ? 'text-white' : 'text-[#3279B7]'
                      }`} />
                      <span>{item.name}</span>
                    </div>
                    {active && <ChevronRight className="w-4 h-4 text-white" />}
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Logout button at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#e6e6e6] bg-white">
            <button
              onClick={logout}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1a1a] rounded-xl hover:bg-[#eaf3fb] hover:text-[#3279B7] w-full transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#eaf3fb] group-hover:bg-[#d4e6f5] flex items-center justify-center">
                <LogOut className="w-4 h-4 text-[#3279B7]" />
              </div>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:ml-72 min-h-screen -mt-16">
          {/* Top header - White + ToyMart Blue */}
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e6e6e6] shadow-sm" style={{ margin: 0 }}>
            <div className="px-4 sm:px-6 lg:px-8" style={{ margin: 0 }}>
              <div className="flex items-center justify-between h-20" style={{ margin: 0 }}>
                {/* Left section */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden w-10 h-10 rounded-lg bg-[#eaf3fb] flex items-center justify-center text-[#3279B7] hover:bg-[#d4e6f5] transition-colors"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                  
                  {/* Dynamic Logo in header (visible on mobile when sidebar closed) */}
                  <div className="lg:hidden">
                    <DynamicLogo 
                      textClassName="text-lg font-bold text-[#1a1a1a]"
                      iconClassName="w-6 h-6 text-[#3279B7]"
                    />
                  </div>
                  
                  {/* Welcome Message */}
                  {user && (
                    <div className="hidden lg:flex items-center gap-2">
                      <span className="text-lg md:text-2xl font-light text-[#1a1a1a]">Welcome back,</span>
                      <span className="text-lg md:text-2xl font-medium text-[#3279B7]">
                        {user.companyName || user.contactPerson || 'Customer'}
                      </span>
                      <Sparkles className="w-5 h-5 text-[#3279B7] hidden md:block" />
                      
                      {/* Role badge in header */}
                      <span className="ml-2 text-xs font-medium px-2 py-1 rounded-full border bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30 hidden md:inline-flex items-center gap-1">
                        <User className="w-3 h-3" />
                        Customer
                      </span>
                    </div>
                  )}
                </div>

                {/* Right section */}
                <div className="flex items-center gap-3">
                  <Link 
                    href="/" 
                    className="w-10 h-10 rounded-lg bg-[#eaf3fb] flex items-center justify-center text-[#3279B7] hover:bg-[#d4e6f5] transition-colors group"
                    title="Go to Homepage"
                  >
                    <Store className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </Link>

                  {/* User Dropdown */}
                  {user && (
                    <div className="relative">
                      <button
                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                        className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-lg hover:bg-[#eaf3fb] transition-colors"
                      >
                        <div className="text-right hidden md:block">
                          <p className="text-sm font-medium text-[#1a1a1a]">{user.companyName || user.contactPerson || 'Customer'}</p>
                          <p className="text-xs text-[#6b6b6b]">{user.email}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-[#2662a0] to-[#3279B7] shadow-md shadow-[#3279B7]/20">
                          {user.companyName?.charAt(0) || user.contactPerson?.charAt(0) || user.email?.charAt(0)}
                        </div>
                        <ChevronDown className={`w-4 h-4 text-[#3279B7] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Dropdown Menu */}
                      {userMenuOpen && (
                        <>
                          <div 
                            className="fixed inset-0 z-40"
                            onClick={() => setUserMenuOpen(false)}
                          />
                          <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-[#e6e6e6] py-2 z-50">
                            <div className="px-4 py-3 border-b border-[#e6e6e6] bg-[#fafafa] rounded-t-2xl">
                              <p className="text-sm font-semibold text-[#1a1a1a]">{user.companyName || user.contactPerson || 'Customer'}</p>
                              <p className="text-xs text-[#6b6b6b] truncate mt-0.5">{user.email}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="px-2 py-0.5 text-xs font-medium rounded-full border bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30">
                                  Customer
                                </span>
                                <Sparkles className="w-3 h-3 text-[#3279B7]" />
                              </div>
                            </div>
                            
                            <div
                              onClick={() => {
                                setUserMenuOpen(false);
                                handleNavigation('/customer/settings');
                              }}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a] hover:bg-[#eaf3fb] transition-colors cursor-pointer"
                            >
                              <Settings className="w-4 h-4 text-[#3279B7]" />
                              <span>Settings</span>
                            </div>
                            
                            <button
                              onClick={() => {
                                setUserMenuOpen(false);
                                logout();
                              }}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#3279B7] hover:bg-[#eaf3fb] transition-colors w-full text-left border-t border-[#e6e6e6] mt-1 pt-2 rounded-b-2xl"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Logout</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="" style={{ margin: 0, padding: 0 }}>
            {children}
          </main>
        </div>
      </div>

      {/* Add custom scrollbar styles - Blue */}
      <style jsx>{`
        .custom-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3279B7, #2662a0);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2662a0, #1d4f85);
        }
      `}</style>
    </>
  );
}