

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
// import {
//   Save,
//   ArrowLeft,
//   Loader2,
//   Plus,
//   Trash2,
//   Upload,
//   X,
//   Image as ImageIcon,
//   RefreshCw,
//   Eye,
//   GripVertical,
//   Sparkles,
// } from 'lucide-react';
// import ProtectedRoute from '@/app/components/ProtectedRoute';

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
// const ACCENT_RED = '#CC1C34';

// // ============================================================
// // FEATURE BAR — fixed 4 slots
// // ============================================================
// const FEATURE_SLOTS = 4;

// const DEFAULT_FEATURES = [
//   { icon: '🛡️', title: 'Safe & Ad-Free' },
//   { icon: '⭐', title: 'Expert Curated' },
//   { icon: '📚', title: 'Learn Through Play' },
//   { icon: '❤️', title: 'For Ages 4–12' },
// ];

// // Curated emoji palette for the icon picker
// const ICON_OPTIONS = [
//   '🛡️', '⭐', '📚', '❤️', '🎁', '🚚', '💳', '✨',
//   '🧸', '🎨', '🧩', '🎓', '🌟', '🏆', '🔒', '💡',
//   '🎈', '🚀', '🌈', '🧠', '👶', '🎉', '✅', '🕒',
//   '💰', '📦', '🔔', '🌱', '🦋', '🎯', '🧪', '🪁',
// ];

// // ============================================================
// // CLOUDINARY UPLOAD
// // ============================================================
// const uploadToCloudinary = async (file) => {
//   const formData = new FormData();
//   formData.append('file', file);
//   formData.append(
//     'upload_preset',
//     process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget'
//   );

//   const response = await fetch(
//     `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
//     { method: 'POST', body: formData }
//   );

//   const data = await response.json();
//   if (data.secure_url) {
//     return data.secure_url;
//   }
//   throw new Error(data.error?.message || 'Upload failed');
// };

// // ============================================================
// // ID GENERATOR
// // ============================================================
// const generateId = () =>
//   `tmp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

// // ============================================================
// // IMAGE UPLOAD FIELD
// // ============================================================
// function ImageUploadField({ imageUrl, onChange, label }) {
//   const fileRef = useRef(null);
//   const [uploading, setUploading] = useState(false);

//   const handleFile = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error('Max file size: 5MB');
//       return;
//     }

//     setUploading(true);
//     try {
//       const url = await uploadToCloudinary(file);
//       onChange(url);
//       toast.success('Image uploaded');
//     } catch (err) {
//       console.error(err);
//       toast.error('Upload failed');
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div>
//       <label className="mb-2 block text-xs font-medium text-gray-700">
//         {label}
//       </label>
//       {imageUrl ? (
//         <div className="relative inline-block">
//           <div className="h-28 w-48 overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-100">
//             <img
//               src={imageUrl}
//               alt="Banner"
//               className="h-full w-full object-cover"
//             />
//           </div>
//           {uploading && (
//             <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
//               <Loader2 className="h-6 w-6 animate-spin text-white" />
//             </div>
//           )}
//           <button
//             type="button"
//             onClick={() => onChange('')}
//             className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
//           >
//             <X className="h-3 w-3" />
//           </button>
//         </div>
//       ) : (
//         <button
//           type="button"
//           onClick={() => fileRef.current?.click()}
//           disabled={uploading}
//           className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-white transition hover:opacity-90 disabled:opacity-50"
//           style={{ backgroundColor: ACCENT_RED }}
//         >
//           {uploading ? (
//             <Loader2 className="h-4 w-4 animate-spin" />
//           ) : (
//             <Upload className="h-4 w-4" />
//           )}
//           {uploading ? 'Uploading...' : 'Upload Image'}
//         </button>
//       )}
//       <input
//         ref={fileRef}
//         type="file"
//         accept="image/*"
//         className="hidden"
//         onChange={handleFile}
//       />
//     </div>
//   );
// }

// // ============================================================
// // ICON PICKER
// // ============================================================
// function IconPicker({ value, onChange }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const onClickOutside = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };
//     if (open) document.addEventListener('mousedown', onClickOutside);
//     return () => document.removeEventListener('mousedown', onClickOutside);
//   }, [open]);

//   return (
//     <div className="relative" ref={ref}>
//       <button
//         type="button"
//         onClick={() => setOpen((v) => !v)}
//         className="flex h-10 w-12 items-center justify-center rounded-lg border border-gray-300 bg-white text-xl transition hover:border-[#CC1C34] focus:border-[#CC1C34] focus:outline-none"
//         title="Choose icon"
//       >
//         <span>{value || '➕'}</span>
//       </button>

