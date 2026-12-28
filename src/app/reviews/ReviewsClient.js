
// 'use client';

// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Star, 
//   Eye, 
//   CheckCircle, 
//   Image as ImageIcon, 
//   Video, 
//   Search, 
//   Filter,
//   X,
//   ChevronDown,
//   Heart,
//   Sparkles
// } from 'lucide-react';
// import Link from 'next/link';
// import { toast } from 'sonner';
// import Footer from '../components/layout/Footer';
// import Navbar from '../components/layout/Navbar';

// export default function AllReviewsPage() {
//   const [reviews, setReviews] = useState([]);
//   const [filteredReviews, setFilteredReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedReview, setSelectedReview] = useState(null);
//   const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
//   // Filter states
//   const [searchTerm, setSearchTerm] = useState('');
//   const [ratingFilter, setRatingFilter] = useState('all');
//   const [sortBy, setSortBy] = useState('newest');
 
  
//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [reviewsPerPage] = useState(6);
  
//   // Fetch all approved reviews
//   useEffect(() => {
//     fetchAllReviews();
//   }, []);

//   const fetchAllReviews = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/reviews?status=approved&limit=100`);
//       const data = await response.json();
      
//       if (data.success) {
//         setReviews(data.data || []);
//         setFilteredReviews(data.data || []);
//       } else {
//         console.error('Failed to fetch reviews:', data.error);
//         setReviews([]);
//         setFilteredReviews([]);
//       }
//     } catch (error) {
//       console.error('Error fetching reviews:', error);
//       toast.error('Failed to load reviews');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Apply filters and sorting
//   useEffect(() => {
//     let filtered = [...reviews];
    
//     // Apply search filter
//     if (searchTerm) {
//       filtered = filtered.filter(review => 
//         review.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         review.comment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         review.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         review.title?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     // Apply rating filter
//     if (ratingFilter !== 'all') {
//       const minRating = parseInt(ratingFilter);
//       filtered = filtered.filter(review => review.rating >= minRating);
//     }
    
//     // Apply sorting
//     switch (sortBy) {
//       case 'newest':
//         filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
//         break;
//       case 'oldest':
//         filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
//         break;
//       case 'highest':
//         filtered.sort((a, b) => b.rating - a.rating);
//         break;
//       case 'lowest':
//         filtered.sort((a, b) => a.rating - b.rating);
//         break;
//       default:
//         break;
//     }
    
//     setFilteredReviews(filtered);
//     setCurrentPage(1);
//   }, [searchTerm, ratingFilter, sortBy, reviews]);

//   // Get current reviews for pagination
//   const indexOfLastReview = currentPage * reviewsPerPage;
//   const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
//   const currentReviews = filteredReviews.slice(indexOfFirstReview, indexOfLastReview);
//   const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);

//   // Reset filters
//   const resetFilters = () => {
//     setSearchTerm('');
//     setRatingFilter('all');
//     setSortBy('newest');
//   };

//   // Render stars
//   const renderStars = (rating) => {
//     return (
//       <div className="flex gap-0.5">
//         {[1, 2, 3, 4, 5].map((star) => (
//           <Star
//             key={star}
//             className={`w-4 h-4 ${
//               star <= rating 
//                 ? 'fill-[#FFD93D] text-[#FFD93D]' 
//                 : 'text-gray-200'
//             }`}
//           />
//         ))}
//       </div>
//     );
//   };

//   // Truncate text
//   const truncateText = (text, maxLength) => {
//     if (!text) return '';
//     return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
//   };

//   // Get avatar color
//   const getAvatarColor = (name) => {
//     const colors = [
//       'from-pink-400 to-rose-400',
//       'from-purple-400 to-indigo-400',
//       'from-blue-400 to-cyan-400',
//       'from-green-400 to-emerald-400',
//       'from-yellow-400 to-orange-400',
//       'from-red-400 to-pink-400',
//       'from-teal-400 to-green-400',
//     ];
//     const index = name?.length % colors.length || 0;
//     return colors[index];
//   };

