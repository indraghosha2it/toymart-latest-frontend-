

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import {
//   Save, RotateCcw, Loader2, Plus, Trash2, Upload, X, ArrowUp, ArrowDown,
// } from 'lucide-react';
// import ProtectedRoute from '@/app/components/ProtectedRoute';
// import { toast } from 'sonner';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// const SECTIONS = [
//   { id: 'hero',          label: 'Hero' },
//   { id: 'brandStory',    label: 'Brand Story' },
//   { id: 'journey',       label: 'Journey' },
//   { id: 'craftsmanship', label: 'Craftsmanship' },
//   { id: 'artisan',       label: 'Artisan' },
//   { id: 'gallery',       label: 'Gallery' },
//   { id: 'cta',           label: 'CTA' },
// ];

// const ICON_OPTIONS = [
//   'FaLeaf','FaHeart','FaUsers','FaStar','FaAward','FaShieldAlt','FaTruck',
//   'FaCheckCircle','FaShippingFast','FaGift','FaSmile','FaGem','FaHands',
//   'FaSeedling','FaGlobe','FaCalendarAlt','FaMapMarkerAlt','GiLipstick','GiSparkles',
// ];

// // ============================================================
// // IMAGE UPLOAD
// // ============================================================

// function ImageUpload({ imageUrl, onImageChange, onImageRemove, label = 'Image', aspectRatio = '1/1', size = 180 }) {
//   const ref = useRef(null);
//   const [uploading, setUploading] = useState(false);
//   const [preview, setPreview] = useState(imageUrl || '');
//   const [error, setError] = useState('');

//   useEffect(() => { setPreview(imageUrl || ''); }, [imageUrl]);

//   const validate = (f) => {
//     if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(f.type)) return 'Only JPG/PNG/WebP.';
//     if (f.size > 5 * 1024 * 1024) return 'Max 5MB.';
//     return '';
//   };

//   const compress = (file) => new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = (e) => {
//       const img = new window.Image();
//       img.src = e.target.result;
//       img.onload = () => {
//         const c = document.createElement('canvas');
//         c.width = img.width; c.height = img.height;
//         c.getContext('2d').drawImage(img, 0, 0);
//         const q = file.size > 3e6 ? 0.3 : file.size > 1e6 ? 0.4 : 0.55;
//         c.toBlob((b) => resolve(new File([b], file.name.replace(/\.[^/.]+$/, '.jpg'), { type: 'image/jpeg' })), 'image/jpeg', q);
//       };
//       img.onerror = reject;
//     };
//     reader.onerror = reject;
//   });

//   const upload = async (file) => {
//     const comp = await compress(file);
//     const fd = new FormData();
//     fd.append('file', comp);
//     fd.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget');
//     const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: fd });
//     const data = await res.json();
//     if (!data.secure_url) throw new Error(data.error?.message || 'Upload failed');
//     return data.secure_url;
//   };

//   const handle = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const err = validate(file);
//     if (err) { setError(err); toast.error(err); return; }
//     setError(''); setUploading(true);
//     try {
//       const r = new FileReader();
//       r.onload = (ev) => setPreview(ev.target.result);
//       r.readAsDataURL(file);
//       const url = await upload(file);
//       onImageChange(url);
//       toast.success('Uploaded');
//     } catch (e) {
//       console.error(e); setError('Upload failed'); toast.error('Upload failed'); setPreview('');
//     } finally { setUploading(false); }
//   };

//   const remove = () => {
//     setPreview(''); onImageRemove();
//     if (ref.current) ref.current.value = '';
//   };

//   return (
//     <div className="space-y-1">
//       {label && <label className="block text-xs font-medium text-gray-700">{label}</label>}
//       {preview ? (
//         <div className="relative inline-block">
//           <div className="overflow-hidden rounded-md border border-black bg-gray-100" style={{ width: size, aspectRatio }}>
//             <img src={preview} alt={label} className="h-full w-full object-cover" />
//           </div>
//           {uploading && (
//             <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/60">
//               <Loader2 className="h-5 w-5 animate-spin text-white" />
//             </div>
//           )}
//           <button type="button" onClick={remove} className="absolute -right-2 -top-2 rounded-full bg-black p-1 text-white hover:bg-gray-800">
//             <X className="h-3 w-3" />
//           </button>
//         </div>
//       ) : (
//         <button type="button" onClick={() => ref.current?.click()} disabled={uploading}
//           className="flex items-center gap-2 rounded-md bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 disabled:opacity-50">
//           {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
//           {uploading ? 'Uploading…' : 'Upload'}
//         </button>
//       )}
//       <input ref={ref} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" className="hidden" onChange={handle} disabled={uploading} />
//       {error && <p className="text-xs text-red-600">{error}</p>}
//     </div>
//   );
// }

// // ============================================================
// // REUSABLE INPUTS
// // ============================================================

// const Field = ({ label, value, onChange, placeholder, rows, type = 'text' }) => (
//   <div>
//     <label className="mb-1 block text-sm font-medium text-gray-800">{label}</label>
//     {rows ? (
//       <textarea value={value || ''} onChange={(e) => onChange(e.target.value)} rows={rows} placeholder={placeholder}
//         className="w-full resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black focus:ring-1 focus:ring-black" />
//     ) : (
//       <input type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
//         className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black focus:ring-1 focus:ring-black" />
//     )}
//   </div>
// );

// const ButtonFields = ({ title, button, onChange }) => (
//   <div className="rounded-md border border-gray-300 p-3">
//     <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">{title}</p>
//     <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//       <Field label="Text" value={button?.text} onChange={(v) => onChange({ ...button, text: v })} />
//       <Field label="Link" value={button?.link} onChange={(v) => onChange({ ...button, link: v })} />
//       <div className="flex items-end">
//         <label className="flex items-center gap-2 text-xs text-gray-800">
//           <input type="checkbox" checked={button?.isActive !== false} onChange={(e) => onChange({ ...button, isActive: e.target.checked })} />
//           Active
//         </label>
//       </div>
//     </div>
//   </div>
// );

// // ============================================================
// // IMAGE ARRAY EDITOR (limit optional)
// // ============================================================

// function ImageArrayEditor({ title, images = [], onChange, max = null, aspectRatio = '1/1' }) {
//   const update = (i, patch) => { const c = [...images]; c[i] = { ...c[i], ...patch }; onChange(c); };
//   const add = () => onChange([...images, { url: '', alt: '', displayOrder: images.length, isActive: true }]);
//   const remove = (i) => onChange(images.filter((_, idx) => idx !== i));
//   const move = (i, dir) => {
//     const j = i + dir; if (j < 0 || j >= images.length) return;
//     const c = [...images]; [c[i], c[j]] = [c[j], c[i]];
//     onChange(c.map((img, idx) => ({ ...img, displayOrder: idx })));
//   };
//   const disabled = max !== null && images.length >= max;

//   return (
//     <div className="rounded-md border border-gray-300 p-3">
//       <div className="mb-2 flex items-center justify-between">
//         <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
//           {title} {max ? `(${images.length}/${max})` : `(${images.length})`}
//         </p>
//         <button type="button" onClick={add} disabled={disabled}
//           className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800 disabled:opacity-40">
//           <Plus className="h-3 w-3" /> Add
//         </button>
//       </div>

//       {images.length === 0 && <p className="py-3 text-center text-xs text-gray-500">No images yet.</p>}

//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//         {images.map((img, i) => (
//           <div key={i} className="rounded-md border border-gray-300 p-2">
//             <ImageUpload imageUrl={img.url}
//               onImageChange={(url) => update(i, { url })}
//               onImageRemove={() => update(i, { url: '' })}
//               label={`Image ${i + 1}`} aspectRatio={aspectRatio} size={120} />
//             <input type="text" value={img.alt || ''} onChange={(e) => update(i, { alt: e.target.value })}
//               placeholder="Alt text"
//               className="mt-2 w-full rounded border border-gray-300 px-2 py-1 text-xs text-black outline-none focus:border-black" />
//             <div className="mt-2 flex items-center justify-between">
//               <div className="flex gap-1">
//                 <button type="button" onClick={() => move(i, -1)} className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowUp className="h-3 w-3" /></button>
//                 <button type="button" onClick={() => move(i, 1)}  className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowDown className="h-3 w-3" /></button>
//               </div>
//               <button type="button" onClick={() => remove(i)} className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-3 w-3" /></button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ============================================================
// // MAIN ADMIN PAGE
// // ============================================================

// export default function AboutManagement() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [activeTab, setActiveTab] = useState('hero');

//   useEffect(() => {
//     (async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) { toast.error('Please login first'); return; }
//         const res = await fetch(`${API_URL}/api/admin/about`, { headers: { Authorization: `Bearer ${token}` } });
//         const json = await res.json();
//         if (res.ok && json.success) setData(json.data);
//         else toast.error(json.error || 'Failed to load');
//       } catch (e) { console.error(e); toast.error('Network error'); }
//       finally { setLoading(false); }
//     })();
//   }, []);

//   const handleSave = async () => {
//     try {
//       setSaving(true);
//       const token = localStorage.getItem('token');
//       if (!token) { toast.error('Please login first'); return; }
//       const res = await fetch(`${API_URL}/api/admin/about`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//         body: JSON.stringify(data),
//       });
//       const json = await res.json();
//       if (res.ok && json.success) { toast.success('About page updated'); setData(json.data); }
//       else toast.error(json.error || 'Failed to save');
//     } catch (e) { console.error(e); toast.error('Network error'); }
//     finally { setSaving(false); }
//   };

//   const handleReset = async () => {
//     if (!confirm('Reset to defaults?')) return;
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch(`${API_URL}/api/admin/about/reset`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
//       const json = await res.json();
//       if (res.ok && json.success) { toast.success('Reset done'); setData(json.data); }
//       else toast.error(json.error || 'Reset failed');
//     } catch { toast.error('Network error'); }
//   };

//   const patch = (section, partial) =>
//     setData((prev) => ({ ...prev, [section]: { ...prev[section], ...partial } }));

//   if (loading) {
//     return (
//       <ProtectedRoute pageKey="about_management">
//         <div className="flex min-h-screen items-center justify-center bg-white">
//           <Loader2 className="h-8 w-8 animate-spin text-black" />
//         </div>
//       </ProtectedRoute>
//     );
//   }
//   if (!data) return null;

//   // ----------------------------------------------------------
//   // PANELS
//   // ----------------------------------------------------------

//   const HeroPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.hero?.sectionName} onChange={(v) => patch('hero', { sectionName: v })} />
//       <ImageUpload imageUrl={data.hero?.image}
//         onImageChange={(url) => patch('hero', { image: url })}
//         onImageRemove={() => patch('hero', { image: '' })}
//         label="Hero Image (single)" aspectRatio="16/9" size={260} />
//       <Field label="Image Alt" value={data.hero?.imageAlt} onChange={(v) => patch('hero', { imageAlt: v })} />
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.hero?.badge} onChange={(v) => patch('hero', { badge: v })} />
//         <Field label="Title" value={data.hero?.title} onChange={(v) => patch('hero', { title: v })} />
//         <Field label="Highlighted Text" value={data.hero?.highlightedText} onChange={(v) => patch('hero', { highlightedText: v })} />
//       </div>
//       <Field label="Description" rows={3} value={data.hero?.description} onChange={(v) => patch('hero', { description: v })} />
//       <ButtonFields title="Primary Button" button={data.hero?.primaryButton} onChange={(b) => patch('hero', { primaryButton: b })} />
//     </div>
//   );

//   const BrandStoryPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.brandStory?.sectionName} onChange={(v) => patch('brandStory', { sectionName: v })} />
//       <ImageArrayEditor title="Brand Story Images (max 4)" max={4}
//         images={data.brandStory?.images || []}
//         onChange={(imgs) => patch('brandStory', { images: imgs })} aspectRatio="1/1" />
//       {/* <Field label="Image Caption (on first image)" value={data.brandStory?.imageCaption} onChange={(v) => patch('brandStory', { imageCaption: v })} /> */}
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.brandStory?.badge} onChange={(v) => patch('brandStory', { badge: v })} />
//         <Field label="Title" value={data.brandStory?.title} onChange={(v) => patch('brandStory', { title: v })} />
//         <Field label="Highlighted Text" value={data.brandStory?.highlightedText} onChange={(v) => patch('brandStory', { highlightedText: v })} />
//       </div>
//       <Field label="Description" rows={3} value={data.brandStory?.description} onChange={(v) => patch('brandStory', { description: v })} />