//       {open && (
//         <div className="absolute left-0 top-12 z-30 w-64 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
//           <div className="grid grid-cols-8 gap-1">
//             {ICON_OPTIONS.map((emoji) => (
//               <button
//                 key={emoji}
//                 type="button"
//                 onClick={() => {
//                   onChange(emoji);
//                   setOpen(false);
//                 }}
//                 className={`flex h-7 w-7 items-center justify-center rounded-md text-base transition hover:bg-gray-100 ${
//                   value === emoji ? 'bg-[#CC1C34]/10 ring-1 ring-[#CC1C34]' : ''
//                 }`}
//               >
//                 {emoji}
//               </button>
//             ))}
//           </div>
//           <p className="mt-1 border-t border-gray-100 pt-1 text-center text-[10px] text-gray-400">
//             Pick an icon
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// // ============================================================
// // MAIN PAGE
// // ============================================================
// export default function BannerManagementPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [slides, setSlides] = useState([]);
//   const [features, setFeatures] = useState(DEFAULT_FEATURES);

//   // Drag state
//   const [draggedSlideIndex, setDraggedSlideIndex] = useState(null);
//   const [dragOverSlideIndex, setDragOverSlideIndex] = useState(null);

//   // ============================================================
//   // FETCH
//   // ============================================================
//   const fetchBanner = async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/api/banners/admin`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (response.status === 401) {
//         router.push('/login');
//         return;
//       }

//       const data = await response.json();
//       if (data.success && data.data) {
//         const sortedSlides = (data.data.slides || [])
//           .map((s) => ({
//             ...s,
//             _id: s._id,
//             bgImage: s.bgImage || '',
//             ctaHref: s.ctaHref || '/products',
//             isActive: s.isActive !== false,
//           }))
//           .sort(
//             (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
//           );

//         setSlides(sortedSlides);

//         // Features: hydrate 4 fixed slots (pad or trim)
//         const incomingFeatures = Array.isArray(data.data.features)
//           ? data.data.features
//           : [];
//         const normalized = Array.from({ length: FEATURE_SLOTS }, (_, i) => ({
//           icon:
//             incomingFeatures[i]?.icon ||
//             DEFAULT_FEATURES[i]?.icon ||
//             '',
//           title:
//             incomingFeatures[i]?.title ||
//             DEFAULT_FEATURES[i]?.title ||
//             '',
//         }));
//         setFeatures(normalized);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error('Failed to load banner');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBanner();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // ============================================================
//   // SLIDE HELPERS
//   // ============================================================
//   const addSlide = () => {
//     setSlides((prev) => [
//       ...prev,
//       {
//         tmpId: generateId(),
//         bgImage: '',
//         ctaHref: '/products',
//         isActive: true,
//       },
//     ]);
//   };

//   const updateSlide = (i, field, value) => {
//     setSlides((prev) =>
//       prev.map((s, idx) => (idx === i ? { ...s, [field]: value } : s))
//     );
//   };

//   const removeSlide = (i) => {
//     if (!confirm('Delete this slide?')) return;
//     setSlides((prev) => prev.filter((_, idx) => idx !== i));
//   };

//   // ============================================================
//   // SLIDE DRAG & DROP
//   // ============================================================
//   const handleSlideDragStart = (e, index) => {
//     setDraggedSlideIndex(index);
//     e.dataTransfer.effectAllowed = 'move';
//     e.dataTransfer.setData('text/plain', index.toString());
//   };

//   const handleSlideDragOver = (e, index) => {
//     e.preventDefault();
//     e.dataTransfer.dropEffect = 'move';
//     if (dragOverSlideIndex !== index) {
//       setDragOverSlideIndex(index);
//     }
//   };

//   const handleSlideDrop = (e, dropIndex) => {
//     e.preventDefault();
//     const dragIndex = draggedSlideIndex;

//     if (dragIndex === null || dragIndex === dropIndex) {
//       setDraggedSlideIndex(null);
//       setDragOverSlideIndex(null);
//       return;
//     }

//     setSlides((prev) => {
//       const updated = [...prev];
//       const [removed] = updated.splice(dragIndex, 1);
//       updated.splice(dropIndex, 0, removed);
//       return updated;
//     });

//     setDraggedSlideIndex(null);
//     setDragOverSlideIndex(null);
//     toast.success('Slide reordered');
//   };

//   const handleSlideDragEnd = () => {
//     setDraggedSlideIndex(null);
//     setDragOverSlideIndex(null);
//   };

//   // ============================================================
//   // FEATURE HELPERS
//   // ============================================================
//   const updateFeature = (i, field, value) => {
//     setFeatures((prev) =>
//       prev.map((f, idx) => (idx === i ? { ...f, [field]: value } : f))
//     );
//   };

//   // ============================================================
//   // SAVE
//   // ============================================================
//   const handleSave = async () => {
//     // Validate slides
//     for (const [i, s] of slides.entries()) {
//       if (!s.bgImage) {
//         toast.error(`Slide ${i + 1}: background image is required`);
//         return;
//       }
//     }

