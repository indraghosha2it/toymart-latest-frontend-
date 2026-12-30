



// 'use client';

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link';
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import WhatsAppButton from '../components/layout/WhatsAppButton';
// import { 
//   Calendar, 
//   User, 
//   ChevronRight, 
//   Search,
//   Clock,
//   ArrowRight,
//   BookOpen,
//   ChevronLeft,
//   X,
//   Eye,
//   Sparkles,
//   Gift,
//   Heart,
//   Star,
//   Rocket
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// // ToyMart Kids Theme Colors
// const COLORS = {
//   primary: '#4A8A90',      // Teal
//   secondary: '#FFB6C1',    // Soft Pink
//   accent: '#FFD93D',       // Yellow
//   neutral: '#FFFFFF',
//   lightGray: '#FFF9F0',    // Warm Cream
//   border: '#E5E7EB',
//   text: '#2D3A5C',         // Dark Blue
//   textLight: '#6B7280',
//   dark: '#1A1512',
//   gold: '#FFD93D'
// };

// // Blog Categories for ToyMart
// const BLOG_CATEGORIES = [
//   { value: 'all', label: 'All Articles', icon: '📚', color: '#4A8A90' },
//   { value: 'parenting-kids', label: 'Parenting & Kids', icon: '👨‍👩‍👧', color: '#FF6B6B' },
//   { value: 'toys-games', label: 'Toys & Games', icon: '🎮', color: '#9B59B6' },
//   { value: 'education-learning', label: 'Education & Learning', icon: '📚', color: '#3498DB' },
//   { value: 'gift-guides', label: 'Gift Guides', icon: '🎁', color: '#E67E22' },
//   { value: 'kids-activities', label: 'Kids Activities', icon: '🎨', color: '#1ABC9C' },
//   { value: 'child-development', label: 'Child Development', icon: '🌱', color: '#27AE60' },
//   { value: 'trends-news', label: 'Trends & News', icon: '📈', color: '#F39C12' },
//   { value: 'health-safety', label: 'Health & Safety', icon: '🛡️', color: '#E74C3C' },
//   { value: 'lifestyle-family', label: 'Lifestyle & Family', icon: '🏠', color: '#16A085' },
//   { value: 'sustainability-eco-friendly', label: 'Sustainability', icon: '🌿', color: '#2ECC71' }
// ];

// // Floating elements for background
// const floatingElements = [
//   { icon: '🎈', left: '3%', top: '15%', delay: 0, duration: 8 },
//   { icon: '🧸', left: '95%', top: '25%', delay: 1, duration: 10 },
//   { icon: '🎪', left: '5%', top: '80%', delay: 2, duration: 9 },
//   { icon: '🎨', left: '93%', top: '75%', delay: 0.5, duration: 11 },
//   { icon: '🚀', left: '10%', top: '50%', delay: 1.5, duration: 7 },
//   { icon: '⭐', left: '88%', top: '45%', delay: 2.5, duration: 12 },
//   { icon: '🎮', left: '15%', top: '85%', delay: 3, duration: 8 },
//   { icon: '🎵', left: '85%', top: '85%', delay: 0.8, duration: 9 },
// ];

// export default function BlogClient() {
//   const [blogs, setBlogs] = useState([]);
//   const [latestFeaturedPost, setLatestFeaturedPost] = useState(null);
//   const [moreFeaturedPosts, setMoreFeaturedPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [savedPosts, setSavedPosts] = useState([]);
  
//   const blogsPerPage = 6;

//   // Fetch featured posts
//   useEffect(() => {
//     const fetchFeaturedPosts = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/blogs?limit=4&sort=-publishDate');
//         const data = await response.json();
//         if (data.success && data.data.length > 0) {
//           setLatestFeaturedPost(data.data[0]);
//           setMoreFeaturedPosts(data.data.slice(1, 4));
//         }
//       } catch (error) {
//         console.error('Error fetching featured posts:', error);
//       }
//     };
//     fetchFeaturedPosts();
//   }, []);

//   // Fetch blogs with pagination and category
//   useEffect(() => {
//     const fetchBlogs = async () => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams({
//           page: currentPage,
//           limit: blogsPerPage,
//           ...(selectedCategory !== 'all' && { category: selectedCategory }),
//           ...(searchTerm && { search: searchTerm })
//         });

//         const response = await fetch(`http://localhost:5000/api/blogs?${params}`);
//         const data = await response.json();

//         if (data.success) {
//           setBlogs(data.data);
//           setTotalPages(data.pagination.pages);
//         }
//       } catch (error) {
//         console.error('Error fetching blogs:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     const timer = setTimeout(() => fetchBlogs(), 300);
//     return () => clearTimeout(timer);
//   }, [currentPage, selectedCategory, searchTerm]);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       month: 'short', 
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   const getCategoryDetails = (categoryValue) => {
//     return BLOG_CATEGORIES.find(c => c.value === categoryValue) || BLOG_CATEGORIES[0];
//   };

//   const clearSearch = () => {
//     setSearchTerm('');
//     setCurrentPage(1);
//   };

//   const handleCategoryChange = (category) => {
//     setSelectedCategory(category);
//     setCurrentPage(1);
//   };

//   // Animation variants
//   const fadeInUp = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1 }
//     }
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0 },
//     hover: { 
//       y: -8,
//       transition: { type: "spring", stiffness: 400, damping: 17 }
//     }
//   };

//   return (
//     <>
//       <Navbar />
      
