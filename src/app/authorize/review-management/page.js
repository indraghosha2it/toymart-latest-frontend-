'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  GripVertical,
  X,
  Upload,
  Loader2,
  Star,
  MessageSquareQuote,
  Image as ImageIcon,
  Save,
} from 'lucide-react';
import { toast } from 'sonner';
import { MantineProvider } from '@mantine/core';
import { RichTextEditor } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import TiptapLink from '@tiptap/extension-link';

import '@mantine/tiptap/styles.css';
import '@mantine/core/styles.css';

import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// IMAGE UPLOAD COMPONENT
// ============================================================
const ImageUpload = ({
  imageUrl,
  onImageChange,
  onImageRemove,
  label = 'Image',
  aspectRatio = '1/1',
  className = '',
  rounded = false,
}) => {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(imageUrl || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setPreview(imageUrl || '');
  }, [imageUrl]);

  const validateImage = (file) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, message: 'Only JPG, PNG, and WebP formats are allowed.' };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { valid: false, message: 'Image size must be less than 5MB.' };
    }
    return { valid: true };
  };

  const compressImageSmart = async (file) => {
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

          const isTransparent =
            file.type === 'image/png' ||
            file.type === 'image/webp' ||
            file.type === 'image/gif';

          if (isTransparent) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }

          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          let outputFormat = 'image/jpeg';
          let quality = 0.4;

          if (isTransparent) {
            outputFormat = 'image/png';
            quality = 0.9;
          } else {
            if (file.size > 5 * 1024 * 1024) quality = 0.25;
            else if (file.size > 2 * 1024 * 1024) quality = 0.3;
            else if (file.size > 1 * 1024 * 1024) quality = 0.35;
            else if (file.size > 500 * 1024) quality = 0.45;
            else quality = 0.55;
          }

          if (outputFormat === 'image/png') {
            canvas.toBlob(
              (blob) => {
                const compressedFile = new File([blob], file.name, {
                  type: 'image/png',
                  lastModified: Date.now(),
                });
                resolve(compressedFile);
              },
              'image/png'
            );
          } else {
            canvas.toBlob(
              (blob) => {
                const compressedFile = new File(
                  [blob],
                  file.name.replace(/\.[^/.]+$/, '.jpg'),
                  {
                    type: 'image/jpeg',
                    lastModified: Date.now(),
                  }
                );
                resolve(compressedFile);
              },
              'image/jpeg',
              quality
            );
          }
        };
        img.onerror = () => reject(new Error('Failed to load image'));
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
    });
  };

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
    if (data.secure_url) {
      return { url: data.secure_url, publicId: data.public_id };
    }
    throw new Error(data.error?.message || 'Upload failed');
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validation = validateImage(file);
    if (!validation.valid) {
      setError(validation.message);
      toast.error(validation.message);
      return;
    }

    setError('');
    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onload = (event) => setPreview(event.target.result);
      reader.readAsDataURL(file);

      const result = await uploadToCloudinary(file);

      if (result && result.url) {
        onImageChange(result.url);
        toast.success('Image uploaded successfully!');
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setError('Failed to upload image');
      toast.error('Failed to upload image');
      setPreview('');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    setPreview('');
    onImageRemove();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      {preview ? (
        <div className="relative inline-block">
          <div
            className={`overflow-hidden border-2 border-black/20 bg-gray-100 ${
              rounded ? 'rounded-full' : 'rounded-lg'
            }`}
            style={{ width: rounded ? '96px' : '140px', aspectRatio }}
          >
            <img src={preview} alt={label} className="w-full h-full object-cover" />
          </div>
          {isUploading && (
            <div
              className={`absolute inset-0 bg-black/50 flex items-center justify-center ${
                rounded ? 'rounded-full' : 'rounded-lg'
              }`}
            >
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            </div>
          )}
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-black/90 transition-colors text-sm disabled:opacity-50"
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {isUploading ? 'Uploading...' : 'Upload'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden"
            onChange={handleFileSelect}
            disabled={isUploading}
          />
          <span className="text-xs text-gray-400">JPG, PNG, WebP (max 5MB)</span>
        </div>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

// ============================================================
// RATING PICKER (1-5 stars)
// ============================================================
function RatingPicker({ value = 0, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = (hover || value) >= star;
        return (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange(star)}
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-6 h-6 ${
                active ? 'fill-amber-400 text-amber-400' : 'fill-gray-100 text-gray-300'
              }`}
            />
          </button>
        );
      })}
      <span className="ml-2 text-sm text-gray-500">
        {value ? `${value}.0` : '—'}
      </span>
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function ReviewManagementPage() {
  const [reviews, setReviews] = useState([]);
  const [sectionSettings, setSectionSettings] = useState({
    backgroundImage: '',
    isActive: true,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    review: '',
    profilePhoto: '',
    rating: 5,
    displayOrder: 0,
    isActive: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  // ============================================================
  // RICH TEXT EDITOR FOR REVIEW TEXT
  // ============================================================
  const reviewEditor = useEditor({
    extensions: [
      StarterKit,
      TiptapLink.configure({ openOnClick: false }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: '',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setFormData((prev) => ({ ...prev, review: editor.getHTML() }));
    },
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ============================================================
  // FETCH
  // ============================================================
  const fetchReviews = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_URL}/api/review-section/admin`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to fetch reviews');

      const data = await response.json();
      if (data.success) {
        setReviews(data.data.reviews || []);
        setSectionSettings({
          backgroundImage: data.data.section?.backgroundImage || '',
          isActive: data.data.section?.isActive !== false,
        });
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // ============================================================
  // FORM / MODAL
  // ============================================================
  const resetForm = () => {
    setFormData({
      name: '',
      relationship: '',
      review: '',
      profilePhoto: '',
      rating: 5,
      displayOrder: reviews.length,
      isActive: true,
    });
    if (reviewEditor) reviewEditor.commands.setContent('');
    setEditingReview(null);
  };

  const openModal = (review = null) => {
    if (review) {
      setEditingReview(review);
      setFormData({
        name: review.name || '',
        relationship: review.relationship || '',
        review: review.review || '',
        profilePhoto: review.profilePhoto || '',
        rating: review.rating || 5,
        displayOrder: review.displayOrder || 0,
        isActive: review.isActive !== undefined ? review.isActive : true,
      });
      if (reviewEditor) {
        reviewEditor.commands.setContent(review.review || '');
      }
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.review) {
      toast.error('Name and review text are required');
      return;
    }
    if (!formData.rating || formData.rating < 1) {
      toast.error('Please select a rating');
      return;
    }

    try {
      setIsSubmitting(true);
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Please login first');
        setIsSubmitting(false);
        return;
      }

      const url = editingReview
        ? `${API_URL}/api/review-section/admin/${editingReview._id}`
        : `${API_URL}/api/review-section/admin`;

      const method = editingReview ? 'PUT' : 'POST';

      const submitData = {
        ...formData,
        review: reviewEditor?.getHTML() || formData.review || '',
      };

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submitData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to save review');
      }

      const data = await response.json();
      if (data.success) {
        await fetchReviews();
        closeModal();
        toast.success(
          editingReview ? 'Review updated!' : 'Review created!'
        );
      }
    } catch (error) {
      console.error('Save review error:', error);
      toast.error(error.message || 'Failed to save review');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================================
  // SECTION SETTINGS SAVE
  // ============================================================
  const saveSectionSettings = async () => {
    try {
      setIsSavingSettings(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/review-section/admin/section`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(sectionSettings),
      });

      if (!response.ok) throw new Error('Failed to save section');
      const data = await response.json();
      if (data.success) {
        toast.success('Review section settings saved');
      }
    } catch (error) {
      console.error('Save section error:', error);
      toast.error('Failed to save section settings');
    } finally {
      setIsSavingSettings(false);
    }
  };

  // ============================================================
  // DELETE
  // ============================================================
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/review-section/admin/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to delete review');

      const data = await response.json();
      if (data.success) {
        await fetchReviews();
        toast.success('Review deleted!');
      }
    } catch (error) {
      console.error('Delete review error:', error);
      toast.error('Failed to delete review');
    }
  };

  // ============================================================
  // TOGGLE
  // ============================================================
  const handleToggleStatus = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `${API_URL}/api/review-section/admin/${id}/toggle`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) throw new Error('Failed to toggle status');

      const data = await response.json();
      if (data.success) {
        await fetchReviews();
      }
    } catch (error) {
      console.error('Toggle status error:', error);
      toast.error('Failed to toggle review status');
    }
  };

  // ============================================================
  // DRAG & DROP
  // ============================================================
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

  const handleDrop = async (e, dropIndex) => {
    e.preventDefault();

    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    const reordered = [...reviews];
    const [draggedItem] = reordered.splice(dragIndex, 1);
    reordered.splice(dropIndex, 0, draggedItem);

    const withNewOrder = reordered.map((item, index) => ({
      ...item,
      displayOrder: index,
    }));

    setReviews(withNewOrder);
    setDragIndex(null);
    setDragOverIndex(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login first');
        await fetchReviews();
        return;
      }

      const orders = withNewOrder.map((item) => ({
        id: item._id,
        displayOrder: item.displayOrder,
      }));

      const response = await fetch(`${API_URL}/api/review-section/admin/reorder`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orders }),
      });

      if (!response.ok) throw new Error('Failed to reorder');

      const data = await response.json();
      if (data.success) {
        setReviews(data.data);
        toast.success('Reviews reordered');
      }
    } catch (error) {
      console.error('Reorder error:', error);
      toast.error('Failed to reorder reviews');
      await fetchReviews();
    }
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (isLoading) {
    return (
      <ProtectedRoute pageKey="review_management">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-black mx-auto mb-4" />
            <p className="text-gray-500">Loading reviews...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <ProtectedRoute pageKey="review_management">
      <MantineProvider>
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#263b32] flex items-center gap-2">
                <MessageSquareQuote className="w-7 h-7 text-black" />
                Review Management
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Manage customer reviews — drag cards to reorder
              </p>
            </div>
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-black to-black text-white rounded-xl hover:shadow-lg transition-all"
            >
              <Plus className="w-5 h-5" />
              Add New Review
            </button>
          </div>

          {/* Section Settings — Background Image */}
          <div className="mb-6 rounded-2xl border border-[#c5d5be]/40 bg-white p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <ImageIcon className="w-4 h-4 text-black" />
                  <h2 className="text-sm font-semibold text-[#263b32]">
                    Overall Review Section
                  </h2>
                </div>
                <p className="text-xs text-gray-500 mb-3">
                  Background image shown behind the entire review section.
                </p>
                <ImageUpload
                  imageUrl={sectionSettings.backgroundImage}
                  onImageChange={(url) =>
                    setSectionSettings((prev) => ({
                      ...prev,
                      backgroundImage: url,
                    }))
                  }
                  onImageRemove={() =>
                    setSectionSettings((prev) => ({
                      ...prev,
                      backgroundImage: '',
                    }))
                  }
                  label="Section Background"
                  aspectRatio="16/9"
                />
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={sectionSettings.isActive}
                    onChange={(e) =>
                      setSectionSettings((prev) => ({
                        ...prev,
                        isActive: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-[#c5d5be] text-black focus:ring-black/30"
                  />
                  Section visible on site
                </label>
                <button
                  type="button"
                  onClick={saveSectionSettings}
                  disabled={isSavingSettings}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm hover:shadow-lg transition disabled:opacity-50"
                >
                  {isSavingSettings ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {isSavingSettings ? 'Saving...' : 'Save Section'}
                </button>
              </div>
            </div>
          </div>

          {/* Grid */}
          {reviews.length === 0 ? (
            <div className="text-center py-12 bg-[#f0f5ed] rounded-2xl border-2 border-dashed border-[#c5d5be]">
              <MessageSquareQuote className="w-16 h-16 text-black/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#263b32]">No reviews yet</h3>
              <p className="text-gray-500 text-sm mt-1">
                Click &quot;Add New Review&quot; to create your first review
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reviews.map((review, index) => {
                const isDragging = dragIndex === index;
                const isDragOver =
                  dragOverIndex === index && dragIndex !== index;

                return (
                  <div
                    key={review._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                    onDrop={(e) => handleDrop(e, index)}
                    className={`group relative bg-white rounded-xl border overflow-hidden transition-all ${
                      isDragging ? 'opacity-50 cursor-grabbing' : 'cursor-grab'
                    } ${
                      isDragOver
                        ? 'border-black ring-2 ring-black/30 shadow-lg'
                        : 'border-[#c5d5be]/40 hover:shadow-lg'
                    } ${!review.isActive ? 'opacity-60' : ''}`}
                  >
                    {/* Drag Handle */}
                    <div className="absolute top-2 left-2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-white/90 rounded p-0.5">
                      <GripVertical className="w-5 h-5 text-gray-500" />
                    </div>

                    {/* Order Badge */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      #{index + 1}
                    </div>

                    {/* Content */}
                    <div className="p-4 pt-9">
                      {/* Profile row */}
                      <div className="flex items-center gap-3">
                        {review.profilePhoto ? (
                          <img
                            src={review.profilePhoto}
                            alt={review.name}
                            className="w-12 h-12 rounded-full object-cover border border-gray-200"
                            onError={(e) => {
                              e.target.src = '/images/placeholder.jpg';
                            }}
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-[#f0f5ed] flex items-center justify-center text-[#263b32] font-bold">
                            {(review.name || '?').charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-[#263b32] text-base truncate">
                            {review.name}
                          </h3>
                          {review.relationship && (
                            <p className="text-gray-500 text-xs truncate">
                              {review.relationship}
                            </p>
                          )}
                        </div>
                        <div
                          className={`px-2 py-1 rounded-lg text-xs font-medium ${
                            review.isActive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {review.isActive ? 'Active' : 'Inactive'}
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="mt-2 flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= review.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'fill-gray-100 text-gray-200'
                            }`}
                          />
                        ))}
                        <span className="ml-1 text-[11px] text-gray-500">
                          {review.rating}.0
                        </span>
                      </div>

                      {/* Review text */}
                      {review.review && (
                        <div
                          className="text-gray-600 text-xs mt-2 line-clamp-3 prose prose-sm max-w-none [&>p]:m-0"
                          dangerouslySetInnerHTML={{ __html: review.review }}
                        />
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#c5d5be]/40">
                        <button
                          onClick={() => openModal(review)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-black hover:bg-[#f0f5ed] rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleToggleStatus(review._id)}
                          className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm rounded-lg transition-colors ${
                            review.isActive
                              ? 'text-yellow-600 hover:bg-yellow-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                        >
                          {review.isActive ? (
                            <>
                              <EyeOff className="w-4 h-4" />
                              Hide
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4" />
                              Show
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(review._id)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Create / Edit Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={closeModal}
              />

              <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b border-[#c5d5be]/40 p-4 flex items-center justify-between z-10">
                  <h2 className="text-xl font-bold text-[#263b32]">
                    {editingReview ? 'Edit Review' : 'Create New Review'}
                  </h2>
                  <button
                    onClick={closeModal}
                    className="p-1 hover:bg-[#f0f5ed] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                  {/* Profile Photo */}
                  <ImageUpload
                    imageUrl={formData.profilePhoto}
                    onImageChange={(url) =>
                      setFormData((prev) => ({ ...prev, profilePhoto: url }))
                    }
                    onImageRemove={() =>
                      setFormData((prev) => ({ ...prev, profilePhoto: '' }))
                    }
                    label="Profile Photo (Optional)"
                    aspectRatio="1/1"
                    rounded
                  />

                  {/* Name + Relationship */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g., Ayesha Rahman"
                        className="w-full px-4 py-2 border border-[#c5d5be] rounded-xl focus:ring-2 focus:ring-black/30 focus:border-black outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Relationship{' '}
                        <span className="text-gray-400 text-xs font-normal">
                          (e.g., Mother, Father, Aunt)
                        </span>
                      </label>
                      <input
                        type="text"
                        name="relationship"
                        value={formData.relationship}
                        onChange={handleInputChange}
                        placeholder="e.g., Mother of 6-year-old"
                        className="w-full px-4 py-2 border border-[#c5d5be] rounded-xl focus:ring-2 focus:ring-black/30 focus:border-black outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rating *
                    </label>
                    <RatingPicker
                      value={formData.rating}
                      onChange={(rating) =>
                        setFormData((prev) => ({ ...prev, rating }))
                      }
                    />
                  </div>

                  {/* Review text — RICH TEXT */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Review *
                    </label>
                    {isMounted && reviewEditor ? (
                      <div className="border border-[#c5d5be] rounded-xl overflow-hidden">
                        <RichTextEditor editor={reviewEditor}>
                          <RichTextEditor.Toolbar>
                            <RichTextEditor.ControlsGroup>
                              <RichTextEditor.Bold />
                              <RichTextEditor.Italic />
                              <RichTextEditor.Underline />
                              <RichTextEditor.Strikethrough />
                            </RichTextEditor.ControlsGroup>
                            <RichTextEditor.ControlsGroup>
                              <RichTextEditor.BulletList />
                              <RichTextEditor.OrderedList />
                            </RichTextEditor.ControlsGroup>
                            <RichTextEditor.ControlsGroup>
                              <RichTextEditor.AlignLeft />
                              <RichTextEditor.AlignCenter />
                              <RichTextEditor.AlignRight />
                            </RichTextEditor.ControlsGroup>
                            <RichTextEditor.ControlsGroup>
                              <RichTextEditor.Link />
                              <RichTextEditor.Unlink />
                            </RichTextEditor.ControlsGroup>
                          </RichTextEditor.Toolbar>
                          <RichTextEditor.Content />
                        </RichTextEditor>
                      </div>
                    ) : (
                      <div className="h-32 bg-gray-50 border border-[#c5d5be] rounded-xl animate-pulse" />
                    )}
                  </div>

                  {/* Display Order & Active */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        name="displayOrder"
                        value={formData.displayOrder}
                        onChange={handleInputChange}
                        min="0"
                        className="w-full px-4 py-2 border border-[#c5d5be] rounded-xl focus:ring-2 focus:ring-black/30 focus:border-black outline-none transition"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-6">
                      <input
                        type="checkbox"
                        id="isActive"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-[#c5d5be] text-black focus:ring-black/30"
                      />
                      <label
                        htmlFor="isActive"
                        className="text-sm font-medium text-gray-700"
                      >
                        Active
                      </label>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-[#c5d5be]/40">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 px-4 py-2 border border-[#c5d5be] text-[#263b32] rounded-xl hover:bg-[#f0f5ed] transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-black to-black text-white rounded-xl hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Saving...
                        </span>
                      ) : editingReview ? (
                        'Update Review'
                      ) : (
                        'Create Review'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </MantineProvider>
    </ProtectedRoute>
  );
}