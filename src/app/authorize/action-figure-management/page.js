'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Save, ArrowLeft, Loader2, Plus, Trash2, Upload, X,
  Image as ImageIcon, RefreshCw, GripVertical, Film, AlertCircle,
  Search, Package, Eye, EyeOff, ChevronDown, ChevronUp, CheckCircle,
  Layers, Star, Tag, Sparkles, ShieldCheck, Grid3x3,
} from 'lucide-react';
import ProtectedRoute from '@/app/components/ProtectedRoute';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const generateId = () =>
  `tmp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

// ============================================================
// CLOUDINARY
// ============================================================
const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append(
    'upload_preset',
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'smart-gadget'
  );
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );
  const data = await res.json();
  if (data.secure_url) return data.secure_url;
  throw new Error(data.error?.message || 'Image upload failed');
};

// ============================================================
// IMAGE UPLOAD FIELD (image only)
// ============================================================
function ImageUploadField({ imageUrl, onChange, label, disabled }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Max image size: 5MB');
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      onChange(url);
      toast.success('Image uploaded');
    } catch (err) {
      console.error(err);
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={disabled ? 'pointer-events-none opacity-50' : ''}>
      {label && (
        <label className="mb-2 block text-xs font-medium text-gray-700">{label}</label>
      )}
      {imageUrl ? (
        <div className="relative inline-block">
          <div className="h-28 w-48 overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-100">
            <img src={imageUrl} alt="Banner" className="h-full w-full object-cover" />
          </div>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
          {!disabled && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading || disabled}
          className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? 'Uploading...' : 'Upload Image'}
        </button>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
        disabled={disabled}
      />
    </div>
  );
}

// ============================================================
// HERO MEDIA (image / gif / video)
// ============================================================
function HeroMediaUploadField({ url, mediaType, onChange, label, disabled }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isVideo && !isImage) {
      toast.error('Only image / gif / video files are allowed');
      return;
    }
    if (isImage && file.size > 5 * 1024 * 1024) {
      toast.error('Max image size: 5MB');
      return;
    }
    if (isVideo && file.size > 100 * 1024 * 1024) {
      toast.error('Max video size: 100MB');
      return;
    }

    setUploading(true);
    try {
      if (isVideo) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append(
          'upload_preset',
          process.env.NEXT_PUBLIC_CLOUDINARY_VIDEO_UPLOAD_PRESET ||
            process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
            'smart-gadget'
        );
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload`,
          { method: 'POST', body: formData }
        );
        const data = await res.json();
        if (!data.secure_url) throw new Error(data.error?.message || 'Video upload failed');
        onChange({ url: data.secure_url, type: 'video' });
      } else {
        const imageUrl = await uploadImageToCloudinary(file);
        onChange({ url: imageUrl, type: 'image' });
      }
      toast.success('Media uploaded');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={disabled ? 'pointer-events-none opacity-50' : ''}>
      {label && (
        <label className="mb-2 block text-xs font-medium text-gray-700">{label}</label>
      )}
      {url ? (
        <div className="relative inline-block">
          <div className="h-28 w-48 overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-100">
            {mediaType === 'video' ? (
              <video src={url} className="h-full w-full object-cover" muted />
            ) : (
              <img src={url} alt="Hero" className="h-full w-full object-cover" />
            )}
          </div>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
          {!disabled && (
            <button
              type="button"
              onClick={() => onChange({ url: '', type: 'image' })}
              className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading || disabled}
          className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? 'Uploading...' : 'Upload Image / GIF / Video'}
        </button>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={handleFile}
        disabled={disabled}
      />
    </div>
  );
}

