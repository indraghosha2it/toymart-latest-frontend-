'use client';

import { useEffect, useState } from 'react';
import { Image as ImageIcon, Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AddAnimeCategoryModal({ isOpen, onClose, onCategoryAdded }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleClose = () => {
    if (isSubmitting) return;
    setName('');
    setImage(null);
    setImagePreview('');
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim()) {
      toast.error('Please enter an anime category name');
      return;
    }
    if (!image) {
      toast.error('Please select an anime category image');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const body = new FormData();
      body.append('name', name.trim());
      body.append('image', image);

      const response = await fetch(`${API_URL}/api/anime-categories`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to create anime category');
      }

      onCategoryAdded(data.data);
      toast.success('Anime category created');
      setName('');
      setImage(null);
      setImagePreview('');
      onClose();
    } catch (error) {
      console.error('Error creating anime category:', error);
      toast.error(error.message || 'Failed to create anime category');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="w-full max-w-md mx-4 rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Add Anime Category</h2>
          <button type="button" onClick={handleClose} className="rounded-lg p-1 hover:bg-gray-100" aria-label="Close">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Name <span className="text-red-500">*</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
            />
          </label>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Image <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required
              onChange={(event) => {
                const file = event.target.files?.[0] || null;
                if (file && !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
                  toast.error('Please select a JPG, PNG, or WebP image');
                  event.target.value = '';
                  setImage(null);
                  setImagePreview('');
                  return;
                }
                if (file && file.size > 5 * 1024 * 1024) {
                  toast.error('Anime category images must be 5 MB or smaller');
                  event.target.value = '';
                  setImage(null);
                  setImagePreview('');
                  return;
                }
                setImage(file);
                setImagePreview(file ? URL.createObjectURL(file) : '');
              }}
              className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-gray-200"
            />
            <p className="mt-1 text-xs text-gray-500">JPG, PNG, or WebP; up to 5 MB.</p>
            {imagePreview ? (
              <img src={imagePreview} alt="Anime category preview" className="mt-3 h-24 w-24 rounded-lg border object-cover" />
            ) : (
              <div className="mt-3 flex h-24 w-24 items-center justify-center rounded-lg border border-dashed text-gray-400">
                <ImageIcon className="h-7 w-7" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button type="button" onClick={handleClose} className="flex-1 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Save Category
          </button>
        </div>
      </form>
    </div>
  );
}