//       <div className="rounded-md border border-gray-300 p-3">
//         <div className="mb-2 flex items-center justify-between">
//           <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Features</p>
//           <button type="button"
//             onClick={() => patch('brandStory', { features: [...(data.brandStory?.features || []), { icon: 'FaLeaf', title: '', description: '', isActive: true }] })}
//             className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800">
//             <Plus className="h-3 w-3" /> Add
//           </button>
//         </div>
//         {(data.brandStory?.features || []).map((f, i) => (
//           <div key={i} className="mb-2 grid grid-cols-1 items-end gap-2 rounded border border-gray-200 p-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
//             <select value={f.icon || 'FaLeaf'}
//               onChange={(e) => { const c = [...data.brandStory.features]; c[i] = { ...c[i], icon: e.target.value }; patch('brandStory', { features: c }); }}
//               className="rounded-md border border-gray-300 px-2 py-1 text-sm text-black">
//               {ICON_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
//             </select>
//             <input type="text" value={f.title || ''}
//               onChange={(e) => { const c = [...data.brandStory.features]; c[i] = { ...c[i], title: e.target.value }; patch('brandStory', { features: c }); }}
//               placeholder="Title"
//               className="rounded-md border border-gray-300 px-2 py-1 text-sm text-black outline-none focus:border-black" />
//             <input type="text" value={f.description || ''}
//               onChange={(e) => { const c = [...data.brandStory.features]; c[i] = { ...c[i], description: e.target.value }; patch('brandStory', { features: c }); }}
//               placeholder="Description"
//               className="rounded-md border border-gray-300 px-2 py-1 text-sm text-black outline-none focus:border-black" />
//             <button type="button" onClick={() => patch('brandStory', { features: data.brandStory.features.filter((_, idx) => idx !== i) })}
//               className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-4 w-4" /></button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   const JourneyPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.journey?.sectionName} onChange={(v) => patch('journey', { sectionName: v })} />
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.journey?.badge} onChange={(v) => patch('journey', { badge: v })} />
//         <Field label="Title" value={data.journey?.title} onChange={(v) => patch('journey', { title: v })} />
//         <Field label="Highlighted Text" value={data.journey?.highlightedText} onChange={(v) => patch('journey', { highlightedText: v })} />
//       </div>
//       <Field label="Description" rows={2} value={data.journey?.description} onChange={(v) => patch('journey', { description: v })} />