//     // Validate features
//     for (const [i, f] of features.entries()) {
//       if (!f.icon) {
//         toast.error(`Feature ${i + 1}: icon is required`);
//         return;
//       }
//       if (!f.title.trim()) {
//         toast.error(`Feature ${i + 1}: text is required`);
//         return;
//       }
//     }

//     setSaving(true);
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/api/banners/admin`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           slides: slides.map((s, idx) => ({
//             _id: s._id || undefined,
//             bgImage: s.bgImage,
//             ctaHref: s.ctaHref?.trim() || '/products',
//             displayOrder: idx,
//             isActive: s.isActive !== false,
//           })),
//           features: features.map((f, idx) => ({
//             icon: f.icon,
//             title: f.title.trim(),
//             order: idx,
//           })),
//         }),
//       });

//       const data = await response.json();
//       if (data.success) {
//         toast.success('Banner saved successfully');
//         fetchBanner();
//       } else {
//         toast.error(data.error || 'Save failed');
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error('Network error');
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ============================================================
//   // LOADING
//   // ============================================================
//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-gray-50">
//         <Loader2
//           className="h-8 w-8 animate-spin"
//           style={{ color: ACCENT_RED }}
//         />
//       </div>
//     );
//   }

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <ProtectedRoute pageKey="create_banner">
//       <div className="min-h-screen bg-gray-50">
//         {/* ==================================================
//             HEADER
//         ================================================== */}
//         <div className="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
//           <div className="flex items-center justify-between px-4 py-4 sm:px-6">
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => router.push('/authorize/dashboard')}
//                 className="rounded-lg p-2 transition hover:bg-gray-100"
//               >
//                 <ArrowLeft className="h-5 w-5 text-gray-600" />
//               </button>
//               <div>
//                 <h1 className="flex items-center gap-2 text-xl font-bold text-gray-900">
//                   <ImageIcon
//                     className="h-5 w-5"
//                     style={{ color: ACCENT_RED }}
//                   />
//                   Hero Banner & Feature Bar
//                 </h1>
//                 <p className="mt-0.5 text-sm text-gray-500">
//                   Drag & drop to reorder slides. Feature bar has 4 fixed slots.
//                 </p>
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <button
//                 onClick={fetchBanner}
//                 className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100"
//                 title="Refresh"
//               >
//                 <RefreshCw className="h-5 w-5" />
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={saving}
//                 className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
//                 style={{ backgroundColor: ACCENT_RED }}
//               >
//                 {saving ? (
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                 ) : (
//                   <Save className="h-4 w-4" />
//                 )}
//                 {saving ? 'Saving...' : 'Save Changes'}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
//           {/* ==========================================================
//               SLIDES — DRAGGABLE
//           ========================================================== */}
//           <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//             <div className="flex items-center justify-between border-b border-gray-200 p-4">
//               <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
//                 <ImageIcon
//                   className="h-5 w-5"
//                   style={{ color: ACCENT_RED }}
//                 />
//                 Banner Slides
//                 <span className="text-sm font-normal text-gray-400">
//                   ({slides.length})
//                 </span>
//               </h2>
//               <button
//                 onClick={addSlide}
//                 className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
//               >
//                 <Plus className="h-3.5 w-3.5" />
//                 Add Slide
//               </button>
//             </div>

//             <div className="space-y-4 p-4">
//               {slides.map((slide, i) => {
//                 const isDragging = draggedSlideIndex === i;
//                 const isDragOver =
//                   dragOverSlideIndex === i && draggedSlideIndex !== i;

//                 return (
//                   <div
//                     key={slide._id || slide.tmpId || i}
//                     draggable
//                     onDragStart={(e) => handleSlideDragStart(e, i)}
//                     onDragOver={(e) => handleSlideDragOver(e, i)}
//                     onDrop={(e) => handleSlideDrop(e, i)}
//                     onDragEnd={handleSlideDragEnd}
//                     className={`rounded-lg border-2 p-4 transition-all ${
//                       isDragging
//                         ? 'cursor-grabbing border-dashed opacity-50'
//                         : 'cursor-grab'
//                     } ${
//                       isDragOver
//                         ? 'border-dashed border-[#CC1C34] bg-red-50/40'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <div className="mb-3 flex items-center justify-between">
//                       <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
//                         <GripVertical
//                           className="h-4 w-4 text-gray-400"
//                           title="Drag to reorder"
//                         />
//                         <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#CC1C34]/10 px-2 text-xs font-semibold text-[#CC1C34]">
//                           #{i + 1}
//                         </span>
//                         Slide {i + 1}
//                       </div>
//                       <div className="flex items-center gap-3">
//                         <label className="flex items-center gap-2 text-xs text-gray-600">
//                           <input
//                             type="checkbox"
//                             checked={slide.isActive !== false}
//                             onChange={(e) =>
//                               updateSlide(i, 'isActive', e.target.checked)
//                             }
//                             className="rounded border-gray-300"
//                           />
//                           Active
//                         </label>
//                         <button
//                           onClick={() => removeSlide(i)}
//                           className="rounded p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                       <ImageUploadField
//                         imageUrl={slide.bgImage}
//                         onChange={(url) => updateSlide(i, 'bgImage', url)}
//                         label="Background Image * (1902 x 630 px)"
//                       />

//                       <div className="space-y-3">
//                         <div>
//                           <label className="mb-1 block text-xs font-medium text-gray-700">
//                             Link
//                             <span className="ml-1 text-gray-400">
//                               (where the slide navigates on click)
//                             </span>
//                           </label>
//                           <input
//                             type="text"
//                             value={slide.ctaHref || ''}
//                             onChange={(e) =>
//                               updateSlide(i, 'ctaHref', e.target.value)
//                             }
//                             placeholder="/products"
//                             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#CC1C34] focus:outline-none"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}

//               {slides.length === 0 && (
//                 <div className="py-10 text-center text-sm text-gray-400">
//                   No slides yet. Click &quot;Add Slide&quot; to get started.
//                 </div>
//               )}

//               {slides.length > 1 && (
//                 <p className="pt-1 text-center text-xs text-gray-400">
//                   💡 Drag cards to reorder. Slide #1 shows first in the carousel.
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* ==========================================================
//               FEATURE BAR — 4 fixed slots
//           ========================================================== */}
//           <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//             <div className="flex items-center justify-between border-b border-gray-200 p-4">
//               <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
//                 <Sparkles
//                   className="h-5 w-5"
//                   style={{ color: ACCENT_RED }}
//                 />
//                 Feature Bar
//                 <span className="text-sm font-normal text-gray-400">
//                   ({FEATURE_SLOTS} slots)
//                 </span>
//               </h2>
//               <span className="rounded-full bg-[#CC1C34]/10 px-2.5 py-1 text-xs font-medium text-[#CC1C34]">
//                 Fixed layout
//               </span>
//             </div>

//             <div className="p-4">
//               <p className="mb-4 text-xs text-gray-500">
//                 These four items appear in the floating bar just below the
//                 hero banner. Pick an icon and enter a short label for each.
//               </p>

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 {features.map((feature, i) => (
//                   <div
//                     key={i}
//                     className="rounded-lg border border-gray-200 bg-gray-50/50 p-3 transition hover:border-gray-300"
//                   >
//                     <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
//                       <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#CC1C34]/10 px-1.5 text-[10px] font-semibold text-[#CC1C34]">
//                         {i + 1}
//                       </span>
//                       Slot {i + 1}
//                     </div>

//                     <div className="flex items-start gap-2">
//                       <IconPicker
//                         value={feature.icon}
//                         onChange={(icon) => updateFeature(i, 'icon', icon)}
//                       />

//                       <div className="min-w-0 flex-1">
//                         <input
//                           type="text"
//                           value={feature.title}
//                           onChange={(e) =>
//                             updateFeature(i, 'title', e.target.value)
//                           }
//                           placeholder="e.g., Safe & Ad-Free"
//                           maxLength={40}
//                           className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#CC1C34] focus:outline-none"
//                         />
//                         <span className="mt-0.5 block text-right text-[10px] text-gray-400">
//                           {feature.title.length}/40
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* ==========================================================
//               PREVIEW NOTE
//           ========================================================== */}
//           <div className="rounded-lg border border-dashed border-gray-300 bg-white/60 p-4 text-sm text-gray-500">
//             <p className="flex items-start gap-2">
//               <Eye className="mt-0.5 h-4 w-4 flex-shrink-0" />
//               <span>
//                 <strong className="text-gray-700">Preview:</strong> Each slide
//                 shows only a background image and navigates to its link on
//                 click. Hero slides autoplay in this order every 5 seconds. The
//                 feature bar below renders the 4 slots above left-to-right.
//               </span>
//             </p>
//           </div>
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
  Save,
  ArrowLeft,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
  Image as ImageIcon,
  RefreshCw,
  Eye,
  GripVertical,
  Sparkles,
  Film,
  AlertCircle,
} from 'lucide-react';
import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const ACCENT_RED = '#CC1C34';

const FEATURE_SLOTS = 4;

const DEFAULT_FEATURES = [
  { icon: '🛡️', title: 'Safe & Ad-Free' },
  { icon: '⭐', title: 'Expert Curated' },
  { icon: '📚', title: 'Learn Through Play' },
  { icon: '❤️', title: 'For Ages 4–12' },
];

const ICON_OPTIONS = [
  '🛡️', '⭐', '📚', '❤️', '🎁', '🚚', '💳', '✨',
  '🧸', '🎨', '🧩', '🎓', '🌟', '🏆', '🔒', '💡',
  '🎈', '🚀', '🌈', '🧠', '👶', '🎉', '✅', '🕒',
  '💰', '📦', '🔔', '🌱', '🦋', '🎯', '🧪', '🪁',
];

// ============================================================
// CLOUDINARY — image upload
// ============================================================
const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append(
    'upload_preset',
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget'
  );
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );
  const data = await res.json();
  if (data.secure_url) return data.secure_url;
  throw new Error(data.error?.message || 'Image upload failed');
};

// ============================================================
// CLOUDINARY — video upload
// ============================================================
const uploadVideoToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append(
    'upload_preset',
    process.env.NEXT_PUBLIC_CLOUDINARY_VIDEO_UPLOAD_PRESET ||
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
      'smart-gadget'
  );
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload`,
    { method: 'POST', body: formData }
  );
  const data = await res.json();
  if (data.secure_url) {
    return { url: data.secure_url, publicId: data.public_id };
  }
  throw new Error(data.error?.message || 'Video upload failed');
};

const generateId = () =>
  `tmp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

// ============================================================
// IMAGE UPLOAD FIELD
// ============================================================
function ImageUploadField({ imageUrl, onChange, label, disabled }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Max image size: 5MB');
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      onChange(url);
      toast.success('Image uploaded');
    } catch (err) {
      console.error(err);
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={disabled ? 'pointer-events-none opacity-50' : ''}>
      <label className="mb-2 block text-xs font-medium text-gray-700">
        {label}
      </label>
      {imageUrl ? (
        <div className="relative inline-block">
          <div className="h-28 w-48 overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-100">
            <img
              src={imageUrl}
              alt="Banner"
              className="h-full w-full object-cover"
            />
          </div>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
          {!disabled && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading || disabled}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-white transition hover:opacity-90 disabled:opacity-50"
          style={{ backgroundColor: ACCENT_RED }}
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? 'Uploading...' : 'Upload Image'}
        </button>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
        disabled={disabled}
      />
    </div>
  );
}

// ============================================================
// ICON PICKER
// ============================================================
function IconPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    if (open) document.addEventListener('mousedown', onClickOutside);
    return () =>
      document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-12 items-center justify-center rounded-lg border border-gray-300 bg-white text-xl transition hover:border-[#CC1C34] focus:border-[#CC1C34] focus:outline-none"
        title="Choose icon"
      >
        <span>{value || '➕'}</span>
      </button>
      {open && (
        <div className="absolute left-0 top-12 z-30 w-64 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
          <div className="grid grid-cols-8 gap-1">
            {ICON_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  onChange(emoji);
                  setOpen(false);
                }}
                className={`flex h-7 w-7 items-center justify-center rounded-md text-base transition hover:bg-gray-100 ${
                  value === emoji
                    ? 'bg-[#CC1C34]/10 ring-1 ring-[#CC1C34]'
                    : ''
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <p className="mt-1 border-t border-gray-100 pt-1 text-center text-[10px] text-gray-400">
            Pick an icon
          </p>
        </div>
      )}
    </div>
  );
}

// ============================================================
// MEDIA MODE TOGGLE
// ============================================================
function MediaModeToggle({ value, onChange }) {
  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
      <button
        type="button"
        onClick={() => onChange('image')}
        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
          value === 'image'
            ? 'text-white shadow'
            : 'text-gray-600 hover:bg-gray-50'
        }`}
        style={value === 'image' ? { backgroundColor: ACCENT_RED } : {}}
      >
        <ImageIcon className="h-4 w-4" />
        Image Carousel
      </button>
      <button
        type="button"
        onClick={() => onChange('video')}
        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
          value === 'video'
            ? 'text-white shadow'
            : 'text-gray-600 hover:bg-gray-50'
        }`}
        style={value === 'video' ? { backgroundColor: ACCENT_RED } : {}}
      >
        <Film className="h-4 w-4" />
        Video Banner
      </button>
    </div>
  );
}

// ============================================================
// VIDEO SECTION (upload only — no YouTube)
// ============================================================
function VideoSection({ video, onChange, disabled }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const set = (patch) => onChange({ ...video, ...patch });

  const handleVideoFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      toast.error('Please select a video file');
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      toast.error('Max video size: 100MB');
      return;
    }
    setUploading(true);
    try {
      const { url, publicId } = await uploadVideoToCloudinary(file);
      set({ videoUrl: url, publicId, source: 'upload' });
      toast.success('Video uploaded');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className={`space-y-4 ${disabled ? 'pointer-events-none opacity-50' : ''}`}
    >
      {/* Upload */}
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-700">
          Video File (MP4 / WebM / MOV, max 100MB)
        </label>
        {video.videoUrl ? (
          <div className="space-y-2">
            <div className="relative overflow-hidden rounded-lg border-2 border-gray-200 bg-black">
              <video
                src={video.videoUrl}
                className="h-48 w-full object-contain"
                controls
                muted
              />
              <button
                type="button"
                onClick={() => set({ videoUrl: '', publicId: '' })}
                className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white shadow"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Replace Video
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: ACCENT_RED }}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {uploading ? 'Uploading...' : 'Upload Video'}
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={handleVideoFile}
        />
      </div>

      {/* Shared extras */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Click-through Link (optional)
          </label>
          <input
            type="text"
            value={video.ctaHref || ''}
            onChange={(e) => set({ ctaHref: e.target.value })}
            placeholder="/products"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#CC1C34] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Poster Image (optional, shown before video plays)
          </label>
          <ImageUploadField
            imageUrl={video.posterImage}
            onChange={(url) => set({ posterImage: url })}
            label=""
          />
        </div>
      </div>

      {/* Playback options */}
      <div className="flex flex-wrap gap-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
        {[
          ['autoplay', 'Autoplay'],
          ['loop', 'Loop'],
          ['muted', 'Muted'],
        ].map(([key, label]) => (
          <label
            key={key}
            className="flex items-center gap-2 text-xs text-gray-700"
          >
            <input
              type="checkbox"
              checked={video[key] !== false}
              onChange={(e) => set({ [key]: e.target.checked })}
              className="rounded border-gray-300"
            />
            {label}
          </label>
        ))}
      </div>

      {!video.videoUrl && (
        <p className="flex items-center gap-1 text-xs text-amber-600">
          <AlertCircle className="h-3.5 w-3.5" />
          Please upload a video file to enable video mode.
        </p>
      )}
    </div>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function BannerManagementPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [slides, setSlides] = useState([]);
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [mediaMode, setMediaMode] = useState('image');
  const [video, setVideo] = useState({
    source: 'upload',
    videoUrl: '',
    publicId: '',
    youtubeId: '',
    posterImage: '',
    ctaHref: '',
    autoplay: true,
    loop: true,
    muted: true,
  });

  const [draggedSlideIndex, setDraggedSlideIndex] = useState(null);
  const [dragOverSlideIndex, setDragOverSlideIndex] = useState(null);

  // ============================================================
  // FETCH
  // ============================================================
  const fetchBanner = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/banners/admin`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 401) {
        router.push('/login');
        return;
      }

      const data = await response.json();
      if (data.success && data.data) {
        const sortedSlides = (data.data.slides || [])
          .map((s) => ({
            ...s,
            _id: s._id,
            bgImage: s.bgImage || '',
            ctaHref: s.ctaHref || '/products',
            isActive: s.isActive !== false,
          }))
          .sort(
            (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
          );

        setSlides(sortedSlides);

        const incomingFeatures = Array.isArray(data.data.features)
          ? data.data.features
          : [];
        const normalized = Array.from(
          { length: FEATURE_SLOTS },
          (_, i) => ({
            icon:
              incomingFeatures[i]?.icon ||
              DEFAULT_FEATURES[i]?.icon ||
              '',
            title:
              incomingFeatures[i]?.title ||
              DEFAULT_FEATURES[i]?.title ||
              '',
          })
        );
        setFeatures(normalized);

        setMediaMode(data.data.mediaMode === 'video' ? 'video' : 'image');

        const v = data.data.video || {};
        setVideo({
          source: 'upload', // YouTube removed — always upload
          videoUrl: v.videoUrl || '',
          publicId: v.publicId || '',
          youtubeId: '',
          posterImage: v.posterImage || '',
          ctaHref: v.ctaHref || '',
          autoplay: v.autoplay !== false,
          loop: v.loop !== false,
          muted: v.muted !== false,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load banner');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanner();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ============================================================
  // SLIDE HELPERS
  // ============================================================
  const addSlide = () => {
    setSlides((prev) => [
      ...prev,
      {
        tmpId: generateId(),
        bgImage: '',
        ctaHref: '/products',
        isActive: true,
      },
    ]);
  };
  const updateSlide = (i, field, value) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, [field]: value } : s))
    );
  };
  const removeSlide = (i) => {
    if (!confirm('Delete this slide?')) return;
    setSlides((prev) => prev.filter((_, idx) => idx !== i));
  };

  // Drag & drop slides
  const handleSlideDragStart = (e, index) => {
    setDraggedSlideIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };
  const handleSlideDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverSlideIndex !== index) setDragOverSlideIndex(index);
  };
  const handleSlideDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = draggedSlideIndex;
    if (dragIndex === null || dragIndex === dropIndex) {
      setDraggedSlideIndex(null);
      setDragOverSlideIndex(null);
      return;
    }
    setSlides((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(dragIndex, 1);
      updated.splice(dropIndex, 0, removed);
      return updated;
    });
    setDraggedSlideIndex(null);
    setDragOverSlideIndex(null);
    toast.success('Slide reordered');
  };
  const handleSlideDragEnd = () => {
    setDraggedSlideIndex(null);
    setDragOverSlideIndex(null);
  };

  // Feature helpers
  const updateFeature = (i, field, value) => {
    setFeatures((prev) =>
      prev.map((f, idx) => (idx === i ? { ...f, [field]: value } : f))
    );
  };

  // ============================================================
  // SAVE
  // ============================================================
  const handleSave = async () => {
    // Only validate the active media mode
    if (mediaMode === 'image') {
      for (const [i, s] of slides.entries()) {
        if (!s.bgImage) {
          toast.error(`Slide ${i + 1}: background image is required`);
          return;
        }
      }
    } else {
      if (!video.videoUrl) {
        toast.error('Please upload a video for video mode');
        return;
      }
    }

    // Features always required (4 slots)
    for (const [i, f] of features.entries()) {
      if (!f.icon) {
        toast.error(`Feature ${i + 1}: icon is required`);
        return;
      }
      if (!f.title.trim()) {
        toast.error(`Feature ${i + 1}: text is required`);
        return;
      }
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/banners/admin`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mediaMode,
          slides: slides.map((s, idx) => ({
            _id: s._id || undefined,
            bgImage: s.bgImage,
            ctaHref: s.ctaHref?.trim() || '',
            displayOrder: idx,
            isActive: s.isActive !== false,
          })),
          features: features.map((f, idx) => ({
            icon: f.icon,
            title: f.title.trim(),
            order: idx,
          })),
          video: {
            source: 'upload',
            videoUrl: video.videoUrl,
            publicId: video.publicId,
            youtubeId: '',
            posterImage: video.posterImage,
            ctaHref: video.ctaHref?.trim() || '',
            autoplay: video.autoplay !== false,
            loop: video.loop !== false,
            muted: video.muted !== false,
          },
        }),
      });

      const data = await response.json();
      if (data.success) {
        toast.success('Banner saved successfully');
        fetchBanner();
      } else {
        toast.error(data.error || 'Save failed');
      }
    } catch (err) {
      console.error(err);
      toast.error('Network error');
    } finally {
      setSaving(false);
    }
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Loader2
          className="h-8 w-8 animate-spin"
          style={{ color: ACCENT_RED }}
        />
      </div>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <ProtectedRoute pageKey="create_banner">
      <div className="min-h-screen bg-gray-50">
        {/* HEADER */}
        <div className="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/authorize/dashboard')}
                className="rounded-lg p-2 transition hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <ImageIcon
                    className="h-5 w-5"
                    style={{ color: ACCENT_RED }}
                  />
                  Hero Banner & Feature Bar
                </h1>
                <p className="mt-0.5 text-sm text-gray-500">
                  Choose Image or Video mode. Only one is active at a time.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={fetchBanner}
                className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100"
                title="Refresh"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: ACCENT_RED }}
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
          {/* ==================================================
              MEDIA MODE
          ================================================== */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Film
                  className="h-5 w-5"
                  style={{ color: ACCENT_RED }}
                />
                Homepage Media Mode
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Pick what shows in the hero. Only one mode can be active.
              </p>
            </div>
            <div className="p-4">
              <MediaModeToggle
                value={mediaMode}
                onChange={setMediaMode}
              />
              <div className="mt-3 rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
                <p className="flex items-start gap-1.5">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                  <span>
                    {mediaMode === 'image'
                      ? 'Image mode: the carousel below is used. Video settings are ignored.'
                      : 'Video mode: images below are disabled. The uploaded video is shown instead.'}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* ==================================================
              SLIDES
          ================================================== */}
          <div
            className={`overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${
              mediaMode !== 'image' ? 'opacity-60' : ''
            }`}
          >
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <ImageIcon
                  className="h-5 w-5"
                  style={{ color: ACCENT_RED }}
                />
                Banner Slides
                <span className="text-sm font-normal text-gray-400">
                  ({slides.length})
                </span>
              </h2>
              <button
                onClick={addSlide}
                disabled={mediaMode !== 'image'}
                className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Slide
              </button>
            </div>

            <div className="space-y-4 p-4">
              {slides.map((slide, i) => {
                const isDragging = draggedSlideIndex === i;
                const isDragOver =
                  dragOverSlideIndex === i && draggedSlideIndex !== i;
                const disabled = mediaMode !== 'image';
                return (
                  <div
                    key={slide._id || slide.tmpId || i}
                    draggable={!disabled}
                    onDragStart={(e) =>
                      !disabled && handleSlideDragStart(e, i)
                    }
                    onDragOver={(e) =>
                      !disabled && handleSlideDragOver(e, i)
                    }
                    onDrop={(e) => !disabled && handleSlideDrop(e, i)}
                    onDragEnd={handleSlideDragEnd}
                    className={`rounded-lg border-2 p-4 transition-all ${
                      isDragging
                        ? 'cursor-grabbing border-dashed opacity-50'
                        : disabled
                        ? ''
                        : 'cursor-grab'
                    } ${
                      isDragOver
                        ? 'border-dashed border-[#CC1C34] bg-red-50/40'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <GripVertical
                          className="h-4 w-4 text-gray-400"
                          title="Drag to reorder"
                        />
                        <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#CC1C34]/10 px-2 text-xs font-semibold text-[#CC1C34]">
                          #{i + 1}
                        </span>
                        Slide {i + 1}
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 text-xs text-gray-600">
                          <input
                            type="checkbox"
                            checked={slide.isActive !== false}
                            onChange={(e) =>
                              updateSlide(
                                i,
                                'isActive',
                                e.target.checked
                              )
                            }
                            className="rounded border-gray-300"
                            disabled={disabled}
                          />
                          Active
                        </label>
                        <button
                          onClick={() => removeSlide(i)}
                          disabled={disabled}
                          className="rounded p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <ImageUploadField
                        imageUrl={slide.bgImage}
                        onChange={(url) => updateSlide(i, 'bgImage', url)}
                        label="Background Image * (1902 x 630 px)"
                        disabled={disabled}
                      />
                      <div className="space-y-3">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-gray-700">
                            Link
                            <span className="ml-1 text-gray-400">
                              (where the slide navigates on click)
                            </span>
                          </label>
                          <input
                            type="text"
                            value={slide.ctaHref || ''}
                            onChange={(e) =>
                              updateSlide(i, 'ctaHref', e.target.value)
                            }
                            placeholder="/products"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#CC1C34] focus:outline-none"
                            disabled={disabled}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {slides.length === 0 && (
                <div className="py-10 text-center text-sm text-gray-400">
                  No slides yet. Click &quot;Add Slide&quot; to get started.
                </div>
              )}

              {slides.length > 1 && (
                <p className="pt-1 text-center text-xs text-gray-400">
                  💡 Drag cards to reorder. Slide #1 shows first in the carousel.
                </p>
              )}
            </div>
          </div>

          {/* ==================================================
              VIDEO
          ================================================== */}
          <div
            className={`overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${
              mediaMode !== 'video' ? 'opacity-60' : ''
            }`}
          >
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Film
                  className="h-5 w-5"
                  style={{ color: ACCENT_RED }}
                />
                Hero Video
              </h2>
              {mediaMode !== 'video' && (
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500">
                  Inactive
                </span>
              )}
            </div>
            <div className="p-4">
              <VideoSection
                video={video}
                onChange={setVideo}
                disabled={mediaMode !== 'video'}
              />
            </div>
          </div>

          {/* ==================================================
              FEATURE BAR
          ================================================== */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Sparkles
                  className="h-5 w-5"
                  style={{ color: ACCENT_RED }}
                />
                Feature Bar
                <span className="text-sm font-normal text-gray-400">
                  ({FEATURE_SLOTS} slots)
                </span>
              </h2>
              <span className="rounded-full bg-[#CC1C34]/10 px-2.5 py-1 text-xs font-medium text-[#CC1C34]">
                Always visible
              </span>
            </div>

            <div className="p-4">
              <p className="mb-4 text-xs text-gray-500">
                These four items appear in the floating bar just below the
                hero (works in both image & video mode).
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {features.map((feature, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-gray-200 bg-gray-50/50 p-3 transition hover:border-gray-300"
                  >
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#CC1C34]/10 px-1.5 text-[10px] font-semibold text-[#CC1C34]">
                        {i + 1}
                      </span>
                      Slot {i + 1}
                    </div>
                    <div className="flex items-start gap-2">
                      <IconPicker
                        value={feature.icon}
                        onChange={(icon) =>
                          updateFeature(i, 'icon', icon)
                        }
                      />
                      <div className="min-w-0 flex-1">
                        <input
                          type="text"
                          value={feature.title}
                          onChange={(e) =>
                            updateFeature(i, 'title', e.target.value)
                          }
                          placeholder="e.g., Safe & Ad-Free"
                          maxLength={40}
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#CC1C34] focus:outline-none"
                        />
                        <span className="mt-0.5 block text-right text-[10px] text-gray-400">
                          {feature.title.length}/40
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PREVIEW NOTE */}
          <div className="rounded-lg border border-dashed border-gray-300 bg-white/60 p-4 text-sm text-gray-500">
            <p className="flex items-start gap-2">
              <Eye className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>
                <strong className="text-gray-700">Preview:</strong>{' '}
                {mediaMode === 'image'
                  ? 'Each slide shows only a background image and navigates to its link on click. Hero slides autoplay in this order every 5 seconds.'
                  : 'The hero renders the uploaded video instead of images. Feature bar still renders below.'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}