// ============================================================
// SECTION SHELL
// ============================================================
function SectionShell({
  title, subtitle, icon: Icon, enabled, onToggleEnabled, children,
  defaultOpen = true, count,
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${
        enabled ? 'border-gray-200' : 'border-gray-100 opacity-70'
      }`}
    >
      <div className="flex items-center justify-between border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          {Icon && <Icon className="h-5 w-5 text-black" />}
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {title}
              {typeof count === 'number' && (
                <span className="ml-2 text-sm font-normal text-gray-400">({count})</span>
              )}
            </h2>
            {subtitle && <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-xs font-medium text-gray-600">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => onToggleEnabled(e.target.checked)}
              className="rounded border-gray-300 accent-black"
            />
            {enabled ? (
              <span className="flex items-center gap-1 text-green-600">
                <Eye className="h-3.5 w-3.5" /> Enabled
              </span>
            ) : (
              <span className="flex items-center gap-1 text-gray-400">
                <EyeOff className="h-3.5 w-3.5" /> Disabled
              </span>
            )}
          </label>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"
          >
            {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && <div className="p-4">{children}</div>}
    </div>
  );
}

// ============================================================
// PRODUCT SEARCH MODAL — anime figures only
// ============================================================
function AnimeProductSearchModal({
  isOpen, onClose, onSelectProducts, selectedProducts = [],
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [debugInfo, setDebugInfo] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchProducts();
      setSelectedIds(selectedProducts.map((p) => p.productId));
    }
  }, [isOpen]);

  const isAnimeFigure = (p) =>
    p?.isAnime === true ||
    p?.animeFigure === true ||
    p?.isAnimeFigure === true ||
    p?.animatedFigure === true ||
    (p?.animeCategory && p.animeCategory !== null) ||
    p?.category?.toLowerCase?.().includes('anime') ||
    p?.categoryName?.toLowerCase?.().includes('anime');

  const fetchProducts = async () => {
    setIsLoading(true);
    setDebugInfo('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `${API_URL}/api/products/admin/all?limit=500&isAnime=true`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || 'Failed to fetch products');
        setDebugInfo(`Server error: ${data.error || res.status}`);
        return;
      }
      const raw = data.data || [];
      const animeOnly = raw.filter(isAnimeFigure);
      setDebugInfo(`Fetched ${raw.length} products • ${animeOnly.length} anime figures`);
      const alreadySelected = new Set(selectedProducts.map((sp) => sp.productId));
      const available = animeOnly.filter((p) => !alreadySelected.has(p._id));
      setAllProducts(available);
      setProducts(available);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch products');
      setDebugInfo('Network error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setProducts(allProducts);
      return;
    }
    const q = searchTerm.toLowerCase();
    setProducts(
      allProducts.filter(
        (p) =>
          p.productName?.toLowerCase().includes(q) ||
          p.skuCode?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      )
    );
  }, [searchTerm, allProducts]);

  const toggle = (id) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const confirm = () => {
    const selected = products.filter((p) => selectedIds.includes(p._id));
    if (!selected.length) {
      toast.error('Please select at least one product');
      return;
    }
    onSelectProducts(selected);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="mx-4 flex max-h-[90vh] w-full max-w-3xl flex-col rounded-xl border border-gray-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white p-5">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              <Package className="h-5 w-5 text-black" />
              Select Anime Figures
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              {debugInfo || 'Only anime-figure products are shown'}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="border-b border-gray-200 p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search anime figures by name, SKU, or brand..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-black focus:outline-none"
              autoFocus
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
            <span>Showing: <strong>{products.length}</strong></span>
            <span>Selected: <strong>{selectedIds.length}</strong></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-black" />
            </div>
          ) : products.length === 0 ? (
            <div className="py-12 text-center">
              <Package className="mx-auto mb-3 h-12 w-12 text-gray-300" />
              <p className="text-gray-500">
                {searchTerm ? 'No anime figures matched your search' : 'No anime figures available'}
              </p>
              {!searchTerm && (
                <p className="mt-2 text-xs text-gray-400">
                  Make sure products in your DB have{' '}
                  <code className="rounded bg-gray-100 px-1">animatedFigure: true</code> (or{' '}
                  <code className="rounded bg-gray-100 px-1">animeCategory</code> set).
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="mb-3 flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 p-2">
                <button
                  onClick={() => setSelectedIds(products.map((p) => p._id))}
                  className="text-xs font-medium text-gray-700 hover:text-black"
                >
                  Select All
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => setSelectedIds([])}
                  className="text-xs font-medium text-gray-500 hover:text-gray-700"
                >
                  Deselect All
                </button>
              </div>

              {products.map((product) => {
                const checked = selectedIds.includes(product._id);
                return (
                  <div
                    key={product._id}
                    onClick={() => toggle(product._id)}
                    className={`cursor-pointer rounded-lg border p-3 transition-all ${
                      checked
                        ? 'border-black bg-gray-100 ring-1 ring-black/20'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                          checked ? 'border-black bg-black' : 'border-gray-300'
                        }`}
                      >
                        {checked && <CheckCircle className="h-3.5 w-3.5 text-white" />}
                      </div>
                      <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        {product.images?.[0]?.url ? (
                          <img
                            src={product.images[0].url}
                            alt={product.productName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Package className="h-5 w-5 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-medium text-gray-900">
                          {product.productName}
                        </h4>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span>SKU: {product.skuCode || '—'}</span>
                          <span>•</span>
                          <span>Brand: {product.brand || '—'}</span>
                          <span>•</span>
                          <span>৳{product.regularPrice}</span>
                        </div>
                      </div>
                      {checked && <span className="text-xs font-medium text-black">Selected</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 p-5">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={confirm}
            disabled={selectedIds.length === 0}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white shadow-md transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle className="h-4 w-4" />
            Add {selectedIds.length} Figure{selectedIds.length !== 1 ? 's' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SELECTED PRODUCT LIST
// ============================================================
function SelectedProductList({
  products, onRemove, onMove, disabled,
  emptyLabel = 'No products selected yet',
}) {
  if (!products.length) {
    return (
      <div className="rounded-lg border-2 border-dashed border-gray-200 py-6 text-center text-sm text-gray-500">
        <Package className="mx-auto mb-2 h-8 w-8 text-gray-300" />
        <p>{emptyLabel}</p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {products.map((p, idx) => (
        <div
          key={p.id || p.productId || idx}
          className={`flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-2 ${
            disabled ? 'opacity-60' : ''
          }`}
        >
          <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
            {p.image ? (
              <img src={p.image} alt={p.productName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Package className="h-5 w-5 text-gray-400" />
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900">
              {/* NEVER show "Unknown Product" — fall back to ID */}
              {p.productName || `Product ${String(p.productId || '').slice(-6) || '(unknown)'}`}
            </p>
            <p className="text-xs text-gray-500">
              SKU: {p.skuCode || '—'} • Brand: {p.brand || '—'}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onMove(idx, -1)}
              disabled={idx === 0 || disabled}
              className={`rounded p-1 hover:bg-gray-200 ${
                idx === 0 ? 'cursor-not-allowed text-gray-300' : 'text-gray-500'
              }`}
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onMove(idx, 1)}
              disabled={idx === products.length - 1 || disabled}
              className={`rounded p-1 hover:bg-gray-200 ${
                idx === products.length - 1
                  ? 'cursor-not-allowed text-gray-300'
                  : 'text-gray-500'
              }`}
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onRemove(p.id || p.productId)}
              disabled={disabled}
              className="rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// DEFAULTS
// ============================================================
// const SECTION_ORDER_DEFAULT = [
//   'hero',
//   'animeUniverse',
//   'trending',
//   'collectionBanners',
//   'allProducts',
//   'justArrived',
//   'whyShop',
// ];

const SECTION_ORDER_DEFAULT = [
  'hero',
  'animeUniverse',
  'trending',
  'collectionBanners',
  'allProducts',
  'justArrivedWhyShop',
];

const DEFAULT_WHY_CARDS = [
  { icon: '🛡️', title: 'Authentic Figures', description: '100% original anime collectibles' },
  { icon: '🚚', title: 'Fast Delivery', description: 'Nationwide shipping across Bangladesh' },
  { icon: '🎁', title: 'Secure Packaging', description: 'Double-boxed with protective foam' },
  { icon: '⭐', title: 'Trusted by Collectors', description: 'Thousands of happy anime fans' },
];

// ============================================================
// NORMALIZERS — fixes "Unknown Product" and empty whyShop
// ============================================================
const normalizeProductRef = (p) => {
  if (!p) return null;
  const productId = p.productId || p._id || p.id;
  if (!productId) return null;
  return {
    id: p.id || generateId(),
    productId: String(productId),
    productName: p.productName || p.name || '',
    skuCode: p.skuCode || '',
    brand: p.brand || '',
    image: p.image || p.images?.[0]?.url || '',
  };
};

const normalizeWhyShop = (incoming) => {
  const cards = Array.isArray(incoming?.cards) ? incoming.cards : [];
  const safe = cards.slice(0, 4).map((c, i) => ({
    icon: c.icon || DEFAULT_WHY_CARDS[i]?.icon || '',
    title: c.title || DEFAULT_WHY_CARDS[i]?.title || '',
    description: c.description || DEFAULT_WHY_CARDS[i]?.description || '',
  }));
  // Always return exactly 4 cards; fill missing slots with defaults
  while (safe.length < 4) {
    const i = safe.length;
    safe.push({ ...DEFAULT_WHY_CARDS[i] });
  }
  return {
    enabled: incoming?.enabled !== false,
    title: incoming?.title || 'Why Shop With Toy Mart?',
    cards: safe,
  };
};

// ============================================================
// MAIN PAGE
// ============================================================
export default function ActionFigureManagementPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionOrder, setSectionOrder] = useState(SECTION_ORDER_DEFAULT);
  const [draggedKey, setDraggedKey] = useState(null);
  const [dragOverKey, setDragOverKey] = useState(null);

  const [hero, setHero] = useState({
    enabled: true, mediaUrl: '', mediaType: 'image',
    text: '', buttonLabel: '', buttonLink: '',
    tagline: '', title: '', titleHighlight: '', description: '',
  });

  const [animeUniverse, setAnimeUniverse] = useState({
    enabled: true, title: 'Shop by Anime Universe',
  });

  const [trending, setTrending] = useState({
    enabled: true, title: 'Trending Figures', description: '', products: [],
  });
  const [trendingModal, setTrendingModal] = useState(false);

  const [collectionBanners, setCollectionBanners] = useState({
    enabled: true, banners: [],
  });

  const [allProducts, setAllProducts] = useState({
    enabled: true, title: 'All Products',
  });

  const [justArrived, setJustArrived] = useState({
    enabled: true, title: 'Just Arrived', products: [],
  });
  const [justArrivedModal, setJustArrivedModal] = useState(false);

  const [whyShop, setWhyShop] = useState({
    enabled: true, title: 'Why Shop With Toy Mart?',
    cards: DEFAULT_WHY_CARDS.map((c) => ({ ...c })),
  });

  const [customSections, setCustomSections] = useState([]);
  const [customModalKey, setCustomModalKey] = useState(null);

  // ============================================================
  // LOAD
  // ============================================================
  const fetchSettings = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/action-figure/homepage/admin`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          const d = data.data;

          if (d.hero) {
            setHero((prev) => ({
              ...prev,
              ...d.hero,
              // legacy fallbacks
              title: d.hero.title ?? prev.title,
              titleHighlight: d.hero.titleHighlight ?? prev.titleHighlight,
              tagline: d.hero.tagline ?? prev.tagline,
              description: d.hero.description ?? prev.description,
              text: d.hero.text ?? prev.text,
            }));
          }
          if (d.animeUniverse) setAnimeUniverse((prev) => ({ ...prev, ...d.animeUniverse }));

          if (d.trending) {
            setTrending((prev) => ({
              ...prev,
              ...d.trending,
              products: (d.trending.products || [])
                .map(normalizeProductRef)
                .filter(Boolean),
            }));
          }

          if (d.collectionBanners) {
            setCollectionBanners({
              enabled: d.collectionBanners.enabled !== false,
              banners: (d.collectionBanners.banners || []).map((b, i) => ({
                id: b.id || generateId(),
                mediaUrl: b.mediaUrl || '',
                tagline: b.tagline || '',
                title: b.title || '',
                titleHighlight: b.titleHighlight || '',
                description: b.description || '',
                text: b.text || '', // legacy
                buttonLabel: b.buttonLabel || '',
                buttonLink: b.buttonLink || '',
                displayOrder: b.displayOrder ?? i,
              })),
            });
          }

          if (d.allProducts) setAllProducts((prev) => ({ ...prev, ...d.allProducts }));

          if (d.justArrived) {
            setJustArrived((prev) => ({
              ...prev,
              ...d.justArrived,
              products: (d.justArrived.products || [])
                .map(normalizeProductRef)
                .filter(Boolean),
            }));
          }

          // FIX: always fill 4 cards, even if backend sends none
          setWhyShop(normalizeWhyShop(d.whyShop));

          if (Array.isArray(d.customSections)) {
            setCustomSections(
              d.customSections.map((s) => ({
                id: s.id,
                enabled: s.enabled !== false,
                title: s.title || '',
                products: (s.products || [])
                  .map(normalizeProductRef)
                  .filter(Boolean),
              }))
            );
          }

          // if (Array.isArray(d.sectionOrder) && d.sectionOrder.length) {
          //   setSectionOrder(d.sectionOrder);
          // }

                    if (Array.isArray(d.sectionOrder) && d.sectionOrder.length) {
            // Migrate old order: combine justArrived + whyShop into a single key
            const seen = new Set();
            const migrated = [];
            for (const k of d.sectionOrder) {
              if (k === 'justArrived' || k === 'whyShop') {
                if (!seen.has('justArrivedWhyShop')) {
                  migrated.push('justArrivedWhyShop');
                  seen.add('justArrivedWhyShop');
                }
              } else if (!seen.has(k)) {
                migrated.push(k);
                seen.add(k);
              }
            }
            // If the old order had neither key, ensure the combined key exists
            if (!seen.has('justArrivedWhyShop')) {
              migrated.push('justArrivedWhyShop');
            }
            setSectionOrder(migrated);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ============================================================
  // DRAG & DROP SECTIONS
  // ============================================================
  const handleSectionDragStart = (e, key) => {
    setDraggedKey(key);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', key);
  };
  const handleSectionDragOver = (e, key) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverKey !== key) setDragOverKey(key);
  };
  const handleSectionDrop = (e, dropKey) => {
    e.preventDefault();
    if (!draggedKey || draggedKey === dropKey) {
      setDraggedKey(null);
      setDragOverKey(null);
      return;
    }
    setSectionOrder((prev) => {
      const next = prev.filter((k) => k !== draggedKey);
      const dropIdx = next.indexOf(dropKey);
      next.splice(dropIdx < 0 ? next.length : dropIdx, 0, draggedKey);
      return next;
    });
    setDraggedKey(null);
    setDragOverKey(null);
    toast.success('Section order updated');
  };
  const handleSectionDragEnd = () => {
    setDraggedKey(null);
    setDragOverKey(null);
  };

  // ============================================================
  // HERO
  // ============================================================
  const updateHero = (patch) => setHero((prev) => ({ ...prev, ...patch }));

  // ============================================================
  // COLLECTION BANNERS
  // ============================================================
  const addCollectionBanner = () => {
    setCollectionBanners((prev) => ({
      ...prev,
      banners: [
        ...prev.banners,
        {
          id: generateId(),
          mediaUrl: '',
          tagline: '',
          title: '',
          titleHighlight: '',
          description: '',
          text: '',
          buttonLabel: '',
          buttonLink: '',
        },
      ],
    }));
  };
  const updateCollectionBanner = (idx, patch) => {
    setCollectionBanners((prev) => ({
      ...prev,
      banners: prev.banners.map((b, i) => (i === idx ? { ...b, ...patch } : b)),
    }));
  };
  const removeCollectionBanner = (idx) => {
    if (!confirm('Delete this banner?')) return;
    setCollectionBanners((prev) => ({
      ...prev,
      banners: prev.banners.filter((_, i) => i !== idx),
    }));
  };

  // ============================================================
  // PRODUCTS
  // ============================================================
  const mapModalSelection = (newProducts) =>
    newProducts
      .map((p) => ({
        id: generateId(),
        productId: String(p._id || p.productId || p.id),
        productName: p.productName || p.name || '',
        skuCode: p.skuCode || '',
        brand: p.brand || '',
        image: p.images?.[0]?.url || p.image || '',
      }))
      .filter((p) => p.productId);

  const addProductsTo = (which, newProducts) => {
    const mapped = mapModalSelection(newProducts);
    if (!mapped.length) return;
    const setter = which === 'trending' ? setTrending : setJustArrived;
    setter((prev) => ({ ...prev, products: [...prev.products, ...mapped] }));
  };
  const removeProductFrom = (which, id) => {
    const setter = which === 'trending' ? setTrending : setJustArrived;
    setter((prev) => ({
      ...prev,
      products: prev.products.filter((p) => (p.id || p.productId) !== id),
    }));
  };
  const moveProductIn = (which, idx, direction) => {
    const setter = which === 'trending' ? setTrending : setJustArrived;
    setter((prev) => {
      const next = [...prev.products];
      const target = idx + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, products: next };
    });
  };

  // ============================================================
  // WHY SHOP
  // ============================================================
  const updateWhyCard = (i, patch) => {
    setWhyShop((prev) => ({
      ...prev,
      cards: prev.cards.map((c, idx) => (idx === i ? { ...c, ...patch } : c)),
    }));
  };

  // ============================================================
  // CUSTOM SECTIONS
  // ============================================================
  const addCustomSection = () => {
    const id = generateId();
    setCustomSections((prev) => [
      ...prev,
      { id, enabled: true, title: 'New Custom Section', products: [] },
    ]);
    setSectionOrder((prev) => [...prev, `custom:${id}`]);
  };
  const updateCustomSection = (id, patch) => {
    setCustomSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };
  const removeCustomSection = (id) => {
    if (!confirm('Delete this custom section?')) return;
    setCustomSections((prev) => prev.filter((s) => s.id !== id));
    setSectionOrder((prev) => prev.filter((k) => k !== `custom:${id}`));
  };
  const addProductsToCustom = (id, newProducts) => {
    const mapped = mapModalSelection(newProducts);
    if (!mapped.length) return;
    setCustomSections((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, products: [...s.products, ...mapped] } : s
      )
    );
  };
  const removeProductFromCustom = (id, productId) => {
    setCustomSections((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, products: s.products.filter((p) => (p.id || p.productId) !== productId) }
          : s
      )
    );
  };
  const moveProductInCustom = (id, idx, direction) => {
    setCustomSections((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = [...s.products];
        const target = idx + direction;
        if (target < 0 || target >= next.length) return s;
        [next[idx], next[target]] = [next[target], next[idx]];
        return { ...s, products: next };
      })
    );
  };

  // ============================================================
  // SAVE
  // ============================================================
  const handleSave = async () => {
    if (hero.enabled && !hero.mediaUrl) {
      toast.error('Hero banner: please upload media or disable the section');
      return;
    }
    if (trending.enabled && trending.products.length === 0) {
      toast.error('Trending Figures: add at least one product or disable');
      return;
    }
    if (justArrived.enabled && justArrived.products.length === 0) {
      toast.error('Just Arrived: add at least one product or disable');
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        sectionOrder,
        hero: {
          enabled: hero.enabled,
          mediaUrl: hero.mediaUrl,
          mediaType: hero.mediaType,
          // legacy
          text: hero.text || '',
          // new structured fields
          tagline: hero.tagline || '',
          title: hero.title || '',
          titleHighlight: hero.titleHighlight || '',
          description: hero.description || '',
          buttonLabel: hero.buttonLabel || '',
          buttonLink: hero.buttonLink || '',
        },
        animeUniverse,
        trending: {
          enabled: trending.enabled,
          title: trending.title,
          description: trending.description,
          products: trending.products.map((p, i) => ({
            productId: p.productId,
            displayOrder: i,
            // send cached display fields too — helps hydrate fast
            productName: p.productName,
            skuCode: p.skuCode,
            brand: p.brand,
            image: p.image,
          })),
        },
        collectionBanners: {
          enabled: collectionBanners.enabled,
          banners: collectionBanners.banners.map((b, i) => ({
            id: b.id,
            mediaUrl: b.mediaUrl,
            tagline: b.tagline || '',
            title: b.title || '',
            titleHighlight: b.titleHighlight || '',
            description: b.description || '',
            text: b.text || '', // legacy
            buttonLabel: b.buttonLabel || '',
            buttonLink: b.buttonLink || '',
            displayOrder: i,
          })),
        },
        allProducts,
        justArrived: {
          enabled: justArrived.enabled,
          title: justArrived.title,
          products: justArrived.products.map((p, i) => ({
            productId: p.productId,
            displayOrder: i,
            productName: p.productName,
            skuCode: p.skuCode,
            brand: p.brand,
            image: p.image,
          })),
        },
        whyShop: {
          enabled: whyShop.enabled,
          title: whyShop.title,
          cards: whyShop.cards.map((c, i) => ({
            icon: c.icon || '',
            title: c.title || '',
            description: c.description || '',
            order: i,
          })),
        },
        customSections: customSections.map((s, i) => ({
          id: s.id,
          enabled: s.enabled,
          title: s.title,
          products: s.products.map((p, idx) => ({
            productId: p.productId,
            displayOrder: idx,
            productName: p.productName,
            skuCode: p.skuCode,
            brand: p.brand,
            image: p.image,
          })),
          order: i,
        })),
      };

      const res = await fetch(`${API_URL}/api/action-figure/homepage/admin`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Action figure homepage saved');
        fetchSettings();
      } else {
        toast.error(data.error || 'Save failed');
      }
    } catch (err) {
      console.error(err);
      toast.error('Network error');
    } finally {
      setSaving(false);
    }
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-black" />
      </div>
    );
  }

  // ============================================================
  // DRAGGABLE WRAPPER
  // ============================================================
  const renderDraggableWrapper = (key, children) => (
    <div
      key={key}
      draggable
      onDragStart={(e) => handleSectionDragStart(e, key)}
      onDragOver={(e) => handleSectionDragOver(e, key)}
      onDrop={(e) => handleSectionDrop(e, key)}
      onDragEnd={handleSectionDragEnd}
      className={`relative ${
        dragOverKey === key && draggedKey !== key ? 'ring-2 ring-black rounded-xl' : ''
      }`}
    >
      <div className="absolute left-2 top-4 z-10 cursor-grab text-gray-400 hover:text-black">
        <GripVertical className="h-5 w-5" />
      </div>
      <div className="pl-7">{children}</div>
    </div>
  );

  // ============================================================
  // SECTION RENDERERS
  // ============================================================
  const sectionRenderers = {
    hero: () =>
      renderDraggableWrapper(
        'hero',
        <SectionShell
          title="Hero Banner"
          subtitle="Upload image / GIF / video. Text & buttons are optional."
          icon={Film}
          enabled={hero.enabled}
          onToggleEnabled={(v) => updateHero({ enabled: v })}
        >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <HeroMediaUploadField
                url={hero.mediaUrl}
                mediaType={hero.mediaType}
                onChange={({ url, type }) => updateHero({ mediaUrl: url, mediaType: type })}
                label="Hero Media (image / gif / video) *"
                disabled={!hero.enabled}
              />
              <p className="mt-1.5 flex items-start gap-1 text-[11px] leading-snug text-gray-500">
                <span className="mt-[2px] inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                <span>
                  Recommended size: <strong className="text-gray-700">1891 × 488 px</strong>{' '}
                  (JPG / PNG / GIF). For video use the same 3.87:1 aspect ratio.
                </span>
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Tagline Pill <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="text"
                  value={hero.tagline}
                  onChange={(e) => updateHero({ tagline: e.target.value })}
                  placeholder="TOY MART EXCLUSIVE COLLECTION"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!hero.enabled}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Title Line 1 <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="text"
                  value={hero.title}
                  onChange={(e) => updateHero({ title: e.target.value })}
                  placeholder="Bring Your Favorite"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!hero.enabled}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Title Highlight <span className="text-gray-400">(yellow line, optional)</span>
                </label>
                <input
                  type="text"
                  value={hero.titleHighlight}
                  onChange={(e) => updateHero({ titleHighlight: e.target.value })}
                  placeholder="Heroes to Life"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!hero.enabled}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Description <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  value={hero.description}
                  onChange={(e) => updateHero({ description: e.target.value })}
                  placeholder="Discover legendary anime characters..."
                  rows={2}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none resize-none"
                  disabled={!hero.enabled}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Button Label <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={hero.buttonLabel}
                    onChange={(e) => updateHero({ buttonLabel: e.target.value })}
                    placeholder="Explore Collection"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                    disabled={!hero.enabled}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Button Link <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={hero.buttonLink}
                    onChange={(e) => updateHero({ buttonLink: e.target.value })}
                    placeholder="/products"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                    disabled={!hero.enabled}
                  />
                </div>
              </div>
            </div>
          </div>
        </SectionShell>
      ),

    animeUniverse: () =>
      renderDraggableWrapper(
        'animeUniverse',
        <SectionShell
          title="Shop by Anime Universe"
          subtitle="Only the section title is editable."
          icon={Layers}
          enabled={animeUniverse.enabled}
          onToggleEnabled={(v) => setAnimeUniverse((prev) => ({ ...prev, enabled: v }))}
        >
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
            <input
              type="text"
              value={animeUniverse.title}
              onChange={(e) => setAnimeUniverse((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Shop by Anime Universe"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
              disabled={!animeUniverse.enabled}
            />
          </div>
        </SectionShell>
      ),

    trending: () =>
      renderDraggableWrapper(
        'trending',
        <SectionShell
          title="Trending Figures"
          subtitle="Edit title & description, then hand-pick anime figure products."
          icon={Star}
          enabled={trending.enabled}
          onToggleEnabled={(v) => setTrending((prev) => ({ ...prev, enabled: v }))}
          count={trending.products.length}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
                <input
                  type="text"
                  value={trending.title}
                  onChange={(e) => setTrending((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!trending.enabled}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Section Description
                </label>
                <input
                  type="text"
                  value={trending.description}
                  onChange={(e) =>
                    setTrending((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Hot picks among collectors"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!trending.enabled}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Selected Products</label>
                <button
                  type="button"
                  onClick={() => setTrendingModal(true)}
                  disabled={!trending.enabled}
                  className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Search & Add Figures
                </button>
              </div>
              <SelectedProductList
                products={trending.products}
                onRemove={(id) => removeProductFrom('trending', id)}
                onMove={(idx, dir) => moveProductIn('trending', idx, dir)}
                disabled={!trending.enabled}
                emptyLabel="No trending figures selected."
              />
            </div>
          </div>
        </SectionShell>
      ),

    collectionBanners: () =>
      renderDraggableWrapper(
        'collectionBanners',
        <SectionShell
          title="Collection Promo Banner"
          subtitle="Add as many banners as you want. Images only."
          icon={Tag}
          enabled={collectionBanners.enabled}
          onToggleEnabled={(v) => setCollectionBanners((prev) => ({ ...prev, enabled: v }))}
          count={collectionBanners.banners.length}
        >
          <div className="space-y-4">
            <button
              type="button"
              onClick={addCollectionBanner}
              disabled={!collectionBanners.enabled}
              className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Promo Banner
            </button>

            {collectionBanners.banners.length === 0 && (
              <div className="rounded-lg border-2 border-dashed border-gray-200 py-6 text-center text-sm text-gray-500">
                No promo banners yet.
              </div>
            )}

            {collectionBanners.banners.map((banner, idx) => (
              <div key={banner.id} className="rounded-lg border border-gray-200 bg-gray-50/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-black/10 px-2 text-xs font-semibold text-black">
                      #{idx + 1}
                    </span>
                    Promo Banner {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeCollectionBanner(idx)}
                    disabled={!collectionBanners.enabled}
                    className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <ImageUploadField
                      imageUrl={banner.mediaUrl}
                      onChange={(url) => updateCollectionBanner(idx, { mediaUrl: url })}
                      label="Banner Image *"
                      disabled={!collectionBanners.enabled}
                    />
                    <p className="mt-1.5 flex items-start gap-1 text-[11px] leading-snug text-gray-500">
                      <span className="mt-[2px] inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                      <span>
                        Recommended size:{' '}
                        <strong className="text-gray-700">1802 × 318 px</strong>{' '}
                        (JPG / PNG). Same 6.4:1 aspect ratio as the hero banner.
                      </span>
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-700">
                        Tagline / Eyebrow <span className="text-gray-400">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={banner.tagline}
                        onChange={(e) =>
                          updateCollectionBanner(idx, { tagline: e.target.value })
                        }
                        placeholder="LIMITED TIME OFFER"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        disabled={!collectionBanners.enabled}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-700">
                        Title Line 1 <span className="text-gray-400">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={banner.title}
                        onChange={(e) =>
                          updateCollectionBanner(idx, { title: e.target.value })
                        }
                        placeholder="Legends Deserve"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        disabled={!collectionBanners.enabled}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-700">
                        Title Highlight <span className="text-gray-400">(yellow line, optional)</span>
                      </label>
                      <input
                        type="text"
                        value={banner.titleHighlight}
                        onChange={(e) =>
                          updateCollectionBanner(idx, { titleHighlight: e.target.value })
                        }
                        placeholder="a Place in Your Collection"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        disabled={!collectionBanners.enabled}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-700">
                        Description <span className="text-gray-400">(optional)</span>
                      </label>
                      <textarea
                        value={banner.description}
                        onChange={(e) =>
                          updateCollectionBanner(idx, { description: e.target.value })
                        }
                        placeholder="From legendary pirates to powerful warriors..."
                        rows={2}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none resize-none"
                        disabled={!collectionBanners.enabled}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700">
                          Button Name
                        </label>
                        <input
                          type="text"
                          value={banner.buttonLabel}
                          onChange={(e) =>
                            updateCollectionBanner(idx, { buttonLabel: e.target.value })
                          }
                          placeholder="Discover Collection"
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                          disabled={!collectionBanners.enabled}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700">
                          Button Link
                        </label>
                        <input
                          type="text"
                          value={banner.buttonLink}
                          onChange={(e) =>
                            updateCollectionBanner(idx, { buttonLink: e.target.value })
                          }
                          placeholder="/products?category=anime-figures"
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                          disabled={!collectionBanners.enabled}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>
      ),

    allProducts: () =>
      renderDraggableWrapper(
        'allProducts',
        <SectionShell
          title="All Products"
          subtitle="Only the title is editable."
          icon={Grid3x3}
          enabled={allProducts.enabled}
          onToggleEnabled={(v) => setAllProducts((prev) => ({ ...prev, enabled: v }))}
        >
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
            <input
              type="text"
              value={allProducts.title}
              onChange={(e) => setAllProducts((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="All Products"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
              disabled={!allProducts.enabled}
            />
          </div>
        </SectionShell>
      ),

    // justArrived: () =>
    //   renderDraggableWrapper(
    //     'justArrived',
    //     <SectionShell
    //       title="Just Arrived"
    //       subtitle="Edit title and hand-pick anime figure products."
    //       icon={Sparkles}
    //       enabled={justArrived.enabled}
    //       onToggleEnabled={(v) => setJustArrived((prev) => ({ ...prev, enabled: v }))}
    //       count={justArrived.products.length}
    //     >
    //       <div className="space-y-4">
    //         <div>
    //           <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
    //           <input
    //             type="text"
    //             value={justArrived.title}
    //             onChange={(e) =>
    //               setJustArrived((prev) => ({ ...prev, title: e.target.value }))
    //             }
    //             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
    //             disabled={!justArrived.enabled}
    //           />
    //         </div>
    //         <div>
    //           <div className="mb-2 flex items-center justify-between">
    //             <label className="text-sm font-medium text-gray-700">Selected Products</label>
    //             <button
    //               type="button"
    //               onClick={() => setJustArrivedModal(true)}
    //               disabled={!justArrived.enabled}
    //               className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
    //             >
    //               <Plus className="h-3.5 w-3.5" />
    //               Search & Add Figures
    //             </button>
    //           </div>
    //           <SelectedProductList
    //             products={justArrived.products}
    //             onRemove={(id) => removeProductFrom('justArrived', id)}
    //             onMove={(idx, dir) => moveProductIn('justArrived', idx, dir)}
    //             disabled={!justArrived.enabled}
    //             emptyLabel="No just-arrived figures selected."
    //           />
    //         </div>
    //       </div>
    //     </SectionShell>
    //   ),

    // whyShop: () =>
    //   renderDraggableWrapper(
    //     'whyShop',
    //     <SectionShell
    //       title="Why Shop With Toy Mart?"
    //       subtitle="Four fixed cards — edit icon, title, description."
    //       icon={ShieldCheck}
    //       enabled={whyShop.enabled}
    //       onToggleEnabled={(v) => setWhyShop((prev) => ({ ...prev, enabled: v }))}
    //       count={4}
    //     >
    //       <div className="space-y-4">
    //         <div>
    //           <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
    //           <input
    //             type="text"
    //             value={whyShop.title}
    //             onChange={(e) => setWhyShop((prev) => ({ ...prev, title: e.target.value }))}
    //             className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
    //             disabled={!whyShop.enabled}
    //           />
    //         </div>
    //         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    //           {whyShop.cards.map((card, i) => (
    //             <div key={i} className="rounded-lg border border-gray-200 bg-gray-50/50 p-3">
    //               <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
    //                 <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black/10 px-1.5 text-[10px] font-semibold text-black">
    //                   {i + 1}
    //                 </span>
    //                 Card {i + 1}
    //               </div>
    //               <div className="flex gap-2">
    //                 <input
    //                   type="text"
    //                   value={card.icon}
    //                   onChange={(e) => updateWhyCard(i, { icon: e.target.value })}
    //                   placeholder="🛡️"
    //                   maxLength={4}
    //                   className="w-14 rounded-lg border border-gray-300 px-2 py-2 text-center text-lg focus:border-black focus:outline-none"
    //                   disabled={!whyShop.enabled}
    //                 />
    //                 <div className="min-w-0 flex-1 space-y-2">
    //                   <input
    //                     type="text"
    //                     value={card.title}
    //                     onChange={(e) => updateWhyCard(i, { title: e.target.value })}
    //                     placeholder="Card Title"
    //                     className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
    //                     disabled={!whyShop.enabled}
    //                   />
    //                   <input
    //                     type="text"
    //                     value={card.description}
    //                     onChange={(e) => updateWhyCard(i, { description: e.target.value })}
    //                     placeholder="Short description"
    //                     className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
    //                     disabled={!whyShop.enabled}
    //                   />
    //                 </div>
    //               </div>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </SectionShell>
    //   ),

        // Combined: Just Arrived + Why Shop — dragged, ordered and disabled together
    justArrivedWhyShop: () =>
      renderDraggableWrapper(
        'justArrivedWhyShop',
        <div className="space-y-4">
          <SectionShell
            title="Just Arrived"
            subtitle="Edit title and hand-pick anime figure products. Rendered on the left side of the row."
            icon={Sparkles}
            enabled={justArrived.enabled}
            onToggleEnabled={(v) => setJustArrived((prev) => ({ ...prev, enabled: v }))}
            count={justArrived.products.length}
          >
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
                <input
                  type="text"
                  value={justArrived.title}
                  onChange={(e) => setJustArrived((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!justArrived.enabled}
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Selected Products</label>
                  <button
                    type="button"
                    onClick={() => setJustArrivedModal(true)}
                    disabled={!justArrived.enabled}
                    className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Search & Add Figures
                  </button>
                </div>
                <SelectedProductList
                  products={justArrived.products}
                  onRemove={(id) => removeProductFrom('justArrived', id)}
                  onMove={(idx, dir) => moveProductIn('justArrived', idx, dir)}
                  disabled={!justArrived.enabled}
                  emptyLabel="No just-arrived figures selected."
                />
              </div>
            </div>
          </SectionShell>

          <SectionShell
            title="Why Shop With Toy Mart?"
            subtitle="Four fixed cards — edit icon, title, description. Rendered on the right side of the row."
            icon={ShieldCheck}
            enabled={whyShop.enabled}
            onToggleEnabled={(v) => setWhyShop((prev) => ({ ...prev, enabled: v }))}
            count={4}
          >
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">Section Title</label>
                <input
                  type="text"
                  value={whyShop.title}
                  onChange={(e) => setWhyShop((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                  disabled={!whyShop.enabled}
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {whyShop.cards.map((card, i) => (
                  <div key={i} className="rounded-lg border border-gray-200 bg-gray-50/50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black/10 px-1.5 text-[10px] font-semibold text-black">
                        {i + 1}
                      </span>
                      Card {i + 1}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={card.icon}
                        onChange={(e) => updateWhyCard(i, { icon: e.target.value })}
                        placeholder="🛡️"
                        maxLength={4}
                        className="w-14 rounded-lg border border-gray-300 px-2 py-2 text-center text-lg focus:border-black focus:outline-none"
                        disabled={!whyShop.enabled}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <input
                          type="text"
                          value={card.title}
                          onChange={(e) => updateWhyCard(i, { title: e.target.value })}
                          placeholder="Card Title"
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                          disabled={!whyShop.enabled}
                        />
                        <input
                          type="text"
                          value={card.description}
                          onChange={(e) => updateWhyCard(i, { description: e.target.value })}
                          placeholder="Short description"
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                          disabled={!whyShop.enabled}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionShell>
        </div>
      ),
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <ProtectedRoute pageKey="manage_action_figure">
      <div className="min-h-screen bg-gray-50">
        {/* HEADER */}
        <div className="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/authorize/dashboard')}
                className="rounded-lg p-2 transition hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <Sparkles className="h-5 w-5 text-black" />
                  Action Figure Homepage Management
                </h1>
                <p className="mt-0.5 text-sm text-gray-500">
                  Drag the grip icon to reorder sections. Toggle enable/disable per section.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={fetchSettings}
                className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100"
                title="Refresh"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addCustomSection}
              className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              <Plus className="h-4 w-4" />
              Add Custom Section
            </button>
          </div>

          <div className="space-y-4">
            {sectionOrder.map((key) => {
              if (sectionRenderers[key]) return sectionRenderers[key]();

              if (key.startsWith('custom:')) {
                const id = key.replace('custom:', '');
                const sec = customSections.find((s) => s.id === id);
                if (!sec) return null;

                return renderDraggableWrapper(
                  key,
                  <SectionShell
                    title={sec.title || 'Custom Section'}
                    subtitle="Title + anime-figure products only."
                    icon={Grid3x3}
                    enabled={sec.enabled}
                    onToggleEnabled={(v) => updateCustomSection(sec.id, { enabled: v })}
                    count={sec.products.length}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-gray-700">Section Title</label>
                        <button
                          type="button"
                          onClick={() => removeCustomSection(sec.id)}
                          className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
                          title="Delete this section"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => updateCustomSection(sec.id, { title: e.target.value })}
                        placeholder="Custom Section Title"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        disabled={!sec.enabled}
                      />

                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="text-sm font-medium text-gray-700">
                            Products ({sec.products.length})
                          </label>
                          <button
                            type="button"
                            onClick={() => setCustomModalKey(sec.id)}
                            disabled={!sec.enabled}
                            className="flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Search & Add Figures
                          </button>
                        </div>
                        <SelectedProductList
                          products={sec.products}
                          onRemove={(pid) => removeProductFromCustom(sec.id, pid)}
                          onMove={(idx, dir) => moveProductInCustom(sec.id, idx, dir)}
                          disabled={!sec.enabled}
                          emptyLabel="No products added. Click 'Search & Add Figures'."
                        />
                      </div>
                    </div>
                  </SectionShell>
                );
              }

              return null;
            })}
          </div>

          <div className="rounded-lg border border-dashed border-gray-300 bg-white/60 p-4 text-sm text-gray-500">
            <p className="flex items-start gap-2">
              <Eye className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>
                <strong className="text-gray-700">Note:</strong> Disabled sections are hidden on
                the Action Figure homepage. Drag the{' '}
                <GripVertical className="inline h-3.5 w-3.5" /> grip on any section header to
                change the display order — works for both built-in and custom sections.
              </span>
            </p>
          </div>
        </div>

        {/* MODALS */}
        <AnimeProductSearchModal
          isOpen={trendingModal}
          onClose={() => setTrendingModal(false)}
          onSelectProducts={(products) => addProductsTo('trending', products)}
          selectedProducts={trending.products}
        />
        <AnimeProductSearchModal
          isOpen={justArrivedModal}
          onClose={() => setJustArrivedModal(false)}
          onSelectProducts={(products) => addProductsTo('justArrived', products)}
          selectedProducts={justArrived.products}
        />
        {customModalKey &&
          (() => {
            const sec = customSections.find((s) => s.id === customModalKey);
            if (!sec) return null;
            return (
              <AnimeProductSearchModal
                isOpen={true}
                onClose={() => setCustomModalKey(null)}
                onSelectProducts={(products) => {
                  addProductsToCustom(sec.id, products);
                  setCustomModalKey(null);
                }}
                selectedProducts={sec.products}
              />
            );
          })()}
      </div>
    </ProtectedRoute>
  );
}