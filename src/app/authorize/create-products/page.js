
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import NextLink from 'next/link';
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
  Package,
  DollarSign,
  Tag,
  Info,
  Star,
  Search,
  Hash,
  Layers,
  Box,
  ChevronDown,
  GripVertical,
  Palette,
  TrendingUp,
  Zap,
  Clock,
  Flame,
  Gift,
  CheckCircle,
  RefreshCw,
  Building2,
  Video,
  Youtube,
  Link as LinkIcon,
  Scan,
  Barcode,
  Sparkles,
  Edit3,
  Eye,
  Type,
  HelpCircle,
  ChevronRight,
  Grid,
  List,
  Circle,
  XCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { MantineProvider } from '@mantine/core';
import { RichTextEditor } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import TiptapLink from '@tiptap/extension-link';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';
import { SketchPicker } from 'react-color';

import '@mantine/tiptap/styles.css';
import '@mantine/core/styles.css';
import MediaLibraryPicker from '@/app/components/MediaLibraryPicker';
import AddAnimeCategoryModal from '@/app/components/AddAnimeCategoryModal';
import ProtectedRoute from '@/app/components/ProtectedRoute';


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Unit options
const UNIT_OPTIONS = [
  { value: 'pcs', label: 'Pieces (pcs)' },
  { value: 'ton', label: 'Ton (ton)' },
  { value: 'other', label: 'Other' }
];

// Variant Type options
const VARIANT_TYPE_OPTIONS = [
  { value: 'color', label: 'Color' },
  { value: 'size', label: 'Size' },
  { value: 'material', label: 'Material' },
  { value: 'style', label: 'Style' },
  { value: 'custom', label: 'Custom' }
];

// Sub Variant Type options
const SUB_VARIANT_TYPE_OPTIONS = [
  { value: 'color', label: 'Color' },
  { value: 'size', label: 'Size' },
  { value: 'material', label: 'Material' },
  { value: 'style', label: 'Style' },
  { value: 'custom', label: 'Custom' }
];

// Color presets
const COLOR_PRESETS = [
  '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF', 
  '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080',
  '#008000', '#FFC0CB', '#A52A2A', '#808080', '#C0C0C0',
  '#4A90E2', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE'
];


// Age group options
const AGE_GROUPS = [
  { value: '', label: 'Not Specified', icon: '📦' },
  { value: '0-2', label: '0-2 years', icon: '👶' },
  { value: '3-5', label: '3-5 years', icon: '🧒' },
  { value: '6-10', label: '6-10 years', icon: '👧' },
  { value: '11-14', label: '11-14 years', icon: '🧑' },
  { value: '14+', label: '14+ years', icon: '🧑' }
];

// Promotion options
const PROMOTION_OPTIONS = [
  { value: 'flash-sale', label: 'Flash Sale', icon: '⚡', color: '#FF6B6B' },
  { value: 'new-arrival', label: 'New Arrival', icon: '⭐', color: '#FFD93D' },
  { value: 'trending', label: 'Trending Now', icon: '🔥', color: '#FF8C42' },
  { value: 'clearance', label: 'Clearance Sale', icon: '💨', color: '#4ECDC4' },
  { value: 'holiday-special', label: 'Holiday Special', icon: '🎄', color: '#2ECC71' },
  { value: 'bundle-deal', label: 'Bundle Deal', icon: '🎁', color: '#9B59B6' },
  { value: 'limited-stock', label: 'Limited Stock', icon: '⚠️', color: '#E74C3C' }
];

// Draft key
const DRAFT_KEY = 'beauty_bucket_product_draft';