// <main className="min-h-screen relative overflow-hidden -mt-16" style={{ background: 'linear-gradient(135deg, #FFF9F0 0%, #D4EDEE 100%)' }}>        
//         {/* Floating Background Elements */}
//         <div className="absolute inset-0 pointer-events-none">
//           {floatingElements.map((item, i) => (
//             <motion.div
//               key={i}
//               className="absolute text-xl md:text-2xl opacity-30"
//               style={{ left: item.left, top: item.top }}
//               animate={{ 
//                 y: [0, -20, 0],
//                 x: [0, 10, 0],
//                 rotate: [0, 10, -10, 0],
//               }}
//               transition={{ 
//                 duration: item.duration,
//                 delay: item.delay,
//                 repeat: Infinity,
//                 ease: "easeInOut"
//               }}
//             >
//               {item.icon}
//             </motion.div>
//           ))}
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          
//           {/* ========== FUN HEADER ========== */}
//           <motion.div 
//             className="text-center mb-12"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="flex items-center justify-center gap-2 mb-3">
//               <Sparkles className="w-5 h-5 text-[#FFD93D]" />
//               <span className="text-sm font-semibold text-[#4A8A90] uppercase tracking-wider">Toy Stories</span>
//               <Sparkles className="w-5 h-5 text-[#FFD93D]" />
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive", color: COLORS.text }}>
//               Welcome to Toy Blog! 🎈
//             </h1>
//             <div className="w-24 h-1 bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] mx-auto rounded-full mb-3"></div>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Discover fun articles, parenting tips, and the latest toy trends for your little ones!
//             </p>
//           </motion.div>

//           {/* ========== SECTION 1: FEATURED POSTS (2-COLUMN LAYOUT) ========== */}
//           {latestFeaturedPost && moreFeaturedPosts.length > 0 && (
//             <motion.div 
//               className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16"
//               initial="hidden"
//               animate="visible"
//               variants={fadeInUp}
//             >
//               {/* LEFT COLUMN - Latest Featured Post (2/3 width) */}
//               <motion.div 
//                 className="lg:col-span-2 group cursor-pointer"
//                 variants={cardVariants}
//                 whileHover="hover"
//               >
//                 <Link href={`/blog/blogDetailsPage?id=${latestFeaturedPost._id}`}>
//                   <div className="relative overflow-hidden rounded-2xl h-[450px] md:h-[500px] shadow-xl">
//                     {latestFeaturedPost.featuredImage ? (
//                       <motion.img
//                         src={latestFeaturedPost.featuredImage}
//                         alt={latestFeaturedPost.title}
//                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                       />
//                     ) : (
//                       <div className="w-full h-full bg-gradient-to-br from-[#4A8A90] to-[#FFB6C1] flex items-center justify-center">
//                         <Gift className="w-20 h-20 text-white/30" />
//                       </div>
//                     )}
                    
//                     {/* Gradient Overlay */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
                    
//                     {/* Content Overlay */}
//                     <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
//                       {/* Featured Badge */}
//                       <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#FFD93D] to-[#FFB347] rounded-full shadow-lg mb-4">
//                         <Star className="w-3.5 h-3.5 text-[#2D3A5C] fill-[#2D3A5C]" />
//                         <span className="text-xs font-bold text-[#2D3A5C]">FEATURED STORY</span>
//                       </div>

//                       {/* Category Badge */}
//                       <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full mb-4">
//                         <span className="text-sm">
//                           {getCategoryDetails(latestFeaturedPost.category).icon}
//                         </span>
//                         <span className="text-xs text-white">
//                           {getCategoryDetails(latestFeaturedPost.category).label}
//                         </span>
//                       </div>
                      
//                       <h2 className="text-2xl md:text-3xl font-bold mb-3 line-clamp-2" style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive" }}>
//                         {latestFeaturedPost.title}
//                       </h2>
                      
//                       <p className="text-sm mb-4 line-clamp-2 text-white/80">
//                         {latestFeaturedPost.excerpt || latestFeaturedPost.content?.replace(/<[^>]*>/g, '').slice(0, 120) + '...'}
//                       </p>
                      
//                       <div className="flex flex-wrap items-center gap-4 text-xs text-white/70 mb-4">
//                         <div className="flex items-center gap-1.5">
//                           <User className="w-3.5 h-3.5" />
//                           <span>{latestFeaturedPost.author}</span>
//                         </div>
                      
//                       </div>
                      
//                       <motion.div 
//                         className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD93D]"
//                         whileHover={{ gap: 8 }}
//                       >
//                         Read the Adventure <ArrowRight className="w-4 h-4" />
//                       </motion.div>
//                     </div>
//                   </div>
//                 </Link>
//               </motion.div>

