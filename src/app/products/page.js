// // app/products/page.js
// import { Suspense } from 'react';
// import ProductsClient from './ProductsClient';

// // Loading fallback for ToyMart products page
// function ProductsLoading() {
//   return (
//     <div className="min-h-screen bg-[#FFFDF9]">
//       <div className="container mx-auto px-4 max-w-7xl py-6 md:py-8">
//         {/* Loading Skeleton - ToyMart themed */}
//         <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
//           {[...Array(12)].map((_, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl border border-[#efe6d8] overflow-hidden animate-pulse shadow-sm hover:shadow-md transition-shadow"
//             >
//               <div className="h-32 sm:h-40 bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]"></div>
//               <div className="p-2 sm:p-3">
//                 <div className="h-3 sm:h-4 bg-[#3279B7]/15 rounded mb-2 w-3/4"></div>
//                 <div className="h-5 sm:h-6 bg-[#3279B7]/20 rounded mb-2 w-1/2"></div>
//                 <div className="h-2 sm:h-3 bg-[#6b7280]/20 rounded mb-2"></div>
//                 <div className="h-6 sm:h-8 bg-[#3279B7]/10 rounded-full"></div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ToyMart - All Toys & Anime Action Figures SEO Metadata
// export const metadata = {
//   title: "Shop All Toys & Anime Action Figures | Dolls, Building Blocks, RC Cars, Puzzles & Educational Toys",
//   description: "Browse all toys at ToyMart Bangladesh. Shop anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational learning kits. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",
//   keywords: [
//     // Primary keywords
//     "toymart products",
//     "all toys bangladesh",
//     "toys online bangladesh",
//     "kids toys bd",
//     "buy toys online bd",
//     "online toy shop bangladesh",
//     "toy store bangladesh",
//     "children toys bangladesh",
//     "baby toys bangladesh",
//     "educational toys bangladesh",

//     // Anime Action Figures
//     "anime action figure bangladesh",
//     "anime figure bd",
//     "anime figurine bangladesh",
//     "action figure bangladesh",
//     "collectible anime figures bd",
//     "anime collectibles bangladesh",
//     "japanese anime figure bd",
//     "manga figure bangladesh",
//     "anime statue bd",
//     "premium anime figure bangladesh",
//     "anime merchandise bangladesh",
//     "otaku collectibles bd",
//     "anime toy shop bangladesh",
//     "naruto figure bangladesh",
//     "one piece figure bd",
//     "dragon ball figure bangladesh",
//     "demon slayer figure bd",
//     "jujutsu kaisen figure bangladesh",
//     "attack on titan figure bd",
//     "my hero academia figure bangladesh",
//     "tokyo revengers figure bd",
//     "chainsaw man figure bangladesh",
//     "spy x family figure bd",
//     "bleach figure bangladesh",
//     "buy anime figure online bangladesh",
//     "anime figure shop bd",
//     "anime store bangladesh",

//     // Superhero & Western Action Figures
//     "marvel action figure bangladesh",
//     "dc action figure bd",
//     "superhero toys bangladesh",
//     "spiderman figure bd",
//     "batman action figure bangladesh",
//     "avengers toys bd",
//     "iron man figure bangladesh",
//     "captain america figure bd",

//     // Building Blocks & STEM
//     "building blocks bangladesh",
//     "lego blocks bd",
//     "stem toys bangladesh",
//     "educational building toys",
//     "construction toys bd",
//     "puzzle blocks bangladesh",

//     // Dolls & Soft Toys
//     "dolls bangladesh",
//     "barbie doll bd",
//     "soft toys bangladesh",
//     "teddy bear bangladesh",
//     "plush toys bd",
//     "baby doll bangladesh",

//     // Vehicles & Remote Control
//     "remote control car bangladesh",
//     "rc car bd",
//     "toy car bangladesh",
//     "remote control toys bd",
//     "toy truck bangladesh",
//     "drone toy bd",

//     // Baby & Toddler Toys
//     "baby toys bangladesh",
//     "toddler toys bd",
//     "rattles bangladesh",
//     "activity gym bd",
//     "baby rattle bangladesh",
//     "infant toys bd",

//     // Educational & Learning
//     "educational toys bangladesh",
//     "learning toys bd",
//     "kids books bangladesh",
//     "alphabet toys bd",
//     "number learning toys",
//     "puzzle games bangladesh",

//     // Outdoor & Sports
//     "outdoor toys bangladesh",
//     "kids bicycle bd",
//     "tricycle bangladesh",
//     "football toys bd",
//     "cricket set bangladesh",
//     "skipping rope bd",

//     // Board Games & Puzzles
//     "board games bangladesh",
//     "puzzle games bd",
//     "chess board bangladesh",
//     "ludo board bd",
//     "family board games",

//     // Arts & Crafts
//     "art toys bangladesh",
//     "craft kits bd",
//     "drawing set bangladesh",
//     "coloring books bd",
//     "paint sets bangladesh",