//       <div className="rounded-md border border-gray-300 p-3">
//         <div className="mb-2 flex items-center justify-between">
//           <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Timeline Items</p>
//           <button type="button"
//             onClick={() => patch('journey', { items: [...(data.journey?.items || []), { year: '', title: '', text: '', image: '', displayOrder: (data.journey?.items || []).length, isActive: true }] })}
//             className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800">
//             <Plus className="h-3 w-3" /> Add
//           </button>
//         </div>
//         {(data.journey?.items || []).map((item, i) => (
//           <div key={i} className="mb-3 rounded-md border border-gray-200 p-3">
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_1fr_1fr]">
//               <ImageUpload imageUrl={item.image}
//                 onImageChange={(url) => { const c = [...data.journey.items]; c[i] = { ...c[i], image: url }; patch('journey', { items: c }); }}
//                 onImageRemove={() => { const c = [...data.journey.items]; c[i] = { ...c[i], image: '' }; patch('journey', { items: c }); }}
//                 label={`Item ${i + 1}`} aspectRatio="1/1" size={100} />
//               <Field label="Year" value={item.year} onChange={(v) => { const c = [...data.journey.items]; c[i] = { ...c[i], year: v }; patch('journey', { items: c }); }} />
//               <Field label="Title" value={item.title} onChange={(v) => { const c = [...data.journey.items]; c[i] = { ...c[i], title: v }; patch('journey', { items: c }); }} />
//             </div>
//             <div className="mt-2">
//               <Field label="Text" rows={2} value={item.text} onChange={(v) => { const c = [...data.journey.items]; c[i] = { ...c[i], text: v }; patch('journey', { items: c }); }} />
//             </div>
//             <div className="mt-2 flex justify-end">
//               <button type="button" onClick={() => patch('journey', { items: data.journey.items.filter((_, idx) => idx !== i) })}
//                 className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-4 w-4" /></button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   const CraftsmanshipPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.craftsmanship?.sectionName} onChange={(v) => patch('craftsmanship', { sectionName: v })} />
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.craftsmanship?.badge} onChange={(v) => patch('craftsmanship', { badge: v })} />
//         <Field label="Title" value={data.craftsmanship?.title} onChange={(v) => patch('craftsmanship', { title: v })} />
//         <Field label="Highlighted Text" value={data.craftsmanship?.highlightedText} onChange={(v) => patch('craftsmanship', { highlightedText: v })} />
//       </div>
//       <Field label="Description" rows={2} value={data.craftsmanship?.description} onChange={(v) => patch('craftsmanship', { description: v })} />
//       <ButtonFields title="Button" button={data.craftsmanship?.button} onChange={(b) => patch('craftsmanship', { button: b })} />

