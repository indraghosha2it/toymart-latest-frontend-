

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  AlertCircle,
  CheckCircle,
  Minus,
  Plus,
  ZoomIn,
  Sparkles,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Package,
  Clock,
  Check,
  Loader2,
  FolderTree,
  Maximize2,
  Zap,
  Info,
  Award,
  TrendingUp,
  Building2,
  Box,
  Scale,
  AlertTriangle,
  ChevronDown,
  MessageSquare,
  ThumbsUp,
  Filter,
  Grid,
  Layers,
  Gift,
  Eye,
  Heart,
  Share2,
  Facebook,
  Twitter,
  Instagram,
  Link2,
  HelpCircle,
   ShoppingBag
} from 'lucide-react';

import { toast } from 'sonner';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import MetadataUpdater from '../product/MetadataUpdater';
import CartSidebar from '../components/CartSidebar';
import ReviewModal from '../components/home/ReviewModal';
import ReviewMediaModal from '../components/ReviewMediaModal';
import BuyNowChoiceModal from '../components/BuyNowChoiceModal';
// ========== FONT CONSTANTS ==========
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const FONT_FAMILY_SANS = "'Raleway', 'Inter', sans-serif";
const FONT_FAMILY_SERIF = "'Playfair Display', Georgia, serif";

// ========== ACCENT ==========
const ACCENT = '#2f686e';
const ACCENT_DARK = '#24565b';

// ========== HELPERS ==========
const getTagName = (tag) => {
  if (!tag) return '';
  if (typeof tag === 'string') {
    if (/^[0-9a-fA-F]{24}$/.test(tag)) return '';
    return tag;
  }
  if (typeof tag === 'object') {
    if (tag.name) return tag.name;
    if (tag._id && typeof tag._id === 'object' && tag._id.name) return tag._id.name;
    if (tag.title) return tag.title;
    if (tag.label) return tag.label;
    if (Array.isArray(tag) && tag.length > 0) return getTagName(tag[0]);
    if (tag._id) {
      if (typeof tag._id === 'string' && /^[0-9a-fA-F]{24}$/.test(tag._id)) return '';
      if (typeof tag._id === 'object' && tag._id.name) return tag._id.name;
    }
    for (const key of ['value', 'text', 'display', 'title', 'label', 'name']) {
      if (tag[key] && typeof tag[key] === 'string') return tag[key];
    }
  }
  return String(tag);
};

const toTitleCase = (value) => String(value || '')
  .toLowerCase()
  .replace(/\b\w/g, (character) => character.toUpperCase());

const getTagStyles = (tag) => {
  const tagName = getTagName(tag);
  const styles = {
    'Best Seller': 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30',
    'Trending': 'bg-gradient-to-r from-[#2f686e] to-[#24565b] text-white shadow-lg shadow-[#2f686e]/30',
    'New Release': 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-500/30',
    'Limited Offer': 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-lg shadow-purple-500/30',
    'Flash Sale': 'bg-gradient-to-r from-[#2f686e] to-[#24565b] text-white shadow-lg shadow-[#2f686e]/30',
    'Clearance': 'bg-gradient-to-r from-gray-600 to-gray-800 text-white shadow-lg shadow-gray-500/30',
  };
  return styles[tagName] || 'bg-gradient-to-r from-[#2f686e] to-[#24565b] text-white shadow-lg shadow-[#2f686e]/30';
};

const formatPrice = (price) => (price || 0).toFixed(2);

const calculateDiscount = (regular, discount) => {
  if (regular && discount && discount < regular) {
    return Math.round(((regular - discount) / regular) * 100);
  }
  return 0;
};

const calculateDiscountPercentage = (regularPrice, discountPrice) => {
  if (regularPrice && discountPrice && discountPrice < regularPrice) {
    return Math.round(((regularPrice - discountPrice) / regularPrice) * 100);
  }
  return 0;
};


const detectHasVariants = (product) => {
  if (!product) return false;
  if (product.hasVariants === true) return true;
  if (product.hasVariant === true) return true;
  const variantTypes = Array.isArray(product.variantTypes)
    ? product.variantTypes
    : Array.isArray(product.variantOptions)
      ? product.variantOptions
      : [];
  if (variantTypes.length > 0) return true;
  return Array.isArray(product.variants) && product.variants.length > 0;
};

const getStockStatus = (quantity, alertQuantity) => {
  if (quantity <= 0) return { label: 'Out of Stock', color: 'red', icon: AlertCircle };
  if (alertQuantity > 0 && quantity <= alertQuantity) return { label: 'Low Stock', color: 'orange', icon: AlertCircle };
  return { label: 'Stock Available', color: 'green', icon: CheckCircle };
};

const truncateText = (text, limit = 35) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '...';
};

const getYouTubeThumbnail = (url) => {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([^&\s?#]+)/,
    /youtube\.com\/v\/([^&\s?#]+)/,
    /youtube\.com\/live\/([^&\s?#]+)/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg`;
    }
  }
  return null;
};

const generateVideoThumbnail = (videoUrl, callback) => {
  const video = document.createElement('video');
  video.crossOrigin = 'Anonymous';
  video.src = videoUrl;
  video.currentTime = 1.5;
  video.addEventListener('loadeddata', () => {
    setTimeout(() => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 160;
      canvas.height = 160;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.8);
      callback(thumbnailUrl);
    }, 100);
  });
  video.addEventListener('error', () => {
    console.error('Error loading video for thumbnail generation');
    callback(null);
  });
  video.load();
};

const processHtmlLinks = (html) => {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;

  // Empty table cells are normal after editing pasted content. Remove fully
  // empty rows and columns before rendering the product description.
  div.querySelectorAll('table').forEach((table) => {
    const isEmptyCell = (cell) => {
      const text = (cell.textContent || '').replace(/[\u00a0\u200b\ufeff\s]/g, '');
      const hasEmbeddedContent = cell.querySelector('img, video, audio, iframe, svg, object, embed');
      return text.length === 0 && !hasEmbeddedContent;
    };

    Array.from(table.rows).forEach((row) => {
      const cells = Array.from(row.cells);
      if (cells.length > 0 && cells.every(isEmptyCell)) row.remove();
    });

    const rows = Array.from(table.rows);
    if (rows.length === 0) {
      table.remove();
      return;
    }

    // Keep merged tables intact; their visual columns don't map one-to-one to cells.
    const cellCounts = rows.map((row) => row.cells.length);
    const hasMergedCells = rows.some((row) => Array.from(row.cells).some((cell) => cell.colSpan > 1 || cell.rowSpan > 1));
    if (hasMergedCells || new Set(cellCounts).size !== 1) return;

    const columnCount = cellCounts[0];
    const emptyColumns = [];
    for (let column = 0; column < columnCount; column += 1) {
      if (rows.every((row) => isEmptyCell(row.cells[column]))) emptyColumns.push(column);
    }

    emptyColumns.reverse().forEach((column) => {
      rows.forEach((row) => row.cells[column]?.remove());
    });

    if (rows.every((row) => row.cells.length === 0)) table.remove();
  });

  const links = div.querySelectorAll('a');
  links.forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
  return div.innerHTML;
};

// ========== SKELETON ==========
const ProductSkeleton = () => (
  <div className="min-h-screen bg-[#fdfdfd]">
    <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[45%_55%]">
        <div className="flex gap-3 animate-pulse">
          <div className="w-[90px] space-y-3">
            {[1, 2, 3].map(i => <div key={i} className="aspect-square bg-gray-100" />)}
          </div>
          <div className="flex-1 aspect-[0.85/1] bg-gray-100" />
        </div>
        <div className="space-y-4 animate-pulse">
          <div className="h-6 bg-gray-100 w-3/4" />
          <div className="h-4 bg-gray-100 w-1/2" />
          <div className="h-8 bg-gray-100 w-1/3" />
          <div className="h-11 bg-gray-100 w-full" />
          <div className="h-11 bg-gray-100 w-full" />
        </div>
      </div>
    </div>
  </div>
);

// ========== ZOOM MODAL ==========
const ZoomModal = ({ images, currentIndex, onClose, onImageChange }) => {
  const imageUrl = images[currentIndex]?.url;
  const [watermarkedUrl, setWatermarkedUrl] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  useEffect(() => {
    let active = true;
    setWatermarkedUrl(null);
    setDownloadUrl(null);
    if (!imageUrl) return () => { active = false; };

    const source = new window.Image();
    source.crossOrigin = 'anonymous';
    source.onload = () => {
      try {
        const makeCanvas = () => {
          const canvas = document.createElement('canvas');
          canvas.width = source.naturalWidth;
          canvas.height = source.naturalHeight;
          canvas.getContext('2d').drawImage(source, 0, 0);
          return canvas;
        };
        const fontSize = Math.max(20, Math.round(source.naturalWidth / 28));
        const styleContext = (context) => {
          context.font = `700 ${fontSize}px Arial, sans-serif`;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillStyle = 'rgba(255,255,255,0.55)';
          context.strokeStyle = 'rgba(20,35,40,0.38)';
          context.lineWidth = Math.max(1, fontSize / 16);
        };

        const previewCanvas = makeCanvas();
        const previewContext = previewCanvas.getContext('2d');
        styleContext(previewContext);
        previewContext.strokeText('Anime kido', previewCanvas.width / 2, previewCanvas.height / 2);
        previewContext.fillText('Anime kido', previewCanvas.width / 2, previewCanvas.height / 2);

        const downloadCanvas = makeCanvas();
        const downloadContext = downloadCanvas.getContext('2d');
        styleContext(downloadContext);
        downloadContext.save();
        downloadContext.translate(downloadCanvas.width / 2, downloadCanvas.height / 2);
        downloadContext.rotate(-Math.PI / 6);
        for (let y = -downloadCanvas.height; y <= downloadCanvas.height; y += fontSize * 5) {
          for (let x = -downloadCanvas.width; x <= downloadCanvas.width; x += fontSize * 8) {
            downloadContext.strokeText('Anime kido', x, y);
            downloadContext.fillText('Anime kido', x, y);
          }
        }
        downloadContext.restore();

        if (active) {
          setWatermarkedUrl(previewCanvas.toDataURL('image/png'));
          setDownloadUrl(downloadCanvas.toDataURL('image/png'));
        }
      } catch {
        if (active) setWatermarkedUrl(null);
      }
    };
    source.onerror = () => { if (active) setWatermarkedUrl(null); };
    source.src = imageUrl;
    return () => { active = false; };
  }, [imageUrl]);

  return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    onClick={onClose}
  >
    <div className="relative w-full h-full flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition z-10"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onImageChange((currentIndex - 1 + images.length) % images.length);
        }}
        className="absolute left-2 sm:left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition z-10"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative max-w-5xl w-full mx-2 sm:mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={watermarkedUrl || imageUrl}
          alt="Zoomed product"
          className="pointer-events-none w-full h-auto max-h-[70vh] sm:max-h-[80vh] object-contain rounded-2xl"
        />
        {downloadUrl && (
          <img
            src={downloadUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain opacity-0"
          />
        )}
      </motion.div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onImageChange((currentIndex + 1) % images.length);
        }}
        className="absolute right-2 sm:right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition z-10"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  </motion.div>
  );
};

