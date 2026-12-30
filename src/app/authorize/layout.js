

// 'use client';

// import { useState, useEffect, useCallback, useMemo } from 'react';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import { 
//   LayoutDashboard, 
//   MessageSquare,
//   FileText,
//   Package,
//   FolderPlus,
//   Gift,
//   ShoppingBag,
//   Ticket,
//   Award,
//   UserPlus,
//   UserCog,
//   Users,
//   Newspaper,
//   Star,
//   Settings,
//   LogOut,
//   Menu,
//   ChevronDown,
//   Home,
//   ChevronRight,
//   Truck,
//   ScanBarcode,
//   QrCode,
//   Cpu,
//   Smartphone,
//   Shield,
//   LayoutTemplate,
//   PanelTop,
//   Tag,
//   Sparkles,
//   Heart,
//   Store,
//   ShieldCheck,
//   UsersRound,
//   Headphones,
//   Settings2,
//   UserCheck,
//   Zap,
//   Battery,
//   ChevronUp,
//   Globe,
//   Phone,
//   Building2,
//   CircleAlert,
//   Ban,
//   Bike,
//   Layers,
//   SquareStack,
//   Box,
//   Palette,
//   Blocks,
//   Code2,
//   Database,
//   UserCog2,
//   Images,
//   MessageCircle,
//   Mail,
//   GiftIcon,
//   Video,
//   BookOpen,
//   Boxes,
//   PackageCheck,
//   PackageX,
//   TriangleAlert,
//   PackagePlus,
//   RotateCcw,
//   CopyCheck,
//   BadgeDollarSign,
//   BadgeCheck,
//   Calculator,
//   TicketPercent
  
// } from 'lucide-react';
// import DynamicLogo from '../components/DynamicLogo';
// import { FaChartLine } from 'react-icons/fa';

// export default function AuthorizeLayout({ children }) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [userRole, setUserRole] = useState(null);
//   const [userPermissions, setUserPermissions] = useState([]);
//   const [dashboardAccess, setDashboardAccess] = useState([]);
//   const [expandedMenus, setExpandedMenus] = useState({
//     websiteLayout: true,
//     ordersGroup: true,
//     productsGroup: true,
//     pixelGroup: true,
//     usersGroup: true,
//     inventoryGroup: true,
//   });
//   const pathname = usePathname();
//   const router = useRouter();

//   const toggleMenu = useCallback((menuKey) => {
//     setExpandedMenus(prev => ({
//       ...prev,
//       [menuKey]: !prev[menuKey]
//     }));
//   }, []);

//   const normalizePath = useCallback((path) => {
//     if (path && path !== '/' && path.endsWith('/')) {
//       return path.slice(0, -1);
//     }
//     return path;
//   }, []);

//   const isActive = useCallback((href) => {
//     const currentPath = normalizePath(pathname);
    
//     if (href === '/authorize/dashboard') {
//       return currentPath === '/authorize/dashboard';
//     }

//     if (href === '/authorize/create-order') {
//       return currentPath === '/authorize/create-order';
//     }
    
//     if (href === '/authorize/orders') {
//       return currentPath === '/authorize/orders' || currentPath.startsWith('/authorize/orders/');
//     }
    
//     if (href === '/authorize/incomplete-orders') {
//       return currentPath === '/authorize/incomplete-orders' || currentPath.startsWith('/authorize/incomplete-orders/');
//     }
    
//     if (href === '/authorize/order-restrictions') {
//       return currentPath === '/authorize/order-restrictions' || currentPath.startsWith('/authorize/order-restrictions/');
//     }
    
//     if (href === '/authorize/courier-settings') {
//       return currentPath === '/authorize/courier-settings' || currentPath.startsWith('/authorize/courier-settings/');
//     }
    
//     if (href === '/authorize/courier-score-page') {
//       return currentPath === '/authorize/courier-score-page' || currentPath.startsWith('/authorize/courier-score-page/');
//     }
    
//     if (href === '/authorize/all-products') {
//       const matches = ['/authorize/all-products', '/authorize/editProduct', '/authorize/viewProduct', '/authorize/product'].some(route => currentPath === route);
//       return matches || currentPath.startsWith('/authorize/products/');
//     }
    
//     if (href === '/authorize/create-products') {
//       return ['/authorize/create-products', '/authorize/createProduct'].some(route => currentPath === route);
//     }
    
//     if (href === '/authorize/create-categories') {
//       return ['/authorize/create-categories', '/authorize/createCategory'].some(route => currentPath === route);
//     }

//     if (href === '/authorize/barcodes') {
//       return currentPath === '/authorize/barcodes';
//     } 
    
//     if (href === '/authorize/barcode-scanner') {
//       return currentPath === '/authorize/barcode-scanner';
//     } 
    
//     if (href === '/authorize/tags') {
//       return currentPath === '/authorize/tags';
//     }

//     if (href === '/authorize/brand-management') {
//       return currentPath === '/authorize/brand-management';
//     } 
    
//     if (href === '/authorize/restock') {
//       return currentPath === '/authorize/restock';
//     }

//     if (href === '/authorize/pixel-settings') {
//       return currentPath === '/authorize/pixel-settings';
//     }
    
//     if (href === '/authorize/custom-code') {
//       return currentPath === '/authorize/custom-code';
//     }

//     if (href === '/authorize/create-users') {
//       return ['/authorize/create-users', '/authorize/createUser'].some(route => currentPath === route);
//     }
    
//     if (href === '/authorize/manage-users') {
//       return currentPath === '/authorize/manage-users' || currentPath === '/authorize/editUser' || currentPath.startsWith('/authorize/manage-users/');
//     }
    
//     if (href === '/authorize/all-customers') {
//       return currentPath === '/authorize/all-customers' || currentPath === '/authorize/customer' || currentPath.startsWith('/authorize/all-customers/');
//     }
    
//     if (href === '/authorize/role-management') {
//       return currentPath === '/authorize/role-management';
//     }

//     if (href === '/authorize/returned-items') {
//       return currentPath === '/authorize/returned-items' || currentPath.startsWith('/authorize/returned-items/');
//     }

//     if (href === '/authorize/delivery-settings') {
//       return currentPath === '/authorize/delivery-settings';
//     } 

//     if (href === '/authorize/reward-point') {
//       return currentPath === '/authorize/reward-point';
//     }
    
//     if (href === '/authorize/coupon') {
//       return currentPath === '/authorize/coupon';
//     }
    
//     if (href === '/authorize/create-banner') {
//       return currentPath === '/authorize/create-banner';
//     }
    
//     if (href === '/authorize/deal-management') {
//       return currentPath === '/authorize/deal-management';
//     }
//     if (href === '/authorize/review-management') {
//       return currentPath === '/authorize/review-management';
//     }
//     if (href === '/authorize/sale-banner') {
//       return currentPath === '/authorize/sale-banner';
//     }
    
//     if (href === '/authorize/trust-results-management') {
//       return currentPath === '/authorize/trust-results-management';
//     }

//     if (href === '/authorize/platform-sales') {
//       return currentPath === '/authorize/platform-sales' ||
//              currentPath.startsWith('/authorize/platform-sales/');
//     }
    
//     if (href === '/authorize/settings') {
//       return currentPath === '/authorize/settings' || currentPath.startsWith('/authorize/settings/');
//     }

//     if (href === '/authorize/footer') {
//       return currentPath === '/authorize/footer';
//     }

//     if (href === '/authorize/support') {
//       return currentPath === '/authorize/support';
//     }
    
//     if (href === '/authorize/navbar-management') {
//       return currentPath === '/authorize/navbar-management';
//     }
    
//     if (href === '/authorize/homepage-management') {
//       return currentPath === '/authorize/homepage-management';
//     }
    
//     if (href === '/authorize/terms-management') {
//       return currentPath === '/authorize/terms-management';
//     }
//     if (href === '/authorize/why-choose-us-management') {
//       return currentPath === '/authorize/why-choose-us-management';
//     }
    
//     if (href === '/authorize/privacy-management') {
//       return currentPath === '/authorize/privacy-management';
//     }
    
//     if (href === '/authorize/contact-management') {
//       return currentPath === '/authorize/contact-management';
//     }
    