//       <div className="rounded-md border border-gray-300 p-3">
//         <div className="mb-2 flex items-center justify-between">
//           <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Craft Cards</p>
//           <button type="button"
//             onClick={() => patch('craftsmanship', { cards: [...(data.craftsmanship?.cards || []), { title: '', subtitle: '', image: '', displayOrder: (data.craftsmanship?.cards || []).length, isActive: true }] })}
//             className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800">
//             <Plus className="h-3 w-3" /> Add
//           </button>
//         </div>
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           {(data.craftsmanship?.cards || []).map((c, i) => (
//             <div key={i} className="rounded-md border border-gray-200 p-3">
//               <ImageUpload imageUrl={c.image}
//                 onImageChange={(url) => { const cp = [...data.craftsmanship.cards]; cp[i] = { ...cp[i], image: url }; patch('craftsmanship', { cards: cp }); }}
//                 onImageRemove={() => { const cp = [...data.craftsmanship.cards]; cp[i] = { ...cp[i], image: '' }; patch('craftsmanship', { cards: cp }); }}
//                 label={`Card ${i + 1}`} aspectRatio="1/1" size={120} />
//               <div className="mt-2 space-y-2">
//                 <Field label="Title" value={c.title} onChange={(v) => { const cp = [...data.craftsmanship.cards]; cp[i] = { ...cp[i], title: v }; patch('craftsmanship', { cards: cp }); }} />
//                 <Field label="Subtitle" value={c.subtitle} onChange={(v) => { const cp = [...data.craftsmanship.cards]; cp[i] = { ...cp[i], subtitle: v }; patch('craftsmanship', { cards: cp }); }} />
//               </div>
//               <div className="mt-2 flex justify-end">
//                 <button type="button" onClick={() => patch('craftsmanship', { cards: data.craftsmanship.cards.filter((_, idx) => idx !== i) })}
//                   className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-4 w-4" /></button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const ArtisanPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.artisan?.sectionName} onChange={(v) => patch('artisan', { sectionName: v })} />
//       <ImageUpload imageUrl={data.artisan?.image}
//         onImageChange={(url) => patch('artisan', { image: url })}
//         onImageRemove={() => patch('artisan', { image: '' })}
//         label="Artisan Image (single)" aspectRatio="4/3" size={240} />
//       <Field label="Image Alt" value={data.artisan?.imageAlt} onChange={(v) => patch('artisan', { imageAlt: v })} />
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.artisan?.badge} onChange={(v) => patch('artisan', { badge: v })} />
//         <Field label="Title" value={data.artisan?.title} onChange={(v) => patch('artisan', { title: v })} />
//         <Field label="Highlighted Text" value={data.artisan?.highlightedText} onChange={(v) => patch('artisan', { highlightedText: v })} />
//       </div>
//       <Field label="Description" rows={2} value={data.artisan?.description} onChange={(v) => patch('artisan', { description: v })} />
//       <Field label="Quote" rows={3} value={data.artisan?.quote} onChange={(v) => patch('artisan', { quote: v })} />
//       <Field label="Quote Author" value={data.artisan?.quoteAuthor} onChange={(v) => patch('artisan', { quoteAuthor: v })} />
//       <ButtonFields title="Button" button={data.artisan?.button} onChange={(b) => patch('artisan', { button: b })} />
//     </div>
//   );

//   const GalleryPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.gallery?.sectionName} onChange={(v) => patch('gallery', { sectionName: v })} />
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <Field label="Badge" value={data.gallery?.badge} onChange={(v) => patch('gallery', { badge: v })} />
//         <Field label="Title" value={data.gallery?.title} onChange={(v) => patch('gallery', { title: v })} />
//       </div>
//       <Field label="Description" rows={2} value={data.gallery?.description} onChange={(v) => patch('gallery', { description: v })} />
//       <ImageArrayEditor title="Gallery Images (unlimited)" images={data.gallery?.images || []}
//         onChange={(imgs) => patch('gallery', { images: imgs })} aspectRatio="1/1" />
//     </div>
//   );

//   const CTAPanel = (
//     <div className="space-y-4">
//       <Field label="Section Name" value={data.cta?.sectionName} onChange={(v) => patch('cta', { sectionName: v })} />
//       <ImageUpload imageUrl={data.cta?.backgroundImage}
//         onImageChange={(url) => patch('cta', { backgroundImage: url })}
//         onImageRemove={() => patch('cta', { backgroundImage: '' })}
//         label="Background Image (single)" aspectRatio="16/9" size={260} />
//       <Field label="Title" value={data.cta?.title} onChange={(v) => patch('cta', { title: v })} />
//       <Field label="Description" rows={3} value={data.cta?.description} onChange={(v) => patch('cta', { description: v })} />
//       <ButtonFields title="Primary Button" button={data.cta?.primaryButton} onChange={(b) => patch('cta', { primaryButton: b })} />
//     </div>
//   );

//   const PANELS = {
//     hero: HeroPanel,
//     brandStory: BrandStoryPanel,
//     journey: JourneyPanel,
//     craftsmanship: CraftsmanshipPanel,
//     artisan: ArtisanPanel,
//     gallery: GalleryPanel,
//     cta: CTAPanel,
//   };

//   return (
//     <ProtectedRoute pageKey="about_management">
//       <div className="min-h-screen bg-white text-black">
//         {/* Header */}
//         <div className="sticky top-0 z-10 border-b border-gray-200 bg-white">
//           <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
//             <div>
//               <h1 className="text-lg font-bold sm:text-2xl">About Page Management</h1>
//               <p className="mt-0.5 text-xs text-gray-600 sm:text-sm">
//                 Nishita's Collection — everything is editable
//               </p>
//             </div>
//             <div className="flex items-center gap-2">
//               <button onClick={handleReset}
//                 className="flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-xs text-black hover:bg-gray-100 sm:text-sm">
//                 <RotateCcw className="h-4 w-4" /> Reset
//               </button>
//               <Link href="/about" target="_blank"
//                 className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-black hover:bg-gray-100 sm:text-sm">
//                 Preview
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Body */}
//         <div className="p-4 sm:p-6">
//           <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
//             {/* Tabs */}
//             <div className="flex flex-wrap gap-2 rounded-md border border-gray-200 bg-white p-3">
//               {SECTIONS.map((s) => (
//                 <button key={s.id} type="button" onClick={() => setActiveTab(s.id)}
//                   className={`rounded-md px-3 py-2 text-sm font-medium transition ${
//                     activeTab === s.id ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
//                   }`}>
//                   {s.label}
//                 </button>
//               ))}
//             </div>

//             {/* Panel */}
//             <div className="rounded-md border border-gray-200 bg-white p-4 sm:p-6">
//               {PANELS[activeTab]}
//             </div>

//             {/* Save */}
//             <div className="flex justify-end border-t border-gray-200 pt-4">
//               <button type="submit" disabled={saving}
//                 className="flex items-center gap-2 rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50">
//                 {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
//                 {saving ? 'Saving…' : 'Save About Page'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </ProtectedRoute>
//   );
// }

'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Save, RotateCcw, Loader2, Plus, Trash2, Upload, X, ArrowUp, ArrowDown,
} from 'lucide-react';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { toast } from 'sonner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const SECTIONS = [
  { id: 'hero',           label: 'Hero' },
  { id: 'ourStory',       label: 'Our Story' },
  { id: 'missionVision',  label: 'Mission & Vision' },
  { id: 'whyParents',     label: 'Why Parents Love Us' },
  { id: 'toyUniverse',    label: 'Toy Universe' },
  { id: 'ourPromise',     label: 'Our Promise' },
  { id: 'community',      label: 'Happy Community' },
  { id: 'finalCta',       label: 'Final CTA' },
];