//   // Detail View Modal
//   const DetailViewModal = () => (
//     <div className="fixed inset-0 z-50 overflow-y-auto">
//       <div className="flex items-center justify-center min-h-screen px-4 py-8">
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsDetailModalOpen(false)} />
        
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.95, y: 20 }}
//           className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
//         >
//           <div className="sticky top-0 bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] px-6 py-4 flex items-center justify-between z-10 rounded-t-2xl">
//             <div className="flex items-center gap-2">
//               <Sparkles className="w-5 h-5 text-white animate-pulse" />
//               <h2 className="text-xl font-bold text-white">Review Details</h2>
//             </div>
//             <button
//               onClick={() => setIsDetailModalOpen(false)}
//               className="p-2 hover:bg-white/20 rounded-full transition-colors"
//             >
//               <X className="w-5 h-5 text-white" />
//             </button>
//           </div>
          
//           <div className="p-6 space-y-5">
//             {/* Customer Info */}
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor(selectedReview?.userName)} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
//                   {selectedReview?.userName?.charAt(0).toUpperCase() || 'U'}
//                 </div>
//                 <div>
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <p className="font-bold text-gray-900">{selectedReview?.userName}</p>
//                     {selectedReview?.isVerifiedPurchase && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
//                         <CheckCircle className="w-3 h-3" />
//                         Verified Purchase
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-sm text-gray-500">
//                     {new Date(selectedReview?.createdAt).toLocaleDateString()}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-yellow-50 px-3 py-1 rounded-full">
//                 {renderStars(selectedReview?.rating)}
//               </div>
//             </div>
            
//             {/* Product Info */}
//             {selectedReview?.productName && (
//               <div className="bg-gradient-to-r from-[#4A8A90]/10 to-[#FFB6C1]/10 rounded-xl p-4 border border-[#FFD93D]/30">
//                 <p className="text-xs text-[#4A8A90] font-semibold mb-1">🎁 Product</p>
//                 <p className="font-medium text-gray-800">{selectedReview.productName}</p>
//               </div>
//             )}
            
//             {/* Title */}
//             {selectedReview?.title && (
//               <h3 className="font-bold text-gray-800 text-lg">{selectedReview.title}</h3>
//             )}
            
//             {/* Comment */}
//             <div className="bg-gray-50 rounded-xl p-4">
//               <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{selectedReview?.comment}</p>
//             </div>
            
//             {/* Images */}
//             {selectedReview?.images && selectedReview.images.length > 0 && (
//               <div>
//                 <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
//                   <ImageIcon className="w-4 h-4 text-[#4A8A90]" />
//                   Attached Images ({selectedReview.images.length})
//                 </p>
//                 <div className="grid grid-cols-3 gap-2">
//                   {selectedReview.images.slice(0, 3).map((img, idx) => (
//                     <img
//                       key={idx}
//                       src={img.url}
//                       alt={`Review image ${idx + 1}`}
//                       className="w-full h-28 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity shadow-md"
//                       onClick={() => window.open(img.url, '_blank')}
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}
            
//             {/* Video */}
//             {selectedReview?.video?.url && (
//               <div>
//                 <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
//                   <Video className="w-4 h-4 text-[#4A8A90]" />
//                   Attached Video
//                 </p>
//                 <video
//                   src={selectedReview.video.url}
//                   controls
//                   className="w-full rounded-lg shadow-md max-h-48"
//                 />
//               </div>
//             )}
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );

//   return (
//     <>
//   <Navbar />
//     <div className="min-h-screen bg-gradient-to-b from-white to-[#FFF9F0] py-12">
//       <div className="container mx-auto px-4 max-w-7xl">
//         {/* Header */}
//         <div className="text-center mb-6">
         
          
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3A5C] mb-3">
//             What Our{' '}
//             <span className="bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] bg-clip-text text-transparent">
//               Customers Say
//             </span>
//           </h1>
          
//           <p className="text-sm md:text-base text-[#6B7280] max-w-2xl mx-auto">
//             Read honest reviews from parents who have purchased from us
//           </p>
//         </div>

//      {/* Stats Bar */}


//         {/* Filters Panel */}
//       {/* Filters Panel - Always Visible */}
// <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//     {/* Search */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//       <div className="relative">
//         <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//         <input
//           type="text"
//           placeholder="Search by name, product, or review..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A8A90] focus:border-transparent outline-none"
//         />
//       </div>
//     </div>
    
//     {/* Rating Filter */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
//       <select
//         value={ratingFilter}
//         onChange={(e) => setRatingFilter(e.target.value)}
//         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A8A90] focus:border-transparent outline-none"
//       >
//         <option value="all">All Ratings</option>
//         <option value="5">5 Stars</option>
//         <option value="4">4 Stars & Up</option>
//         <option value="3">3 Stars & Up</option>
//         <option value="2">2 Stars & Up</option>
//         <option value="1">1 Star & Up</option>
//       </select>
//     </div>
    