//     // Gifts & Party
//     "kids gifts bangladesh",
//     "birthday gifts bd",
//     "party favors bangladesh",
//     "toy gift sets bd",
//     "eid gifts kids bangladesh",
//     "anime gift bangladesh",
//     "anime birthday gift bd",

//     // Shopping intent
//     "buy toys online bangladesh",
//     "toys online bd",
//     "best toy shop bangladesh",
//     "toy store dhaka",
//     "kids toys online bd",
//     "all toys bangladesh",
//     "toy collection bangladesh",

//     // Payment & Delivery
//     "cod toys bangladesh",
//     "bkash toys bd",
//     "nagad toy shop",
//     "free delivery toys dhaka",
//     "cash on delivery toys bangladesh",
//     "cod anime figure bangladesh",

//     // Seasonal & Cultural
//     "eid toys bangladesh",
//     "puja toys bd",
//     "new year gifts kids",
//     "birthday toys bangladesh",
//     "children day toys bd",
//     "anime festival bangladesh",
//   ],
//   openGraph: {
//     title: "ToyMart Products - Anime Action Figures, Toys & Educational Games Bangladesh",
//     description: "Shop anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational learning kits. 100% original products with fast delivery across Bangladesh. COD and bKash/Nagad accepted.",
//     url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd') + '/products',
//     siteName: "ToyMart",
//     images: [
//       {
//         url: '/products-og-toymart.jpg',
//         width: 1200,
//         height: 630,
//         alt: "ToyMart - Anime Action Figures, Toys & Educational Games | Bangladesh",
//       },
//     ],
//     type: 'website',
//     locale: 'en_BD',
//     alternateLocale: ['bn_BD'],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     site: '@ToyMartBD',
//     creator: '@ToyMartBD',
//     title: "ToyMart - Anime Action Figures, Toys & Educational Products Bangladesh",
//     description: "Shop anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 100% original. COD & bKash/Nagad available.",
//     images: ['/products-twitter-toymart.jpg'],
//   },
//   alternates: {
//     canonical: '/products',
//     languages: {
//       'en': '/products',
//       'bn': '/bn/products',
//     },
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-snippet': -1,
//       'max-image-preview': 'large',
//       'max-video-preview': -1,
//     },
//   },
//   // Additional metadata for better SEO
//   other: {
//     'application-name': "ToyMart Products",
//     'msapplication-TileColor': '#3279B7',
//     'theme-color': '#3279B7',
//     'price-range': '300-15000 BDT',
//     'target-audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
//     'product-category': 'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles, Outdoor Toys',
//     'authenticity': '100% Original Anime Figures & Toys',
//     'return-policy': '7 Days Return Policy',
//     'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
//     'condition': 'New, Original, Brand New',
//     'special-features': 'Anime Action Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
//     'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
//     'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
//     'origin': 'Imported & Local, Bangladesh',
//     'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
//     'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
//     'size-options': 'Standard, Large, Collectible, Mini',
//     'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
//     'warranty': '100% Original Anime Figures & Toys Guaranteed',
//     'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
//     'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
//   },
// };

// // Server component with Suspense for ToyMart products page
// export default function ProductsPage() {
//   return (
//     <Suspense fallback={<ProductsLoading />}>
//       <ProductsClient />
//     </Suspense>
//   );
// }


// app/products/page.js
import { Suspense } from 'react';
import ProductsClient from './ProductsClient';