// ============================================================
// IMAGE UPLOAD
// ============================================================

// ============================================================
// IMAGE UPLOAD — preserves PNG/WebP transparency
// ============================================================

// Format-aware compression: keeps PNG/WebP alpha channel intact
const compressImageSmart = async (file) => {
  const isPng  = file.type === 'image/png';
  const isWebp = file.type === 'image/webp';

  // Small transparent files: skip compression entirely
  // (canvas re-encoding can destroy alpha on some browsers)
  const isTransparentCandidate = isPng || isWebp;
  if (isTransparentCandidate && file.size < 500 * 1024) {
    return file;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new window.Image();
      img.src = event.target.result;

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext('2d');

        // Preserve alpha channel for transparent formats
        if (isTransparentCandidate) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Pick output format based on source
        let outputType = 'image/jpeg';
        let extension  = '.jpg';
        if (isPng)  { outputType = 'image/png';  extension = '.png';  }
        if (isWebp) { outputType = 'image/webp'; extension = '.webp'; }

        // Quality only matters for lossy formats
        let quality;
        if (outputType === 'image/png') {
          quality = undefined; // PNG is lossless — quality is ignored
        } else if (file.size > 5 * 1024 * 1024) quality = 0.25;
        else if (file.size > 2 * 1024 * 1024) quality = 0.3;
        else if (file.size > 1 * 1024 * 1024) quality = 0.35;
        else if (file.size > 500 * 1024) quality = 0.45;
        else quality = 0.55;

        canvas.toBlob(
          (blob) => {
            const compressedFile = new File(
              [blob],
              file.name.replace(/\.[^/.]+$/, extension),
              { type: outputType, lastModified: Date.now() }
            );
            resolve(compressedFile);
          },
          outputType,
          quality
        );
      };
      img.onerror = () => reject(new Error('Failed to load image'));
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
  });
};

// Upload to Cloudinary + force transparency preservation for PNG/WebP
const uploadToCloudinary = async (file) => {
  const compressedFile = await compressImageSmart(file);

  const formData = new FormData();
  formData.append('file', compressedFile);
  formData.append(
    'upload_preset',
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget'
  );

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  const data = await response.json();
  if (!data.secure_url) {
    throw new Error(data.error?.message || 'Upload failed');
  }

  // Force Cloudinary to keep transparency for PNG/WebP
  const isTransparent =
    compressedFile.type === 'image/png' ||
    compressedFile.type === 'image/webp';

  let finalUrl = data.secure_url;
  if (isTransparent) {
    finalUrl = finalUrl.replace(
      '/upload/',
      '/upload/f_png,fl_preserve_transparency/'
    );
  }

  return { url: finalUrl, publicId: data.public_id };
};

function ImageUpload({
  imageUrl,
  onImageChange,
  onImageRemove,
  label = 'Image',
  aspectRatio = '1/1',
  size = 180,
}) {
  const ref = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(imageUrl || '');
  const [error, setError] = useState('');
  const [isTransparent, setIsTransparent] = useState(false);

  useEffect(() => {
    setPreview(imageUrl || '');
    const url = (imageUrl || '').toLowerCase();
    setIsTransparent(
      url.includes('.png') ||
      url.includes('.webp') ||
      url.includes('fl_preserve_transparency')
    );
  }, [imageUrl]);

  const validate = (f) => {
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(f.type)) {
      return 'Only JPG/PNG/WebP.';
    }
    if (f.size > 5 * 1024 * 1024) return 'Max 5MB.';
    return '';
  };

  const handle = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const err = validate(file);
    if (err) { setError(err); toast.error(err); return; }

    setError('');
    setUploading(true);

    try {
      // Local preview from raw file (keeps alpha for PNG/WebP)
      const r = new FileReader();
      r.onload = (ev) => {
        setPreview(ev.target.result);
        setIsTransparent(file.type === 'image/png' || file.type === 'image/webp');
      };
      r.readAsDataURL(file);

      const { url } = await uploadToCloudinary(file);
      onImageChange(url);
      toast.success('Uploaded');
    } catch (e) {
      console.error(e);
      setError('Upload failed');
      toast.error('Upload failed');
      setPreview('');
    } finally {
      setUploading(false);
    }
  };

  const remove = () => {
    setPreview('');
    onImageRemove();
    if (ref.current) ref.current.value = '';
  };

  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-medium text-gray-700">{label}</label>}

      {preview ? (
        <div className="relative inline-block">
          <div
            className={`overflow-hidden rounded-md border border-black ${
              isTransparent
                ? // Checkerboard background so users can SEE transparency
                  'bg-[length:16px_16px] bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%,transparent_75%,#e5e7eb_75%,#e5e7eb),linear-gradient(45deg,#e5e7eb_25%,transparent_25%,transparent_75%,#e5e7eb_75%,#e5e7eb)] bg-[position:0_0,8px_8px] bg-white'
                : 'bg-gray-100'
            }`}
            style={{ width: size, aspectRatio }}
          >
            <img
              src={preview}
              alt={label}
              className="h-full w-full object-contain"
            />
          </div>

          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/60">
              <Loader2 className="h-5 w-5 animate-spin text-white" />
            </div>
          )}

          <button
            type="button"
            onClick={remove}
            className="absolute -right-2 -top-2 rounded-full bg-black p-1 text-white hover:bg-gray-800"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 rounded-md bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
          {uploading ? 'Uploading…' : 'Upload'}
        </button>
      )}

      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={handle}
        disabled={uploading}
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

// ============================================================
// REUSABLE INPUTS
// ============================================================

const Field = ({ label, value, onChange, placeholder, rows, type = 'text' }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-800">{label}</label>
    {rows ? (
      <textarea value={value || ''} onChange={(e) => onChange(e.target.value)} rows={rows} placeholder={placeholder}
        className="w-full resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black focus:ring-1 focus:ring-black" />
    ) : (
      <input type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black focus:ring-1 focus:ring-black" />
    )}
  </div>
);

const ButtonFields = ({ title, button, onChange }) => (
  <div className="rounded-md border border-gray-300 p-3">
    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">{title}</p>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Field label="Text" value={button?.text} onChange={(v) => onChange({ ...button, text: v })} />
      <Field label="Link" value={button?.link} onChange={(v) => onChange({ ...button, link: v })} />
      <div className="flex items-end">
        <label className="flex items-center gap-2 text-xs text-gray-800">
          <input type="checkbox" checked={button?.isActive !== false} onChange={(e) => onChange({ ...button, isActive: e.target.checked })} />
          Active
        </label>
      </div>
    </div>
  </div>
);