//               {/* RIGHT COLUMN - 3 More Featured Posts (List Cards) */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Rocket className="w-4 h-4 text-[#4A8A90]" />
//                   <span className="text-xs font-semibold uppercase tracking-wider text-[#4A8A90]">
//                     More Fun Reads
//                   </span>
//                 </div>
//                 {moreFeaturedPosts.map((post, idx) => {
//                   const category = getCategoryDetails(post.category);
//                   return (
//                     <motion.div
//                       key={post._id}
//                       className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
//                       variants={cardVariants}
//                       whileHover="hover"
//                     >
//                       <Link href={`/blog/blogDetailsPage?id=${post._id}`}>
//                         <div className="flex gap-4 p-4">
//                           <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-[#D4EDEE]">
//                             {post.featuredImage ? (
//                               <motion.img
//                                 src={post.featuredImage}
//                                 alt={post.title}
//                                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                               />
//                             ) : (
//                               <div className="w-full h-full bg-gradient-to-br from-[#4A8A90]/20 to-[#FFB6C1]/20 flex items-center justify-center">
//                                 <Gift className="w-6 h-6 text-[#4A8A90]" />
//                               </div>
//                             )}
//                           </div>
//                           <div className="flex-1">
//                             <div className="flex items-center gap-2 mb-1 flex-wrap">
//                               <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${category.color}15`, color: category.color }}>
//                                 {category.icon} {category.label}
//                               </span>
//                               {idx === 0 && (
//                                 <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFD93D]/20 text-[#E67E22] flex items-center gap-0.5">
//                                   🔥 Popular
//                                 </span>
//                               )}
//                             </div>
//                             <h3 className="font-bold text-sm mb-1 line-clamp-2 group-hover:text-[#4A8A90] transition-colors" style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive", color: COLORS.text }}>
//                               {post.title}
//                             </h3>
//                             <div className="flex items-center gap-2 text-xs text-gray-400">
//                               <div className="flex items-center gap-1">
//                                 <User className="w-3 h-3" />
//                                 <span className="truncate max-w-[80px]">{post.author}</span>
//                               </div>
                             
//                             </div>
//                           </div>
//                         </div>
//                       </Link>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           )}

//           {/* ========== SECTION 2: CATEGORY TABS & SEARCH ========== */}
//           <motion.div 
//             className="mb-10"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
//               <div className="flex items-center gap-2">
//                 <Heart className="w-5 h-5 text-[#FFB6C1] fill-[#FFB6C1]" />
//                 <h2 className="text-xl font-bold" style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive", color: COLORS.text }}>
//                   Explore by Category
//                 </h2>
//               </div>
              