// Loading fallback for Anime Kido products page
function ProductsLoading() {
  return (
    <div className="min-h-screen bg-[#FFFDF9]">
      <div className="container mx-auto px-4 max-w-7xl py-6 md:py-8">
        {/* Loading Skeleton - Anime Kido themed */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {[...Array(12)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-[#efe6d8] overflow-hidden animate-pulse shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-32 sm:h-40 bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf]"></div>
              <div className="p-2 sm:p-3">
                <div className="h-3 sm:h-4 bg-[#3279B7]/15 rounded mb-2 w-3/4"></div>
                <div className="h-5 sm:h-6 bg-[#3279B7]/20 rounded mb-2 w-1/2"></div>
                <div className="h-2 sm:h-3 bg-[#6b7280]/20 rounded mb-2"></div>
                <div className="h-6 sm:h-8 bg-[#3279B7]/10 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Anime Kido - All Toys & Anime Action Figures SEO Metadata
export const metadata = {
  title: "Shop All Toys & Anime Action Figures | Dolls, Building Blocks, RC Cars, Puzzles & Educational Toys",
  description: "Browse all toys at Anime Kido Bangladesh. Shop anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational learning kits. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",
  keywords: [
    // Primary keywords
    "anime kido products",
    "anime kido bangladesh",
    "all toys bangladesh",
    "toys online bangladesh",
    "kids toys bd",
    "buy toys online bd",
    "online toy shop bangladesh",
    "toy store bangladesh",
    "children toys bangladesh",
    "baby toys bangladesh",
    "educational toys bangladesh",

    // Anime Action Figures
    "anime action figure bangladesh",
    "anime figure bd",
    "anime figurine bangladesh",
    "action figure bangladesh",
    "collectible anime figures bd",
    "anime collectibles bangladesh",
    "japanese anime figure bd",
    "manga figure bangladesh",
    "anime statue bd",
    "premium anime figure bangladesh",
    "anime merchandise bangladesh",
    "otaku collectibles bd",
    "anime toy shop bangladesh",
    "naruto figure bangladesh",
    "one piece figure bd",
    "dragon ball figure bangladesh",
    "demon slayer figure bd",
    "jujutsu kaisen figure bangladesh",
    "attack on titan figure bd",
    "my hero academia figure bangladesh",
    "tokyo revengers figure bd",
    "chainsaw man figure bangladesh",
    "spy x family figure bd",
    "bleach figure bangladesh",
    "buy anime figure online bangladesh",
    "anime figure shop bd",
    "anime store bangladesh",

    // Superhero & Western Action Figures
    "marvel action figure bangladesh",
    "dc action figure bd",
    "superhero toys bangladesh",
    "spiderman figure bd",
    "batman action figure bangladesh",
    "avengers toys bd",
    "iron man figure bangladesh",
    "captain america figure bd",

    // Building Blocks & STEM
    "building blocks bangladesh",
    "lego blocks bd",
    "stem toys bangladesh",
    "educational building toys",
    "construction toys bd",
    "puzzle blocks bangladesh",

    // Dolls & Soft Toys
    "dolls bangladesh",
    "barbie doll bd",
    "soft toys bangladesh",
    "teddy bear bangladesh",
    "plush toys bd",
    "baby doll bangladesh",

    // Vehicles & Remote Control
    "remote control car bangladesh",
    "rc car bd",
    "toy car bangladesh",
    "remote control toys bd",
    "toy truck bangladesh",
    "drone toy bd",

    // Baby & Toddler Toys
    "baby toys bangladesh",
    "toddler toys bd",
    "rattles bangladesh",
    "activity gym bd",
    "baby rattle bangladesh",
    "infant toys bd",

    // Educational & Learning
    "educational toys bangladesh",
    "learning toys bd",
    "kids books bangladesh",
    "alphabet toys bd",
    "number learning toys",
    "puzzle games bangladesh",

    // Outdoor & Sports
    "outdoor toys bangladesh",
    "kids bicycle bd",
    "tricycle bangladesh",
    "football toys bd",
    "cricket set bangladesh",
    "skipping rope bd",

    // Board Games & Puzzles
    "board games bangladesh",
    "puzzle games bd",
    "chess board bangladesh",
    "ludo board bd",
    "family board games",

    // Arts & Crafts
    "art toys bangladesh",
    "craft kits bd",
    "drawing set bangladesh",
    "coloring books bd",
    "paint sets bangladesh",

    // Gifts & Party
    "kids gifts bangladesh",
    "birthday gifts bd",
    "party favors bangladesh",
    "toy gift sets bd",
    "eid gifts kids bangladesh",
    "anime gift bangladesh",
    "anime birthday gift bd",

    // Shopping intent
    "buy toys online bangladesh",
    "toys online bd",
    "best toy shop bangladesh",
    "toy store dhaka",
    "kids toys online bd",
    "all toys bangladesh",
    "toy collection bangladesh",

    // Payment & Delivery
    "cod toys bangladesh",
    "bkash toys bd",
    "nagad toy shop",
    "free delivery toys dhaka",
    "cash on delivery toys bangladesh",
    "cod anime figure bangladesh",

    // Seasonal & Cultural
    "eid toys bangladesh",
    "puja toys bd",
    "new year gifts kids",
    "birthday toys bangladesh",
    "children day toys bd",
    "anime festival bangladesh",
  ],
  openGraph: {
    title: "Anime Kido Products - Anime Action Figures, Toys & Educational Games Bangladesh",
    description: "Shop anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational learning kits. 100% original products with fast delivery across Bangladesh. COD and bKash/Nagad accepted.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/products',
    siteName: "Anime Kido",
    images: [
      {
        url: '/products-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido - Anime Action Figures, Toys & Educational Games | Bangladesh",
      },
    ],
    type: 'website',
    locale: 'en_BD',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AnimeKidoBD',
    creator: '@AnimeKidoBD',
    title: "Anime Kido - Anime Action Figures, Toys & Educational Products Bangladesh",
    description: "Shop anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 100% original. COD & bKash/Nagad available.",
    images: ['/products-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/products',
    languages: {
      'en': '/products',
      'bn': '/bn/products',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  // Additional metadata for better SEO
  other: {
    'application-name': "Anime Kido Products",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'price-range': '300-15000 BDT',
    'target-audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
    'product-category': 'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles, Outdoor Toys',
    'authenticity': '100% Original Anime Figures & Toys',
    'return-policy': '7 Days Return Policy',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'condition': 'New, Original, Brand New',
    'special-features': 'Anime Action Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Imported & Local, Bangladesh',
    'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'size-options': 'Standard, Large, Collectible, Mini',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
  },
};

// Server component with Suspense for Anime Kido products page
export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsClient />
    </Suspense>
  );
}