//     if (href === '/authorize/about-management') {
//       return currentPath === '/authorize/about-management';
//     }

//     if (href === '/authorize/duplicate-customer') {
//       return currentPath === '/authorize/duplicate-customer' ||
//              currentPath.startsWith('/authorize/duplicate-customer/');
//     }

//     if (href === '/authorize/stock-alert') {
//       return currentPath === '/authorize/stock-alert' ||
//              currentPath.startsWith('/authorize/stock-alert/');
//     }

//     if (href === '/authorize/showroom-pos') {
//       return currentPath === '/authorize/showroom-pos' ||
//              currentPath.startsWith('/authorize/showroom-pos/');
//     }
    
//     if (href === '/authorize/manage-reviews') {
//       return currentPath === '/authorize/manage-reviews';
//     } 
//     if (href === '/authorize/product-cost') {
//       return currentPath === '/authorize/product-cost';
//     } 
//     if (href === '/authorize/media-library') {
//       return currentPath === '/authorize/media-library';
//     } 
//     if (href === '/authorize/profit-margin') {
//       return currentPath === '/authorize/profit-margin';
//     }
//     if (href === '/authorize/email-settings') {
//       return currentPath === '/authorize/email-settings';
//     }

//     return false;
//   }, [pathname, normalizePath]);

//   const isChildActive = useCallback((childHrefs) => {
//     return childHrefs.some(href => isActive(href));
//   }, [isActive]);

//   const canAccessMenuItem = useCallback((menuItem) => {
//     if (userRole === 'super_admin') return true;
    
//     const oldToNewKeyMap = {
//       'analytics': 'dashboard',
//       'orders': 'all_orders',
//       'products': 'all_products',
//       'banners': 'manage_banner',
//       'content': 'manage_navbar',
//       'users': 'manage_users',
//       'roles': 'role_management',
//       'delivery': 'delivery_settings',
//       'media': 'media_library',
//       'homepage': 'manage_homepage',
//       'reviews': 'manage_reviews',
//       'settings': 'settings',
//       'create_order': 'create_order',
//       'why_choose_us': 'manage_why_choose_us',
//       'inventory': 'inventory',
//       'returned_items': 'returned_items',
//       'stock_alert': 'stock_alert',
//       'showroom_pos': 'showroom_pos',
//     };
    
//     const normalizedDashboardAccess = dashboardAccess.map(key => {
//       if (key === 'achievement_management') return 'review_management';
//       if (key === 'video_management') return 'sale_banner_management';
//       return key;
//     });

//     if (typeof menuItem === 'string') {
//       const newKey = oldToNewKeyMap[menuItem] || menuItem;
//       return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(menuItem);
//     }
    
//     if (menuItem.children) {
//       return menuItem.children.some(child => {
//         const newKey = oldToNewKeyMap[child.accessKey] || child.accessKey;
//         return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(child.accessKey);
//       });
//     }
    
//     if (menuItem.accessKey) {
//       const newKey = oldToNewKeyMap[menuItem.accessKey] || menuItem.accessKey;
//       return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(menuItem.accessKey);
//     }
    
//     return false;
//   }, [userRole, dashboardAccess]);

//   // Role info — Red/Black palette
//   const getRoleInfo = useCallback((role) => {
//     const roleMap = {
//       super_admin: { 
//         name: 'Super Administrator', 
//         icon: ShieldCheck,
//         color: 'from-[#a81428] to-[#CF1B34]',
//         badgeColor: 'bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30'
//       },
//       admin: { 
//         name: 'Administrator', 
//         icon: UsersRound,
//         color: 'from-[#a81428] to-[#CF1B34]',
//         badgeColor: 'bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30'
//       },
//       moderator: { 
//         name: 'Moderator', 
//         icon: Shield,
//         color: 'from-[#a81428] to-[#CF1B34]',
//         badgeColor: 'bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30'
//       },
//       call_center_agent: { 
//         name: 'Call Center Agent', 
//         icon: Headphones,
//         color: 'from-[#a81428] to-[#CF1B34]',
//         badgeColor: 'bg-[#faf0f1] text-[#CF1B34] border-[#CF1B34]/30'
//       }
//     };
//     return roleMap[role] || roleMap.admin;
//   }, []);