// ============================================================
// BARCODE INPUT COMPONENT
// ============================================================
const BarcodeInput = ({ value, onChange, onValidate, disabled = false, error = '', onGenerate, isGenerating = false }) => {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [isScannerMode, setIsScannerMode] = useState(false);
  const [scannedValue, setScannedValue] = useState('');
  const inputRef = useRef(null);
  const scanTimeoutRef = useRef(null);

  const validateBarcode = async (barcodeValue) => {
    if (!barcodeValue || barcodeValue.length < 8) {
      setValidationResult(null);
      return;
    }

    setIsValidating(true);
    try {
      const response = await fetch(`${API_URL}/api/barcodes/validate/${barcodeValue}`);
      const data = await response.json();
      
      if (data.success) {
        setValidationResult(data.data);
        if (onValidate) onValidate(data.data);
      }
    } catch (error) {
      console.error('Validation error:', error);
      setValidationResult({ isValid: false, message: 'Network error' });
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (value) {
        validateBarcode(value);
      } else {
        setValidationResult(null);
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [value]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isScannerMode) return;
      
      if (e.key === 'Enter') {
        if (scannedValue) {
          let cleanBarcode = scannedValue.replace(/[^0-9]/g, '');
          if (cleanBarcode.length > 13) {
            cleanBarcode = cleanBarcode.slice(0, 13);
          }
          onChange({ target: { name: 'barcode', value: cleanBarcode } });
          setScannedValue('');
          setIsScannerMode(false);
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }
      } else {
        if (/[0-9]/.test(e.key)) {
          setScannedValue(prev => prev + e.key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isScannerMode, scannedValue, onChange]);

  const startScannerMode = () => {
    setIsScannerMode(true);
    setScannedValue('');
    toast.info('Scan barcode now...');
    
    scanTimeoutRef.current = setTimeout(() => {
      if (isScannerMode) {
        setIsScannerMode(false);
        toast.info('Scanner mode timeout');
      }
    }, 10000);
  };

  const cancelScannerMode = () => {
    setIsScannerMode(false);
    setScannedValue('');
    if (scanTimeoutRef.current) {
      clearTimeout(scanTimeoutRef.current);
    }
  };

  const getValidationIcon = () => {
    if (isValidating) return <Loader2 className="w-4 h-4 animate-spin text-gray-400" />;
    if (!validationResult) return <Barcode className="w-4 h-4 text-gray-400" />;
    if (validationResult.isValid && (validationResult.status === 'available' || validationResult.status === 'new')) {
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
    return <XCircle className="w-4 h-4 text-red-500" />;
  };

  const getValidationMessage = () => {
    if (!validationResult) return null;
    if (validationResult.isValid) {
      if (validationResult.status === 'new') {
        return <span className="text-green-600 text-xs">✓ New barcode - will be auto-generated</span>;
      }
      if (validationResult.status === 'available') {
        return <span className="text-green-600 text-xs">✓ Barcode available for assignment</span>;
      }
    }
    return <span className="text-red-600 text-xs">{validationResult.message}</span>;
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Barcode <span className="text-gray-400 text-xs">(Optional - 8-13 digits)</span>
      </label>
      
      <div className="flex gap-2">
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            {getValidationIcon()}
          </div>
          
          <input
            ref={inputRef}
            type="text"
            name="barcode"
            value={value || ''}
            onChange={onChange}
            disabled={disabled || isScannerMode}
            placeholder="Enter barcode number, scan, or generate"
            className={`w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${
              error ? 'border-red-500' : validationResult?.isValid === false ? 'border-red-500' : 'border-gray-300'
            }`}
            maxLength="13"
          />
        </div>
        
        {/* Scan Button */}
        <button
          type="button"
          onClick={startScannerMode}
          disabled={isScannerMode}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
        >
          {isScannerMode ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Scan className="w-4 h-4" />
          )}
          Scan
        </button>
        
        {/* Generate Button */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          Generate
        </button>
      </div>
      
      {isScannerMode && (
        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scan className="w-4 h-4 text-blue-500 animate-pulse" />
              <span className="text-sm text-blue-700">Scanner mode active - Scan barcode now</span>
            </div>
            <button
              type="button"
              onClick={cancelScannerMode}
              className="text-xs text-red-600 hover:text-red-700"
            >
              Cancel
            </button>
          </div>
          <p className="text-xs text-blue-600 mt-1">
            Scanning: {scannedValue || 'waiting for barcode...'}
          </p>
        </div>
      )}
      
      {getValidationMessage()}
      
      {error && validationResult?.isValid !== false && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
      
      <p className="text-xs text-gray-500">
        You can either:
        <br />• Click <strong>Generate</strong> to create a unique barcode
        <br />• Click <strong>Scan</strong> and scan a barcode using your USB scanner
        <br />• Enter a barcode manually
        <br />• Leave empty - no barcode will be assigned
      </p>
    </div>
  );
};

// ============================================================
// SKU INPUT COMPONENT
// ============================================================
const SkuInput = ({ value, onChange, error = '' }) => {
  const [isValidating, setIsValidating] = useState(false);
  const [isUnique, setIsUnique] = useState(null);
  const validateTimeoutRef = useRef(null);

  const validateSku = async (skuValue) => {
    if (!skuValue || skuValue.length < 3) {
      setIsUnique(null);
      return;
    }

    setIsValidating(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/products/validate-sku/${skuValue}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setIsUnique(data.data.isUnique);
        if (!data.data.isUnique && onChange) {
          const event = { target: { name: 'skuCode', value: skuValue, validationError: data.data.message } };
          onChange(event);
        }
      }
    } catch (error) {
      console.error('SKU validation error:', error);
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    if (validateTimeoutRef.current) {
      clearTimeout(validateTimeoutRef.current);
    }
    validateTimeoutRef.current = setTimeout(() => {
      if (value) {
        validateSku(value);
      } else {
        setIsUnique(null);
      }
    }, 500);
    
    return () => clearTimeout(validateTimeoutRef.current);
  }, [value]);

  const getValidationIcon = () => {
    if (isValidating) return <Loader2 className="w-4 h-4 animate-spin text-gray-400" />;
    if (!value) return <Hash className="w-4 h-4 text-gray-400" />;
    if (isUnique === true) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (isUnique === false) return <XCircle className="w-4 h-4 text-red-500" />;
    return <Hash className="w-4 h-4 text-gray-400" />;
  };

  const getValidationMessage = () => {
    if (!value) return null;
    if (isValidating) return <span className="text-gray-500 text-xs">Checking availability...</span>;
    if (isUnique === true) return <span className="text-green-600 text-xs">✓ SKU is available</span>;
    if (isUnique === false) return <span className="text-red-600 text-xs">✗ SKU already exists</span>;
    return null;
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        SKU Code <span className="text-gray-400 text-xs">(Optional - Auto-generated if empty)</span>
      </label>
      
      <div className="relative flex-1">
        <div className="absolute left-3 top-1/2 -translate-y-1/2">
          {getValidationIcon()}
        </div>
        
        <input
          type="text"
          name="skuCode"
          value={value || ''}
          onChange={(e) => {
            onChange(e);
          }}
          placeholder="Leave empty for auto-generation"
          className={`w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${
            error ? 'border-red-500' : (isUnique === false ? 'border-red-500' : 'border-gray-300')
          }`}
        />
      </div>
      
      {getValidationMessage()}
      
      {error && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
      
      <p className="text-xs text-gray-500">
        • Leave empty for auto-generation<br />
        • Must be unique across all products<br />
        • Format: letters, numbers, and hyphens only (4-20 characters)
      </p>
    </div>
  );
};

// ============================================================
// COMPONENTS
// ============================================================

// Restore Draft Modal
const RestoreDraftModal = ({ isOpen, onConfirm, onCancel, draftData }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6">
        <div className="flex items-center gap-3 text-amber-600 mb-4">
          <AlertCircle className="w-6 h-6" />
          <h3 className="text-lg font-semibold">Unsaved Draft Found</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-2">
          You have unsaved draft data from your last session.
        </p>
        <p className="text-xs text-gray-500 mb-4">
          Would you like to restore it? If you choose not to restore, the draft will be discarded.
        </p>
        
        {draftData && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs">
            <p className="font-medium text-gray-700 mb-1">Draft preview:</p>
            {draftData.productName && (
              <p className="text-gray-600">Product: {draftData.productName}</p>
            )}
            {draftData.brand && (
              <p className="text-gray-600">Brand: {draftData.brand}</p>
            )}
            <p className="text-gray-500 mt-1">
              Last saved: {new Date().toLocaleString()}
            </p>
          </div>
        )}
        
        <div className="flex items-center justify-end gap-3 mt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Discard Draft
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors"
          >
            Restore Draft
          </button>
        </div>
      </div>
    </div>
  );
};

// Add Brand Modal
const AddBrandModal = ({ isOpen, onClose, onBrandAdded }) => {
  const [brandName, setBrandName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!brandName.trim()) {
      toast.error('Please enter a brand name');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_URL}/api/brands`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: brandName.trim()
        })
      });

      const data = await response.json();
      
      if (data.success) {
        toast.success('Brand added successfully');
        setBrandName('');
        onBrandAdded(data.data);
        onClose();
      } else {
        toast.error(data.error || 'Failed to add brand');
      }
    } catch (error) {
      console.error('Error adding brand:', error);
      toast.error('Failed to add brand');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-black" />
            Add New Brand
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g., Apple, Samsung, Sony"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              autoFocus
            />
            <p className="text-xs text-gray-400 mt-1">Enter the brand name (e.g., Apple, Samsung, Sony)</p>
          </div>
          
          <div className="flex gap-3 mt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Add Brand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Tag Modal
const AddTagModal = ({ isOpen, onClose, onTagAdded }) => {
  const [tagName, setTagName] = useState('');
  const [tagImage, setTagImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const uploadTagImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation');
    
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
        return data.secure_url;
      } else {
        throw new Error(data.error?.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw error;
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid format. Allowed: JPG, PNG, WebP');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File too large. Max: 5MB');
      return;
    }

    setIsUploading(true);
    try {
      const url = await uploadTagImage(file);
      setTagImage(url);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = () => {
    setTagImage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!tagName.trim()) {
      toast.error('Please enter a tag name');
      return;
    }

    if (!tagImage) {
      toast.error('Please upload a tag image');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_URL}/api/tags`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: tagName.trim(),
          image: tagImage
        })
      });

      const data = await response.json();
      
      if (data.success) {
        toast.success('Tag added successfully');
        setTagName('');
        setTagImage('');
        onTagAdded(data.data);
        onClose();
      } else {
        toast.error(data.error || 'Failed to add tag');
      }
    } catch (error) {
      console.error('Error adding tag:', error);
      toast.error('Failed to add tag');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Tag className="w-5 h-5 text-black" />
            Add New Tag
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tag Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              placeholder="e.g., Best Seller, New Arrival, Trending"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              autoFocus
            />
            <p className="text-xs text-gray-400 mt-1">Enter a unique tag name for categorizing products</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tag Image <span className="text-red-500">*</span>
            </label>
            
            {tagImage ? (
              <div className="relative inline-block">
                <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-pink-500/30 bg-gray-100">
                  <img 
                    src={tagImage} 
                    alt={tagName || 'Tag'} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '';
                      e.target.alt = 'No image';
                    }}
                  />
                </div>
                {isUploading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleRemoveImage}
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
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-black transition-colors text-sm disabled:opacity-50"
                >
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {isUploading ? 'Uploading...' : 'Upload Image'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                />
                <span className="text-xs text-gray-400">JPG, PNG, WebP (max 5MB)</span>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-1">Recommended: Square image, 100x100px</p>
          </div>
          
          <div className="flex gap-3 mt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !tagImage}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Add Tag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ADD-ONES SECTION COMPONENT
// ============================================================
const AddOnesSection = ({ 
  addOnes, 
  onAddProduct, 
  onRemoveProduct,
  maxProducts = 5 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchTimeoutRef = useRef(null);

  const searchProducts = async (query) => {
    if (!query.trim() || query.length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `${API_URL}/api/products?search=${encodeURIComponent(query)}&limit=10`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      const data = await response.json();
      
      if (data.success) {
        const filtered = data.data.filter(
          product => !addOnes.some(rp => rp._id === product._id)
        );
        setSearchResults(filtered);
        setShowResults(true);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to search products');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    searchTimeoutRef.current = setTimeout(() => {
      searchProducts(value);
    }, 500);
  };

  const handleAddProduct = (product) => {
    if (addOnes.length >= maxProducts) {
      toast.error(`Maximum ${maxProducts} add-ones allowed`);
      return;
    }
    onAddProduct(product);
    setSearchTerm('');
    setSearchResults([]);
    setShowResults(false);
    toast.success(`"${product.productName}" added as add-on`);
  };

  const handleRemoveProduct = (productId) => {
    onRemoveProduct(productId);
    toast.success('Add-on removed');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-black/20">
      <div className="p-5 border-b border-black/20">
        <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-black" />
          Add-Ones <span className="text-gray-400 text-xs">(Optional, Max {maxProducts})</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">Search and add products that can be purchased as add-ons with this product</p>
      </div>
      <div className="p-5">
        {/* Search Input */}
        <div className="relative mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search products by name, SKU, or brand..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              disabled={addOnes.length >= maxProducts}
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black animate-spin" />
            )}
          </div>
          
          {/* Search Results Dropdown */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {searchResults.map(product => (
                <div
                  key={product._id}
                  onClick={() => handleAddProduct(product)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition-colors text-left border-b border-gray-100 last:border-0 cursor-pointer"
                >
                  {product.images && product.images.length > 0 ? (
                    <img 
                      src={product.images[0].url} 
                      alt={product.productName}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Package className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{product.productName}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>৳{product.regularPrice}</span>
                      {product.brand && <span>• {product.brand}</span>}
                      {product.skuCode && <span>• {product.skuCode}</span>}
                    </div>
                  </div>
                  <div className="p-1 text-black hover:bg-pink-100 rounded">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {showResults && searchResults.length === 0 && searchTerm.length >= 2 && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center">
              <p className="text-sm text-gray-500">No products found matching "{searchTerm}"</p>
            </div>
          )}
        </div>

        {/* Add-Ones List */}
        {addOnes.length > 0 ? (
          <div className="space-y-2">
            {addOnes.map((product, index) => (
              <div 
                key={product._id || index}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-black/40 transition-colors"
              >
                {product.images && product.images.length > 0 ? (
                  <img 
                    src={product.images[0].url} 
                    alt={product.productName}
                    className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.productName}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>৳{product.regularPrice}</span>
                    {product.brand && <span>• {product.brand}</span>}
                    {product.skuCode && <span>• {product.skuCode}</span>}
                    <span className="text-gray-400">• Added as add-on</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveProduct(product._id)}
                  className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <LinkIcon className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">No add-ones added yet</p>
            <p className="text-xs text-gray-400 mt-1">Search and add up to {maxProducts} add-on products</p>
          </div>
        )}
        
        {addOnes.length > 0 && (
          <p className="text-xs text-gray-400 mt-3 text-center">
            {addOnes.length} of {maxProducts} add-ones added
          </p>
        )}
      </div>
    </div>
  );
};

// ============================================================
// ADDITIONAL POINTS SECTION COMPONENT
// ============================================================
const getDefaultAdditionalPoints = () => [
  {
    id: 'default-exchange',
    icon: '🔄',
    title: 'সহজ এক্সচেঞ্জ সুবিধা',
    details: 'পণ্যে কোনো সমস্যা থাকলে আনবক্সিং ভিডিও দেখিয়ে সহজেই এক্সচেঞ্জ করুন।',
    url: '/terms',
  },
  {
    id: 'default-delivery',
    icon: '🚚',
    title: 'দ্রুত ও নির্ভরযোগ্য ডেলিভারি',
    details: 'ঢাকায় ১–২ দিন এবং ঢাকার বাইরে ২–৪ দিনের মধ্যে ডেলিভারি।',
    url: '',
  },
  {
    id: 'default-cod',
    icon: '💵',
    title: 'ক্যাশ অন ডেলিভারি',
    details: 'পণ্য হাতে পেয়ে তারপর পেমেন্ট করুন।',
    url: '',
  },
];

const createEmptyAdminReview = () => ({
  reviewerName: '', reviewerEmail: '', relationship: '', profilePhoto: '',
  isVerifiedPurchase: false, rating: 5, title: '', comment: '',
  images: [], video: null, isActive: true, isFeatured: false,
});

const AdditionalPointsSection = ({ points, onChange }) => {
  const addPoint = () => {
    onChange([
      ...points,
      {
        id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        icon: '',
        title: '',
        details: '',
        url: ''
      }
    ]);
  };

  const updatePoint = (index, field, value) => {
    const updated = [...points];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removePoint = (index) => {
    onChange(points.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-black/20">
      <div className="p-5 border-b border-black/20 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
            <Info className="w-5 h-5 text-black" />
            Additional Points <span className="text-gray-400 text-xs">(Optional)</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Add highlight points, features, or selling points for this product
          </p>
        </div>
        <button
          type="button"
          onClick={addPoint}
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-black/80 transition-colors text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Point
        </button>
      </div>

      <div className="p-5 space-y-3">
        {points.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <Info className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">No additional points added yet</p>
            <p className="text-xs text-gray-400 mt-1">
              Click "Add Point" to add highlights like "Free Shipping", "1 Year Warranty", etc.
            </p>
          </div>
        ) : (
          points.map((point, index) => (
            <div
              key={point.id || index}
              className="border border-gray-200 rounded-lg p-4 bg-gray-50/50 hover:border-black/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-500">Point #{index + 1}</span>
                <button
                  type="button"
                  onClick={() => removePoint(index)}
                  className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Icon field */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Icon <span className="text-gray-400">(emoji, SVG, or icon text)</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg border border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
                      {point.icon ? (
                        point.icon.trim().startsWith('<svg') ? (
                          <div
                            className="w-full h-full flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6"
                            dangerouslySetInnerHTML={{ __html: point.icon }}
                          />
                        ) : (
                          <span className="text-lg">{point.icon}</span>
                        )
                      ) : (
                        <ImageIcon className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                    <input
                      type="text"
                      value={point.icon}
                      onChange={(e) => updatePoint(index, 'icon', e.target.value)}
                      placeholder="🚚 or <svg>...</svg>"
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition font-mono"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Paste an emoji or SVG code
                  </p>
                </div>

                {/* Title field (required) */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={point.title}
                    onChange={(e) => updatePoint(index, 'title', e.target.value)}
                    placeholder="e.g., Free Shipping"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${
                      !point.title.trim() ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>

                {/* Details field */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Details / Short Description <span className="text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                    value={point.details}
                    onChange={(e) => updatePoint(index, 'details', e.target.value)}
                    rows={2}
                    placeholder="e.g., Free delivery on orders over ৳500 within Dhaka city"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                {/* URL field */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    URL <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={point.url}
                    onChange={(e) => updatePoint(index, 'url', e.target.value)}
                    placeholder="/terms or https://example.com/terms"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  />
                </div>
              </div>
            </div>
          ))
        )}

        {points.length > 0 && (
          <p className="text-xs text-gray-400 text-center">
            {points.length} point(s) added
          </p>
        )}
      </div>
    </div>
  );
};

// ============================================================
// VARIANT COLOR PICKER COMPONENT
// ============================================================
const VariantColorPicker = ({ color, onChange, onRemove }) => {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        <div 
          className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer hover:border-black transition-colors flex-shrink-0"
          style={{ backgroundColor: color }}
          onClick={() => setShowPicker(!showPicker)}
        />
        <input
          type="text"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition font-mono"
          placeholder="#000000"
        />
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showPicker && (
        <div ref={pickerRef} className="absolute right-0 mt-2 z-50">
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3">
            <div className="flex flex-wrap gap-2 max-w-[240px]">
              {COLOR_PRESETS.map(preset => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    onChange(preset);
                    setShowPicker(false);
                  }}
                  className={`w-8 h-8 rounded-full border-2 hover:scale-110 transition-transform ${
                    color === preset ? 'border-black ring-2 ring-black ring-offset-2' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: preset }}
                />
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-10 rounded border border-gray-200 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// SUB VARIANT COMPONENT
// ============================================================
const SubVariantItem = ({ 
  subVariant, 
  index, 
  variantIndex, 
  onUpdate, 
  onRemove,
  isAdminOrSuperAdmin,
  defaultPackagingCost,
  defaultDeliveryCost,
  expandedSubVariant,
  setExpandedSubVariant
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const [subVariantImages, setSubVariantImages] = useState(subVariant.images || [null, null, null, null]);
  const [subVariantImagePreviews, setSubVariantImagePreviews] = useState(subVariant.imagePreviews || [null, null, null, null]);
  const [showColorPicker, setShowColorPicker] = useState(!!subVariant.color);

  const isExpanded = expandedSubVariant === index;

  const calculateCost = (buyingPrice, packagingCost, deliveryCost) => {
    const bp = parseFloat(buyingPrice) || 0;
    const pc = parseFloat(packagingCost) || 0;
    const dc = parseFloat(deliveryCost) || 0;
    return bp + pc + dc;
  };

  const getFilledCount = (images) => {
    return (images || []).filter(Boolean).length;
  };

  const validateImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    const maxSize = 5 * 1024 * 1024;
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, message: 'Invalid format. Allowed: JPG, PNG, WebP, GIF' };
    }
    if (file.size > maxSize) {
      return { valid: false, message: 'File too large. Max: 5MB' };
    }
    return { valid: true };
  };

  const uploadMultipleVariantImages = async (files) => {
    const uploadedUrls = [];
    const uploadedPreviews = [];

    for (const file of files) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(`${file.name}: ${validation.message}`);
        continue;
      }

      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation');
        
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        );
        
        const data = await response.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
          uploadedPreviews.push(data.secure_url);
        } else {
          throw new Error(data.error?.message || 'Upload failed');
        }
      } catch (error) {
        console.error('Upload error:', error);
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    return { uploadedUrls, uploadedPreviews };
  };

  const updateField = (field, value) => {
    const updated = { ...subVariant, [field]: value };
    if (['buyingPrice', 'packagingCost', 'deliveryCost'].includes(field)) {
      updated.costPerItem = calculateCost(
        field === 'buyingPrice' ? value : subVariant.buyingPrice,
        field === 'packagingCost' ? value : subVariant.packagingCost,
        field === 'deliveryCost' ? value : subVariant.deliveryCost
      );
    }
    onUpdate(index, updated);
  };

  const handleMultipleImageSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const emptySlots = subVariantImages.reduce((acc, v, i) => (v == null ? [...acc, i] : acc), []);
    
    if (files.length > emptySlots.length) {
      toast.error(`You can only upload ${emptySlots.length} more image(s). Maximum 4 images total.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const { uploadedUrls, uploadedPreviews } = await uploadMultipleVariantImages(files);
      
      const updatedImages = [...subVariantImages];
      const updatedPreviews = [...subVariantImagePreviews];
      
      uploadedUrls.forEach((url, i) => {
        updatedImages[emptySlots[i]] = url;
      });
      uploadedPreviews.forEach((url, i) => {
        updatedPreviews[emptySlots[i]] = url;
      });
      
      setSubVariantImages(updatedImages);
      setSubVariantImagePreviews(updatedPreviews);
      
      const updated = { ...subVariant, images: updatedImages, imagePreviews: updatedPreviews };
      onUpdate(index, updated);
      
      toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (slotIdx) => {
    const updatedImages = [...subVariantImages];
    const updatedPreviews = [...subVariantImagePreviews];
    
    if (updatedPreviews[slotIdx]?.startsWith('blob:')) {
      URL.revokeObjectURL(updatedPreviews[slotIdx]);
    }
    
    updatedImages[slotIdx] = null;
    updatedPreviews[slotIdx] = null;
    
    setSubVariantImages(updatedImages);
    setSubVariantImagePreviews(updatedPreviews);
    
    const updated = { ...subVariant, images: updatedImages, imagePreviews: updatedPreviews };
    onUpdate(index, updated);
  };

  const toggleExpand = () => {
    setExpandedSubVariant(isExpanded ? null : index);
  };

  const toggleColorPicker = () => {
    if (showColorPicker) {
      updateField('color', '');
      setShowColorPicker(false);
    } else {
      setShowColorPicker(true);
      if (!subVariant.color) {
        updateField('color', '#000000');
      }
    }
  };

  return (
    <div className="border border-black/30 rounded-lg overflow-hidden bg-pink-50/30">
      {/* Sub Variant Header */}
      <div 
        className="flex items-center justify-between p-3 cursor-pointer hover:bg-pink-50 transition-colors"
        onClick={toggleExpand}
      >
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            {subVariantImagePreviews && subVariantImagePreviews[0] ? (
              <img 
                src={subVariantImagePreviews[0]} 
                alt={subVariant.name} 
                className="w-10 h-10 rounded-lg object-cover border border-gray-200"
              />
            ) : subVariant.color ? (
              <div 
                className="w-10 h-10 rounded-lg border-2 border-gray-200"
                style={{ backgroundColor: subVariant.color }}
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                <Package className="w-5 h-5 text-gray-400" />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium text-sm text-gray-900">{subVariant.name || 'Untitled Sub Variant'}</p>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span>৳{subVariant.regularPrice || 0}</span>
              {subVariant.discountPrice > 0 && (
                <span className="text-green-600">৳{subVariant.discountPrice}</span>
              )}
              <span className="text-gray-400">Stock: {subVariant.stockQuantity || 0}</span>
              <span className="text-gray-400">Images: {getFilledCount(subVariantImages)}/4</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {/* Sub Variant Details - Expanded */}
      {isExpanded && (
        <div className="p-4 border-t border-black/20 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Sub Variant Name *</label>
              <input
                type="text"
                value={subVariant.name || ''}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="e.g., Red, Large, Cotton"
              />
            </div>

            {/* Color Section with Add/Remove Color Button */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-gray-700">Color</label>
                <button
                  type="button"
                  onClick={toggleColorPicker}
                  className="text-xs text-black hover:text-black font-medium flex items-center gap-1"
                >
                  {showColorPicker ? (
                    <>
                      <X className="w-3 h-3" />
                      Remove Color
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" />
                      Add Color
                    </>
                  )}
                </button>
              </div>
              {showColorPicker && (
                <VariantColorPicker
                  color={subVariant.color || '#000000'}
                  onChange={(color) => updateField('color', color)}
                  onRemove={() => {}}
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Regular Price (৳) *</label>
              <input
                type="number"
                value={subVariant.regularPrice || ''}
                onChange={(e) => updateField('regularPrice', e.target.value)}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400">(Optional)</span></label>
              <input
                type="number"
                value={subVariant.discountPrice || ''}
                onChange={(e) => updateField('discountPrice', e.target.value)}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Stock Quantity *</label>
              <input
                type="number"
                value={subVariant.stockQuantity || ''}
                onChange={(e) => updateField('stockQuantity', e.target.value)}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="0"
              />
            </div>

            {isAdminOrSuperAdmin && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span></label>
                <input
                  type="number"
                  value={subVariant.buyingPrice || ''}
                  onChange={(e) => updateField('buyingPrice', e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="0"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Packaging Cost (৳) <span className="text-gray-400">(Optional)</span></label>
              <input
                type="number"
                value={subVariant.packagingCost || ''}
                onChange={(e) => updateField('packagingCost', e.target.value)}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder={defaultPackagingCost || '0'}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Cost (৳) <span className="text-gray-400">(Optional)</span></label>
              <input
                type="number"
                value={subVariant.deliveryCost || ''}
                onChange={(e) => updateField('deliveryCost', e.target.value)}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder={defaultDeliveryCost || '0'}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Cost Per Item (Auto-calculated)</label>
              <input
                type="text"
                value={subVariant.costPerItem || 0}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-700"
                readOnly
                disabled
              />
            </div>

            {/* Sub Variant Images */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-medium text-gray-700">Sub Variant Images <span className="text-gray-400">(Max 4)</span></label>
                {getFilledCount(subVariantImages) < 4 && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="text-xs text-black hover:text-black font-medium flex items-center gap-1 disabled:opacity-50"
                  >
                    {isUploading ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Upload className="w-3 h-3" />
                    )}
                    {isUploading ? 'Uploading...' : 'Add Images'}
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((slotIdx) => {
                  const imageUrl = subVariantImagePreviews && subVariantImagePreviews[slotIdx];
                  
                  return (
                    <div
                      key={slotIdx}
                      className={`border-2 border-dashed rounded-lg p-2 text-center h-28 flex flex-col items-center justify-center transition-colors ${
                        imageUrl 
                          ? 'border-gray-200 bg-gray-100' 
                          : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'
                      }`}
                    >
                      {imageUrl ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={imageUrl} 
                            alt={`Sub variant ${slotIdx + 1}`} 
                            className="w-full h-full object-contain pointer-events-none select-none"
                            draggable="false"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(slotIdx)}
                            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-[10px] rounded">
                            {slotIdx + 1}
                          </span>
                        </div>
                      ) : (
                        <>
                          <ImageIcon className="w-6 h-6 text-gray-400" />
                          <p className="text-[10px] text-gray-400 mt-1">Empty</p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                multiple
                className="hidden"
                onChange={handleMultipleImageSelect}
                disabled={isUploading}
              />
              <p className="text-xs text-gray-400 mt-1">Select multiple images at once (up to 4 total)</p>
              {getFilledCount(subVariantImages) > 0 && (
                <p className="text-xs text-black mt-1">{getFilledCount(subVariantImages)} of 4 images uploaded</p>
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="text-xs text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              Remove Sub Variant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// VARIANT TYPE SECTION COMPONENT
// ============================================================
const VariantTypeSection = ({ 
  variantType, 
  onVariantTypeChange, 
  variants, 
  onVariantsChange,
  onRemoveType,
  defaultPackagingCost,
  defaultDeliveryCost,
  isAdminOrSuperAdmin
}) => {
  const [showAddVariant, setShowAddVariant] = useState(false);
  const [showAddSubVariant, setShowAddSubVariant] = useState(null);
  const [newVariantName, setNewVariantName] = useState('');
  const [newVariantColor, setNewVariantColor] = useState('#000000');
  const [newVariantPrice, setNewVariantPrice] = useState('');
  const [newVariantDiscountPrice, setNewVariantDiscountPrice] = useState('');
  const [newVariantBuyingPrice, setNewVariantBuyingPrice] = useState('');
  const [newVariantPackagingCost, setNewVariantPackagingCost] = useState(defaultPackagingCost || '');
  const [newVariantDeliveryCost, setNewVariantDeliveryCost] = useState(defaultDeliveryCost || '');
  const [newVariantStock, setNewVariantStock] = useState('');
  const [newVariantImages, setNewVariantImages] = useState([null, null, null, null]);
  const [newVariantImagePreviews, setNewVariantImagePreviews] = useState([null, null, null, null]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const [expandedVariant, setExpandedVariant] = useState(null);
  const [expandedSubVariant, setExpandedSubVariant] = useState(null);
  
  const [newVariantSubVariants, setNewVariantSubVariants] = useState([]);
  const [showAddSubVariantInForm, setShowAddSubVariantInForm] = useState(false);
  
  const [newSubVariant, setNewSubVariant] = useState({
    name: '',
    color: '',
    regularPrice: '',
    discountPrice: '',
    stockQuantity: '',
    buyingPrice: '',
    packagingCost: defaultPackagingCost || '',
    deliveryCost: defaultDeliveryCost || '',
    costPerItem: 0,
    images: [null, null, null, null],
    imagePreviews: [null, null, null, null]
  });
  const [isSubVariantUploading, setIsSubVariantUploading] = useState(false);
  const subVariantFileInputRef = useRef(null);

  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverItem, setDragOverItem] = useState(null);

  const calculateVariantCost = (buyingPrice, packagingCost, deliveryCost) => {
    const bp = parseFloat(buyingPrice) || 0;
    const pc = parseFloat(packagingCost) || 0;
    const dc = parseFloat(deliveryCost) || 0;
    return bp + pc + dc;
  };

  const getFilledCount = (images) => {
    return (images || []).filter(Boolean).length;
  };

  const addSubVariantToForm = () => {
    if (!newSubVariant.name.trim()) {
      toast.error('Please enter a sub variant name');
      return;
    }

    const subVariantToAdd = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: newSubVariant.name || '',
      color: newSubVariant.color || '',
      regularPrice: newSubVariant.regularPrice || '',
      discountPrice: newSubVariant.discountPrice || '',
      stockQuantity: newSubVariant.stockQuantity || '',
      buyingPrice: newSubVariant.buyingPrice || '',
      packagingCost: newSubVariant.packagingCost || '',
      deliveryCost: newSubVariant.deliveryCost || '',
      costPerItem: calculateVariantCost(
        newSubVariant.buyingPrice,
        newSubVariant.packagingCost,
        newSubVariant.deliveryCost
      ),
      images: [...newSubVariant.images],
      imagePreviews: [...newSubVariant.imagePreviews]
    };

    setNewVariantSubVariants([...newVariantSubVariants, subVariantToAdd]);
    setExpandedSubVariant(newVariantSubVariants.length);

    setNewSubVariant({
      name: '',
      color: '',
      regularPrice: '',
      discountPrice: '',
      stockQuantity: '',
      buyingPrice: '',
      packagingCost: defaultPackagingCost || '',
      deliveryCost: defaultDeliveryCost || '',
      costPerItem: 0,
      images: [null, null, null, null],
      imagePreviews: [null, null, null, null]
    });
    setShowAddSubVariantInForm(false);
    toast.success('Sub variant added to variant');
  };

  const removeSubVariantFromForm = (index) => {
    const updated = newVariantSubVariants.filter((_, i) => i !== index);
    setNewVariantSubVariants(updated);
    toast.success('Sub variant removed');
  };

  const handleSubVariantImageSelectForForm = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const emptySlots = newSubVariant.images.reduce((acc, v, i) => (v == null ? [...acc, i] : acc), []);
    
    if (files.length > emptySlots.length) {
      toast.error(`You can only upload ${emptySlots.length} more image(s). Maximum 4 images total.`);
      if (subVariantFileInputRef.current) subVariantFileInputRef.current.value = '';
      return;
    }

    setIsSubVariantUploading(true);
    try {
      const { uploadedUrls, uploadedPreviews } = await uploadMultipleVariantImages(files);
      
      const updatedImages = [...newSubVariant.images];
      const updatedPreviews = [...newSubVariant.imagePreviews];
      
      uploadedUrls.forEach((url, i) => {
        updatedImages[emptySlots[i]] = url;
      });
      uploadedPreviews.forEach((url, i) => {
        updatedPreviews[emptySlots[i]] = url;
      });
      
      setNewSubVariant(prev => ({
        ...prev,
        images: updatedImages,
        imagePreviews: updatedPreviews
      }));
      
      toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsSubVariantUploading(false);
      if (subVariantFileInputRef.current) subVariantFileInputRef.current.value = '';
    }
  };

  const removeSubVariantImageFromForm = (slotIdx) => {
    const updatedImages = [...newSubVariant.images];
    const updatedPreviews = [...newSubVariant.imagePreviews];
    
    if (updatedPreviews[slotIdx]?.startsWith('blob:')) {
      URL.revokeObjectURL(updatedPreviews[slotIdx]);
    }
    
    updatedImages[slotIdx] = null;
    updatedPreviews[slotIdx] = null;
    
    setNewSubVariant(prev => ({
      ...prev,
      images: updatedImages,
      imagePreviews: updatedPreviews
    }));
  };

  const addSubVariant = (variantIndex) => {
    if (!newSubVariant.name.trim()) {
      toast.error('Please enter a sub variant name');
      return;
    }

    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[variantIndex] };
    
    if (!variant.subVariants) {
      variant.subVariants = [];
    }

    const subVariantToAdd = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: newSubVariant.name || '',
      color: newSubVariant.color || '',
      regularPrice: newSubVariant.regularPrice || '',
      discountPrice: newSubVariant.discountPrice || '',
      stockQuantity: newSubVariant.stockQuantity || '',
      buyingPrice: newSubVariant.buyingPrice || '',
      packagingCost: newSubVariant.packagingCost || '',
      deliveryCost: newSubVariant.deliveryCost || '',
      costPerItem: calculateVariantCost(
        newSubVariant.buyingPrice,
        newSubVariant.packagingCost,
        newSubVariant.deliveryCost
      ),
      images: [...newSubVariant.images],
      imagePreviews: [...newSubVariant.imagePreviews]
    };

    const newIndex = variant.subVariants.length;
    variant.subVariants.push(subVariantToAdd);
    updatedVariants[variantIndex] = variant;
    onVariantsChange(updatedVariants);
    setExpandedSubVariant(newIndex);

    setNewSubVariant({
      name: '',
      color: '',
      regularPrice: '',
      discountPrice: '',
      stockQuantity: '',
      buyingPrice: '',
      packagingCost: defaultPackagingCost || '',
      deliveryCost: defaultDeliveryCost || '',
      costPerItem: 0,
      images: [null, null, null, null],
      imagePreviews: [null, null, null, null]
    });
    setShowAddSubVariant(null);
    toast.success('Sub variant added successfully');
  };

  const updateSubVariant = (variantIndex, subVariantIndex, updatedSubVariant) => {
    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[variantIndex] };
    
    if (!variant.subVariants) {
      variant.subVariants = [];
    }
    
    if (subVariantIndex >= variant.subVariants.length) {
      variant.subVariants.push(updatedSubVariant);
    } else {
      variant.subVariants[subVariantIndex] = updatedSubVariant;
    }
    
    updatedVariants[variantIndex] = variant;
    onVariantsChange(updatedVariants);
  };

  const removeSubVariant = (variantIndex, subVariantIndex) => {
    if (!confirm('Remove this sub variant?')) return;
    
    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[variantIndex] };
    variant.subVariants.splice(subVariantIndex, 1);
    updatedVariants[variantIndex] = variant;
    onVariantsChange(updatedVariants);
    toast.success('Sub variant removed');
  };

  const validateImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    const maxSize = 5 * 1024 * 1024;
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, message: 'Invalid format. Allowed: JPG, PNG, WebP, GIF' };
    }
    if (file.size > maxSize) {
      return { valid: false, message: 'File too large. Max: 5MB' };
    }
    return { valid: true };
  };

  const uploadMultipleVariantImages = async (files) => {
    const uploadedUrls = [];
    const uploadedPreviews = [];

    for (const file of files) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(`${file.name}: ${validation.message}`);
        continue;
      }

      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation');
        
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        );
        
        const data = await response.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
          uploadedPreviews.push(data.secure_url);
        } else {
          throw new Error(data.error?.message || 'Upload failed');
        }
      } catch (error) {
        console.error('Upload error:', error);
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    return { uploadedUrls, uploadedPreviews };
  };

  const handleMultipleImageSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const emptySlots = newVariantImages.reduce((acc, v, i) => (v == null ? [...acc, i] : acc), []);
    
    if (files.length > emptySlots.length) {
      toast.error(`You can only upload ${emptySlots.length} more image(s). Maximum 4 images total.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const { uploadedUrls, uploadedPreviews } = await uploadMultipleVariantImages(files);
      
      const updatedImages = [...newVariantImages];
      const updatedPreviews = [...newVariantImagePreviews];
      
      uploadedUrls.forEach((url, i) => {
        updatedImages[emptySlots[i]] = url;
      });
      uploadedPreviews.forEach((url, i) => {
        updatedPreviews[emptySlots[i]] = url;
      });
      
      setNewVariantImages(updatedImages);
      setNewVariantImagePreviews(updatedPreviews);
      
      toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeNewVariantImage = (index) => {
    const updatedImages = [...newVariantImages];
    const updatedPreviews = [...newVariantImagePreviews];
    
    if (updatedPreviews[index]?.startsWith('blob:')) {
      URL.revokeObjectURL(updatedPreviews[index]);
    }
    
    updatedImages[index] = null;
    updatedPreviews[index] = null;
    
    setNewVariantImages(updatedImages);
    setNewVariantImagePreviews(updatedPreviews);
  };

  const moveVariantImage = (variantIndex, fromIndex, toIndex) => {
    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[variantIndex] };

    const images = [...(variant.images || [null, null, null, null])];
    const imagePreviews = [...(variant.imagePreviews || [null, null, null, null])];

    const [movedImage] = images.splice(fromIndex, 1);
    images.splice(toIndex, 0, movedImage);

    const [movedPreview] = imagePreviews.splice(fromIndex, 1);
    imagePreviews.splice(toIndex, 0, movedPreview);

    variant.images = images;
    variant.imagePreviews = imagePreviews;
    updatedVariants[variantIndex] = variant;
    onVariantsChange(updatedVariants);
  };

  const handleDragStart = (e, variantIndex, imageIndex) => {
    e.stopPropagation();
    const variant = variants[variantIndex];
    if (variant.imagePreviews && variant.imagePreviews[imageIndex]) {
      setDraggedItem({ variantIndex, imageIndex });
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', `${variantIndex}-${imageIndex}`);
      e.dataTransfer.dropEffect = 'move';
    } else {
      e.preventDefault();
    }
  };

  const handleDragOver = (e, variantIndex, imageIndex) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    
    if (draggedItem) {
      const { variantIndex: srcV, imageIndex: srcI } = draggedItem;
      if (srcV === variantIndex && srcI !== imageIndex) {
        setDragOverItem({ variantIndex, imageIndex });
      }
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverItem(null);
  };

  const handleDrop = (e, targetVariantIndex, targetImageIndex) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedItem) {
      setDragOverItem(null);
      return;
    }

    const { variantIndex: srcV, imageIndex: srcI } = draggedItem;

    if (srcV !== targetVariantIndex || srcI === targetImageIndex) {
      setDraggedItem(null);
      setDragOverItem(null);
      return;
    }

    moveVariantImage(targetVariantIndex, srcI, targetImageIndex);
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const handleDragEnd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const handleAddVariant = async () => {
    if (!newVariantName.trim()) {
      toast.error('Please enter a variant name');
      return;
    }

    const paddedImages = [0, 1, 2, 3].map(i => newVariantImages[i] ?? null);
    const paddedPreviews = [0, 1, 2, 3].map(i => newVariantImagePreviews[i] ?? null);

    const newVariant = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: newVariantName.trim(),
      color: variantType.type === 'color' ? newVariantColor : undefined,
      regularPrice: parseFloat(newVariantPrice) || 0,
      discountPrice: parseFloat(newVariantDiscountPrice) || 0,
      buyingPrice: parseFloat(newVariantBuyingPrice) || 0,
      packagingCost: parseFloat(newVariantPackagingCost) || 0,
      deliveryCost: parseFloat(newVariantDeliveryCost) || 0,
      costPerItem: calculateVariantCost(newVariantBuyingPrice, newVariantPackagingCost, newVariantDeliveryCost),
      stockQuantity: parseFloat(newVariantStock) || 0,
      images: paddedImages,
      imagePreviews: paddedPreviews,
      subVariants: [...newVariantSubVariants]
    };

    onVariantsChange([...variants, newVariant]);

    setNewVariantName('');
    setNewVariantColor('#000000');
    setNewVariantPrice('');
    setNewVariantDiscountPrice('');
    setNewVariantBuyingPrice('');
    setNewVariantPackagingCost(defaultPackagingCost || '');
    setNewVariantDeliveryCost(defaultDeliveryCost || '');
    setNewVariantStock('');
    setNewVariantImages([null, null, null, null]);
    setNewVariantImagePreviews([null, null, null, null]);
    setNewVariantSubVariants([]);
    setShowAddSubVariantInForm(false);
    setShowAddVariant(false);
    toast.success(`Variant added successfully with ${newVariantSubVariants.length} sub-variant(s)`);
  };

  const removeVariant = (index) => {
    const updatedVariants = variants.filter((_, i) => i !== index);
    onVariantsChange(updatedVariants);
    toast.success('Variant removed');
  };

  const updateVariantField = (index, field, value) => {
    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[index] };
    
    variant[field] = value;
    
    if (['buyingPrice', 'packagingCost', 'deliveryCost'].includes(field)) {
      const bp = field === 'buyingPrice' ? parseFloat(value) || 0 : parseFloat(variant.buyingPrice) || 0;
      const pc = field === 'packagingCost' ? parseFloat(value) || 0 : parseFloat(variant.packagingCost) || 0;
      const dc = field === 'deliveryCost' ? parseFloat(value) || 0 : parseFloat(variant.deliveryCost) || 0;
      variant.costPerItem = bp + pc + dc;
    }
    
    updatedVariants[index] = variant;
    onVariantsChange(updatedVariants);
  };

  const updateVariantColor = (index, color) => {
    const updatedVariants = [...variants];
    updatedVariants[index] = { ...updatedVariants[index], color };
    onVariantsChange(updatedVariants);
  };

  const updateVariantImages = async (variantIndex, files) => {
    if (!files || files.length === 0) return;

    const variant = variants[variantIndex];
    const images = variant.images && variant.images.length === 4 ? [...variant.images] : [null, null, null, null];
    const imagePreviews = variant.imagePreviews && variant.imagePreviews.length === 4 ? [...variant.imagePreviews] : [null, null, null, null];

    const emptySlots = images.reduce((acc, v, i) => (v == null ? [...acc, i] : acc), []);
    if (files.length > emptySlots.length) {
      toast.error(`You can only upload ${emptySlots.length} more image(s). Maximum 4 images total.`);
      return;
    }

    setIsUploading(true);
    try {
      const { uploadedUrls, uploadedPreviews } = await uploadMultipleVariantImages(files);
      uploadedUrls.forEach((url, i) => { images[emptySlots[i]] = url; });
      uploadedPreviews.forEach((url, i) => { imagePreviews[emptySlots[i]] = url; });

      const updatedVariants = [...variants];
      updatedVariants[variantIndex] = { ...variant, images, imagePreviews };
      onVariantsChange(updatedVariants);
      toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
    }
  };

  const removeVariantImage = (variantIndex, imageIndex) => {
    const updatedVariants = [...variants];
    const variant = { ...updatedVariants[variantIndex] };

    const images = [...(variant.images || [null, null, null, null])];
    const imagePreviews = [...(variant.imagePreviews || [null, null, null, null])];

    if (imagePreviews[imageIndex]?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreviews[imageIndex]);
    }

    images[imageIndex] = null;
    imagePreviews[imageIndex] = null;

    variant.images = images;
    variant.imagePreviews = imagePreviews;
    updatedVariants[variantIndex] = variant;
    onVariantsChange(updatedVariants);
    toast.success('Image removed');
  };

  const toggleVariantExpand = (index) => {
    setExpandedVariant(expandedVariant === index ? null : index);
  };

  const getTypeLabel = (type) => {
    const option = VARIANT_TYPE_OPTIONS.find(opt => opt.value === type);
    return option ? option.label : type;
  };

  const renderSubVariantFormInAddVariant = () => {
    return (
      <div className="border border-black/40 rounded-lg p-4 bg-black/5 mt-3">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-[#004767]">Add Sub Variant</h4>
          <button
            type="button"
            onClick={() => setShowAddSubVariantInForm(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Sub Variant Name *</label>
            <input
              type="text"
              value={newSubVariant.name}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="e.g., Red, Large, Cotton"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-gray-700">Color <span className="text-gray-400">(add if needed)</span></label>
              <button
                type="button"
                onClick={() => {
                  if (newSubVariant.color) {
                    setNewSubVariant(prev => ({ ...prev, color: '' }));
                  } else {
                    setNewSubVariant(prev => ({ ...prev, color: '#000000' }));
                  }
                }}
                className="text-xs text-black hover:text-black font-medium flex items-center gap-1"
              >
                {newSubVariant.color ? (
                  <>
                    <X className="w-3 h-3" />
                    Remove 
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    Add Color
                  </>
                )}
              </button>
            </div>
            {newSubVariant.color && (
              <VariantColorPicker
                color={newSubVariant.color || '#000000'}
                onChange={(color) => setNewSubVariant(prev => ({ ...prev, color }))}
                onRemove={() => {}}
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Regular Price (৳) *</label>
            <input
              type="number"
              value={newSubVariant.regularPrice}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, regularPrice: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.discountPrice}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, discountPrice: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Stock Quantity *</label>
            <input
              type="number"
              value={newSubVariant.stockQuantity}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, stockQuantity: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          {isAdminOrSuperAdmin && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span></label>
              <input
                type="number"
                value={newSubVariant.buyingPrice}
                onChange={(e) => setNewSubVariant(prev => ({ ...prev, buyingPrice: e.target.value }))}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="0"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Packaging Cost (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.packagingCost}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, packagingCost: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder={defaultPackagingCost || '0'}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Cost (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.deliveryCost}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, deliveryCost: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder={defaultDeliveryCost || '0'}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Cost Per Item (Auto-calculated)</label>
            <input
              type="text"
              value={calculateVariantCost(
                newSubVariant.buyingPrice,
                newSubVariant.packagingCost,
                newSubVariant.deliveryCost
              )}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-700"
              readOnly
              disabled
            />
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-medium text-gray-700">Sub Variant Images <span className="text-gray-400">(Max 4, Optional)</span></label>
              {getFilledCount(newSubVariant.images) < 4 && (
                <button
                  type="button"
                  onClick={() => subVariantFileInputRef.current?.click()}
                  disabled={isSubVariantUploading}
                  className="text-xs text-black hover:text-black font-medium flex items-center gap-1 disabled:opacity-50"
                >
                  {isSubVariantUploading ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Upload className="w-3 h-3" />
                  )}
                  {isSubVariantUploading ? 'Uploading...' : 'Select Images'}
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((slotIdx) => {
                const imageUrl = newSubVariant.imagePreviews && newSubVariant.imagePreviews[slotIdx];
                
                return (
                  <div
                    key={slotIdx}
                    className={`border-2 border-dashed rounded-lg p-2 text-center h-28 flex flex-col items-center justify-center transition-colors ${
                      imageUrl 
                        ? 'border-gray-200 bg-gray-100' 
                        : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'
                    }`}
                  >
                    {imageUrl ? (
                      <div className="relative w-full h-full">
                        <img 
                          src={imageUrl} 
                          alt={`Sub variant ${slotIdx + 1}`} 
                          className="w-full h-full object-contain pointer-events-none select-none"
                          draggable="false"
                        />
                        <button
                          type="button"
                          onClick={() => removeSubVariantImageFromForm(slotIdx)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-[10px] rounded">
                          {slotIdx + 1}
                        </span>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="w-6 h-6 text-gray-400" />
                        <p className="text-[10px] text-gray-400 mt-1">Empty</p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <input
              ref={subVariantFileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={handleSubVariantImageSelectForForm}
              disabled={isSubVariantUploading}
            />
            <p className="text-xs text-gray-400 mt-1">Select multiple images at once (up to 4 total)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            type="button"
            onClick={addSubVariantToForm}
            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors"
          >
            <Plus className="w-4 h-4 inline mr-1" />
            Add Sub Variant
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAddSubVariantInForm(false);
              setNewSubVariant({
                name: '',
                color: '',
                regularPrice: '',
                discountPrice: '',
                stockQuantity: '',
                buyingPrice: '',
                packagingCost: defaultPackagingCost || '',
                deliveryCost: defaultDeliveryCost || '',
                costPerItem: 0,
                images: [null, null, null, null],
                imagePreviews: [null, null, null, null]
              });
            }}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  const renderSubVariantForm = (variantIndex) => {
    return (
      <div className="border border-black/40 rounded-lg p-4 bg-black/5 mt-3">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-[#004767]">Add Sub Variant</h4>
          <button
            type="button"
            onClick={() => setShowAddSubVariant(null)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Sub Variant Name *</label>
            <input
              type="text"
              value={newSubVariant.name}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="e.g., Red, Large, Cotton"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-gray-700">Color</label>
              <button
                type="button"
                onClick={() => {
                  if (newSubVariant.color) {
                    setNewSubVariant(prev => ({ ...prev, color: '' }));
                  } else {
                    setNewSubVariant(prev => ({ ...prev, color: '#000000' }));
                  }
                }}
                className="text-xs text-black hover:text-black font-medium flex items-center gap-1"
              >
                {newSubVariant.color ? (
                  <>
                    <X className="w-3 h-3" />
                    Remove Color
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    Add Color
                  </>
                )}
              </button>
            </div>
            {newSubVariant.color && (
              <VariantColorPicker
                color={newSubVariant.color || '#000000'}
                onChange={(color) => setNewSubVariant(prev => ({ ...prev, color }))}
                onRemove={() => {}}
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Regular Price (৳) *</label>
            <input
              type="number"
              value={newSubVariant.regularPrice}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, regularPrice: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.discountPrice}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, discountPrice: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Stock Quantity *</label>
            <input
              type="number"
              value={newSubVariant.stockQuantity}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, stockQuantity: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder="0"
            />
          </div>

          {isAdminOrSuperAdmin && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span></label>
              <input
                type="number"
                value={newSubVariant.buyingPrice}
                onChange={(e) => setNewSubVariant(prev => ({ ...prev, buyingPrice: e.target.value }))}
                onWheel={(e) => e.target.blur()}
                min="0"
                step="1"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                placeholder="0"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Packaging Cost (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.packagingCost}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, packagingCost: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder={defaultPackagingCost || '0'}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Cost (৳) <span className="text-gray-400">(Optional)</span></label>
            <input
              type="number"
              value={newSubVariant.deliveryCost}
              onChange={(e) => setNewSubVariant(prev => ({ ...prev, deliveryCost: e.target.value }))}
              onWheel={(e) => e.target.blur()}
              min="0"
              step="1"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              placeholder={defaultDeliveryCost || '0'}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Cost Per Item (Auto-calculated)</label>
            <input
              type="text"
              value={calculateVariantCost(
                newSubVariant.buyingPrice,
                newSubVariant.packagingCost,
                newSubVariant.deliveryCost
              )}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-700"
              readOnly
              disabled
            />
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-medium text-gray-700">Sub Variant Images <span className="text-gray-400">(Max 4, Optional)</span></label>
              {getFilledCount(newSubVariant.images) < 4 && (
                <button
                  type="button"
                  onClick={() => subVariantFileInputRef.current?.click()}
                  disabled={isSubVariantUploading}
                  className="text-xs text-black hover:text-black font-medium flex items-center gap-1 disabled:opacity-50"
                >
                  {isSubVariantUploading ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Upload className="w-3 h-3" />
                  )}
                  {isSubVariantUploading ? 'Uploading...' : 'Select Images'}
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((slotIdx) => {
                const imageUrl = newSubVariant.imagePreviews && newSubVariant.imagePreviews[slotIdx];
                
                return (
                  <div
                    key={slotIdx}
                    className={`border-2 border-dashed rounded-lg p-2 text-center h-28 flex flex-col items-center justify-center transition-colors ${
                      imageUrl 
                        ? 'border-gray-200 bg-gray-100' 
                        : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'
                    }`}
                  >
                    {imageUrl ? (
                      <div className="relative w-full h-full">
                        <img 
                          src={imageUrl} 
                          alt={`Sub variant ${slotIdx + 1}`} 
                          className="w-full h-full object-contain pointer-events-none select-none"
                          draggable="false"
                        />
                        <button
                          type="button"
                          onClick={() => removeSubVariantImageFromForm(slotIdx)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-[10px] rounded">
                          {slotIdx + 1}
                        </span>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="w-6 h-6 text-gray-400" />
                        <p className="text-[10px] text-gray-400 mt-1">Empty</p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <input
              ref={subVariantFileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={handleSubVariantImageSelectForForm}
              disabled={isSubVariantUploading}
            />
            <p className="text-xs text-gray-400 mt-1">Select multiple images at once (up to 4 total)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => addSubVariant(variantIndex)}
            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors"
          >
            <Plus className="w-4 h-4 inline mr-1" />
            Add Sub Variant
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAddSubVariant(null);
              setNewSubVariant({
                name: '',
                color: '',
                regularPrice: '',
                discountPrice: '',
                stockQuantity: '',
                buyingPrice: '',
                packagingCost: defaultPackagingCost || '',
                deliveryCost: defaultDeliveryCost || '',
                costPerItem: 0,
                images: [null, null, null, null],
                imagePreviews: [null, null, null, null]
              });
            }}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-black/20 mb-6">
      <div className="p-5 border-b border-black/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-black/10 rounded-lg">
            <Grid className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="font-semibold text-[#004767]">
              {getTypeLabel(variantType.type)} Variants
            </h3>
            <p className="text-xs text-gray-500">
              {variants.length} variant(s) • Type: {variantType.type}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemoveType}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5">
        {variants.length > 0 && (
          <div className="space-y-3 mb-4">
            {variants.map((variant, index) => {
              const filledCount = getFilledCount(variant.images);
              const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;
              
              return (
                <div 
                  key={variant.id || index} 
                  className="border border-gray-200 rounded-lg overflow-hidden hover:border-black/40 transition-colors"
                >
                  <div 
                    className="flex items-center gap-3 p-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => toggleVariantExpand(index)}
                  >
                    <div className="flex-shrink-0">
                      {variant.imagePreviews && variant.imagePreviews[0] ? (
                        <img 
                          src={variant.imagePreviews[0]} 
                          alt={variant.name} 
                          className="w-12 h-12 rounded-lg object-cover border border-gray-200 pointer-events-none"
                        />
                      ) : variant.color ? (
                        <div 
                          className="w-12 h-12 rounded-lg border-2 border-gray-200"
                          style={{ backgroundColor: variant.color }}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{variant.name}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        {!hasSubVariants ? (
                          <>
                            <span>৳{variant.regularPrice || 0}</span>
                            {variant.discountPrice > 0 && (
                              <span className="text-green-600">৳{variant.discountPrice}</span>
                            )}
                            <span className="text-gray-400">Stock: {variant.stockQuantity || 0}</span>
                          </>
                        ) : (
                          <span className="text-black">Has {variant.subVariants.length} sub-variant(s)</span>
                        )}
                        <span className="text-gray-400">Images: {filledCount}/4</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeVariant(index);
                      }}
                      className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {expandedVariant === index && (
                    <div className="p-4 border-t border-gray-200 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Variant Name</label>
                          <input
                            type="text"
                            value={variant.name}
                            onChange={(e) => updateVariantField(index, 'name', e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                          />
                        </div>

                        {variantType.type === 'color' && (
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
                            <VariantColorPicker
                              color={variant.color || '#000000'}
                              onChange={(color) => updateVariantColor(index, color)}
                              onRemove={() => {}}
                            />
                          </div>
                        )}

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Regular Price (৳) *</label>
                          <input
                            type="number"
                            value={variant.regularPrice || ''}
                            onChange={(e) => updateVariantField(index, 'regularPrice', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="1"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400">(Optional)</span></label>
                          <input
                            type="number"
                            value={variant.discountPrice || ''}
                            onChange={(e) => updateVariantField(index, 'discountPrice', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="1"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Stock Quantity *</label>
                          <input
                            type="number"
                            value={variant.stockQuantity || ''}
                            onChange={(e) => updateVariantField(index, 'stockQuantity', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="1"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            placeholder="0"
                          />
                        </div>

                        {isAdminOrSuperAdmin && (
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span></label>
                            <input
                              type="number"
                              value={variant.buyingPrice || ''}
                              onChange={(e) => updateVariantField(index, 'buyingPrice', e.target.value)}
                              onWheel={(e) => e.target.blur()}
                              min="0"
                              step="1"
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                              placeholder="0"
                            />
                          </div>
                        )}

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Packaging Cost (৳) <span className="text-gray-400">(Optional)</span></label>
                          <input
                            type="number"
                            value={variant.packagingCost || ''}
                            onChange={(e) => updateVariantField(index, 'packagingCost', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="1"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Cost (৳) <span className="text-gray-400">(Optional)</span></label>
                          <input
                            type="number"
                            value={variant.deliveryCost || ''}
                            onChange={(e) => updateVariantField(index, 'deliveryCost', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="1"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Cost Per Item (৳) <span className="text-gray-400 text-xs">(Auto-calculated)</span></label>
                          <input
                            type="text"
                            value={variant.costPerItem || 0}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-700"
                            readOnly
                            disabled
                          />
                        </div>

                        <div className="md:col-span-2">
                          <div className="flex items-center justify-between mb-2">
                            <label className="block text-xs font-medium text-gray-700">Variant Images <span className="text-gray-400">(Max 4)</span></label>
                            {getFilledCount(variant.images) < 4 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const input = document.createElement('input');
                                  input.type = 'file';
                                  input.accept = 'image/jpeg,image/jpg,image/png,image/webp';
                                  input.multiple = true;
                                  input.onchange = (e) => {
                                    const files = e.target.files;
                                    if (files) updateVariantImages(index, Array.from(files));
                                  };
                                  input.click();
                                }}
                                disabled={isUploading}
                                className="text-xs text-black hover:text-black font-medium flex items-center gap-1 disabled:opacity-50"
                              >
                                {isUploading ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <Upload className="w-3 h-3" />
                                )}
                                {isUploading ? 'Uploading...' : 'Add Images'}
                              </button>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-4 gap-2">
                            {[0, 1, 2, 3].map((slotIdx) => {
                              const imageUrl = variant.imagePreviews && variant.imagePreviews[slotIdx];
                              const isDragging = draggedItem && 
                                draggedItem.variantIndex === index && 
                                draggedItem.imageIndex === slotIdx;
                              const isDragOver = dragOverItem && 
                                dragOverItem.variantIndex === index && 
                                dragOverItem.imageIndex === slotIdx && 
                                !isDragging;
                              
                              return (
                                <div 
                                  key={slotIdx}
                                  draggable={!!imageUrl}
                                  onDragStart={(e) => {
                                    if (imageUrl) {
                                      handleDragStart(e, index, slotIdx);
                                    } else {
                                      e.preventDefault();
                                    }
                                  }}
                                  onDragOver={(e) => {
                                    handleDragOver(e, index, slotIdx);
                                  }}
                                  onDragLeave={handleDragLeave}
                                  onDrop={(e) => {
                                    handleDrop(e, index, slotIdx);
                                  }}
                                  onDragEnd={handleDragEnd}
                                  style={{ 
                                    zIndex: isDragging ? 9999 : 'auto',
                                    position: 'relative'
                                  }}
                                  className={`transition-all duration-200 ${
                                    isDragging ? 'opacity-50 scale-95' : ''
                                  } ${
                                    isDragOver ? 'ring-2 ring-black ring-offset-2 rounded-lg' : ''
                                  }`}
                                >
                                  {imageUrl ? (
                                    <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 h-32 hover:border-black transition-colors cursor-grab active:cursor-grabbing bg-gray-100">
                                      <div className="absolute top-1 left-1 bg-black/50 rounded px-1.5 py-0.5 z-10">
                                        <GripVertical className="w-3 h-3 text-white" />
                                      </div>
                                      <img 
                                        src={imageUrl} 
                                        alt={`Variant ${slotIdx + 1}`} 
                                        className="w-full h-full object-contain bg-gray-100 pointer-events-none select-none"
                                        draggable="false"
                                      />
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeVariantImage(index, slotIdx);
                                        }}
                                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 z-20"
                                      >
                                        <X className="w-3 h-3" />
                                      </button>
                                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-xs rounded z-10">
                                        {slotIdx + 1}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className={`border-2 border-dashed rounded-lg p-2 text-center h-32 flex flex-col items-center justify-center transition-colors ${
                                      isDragOver ? 'border-black bg-pink-50' : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'
                                    }`}>
                                      <ImageIcon className="w-6 h-6 text-gray-400" />
                                      <p className="text-xs text-gray-600">Slot {slotIdx + 1}</p>
                                      <p className="text-[10px] text-gray-400 mt-1">Empty</p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <GripVertical className="w-3 h-3" />
                            Drag and drop to reorder images
                          </p>
                          {getFilledCount(variant.images) > 0 && (
                            <p className="text-xs text-black mt-1">{getFilledCount(variant.images)} of 4 images uploaded</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-700">
                            Sub Variants {variant.subVariants && variant.subVariants.length > 0 && `(${variant.subVariants.length})`}
                          </h4>
                          <button
                            type="button"
                            onClick={() => setShowAddSubVariant(index)}
                            className="text-xs text-black hover:text-black font-medium flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" />
                            Add Sub Variant
                          </button>
                        </div>

                        {variant.subVariants && variant.subVariants.length > 0 ? (
                          <div className="space-y-2">
                            {variant.subVariants.map((subVariant, subIndex) => (
                              <SubVariantItem
                                key={subVariant.id || subIndex}
                                subVariant={subVariant}
                                index={subIndex}
                                variantIndex={index}
                                onUpdate={updateSubVariant}
                                onRemove={removeSubVariant}
                                isAdminOrSuperAdmin={isAdminOrSuperAdmin}
                                defaultPackagingCost={defaultPackagingCost}
                                defaultDeliveryCost={defaultDeliveryCost}
                                expandedSubVariant={expandedSubVariant}
                                setExpandedSubVariant={setExpandedSubVariant}
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            <p className="text-sm text-gray-500">No sub variants added yet</p>
                            <p className="text-xs text-gray-400 mt-1">Click "Add Sub Variant" to add one</p>
                          </div>
                        )}

                        {showAddSubVariant === index && renderSubVariantForm(index)}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {showAddVariant ? (
          <div className="border border-black/40 rounded-lg p-4 bg-black/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Variant Name *</label>
                <input
                  type="text"
                  value={newVariantName}
                  onChange={(e) => setNewVariantName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder={`Enter ${getTypeLabel(variantType.type).toLowerCase()} name`}
                />
              </div>

              {variantType.type === 'color' && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
                  <VariantColorPicker
                    color={newVariantColor}
                    onChange={setNewVariantColor}
                    onRemove={() => {}}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Regular Price (৳) *</label>
                <input
                  type="number"
                  value={newVariantPrice}
                  onChange={(e) => setNewVariantPrice(e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400">(Optional)</span></label>
                <input
                  type="number"
                  value={newVariantDiscountPrice}
                  onChange={(e) => setNewVariantDiscountPrice(e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Stock Quantity *</label>
                <input
                  type="number"
                  value={newVariantStock}
                  onChange={(e) => setNewVariantStock(e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="0"
                />
              </div>

              {isAdminOrSuperAdmin && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span></label>
                  <input
                    type="number"
                    value={newVariantBuyingPrice}
                    onChange={(e) => setNewVariantBuyingPrice(e.target.value)}
                    onWheel={(e) => e.target.blur()}
                    min="0"
                    step="1"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                    placeholder="0"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Packaging Cost (৳) <span className="text-gray-400">(Optional)</span></label>
                <input
                  type="number"
                  value={newVariantPackagingCost}
                  onChange={(e) => setNewVariantPackagingCost(e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder={defaultPackagingCost || '0'}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Cost (৳) <span className="text-gray-400">(Optional)</span></label>
                <input
                  type="number"
                  value={newVariantDeliveryCost}
                  onChange={(e) => setNewVariantDeliveryCost(e.target.value)}
                  onWheel={(e) => e.target.blur()}
                  min="0"
                  step="1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder={defaultDeliveryCost || '0'}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Cost Per Item (Auto-calculated)</label>
                <input
                  type="text"
                  value={calculateVariantCost(newVariantBuyingPrice, newVariantPackagingCost, newVariantDeliveryCost)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-700"
                  readOnly
                  disabled
                />
              </div>

              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-medium text-gray-700">Variant Images <span className="text-gray-400">(Max 4, Optional)</span></label>
                  {getFilledCount(newVariantImages) < 4 && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="text-xs text-black hover:text-black font-medium flex items-center gap-1 disabled:opacity-50"
                    >
                      {isUploading ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Upload className="w-3 h-3" />
                      )}
                      {isUploading ? 'Uploading...' : 'Select Images'}
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const imageUrl = newVariantImagePreviews[slotIdx];
                    
                    return (
                      <div
                        key={slotIdx}
                        className={`border-2 border-dashed rounded-lg p-2 text-center h-32 flex flex-col items-center justify-center transition-colors ${
                          imageUrl 
                            ? 'border-gray-200 bg-gray-100' 
                            : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'
                        }`}
                      >
                        {imageUrl ? (
                          <div className="relative w-full h-full">
                            <img 
                              src={imageUrl} 
                              alt={`Variant ${slotIdx + 1}`} 
                              className="w-full h-full object-contain pointer-events-none select-none"
                              draggable="false"
                            />
                            <button
                              type="button"
                              onClick={() => removeNewVariantImage(slotIdx)}
                              className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-xs rounded">
                              {slotIdx + 1}
                            </span>
                          </div>
                        ) : (
                          <>
                            <ImageIcon className="w-6 h-6 text-gray-400" />
                            <p className="text-xs text-gray-600">Slot {slotIdx + 1}</p>
                            <p className="text-[10px] text-gray-400 mt-1">Empty</p>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={handleMultipleImageSelect}
                  disabled={isUploading}
                />
                <p className="text-xs text-gray-400 mt-1">Select multiple images at once (up to 4 total)</p>
                {getFilledCount(newVariantImages) > 0 && (
                  <p className="text-xs text-black mt-1">{getFilledCount(newVariantImages)} of 4 images selected</p>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700">
                  Sub Variants {newVariantSubVariants.length > 0 && `(${newVariantSubVariants.length})`}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowAddSubVariantInForm(!showAddSubVariantInForm)}
                  className="text-xs text-black hover:text-black font-medium flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  Add Sub Variant
                </button>
              </div>

              {newVariantSubVariants.length > 0 && (
                <div className="space-y-2 mb-3">
                  {newVariantSubVariants.map((subVariant, subIndex) => (
                    <div key={subVariant.id || subIndex} className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{subVariant.name}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span>৳{subVariant.regularPrice || 0}</span>
                            {subVariant.discountPrice > 0 && (
                              <span className="text-green-600">৳{subVariant.discountPrice}</span>
                            )}
                            <span className="text-gray-400">Stock: {subVariant.stockQuantity || 0}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeSubVariantFromForm(subIndex)}
                          className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showAddSubVariantInForm && renderSubVariantFormInAddVariant()}
            </div>

            <div className="flex items-center gap-3 mt-4">
              <button
                type="button"
                onClick={handleAddVariant}
                className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                Add Variant {newVariantSubVariants.length > 0 && `with ${newVariantSubVariants.length} sub-variant(s)`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddVariant(false);
                  setNewVariantName('');
                  setNewVariantColor('#000000');
                  setNewVariantPrice('');
                  setNewVariantDiscountPrice('');
                  setNewVariantBuyingPrice('');
                  setNewVariantPackagingCost(defaultPackagingCost || '');
                  setNewVariantDeliveryCost(defaultDeliveryCost || '');
                  setNewVariantStock('');
                  setNewVariantImages([null, null, null, null]);
                  setNewVariantImagePreviews([null, null, null, null]);
                  setNewVariantSubVariants([]);
                  setShowAddSubVariantInForm(false);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowAddVariant(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-black border-2 border-dashed border-black/40 rounded-lg hover:bg-black/5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add {getTypeLabel(variantType.type)} Variant
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================
// IMAGE UPLOAD HELPERS
// ============================================================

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
        
        const isTransparent = file.type === 'image/png' || 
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
              const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, '.jpg'), {
                type: 'image/jpeg',
                lastModified: Date.now(),
              });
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
  formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation');
  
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
      return {
        url: data.secure_url,
        publicId: data.public_id,
      };
    } else {
      throw new Error(data.error?.message || 'Upload failed');
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

const uploadVideoToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'nishita-creation');
  
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    
    const data = await response.json();
    if (data.secure_url) {
      return {
        url: data.secure_url,
        publicId: data.public_id,
      };
    } else {
      throw new Error(data.error?.message || 'Upload failed');
    }
  } catch (error) {
    console.error('Cloudinary video upload error:', error);
    throw error;
  }
};

const getYouTubeVideoId = (url) => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const getUserRole = () => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role || '';
    }
  } catch (error) {
    console.error('Error getting user role:', error);
  }
  return '';
};

// ============================================================
// Image Slot Picker Modal
// ============================================================
const ImageSlotPickerModal = ({ isOpen, onClose, onUploadFromDevice, onChooseFromLibrary }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 border border-black/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#004767]">Add Image to Slot</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <p className="text-sm text-gray-500 mb-6">Choose how you want to add an image to this slot:</p>
        
        <div className="space-y-3">
          <button
            onClick={onUploadFromDevice}
            className="w-full flex items-center gap-4 px-4 py-4 bg-white border-2 border-black/20 rounded-xl hover:border-black hover:bg-black/5 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black/20 transition-colors">
              <Upload className="w-6 h-6 text-black" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-[#004767]">Upload from Device</p>
              <p className="text-xs text-gray-400">Select an image from your computer</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors" />
          </button>
          
          <button
            onClick={onChooseFromLibrary}
            className="w-full flex items-center gap-4 px-4 py-4 bg-white border-2 border-black/20 rounded-xl hover:border-black hover:bg-black/5 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black/20 transition-colors">
              <ImageIcon className="w-6 h-6 text-black" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-[#004767]">Choose from Media Library</p>
              <p className="text-xs text-gray-400">Select an image from your media library</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors" />
          </button>
        </div>
        
        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function CreateProductPage() {
  const router = useRouter();
  
  // ========== STATE DECLARATIONS ==========
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isGeneratingSku, setIsGeneratingSku] = useState(false);
  const [isGeneratingBarcode, setIsGeneratingBarcode] = useState(false);
  const [categories, setCategories] = useState([]);
  const [animeCategories, setAnimeCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [childSubcategories, setChildSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isMounted, setIsMounted] = useState(false);
  const [showAdditionalInfo, setShowAdditionalInfo] = useState(false);
  const [showMeta, setShowMeta] = useState(false);
  const [showDeliveryInfo, setShowDeliveryInfo] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [adminReviews, setAdminReviews] = useState(() => [createEmptyAdminReview()]);
  const [reviewMediaUploading, setReviewMediaUploading] = useState(false);
  const [showAddBrandModal, setShowAddBrandModal] = useState(false);
  const [showAddAnimeCategoryModal, setShowAddAnimeCategoryModal] = useState(false);
  const [showAddTagModal, setShowAddTagModal] = useState(false);
  const [keywordInput, setKeywordInput] = useState('');
  const [showCustomUnit, setShowCustomUnit] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [pendingDraft, setPendingDraft] = useState(null);
  const [isEditorReady, setIsEditorReady] = useState(false);
  const [isFullEditorReady, setIsFullEditorReady] = useState(false);
  const [isDeliveryEditorReady, setIsDeliveryEditorReady] = useState(false);
  const [productTags, setProductTags] = useState([]);
  const [isLoadingTags, setIsLoadingTags] = useState(false);
  const [ratingHover, setRatingHover] = useState(0);
  const [barcodeValidation, setBarcodeValidation] = useState(null);
  
  // Media Library States
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [showSingleMediaPicker, setShowSingleMediaPicker] = useState(false);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(null);
  const [showSlotPicker, setShowSlotPicker] = useState(false);
  const [slotPickerIndex, setSlotPickerIndex] = useState(null);
  
  // Video Media Library States
  const [showVideoMediaPicker, setShowVideoMediaPicker] = useState(false);
  
  // ========== SLUG STATE ==========
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [isCheckingSlug, setIsCheckingSlug] = useState(false);
  const [isSlugAvailable, setIsSlugAvailable] = useState(null);
  const slugCheckTimeoutRef = useRef(null);
  
  // ========== VARIANT STATES ==========
  const [variantTypes, setVariantTypes] = useState([]);
  const [newVariantType, setNewVariantType] = useState('');
  const [showAddVariantType, setShowAddVariantType] = useState(false);
  const [customVariantTypeName, setCustomVariantTypeName] = useState('');
  
  // ========== ADD-ONES STATE ==========
  const [addOnes, setAddOnes] = useState([]);
  const [additionalPoints, setAdditionalPoints] = useState(getDefaultAdditionalPoints);
  
  // Video states
  const [videoType, setVideoType] = useState('upload');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoUpload, setVideoUpload] = useState({
    file: null,
    preview: null,
    uploading: false,
    error: '',
    url: null,
    publicId: null
  });
  const videoInputRef = useRef(null);

  const fileInputRefs = useRef([]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const autoSaveTimerRef = useRef(null);
  const isRestoringRef = useRef(false);

  const [formData, setFormData] = useState({
    productName: '',
    slug: '',
    skuCode: '',
    barcode: '',
    shortDescription: '',
    fullDescription: '',
    category: '',
    subcategory: '',
    childSubcategory: '',
    brand: '',
     ageGroup: '',        // <-- ADD
  promotion: '',       // <-- ADD
    stockQuantity: '',
    stockAlertQuantity: '',
    regularPrice: '',
    costPerItem: '',
    discountPrice: '',
    buyingPrice: '',
    packagingCost: '',
    deliveryCost: '',
    unit: 'pcs',
    customUnit: '',
    deliveryInfo: '',
    additionalInfo: [],
    tags: [],
    isFeatured: false,
    showOnBanner: false,
    comingSoon: false,
    animatedFigure: false,
    animeCategory: '',
    isActive: true,
    rating: 0,
    faqs: [],
    metaSettings: {
      metaTitle: '',
      metaDescription: '',
      metaKeywords: []
    },
    videoUrl: '',
    videoPublicId: '',
    videoType: 'upload',
    hasVariants: false,
    variants: [],
    addOnes: [] 
  });

  // ========== PRODUCT IMAGES ==========
  const [productImages, setProductImages] = useState([
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null },
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null },
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null },
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null },
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null },
    { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null }
  ]);

  const [errors, setErrors] = useState({});

  const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
  const maxFileSize = 5 * 1024 * 1024;
  const maxVideoSize = 100 * 1024 * 1024;

  // ========== EDITOR SETUP ==========
  const shortDescEditor = useEditor({
    extensions: [StarterKit, TiptapLink.configure({ openOnClick: false }), TextAlign.configure({ types: ['heading', 'paragraph'] })],
    content: formData.shortDescription,
    onUpdate: ({ editor }) => {
      setFormData(prev => ({ ...prev, shortDescription: editor.getHTML() }));
      saveToLocalStorage();
    },
    onReady: () => setIsEditorReady(true),
    immediatelyRender: false,
  });

  const fullDescEditor = useEditor({
    extensions: [
      StarterKit,
      TiptapLink.configure({ openOnClick: false }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: formData.fullDescription,
    onUpdate: ({ editor }) => {
      setFormData(prev => ({ ...prev, fullDescription: editor.getHTML() }));
      saveToLocalStorage();
    },
    onReady: () => setIsFullEditorReady(true),
    immediatelyRender: false,
  });

  const deliveryInfoEditor = useEditor({
    extensions: [StarterKit, TiptapLink.configure({ openOnClick: false }), TextAlign.configure({ types: ['heading', 'paragraph'] })],
    content: formData.deliveryInfo,
    onUpdate: ({ editor }) => {
      setFormData(prev => ({ ...prev, deliveryInfo: editor.getHTML() }));
      saveToLocalStorage();
    },
    onReady: () => setIsDeliveryEditorReady(true),
    immediatelyRender: false,
  });

  // ============================================================
  // FAQ HANDLERS
  // ============================================================
  const addFaq = () => {
    setFormData(prev => ({
      ...prev,
      faqs: [...prev.faqs, { question: '', answer: '' }]
    }));
    saveToLocalStorage();
  };

  const updateFaq = (index, field, value) => {
    const updatedFaqs = [...formData.faqs];
    updatedFaqs[index] = { ...updatedFaqs[index], [field]: value };
    setFormData(prev => ({ ...prev, faqs: updatedFaqs }));
    saveToLocalStorage();
  };

  const removeFaq = (index) => {
    const updatedFaqs = formData.faqs.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, faqs: updatedFaqs }));
    saveToLocalStorage();
  };

  // ============================================================
  // ADD-ONES HANDLERS
  // ============================================================
  const handleAddAddOne = (product) => {
    if (addOnes.length >= 5) {
      toast.error('Maximum 5 add-ones allowed');
      return;
    }
    setAddOnes([...addOnes, product]);
    setFormData(prev => ({
      ...prev,
      addOnes: [...prev.addOnes, product]
    }));
    saveToLocalStorage();
  };

  const handleRemoveAddOne = (productId) => {
    setAddOnes(addOnes.filter(p => p._id !== productId));
    setFormData(prev => ({
      ...prev,
      addOnes: prev.addOnes.filter(p => p._id !== productId)
    }));
    saveToLocalStorage();
  };

  // ============================================================
  // VARIANT HANDLERS
  // ============================================================
  
  const addVariantType = () => {
    let typeName = newVariantType;
    
    if (newVariantType === 'custom') {
      if (!customVariantTypeName.trim()) {
        toast.error('Please enter a custom variant type name');
        return;
      }
      typeName = customVariantTypeName.trim().toLowerCase();
    }

    if (variantTypes.some(vt => vt.type === typeName)) {
      toast.error(`Variant type "${typeName}" already exists`);
      return;
    }

    setVariantTypes([
      ...variantTypes,
      {
        id: Date.now().toString(),
        type: typeName,
        variants: []
      }
    ]);

    setNewVariantType('');
    setCustomVariantTypeName('');
    setShowAddVariantType(false);
    toast.success(`Variant type "${typeName}" added`);
    saveToLocalStorage();
  };

  const removeVariantType = (index) => {
    if (confirm('Remove this variant type and all its variants?')) {
      const updatedTypes = variantTypes.filter((_, i) => i !== index);
      setVariantTypes(updatedTypes);
      saveToLocalStorage();
      toast.success('Variant type removed');
    }
  };

  const updateVariantTypeVariants = (index, variants) => {
    const updatedTypes = [...variantTypes];
    updatedTypes[index] = { ...updatedTypes[index], variants };
    setVariantTypes(updatedTypes);
    saveToLocalStorage();
  };

  // ============================================================
  // SLUG UNIQUENESS CHECK
  // ============================================================
  const checkSlugUniqueness = async (slug) => {
    if (!slug || slug.length < 2) {
      setIsSlugAvailable(null);
      setErrors(prev => ({ ...prev, slug: null }));
      return;
    }

    setIsCheckingSlug(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `${API_URL}/api/products/check-slug/${encodeURIComponent(slug)}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      const data = await response.json();
      
      const isAvailable = data.data?.isAvailable !== false;
      setIsSlugAvailable(isAvailable);
      
      if (!isAvailable) {
        setErrors(prev => ({ 
          ...prev, 
          slug: `Slug "${slug}" is already taken. Please choose a different one.` 
        }));
        toast.error(`Slug "${slug}" is already taken. Please choose a different one.`);
      } else {
        setErrors(prev => ({ ...prev, slug: null }));
        if (isSlugManuallyEdited) {
          toast.success(`Slug "${slug}" is available!`);
        }
      }
    } catch (error) {
      console.error('Error checking slug:', error);
      setIsSlugAvailable(null);
    } finally {
      setIsCheckingSlug(false);
    }
  };

  // ============================================================
  // BARCODE HANDLERS
  // ============================================================
  const generateUniqueBarcode = async () => {
    setIsGeneratingBarcode(true);
    const toastId = toast.loading('Generating unique barcode...');
    
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_URL}/api/barcodes/generate-single`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setFormData(prev => ({ ...prev, barcode: data.data.barcodeNumber }));
        setBarcodeValidation({ isValid: true, status: 'available', message: 'New barcode generated and available' });
        setErrors(prev => ({ ...prev, barcode: null }));
        toast.success(`Barcode ${data.data.barcodeNumber} generated!`, { id: toastId });
      } else {
        toast.error(data.error || 'Failed to generate barcode', { id: toastId });
      }
    } catch (error) {
      console.error('Error generating barcode:', error);
      toast.error('Failed to generate barcode', { id: toastId });
    } finally {
      setIsGeneratingBarcode(false);
    }
  };

  const handleBarcodeValidation = (result) => {
    setBarcodeValidation(result);
    if (result && !result.isValid) {
      setErrors(prev => ({ ...prev, barcode: result.message }));
    } else {
      setErrors(prev => ({ ...prev, barcode: null }));
    }
  };

  // ============================================================
  // SKU HANDLERS
  // ============================================================
  const generateSkuFromBackend = async () => {
    setIsGeneratingSku(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/products/generate-sku`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setFormData(prev => ({ ...prev, skuCode: data.data.skuCode }));
        toast.success('SKU generated successfully');
      } else toast.error(data.error || 'Failed to generate SKU');
    } catch (error) { toast.error('Failed to generate SKU'); }
    finally { setIsGeneratingSku(false); }
  };

  // ============================================================
  // EFFECTS
  // ============================================================
  
  useEffect(() => {
    if (formData.productName && !isSlugManuallyEdited) {
      const generatedSlug = formData.productName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      
      setFormData(prev => ({ ...prev, slug: generatedSlug }));
      saveToLocalStorage();
    }
  }, [formData.productName, isSlugManuallyEdited]);

  useEffect(() => {
    if (slugCheckTimeoutRef.current) {
      clearTimeout(slugCheckTimeoutRef.current);
    }
    
    if (formData.slug && isSlugManuallyEdited) {
      slugCheckTimeoutRef.current = setTimeout(() => {
        checkSlugUniqueness(formData.slug);
      }, 500);
    } else if (formData.slug && !isSlugManuallyEdited) {
      checkSlugUniqueness(formData.slug);
    } else {
      setIsSlugAvailable(null);
    }
    
    return () => {
      if (slugCheckTimeoutRef.current) {
        clearTimeout(slugCheckTimeoutRef.current);
      }
    };
  }, [formData.slug, isSlugManuallyEdited]);

  const saveToLocalStorage = () => {
    if (isRestoringRef.current) return;
    
    try {
      const draft = {
        formData: {
          ...formData,
          shortDescription: shortDescEditor?.getHTML() || formData.shortDescription,
          fullDescription: fullDescEditor?.getHTML() || formData.fullDescription,
          deliveryInfo: deliveryInfoEditor?.getHTML() || formData.deliveryInfo,
          showOnBanner: formData.showOnBanner,
          videoUrl: formData.videoUrl,
          videoPublicId: formData.videoPublicId,
          videoType: videoType,
          rating: formData.rating,
          faqs: formData.faqs,
          slug: formData.slug,
          buyingPrice: formData.buyingPrice,
          hasVariants: formData.hasVariants,
          variants: formData.variants,
          addOnes: formData.addOnes,
          barcode: formData.barcode,
          skuCode: formData.skuCode
        },
        productImages: productImages.map(img => ({
          ...img,
          preview: img.url || null,
          file: null,
          uploading: false
        })),
        videoUpload: {
          ...videoUpload,
          preview: videoUpload.url || null,
          file: null,
          uploading: false
        },
        variantTypes: variantTypes,
        addOnes: addOnes,
        additionalPoints: additionalPoints,
        lastSaved: new Date().toISOString()
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      setLastSaved(new Date());
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  };

  useEffect(() => {
    fetchDefaultCosts();
  }, []);

  const calculateCostPerItem = useCallback(() => {
    const buyingPrice = formData.buyingPrice === '' || formData.buyingPrice === null || formData.buyingPrice === undefined 
      ? 0 
      : Number(formData.buyingPrice);
      
    const packagingCost = formData.packagingCost === '' || formData.packagingCost === null || formData.packagingCost === undefined 
      ? 0 
      : Number(formData.packagingCost);
      
    const deliveryCost = formData.deliveryCost === '' || formData.deliveryCost === null || formData.deliveryCost === undefined 
      ? 0 
      : Number(formData.deliveryCost);
    
    const hasBuyingPrice = formData.buyingPrice !== '' && 
                           formData.buyingPrice !== null && 
                           formData.buyingPrice !== undefined && 
                           Number(formData.buyingPrice) > 0;
    
    const hasPackagingCost = formData.packagingCost !== '' && 
                             formData.packagingCost !== null && 
                             formData.packagingCost !== undefined && 
                             Number(formData.packagingCost) > 0;
    
    const hasDeliveryCost = formData.deliveryCost !== '' && 
                            formData.deliveryCost !== null && 
                            formData.deliveryCost !== undefined && 
                            Number(formData.deliveryCost) > 0;
    
    const filledCount = [hasBuyingPrice, hasPackagingCost, hasDeliveryCost].filter(Boolean).length;
    
    let displayValue = '';
    
    if (filledCount === 0) {
      displayValue = '';
    } else if (filledCount < 3) {
      const parts = [];
      if (hasBuyingPrice) parts.push(`${buyingPrice}`);
      if (hasPackagingCost) parts.push(`${packagingCost}`);
      if (hasDeliveryCost) parts.push(`${deliveryCost}`);
      while (parts.length < 3) {
        parts.push('?');
      }
      displayValue = parts.join(' + ');
    } else {
      const total = buyingPrice + packagingCost + deliveryCost;
      displayValue = total.toString();
    }
    
    setFormData(prev => ({
      ...prev,
      costPerItem: displayValue
    }));
    
    setTimeout(saveToLocalStorage, 100);
  }, [formData.buyingPrice, formData.packagingCost, formData.deliveryCost]);

  useEffect(() => {
    calculateCostPerItem();
  }, [formData.buyingPrice, formData.packagingCost, formData.deliveryCost, calculateCostPerItem]);

  const fetchDefaultCosts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/product-cost/settings`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      
      if (result.success && result.data) {
        const currentPackagingCost = formData.packagingCost;
        const currentDeliveryCost = formData.deliveryCost;
        
        const updates = {};
        
        if (!currentPackagingCost || currentPackagingCost === '') {
          updates.packagingCost = result.data.packagingCost?.toString() || '';
        }
        
        if (!currentDeliveryCost || currentDeliveryCost === '') {
          updates.deliveryCost = result.data.deliveryCost?.toString() || '';
        }
        
        if (Object.keys(updates).length > 0) {
          setFormData(prev => ({
            ...prev,
            ...updates
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching default costs:', error);
    }
  };

  useEffect(() => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      const hasData = formData.productName || formData.shortDescription || formData.fullDescription || productImages.some(img => img.url) || videoUpload.url || additionalPoints.length > 0;
      if (hasData && !isRestoringRef.current) saveToLocalStorage();
    }, 3000);
    return () => { if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current); };
  }, [formData, productImages, videoUpload, youtubeUrl, videoType, variantTypes, addOnes, additionalPoints, shortDescEditor?.getHTML(), fullDescEditor?.getHTML(), deliveryInfoEditor?.getHTML()]);

  useEffect(() => {
    const loadDraft = () => {
      try {
        const savedDraft = localStorage.getItem(DRAFT_KEY);
        if (savedDraft) {
          const draft = JSON.parse(savedDraft);
          const hasData = (draft.formData?.productName && draft.formData.productName.trim() !== '') || 
                         (draft.formData?.shortDescription && draft.formData.shortDescription !== '<p></p>') ||
                         (draft.formData?.fullDescription && draft.formData.fullDescription !== '<p></p>') ||
                         (draft.productImages && draft.productImages.some(img => img.url)) ||
                         (draft.videoUpload?.url) ||
                         (draft.additionalPoints && draft.additionalPoints.length > 0);
          
          if (!hasData) {
            localStorage.removeItem(DRAFT_KEY);
            return;
          }
          
          const draftDiscarded = sessionStorage.getItem('draft_discarded');
          if (draftDiscarded === 'true') {
            sessionStorage.removeItem('draft_discarded');
            return;
          }
          
          setPendingDraft(draft);
          setShowRestoreModal(true);
        }
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    };
    loadDraft();
  }, []);

  const handleRestoreDraft = () => {
    if (pendingDraft) {
      isRestoringRef.current = true;
      
      try {
        if (pendingDraft.formData) {
          setFormData({
            ...pendingDraft.formData,
            showOnBanner: pendingDraft.formData.showOnBanner || false,
            animatedFigure: pendingDraft.formData.animatedFigure || false,
            animeCategory: pendingDraft.formData.animeCategory || '',
            videoUrl: pendingDraft.formData.videoUrl || '',
            videoPublicId: pendingDraft.formData.videoPublicId || '',
            videoType: pendingDraft.formData.videoType || 'upload',
            rating: pendingDraft.formData.rating || 0,
            faqs: pendingDraft.formData.faqs || [],
            slug: pendingDraft.formData.slug || '',
            buyingPrice: pendingDraft.formData.buyingPrice || '',
            hasVariants: pendingDraft.formData.hasVariants || false,
            variants: pendingDraft.formData.variants || [],
            addOnes: pendingDraft.formData.addOnes || [],
            barcode: pendingDraft.formData.barcode || '',
            skuCode: pendingDraft.formData.skuCode || '',
             comingSoon: pendingDraft.formData.comingSoon || false,
            isActive: pendingDraft.formData.isActive !== undefined ? pendingDraft.formData.isActive : true
          });
          
          if (pendingDraft.addOnes) {
            setAddOnes(pendingDraft.addOnes);
          }
          
          setAdditionalPoints(Array.isArray(pendingDraft.additionalPoints) ? pendingDraft.additionalPoints : getDefaultAdditionalPoints());

          if (pendingDraft.variantTypes) {
            setVariantTypes(pendingDraft.variantTypes);
          }
          
          setVideoType(pendingDraft.formData.videoType || 'upload');
          setYoutubeUrl(pendingDraft.formData.videoUrl || '');
          
          setTimeout(() => {
            if (shortDescEditor && pendingDraft.formData.shortDescription) {
              shortDescEditor.commands.setContent(pendingDraft.formData.shortDescription);
            }
            if (fullDescEditor && pendingDraft.formData.fullDescription) {
              fullDescEditor.commands.setContent(pendingDraft.formData.fullDescription);
            }
            if (deliveryInfoEditor && pendingDraft.formData.deliveryInfo) {
              deliveryInfoEditor.commands.setContent(pendingDraft.formData.deliveryInfo);
            }
          }, 100);
        }
        
        if (pendingDraft.productImages) {
          const restoredImages = productImages.map((img, idx) => {
            const savedImg = pendingDraft.productImages[idx];
            if (savedImg && savedImg.url) {
              return { 
                ...img, 
                url: savedImg.url, 
                publicId: savedImg.publicId, 
                preview: savedImg.url, 
                uploading: false, 
                uploadAborted: false 
              };
            }
            return img;
          });
          setProductImages(restoredImages);
        }
        
        if (pendingDraft.videoUpload) {
          setVideoUpload(pendingDraft.videoUpload);
        }
        
        if (pendingDraft.lastSaved) setLastSaved(new Date(pendingDraft.lastSaved));
        toast.success('Draft restored successfully');
        
        setTimeout(() => {
          isRestoringRef.current = false;
          saveToLocalStorage();
        }, 500);
        
      } catch (error) {
        console.error('Error restoring draft:', error);
        toast.error('Failed to restore draft');
        isRestoringRef.current = false;
      }
    }
    setShowRestoreModal(false);
    setPendingDraft(null);
  };

  const handleDiscardDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    sessionStorage.setItem('draft_discarded', 'true');
    setPendingDraft(null);
    setShowRestoreModal(false);
    setLastSaved(null);
    toast.success('Draft discarded');
  };

  const handleClearDraft = () => {
    if (confirm('Are you sure you want to clear the draft? All unsaved data will be lost.')) {
      localStorage.removeItem(DRAFT_KEY);
    setFormData({
        productName: '', slug: '', skuCode: '', barcode: '', shortDescription: '', fullDescription: '', 
        category: '', subcategory: '', childSubcategory: '', brand: '',
        stockQuantity: '', stockAlertQuantity: '', regularPrice: '', costPerItem: '', 
        discountPrice: '', buyingPrice: '', unit: 'pcs', customUnit: '',
        deliveryInfo: '', additionalInfo: [], tags: [], isFeatured: false, 
        showOnBanner: false, comingSoon: false, animatedFigure: false, animeCategory: '', isActive: true, rating: 0, faqs: [],
        metaSettings: { metaTitle: '', metaDescription: '', metaKeywords: [] },
        videoUrl: '', videoPublicId: '', videoType: 'upload',
        hasVariants: false, variants: [],
        addOnes: []
      });
      setVariantTypes([]);
      setAddOnes([]);
      setAdditionalPoints([]);
      
      if (shortDescEditor) shortDescEditor.commands.setContent('');
      if (fullDescEditor) fullDescEditor.commands.setContent('');
      if (deliveryInfoEditor) deliveryInfoEditor.commands.setContent('');
      
      setProductImages(productImages.map(img => ({ ...img, file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null })));
      setVideoUpload({ file: null, preview: null, uploading: false, error: '', url: null, publicId: null });
      setYoutubeUrl('');
      setIsSlugManuallyEdited(false);
      setIsSlugAvailable(null);
      setLastSaved(null);
      setBarcodeValidation(null);
      toast.success('Draft cleared');
    }
  };

  const handleSaveDraft = () => {
    setIsSavingDraft(true);
    saveToLocalStorage();
    setTimeout(() => { setIsSavingDraft(false); toast.success('Draft saved successfully!'); }, 500);
  };

  const fetchBrands = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/brands?isActive=true`, { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      const data = await response.json();
      if (data.success) {
        setBrands(data.data);
      }
    } catch (error) { 
      console.error('Error fetching brands:', error); 
    }
  };

  const handleBrandAdded = (newBrand) => {
    setBrands(prev => [...prev, newBrand]);
    setFormData(prev => ({ ...prev, brand: newBrand._id }));
  };

  const fetchTags = async () => {
    setIsLoadingTags(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/tags?isActive=true`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setProductTags(data.data);
      }
    } catch (error) {
      console.error('Error fetching tags:', error);
      toast.error('Failed to fetch tags');
    } finally {
      setIsLoadingTags(false);
    }
  };

  const handleTagAdded = (newTag) => {
    setProductTags(prev => [...prev, newTag]);
    setFormData(prev => ({ ...prev, tags: [...prev.tags, newTag._id] }));
  };

  const handleAnimeCategoryAdded = (newCategory) => {
    setAnimeCategories(prev => [...new Map([...prev, newCategory].map(category => [category._id, category])).values()]
      .sort((a, b) => a.name.localeCompare(b.name)));
    setFormData(prev => ({ ...prev, animeCategory: newCategory._id }));
  };

  async function fetchAnimeCategories() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/anime-categories`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch anime categories');
      }
      setAnimeCategories(current => [...new Map([...data.data, ...current].map(category => [category._id, category])).values()]
        .sort((a, b) => a.name.localeCompare(b.name)));
    } catch (error) {
      console.error('Error fetching anime categories:', error);
      toast.error(error.message || 'Failed to fetch anime categories');
    }
  }

  useEffect(() => {
    generateSkuFromBackend();
    fetchBrands();
    fetchCategories();
    fetchAnimeCategories();
    fetchTags();
    setIsMounted(true);
  }, []);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/categories`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (data.success) setCategories(data.data);
    } catch (error) { toast.error('Failed to fetch categories'); }
  };

  const fetchSubcategories = async (categoryId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (data.success) setSubcategories(data.data.subcategories);
      else setSubcategories([]);
    } catch (error) { setSubcategories([]); }
  };

  const fetchChildSubcategories = async (categoryId, subcategoryId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories/${subcategoryId}/children`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (data.success) setChildSubcategories(data.data.children);
      else setChildSubcategories([]);
    } catch (error) { setChildSubcategories([]); }
  };

  useEffect(() => {
    if (formData.category) fetchSubcategories(formData.category);
    else { setSubcategories([]); setFormData(prev => ({ ...prev, subcategory: '', childSubcategory: '' })); setChildSubcategories([]); }
  }, [formData.category]);

  useEffect(() => {
    if (formData.category && formData.subcategory) fetchChildSubcategories(formData.category, formData.subcategory);
    else { setChildSubcategories([]); setFormData(prev => ({ ...prev, childSubcategory: '' })); }
  }, [formData.subcategory]);

  // ============================================================
  // FORM HANDLERS
  // ============================================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    saveToLocalStorage();
  };

  const handleSlugChange = (e) => {
    const { value } = e.target;
    setIsSlugManuallyEdited(true);
    setFormData(prev => ({ ...prev, slug: value }));
    if (errors.slug) setErrors(prev => ({ ...prev, slug: null }));
    saveToLocalStorage();
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    if (value === '') {
      setFormData(prev => ({ ...prev, [name]: '' }));
    } else {
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        setFormData(prev => ({ ...prev, [name]: numValue }));
      }
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    saveToLocalStorage();
  };

  const handleUnitChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, unit: value }));
    setShowCustomUnit(value === 'other');
    if (value !== 'other') setFormData(prev => ({ ...prev, customUnit: '' }));
    saveToLocalStorage();
  };

  const handleTagSelect = (tagId) => {
    if (formData.tags && formData.tags.length === 1 && formData.tags[0] === tagId) {
      setFormData(prev => ({ ...prev, tags: [] }));
    } else {
      setFormData(prev => ({ ...prev, tags: [tagId] }));
    }
    saveToLocalStorage();
  };

    const handlePromotionSelect = (value) => {          // <-- ADD HERE
    setFormData(prev => ({ 
      ...prev, 
      promotion: prev.promotion === value ? '' : value 
    }));
    saveToLocalStorage();
  };


  const handleRatingChange = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
    saveToLocalStorage();
  };

  const addAdditionalInfo = () => {
    setFormData(prev => ({ ...prev, additionalInfo: [...prev.additionalInfo, { fieldName: '', fieldValue: '' }] }));
    saveToLocalStorage();
  };

  const updateAdditionalInfo = (index, field, value) => {
    const updatedInfo = [...formData.additionalInfo];
    updatedInfo[index] = { ...updatedInfo[index], [field]: value };
    setFormData(prev => ({ ...prev, additionalInfo: updatedInfo }));
    saveToLocalStorage();
  };

  const removeAdditionalInfo = (index) => {
    const updatedInfo = formData.additionalInfo.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, additionalInfo: updatedInfo }));
    saveToLocalStorage();
  };

  const addKeyword = () => {
    if (!keywordInput.trim()) return;
    const keywordsToAdd = keywordInput.split(',').map(k => k.trim()).filter(k => k !== '');
    setFormData(prev => ({ ...prev, metaSettings: { ...prev.metaSettings, metaKeywords: [...(prev.metaSettings.metaKeywords || []), ...keywordsToAdd] } }));
    setKeywordInput('');
    saveToLocalStorage();
  };

  const removeKeyword = (indexToRemove) => {
    setFormData(prev => ({ ...prev, metaSettings: { ...prev.metaSettings, metaKeywords: prev.metaSettings.metaKeywords.filter((_, i) => i !== indexToRemove) } }));
    saveToLocalStorage();
  };

  const handleMetaChange = (field, value) => {
    setFormData(prev => ({ ...prev, metaSettings: { ...prev.metaSettings, [field]: value } }));
    saveToLocalStorage();
  };

  // ============================================================
  // IMAGE HANDLERS
  // ============================================================
  const validateImageFile = (file) => {
    if (!allowedImageTypes.includes(file.type)) return { valid: false, message: `Invalid format. Allowed: JPG, PNG, WebP, GIF` };
    if (file.size > maxFileSize) return { valid: false, message: `File too large. Max: 5MB` };
    return { valid: true };
  };

  const handleImageChange = async (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    if (productImages[index].preview?.startsWith('blob:')) URL.revokeObjectURL(productImages[index].preview);

    const validation = validateImageFile(file);
    if (!validation.valid) {
      const updatedImages = [...productImages];
      updatedImages[index] = { ...updatedImages[index], error: validation.message };
      setProductImages(updatedImages);
      toast.error(`Image ${index + 1}: ${validation.message}`);
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const batchId = Date.now();
    
    setProductImages(prev => {
      const updated = [...prev];
      updated[index] = { file, preview: previewUrl, error: '', uploading: true, url: null, publicId: null, uploadAborted: false, uploadBatchId: batchId };
      return updated;
    });
    saveToLocalStorage();

    try {
      const { url, publicId } = await uploadToCloudinary(file);
      setProductImages(prev => {
        const updated = [...prev];
        if (updated[index] && updated[index].uploadBatchId === batchId && !updated[index].uploadAborted) {
          updated[index] = { ...updated[index], url, publicId, uploading: false };
        }
        return updated;
      });
      toast.success(`Image ${index + 1} uploaded successfully`);
      saveToLocalStorage();
    } catch (error) {
      setProductImages(prev => {
        const updated = [...prev];
        if (updated[index] && updated[index].uploadBatchId === batchId) {
          updated[index] = { ...updated[index], error: 'Failed to upload image', uploading: false, preview: null, file: null };
        }
        return updated;
      });
      toast.error(`Failed to upload image ${index + 1}`);
    }
  };

  const handleMultipleImageSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    const currentImagesCount = productImages.filter(img => img.url !== null || img.uploading).length;
    const availableSlots = 6 - currentImagesCount;
    if (files.length > availableSlots) {
      toast.error(`You can only upload ${availableSlots} more image(s). Maximum 6 images total.`);
      if (fileInputRefs.current['multiple']) fileInputRefs.current['multiple'].value = '';
      return;
    }
    
    const emptySlots = [];
    for (let i = 0; i < productImages.length; i++) {
      if (!productImages[i].url && !productImages[i].uploading && !productImages[i].preview) emptySlots.push(i);
    }
    
    if (files.length > emptySlots.length) {
      toast.error(`Only ${emptySlots.length} slots available. Please remove some images first.`);
      if (fileInputRefs.current['multiple']) fileInputRefs.current['multiple'].value = '';
      return;
    }
    
    const batchId = Date.now();
    for (let i = 0; i < files.length && i < emptySlots.length; i++) {
      const file = files[i];
      const slotIndex = emptySlots[i];
      
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(`Image ${i + 1}: ${validation.message}`);
        continue;
      }
      
      const previewUrl = URL.createObjectURL(file);
      setProductImages(prev => {
        const updated = [...prev];
        updated[slotIndex] = { file, preview: previewUrl, error: '', uploading: true, url: null, publicId: null, uploadAborted: false, uploadBatchId: batchId };
        return updated;
      });
      saveToLocalStorage();
      
      (async () => {
        try {
          const { url, publicId } = await uploadToCloudinary(file);
          setProductImages(prev => {
            const updated = [...prev];
            if (updated[slotIndex] && updated[slotIndex].uploadBatchId === batchId && !updated[slotIndex].uploadAborted) {
              updated[slotIndex] = { ...updated[slotIndex], url, publicId, uploading: false };
            }
            return updated;
          });
          toast.success(`Image uploaded successfully`);
          saveToLocalStorage();
        } catch (error) {
          setProductImages(prev => {
            const updated = [...prev];
            if (updated[slotIndex] && updated[slotIndex].uploadBatchId === batchId) {
              updated[slotIndex] = { ...updated[slotIndex], error: 'Failed to upload image', uploading: false, preview: null, file: null };
            }
            return updated;
          });
        }
      })();
    }
    
    if (fileInputRefs.current['multiple']) fileInputRefs.current['multiple'].value = '';
  };

  const moveImage = (fromIndex, toIndex) => {
    const updatedImages = [...productImages];
    const [movedImage] = updatedImages.splice(fromIndex, 1);
    updatedImages.splice(toIndex, 0, movedImage);
    setProductImages(updatedImages);
    saveToLocalStorage();
  };

  const handleDragStart = (index) => {
    if (productImages[index].preview && !productImages[index].uploading) setDraggedIndex(index);
  };

  const handleDragOverWithFeedback = (event, index) => {
    event.preventDefault();
    if (productImages[index].preview && !productImages[index].uploading) setDragOverIndex(index);
  };

  const handleDragLeave = () => setDragOverIndex(null);

  const handleDropWithFeedback = (dropIndex) => {
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDragOverIndex(null);
      setDraggedIndex(null);
      return;
    }
    if (!productImages[draggedIndex]?.uploading && !productImages[dropIndex]?.uploading) moveImage(draggedIndex, dropIndex);
    else toast.error('Cannot reorder images while uploading');
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const removeImage = (index) => {
    const imageToRemove = productImages[index];
    setProductImages(prev => {
      const updated = [...prev];
      if (updated[index]) updated[index].uploadAborted = true;
      return updated;
    });
    if (imageToRemove.preview && imageToRemove.preview.startsWith('blob:')) URL.revokeObjectURL(imageToRemove.preview);
    const updatedImages = [...productImages];
    updatedImages[index] = { file: null, preview: null, error: '', url: null, publicId: null, uploading: false, uploadAborted: false, uploadBatchId: null };
    setProductImages(updatedImages);
    if (fileInputRefs.current[index]) fileInputRefs.current[index].value = '';
    toast.success(`Image removed from slot ${index + 1}`);
    saveToLocalStorage();
  };

  // ============================================================
  // MEDIA LIBRARY HANDLERS - IMAGES
  // ============================================================
  
  const handleMediaLibrarySelect = (selectedItems) => {
    const emptySlotIndex = productImages.findIndex(img => !img.url && !img.uploading);
    
    if (emptySlotIndex === -1) {
      toast.error('All image slots are filled. Please remove some images first.');
      return;
    }

    const updatedImages = [...productImages];
    selectedItems.forEach((item, idx) => {
      const slotIndex = emptySlotIndex + idx;
      if (slotIndex < 6) {
        updatedImages[slotIndex] = {
          ...updatedImages[slotIndex],
          url: item.url,
          publicId: item.public_id,
          preview: item.url,
          uploading: false,
          file: null,
          error: '',
          uploadAborted: false,
          uploadBatchId: null
        };
      }
    });

    setProductImages(updatedImages);
    saveToLocalStorage();
    toast.success(`${selectedItems.length} image(s) added from media library`);
  };

  const handleSingleMediaLibrarySelect = (selectedItems) => {
    if (selectedItems.length === 0) return;
    
    const item = selectedItems[0];
    const index = selectedSlotIndex;
    
    if (index === null || index === undefined) return;
    
    if (productImages[index].url) {
      toast.error('This slot already has an image. Please remove it first.');
      return;
    }

    const updatedImages = [...productImages];
    updatedImages[index] = {
      ...updatedImages[index],
      url: item.url,
      publicId: item.public_id,
      preview: item.url,
      uploading: false,
      file: null,
      error: '',
      uploadAborted: false,
      uploadBatchId: null
    };

    setProductImages(updatedImages);
    saveToLocalStorage();
    toast.success('Image added from media library');
    setSelectedSlotIndex(null);
  };

  const handleSlotClick = (index) => {
    if (productImages[index].url) {
      return;
    }
    
    setSlotPickerIndex(index);
    setShowSlotPicker(true);
  };

  const handleUploadFromDevice = () => {
    const index = slotPickerIndex;
    setShowSlotPicker(false);
    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index].click();
    }
    setSlotPickerIndex(null);
  };

  const handleChooseFromLibrary = () => {
    const index = slotPickerIndex;
    setShowSlotPicker(false);
    setSelectedSlotIndex(index);
    setShowSingleMediaPicker(true);
  };

  // ============================================================
  // MEDIA LIBRARY HANDLERS - VIDEOS
  // ============================================================

  const handleVideoMediaLibrarySelect = (selectedItems) => {
    if (selectedItems.length === 0) return;
    
    const item = selectedItems[0];
    
    if (item.resource_type !== 'video') {
      toast.error('Please select a video file from the media library');
      return;
    }
    
    if (videoUpload.url) {
      toast.error('A video is already added. Please remove it first.');
      return;
    }

    setVideoUpload({
      file: null,
      preview: item.url,
      uploading: false,
      error: '',
      url: item.url,
      publicId: item.public_id
    });
    
    setFormData(prev => ({ 
      ...prev, 
      videoUrl: item.url, 
      videoPublicId: item.public_id, 
      videoType: 'upload' 
    }));
    
    saveToLocalStorage();
    toast.success('Video added from media library');
    setShowVideoMediaPicker(false);
  };

  // ============================================================
  // VIDEO HANDLERS
  // ============================================================
  const handleVideoFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (videoUpload.preview?.startsWith('blob:')) {
      URL.revokeObjectURL(videoUpload.preview);
    }

    if (!allowedVideoTypes.includes(file.type)) {
      setVideoUpload({ ...videoUpload, error: 'Invalid format. Allowed: MP4, WebM, OGG, MOV' });
      toast.error('Invalid video format');
      return;
    }

    if (file.size > maxVideoSize) {
      setVideoUpload({ ...videoUpload, error: `File too large. Max: 100MB` });
      toast.error('Video too large. Max 100MB');
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setVideoUpload({
      file: file,
      preview: previewUrl,
      uploading: true,
      error: '',
      url: null,
      publicId: null
    });
    saveToLocalStorage();

    try {
      const { url, publicId } = await uploadVideoToCloudinary(file);
      setVideoUpload({
        file: file,
        preview: previewUrl,
        uploading: false,
        error: '',
        url: url,
        publicId: publicId
      });
      setFormData(prev => ({ ...prev, videoUrl: url, videoPublicId: publicId, videoType: 'upload' }));
      toast.success('Video uploaded successfully');
      saveToLocalStorage();
    } catch (error) {
      setVideoUpload({
        ...videoUpload,
        error: 'Failed to upload video',
        uploading: false,
        preview: null,
        file: null
      });
      toast.error('Failed to upload video');
    }
  };

  const handleYoutubeUrlChange = (url) => {
    setYoutubeUrl(url);
    const videoId = getYouTubeVideoId(url);
    if (videoId) {
      const embedUrl = `https://www.youtube.com/embed/${videoId}`;
      setFormData(prev => ({ ...prev, videoUrl: embedUrl, videoType: 'youtube' }));
      setVideoUpload({ file: null, preview: null, uploading: false, error: '', url: null, publicId: null });
      toast.success('YouTube link added successfully');
    } else if (url === '') {
      setFormData(prev => ({ ...prev, videoUrl: '', videoType: 'upload' }));
    }
    saveToLocalStorage();
  };

  const removeVideo = () => {
    if (videoUpload.preview?.startsWith('blob:')) {
      URL.revokeObjectURL(videoUpload.preview);
    }
    setVideoUpload({ file: null, preview: null, uploading: false, error: '', url: null, publicId: null });
    setYoutubeUrl('');
    setFormData(prev => ({ ...prev, videoUrl: '', videoPublicId: '', videoType: 'upload' }));
    if (videoInputRef.current) videoInputRef.current.value = '';
    toast.success('Video removed');
    saveToLocalStorage();
  };

  const getVideoPreview = () => {
    if (videoUpload.url) {
      return (
        <div className="relative">
          <video src={videoUpload.url} className="w-full rounded-lg" controls />
          <button
            type="button"
            onClick={removeVideo}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      );
    } else if (youtubeUrl && getYouTubeVideoId(youtubeUrl)) {
      const videoId = getYouTubeVideoId(youtubeUrl);
      return (
        <div className="relative">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            className="w-full rounded-lg aspect-video"
            allowFullScreen
          />
          <button
            type="button"
            onClick={removeVideo}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      );
    }
    return null;
  };

  // ============================================================
  // VALIDATION & SUBMIT
  // ============================================================
  const validateForm = () => {
    const newErrors = {};

    if (!formData.productName?.trim()) newErrors.productName = 'Product name is required';
    if (!formData.skuCode?.trim()) newErrors.skuCode = 'SKU code is required';
    if (!formData.fullDescription || formData.fullDescription === '<p></p>') newErrors.fullDescription = 'Full description is required';
    if (!formData.category) newErrors.category = 'Category is required';

    if (!formData.regularPrice && formData.regularPrice !== 0) {
      newErrors.regularPrice = 'Regular price is required';
    } else if (formData.regularPrice !== '' && Number(formData.regularPrice) <= 0) {
      newErrors.regularPrice = 'Regular price must be greater than 0';
    }
    
    if (formData.discountPrice && Number(formData.discountPrice) > Number(formData.regularPrice)) {
      newErrors.discountPrice = 'Discount price cannot exceed regular price';
    }
    
    if (!formData.unit) {
      newErrors.unit = 'Unit is required';
    }
    
    if (formData.unit === 'other' && !formData.customUnit?.trim()) {
      newErrors.customUnit = 'Please specify the unit';
    }
    
    if (formData.tags && formData.tags.length > 1) {
      newErrors.tags = 'Please select only one tag';
    }
    
    // Barcode validation
    if (formData.barcode) {
      if (!/^[0-9]{8,13}$/.test(formData.barcode)) {
        newErrors.barcode = 'Barcode must be 8-13 digits only';
      }
      if (barcodeValidation && barcodeValidation.isValid === false) {
        newErrors.barcode = barcodeValidation.message;
      }
    }
    
    const hasImages = productImages.some(img => img.url !== null && !img.uploading);
    if (!hasImages) {
      newErrors.images = 'At least one product image is required';
    }

    if (formData.slug && isSlugManuallyEdited && isSlugAvailable === false) {
      newErrors.slug = `Slug "${formData.slug}" is already taken. Please choose a different one.`;
    }
  
    if (formData.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.slug)) {
      newErrors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const uploading = productImages.some(img => img.uploading) || videoUpload.uploading;
    if (uploading) {
      toast.error('Please wait for all uploads to complete');
      return;
    }
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      const firstError = Object.keys(errors)[0];
      if (firstError) {
        const element = document.querySelector(`[name="${firstError}"]`);
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    if (reviewMediaUploading) {
      toast.error('Please wait for review media uploads to finish');
      return;
    }
    if (showReviewForm) {
      const invalidReview = adminReviews.find(review => {
        const hasContent = review.reviewerName.trim() || review.reviewerEmail.trim() || review.relationship.trim() || review.profilePhoto || review.title.trim() || review.comment.trim() || review.images.length || review.video;
        return hasContent && (!review.reviewerName.trim() || review.comment.trim().length < 10);
      });
      if (invalidReview) {
        toast.error(invalidReview.reviewerName.trim() ? 'Each review comment must be at least 10 characters' : 'Reviewer name is required for each review');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const imageUrls = productImages.filter(img => img.url).map(img => img.url);
      const finalUnit = formData.unit === 'other' ? formData.customUnit : formData.unit;
      
      const finalVideoUrl = videoUpload.url || (youtubeUrl ? `https://www.youtube.com/embed/${getYouTubeVideoId(youtubeUrl)}` : '');

      // Build variant data with sub-variants
      let variantData = [];
      let hasVariants = false;
      
      if (variantTypes.length > 0) {
        hasVariants = true;
        variantData = variantTypes.map(vt => ({
          type: vt.type,
          variants: vt.variants.map(v => ({
            name: v.name,
            color: v.color || undefined,
            regularPrice: parseFloat(v.regularPrice) || 0,
            discountPrice: parseFloat(v.discountPrice) || 0,
            buyingPrice: parseFloat(v.buyingPrice) || 0,
            packagingCost: parseFloat(v.packagingCost) || 0,
            deliveryCost: parseFloat(v.deliveryCost) || 0,
            costPerItem: parseFloat(v.costPerItem) || 0,
            stockQuantity: parseFloat(v.stockQuantity) || 0,
            images: v.images || [null, null, null, null],
            imagePreviews: v.imagePreviews || [null, null, null, null],
            subVariants: v.subVariants ? v.subVariants.map(sv => ({
              name: sv.name,
              color: sv.color || undefined, 
              regularPrice: parseFloat(sv.regularPrice) || 0,
              discountPrice: parseFloat(sv.discountPrice) || 0,
              buyingPrice: parseFloat(sv.buyingPrice) || 0,
              packagingCost: parseFloat(sv.packagingCost) || 0,
              deliveryCost: parseFloat(sv.deliveryCost) || 0,
              costPerItem: parseFloat(sv.costPerItem) || 0,
              stockQuantity: parseFloat(sv.stockQuantity) || 0,
              images: sv.images || [],
              imagePreviews: sv.imagePreviews || []
            })) : []
          }))
        }));
      }

         const payload = {
        productName: formData.productName,
        slug: formData.slug || undefined,
        skuCode: formData.skuCode,
        barcode: formData.barcode || undefined,
        shortDescription: formData.shortDescription || '',
        fullDescription: formData.fullDescription,
        category: formData.category,
        subcategory: formData.subcategory || undefined,
        childSubcategory: formData.childSubcategory || undefined,
        brand: formData.brand || '',
        stockQuantity: formData.stockQuantity === '' ? 0 : Number(formData.stockQuantity),
        stockAlertQuantity: formData.stockAlertQuantity ? Number(formData.stockAlertQuantity) : 0,
        regularPrice: formData.regularPrice === '' ? 0 : Number(formData.regularPrice),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : 0,
        buyingPrice: formData.buyingPrice ? Number(formData.buyingPrice) : 0,
        packagingCost: formData.packagingCost ? Number(formData.packagingCost) : 0,
        deliveryCost: formData.deliveryCost ? Number(formData.deliveryCost) : 0,
        unit: finalUnit,
        deliveryInfo: formData.deliveryInfo || '',
        additionalInfo: formData.additionalInfo.filter(info => info.fieldName && info.fieldValue),
        tags: formData.tags,
        isFeatured: formData.isFeatured,
         ageGroup: formData.ageGroup || '',
  promotion: formData.promotion || '',
        showOnBanner: formData.showOnBanner,
        comingSoon: formData.comingSoon || false,
        animatedFigure: formData.animatedFigure,
        animeCategory: formData.animatedFigure ? (formData.animeCategory || null) : null,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
        rating: formData.rating || 0,
        faqs: formData.faqs.filter(faq => faq.question.trim() && faq.answer.trim()),
        metaSettings: formData.metaSettings,
        images: imageUrls,
        videoUrl: finalVideoUrl,
        videoPublicId: videoUpload.publicId || '',
        videoType: videoType,
        hasVariants: hasVariants,
        variants: variantData,
        addOnes: addOnes.map(p => p._id),
        additionalPoints
      };

      const response = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (data.success) {
        const reviewsToCreate = showReviewForm ? adminReviews.filter(review => review.reviewerName.trim()) : [];
        let savedReviewCount = 0;
        for (const review of reviewsToCreate) {
          try {
            const reviewResponse = await fetch(`${API_URL}/api/reviews/admin`, {
              method: 'POST',
              headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId: data.data?._id, ...review, reviewerName: review.reviewerName.trim(), reviewerEmail: review.reviewerEmail.trim(), relationship: review.relationship.trim(), title: review.title.trim(), comment: review.comment.trim() })
            });
            const reviewData = await reviewResponse.json();
            if (!reviewResponse.ok || !reviewData.success) throw new Error(reviewData.error || 'Review could not be saved');
            savedReviewCount += 1;
          } catch (reviewError) {
            console.error('Review creation failed:', reviewError);
            toast.error(`Product created. ${savedReviewCount} of ${reviewsToCreate.length} reviews saved. Failed: ${reviewError.message}`);
            break;
          }
        }
        if (savedReviewCount > 0) toast.success(`${savedReviewCount} review${savedReviewCount === 1 ? '' : 's'} created successfully`);
        toast.success(`✅ Product created successfully!${formData.barcode ? ` Barcode: ${formData.barcode}` : ''}`);
        localStorage.removeItem(DRAFT_KEY);
        window.location.href = '/authorize/all-products';
      } else {
        const errorMessage = data.error || 'Failed to create product';
        toast.error(errorMessage);
        
        if (errorMessage.includes('already exists')) {
          setErrors(prev => ({ ...prev, productName: errorMessage }));
          document.querySelector('input[name="productName"]')?.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
        }
        
        if (errorMessage.includes('barcode')) {
          setErrors(prev => ({ ...prev, barcode: errorMessage }));
        }
        
        if (errorMessage.includes('SKU') || errorMessage.includes('sku')) {
          setErrors(prev => ({ ...prev, skuCode: errorMessage }));
        }
      }
    } catch (error) {
      console.error('Error creating product:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateAdminReview = (reviewIndex, field, value) => {
    setAdminReviews(current => current.map((review, index) => index === reviewIndex ? { ...review, [field]: value } : review));
  };

  const uploadReviewMedia = async (files, type, reviewIndex) => {
    const list = Array.from(files || []);
    if (!list.length) return;
    setReviewMediaUploading(true);
    try {
      const uploaded = [];
      for (const file of list) {
        if (type === 'image' && (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) throw new Error('Choose images up to 5MB');
        if (type === 'video' && (!file.type.startsWith('video/') || file.size > 50 * 1024 * 1024)) throw new Error('Choose a video up to 50MB');
        const body = new FormData();
        body.append('file', file);
        body.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget');
        const kind = type === 'video' ? 'video' : 'image';
        const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/${kind}/upload`, { method: 'POST', body });
        const result = await response.json();
        if (!result.secure_url) throw new Error(result.error?.message || 'Upload failed');
        uploaded.push({ url: result.secure_url, publicId: result.public_id });
      }
      setAdminReviews(current => current.map((review, index) => index === reviewIndex
        ? (type === 'video' ? { ...review, video: uploaded[0] } : { ...review, images: [...review.images, ...uploaded].slice(0, 5) })
        : review));
      toast.success('Uploaded');
    } catch (error) {
      toast.error(error.message || 'Review media upload failed');
    } finally {
      setReviewMediaUploading(false);
    }
  };

  const uploadReviewProfilePhoto = async (file, reviewIndex) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) return toast.error('Choose an image up to 5MB');
    setReviewMediaUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      body.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget');
      const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body });
      const result = await response.json();
      if (!result.secure_url) throw new Error(result.error?.message || 'Upload failed');
      updateAdminReview(reviewIndex, 'profilePhoto', result.secure_url);
      toast.success('Uploaded');
    } catch (error) {
      toast.error(error.message || 'Profile photo upload failed');
    } finally {
      setReviewMediaUploading(false);
    }
  };

  const userRole = getUserRole();
  const isAdminOrSuperAdmin = userRole === 'super_admin' || userRole === 'admin';

  return (
    <ProtectedRoute pageKey="create_products">
    <MantineProvider>
      <div className="min-h-screen bg-[#f0f7fa]">
        <RestoreDraftModal 
          isOpen={showRestoreModal} 
          onConfirm={handleRestoreDraft} 
          onCancel={handleDiscardDraft} 
          draftData={pendingDraft?.formData} 
        />
        <AddBrandModal 
          isOpen={showAddBrandModal} 
          onClose={() => setShowAddBrandModal(false)} 
          onBrandAdded={handleBrandAdded} 
        />
        <AddAnimeCategoryModal
          isOpen={showAddAnimeCategoryModal}
          onClose={() => setShowAddAnimeCategoryModal(false)}
          onCategoryAdded={handleAnimeCategoryAdded}
        />
        <AddTagModal 
          isOpen={showAddTagModal} 
          onClose={() => setShowAddTagModal(false)} 
          onTagAdded={handleTagAdded} 
        />

        {/* Header */}
        <div className="bg-white border-b border-black/20 shadow-lg sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <a href="/authorize/all-products" className="p-2 hover:bg-black/20 rounded-lg transition-colors">
                  <ArrowLeft className="w-5 h-5 text-black/80 hover:text-black" />
                </a>
                <div>
                  <div className="flex items-center gap-2">
                    <Package className="w-6 h-6 text-black" />
                    <h1 className="text-xl font-bold text-black">Create New Product</h1>
                  </div>
                  <p className="text-sm text-black/70 mt-1">Add a new product to your collection</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {lastSaved && (
                  <span className="text-xs text-white/60 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Last saved: {lastSaved.toLocaleTimeString()}
                  </span>
                )}
                <button onClick={handleClearDraft} className="px-4 py-2 text-sm border border-black text-black rounded-lg hover:bg-[#e4ebe1] transition-colors">
                  Clear Draft
                </button>
                <button onClick={handleSaveDraft} disabled={isSavingDraft} className="px-4 py-2 text-sm bg-black text-white rounded-lg hover:bg-black transition-colors flex items-center gap-2 disabled:opacity-50 font-semibold">
                  {isSavingDraft ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Draft
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Basic Information Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Package className="w-5 h-5 text-black" />
                      Basic Information
                    </h2>
                  </div>
                  <div className="p-5 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Product Name <span className="text-red-500">*</span></label>
                      <input type="text" name="productName" value={formData.productName} onChange={handleChange} className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.productName ? 'border-red-500' : 'border-gray-300'}`} placeholder="e.g., Wireless Headphones, Smart Watch Pro" />
                      {errors.productName && <p className="text-xs text-red-600 mt-1">{errors.productName}</p>}
                    </div>

                    {/* SKU Input Component */}
                    <SkuInput
                      value={formData.skuCode}
                      onChange={handleChange}
                      error={errors.skuCode}
                    />

                    {/* Barcode Input Component */}
                    <BarcodeInput
                      value={formData.barcode}
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, barcode: e.target.value }));
                        setErrors(prev => ({ ...prev, barcode: null }));
                      }}
                      onValidate={handleBarcodeValidation}
                      error={errors.barcode}
                      onGenerate={generateUniqueBarcode}
                      isGenerating={isGeneratingBarcode}
                    />

                    {/* SLUG FIELD */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Slug <span className="text-gray-400 text-xs">(Auto-generated from product name)</span>
                      </label>
                      <div className="relative">
                        <input 
                          type="text" 
                          name="slug" 
                          value={formData.slug || ''} 
                          onChange={handleSlugChange}
                          className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition font-mono ${errors.slug ? 'border-red-500' : isSlugManuallyEdited && isSlugAvailable === true ? 'border-green-500' : isSlugManuallyEdited && isSlugAvailable === false ? 'border-red-500' : 'border-gray-300'}`} 
                          placeholder="Auto-generated from product name..." 
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          {isCheckingSlug && <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />}
                          {!isCheckingSlug && formData.slug && isSlugManuallyEdited && isSlugAvailable === true && <CheckCircle className="w-4 h-4 text-green-500" />}
                          {!isCheckingSlug && formData.slug && isSlugManuallyEdited && isSlugAvailable === false && <X className="w-4 h-4 text-red-500" />}
                          {formData.slug && !isSlugManuallyEdited && <span className="text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Auto</span>}
                          {formData.slug && isSlugManuallyEdited && isSlugAvailable !== false && <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Custom</span>}
                        </div>
                      </div>
                      
                      {errors.slug && (
                        <p className="text-xs text-red-500 mt-1 flex items-start gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span>{errors.slug}</span>
                        </p>
                      )}
                      {!isCheckingSlug && formData.slug && isSlugManuallyEdited && isSlugAvailable === true && !errors.slug && (
                        <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Slug is available!
                        </p>
                      )}
                      
                      {formData.slug && !errors.slug && (
                        <p className="text-xs text-black mt-1 flex items-center gap-1">
                          <LinkIcon className="w-3 h-3" />
                          <span>Product URL will be: /product/{formData.slug}</span>
                        </p>
                      )}
                      
                      {isSlugManuallyEdited && formData.productName && (
                        <button
                          type="button"
                          onClick={() => {
                            const generatedSlug = formData.productName
                              .toLowerCase()
                              .trim()
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/(^-|-$)+/g, '');
                            setFormData(prev => ({ ...prev, slug: generatedSlug }));
                            setIsSlugManuallyEdited(false);
                            setIsSlugAvailable(null);
                            setErrors(prev => ({ ...prev, slug: null }));
                            saveToLocalStorage();
                            toast.info('Slug reset to auto-generated value');
                          }}
                          className="text-xs text-black hover:text-[#0891B2] mt-1 flex items-center gap-1 transition-colors"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Reset to auto-generated
                        </button>
                      )}
                      
                      <p className="text-xs text-gray-400 mt-1">
                        💡 The slug is automatically generated from the product name. Edit it if you want a custom URL.
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Short Description <span className="text-gray-400 text-xs">(Optional)</span></label>
                      {isMounted && shortDescEditor && (
                        <div className="border border-gray-300 rounded-lg overflow-hidden">
                          <RichTextEditor editor={shortDescEditor}>
                            <RichTextEditor.Toolbar>
                              <RichTextEditor.ControlsGroup><RichTextEditor.Bold /><RichTextEditor.Italic /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.AlignLeft /><RichTextEditor.AlignCenter /><RichTextEditor.AlignRight /></RichTextEditor.ControlsGroup>
                            </RichTextEditor.Toolbar>
                            <RichTextEditor.Content />
                          </RichTextEditor>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Description <span className="text-red-500">*</span></label>
                      {isMounted && fullDescEditor && (
                        <div className={`border rounded-lg overflow-hidden ${errors.fullDescription ? 'border-red-500' : 'border-gray-300'}`}>
                          <RichTextEditor editor={fullDescEditor}>
                            <RichTextEditor.Toolbar>
                              <RichTextEditor.ControlsGroup><RichTextEditor.Bold /><RichTextEditor.Italic /><RichTextEditor.Underline /><RichTextEditor.Strikethrough /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.H1 /><RichTextEditor.H2 /><RichTextEditor.H3 /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.BulletList /><RichTextEditor.OrderedList /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.AlignLeft /><RichTextEditor.AlignCenter /><RichTextEditor.AlignRight /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.Link /><RichTextEditor.Unlink /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup>
                                <button
                                  type="button"
                                  onMouseDown={(event) => event.preventDefault()}
                                  onClick={() => fullDescEditor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
                                  disabled={!fullDescEditor}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-gray-100 disabled:opacity-50"
                                  aria-label="Insert table"
                                  title="Insert table"
                                >
                                  <Grid className="w-4 h-4" />
                                </button>
                              </RichTextEditor.ControlsGroup>
                            </RichTextEditor.Toolbar>
                            <RichTextEditor.Content />
                          </RichTextEditor>
                          <p className="mt-2 text-xs text-gray-500">
                            Pasted tables keep their rows and columns. Use the grid button to insert a 3 × 3 table; copied multi-column page layouts may need to be pasted as a table.
                          </p>
                        </div>
                      )}
                      {errors.fullDescription && <p className="text-xs text-red-600 mt-1">{errors.fullDescription}</p>}
                    </div>
                  </div>
                </div>

                {/* Categories Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Layers className="w-5 h-5 text-black" />
                      Categories & Classification
                    </h2>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category <span className="text-red-500">*</span></label>
                        <select name="category" value={formData.category} onChange={handleChange} className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.category ? 'border-red-500' : 'border-gray-300'}`}>
                          <option value="">Select Category</option>
                          {categories.map(cat => (<option key={cat._id} value={cat._id}>{cat.name}</option>))}
                        </select>
                        {errors.category && <p className="text-xs text-red-600 mt-1">{errors.category}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subcategory <span className="text-gray-400 text-xs">(Optional)</span></label>
                        <select name="subcategory" value={formData.subcategory} onChange={handleChange} disabled={!formData.category || subcategories.length === 0} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed border-gray-300">
                          <option value="">Select Subcategory</option>
                          {subcategories.map(sub => (<option key={sub._id} value={sub._id}>{sub.name}</option>))}
                        </select>
                      </div>

                      {childSubcategories.length > 0 && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Child Subcategory <span className="text-gray-400 text-xs">(Optional)</span></label>
                          <select name="childSubcategory" value={formData.childSubcategory} onChange={handleChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition border-gray-300">
                            <option value="">Select Child Subcategory</option>
                            {childSubcategories.map(child => (<option key={child._id} value={child._id}>{child.name}</option>))}
                          </select>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Brand <span className="text-gray-400 text-xs">(Optional)</span></label>
                        <div className="flex gap-2">
                          <div className="flex-1 relative">
                            <select 
                              name="brand" 
                              value={formData.brand} 
                              onChange={handleChange} 
                              className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition appearance-none ${errors.brand ? 'border-red-500' : 'border-gray-300'}`}
                            >
                              <option value="">Select Brand</option>
                              {brands.map(brand => (
                                <option key={brand._id} value={brand._id}>
                                  {brand.name}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          </div>
                          <button 
                            type="button" 
                            onClick={() => setShowAddBrandModal(true)} 
                            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-black transition-colors flex items-center gap-2 whitespace-nowrap font-semibold"
                          >
                            <Plus className="w-4 h-4" /> Add Brand
                          </button>
                        </div>
                        
                        {formData.brand && brands.find(b => b._id === formData.brand)?.logo && (
                          <div className="mt-2 p-2 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-2">
                            <img 
                              src={brands.find(b => b._id === formData.brand).logo} 
                              alt={brands.find(b => b._id === formData.brand).name} 
                              className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="text-sm font-medium text-gray-700">
                              {brands.find(b => b._id === formData.brand).name}
                            </span>
                          </div>
                        )}
                        {errors.brand && <p className="text-xs text-red-600 mt-1">{errors.brand}</p>}
                      </div>
                      {/* Age Group */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Age Group <span className="text-gray-400 text-xs">(Optional)</span>
  </label>
  <div className="grid grid-cols-5 gap-2">
    {AGE_GROUPS.map(age => (
      <button
        key={age.value}
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, ageGroup: age.value }))}
        className={`p-2 rounded-lg border-2 transition-all text-center ${
          formData.ageGroup === age.value
            ? 'border-[#4A8A90] bg-[#D4EDEE]'
            : 'border-gray-200 hover:border-[#FFB6C1]'
        }`}
      >
        <span className="text-lg">{age.icon}</span>
        <p className="text-[10px] font-medium mt-1">{age.label}</p>
      </button>
    ))}
  </div>
</div>
                    </div>
                    
                  </div>
                </div>

                {/* Pricing & Inventory Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-black" />
                      Pricing & Inventory
                    </h2>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity <span className="text-red-500">*</span></label>
                        <input type="number" name="stockQuantity" value={formData.stockQuantity} onChange={handleNumberChange} onWheel={(e) => e.target.blur()} min="0" step="1" className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.stockQuantity ? 'border-red-500' : 'border-gray-300'}`} placeholder="0" />
                        {errors.stockQuantity && <p className="text-xs text-red-600 mt-1">{errors.stockQuantity}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Alert Quantity</label>
                        <input type="number" name="stockAlertQuantity" value={formData.stockAlertQuantity} onChange={handleNumberChange} onWheel={(e) => e.target.blur()} min="0" step="1" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" placeholder="Notify when stock reaches this level" />
                        <p className="text-xs text-gray-500 mt-1">You'll be notified when stock reaches this level</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Regular Price (৳) <span className="text-red-500">*</span></label>
                        <input type="number" name="regularPrice" value={formData.regularPrice} onChange={handleNumberChange} onWheel={(e) => e.target.blur()} min="0" step="1" className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.regularPrice ? 'border-red-500' : 'border-gray-300'}`} placeholder="0" />
                        {errors.regularPrice && <p className="text-xs text-red-600 mt-1">{errors.regularPrice}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Discount Price (৳) <span className="text-gray-400 text-xs">(Optional)</span></label>
                        <input type="number" name="discountPrice" value={formData.discountPrice} onChange={handleNumberChange} onWheel={(e) => e.target.blur()} min="0" step="1" className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.discountPrice ? 'border-red-500' : 'border-gray-300'}`} placeholder="0" />
                        {formData.discountPrice > 0 && formData.regularPrice && (
                          <p className="text-xs text-green-600 mt-1">Save: ৳{(formData.regularPrice - formData.discountPrice).toFixed(2)} ({Math.round(((formData.regularPrice - formData.discountPrice) / formData.regularPrice) * 100)}% off)</p>
                        )}
                      </div>

                      {isAdminOrSuperAdmin && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Buying Price (৳) <span className="text-amber-600 text-xs">(Admin Only)</span>
                          </label>
                          <input 
                            type="number" 
                            name="buyingPrice" 
                            value={formData.buyingPrice || ''} 
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormData(prev => ({
                                ...prev,
                                buyingPrice: value === '' ? '' : value
                              }));
                            }}
                            onWheel={(e) => e.target.blur()} 
                            min="0" 
                            step="1" 
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" 
                            placeholder="0" 
                          />
                          <p className="text-xs text-amber-600 mt-1">
                            ⚠️ This field is only visible to Super Admins and Admins
                          </p>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Packaging Cost (৳) <span className="text-gray-400 text-xs">(Optional)</span>
                        </label>
                        <input 
                          type="number" 
                          name="packagingCost" 
                          value={formData.packagingCost || ''} 
                          onChange={(e) => {
                            const value = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              packagingCost: value === '' ? '' : value
                            }));
                          }}
                          onWheel={(e) => e.target.blur()} 
                          min="0" 
                          step="1" 
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" 
                          placeholder="0" 
                        />
                        <p className="text-xs text-gray-500 mt-1">Cost of packaging materials per unit</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Delivery Cost (৳) <span className="text-gray-400 text-xs">(Optional)</span>
                        </label>
                        <input 
                          type="number" 
                          name="deliveryCost" 
                          value={formData.deliveryCost || ''} 
                          onChange={(e) => {
                            const value = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              deliveryCost: value === '' ? '' : value
                            }));
                          }}
                          onWheel={(e) => e.target.blur()} 
                          min="0" 
                          step="1" 
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" 
                          placeholder="0" 
                        />
                        <p className="text-xs text-gray-500 mt-1">Cost of delivery per unit</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Cost Per Item (৳) <span className="text-gray-400 text-xs">(Auto-calculated)</span>
                        </label>
                        <div className="relative">
                          <input 
                            type="text" 
                            name="costPerItem" 
                            value={typeof formData.costPerItem === 'string' ? formData.costPerItem : (formData.costPerItem || '')} 
                            className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition bg-gray-100 border-gray-300 cursor-not-allowed ${(typeof formData.costPerItem === 'string' && formData.costPerItem.includes('?')) ? 'text-black font-medium' : 'text-gray-700'}`} 
                            placeholder="Enter values above to calculate" 
                            readOnly 
                            disabled
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                            Auto
                          </div>
                        </div>
                        <p className="text-xs text-black mt-1 flex items-center gap-1">
                          <Info className="w-3 h-3" />
                          {typeof formData.costPerItem === 'string' && formData.costPerItem.includes('?') 
                            ? 'Fill in all three fields above to see the calculated cost' 
                            : 'Cost Per Item = Buying Price + Packaging Cost + Delivery Cost'}
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unit <span className="text-red-500">*</span></label>
                        <select name="unit" value={formData.unit} onChange={handleUnitChange} className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.unit ? 'border-red-500' : 'border-gray-300'}`}>
                          {UNIT_OPTIONS.map(unit => (<option key={unit.value} value={unit.value}>{unit.label}</option>))}
                        </select>
                        {errors.unit && <p className="text-xs text-red-600 mt-1">{errors.unit}</p>}
                      </div>
                    </div>

                    {showCustomUnit && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Custom Unit <span className="text-red-500">*</span></label>
                        <input type="text" name="customUnit" value={formData.customUnit} onChange={(e) => setFormData(prev => ({ ...prev, customUnit: e.target.value }))} className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${errors.customUnit ? 'border-red-500' : 'border-gray-300'}`} placeholder="e.g., pair, set, dozen" />
                        {errors.customUnit && <p className="text-xs text-red-600 mt-1">{errors.customUnit}</p>}
                      </div>
                    )}
                  </div>
                </div>


                {/* VARIANT SECTION */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Grid className="w-5 h-5 text-black" />
                      Product Variants <span className="text-gray-400 text-xs">(Optional)</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Add variant types like Color, Size, Material, etc. Each variant type can have multiple options with their own prices, stock, and images.</p>
                  </div>
                  <div className="p-5">
                    {variantTypes.map((vt, index) => (
                      <VariantTypeSection
                        key={vt.id || index}
                        variantType={vt}
                        onVariantTypeChange={(type) => {
                          const updated = [...variantTypes];
                          updated[index].type = type;
                          setVariantTypes(updated);
                          saveToLocalStorage();
                        }}
                        variants={vt.variants}
                        onVariantsChange={(variants) => updateVariantTypeVariants(index, variants)}
                        onRemoveType={() => removeVariantType(index)}
                        defaultPackagingCost={formData.packagingCost}
                        defaultDeliveryCost={formData.deliveryCost}
                        isAdminOrSuperAdmin={isAdminOrSuperAdmin}
                      />
                    ))}

                    {!showAddVariantType ? (
                      <button
                        type="button"
                        onClick={() => setShowAddVariantType(true)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-black border-2 border-dashed border-black/40 rounded-lg hover:bg-black/5 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        Add Variant Type
                      </button>
                    ) : (
                      <div className="border border-black/40 rounded-lg p-4 bg-black/5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Variant Type <span className="text-red-500">*</span></label>
                            <select
                              value={newVariantType}
                              onChange={(e) => setNewVariantType(e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                            >
                              <option value="">Select type...</option>
                              {VARIANT_TYPE_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                              ))}
                            </select>
                          </div>

                          {newVariantType === 'custom' && (
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Custom Type Name <span className="text-red-500">*</span></label>
                              <input
                                type="text"
                                value={customVariantTypeName}
                                onChange={(e) => setCustomVariantTypeName(e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                                placeholder="e.g., Fabric, Finish, Pattern"
                              />
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-3 mt-4">
                          <button
                            type="button"
                            onClick={addVariantType}
                            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-black transition-colors"
                          >
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Variant Type
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowAddVariantType(false);
                              setNewVariantType('');
                              setCustomVariantTypeName('');
                            }}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>


                {/* ADD-ONES SECTION */}
                <AddOnesSection 
                  addOnes={addOnes}
                  onAddProduct={handleAddAddOne}
                  onRemoveProduct={handleRemoveAddOne}
                  maxProducts={5}
                />
                <AdditionalPointsSection
                  points={additionalPoints}
                  onChange={setAdditionalPoints}
                />

                {/* Additional Information */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowAdditionalInfo(!showAdditionalInfo)}>
                      <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2"><Info className="w-5 h-5 text-black" /> Additional Information</h2>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showAdditionalInfo ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  {showAdditionalInfo && (
                    <div className="p-5">
                      <div className="space-y-4">
                        {formData.additionalInfo.map((info, index) => (
                          <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <input type="text" placeholder="Field name" value={info.fieldName} onChange={(e) => updateAdditionalInfo(index, 'fieldName', e.target.value)} className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none" />
                            <input type="text" placeholder="Field value" value={info.fieldValue} onChange={(e) => updateAdditionalInfo(index, 'fieldValue', e.target.value)} className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none" />
                            <button type="button" onClick={() => removeAdditionalInfo(index)} className="p-2 text-gray-400 hover:text-red-500"><X className="w-5 h-5" /></button>
                          </div>
                        ))}
                        <button type="button" onClick={addAdditionalInfo} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-black border-2 border-dashed border-black/40 rounded-lg hover:bg-black/5"><Plus className="w-4 h-4" /> Add Additional Information</button>
                      </div>
                    </div>
                  )}
                </div>

   

                {/* Delivery Details */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowDeliveryInfo(!showDeliveryInfo)}>
                      <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2"><Package className="w-5 h-5 text-black" /> Delivery Details <span className="text-gray-400 text-xs">(Optional)</span></h2>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showDeliveryInfo ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  {showDeliveryInfo && (
                    <div className="p-5">
                      {isMounted && deliveryInfoEditor && (
                        <div className="border border-gray-300 rounded-lg overflow-hidden">
                          <RichTextEditor editor={deliveryInfoEditor}>
                            <RichTextEditor.Toolbar>
                              <RichTextEditor.ControlsGroup><RichTextEditor.Bold /><RichTextEditor.Italic /><RichTextEditor.Underline /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.BulletList /><RichTextEditor.OrderedList /></RichTextEditor.ControlsGroup>
                              <RichTextEditor.ControlsGroup><RichTextEditor.AlignLeft /><RichTextEditor.AlignCenter /><RichTextEditor.AlignRight /></RichTextEditor.ControlsGroup>
                            </RichTextEditor.Toolbar>
                            <RichTextEditor.Content />
                          </RichTextEditor>
                        </div>
                      )}
                      <p className="text-xs text-gray-500 mt-2">Include shipping information, delivery time, and other delivery-related details</p>
                    </div>
                  )}
                </div>

                {/* ADMIN REVIEW SECTION */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <button type="button" className="w-full p-5 flex items-center justify-between text-left" onClick={() => setShowReviewForm(open => !open)}>
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" /> Add Review <span className="text-gray-400 text-xs">(Optional)</span></h2>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showReviewForm ? 'rotate-180' : ''}`} />
                  </button>
                  {showReviewForm && <div className="p-5 border-t border-black/10 space-y-4">
                    <p className="text-sm text-gray-500">Add as many reviews as you need. All completed reviews are saved when you create the product.</p>
                    {adminReviews.map((review, reviewIndex) => <div key={reviewIndex} className="space-y-4 rounded-xl border border-gray-200 bg-gray-50/50 p-4">
                      <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-gray-800">Review #{reviewIndex + 1}</h3>{adminReviews.length > 1 && <button type="button" disabled={reviewMediaUploading} onClick={() => setAdminReviews(current => current.filter((_, index) => index !== reviewIndex))} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" />Remove review</button>}</div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="text-sm font-medium text-gray-700">Reviewer Name *<input value={review.reviewerName} onChange={e => updateAdminReview(reviewIndex, 'reviewerName', e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal" placeholder="Reviewer name" /></label>
                        <label className="text-sm font-medium text-gray-700">Email (optional)<input type="email" value={review.reviewerEmail} onChange={e => updateAdminReview(reviewIndex, 'reviewerEmail', e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal" placeholder="reviewer@example.com" /></label>
                        <label className="text-sm font-medium text-gray-700">Relationship (optional)<input value={review.relationship} onChange={e => updateAdminReview(reviewIndex, 'relationship', e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal" placeholder="e.g., Parent of a 6-year-old" /></label>
                        <div className="text-sm font-medium text-gray-700"><span>Profile Photo (optional)</span><div className="mt-1 flex items-center gap-3">{review.profilePhoto && <img src={review.profilePhoto} alt="Reviewer" className="h-12 w-12 rounded-full border border-gray-200 object-cover" />}<label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${reviewMediaUploading ? 'cursor-not-allowed opacity-50' : ''}`}><Upload className="h-3.5 w-3.5" />{reviewMediaUploading ? 'Uploading...' : review.profilePhoto ? 'Change Photo' : 'Upload Photo'}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={reviewMediaUploading} onChange={e => { uploadReviewProfilePhoto(e.target.files?.[0], reviewIndex); e.target.value = ''; }} className="hidden" /></label>{review.profilePhoto && <button type="button" onClick={() => updateAdminReview(reviewIndex, 'profilePhoto', '')} className="inline-flex items-center gap-1 text-xs text-red-600"><Trash2 className="h-3.5 w-3.5" />Remove</button>}</div></div>
                      </div>
                      <label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={review.isVerifiedPurchase} onChange={e => updateAdminReview(reviewIndex, 'isVerifiedPurchase', e.target.checked)} />Mark as verified purchase</label>
                      <div><label className="mb-1 block text-sm font-medium text-gray-700">Rating *</label><div className="flex gap-1">{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" onClick={() => updateAdminReview(reviewIndex, 'rating', n)}><Star className={`h-7 w-7 ${n <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} /></button>)}</div></div>
                      <label className="block text-sm font-medium text-gray-700">Review Title (optional)<input maxLength={100} value={review.title} onChange={e => updateAdminReview(reviewIndex, 'title', e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Summarize the experience" /></label>
                      <label className="block text-sm font-medium text-gray-700">Review Comment *<textarea minLength={10} maxLength={500} rows={4} value={review.comment} onChange={e => updateAdminReview(reviewIndex, 'comment', e.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 px-3 py-2.5" placeholder="At least 10 characters" /></label>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="text-sm font-medium text-gray-700"><span>Images (optional, up to 5)</span><div><label className={`mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${reviewMediaUploading || review.images.length >= 5 ? 'cursor-not-allowed opacity-50' : ''}`}><Upload className="h-3.5 w-3.5" />{reviewMediaUploading ? 'Uploading...' : 'Upload Images'}<input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={reviewMediaUploading || review.images.length >= 5} onChange={async e => { await uploadReviewMedia(e.target.files, 'image', reviewIndex); e.target.value = ''; }} className="hidden" /></label><span className="ml-2 text-xs font-normal text-gray-400">{review.images.length}/5 uploaded</span></div>{review.images.length > 0 && <div className="mt-3 flex flex-wrap gap-3">{review.images.map((image, imageIndex) => <div key={image.publicId || image.url} className="relative"><img src={image.url} alt={`Review image ${imageIndex + 1}`} className="h-20 w-20 rounded-lg border border-gray-200 object-cover" /><button type="button" aria-label={`Remove image ${imageIndex + 1}`} onClick={() => updateAdminReview(reviewIndex, 'images', review.images.filter((_, index) => index !== imageIndex))} className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1.5 text-white"><Trash2 className="h-3.5 w-3.5" /></button></div>)}</div>}</div>
                        <div className="text-sm font-medium text-gray-700"><span>Video (optional)</span>{review.video ? <div className="mt-2 flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-2"><Video className="h-5 w-5 text-gray-500" /><a href={review.video.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-xs text-blue-600 underline">Uploaded review video</a><button type="button" onClick={() => updateAdminReview(reviewIndex, 'video', null)} className="inline-flex items-center gap-1 text-xs text-red-600"><Trash2 className="h-3.5 w-3.5" />Remove</button></div> : <label className={`mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white hover:bg-gray-800 ${reviewMediaUploading ? 'cursor-not-allowed opacity-50' : ''}`}><Video className="h-3.5 w-3.5" />{reviewMediaUploading ? 'Uploading...' : 'Upload Video'}<input type="file" accept="video/*" disabled={reviewMediaUploading} onChange={async e => { await uploadReviewMedia(e.target.files, 'video', reviewIndex); e.target.value = ''; }} className="hidden" /></label>}</div>
                      </div>
                      <div className="grid gap-3 rounded-lg bg-white p-3 sm:grid-cols-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={review.isActive} onChange={e => updateAdminReview(reviewIndex, 'isActive', e.target.checked)} />Active (auto-approve &amp; publish)</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={review.isFeatured} onChange={e => updateAdminReview(reviewIndex, 'isFeatured', e.target.checked)} />Featured review</label></div>
                    </div>)}
                    <button type="button" onClick={() => setAdminReviews(current => [...current, createEmptyAdminReview()])} className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-black/40 px-4 py-3 text-sm font-medium text-black hover:bg-black/5"><Plus className="h-4 w-4" />Add Another Review</button>
                  </div>}
                </div>

                {/* FAQ SECTION */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowFaqs(!showFaqs)}>
                      <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                        <HelpCircle className="w-5 h-5 text-black" />
                        Frequently Asked Questions <span className="text-gray-400 text-xs">(Optional)</span>
                      </h2>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showFaqs ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  {showFaqs && (
                    <div className="p-5">
                      <div className="space-y-4">
                        {formData.faqs.map((faq, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-start justify-between mb-3">
                              <span className="text-sm font-medium text-gray-700">FAQ #{index + 1}</span>
                              <button
                                type="button"
                                onClick={() => removeFaq(index)}
                                className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Question <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  value={faq.question}
                                  onChange={(e) => updateFaq(index, 'question', e.target.value)}
                                  placeholder="e.g., What is the warranty period?"
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                                />
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Answer <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                  value={faq.answer}
                                  onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                                  rows="3"
                                  placeholder="e.g., This product comes with a 2-year warranty covering manufacturing defects..."
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-none"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        <button
                          type="button"
                          onClick={addFaq}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-black border-2 border-dashed border-black/40 rounded-lg hover:bg-black/5 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Add FAQ
                        </button>
                        
                        {formData.faqs.length === 0 && (
                          <p className="text-xs text-gray-500 text-center py-2">
                            No FAQs added yet. Click the button above to add frequently asked questions about this product.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* SEO & Meta Settings */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowMeta(!showMeta)}>
                      <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2"><Search className="w-5 h-5 text-black" /> SEO & Meta Settings</h2>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showMeta ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  {showMeta && (
                    <div className="p-5">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title <span className="text-xs text-gray-400 ml-2">(70 characters max)</span></label>
                          <input type="text" value={formData.metaSettings.metaTitle} onChange={(e) => handleMetaChange('metaTitle', e.target.value)} maxLength="70" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" placeholder="e.g., Buy Wireless Headphones Online | Smart Gadget" />
                          <div className="flex justify-end mt-1"><span className={`text-xs ${formData.metaSettings.metaTitle?.length > 70 ? 'text-red-500' : 'text-gray-400'}`}>{formData.metaSettings.metaTitle?.length || 0}/70</span></div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description <span className="text-xs text-gray-400 ml-2">(160 characters max)</span></label>
                          <textarea value={formData.metaSettings.metaDescription} onChange={(e) => handleMetaChange('metaDescription', e.target.value)} maxLength="160" rows="3" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-none" placeholder="Write a compelling description that appears in search engine results..." />
                          <div className="flex justify-end mt-1"><span className={`text-xs ${formData.metaSettings.metaDescription?.length > 160 ? 'text-red-500' : 'text-gray-400'}`}>{formData.metaSettings.metaDescription?.length || 0}/160</span></div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords <span className="text-xs text-gray-400 ml-2">(Comma separated)</span></label>
                          <div className="flex gap-2">
                            <input type="text" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} onKeyPress={(e) => { if (e.key === 'Enter') { e.preventDefault(); addKeyword(); } }} className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition" placeholder="e.g., wireless headphones, bluetooth earphones" />
                            <button type="button" onClick={addKeyword} className="px-4 py-2 text-white rounded-lg bg-black hover:bg-[#0891B2]"><Plus className="w-4 h-4" /> Add</button>
                          </div>
                          {formData.metaSettings.metaKeywords?.length > 0 && (
                            <div className="mt-3 flex-wrap flex gap-2">
                              {formData.metaSettings.metaKeywords.map((keyword, index) => (
                                <div key={index} className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-black/10 text-[#004767]">
                                  <span>{keyword}</span>
                                  <button type="button" onClick={() => removeKeyword(index)} className="hover:text-red-500"><X className="w-3 h-3" /></button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Product Images Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-black" /> 
                      Product Images <span className="text-red-500">*</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Upload up to 6 images (JPG, PNG, WebP, max 5MB each, Keep Image size Ratio approximately 4:5)</p>
                  </div>
                  <div className="p-5">
                    {errors.images && <p className="text-xs text-red-600 mb-4 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.images}</p>}
                    
                    <div className="flex gap-3 mb-4">
                      <button 
                        type="button" 
                        onClick={() => fileInputRefs.current['multiple']?.click()} 
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg border-2 border-dashed border-black/40 bg-black/5 text-black hover:bg-black/10 transition-colors"
                      >
                        <Upload className="w-5 h-5" /> Upload from Device
                      </button>
                      
                      <button 
                        type="button" 
                        onClick={() => setShowMediaPicker(true)} 
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg border-2 border-dashed border-black/40 bg-black/5 text-black hover:bg-black/10 transition-colors"
                      >
                        <ImageIcon className="w-5 h-5" /> Choose from Media Library
                      </button>
                    </div>

                    <input type="file" id="multiple-images" className="hidden" accept="image/jpeg,image/jpg,image/png,image/webp" multiple onChange={handleMultipleImageSelect} ref={el => { if (el) fileInputRefs.current['multiple'] = el; }} />

                    <div className="grid grid-cols-2 gap-4">
                      {productImages.map((img, index) => (
                        <div key={index} draggable={img.preview !== null && !img.uploading} onDragStart={() => handleDragStart(index)} onDragOver={(e) => handleDragOverWithFeedback(e, index)} onDragLeave={handleDragLeave} onDrop={() => handleDropWithFeedback(index)} onDragEnd={handleDragEnd} className={`transition-all duration-200 ${draggedIndex === index ? 'opacity-50 scale-95' : ''} ${dragOverIndex === index && draggedIndex !== index && draggedIndex !== null ? 'ring-2 ring-black ring-offset-2 rounded-lg' : ''}`}>
                          {img.preview ? (
                            <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 h-40 hover:border-black transition-colors cursor-grab active:cursor-grabbing bg-gray-100">
                              <div className="absolute top-1 left-1 bg-black/50 rounded px-1.5 py-0.5 z-10"><GripVertical className="w-3 h-3 text-white" /></div>
                              <img src={img.preview} alt={`Product ${index + 1}`} className="w-full h-full object-contain bg-gray-100" />
                              {img.uploading && <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10"><Loader2 className="w-6 h-6 text-white animate-spin" /></div>}
                              <button type="button" onClick={() => removeImage(index)} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 z-20"><X className="w-3 h-3" /></button>
                              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black bg-opacity-60 text-white text-xs rounded z-10">{index + 1}</span>
                            </div>
                          ) : (
                            <div className={`border-2 border-dashed rounded-lg p-4 text-center h-40 flex flex-col items-center justify-center cursor-pointer transition-colors ${img.error ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-black hover:bg-black/5'}`} onClick={() => handleSlotClick(index)}>
                              <input type="file" ref={el => fileInputRefs.current[index] = el} className="hidden" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={(e) => handleImageChange(e, index)} />
                              <ImageIcon className={`w-8 h-8 mx-auto mb-2 ${img.error ? 'text-red-400' : 'text-gray-400'}`} />
                              <p className={`text-xs ${img.error ? 'text-red-600' : 'text-gray-600'}`}>Slot {index + 1}</p>
                              <p className="text-[10px] text-gray-400 mt-1">Click to add image</p>
                              {img.error && <p className="text-xs text-red-600 mt-1">{img.error}</p>}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-xs text-gray-500 text-center">{productImages.filter(img => img.url !== null && !img.uploading).length} of 6 images uploaded</div>
                  </div>
                </div>

                {/* Video Upload Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Video className="w-5 h-5 text-black" />
                      Product Video <span className="text-gray-400 text-xs">(Optional)</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Upload a video or add a YouTube link</p>
                  </div>
                  <div className="p-5">
                    <div className="flex gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() => setVideoType('upload')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${videoType === 'upload' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      >
                        <Upload className="w-4 h-4 inline mr-1" />
                        Upload Video
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoType('youtube')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${videoType === 'youtube' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      >
                        <Youtube className="w-4 h-4 inline mr-1" />
                        YouTube Link
                      </button>
                    </div>

                    {getVideoPreview()}

                    {videoType === 'upload' && !videoUpload.url && !videoUpload.preview && (
                      <div>
                        <div className="flex flex-col sm:flex-row gap-3 mb-4">
                          <button
                            type="button"
                            onClick={() => { if (videoInputRef.current) { videoInputRef.current.click(); } }}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg border-2 border-dashed border-black/40 bg-black/5 text-black hover:bg-black/10 transition-colors"
                          >
                            <Upload className="w-5 h-5" />
                            Upload from Device
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => { setShowVideoMediaPicker(true); }}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg border-2 border-dashed border-black/40 bg-black/5 text-black hover:bg-black/10 transition-colors"
                          >
                            <Video className="w-5 h-5" />
                            Choose from Media Library
                          </button>
                        </div>

                        <input
                          type="file"
                          ref={videoInputRef}
                          className="hidden"
                          accept="video/*"
                          onChange={handleVideoFileChange}
                        />

                        <div className="text-xs text-gray-400 text-center">
                          <p>MP4, WebM, MOV (Max 100MB)</p>
                          <p className="mt-1">Click on a button above to add a video</p>
                        </div>
                      </div>
                    )}

                    {videoType === 'youtube' && !formData.videoUrl && (
                      <div className="space-y-3">
                        <div className="relative">
                          <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                          <input
                            type="text"
                            value={youtubeUrl}
                            onChange={(e) => handleYoutubeUrlChange(e.target.value)}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                          />
                        </div>
                        <p className="text-xs text-gray-500">
                          Paste any YouTube video URL. The video will be embedded on your product page.
                        </p>
                      </div>
                    )}

                    {videoUpload.error && (
                      <p className="text-xs text-red-500 mt-2">{videoUpload.error}</p>
                    )}
                  </div>
                </div>

                {/* Rating Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Star className="w-5 h-5 text-black" />
                      Product Rating <span className="text-gray-400 text-xs">(Optional)</span>
                    </h2>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRatingChange(star)}
                          onMouseEnter={() => setRatingHover(star)}
                          onMouseLeave={() => setRatingHover(0)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star 
                            className={`w-8 h-8 ${(ratingHover || formData.rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-gray-500">
                        {formData.rating > 0 ? `${formData.rating} out of 5 stars` : 'No rating set'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">Set the initial product rating (1-5 stars) - Optional</p>
                    {formData.rating > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRatingChange(0)}
                        className="mt-2 text-xs text-red-500 hover:text-red-600 transition-colors"
                      >
                        Clear Rating
                      </button>
                    )}
                  </div>
                </div>

                {/* Featured Product */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Star className="w-5 h-5 text-black" />
                      Product Promotion
                    </h2>
                  </div>
                  <div className="p-5 space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={formData.isFeatured} 
                        onChange={(e) => setFormData(prev => ({ ...prev, isFeatured: e.target.checked }))} 
                        className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black" 
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-700">Mark as Featured Product</span>
                        <p className="text-xs text-gray-500">Featured products will appear in special sections</p>
                      </div>
                    </label>
                    {/* Promotion */}
<div className="bg-white rounded-xl shadow-sm border border-gray-200">
  <div className="p-5 border-b border-gray-200">
    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
      <Sparkles className="w-5 h-5" style={{ color: '#4A8A90' }} />
      Promotional Tag
    </h2>
  </div>
  <div className="p-5">
    <div className="grid grid-cols-2 gap-2">
      {PROMOTION_OPTIONS.map(promo => (
        <button
          key={promo.value}
          type="button"
          onClick={() => handlePromotionSelect(promo.value)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all text-sm ${
            formData.promotion === promo.value
              ? 'border-[#FFB6C1] bg-pink-50'
              : 'border-gray-200 hover:border-[#D4EDEE]'
          }`}
        >
          <span className="text-base">{promo.icon}</span>
          <span className="text-xs font-medium">{promo.label}</span>
        </button>
      ))}
    </div>

    {formData.promotion && (
      <div className="mt-3 p-2 rounded-lg" style={{ backgroundColor: '#FFF0F5' }}>
        <p className="text-xs text-gray-600">
          Selected:{' '}
          <strong>
            {PROMOTION_OPTIONS.find(p => p.value === formData.promotion)?.label}
          </strong>
        </p>
      </div>
    )}
  </div>
</div>
                  </div>
                </div>

                {/* Tags Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Tag className="w-5 h-5 text-black" />
                      Product Tag <span className="text-gray-400 text-xs font-normal">(Optional)</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Select up to one tag for your product</p>
                  </div>
                  <div className="p-5">
                    {errors.tags && <p className="text-xs text-red-600 mb-4 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.tags}</p>}
                    
                    <button
                      type="button"
                      onClick={() => setShowAddTagModal(true)}
                      className="w-full mb-4 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-black border-2 border-dashed border-black/40 rounded-lg hover:bg-black/5 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Tag
                    </button>

                    {isLoadingTags ? (
                      <div className="flex justify-center py-4">
                        <Loader2 className="w-6 h-6 animate-spin text-black" />
                      </div>
                    ) : productTags.length === 0 ? (
                      <div className="text-center py-4 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-500">No tags available. Create a tag first.</p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
                        {productTags.map(tag => {
                          const isSelected = formData.tags && formData.tags.length === 1 && formData.tags[0] === tag._id;
                          return (
                            <button
                              key={tag._id}
                              type="button"
                              onClick={() => handleTagSelect(tag._id)}
                              className={`flex items-center gap-2 px-3 py-1.5 text-xs rounded-full transition-all border ${isSelected ? 'bg-black text-white border-black ring-2 ring-black ring-offset-2 shadow-md' : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200 hover:border-gray-300'}`}
                            >
                              {tag.image && tag.image.url && (
                                <img 
                                  src={tag.image.url} 
                                  alt={tag.name} 
                                  className="w-4 h-4 rounded-full object-cover"
                                />
                              )}
                              {tag.name}
                              {isSelected && <CheckCircle className="w-3 h-3 ml-1" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                    
                    {formData.tags && formData.tags.length > 0 && (
                      <div className="mt-4 p-3 bg-black/10 rounded-lg border border-black/20">
                        <p className="text-xs font-medium text-[#004767] mb-2 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Selected Tag:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {formData.tags.map(tagId => {
                            const tag = productTags.find(t => t._id === tagId);
                            return tag ? (
                              <span key={tagId} className="inline-flex items-center gap-1 px-3 py-1.5 text-sm rounded-full bg-black text-white shadow-sm">
                                {tag.image && tag.image.url && (
                                  <img 
                                    src={tag.image.url} 
                                    alt={tag.name} 
                                    className="w-4 h-4 rounded-full object-cover"
                                  />
                                )}
                                {tag.name}
                                <button 
                                  type="button" 
                                  onClick={() => handleTagSelect(tagId)} 
                                  className="hover:opacity-70 ml-1 transition-opacity"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}
                    
                    {(!formData.tags || formData.tags.length === 0) && !errors.tags && (
                      <p className="text-xs text-gray-400 mt-3 text-center">
                        Click on a tag above to select it. Click again to deselect.
                      </p>
                    )}
                  </div>
                </div>

                {/* Status Card */}
                               {/* Status Card */}
                <div className="bg-white rounded-xl shadow-sm border border-black/20">
                  <div className="p-5 border-b border-black/20">
                    <h2 className="text-lg font-semibold text-[#004767] flex items-center gap-2">
                      <Box className="w-5 h-5 text-black" /> 
                      Product Status
                    </h2>
                  </div>
                  <div className="p-5 space-y-4">
                    {/* Active Product Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
                      <input 
                        type="checkbox" 
                        checked={formData.isActive} 
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, isActive: e.target.checked }));
                          saveToLocalStorage();
                        }}
                        className="w-5 h-5 mt-0.5 rounded border-gray-300 text-black focus:ring-black cursor-pointer" 
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-700">
                          Active Product
                        </span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formData.isActive 
                            ? 'Product will be visible to customers' 
                            : 'Product will be hidden from customers'}
                        </p>
                      </div>
                    </label>

                    {/* Coming Soon Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-amber-50 transition-colors border border-amber-100">
                      <input 
                        type="checkbox" 
                        checked={formData.comingSoon} 
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, comingSoon: e.target.checked }));
                          saveToLocalStorage();
                        }}
                        className="w-5 h-5 mt-0.5 rounded border-gray-300 text-amber-500 focus:ring-amber-500 cursor-pointer" 
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          Coming Soon
                          <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-amber-100 text-amber-700">
                            Pre-launch
                          </span>
                        </span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formData.comingSoon
                            ? 'Product shows a "Coming Soon" badge'
                            : 'Product will be shown normally'}
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
                      <input
                        type="checkbox"
                        checked={formData.animatedFigure}
                        onChange={(e) => {
                          setFormData(prev => ({
                            ...prev,
                            animatedFigure: e.target.checked,
                            animeCategory: e.target.checked ? prev.animeCategory : ''
                          }));
                          saveToLocalStorage();
                        }}
                        className="w-5 h-5 mt-0.5 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-700">Animated Figure</span>
                        <p className="text-xs text-gray-500 mt-0.5">Mark this product as an animated figure</p>
                      </div>
                    </label>

                    {formData.animatedFigure && (
                      <div className="rounded-lg border border-gray-200 p-3">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            Anime Category <span className="text-xs font-normal text-gray-400">(Optional)</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAddAnimeCategoryModal(true)}
                            aria-label="Add anime category"
                            title="Add anime category"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black text-black hover:bg-gray-50"
                          >
                            <Plus className="h-5 w-5" />
                          </button>
                        </div>
                        {animeCategories.length > 0 ? (
                          <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
                           {animeCategories.map(category => (
  <button
    key={category._id}
    type="button"
    aria-pressed={formData.animeCategory === category._id}
    onClick={() => setFormData(prev => ({
      ...prev,
      animeCategory: prev.animeCategory === category._id ? '' : category._id
    }))}
    className={`flex items-center rounded-lg border p-2 text-left transition-colors ${
      formData.animeCategory === category._id
        ? 'border-black bg-gray-100 ring-1 ring-black'
        : 'border-gray-200 hover:bg-gray-50'
    }`}
  >
    <span className="text-xs font-medium text-gray-700 break-words whitespace-normal leading-snug">
      {category.name}
    </span>
  </button>
))}
                          </div>
                        ) : (
                          <p className="text-xs text-gray-500">No anime categories yet. Add one with the plus button.</p>
                        )}
                        {formData.animeCategory && (
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, animeCategory: '' }))}
                            className="mt-2 text-xs font-medium text-gray-500 underline hover:text-gray-800"
                          >
                            Clear category selection
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Create Product Button at Bottom */}
            <div className="mt-8 flex justify-end">
              <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-lg hover:opacity-90 transition-colors disabled:opacity-50 text-sm shadow-md hover:shadow-lg">
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isSubmitting ? 'Creating Product...' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Media Library Picker - Multiple Images */}
      <MediaLibraryPicker
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={handleMediaLibrarySelect}
        multiple={true}
        maxSelect={6 - productImages.filter(img => img.url !== null && !img.uploading).length}
        currentImages={productImages.filter(img => img.url !== null).map(img => img.url)}
      />

      {/* Media Library Picker - Single Image */}
      <MediaLibraryPicker
        isOpen={showSingleMediaPicker}
        onClose={() => {
          setShowSingleMediaPicker(false);
          setSelectedSlotIndex(null);
        }}
        onSelect={handleSingleMediaLibrarySelect}
        multiple={false}
        maxSelect={1}
        currentImages={productImages.filter(img => img.url !== null).map(img => img.url)}
      />

      {/* Media Library Picker - Video */}
      <MediaLibraryPicker
        isOpen={showVideoMediaPicker}
        onClose={() => setShowVideoMediaPicker(false)}
        onSelect={handleVideoMediaLibrarySelect}
        multiple={false}
        maxSelect={1}
        currentImages={[]}
        onlyVideos={true}
      />

      {/* Slot Picker Modal - Images */}
      <ImageSlotPickerModal
        isOpen={showSlotPicker}
        onClose={() => {
          setShowSlotPicker(false);
          setSlotPickerIndex(null);
        }}
        onUploadFromDevice={handleUploadFromDevice}
        onChooseFromLibrary={handleChooseFromLibrary}
      />

    </MantineProvider>
    </ProtectedRoute>
  );
}
