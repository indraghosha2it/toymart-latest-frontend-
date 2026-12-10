
// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
// import {
//   Trash2,
//   GripVertical,
//   Save,
//   RotateCcw,
//   ChevronRight,
//   FolderTree,
//   Link2,
//   Menu,
//   Loader2,
//   X,
//   Upload,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   Search,
//   ShoppingCart,
//   UserCircle,
//   ArrowLeft,
//   RefreshCw,
//   Package,
//   Heart,
//   Flower2,
//   Tag,
//   Truck,
// } from 'lucide-react';
// import ProtectedRoute from '@/app/components/ProtectedRoute';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// // ============================================================
// // LOGO UPLOAD COMPONENT
// // ============================================================
// const LogoUpload = ({ logoUrl, onLogoChange, onLogoRemove }) => {
//   const fileInputRef = useRef(null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [preview, setPreview] = useState(logoUrl || '');

//   useEffect(() => {
//     setPreview(logoUrl || '');
//   }, [logoUrl]);

//   const uploadToCloudinary = async (file) => {
//     const formData = new FormData();
//     formData.append('file', file);
//     formData.append(
//       'upload_preset',
//       process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation'
//     );

//     const response = await fetch(
//       `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
//       { method: 'POST', body: formData }
//     );

//     const data = await response.json();
//     if (data.secure_url) {
//       return { url: data.secure_url, publicId: data.public_id };
//     }
//     throw new Error(data.error?.message || 'Upload failed');
//   };

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const allowedTypes = [
//       'image/jpeg',
//       'image/jpg',
//       'image/png',
//       'image/webp',
//       'image/svg+xml',
//     ];
//     if (!allowedTypes.includes(file.type)) {
//       toast.error('Invalid format. Allowed: JPG, PNG, WebP, SVG');
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error('File too large. Max: 5MB');
//       return;
//     }

//     setIsUploading(true);
//     try {
//       const reader = new FileReader();
//       reader.onload = (event) => setPreview(event.target.result);
//       reader.readAsDataURL(file);

//       const result = await uploadToCloudinary(file);
//       if (result && result.url) {
//         onLogoChange(result.url);
//         toast.success('Logo uploaded successfully!');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       toast.error('Failed to upload logo');
//       setPreview('');
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const handleRemove = () => {
//     setPreview('');
//     onLogoRemove();
//     if (fileInputRef.current) fileInputRef.current.value = '';
//   };

//   return (
//     <div className="space-y-2">
//       {preview ? (
//         <div className="relative inline-block">
//           <div className="flex h-20 w-40 items-center justify-center overflow-hidden rounded-lg border-2 border-black/30 bg-gray-50">
//             <img
//               src={preview}
//               alt="Logo"
//               className="max-h-full max-w-full object-contain"
//               style={{ background: 'transparent' }}
//             />
//           </div>
//           {isUploading && (
//             <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
//               <Loader2 className="h-6 w-6 animate-spin text-white" />
//             </div>
//           )}
//           <button
//             type="button"
//             onClick={handleRemove}
//             className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white transition-colors hover:bg-red-600"
//           >
//             <X className="h-3 w-3" />
//           </button>
//         </div>
//       ) : (
//         <div className="flex items-center gap-3">
//           <button
//             type="button"
//             onClick={() => fileInputRef.current?.click()}
//             disabled={isUploading}
//             className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white transition-colors hover:bg-black disabled:opacity-50"
//           >
//             {isUploading ? (
//               <Loader2 className="h-4 w-4 animate-spin" />
//             ) : (
//               <Upload className="h-4 w-4" />
//             )}
//             {isUploading ? 'Uploading...' : 'Upload Logo'}
//           </button>
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept="image/jpeg,image/jpg,image/png,image/webp,image/svg+xml"
//             className="hidden"
//             onChange={handleFileSelect}
//             disabled={isUploading}
//           />
//           <span className="text-xs text-gray-400">
//             JPG, PNG, WebP, SVG (max 5MB)
//           </span>
//         </div>
//       )}
//     </div>
//   );
// };

// // ============================================================
// // MAIN COMPONENT
// // ============================================================
// export default function NavbarManagement() {
//   const router = useRouter();
//   const [navbar, setNavbar] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [isActive, setIsActive] = useState(true);
//   const [authorized, setAuthorized] = useState(false);

//   /* ---------------- Auth + fetch ---------------- */
//   useEffect(() => {
//     const checkAuthorization = () => {
//       const token = localStorage.getItem('token');
//       const userData = localStorage.getItem('user');

//       if (!token || !userData) {
//         toast.error('Please login first');
//         router.push('/login');
//         return;
//       }

//       try {
//         const parsedUser = JSON.parse(userData);
//         const authorizeRoles = ['admin', 'super_admin', 'moderator'];
//         if (!authorizeRoles.includes(parsedUser.role)) {
//           toast.error('You do not have permission to access this page');
//           router.push('/');
//           return;
//         }
//         setAuthorized(true);
//         fetchNavbarData();
//       } catch (error) {
//         console.error('Error parsing user data:', error);
//         router.push('/login');
//       }
//     };

//     checkAuthorization();
//   }, [router]);

//   const fetchNavbarData = async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         toast.error('Please login first');
//         router.push('/login');
//         return;
//       }

//       const response = await fetch(`${API_URL}/api/navbar/admin`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.status === 401) {
//         toast.error('Session expired. Please login again.');
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//         router.push('/login');
//         return;
//       }

//       if (response.status === 403) {
//         toast.error('You do not have permission to manage navbar');
//         router.push('/authorize/dashboard');
//         return;
//       }

//       const data = await response.json();

//       if (data.success && data.data) {
//         const nb = data.data;
//         nb.categoriesDropdown = nb.categoriesDropdown || {
//           enabled: true,
//           showAllCategories: true,
//           selectedCategoryIds: [],
//         };
//         nb.items = (nb.items || []).map((item) => ({
//           ...item,
//           badge: item.badge || '',
//         }));
//         setNavbar(nb);
//         setCategories(nb.availableCategories || []);
//         setIsActive(nb.isActive !== false);
//       } else {
//         toast.error(data.error || 'Failed to load navbar data');
//       }
//     } catch (error) {
//       console.error('Error fetching navbar:', error);
//       toast.error('Failed to load navbar data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------------- Save ---------------- */
//   const handleSave = async () => {
//     setSaving(true);
//     try {
//       const token = localStorage.getItem('token');

//       const cleanItems = (navbar.items || []).map((item) => ({
//         id: item.id,
//         name: item.name,
//         href: item.href || '',
//         type: item.type || 'link',
//         categoryId: item.categoryId || null,
//         icon: item.icon || 'Package',
//         badge: item.badge || '',
//         order: item.order || 0,
//         isActive: item.isActive !== false,
//         showInMobile: item.showInMobile !== false,
//         requiredRole: item.requiredRole || 'all',
//       }));

//       const response = await fetch(`${API_URL}/api/navbar/admin`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           items: cleanItems,
//           logo: navbar.logo,
//           categoriesDropdown: navbar.categoriesDropdown,
//           isActive,
//         }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         toast.success('Navbar updated successfully!');
//         fetchNavbarData();
//       } else {
//         toast.error(data.error || 'Failed to update navbar');
//       }
//     } catch (error) {
//       console.error('Error saving navbar:', error);
//       toast.error('Failed to save navbar');
//     } finally {
//       setSaving(false);
//     }
//   };

//   /* ---------------- Reset ---------------- */
//   const handleReset = async () => {
//     if (!confirm('Are you sure you want to reset the navbar to default?'))
//       return;

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/api/navbar/admin/reset`, {
//         method: 'POST',
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await response.json();
//       if (data.success) {
//         setNavbar(data.data);
//         setCategories(data.data.availableCategories || []);
//         toast.success('Navbar reset to default!');
//         fetchNavbarData();
//       }
//     } catch (error) {
//       console.error('Error resetting navbar:', error);
//       toast.error('Failed to reset navbar');
//     }
//   };

//   /* ---------------- Item helpers ---------------- */
//   const addNavItem = (type = 'link') => {
//     const newItem = {
//       id: `id_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
//       name: type === 'category' ? 'New Category' : 'New Link',
//       href: type === 'category' ? '' : '/new-link',
//       type,
//       categoryId: null,
//       icon: 'Package',
//       badge: '',
//       order: navbar.items?.length || 0,
//       isActive: true,
//       showInMobile: true,
//       requiredRole: 'all',
//     };

//     setNavbar((prev) => ({
//       ...prev,
//       items: [...(prev.items || []), newItem],
//     }));
//   };

//   const updateNavItem = (index, field, value) => {
//     setNavbar((prev) => {
//       const newItems = [...prev.items];

//       if (field === 'type') {
//         if (value === 'category') {
//           newItems[index] = {
//             ...newItems[index],
//             [field]: value,
//             href: '',
//             categoryId: null,
//             category: null,
//           };
//         } else {
//           newItems[index] = {
//             ...newItems[index],
//             [field]: value,
//             categoryId: null,
//             category: null,
//           };
//         }
//       } else if (field === 'categoryId') {
//         const selectedCategory = categories.find((c) => c._id === value);
//         newItems[index] = {
//           ...newItems[index],
//           [field]: value,
//           name: selectedCategory ? selectedCategory.name : newItems[index].name,
//           href: selectedCategory
//             ? `/products?category=${selectedCategory.slug}`
//             : '',
//           category: selectedCategory || null,
//         };
//       } else {
//         newItems[index] = { ...newItems[index], [field]: value };
//       }

//       return { ...prev, items: newItems };
//     });
//   };

//   const removeNavItem = (index) => {
//     setNavbar((prev) => ({
//       ...prev,
//       items: prev.items.filter((_, i) => i !== index),
//     }));
//   };

//   const getSelectedCategory = (categoryId) =>
//     categories.find((c) => c._id === categoryId);

//   /* ---------------- Categories Dropdown ---------------- */
//   const updateCategoriesDropdown = (field, value) => {
//     setNavbar((prev) => ({
//       ...prev,
//       categoriesDropdown: {
//         ...(prev.categoriesDropdown || {
//           enabled: true,
//           showAllCategories: true,
//           selectedCategoryIds: [],
//         }),
//         [field]: value,
//       },
//     }));
//   };

//   const toggleCategoryInDropdown = (categoryId) => {
//     setNavbar((prev) => {
//       const current = prev.categoriesDropdown?.selectedCategoryIds || [];
//       const exists = current.includes(categoryId);
//       return {
//         ...prev,
//         categoriesDropdown: {
//           ...(prev.categoriesDropdown || {}),
//           selectedCategoryIds: exists
//             ? current.filter((id) => id !== categoryId)
//             : [...current, categoryId],
//         },
//       };
//     });
//   };

//   /* ---------------- Navigation ---------------- */
//   const goBack = () => router.push('/authorize/dashboard');

//   if (!authorized && !loading) return null;

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-white">
//         <div className="text-center">
//           <Loader2 className="mx-auto h-8 w-8 animate-spin text-black" />
//           <p className="mt-2 text-gray-500">Loading navbar data...</p>
//         </div>
//       </div>
//     );
//   }

//   /* ============================================================
//      RENDER
//      ============================================================ */
//   return (
//     <ProtectedRoute pageKey="manage_navbar">
//       <div className="min-h-screen bg-white p-4 sm:p-6">
//         {/* HEADER */}
//         <div className="mb-6 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <button
//               onClick={goBack}
//               className="rounded-lg p-2 text-black transition-colors hover:bg-[#F2F5F0]"
//             >
//               <ArrowLeft className="h-5 w-5" />
//             </button>
//             <div>
//               <h1 className="flex items-center gap-2 text-2xl font-bold text-[#2D1B2E]">
//                 <Menu className="h-6 w-6 text-black" />
//                 Navbar Management
//               </h1>
//               <p className="mt-1 text-sm text-gray-500">
//                 Logo on the left · Search / Wishlist / Track / Cart / Account are
//                 fixed on the right
//               </p>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             <button
//               onClick={handleReset}
//               className="flex items-center gap-2 rounded-lg border border-black/20 bg-[#F2F5F0] px-4 py-2 text-sm text-black transition-colors hover:bg-black/20"
//             >
//               <RotateCcw className="h-4 w-4" />
//               Reset
//             </button>
//             <button
//               onClick={fetchNavbarData}
//               className="rounded-lg p-2 text-black transition-colors hover:bg-[#F2F5F0]"
//             >
//               <RefreshCw className="h-5 w-5" />
//             </button>
//           </div>
//         </div>

//         {/* LOGO SETTINGS */}
//         <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//           <div className="border-b border-gray-100 p-4">
//             <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
//               <AlignLeft className="h-5 w-5 text-black" />
//               Logo Settings
//               <span className="ml-2 text-sm font-normal text-gray-400">
//                 Left Section — Logo & Brand
//               </span>
//             </h2>
//           </div>

//           <div className="space-y-4 p-4">
//             <div>
//               <label className="mb-2 block text-xs font-medium text-[#2D1B2E]">
//                 Logo Image
//               </label>
//               <LogoUpload
//                 logoUrl={navbar?.logo?.logoUrl}
//                 onLogoChange={(url) =>
//                   setNavbar((prev) => ({
//                     ...prev,
//                     logo: { ...prev.logo, logoUrl: url },
//                   }))
//                 }
//                 onLogoRemove={() =>
//                   setNavbar((prev) => ({
//                     ...prev,
//                     logo: { ...prev.logo, logoUrl: '' },
//                   }))
//                 }
//               />
//             </div>

//             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//               <div>
//                 <label className="mb-1 block text-sm font-medium text-gray-700">
//                   Brand Name
//                 </label>
//                 <input
//                   type="text"
//                   value={navbar?.logo?.text || 'TOY Mart'}
//                   onChange={(e) =>
//                     setNavbar((prev) => ({
//                       ...prev,
//                       logo: { ...prev.logo, text: e.target.value },
//                     }))
//                   }
//                   className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                   placeholder="e.g., TOY Mart"
//                 />
//               </div>
//               <div>
//                 <label className="mb-1 block text-sm font-medium text-gray-700">
//                   Highlight Text (Optional)
//                 </label>
//                 <input
//                   type="text"
//                   value={navbar?.logo?.highlightText || ''}
//                   onChange={(e) =>
//                     setNavbar((prev) => ({
//                       ...prev,
//                       logo: { ...prev.logo, highlightText: e.target.value },
//                     }))
//                   }
//                   className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                   placeholder="e.g., Mart"
//                 />
//               </div>
//             </div>

//             {/* Live Preview */}
//             <div className="mt-2 flex items-center rounded-lg border border-gray-200 bg-gray-50 p-3">
//               {navbar?.logo?.logoUrl ? (
//                 <img
//                   src={navbar.logo.logoUrl}
//                   alt="Logo Preview"
//                   className="h-10 w-auto object-contain"
//                 />
//               ) : (
//                 <div className="flex items-center gap-2">
//                   <Flower2 className="h-5 w-5 text-black" />
//                   <span className="text-sm font-bold text-[#2D1B2E]">
//                     {navbar?.logo?.text || 'TOY Mart'}
//                     {navbar?.logo?.highlightText && (
//                       <span className="text-black">
//                         {' '}
//                         {navbar.logo.highlightText}
//                       </span>
//                     )}
//                   </span>
//                 </div>
//               )}
//               <span className="ml-3 text-xs text-gray-400">Preview</span>
//             </div>
//           </div>
//         </div>

//         {/* NAVIGATION ITEMS */}
//         <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//           <div className="border-b border-gray-100 p-4">
//             <div className="flex items-center justify-between">
//               <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
//                 <AlignCenter className="h-5 w-5 text-black" />
//                 Navigation Items
//                 <span className="ml-2 text-sm font-normal text-gray-400">
//                   Center Section — Menu Items
//                 </span>
//               </h2>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => addNavItem('link')}
//                   className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
//                 >
//                   <Link2 className="h-3 w-3" /> Add Link
//                 </button>
//                 <button
//                   onClick={() => addNavItem('category')}
//                   className="flex items-center gap-1 rounded-lg bg-black px-3 py-1.5 text-sm font-medium text-white transition hover:bg-black"
//                 >
//                   <FolderTree className="h-3 w-3" /> Add Category
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="space-y-3 p-4">
//             {(navbar?.items || []).map((item, index) => {
//               const selectedCategory = getSelectedCategory(item.categoryId);

//               return (
//                 <div
//                   key={item.id || index}
//                   className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-black/40"
//                 >
//                   <div className="flex items-start gap-3">
//                     <div className="mt-1 cursor-grab text-gray-400">
//                       <GripVertical className="h-5 w-5" />
//                     </div>

//                     <div className="flex-1 space-y-3">
//                       <div className="flex flex-wrap gap-3">
//                         <div className="min-w-[180px] flex-1">
//                           <label className="mb-1 block text-xs font-medium text-gray-500">
//                             Name
//                           </label>
//                           <input
//                             type="text"
//                             value={item.name}
//                             onChange={(e) =>
//                               updateNavItem(index, 'name', e.target.value)
//                             }
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                           />
//                         </div>

//                         <div className="w-40">
//                           <label className="mb-1 block text-xs font-medium text-gray-500">
//                             Type
//                           </label>
//                           <select
//                             value={item.type || 'link'}
//                             onChange={(e) =>
//                               updateNavItem(index, 'type', e.target.value)
//                             }
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                           >
//                             <option value="link">Link</option>
//                             <option value="category">Category</option>
//                           </select>
//                         </div>

//                         <div className="w-40">
//                           <label className="mb-1 block text-xs font-medium text-gray-500">
//                             <Tag className="mr-1 inline h-3 w-3" /> Badge
//                           </label>
//                           <input
//                             type="text"
//                             value={item.badge || ''}
//                             onChange={(e) =>
//                               updateNavItem(index, 'badge', e.target.value)
//                             }
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                             placeholder="HOT"
//                             maxLength={20}
//                           />
//                         </div>
//                       </div>

//                       {item.type === 'category' ? (
//                         <div>
//                           <label className="mb-1 block text-xs font-medium text-gray-500">
//                             Select Category
//                           </label>
//                           <select
//                             value={item.categoryId || ''}
//                             onChange={(e) =>
//                               updateNavItem(index, 'categoryId', e.target.value)
//                             }
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                           >
//                             <option value="">-- Select Category --</option>
//                             {categories.map((cat) => (
//                               <option key={cat._id} value={cat._id}>
//                                 {cat.name}
//                                 {cat.subcategories?.length > 0
//                                   ? ` (${cat.subcategories.length} subcategories)`
//                                   : ''}
//                               </option>
//                             ))}
//                           </select>

//                           {selectedCategory && (
//                             <div className="mt-2 rounded-lg bg-gray-50 p-3">
//                               <p className="mb-1 text-xs font-medium text-gray-500">
//                                 Category Preview:
//                               </p>
//                               <div className="space-y-1">
//                                 <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
//                                   <FolderTree className="h-3.5 w-3.5 text-black" />
//                                   {selectedCategory.name}
//                                 </div>
//                                 {selectedCategory.subcategories?.map((sub) => (
//                                   <div key={sub._id} className="ml-4">
//                                     <div className="flex items-center gap-2 text-xs text-gray-600">
//                                       <ChevronRight className="h-3 w-3" />
//                                       {sub.name}
//                                     </div>
//                                     {sub.children?.map((child) => (
//                                       <div
//                                         key={child._id}
//                                         className="ml-4 flex items-center gap-2 text-xs text-gray-400"
//                                       >
//                                         <ChevronRight className="h-2.5 w-2.5" />
//                                         {child.name}
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))}
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       ) : (
//                         <div>
//                           <label className="mb-1 block text-xs font-medium text-gray-500">
//                             Link (href)
//                           </label>
//                           <input
//                             type="text"
//                             value={item.href || ''}
//                             onChange={(e) =>
//                               updateNavItem(index, 'href', e.target.value)
//                             }
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
//                             placeholder="/products"
//                           />
//                         </div>
//                       )}

//                       <div className="flex flex-wrap items-center gap-4">
//                         <label className="flex items-center gap-2 text-sm">
//                           <input
//                             type="checkbox"
//                             checked={item.isActive !== false}
//                             onChange={(e) =>
//                               updateNavItem(index, 'isActive', e.target.checked)
//                             }
//                             className="rounded border-gray-300"
//                           />
//                           Active
//                         </label>
//                         <label className="flex items-center gap-2 text-sm">
//                           <input
//                             type="checkbox"
//                             checked={item.showInMobile !== false}
//                             onChange={(e) =>
//                               updateNavItem(
//                                 index,
//                                 'showInMobile',
//                                 e.target.checked
//                               )
//                             }
//                             className="rounded border-gray-300"
//                           />
//                           Show in Mobile
//                         </label>
//                         <div className="flex items-center gap-2">
//                           <label className="text-sm font-medium text-gray-500">
//                             Order:
//                           </label>
//                           <input
//                             type="number"
//                             value={item.order || 0}
//                             onChange={(e) =>
//                               updateNavItem(
//                                 index,
//                                 'order',
//                                 parseInt(e.target.value) || 0
//                               )
//                             }
//                             onWheel={(e) => e.target.blur()}
//                             className="w-16 rounded border border-gray-300 px-2 py-1 text-sm"
//                           />
//                         </div>
//                       </div>
//                     </div>

//                     <button
//                       onClick={() => removeNavItem(index)}
//                       className="mt-1 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}

//             {(!navbar?.items || navbar.items.length === 0) && (
//               <div className="py-12 text-center text-gray-500">
//                 <p>
//                   No navigation items yet. Click &quot;Add Link&quot; or
//                   &quot;Add Category&quot; to get started.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* CATEGORIES DROPDOWN SETTINGS */}
//         <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//           <div className="border-b border-gray-100 p-4">
//             <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
//               <FolderTree className="h-5 w-5 text-black" />
//               Categories Dropdown
//               <span className="ml-2 text-sm font-normal text-gray-400">
//                 Controls the &quot;Categories&quot; dropdown menu on the navbar
//               </span>
//             </h2>
//           </div>

//           <div className="space-y-4 p-4">
//             <div className="flex items-center gap-4">
//               <label className="flex cursor-pointer items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={navbar?.categoriesDropdown?.enabled !== false}
//                   onChange={(e) =>
//                     updateCategoriesDropdown('enabled', e.target.checked)
//                   }
//                   className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
//                 />
//                 <span className="text-sm font-medium text-[#2D1B2E]">
//                   Enable Categories Dropdown
//                 </span>
//               </label>
//               <span className="text-xs text-gray-500">
//                 {navbar?.categoriesDropdown?.enabled !== false
//                   ? 'Visible on navbar'
//                   : 'Hidden from navbar'}
//               </span>
//             </div>

//             <label className="flex cursor-pointer items-center gap-2">
//               <input
//                 type="checkbox"
//                 checked={
//                   navbar?.categoriesDropdown?.showAllCategories !== false
//                 }
//                 onChange={(e) =>
//                   updateCategoriesDropdown(
//                     'showAllCategories',
//                     e.target.checked
//                   )
//                 }
//                 className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
//                 disabled={navbar?.categoriesDropdown?.enabled === false}
//               />
//               <span className="text-sm font-medium text-[#2D1B2E]">
//                 Show All Categories
//               </span>
//             </label>

//             {navbar?.categoriesDropdown?.showAllCategories === false && (
//               <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//                 <p className="mb-2 text-xs font-medium text-gray-600">
//                   Select which categories to show in the dropdown:
//                 </p>
//                 <div className="grid max-h-64 grid-cols-1 gap-1.5 overflow-y-auto md:grid-cols-2">
//                   {categories.map((cat) => {
//                     const checked = (
//                       navbar?.categoriesDropdown?.selectedCategoryIds || []
//                     ).includes(cat._id);
//                     return (
//                       <label
//                         key={cat._id}
//                         className="flex cursor-pointer items-center gap-2 rounded-md bg-white px-2 py-1.5 text-sm hover:bg-gray-100"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleCategoryInDropdown(cat._id)}
//                           className="rounded border-gray-300"
//                         />
//                         <span className="truncate text-gray-700">
//                           {cat.name}
//                         </span>
//                       </label>
//                     );
//                   })}
//                   {categories.length === 0 && (
//                     <p className="text-xs text-gray-400">
//                       No categories available.
//                     </p>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* RIGHT SECTION INFO */}
//         <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//           <div className="border-b border-gray-100 p-4">
//             <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
//               <AlignRight className="h-5 w-5 text-black" />
//               Right Section
//               <span className="ml-2 text-sm font-normal text-gray-400">
//                 Fixed Actions (Always Visible)
//               </span>
//             </h2>
//           </div>
//           <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-3">
//             <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//               <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
//                 <Search className="h-4 w-4 text-black" />
//                 <span>Search</span>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Product search with typewriter placeholder
//               </p>
//             </div>
//             <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//               <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
//                 <Heart className="h-4 w-4 text-black" />
//                 <span>Wishlist</span>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Hidden on scroll (desktop)
//               </p>
//             </div>
//             <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//               <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
//                 <Package className="h-4 w-4 text-black" />
//                 <span>Track Order</span>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Hidden on scroll (desktop)
//               </p>
//             </div>
//             <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//               <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
//                 <ShoppingCart className="h-4 w-4 text-black" />
//                 <span>Cart</span>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Opens cart sidebar · with count badge
//               </p>
//             </div>
//             <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
//               <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
//                 <UserCircle className="h-4 w-4 text-black" />
//                 <span>Account</span>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Sign In / User profile menu
//               </p>
//             </div>
//           </div>
//           <p className="px-4 pb-4 text-xs text-gray-500">
//             These elements are always visible and managed separately. They cannot
//             be edited here.
//           </p>
//         </div>

//         {/* STATUS */}
//         <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
//           <div className="flex items-center gap-3">
//             <label className="flex cursor-pointer items-center gap-2">
//               <input
//                 type="checkbox"
//                 checked={isActive}
//                 onChange={(e) => setIsActive(e.target.checked)}
//                 className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
//               />
//               <span className="text-sm font-medium text-[#2D1B2E]">
//                 Navbar Active
//               </span>
//             </label>
//             <span className="text-xs text-gray-500">
//               {isActive ? 'Visible on website' : 'Hidden from website'}
//             </span>
//           </div>
//         </div>

//         {/* SAVE */}
//         <div className="flex justify-end">
//           <button
//             onClick={handleSave}
//             disabled={saving}
//             className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-black hover:shadow-lg disabled:opacity-50"
//           >
//             {saving ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 <span>Saving...</span>
//               </>
//             ) : (
//               <>
//                 <Save className="h-4 w-4" />
//                 <span>Save Navbar</span>
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//     </ProtectedRoute>
//   );
// }


'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Plus,
  Trash2,
  GripVertical,
  Save,
  RotateCcw,
  ChevronRight,
  FolderTree,
  Link2,
  Grid3x3,
  Menu,
  Loader2,
  X,
  Upload,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Search,
  ShoppingCart,
  UserCircle,
  ArrowLeft,
  RefreshCw,
  Package,
  Heart,
  Flower2,
  Tag,
  Type,
} from 'lucide-react';
import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// LOGO UPLOAD COMPONENT
// ============================================================
const LogoUpload = ({ logoUrl, onLogoChange, onLogoRemove }) => {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(logoUrl || '');

  useEffect(() => {
    setPreview(logoUrl || '');
  }, [logoUrl]);

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append(
      'upload_preset',
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation'
    );

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      { method: 'POST', body: formData }
    );

    const data = await response.json();
    if (data.secure_url) {
      return { url: data.secure_url, publicId: data.public_id };
    }
    throw new Error(data.error?.message || 'Upload failed');
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/svg+xml',
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid format. Allowed: JPG, PNG, WebP, SVG');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File too large. Max: 5MB');
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = (event) => setPreview(event.target.result);
      reader.readAsDataURL(file);

      const result = await uploadToCloudinary(file);
      if (result && result.url) {
        onLogoChange(result.url);
        toast.success('Logo uploaded successfully!');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload logo');
      setPreview('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview('');
    onLogoRemove();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      {preview ? (
        <div className="relative inline-block">
          <div className="flex h-20 w-40 items-center justify-center overflow-hidden rounded-lg border-2 border-black/30 bg-gray-50">
            <img
              src={preview}
              alt="Logo"
              className="max-h-full max-w-full object-contain"
              style={{ background: 'transparent' }}
            />
          </div>
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white transition-colors hover:bg-red-600"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white transition-colors hover:bg-black disabled:opacity-50"
          >
            {isUploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {isUploading ? 'Uploading...' : 'Upload Logo'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp,image/svg+xml"
            className="hidden"
            onChange={handleFileSelect}
            disabled={isUploading}
          />
          <span className="text-xs text-gray-400">
            JPG, PNG, WebP, SVG (max 5MB)
          </span>
        </div>
      )}
    </div>
  );
};

// ============================================================
// DROPDOWN CONFIG EDITOR
// ============================================================
const DropdownConfigEditor = ({ item, index, categories, updateNavItem }) => {
  const cfg = item.dropdownConfig || {
    enabled: true,
    showAllCategories: true,
    selectedCategoryIds: [],
  };

  const selectedIds = cfg.selectedCategoryIds || [];

  const selectedCategories = categories.filter((c) =>
    selectedIds.includes(c._id)
  );
  const unselectedCategories = categories.filter(
    (c) => !selectedIds.includes(c._id)
  );

  const updateCfg = (field, value) => {
    updateNavItem(index, 'dropdownConfig', { ...cfg, [field]: value });
  };

  const addCategory = (categoryId) => {
    if (selectedIds.includes(categoryId)) return;
    updateCfg('selectedCategoryIds', [...selectedIds, categoryId]);
  };

  const removeCategory = (categoryId) => {
    updateCfg(
      'selectedCategoryIds',
      selectedIds.filter((id) => id !== categoryId)
    );
  };

  return (
    <div className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/30 p-3">
      <div className="flex items-center gap-4">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={cfg.enabled !== false}
            onChange={(e) => updateCfg('enabled', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
          />
          <span className="text-sm font-medium text-[#2D1B2E]">
            Dropdown Enabled
          </span>
        </label>
        <span className="text-xs text-gray-500">
          {cfg.enabled !== false ? 'Visible on navbar' : 'Hidden from navbar'}
        </span>
      </div>

      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={cfg.showAllCategories !== false}
          onChange={(e) => updateCfg('showAllCategories', e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
          disabled={cfg.enabled === false}
        />
        <span className="text-sm font-medium text-[#2D1B2E]">
          Show All Categories
        </span>
        <span className="text-xs text-gray-500">
          {cfg.showAllCategories !== false
            ? '(All categories will show in their default order)'
            : '(Only the categories selected below will show)'}
        </span>
      </label>

      {cfg.showAllCategories === false && (
        <div className="space-y-2 rounded-md border border-gray-200 bg-white p-2">
          <div>
            <p className="mb-1 text-xs font-semibold text-gray-700">
              Selected Categories ({selectedCategories.length})
            </p>
            {selectedCategories.length === 0 ? (
              <div className="rounded border border-dashed border-gray-300 py-3 text-center text-xs text-gray-500">
                None selected yet — add from below.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
                {selectedCategories.map((cat) => (
                  <div
                    key={cat._id}
                    className="flex items-center gap-1 rounded bg-gray-50 px-2 py-1 text-xs"
                  >
                    <span className="flex-1 truncate text-gray-700">
                      {cat.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCategory(cat._id)}
                      className="rounded p-0.5 text-gray-400 hover:bg-red-50 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold text-gray-600">
              Available Categories
            </p>
            <div className="grid max-h-40 grid-cols-1 gap-1 overflow-y-auto md:grid-cols-2">
              {unselectedCategories.map((cat) => (
                <div
                  key={cat._id}
                  className="flex items-center gap-1 rounded bg-gray-50 px-2 py-1 text-xs"
                >
                  <span className="flex-1 truncate text-gray-700">
                    {cat.name}
                  </span>
                <button
  type="button"
  onClick={() => addCategory(cat._id)}
  className="flex h-6 w-6 items-center justify-center rounded bg-blue-500 text-white hover:bg-green-500"
  title="Add category"
>
  <Plus className="h-4 w-4" />
</button>
                </div>
              ))}
              {unselectedCategories.length === 0 && (
                <p className="text-xs text-gray-400">All categories added.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// SEARCH PLACEHOLDER EDITOR
// ============================================================
const SearchPlaceholderEditor = ({ phrases, onChange }) => {
  const list = Array.isArray(phrases) ? phrases : [];

  const addPhrase = () => {
    onChange([...list, '']);
  };

  const updatePhrase = (index, value) => {
    const next = [...list];
    next[index] = value;
    onChange(next);
  };

  const removePhrase = (index) => {
    onChange(list.filter((_, i) => i !== index));
  };

  const movePhrase = (index, dir) => {
    const next = [...list];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const addSuggestion = (text) => {
    if (list.includes(text)) return;
    onChange([...list, text]);
  };

  const SUGGESTIONS = [
    'Search toys, brands, or age...',
    'Search "RC cars"...',
    'Search "soft toys"...',
    'Search "STEM kits"...',
    'Search "puzzles"...',
    'Search "educational toys"...',
    'Search by brand...',
  ];

  return (
    <div className="space-y-3">
      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 py-8 text-center">
          <Type className="mx-auto mb-2 h-8 w-8 text-gray-300" />
          <p className="text-sm text-gray-500">
            No phrases yet. Click <b>Add Phrase</b> to create one, or pick a
            suggestion below.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {list.map((phrase, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-2"
            >
              <div className="flex flex-shrink-0 flex-col">
                <button
                  type="button"
                  onClick={() => movePhrase(index, -1)}
                  disabled={index === 0}
                  className="rounded px-1 text-gray-400 hover:bg-gray-200 hover:text-black disabled:opacity-30"
                  title="Move up"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => movePhrase(index, 1)}
                  disabled={index === list.length - 1}
                  className="rounded px-1 text-gray-400 hover:bg-gray-200 hover:text-black disabled:opacity-30"
                  title="Move down"
                >
                  ▼
                </button>
              </div>
              <span className="flex-shrink-0 rounded-full bg-gray-200 px-2 py-0.5 text-[11px] font-semibold text-gray-700">
                #{index + 1}
              </span>
              <input
                type="text"
                value={phrase}
                onChange={(e) => updatePhrase(index, e.target.value)}
                placeholder="e.g., Search toys, brands, or age..."
                maxLength={80}
                className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm focus:border-black focus:outline-none"
              />
              <span className="flex-shrink-0 text-[11px] text-gray-400">
                {phrase.length}/80
              </span>
              <button
                type="button"
                onClick={() => removePhrase(index)}
                className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500"
                title="Remove phrase"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={addPhrase}
          className="flex items-center gap-1 rounded-lg bg-black px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <Plus className="h-3 w-3" /> Add Phrase
        </button>
        <span className="text-xs text-gray-400">
          {list.length} phrase{list.length === 1 ? '' : 's'}
        </span>
      </div>

      <div>
        <p className="mb-1 text-xs font-semibold text-gray-600">
          Quick suggestions (click to add)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addSuggestion(s)}
              className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[11px] text-gray-600 transition hover:border-black hover:text-black"
            >
              + {s}
            </button>
          ))}
        </div>
      </div>

      <p className="rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-800">
        💡 These phrases animate in the navbar search box (typewriter effect),
        looping in order. Empty phrases are ignored when saving.
      </p>
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function NavbarManagement() {
  const router = useRouter();
  const [navbar, setNavbar] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  // Nav item drag state
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  /* ---------------- Auth + fetch ---------------- */
  useEffect(() => {
    const checkAuthorization = () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');

      if (!token || !userData) {
        toast.error('Please login first');
        router.push('/login');
        return;
      }

      try {
        const parsedUser = JSON.parse(userData);
        const authorizeRoles = ['admin', 'super_admin', 'moderator'];
        if (!authorizeRoles.includes(parsedUser.role)) {
          toast.error('You do not have permission to access this page');
          router.push('/');
          return;
        }
        setAuthorized(true);
        fetchNavbarData();
      } catch (error) {
        console.error('Error parsing user data:', error);
        router.push('/login');
      }
    };

    checkAuthorization();
  }, [router]);

  const fetchNavbarData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login first');
        router.push('/login');
        return;
      }

      const response = await fetch(`${API_URL}/api/navbar/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
        return;
      }

      if (response.status === 403) {
        toast.error('You do not have permission to manage navbar');
        router.push('/authorize/dashboard');
        return;
      }

      const data = await response.json();

      if (data.success && data.data) {
        const nb = data.data;

        nb.items = (nb.items || [])
          .map((item) => {
            const base = { ...item, badge: item.badge || '' };
            if (item.type === 'dropdown') {
              base.dropdownConfig = item.dropdownConfig || {
                enabled: true,
                showAllCategories: true,
                selectedCategoryIds: [],
              };
            }
            return base;
          })
          .sort((a, b) => (a.order || 0) - (b.order || 0));

        nb.searchPlaceholders = Array.isArray(nb.searchPlaceholders)
          ? nb.searchPlaceholders
          : [];

        setNavbar(nb);
        setCategories(nb.availableCategories || []);
        setIsActive(nb.isActive !== false);
      } else {
        toast.error(data.error || 'Failed to load navbar data');
      }
    } catch (error) {
      console.error('Error fetching navbar:', error);
      toast.error('Failed to load navbar data');
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Save ---------------- */
  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');

      const cleanItems = (navbar.items || []).map((item, index) => {
        const base = {
          id: item.id,
          name: item.name,
          href: item.href || '',
          type: item.type || 'link',
          categoryId: item.categoryId || null,
          icon: item.icon || 'Package',
          badge: item.badge || '',
          order: index,
          isActive: item.isActive !== false,
          showInMobile: item.showInMobile !== false,
          requiredRole: item.requiredRole || 'all',
        };
        if (item.type === 'dropdown') {
          base.dropdownConfig = item.dropdownConfig || {
            enabled: true,
            showAllCategories: true,
            selectedCategoryIds: [],
          };
        }
        return base;
      });

      const cleanPhrases = (navbar.searchPlaceholders || [])
        .map((p) => (typeof p === 'string' ? p.trim() : ''))
        .filter((p) => p.length > 0);

      const response = await fetch(`${API_URL}/api/navbar/admin`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cleanItems,
          logo: navbar.logo,
          isActive,
          searchPlaceholders: cleanPhrases,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Navbar updated successfully!');
        fetchNavbarData();
      } else {
        toast.error(data.error || 'Failed to update navbar');
      }
    } catch (error) {
      console.error('Error saving navbar:', error);
      toast.error('Failed to save navbar');
    } finally {
      setSaving(false);
    }
  };

  /* ---------------- Reset ---------------- */
  const handleReset = async () => {
    if (!confirm('Are you sure you want to reset the navbar to default?'))
      return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/navbar/admin/reset`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
        return;
      }

      if (response.status === 403) {
        toast.error('You do not have permission to reset navbar');
        return;
      }

      const data = await response.json();

      if (data.success) {
        toast.success('Navbar reset to default!');
        await fetchNavbarData();
      } else {
        toast.error(data.error || 'Failed to reset navbar');
      }
    } catch (error) {
      console.error('Error resetting navbar:', error);
      toast.error('Failed to reset navbar');
    }
  };

  /* ---------------- Item helpers ---------------- */
  const addNavItem = (type = 'link') => {
    const base = {
      id: `id_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name:
        type === 'category'
          ? 'New Category'
          : type === 'dropdown'
          ? 'Categories'
          : 'New Link',
      href: type === 'category' || type === 'dropdown' ? '' : '/new-link',
      type,
      categoryId: null,
      icon: type === 'dropdown' ? 'Grid3x3' : 'Package',
      badge: '',
      order: navbar.items?.length || 0,
      isActive: true,
      showInMobile: true,
      requiredRole: 'all',
    };

    if (type === 'dropdown') {
      base.dropdownConfig = {
        enabled: true,
        showAllCategories: true,
        selectedCategoryIds: [],
      };
    }

    setNavbar((prev) => ({
      ...prev,
      items: [...(prev.items || []), base],
    }));
  };

  const updateNavItem = (index, field, value) => {
    setNavbar((prev) => {
      const newItems = [...prev.items];

      if (field === 'type') {
        if (value === 'category') {
          newItems[index] = {
            ...newItems[index],
            [field]: value,
            href: '',
            categoryId: null,
            category: null,
            dropdownConfig: undefined,
          };
        } else if (value === 'dropdown') {
          newItems[index] = {
            ...newItems[index],
            [field]: value,
            href: '',
            categoryId: null,
            category: null,
            dropdownConfig: newItems[index].dropdownConfig || {
              enabled: true,
              showAllCategories: true,
              selectedCategoryIds: [],
            },
          };
        } else {
          newItems[index] = {
            ...newItems[index],
            [field]: value,
            categoryId: null,
            category: null,
            dropdownConfig: undefined,
          };
        }
      } else if (field === 'categoryId') {
        const selectedCategory = categories.find((c) => c._id === value);
        newItems[index] = {
          ...newItems[index],
          [field]: value,
          name: selectedCategory ? selectedCategory.name : newItems[index].name,
          href: selectedCategory
            ? `/products?category=${selectedCategory.slug}`
            : '',
          category: selectedCategory || null,
        };
      } else {
        newItems[index] = { ...newItems[index], [field]: value };
      }

      return { ...prev, items: newItems };
    });
  };

  const removeNavItem = (index) => {
    setNavbar((prev) => ({
      ...prev,
      items: prev.items
        .filter((_, i) => i !== index)
        .map((item, i) => ({ ...item, order: i })),
    }));
  };

  const getSelectedCategory = (categoryId) =>
    categories.find((c) => c._id === categoryId);

  /* ---------------- NAV ITEM DRAG & DROP ---------------- */
  const handleDragStart = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) setDragOverIndex(index);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();

    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    setNavbar((prev) => {
      const reordered = [...prev.items];
      const [dragged] = reordered.splice(dragIndex, 1);
      reordered.splice(dropIndex, 0, dragged);
      return {
        ...prev,
        items: reordered.map((item, i) => ({ ...item, order: i })),
      };
    });

    setDragIndex(null);
    setDragOverIndex(null);
    toast.success('Item moved — click Save to persist');
  };

  /* ---------------- Navigation ---------------- */
  const goBack = () => router.push('/authorize/dashboard');

  if (!authorized && !loading) return null;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-black" />
          <p className="mt-2 text-gray-500">Loading navbar data...</p>
        </div>
      </div>
    );
  }

  /* ============================================================
     RENDER
     ============================================================ */
  return (
    <ProtectedRoute pageKey="manage_navbar">
      <div className="min-h-screen bg-white p-4 sm:p-6">
        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={goBack}
              className="rounded-lg p-2 text-black transition-colors hover:bg-[#F2F5F0]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-[#2D1B2E]">
                <Menu className="h-6 w-6 text-black" />
                Navbar Management
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Drag the <GripVertical className="inline h-3 w-3" /> handle to
                reorder. Changes save when you click <b>Save Navbar</b>.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-lg border border-black/20 bg-[#F2F5F0] px-4 py-2 text-sm text-black transition-colors hover:bg-black/20"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
            <button
              onClick={fetchNavbarData}
              className="rounded-lg p-2 text-black transition-colors hover:bg-[#F2F5F0]"
            >
              <RefreshCw className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* LOGO SETTINGS */}
        <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
              <AlignLeft className="h-5 w-5 text-black" />
              Logo Settings
              <span className="ml-2 text-sm font-normal text-gray-400">
                Left Section — Logo & Brand
              </span>
            </h2>
          </div>

          <div className="space-y-4 p-4">
            <div>
              <label className="mb-2 block text-xs font-medium text-[#2D1B2E]">
                Logo Image
              </label>
              <LogoUpload
                logoUrl={navbar?.logo?.logoUrl}
                onLogoChange={(url) =>
                  setNavbar((prev) => ({
                    ...prev,
                    logo: { ...prev.logo, logoUrl: url },
                  }))
                }
                onLogoRemove={() =>
                  setNavbar((prev) => ({
                    ...prev,
                    logo: { ...prev.logo, logoUrl: '' },
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={navbar?.logo?.text || 'TOY Mart'}
                  onChange={(e) =>
                    setNavbar((prev) => ({
                      ...prev,
                      logo: { ...prev.logo, text: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  placeholder="e.g., TOY Mart"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Highlight Text (Optional)
                </label>
                <input
                  type="text"
                  value={navbar?.logo?.highlightText || ''}
                  onChange={(e) =>
                    setNavbar((prev) => ({
                      ...prev,
                      logo: { ...prev.logo, highlightText: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  placeholder="e.g., Mart"
                />
              </div>
            </div>

            <div className="mt-2 flex items-center rounded-lg border border-gray-200 bg-gray-50 p-3">
              {navbar?.logo?.logoUrl ? (
                <img
                  src={navbar.logo.logoUrl}
                  alt="Logo Preview"
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <Flower2 className="h-5 w-5 text-black" />
                  <span className="text-sm font-bold text-[#2D1B2E]">
                    {navbar?.logo?.text || 'TOY Mart'}
                    {navbar?.logo?.highlightText && (
                      <span className="text-black">
                        {' '}
                        {navbar.logo.highlightText}
                      </span>
                    )}
                  </span>
                </div>
              )}
              <span className="ml-3 text-xs text-gray-400">Preview</span>
            </div>
          </div>
        </div>

        {/* SEARCH PLACEHOLDER PHRASES */}
      

        {/* NAVIGATION ITEMS */}
        <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
                <AlignCenter className="h-5 w-5 text-black" />
                Navigation Items
                <span className="ml-2 text-sm font-normal text-gray-400">
                  Drag <GripVertical className="inline h-3 w-3" /> to reorder
                  — Categories Dropdown is also draggable here
                </span>
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => addNavItem('link')}
                  className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <Link2 className="h-3 w-3" /> Add Link
                </button>
                <button
                  onClick={() => addNavItem('category')}
                  className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <FolderTree className="h-3 w-3" /> Add Category
                </button>
                <button
                  onClick={() => addNavItem('dropdown')}
                  className="flex items-center gap-1 rounded-lg bg-black px-3 py-1.5 text-sm font-medium text-white transition hover:bg-black"
                >
                  <Grid3x3 className="h-3 w-3" /> Add Dropdown
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4">
            {(navbar?.items || []).map((item, index) => {
              const selectedCategory = getSelectedCategory(item.categoryId);
              const isDragging = dragIndex === index;
              const isDragOver =
                dragOverIndex === index && dragIndex !== index;
              const isDropdown = item.type === 'dropdown';

              return (
                <div
                  key={item.id || index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`rounded-lg border p-4 transition-all ${
                    isDragging
                      ? 'cursor-grabbing border-gray-300 bg-gray-50 opacity-50'
                      : 'cursor-grab border-gray-200 hover:border-black/40'
                  } ${
                    isDragOver
                      ? 'border-black ring-2 ring-black/20 shadow-md'
                      : ''
                  } ${isDropdown ? 'bg-blue-50/20 border-blue-200' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 cursor-grab text-gray-400">
                      <GripVertical className="h-5 w-5" />
                    </div>

                    <div className="flex flex-1 items-start gap-3">
                      <div className="mt-1 flex-shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600">
                        #{index + 1}
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap gap-3">
                          <div className="min-w-[180px] flex-1">
                            <label className="mb-1 block text-xs font-medium text-gray-500">
                              Name
                            </label>
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) =>
                                updateNavItem(index, 'name', e.target.value)
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                            />
                          </div>

                          <div className="w-44">
                            <label className="mb-1 block text-xs font-medium text-gray-500">
                              Type
                            </label>
                            <select
                              value={item.type || 'link'}
                              onChange={(e) =>
                                updateNavItem(index, 'type', e.target.value)
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                            >
                              <option value="link">Link</option>
                              <option value="category">Category</option>
                              <option value="dropdown">
                                Dropdown (Categories)
                              </option>
                            </select>
                          </div>

                          <div className="w-40">
                            <label className="mb-1 block text-xs font-medium text-gray-500">
                              <Tag className="mr-1 inline h-3 w-3" /> Badge
                            </label>
                            <input
                              type="text"
                              value={item.badge || ''}
                              onChange={(e) =>
                                updateNavItem(index, 'badge', e.target.value)
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                              placeholder="HOT"
                              maxLength={20}
                            />
                          </div>
                        </div>

                        {item.type === 'category' && (
                          <div>
                            <label className="mb-1 block text-xs font-medium text-gray-500">
                              Select Category
                            </label>
                            <select
                              value={item.categoryId || ''}
                              onChange={(e) =>
                                updateNavItem(
                                  index,
                                  'categoryId',
                                  e.target.value
                                )
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                            >
                              <option value="">-- Select Category --</option>
                              {categories.map((cat) => (
                                <option key={cat._id} value={cat._id}>
                                  {cat.name}
                                  {cat.subcategories?.length > 0
                                    ? ` (${cat.subcategories.length} subcategories)`
                                    : ''}
                                </option>
                              ))}
                            </select>

                            {selectedCategory && (
                              <div className="mt-2 rounded-lg bg-gray-50 p-3">
                                <p className="mb-1 text-xs font-medium text-gray-500">
                                  Category Preview:
                                </p>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <FolderTree className="h-3.5 w-3.5 text-black" />
                                    {selectedCategory.name}
                                  </div>
                                  {selectedCategory.subcategories?.map(
                                    (sub) => (
                                      <div key={sub._id} className="ml-4">
                                        <div className="flex items-center gap-2 text-xs text-gray-600">
                                          <ChevronRight className="h-3 w-3" />
                                          {sub.name}
                                        </div>
                                        {sub.children?.map((child) => (
                                          <div
                                            key={child._id}
                                            className="ml-4 flex items-center gap-2 text-xs text-gray-400"
                                          >
                                            <ChevronRight className="h-2.5 w-2.5" />
                                            {child.name}
                                          </div>
                                        ))}
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {item.type === 'link' && (
                          <div>
                            <label className="mb-1 block text-xs font-medium text-gray-500">
                              Link (href)
                            </label>
                            <input
                              type="text"
                              value={item.href || ''}
                              onChange={(e) =>
                                updateNavItem(index, 'href', e.target.value)
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                              placeholder="/products"
                            />
                          </div>
                        )}

                        {isDropdown && (
                          <DropdownConfigEditor
                            item={item}
                            index={index}
                            categories={categories}
                            updateNavItem={updateNavItem}
                          />
                        )}

                        <div className="flex flex-wrap items-center gap-4">
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={item.isActive !== false}
                              onChange={(e) =>
                                updateNavItem(
                                  index,
                                  'isActive',
                                  e.target.checked
                                )
                              }
                              className="rounded border-gray-300"
                            />
                            Active
                          </label>
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={item.showInMobile !== false}
                              onChange={(e) =>
                                updateNavItem(
                                  index,
                                  'showInMobile',
                                  e.target.checked
                                )
                              }
                              className="rounded border-gray-300"
                            />
                            Show in Mobile
                          </label>
                          <div className="text-xs text-gray-400">
                            Order: <b>#{index + 1}</b>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeNavItem(index)}
                      className="mt-1 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {(!navbar?.items || navbar.items.length === 0) && (
              <div className="py-12 text-center text-gray-500">
                <p>
                  No navigation items yet. Click &quot;Add Link&quot;,
                  &quot;Add Category&quot;, or &quot;Add Dropdown&quot;.
                </p>
              </div>
            )}
          </div>
        </div>

          <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
              <Search className="h-5 w-5 text-black" />
              Search Placeholder Phrases
              <span className="ml-2 text-sm font-normal text-gray-400">
                Animated typewriter text in the navbar search box
              </span>
            </h2>
          </div>
          <div className="p-4">
            <SearchPlaceholderEditor
              phrases={navbar?.searchPlaceholders || []}
              onChange={(next) =>
                setNavbar((prev) => ({
                  ...prev,
                  searchPlaceholders: next,
                }))
              }
            />
          </div>
        </div>

        {/* RIGHT SECTION INFO */}
        <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#2D1B2E]">
              <AlignRight className="h-5 w-5 text-black" />
              Right Section
              <span className="ml-2 text-sm font-normal text-gray-400">
                Fixed Actions (Always Visible)
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
                <Search className="h-4 w-4 text-black" />
                <span>Search</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Product search with typewriter placeholder
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
                <Heart className="h-4 w-4 text-black" />
                <span>Wishlist</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Hidden on scroll (desktop)
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
                <Package className="h-4 w-4 text-black" />
                <span>Track Order</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Hidden on scroll (desktop)
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
                <ShoppingCart className="h-4 w-4 text-black" />
                <span>Cart</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Opens cart sidebar · with count badge
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-2 text-sm text-[#2D1B2E]">
                <UserCircle className="h-4 w-4 text-black" />
                <span>Account</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Sign In / User profile menu
              </p>
            </div>
          </div>
          <p className="px-4 pb-4 text-xs text-gray-500">
            These elements are always visible and managed separately. They
            cannot be edited here.
          </p>
        </div>

        {/* STATUS */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
              />
              <span className="text-sm font-medium text-[#2D1B2E]">
                Navbar Active
              </span>
            </label>
            <span className="text-xs text-gray-500">
              {isActive ? 'Visible on website' : 'Hidden from website'}
            </span>
          </div>
        </div>

        {/* SAVE */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-black hover:shadow-lg disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Navbar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </ProtectedRoute>
  );
}