// ========== VARIANT SELECTOR ==========
// ========== VARIANT SELECTOR ==========
const VariantSelector = ({
  variantType,
  variants,
  selectedVariants,
  onVariantSelect,
  onVariantQuantityChange,
  onVariantRemove,
  stockQuantity,
  onVariantImageSelect,
  clearPreviewTrigger,
  onPreviewCleared
}) => {
  const [expandedVariantId, setExpandedVariantId] = useState(null);
  const [previewVariantId, setPreviewVariantId] = useState(null);
  const [previewSubVariantId, setPreviewSubVariantId] = useState(null);

  useEffect(() => {
    if (clearPreviewTrigger) {
      setExpandedVariantId(null);
      setPreviewVariantId(null);
      setPreviewSubVariantId(null);
      if (onPreviewCleared) onPreviewCleared();
    }
  }, [clearPreviewTrigger, onPreviewCleared]);

  const getVariantImage = (v) => v.imagePreviews?.[0] || v.images?.[0] || null;
  const getVariantColor = (v) => v.color || null;

  const getVariantImages = (v) => {
    if (v.imagePreviews?.filter(Boolean).length > 0) return v.imagePreviews.filter(Boolean);
    if (v.images?.filter(Boolean).length > 0) return v.images.filter(Boolean);
    return [];
  };

  const getSubVariantImages = (sv) => {
    if (sv.imagePreviews?.filter(Boolean).length > 0) return sv.imagePreviews.filter(Boolean);
    if (sv.images?.filter(Boolean).length > 0) return sv.images.filter(Boolean);
    return [];
  };

  const getVariantId = (v, i) => {
    if (v.id) return String(v.id);
    if (v._id) return String(v._id);
    return `variant-${i}-${v.name?.toLowerCase().replace(/\s+/g, '-') || 'unknown'}`;
  };

  const getSubVariantId = (sv, si, vi) => {
    if (sv.id) return String(sv.id);
    if (sv._id) return String(sv._id);
    return `sub-${vi}-${si}-${sv.name?.toLowerCase().replace(/\s+/g, '-') || 'unknown'}`;
  };

  const getSubVariantKey = (sv) =>
    sv.id || sv._id || sv.subVariantId || String(sv.name).toLowerCase().replace(/\s+/g, '-');

  const renderColorCircle = (color, size = 'w-2.5 h-2.5') => {
    if (!color) return null;
    return (
      <div
        className={`${size} rounded-full border-2 border-white flex-shrink-0 shadow-sm ring-1 ring-gray-200`}
        style={{ backgroundColor: color }}
        title={color}
      />
    );
  };

  const handleVariantClick = (e, variant, index) => {
    e.stopPropagation();
    e.preventDefault();

    const variantId = getVariantId(variant, index);
    const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;
    const variantImages = getVariantImages(variant);

    if (hasSubVariants) {
      setExpandedVariantId(prev => (prev === variantId ? null : variantId));
    }

    if (previewVariantId === variantId) {
      setPreviewVariantId(null);
      setPreviewSubVariantId(null);
      if (onVariantImageSelect) onVariantImageSelect(null, null);
      return;
    }

    setPreviewVariantId(variantId);
    setPreviewSubVariantId(null);

    if (onVariantImageSelect) {
      const info = {
        regularPrice: variant.regularPrice || 0,
        discountPrice: variant.discountPrice || 0,
        stockQuantity: variant.stockQuantity || 0,
        name: variant.name,
        type: 'variant'
      };
      if (variantImages.length > 0) onVariantImageSelect(variantImages, info);
      else onVariantImageSelect(null, info);
    }
  };

  const handleSubVariantClick = (e, variant, subVariant, index, subIndex) => {
    e.stopPropagation();
    e.preventDefault();

    const variantId = getVariantId(variant, index);
    const subVariantId = getSubVariantId(subVariant, subIndex, index);
    const subImages = getSubVariantImages(subVariant);
    const variantImages = getVariantImages(variant);

    if (previewSubVariantId === subVariantId) {
      setPreviewSubVariantId(null);
      if (onVariantImageSelect) onVariantImageSelect(null, null);
      return;
    }

    setPreviewVariantId(variantId);
    setPreviewSubVariantId(subVariantId);

    const info = {
      regularPrice: subVariant.regularPrice || variant.regularPrice || 0,
      discountPrice: subVariant.discountPrice || variant.discountPrice || 0,
      stockQuantity: subVariant.stockQuantity ?? variant.stockQuantity ?? 0,
      name: subVariant.name,
      type: 'subVariant'
    };

    if (onVariantImageSelect) {
      if (subImages.length > 0) onVariantImageSelect(subImages, info);
      else if (variantImages.length > 0) onVariantImageSelect(variantImages, info);
      else onVariantImageSelect(null, info);
    }
  };

  const handleVariantToggle = (e, variant, index) => {
    e.stopPropagation();
    e.preventDefault();

    const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;
    const availableStock = hasSubVariants
      ? variant.subVariants.reduce((sum, sub) => sum + (Number(sub.stockQuantity) || 0), 0)
      : Number(variant.stockQuantity) || 0;
    if (availableStock <= 0 && !selectedVariants.some(sv => sv.variantId === getVariantId(variant, index))) {
      toast.error('This variant is out of stock');
      return;
    }
    if (hasSubVariants) return;

    const variantId = getVariantId(variant, index);
    const isSelected = selectedVariants.some(sv => sv.variantId === variantId);

    if (isSelected) {
      onVariantRemove(variantId);
    } else {
      if (selectedVariants.length >= 10) {
        toast.error('You can select up to 10 variants');
        return;
      }
      const variantImages = getVariantImages(variant);
      const newVariant = {
        variantType: variantType.type,
        variantId,
        variantName: variant.name || 'Variant',
        regularPrice: variant.regularPrice || 0,
        discountPrice: variant.discountPrice || 0,
        buyingPrice: variant.buyingPrice || 0,
        packagingCost: variant.packagingCost || 0,
        deliveryCost: variant.deliveryCost || 0,
        costPerItem: variant.costPerItem || 0,
        stockQuantity: variant.stockQuantity || 0,
        quantity: 1,
        subVariants: [],
        variantImages,
        selectedColor: variant.color || null
      };
      onVariantSelect(variantType.type, variant, newVariant);
    }
  };

  const handleSubVariantToggle = (e, variant, subVariant, variantIndex, subIndex) => {
    e.stopPropagation();
    e.preventDefault();

    if ((Number(subVariant.stockQuantity) || 0) <= 0) {
      toast.error('This variant is out of stock');
      return;
    }

    const variantId = getVariantId(variant, variantIndex);
    const subVariantId = getSubVariantId(subVariant, subIndex, variantIndex);
    const selectedVariant = selectedVariants.find(sv => sv.variantId === variantId);

    if (!selectedVariant) {
      if (selectedVariants.length >= 10) {
        toast.error('You can select up to 10 variants');
        return;
      }
      const subImages = getSubVariantImages(subVariant);
      const variantImages = getVariantImages(variant);

      const newVariant = {
        variantType: variantType.type,
        variantId,
        variantName: variant.name || 'Variant',
        regularPrice: variant.regularPrice || 0,
        discountPrice: variant.discountPrice || 0,
        buyingPrice: variant.buyingPrice || 0,
        packagingCost: variant.packagingCost || 0,
        deliveryCost: variant.deliveryCost || 0,
        costPerItem: variant.costPerItem || 0,
        stockQuantity: variant.stockQuantity || 0,
        quantity: 0,
        subVariants: [{
          ...subVariant,
          id: subVariantId,
          quantity: 1,
          subVariantImages: subImages
        }],
        variantImages
      };
      onVariantSelect(variantType.type, variant, newVariant);
      return;
    }

    const currentSubVariants = selectedVariant.subVariants || [];
    const isSubSelected = currentSubVariants.some(sv => getSubVariantKey(sv) === subVariantId);

    let updatedSubVariants;
    if (isSubSelected) {
      updatedSubVariants = currentSubVariants.filter(sv => getSubVariantKey(sv) !== subVariantId);
    } else {
      if (currentSubVariants.length >= 5) {
        toast.error('Maximum 5 sub-variants per variant');
        return;
      }
      const subImages = getSubVariantImages(subVariant);
      updatedSubVariants = [...currentSubVariants, {
        ...subVariant,
        id: subVariantId,
        quantity: 1,
        subVariantImages: subImages
      }];
    }

    onVariantSelect(variantType.type, variant, {
      ...selectedVariant,
      quantity: 0,
      subVariants: updatedSubVariants
    });
  };

  const selectedCount = selectedVariants.filter(sv => sv.variantType === variantType.type).length;

  return (
    <div className="rounded-md border-2 border-[#e8f7f8] bg-white p-3 shadow-[0_2px_12px_rgba(23,162,168,0.06)] sm:p-4">
      {/* HEADER */}
      <div className="mb-3 flex items-center justify-between">
        <h3
          className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#243b4a]"
          style={{ fontFamily: FONT_FAMILY_SANS }}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#17a2a8] text-[9px] font-bold text-white">
            {selectedCount}
          </span>
          {variantType.type} Variant
        </h3>
        <span
          className="text-[10px] font-medium text-[#0f7c81]"
          style={{ fontFamily: FONT_FAMILY_SANS }}
        >
          {selectedCount > 0 ? `${selectedCount} picked` : 'Choose your favorite'}
        </span>
      </div>

      {/* VARIANTS GRID */}
      <div className="flex flex-wrap gap-3 sm:gap-4">
        {variants.map((variant, index) => {
          const variantId = getVariantId(variant, index);
          const selectedVariant = selectedVariants.find(sv => sv.variantId === variantId);
          const isSelected = !!selectedVariant;
          const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;
          const isExpanded = expandedVariantId === variantId;
          const isPreviewed = previewVariantId === variantId;
          const variantImage = getVariantImage(variant);
          const variantColor = getVariantColor(variant);
          const variantKey = `variant-block-${index}`;

          const selectedSubCount = selectedVariant?.subVariants?.length || 0;
          const vRegular = variant.regularPrice || 0;
          const vDiscount = variant.discountPrice || 0;
          const vHasDiscount = vDiscount > 0 && vDiscount < vRegular;

          return (
            <div key={variantKey} className="flex flex-col items-center">
              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => handleVariantClick(e, variant, index)}
                  className={`relative h-16 w-16 overflow-hidden rounded-md border-2 bg-white transition-all duration-200 sm:h-[72px] sm:w-[72px] ${
                    isPreviewed || isSelected || selectedSubCount > 0
                      ? 'border-[#17a2a8] shadow-[0_2px_12px_rgba(23,162,168,0.25)] ring-2 ring-[#17a2a8]/25'
                      : 'border-[#e8f7f8] hover:border-[#ffb703] hover:shadow-[0_2px_12px_rgba(255,183,3,0.25)]'
                  }`}
                  title={variant.name}
                >
                  {variantImage ? (
                    <img src={variantImage} alt={variant.name} className="h-full w-full object-cover" />
                  ) : variantColor ? (
                    <div className="h-full w-full" style={{ backgroundColor: variantColor }} />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#f5fbfc]">
                      <Package className="h-6 w-6 text-[#17a2a8]/40" />
                    </div>
                  )}

                  {!hasSubVariants && isSelected && (
                    <span className="absolute bottom-1 left-1 flex h-4 w-4 items-center justify-center rounded-md bg-[#17a2a8] text-white shadow-md">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                  )}

                  {hasSubVariants && (
                    <span className="absolute bottom-1 right-1 flex items-center gap-0.5 rounded-md bg-[#ffb703] px-1.5 py-0.5 text-[9px] font-bold text-[#243b4a] shadow-md">
                      <Layers className="h-2.5 w-2.5" />
                      {variant.subVariants.length}
                    </span>
                  )}

                  {hasSubVariants && (
                    <span className={`absolute bottom-1 left-1 flex h-4 w-4 items-center justify-center rounded-md bg-white/95 shadow-md transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                      <ChevronDown className="h-3 w-3 text-[#243b4a]" />
                    </span>
                  )}
                </button>

                {!hasSubVariants && (
                  <button
                    type="button"
                    onClick={(e) => handleVariantToggle(e, variant, index)}
                    className={`absolute -right-1.5 -top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-md border-2 shadow-md transition-all duration-200 active:scale-90 ${
                      isSelected
                        ? 'border-[#17a2a8] bg-[#17a2a8] text-white'
                        : 'border-[#e8f7f8] bg-white text-[#17a2a8] hover:border-[#ffb703] hover:bg-[#ffb703] hover:text-[#243b4a]'
                    }`}
                    aria-label={isSelected ? 'Remove variant' : 'Add variant'}
                  >
                    {isSelected ? <Check className="h-3 w-3" strokeWidth={3} /> : <Plus className="h-3 w-3" strokeWidth={3} />}
                  </button>
                )}
              </div>

              <div className="mt-2 flex max-w-[88px] flex-col items-center">
                <div className="flex items-center gap-1">
                  {variantColor && renderColorCircle(variantColor)}
                  <p className="truncate text-center text-[10px] font-semibold text-[#243b4a]" title={variant.name}>
                    {variant.name}
                  </p>
                </div>
                {vHasDiscount ? (
                  <div className="mt-0.5 flex flex-col items-center">
                    <p className="text-[11px] font-extrabold leading-tight text-[#17a2a8]">
                      ৳{formatPrice(vDiscount)}
                    </p>
                    <p className="text-[9px] leading-tight text-gray-400 line-through">
                      ৳{formatPrice(vRegular)}
                    </p>
                  </div>
                ) : (
                  <p className="mt-0.5 text-[11px] font-extrabold leading-tight text-[#17a2a8]">
                    ৳{formatPrice(vRegular)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* SUB-VARIANTS EXPAND */}
      <AnimatePresence initial={false}>
        {expandedVariantId && (() => {
          const parentIndex = variants.findIndex(
            (v, i) => getVariantId(v, i) === expandedVariantId
          );
          if (parentIndex === -1) return null;
          const parent = variants[parentIndex];
          if (!parent.subVariants || parent.subVariants.length === 0) return null;

          const selectedParent = selectedVariants.find(
            sv => sv.variantId === expandedVariantId
          );

          return (
            <motion.div
              key={`expand-${expandedVariantId}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="mt-3 rounded-md border-2 border-dashed border-[#17a2a8]/30 bg-[#f5fbfc] p-3">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#243b4a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    <Layers className="h-3.5 w-3.5 text-[#17a2a8]" />
                    {parent.name} — Sub-Variants
                  </h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedVariantId(null);
                    }}
                    className="rounded-md p-1 text-[#243b4a] transition hover:bg-white"
                    aria-label="Close"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {parent.subVariants.map((subVariant, subIndex) => {
                    const subVariantId = getSubVariantId(subVariant, subIndex, parentIndex);
                    const isSubSelected =
                      selectedParent?.subVariants?.some(
                        sv => getSubVariantKey(sv) === subVariantId
                      ) || false;
                    const isSubPreviewed = previewSubVariantId === subVariantId;
                    const subImage = subVariant.images?.[0] || subVariant.imagePreviews?.[0] || null;
                    const subColor = subVariant.color || null;
                    const subDiscount = subVariant.discountPrice || 0;
                    const subRegular = subVariant.regularPrice || 0;
                    const hasSubDiscount = subDiscount > 0 && subDiscount < subRegular;

                    return (
                      <div key={`sub-${parentIndex}-${subIndex}`} className="flex flex-col items-center">
                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) =>
                              handleSubVariantClick(e, parent, subVariant, parentIndex, subIndex)
                            }
                            className={`relative h-16 w-16 overflow-hidden rounded-md border-2 bg-white transition-all duration-200 sm:h-[72px] sm:w-[72px] ${
                              isSubPreviewed || isSubSelected
                                ? 'border-[#17a2a8] shadow-[0_2px_12px_rgba(23,162,168,0.25)] ring-2 ring-[#17a2a8]/25'
                                : 'border-[#e8f7f8] hover:border-[#ffb703] hover:shadow-[0_2px_12px_rgba(255,183,3,0.25)]'
                            }`}
                            title={subVariant.name}
                          >
                            {subImage ? (
                              <img src={subImage} alt={subVariant.name} className="h-full w-full object-cover" />
                            ) : subColor ? (
                              <div className="h-full w-full" style={{ backgroundColor: subColor }} />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#f5fbfc]">
                                <Box className="h-6 w-6 text-[#17a2a8]/40" />
                              </div>
                            )}

                            {isSubSelected && (
                              <span className="absolute bottom-1 left-1 flex h-4 w-4 items-center justify-center rounded-md bg-[#17a2a8] text-white shadow-md">
                                <Check className="h-2.5 w-2.5" strokeWidth={3} />
                              </span>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={(e) =>
                              handleSubVariantToggle(e, parent, subVariant, parentIndex, subIndex)
                            }
                            className={`absolute -right-1.5 -top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-md border-2 shadow-md transition-all duration-200 active:scale-90 ${
                              isSubSelected
                                ? 'border-[#17a2a8] bg-[#17a2a8] text-white'
                                : 'border-[#e8f7f8] bg-white text-[#17a2a8] hover:border-[#ffb703] hover:bg-[#ffb703] hover:text-[#243b4a]'
                            }`}
                            aria-label={isSubSelected ? 'Remove' : 'Add'}
                          >
                            {isSubSelected ? <Check className="h-3 w-3" strokeWidth={3} /> : <Plus className="h-3 w-3" strokeWidth={3} />}
                          </button>
                        </div>

                        <div className="mt-2 flex max-w-[88px] flex-col items-center">
                          <div className="flex items-center gap-1">
                            {subColor && renderColorCircle(subColor)}
                            <p className="truncate text-center text-[10px] font-semibold text-[#243b4a]" title={subVariant.name}>
                              {subVariant.name}
                            </p>
                          </div>
                          {hasSubDiscount ? (
                            <div className="mt-0.5 flex flex-col items-center">
                              <p className="text-[11px] font-extrabold leading-tight text-[#17a2a8]">
                                ৳{formatPrice(subDiscount)}
                              </p>
                              <p className="text-[9px] leading-tight text-gray-400 line-through">
                                ৳{formatPrice(subRegular)}
                              </p>
                            </div>
                          ) : (
                            <p className="mt-0.5 text-[11px] font-extrabold leading-tight text-[#17a2a8]">
                              ৳{formatPrice(subRegular)}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};

const AddOnsSection = ({ addOns, onAddToCart }) => {
  const [selectedAddOns, setSelectedAddOns] = useState({});
  const [quantities, setQuantities] = useState({});
  const [addingToCart, setAddingToCart] = useState({});

  const handleAddOnToggle = (addOn) => {
    const id = addOn.productId?._id || addOn.productId;
    if (selectedAddOns[id]) {
      setSelectedAddOns(prev => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
      setQuantities(prev => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    } else {
      setSelectedAddOns(prev => ({ ...prev, [id]: addOn }));
      setQuantities(prev => ({ ...prev, [id]: 1 }));
    }
  };

  const updateQuantity = (id, newQty) => {
    if (newQty >= 1) {
      setQuantities(prev => ({ ...prev, [id]: newQty }));
    }
  };

  const handleAddToCart = async (addOn) => {
    const id = addOn.productId?._id || addOn.productId;
    const quantity = quantities[id] || 1;

    setAddingToCart(prev => ({ ...prev, [id]: true }));
    const toastId = toast.loading(`Adding ${addOn.productName} to cart...`);

    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          productId: id,
          quantity: quantity,
          selectedColor: null
        })
      });

      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token) {
          localStorage.setItem('cartSessionId', data.sessionId);
        }
        toast.success(`${addOn.productName} added to cart!`, { id: toastId });
        window.dispatchEvent(new Event('cart-update'));
        setSelectedAddOns(prev => {
          const newState = { ...prev };
          delete newState[id];
          return newState;
        });
        setQuantities(prev => {
          const newState = { ...prev };
          delete newState[id];
          return newState;
        });
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setAddingToCart(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleAddAllToCart = async () => {
    const addOnIds = Object.keys(selectedAddOns);
    if (addOnIds.length === 0) {
      toast.error('No add-ons selected');
      return;
    }

    let successCount = 0;
    let errorCount = 0;

    for (const id of addOnIds) {
      const addOn = selectedAddOns[id];
      const quantity = quantities[id] || 1;

      try {
        const token = localStorage.getItem('token');
        const sessionId = localStorage.getItem('cartSessionId');
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;
        else if (sessionId) headers['x-session-id'] = sessionId;

        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            productId: id,
            quantity: quantity,
            selectedColor: null
          })
        });

        const data = await response.json();
        if (data.success) {
          successCount++;
          if (data.sessionId && !token) {
            localStorage.setItem('cartSessionId', data.sessionId);
          }
        } else {
          errorCount++;
        }
      } catch (error) {
        console.error('Add to cart error:', error);
        errorCount++;
      }
    }

    if (successCount > 0) {
      toast.success(`${successCount} add-on(s) added to cart!`);
      window.dispatchEvent(new Event('cart-update'));
      setSelectedAddOns({});
      setQuantities({});
    } else if (errorCount > 0) {
      toast.error('Failed to add add-ons to cart');
    }
  };

  if (!addOns || addOns.length === 0) {
    return null;
  }

  const totalSelected = Object.keys(selectedAddOns).length;
  const totalItems = Object.values(quantities).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#e8f7f8] bg-white shadow-[0_4px_20px_rgba(23,162,168,0.08)]">
      {/* ================= HEADER ================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#17a2a8] to-[#0f7c81] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Gift className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3
              className="text-[12px] font-extrabold uppercase tracking-wider text-white"
              style={{ fontFamily: FONT_FAMILY_SANS }}
            >
              Add-Ons
            </h3>
            <p
              className="text-[10px] leading-tight text-white/80"
              style={{ fontFamily: FONT_FAMILY_SANS }}
            >
              Pick a little extra fun to go with it!
            </p>
          </div>
        </div>

        {totalSelected > 0 && (
          <button
            onClick={handleAddAllToCart}
            className="flex items-center gap-1.5 rounded-full bg-[#ffb703] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#243b4a] shadow-md transition hover:bg-[#ffc933] active:scale-95"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add {totalSelected} ({totalItems} items)
          </button>
        )}
      </div>

      {/* ================= LIST ================= */}
      <div className="max-h-[220px] space-y-2 overflow-y-auto p-3 scrollbar-thin">
        {addOns.map((addOn, index) => {
          const product = addOn.productId || addOn;
          const id = product._id || addOn.productId;
          const isSelected = !!selectedAddOns[id];
          const quantity = quantities[id] || 1;
          const isAdding = addingToCart[id] || false;
          const price = product.discountPrice || product.regularPrice || 0;
          const regularPrice = product.regularPrice || 0;
          const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.regularPrice;
          const discountPercent = hasDiscount
            ? Math.round(((regularPrice - product.discountPrice) / regularPrice) * 100)
            : 0;

          return (
            <div
              key={id || index}
              className={`group relative flex flex-col rounded-2xl border-2 p-2.5 transition-all duration-200 ${
                isSelected
                  ? 'border-[#17a2a8] bg-[#f5fbfc] shadow-[0_2px_12px_rgba(23,162,168,0.12)]'
                  : 'border-[#e8f7f8] bg-white hover:border-[#ffb703] hover:shadow-[0_2px_12px_rgba(255,183,3,0.15)]'
              }`}
            >
              {/* ---- ROW 1: image + name + price + toggle ---- */}
              <div className="flex items-center gap-2.5">
                {/* IMAGE */}
                <div className="relative flex-shrink-0">
                  {product.images && product.images[0] ? (
                    <img
                      src={product.images[0].url || product.images[0]}
                      alt={product.productName}
                      className="h-12 w-12 rounded-xl border-2 border-[#e8f7f8] bg-white object-cover transition group-hover:border-[#ffb703]"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#e8f7f8] bg-[#f5fbfc]">
                      <Package className="h-5 w-5 text-[#17a2a8]/40" />
                    </div>
                  )}
                </div>

                {/* NAME + PRICE + DISCOUNT % */}
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-[12px] font-semibold text-[#243b4a]"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    {product.productName}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className="text-[12px] font-extrabold text-[#17a2a8]"
                      style={{ fontFamily: FONT_FAMILY_SANS }}
                    >
                      ৳{formatPrice(price)}
                    </span>
                    {hasDiscount && (
                      <>
                        <span className="text-[10px] text-gray-400 line-through">
                          ৳{formatPrice(regularPrice)}
                        </span>
                        {discountPercent > 0 && (
                          <span className="rounded-sm bg-[#ff6b6b] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                            -{discountPercent}%
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* TOGGLE BUTTON */}
                <button
                  onClick={() => handleAddOnToggle(addOn)}
                  aria-label={isSelected ? 'Remove add-on' : 'Add add-on'}
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
                    isSelected
                      ? 'bg-[#17a2a8] text-white shadow-md'
                      : 'bg-[#e8f7f8] text-[#17a2a8] hover:bg-[#ffb703] hover:text-[#243b4a]'
                  }`}
                >
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={3} />
                  )}
                </button>
              </div>

              {/* ---- ROW 2: quantity + add (when selected) ---- */}
              {isSelected && (
                <div className="mt-2.5 flex items-center justify-between border-t-2 border-[#e8f7f8] pt-2.5">
                  {/* QUANTITY PILL */}
                  <div className="flex items-center overflow-hidden rounded-full border-2 border-[#17a2a8]/30 bg-white">
                    <button
                      onClick={() => updateQuantity(id, quantity - 1)}
                      disabled={quantity <= 1}
                      className="flex h-7 w-7 items-center justify-center text-[#243b4a] transition hover:bg-[#e8f7f8] disabled:opacity-40"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span
                      className="w-8 text-center text-[12px] font-bold text-[#243b4a]"
                      style={{ fontFamily: FONT_FAMILY_SANS }}
                    >
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(id, quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center text-[#243b4a] transition hover:bg-[#e8f7f8]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* ADD BUTTON */}
                  <button
                    onClick={() => handleAddToCart(addOn)}
                    disabled={isAdding}
                    className="flex items-center gap-1.5 rounded-full bg-[#ff6b6b] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#e05252] active:scale-95 disabled:opacity-50"
                  >
                    {isAdding ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <ShoppingCart className="h-3 w-3" />
                    )}
                    Add
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};




const RelatedProductCard = ({
  product,
  router,
  isInCart: propIsInCart,
  onViewInCart,
  onCartStatusChange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cartStatusLoading, setCartStatusLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isInCart, setIsInCart] = useState(propIsInCart || false);
  const [imageErrors, setImageErrors] = useState({});
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [showBuyNowChoice, setShowBuyNowChoice] = useState(false);

  const productId = product?._id || product?.id || 'unknown';
  const productName = product?.productName || product?.name || 'Product';
  const productSlug = product?.slug || productId;
  const regularPrice = Number(product?.regularPrice || product?.price || 0);
  const discountPrice = Number(product?.discountPrice || 0);
  const stockQuantity = Number(product?.stockQuantity || 0);

  let productImages = [];
  if (Array.isArray(product?.images)) {
    productImages = product.images
      .map((img) => (typeof img === 'string' ? img : img?.url || null))
      .filter(Boolean);
  }
  if (!productImages.length && product?.image) {
    productImages = [
      typeof product.image === 'string' ? product.image : product.image?.url || '',
    ].filter(Boolean);
  }
  if (!productImages.length) productImages = ['/placeholder-product.jpg'];

  const hasMultipleImages = productImages.length > 1;
  const discountPercent = calculateDiscountPercentage(regularPrice, discountPrice);
  const currentPrice =
    discountPrice > 0 && discountPrice < regularPrice ? discountPrice : regularPrice;

  const hasVariants = detectHasVariants(product);

  const totalVariantStock = hasVariants
    ? (product.variantTypes || []).reduce(
        (sum, vt) =>
          sum +
          (vt.variants || []).reduce((vSum, v) => {
            if (v.subVariants && v.subVariants.length > 0) {
              return (
                vSum +
                v.subVariants.reduce(
                  (svSum, sv) => svSum + (Number(sv.stockQuantity) || 0),
                  0
                )
              );
            }
            return vSum + (Number(v.stockQuantity) || 0);
          }, 0),
        0
      )
    : 0;

  const effectiveStock = hasVariants ? totalVariantStock : stockQuantity;
  const isLowStock =
    product?.stockAlertQuantity > 0 && effectiveStock <= product.stockAlertQuantity;
  const isOutOfStock = effectiveStock <= 0;
  const rating = product?.rating ? Number(product.rating) : 4.7;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => setIsInCart(propIsInCart || false), [propIsInCart]);

  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!productId || productId === 'unknown') return;
      try {
        const token = localStorage.getItem('token');
        const sessionId = localStorage.getItem('wishlistSessionId');
        if (!token && !sessionId) return;
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        else headers['x-session-id'] = sessionId;
        const response = await fetch(`${API_URL}/api/wishlist/check/${productId}`, {
          headers,
        });
        const data = await response.json();
        if (data.success) setIsLiked(data.data.inWishlist);
      } catch (error) {
        console.error('Wishlist check error:', error);
      }
    };
    fetchWishlistState();
  }, [productId]);

  useEffect(() => {
    if (!isHovered) {
      setHasUserNavigated(false);
      setActiveIndex(0);
    }
  }, [isHovered]);

  const handleToggleLike = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (likedLoading) return;
    setLikedLoading(true);
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('wishlistSessionId');
      if (!token && !sessionId) {
        sessionId = `wish_session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
        localStorage.setItem('wishlistSessionId', sessionId);
      }
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;
      const response = await fetch(`${API_URL}/api/wishlist`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('wishlistSessionId', data.sessionId);
        const nowLiked = data.isInWishlist;
        setIsLiked(nowLiked);
        toast.success(nowLiked ? 'Added to wishlist' : 'Removed from wishlist');
        window.dispatchEvent(new Event('wishlist-update'));
      } else {
        toast.error(data.error || 'Failed to update wishlist');
      }
    } catch (error) {
      console.error('Wishlist toggle error:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setLikedLoading(false);
    }
  };

  const handleAddToCart = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isInCart) {
      onViewInCart?.();
      return;
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    setCartStatusLoading(true);
    const toastId = toast.loading('Adding to cart...');
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      const response = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        toast.success('Added to cart!', { id: toastId });
        setIsInCart(true);
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));
      } else {
        toast.error(data.error || 'Failed to add to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setCartStatusLoading(false);
    }
  };

  const completeBuyNow = async (mode) => {
    if (buyNowLoading) return;
    setBuyNowLoading(true);
    const toastId = toast.loading('Preparing checkout...');
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      if (token) headers.Authorization = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      const response = await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await response.json();

      if (data.success) {
        if (data.sessionId && !token)
          localStorage.setItem('cartSessionId', data.sessionId);
        setIsInCart(true);
        onCartStatusChange?.(productId, true);
        window.dispatchEvent(new Event('cart-update'));

        sessionStorage.setItem(
          'buyNow',
          JSON.stringify({ productId, productName, productSlug, ts: Date.now() })
        );

        toast.success('Redirecting to checkout...', { id: toastId });
        window.location.href = `/checkout?buyNow=${encodeURIComponent(productId)}&buyNowMode=${mode}`;
      } else {
        toast.error(data.error || 'Failed to buy now', { id: toastId });
      }
    } catch (error) {
      console.error('Buy now error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleBuyNow = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isOutOfStock) {
      toast.error('Product is out of stock!');
      return;
    }
    if (buyNowLoading) return;
    setBuyNowLoading(true);
    const toastId = toast.loading('Checking your cart...');
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;

      const response = await fetch(`${API_URL}/api/cart`, { headers });
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.error || 'Failed to check your cart', { id: toastId });
        return;
      }
      if (data.sessionId && !token)
        localStorage.setItem('cartSessionId', data.sessionId);

      toast.dismiss(toastId);

      if (data.data?.items?.length > 0) {
        setShowBuyNowChoice(true);
        return;
      }
      await completeBuyNow('only');
    } catch (error) {
      console.error('Buy now cart check error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleViewDetails = (event) => {
    event.preventDefault();
    event.stopPropagation();
    router.push(
      hasVariants
        ? `/product/${productSlug}#variants`
        : `/product/${productSlug}`
    );
  };

  const getCurrentImage = () => {
    const imageIndex =
      isHovered && hasMultipleImages && !isMobile && !hasUserNavigated
        ? 1
        : activeIndex;
    return imageErrors[imageIndex]
      ? '/placeholder-product.jpg'
      : productImages[imageIndex] || productImages[0];
  };

  const changeImage = (event, direction) => {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveIndex((previous) =>
      direction === 'next'
        ? (previous + 1) % productImages.length
        : (previous - 1 + productImages.length) % productImages.length
    );
    setHasUserNavigated(true);
  };

  // Small devices: always show love + view icons. Desktop: hover-reveal.
  const actionVisibility = isMobile
    ? 'opacity-100'
    : 'opacity-0 group-hover:opacity-100';

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHasUserNavigated(false);
        setActiveIndex(0);
      }}
    >
      {/* Discount badge */}
      {discountPercent > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f18e83] px-2 py-1 text-[9px] font-bold text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Love + View icons */}
      <div
        className={`absolute right-3 top-3 z-30 flex flex-col gap-1.5 transition-all duration-300 ${actionVisibility}`}
      >
        <button
          type="button"
          onClick={handleToggleLike}
          disabled={likedLoading}
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#e84b5d] disabled:opacity-60"
        >
          {likedLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Heart
              size={13}
              className={isLiked ? 'fill-[#e84b5d] text-[#e84b5d]' : ''}
            />
          )}
        </button>

        <button
          type="button"
          onClick={handleViewDetails}
          aria-label="Quick view"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#789080] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:text-[#3279B7]"
        >
          <Eye size={13} />
        </button>
      </div>

      {/* Out of stock */}
      {isOutOfStock && (
        <div className="absolute inset-x-2 top-[38%] z-20 flex justify-center">
          <span className="rounded-full bg-[#252525] px-3 py-1 text-[9px] font-semibold text-white">
            Out of Stock
          </span>
        </div>
      )}

      {/* Image */}
      <Link href={`/product/${productSlug}`}>
        <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-sm bg-[#f9f6ef] sm:h-40">
          <img
            src={getCurrentImage()}
            alt={productName}
            className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
              isHovered && hasMultipleImages && activeIndex === 0 && !hasUserNavigated
                ? 'opacity-0'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />

          {/* Hover second image */}
          {hasMultipleImages && activeIndex === 0 && !hasUserNavigated && (
            <img
              src={productImages[1] || productImages[0]}
              alt={`${productName} alternate`}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-500 ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0'
              }`}
            />
          )}

          {/* Image arrows — always visible on all devices */}
          {hasMultipleImages && (
            <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={(event) => changeImage(event, 'prev')}
                aria-label="Previous image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={(event) => changeImage(event, 'next')}
                aria-label="Next image"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#3279B7] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="px-1 pt-3 text-center">
        <Link href={`/product/${productSlug}`}>
          <h3 className="truncate text-xs font-bold text-[#354538] sm:text-sm">
            {productName}
          </h3>
        </Link>

        <div className="mt-1 flex items-center justify-center gap-1">
          <div className="flex text-[#efbd43]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={10} className="fill-current" />
            ))}
          </div>
          <span className="text-[9px] text-gray-400">
            ({rating.toFixed(1)})
          </span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="text-sm font-extrabold text-[#354538]">
            Tk. {formatPrice(currentPrice)}
          </span>
          {discountPercent > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              Tk. {formatPrice(regularPrice)}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-3 flex items-center gap-1.5">
          {hasVariants ? (
            <button
              type="button"
              onClick={handleViewDetails}
              disabled={isOutOfStock}
              aria-label="Select variant"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
            >
              <CheckCircle size={13} className="shrink-0" />
              Select Variant
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={isOutOfStock || buyNowLoading}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3279B7] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#2662a0] disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
              >
                {buyNowLoading ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Zap size={13} className="shrink-0" />
                )}
                Buy Now
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock || cartStatusLoading}
                aria-label={isInCart ? 'View in cart' : 'Add to cart'}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
                  isInCart
                    ? 'bg-[#2B7D4A] text-white'
                    : 'border border-[#3279B7]/30 bg-white text-[#3279B7] hover:border-[#3279B7]'
                }`}
              >
                {cartStatusLoading ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <ShoppingCart size={13} />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      <BuyNowChoiceModal
        isOpen={showBuyNowChoice}
        product={product}
        onClose={() => setShowBuyNowChoice(false)}
        onBuyOnlyThis={() => {
          setShowBuyNowChoice(false);
          completeBuyNow('only');
        }}
        onBuyAllWithCart={() => {
          setShowBuyNowChoice(false);
          completeBuyNow('all');
        }}
      />
    </div>
  );
};




const ReviewItem = ({ review, isOwner }) => {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful || 0);
  const [isHelpful, setIsHelpful] = useState(false);
  const [markingHelpful, setMarkingHelpful] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [videoThumbnails, setVideoThumbnails] = useState({});
  const [generatingThumbnails, setGeneratingThumbnails] = useState({});
  const [mediaItems, setMediaItems] = useState([]);
  const [photoError, setPhotoError] = useState(false);
  const thumbnailGeneratedRef = useRef({});

  const FONT = "'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";

  const handleHelpful = async () => {
    if (isHelpful) return;
    setMarkingHelpful(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to mark reviews as helpful');
        return;
      }
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/reviews/${review._id}/helpful`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setHelpfulCount((prev) => prev + 1);
        setIsHelpful(true);
        toast.success('Thanks for your feedback!');
      } else {
        toast.error(data.message || 'Could not mark review as helpful');
      }
    } catch (error) {
      console.error('Error marking helpful:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setMarkingHelpful(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-[1px]">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={11}
            strokeWidth={1.6}
            className={
              star <= rating ? 'fill-[#ffb703] text-[#ffb703]' : 'text-[#dfe8e9]'
            }
          />
        ))}
      </div>
    );
  };

  const generateVideoThumbnailFn = useCallback(
    (videoUrl, videoId) => {
      if (thumbnailGeneratedRef.current[videoId] || generatingThumbnails[videoId])
        return;
      thumbnailGeneratedRef.current[videoId] = true;
      setGeneratingThumbnails((prev) => ({ ...prev, [videoId]: true }));

      const video = document.createElement('video');
      video.crossOrigin = 'Anonymous';
      video.src = videoUrl;

      const handleLoadedMetadata = () => {
        video.currentTime = 1.5;
      };

      const handleLoadedData = () => {
        setTimeout(() => {
          try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 160;
            canvas.height = 160;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.8);
            setVideoThumbnails((prev) => ({ ...prev, [videoId]: thumbnailUrl }));
            setGeneratingThumbnails((prev) => ({ ...prev, [videoId]: false }));
          } catch (error) {
            console.error('Error generating thumbnail:', error);
            setGeneratingThumbnails((prev) => ({ ...prev, [videoId]: false }));
          }
        }, 100);
      };

      const handleError = () => {
        console.error('Error loading video for thumbnail generation');
        setGeneratingThumbnails((prev) => ({ ...prev, [videoId]: false }));
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('error', handleError);
      video.load();

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('error', handleError);
      };
    },
    [generatingThumbnails]
  );

  useEffect(() => {
    const items = [];
    if (review.images && review.images.length > 0) {
      review.images.forEach((img, index) => {
        items.push({
          type: 'image',
          url: img.url,
          thumbnail: img.url,
          id: `img-${review._id}-${index}`,
        });
      });
    }
    if (review.video && review.video.url) {
      const videoId = `video-${review._id}`;
      const isYouTube =
        review.videoType === 'youtube' ||
        review.video.url?.includes('youtube.com') ||
        review.video.url?.includes('youtu.be');
      items.push({
        type: 'video',
        url: review.video.url,
        videoType: review.videoType || 'upload',
        thumbnail: review.video.thumbnail || review.video.url,
        id: videoId,
        isYouTube,
      });
      if (
        !isYouTube &&
        !videoThumbnails[videoId] &&
        !thumbnailGeneratedRef.current[videoId]
      ) {
        generateVideoThumbnailFn(review.video.url, videoId);
      }
    }
    setMediaItems(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [review._id, review.images, review.video]);

  const handleMediaClick = (index) => {
    setSelectedMediaIndex(index);
    setMediaModalOpen(true);
  };

  // ---- derived display values (same pattern as ReviewItemCard) ----
  const profilePhoto =
    review.profilePhoto ||
    review.user?.profilePicture ||
    review.user?.profilePhoto ||
    '';

  const displayName = review.isAnonymous
    ? 'Anonymous'
    : review.userName || review.user?.contactPerson || 'User';

  const relationship = review.relationship || '';

  const initials = review.isAnonymous
    ? 'A'
    : getInitials(displayName);

  const showAvatar = profilePhoto && !photoError;

  return (
    <>
      <article className="group w-full rounded-lg border border-[#e6ecec] bg-white px-4 py-3.5 transition-all duration-300 hover:border-[#cfdedf] hover:shadow-[0_4px_14px_rgba(23,162,168,0.07)] sm:px-5 sm:py-4">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {showAvatar ? (
              <img
                src={profilePhoto}
                alt={displayName}
                className="h-8 w-8 shrink-0 rounded-full border border-[#e6ecec] object-cover"
                onError={() => setPhotoError(true)}
              />
            ) : (
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#17a2a8] text-[10px] font-semibold tracking-wide text-white"
                style={{ fontFamily: FONT }}
              >
                {initials}
              </div>
            )}

            <div className="min-w-0">
              <p
                className="truncate text-[12.5px] font-semibold leading-tight text-[#243b4a]"
                style={{ fontFamily: FONT }}
              >
                {displayName}
                {relationship && (
                  <span
                    className="ml-1 font-normal italic text-[#8a9a9b]"
                    style={{ fontFamily: FONT, fontSize: '10.5px' }}
                  >
                    ({relationship})
                  </span>
                )}
              </p>
              <p
                className="mt-0.5 text-[10px] text-[#9a9a9a]"
                style={{ fontFamily: FONT }}
              >
                {formatDate(review.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isOwner && (
              <span className="rounded-full bg-[#eef8f8] px-2 py-0.5 text-[9px] font-semibold text-[#0f7c81]">
                Your Review
              </span>
            )}
            {review.status === 'pending' && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">
                Pending approval
              </span>
            )}
            {review.isVerifiedPurchase && (
              <div className="hidden items-center gap-1 rounded-full bg-[#eef8f8] px-1.5 py-[2px] sm:flex">
                <CheckCircle size={9} strokeWidth={2.2} className="text-[#17a2a8]" />
                <span
                  className="text-[7.5px] font-semibold uppercase tracking-[0.4px] text-[#0f7c81]"
                  style={{ fontFamily: FONT }}
                >
                  Verified
                </span>
              </div>
            )}
            {renderStars(review.rating)}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-2.5 h-px w-full bg-[#f0f4f4]" />

        {/* TITLE */}
        {review.title && (
          <h4
            className="mb-1 text-[12.5px] font-semibold leading-snug text-[#243b4a]"
            style={{ fontFamily: FONT }}
          >
            {review.title}
          </h4>
        )}

        {/* BODY */}
        <p
          className="text-[11.5px] leading-[1.65] text-[#5f6b6b]"
          style={{ fontFamily: FONT }}
        >
          {review.comment}
        </p>

        {review.status === 'pending' && isOwner && (
          <p className="mt-2 text-[10px] text-amber-700">
            Only you can see this review until it is approved.
          </p>
        )}

        {/* MEDIA */}
        {review.status === 'approved' && mediaItems.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {mediaItems.map((item, idx) => {
              if (item.type === 'image') {
                return (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => handleMediaClick(idx)}
                    aria-label={`View review image ${idx + 1}`}
                    className="h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-[#e6ecec] bg-[#f6f8f8] transition-transform duration-200 hover:scale-[1.05]"
                  >
                    <img
                      src={item.url}
                      alt={`Review image ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              }
              if (item.type === 'video') {
                const thumbUrl = item.isYouTube
                  ? getYouTubeThumbnail(item.url)
                  : videoThumbnails[item.id] || item.thumbnail;
                return (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => handleMediaClick(idx)}
                    aria-label="Play review video"
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-[#e6ecec] bg-black transition-transform duration-200 hover:scale-[1.05]"
                  >
                    {thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt="Video thumbnail"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center bg-[#f6f8f8]">
                        {generatingThumbnails[item.id] ? (
                          <Loader2 className="h-4 w-4 animate-spin text-[#17a2a8]" />
                        ) : (
                          <Play className="h-4 w-4 text-[#17a2a8]" />
                        )}
                      </span>
                    )}
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-[10px] text-[#17a2a8]">
                        ▶
                      </span>
                    </span>
                  </button>
                );
              }
              return null;
            })}
          </div>
        )}

        {/* SELLER REPLY */}
        {review.status === 'approved' && review.reply?.text && (
          <div className="mt-3 rounded-md border border-[#e6ecec] bg-[#f6fbfb] p-2.5">
            <p
              className="mb-1 text-[10px] font-semibold uppercase tracking-[0.4px] text-[#0f7c81]"
              style={{ fontFamily: FONT }}
            >
              Seller Response
            </p>
            <p
              className="text-[11.5px] leading-[1.6] text-[#5f6b6b]"
              style={{ fontFamily: FONT }}
            >
              {review.reply.text}
            </p>
            <p className="mt-1 text-[10px] text-[#9a9a9a]">
              {formatDate(review.reply.repliedAt)}
            </p>
          </div>
        )}

        {/* HELPFUL BUTTON */}
        {review.status === 'approved' && (
          <div className="mt-2.5 flex items-center">
            <button
              onClick={handleHelpful}
              disabled={markingHelpful || isHelpful}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                isHelpful
                  ? 'border-[#17a2a8] bg-[#eef8f8] text-[#0f7c81]'
                  : 'border-[#e6ecec] text-[#7a8a8b] hover:border-[#17a2a8] hover:text-[#0f7c81]'
              } disabled:opacity-60`}
              style={{ fontFamily: FONT }}
            >
              <ThumbsUp
                size={11}
                strokeWidth={1.8}
                className={isHelpful ? 'fill-[#17a2a8] text-[#17a2a8]' : ''}
              />
              <span>
                Helpful{helpfulCount > 0 ? ` (${helpfulCount})` : ''}
              </span>
            </button>
          </div>
        )}
      </article>

      <ReviewMediaModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        mediaItems={mediaItems}
        initialIndex={selectedMediaIndex}
        reviewTitle={review.title || review.comment?.slice(0, 50)}
      />
    </>
  );
}; 
// ========== PRODUCT INFO SIDEBAR ==========
function ProductInfoSidebar({
  inline = false,
  type,
  onTabChange,
  onClose,
  product,
  productReviewCount,
  sectionRef,
  specifications,
  hasDeliveryInfo,
  hasFaqs,
  reviews,
  reviewStats,
  loadingReviews,
  reviewPage,
  reviewTotalPages,
  reviewTotal,
  reviewFilter,
  reviewSort,
  setReviewFilter,
  setReviewSort,
  setReviewPage,
  onWriteReview,
  userReview,
  renderStarsForReview
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    if (inline) return undefined;
    if (type && !inline) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [type, inline]);

  if (!type && !inline) return null;

  const titles = {
    description: 'Toy Story',
    specifications: 'Toy Specs',
    delivery: 'Delivery Info',
    faqs: 'Fun FAQs',
    reviews: 'Happy Reviews'
  };

  const titleIcons = {
    description: '📖',
    specifications: '🧩',
    delivery: '🚚',
    faqs: '❓',
    reviews: '⭐'
  };

  return (
    <div ref={sectionRef} className={inline ? 'mt-10 scroll-mt-24' : 'fixed inset-0 z-[9999]'}>
      {!inline && <button
        type="button"
        aria-label="Close sidebar"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50 backdrop-blur-[2px]"
      />}

      <aside className={inline ? 'overflow-hidden rounded-2xl border-2 border-[#e8f7f8] bg-white shadow-[0_4px_20px_rgba(23,162,168,0.08)]' : 'absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col overflow-hidden bg-[#fffaf0] shadow-2xl animate-[slideIn_0.35s_ease-out]'}>
        {/* ================= HEADER ================= */}
        {!inline && <div className="flex h-[76px] shrink-0 items-center justify-between bg-gradient-to-r from-[#17a2a8] to-[#0f7c81] px-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-[18px] backdrop-blur-sm">
              {titleIcons[type] || '🎁'}
            </span>
            <h2
              className="text-base font-extrabold tracking-tight text-white sm:text-lg"
              style={{ fontFamily: FONT_FAMILY_SANS }}
            >
              {titles[type] || ''}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/30 active:scale-90"
          >
            <X size={22} strokeWidth={2} />
          </button>
        </div>}

        {inline && (
          <div role="tablist" aria-label="Product information" className="flex overflow-x-auto border-b border-[#e8f7f8] scrollbar-hide">
            {[
              { key: 'description', label: 'Description' },
              { key: 'specifications', label: 'Specifications' },
              { key: 'delivery', label: 'Delivery' },
              ...(hasFaqs ? [{ key: 'faqs', label: 'FAQ' }] : []),
              { key: 'reviews', label: `Reviews (${productReviewCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={type === tab.key}
                onClick={() => onTabChange(tab.key)}
                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors sm:px-6 ${type === tab.key ? 'border-[#17a2a8] text-[#0f7c81]' : 'border-transparent text-[#74838a] hover:text-[#17a2a8]'}`}
                style={{ fontFamily: FONT_FAMILY_SANS }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* ================= BODY ================= */}
        <div role={inline ? 'tabpanel' : undefined} className={inline ? 'min-h-[220px] px-4 py-5 sm:px-6 sm:py-6' : 'flex-1 overflow-y-auto px-5 py-6 sm:px-6'}>

          {/* ---------- DESCRIPTION ---------- */}
          {type === 'description' && (
            <div className="space-y-5">
              {product?.fullDescription && product.fullDescription !== '<p></p>' && (
                <div className="rounded-2xl border-2 border-[#e8f7f8] bg-white p-4">
                  <h3 className="mb-3 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#17a2a8]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#e8f7f8] text-[10px]">📖</span>
                    Product Description
                  </h3>
                  <div
                    className="product-description-content prose prose-sm max-w-none text-[#52636b]"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                    dangerouslySetInnerHTML={{ __html: processHtmlLinks(product.fullDescription) }}
                  />
                </div>
              )}

              {(!product?.fullDescription || product.fullDescription === '<p></p>') && (
                  <div className="rounded-2xl border-2 border-dashed border-[#cfe8ea] bg-white/60 py-10 text-center">
                    <p className="text-3xl">🧸</p>
                    <p className="mt-2 text-sm italic text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                      No description available.
                    </p>
                  </div>
                )}
            </div>
          )}

          {/* ---------- SPECIFICATIONS ---------- */}
          {type === 'specifications' && (
            <div className="space-y-2.5">
              {specifications && specifications.length > 0 ? (
                specifications.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-2xl border-2 border-[#e8f7f8] bg-white p-3 transition hover:border-[#ffb703]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f7f8]">
                      <item.icon className="h-4 w-4 text-[#17a2a8]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-bold text-[#243b4a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                        {item.value || 'N/A'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-[#cfe8ea] bg-white/60 py-10 text-center">
                  <p className="text-3xl">🔍</p>
                  <p className="mt-2 text-sm italic text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    No specifications available.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ---------- DELIVERY ---------- */}
          {type === 'delivery' && hasDeliveryInfo && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#e8f7f8] to-white p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#17a2a8] text-white">
                  <Truck className="h-4 w-4" />
                </span>
                <h3 className="text-base font-extrabold text-[#243b4a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                  Delivery Information
                </h3>
              </div>

              <div
                className="prose prose-sm max-w-none rounded-2xl border-2 border-[#e8f7f8] bg-white p-4 text-sm leading-relaxed text-[#52636b]"
                style={{ fontFamily: FONT_FAMILY_SANS }}
                dangerouslySetInnerHTML={{ __html: product.deliveryInfo }}
              />

              <div className="flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[#e8f7f8] pt-4">
                <span className="flex items-center gap-1.5 rounded-full bg-[#e8f7f8] px-3 py-1.5 text-[11px] font-semibold text-[#0f7c81]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                  <RotateCcw className="h-3.5 w-3.5" /> 7 Days Return
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#fff3cd] px-3 py-1.5 text-[11px] font-semibold text-[#8a6d00]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                  <ShieldCheck className="h-3.5 w-3.5" /> Safe & Secure
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#ffecec] px-3 py-1.5 text-[11px] font-semibold text-[#c04343]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                  <Award className="h-3.5 w-3.5" /> Genuine Toys
                </span>
              </div>
            </div>
          )}
          {type === 'delivery' && !hasDeliveryInfo && (
            <p className="rounded-xl border border-dashed border-[#cfe8ea] bg-white p-6 text-center text-sm text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
              Delivery information is not available.
            </p>
          )}

          {/* ---------- FAQs ---------- */}
          {type === 'faqs' && product?.faqs && product.faqs.length > 0 && (
            <div className="space-y-3">
              {product.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                      isOpen ? 'border-[#17a2a8] shadow-[0_2px_12px_rgba(23,162,168,0.15)]' : 'border-[#e8f7f8] hover:border-[#ffb703]'
                    } bg-white`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#f5fbfc]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#17a2a8] to-[#0f7c81] text-sm font-bold text-white shadow-sm">
                        {index + 1}
                      </span>
                      <span className="flex-1 text-sm font-bold text-[#243b4a] sm:text-base" style={{ fontFamily: FONT_FAMILY_SANS }}>
                        {faq.question}
                      </span>
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8f7f8] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#ffb703]' : ''}`}>
                        <ChevronDown className="h-4 w-4 text-[#243b4a]" />
                      </div>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="border-t-2 border-dashed border-[#e8f7f8] px-4 pb-4 pt-3">
                        <p className="text-sm leading-relaxed text-[#52636b]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {type === 'faqs' && (!product?.faqs || product.faqs.length === 0) && (
            <p className="rounded-xl border border-dashed border-[#cfe8ea] bg-white p-6 text-center text-sm text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
              No frequently asked questions available.
            </p>
          )}

          {/* ---------- REVIEWS ---------- */}
          {/* {type === 'reviews' && (
            <div>
              {reviewStats && reviewStats.totalReviews > 0 && (
                <div className="mb-5 flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-br from-[#e8f7f8] to-[#fffaf0] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white shadow-sm">
                      <div className="text-2xl font-extrabold leading-none text-[#17a2a8]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                        {reviewStats.averageRating.toFixed(1)}
                      </div>
                      <div className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-gray-400">out of 5</div>
                    </div>
                    <div>
                      {renderStarsForReview(Math.round(reviewStats.averageRating), 'large')}
                      <p className="mt-1 text-[11px] font-medium text-[#52636b]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                        Based on {reviewStats.totalReviews} happy review{reviewStats.totalReviews !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-[#17a2a8]" />
                  <select
                    value={reviewFilter}
                    onChange={(e) => setReviewFilter(e.target.value)}
                    className="rounded-lg border-2 border-[#e8f7f8] bg-white px-3 py-1.5 text-sm font-medium text-[#243b4a] outline-none transition focus:border-[#17a2a8]"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    <option value="all">All Reviews</option>
                    <option value="with_media">With Photos/Videos</option>
                  </select>
                  <select
                    value={reviewSort}
                    onChange={(e) => setReviewSort(e.target.value)}
                    className="rounded-lg border-2 border-[#e8f7f8] bg-white px-3 py-1.5 text-sm font-medium text-[#243b4a] outline-none transition focus:border-[#17a2a8]"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="highest">Highest Rating</option>
                    <option value="lowest">Lowest Rating</option>
                  </select>
                </div>

                <button
                  onClick={onWriteReview}
                  disabled={!!userReview}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide transition-all active:scale-95 ${
                    userReview
                      ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                      : 'bg-[#ff6b6b] text-white shadow-md hover:bg-[#e05252]'
                  }`}
                  style={{ fontFamily: FONT_FAMILY_SANS }}
                >
                  {userReview ? (
                    userReview.status === 'pending' ? (
                      <><Clock className="h-3.5 w-3.5" /> Pending</>
                    ) : (
                      <><CheckCircle className="h-3.5 w-3.5" /> Reviewed</>
                    )
                  ) : (
                    <><MessageSquare className="h-3.5 w-3.5" /> Write Review</>
                  )}
                </button>
              </div>

              {loadingReviews ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="h-7 w-7 animate-spin text-[#17a2a8]" />
                </div>
              ) : reviews.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-[#cfe8ea] bg-[#f5fbfc] py-10 text-center">
                  <p className="text-4xl">⭐</p>
                  <p className="mt-2 text-sm font-semibold text-[#243b4a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    No reviews yet
                  </p>
                  <p className="mt-1 text-xs text-[#74838a]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    Be the first to share your toy story!
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {reviews.map((review) => (
                    <ReviewItem
                      key={review._id}
                      review={review}
                      isOwner={userReview?._id === review._id}
                    />
                  ))}
                </div>
              )}

              {reviewTotalPages > 1 && (
                <div className="mt-5 flex items-center justify-between rounded-2xl border-2 border-[#e8f7f8] bg-white p-3">
                  <div className="text-xs font-medium text-[#52636b]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                    {((reviewPage - 1) * 5) + 1}–{Math.min(reviewPage * 5, reviewTotal)} of {reviewTotal}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setReviewPage((prev) => Math.max(1, prev - 1))}
                      disabled={reviewPage === 1}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f7f8] text-[#243b4a] transition hover:bg-[#17a2a8] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 active:scale-90"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setReviewPage((prev) => Math.min(reviewTotalPages, prev + 1))}
                      disabled={reviewPage === reviewTotalPages}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f7f8] text-[#243b4a] transition hover:bg-[#17a2a8] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 active:scale-90"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )} */}

          {type === 'reviews' && (
  <div className="overflow-hidden rounded-[18px] border border-[#eaeaea] bg-white px-4 py-4 sm:px-6 sm:py-5">

    {/* Heading */}
    <h2
      className="mb-5 text-lg font-bold tracking-tight text-[#243b4a] sm:text-xl"
      style={{ fontFamily: FONT_FAMILY_SERIF }}
    >
      Customer Reviews
    </h2>

    {/* Rating Summary */}
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

      <div className="flex items-center gap-4 sm:gap-6">

        {/* Rating */}
        <div className="flex min-w-[85px] flex-col items-center justify-center">
          <span
            className="text-[32px] font-semibold leading-none text-[#263b45]"
            style={{ fontFamily: FONT_FAMILY_SANS }}
          >
            {reviewStats && reviewStats.totalReviews > 0
              ? reviewStats.averageRating.toFixed(1)
              : '0.0'}
          </span>

          <div className="mt-1">
            {renderStarsForReview(
              reviewStats && reviewStats.totalReviews > 0
                ? Math.round(reviewStats.averageRating)
                : 0,
              'medium'
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-12 w-px bg-[#e5e5e5]" />

        {/* Review Count */}
        <div>
          <p
            className="text-sm font-medium text-[#344653] sm:text-base"
            style={{ fontFamily: FONT_FAMILY_SANS }}
          >
            Customer Reviews
          </p>

          <p
            className="mt-0.5 text-xs text-[#929292]"
            style={{ fontFamily: FONT_FAMILY_SANS }}
          >
            {reviewStats?.totalReviews || 0}{' '}
            {reviewStats?.totalReviews === 1 ? 'review' : 'reviews'}
          </p>
        </div>
      </div>

      {/* Write Review */}
      <button
        onClick={onWriteReview}
        disabled={!!userReview}
        className={`flex items-center justify-center gap-1.5 rounded-full border-[1.5px] px-4 py-2 text-[11px] font-bold uppercase tracking-wide transition-all sm:px-5 sm:text-xs ${
          userReview
            ? 'cursor-not-allowed border-gray-200 text-gray-400'
            : 'border-[#20a1a3] text-[#20a1a3] hover:bg-[#20a1a3] hover:text-white active:scale-95'
        }`}
        style={{ fontFamily: FONT_FAMILY_SANS }}
      >
        {userReview ? (
          userReview.status === 'pending' ? (
            <>
              <Clock className="h-3 w-3" />
              Pending
            </>
          ) : (
            <>
              <CheckCircle className="h-3 w-3" />
              Reviewed
            </>
          )
        ) : (
          'Write a Review'
        )}
      </button>
    </div>

    {/* Divider */}
    <div className="mb-4 h-px w-full bg-[#e9e9e9]" />

    {/* Filters */}
    <div className="mb-3 flex flex-wrap items-center gap-2">

      <div className="flex items-center gap-1 text-[#52636b]">
        <Filter className="h-3.5 w-3.5 text-[#20a1a3]" />
        <span className="text-[11px] font-semibold">Filter:</span>
      </div>

      <select
        value={reviewFilter}
        onChange={(e) => setReviewFilter(e.target.value)}
        className="rounded-md border border-[#e5e5e5] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#344653] outline-none focus:border-[#20a1a3]"
        style={{ fontFamily: FONT_FAMILY_SANS }}
      >
        <option value="all">All Reviews</option>
        <option value="with_media">With Photos/Videos</option>
      </select>

      <select
        value={reviewSort}
        onChange={(e) => setReviewSort(e.target.value)}
        className="rounded-md border border-[#e5e5e5] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#344653] outline-none focus:border-[#20a1a3]"
        style={{ fontFamily: FONT_FAMILY_SANS }}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="highest">Highest Rating</option>
        <option value="lowest">Lowest Rating</option>
      </select>
    </div>

    {/* Reviews */}
    {loadingReviews ? (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-[#20a1a3]" />
      </div>
    ) : reviews.length === 0 ? (
      <div className="rounded-xl border border-dashed border-[#dce9e9] bg-[#fafdfd] py-7 text-center">
        <p className="text-3xl">⭐</p>
        <p className="mt-2 text-xs font-semibold text-[#243b4a]">
          No reviews yet
        </p>
        <p className="mt-1 text-[11px] text-[#929292]">
          Be the first to share your toy story!
        </p>
      </div>
    ) : (
      <div className="space-y-1">
        {reviews.map((review) => (
          <ReviewItem
            key={review._id}
            review={review}
            isOwner={userReview?._id === review._id}
          />
        ))}
      </div>
    )}

    {/* Pagination */}
    {reviewTotalPages > 1 && (
      <div className="mt-4 flex items-center justify-between border-t border-[#eeeeee] pt-3">

        <div className="text-[11px] font-medium text-[#74838a]">
          {((reviewPage - 1) * 5) + 1}–
          {Math.min(reviewPage * 5, reviewTotal)} of {reviewTotal}
        </div>

        <div className="flex gap-1.5">
          <button
            onClick={() => setReviewPage((prev) => Math.max(1, prev - 1))}
            disabled={reviewPage === 1}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e5e5e5] text-[#344653] transition hover:border-[#20a1a3] hover:bg-[#20a1a3] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => setReviewPage((prev) => Math.min(reviewTotalPages, prev + 1))}
            disabled={reviewPage === reviewTotalPages}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e5e5e5] text-[#344653] transition hover:border-[#20a1a3] hover:bg-[#20a1a3] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    )}

  </div>
)}


        </div>
      </aside>

      <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function ReviewItemCard({ review }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const FONT = "'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";

  const reviewImages = (review.images || [])
    .map((img) => (typeof img === 'string' ? img : img?.url || null))
    .filter(Boolean);

  const reviewVideo =
    review.video && (typeof review.video === 'string' ? review.video : review.video.url)
      ? typeof review.video === 'string'
        ? review.video
        : review.video.url
      : null;

  const profilePhoto =
    review.profilePhoto ||
    review.user?.profilePicture ||
    review.user?.profilePhoto ||
    '';

  const displayName = review.isAnonymous
    ? 'Anonymous'
    : review.userName || review.user?.contactPerson || 'User';

  const relationship = review.relationship || '';

  const initials = review.isAnonymous
    ? 'A'
    : (displayName || 'U')
        .split(' ')
        .map((name) => name[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

  return (
    <>
      <article className="group w-full rounded-lg border border-[#e6ecec] bg-white px-4 py-3.5 transition-all duration-300 hover:border-[#cfdedf] hover:shadow-[0_4px_14px_rgba(23,162,168,0.07)] sm:px-5 sm:py-4">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt={displayName}
                className="h-8 w-8 shrink-0 rounded-full border border-[#e6ecec] object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}

            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#17a2a8] text-[10px] font-semibold tracking-wide text-white"
              style={{ display: profilePhoto ? 'none' : 'flex', fontFamily: FONT }}
            >
              {initials}
            </div>

            <div className="min-w-0">
              <p
                className="truncate text-[12.5px] font-semibold leading-tight text-[#243b4a]"
                style={{ fontFamily: FONT }}
              >
                {displayName}
                {relationship && (
                  <span
                    className="ml-1 font-normal italic text-[#8a9a9b]"
                    style={{ fontFamily: FONT, fontSize: '10.5px' }}
                  >
                    ({relationship})
                  </span>
                )}
              </p>
              <p
                className="mt-0.5 text-[10px] text-[#9a9a9a]"
                style={{ fontFamily: FONT }}
              >
                {new Date(review.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {review.status === 'pending' && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">
                Pending approval
              </span>
            )}
            {review.isVerifiedPurchase && (
              <div className="hidden items-center gap-1 rounded-full bg-[#eef8f8] px-1.5 py-[2px] sm:flex">
                <CheckCircle size={9} strokeWidth={2.2} className="text-[#17a2a8]" />
                <span
                  className="text-[7.5px] font-semibold uppercase tracking-[0.4px] text-[#0f7c81]"
                  style={{ fontFamily: FONT }}
                >
                  Verified
                </span>
              </div>
            )}
            <div className="flex gap-[1px]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={11}
                  strokeWidth={1.6}
                  className={
                    star <= review.rating
                      ? 'fill-[#ffb703] text-[#ffb703]'
                      : 'text-[#dfe8e9]'
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-2.5 h-px w-full bg-[#f0f4f4]" />

        {/* TITLE */}
        {review.title && (
          <h4
            className="mb-1 text-[12.5px] font-semibold leading-snug text-[#243b4a]"
            style={{ fontFamily: FONT }}
          >
            {review.title}
          </h4>
        )}

        {/* BODY */}
        <p
          className="text-[11.5px] leading-[1.65] text-[#5f6b6b]"
          style={{ fontFamily: FONT }}
        >
          {review.comment}
        </p>

        {review.status === 'pending' && (
          <p className="mt-2 text-[10px] text-amber-700">
            Only you can see this review until it is approved.
          </p>
        )}

        {/* MEDIA: images + video */}
        {(reviewImages.length > 0 || reviewVideo) && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {reviewImages.slice(0, 4).map((img, i) => (
              <button
                key={`img-${i}`}
                type="button"
                onClick={() => setSelectedImage(img)}
                aria-label={`View review image ${i + 1}`}
                className="h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-[#e6ecec] bg-[#f6f8f8] transition-transform duration-200 hover:scale-[1.05]"
              >
                <img
                  src={img}
                  alt={`Review image ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}

            {reviewVideo && (
              <button
                type="button"
                onClick={() => setSelectedVideo(reviewVideo)}
                aria-label="Play review video"
                className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-[#e6ecec] bg-black transition-transform duration-200 hover:scale-[1.05]"
              >
                <video
                  src={reviewVideo}
                  className="h-full w-full object-cover"
                  muted
                  preload="metadata"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-[10px] text-[#17a2a8]">
                    ▶
                  </span>
                </span>
              </button>
            )}
          </div>
        )}
      </article>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            aria-label="Close image preview"
            className="absolute right-6 top-4 text-3xl leading-none text-white/90 transition hover:text-white"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Review preview"
            className="max-h-[85vh] max-w-[90%] rounded-sm object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* VIDEO LIGHTBOX */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            type="button"
            aria-label="Close video preview"
            className="absolute right-6 top-4 text-3xl leading-none text-white/90 transition hover:text-white"
            onClick={() => setSelectedVideo(null)}
          >
            ×
          </button>
          <video
            src={selectedVideo}
            className="max-h-[85vh] max-w-[90%] rounded-sm object-contain"
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default function ProductClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [productIdentifier, setProductIdentifier] = useState(null);
  const [product, setProduct] = useState(null);
  const [mainRepeatedWatermarkUrl, setMainRepeatedWatermarkUrl] = useState(null);
  const [navbarLogoUrl, setNavbarLogoUrl] = useState('/images/logo.png');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomImageIndex, setZoomImageIndex] = useState(0);
  const [isInCart, setIsInCart] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [showZoom, setShowZoom] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [imageLoaded, setImageLoaded] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [videoThumbnail, setVideoThumbnail] = useState(null);
  const [generatingThumbnail, setGeneratingThumbnail] = useState(false);
  const [checkingCart, setCheckingCart] = useState(true);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselItemsPerView, setCarouselItemsPerView] = useState(6);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollIntervalRef = useRef(null);
  const [productsInCart, setProductsInCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [infoSidebar, setInfoSidebar] = useState('description');
  const reviewSectionRef = useRef(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/api/navbar`)
      .then((response) => response.json())
      .then((result) => {
        const logoUrl = result?.data?.logo?.logoUrl;
        if (!cancelled && logoUrl) setNavbarLogoUrl(logoUrl);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const [selectedVariants, setSelectedVariants] = useState([]);
  const [variantErrors, setVariantErrors] = useState([]);
  const [variantImages, setVariantImages] = useState(null);
  const [activeVariantDiscount, setActiveVariantDiscount] = useState(null);
  const [activeVariantPrice, setActiveVariantPrice] = useState(null);
  const [activeVariantRegularPrice, setActiveVariantRegularPrice] = useState(null);
  const [activeVariantStock, setActiveVariantStock] = useState(null);

  const watermarkSourceImages = variantImages?.length ? variantImages : (product?.images || []);
  const mainImageWatermarkSource = (() => {
    const image = watermarkSourceImages[activeImageIndex];
    return typeof image === 'string' ? image : image?.url || null;
  })();

  useEffect(() => {
    let active = true;
    setMainRepeatedWatermarkUrl(null);
    if (!mainImageWatermarkSource) return () => { active = false; };
    const source = new window.Image();
    source.crossOrigin = 'anonymous';
    source.onload = () => {
      if (!active) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = source.naturalWidth;
        canvas.height = source.naturalHeight;
        const context = canvas.getContext('2d');
        context.drawImage(source, 0, 0);
        const fontSize = Math.max(20, Math.round(canvas.width / 28));
        context.font = `700 ${fontSize}px Arial, sans-serif`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = 'rgba(255,255,255,0.55)';
        context.strokeStyle = 'rgba(20,35,40,0.38)';
        context.lineWidth = Math.max(1, fontSize / 16);
        context.save();
        context.translate(canvas.width / 2, canvas.height / 2);
        context.rotate(-Math.PI / 6);
        for (let y = -canvas.height; y <= canvas.height; y += fontSize * 5) {
          for (let x = -canvas.width; x <= canvas.width; x += fontSize * 8) {
            context.strokeText('Anime kido', x, y);
            context.fillText('Anime kido', x, y);
          }
        }
        context.restore();
        setMainRepeatedWatermarkUrl(canvas.toDataURL('image/png'));
      } catch {
        setMainRepeatedWatermarkUrl(null);
      }
    };
    source.src = mainImageWatermarkSource;
    return () => { active = false; };
  }, [mainImageWatermarkSource]);

  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState(null);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [previewReviews, setPreviewReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [loadingPreviewReviews, setLoadingPreviewReviews] = useState(false);
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewTotalPages, setReviewTotalPages] = useState(1);
  const [reviewTotal, setReviewTotal] = useState(0);
  const [reviewFilter, setReviewFilter] = useState('all');
  const [reviewSort, setReviewSort] = useState('newest');
  const [userReview, setUserReview] = useState(null);
  const [checkingUserReview, setCheckingUserReview] = useState(false);

  const [singleQuantity, setSingleQuantity] = useState(1);

  const [wishlist, setWishlist] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const galleryRef = useRef(null);
  const variantContainerRef = useRef(null);

  const [clearPreviewTrigger, setClearPreviewTrigger] = useState(false);
  const [previewCleared, setPreviewCleared] = useState(false);

  const openCartSidebar = () => setIsCartOpen(true);
  const closeCartSidebar = () => setIsCartOpen(false);

  const THEME = {
    teal: '#17a2a8',
    tealDark: '#0f7c81',
    sunny: '#ffb703',
    coral: '#ff6b6b',
    lavender: '#8b5cf6',
    mint: '#e8f7f8',
    cream: '#fffaf0',
    ink: '#243b4a',
  };

  const checkCartStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      else { setIsInCart(false); setCheckingCart(false); return; }
      if (!product || !product._id) { setCheckingCart(false); return; }
      const response = await fetch(`http://localhost:5000/api/cart/check/${product._id}`, { headers });
      const data = await response.json();
      if (data.success) setIsInCart(data.data.inCart || false);
      else setIsInCart(false);
    } catch (error) {
      console.error('Error checking cart status:', error);
      setIsInCart(false);
    } finally {
      setCheckingCart(false);
    }
  };

  const fetchReviews = async (page = 1) => {
    if (!product?._id) return;
    setLoadingReviews(true);
    try {
      const token = localStorage.getItem('token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const params = new URLSearchParams({
        productId: product._id,
        page: page,
        limit: 5,
        status: 'approved'
      });
      if (reviewSort === 'newest') params.append('sort', '-createdAt');
      else if (reviewSort === 'oldest') params.append('sort', 'oldest');
      else if (reviewSort === 'highest') params.append('sort', 'rating_desc');
      else if (reviewSort === 'lowest') params.append('sort', 'rating_asc');
      if (reviewFilter === 'with_media') params.append('withMedia', 'true');
      if (token) params.append('includeUserPending', 'true');
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/reviews?${params}`, { headers });
      const data = await response.json();
      if (data.success) {
        let reviewData = data.data || [];
        setReviews(reviewData);
        setReviewStats(data.stats || null);
        setReviewTotal(data.pagination?.total || 0);
        setReviewTotalPages(data.pagination?.pages || 1);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoadingReviews(false);
    }
  };

  const fetchPreviewReviews = async () => {
    if (!product?._id) return;
    setLoadingPreviewReviews(true);
    try {
      const token = localStorage.getItem('token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const params = new URLSearchParams({
        productId: product._id,
        page: 1,
        limit: 3,
        status: 'approved',
        sort: '-createdAt',
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/reviews?${params}`,
        { headers }
      );
      const data = await response.json();

      if (data.success) {
        const list = (data.data || [])
          .filter((r) => r.status === 'approved')
          .slice(0, 3);
        setPreviewReviews(userReview?.status === 'pending'
          ? [userReview, ...list.filter((review) => review._id !== userReview._id)]
          : list);
        // The endpoint stats cover all approved reviews, while data is paginated.
        // Use them for the product summary instead of stale product metadata.
        if (data.stats) setReviewStats(data.stats);
      } else {
        setPreviewReviews([]);
      }
    } catch (error) {
      console.error('Error fetching preview reviews:', error);
      setPreviewReviews([]);
    } finally {
      setLoadingPreviewReviews(false);
    }
  };

  const checkUserReview = async () => {
    const token = localStorage.getItem('token');
    if (!token || !product?._id) return;
    setCheckingUserReview(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/reviews?productId=${product._id}&userId=me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      const ownReview = data.success && data.data.length > 0 ? data.data[0] : null;
      setUserReview(ownReview);
      setPreviewReviews((current) => {
        const approved = current.filter((review) => review.status === 'approved' && review._id !== ownReview?._id);
        return ownReview?.status === 'pending' ? [ownReview, ...approved] : approved;
      });
    } catch (error) {
      console.error('Error checking user review:', error);
    } finally {
      setCheckingUserReview(false);
    }
  };

  // WISHLIST fetch
  useEffect(() => {
    const fetchWishlistState = async () => {
      if (!product?._id) return;
      try {
        const token = localStorage.getItem('token');
        const sessionId = localStorage.getItem('wishlistSessionId');
        if (!token && !sessionId) { setWishlist(false); return; }
        const headers = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;
        else headers['x-session-id'] = sessionId;
        const res = await fetch(`http://localhost:5000/api/wishlist/check/${product._id}`, { headers });
        const data = await res.json();
        const inWishlist = data?.data?.inWishlist ?? data?.inWishlist ?? data?.data?.isInWishlist ?? data?.isInWishlist ?? false;
        if (data?.success) setWishlist(Boolean(inWishlist));
      } catch (err) { console.error('Wishlist check error:', err); }
    };
    fetchWishlistState();
  }, [product?._id]);

  // WISHLIST toggle
  const handleToggleWishlist = async (e) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (wishlistLoading) return;
    if (!product?._id) { toast.error('Invalid product'); return; }
    setWishlistLoading(true);
    const previous = wishlist;
    setWishlist(!previous);
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('wishlistSessionId');
      if (!token && !sessionId) {
        sessionId = `wish_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem('wishlistSessionId', sessionId);
      }
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else headers['x-session-id'] = sessionId;
      const response = await fetch('http://localhost:5000/api/wishlist', {
        method: 'POST', headers, body: JSON.stringify({ productId: product._id }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data?.success) {
        if (data.sessionId && !token) localStorage.setItem('wishlistSessionId', data.sessionId);
        const nowLiked = data?.isInWishlist ?? data?.data?.isInWishlist ?? data?.inWishlist ?? data?.data?.inWishlist ?? !previous;
        setWishlist(Boolean(nowLiked));
        toast.success(nowLiked ? 'Added to wishlist' : 'Removed from wishlist');
        window.dispatchEvent(new Event('wishlist-update'));
      } else {
        setWishlist(previous);
        toast.error(data?.error || 'Failed to update wishlist');
      }
    } catch (error) {
      console.error('Wishlist toggle error:', error);
      setWishlist(previous);
      toast.error('Network error. Please try again.');
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleVariantSelect = (variantType, variant, updatedSelected) => {
    if (!updatedSelected) return;
    const variantId = updatedSelected.variantId;
    const existingIndex = selectedVariants.findIndex(sv => sv.variantId === variantId);
    let updatedVariants;
    if (existingIndex >= 0) {
      updatedVariants = [...selectedVariants];
      updatedVariants[existingIndex] = { ...updatedVariants[existingIndex], ...updatedSelected };
    } else {
      updatedVariants = [...selectedVariants, updatedSelected];
    }
    setSelectedVariants(updatedVariants);
    setVariantErrors([]);
  };

  const handleVariantQuantityChange = (variantId, newQuantity) => {
    setSelectedVariants(prev =>
      prev.map(sv =>
        sv.variantId === variantId
          ? { ...sv, quantity: Math.max(1, Math.min(newQuantity, sv.stockQuantity || 999)) }
          : sv
      )
    );
  };

  const handleVariantRemove = (variantId) => {
    setSelectedVariants(prev => prev.filter(sv => sv.variantId !== variantId));
    if (selectedVariants.length <= 1) {
      setVariantImages(null);
      setActiveVariantStock(null);
      setActiveVariantDiscount(null);
      setActiveVariantPrice(null);
      setActiveVariantRegularPrice(null);
    }
  };

  const handleVariantImageSelect = (images, variantInfo = null) => {
    if (images && images.length > 0) setVariantImages(images);
    else setVariantImages(null);
    setActiveVariantStock(variantInfo ? Number(variantInfo.stockQuantity) || 0 : null);
    if (variantInfo) {
      const regular = variantInfo.regularPrice || 0;
      const discount = variantInfo.discountPrice || 0;
      setActiveVariantRegularPrice(regular);
      if (discount > 0 && discount < regular) {
        const pct = Math.round(((regular - discount) / regular) * 100);
        setActiveVariantDiscount(pct);
        setActiveVariantPrice(discount);
      } else {
        setActiveVariantDiscount(null);
        setActiveVariantPrice(null);
      }
    } else {
      setActiveVariantDiscount(null);
      setActiveVariantPrice(null);
      setActiveVariantRegularPrice(null);
    }
    setActiveImageIndex(0);
  };

  const getCurrentImages = () => {
    if (variantImages && variantImages.length > 0) return variantImages.map(url => ({ url }));
    return product?.images || [];
  };

  const getAllImagesWithVariants = () => {
    const imageMap = new Map();
    (product?.images || []).forEach(img => {
      const url = typeof img === 'string' ? img : img?.url;
      if (url && !imageMap.has(url)) imageMap.set(url, { url, source: 'product' });
    });
    if (product?.variantTypes) {
      product.variantTypes.forEach(vt => {
        (vt.variants || []).forEach(variant => {
          const variantImgs = [...(variant.imagePreviews || []), ...(variant.images || [])].filter(Boolean);
          variantImgs.forEach(img => {
            const url = typeof img === 'string' ? img : img?.url;
            if (url && !imageMap.has(url)) imageMap.set(url, { url, source: 'variant' });
          });
          (variant.subVariants || []).forEach(sub => {
            const subImgs = [...(sub.imagePreviews || []), ...(sub.images || [])].filter(Boolean);
            subImgs.forEach(img => {
              const url = typeof img === 'string' ? img : img?.url;
              if (url && !imageMap.has(url)) imageMap.set(url, { url, source: 'subVariant' });
            });
          });
        });
      });
    }
    return Array.from(imageMap.values());
  };

  const getTotalVariantQuantity = () => {
    return selectedVariants.reduce((sum, sv) => {
      if (sv.subVariants && sv.subVariants.length > 0) {
        const subTotal = sv.subVariants.reduce((s, sub) => s + (sub.quantity || 0), 0);
        return sum + subTotal;
      }
      return sum + (sv.quantity || 0);
    }, 0);
  };

  const getTotalVariantPrice = () => {
    return selectedVariants.reduce((sum, sv) => {
      if (sv.subVariants && sv.subVariants.length > 0) {
        const subTotal = sv.subVariants.reduce((s, sub) => {
          const subPrice = sub.discountPrice > 0 && sub.discountPrice < sub.regularPrice ? sub.discountPrice : sub.regularPrice;
          return s + (subPrice * (sub.quantity || 0));
        }, 0);
        return sum + subTotal;
      }
      const price = sv.discountPrice > 0 && sv.discountPrice < sv.regularPrice ? sv.discountPrice : sv.regularPrice;
      return sum + (price * (sv.quantity || 0));
    }, 0);
  };

  const hasVariantSelections = () => selectedVariants.length > 0;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!product || window.location.hash !== '#variants') return;
    const frame = window.requestAnimationFrame(() => {
      variantContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [product]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        variantContainerRef.current &&
        !variantContainerRef.current.contains(event.target) &&
        !galleryRef.current?.contains(event.target)
      ) {
        setVariantImages(null);
        setActiveVariantStock(null);
        setActiveVariantDiscount(null);
        setActiveVariantPrice(null);
        setActiveVariantRegularPrice(null);
        setActiveImageIndex(0);
        setClearPreviewTrigger(prev => !prev);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let id = searchParams.get('id');
    if (!id) {
      const cleanPath = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
      const segments = cleanPath.split('/');
      if (segments[0] === 'product' && segments[1]) id = segments[1];
    }
    if (id && id !== productIdentifier) setProductIdentifier(id);
  }, [searchParams, pathname]);

  useEffect(() => {
    if (productIdentifier) fetchProductDetails();
  }, [productIdentifier]);

  useEffect(() => {
    if (product?.videoUrl && product?.videoType !== 'youtube' && !videoThumbnail && !generatingThumbnail) {
      setGeneratingThumbnail(true);
      generateVideoThumbnail(product.videoUrl, (thumbnail) => {
        if (thumbnail) setVideoThumbnail(thumbnail);
        setGeneratingThumbnail(false);
      });
    }
  }, [product?.videoUrl, product?.videoType]);

  useEffect(() => {
    if (product && product._id) {
      checkCartStatus();
      checkUserReview();
      fetchPreviewReviews();
    }
  }, [product]);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (product && product._id) { setCheckingCart(true); checkCartStatus(); }
    };
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [product]);

  useEffect(() => {
    const handleAuthChange = () => {
      if (product && product._id) {
        setIsInCart(false);
        setCheckingCart(true);
        setTimeout(() => { checkCartStatus(); checkUserReview(); }, 100);
      }
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, [product]);

  useEffect(() => {
    const handleFocus = () => {
      if (product && product._id) checkCartStatus();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [product]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setCarouselItemsPerView(2);
      else if (window.innerWidth < 768) setCarouselItemsPerView(2);
      else if (window.innerWidth < 1024) setCarouselItemsPerView(3);
      else setCarouselItemsPerView(6);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isAutoScrolling && relatedProducts.length > carouselItemsPerView) {
      autoScrollIntervalRef.current = setInterval(() => {
        setCarouselIndex((prev) => {
          const totalSlides = Math.ceil(relatedProducts.length / carouselItemsPerView);
          if (prev >= totalSlides - 1) return 0;
          return prev + 1;
        });
      }, 5000);
    }
    return () => {
      if (autoScrollIntervalRef.current) clearInterval(autoScrollIntervalRef.current);
    };
  }, [isAutoScrolling, relatedProducts.length, carouselItemsPerView]);

  useEffect(() => {
    const refreshRelatedProductsStatus = async () => {
      if (relatedProducts.length === 0) return;
      const productIds = relatedProducts.map(p => p._id);
      const token = localStorage.getItem('token');
      const cartSessionId = localStorage.getItem('cartSessionId');
      const cartHeaders = {};
      if (token) cartHeaders['Authorization'] = `Bearer ${token}`;
      else if (cartSessionId) cartHeaders['x-session-id'] = cartSessionId;
      try {
        const cartResponse = await fetch('http://localhost:5000/api/cart/check-status', {
          method: 'POST',
          headers: { ...cartHeaders, 'Content-Type': 'application/json' },
          body: JSON.stringify({ productIds })
        });
        const cartData = await cartResponse.json();
        if (cartData.success) setProductsInCart(cartData.data);
      } catch (error) { console.error('Error refreshing cart status:', error); }
    };
    refreshRelatedProductsStatus();
    const handleCartUpdate = () => refreshRelatedProductsStatus();
    window.addEventListener('cart-update', handleCartUpdate);
    return () => window.removeEventListener('cart-update', handleCartUpdate);
  }, [relatedProducts]);

  useEffect(() => {
    if (product?._id && infoSidebar === 'reviews') {
      fetchReviews(reviewPage);
    }
  }, [product?._id, infoSidebar, reviewPage, reviewFilter, reviewSort]);

  const fetchProductDetails = async () => {
    if (!productIdentifier) {
      toast.error('Product not found');
      router.push('/products');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/products/${encodeURIComponent(productIdentifier)}`);
      const data = await response.json();
      if (data.success) {
        const productData = data.data.product;
        setProduct(productData);
        setRelatedProducts(data.data.relatedProducts || []);
        if (productData.slug) {
          const currentPath = window.location.pathname;
          const normalizedCurrentPath = currentPath.replace(/\/+$/, '');
          const expectedPath = `/product/${productData.slug}`;
          if (normalizedCurrentPath !== expectedPath) {
            window.history.replaceState({}, '', expectedPath);
          }
        }
        if (productData.hasVariants && productData.variantTypes) setSelectedVariants([]);
      } else {
        toast.error('Product not found');
        router.push('/products');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const hasVariants = product?.hasVariants && product?.variantTypes && product.variantTypes.length > 0;
    if (hasVariants) {
      if (!hasVariantSelections()) {
        toast.error('Please select at least one variant before adding to cart');
        return;
      }
      for (const sv of selectedVariants) {
        if (sv.subVariants && sv.subVariants.length > 0) {
          for (const sub of sv.subVariants) {
            if (Number(sub.stockQuantity) <= 0 || Number(sub.quantity) < 1 || Number(sub.quantity) > Number(sub.stockQuantity)) {
              toast.error(`Not enough stock for ${sub.name}. Available: ${sub.stockQuantity}`);
              return;
            }
          }
        } else {
          if (Number(sv.stockQuantity) <= 0 || Number(sv.quantity) < 1 || Number(sv.quantity) > Number(sv.stockQuantity)) {
            toast.error(`Not enough stock for ${sv.variantName}. Available: ${sv.stockQuantity}`);
            return;
          }
        }
      }
    }
    if (product.stockQuantity <= 0 && !hasVariants) { toast.error('Out of stock'); return; }

    setAddingToCart(true);
    const toastId = toast.loading('Adding items to cart...');
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      let successCount = 0;
      let errorCount = 0;
      let lastResponseData = null;

      if (!hasVariants) {
        const finalQuantity = singleQuantity === '' || singleQuantity === null ? 1 : singleQuantity;
        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST', headers,
          body: JSON.stringify({ productId: product._id, quantity: finalQuantity, selectedColor: null })
        });
        const data = await response.json();
        lastResponseData = data;
        if (data.success) successCount++; else errorCount++;
      } else {
        for (const sv of selectedVariants) {
          if (sv.subVariants && sv.subVariants.length > 0) {
            for (const sub of sv.subVariants) {
              let actualVariantName = sv.variantName || sv.name || 'Variant';
              if (product.variantTypes) {
                for (const vt of product.variantTypes) {
                  for (const v of vt.variants || []) {
                    if (v.id === sv.variantId || v._id?.toString() === sv.variantId) {
                      actualVariantName = v.name || actualVariantName;
                      break;
                    }
                  }
                }
              }
              const subResponse = await fetch('http://localhost:5000/api/cart', {
                method: 'POST', headers,
                body: JSON.stringify({
                  productId: product._id,
                  quantity: sub.quantity || 1,
                  variantId: sv.variantId,
                  variantName: actualVariantName,
                  variantType: sv.variantType || sv.type || 'default',
                  subVariantId: sub.id || sub._id,
                  subVariantName: sub.name || 'Sub-Variant',
                  selectedColor: sub.color || sv.selectedColor || null,
                  variantRegularPrice: sub.regularPrice || sv.variantRegularPrice || 0,
                  variantDiscountPrice: sub.discountPrice || sv.variantDiscountPrice || 0,
                  image: sub.images?.[0] || sub.subVariantImages?.[0] || sv.variantImages?.[0] || null,
                  variantImage: sub.images?.[0] || sub.subVariantImages?.[0] || sv.variantImages?.[0] || null
                })
              });
              const subData = await subResponse.json();
              if (subData.success) {
                successCount++;
                if (subData.sessionId && !token) localStorage.setItem('cartSessionId', subData.sessionId);
              } else errorCount++;
            }
          } else {
            let actualVariantName = sv.variantName || sv.name || 'Variant';
            if (product.variantTypes) {
              for (const vt of product.variantTypes) {
                for (const v of vt.variants || []) {
                  if (v.id === sv.variantId || v._id?.toString() === sv.variantId) {
                    actualVariantName = v.name || actualVariantName;
                    break;
                  }
                }
              }
            }
            const response = await fetch('http://localhost:5000/api/cart', {
              method: 'POST', headers,
              body: JSON.stringify({
                productId: product._id,
                quantity: sv.quantity || 1,
                variantId: sv.variantId,
                variantName: actualVariantName,
                variantType: sv.variantType || sv.type || 'default',
                selectedColor: sv.selectedColor || null,
                variantRegularPrice: sv.variantRegularPrice || sv.regularPrice || 0,
                variantDiscountPrice: sv.variantDiscountPrice || sv.discountPrice || 0,
                image: sv.variantImages?.[0] || null,
                variantImage: sv.variantImages?.[0] || null
              })
            });
            const data = await response.json();
            lastResponseData = data;
            if (data.success) {
              successCount++;
              if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
            } else errorCount++;
          }
        }
      }

      if (successCount > 0) {
        if (lastResponseData?.sessionId && !token) localStorage.setItem('cartSessionId', lastResponseData.sessionId);
        setIsInCart(true);
        toast.success(`${successCount} item(s) added to cart!`, { id: toastId });
        window.dispatchEvent(new Event('cart-update'));
        setTimeout(() => window.dispatchEvent(new Event('cart-update')), 500);
        if (hasVariants) {
          setSelectedVariants([]);
          setVariantImages(null);
          setActiveVariantStock(null);
          setActiveVariantDiscount(null);
          setActiveVariantPrice(null);
          setActiveVariantRegularPrice(null);
        } else {
          setSingleQuantity(1);
        }
      } else {
        toast.error('Failed to add items to cart', { id: toastId });
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error', { id: toastId });
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    const hasVariants = product?.hasVariants && product?.variantTypes && product.variantTypes.length > 0;
    if (hasVariants) {
      if (!hasVariantSelections()) {
        toast.error('Please select at least one variant before proceeding');
        return;
      }
      for (const sv of selectedVariants) {
        if (sv.subVariants && sv.subVariants.length > 0) {
          for (const sub of sv.subVariants) {
            if (Number(sub.stockQuantity) <= 0 || Number(sub.quantity) < 1 || Number(sub.quantity) > Number(sub.stockQuantity)) {
              toast.error(`Not enough stock for ${sub.name}. Available: ${sub.stockQuantity}`);
              return;
            }
          }
        } else {
          if (Number(sv.stockQuantity) <= 0 || Number(sv.quantity) < 1 || Number(sv.quantity) > Number(sv.stockQuantity)) {
            toast.error(`Not enough stock for ${sv.variantName}. Available: ${sv.stockQuantity}`);
            return;
          }
        }
      }
    }
    if (product.stockQuantity <= 0 && !hasVariants) { toast.error('Out of stock'); return; }

    setAddingToCart(true);
    const toastId = toast.loading('Processing...');
    try {
      const token = localStorage.getItem('token');
      let sessionId = localStorage.getItem('cartSessionId');
      if (!token && !sessionId) {
        sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        localStorage.setItem('cartSessionId', sessionId);
      }
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;

      let successCount = 0;
      let lastResponseData = null;

      if (!hasVariants) {
        const finalQuantity = singleQuantity === '' || singleQuantity === null ? 1 : singleQuantity;
        const response = await fetch('http://localhost:5000/api/cart', {
          method: 'POST', headers,
          body: JSON.stringify({ productId: product._id, quantity: finalQuantity, selectedColor: null })
        });
        const data = await response.json();
        lastResponseData = data;
        if (data.success) {
          successCount++;
          if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
        }
      } else {
        for (const sv of selectedVariants) {
          if (sv.subVariants && sv.subVariants.length > 0) {
            for (const sub of sv.subVariants) {
              let actualVariantName = sv.variantName || sv.name || 'Variant';
              if (product.variantTypes) {
                for (const vt of product.variantTypes) {
                  for (const v of vt.variants || []) {
                    if (v.id === sv.variantId || v._id?.toString() === sv.variantId) {
                      actualVariantName = v.name || actualVariantName;
                      break;
                    }
                  }
                }
              }
              const subResponse = await fetch('http://localhost:5000/api/cart', {
                method: 'POST', headers,
                body: JSON.stringify({
                  productId: product._id,
                  quantity: sub.quantity || 1,
                  variantId: sv.variantId,
                  variantName: actualVariantName,
                  variantType: sv.variantType || sv.type || 'default',
                  subVariantId: sub.id || sub._id,
                  subVariantName: sub.name || 'Sub-Variant',
                  selectedColor: sub.color || sv.selectedColor || null,
                  variantRegularPrice: sub.regularPrice || sv.variantRegularPrice || 0,
                  variantDiscountPrice: sub.discountPrice || sv.variantDiscountPrice || 0,
                  image: sub.images?.[0] || sub.subVariantImages?.[0] || sv.variantImages?.[0] || null,
                  variantImage: sub.images?.[0] || sub.subVariantImages?.[0] || sv.variantImages?.[0] || null
                })
              });
              const subData = await subResponse.json();
              if (subData.success) successCount++;
            }
          } else {
            let actualVariantName = sv.variantName || sv.name || 'Variant';
            if (product.variantTypes) {
              for (const vt of product.variantTypes) {
                for (const v of vt.variants || []) {
                  if (v.id === sv.variantId || v._id?.toString() === sv.variantId) {
                    actualVariantName = v.name || actualVariantName;
                    break;
                  }
                }
              }
            }
            const response = await fetch('http://localhost:5000/api/cart', {
              method: 'POST', headers,
              body: JSON.stringify({
                productId: product._id,
                quantity: sv.quantity || 1,
                variantId: sv.variantId,
                variantName: actualVariantName,
                variantType: sv.variantType || sv.type || 'default',
                selectedColor: sv.selectedColor || null,
                variantRegularPrice: sv.variantRegularPrice || sv.regularPrice || 0,
                variantDiscountPrice: sv.variantDiscountPrice || sv.discountPrice || 0,
                image: sv.variantImages?.[0] || null,
                variantImage: sv.variantImages?.[0] || null
              })
            });
            const data = await response.json();
            lastResponseData = data;
            if (data.success) {
              successCount++;
              if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
            }
          }
        }
      }

      if (successCount > 0) {
        setIsInCart(true);
        window.dispatchEvent(new Event('cart-update'));
        toast.success('Redirecting to checkout...', { id: toastId });
        setTimeout(() => router.push('/checkout'), 500);
      } else {
        toast.error(lastResponseData?.error || 'Failed to process', { id: toastId });
      }
    } catch (error) {
      console.error('Buy now error:', error);
      toast.error('Network error', { id: toastId });
    } finally {
      setAddingToCart(false);
    }
  };

  const handleAddOnToCart = async (addOn) => {
    const id = addOn.productId?._id || addOn.productId;
    const toastId = toast.loading(`Adding ${addOn.productName} to cart...`);
    try {
      const token = localStorage.getItem('token');
      const sessionId = localStorage.getItem('cartSessionId');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      else if (sessionId) headers['x-session-id'] = sessionId;
      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST', headers, body: JSON.stringify({ productId: id, quantity: 1 })
      });
      const data = await response.json();
      if (data.success) {
        if (data.sessionId && !token) localStorage.setItem('cartSessionId', data.sessionId);
        toast.success(`${addOn.productName} added to cart!`, { id: toastId });
        window.dispatchEvent(new Event('cart-update'));
      } else toast.error(data.error || 'Failed to add to cart', { id: toastId });
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Network error. Please try again.', { id: toastId });
    }
  };

  const renderStarsForReview = (rating, size = 'small') => {
    const starSize = size === 'small' ? 'w-4 h-4' : 'w-5 h-5';
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`${starSize} ${star <= rating ? 'fill-[#f5a623] text-[#f5a623]' : 'text-gray-300'}`} />
        ))}
      </div>
    );
  };

  const preloadImage = (src) => { const img = new window.Image(); img.src = src; };
  const handleCarouselInteraction = () => { setIsAutoScrolling(false); setTimeout(() => setIsAutoScrolling(true), 5000); };
  const handlePrevSlide = () => { handleCarouselInteraction(); setCarouselIndex((prev) => Math.max(0, prev - 1)); };
  const handleNextSlide = () => { handleCarouselInteraction(); const totalSlides = Math.ceil(relatedProducts.length / carouselItemsPerView); setCarouselIndex((prev) => Math.min(prev + 1, totalSlides - 1)); };

  const shareOnFacebook = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };
  const shareOnTwitter = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = product?.productName || '';
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };
  const shareOnWhatsApp = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = product?.productName || '';
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + url)}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };
  const shareNative = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const title = product?.productName || '';
    if (typeof navigator !== 'undefined' && navigator.share) {
      try { await navigator.share({ title, text: title, url }); } catch (_) {}
    } else {
      try { await navigator.clipboard.writeText(url); toast.success('Link copied to clipboard'); }
      catch (_) { toast.error('Could not copy link'); }
    }
  };
  const copyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try { await navigator.clipboard.writeText(url); toast.success('Link copied to clipboard'); }
    catch (_) { toast.error('Could not copy link'); }
  };

  if (!productIdentifier || loading) return <ProductSkeleton />;

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf0]">
        <div className="text-center">
          <Package className="mx-auto mb-4 h-16 w-16 text-gray-300" />
          <h2 className="mb-2 text-xl font-semibold text-[#243b4a]">Oops! Toy Not Found</h2>
          <p className="mb-4 text-gray-500">The toy you are looking for has wandered off.</p>
          <Link href="/products" className="inline-block rounded-full bg-[#17a2a8] px-6 py-2 text-white transition hover:bg-[#0f7c81]">
            Browse Toys
          </Link>
        </div>
      </div>
    );
  }

  const baseDiscountPercent = calculateDiscount(product.regularPrice, product.discountPrice);
  const discountPercent = activeVariantDiscount !== null ? activeVariantDiscount : baseDiscountPercent;
  const baseCurrentPrice = product.discountPrice && product.discountPrice < product.regularPrice ? product.discountPrice : product.regularPrice;
  const currentPrice = activeVariantPrice !== null ? activeVariantPrice : baseCurrentPrice;
  const displayRegularPrice = activeVariantRegularPrice !== null ? activeVariantRegularPrice : product.regularPrice;

  const stockStatus = getStockStatus(product.stockQuantity, product.stockAlertQuantity);
  const StockIcon = stockStatus.icon;

  const currentImages = getCurrentImages();
  const allImagesWithVariants = getAllImagesWithVariants();
  const productImages = (variantImages && variantImages.length > 0) ? currentImages : allImagesWithVariants;

  const hasVideo = product.videoUrl && product.videoUrl.trim() !== '';
  const mediaItems = [...productImages];
  if (hasVideo) mediaItems.push({ type: 'video', url: product.videoUrl, videoType: product.videoType });
  const mainMedia = mediaItems[activeImageIndex];
  const isMainVideo = mainMedia?.type === 'video';
  const mainImage = !isMainVideo ? mainMedia?.url : null;
  const mainVideoUrl = isMainVideo ? mainMedia?.url : null;
  const mainVideoType = isMainVideo ? mainMedia?.videoType : null;

  const categoryHierarchy = [];
  if (product.categoryName) categoryHierarchy.push(product.categoryName);
  if (product.subcategoryName) categoryHierarchy.push(product.subcategoryName);
  if (product.childSubcategoryName) categoryHierarchy.push(product.childSubcategoryName);

  const hasDeliveryInfo = product.deliveryInfo && product.deliveryInfo !== '<p></p>' && product.deliveryInfo.trim() !== '';
  const hasFaqs = product.faqs && Array.isArray(product.faqs) && product.faqs.length > 0;

  const specifications = [
    { label: 'Brand', value: product.brand, icon: Building2 },
    { label: 'SKU', value: product.skuCode, icon: Package },
    { label: 'Stock', value: `${product.stockQuantity} units available`, icon: Package },
    { label: 'Category', value: product.categoryName, icon: FolderTree },
    { label: 'Subcategory', value: product.subcategoryName, icon: FolderTree },
    { label: 'Unit', value: product.unit === 'pcs' ? 'Pieces' : product.unit || 'N/A', icon: Scale },
  ].filter(item => item.value);
  if (product.animatedFigure === true) {
    specifications.push({ label: 'Figure Type', value: 'Action Figure', icon: Sparkles });
    const animeCategoryName = typeof product.animeCategory === 'object'
      ? product.animeCategory?.name
      : product.animeCategoryName;
    if (animeCategoryName) {
      specifications.push({ label: 'Anime Category', value: animeCategoryName, icon: FolderTree });
    }
  }
  if (product.additionalInfo && product.additionalInfo.length > 0) {
    product.additionalInfo.forEach(info => {
      if (info.fieldName && info.fieldValue) {
        specifications.push({ label: info.fieldName, value: info.fieldValue, icon: Info });
      }
    });
  }

  const hasVariants = product.hasVariants && product.variantTypes && product.variantTypes.length > 0;
  const totalVariantQuantity = getTotalVariantQuantity();
  const totalVariantPrice = getTotalVariantPrice();
  const selectedStock = selectedVariants.length
    ? selectedVariants.reduce((sum, variant) => sum + (
        variant.subVariants?.length
          ? variant.subVariants.reduce((subSum, sub) => subSum + (Number(sub.stockQuantity) || 0), 0)
          : Number(variant.stockQuantity) || 0
      ), 0)
    : Number(product.stockQuantity) || 0;
  const displayedStock = hasVariants && selectedVariants.length ? selectedStock : (Number(product.stockQuantity) || 0);
  const stockToShow = activeVariantStock !== null ? activeVariantStock : displayedStock;
  const stockAvailable = stockToShow > 0;

  const productRating = Number(
    reviewStats?.averageRating ?? product.reviewStats?.averageRating ?? product.rating ?? 0
  );
  const productReviewCount = Number(
    reviewStats?.totalReviews ?? product.reviewStats?.totalReviews ?? product.totalReviews ?? product.reviewCount ?? 0
  );

  const totalMedia = mediaItems.length;
  const goPrevImage = () => { setActiveImageIndex((prev) => (prev - 1 + totalMedia) % totalMedia); setIsZoomed(false); };
  const goNextImage = () => { setActiveImageIndex((prev) => (prev + 1) % totalMedia); setIsZoomed(false); };

  return (
    <>
      {product && <MetadataUpdater product={product} />}
      <Navbar />
      <main className="min-h-screen bg-[#fffaf0] text-[#243b4a] lg:pt-0 -mt-16">
        <div className="mx-auto max-w-[1400px] px-4 py-4 md:px-6 lg:px-8 lg:pt-6">

          {/* BREADCRUMB */}
          <div className="mb-5 flex flex-wrap items-center gap-1 text-[11px] text-gray-400">
            <Link href="/" className="hover:text-[#243b4a]">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#243b4a]">Toys</Link>
            {categoryHierarchy.map((cat, idx) => (
              <React.Fragment key={idx}><span>/</span><span>{cat}</span></React.Fragment>
            ))}
            <span>/</span>
            <span className="font-medium text-gray-600">{truncateText(product.productName, 40)}</span>
          </div>

          {/* PRODUCT TOP */}
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-[42%_58%]">

            {/* IMAGE GALLERY */}
            <div className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-[70px] lg:self-start" ref={galleryRef}>
              <div className="relative w-full">
                <div
                  className="relative aspect-[6/5] overflow-hidden rounded-sm bg-white"
                  onMouseEnter={() => !isMainVideo && !isMobile && setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={(e) => {
                    if (!isZoomed || isMainVideo || isMobile) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    setZoomPosition({ x: Math.min(Math.max(x, 0), 100), y: Math.min(Math.max(y, 0), 100) });
                  }}
                >
                  {(isTransitioning || !imageLoaded[activeImageIndex]) && !isMainVideo && (
                    <div className="absolute inset-0 z-10 animate-pulse bg-gradient-to-br from-gray-100 to-gray-50" />
                  )}
                  {!isMainVideo && mainImage ? (
                    <>
                      <img
                        key={activeImageIndex}
                        src={mainImage}
                        alt={product.productName}
                        className={`pointer-events-none h-full w-full object-contain transition-opacity duration-300 ${imageLoaded[activeImageIndex] ? 'opacity-100' : 'opacity-0'}`}
                        style={{
                          transform: isZoomed && !isMobile ? 'scale(1.8)' : 'scale(1)',
                          transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                          transition: 'transform 0.15s ease-out',
                        }}
                        onLoad={() => {
                          setImageLoaded((prev) => ({ ...prev, [activeImageIndex]: true }));
                          setTimeout(() => setIsTransitioning(false), 100);
                        }}
                        loading={activeImageIndex === 0 ? 'eager' : 'lazy'}
                        fetchPriority={activeImageIndex === 0 ? 'high' : 'auto'}
                        decoding="async"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/800x700?text=Image+Not+Available';
                          setImageLoaded((prev) => ({ ...prev, [activeImageIndex]: true }));
                        }}
                      />
                      {mainRepeatedWatermarkUrl && (
                        <img
                          src={mainRepeatedWatermarkUrl}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full object-contain opacity-0"
                        />
                      )}
                   
                    </>
                  ) : isMainVideo && mainVideoUrl ? (
                    mainVideoType === 'youtube' ? (
                      <iframe src={mainVideoUrl} className="aspect-[6/5] h-full w-full" allowFullScreen title="Product Video" />
                    ) : (
                      <video src={mainVideoUrl} controls className="h-full w-full bg-white object-contain" />
                    )
                  ) : null}

                  {!isMainVideo && !isMobile && !isZoomed && (
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/5">
                      <div className="flex items-center gap-1.5 rounded-sm border border-gray-200 bg-white/90 px-3 py-1.5 text-[10px] text-[#243b4a] opacity-0 shadow-lg backdrop-blur-sm transition-opacity hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5 text-[#243b4a]" />
                        <span className="font-medium">Hover to zoom</span>
                      </div>
                    </div>
                  )}

                  {totalMedia > 1 && (
                    <>
                      <button type="button" onClick={goPrevImage} aria-label="Previous image"
                        className="absolute left-2 top-1/2 z-40 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#17A2A8] transition hover:text-[#ffb703]">
                        <ChevronLeft className="h-6 w-6 drop-shadow-md" />
                      </button>
                      <button type="button" onClick={goNextImage} aria-label="Next image"
                        className="absolute right-2 top-1/2 z-40 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#17A2A8] transition hover:text-[#ffb703]">
                        <ChevronRight className="h-6 w-6 drop-shadow-md" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 right-3 z-30 flex gap-2">
                    {!isMainVideo && (
                      <button
                        onClick={() => {
                          const currentUrl = isMainVideo ? null : mainImage;
                          if (currentUrl) {
                            const idx = allImagesWithVariants.findIndex((img) => img.url === currentUrl);
                            setZoomImageIndex(idx >= 0 ? idx : 0);
                          } else setZoomImageIndex(0);
                          setShowZoom(true);
                        }}
                        className="rounded-sm bg-white/90 p-2 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
                        aria-label="View fullscreen"
                      >
                        <Maximize2 className="h-4 w-4 text-[#243b4a]" />
                      </button>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 z-30 rounded-sm bg-black/60 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm">
                    {activeImageIndex + 1} / {productImages.length}
                  </div>

                  <div className="absolute right-3 top-3 z-40">
                    <img src={navbarLogoUrl} alt="Anime kiddo logo" className="h-8 max-w-[104px] object-contain sm:h-10" />
                  </div>

                  {discountPercent > 0 && (
                    <div className="absolute left-3 top-3 z-40 flex items-center gap-1 rounded-sm bg-[#ff6b6b] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                      <Zap className="h-3 w-3" />{discountPercent}% OFF
                    </div>
                  )}
                </div>
              </div>

              {productImages.length + (hasVideo ? 1 : 0) > 1 && (
                <div id="thumb-strip" className="flex gap-2 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (activeImageIndex !== idx) {
                          setActiveImageIndex(idx);
                          setImageLoaded((prev) => ({ ...prev, [idx]: false }));
                          setIsZoomed(false);
                        }
                      }}
                      onMouseEnter={() => {
                        preloadImage(img.url);
                        if (activeImageIndex !== idx) {
                          setActiveImageIndex(idx);
                          setImageLoaded((prev) => ({ ...prev, [idx]: false }));
                          setIsZoomed(false);
                        }
                      }}
                      className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border-2 bg-white transition-all sm:h-16 sm:w-16 ${
                        activeImageIndex === idx ? 'border-[#17a2a8] ring-2 ring-[#17a2a8]/30' : 'border-gray-200 hover:border-[#ffb703]'
                      }`}
                    >
                      <img src={img.url} alt={`Thumb ${idx + 1}`} className="h-full w-full object-contain" loading="lazy" />
                    </button>
                  ))}
                  {hasVideo && (
                    <button
                      onClick={() => { if (activeImageIndex !== productImages.length) { setActiveImageIndex(productImages.length); setIsZoomed(false); } }}
                      className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border-2 bg-white transition-all sm:h-16 sm:w-16 ${
                        activeImageIndex === productImages.length ? 'border-[#17a2a8] ring-2 ring-[#17a2a8]/30' : 'border-gray-200 hover:border-[#ffb703]'
                      }`}
                    >
                      {product.videoType === 'youtube' && getYouTubeThumbnail(product.videoUrl) ? (
                        <img src={getYouTubeThumbnail(product.videoUrl)} alt="Video thumbnail" className="h-full w-full object-cover" />
                      ) : product.videoType !== 'youtube' && videoThumbnail ? (
                        <img src={videoThumbnail} alt="Video thumbnail" className="h-full w-full object-cover" />
                      ) : null}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play className="h-3.5 w-3.5 text-white" />
                      </div>
                    </button>
                  )}
                </div>
              )}
            </div>

      <div className="flex flex-col">

           <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
             <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={14} className={star <= Math.round(productRating) ? 'fill-[#ffb703] text-[#ffb703]' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#243b4a]">
                    {productRating > 0 ? productRating.toFixed(1) : '0.0'}
                  </span>
                </div>
              {productReviewCount > 0 && (
  <>
    <span className="h-3 w-px bg-gray-300" />

    <button
      type="button"
      onClick={() => {
        setInfoSidebar('reviews');
        reviewSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }}
      className="text-[11px] font-medium text-gray-500 underline-offset-2 transition hover:text-[#0f7c81] hover:underline"
      aria-label={`Read ${productReviewCount} customer reviews`}
    >
      {productReviewCount} Review{productReviewCount !== 1 ? 's' : ''}
    </button>
  </>
)}
              </div>
              {product.animatedFigure === true && (
                <span className="ml-auto shrink-0 rounded-full bg-black px-2.5 py-1 text-[10px] font-bold text-[#ffb703] sm:text-[11px]">
                  Action Figure
                </span>
              )}
             </div>

              {/* 2. TITLE + WISHLIST */}
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-[22px] font-extrabold leading-[1.3] tracking-[-0.3px] text-[#243b4a] md:text-[26px]" style={{ fontFamily: FONT_FAMILY_SANS }}>
                  {product.productName}
                </h1>
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  disabled={wishlistLoading}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:border-[#ff6b6b] hover:text-[#ff6b6b] disabled:opacity-60"
                  aria-label={wishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  {wishlistLoading ? <Loader2 size={16} className="animate-spin" /> : <Heart size={16} className={wishlist ? 'fill-[#ff6b6b] text-[#ff6b6b]' : ''} />}
                </button>
              </div>

              {/* 3. CATEGORY / AGE / SKU */}
              {(categoryHierarchy.length > 0 || product.ageGroup || product.age || product.skuCode || product.tags?.length || product.promotion) && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f5fbfc] p-2">
                  {categoryHierarchy.map((cat, idx) => (
                    <span key={idx} className="rounded-full bg-[#e8f7f8] px-2.5 py-0.5 text-[10px] font-semibold text-[#0f7c81]">
                      {cat}
                    </span>
                  ))}
                  {(product.ageGroup || product.age) && (
                    <span className="rounded-full bg-[#fff3cd] px-2.5 py-0.5 text-[10px] font-semibold text-[#8a6d00]">
                      Age range: {product.ageGroup || product.age}{/^\d+(?:-\d+|\+)?$/.test(String(product.ageGroup || product.age)) ? ' years' : ''}
                    </span>
                  )}
                  {product.skuCode && (
                    <span className="rounded-full bg-[#e9e3f5] px-2.5 py-0.5 text-[10px] font-semibold text-[#5b4380]">
                      SKU: {product.skuCode}
                    </span>
                  )}
                  {product.tags?.filter(Boolean).map((tag, idx) => (
                    <span key={`tag-${idx}`} className="rounded-full bg-[#e8f7f8] px-2.5 py-0.5 text-[10px] font-semibold text-[#0f7c81]">
                      {toTitleCase(getTagName(tag))}
                    </span>
                  ))}
                  {product.promotion && (
                    <span className="rounded-full bg-[#fff0e8] px-2.5 py-0.5 text-[10px] font-semibold text-[#a44717]">
                      {toTitleCase(getTagName(product.promotion))}
                    </span>
                  )}
                </div>
              )}

              {/* DIVIDER */}
              <div className="my-3 h-px w-full bg-gray-200" />

              {/* 4. PRICE */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[24px] font-extrabold text-[#17a2a8]">৳ {formatPrice(currentPrice)}</span>
                  {discountPercent > 0 && (
                    <>
                      <span className="text-[14px] text-gray-400 line-through">৳ {formatPrice(displayRegularPrice)}</span>
                      <span className="rounded-sm bg-[#ff6b6b] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Save {discountPercent}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* 5. SHORT DESCRIPTION */}
              {product.shortDescription && product.shortDescription !== '<p></p>' && (
                <div
                  className="prose prose-sm mt-2 max-w-none text-[12px] leading-6 text-gray-600"
                  style={{ fontFamily: FONT_FAMILY_SANS }}
                  dangerouslySetInnerHTML={{ __html: processHtmlLinks(product.shortDescription) }}
                />
              )}

              {/* 6. ADDITIONAL POINTS */}
              {product.additionalPoints && product.additionalPoints.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  {product.additionalPoints.map((point, idx) => {
                    const PointCard = point.url ? 'a' : 'div';
                    return <PointCard key={point.id || idx} {...(point.url ? { href: point.url, target: '_blank', rel: 'noopener noreferrer' } : {})} className={`group relative flex items-center gap-3 rounded-2xl border-2 border-[#e8f7f8] bg-white px-3 py-2.5 transition hover:border-[#ffb703] ${point.url ? 'cursor-pointer' : ''}`}>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f7f8]">
                        {point.icon ? <span className="text-[16px] leading-none">{point.icon}</span> : <Sparkles className="h-4 w-4 text-[#17a2a8]" />}
                      </div>
                      <div className="min-w-0 flex-1 pr-8">
                        {point.title && <h4 className="text-[12.5px] font-bold leading-5 text-[#243b4a]" style={{ fontFamily: FONT_FAMILY_SANS }}>{point.title}</h4>}
                        {point.details && <p className="mt-0.5 text-[11px] leading-5 text-gray-500" style={{ fontFamily: FONT_FAMILY_SANS }}>{point.details}</p>}
                      </div>
                      {point.url && (
                        <span aria-hidden="true"
                          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffb703] text-[#243b4a] shadow-sm transition group-hover:bg-[#17a2a8] group-hover:text-white">
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      )}
                    </PointCard>;
                  })}
                </div>
              )}

              {/* STOCK */}
              <div className="mt-3">
                <span className={`text-[10px] font-semibold uppercase tracking-wider ${stockAvailable ? 'text-green-600' : 'text-red-500'}`}>
                  {stockAvailable ? `Yay! In Stock — ${stockToShow} available` : 'Out of Stock'}
                </span>
                {!hasVariants && product.stockAlertQuantity > 0 && stockToShow <= product.stockAlertQuantity && stockAvailable && (
                  <span className="ml-2 text-[10px] text-orange-600">(Only {stockToShow} left — grab it fast!)</span>
                )}
              </div>

            {/* VARIANTS */}
{hasVariants && (
  <div
    id="variants"
    className="mt-5 rounded-2xl border-2 border-[#e8f7f8] bg-[#f5fbfc] p-3 sm:p-4"
    ref={variantContainerRef}
  >
    {/* ===== SECTION HEADER ===== */}
    <div className="mb-3 flex items-center gap-2">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#17a2a8] text-white">
        <Layers className="h-3.5 w-3.5" />
      </span>
      <h3
        className="text-[13px] font-extrabold uppercase tracking-wider text-[#243b4a]"
        style={{ fontFamily: FONT_FAMILY_SANS }}
      >
        Select Variant
      </h3>
      <span className="text-[11px] text-[#0f7c81]" style={{ fontFamily: FONT_FAMILY_SANS }}>
        — pick what you like
      </span>
    </div>

    <div className="space-y-4">
      {product.variantTypes.map((vt, index) => (
        <VariantSelector
          key={vt.id || index}
          variantType={vt}
          variants={vt.variants || []}
          selectedVariants={selectedVariants.filter(sv => sv.variantType === vt.type)}
          onVariantSelect={handleVariantSelect}
          onVariantQuantityChange={handleVariantQuantityChange}
          onVariantRemove={handleVariantRemove}
          stockQuantity={product.stockQuantity}
          onVariantImageSelect={handleVariantImageSelect}
          clearPreviewTrigger={clearPreviewTrigger}
          onPreviewCleared={() => setPreviewCleared(true)}
        />
      ))}

      {selectedVariants.length > 0 && (
        <div className="rounded-2xl border-2 border-[#e8f7f8] bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#243b4a]">
              <CheckCircle className="h-4 w-4 text-[#17a2a8]" />
              Picked Items
            </h4>
            <span className="text-xs font-semibold text-[#17a2a8]">
              Total: {totalVariantQuantity} items | ৳{formatPrice(totalVariantPrice)}
            </span>
          </div>
          <div className="max-h-[260px] space-y-1.5 overflow-y-auto pr-1">
            {selectedVariants.map((sv, idx) => {
              if (sv.subVariants && sv.subVariants.length > 0) {
                return sv.subVariants.map((sub, subIdx) => {
                  const subId =
                    sub.id ||
                    sub._id ||
                    sub.subVariantId ||
                    String(sub.name).toLowerCase().replace(/\s+/g, '-');
                  const price =
                    sub.discountPrice > 0
                      ? Number(sub.discountPrice)
                      : Number(sub.regularPrice) || 0;
                  const originalPrice = Number(sub.regularPrice) || 0;
                  const hasDiscount =
                    sub.discountPrice > 0 && sub.discountPrice < sub.regularPrice;
                  const maxStock = Number(sub.stockQuantity) || 0;
                  const qty = Number(sub.quantity) || 1;
                  const subImage =
                    sub.subVariantImages?.[0] ||
                    sub.images?.[0] ||
                    sv.variantImages?.[0] ||
                    null;
                  const subColor = sub.color || null;

                  const applySubQty = (newQty) => {
                    const updatedSubVariants = sv.subVariants.map(s => {
                      const sId =
                        s.id ||
                        s._id ||
                        s.subVariantId ||
                        String(s.name).toLowerCase().replace(/\s+/g, '-');
                      return sId === subId ? { ...s, quantity: newQty } : s;
                    });
                    const updatedVariant = { ...sv, subVariants: updatedSubVariants };
                    const originalVariant = product.variantTypes
                      .flatMap(vt => vt.variants || [])
                      .find(v => {
                        const vId =
                          v.id ||
                          v._id ||
                          String(v.name).toLowerCase().replace(/\s+/g, '-');
                        return vId === sv.variantId;
                      });
                    if (originalVariant)
                      handleVariantSelect(sv.variantType, originalVariant, updatedVariant);
                  };

                  return (
                    <div
                      key={`${idx}-${subIdx}`}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#e8f7f8] bg-white p-2 text-xs"
                    >
                      <div className="flex-shrink-0">
                        {subImage ? (
                          <img
                            src={subImage}
                            alt={sub.name}
                            className="h-10 w-10 rounded-lg border-2 border-[#e8f7f8] object-cover"
                          />
                        ) : subColor ? (
                          <div className="h-10 w-10 rounded-lg border-2 border-[#e8f7f8]" style={{ backgroundColor: subColor }} />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#e8f7f8] bg-[#f5fbfc]">
                            <Package className="h-5 w-5 text-[#17a2a8]/40" />
                          </div>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-semibold text-[#243b4a]">
                          {sv.variantName} - {sub.name}
                        </span>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span className="font-extrabold text-[#17a2a8]">
                            ৳{formatPrice(price)}
                          </span>
                          {hasDiscount && (
                            <span className="text-[10px] text-gray-400 line-through">
                              ৳{formatPrice(originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-shrink-0 items-center gap-1.5">
                        <div className="flex items-center overflow-hidden rounded-full border-2 border-[#17a2a8]/30 bg-white">
                          <button
                            type="button"
                            onClick={() => applySubQty(Math.max(1, qty - 1))}
                            disabled={qty <= 1}
                            className="flex h-5 w-5 items-center justify-center text-[#243b4a] hover:bg-[#e8f7f8] disabled:opacity-40"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={sub.quantity === '' ? '' : sub.quantity ?? 1}
                            onChange={e => {
                              const value = e.target.value;
                              if (value === '') {
                                applySubQty('');
                                return;
                              }
                              if (/^\d+$/.test(value)) {
                                const numValue = parseInt(value, 10);
                                if (numValue >= 1 && numValue <= maxStock) applySubQty(numValue);
                                else if (numValue > maxStock) applySubQty(maxStock);
                              }
                            }}
                            onBlur={() => {
                              if (sub.quantity === '' || sub.quantity === null || sub.quantity === undefined) applySubQty(1);
                            }}
                            className="w-8 border-0 bg-transparent text-center text-xs font-bold text-[#243b4a] outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => applySubQty(Math.min(maxStock, qty + 1))}
                            disabled={qty >= maxStock}
                            className="flex h-5 w-5 items-center justify-center text-[#243b4a] hover:bg-[#e8f7f8] disabled:opacity-40"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const updatedSubVariants = sv.subVariants.filter(s => {
                              const sId =
                                s.id ||
                                s._id ||
                                s.subVariantId ||
                                String(s.name).toLowerCase().replace(/\s+/g, '-');
                              return sId !== subId;
                            });
                            if (updatedSubVariants.length === 0) {
                              handleVariantRemove(sv.variantId);
                            } else {
                              const updatedVariant = { ...sv, subVariants: updatedSubVariants };
                              const originalVariant = product.variantTypes
                                .flatMap(vt => vt.variants || [])
                                .find(v => {
                                  const vId =
                                    v.id ||
                                    v._id ||
                                    String(v.name).toLowerCase().replace(/\s+/g, '-');
                                  return vId === sv.variantId;
                                });
                              if (originalVariant)
                                handleVariantSelect(sv.variantType, originalVariant, updatedVariant);
                            }
                          }}
                          className="p-0.5 text-red-500 hover:text-red-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                });
              }

              const price =
                sv.discountPrice > 0 ? Number(sv.discountPrice) : Number(sv.regularPrice) || 0;
              const originalPrice = Number(sv.regularPrice) || 0;
              const hasDiscount = sv.discountPrice > 0 && sv.discountPrice < sv.regularPrice;
              const maxStock = Number(sv.stockQuantity) || 0;
              const qty = Number(sv.quantity) || 1;
              const variantImage = sv.variantImages?.[0] || null;
              const variantColor = sv.selectedColor || null;

              const applyVariantQty = (newQty) => {
                const updatedVariant = { ...sv, quantity: newQty };
                const originalVariant = product.variantTypes
                  .flatMap(vt => vt.variants || [])
                  .find(v => {
                    const vId =
                      v.id ||
                      v._id ||
                      String(v.name).toLowerCase().replace(/\s+/g, '-');
                    return vId === sv.variantId;
                  });
                if (originalVariant)
                  handleVariantSelect(sv.variantType, originalVariant, updatedVariant);
              };

              return (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#e8f7f8] bg-white p-2 text-xs"
                >
                  <div className="flex-shrink-0">
                    {variantImage ? (
                      <img
                        src={variantImage}
                        alt={sv.variantName}
                        className="h-10 w-10 rounded-lg border-2 border-[#e8f7f8] object-cover"
                      />
                    ) : variantColor ? (
                      <div className="h-10 w-10 rounded-lg border-2 border-[#e8f7f8]" style={{ backgroundColor: variantColor }} />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#e8f7f8] bg-[#f5fbfc]">
                        <Package className="h-5 w-5 text-[#17a2a8]/40" />
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-semibold text-[#243b4a]">
                      {sv.variantName}
                    </span>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                      <span className="font-extrabold text-[#17a2a8]">
                        ৳{formatPrice(price)}
                      </span>
                      {hasDiscount && (
                        <span className="text-[10px] text-gray-400 line-through">
                          ৳{formatPrice(originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-shrink-0 items-center gap-1.5">
                    <div className="flex items-center overflow-hidden rounded-full border-2 border-[#17a2a8]/30 bg-white">
                      <button
                        type="button"
                        onClick={() => applyVariantQty(Math.max(1, qty - 1))}
                        disabled={qty <= 1}
                        className="flex h-5 w-5 items-center justify-center text-[#243b4a] hover:bg-[#e8f7f8] disabled:opacity-40"
                      >
                        <Minus className="h-2.5 w-2.5" />
                      </button>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={sv.quantity === '' ? '' : sv.quantity ?? 1}
                        onChange={e => {
                          const value = e.target.value;
                          if (value === '') {
                            applyVariantQty('');
                            return;
                          }
                          if (/^\d+$/.test(value)) {
                            const numValue = parseInt(value, 10);
                            if (numValue >= 1 && numValue <= maxStock) applyVariantQty(numValue);
                            else if (numValue > maxStock) applyVariantQty(maxStock);
                          }
                        }}
                        onBlur={() => {
                          if (sv.quantity === '' || sv.quantity === null || sv.quantity === undefined) applyVariantQty(1);
                        }}
                        className="w-8 border-0 bg-transparent text-center text-xs font-bold text-[#243b4a] outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => applyVariantQty(Math.min(maxStock, qty + 1))}
                        disabled={qty >= maxStock}
                        className="flex h-5 w-5 items-center justify-center text-[#243b4a] hover:bg-[#e8f7f8] disabled:opacity-40"
                      >
                        <Plus className="h-2.5 w-2.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVariantRemove(sv.variantId)}
                      className="p-0.5 text-red-500 hover:text-red-700"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  </div>
)}

              {/* 7A. NO VARIANTS — QUANTITY + ADD TO CART + BUY NOW ON ONE ROW */}
              {!hasVariants && (
                <div className="mt-5 flex items-center gap-2">
                  <div className="flex shrink-0 items-center overflow-hidden rounded-full border-2 border-[#17a2a8]/30 bg-white">
                    <button
                      onClick={() => setSingleQuantity(prev => Math.max(1, prev - 1))}
                      disabled={singleQuantity <= 1}
                      className="flex h-10 w-9 items-center justify-center text-[#243b4a] transition hover:bg-[#e8f7f8] disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="text"
                      value={singleQuantity === '' ? '' : singleQuantity}
                      onChange={e => {
                        const value = e.target.value;
                        if (value === '') { setSingleQuantity(''); return; }
                        if (/^\d+$/.test(value)) {
                          const numValue = parseInt(value);
                          if (numValue >= 1 && numValue <= product.stockQuantity) setSingleQuantity(numValue);
                        }
                      }}
                      onBlur={() => { if (singleQuantity === '' || singleQuantity === null) setSingleQuantity(1); }}
                      className="w-12 border-0 text-center text-sm font-bold text-[#243b4a] outline-none"
                    />
                    <button
                      onClick={() => setSingleQuantity(prev => Math.min(product.stockQuantity, prev + 1))}
                      disabled={singleQuantity >= product.stockQuantity}
                      className="flex h-10 w-9 items-center justify-center text-[#243b4a] transition hover:bg-[#e8f7f8] disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || product.stockQuantity <= 0}
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#17a2a8] px-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#0f7c81] disabled:cursor-not-allowed disabled:bg-gray-300"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    {addingToCart ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <ShoppingCart className="mr-1.5 h-4 w-4" />}
                    {addingToCart ? 'Adding...' : 'Add to Cart'}
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={addingToCart || product.stockQuantity <= 0}
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#ff6b6b] px-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#e05252] disabled:cursor-not-allowed disabled:bg-gray-300"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    Buy Now
                  </button>
                </div>
              )}

              {/* 7B. WITH VARIANTS — ADD TO CART + BUY NOW (only when selections exist) */}
              {hasVariants && (
                <div className="mt-5 grid grid-cols-[1fr_1fr] gap-2">
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || !selectedStock || !hasVariantSelections()}
                    className="flex h-11 items-center justify-center rounded-full bg-[#17a2a8] px-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#0f7c81] disabled:cursor-not-allowed disabled:bg-gray-300"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    {addingToCart ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <ShoppingCart className="mr-1.5 h-4 w-4" />}
                    {addingToCart ? 'Adding...' : 'Add to Cart'}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={addingToCart || !selectedStock || !hasVariantSelections()}
                    className="flex h-11 items-center justify-center rounded-full bg-[#ff6b6b] px-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#e05252] disabled:cursor-not-allowed disabled:bg-gray-300"
                    style={{ fontFamily: FONT_FAMILY_SANS }}
                  >
                    Buy Now
                  </button>
                </div>
              )}

              {/* PRODUCT META */}
              {/* <div className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-[11px]">
                {product.skuCode && <div><span className="text-gray-400">SKU :</span> <span className="text-gray-600">{product.skuCode}</span></div>}
                {product.brand && <div><span className="text-gray-400">Brand :</span> <span className="text-gray-600">{product.brand}</span></div>}
                {product.material && <div><span className="text-gray-400">Material :</span> <span className="text-gray-600">{product.material}</span></div>}
                {categoryHierarchy.length > 0 && <div><span className="text-gray-400">Category :</span> <span className="text-gray-600">{categoryHierarchy.join(', ')}</span></div>}
              </div> */}


              {/* ADD-ONS */}
              {product.addOnes && product.addOnes.length > 0 && (
                <AddOnsSection addOns={product.addOnes} onAddToCart={handleAddOnToCart} />
              )}

<div className="mt-4 flex flex-wrap items-center gap-2">
  <span
    className="text-[11px] font-semibold text-[#243b4a]"
    style={{ fontFamily: FONT_FAMILY_SANS }}
  >
    Share:
  </span>

  <button
    type="button"
    onClick={shareOnFacebook}
    aria-label="Share on Facebook"
    className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1877f2] text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90 active:scale-95 sm:h-8 sm:w-8"
  >
    <Facebook size={13} />
  </button>

  <button
    type="button"
    onClick={shareOnTwitter}
    aria-label="Share on Twitter"
    className="flex h-7 w-7 items-center justify-center rounded-md bg-[#000] text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90 active:scale-95 sm:h-8 sm:w-8"
  >
    <Twitter size={13} />
  </button>

  <button
    type="button"
    onClick={shareOnWhatsApp}
    aria-label="Share on WhatsApp"
    className="flex h-7 w-7 items-center justify-center rounded-md bg-[#25d366] text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90 active:scale-95 sm:h-8 sm:w-8"
  >
    <MessageSquare size={13} />
  </button>

  <button
    type="button"
    onClick={shareNative}
    aria-label="Share"
    className="flex h-7 w-7 items-center justify-center rounded-md bg-[#243b4a] text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90 active:scale-95 sm:h-8 sm:w-8"
  >
    <Share2 size={13} />
  </button>

  <button
    type="button"
    onClick={copyLink}
    aria-label="Copy link"
    className="flex h-7 w-7 items-center justify-center rounded-md bg-[#e8f7f8] text-[#17a2a8] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#17a2a8] hover:text-white active:scale-95 sm:h-8 sm:w-8"
  >
    <Link2 size={13} />
  </button>
</div>
            </div>
          </section>

          <ProductInfoSidebar
            inline
            type={infoSidebar}
            onTabChange={setInfoSidebar}
            product={product}
            productReviewCount={productReviewCount}
            sectionRef={reviewSectionRef}
            specifications={specifications}
            hasDeliveryInfo={hasDeliveryInfo}
            hasFaqs={hasFaqs}
            reviews={reviews}
            reviewStats={reviewStats}
            loadingReviews={loadingReviews}
            reviewPage={reviewPage}
            reviewTotalPages={reviewTotalPages}
            reviewTotal={reviewTotal}
            reviewFilter={reviewFilter}
            reviewSort={reviewSort}
            setReviewFilter={(value) => { setReviewFilter(value); setReviewPage(1); }}
            setReviewSort={(value) => { setReviewSort(value); setReviewPage(1); }}
            setReviewPage={setReviewPage}
            onWriteReview={() => setIsReviewModalOpen(true)}
            userReview={userReview}
            renderStarsForReview={renderStarsForReview}
          />

      

      {false && <div className="mt-12 rounded-2xl border border-[#e8f0f1] bg-white p-4 sm:p-6">
  <h2
    className="mb-5 text-lg font-bold text-[#243b4a]"
    style={{ fontFamily: FONT_FAMILY_SERIF }}
  >
    Customer Reviews
  </h2>

  <section ref={reviewSectionRef} id="product-reviews" className="w-full scroll-mt-24">
    {/* SUMMARY HEADER */}
    <div className="mb-6 flex w-full flex-col justify-between gap-5 border-b border-[#ececec] pb-5 md:flex-row md:items-center">
      <div className="flex items-center gap-5">
        <div className="text-center">
          <div className="text-[34px] font-medium leading-none tracking-[-0.5px] text-[#243b4a]">
            {productRating.toFixed(1)}
          </div>
          <div className="mt-1.5 flex justify-center gap-[2px]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                strokeWidth={1.6}
                className={
                  star <= Math.round(productRating)
                    ? 'fill-[#ffb703] text-[#ffb703]'
                    : 'text-[#dcdcdc]'
                }
              />
            ))}
          </div>
        </div>
        <div className="h-10 w-px bg-[#ececec]" />
        <div>
          <h3
            className="text-[13px] font-medium tracking-[-0.1px] text-[#243b4a]"
            style={{ fontFamily: FONT_FAMILY_SANS }}
          >
            Customer Reviews
          </h3>
          <p
            className="mt-0.5 text-[11px] text-[#888]"
            style={{ fontFamily: FONT_FAMILY_SANS }}
          >
            {productReviewCount > 0
              ? `${productReviewCount} review${productReviewCount !== 1 ? 's' : ''}`
              : 'No reviews yet'}
          </p>
        </div>
      </div>

      <button
        onClick={() => setIsReviewModalOpen(true)}
        disabled={!!userReview}
        className={`self-start rounded-full px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.8px] transition-all duration-300 md:self-auto ${
          userReview
            ? 'cursor-not-allowed bg-[#f5f5f5] text-[#aaa]'
            : 'border-2 border-[#17a2a8] bg-transparent text-[#17a2a8] hover:bg-[#17a2a8] hover:text-white'
        }`}
        style={{ fontFamily: FONT_FAMILY_SANS }}
      >
        {userReview ? 'Already Reviewed' : 'Write a Review'}
      </button>
    </div>

    {/* CONTENT */}
    {loadingPreviewReviews ? (
      <div className="flex flex-col gap-4">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="w-full animate-pulse rounded-2xl border border-[#e8f7f8] bg-[#f5fbfc] p-5"
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#e0eff0]" />
              <div className="flex-1">
                <div className="mb-2 h-2.5 w-24 rounded bg-[#e0eff0]" />
                <div className="h-2 w-16 rounded bg-[#e0eff0]" />
              </div>
            </div>
            <div className="mt-4 h-2.5 w-20 rounded bg-[#e0eff0]" />
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full rounded bg-[#e0eff0]" />
              <div className="h-2 w-full rounded bg-[#e0eff0]" />
              <div className="h-2 w-2/3 rounded bg-[#e0eff0]" />
            </div>
          </div>
        ))}
      </div>
    ) : previewReviews.length === 0 ? (
      <div className="flex min-h-[190px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#cfe8ea] bg-[#f5fbfc] text-center">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white">
          <MessageSquare size={18} strokeWidth={1.5} className="text-[#17a2a8]" />
        </div>
        <h3
          className="text-[13px] font-semibold text-[#243b4a]"
          style={{ fontFamily: FONT_FAMILY_SANS }}
        >
          {productReviewCount > 0 ? 'Reviews are temporarily unavailable' : 'No reviews yet'}
        </h3>
        <p
          className="mt-1 max-w-[260px] text-[11px] leading-relaxed text-[#999]"
          style={{ fontFamily: FONT_FAMILY_SANS }}
        >
          {productReviewCount > 0
            ? `${productReviewCount} customer review${productReviewCount !== 1 ? 's are' : ' is'} recorded for this product.`
            : 'Be the first to share your experience with this toy!'}
        </p>
      </div>
    ) : (
      <>
        {/* ONE FULL-WIDTH CARD PER ROW — 2 initially, all after View All */}
        <div className="flex w-full flex-col gap-4">
          {(showAllReviews ? previewReviews : previewReviews.slice(0, 2)).map((review) => (
            <ReviewItemCard key={review._id} review={review} />
          ))}
        </div>

        {/* VIEW ALL / SHOW LESS */}
        {previewReviews.length > 2 && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => {
                if (!showAllReviews) {
                  setShowAllReviews(true);
                  setTimeout(() => {
                    reviewSectionRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }, 50);
                } else {
                  setShowAllReviews(false);
                }
              }}
              className="group flex items-center gap-2 border-b-2 border-[#17a2a8] pb-1 text-[10px] font-semibold uppercase tracking-[1px] text-[#17a2a8] transition-all duration-300 hover:text-[#0f7c81]"
              style={{ fontFamily: FONT_FAMILY_SANS }}
            >
              {showAllReviews ? 'Show Less' : 'View All Reviews'}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                {showAllReviews ? '↑' : '→'}
              </span>
            </button>
          </div>
        )}
      </>
    )}
  </section>
</div>}

          {/* RELATED PRODUCTS */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 sm:mt-12">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#17a2a8] sm:h-6 sm:w-6" />
                  <h2 className="text-lg font-extrabold text-[#243b4a] sm:text-xl md:text-2xl" style={{ fontFamily: FONT_FAMILY_SERIF }}>More Fun Toys You'll Love</h2>
                </div>
                {relatedProducts.length > carouselItemsPerView && (
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button onClick={handlePrevSlide} disabled={carouselIndex === 0}
                      className={`rounded-full p-1.5 transition-all sm:p-2 ${carouselIndex === 0 ? 'cursor-not-allowed bg-gray-100 text-gray-300' : 'border border-gray-200 bg-white text-[#243b4a] hover:border-[#17a2a8] hover:bg-[#17a2a8] hover:text-white'}`}>
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                    <button onClick={handleNextSlide} disabled={carouselIndex >= Math.ceil(relatedProducts.length / carouselItemsPerView) - 1}
                      className={`rounded-full p-1.5 transition-all sm:p-2 ${carouselIndex >= Math.ceil(relatedProducts.length / carouselItemsPerView) - 1 ? 'cursor-not-allowed bg-gray-100 text-gray-300' : 'border border-gray-200 bg-white text-[#243b4a] hover:border-[#17a2a8] hover:bg-[#17a2a8] hover:text-white'}`}>
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  </div>
                )}
              </div>
              <div className="relative overflow-hidden">
                <div className="flex gap-2 sm:gap-3 md:gap-4">
                  {relatedProducts.slice(carouselIndex * carouselItemsPerView, carouselIndex * carouselItemsPerView + carouselItemsPerView).map((relProduct) => (
                    <div key={relProduct._id} className="flex-shrink-0 flex-grow-0" style={{ width: `calc((100% - ${(carouselItemsPerView - 1) * 16}px) / ${carouselItemsPerView})` }}>
                      <RelatedProductCard product={relProduct} router={router} isInCart={productsInCart[relProduct._id] || false} onViewInCart={openCartSidebar} />
                    </div>
                  ))}
                </div>
              </div>
              {relatedProducts.length > carouselItemsPerView && (
                <div className="mt-4 flex justify-center gap-1.5 sm:mt-6 sm:gap-2">
                  {Array.from({ length: Math.ceil(relatedProducts.length / carouselItemsPerView) }).map((_, idx) => {
                    const isActive = carouselIndex === idx;
                    return (
                      <button key={idx} onClick={() => { handleCarouselInteraction(); setCarouselIndex(idx); }}
                        className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${isActive ? 'w-4 bg-[#17a2a8] sm:w-6' : 'w-1.5 bg-gray-300 hover:bg-gray-400 sm:w-2'}`} />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {showZoom && (
          <ZoomModal images={allImagesWithVariants} currentIndex={zoomImageIndex}
            onClose={() => setShowZoom(false)} onImageChange={(index) => setZoomImageIndex(index)} />
        )}
      </AnimatePresence>

      {isReviewModalOpen && (
        <ReviewModal
          isOpen
          onClose={() => { setIsReviewModalOpen(false); if (infoSidebar === 'reviews') { fetchReviews(reviewPage); checkUserReview(); } }}
          productId={product._id} productName={product.productName}
          onReviewSubmitted={() => { fetchReviews(reviewPage); checkUserReview(); }}
        />
      )}

      <CartSidebar isOpen={isCartOpen} onClose={closeCartSidebar} />
      <Footer />

      <style jsx global>{`
        .prose { max-width: none; }
        .prose h1 { font-size: 1.5em; font-weight: 600; margin: 0.75em 0 0.5em; color: #243b4a; font-family: ${FONT_FAMILY_SANS}; }
        .prose h2 { font-size: 1.3em; font-weight: 600; margin: 0.7em 0 0.4em; color: #243b4a; font-family: ${FONT_FAMILY_SANS}; }
        .prose h3 { font-size: 1.1em; font-weight: 600; margin: 0.6em 0 0.3em; color: #243b4a; font-family: ${FONT_FAMILY_SANS}; }
        .prose p { margin: 0.5em 0; line-height: 1.6; color: #555; font-family: ${FONT_FAMILY_SANS}; }
        .prose ul { list-style-type: disc; padding-left: 1.5em; margin: 0.5em 0; }
        .prose ol { list-style-type: decimal; padding-left: 1.5em; margin: 0.5em 0; }
        .prose li { margin: 0.2em 0; color: #555; font-family: ${FONT_FAMILY_SANS}; }
        .prose a { color: #17a2a8; text-decoration: underline; }
        .prose strong { font-weight: 600; color: #243b4a; }
        .prose em { font-style: italic; }
        .prose blockquote { border-left: 3px solid #17a2a8; padding-left: 1em; margin: 0.5em 0; color: #555; font-style: italic; }
        .prose img { max-width: 100%; height: auto; border-radius: 0.5rem; }
        .prose table { width: 100%; border-collapse: collapse; margin: 1em 0; }
        .prose th, .prose td { border: 1px solid #E5E7EB; padding: 0.5em; text-align: left; }
        .prose th { background-color: #f5fbfc; font-weight: 600; color: #243b4a; }
        .product-description-content table { margin: 0.5em 0; }
        .product-description-content th, .product-description-content td { padding: 0.2em 0.35em; line-height: 1.25; }
        .product-description-content th p, .product-description-content td p { margin: 0; line-height: inherit; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; height: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #cfcfcf; border-radius: 10px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
      `}</style>
    </>
  );
}
