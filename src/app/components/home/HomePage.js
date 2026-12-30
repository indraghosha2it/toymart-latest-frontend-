

// // app/components/home/HomePage.js
// 'use client';

// import React, { useState, useEffect } from 'react';
// import HeroBanner from './HeroBanner.js';
// import FeaturedProducts from './FeaturedProducts.js';
// import Categories from './Categories.js';
// import Navbar from '../layout/Navbar.js';
// import Footer from '../layout/Footer.js';
// import BigSaleSection from './BigSaleSection.js';
// import BrandScroll from './BrandScroll.js';
// import WhyChooseUs from './WhyChooseUs.js';
// import { Loader2 } from 'lucide-react';
// import ProductGridSection from './ProductGridSection.js';
// import DealsSection from './DealsSection.js';
// import TrustResultsSection from './TrustResultsSection.js';
// import AchievementSection from './AchievementSection.js';
// import VideoSection from './VideoSection.js';

// export default function HomePage() {
//   const [sections, setSections] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchHomepage = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/homepage');
//         const data = await response.json();
        
//         if (data.success) {
//           // Sort sections by displayOrder
//           const sortedSections = data.data.sections
//             .filter(s => s.isActive !== false)
//             .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
//           setSections(sortedSections);
//         }
//       } catch (error) {
//         console.error('Error fetching homepage:', error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchHomepage();
//   }, []);

//   // Render section based on type
//   const renderSection = (section) => {
//     switch (section.type) {
//       case 'hero':
//         return section.isActive !== false && <HeroBanner key={section.id} />;

//       case 'big_sale':
//         return section.isActive !== false && <BigSaleSection key={section.id} />;

//       case 'categories':
//         return section.isActive !== false && <Categories key={section.id} />;

//       case 'featured':
//         return section.isActive !== false && <FeaturedProducts key={section.id} />;

      
//        case 'deals': // ✅ ADD THIS CASE
//         return section.isActive !== false && <DealsSection key={section.id} />;

//       //  case 'trust_results': // ✅ ADD THIS CASE
//       //   return section.isActive !== false && <TrustResultsSection key={section.id} />;

//         case 'achievements':
//   return section.isActive !== false && <AchievementSection key={section.id} />;

//   case 'videos':
//   return section.isActive !== false && <VideoSection key={section.id} />;

//       case 'custom':
//         return section.isActive !== false && (
//           <ProductGridSection 
//             key={section.id}
//             title={section.customTitle || section.name}
//             description={section.customDescription}
//             products={section.products || []}
//             layout={section.layout || 'grid'}
//             itemsPerRow={section.itemsPerRow || 5}
//           />
//         );

//       default:
//         return null;
//     }
//   };

//   if (isLoading) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen flex items-center justify-center bg-white">
//           <div className="text-center">
//             <Loader2 className="w-12 h-12 text-[#CC1D34] animate-spin mx-auto mb-4" />
//             <p className="text-gray-500">Loading homepage...</p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       {sections.map(section => renderSection(section))}
//       <Footer />
//     </>
//   );
// }




// import React from 'react'
// import HeroBanner from './HeroBanner.js'



// import FeaturedProducts from './FeaturedProducts.js'

// import Categories from './Categories.js'

// import ToyAgeSection from './ToyAgeSection.js'
// import DealsSection from './DealsSection.js'
// import BigSaleSection from './BigSaleSection.js'
// import ReviewsSection from './ReviewsSection.js'
// import BannerSale from './BannerSale.js'


// import Navbar from '../layout/Navbar.js'
// import Footer from '../layout/Footer.js'




// export default function HomePage() {
//   return (
//      <>
//      <Navbar />
//       <HeroBanner />
//       <ToyAgeSection />
//        <DealsSection />
    
//          <FeaturedProducts />
//          <BannerSale />
        
//            <Categories />
//            <BigSaleSection />
//            <ReviewsSection />
       
         
            
//              <Footer />