// ============================================================
// MAIN ADMIN PAGE
// ============================================================

export default function AboutManagement() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) { toast.error('Please login first'); return; }
        const res = await fetch(`${API_URL}/api/admin/about`, { headers: { Authorization: `Bearer ${token}` } });
        const json = await res.json();
        if (res.ok && json.success) setData(json.data);
        else toast.error(json.error || 'Failed to load');
      } catch (e) { console.error(e); toast.error('Network error'); }
      finally { setLoading(false); }
    })();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      const token = localStorage.getItem('token');
      if (!token) { toast.error('Please login first'); return; }
      const res = await fetch(`${API_URL}/api/admin/about`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) { toast.success('About page updated'); setData(json.data); }
      else toast.error(json.error || 'Failed to save');
    } catch (e) { console.error(e); toast.error('Network error'); }
    finally { setSaving(false); }
  };

  const handleReset = async () => {
    if (!confirm('Reset to defaults?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/admin/about/reset`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
      const json = await res.json();
      if (res.ok && json.success) { toast.success('Reset done'); setData(json.data); }
      else toast.error(json.error || 'Reset failed');
    } catch { toast.error('Network error'); }
  };

  const patch = (section, partial) =>
    setData((prev) => ({ ...prev, [section]: { ...prev[section], ...partial } }));

  const patchArrayItem = (section, arrayKey, index, partial) => {
    setData((prev) => {
      const arr = [...(prev[section]?.[arrayKey] || [])];
      arr[index] = { ...arr[index], ...partial };
      return { ...prev, [section]: { ...prev[section], [arrayKey]: arr } };
    });
  };

  const addArrayItem = (section, arrayKey, newItem) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [arrayKey]: [...(prev[section]?.[arrayKey] || []), newItem] },
    }));
  };

  const removeArrayItem = (section, arrayKey, index) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [arrayKey]: (prev[section]?.[arrayKey] || []).filter((_, i) => i !== index) },
    }));
  };

  const moveArrayItem = (section, arrayKey, index, dir) => {
    setData((prev) => {
      const arr = [...(prev[section]?.[arrayKey] || [])];
      const j = index + dir;
      if (j < 0 || j >= arr.length) return prev;
      [arr[index], arr[j]] = [arr[j], arr[index]];
      return { ...prev, [section]: { ...prev[section], [arrayKey]: arr } };
    });
  };

  if (loading) {
    return (
      <ProtectedRoute pageKey="about_management">
        <div className="flex min-h-screen items-center justify-center bg-white">
          <Loader2 className="h-8 w-8 animate-spin text-black" />
        </div>
      </ProtectedRoute>
    );
  }
  if (!data) return null;

  // ----------------------------------------------------------
  // PANELS
  // ----------------------------------------------------------

  const HeroPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.hero?.sectionName} onChange={(v) => patch('hero', { sectionName: v })} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ImageUpload
          imageUrl={data.hero?.leftImage}
          onImageChange={(url) => patch('hero', { leftImage: url })}
          onImageRemove={() => patch('hero', { leftImage: '' })}
          label="Left Image (Teddy)"
          aspectRatio="1/1"
          size={200}
        />
        <ImageUpload
          imageUrl={data.hero?.rightImage}
          onImageChange={(url) => patch('hero', { rightImage: url })}
          onImageRemove={() => patch('hero', { rightImage: '' })}
          label="Right Image (Robot)"
          aspectRatio="1/1"
          size={200}
        />
      </div>
      <Field label="Left Image Alt" value={data.hero?.leftImageAlt} onChange={(v) => patch('hero', { leftImageAlt: v })} />
      <Field label="Right Image Alt" value={data.hero?.rightImageAlt} onChange={(v) => patch('hero', { rightImageAlt: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Badge" value={data.hero?.badge} onChange={(v) => patch('hero', { badge: v })} />
        <Field label="Title" value={data.hero?.title} onChange={(v) => patch('hero', { title: v })} />
        <Field label="Highlighted Text" value={data.hero?.highlightedText} onChange={(v) => patch('hero', { highlightedText: v })} />
      </div>
      <Field label="Description" rows={3} value={data.hero?.description} onChange={(v) => patch('hero', { description: v })} />
      <ButtonFields title="Primary Button" button={data.hero?.primaryButton} onChange={(b) => patch('hero', { primaryButton: b })} />
    </div>
  );

  const OurStoryPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.ourStory?.sectionName} onChange={(v) => patch('ourStory', { sectionName: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.ourStory?.title} onChange={(v) => patch('ourStory', { title: v })} />
        <Field label="Highlighted Text" value={data.ourStory?.highlightedText} onChange={(v) => patch('ourStory', { highlightedText: v })} />
      </div>
      <Field label="Description" rows={2} value={data.ourStory?.description} onChange={(v) => patch('ourStory', { description: v })} />

      <ImageUpload
        imageUrl={data.ourStory?.leftImage}
        onImageChange={(url) => patch('ourStory', { leftImage: url })}
        onImageRemove={() => patch('ourStory', { leftImage: '' })}
        label="Left Image (Story)"
        aspectRatio="4/5"
        size={240}
      />
      <Field label="Left Image Alt" value={data.ourStory?.leftImageAlt} onChange={(v) => patch('ourStory', { leftImageAlt: v })} />
      <Field label="Image Caption" value={data.ourStory?.imageCaption} onChange={(v) => patch('ourStory', { imageCaption: v })} />

      <div className="rounded-md border border-gray-300 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            Story Cards (max 4) ({data.ourStory?.cards?.length || 0}/4)
          </p>
          <button type="button"
            onClick={() => addArrayItem('ourStory', 'cards', { title: '', description: '', isActive: true })}
            disabled={(data.ourStory?.cards?.length || 0) >= 4}
            className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800 disabled:opacity-40">
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
        {(data.ourStory?.cards || []).map((card, i) => (
          <div key={i} className="mb-3 rounded-md border border-gray-200 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600">Card {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => moveArrayItem('ourStory', 'cards', i, -1)} className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowUp className="h-3 w-3" /></button>
                <button type="button" onClick={() => moveArrayItem('ourStory', 'cards', i, 1)} className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowDown className="h-3 w-3" /></button>
                <button type="button" onClick={() => removeArrayItem('ourStory', 'cards', i)} className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
            <div className="space-y-2">
              <Field label="Title" value={card.title} onChange={(v) => patchArrayItem('ourStory', 'cards', i, { title: v })} />
              <Field label="Description" rows={2} value={card.description} onChange={(v) => patchArrayItem('ourStory', 'cards', i, { description: v })} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const MissionVisionPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.missionVision?.sectionName} onChange={(v) => patch('missionVision', { sectionName: v })} />
      <Field label="Badge" value={data.missionVision?.badge} onChange={(v) => patch('missionVision', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.missionVision?.title} onChange={(v) => patch('missionVision', { title: v })} />
        <Field label="Highlighted Text" value={data.missionVision?.highlightedText} onChange={(v) => patch('missionVision', { highlightedText: v })} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Mission Card */}
        <div className="rounded-md border border-gray-300 p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Mission Card</p>
          <div className="space-y-3">
            <Field label="Badge" value={data.missionVision?.mission?.badge} onChange={(v) => patch('missionVision', { mission: { ...data.missionVision?.mission, badge: v } })} />
            <Field label="Title" value={data.missionVision?.mission?.title} onChange={(v) => patch('missionVision', { mission: { ...data.missionVision?.mission, title: v } })} />
            <Field label="Description" rows={2} value={data.missionVision?.mission?.description} onChange={(v) => patch('missionVision', { mission: { ...data.missionVision?.mission, description: v } })} />
            <ImageUpload
              imageUrl={data.missionVision?.mission?.image}
              onImageChange={(url) => patch('missionVision', { mission: { ...data.missionVision?.mission, image: url } })}
              onImageRemove={() => patch('missionVision', { mission: { ...data.missionVision?.mission, image: '' } })}
              label="Mission Image"
              aspectRatio="16/9"
              size={180}
            />
            <Field label="Image Alt" value={data.missionVision?.mission?.imageAlt} onChange={(v) => patch('missionVision', { mission: { ...data.missionVision?.mission, imageAlt: v } })} />
          </div>
        </div>

        {/* Vision Card */}
        <div className="rounded-md border border-gray-300 p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Vision Card</p>
          <div className="space-y-3">
            <Field label="Badge" value={data.missionVision?.vision?.badge} onChange={(v) => patch('missionVision', { vision: { ...data.missionVision?.vision, badge: v } })} />
            <Field label="Title" value={data.missionVision?.vision?.title} onChange={(v) => patch('missionVision', { vision: { ...data.missionVision?.vision, title: v } })} />
            <Field label="Description" rows={2} value={data.missionVision?.vision?.description} onChange={(v) => patch('missionVision', { vision: { ...data.missionVision?.vision, description: v } })} />
            <ImageUpload
              imageUrl={data.missionVision?.vision?.image}
              onImageChange={(url) => patch('missionVision', { vision: { ...data.missionVision?.vision, image: url } })}
              onImageRemove={() => patch('missionVision', { vision: { ...data.missionVision?.vision, image: '' } })}
              label="Vision Image"
              aspectRatio="16/9"
              size={180}
            />
            <Field label="Image Alt" value={data.missionVision?.vision?.imageAlt} onChange={(v) => patch('missionVision', { vision: { ...data.missionVision?.vision, imageAlt: v } })} />
          </div>
        </div>
      </div>
    </div>
  );

  const WhyParentsPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.whyParents?.sectionName} onChange={(v) => patch('whyParents', { sectionName: v })} />
      <Field label="Badge" value={data.whyParents?.badge} onChange={(v) => patch('whyParents', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.whyParents?.title} onChange={(v) => patch('whyParents', { title: v })} />
        <Field label="Highlighted Text" value={data.whyParents?.highlightedText} onChange={(v) => patch('whyParents', { highlightedText: v })} />
      </div>

      <div className="rounded-md border border-gray-300 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            Cards (max 6) ({data.whyParents?.cards?.length || 0}/6)
          </p>
          <button type="button"
            onClick={() => addArrayItem('whyParents', 'cards', { emoji: '', title: '', description: '', isActive: true })}
            disabled={(data.whyParents?.cards?.length || 0) >= 6}
            className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800 disabled:opacity-40">
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
        {(data.whyParents?.cards || []).map((card, i) => (
          <div key={i} className="mb-3 rounded-md border border-gray-200 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600">Card {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => moveArrayItem('whyParents', 'cards', i, -1)} className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowUp className="h-3 w-3" /></button>
                <button type="button" onClick={() => moveArrayItem('whyParents', 'cards', i, 1)} className="rounded bg-gray-100 p-1 text-gray-700 hover:bg-gray-200"><ArrowDown className="h-3 w-3" /></button>
                <button type="button" onClick={() => removeArrayItem('whyParents', 'cards', i)} className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[80px_1fr_2fr]">
              <Field label="Emoji" value={card.emoji} onChange={(v) => patchArrayItem('whyParents', 'cards', i, { emoji: v })} placeholder="🧸" />
              <Field label="Title" value={card.title} onChange={(v) => patchArrayItem('whyParents', 'cards', i, { title: v })} />
              <Field label="Description" value={card.description} onChange={(v) => patchArrayItem('whyParents', 'cards', i, { description: v })} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ToyUniversePanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.toyUniverse?.sectionName} onChange={(v) => patch('toyUniverse', { sectionName: v })} />
      <Field label="Badge" value={data.toyUniverse?.badge} onChange={(v) => patch('toyUniverse', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.toyUniverse?.title} onChange={(v) => patch('toyUniverse', { title: v })} />
        <Field label="Highlighted Text" value={data.toyUniverse?.highlightedText} onChange={(v) => patch('toyUniverse', { highlightedText: v })} />
      </div>
      <Field label="Row Header" value={data.toyUniverse?.rowHeader} onChange={(v) => patch('toyUniverse', { rowHeader: v })} />
      <p className="text-xs text-gray-500">
        Categories are automatically fetched from your products database. No manual configuration needed here.
      </p>
    </div>
  );

  const OurPromisePanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.ourPromise?.sectionName} onChange={(v) => patch('ourPromise', { sectionName: v })} />
      <Field label="Badge" value={data.ourPromise?.badge} onChange={(v) => patch('ourPromise', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.ourPromise?.title} onChange={(v) => patch('ourPromise', { title: v })} />
        <Field label="Highlighted Text" value={data.ourPromise?.highlightedText} onChange={(v) => patch('ourPromise', { highlightedText: v })} />
      </div>
      <Field label="Description" rows={2} value={data.ourPromise?.description} onChange={(v) => patch('ourPromise', { description: v })} />

      <ImageUpload
        imageUrl={data.ourPromise?.rightImage}
        onImageChange={(url) => patch('ourPromise', { rightImage: url })}
        onImageRemove={() => patch('ourPromise', { rightImage: '' })}
        label="Right Image (Gift Box)"
        aspectRatio="4/3"
        size={240}
      />
      <Field label="Right Image Alt" value={data.ourPromise?.rightImageAlt} onChange={(v) => patch('ourPromise', { rightImageAlt: v })} />

      <div className="rounded-md border border-gray-300 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Promise List Items</p>
          <button type="button"
            onClick={() => addArrayItem('ourPromise', 'items', { emoji: '', text: '', isActive: true })}
            className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800">
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
        {(data.ourPromise?.items || []).map((item, i) => (
          <div key={i} className="mb-2 grid grid-cols-1 items-end gap-2 rounded border border-gray-200 p-2 sm:grid-cols-[80px_1fr_auto]">
            <Field label="Emoji" value={item.emoji} onChange={(v) => patchArrayItem('ourPromise', 'items', i, { emoji: v })} placeholder="✅" />
            <Field label="Text" value={item.text} onChange={(v) => patchArrayItem('ourPromise', 'items', i, { text: v })} />
            <button type="button" onClick={() => removeArrayItem('ourPromise', 'items', i)}
              className="mb-1 rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );

  const CommunityPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.community?.sectionName} onChange={(v) => patch('community', { sectionName: v })} />
      <Field label="Badge" value={data.community?.badge} onChange={(v) => patch('community', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.community?.title} onChange={(v) => patch('community', { title: v })} />
        <Field label="Highlighted Text" value={data.community?.highlightedText} onChange={(v) => patch('community', { highlightedText: v })} />
      </div>

      <div className="rounded-md border border-gray-300 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Stat Cards</p>
          <button type="button"
            onClick={() => addArrayItem('community', 'cards', { emoji: '', count: '', suffix: '+', label: '', isActive: true })}
            className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-xs text-white hover:bg-gray-800">
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
        {(data.community?.cards || []).map((card, i) => (
          <div key={i} className="mb-2 rounded border border-gray-200 p-2">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600">Card {i + 1}</span>
              <button type="button" onClick={() => removeArrayItem('community', 'cards', i)}
                className="rounded p-1 text-black hover:bg-gray-200"><Trash2 className="h-3 w-3" /></button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[80px_1fr_80px_1fr]">
              <Field label="Emoji" value={card.emoji} onChange={(v) => patchArrayItem('community', 'cards', i, { emoji: v })} placeholder="👨‍👩‍👧" />
              <Field label="Count" value={card.count} onChange={(v) => patchArrayItem('community', 'cards', i, { count: v })} placeholder="15000" />
              <Field label="Suffix" value={card.suffix} onChange={(v) => patchArrayItem('community', 'cards', i, { suffix: v })} placeholder="+" />
              <Field label="Label" value={card.label} onChange={(v) => patchArrayItem('community', 'cards', i, { label: v })} placeholder="Happy Families" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const FinalCtaPanel = (
    <div className="space-y-4">
      <Field label="Section Name" value={data.finalCta?.sectionName} onChange={(v) => patch('finalCta', { sectionName: v })} />
      <Field label="Badge" value={data.finalCta?.badge} onChange={(v) => patch('finalCta', { badge: v })} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Title" value={data.finalCta?.title} onChange={(v) => patch('finalCta', { title: v })} />
        <Field label="Highlighted Text" value={data.finalCta?.highlightedText} onChange={(v) => patch('finalCta', { highlightedText: v })} />
      </div>
      <Field label="Description" rows={3} value={data.finalCta?.description} onChange={(v) => patch('finalCta', { description: v })} />
      <ButtonFields title="Primary Button" button={data.finalCta?.primaryButton} onChange={(b) => patch('finalCta', { primaryButton: b })} />

      <ImageUpload
        imageUrl={data.finalCta?.rightImage}
        onImageChange={(url) => patch('finalCta', { rightImage: url })}
        onImageRemove={() => patch('finalCta', { rightImage: '' })}
        label="Right Image (Mascot)"
        aspectRatio="1/1"
        size={240}
      />
      <Field label="Right Image Alt" value={data.finalCta?.rightImageAlt} onChange={(v) => patch('finalCta', { rightImageAlt: v })} />
    </div>
  );

  const PANELS = {
    hero: HeroPanel,
    ourStory: OurStoryPanel,
    missionVision: MissionVisionPanel,
    whyParents: WhyParentsPanel,
    toyUniverse: ToyUniversePanel,
    ourPromise: OurPromisePanel,
    community: CommunityPanel,
    finalCta: FinalCtaPanel,
  };

  return (
    <ProtectedRoute pageKey="about_management">
      <div className="min-h-screen bg-white text-black">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-gray-200 bg-white">
          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
            <div>
              <h1 className="text-lg font-bold sm:text-2xl">About Page Management</h1>
              <p className="mt-0.5 text-xs text-gray-600 sm:text-sm">
                Toy Mart — everything is editable
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handleReset}
                className="flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-xs text-black hover:bg-gray-100 sm:text-sm">
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
              <Link href="/about" target="_blank"
                className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-black hover:bg-gray-100 sm:text-sm">
                Preview
              </Link>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 rounded-md border border-gray-200 bg-white p-3">
              {SECTIONS.map((s) => (
                <button key={s.id} type="button" onClick={() => setActiveTab(s.id)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                    activeTab === s.id ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                  }`}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* Panel */}
            <div className="rounded-md border border-gray-200 bg-white p-4 sm:p-6">
              {PANELS[activeTab]}
            </div>

            {/* Save */}
            <div className="flex justify-end border-t border-gray-200 pt-4">
              <button type="submit" disabled={saving}
                className="flex items-center gap-2 rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {saving ? 'Saving…' : 'Save About Page'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}