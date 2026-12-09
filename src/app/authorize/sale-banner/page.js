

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
  Image as ImageIcon,
  Upload,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================================
// IMAGE UPLOAD COMPONENT (same pattern as deals)
// ============================================================
const ImageUpload = ({
  imageUrl,
  onImageChange,
  onImageRemove,
  label = 'Banner Image',
  aspectRatio = '16/6',
  className = ''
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
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          let quality = 0.4;
          if (file.size > 5 * 1024 * 1024) quality = 0.25;
          else if (file.size > 2 * 1024 * 1024) quality = 0.3;
          else if (file.size > 1 * 1024 * 1024) quality = 0.35;
          else if (file.size > 500 * 1024) quality = 0.45;
          else quality = 0.55;

          canvas.toBlob(
            (blob) => {
              const compressedFile = new File(
                [blob],
                file.name.replace(/\.[^/.]+$/, '.jpg'),
                { type: 'image/jpeg', lastModified: Date.now() }
              );
              resolve(compressedFile);
            },
            'image/jpeg',
            quality
          );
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
            className="rounded-lg overflow-hidden border-2 border-pink-500/30 bg-gray-100"
            style={{ width: '260px', aspectRatio: aspectRatio }}
          >
            <img src={preview} alt={label} className="w-full h-full object-cover" />
          </div>
          {isUploading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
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
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-black/80 transition-colors text-sm disabled:opacity-50"
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {isUploading ? 'Uploading...' : 'Upload Banner'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden"
            onChange={handleFileSelect}
            disabled={isUploading}
          />
          <span className="text-xs text-gray-400">
            Wide banner (e.g. 1896 × 387 px), JPG/PNG/WebP (max 5MB)
          </span>
        </div>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function SaleBannerManagementPage() {
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({
    image: '',
    alt: '',
    displayOrder: 0,
    isActive: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // ============================================================
  // FETCH
  // ============================================================
  const fetchBanners = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_URL}/api/sale-banners/admin`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Failed to fetch banners');

      const data = await response.json();
      if (data.success) {
        const sorted = [...data.data].sort(
          (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
        );
        setBanners(sorted);
      }
    } catch (error) {
      console.error('Error fetching sale banners:', error);
      toast.error('Failed to load sale banners');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);

  // ============================================================
  // FORM RESET
  // ============================================================
  const resetForm = () => {
    setFormData({
      image: '',
      alt: '',
      displayOrder: banners.length,
      isActive: true
    });
    setEditingBanner(null);
  };

  const openModal = (banner = null) => {
    if (banner) {
      setEditingBanner(banner);
      setFormData({
        image: banner.image || '',
        alt: banner.alt || '',
        displayOrder: banner.displayOrder || 0,
        isActive: banner.isActive !== undefined ? banner.isActive : true
      });
    } else {
      resetForm();
      setFormData((prev) => ({ ...prev, displayOrder: banners.length }));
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
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // ============================================================
  // SUBMIT
  // ============================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      toast.error('Banner image is required');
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

      const url = editingBanner
        ? `${API_URL}/api/sale-banners/admin/${editingBanner._id}`
        : `${API_URL}/api/sale-banners/admin`;

      const method = editingBanner ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to save banner');
      }

      const data = await response.json();
      if (data.success) {
        await fetchBanners();
        closeModal();
        toast.success(
          editingBanner ? 'Banner updated successfully!' : 'Banner created successfully!'
        );
      }
    } catch (error) {
      console.error('Save banner error:', error);
      toast.error(error.message || 'Failed to save banner');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================================
  // DELETE / TOGGLE
  // ============================================================
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this banner?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/sale-banners/admin/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Failed to delete banner');

      const data = await response.json();
      if (data.success) {
        await fetchBanners();
        toast.success('Banner deleted successfully!');
      }
    } catch (error) {
      console.error('Delete banner error:', error);
      toast.error('Failed to delete banner');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `${API_URL}/api/sale-banners/admin/${id}/toggle`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (!response.ok) throw new Error('Failed to toggle status');

      const data = await response.json();
      if (data.success) await fetchBanners();
    } catch (error) {
      console.error('Toggle status error:', error);
      toast.error('Failed to toggle banner status');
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

    const reordered = [...banners];
    const [draggedItem] = reordered.splice(dragIndex, 1);
    reordered.splice(dropIndex, 0, draggedItem);

    const withNewOrder = reordered.map((item, index) => ({
      ...item,
      displayOrder: index
    }));

    setBanners(withNewOrder);
    setDragIndex(null);
    setDragOverIndex(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login first');
        await fetchBanners();
        return;
      }

      const orders = withNewOrder.map((item) => ({
        id: item._id,
        displayOrder: item.displayOrder
      }));

      const response = await fetch(`${API_URL}/api/sale-banners/admin/reorder`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ orders })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to reorder (${response.status})`);
      }

      const data = await response.json();
      if (data.success) {
        const sorted = [...data.data].sort(
          (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
        );
        setBanners(sorted);
        toast.success('Banners reordered');
      }
    } catch (error) {
      console.error('Reorder error:', error);
      toast.error(error.message || 'Failed to reorder banners');
      await fetchBanners();
    }
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (isLoading) {
    return (
      <ProtectedRoute pageKey="sale_banner_management">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-black mx-auto mb-4" />
            <p className="text-gray-500">Loading sale banners...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <ProtectedRoute pageKey="sale_banner_management">
      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2D1B2E]">
              Sale Banner Management
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage the rotating sale banners — drag cards to reorder
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-black to-black text-white rounded-xl hover:shadow-lg hover:shadow-black/30 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Banner
          </button>
        </div>

        {/* Banners Grid */}
        {banners.length === 0 ? (
          <div className="text-center py-12 bg-pink-50/30 rounded-2xl border-2 border-dashed border-pink-200">
            <ImageIcon className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-[#2D1B2E]">No banners yet</h3>
            <p className="text-gray-500 text-sm mt-1">
              Click &quot;Add Banner&quot; to create your first sale banner
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banners.map((banner, index) => {
              const isDragging = dragIndex === index;
              const isDragOver = dragOverIndex === index && dragIndex !== index;

              return (
                <div
                  key={banner._id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`group relative bg-white rounded-xl border overflow-hidden transition-all ${
                    isDragging ? 'opacity-50 cursor-grabbing' : 'cursor-grab'
                  } ${
                    isDragOver
                      ? 'ring-2 ring-black/30 shadow-lg'
                      : 'hover:shadow-lg'
                  } ${!banner.isActive ? 'opacity-60' : ''}`}
                  style={{
                    borderColor: isDragOver
                      ? '#2f686e'
                      : banner.isActive
                      ? '#FFD2DB'
                      : '#e5e7eb'
                  }}
                >
                  {/* Drag Handle */}
                  <div className="absolute top-2 left-2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-white/90 rounded p-0.5">
                    <GripVertical className="w-5 h-5 text-gray-500" />
                  </div>

                  {/* Order Badge */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    #{index + 1}
                  </div>

                  {/* Status Badge */}
                  <div
                    className={`absolute top-2 right-2 z-10 px-2 py-1 rounded-lg text-xs font-medium ${
                      banner.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {banner.isActive ? 'Active' : 'Inactive'}
                  </div>

                  {/* Image */}
                  <div className="relative aspect-[16/6] bg-pink-50">
                    <img
                      src={banner.image}
                      alt={banner.alt || 'Sale banner'}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/images/placeholder.jpg';
                      }}
                    />
                  </div>

                  {/* Content / Actions */}
                  <div className="p-3">
                    {banner.alt && (
                      <p className="text-gray-500 text-sm truncate">
                        {banner.alt}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-pink-200/30">
                      <button
                        onClick={() => openModal(banner)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-black hover:bg-pink-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleStatus(banner._id)}
                        className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          banner.isActive
                            ? 'text-yellow-600 hover:bg-yellow-50'
                            : 'text-green-600 hover:bg-green-50'
                        }`}
                      >
                        {banner.isActive ? (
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
                        onClick={() => handleDelete(banner._id)}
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

        {/* Create/Edit Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={closeModal}
            />
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-pink-200/30 p-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-[#2D1B2E]">
                  {editingBanner ? 'Edit Banner' : 'Add New Banner'}
                </h2>
                <button
                  onClick={closeModal}
                  className="p-1 hover:bg-pink-50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-4 space-y-4">
                <ImageUpload
                  imageUrl={formData.image}
                  onImageChange={(url) =>
                    setFormData((prev) => ({ ...prev, image: url }))
                  }
                  onImageRemove={() =>
                    setFormData((prev) => ({ ...prev, image: '' }))
                  }
                  label="Banner Image *"
                  aspectRatio="16/6"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Alt Text{' '}
                    <span className="text-gray-400 text-xs font-normal">
                      (Optional — for accessibility/SEO)
                    </span>
                  </label>
                  <input
                    type="text"
                    name="alt"
                    value={formData.alt}
                    onChange={handleInputChange}
                    placeholder="e.g., Summer sale 50% off"
                    className="w-full px-4 py-2 border border-pink-200/50 rounded-xl focus:ring-2 focus:ring-black/30 focus:border-black outline-none transition"
                  />
                </div>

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
                      className="w-full px-4 py-2 border border-pink-200/50 rounded-xl focus:ring-2 focus:ring-black/30 focus:border-black outline-none transition"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="isActive"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                      className="w-5 h-5 rounded border-pink-200 text-black focus:ring-black/30"
                    />
                    <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                      Active
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-pink-200/30">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-4 py-2 border border-pink-200/50 text-[#2D1B2E] rounded-xl hover:bg-pink-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-black to-black text-white rounded-xl hover:shadow-lg hover:shadow-black/30 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </span>
                    ) : editingBanner ? (
                      'Update Banner'
                    ) : (
                      'Create Banner'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}