//   const navigationItems = useMemo(() => [
//     { 
//       name: 'Dashboard', 
//       href: '/authorize/dashboard', 
//       icon: LayoutDashboard,
//       accessKey: 'dashboard'
//     },
//     { 
//       name: 'Profit Margin', 
//       href: '/authorize/profit-margin', 
//       icon: FaChartLine,
//       accessKey: 'profit_margin'
//     },
//     {
//       name: 'Orders',
//       isGroup: true,
//       accessKey: 'orders',
//       icon: ShoppingBag,
//       children: [
//         {
//           name: 'Create Order',
//           href: '/authorize/create-order',
//           icon: ShoppingBag,
//           accessKey: 'create_order'
//         },
//         { 
//           name: 'All Orders', 
//           href: '/authorize/orders', 
//           icon: MessageSquare,
//           accessKey: 'all_orders'
//         },
//         { 
//           name: 'Incomplete Orders', 
//           href: '/authorize/incomplete-orders', 
//           icon: CircleAlert,
//           accessKey: 'incomplete_orders'
//         },
//         { 
//           name: 'Order Restriction', 
//           href: '/authorize/order-restrictions', 
//           icon: Ban,
//           accessKey: 'order_restrictions'
//         },
//         { 
//           name: 'Courier Settings', 
//           href: '/authorize/courier-settings', 
//           icon: Bike,
//           accessKey: 'courier_settings'
//         },
//         { 
//           name: 'Courier Score', 
//           href: '/authorize/courier-score-page', 
//           icon: BadgeCheck,
//           accessKey: 'courier_score'
//         }
//       ]
//     },
//     {
//       name: 'Products',
//       isGroup: true,
//       accessKey: 'products',
//       icon: Box,
//       children: [
//         { 
//           name: 'All Products', 
//           href: '/authorize/all-products', 
//           icon: ShoppingBag,
//           accessKey: 'all_products'
//         },
//         { 
//           name: 'Create Products', 
//           href: '/authorize/create-products', 
//           icon: Gift,
//           accessKey: 'create_products'
//         },
//         { 
//           name: 'Cost Settings', 
//           href: '/authorize/product-cost', 
//           icon: Calculator,
//           accessKey: 'product_cost'
//         },
//         { 
//           name: 'Create Category', 
//           href: '/authorize/create-categories', 
//           icon: FolderPlus,
//           accessKey: 'create_category'
//         },
//         { 
//           name: 'All Barcodes',
//           href: '/authorize/barcodes', 
//           icon: QrCode,
//           accessKey: 'all_barcodes'
//         },
//         { 
//           name: ' Barcodes Scan',
//           href: '/authorize/barcode-scanner', 
//           icon: ScanBarcode,
//           accessKey: 'barcode_scanner'
//         },
//         { 
//           name: 'Manage Brands', 
//           href: '/authorize/brand-management', 
//           icon: Tag,
//           accessKey: 'manage_brands'
//         },
//         { 
//           name: 'Manage Tags', 
//           href: '/authorize/tags', 
//           icon: Layers,
//           accessKey: 'manage_tags'
//         }
//       ]
//     },
//     {
//       name: 'Website Layout',
//       isGroup: true,
//       accessKey: 'banners',
//       icon: LayoutTemplate,
//       children: [
//         { 
//           name: 'Manage Navbar', 
//           href: '/authorize/navbar-management', 
//           icon: Menu,
//           accessKey: 'manage_navbar'
//         },
//         { 
//           name: 'Create Banner', 
//           href: '/authorize/create-banner', 
//           icon: PanelTop,
//           accessKey: 'create_banner'
//         },
//         {
//           name: 'Deal Management',
//           href: '/authorize/deal-management',
//           icon: GiftIcon,
//           accessKey: 'deal_management'
//         },
//         {
//           name: 'Sale Banner Management',
//           href: '/authorize/sale-banner',
//           icon: Video,
//           accessKey: 'sale_banner_management'
//         },
//         {
//           name: 'Review Management',
//           href: '/authorize/review-management',
//           icon: Award,
//           accessKey: 'review_management'
//         },
//         { 
//           name: 'Manage Homepage', 
//           href: '/authorize/homepage-management', 
//           icon: Store,
//           accessKey: 'manage_homepage'
//         },
//         { 
//           name: 'Manage Footer', 
//           href: '/authorize/footer', 
//           icon: Globe,
//           accessKey: 'manage_footer'
//         },
//         { 
//           name: 'Terms Management', 
//           href: '/authorize/terms-management', 
//           icon: FileText,
//           accessKey: 'terms_management'
//         },
//         { 
//           name: 'Privacy Management', 
//           href: '/authorize/privacy-management', 
//           icon: Shield,
//           accessKey: 'privacy_management'
//         },
//         { 
//           name: 'Contact Management', 
//           href: '/authorize/contact-management', 
//           icon: Phone,
//           accessKey: 'contact_management'
//         },
//         { 
//           name: 'About Management', 
//           href: '/authorize/about-management', 
//           icon: Building2,
//           accessKey: 'about_management'
//         }
//       ]
//     },
//     {
//       name: 'Inventory',
//       isGroup: true,
//       accessKey: 'inventory',
//       icon: Boxes,
//       children: [
//         {
//           name: 'Returned Items',
//           href: '/authorize/returned-items',
//           icon: RotateCcw,
//           accessKey: 'returned_items'
//         },
//         {
//           name: 'Stock Alert',
//           href: '/authorize/stock-alert',
//           icon: TriangleAlert,
//           accessKey: 'stock_alert',
//         },
//         {
//           name: 'Restock Item',
//           href: '/authorize/restock',
//           icon: PackagePlus,
//           accessKey: 'restock'
//         },
//         {
//           name: 'Duplicate Customer',
//           href: '/authorize/duplicate-customer',
//           icon: CopyCheck,
//           accessKey: 'duplicate_customer'
//         },
//         {
//           name: 'Platform Sale Details',
//           href: '/authorize/platform-sales',
//           icon: BadgeDollarSign,
//           accessKey: 'platform_sales'
//         },
//         {
//           name: 'Showroom POS',
//           href: '/authorize/showroom-pos',
//           icon: ScanBarcode,
//           accessKey: 'showroom_pos',
//         },
//       ]
//     },
//     {
//       name: 'Pixel',
//       isGroup: true,
//       accessKey: 'content',
//       icon: Code2,
//       children: [
//         { 
//           name: 'Pixel Settings', 
//           href: '/authorize/pixel-settings', 
//           icon: Database,
//           accessKey: 'pixel_settings'
//         },
//         { 
//           name: 'Custom Code', 
//           href: '/authorize/custom-code', 
//           icon: Code2,
//           accessKey: 'custom_code'
//         }
//       ]
//     },
//     { 
//       name: 'Manage Reward Point', 
//       href: '/authorize/reward-point', 
//       icon: BookOpen,
//       accessKey: 'reward_point_management'
//     },
//     { 
//       name: 'Manage Coupon', 
//       href: '/authorize/coupon', 
//       icon: TicketPercent,
//       accessKey: 'coupons'
//     },
//     { 
//       name: 'Manage Reviews', 
//       href: '/authorize/manage-reviews', 
//       icon: Star,
//       accessKey: 'manage_reviews'
//     },
//     {
//       name: 'User Management',
//       isGroup: true,
//       accessKey: 'users',
//       icon: Users,
//       children: [
//         { 
//           name: 'Create Users', 
//           href: '/authorize/create-users', 
//           icon: UserPlus,
//           accessKey: 'create_users'
//         },
//         { 
//           name: 'Manage Users', 
//           href: '/authorize/manage-users', 
//           icon: UserCog,
//           accessKey: 'manage_users'
//         },
//         { 
//           name: 'Create & Manage Customers', 
//           href: '/authorize/all-customers', 
//           icon: UsersRound,
//           accessKey: 'manage_customers'
//         },
//         { 
//           name: 'Role Management', 
//           href: '/authorize/role-management', 
//           icon: ShieldCheck,
//           accessKey: 'role_management'
//         },
//       ]
//     },
//     { 
//       name: 'Delivery Settings', 
//       href: '/authorize/delivery-settings', 
//       icon: Truck,
//       accessKey: 'delivery_settings'
//     },
//     { 
//       name: 'Media Library', 
//       href: '/authorize/media-library', 
//       icon: Images,
//       accessKey: 'media_library'
//     },
//     { 
//       name: 'Email Settings', 
//       href: '/authorize/email-settings', 
//       icon: Mail,
//       accessKey: 'email_settings'
//     },
//     { 
//       name: 'Settings', 
//       href: '/authorize/settings', 
//       icon: Settings,
//       accessKey: 'settings'
//     }
//   ], []);

//   const filteredNavigation = useMemo(() => {
//     return navigationItems.filter(item => {
//       if (item.isGroup) {
//         return item.children.some(child => canAccessMenuItem(child));
//       }
//       return canAccessMenuItem(item);
//     });
//   }, [navigationItems, canAccessMenuItem]);

//   const getGroupActiveState = useCallback((group) => {
//     if (!group.isGroup) return false;
//     const childHrefs = group.children.map(child => child.href);
//     return isChildActive(childHrefs);
//   }, [isChildActive]);

//   const handleNavigation = useCallback((href, e) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
    
//     console.log('🔄 Navigating to:', href);
//     setSidebarOpen(false);
    
//     const problemRoutes = ['/authorize/dashboard', '/authorize/create-products' ,  '/authorize/all-products', '/authorize/manage-users' , '/authorize/create-users', '/authorize/banner-management',];
//     if (problemRoutes.includes(href)) {
//       window.location.href = href;
//     } else {
//       router.push(href);
//     }
//   }, [router]);

//   useEffect(() => {
//     document.body.style.margin = '0';
//     document.body.style.padding = '0';
    
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     if (!token || !userData) {
//       console.log('No token or user data found, redirecting to login');
//       logout();
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(userData);
//       console.log('Parsed user data:', parsedUser);
//       console.log('User role:', parsedUser.role);
//       console.log('Dashboard Access:', parsedUser.dashboardAccess);
      
//       const adminRoles = ['super_admin', 'admin', 'moderator', 'call_center_agent'];
      
//       if (!adminRoles.includes(parsedUser.role)) {
//         console.log('Unauthorized admin access attempt by:', parsedUser.role);
//         logout();
//         return;
//       }

//       setUser(parsedUser);
//       setUserRole(parsedUser.role);
//       setUserPermissions(parsedUser.permissions || []);
//       setDashboardAccess(parsedUser.dashboardAccess || []);
      
//       console.log('✅ User authenticated successfully:', {
//         role: parsedUser.role,
//         permissions: parsedUser.permissions || [],
//         dashboardAccess: parsedUser.dashboardAccess || []
//       });
      
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       logout();
//     } finally {
//       setIsLoading(false);
//     }
//   }, [router]);

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) return;
        
//         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/me`, {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         });
        
//         if (response.ok) {
//           const data = await response.json();
//           if (data.success && data.user) {
//             localStorage.setItem('user', JSON.stringify(data.user));
//             setUser(data.user);
//             setUserRole(data.user.role);
//             setUserPermissions(data.user.permissions || []);
//             setDashboardAccess(data.user.dashboardAccess || []);
//           }
//         }
//       } catch (error) {
//         console.error('Error fetching user data:', error);
//       }
//     };

//     fetchUserData();
//   }, [pathname]);

//   const logout = useCallback(() => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     router.push('/login');
//   }, [router]);

//   useEffect(() => {
//     const fixRoute = () => {
//       const currentPath = window.location.pathname;
//       const problemRoutes = ['/authorize/dashboard', '/authorize/create-products', '/authorize/all-products', '/authorize/manage-users', '/authorize/create-users', '/authorize/banner-management'];
      
//       if (problemRoutes.includes(currentPath) && currentPath !== pathname) {
//         console.log('🔄 Fixing broken route:', currentPath);
//         router.replace(currentPath);
//       }
//     };

//     fixRoute();

//     const handlePopState = () => {
//       const newPath = window.location.pathname;
//       if (newPath !== pathname) {
//         router.push(newPath);
//       }
//     };

