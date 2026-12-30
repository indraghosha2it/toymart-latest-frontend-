'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  X, Star, Loader2, Search, Upload, Trash2, Image as ImageIcon, Video,
  Check, Plus, User, Mail, Heart, BadgeCheck,
} from 'lucide-react';
import { toast } from 'sonner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// MINI IMAGE UPLOADER (reuses your Cloudinary preset)
// ============================================================
function MediaUploader({ label, type = 'image', onUpload, uploading, setUploading, multiple = false }) {
  const ref = useRef(null);
  const [error, setError] = useState('');

  const handleFiles = async (files) => {
    const list = Array.from(files || []);
    if (!list.length) return;

    setUploading(true);
    setError('');
    try {
      const results = [];
      for (const file of list) {
        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');

        if (type === 'image' && !isImage) throw new Error('Only image files allowed');
        if (type === 'video' && !isVideo) throw new Error('Only video files allowed');
        if (file.size > (type === 'video' ? 50 : 5) * 1024 * 1024) {
          throw new Error(`Max ${type === 'video' ? '50MB' : '5MB'}`);
        }

        const fd = new FormData();
        fd.append('file', file);
        fd.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget');

        const endpoint = type === 'video'
          ? `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload`
          : `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`;

        const res = await fetch(endpoint, { method: 'POST', body: fd });
        const data = await res.json();
        if (!data.secure_url) throw new Error(data.error?.message || 'Upload failed');

        results.push({ url: data.secure_url, publicId: data.public_id });
      }
      onUpload(multiple ? results : results[0]);
      toast.success('Uploaded');
    } catch (e) {
      console.error(e);
      setError(e.message);
      toast.error(e.message);
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = '';
    }
  };

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        disabled={uploading}
        className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 disabled:opacity-50"
      >
        {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (type === 'video' ? <Video className="h-3.5 w-3.5" /> : <Upload className="h-3.5 w-3.5" />)}
        {uploading ? 'Uploading…' : 'Upload'}
      </button>
      <input
        ref={ref}
        type="file"
        accept={type === 'video' ? 'video/*' : 'image/jpeg,image/jpg,image/png,image/webp'}
        multiple={multiple}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

// ============================================================
// MAIN MODAL
// ============================================================
export default function AdminWriteReviewModal({ isOpen, onClose, onCreated, fixedProduct = null }) {
  const [form, setForm] = useState({
    product: fixedProduct,          // { _id, productName, images }
    reviewerName: '',
    reviewerEmail: '',
    relationship: '',
    profilePhoto: '',
    isVerifiedPurchase: false,
    rating: 5,
    title: '',
    comment: '',
    images: [],
    video: null,
    isActive: true,
    isFeatured: false,
  });

  const [productQuery, setProductQuery] = useState('');
  const [productResults, setProductResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadingProfile, setUploadingProfile] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  // Reset on open
  useEffect(() => {
    if (!isOpen) return;
    setForm({
      product: fixedProduct,
      reviewerName: '',
      reviewerEmail: '',
      relationship: '',
      profilePhoto: '',
      isVerifiedPurchase: false,
      rating: 5,
      title: '',
      comment: '',
      images: [],
      video: null,
      isActive: true,
      isFeatured: false,
    });
    setProductQuery(fixedProduct?.productName || '');
    setProductResults([]);
    setShowResults(false);
  }, [isOpen, fixedProduct]);

  // Debounced product search
  useEffect(() => {
    if (!isOpen || fixedProduct) return;
    if (!productQuery.trim()) {
      setProductResults([]);
      return;
    }

    const t = setTimeout(async () => {
      setSearching(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(
          `${API_URL}/api/reviews/admin/search-products?q=${encodeURIComponent(productQuery.trim())}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        if (data.success) setProductResults(data.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setSearching(false);
      }
    }, 350);

    return () => clearTimeout(t);
  }, [productQuery, isOpen, fixedProduct]);

  const pickProduct = (p) => {
    setForm((f) => ({ ...f, product: p }));
    setProductQuery(p.productName);
    setShowResults(false);
  };

  const clearProduct = () => {
    setForm((f) => ({ ...f, product: null }));
    setProductQuery('');
    setProductResults([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.product?._id) return toast.error('Select a product first');
    if (!form.reviewerName.trim()) return toast.error('Reviewer name is required');
    if (form.rating < 1) return toast.error('Select a rating');
    if (form.comment.trim().length < 10) return toast.error('Review must be at least 10 characters');

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/reviews/admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: form.product._id,
          reviewerName: form.reviewerName.trim(),
          reviewerEmail: form.reviewerEmail.trim(),
          relationship: form.relationship.trim(),
          profilePhoto: form.profilePhoto,
          isVerifiedPurchase: form.isVerifiedPurchase,
          rating: form.rating,
          title: form.title.trim(),
          comment: form.comment.trim(),
          images: form.images,
          video: form.video,
          isActive: form.isActive,
          isFeatured: form.isFeatured,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || 'Review created');
        onCreated?.();
        onClose();
      } else {
        toast.error(data.error || 'Failed to create review');
      }
    } catch (e) {
      console.error(e);
      toast.error('Network error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 rounded-t-2xl flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Write Review (Admin)</h2>
            <p className="text-xs text-gray-500">Review is auto-approved unless you uncheck "Active"</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5 overflow-y-auto">

          {/* Product search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product <span className="text-red-500">*</span>
            </label>

            {form.product ? (
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3">
                {form.product.images?.[0]?.url && (
                  <img
                    src={form.product.images[0].url}
                    alt=""
                    className="h-12 w-12 rounded-lg object-cover border border-gray-200"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {form.product.productName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {form.product.slug || form.product._id}
                  </p>
                </div>
                {!fixedProduct && <button
                  type="button"
                  onClick={clearProduct}
                  className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200"
                >
                  <X className="h-4 w-4" />
                </button>}
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={productQuery}
                  onChange={(e) => { setProductQuery(e.target.value); setShowResults(true); }}
                  onFocus={() => setShowResults(true)}
                  placeholder="Search a product by name or slug…"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
                />
                {searching && (
                  <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 animate-spin" />
                )}

                {showResults && productResults.length > 0 && (
                  <div className="absolute left-0 right-0 z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                    {productResults.map((p) => (
                      <button
                        type="button"
                        key={p._id}
                        onClick={() => pickProduct(p)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        {p.images?.[0]?.url ? (
                          <img src={p.images[0].url} alt="" className="h-10 w-10 rounded-lg object-cover" />
                        ) : (
                          <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                            <ImageIcon className="h-4 w-4 text-gray-400" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">{p.productName}</p>
                          <p className="text-xs text-gray-500 truncate">{p.slug || p._id}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {showResults && productQuery.trim() && !searching && productResults.length === 0 && (
                  <div className="absolute left-0 right-0 z-20 mt-1 rounded-xl border border-gray-200 bg-white p-3 text-center text-xs text-gray-500 shadow-lg">
                    No products found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Reviewer info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reviewer Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={form.reviewerName}
                  onChange={(e) => setForm((f) => ({ ...f, reviewerName: e.target.value }))}
                  placeholder="e.g., Ayesha Rahman"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-xs text-gray-400">(optional)</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  value={form.reviewerEmail}
                  onChange={(e) => setForm((f) => ({ ...f, reviewerEmail: e.target.value }))}
                  placeholder="reviewer@example.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Relationship <span className="text-xs text-gray-400">(optional)</span>
              </label>
              <div className="relative">
                <Heart className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={form.relationship}
                  onChange={(e) => setForm((f) => ({ ...f, relationship: e.target.value }))}
                  placeholder="e.g., Mother of 6-year-old"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Profile Photo <span className="text-xs text-gray-400">(optional)</span>
              </label>
              {form.profilePhoto ? (
                <div className="flex items-center gap-3">
                  <img
                    src={form.profilePhoto}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, profilePhoto: '' }))}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <MediaUploader
                  label=""
                  type="image"
                  uploading={uploadingProfile}
                  setUploading={setUploadingProfile}
                  onUpload={(res) => setForm((f) => ({ ...f, profilePhoto: res.url }))}
                />
              )}
            </div>
          </div>

          {/* Verified purchase */}
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isVerifiedPurchase}
              onChange={(e) => setForm((f) => ({ ...f, isVerifiedPurchase: e.target.checked }))}
              className="h-4 w-4 rounded border-gray-300"
            />
            <BadgeCheck className="h-4 w-4 text-emerald-500" />
            Mark as verified purchase
          </label>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, rating: n }))}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-7 w-7 ${
                      n <= form.rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-100 text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-500">{form.rating}.0</span>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Review Title <span className="text-xs text-gray-400">(optional)</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              maxLength={100}
              placeholder="Summarize the experience"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
            />
            <p className="mt-1 text-xs text-gray-400 text-right">{form.title.length}/100</p>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Review Comment <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.comment}
              onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
              rows={4}
              minLength={10}
              maxLength={500}
              placeholder="Share the detailed experience (minimum 10 characters)…"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm resize-none"
              required
            />
            <p className="mt-1 text-xs text-gray-400 text-right">{form.comment.length}/500</p>
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Images <span className="text-xs text-gray-400">(optional, up to 5)</span>
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {form.images.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img.url} alt="" className="h-20 w-20 rounded-lg object-cover border border-gray-200" />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }))
                    }
                    className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
            {form.images.length < 5 && (
              <MediaUploader
                label=""
                type="image"
                multiple
                uploading={uploadingImages}
                setUploading={setUploadingImages}
                onUpload={(results) =>
                  setForm((f) => ({ ...f, images: [...f.images, ...results].slice(0, 5) }))
                }
              />
            )}
          </div>

          {/* Video */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video <span className="text-xs text-gray-400">(optional)</span>
            </label>
            {form.video ? (
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-2">
                <Video className="h-5 w-5 text-gray-500" />
                <a
                  href={form.video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:underline truncate flex-1"
                >
                  {form.video.url}
                </a>
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, video: null }))}
                  className="p-1 rounded text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <MediaUploader
                label=""
                type="video"
                uploading={uploadingVideo}
                setUploading={setUploadingVideo}
                onUpload={(res) => setForm((f) => ({ ...f, video: res }))}
              />
            )}
          </div>

          {/* Status flags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
                className="h-4 w-4 rounded border-gray-300"
              />
              Active (auto-approve &amp; publish)
            </label>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))}
                className="h-4 w-4 rounded border-gray-300"
              />
              Featured review
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2.5 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Creating…
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" /> Create Review
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