// {/* <WhatsAppButton /> */}
//     </>
//   )
// }



// app/components/home/HomePage.js
'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// System section components
import HeroBanner from './HeroBanner.js';
import ToyAgeSection from './ToyAgeSection.js';
import DealsSection from './DealsSection.js';
import FeaturedProducts from './FeaturedProducts.js';
import BannerSale from './BannerSale.js';
import Categories from './Categories.js';
import BigSaleSection from './BigSaleSection.js';
import ReviewsSection from './ReviewsSection.js';
import ScrollCharacter from './ScrollCharacter.js';
import VideoSection from './VideoSection.js';


// Custom section component (used for both 'custom' and 'category' types)
import ProductGridSection from './ProductGridSection.js';

// Layout
import Navbar from '../layout/Navbar.js';
import Footer from '../layout/Footer.js';

export default function HomePage() {
  const [sections, setSections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHomepage = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/homepage');
        const data = await response.json();

        if (data.success) {
          // Backend already filters inactive + sorts by displayOrder,
          // but we do a safety pass here too.
          const sortedSections = (data.data.sections || [])
            .filter((s) => s.isActive !== false)
            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

          setSections(sortedSections);
        }
      } catch (error) {
        console.error('Error fetching homepage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHomepage();
  }, []);

  // Render a single section based on its type
  const renderSection = (section) => {
    if (section.isActive === false) return null;

    switch (section.type) {
      // -------------------------------------------------
      // SYSTEM SECTIONS (self-contained components)
      // -------------------------------------------------
      case 'hero':
        return <HeroBanner key={section.id} />;

      case 'toy_age':
        return <ToyAgeSection key={section.id} />;

      case 'deals':
        return <DealsSection key={section.id} />;

      case 'featured':
        return <FeaturedProducts key={section.id} />;

      case 'banner_sale':
        return <BannerSale key={section.id} />;

      case 'categories':
        return <Categories key={section.id} />;

      case 'big_sale':
        return <BigSaleSection key={section.id} />;

      case 'reviews':
        return <ReviewsSection key={section.id} />;

      case 'videos':
        return (
          <VideoSection
            key={section.id}
            title={section.customTitle || section.name || 'Watch Our Videos'}
          />
        );

      // -------------------------------------------------
      // CUSTOM SECTION (manually-picked products)
      // -------------------------------------------------
      case 'custom':
        // Skip if no products selected
        if (!section.products || section.products.length === 0) {
          return null;
        }
        return (
          <ProductGridSection
            key={section.id}
            title={section.customTitle || section.name}
            description={section.customDescription || ''}
            products={section.products}
            layout={section.layout || 'grid'}
            itemsPerRow={section.itemsPerRow || 5}
            viewAllLink={section.viewAllLink || '/products'}
          />
        );

      // -------------------------------------------------
      // CATEGORY SECTION (auto-populated by category)
      // -------------------------------------------------
      case 'category':
        // Skip if no category selected or no products found
        if (!section.categoryId || !section.products || section.products.length === 0) {
          return null;
        }
        return (
          <ProductGridSection
            key={section.id}
            title={section.customTitle || section.name}
            description={section.customDescription || ''}
            products={section.products}
            layout={section.layout || 'grid'}
            itemsPerRow={section.itemsPerRow || 5}
            viewAllLink={
              section.viewAllLink ||
              `/products?category=${section.categoryId}`
            }
          />
        );

      default:
        console.warn(`Unknown section type: ${section.type}`);
        return null;
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-[#CC1D34] animate-spin mx-auto mb-4" />
            <p className="text-gray-500">Loading homepage...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Empty state (no sections configured)
  if (sections.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-[60vh] flex items-center justify-center bg-white">
          <div className="text-center">
            <p className="text-gray-500">No homepage sections configured.</p>
            <p className="text-sm text-gray-400 mt-1">
              Please configure sections in the admin panel.
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      {sections.map((section) => renderSection(section))}
      <Footer />
       <ScrollCharacter />

    </>
  );
}