//     window.addEventListener('popstate', handlePopState);
//     return () => window.removeEventListener('popstate', handlePopState);
//   }, [pathname, router]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-[#CF1B34] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-[#6b6b6b] font-medium">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   const roleInfo = getRoleInfo(userRole);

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
//         {sidebarOpen && (
//           <div 
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar - White + Red */}
//         <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl border-r border-[#e6e6e6] transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
//           sidebarOpen ? 'translate-x-0' : '-translate-x-full'
//         }`}>
//           <div className="h-20 flex items-center justify-center px-6 border-b border-[#e6e6e6] bg-white">
//             <DynamicLogo 
//               className="justify-center"
//               textClassName="text-xl font-bold text-[#1a1a1a]"
//               iconClassName="w-8 h-8 text-[#CF1B34]"
//               linkClassName="justify-center"
//             />
//           </div>

//           {user && (
//             <div className="px-4 py-4 border-b border-[#e6e6e6] bg-[#fafafa]">
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-lg bg-gradient-to-r from-[#a81428] to-[#CF1B34]">
//                   {user.contactPerson?.charAt(0) || user.email?.charAt(0)}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-[#1a1a1a] truncate">
//                     {user.contactPerson || 'Admin User'}
//                   </p>
//                   <p className="text-xs text-[#6b6b6b] truncate mt-0.5">
//                     {user.email}
//                   </p>
//                   <div className="flex items-center gap-1.5 mt-1.5">
//                     <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${roleInfo.badgeColor}`}>
//                       {roleInfo.name}
//                     </span>
//                     <roleInfo.icon className="w-3 h-3 text-[#CF1B34] ml-1" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Navigation */}
//           <nav className="px-3 py-4 h-[calc(100vh-11rem)] overflow-y-auto pb-24 custom-scroll">
//             <div className="space-y-0.5">
//               {filteredNavigation.map((item, index) => {
//                 if (item.isGroup) {
//                   const isGroupActive = getGroupActiveState(item);
//                   const isExpanded = expandedMenus[item.name.replace(/\s/g, '')];
                  
//                   const filteredChildren = item.children.filter(child => 
//                     userRole === 'super_admin' || canAccessMenuItem(child)
//                   );
                  
//                   if (filteredChildren.length === 0) return null;
                  
//                   return (
//                     <div key={item.name} className="mb-1">
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           toggleMenu(item.name.replace(/\s/g, ''));
//                         }}
//                         className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
//                           isGroupActive
//                             ? 'bg-gradient-to-r from-[#a81428] to-[#CF1B34] text-white shadow-md shadow-[#CF1B34]/20'
//                             : 'text-[#1a1a1a] hover:bg-[#faf0f1]'
//                         }`}
//                       >
//                         <div className="flex items-center gap-3">
//                           <item.icon className={`w-5 h-5 ${
//                             isGroupActive ? 'text-white' : 'text-[#CF1B34]'
//                           }`} />
//                           <span className={isGroupActive ? 'text-white font-semibold' : ''}>{item.name}</span>
//                           {isGroupActive && (
//                             <span className="ml-auto text-xs bg-white text-[#CF1B34] px-2 py-0.5 rounded-full">
//                               {filteredChildren.length}
//                             </span>
//                           )}
//                         </div>
//                         {isExpanded ? (
//                           <ChevronUp className={`w-4 h-4 ${isGroupActive ? 'text-white' : 'text-[#CF1B34]'}`} />
//                         ) : (
//                           <ChevronDown className={`w-4 h-4 ${isGroupActive ? 'text-white' : 'text-[#CF1B34]'}`} />
//                         )}
//                       </button>

//                       {isExpanded && (
//                         <div className="ml-4 mt-2 space-y-1 border-l-2 border-[#f5dcdf] pl-3">
//                           {filteredChildren.map((child) => {
//                             const active = isActive(child.href);
//                             return (
//                               <div
//                                 key={child.name}
//                                 onClick={(e) => handleNavigation(child.href, e)}
//                                 className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
//                                   active
//                                     ? 'bg-gradient-to-r from-[#a81428] to-[#CF1B34] text-white shadow-md shadow-[#CF1B34]/20'
//                                     : 'text-[#1a1a1a] hover:bg-[#faf0f1]'
//                                 }`}
//                               >
//                                 <child.icon className={`w-4 h-4 ${
//                                   active ? 'text-white' : 'text-[#CF1B34]'
//                                 }`} />
//                                 <span>{child.name}</span>
//                                 {active && <ChevronRight className="w-3 h-3 ml-auto text-white" />}
//                               </div>
//                             );
//                           })}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 }
                
//                 const active = isActive(item.href);
//                 return (
//                   <div
//                     key={item.name}
//                     onClick={(e) => handleNavigation(item.href, e)}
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

//           {/* Logout */}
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
//           <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e6e6e6] shadow-sm" style={{ margin: 0 }}>
//             <div className="px-4 sm:px-6 lg:px-8" style={{ margin: 0 }}>
//               <div className="flex items-center justify-between h-20" style={{ margin: 0 }}>
//                 <div className="flex items-center gap-3">
//                   <button
//                     onClick={() => setSidebarOpen(true)}
//                     className="lg:hidden w-10 h-10 rounded-lg bg-[#faf0f1] flex items-center justify-center text-[#CF1B34] hover:bg-[#f5dcdf] transition-colors"
//                   >
//                     <Menu className="w-5 h-5" />
//                   </button>
                  
//                   <div className="lg:hidden">
//                     <DynamicLogo 
//                       textClassName="text-lg font-bold text-[#1a1a1a]"
//                       iconClassName="w-6 h-6 text-[#CF1B34]"
//                     />
//                   </div>
                  
//                   {user && (
//                     <div className="hidden lg:flex items-center gap-2">
//                       <span className="text-lg md:text-2xl font-light text-[#1a1a1a]">Welcome back,</span>
//                       <span className="text-lg md:text-2xl font-medium text-[#CF1B34]">
//                         {user.contactPerson || 'Admin'}
//                       </span>
//                       <Sparkles className="w-5 h-5 text-[#CF1B34] hidden md:block" />
                      
//                       <span className={`ml-2 text-xs font-medium px-2 py-1 rounded-full border ${roleInfo.badgeColor} hidden md:inline-flex items-center gap-1`}>
//                         <roleInfo.icon className="w-3 h-3" />
//                         {roleInfo.name}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <Link 
//                     href="/" 
//                     className="w-10 h-10 rounded-lg bg-[#faf0f1] flex items-center justify-center text-[#CF1B34] hover:bg-[#f5dcdf] transition-colors group"
//                     title="Go to Homepage"
//                   >
//                     <Store className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                   </Link>

//                   {user && (
//                     <div className="relative">
//                       <button
//                         onClick={() => setUserMenuOpen(!userMenuOpen)}
//                         className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-lg hover:bg-[#faf0f1] transition-colors"
//                       >
//                         <div className="text-right hidden md:block">
//                           <p className="text-sm font-medium text-[#1a1a1a]">{user.contactPerson || 'Admin'}</p>
//                           <p className="text-xs text-[#6b6b6b]">{user.email}</p>
//                         </div>
//                         <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-[#a81428] to-[#CF1B34] shadow-md shadow-[#CF1B34]/20">
//                           {user.contactPerson?.charAt(0) || user.email?.charAt(0)}
//                         </div>
//                         <ChevronDown className={`w-4 h-4 text-[#CF1B34] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
//                       </button>

//                       {userMenuOpen && (
//                         <>
//                           <div 
//                             className="fixed inset-0 z-40"
//                             onClick={() => setUserMenuOpen(false)}
//                           />
//                           <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-[#e6e6e6] py-2 z-50">
//                             <div className="px-4 py-3 border-b border-[#e6e6e6] bg-[#fafafa] rounded-t-2xl">
//                               <p className="text-sm font-semibold text-[#1a1a1a]">{user.contactPerson || 'Admin'}</p>
//                               <p className="text-xs text-[#6b6b6b] truncate mt-0.5">{user.email}</p>
//                               <div className="flex items-center gap-2 mt-2">
//                                 <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${roleInfo.badgeColor}`}>
//                                   {roleInfo.name}
//                                 </span>
//                                 <Sparkles className="w-3 h-3 text-[#CF1B34]" />
//                               </div>
//                             </div>
                            
//                             {userRole === 'super_admin' && (
//                               <div
//                                 onClick={(e) => {
//                                   setUserMenuOpen(false);
//                                   handleNavigation('/authorize/role-management', e);
//                                 }}
//                                 className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a] hover:bg-[#faf0f1] transition-colors cursor-pointer"
//                               >
//                                 <ShieldCheck className="w-4 h-4 text-[#CF1B34]" />
//                                 <span>Role Management</span>
//                               </div>
//                             )}
                            
//                             <div
//                               onClick={(e) => {
//                                 setUserMenuOpen(false);
//                                 handleNavigation('/authorize/settings', e);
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

//           <main className="" style={{ margin: 0, padding: 0 }}>
//             {children}
//           </main>
//         </div>
//       </div>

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

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare,
  FileText,
  Package,
  FolderPlus,
  Gift,
  ShoppingBag,
  Ticket,
  Award,
  UserPlus,
  UserCog,
  Users,
  Newspaper,
  Star,
  Settings,
  LogOut,
  Menu,
  ChevronDown,
  Home,
  ChevronRight,
  ChevronLeft,

  Truck,
  ScanBarcode,
  QrCode,
  Cpu,
  Smartphone,
  Shield,
  LayoutTemplate,
  PanelTop,
  Tag,
  Sparkles,
  Heart,
  Store,
  ShieldCheck,
  UsersRound,
  Headphones,
  Settings2,
  UserCheck,
  Zap,
  Battery,
  ChevronUp,
  Globe,
  Phone,
  Building2,
  CircleAlert,
  Ban,
  Bike,
  Layers,
  SquareStack,
  Box,
  Palette,
  Blocks,
  Code2,
  Database,
  UserCog2,
  Images,
  MessageCircle,
  Mail,
  GiftIcon,
  Video,
  BookOpen,
  Boxes,
  PackageCheck,
  PackageX,
  TriangleAlert,
  PackagePlus,
  RotateCcw,
  CopyCheck,
  BadgeDollarSign,
  BadgeCheck,
  Calculator,
  TicketPercent,
  
  
} from 'lucide-react';
import DynamicLogo from '../components/DynamicLogo';
import { FaChartLine } from 'react-icons/fa';