//               {/* Search Field */}
//               <div className="relative w-full md:w-80">
//                 <input
//                   type="text"
//                   placeholder="🔍 Search fun articles..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full px-4 py-2.5 pl-10 bg-white border-2 border-[#FFB6C1]/30 rounded-full focus:ring-2 focus:ring-[#4A8A90] focus:border-[#4A8A90] outline-none transition-all text-sm"
//                 />
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 {searchTerm && (
//                   <button
//                     onClick={clearSearch}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2"
//                   >
//                     <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             {/* Category Tabs - Scrollable */}
//             <div className="flex flex-wrap gap-2 pb-3">
//               {BLOG_CATEGORIES.map((category) => (
//                 <motion.button
//                   key={category.value}
//                   onClick={() => handleCategoryChange(category.value)}
//                   className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
//                     selectedCategory === category.value
//                       ? 'text-white shadow-md'
//                       : 'bg-white border-2 border-[#FFB6C1]/30 text-[#2D3A5C] hover:border-[#4A8A90] hover:shadow-sm'
//                   }`}
//                   style={selectedCategory === category.value ? { backgroundColor: category.color } : {}}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <span className="mr-1.5">{category.icon}</span>
//                   {category.label}
//                 </motion.button>
//               ))}
//             </div>

//             {/* Active Filters Info */}
//             {(selectedCategory !== 'all' || searchTerm) && (
//               <div className="mt-4 flex flex-wrap items-center gap-3">
//                 <p className="text-sm text-gray-500">
//                   Showing {blogs.length} article{blogs.length !== 1 ? 's' : ''}
//                   {selectedCategory !== 'all' && (
//                     <span> in <span className="font-medium text-[#4A8A90]">{BLOG_CATEGORIES.find(c => c.value === selectedCategory)?.label}</span></span>
//                   )}
//                   {searchTerm && (
//                     <span> matching <span className="font-medium">"{searchTerm}"</span></span>
//                   )}
//                 </p>
//                 <button
//                   onClick={() => {
//                     setSelectedCategory('all');
//                     clearSearch();
//                   }}
//                   className="text-xs flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
//                 >
//                   <X className="w-3 h-3" />
//                   Clear filters
//                 </button>
//               </div>
//             )}
//           </motion.div>

//           {/* ========== SECTION 3: BLOG GRID ========== */}
//           {loading ? (
//             <div className="flex justify-center py-20">
//               <div className="relative">
//                 <div className="w-12 h-12 border-4 border-[#D4EDEE] border-t-[#4A8A90] rounded-full animate-spin"></div>
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <Sparkles className="w-4 h-4 text-[#4A8A90] animate-pulse" />
//                 </div>
//               </div>
//             </div>
//           ) : blogs.length === 0 ? (
//             <motion.div 
//               className="text-center py-16 bg-white rounded-2xl border-2 border-[#FFB6C1]/30"
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//             >
//               <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
//               <h3 className="text-xl font-semibold mb-2 text-[#2D3A5C]">No articles found 🎈</h3>
//               <p className="text-gray-500">Try adjusting your search or explore other categories</p>
//             </motion.div>
//           ) : (
//             <>
//               <motion.div 
//                 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//                 variants={staggerContainer}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//               >
//                 <AnimatePresence mode="wait">
//                   {blogs.map((blog, idx) => {
//                     const category = getCategoryDetails(blog.category);
                    
//                     return (
//                       <motion.article
//                         key={blog._id}
//                         variants={cardVariants}
//                         whileHover="hover"
//                         layout
//                         exit={{ opacity: 0, scale: 0.8 }}
//                         className="group bg-white rounded-2xl border-2 border-[#FFB6C1]/30 overflow-hidden hover:shadow-xl transition-all duration-300"
//                       >
//                         <Link href={`/blog/blogDetailsPage?id=${blog._id}`}>
//                           {/* Image Container */}
//                           <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#D4EDEE] to-[#FFF9F0]">
//                             {blog.featuredImage ? (
//                               <motion.img
//                                 src={blog.featuredImage}
//                                 alt={blog.title}
//                                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                               />
//                             ) : (
//                               <div className="w-full h-full flex items-center justify-center">
//                                 <Gift className="w-12 h-12 text-[#4A8A90]/30" />
//                               </div>
//                             )}
                            
//                             {/* Category Badge */}
//                             <div 
//                               className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium text-white shadow-md flex items-center gap-1"
//                               style={{ backgroundColor: category.color }}
//                             >
//                               <span>{category.icon}</span>
//                               <span>{category.label}</span>
//                             </div>
                            
//                             {/* Fun Badge for new posts */}
//                             {idx === 0 && (
//                               <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold bg-[#FFD93D] text-[#2D3A5C] shadow-md flex items-center gap-1">
//                                 <Sparkles className="w-3 h-3" />
//                                 New!
//                               </div>
//                             )}
//                           </div>

//                           {/* Content */}
//                           <div className="p-5">
//                             {/* Meta Info */}
//                             <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
//                               <div className="flex items-center gap-1">
//                                 <User className="w-3 h-3" />
//                                 <span>{blog.author}</span>
//                               </div>
                             
//                             </div>
                            
//                             {/* Title */}
//                             <h3 className="font-bold mb-2 group-hover:text-[#4A8A90] transition-colors line-clamp-2 text-lg" style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive", color: COLORS.text }}>
//                               {blog.title}
//                             </h3>
                            
//                             {/* Excerpt */}
//                             <p className="text-sm text-gray-500 mb-4 line-clamp-2">
//                               {blog.excerpt || blog.content?.replace(/<[^>]*>/g, '').slice(0, 100) + '...'}
//                             </p>
                            
//                             {/* Read More Link */}
//                             <motion.div 
//                               className="inline-flex items-center gap-2 text-sm font-semibold"
//                               style={{ color: COLORS.primary }}
//                               whileHover={{ gap: 8 }}
//                             >
//                               Read Story <ArrowRight className="w-4 h-4" />
//                             </motion.div>
//                           </div>
//                         </Link>
//                       </motion.article>
//                     );
//                   })}
//                 </AnimatePresence>
//               </motion.div>

//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <motion.div 
//                   className="flex justify-center gap-2 mt-12"
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                 >
//                   <button
//                     onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//                     disabled={currentPage === 1}
//                     className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-[#FFB6C1]/30 bg-white disabled:opacity-40 hover:border-[#4A8A90] transition-all"
//                   >
//                     <ChevronLeft className="w-4 h-4" />
//                   </button>
                  
//                   {[...Array(Math.min(totalPages, 5))].map((_, i) => {
//                     let pageNum;
//                     if (totalPages <= 5) {
//                       pageNum = i + 1;
//                     } else if (currentPage <= 3) {
//                       pageNum = i + 1;
//                     } else if (currentPage >= totalPages - 2) {
//                       pageNum = totalPages - 4 + i;
//                     } else {
//                       pageNum = currentPage - 2 + i;
//                     }
                    
//                     const isActive = currentPage === pageNum;
                    
//                     return (
//                       <motion.button
//                         key={pageNum}
//                         onClick={() => setCurrentPage(pageNum)}
//                         className={`w-10 h-10 rounded-full font-medium transition-all ${
//                           isActive
//                             ? 'text-white shadow-md'
//                             : 'bg-white border-2 border-[#FFB6C1]/30 text-gray-600 hover:border-[#4A8A90]'
//                         }`}
//                         style={isActive ? { backgroundColor: COLORS.primary } : {}}
//                         whileHover={{ scale: 1.05 }}
//                         whileTap={{ scale: 0.95 }}
//                       >
//                         {pageNum}
//                       </motion.button>
//                     );
//                   })}
                  
//                   {totalPages > 5 && currentPage < totalPages - 2 && (
//                     <span className="w-10 flex items-center justify-center text-gray-400">...</span>
//                   )}
                  
//                   <button
//                     onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//                     disabled={currentPage === totalPages}
//                     className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-[#FFB6C1]/30 bg-white disabled:opacity-40 hover:border-[#4A8A90] transition-all"
//                   >
//                     <ChevronRight className="w-4 h-4" />
//                   </button>
//                 </motion.div>
//               )}
//             </>
//           )}

//           {/* Fun Footer Banner */}
//        <motion.div
//   initial={{ opacity: 0, y: 20 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ once: true }}
//   className="mt-16 p-6 bg-gradient-to-r from-[#4A8A90] to-[#FFB6C1] rounded-2xl text-center"
// >
//   <div className="flex items-center justify-center gap-2 mb-2">
//     <Gift className="w-6 h-6 text-white" />
//     <h3
//       className="text-xl font-bold text-white"
//       style={{ fontFamily: "'Fredoka One', 'Comic Neue', cursive" }}
//     >
//       Discover Amazing Toys!
//     </h3>
//     <Gift className="w-6 h-6 text-white" />
//   </div>

//   <p className="text-white/90 text-sm mb-5">
//     Explore fun, educational, and magical toys for every child.
//   </p>

//   <a
//     href="/products"
//     className="inline-block px-6 py-2 bg-white text-[#4A8A90] rounded-full font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
//   >
//     Shop Now 🛍️
//   </a>
// </motion.div>
//         </div>
//       </main>

//       <Footer />
//       <WhatsAppButton />

//       <style jsx>{`
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </>
//   );
// }

'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import FloatingContactButton from '../components/layout/FloatingContactButton';
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  BookOpen,
  Gift,
  Clock,
  User
} from 'lucide-react';

// ============================================================
// TOYMART BRAND TOKENS
// ============================================================
const BRAND = '#2f686e';
const BRAND_LIGHT = '#D4EDEE';
const BRAND_SOFT_BG = '#F8FBFB';
const PEACH_GLOW = '#FFEEE1';
const MINT_GLOW = '#D0FAE7';
const SUNNY_GLOW = '#FFF1BA';
const SKY_GLOW = '#E6F4FA';
const SKY_DEEP = '#D4EFF7';
const TEXT_PRIMARY = '#1f2937';
const TEXT_MUTED = '#6b7280';
const BORDER = '#e5e7eb';

const FONT_HEADING = "'Poppins', 'Inter', system-ui, sans-serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&h=400&fit=crop';

// ============================================================
// CATEGORY META (matches Blog model enum)
// ============================================================
const CATEGORY_META = {
  'parenting-kids':              { label: 'Parenting & Kids',   icon: '👨‍👩‍👧', color: '#E85D5D' },
  'toys-games':                  { label: 'Toys & Games',       icon: '🎮',      color: '#8E5BB5' },
  'education-learning':          { label: 'Education & Learning', icon: '📚',    color: '#3A7BC8' },
  'gift-guides':                 { label: 'Gift Guides',        icon: '🎁',      color: '#D9822B' },
  'kids-activities':             { label: 'Kids Activities',    icon: '🎨',      color: '#1A9E8F' },
  'child-development':           { label: 'Child Development',  icon: '🌱',      color: '#2E9E5B' },
  'trends-news':                 { label: 'Trends & News',      icon: '📈',      color: '#D4A017' },
  'health-safety':               { label: 'Health & Safety',    icon: '🛡️',      color: '#D64545' },
  'lifestyle-family':            { label: 'Lifestyle & Family', icon: '🏠',      color: '#1E8A7A' },
  'sustainability-eco-friendly': { label: 'Sustainability',     icon: '🌿',      color: '#3AA76D' }
};

const getCategory = (value) =>
  CATEGORY_META[value] || { label: value || 'General', icon: '📰', color: BRAND };

// Floating toy decorations
const FLOATING_TOYS = [
  { icon: '🎈', left: '4%',  top: '14%', delay: 0,   duration: 9  },
  { icon: '🧸', left: '94%', top: '22%', delay: 1.2, duration: 11 },
  { icon: '⭐', left: '8%',  top: '72%', delay: 0.6, duration: 10 },
  { icon: '🎨', left: '92%', top: '68%', delay: 2,   duration: 12 },
  { icon: '🚀', left: '12%', top: '44%', delay: 1.5, duration: 8  },
  { icon: '🎁', left: '88%', top: '42%', delay: 0.9, duration: 10 },
];

// ============================================================
// ANIMATIONS
// ============================================================
const fadeInUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  hover: { y: -5, transition: { type: 'spring', stiffness: 400, damping: 18 } }
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function BlogClient() {
  const [blogs, setBlogs] = useState([]);
  const [latestFeatured, setLatestFeatured] = useState(null);
  const [sideFeatured, setSideFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [categoryCounts, setCategoryCounts] = useState({});

  const blogsPerPage = 8;

  // ----- Fetch FEATURED posts ONLY (featured=true), latest 3 -----
  useEffect(() => {
    const fetchFeatured = async () => {
      setFeaturedLoading(true);
      try {
        // Try server-side filter first
        const res = await fetch(
          `${API_BASE}/api/blogs?featured=true&limit=3&sort=-publishDate`
        );
        const data = await res.json();

        let list =
          Array.isArray(data?.data) ? data.data :
          Array.isArray(data?.blogs) ? data.blogs :
          Array.isArray(data?.results) ? data.results :
          [];

        // Defensive client-side filter — guarantees only featured:true posts
        list = list.filter((b) => b?.featured === true);

        // If server didn't filter (returned non-featured), fall back to manual fetch
        if (list.length === 0) {
          const fallbackRes = await fetch(
            `${API_BASE}/api/blogs?limit=50&sort=-publishDate`
          );
          const fallbackData = await fallbackRes.json();
          const all =
            Array.isArray(fallbackData?.data) ? fallbackData.data :
            Array.isArray(fallbackData?.blogs) ? fallbackData.blogs :
            Array.isArray(fallbackData?.results) ? fallbackData.results :
            [];
          list = all.filter((b) => b?.featured === true).slice(0, 3);
        }

        if (list.length > 0) {
          setLatestFeatured(list[0]);
          setSideFeatured(list.slice(1, 3));
        } else {
          setLatestFeatured(null);
          setSideFeatured([]);
        }
      } catch (err) {
        console.error('Featured fetch error:', err);
      } finally {
        setFeaturedLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // ----- Fetch ALL blogs (paginated) and COUNT per category -----
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      const counts = {};
      let page = 1;
      let safety = 0;
      const MAX_PAGES = 20;

      try {
        while (safety < MAX_PAGES) {
          const res = await fetch(`${API_BASE}/api/blogs?page=${page}&limit=100`);
          const data = await res.json();

          const list =
            Array.isArray(data?.data) ? data.data :
            Array.isArray(data?.blogs) ? data.blogs :
            Array.isArray(data?.results) ? data.results :
            [];

          if (list.length === 0) break;

          list.forEach((b) => {
            if (b?.category) {
              counts[b.category] = (counts[b.category] || 0) + 1;
            }
          });

          const pages = data?.pagination?.pages;
          if (pages && page >= pages) break;
          if (!pages && list.length < 100) break;

          page += 1;
          safety += 1;
        }

        console.log('[Blog] Category counts:', counts);
        setCategoryCounts(counts);
      } catch (err) {
        console.error('Category counts fetch error:', err);
      }
    };
    fetchCategoryCounts();
  }, []);

  // ----- Fetch blog grid with pagination + filters -----
// ----- Fetch blog grid with pagination + filters (latest first) -----
useEffect(() => {
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: blogsPerPage,
        sort: '-publishDate',
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(searchTerm && { search: searchTerm })
      });
      const res = await fetch(`${API_BASE}/api/blogs?${params}`);
      const data = await res.json();
      if (data.success) {
        // Defensive client-side sort as a safety net
        const sorted = [...(data.data || [])].sort(
          (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
        );
        setBlogs(sorted);
        setTotalPages(data.pagination?.pages || 1);
      }
    } catch (err) {
      console.error('Blogs fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const timer = setTimeout(fetchBlogs, 300);
  return () => clearTimeout(timer);
}, [currentPage, selectedCategory, searchTerm]);

  // ----- Build category tabs: ONLY categories with >= 1 blog -----
  const categoryTabs = useMemo(() => {
    const counts = { ...categoryCounts };

    if (latestFeatured?.category) {
      counts[latestFeatured.category] = Math.max(counts[latestFeatured.category] || 0, 1);
    }
    sideFeatured.forEach((p) => {
      if (p?.category) counts[p.category] = Math.max(counts[p.category] || 0, 1);
    });
    blogs.forEach((b) => {
      if (b?.category) counts[b.category] = Math.max(counts[b.category] || 0, 1);
    });

    const tabs = [{ value: 'all', label: 'All', icon: '📰', color: BRAND, count: null }];
    Object.keys(counts).forEach((val) => {
      if (counts[val] > 0) {
        tabs.push({ value: val, ...getCategory(val), count: counts[val] });
      }
    });
    return tabs;
  }, [categoryCounts, latestFeatured, sideFeatured, blogs]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const clearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <>
      <Navbar />

      {/* PAGE WRAPPER — playful toy gradient */}
      <main
        className="relative min-h-screen overflow-hidden -mt-16"
        style={{
          fontFamily: FONT_BODY,
          background: `linear-gradient(160deg, #EAF6FC 0%, ${SKY_GLOW} 18%, ${MINT_GLOW} 42%, ${SUNNY_GLOW} 68%, ${PEACH_GLOW} 88%, #EAF6FC 100%)`
        }}
      >
        {/* Floating toy decorations */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {FLOATING_TOYS.map((t, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl opacity-20 sm:text-3xl"
              style={{ left: t.left, top: t.top }}
              animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
              transition={{ duration: t.duration, delay: t.delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              {t.icon}
            </motion.span>
          ))}
        </div>

        {/* ======================================================
            HERO — fully responsive
        ====================================================== */}
        <section className="relative pt-28 pb-6 sm:pt-32 sm:pb-8 md:pb-10 -mt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl"
            >
              <div
                className="mb-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]"
                style={{ color: BRAND, fontFamily: FONT_BODY }}
              >
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" style={{ color: '#E6B800' }} />
                Toy Stories
              </div>

              <h1
                className="text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl lg:text-[2.75rem]"
                style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
              >
                Ideas, tips &amp; inspiration for{' '}
                <span style={{ color: BRAND }}>playful minds.</span>
              </h1>

              <p
                className="mt-3 max-w-xl text-[12px] leading-relaxed sm:text-[13px] md:text-sm"
                style={{ color: TEXT_MUTED }}
              >
                Fresh articles on parenting, learning through play, and the toys
                that spark curiosity — curated by the ToyMart team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ======================================================
            FEATURED — 1 large left + 2 stacked right (only featured:true)
        ====================================================== */}
        <section className="relative pb-8 sm:pb-10 md:pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {featuredLoading ? (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4">
                <div className="h-[300px] animate-pulse rounded-2xl bg-white/60 sm:h-[380px] lg:col-span-7 lg:h-[420px]" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
                  <div className="h-[200px] animate-pulse rounded-2xl bg-white/60 sm:h-[180px] lg:h-[200px]" />
                  <div className="h-[200px] animate-pulse rounded-2xl bg-white/60 sm:h-[180px] lg:h-[200px]" />
                </div>
              </div>
            ) : latestFeatured ? (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4"
              >
                {/* LEFT — latest featured */}
                <motion.article
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md lg:col-span-7"
                >
                  <Link href={`/blog/blogDetailsPage?id=${latestFeatured._id}`}>
                    <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[420px]">
                      <img
                        src={latestFeatured.featuredImage || FALLBACK_IMAGE}
                        alt={latestFeatured.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide shadow-md sm:px-3 sm:text-[10px]"
                          style={{ backgroundColor: SUNNY_GLOW, color: '#5B4E00' }}
                        >
                          ⭐ Featured
                        </span>
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold text-white shadow-md sm:px-2.5 sm:text-[10px]"
                          style={{ backgroundColor: getCategory(latestFeatured.category).color }}
                        >
                          {getCategory(latestFeatured.category).icon}{' '}
                          {getCategory(latestFeatured.category).label}
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 lg:p-7">
                        <h2
                          className="mb-2 line-clamp-2 text-lg font-bold leading-tight text-white sm:text-xl md:text-2xl lg:text-[1.75rem]"
                          style={{ fontFamily: FONT_HEADING }}
                        >
                          {latestFeatured.title}
                        </h2>
                        <p className="mb-3 line-clamp-2 text-[11px] leading-relaxed text-white/85 sm:text-[12px] md:text-[13px]">
                          {latestFeatured.excerpt ||
                            latestFeatured.content?.replace(/<[^>]*>/g, '').slice(0, 140) + '...'}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-white/75 sm:gap-3 sm:text-[11px]">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            {latestFeatured.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            {formatDate(latestFeatured.publishDate)}
                          </span>
                        </div>
                        <div
                          className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold sm:text-[12px] md:text-[13px]"
                          style={{ color: SUNNY_GLOW }}
                        >
                          Read article <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>

                {/* RIGHT — 2 stacked on desktop, side-by-side on sm, stacked on mobile */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
                  {sideFeatured.map((post) => {
                    const cat = getCategory(post.category);
                    return (
                      <motion.article
                        key={post._id}
                        variants={cardVariants}
                        whileHover="hover"
                        className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md"
                      >
                        <Link href={`/blog/blogDetailsPage?id=${post._id}`}>
                          <div className="relative h-[200px] w-full sm:h-[180px] lg:h-[200px]">
                            <img
                              src={post.featuredImage || FALLBACK_IMAGE}
                              alt={post.title}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                            <div className="absolute left-2.5 top-2.5 flex items-center gap-2 sm:left-3 sm:top-3">
                              <span
                                className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold text-white shadow-md sm:px-2.5 sm:text-[10px]"
                                style={{ backgroundColor: cat.color }}
                              >
                                {cat.icon} {cat.label}
                              </span>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-3.5 md:p-4">
                              <h3
                                className="mb-1 line-clamp-2 text-[13px] font-bold leading-snug text-white sm:text-sm md:text-base"
                                style={{ fontFamily: FONT_HEADING }}
                              >
                                {post.title}
                              </h3>
                              <div className="flex items-center gap-2 text-[9px] text-white/75 sm:text-[10px]">
                                <span className="flex items-center gap-1">
                                  <User className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                  {post.author}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                  {formatDate(post.publishDate)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.article>
                    );
                  })}
                </div>
              </motion.div>
            ) : null}
          </div>
        </section>

        {/* ======================================================
            SEARCH — own row
        ====================================================== */}
        <section className="relative backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="py-3 sm:py-4">
              <div className="relative mx-auto w-full max-w-2xl">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-full border bg-white px-4 py-2 pl-9 pr-9 text-[13px] outline-none transition-all sm:py-2.5 sm:pl-10 sm:pr-10 sm:text-sm"
                  style={{ borderColor: BORDER, color: TEXT_PRIMARY }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = BRAND;
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND}1F`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = BORDER;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <Search
                  className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 sm:left-3.5 sm:h-4 sm:w-4"
                  style={{ color: TEXT_MUTED }}
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 sm:right-3.5"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-600 sm:h-4 sm:w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            CATEGORY ROW — own row, single scrollable line
        ====================================================== */}
        <section className="relative backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className="scrollbar-hide -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-2.5 sm:py-3"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categoryTabs.map((cat) => {
                const active = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryChange(cat.value)}
                    className="whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all sm:px-3.5 sm:py-2 sm:text-xs md:text-[13px]"
                    style={
                      active
                        ? {
                            backgroundColor: BRAND,
                            color: '#fff',
                            boxShadow: `0 4px 12px ${BRAND}33`
                          }
                        : {
                            backgroundColor: '#fff',
                            color: TEXT_PRIMARY,
                            border: `1.5px solid ${BORDER}`
                          }
                    }
                  >
                    <span className="mr-1 sm:mr-1.5">{cat.icon}</span>
                    {cat.label}
                    {cat.count !== null && (
                      <span
                        className="ml-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold sm:ml-1.5 sm:text-[10px]"
                        style={
                          active
                            ? { backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }
                            : { backgroundColor: `${BRAND}12`, color: BRAND }
                        }
                      >
                        {cat.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active filter info */}
            {(selectedCategory !== 'all' || searchTerm) && (
              <div className="flex flex-wrap items-center gap-2 pb-3 sm:gap-3">
                <p className="text-[11px] text-gray-600 sm:text-xs md:text-sm">
                  Showing {blogs.length} article{blogs.length !== 1 ? 's' : ''}
                  {selectedCategory !== 'all' && (
                    <span>
                      {' '}in{' '}
                      <span className="font-semibold" style={{ color: BRAND }}>
                        {getCategory(selectedCategory).label}
                      </span>
                    </span>
                  )}
                  {searchTerm && (
                    <span>
                      {' '}matching <span className="font-semibold">"{searchTerm}"</span>
                    </span>
                  )}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    clearSearch();
                  }}
                  className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] shadow-sm hover:bg-gray-50 sm:px-2.5 sm:text-[11px]"
                >
                  <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Clear
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ======================================================
            BLOG GRID — responsive 1 / 2 / 4 columns
        ====================================================== */}
        <section className="relative pb-12 pt-6 sm:pb-14 sm:pt-8 lg:pb-16 lg:pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border bg-white"
                    style={{ borderColor: BORDER }}
                  >
                    <div className="h-36 animate-pulse bg-gray-100 sm:h-40" />
                    <div className="space-y-2 p-4">
                      <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                      <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : blogs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border bg-white/80 px-4 py-14 text-center sm:py-16"
                style={{ borderColor: BORDER }}
              >
                <BookOpen className="mx-auto mb-4 h-10 w-10 text-gray-300 sm:h-12 sm:w-12" />
                <h3
                  className="mb-2 text-base font-bold sm:text-lg"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  No articles found
                </h3>
                <p className="text-[13px] sm:text-sm" style={{ color: TEXT_MUTED }}>
                  Try a different search or pick another category.
                </p>
              </motion.div>
            ) : (
              <>
                <motion.div
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
                  }}
                >
                  <AnimatePresence mode="wait">
                    {blogs.map((blog, idx) => {
                      const cat = getCategory(blog.category);
                      return (
                        <motion.article
                          key={blog._id}
                          variants={cardVariants}
                          whileHover="hover"
                          layout
                          exit={{ opacity: 0, scale: 0.92 }}
                          className="group flex flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-xl"
                          style={{ borderColor: BORDER }}
                        >
                          <Link href={`/blog/blogDetailsPage?id=${blog._id}`}>
                            <div className="relative h-36 overflow-hidden bg-gray-50 sm:h-40">
                              <img
                                src={blog.featuredImage || FALLBACK_IMAGE}
                                alt={blog.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                              />
                              <div
                                className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold text-white shadow-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]"
                                style={{ backgroundColor: cat.color }}
                              >
                                {cat.icon} {cat.label}
                              </div>
                              {idx === 0 && (
                                <div
                                  className="absolute right-2.5 top-2.5 rounded-full px-2 py-0.5 text-[9px] font-bold shadow-sm sm:right-3 sm:top-3 sm:text-[10px]"
                                  style={{ backgroundColor: SUNNY_GLOW, color: '#5B4E00' }}
                                >
                                  New
                                </div>
                              )}
                            </div>

                            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                              <div className="mb-2 flex items-center gap-2 text-[9px] text-gray-400 sm:text-[10px]">
                                <span className="flex items-center gap-1">
                                  <User className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                  {blog.author}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                  {formatDate(blog.publishDate)}
                                </span>
                              </div>

                              <h3
                                className="mb-2 line-clamp-2 text-[14px] font-bold leading-snug transition-colors group-hover:text-[#2f686e] sm:text-[15px]"
                                style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                              >
                                {blog.title}
                              </h3>

                              <p
                                className="mb-3 line-clamp-2 flex-1 text-[11px] leading-relaxed sm:mb-4 sm:text-[12px]"
                                style={{ color: TEXT_MUTED }}
                              >
                                {blog.excerpt ||
                                  blog.content?.replace(/<[^>]*>/g, '').slice(0, 100) + '...'}
                              </p>

                              <div
                                className="inline-flex items-center gap-2 text-[11px] font-semibold sm:text-[12px]"
                                style={{ color: BRAND }}
                              >
                                Read story <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                              </div>
                            </div>
                          </Link>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <motion.div
                    className="mt-10 flex flex-wrap justify-center gap-1.5 sm:mt-12 sm:gap-2"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-all disabled:opacity-40 sm:h-10 sm:w-10"
                      style={{ borderColor: BORDER }}
                    >
                      <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>

                    {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                      let pageNum;
                      if (totalPages <= 5) pageNum = i + 1;
                      else if (currentPage <= 3) pageNum = i + 1;
                      else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                      else pageNum = currentPage - 2 + i;

                      const isActive = currentPage === pageNum;
                      return (
                        <motion.button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="h-9 w-9 rounded-full text-[13px] font-semibold transition-all sm:h-10 sm:w-10 sm:text-sm"
                          style={
                            isActive
                              ? { backgroundColor: BRAND, color: '#fff' }
                              : {
                                  backgroundColor: '#fff',
                                  border: `1px solid ${BORDER}`,
                                  color: TEXT_PRIMARY
                                }
                          }
                        >
                          {pageNum}
                        </motion.button>
                      );
                    })}

                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-all disabled:opacity-40 sm:h-10 sm:w-10"
                      style={{ borderColor: BORDER }}
                    >
                      <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                  </motion.div>
                )}
              </>
            )}

            {/* ======================================================
                CTA — soft, brand-consistent teal gradient
            ====================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mt-12 overflow-hidden rounded-2xl p-5 text-center shadow-md sm:mt-14 sm:p-6 md:p-8"
              style={{
                background: `linear-gradient(135deg, ${SKY_GLOW} 0%, ${BRAND_LIGHT} 55%, ${SKY_DEEP} 100%)`,
                border: `1px solid ${BRAND}26`
              }}
            >
              <div className="mb-2 flex items-center justify-center gap-2">
                <Gift className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: BRAND }} />
                <h3
                  className="text-base font-bold sm:text-xl md:text-2xl"
                  style={{ color: TEXT_PRIMARY, fontFamily: FONT_HEADING }}
                >
                  Discover Amazing Toys
                </h3>
                <Gift className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: BRAND }} />
              </div>
              <p className="mb-4 text-[12px] leading-relaxed sm:mb-5 sm:text-[13px] md:text-sm" style={{ color: TEXT_MUTED }}>
                Explore fun, educational, and magical toys for every child.
              </p>
              <Link
                href="/products"
                className="inline-block rounded-full px-5 py-2 text-[13px] font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg sm:px-6 sm:py-2.5 sm:text-sm"
                style={{ backgroundColor: BRAND }}
              >
                Shop Now
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContactButton />

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}