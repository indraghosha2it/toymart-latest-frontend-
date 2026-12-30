'use client';

import { useState } from 'react';
import { Image as ImageIcon, Loader2, Star, Trash2, Upload, Video, X } from 'lucide-react';
import { toast } from 'sonner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const reviewToForm = (review) => review ? ({
  userName: review.userName || review.guestName || '',
  email: review.email || review.guestEmail || '',
  relationship: review.relationship || '',
  profilePhoto: review.profilePhoto || '',
  isVerifiedPurchase: !!review.isVerifiedPurchase,
  rating: review.rating || 5,
  title: review.title || '',
  comment: review.comment || '',
  status: review.status || 'pending',
  isAnonymous: !!review.isAnonymous,
  isFeatured: !!review.isFeatured,
  newImages: [],
  newVideo: null,
  imagesToDelete: [],
  videoToDelete: null,
}) : null;

export default function ProductReviewEditModal({ review, onClose, onSaved }) {
  const [form, setForm] = useState(() => reviewToForm(review));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (!review || !form) return null;

  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const visibleExistingImages = (review.images || []).filter(image => !form.imagesToDelete.includes(image.publicId || image.url));
  const imageSlots = Math.max(0, 4 - visibleExistingImages.length - form.newImages.length);
  const visibleExistingVideo = review.video?.url && !form.videoToDelete;
  const uploadMedia = async (file, type) => {
    const isImage = type === 'image';
    if (isImage && (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) throw new Error('Choose an image up to 5MB');
    if (!isImage && (!file.type.startsWith('video/') || file.size > 50 * 1024 * 1024)) throw new Error('Choose a video up to 50MB');
    const body = new FormData();
    body.append('file', file);
    body.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget');
    body.append('folder', isImage ? 'reviews/images' : 'reviews/videos');
    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/${isImage ? 'image' : 'video'}/upload`, { method: 'POST', body });
    const result = await response.json();
    if (!result.secure_url) throw new Error(result.error?.message || 'Upload failed');
    return { url: result.secure_url, publicId: result.public_id };
  };
  const handleUpload = async (event, type) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;
    if (type === 'image' && form.newImages.length + files.length > imageSlots) return toast.error(`You can add up to ${imageSlots} more image${imageSlots === 1 ? '' : 's'}`);
    if (type === 'video' && form.newVideo) return toast.error('Remove the uploaded video before adding another');
    setUploading(true);
    try {
      if (type === 'image') {
        const uploaded = [];
        for (const file of files) uploaded.push(await uploadMedia(file, type));
        update('newImages', [...form.newImages, ...uploaded]);
      } else {
        update('newVideo', await uploadMedia(files[0], type));
      }
      toast.success('Uploaded');
    } catch (error) {
      toast.error(error.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };
  const save = async (event) => {
    event.preventDefault();
    if (!form.userName.trim()) return toast.error('Reviewer name is required');
    if (form.comment.trim().length < 10) return toast.error('Review must be at least 10 characters');
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/reviews/${review._id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, userName: form.userName.trim(), email: form.email.trim(), relationship: form.relationship.trim(), title: form.title.trim() }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) return toast.error(data.error || 'Failed to update review');
      toast.success('Review updated successfully');
      onSaved?.();
      onClose();
    } catch (error) {
      console.error('Review update failed:', error);
      toast.error('Network error while updating review');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4" onMouseDown={onClose}>
      <form onSubmit={save} onMouseDown={event => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b pb-3">
          <div><h2 className="text-lg font-semibold text-gray-900">Edit Review</h2><p className="text-xs text-gray-500">For {review.productName || 'this product'}</p></div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-gray-100" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-700">Reviewer Name *<input value={form.userName} onChange={event => update('userName', event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
          <label className="text-sm font-medium text-gray-700">Email<input type="email" value={form.email} onChange={event => update('email', event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
          <label className="text-sm font-medium text-gray-700">Relationship<input value={form.relationship} onChange={event => update('relationship', event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
          <div className="text-sm font-medium text-gray-700">
            <span>Profile Photo</span>
            <div className="mt-1 flex items-center gap-3">
              {form.profilePhoto && <img src={form.profilePhoto} alt="Reviewer profile" className="h-12 w-12 rounded-full border border-gray-200 object-cover" />}
              <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${uploading ? 'cursor-not-allowed opacity-50' : ''}`}><Upload className="h-3.5 w-3.5" />{uploading ? 'Uploading...' : form.profilePhoto ? 'Change Photo' : 'Upload Photo'}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={async event => { const file = event.target.files?.[0]; event.target.value = ''; if (!file) return; setUploading(true); try { const media = await uploadMedia(file, 'image'); update('profilePhoto', media.url); toast.success('Profile photo uploaded'); } catch (error) { toast.error(error.message || 'Upload failed'); } finally { setUploading(false); } }} className="hidden" /></label>
              {form.profilePhoto && <button type="button" onClick={() => update('profilePhoto', '')} className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" />Remove</button>}
            </div>
          </div>
        </div>
        <div><p className="mb-1 text-sm font-medium text-gray-700">Rating</p><div className="flex gap-1">{[1, 2, 3, 4, 5].map(rating => <button key={rating} type="button" onClick={() => update('rating', rating)} aria-label={`${rating} stars`}><Star className={`h-7 w-7 ${rating <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} /></button>)}</div></div>
        <label className="block text-sm font-medium text-gray-700">Review Title<input maxLength={100} value={form.title} onChange={event => update('title', event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        <label className="block text-sm font-medium text-gray-700">Review Comment *<textarea minLength={10} maxLength={500} rows={5} value={form.comment} onChange={event => update('comment', event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 px-3 py-2" /></label>
        <div className="space-y-3 rounded-lg border border-gray-200 p-3">
          <p className="text-sm font-medium text-gray-700">Review Media</p>
          <div className="flex flex-wrap gap-3">
            {visibleExistingImages.map((image, index) => <div key={image.publicId || image.url || index} className="relative"><img src={image.url} alt={`Review image ${index + 1}`} className="h-20 w-20 rounded-lg border border-gray-200 object-cover" /><button type="button" aria-label={`Remove image ${index + 1}`} onClick={() => update('imagesToDelete', [...form.imagesToDelete, image.publicId || image.url])} className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1.5 text-white"><Trash2 className="h-3.5 w-3.5" /></button></div>)}
            {form.newImages.map((image, index) => <div key={image.publicId || image.url} className="relative"><img src={image.url} alt={`New review image ${index + 1}`} className="h-20 w-20 rounded-lg border border-gray-200 object-cover" /><button type="button" aria-label={`Remove new image ${index + 1}`} onClick={() => update('newImages', form.newImages.filter((_, imageIndex) => imageIndex !== index))} className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1.5 text-white"><Trash2 className="h-3.5 w-3.5" /></button></div>)}
          </div>
          {imageSlots > 0 && <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${uploading ? 'cursor-not-allowed opacity-50' : ''}`}><ImageIcon className="h-3.5 w-3.5" />{uploading ? 'Uploading...' : `Upload Image${imageSlots > 1 ? 's' : ''} (${imageSlots} left)`}<input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={event => handleUpload(event, 'image')} className="hidden" /></label>}
          {visibleExistingVideo && <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-2 text-sm"><Video className="h-5 w-5 text-gray-500" /><a href={review.video.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-blue-600 underline">View current video</a><button type="button" onClick={() => update('videoToDelete', review.video.publicId || review.video.url)} className="inline-flex items-center gap-1 text-xs text-red-600"><Trash2 className="h-3.5 w-3.5" />Remove video</button></div>}
          {form.newVideo && <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-2 text-sm"><Video className="h-5 w-5 text-gray-500" /><a href={form.newVideo.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-blue-600 underline">Uploaded video</a><button type="button" onClick={() => update('newVideo', null)} className="inline-flex items-center gap-1 text-xs text-red-600"><Trash2 className="h-3.5 w-3.5" />Remove</button></div>}
          {!visibleExistingVideo && !form.newVideo && <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${uploading ? 'cursor-not-allowed opacity-50' : ''}`}><Video className="h-3.5 w-3.5" />{uploading ? 'Uploading...' : 'Upload Video'}<input type="file" accept="video/*" disabled={uploading} onChange={event => handleUpload(event, 'video')} className="hidden" /></label>}
        </div>
        <div className="grid gap-3 rounded-lg bg-gray-50 p-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isVerifiedPurchase} onChange={event => update('isVerifiedPurchase', event.target.checked)} />Verified purchase</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isAnonymous} onChange={event => update('isAnonymous', event.target.checked)} />Anonymous</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={event => update('isFeatured', event.target.checked)} />Featured review</label>
          <label className="flex items-center gap-2 text-sm">Status<select value={form.status} onChange={event => update('status', event.target.value)} className="rounded border border-gray-300 px-2 py-1"><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></label>
        </div>
        <div className="flex justify-end gap-3 border-t pt-4"><button type="button" onClick={onClose} className="rounded-lg border border-gray-300 px-4 py-2 text-sm">Cancel</button><button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white disabled:opacity-50">{saving && <Loader2 className="h-4 w-4 animate-spin" />}{saving ? 'Saving...' : 'Save Review'}</button></div>
      </form>
    </div>
  );
}
