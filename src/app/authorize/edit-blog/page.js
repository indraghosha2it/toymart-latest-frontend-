

'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Plus, 
  X, 
  Save, 
  ArrowLeft,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
  Trash2,
  Upload,
  Tag,
  User,
  FileText,
  Calendar,
  BookOpen,
  Type,
  Globe,
  ImagePlus,
  Video,
  Youtube,
  GripVertical
} from 'lucide-react';
import NextLink from 'next/link';
import { toast } from 'sonner';
import { MantineProvider } from '@mantine/core';
import { RichTextEditor } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import TipTapLink from '@tiptap/extension-link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import '@mantine/tiptap/styles.css';
import '@mantine/core/styles.css';

// Blog categories
// Blog categories for ToyMart
const BLOG_CATEGORIES = [
  { value: 'parenting-kids', label: 'Parenting & Kids', icon: '👨‍👩‍👧' },
  { value: 'toys-games', label: 'Toys & Games', icon: '🎮' },
  { value: 'education-learning', label: 'Education & Learning', icon: '📚' },
  { value: 'gift-guides', label: 'Gift Guides', icon: '🎁' },
  { value: 'kids-activities', label: 'Kids Activities', icon: '🎨' },
  { value: 'child-development', label: 'Child Development', icon: '🌱' },
  { value: 'trends-news', label: 'Trends & News', icon: '📈' },
  { value: 'health-safety', label: 'Health & Safety', icon: '🛡️' },
  { value: 'lifestyle-family', label: 'Lifestyle & Family', icon: '🏠' },
  { value: 'sustainability-eco-friendly', label: 'Sustainability & Eco-Friendly', icon: '🌿' }
];

// Cloudinary upload function for images
// const uploadToCloudinary = async (file, folder = 'blogs') => {
//   const formData = new FormData();
//   formData.append('file', file);
//   formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
//   formData.append('folder', folder);
  
//   try {
//     const response = await fetch(
//       `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
//       {
//         method: 'POST',
//         body: formData,
//       }
//     );
    
//     const data = await response.json();
//     if (data.secure_url) {
//       return {
//         url: data.secure_url,
//         publicId: data.public_id,
//       };
//     } else {
//       throw new Error('Upload failed');
//     }
//   } catch (error) {
//     console.error('Cloudinary upload error:', error);
//     throw error;
//   }
// };

// Cloudinary upload function for images with compression
const uploadToCloudinary = async (file, folder = 'blogs') => {
  // Compress image before upload
  const compressedFile = await compressImageSmart(file);
  
  const formData = new FormData();
  formData.append('file', compressedFile);
  formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', folder);
  
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    
    const data = await response.json();
    if (data.secure_url) {
      console.log(`✅ Image uploaded successfully to ${folder}`);
      return {
        url: data.secure_url,
        publicId: data.public_id,
      };
    } else {
      throw new Error('Upload failed');
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

// YouTube helper functions
const getYouTubeVideoId = (url) => {
  if (!url) return null;
  
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/\s]+)/,
    /youtube\.com\/embed\/([^/?]+)/,
    /youtube\.com\/v\/([^/?]+)/,
    /youtube\.com\/shorts\/([^/?]+)/
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
};

const getYouTubeThumbnail = (videoId) => {
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
};

const validateYoutubeUrl = (url) => {
  if (!url) return { valid: true, error: null };
  const videoId = getYouTubeVideoId(url);
  return { 
    valid: !!videoId, 
    error: videoId ? null : 'Please enter a valid YouTube URL'
  };
};

