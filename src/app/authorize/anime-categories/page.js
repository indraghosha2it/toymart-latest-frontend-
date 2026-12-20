'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Plus,
  X,
  Trash2,
  Edit,
  Check,
  RefreshCw,
  Loader2,
  Tag,
  AlertCircle,
  ArrowLeft,
  Upload,
  Image as ImageIcon,
  Lock,
  FolderOpen,
} from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// ============================================
// IMAGE PICKER (local preview only — file is sent to backend)
// ============================================
const ImagePicker = ({ file, preview, onFileSelect, onRemove, label, required = false }) => {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const validate = (f) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(f.type)) return 'Only JPG, PNG, WebP allowed.';
    if (f.size > 5 * 1024 * 1024) return 'Image must be under 5MB.';
    return '';
  };

  const handleChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const err = validate(f);
    if (err) {
      setError(err);
      toast.error(err);
      return;
    }
    setError('');
    onFileSelect(f);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {preview ? (
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-black/30 bg-gray-100">
            <img src={preview} alt={label} className="w-full h-full object-cover" />
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-black/90 text-sm"
          >
            <Upload className="w-4 h-4" />
            Upload Image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden"
            onChange={handleChange}
          />
          <span className="text-xs text-gray-400">JPG, PNG, WebP (max 5MB)</span>
        </div>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

// ============================================
// DELETE CONFIRM MODAL
// ============================================
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, categoryName, isDeleting }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 border border-red-100">
        <div className="flex items-center gap-3 text-red-600 mb-4">
          <div className="p-2 bg-red-100 rounded-full">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Delete Anime Category</h3>
        </div>

        <p className="text-gray-600 mb-2">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-black">&quot;{categoryName}&quot;</span>?
        </p>
        <p className="text-sm text-gray-500 mb-6">
          This action cannot be undone. The category and its image will be permanently removed.
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 flex items-center gap-2 disabled:opacity-50"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                Delete Category
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PAGE
// ============================================
export default function AnimeCategoriesManagementPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  // ---------- Fetch ----------
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/anime-categories`, {
        headers: { 'Cache-Control': 'no-cache' },
        cache: 'no-store',
      });
      const data = await res.json();
      if (data.success) setCategories(data.data);
      else toast.error(data.error || 'Failed to fetch anime categories');
    } catch (e) {
      toast.error('Failed to fetch anime categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ---------- Form helpers ----------
  const resetForm = () => {
    setName('');
    setImageFile(null);
    setImagePreview('');
    setEditingCategory(null);
  };

  const handleFileSelect = (file) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  // ---------- Create ----------
  const handleCreate = async () => {
    if (!name.trim()) return toast.error('Category name is required');
    if (!imageFile) return toast.error('Category image is required');

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', name.trim());
      formData.append('image', imageFile);

      const res = await fetch(`${API_URL}/api/anime-categories`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        toast.success('Anime category created successfully');
        setShowCreateModal(false);
        resetForm();
        fetchCategories();
      } else {
        toast.error(data.error || 'Failed to create category');
      }
    } catch (e) {
      toast.error('Failed to create category');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------- Edit ----------
  const handleEditClick = (cat) => {
    setEditingCategory(cat);
    setName(cat.name);
    setImageFile(null);
    setImagePreview(cat.image?.url || '');
    setShowEditModal(true);
  };

  const handleUpdate = async () => {
    if (!name.trim()) return toast.error('Category name is required');
    if (!editingCategory) return;

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', name.trim());
      if (imageFile) formData.append('image', imageFile);

      const res = await fetch(`${API_URL}/api/anime-categories/${editingCategory._id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        toast.success('Anime category updated successfully');
        setShowEditModal(false);
        resetForm();
        fetchCategories();
      } else {
        toast.error(data.error || 'Failed to update category');
      }
    } catch (e) {
      toast.error('Failed to update category');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------- Delete ----------
  const handleDeleteClick = (cat) => {
    if ((cat.productCount || 0) > 0) {
      toast.error(
        `Cannot delete "${cat.name}". It is used by ${cat.productCount} product${cat.productCount === 1 ? '' : 's'}.`
      );
      return;
    }
    setCategoryToDelete(cat);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/anime-categories/${categoryToDelete._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Anime category deleted successfully');
        setShowDeleteModal(false);
        setCategoryToDelete(null);
        fetchCategories();
      } else {
        toast.error(data.error || 'Failed to delete category');
      }
    } catch (e) {
      toast.error('Failed to delete category');
    } finally {
      setIsDeleting(false);
    }
  };

  // ---------- Toggle active ----------
  const handleToggleStatus = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/anime-categories/${id}/toggle`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || 'Status updated');
        fetchCategories();
      } else {
        toast.error(data.error || 'Failed to toggle status');
      }
    } catch (e) {
      toast.error('Failed to toggle status');
    }
  };

  return (
    <ProtectedRoute pageKey="manage_anime_categories">
      <div className="min-h-screen bg-white">
        <DeleteConfirmModal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setCategoryToDelete(null);
          }}
          onConfirm={handleDeleteConfirm}
          categoryName={categoryToDelete?.name || ''}
          isDeleting={isDeleting}
        />

        {/* Header */}
        <div className="bg-white border-b border-pink-200 shadow-lg sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/authorize/dashboard"
                  className="p-2 hover:bg-pink-50 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-black/80 hover:text-black" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-6 h-6 text-black" />
                    <h1 className="text-xl font-bold text-black">Anime Categories</h1>
                  </div>
                  <p className="text-sm text-black/70 mt-1">
                    Manage anime universe categories with images
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-black/90 font-semibold shadow-md hover:shadow-lg"
              >
                <Plus className="w-4 h-4" />
                Add Category
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>ℹ️ Note:</strong> A category can only be deleted when it has{' '}
              <strong>0 products</strong>. Categories with 1 or more products have Delete disabled.
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              onClick={fetchCategories}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 hover:text-black"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-black" />
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200 shadow-sm">
              <Tag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No anime categories created yet</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="mt-3 text-black hover:underline font-medium"
              >
                Add your first category
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const productCount = cat.productCount || 0;
                const deleteDisabled = productCount > 0;

                return (
                  <div
                    key={cat._id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                        {cat.image?.url ? (
                          <img
                            src={cat.image.url}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-5 h-5 text-gray-400" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-900 truncate">
                            {cat.name}
                          </h3>
                          {cat.isActive ? (
                            <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">
                              Active
                            </span>
                          ) : (
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">
                              Inactive
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                          <span>
                            {productCount} product{productCount === 1 ? '' : 's'}
                          </span>
                          {deleteDisabled && (
                            <>
                              <span>•</span>
                              <span className="text-amber-600 flex items-center gap-1">
                                <Lock className="w-3 h-3" /> Delete locked
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEditClick(cat)}
                          className="p-1.5 text-black hover:bg-pink-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(cat._id)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            cat.isActive
                              ? 'text-yellow-600 hover:bg-yellow-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                          title={cat.isActive ? 'Deactivate' : 'Activate'}
                        >
                          {cat.isActive ? (
                            <X className="w-4 h-4" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteClick(cat)}
                          disabled={deleteDisabled}
                          className={`p-1.5 rounded-lg transition-colors ${
                            deleteDisabled
                              ? 'text-gray-300 cursor-not-allowed'
                              : 'text-red-500 hover:bg-red-50'
                          }`}
                          title={
                            deleteDisabled
                              ? `Cannot delete — used by ${productCount} product${productCount === 1 ? '' : 's'}`
                              : 'Delete'
                          }
                        >
                          {deleteDisabled ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Create Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6 border border-pink-200 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-black" />
                  Add Anime Category
                </h3>
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    resetForm();
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Naruto, One Piece, Demon Slayer"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white hover:border-pink-400"
                    autoFocus
                  />
                </div>

                <ImagePicker
                  file={imageFile}
                  preview={imagePreview}
                  onFileSelect={handleFileSelect}
                  onRemove={handleRemoveImage}
                  label="Category Image"
                  required
                />

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreate}
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black/90 disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    Save Category
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEditModal && editingCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6 border border-pink-200 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Edit className="w-5 h-5 text-black" />
                  Edit Anime Category
                </h3>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    resetForm();
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Naruto, One Piece, Demon Slayer"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white hover:border-pink-400"
                  />
                </div>

                <ImagePicker
                  file={imageFile}
                  preview={imagePreview}
                  onFileSelect={handleFileSelect}
                  onRemove={handleRemoveImage}
                  label="Category Image (leave empty to keep current)"
                />

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => {
                      setShowEditModal(false);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpdate}
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black/90 disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    Update Category
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}