export default function AuthorizeLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);
  const [userPermissions, setUserPermissions] = useState([]);
  const [dashboardAccess, setDashboardAccess] = useState([]);
  const [expandedMenus, setExpandedMenus] = useState({
    websiteLayout: true,
    ordersGroup: true,
    productsGroup: true,
    pixelGroup: true,
    usersGroup: true,
    inventoryGroup: true,
  });
  const pathname = usePathname();
  const router = useRouter();

  const toggleMenu = useCallback((menuKey) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  }, []);

  const normalizePath = useCallback((path) => {
    if (path && path !== '/' && path.endsWith('/')) {
      return path.slice(0, -1);
    }
    return path;
  }, []);

  const isActive = useCallback((href) => {
    const currentPath = normalizePath(pathname);
    
    if (href === '/authorize/dashboard') {
      return currentPath === '/authorize/dashboard';
    }

    if (href === '/authorize/create-order') {
      return currentPath === '/authorize/create-order';
    }
    
    if (href === '/authorize/orders') {
      return currentPath === '/authorize/orders' || currentPath.startsWith('/authorize/orders/');
    }
    
    if (href === '/authorize/incomplete-orders') {
      return currentPath === '/authorize/incomplete-orders' || currentPath.startsWith('/authorize/incomplete-orders/');
    }
    
    if (href === '/authorize/order-restrictions') {
      return currentPath === '/authorize/order-restrictions' || currentPath.startsWith('/authorize/order-restrictions/');
    }
    
    if (href === '/authorize/courier-settings') {
      return currentPath === '/authorize/courier-settings' || currentPath.startsWith('/authorize/courier-settings/');
    }
    
    if (href === '/authorize/courier-score-page') {
      return currentPath === '/authorize/courier-score-page' || currentPath.startsWith('/authorize/courier-score-page/');
    }
    
    if (href === '/authorize/all-products') {
      const matches = ['/authorize/all-products', '/authorize/editProduct', '/authorize/viewProduct', '/authorize/product'].some(route => currentPath === route);
      return matches || currentPath.startsWith('/authorize/products/');
    }
    
    if (href === '/authorize/create-products') {
      return ['/authorize/create-products', '/authorize/createProduct'].some(route => currentPath === route);
    }
    
    if (href === '/authorize/create-categories') {
      return ['/authorize/create-categories', '/authorize/createCategory'].some(route => currentPath === route);
    } 
    
    

    if (href === '/authorize/anime-categories') {
      return currentPath === '/authorize/anime-categories';
    } 
    if (href === '/authorize/barcodes') {
      return currentPath === '/authorize/barcodes';
    } 
    
    if (href === '/authorize/barcode-scanner') {
      return currentPath === '/authorize/barcode-scanner';
    } 
    
    if (href === '/authorize/tags') {
      return currentPath === '/authorize/tags';
    }

    if (href === '/authorize/brand-management') {
      return currentPath === '/authorize/brand-management';
    } 
    
    if (href === '/authorize/restock') {
      return currentPath === '/authorize/restock';
    }

    if (href === '/authorize/pixel-settings') {
      return currentPath === '/authorize/pixel-settings';
    }
    
    if (href === '/authorize/custom-code') {
      return currentPath === '/authorize/custom-code';
    }

    if (href === '/authorize/create-users') {
      return ['/authorize/create-users', '/authorize/createUser'].some(route => currentPath === route);
    }
    
    if (href === '/authorize/manage-users') {
      return currentPath === '/authorize/manage-users' || currentPath === '/authorize/editUser' || currentPath.startsWith('/authorize/manage-users/');
    }
    
    if (href === '/authorize/all-customers') {
      return currentPath === '/authorize/all-customers' || currentPath === '/authorize/customer' || currentPath.startsWith('/authorize/all-customers/');
    }
    
    if (href === '/authorize/role-management') {
      return currentPath === '/authorize/role-management';
    }

    if (href === '/authorize/returned-items') {
      return currentPath === '/authorize/returned-items' || currentPath.startsWith('/authorize/returned-items/');
    }

    if (href === '/authorize/delivery-settings') {
      return currentPath === '/authorize/delivery-settings';
    } 

    if (href === '/authorize/reward-point') {
      return currentPath === '/authorize/reward-point';
    }
    
    if (href === '/authorize/coupon') {
      return currentPath === '/authorize/coupon';
    }
    
    if (href === '/authorize/create-banner') {
      return currentPath === '/authorize/create-banner';
    }
    
    if (href === '/authorize/deal-management') {
      return currentPath === '/authorize/deal-management';
    }
    if (href === '/authorize/review-management') {
      return currentPath === '/authorize/review-management';
    }
    if (href === '/authorize/sale-banner') {
      return currentPath === '/authorize/sale-banner';
    }
    
    if (href === '/authorize/trust-results-management') {
      return currentPath === '/authorize/trust-results-management';
    }

    if (href === '/authorize/platform-sales') {
      return currentPath === '/authorize/platform-sales' ||
             currentPath.startsWith('/authorize/platform-sales/');
    }
    
    if (href === '/authorize/settings') {
      return currentPath === '/authorize/settings' || currentPath.startsWith('/authorize/settings/');
    }

    if (href === '/authorize/footer') {
      return currentPath === '/authorize/footer';
    }

    if (href === '/authorize/support') {
      return currentPath === '/authorize/support';
    }
    
    if (href === '/authorize/navbar-management') {
      return currentPath === '/authorize/navbar-management';
    }
    
    if (href === '/authorize/homepage-management') {
      return currentPath === '/authorize/homepage-management';
    } 
    
    if (href === '/authorize/action-figure-management') {
      return currentPath === '/authorize/action-figure-management';
    }
    
    if (href === '/authorize/terms-management') {
      return currentPath === '/authorize/terms-management';
    }
    if (href === '/authorize/why-choose-us-management') {
      return currentPath === '/authorize/why-choose-us-management';
    }
    
    if (href === '/authorize/privacy-management') {
      return currentPath === '/authorize/privacy-management';
    }
    
    if (href === '/authorize/contact-management') {
      return currentPath === '/authorize/contact-management';
    }
    
    if (href === '/authorize/about-management') {
      return currentPath === '/authorize/about-management';
    }

    if (href === '/authorize/duplicate-customer') {
      return currentPath === '/authorize/duplicate-customer' ||
             currentPath.startsWith('/authorize/duplicate-customer/');
    }

    if (href === '/authorize/stock-alert') {
      return currentPath === '/authorize/stock-alert' ||
             currentPath.startsWith('/authorize/stock-alert/');
    }

    if (href === '/authorize/showroom-pos') {
      return currentPath === '/authorize/showroom-pos' ||
             currentPath.startsWith('/authorize/showroom-pos/');
    }
    
    if (href === '/authorize/manage-reviews') {
      return currentPath === '/authorize/manage-reviews';
    } 
    if (href === '/authorize/product-cost') {
      return currentPath === '/authorize/product-cost';
    } 
    if (href === '/authorize/media-library') {
      return currentPath === '/authorize/media-library';
    } 
    if (href === '/authorize/profit-margin') {
      return currentPath === '/authorize/profit-margin';
    } 
    if (href === '/authorize/floating-contact-settings') {
      return currentPath === '/authorize/floating-contact-settings';
    }
    if (href === '/authorize/email-settings') {
      return currentPath === '/authorize/email-settings';
    }

    return false;
  }, [pathname, normalizePath]);

  const isChildActive = useCallback((childHrefs) => {
    return childHrefs.some(href => isActive(href));
  }, [isActive]);

  const canAccessMenuItem = useCallback((menuItem) => {
    if (userRole === 'super_admin') return true;
    
    const oldToNewKeyMap = {
      'analytics': 'dashboard',
      'orders': 'all_orders',
      'products': 'all_products',
      'banners': 'manage_banner',
      'content': 'manage_navbar',
      'users': 'manage_users',
      'roles': 'role_management',
      'delivery': 'delivery_settings',
      'media': 'media_library',
      'homepage': 'manage_homepage',
      'reviews': 'manage_reviews',
      'settings': 'settings',
      'create_order': 'create_order',
      'why_choose_us': 'manage_why_choose_us',
      'inventory': 'inventory',
      'returned_items': 'returned_items',
      'stock_alert': 'stock_alert',
      'showroom_pos': 'showroom_pos',
    };
    
    const normalizedDashboardAccess = dashboardAccess.map(key => {
      if (key === 'achievement_management') return 'review_management';
      if (key === 'video_management') return 'sale_banner_management';
      if (key === 'manage_courses') return 'reward_point_management';
      return key;
    });

    if (typeof menuItem === 'string') {
      const newKey = oldToNewKeyMap[menuItem] || menuItem;
      return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(menuItem);
    }
    
    if (menuItem.children) {
      return menuItem.children.some(child => {
        const newKey = oldToNewKeyMap[child.accessKey] || child.accessKey;
        return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(child.accessKey);
      });
    }
    
    if (menuItem.accessKey) {
      const newKey = oldToNewKeyMap[menuItem.accessKey] || menuItem.accessKey;
      return normalizedDashboardAccess.includes(newKey) || normalizedDashboardAccess.includes(menuItem.accessKey);
    }
    
    return false;
  }, [userRole, dashboardAccess]);

  // Role info — ToyMart blue palette
  const getRoleInfo = useCallback((role) => {
    const roleMap = {
      super_admin: { 
        name: 'Super Administrator', 
        icon: ShieldCheck,
        color: 'from-[#2662a0] to-[#3279B7]',
        badgeColor: 'bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30'
      },
      admin: { 
        name: 'Administrator', 
        icon: UsersRound,
        color: 'from-[#2662a0] to-[#3279B7]',
        badgeColor: 'bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30'
      },
      moderator: { 
        name: 'Moderator', 
        icon: Shield,
        color: 'from-[#2662a0] to-[#3279B7]',
        badgeColor: 'bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30'
      },
      call_center_agent: { 
        name: 'Call Center Agent', 
        icon: Headphones,
        color: 'from-[#2662a0] to-[#3279B7]',
        badgeColor: 'bg-[#eaf3fb] text-[#3279B7] border-[#3279B7]/30'
      }
    };
    return roleMap[role] || roleMap.admin;
  }, []);

  const navigationItems = useMemo(() => [
    { 
      name: 'Dashboard', 
      href: '/authorize/dashboard', 
      icon: LayoutDashboard,
      accessKey: 'dashboard'
    },
    { 
      name: 'Profit Margin', 
      href: '/authorize/profit-margin', 
      icon: FaChartLine,
      accessKey: 'profit_margin'
    },
    {
      name: 'Orders',
      isGroup: true,
      accessKey: 'orders',
      icon: ShoppingBag,
      children: [
        {
          name: 'Create Order',
          href: '/authorize/create-order',
          icon: ShoppingBag,
          accessKey: 'create_order'
        },
        { 
          name: 'All Orders', 
          href: '/authorize/orders', 
          icon: MessageSquare,
          accessKey: 'all_orders'
        },
        { 
          name: 'Incomplete Orders', 
          href: '/authorize/incomplete-orders', 
          icon: CircleAlert,
          accessKey: 'incomplete_orders'
        },
        { 
          name: 'Order Restriction', 
          href: '/authorize/order-restrictions', 
          icon: Ban,
          accessKey: 'order_restrictions'
        },
        { 
          name: 'Courier Settings', 
          href: '/authorize/courier-settings', 
          icon: Bike,
          accessKey: 'courier_settings'
        },
        { 
          name: 'Courier Score', 
          href: '/authorize/courier-score-page', 
          icon: BadgeCheck,
          accessKey: 'courier_score'
        }
      ]
    },
    {
      name: 'Products',
      isGroup: true,
      accessKey: 'products',
      icon: Box,
      children: [
        { 
          name: 'All Products', 
          href: '/authorize/all-products', 
          icon: ShoppingBag,
          accessKey: 'all_products'
        },
        { 
          name: 'Create Products', 
          href: '/authorize/create-products', 
          icon: Gift,
          accessKey: 'create_products'
        },
        { 
          name: 'Cost Settings', 
          href: '/authorize/product-cost', 
          icon: Calculator,
          accessKey: 'product_cost'
        },
        { 
          name: 'Create Category', 
          href: '/authorize/create-categories', 
          icon: FolderPlus,
          accessKey: 'create_category'
        }, 
        { 
          name: 'Anime Category', 
          href: '/authorize/anime-categories', 
          icon: FolderPlus,
          accessKey: 'manage_anime_categories'
        },
        { 
          name: 'All Barcodes',
          href: '/authorize/barcodes', 
          icon: QrCode,
          accessKey: 'all_barcodes'
        },
        { 
          name: ' Barcodes Scan',
          href: '/authorize/barcode-scanner', 
          icon: ScanBarcode,
          accessKey: 'barcode_scanner'
        },
        { 
          name: 'Manage Brands', 
          href: '/authorize/brand-management', 
          icon: Tag,
          accessKey: 'manage_brands'
        },
        { 
          name: 'Manage Tags', 
          href: '/authorize/tags', 
          icon: Layers,
          accessKey: 'manage_tags'
        }
      ]
    },
    {
      name: 'Website Layout',
      isGroup: true,
      accessKey: 'banners',
      icon: LayoutTemplate,
      children: [
        { 
          name: 'Manage Navbar', 
          href: '/authorize/navbar-management', 
          icon: Menu,
          accessKey: 'manage_navbar'
        },
        { 
          name: 'Create Banner', 
          href: '/authorize/create-banner', 
          icon: PanelTop,
          accessKey: 'create_banner'
        },
        {
          name: 'Deal Management',
          href: '/authorize/deal-management',
          icon: GiftIcon,
          accessKey: 'deal_management'
        },
        {
          name: 'Sale Banner Management',
          href: '/authorize/sale-banner',
          icon: Video,
          accessKey: 'sale_banner_management'
        },
        {
          name: 'Review Management',
          href: '/authorize/review-management',
          icon: Award,
          accessKey: 'review_management'
        },
        {
          name: 'All Blogs',
          href: '/authorize/all-blogs',
          icon: BookOpen,
          accessKey: 'all_blogs'
        },
         {
      name: 'Manage Review Video',
      href: '/authorize/manage-review-video',
      icon: Video,
      accessKey: 'manage_review_video'
    },
        { 
          name: 'Manage Homepage', 
          href: '/authorize/homepage-management', 
          icon: Store,
          accessKey: 'manage_homepage'
        },
        
      { 
          name: 'Manage Action Figure', 
          href: '/authorize/action-figure-management', 
          icon: Store,
          accessKey: 'action-figure-management'
        },
        { 
          name: 'Manage Footer', 
          href: '/authorize/footer', 
          icon: Globe,
          accessKey: 'manage_footer'
        },
        { 
          name: 'Terms Management', 
          href: '/authorize/terms-management', 
          icon: FileText,
          accessKey: 'terms_management'
        },
        { 
          name: 'Privacy Management', 
          href: '/authorize/privacy-management', 
          icon: Shield,
          accessKey: 'privacy_management'
        },
        { 
          name: 'Contact Management', 
          href: '/authorize/contact-management', 
          icon: Phone,
          accessKey: 'contact_management'
        },
        { 
          name: 'About Management', 
          href: '/authorize/about-management', 
          icon: Building2,
          accessKey: 'about_management'
        }
      ]
    },
    {
      name: 'Inventory',
      isGroup: true,
      accessKey: 'inventory',
      icon: Boxes,
      children: [
        {
          name: 'Returned Items',
          href: '/authorize/returned-items',
          icon: RotateCcw,
          accessKey: 'returned_items'
        },
        {
          name: 'Stock Alert',
          href: '/authorize/stock-alert',
          icon: TriangleAlert,
          accessKey: 'stock_alert',
        },
        {
          name: 'Restock Item',
          href: '/authorize/restock',
          icon: PackagePlus,
          accessKey: 'restock'
        },
        {
          name: 'Duplicate Customer',
          href: '/authorize/duplicate-customer',
          icon: CopyCheck,
          accessKey: 'duplicate_customer'
        },
        {
          name: 'Platform Sale Details',
          href: '/authorize/platform-sales',
          icon: BadgeDollarSign,
          accessKey: 'platform_sales'
        },
        {
          name: 'Showroom POS',
          href: '/authorize/showroom-pos',
          icon: ScanBarcode,
          accessKey: 'showroom_pos',
        },
      ]
    },
    {
      name: 'Pixel',
      isGroup: true,
      accessKey: 'content',
      icon: Code2,
      children: [
        { 
          name: 'Pixel Settings', 
          href: '/authorize/pixel-settings', 
          icon: Database,
          accessKey: 'pixel_settings'
        },
        { 
          name: 'Custom Code', 
          href: '/authorize/custom-code', 
          icon: Code2,
          accessKey: 'custom_code'
        }
      ]
    },
    { 
      name: 'Manage Reward Point', 
      href: '/authorize/reward-point', 
      icon: BookOpen,
      accessKey: 'reward_point_management'
    },
    { 
      name: 'Manage Coupon', 
      href: '/authorize/coupon', 
      icon: TicketPercent,
      accessKey: 'coupons'
    },
    { 
      name: 'Manage Reviews', 
      href: '/authorize/manage-reviews', 
      icon: Star,
      accessKey: 'manage_reviews'
    },
   
    {
      name: 'User Management',
      isGroup: true,
      accessKey: 'users',
      icon: Users,
      children: [
        { 
          name: 'Create Users', 
          href: '/authorize/create-users', 
          icon: UserPlus,
          accessKey: 'create_users'
        },
        { 
          name: 'Manage Users', 
          href: '/authorize/manage-users', 
          icon: UserCog,
          accessKey: 'manage_users'
        },
        { 
          name: 'Create & Manage Customers', 
          href: '/authorize/all-customers', 
          icon: UsersRound,
          accessKey: 'manage_customers'
        },
        { 
          name: 'Role Management', 
          href: '/authorize/role-management', 
          icon: ShieldCheck,
          accessKey: 'role_management'
        },
      ]
    },
    { 
      name: 'Delivery Settings', 
      href: '/authorize/delivery-settings', 
      icon: Truck,
      accessKey: 'delivery_settings'
    },

     { 
      name: 'Floating Contact Settings', 
      href: '/authorize/floating-contact-settings', 
      icon: Truck,
      accessKey: 'floating_contact_settings'
    },
    { 
      name: 'Media Library', 
      href: '/authorize/media-library', 
      icon: Images,
      accessKey: 'media_library'
    },
    { 
      name: 'Email Settings', 
      href: '/authorize/email-settings', 
      icon: Mail,
      accessKey: 'email_settings'
    },
    { 
      name: 'Settings', 
      href: '/authorize/settings', 
      icon: Settings,
      accessKey: 'settings'
    }
  ], []);

  const filteredNavigation = useMemo(() => {
    return navigationItems.filter(item => {
      if (item.isGroup) {
        return item.children.some(child => canAccessMenuItem(child));
      }
      return canAccessMenuItem(item);
    });
  }, [navigationItems, canAccessMenuItem]);

  const getGroupActiveState = useCallback((group) => {
    if (!group.isGroup) return false;
    const childHrefs = group.children.map(child => child.href);
    return isChildActive(childHrefs);
  }, [isChildActive]);

  const handleNavigation = useCallback((href, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    console.log('🔄 Navigating to:', href);
    setSidebarOpen(false);
    
    const problemRoutes = ['/authorize/dashboard', '/authorize/create-products' ,  '/authorize/all-products', '/authorize/manage-users' , '/authorize/create-users', '/authorize/banner-management',];
    if (problemRoutes.includes(href)) {
      window.location.href = href;
    } else {
      router.push(href);
    }
  }, [router]);

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      console.log('No token or user data found, redirecting to login');
      logout();
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      console.log('Parsed user data:', parsedUser);
      console.log('User role:', parsedUser.role);
      console.log('Dashboard Access:', parsedUser.dashboardAccess);
      
      const adminRoles = ['super_admin', 'admin', 'moderator', 'call_center_agent'];
      
      if (!adminRoles.includes(parsedUser.role)) {
        console.log('Unauthorized admin access attempt by:', parsedUser.role);
        logout();
        return;
      }

      setUser(parsedUser);
      setUserRole(parsedUser.role);
      setUserPermissions(parsedUser.permissions || []);
      setDashboardAccess(parsedUser.dashboardAccess || []);
      
      console.log('✅ User authenticated successfully:', {
        role: parsedUser.role,
        permissions: parsedUser.permissions || [],
        dashboardAccess: parsedUser.dashboardAccess || []
      });
      
    } catch (error) {
      console.error('Error parsing user data:', error);
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
            setUser(data.user);
            setUserRole(data.user.role);
            setUserPermissions(data.user.permissions || []);
            setDashboardAccess(data.user.dashboardAccess || []);
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchUserData();
  }, [pathname]);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  }, [router]);

  useEffect(() => {
    const fixRoute = () => {
      const currentPath = window.location.pathname;
      const problemRoutes = ['/authorize/dashboard', '/authorize/create-products', '/authorize/all-products', '/authorize/manage-users', '/authorize/create-users', '/authorize/banner-management'];
      
      if (problemRoutes.includes(currentPath) && currentPath !== pathname) {
        console.log('🔄 Fixing broken route:', currentPath);
        router.replace(currentPath);
      }
    };

    fixRoute();

    const handlePopState = () => {
      const newPath = window.location.pathname;
      if (newPath !== pathname) {
        router.push(newPath);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3279B7] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6b6b6b] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  const roleInfo = getRoleInfo(userRole);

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
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar - White + ToyMart Blue */}
        <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl border-r border-[#e6e6e6] transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${sidebarCollapsed ? 'lg:-translate-x-full' : 'lg:translate-x-0'}`}>
          <button onClick={() => { setSidebarCollapsed(true); setSidebarOpen(false); }} aria-label="Collapse sidebar" title="Collapse sidebar" className="absolute right-3 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#eaf3fb] text-[#3279B7] transition-colors hover:bg-[#d4e6f5]"><ChevronLeft className="h-5 w-5" /></button>
          <div className="h-20 flex items-center justify-center px-6 border-b border-[#e6e6e6] bg-white">
            <DynamicLogo 
              className="justify-center"
              textClassName="text-xl font-bold text-[#1a1a1a]"
              iconClassName="w-8 h-8 text-[#3279B7]"
              linkClassName="justify-center"
            />
          </div>

          {user && (
            <div className="px-4 py-4 border-b border-[#e6e6e6] bg-[#fafafa]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-lg bg-gradient-to-r from-[#2662a0] to-[#3279B7]">
                  {user.contactPerson?.charAt(0) || user.email?.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a1a1a] truncate">
                    {user.contactPerson || 'Admin User'}
                  </p>
                  <p className="text-xs text-[#6b6b6b] truncate mt-0.5">
                    {user.email}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${roleInfo.badgeColor}`}>
                      {roleInfo.name}
                    </span>
                    <roleInfo.icon className="w-3 h-3 text-[#3279B7] ml-1" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="px-3 py-4 h-[calc(100vh-11rem)] overflow-y-auto pb-24 custom-scroll">
            <div className="space-y-0.5">
              {filteredNavigation.map((item, index) => {
                if (item.isGroup) {
                  const isGroupActive = getGroupActiveState(item);
                  const isExpanded = expandedMenus[item.name.replace(/\s/g, '')];
                  
                  const filteredChildren = item.children.filter(child => 
                    userRole === 'super_admin' || canAccessMenuItem(child)
                  );
                  
                  if (filteredChildren.length === 0) return null;
                  
                  return (
                    <div key={item.name} className="mb-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMenu(item.name.replace(/\s/g, ''));
                        }}
                        className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                          isGroupActive
                            ? 'bg-gradient-to-r from-[#2662a0] to-[#3279B7] text-white shadow-md shadow-[#3279B7]/20'
                            : 'text-[#1a1a1a] hover:bg-[#eaf3fb]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className={`w-5 h-5 ${
                            isGroupActive ? 'text-white' : 'text-[#3279B7]'
                          }`} />
                          <span className={isGroupActive ? 'text-white font-semibold' : ''}>{item.name}</span>
                          {isGroupActive && (
                            <span className="ml-auto text-xs bg-white text-[#3279B7] px-2 py-0.5 rounded-full">
                              {filteredChildren.length}
                            </span>
                          )}
                        </div>
                        {isExpanded ? (
                          <ChevronUp className={`w-4 h-4 ${isGroupActive ? 'text-white' : 'text-[#3279B7]'}`} />
                        ) : (
                          <ChevronDown className={`w-4 h-4 ${isGroupActive ? 'text-white' : 'text-[#3279B7]'}`} />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="ml-4 mt-2 space-y-1 border-l-2 border-[#d4e6f5] pl-3">
                          {filteredChildren.map((child) => {
                            const active = isActive(child.href);
                            return (
                              <div
                                key={child.name}
                                onClick={(e) => handleNavigation(child.href, e)}
                                className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                                  active
                                    ? 'bg-gradient-to-r from-[#2662a0] to-[#3279B7] text-white shadow-md shadow-[#3279B7]/20'
                                    : 'text-[#1a1a1a] hover:bg-[#eaf3fb]'
                                }`}
                              >
                                <child.icon className={`w-4 h-4 ${
                                  active ? 'text-white' : 'text-[#3279B7]'
                                }`} />
                                <span>{child.name}</span>
                                {active && <ChevronRight className="w-3 h-3 ml-auto text-white" />}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }
                
                const active = isActive(item.href);
                return (
                  <div
                    key={item.name}
                    onClick={(e) => handleNavigation(item.href, e)}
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

          {/* Logout */}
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
        {sidebarCollapsed && <button onClick={() => setSidebarCollapsed(false)} aria-label="Show sidebar" title="Show sidebar" className="fixed left-3 top-5 z-40 hidden h-10 w-10 items-center justify-center rounded-full border border-[#3279B7]/20 bg-[#3279B7] text-white shadow-md transition hover:bg-[#074882] lg:flex"><Menu className="h-5 w-5" /></button>}
        <div className={`${sidebarCollapsed ? 'lg:ml-0' : 'lg:ml-72'} min-h-screen -mt-16 transition-[margin] duration-300`}>
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e6e6e6] shadow-sm" style={{ margin: 0 }}>
            <div className="px-4 sm:px-6 lg:px-8" style={{ margin: 0 }}>
              <div className="flex items-center justify-between h-20" style={{ margin: 0 }}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden w-10 h-10 rounded-lg bg-[#eaf3fb] flex items-center justify-center text-[#3279B7] hover:bg-[#d4e6f5] transition-colors"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                  
                  <div className="lg:hidden">
                    <DynamicLogo 
                      textClassName="text-lg font-bold text-[#1a1a1a]"
                      iconClassName="w-6 h-6 text-[#3279B7]"
                    />
                  </div>
                  
                  {user && (
                    <div className="hidden lg:flex items-center gap-2">
                      <span className="text-lg md:text-2xl font-light text-[#1a1a1a] ml-6">Welcome back,</span>
                      <span className="text-lg md:text-2xl font-medium text-[#3279B7]">
                        {user.contactPerson || 'Admin'}
                      </span>
                      <Sparkles className="w-5 h-5 text-[#3279B7] hidden md:block" />
                      
                      <span className={`ml-2 text-xs font-medium px-2 py-1 rounded-full border ${roleInfo.badgeColor} hidden md:inline-flex items-center gap-1`}>
                        <roleInfo.icon className="w-3 h-3" />
                        {roleInfo.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Link 
                    href="/" 
                    className="w-10 h-10 rounded-lg bg-[#eaf3fb] flex items-center justify-center text-[#3279B7] hover:bg-[#d4e6f5] transition-colors group"
                    title="Go to Homepage"
                  >
                    <Store className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </Link>

                  {user && (
                    <div className="relative">
                      <button
                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                        className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-lg hover:bg-[#eaf3fb] transition-colors"
                      >
                        <div className="text-right hidden md:block">
                          <p className="text-sm font-medium text-[#1a1a1a]">{user.contactPerson || 'Admin'}</p>
                          <p className="text-xs text-[#6b6b6b]">{user.email}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-[#2662a0] to-[#3279B7] shadow-md shadow-[#3279B7]/20">
                          {user.contactPerson?.charAt(0) || user.email?.charAt(0)}
                        </div>
                        <ChevronDown className={`w-4 h-4 text-[#3279B7] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {userMenuOpen && (
                        <>
                          <div 
                            className="fixed inset-0 z-40"
                            onClick={() => setUserMenuOpen(false)}
                          />
                          <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-[#e6e6e6] py-2 z-50">
                            <div className="px-4 py-3 border-b border-[#e6e6e6] bg-[#fafafa] rounded-t-2xl">
                              <p className="text-sm font-semibold text-[#1a1a1a]">{user.contactPerson || 'Admin'}</p>
                              <p className="text-xs text-[#6b6b6b] truncate mt-0.5">{user.email}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${roleInfo.badgeColor}`}>
                                  {roleInfo.name}
                                </span>
                                <Sparkles className="w-3 h-3 text-[#3279B7]" />
                              </div>
                            </div>
                            
                            {userRole === 'super_admin' && (
                              <div
                                onClick={(e) => {
                                  setUserMenuOpen(false);
                                  handleNavigation('/authorize/role-management', e);
                                }}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a] hover:bg-[#eaf3fb] transition-colors cursor-pointer"
                              >
                                <ShieldCheck className="w-4 h-4 text-[#3279B7]" />
                                <span>Role Management</span>
                              </div>
                            )}
                            
                            <div
                              onClick={(e) => {
                                setUserMenuOpen(false);
                                handleNavigation('/authorize/settings', e);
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

          <main className="" style={{ margin: 0, padding: 0 }}>
            {children}
          </main>
        </div>
      </div>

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