// Add this function after validateYoutubeUrl
const compressImageSmart = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // MORE AGGRESSIVE compression - target under 300KB
        let quality = 0.4; // Default 40% quality
        
        if (file.size > 5 * 1024 * 1024) {
          quality = 0.25; // 25% quality for 5MB+ files
        } else if (file.size > 2 * 1024 * 1024) {
          quality = 0.3; // 30% quality for 2-5MB files
        } else if (file.size > 1 * 1024 * 1024) {
          quality = 0.35; // 35% quality for 1-2MB files
        } else if (file.size > 500 * 1024) {
          quality = 0.45; // 45% quality for 500KB-1MB files
        } else {
          quality = 0.55; // 55% quality for smaller files
        }
        
        canvas.toBlob(
          (blob) => {
            const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, '.jpg'), {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            const reduction = ((file.size - blob.size) / file.size * 100).toFixed(1);
            console.log(`📸 Compressed: ${(file.size / 1024).toFixed(0)}KB → ${(blob.size / 1024).toFixed(0)}KB (${reduction}% reduction)`);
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

// ========== PARAGRAPH SECTION COMPONENT ==========
const ParagraphSection = ({ index, paragraph, onUpdate, onRemove, onImageUpload, errors, isMounted }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TipTapLink.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: paragraph.description || '',
    onUpdate: ({ editor }) => {
      onUpdate(index, 'description', editor.getHTML());
    },
    immediatelyRender: false,
    editable: true,
  });

  const imageInputRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    onImageUpload(index, file);
  };

  return (
    <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-700">Section {index + 1}</h3>
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Header */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1.5">
            Section Header <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={paragraph.header || ''}
            onChange={(e) => onUpdate(index, 'header', e.target.value)}
            placeholder="e.g., Why Choose Bulk Ordering?"
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition ${
              errors[`paragraph_${index}_header`] ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors[`paragraph_${index}_header`] && (
            <p className="text-xs text-red-600 mt-1">{errors[`paragraph_${index}_header`]}</p>
          )}
        </div>

        {/* Rich Text Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1.5">
            Section Description <span className="text-red-500">*</span>
          </label>
          {isMounted && editor && (
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <RichTextEditor editor={editor}>
                <RichTextEditor.Toolbar>
                  <RichTextEditor.ControlsGroup>
                    <RichTextEditor.Bold />
                    <RichTextEditor.Italic />
                    <RichTextEditor.Underline />
                    <RichTextEditor.Strikethrough />
                  </RichTextEditor.ControlsGroup>
                  <RichTextEditor.ControlsGroup>
                    <RichTextEditor.H2 />
                    <RichTextEditor.H3 />
                    <RichTextEditor.H4 />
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
          )}
          {errors[`paragraph_${index}_description`] && (
            <p className="text-xs text-red-600 mt-1">{errors[`paragraph_${index}_description`]}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ========== MAIN COMPONENT ==========
export default function AdminEditBlog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const blogId = searchParams.get('id');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  
  // Refs for file inputs
  const featuredImageRef = useRef(null);

  // Drag and drop state for thumbnail images
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    publishDate: new Date().toISOString().split('T')[0],
    excerpt: '',
    content: '',
    tags: [],
    featured: false,
    paragraphs: [],
    metaTitle: '',
    metaDescription: '',
    metaKeywords: ''
  });

  // Featured image state with Cloudinary URL
  const [featuredImage, setFeaturedImage] = useState({
    file: null,
    preview: null,
    url: null,
    publicId: null,
    uploading: false,
    error: '',
    existingUrl: null,
    existingPublicId: null
  });

  // YouTube video state
  const [youtubeVideo, setYoutubeVideo] = useState({
    url: '',
    videoId: null,
    thumbnail: null,
    error: '',
    existingVideo: null
  });

  // Thumbnail images state - unified list for drag & drop
  const [allThumbnails, setAllThumbnails] = useState([]);
  const [thumbnailsToDelete, setThumbnailsToDelete] = useState([]);

  // Errors state
  const [errors, setErrors] = useState({});

  // Tag input state
  const [tagInput, setTagInput] = useState('');

  // Allowed file types
  const maxImageSize = 5 * 1024 * 1024; // 5MB

  // Set mounted state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Redirect if no blog ID
  useEffect(() => {
    if (!blogId) {
      toast.error('No blog ID provided');
      router.push('/authorize/all-blogs');
    }
  }, [blogId, router]);

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      if (!blogId) return;

      setIsLoading(true);
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/blogs/admin/${blogId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (data.success) {
          const blog = data.data;
          
          const publishDate = blog.publishDate 
            ? new Date(blog.publishDate).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0];

          setFormData({
            title: blog.title || '',
            author: blog.author || '',
            category: blog.category || '',
            publishDate,
            excerpt: blog.excerpt || '',
            content: blog.content || '',
            tags: blog.tags || [],
            featured: blog.featured || false,
            paragraphs: blog.paragraphs || [],
            metaTitle: blog.metaTitle || '',
            metaDescription: blog.metaDescription || '',
            metaKeywords: blog.metaKeywords || ''
          });

          // Set featured image
          if (blog.featuredImage) {
            setFeaturedImage({
              file: null,
              preview: blog.featuredImage,
              url: blog.featuredImage,
              publicId: blog.featuredImagePublicId,
              uploading: false,
              error: '',
              existingUrl: blog.featuredImage,
              existingPublicId: blog.featuredImagePublicId
            });
          }

          // Set YouTube video if exists
          if (blog.youtubeVideo && blog.youtubeVideo.videoId) {
            setYoutubeVideo({
              url: blog.youtubeVideo.url,
              videoId: blog.youtubeVideo.videoId,
              thumbnail: blog.youtubeVideo.thumbnail,
              error: '',
              existingVideo: blog.youtubeVideo
            });
          }

          // Set thumbnail images - combine existing thumbnails
          if (blog.thumbnailImages && blog.thumbnailImages.length > 0) {
            const existingWithType = blog.thumbnailImages.map((thumb, idx) => ({
              id: `existing_${idx}_${thumb.publicId}`,
              url: thumb.url,
              publicId: thumb.publicId,
              preview: thumb.url,
              uploading: false,
              isNew: false,
              uploadAborted: false
            }));
            setAllThumbnails(existingWithType);
          }
        } else {
          toast.error(data.error || 'Failed to fetch blog');
          router.push('/authorize/all-blogs');
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
        toast.error('Network error. Please try again.');
        router.push('/authorize/all-blogs');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlog();
  }, [blogId, router]);

  // Initialize TipTap editor for main content
  const editor = useEditor({
    extensions: [
      StarterKit,
      TipTapLink.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: formData.content,
    onUpdate: ({ editor }) => {
      setFormData(prev => ({ ...prev, content: editor.getHTML() }));
      if (errors.content) {
        setErrors(prev => ({ ...prev, content: null }));
      }
    },
    immediatelyRender: false,
    editable: true,
  });

  // Sync editor with formData.content
  useEffect(() => {
    if (editor && formData.content && !isLoading) {
      const currentContent = editor.getHTML();
      if (currentContent !== formData.content) {
        editor.commands.setContent(formData.content);
      }
    }
  }, [editor, formData.content, isLoading]);

  // Validate image file
  const validateImageFile = (file) => {
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
    
    if (!allowedExtensions.includes(fileExtension)) {
      return {
        valid: false,
        message: `Invalid format: .${fileExtension}. Allowed: ${allowedExtensions.join(', ')}`
      };
    }

    if (file.size > maxImageSize) {
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
      return {
        valid: false,
        message: `File too large: ${fileSizeMB}MB. Max: 5MB`
      };
    }

    return { valid: true };
  };

  // YouTube URL handler
  const handleYoutubeUrlChange = (e) => {
    const url = e.target.value;
    const validation = validateYoutubeUrl(url);
    
    if (validation.valid && url) {
      const videoId = getYouTubeVideoId(url);
      setYoutubeVideo({
        url,
        videoId,
        thumbnail: getYouTubeThumbnail(videoId),
        error: '',
        existingVideo: null
      });
    } else {
      setYoutubeVideo({
        url,
        videoId: null,
        thumbnail: null,
        error: validation.error || '',
        existingVideo: null
      });
    }
  };

  const removeYoutubeVideo = () => {
    setYoutubeVideo({
      url: '',
      videoId: null,
      thumbnail: null,
      error: '',
      existingVideo: null
    });
  };

  // ========== FEATURED IMAGE HANDLERS ==========
  
  const handleFeaturedImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setFeaturedImage(prev => ({ ...prev, error: validation.message }));
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setFeaturedImage({
      file,
      preview: previewUrl,
      url: null,
      publicId: null,
      uploading: true,
      error: '',
      existingUrl: null,
      existingPublicId: null
    });

    try {
      const { url, publicId } = await uploadToCloudinary(file, 'blogs/featured');
      setFeaturedImage({
        file,
        preview: previewUrl,
        url,
        publicId,
        uploading: false,
        error: '',
        existingUrl: null,
        existingPublicId: null
      });
      toast.success('Featured image uploaded successfully');
    } catch (error) {
      console.error('Upload error:', error);
      setFeaturedImage(prev => ({
        ...prev,
        uploading: false,
        error: 'Failed to upload image'
      }));
      toast.error('Failed to upload featured image');
    }
  };

  const removeFeaturedImage = () => {
    if (featuredImage.preview && featuredImage.preview.startsWith('blob:')) {
      URL.revokeObjectURL(featuredImage.preview);
    }
    setFeaturedImage({ file: null, preview: null, url: null, publicId: null, uploading: false, error: '', existingUrl: null, existingPublicId: null });
    if (featuredImageRef.current) {
      featuredImageRef.current.value = '';
    }
  };

  // ========== THUMBNAIL IMAGES HANDLERS WITH DRAG & DROP ==========
  
  // Move thumbnail for drag and drop
  const moveThumbnail = (fromIndex, toIndex) => {
    const updatedImages = [...allThumbnails];
    const [movedImage] = updatedImages.splice(fromIndex, 1);
    updatedImages.splice(toIndex, 0, movedImage);
    setAllThumbnails(updatedImages);
  };

  const handleThumbnailDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleThumbnailDragOver = (event, index) => {
    event.preventDefault();
    if (allThumbnails[index] && !allThumbnails[index].uploading) {
      setDragOverIndex(index);
    }
  };

  const handleThumbnailDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleThumbnailDrop = (dropIndex) => {
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDragOverIndex(null);
      setDraggedIndex(null);
      return;
    }
    moveThumbnail(draggedIndex, dropIndex);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleThumbnailDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleThumbnailImagesChange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const currentImagesCount = allThumbnails.filter(img => img.url !== null || img.uploading).length;
    const availableSlots = 10 - currentImagesCount;
    
    if (files.length > availableSlots) {
      toast.error(`You can only upload ${availableSlots} more image(s). Maximum 10 images total.`);
      e.target.value = '';
      return;
    }
    
    const validFiles = [];
    const invalidFiles = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validation = validateImageFile(file);
      if (validation.valid) {
        validFiles.push({ file, originalIndex: i });
      } else {
        invalidFiles.push({ index: i + 1, message: validation.message });
        toast.error(`Image ${i + 1}: ${validation.message}`);
      }
    }

    if (validFiles.length === 0) {
      toast.error('No valid images to upload');
      e.target.value = '';
      return;
    }

    const batchId = Date.now();
    const newImagesWithPreview = validFiles.map(({ file }) => ({
      id: `${batchId}_${Math.random().toString(36).substr(2, 9)}`,
      file,
      preview: URL.createObjectURL(file),
      url: null,
      publicId: null,
      uploading: true,
      isNew: true,
      uploadAborted: false,
      uploadBatchId: batchId
    }));
    
    setAllThumbnails(prev => [...prev, ...newImagesWithPreview]);

    // Upload each image
    for (const img of newImagesWithPreview) {
      try {
        const { url, publicId } = await uploadToCloudinary(img.file, 'blogs/thumbnails');
        setAllThumbnails(prev => prev.map(item => 
          item.id === img.id && !item.uploadAborted ? { ...item, url, publicId, uploading: false } : item
        ));
        toast.success('Image uploaded successfully');
      } catch (error) {
        console.error('Upload error:', error);
        setAllThumbnails(prev => prev.filter(item => item.id !== img.id));
        toast.error('Failed to upload one image');
      }
    }

    e.target.value = '';
  };

  const removeThumbnail = (imageId, isNew, publicId) => {
    const imageToRemove = allThumbnails.find(img => img.id === imageId);
    
    // If it's an existing image (not new), mark for deletion
    if (!isNew && publicId) {
      setThumbnailsToDelete(prev => [...prev, publicId]);
    }
    
    // For new images that are still uploading, mark as aborted immediately
    if (isNew && imageToRemove && imageToRemove.uploading) {
      setAllThumbnails(prev => prev.map(img => 
        img.id === imageId ? { ...img, uploadAborted: true, uploading: false } : img
      ));
    } else {
      // Mark as aborted so upload completion doesn't update it
      setAllThumbnails(prev => prev.map(img => 
        img.id === imageId ? { ...img, uploadAborted: true } : img
      ));
    }
    
    // Revoke object URL if it exists (to prevent memory leaks)
    if (imageToRemove && imageToRemove.preview && imageToRemove.preview.startsWith('blob:')) {
      URL.revokeObjectURL(imageToRemove.preview);
    }
    
    // Remove the image from state immediately
    setAllThumbnails(prev => prev.filter(img => img.id !== imageId));
    
    toast.success('Image removed');
  };

  // ========== PARAGRAPH HANDLERS ==========
  
  const handleParagraphUpdate = (index, field, value) => {
    const updatedParagraphs = [...formData.paragraphs];
    updatedParagraphs[index] = { ...updatedParagraphs[index], [field]: value };
    setFormData(prev => ({ ...prev, paragraphs: updatedParagraphs }));
    
    if (errors[`paragraph_${index}_${field}`]) {
      setErrors(prev => ({ ...prev, [`paragraph_${index}_${field}`]: null }));
    }
  };

  const handleParagraphImageUpload = async (index, file) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.message);
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    
    const updatedParagraphs = [...formData.paragraphs];
    updatedParagraphs[index] = {
      ...updatedParagraphs[index],
      imageFile: file,
      imagePreview: previewUrl,
      imageUrl: null,
      imagePublicId: null,
      imageUploading: true
    };
    setFormData(prev => ({ ...prev, paragraphs: updatedParagraphs }));

    try {
      const { url, publicId } = await uploadToCloudinary(file, 'blogs/paragraphs');
      const finalParagraphs = [...formData.paragraphs];
      finalParagraphs[index] = {
        ...finalParagraphs[index],
        imageUrl: url,
        imagePublicId: publicId,
        imageUploading: false
      };
      setFormData(prev => ({ ...prev, paragraphs: finalParagraphs }));
      toast.success('Section image uploaded');
    } catch (error) {
      console.error('Upload error:', error);
      const errorParagraphs = [...formData.paragraphs];
      errorParagraphs[index] = {
        ...errorParagraphs[index],
        imageUploading: false,
        imageError: 'Failed to upload'
      };
      setFormData(prev => ({ ...prev, paragraphs: errorParagraphs }));
      toast.error('Failed to upload image');
    }
  };

  const addParagraph = () => {
    setFormData(prev => ({
      ...prev,
      paragraphs: [
        ...prev.paragraphs,
        {
          header: '',
          description: '',
          imageFile: null,
          imagePreview: null,
          imageUrl: null,
          imagePublicId: null,
          imageUploading: false
        }
      ]
    }));
  };

  const removeParagraph = (index) => {
    const updatedParagraphs = formData.paragraphs.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, paragraphs: updatedParagraphs }));
  };

  // ========== TAGS HANDLERS ==========
  
  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedTag = tagInput.trim().toLowerCase();
    if (trimmedTag && !formData.tags.includes(trimmedTag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, trimmedTag]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // ========== VALIDATION ==========
  
  const validateParagraphs = () => {
    let isValid = true;
    const newErrors = {};

    formData.paragraphs.forEach((paragraph, index) => {
      if (!paragraph.header?.trim()) {
        newErrors[`paragraph_${index}_header`] = 'Header is required';
        isValid = false;
      }
      if (!paragraph.description?.trim() || paragraph.description === '<p></p>') {
        newErrors[`paragraph_${index}_description`] = 'Description is required';
        isValid = false;
      }
    });

    setErrors(prev => ({ ...prev, ...newErrors }));
    return isValid;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.excerpt.trim()) newErrors.excerpt = 'Excerpt is required';
    if (!formData.content || formData.content === '<p></p>') newErrors.content = 'Content is required';
    if (!featuredImage.url && !featuredImage.existingUrl) newErrors.featuredImage = 'Featured image is required';
    if (formData.paragraphs.length === 0) newErrors.paragraphs = 'At least one paragraph section is required';

    setErrors(newErrors);
    
    const isParagraphsValid = validateParagraphs();
    
    return Object.keys(newErrors).length === 0 && isParagraphsValid;
  };

  // ========== FORM SUBMISSION ==========
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (featuredImage.uploading || allThumbnails.some(img => img.uploading)) {
      toast.error('Please wait for all uploads to complete');
      return;
    }

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        toast.error('Please login again');
        router.push('/login');
        return;
      }

      // Process paragraphs with image URLs
      const processedParagraphs = formData.paragraphs
        .filter(p => p.header?.trim() && p.description?.trim())
        .map(p => ({
          header: p.header,
          description: p.description,
          image: p.imageUrl || null
        }));

      // Get featured image URL (new or existing)
      const featuredImageUrl = featuredImage.url || featuredImage.existingUrl;
      const featuredImagePublicId = featuredImage.publicId || featuredImage.existingPublicId;

      // Process YouTube video (new or existing)
      const youtubeVideoData = youtubeVideo.videoId ? {
        url: youtubeVideo.url,
        videoId: youtubeVideo.videoId,
        thumbnail: youtubeVideo.thumbnail
      } : null;

      // Process thumbnail images - only include fully uploaded images not marked for deletion
      const thumbnailsToKeep = allThumbnails
        .filter(img => img.url !== null && !img.uploading && !img.uploadAborted && !thumbnailsToDelete.includes(img.publicId))
        .map(img => ({
          url: img.url,
          publicId: img.publicId
        }));

      const payload = {
        title: formData.title,
        author: formData.author,
        category: formData.category,
        publishDate: formData.publishDate,
        excerpt: formData.excerpt,
        content: formData.content,
        tags: formData.tags,
        featured: formData.featured,
        paragraphs: processedParagraphs,
        metaTitle: formData.metaTitle || '',
        metaDescription: formData.metaDescription || '',
        metaKeywords: formData.metaKeywords || '',
        featuredImageUrl,
        featuredImagePublicId,
        youtubeVideo: youtubeVideoData,
        thumbnailImages: thumbnailsToKeep,
        imagesToDelete: thumbnailsToDelete
      };

      const response = await fetch(`http://localhost:5000/api/blogs/admin/${blogId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Blog post updated successfully!');
        router.push('/authorize/all-blogs');
      } else {
        toast.error(data.error || 'Failed to update blog post');
      }
    } catch (error) {
      console.error('Error updating blog:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#588D94]" />
      </div>
    );
  }

  return (
    <ProtectedRoute pageKey="all_blogs">
    <MantineProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <NextLink 
                  href="/authorize/all-blogs" 
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </NextLink>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-gray-900">Edit Blog Post</h1>
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
                      Admin
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Update your blog post content</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {/* Row 1: Basic Info - 2 Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Left Column - Text Fields */}
              <div className="space-y-6">
                {/* Blog Title */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Blog Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition ${
                      errors.title ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Top Fashion Trends for 2026"
                  />
                  {errors.title && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.title}
                    </p>
                  )}
                </div>

                {/* Author Name - Readonly for admin edit */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      Author Name <span className="text-red-500">*</span>
                    </div>
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    readOnly
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Category and Publish Date */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, category: e.target.value }));
                          if (errors.category) setErrors(prev => ({ ...prev, category: null }));
                        }}
                        className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition ${
                          errors.category ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select category</option>
                        {BLOG_CATEGORIES.map(cat => (
                          <option key={cat.value} value={cat.value}>
                            {cat.icon} {cat.label}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p className="text-xs text-red-600 mt-1">{errors.category}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Publish Date
                        </div>
                      </label>
                      <input
                        type="date"
                        value={formData.publishDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Excerpt */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Excerpt (Short Summary) <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                    rows="4"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition resize-none ${
                      errors.excerpt ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Brief summary of your blog post..."
                  />
                  {errors.excerpt && (
                    <p className="text-xs text-red-600 mt-1">{errors.excerpt}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.excerpt.length}/160 characters recommended
                  </p>
                </div>

                {/* Featured Checkbox and Tags */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                        className="w-4 h-4 text-[#588D94] border-gray-300 rounded focus:ring-[#588D94]"
                      />
                      <span>Mark as Featured Post</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <div className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        Tags
                      </div>
                    </label>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        placeholder="Enter tags (press Enter or comma to add)"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition"
                      />
                      <button
                        type="button"
                        onClick={addTag}
                        className="px-4 py-2 bg-[#588D94] text-white text-sm font-medium rounded-lg hover:bg-[#317781] transition-colors"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 min-h-[40px] p-2 bg-gray-50 rounded-lg border border-gray-200">
                      {formData.tags.length > 0 ? (
                        formData.tags.map(tag => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-200"
                          >
                            #{tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="hover:text-blue-900"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))
                      ) : (
                        <p className="text-sm text-gray-400 w-full text-center py-1">
                          No tags added yet
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Images & Video */}
              <div className="space-y-6">
                {/* Featured Image (Required) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-5 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-[#588D94]" />
                      Featured Image <span className="text-red-500">*</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Main blog image (JPG, PNG, WebP, max 5MB)</p>
                  </div>
                  
                  <div className="p-5">
                    {errors.featuredImage && (
                      <p className="text-xs text-red-600 mb-4 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.featuredImage}
                      </p>
                    )}
                    
                    {featuredImage.preview ? (
                      <div className="relative rounded-lg overflow-hidden border border-gray-200">
                        <img 
                          src={featuredImage.preview} 
                          alt="Featured" 
                          className="w-full h-48 object-cover"
                        />
                        {featuredImage.uploading && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-white animate-spin" />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={removeFeaturedImage}
                          className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                          disabled={featuredImage.uploading}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div 
                        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
                          featuredImage.error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-[#588D94] hover:bg-orange-50'
                        }`}
                        onClick={() => featuredImageRef.current?.click()}
                      >
                        <input 
                          type="file" 
                          ref={featuredImageRef}
                          className="hidden" 
                          accept=".jpg,.jpeg,.png,.webp" 
                          onChange={handleFeaturedImageChange} 
                        />
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${featuredImage.error ? 'text-red-400' : 'text-gray-400'}`} />
                        <p className={`text-sm font-medium ${featuredImage.error ? 'text-red-600' : 'text-gray-600'}`}>
                          Click to upload featured image
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          JPG, PNG, WebP up to 5MB
                        </p>
                      </div>
                    )}
                    
                    {featuredImage.error && (
                      <p className="text-xs text-red-600 mt-2">{featuredImage.error}</p>
                    )}
                  </div>
                </div>

                {/* YouTube Video (Optional) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-5 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Youtube className="w-5 h-5 text-red-600" />
                      YouTube Video (Optional)
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Add or update YouTube video for your blog post</p>
                  </div>
                  
                  <div className="p-5">
                    {/* Show existing video if present */}
                    {youtubeVideo.existingVideo && !youtubeVideo.videoId && (
                      <div className="mb-4">
                        <p className="text-xs font-medium text-gray-600 mb-2">Current video:</p>
                        <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-900">
                          <div className="relative pb-[56.25%] h-0">
                            <iframe
                              src={`https://www.youtube.com/embed/${youtubeVideo.existingVideo.videoId}`}
                              title="YouTube video player"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="absolute top-0 left-0 w-full h-full"
                            ></iframe>
                          </div>
                          <button
                            type="button"
                            onClick={removeYoutubeVideo}
                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* YouTube URL Input */}
                    {!youtubeVideo.videoId && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            YouTube URL
                          </label>
                          <input
                            type="text"
                            value={youtubeVideo.url}
                            onChange={handleYoutubeUrlChange}
                            placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                            className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition ${
                              youtubeVideo.error ? 'border-red-500' : 'border-gray-300'
                            }`}
                          />
                          {youtubeVideo.error && (
                            <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              {youtubeVideo.error}
                            </p>
                          )}
                          {!youtubeVideo.error && youtubeVideo.url && (
                            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                              ✓ Valid YouTube URL
                            </p>
                          )}
                        </div>
                        
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Youtube className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                          <p className="text-sm font-medium text-gray-600">
                            Enter a YouTube URL above to add or replace video
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Supports YouTube links, shorts, and embed URLs
                          </p>
                          <div className="mt-3 text-xs text-gray-400">
                            <p>Examples:</p>
                            <p>• https://www.youtube.com/watch?v=...</p>
                            <p>• https://youtu.be/...</p>
                            <p>• https://www.youtube.com/shorts/...</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Show new video preview */}
                    {youtubeVideo.videoId && (
                      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-900">
                        <div className="relative pb-[56.25%] h-0">
                          <iframe
                            src={`https://www.youtube.com/embed/${youtubeVideo.videoId}`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full"
                          ></iframe>
                        </div>
                        <button
                          type="button"
                          onClick={removeYoutubeVideo}
                          className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Thumbnail Images (Optional) - With Drag & Drop for All Images */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-5 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <ImagePlus className="w-5 h-5 text-[#588D94]" />
                      Thumbnail Images
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Additional images for gallery (max 10 images). Drag to reorder.</p>
                  </div>
                  
                  <div className="p-5">
                    {/* All Thumbnails Grid with Drag & Drop */}
                    {allThumbnails.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-medium text-gray-600 mb-2">
                          Thumbnails ({allThumbnails.length}/10):
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          {allThumbnails.map((image, index) => (
                            <div
                              key={image.id}
                              draggable={!image.uploading}
                              onDragStart={() => !image.uploading && handleThumbnailDragStart(index)}
                              onDragOver={(e) => !image.uploading && handleThumbnailDragOver(e, index)}
                              onDragLeave={handleThumbnailDragLeave}
                              onDrop={() => !image.uploading && handleThumbnailDrop(index)}
                              onDragEnd={handleThumbnailDragEnd}
                              className={`relative rounded-lg overflow-hidden border border-gray-200 aspect-square transition-all duration-200 ${
                                !image.uploading ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
                              } ${
                                draggedIndex === index ? 'opacity-50 scale-95' : ''
                              } ${
                                dragOverIndex === index && draggedIndex !== index && draggedIndex !== null 
                                  ? 'ring-2 ring-[#588D94] ring-offset-2' 
                                  : ''
                              }`}
                            >
                              {/* Drag handle */}
                              {!image.uploading && (
                                <div className="absolute top-1 left-1 bg-black/50 rounded px-1.5 py-0.5 z-10">
                                  <GripVertical className="w-3 h-3 text-white" />
                                </div>
                              )}
                              
                              <img 
                                src={image.preview} 
                                alt="Thumbnail" 
                                className="w-full h-full object-cover"
                              />
                              
                              {/* Uploading overlay for new images */}
                              {image.uploading && (
                                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                                </div>
                              )}
                              
                              {/* Badge for existing vs new */}
                              {!image.isNew && !image.uploading && (
                                <div className="absolute bottom-1 left-1 bg-green-500/80 text-white text-[8px] px-1.5 py-0.5 rounded z-10">
                                  Saved
                                </div>
                              )}
                              
                              {/* Remove button */}
                              <button
                                type="button"
                                onClick={() => removeThumbnail(image.id, image.isNew, image.publicId)}
                                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-20"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Upload Button */}
                    <div 
                      className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center transition-colors cursor-pointer hover:border-[#588D94] hover:bg-orange-50"
                      onClick={() => document.getElementById('thumbnailImages')?.click()}
                    >
                      <input 
                        type="file" 
                        id="thumbnailImages"
                        className="hidden" 
                        accept=".jpg,.jpeg,.png,.webp" 
                        multiple
                        onChange={handleThumbnailImagesChange} 
                      />
                      <Upload className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                      <p className="text-xs text-gray-600">
                        Click to add more thumbnail images
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        You can select multiple images (up to 10 total, max 5MB each)
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        💡 Drag and drop images to reorder
                      </p>
                    </div>

                    {allThumbnails.length > 0 && (
                      <p className="text-xs text-gray-500 mt-3 text-center">
                        {allThumbnails.filter(img => img.url !== null && !img.uploading).length} of 10 images
                        {thumbnailsToDelete.length > 0 && ` (${thumbnailsToDelete.length} marked for deletion)`}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="mb-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#588D94]" />
                    Main Content <span className="text-red-500">*</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">Write your main blog content with rich text formatting</p>
                </div>
                
                <div className="p-5">
                  {errors.content && (
                    <p className="text-xs text-red-600 mb-3 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.content}
                    </p>
                  )}
                  
                  {isMounted && editor && (
                    <div className="border border-gray-300 rounded-lg overflow-hidden">
                      <RichTextEditor editor={editor}>
                        <RichTextEditor.Toolbar>
                          <RichTextEditor.ControlsGroup>
                            <RichTextEditor.Bold />
                            <RichTextEditor.Italic />
                            <RichTextEditor.Underline />
                            <RichTextEditor.Strikethrough />
                          </RichTextEditor.ControlsGroup>
                          <RichTextEditor.ControlsGroup>
                            <RichTextEditor.H1 />
                            <RichTextEditor.H2 />
                            <RichTextEditor.H3 />
                            <RichTextEditor.H4 />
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
                  )}
                </div>
              </div>
            </div>

            {/* Additional Sections */}
            <div className="mb-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#588D94]" />
                    Additional Sections
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Add more sections with header and rich text description
                  </p>
                </div>
                
                <div className="p-5 space-y-6">
                  {formData.paragraphs.map((paragraph, index) => (
                    <ParagraphSection
                      key={index}
                      index={index}
                      paragraph={paragraph}
                      onUpdate={handleParagraphUpdate}
                      onRemove={removeParagraph}
                      onImageUpload={handleParagraphImageUpload}
                      errors={errors}
                      isMounted={isMounted}
                    />
                  ))}

                  <button
                    type="button"
                    onClick={addParagraph}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#588D94] border-2 border-dashed border-[#588D94]/30 rounded-lg hover:bg-orange-50 hover:border-[#588D94] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Section
                  </button>
                </div>
              </div>
            </div>

            {/* SEO Settings */}
            <div className="mb-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#588D94]" />
                    SEO Settings
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">Optimize your blog post for search engines</p>
                </div>
                
                <div className="p-5 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData(prev => ({ ...prev, metaTitle: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition"
                      placeholder="Leave empty to use blog title"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Recommended: 50-60 characters
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Description
                    </label>
                    <textarea
                      value={formData.metaDescription}
                      onChange={(e) => setFormData(prev => ({ ...prev, metaDescription: e.target.value }))}
                      rows="3"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition resize-none"
                      placeholder="Brief description for search engines"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Recommended: 150-160 characters
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Keywords
                    </label>
                    <input
                      type="text"
                      value={formData.metaKeywords}
                      onChange={(e) => setFormData(prev => ({ ...prev, metaKeywords: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588D94] focus:border-transparent outline-none transition"
                      placeholder="fashion, wholesale, clothing, trends (comma separated)"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-6 flex justify-end gap-3">
              <NextLink
                href="/authorize/all-blogs"
                className="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </NextLink>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-3 bg-[#588D94] text-white font-medium rounded-lg hover:bg-[#317781] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Blog Post...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Update Blog Post</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </MantineProvider>
    </ProtectedRoute>
  );
}