//     {/* Sort By */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
//       <select
//         value={sortBy}
//         onChange={(e) => setSortBy(e.target.value)}
//         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A8A90] focus:border-transparent outline-none"
//       >
//         <option value="newest">Newest First</option>
//         <option value="oldest">Oldest First</option>
//         <option value="highest">Highest Rated</option>
//         <option value="lowest">Lowest Rated</option>
//       </select>
//     </div>
//   </div>
  
//   <div className="flex justify-end mt-4">
//     <button
//       onClick={resetFilters}
//       className="text-sm text-[#4A8A90] hover:underline"
//     >
//       Reset Filters
//     </button>
//   </div>
// </div>

//         {/* Reviews Grid */}
//         {loading ? (
//           <div className="flex justify-center py-20">
//             <div className="w-12 h-12 border-4 border-[#4A8A90] border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         ) : filteredReviews.length === 0 ? (
//           <div className="text-center py-20 bg-white rounded-xl">
//             <p className="text-gray-500">No reviews found matching your criteria.</p>
//             <button
//               onClick={resetFilters}
//               className="mt-4 text-[#4A8A90] hover:underline"
//             >
//               Clear filters
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {currentReviews.map((review) => (
//                 <motion.div
//                   key={review._id}
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   whileHover={{ y: -5 }}
//                   className="group relative"
//                 >
//                   <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
//                   <div className="relative bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
//                     {/* Quote Icon */}
//                     <div className="mb-3">
//                       <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] flex items-center justify-center shadow-md">
//                         <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
//                           <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                         </svg>
//                       </div>
//                     </div>

//                     {/* Rating */}
//                     <div className="mb-3">
//                       {renderStars(review.rating)}
//                     </div>

//                     {/* Product Name Badge */}
//                     {review.productName && (
//                       <div className="mb-2">
//                         <span className="text-xs font-semibold text-[#4A8A90] bg-[#4A8A90]/10 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
//                           🎁 {truncateText(review.productName, 35)}
//                         </span>
//                       </div>
//                     )}

//                     {/* Review Title */}
//                     {review.title && (
//                       <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">
//                         {review.title}
//                       </h3>
//                     )}

//                     {/* Review Comment */}
//                     <p className="text-gray-600 text-sm leading-relaxed mb-3 line-clamp-3">
//                       "{review.comment}"
//                     </p>

//                     {/* Images Preview */}
//                     {review.images && review.images.length > 0 && (
//                       <div className="mb-3">
//                         <div className="flex gap-1.5">
//                           {review.images.slice(0, 3).map((img, idx) => (
//                             <img
//                               key={idx}
//                               src={img.url}
//                               alt={`Review pic ${idx + 1}`}
//                               className="w-10 h-10 rounded-lg object-cover cursor-pointer hover:scale-110 transition-transform shadow-sm"
//                               onClick={() => {
//                                 setSelectedReview(review);
//                                 setIsDetailModalOpen(true);
//                               }}
//                             />
//                           ))}
//                           {review.images.length > 3 && (
//                             <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500">
//                               +{review.images.length - 3}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     )}

//                     {/* Video Badge */}
//                     {review.video?.url && (
//                       <div className="mb-3">
//                         <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 rounded-full px-2 py-0.5 w-fit">
//                           <Video className="w-3 h-3 text-[#4A8A90]" />
//                           <span>Has video</span>
//                         </div>
//                       </div>
//                     )}

//                     {/* Author Info */}
//                     <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
//                       <div className="flex items-center gap-2">
//                         <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(review.userName)} flex items-center justify-center text-white font-bold text-xs shadow-md`}>
//                           {review.userName?.charAt(0).toUpperCase() || 'U'}
//                         </div>
//                         <div>
//                           <div className="flex items-center gap-1">
//                             <p className="font-bold text-gray-800 text-xs">{truncateText(review.userName, 15)}</p>
//                             {review.isVerifiedPurchase && (
//                               <CheckCircle className="w-3 h-3 text-green-500" />
//                             )}
//                           </div>
//                           <p className="text-[9px] text-gray-400">
//                             {new Date(review.createdAt).toLocaleDateString()}
//                           </p>
//                         </div>
//                       </div>
                      
//                       <button
//                         onClick={() => {
//                           setSelectedReview(review);
//                           setIsDetailModalOpen(true);
//                         }}
//                         className="p-1.5 text-gray-400 hover:text-[#4A8A90] hover:bg-[#4A8A90]/10 rounded-full transition-all"
//                         title="View full review"
//                       >
//                         <Eye className="w-3.5 h-3.5" />
//                       </button>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Pagination */}
//             {totalPages > 1 && (
//               <div className="flex justify-center gap-2 mt-8">
//                 <button
//                   onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
//                   disabled={currentPage === 1}
//                   className="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//                 >
//                   Previous
//                 </button>
//                 <div className="flex gap-1">
//                   {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
//                     <button
//                       key={page}
//                       onClick={() => setCurrentPage(page)}
//                       className={`w-8 h-8 rounded-lg transition-colors ${
//                         currentPage === page
//                           ? 'bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] text-white'
//                           : 'hover:bg-gray-100'
//                       }`}
//                     >
//                       {page}
//                     </button>
//                   ))}
//                 </div>
//                 <button
//                   onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
//                   disabled={currentPage === totalPages}
//                   className="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//                 >
//                   Next
//                 </button>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Detail Modal */}
//       {isDetailModalOpen && <DetailViewModal />}
//     </div>
//     <Footer />
//       </>
//   );
// }


'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Eye,
  CheckCircle,
  Image as ImageIcon,
  Video,
  Search,
  X,
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  MessageSquare,
  Play,
  ZoomIn,
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import WhatsAppButton from '../components/layout/WhatsAppButton';

/* =========================================================
   TOYMART DESIGN TOKENS
========================================================= */
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const PEACH_GLOW = '#FFEEE1';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const BORDER = '#e5e7eb';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/* Floating toy decorations */
const FLOATING_TOYS = [
  { icon: '🎈', left: '4%',  top: '14%', delay: 0,   duration: 9  },
  { icon: '🧸', left: '94%', top: '22%', delay: 1.2, duration: 11 },
  { icon: '⭐', left: '8%',  top: '72%', delay: 0.6, duration: 10 },
  { icon: '🎨', left: '92%', top: '68%', delay: 2,   duration: 12 },
  { icon: '🚀', left: '12%', top: '44%', delay: 1.5, duration: 8  },
  { icon: '🎁', left: '88%', top: '42%', delay: 0.9, duration: 10 },
];

const AVATAR_COLORS = [
  'from-pink-400 to-rose-400',
  'from-purple-400 to-indigo-400',
  'from-blue-400 to-cyan-400',
  'from-green-400 to-emerald-400',
  'from-yellow-400 to-orange-400',
  'from-red-400 to-pink-400',
  'from-teal-400 to-green-400',
];

export default function AllReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewsPerPage] = useState(6);

  // Inline media viewer state
  const [mediaViewer, setMediaViewer] = useState(null);
  // { type: 'image' | 'video', images: [...], video: {...}, index }

  // Fetch all approved reviews
  useEffect(() => {
    fetchAllReviews();
  }, []);

  const fetchAllReviews = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${API_URL}/api/reviews?status=approved&limit=100`
      );
      const data = await response.json();

      if (data.success) {
        setReviews(data.data || []);
        setFilteredReviews(data.data || []);
      } else {
        console.error('Failed to fetch reviews:', data.error);
        setReviews([]);
        setFilteredReviews([]);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...reviews];

    if (searchTerm) {
      filtered = filtered.filter(
        (review) =>
          review.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.comment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (ratingFilter !== 'all') {
      const minRating = parseInt(ratingFilter);
      filtered = filtered.filter((review) => review.rating >= minRating);
    }

    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'highest':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        filtered.sort((a, b) => a.rating - b.rating);
        break;
      default:
        break;
    }

    setFilteredReviews(filtered);
    setCurrentPage(1);
  }, [searchTerm, ratingFilter, sortBy, reviews]);

  // Pagination
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredReviews.slice(
    indexOfFirstReview,
    indexOfLastReview
  );
  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);

  // Stats
  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
          reviews.length
        ).toFixed(1)
      : '0.0';
  const verifiedCount = reviews.filter((r) => r.isVerifiedPurchase).length;

  // Reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setRatingFilter('all');
    setSortBy('newest');
  };

  // Render stars
  const renderStars = (rating) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? 'fill-[#efbd43] text-[#efbd43]'
              : 'fill-gray-100 text-gray-200'
          }`}
        />
      ))}
    </div>
  );

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength
      ? text.substring(0, maxLength) + '...'
      : text;
  };

  const getAvatarColor = (name) => {
    const index = (name?.length || 0) % AVATAR_COLORS.length;
    return AVATAR_COLORS[index];
  };

  /* ---------- MEDIA VIEWER ---------- */
  const openImage = (images, index) => {
    setMediaViewer({ type: 'image', images, index });
  };

  const openVideo = (video) => {
    setMediaViewer({ type: 'video', video });
  };

  const closeMedia = () => setMediaViewer(null);

  const nextMedia = useCallback(() => {
    setMediaViewer((prev) => {
      if (!prev || prev.type !== 'image') return prev;
      return { ...prev, index: (prev.index + 1) % prev.images.length };
    });
  }, []);

  const prevMedia = useCallback(() => {
    setMediaViewer((prev) => {
      if (!prev || prev.type !== 'image') return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.images.length) % prev.images.length,
      };
    });
  }, []);

  // Keyboard controls for media viewer
  useEffect(() => {
    if (!mediaViewer) return;
    const handler = (e) => {
      if (e.key === 'Escape') closeMedia();
      if (mediaViewer.type === 'image') {
        if (e.key === 'ArrowRight') nextMedia();
        if (e.key === 'ArrowLeft') prevMedia();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [mediaViewer, nextMedia, prevMedia]);

  /* ---------- DETAIL MODAL ---------- */
  const DetailViewModal = () => (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsDetailModalOpen(false)}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div
            className="sticky top-0 px-6 py-4 flex items-center justify-between z-10 rounded-t-2xl"
            style={{
              background: `linear-gradient(120deg, ${BRAND} 0%, #25565c 100%)`,
            }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-white" />
              <h2
                className="text-xl font-bold text-white"
                style={{ fontFamily: FONT_HEADING }}
              >
                Review Details
              </h2>
            </div>
            <button
              onClick={() => setIsDetailModalOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor(
                    selectedReview?.userName
                  )} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                >
                  {selectedReview?.userName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p
                      className="font-bold text-gray-900"
                      style={{ fontFamily: FONT_HEADING }}
                    >
                      {selectedReview?.userName}
                    </p>
                    {selectedReview?.isVerifiedPurchase && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3" />
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(
                      selectedReview?.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="bg-yellow-50 px-3 py-1 rounded-full">
                {renderStars(selectedReview?.rating)}
              </div>
            </div>

            {selectedReview?.productName && (
              <div
                className="rounded-xl p-4 border"
                style={{
                  background: `${BRAND}0D`,
                  borderColor: `${BRAND}33`,
                }}
              >
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: BRAND }}
                >
                  🎁 Product
                </p>
                <p className="font-medium text-gray-800">
                  {selectedReview.productName}
                </p>
              </div>
            )}

            {selectedReview?.title && (
              <h3
                className="font-bold text-gray-800 text-lg"
                style={{ fontFamily: FONT_HEADING }}
              >
                {selectedReview.title}
              </h3>
            )}

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {selectedReview?.comment}
              </p>
            </div>

            {selectedReview?.images && selectedReview.images.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" style={{ color: BRAND }} />
                  Attached Images ({selectedReview.images.length})
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {selectedReview.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        openImage(
                          selectedReview.images.map((i) => i.url),
                          idx
                        )
                      }
                      className="relative group w-full h-28 rounded-lg overflow-hidden shadow-md"
                    >
                      <img
                        src={img.url}
                        alt={`Review image ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedReview?.video?.url && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Video className="w-4 h-4" style={{ color: BRAND }} />
                  Attached Video
                </p>
                <button
                  type="button"
                  onClick={() => openVideo(selectedReview.video)}
                  className="relative w-full rounded-lg overflow-hidden shadow-md group"
                >
                  <video
                    src={selectedReview.video.url}
                    className="w-full max-h-48 object-cover"
                    muted
                    preload="metadata"
                  />
                  <span className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
                      style={{ backgroundColor: BRAND }}
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );

  /* ---------- MEDIA LIGHTBOX ---------- */
  const MediaLightbox = () => {
    if (!mediaViewer) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        onClick={closeMedia}
      >
        {/* Close */}
        <button
          type="button"
          onClick={closeMedia}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Close viewer"
        >
          <X className="w-5 h-5" />
        </button>

        {mediaViewer.type === 'image' && (
          <>
            {/* Counter */}
            <div className="absolute top-4 left-4 z-10 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              {mediaViewer.index + 1} / {mediaViewer.images.length}
            </div>

            {/* Prev */}
            {mediaViewer.images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevMedia();
                }}
                className="absolute left-3 sm:left-6 z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image */}
            <motion.img
              key={mediaViewer.index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={mediaViewer.images[mediaViewer.index]}
              alt={`Review image ${mediaViewer.index + 1}`}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            {mediaViewer.images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextMedia();
                }}
                className="absolute right-3 sm:right-6 z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Thumbnails */}
            {mediaViewer.images.length > 1 && (
              <div
                className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-white/10 p-2 backdrop-blur"
                onClick={(e) => e.stopPropagation()}
              >
                {mediaViewer.images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setMediaViewer((prev) => ({ ...prev, index: idx }))
                    }
                    className={`h-10 w-10 overflow-hidden rounded-md border-2 transition-all ${
                      idx === mediaViewer.index
                        ? 'border-white scale-110'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {mediaViewer.type === 'video' && (
          <motion.video
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            src={mediaViewer.video.url}
            controls
            autoPlay
            className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </motion.div>
    );
  };

  return (
    <>
      <Navbar />

      {/* PAGE WRAPPER */}
      <main
        className="min-h-screen  relative overflow-clip pt-28 sm:pt-32"
        style={{
          fontFamily: FONT_BODY,
          background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 18%, ${MINT_GLOW} 42%, ${SUNNY_GLOW} 68%, ${PEACH_GLOW} 88%, #EAF6FC 100%)`,
        }}
      >
        {/* Floating toy decorations */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {FLOATING_TOYS.map((t, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl opacity-20 sm:text-3xl"
              style={{ left: t.left, top: t.top }}
              animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
              transition={{
                duration: t.duration,
                delay: t.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {t.icon}
            </motion.span>
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px] pb-16 relative">
          {/* HERO */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center mb-8"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className="h-px w-6"
                style={{ backgroundColor: BRAND }}
              />
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: BRAND, fontFamily: FONT_BODY }}
              >
                Customer Stories
              </span>
              <span
                className="h-px w-6"
                style={{ backgroundColor: BRAND }}
              />
            </div>

            <h1
              className="text-[28px] sm:text-[34px] md:text-[44px] leading-[1.05] tracking-[-0.02em] font-bold"
              style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
            >
              What Our{' '}
              <span style={{ color: BRAND }}>Customers Say</span>
            </h1>

            <p
              className="mt-3 text-[13px] sm:text-sm text-gray-500 max-w-xl leading-relaxed"
              style={{ fontFamily: FONT_BODY }}
            >
              Read honest reviews from parents who have purchased from us
            </p>
          </motion.div>

          {/* STATS BAR */}
          {!loading && reviews.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6"
            >
              <div className="rounded-2xl border border-[#eee8dc] bg-white p-4 shadow-sm flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: SUNNY_GLOW }}
                >
                  <Star
                    className="h-5 w-5 fill-[#efbd43] text-[#efbd43]"
                  />
                </div>
                <div>
                  <p
                    className="text-2xl font-bold leading-none"
                    style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                  >
                    {avgRating}
                  </p>
                  <p
                    className="text-[11px] mt-0.5"
                    style={{ color: TEXT_MUTED }}
                  >
                    Average Rating
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#eee8dc] bg-white p-4 shadow-sm flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: BRAND_LIGHT }}
                >
                  <MessageSquare
                    className="h-5 w-5"
                    style={{ color: BRAND }}
                  />
                </div>
                <div>
                  <p
                    className="text-2xl font-bold leading-none"
                    style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                  >
                    {reviews.length}
                  </p>
                  <p
                    className="text-[11px] mt-0.5"
                    style={{ color: TEXT_MUTED }}
                  >
                    Total Reviews
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#eee8dc] bg-white p-4 shadow-sm flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: MINT_GLOW }}
                >
                  <CheckCircle
                    className="h-5 w-5"
                    style={{ color: BRAND }}
                  />
                </div>
                <div>
                  <p
                    className="text-2xl font-bold leading-none"
                    style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
                  >
                    {verifiedCount}
                  </p>
                  <p
                    className="text-[11px] mt-0.5"
                    style={{ color: TEXT_MUTED }}
                  >
                    Verified Purchases
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* FILTERS PANEL */}
          <div className="rounded-2xl border border-[#eee8dc] bg-white/85 backdrop-blur-sm p-5 sm:p-6 mb-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
                style={{ color: BRAND, fontFamily: FONT_BODY }}
              >
                Refine Results
              </span>
              <span
                className="h-px flex-1"
                style={{ backgroundColor: `${BRAND}33` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div>
                <label
                  className="block text-xs font-semibold mb-2"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, product, or review..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm border rounded-full focus:ring-2 outline-none transition-all bg-white"
                    style={{
                      borderColor: BORDER,
                      fontFamily: FONT_BODY,
                    }}
                  />
                </div>
              </div>

              {/* Rating */}
              <div>
                <label
                  className="block text-xs font-semibold mb-2"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Rating
                </label>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border rounded-full focus:ring-2 outline-none transition-all bg-white"
                  style={{
                    borderColor: BORDER,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars & Up</option>
                  <option value="3">3 Stars & Up</option>
                  <option value="2">2 Stars & Up</option>
                  <option value="1">1 Star & Up</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label
                  className="block text-xs font-semibold mb-2"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border rounded-full focus:ring-2 outline-none transition-all bg-white"
                  style={{
                    borderColor: BORDER,
                    fontFamily: FONT_BODY,
                  }}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={resetFilters}
                className="text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:underline"
                style={{ color: BRAND, fontFamily: FONT_BODY }}
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* REVIEWS GRID */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[#eee8dc] bg-white p-5 animate-pulse"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f9f6ef] mb-3" />
                  <div className="h-3 bg-gray-100 rounded w-1/3 mb-2" />
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-full mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-5/6" />
                </div>
              ))}
            </div>
          ) : filteredReviews.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl border bg-white/85 backdrop-blur-sm px-6 py-16 sm:py-20 text-center"
              style={{ borderColor: BORDER }}
            >
              <div
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border shadow-sm"
                style={{
                  backgroundColor: BRAND_LIGHT,
                  borderColor: `${BRAND}33`,
                }}
              >
                <MessageSquare
                  className="h-7 w-7"
                  style={{ color: BRAND }}
                  strokeWidth={1.8}
                />
              </div>
              <h2
                className="text-[22px] sm:text-[26px] leading-tight tracking-[-0.02em] font-bold mb-2"
                style={{ fontFamily: FONT_HEADING, color: TEXT_PRIMARY }}
              >
                No reviews{' '}
                <span style={{ color: BRAND }}>found</span>
              </h2>
              <p
                className="text-[13px] sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed"
                style={{ color: TEXT_MUTED, fontFamily: FONT_BODY }}
              >
                We couldn't find any reviews matching your filters. Try
                adjusting them or clear all filters.
              </p>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 shadow-md"
                style={{
                  backgroundColor: BRAND,
                  fontFamily: FONT_BODY,
                  boxShadow: `0 8px 22px -6px ${BRAND}88`,
                }}
              >
                <Sparkles className="w-4 h-4" strokeWidth={2} />
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                <AnimatePresence mode="popLayout">
                  {currentReviews.map((review, idx) => (
                    <motion.div
                      key={review._id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group h-full"
                    >
                      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee8dc] bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        {/* Top row: quote + rating */}
                        <div className="flex items-start justify-between mb-3">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md"
                            style={{
                              background: `linear-gradient(135deg, ${BRAND} 0%, #25565c 100%)`,
                            }}
                          >
                            <svg
                              className="w-4 h-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                          </div>
                          {renderStars(review.rating)}
                        </div>

                        {/* Product badge */}
                        {review.productName && (
                          <div className="mb-2">
                            <span
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                              style={{
                                color: BRAND,
                                backgroundColor: `${BRAND}14`,
                              }}
                            >
                              🎁 {truncateText(review.productName, 35)}
                            </span>
                          </div>
                        )}

                        {/* Title */}
                        {review.title && (
                          <h3
                            className="font-bold text-gray-800 text-sm mb-1 line-clamp-1"
                            style={{ fontFamily: FONT_HEADING }}
                          >
                            {review.title}
                          </h3>
                        )}

                        {/* Comment */}
                        <p className="text-gray-600 text-[13px] leading-relaxed mb-3 line-clamp-3">
                          "{review.comment}"
                        </p>

                        {/* Images preview — click to open lightbox */}
                        {review.images && review.images.length > 0 && (
                          <div className="mb-3">
                            <div className="flex gap-1.5">
                              {review.images.slice(0, 3).map((img, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openImage(
                                      review.images.map((im) => im.url),
                                      i
                                    );
                                  }}
                                  className="relative w-12 h-12 rounded-lg overflow-hidden cursor-pointer shadow-sm group/img"
                                >
                                  <img
                                    src={img.url}
                                    alt={`Review pic ${i + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-110"
                                  />
                                  <span className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-colors flex items-center justify-center">
                                    <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover/img:opacity-100 transition-opacity" />
                                  </span>
                                </button>
                              ))}
                              {review.images.length > 3 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openImage(
                                      review.images.map((im) => im.url),
                                      3
                                    );
                                  }}
                                  className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500 hover:bg-gray-200 transition-colors"
                                >
                                  +{review.images.length - 3}
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Video — click to open lightbox */}
                        {review.video?.url && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openVideo(review.video);
                            }}
                            className="relative mb-3 w-full rounded-lg overflow-hidden shadow-sm group/vid"
                          >
                            <video
                              src={review.video.url}
                              className="w-full h-24 object-cover"
                              muted
                              preload="metadata"
                            />
                            <span className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover/vid:bg-black/50 transition-colors">
                              <span
                                className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-md"
                                style={{ backgroundColor: BRAND }}
                              >
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              </span>
                            </span>
                          </button>
                        )}

                        {/* Author */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(
                                review.userName
                              )} flex items-center justify-center text-white font-bold text-xs shadow-md`}
                            >
                              {review.userName?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div>
                              <div className="flex items-center gap-1">
                                <p
                                  className="font-bold text-gray-800 text-xs"
                                  style={{ fontFamily: FONT_HEADING }}
                                >
                                  {truncateText(review.userName, 15)}
                                </p>
                                {review.isVerifiedPurchase && (
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                )}
                              </div>
                              <p className="text-[9px] text-gray-400">
                                {new Date(
                                  review.createdAt
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setSelectedReview(review);
                              setIsDetailModalOpen(true);
                            }}
                            className="p-1.5 rounded-full transition-all"
                            style={{
                              color: TEXT_MUTED,
                            }}
                            title="View full review"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-1.5 mt-10">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded-full disabled:opacity-40 text-xs font-medium transition-colors hover:border-[#2F686E] hover:text-[#2F686E]"
                    style={{
                      fontFamily: FONT_BODY,
                      borderColor: BORDER,
                      color: TEXT_PRIMARY,
                    }}
                  >
                    <ChevronLeft className="w-3 h-3" />
                    Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`min-w-[30px] h-8 text-xs font-semibold rounded-full transition-all ${
                          currentPage === page
                            ? 'text-white shadow-md'
                            : 'bg-white border text-[#354538] hover:border-[#2F686E] hover:text-[#2F686E]'
                        }`}
                        style={{
                          fontFamily: FONT_BODY,
                          backgroundColor:
                            currentPage === page ? BRAND : undefined,
                          borderColor:
                            currentPage === page ? 'transparent' : BORDER,
                          boxShadow:
                            currentPage === page
                              ? `0 6px 18px -6px ${BRAND}88`
                              : undefined,
                        }}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded-full disabled:opacity-40 text-xs font-medium transition-colors hover:border-[#2F686E] hover:text-[#2F686E]"
                    style={{
                      fontFamily: FONT_BODY,
                      borderColor: BORDER,
                      color: TEXT_PRIMARY,
                    }}
                  >
                    Next
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="mt-12 pt-6 border-t"
                style={{ borderColor: `${BRAND}22` }}
              >
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ backgroundColor: BRAND_LIGHT }}
                    >
                      <ShieldCheck
                        className="h-4 w-4"
                        style={{ color: BRAND }}
                        strokeWidth={1.8}
                      />
                    </div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                    >
                      Verified Reviews
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ backgroundColor: MINT_GLOW }}
                    >
                      <Heart
                        className="h-4 w-4"
                        style={{ color: BRAND }}
                        strokeWidth={1.8}
                      />
                    </div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                    >
                      Real Customers
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ backgroundColor: SUNNY_GLOW }}
                    >
                      <RotateCcw
                        className="h-4 w-4"
                        style={{ color: BRAND }}
                        strokeWidth={1.8}
                      />
                    </div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: TEXT_PRIMARY, fontFamily: FONT_BODY }}
                    >
                      7-Day Returns
                    </span>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </main>

      <Footer />
      <WhatsAppButton />

      {/* Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && selectedReview && <DetailViewModal />}
      </AnimatePresence>

      {/* Media Lightbox (image / video) */}
      <AnimatePresence>{mediaViewer && <MediaLightbox />}</AnimatePresence>
    </>
  );
}