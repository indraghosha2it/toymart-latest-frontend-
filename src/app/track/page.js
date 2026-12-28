// // app/track/page.js
// import { Suspense } from 'react';
// import TrackClient from './TrackClient';

// // Import for loading state
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';

// // Loading fallback component for Track page - ToyMart themed
// function TrackLoading() {
//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen bg-[#FFFAF2] flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 mx-auto bg-[#3279B7]/20 rounded-full animate-pulse mb-4"></div>
//           <div className="h-6 w-48 bg-[#3279B7]/20 rounded mx-auto animate-pulse"></div>
//           <div className="h-4 w-64 bg-[#3279B7]/20 rounded mx-auto mt-3 animate-pulse"></div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }

// // ToyMart - Track Order Page SEO Metadata
// export const metadata = {
//   title: "Track Your Orders - ToyMart | Anime Figures, Toys & Educational Product Delivery Tracking",
//   description: "Track your anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toy orders easily with your phone number. Check order status, delivery updates, and tracking information for all your purchases from ToyMart Bangladesh.",
//   keywords: [
//     // Primary tracking keywords
//     "track order bangladesh",
//     "anime figure order tracking",
//     "toymart track",
//     "order status check bd",
//     "track my order",
//     "toy delivery tracking",
//     "anime figure delivery status",
//     "online order tracking bd",
//     "track toy order bangladesh",

//     // Delivery tracking
//     "track order by phone",
//     "bangladesh toy delivery",
//     "order tracking system",
//     "delivery status bd",
//     "anime figure order tracking",
//     "collectible figurine delivery tracking",
//     "doll order status",
//     "building blocks tracking bd",
//     "rc car delivery tracking",
//     "educational toy tracking",
//     "baby toy delivery status",
//     "board game tracking bd",

//     // Customer support
//     "toy order help",
//     "tracking support bd",
//     "delivery inquiry bangladesh",
//     "order status support",
//     "anime figure shipping tracking",
//     "product delivery tracking",
//     "order inquiry toy store",
//     "delivery status toy store",

//     // Local keywords
//     "track order dhaka",
//     "toy tracking bangladesh",
//     "order status bangladesh",
//     "toymart delivery",
//     "anime figure order tracking bd",
//     "toy order tracking dhaka",
//     "online toy shop delivery status",
//     "toymart order status",

//     // Product specific tracking
//     "anime action figure order tracking",
//     "collectible figurine delivery status",
//     "superhero figure order tracking",
//     "doll delivery tracking",
//     "building blocks order status",
//     "rc car delivery tracking",
//     "puzzle order status",
//     "board game delivery tracking",
//     "baby toy order status",
//     "educational toy delivery tracking",

//     // Customer service
//     "toy customer support",
//     "anime figure order inquiry",
//     "toy products tracking",
//     "educational toy support",
//     "authentic anime figure tracking",
//     "quality guarantee tracking",

//     // Product specific
//     "anime figure order tracking bangladesh",
//     "collectible figurine order status bd",
//     "superhero toy tracking",
//     "toy delivery",
//     "doll set delivery",
//     "toymart tracking",
//     "anime figure order status",

//     // Courier & Logistics
//     "courier status toy bd",
//     "delivery partner tracking",
//     "shipment tracking bangladesh",
//     "order dispatch status",
//     "out for delivery tracking",
//     "cod order tracking",
//     "online payment order status",
//     "bkash order tracking",
//     "nagad order tracking",

//     // Order types
//     "anime figure gift delivery",
//     "toy box tracking",
//     "toy set delivery",
//     "collectible figure collection tracking",
//     "educational toy gift order",
//     "toy haul tracking",
//     "toy subscription tracking",
//     "birthday gift toy tracking",
//     "eid toy order tracking",
//   ],
//   openGraph: {
//     title: "Track Your Orders - ToyMart | Anime Figures & Toy Order Tracking",
//     description: "Enter your phone number to track all your toy and anime figure orders. Get real-time updates on delivery status and order progress from ToyMart Bangladesh.",
//     url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd') + '/track',
//     siteName: "ToyMart",
//     images: [
//       {
//         url: '/track-og-toymart.jpg',
//         width: 1200,
//         height: 630,
//         alt: "Track Your Orders - ToyMart Bangladesh",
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
//     title: "Track Your Orders | ToyMart Bangladesh",
//     description: "Track all your toy and anime figure orders with your phone number. Check delivery status and order updates for anime action figures, collectible figurines, dolls, building blocks & more.",
//     images: ['/track-twitter-toymart.jpg'],
//   },
//   alternates: {
//     canonical: '/track',
//     languages: {
//       'en': '/track',
//       'bn': '/bn/track',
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
//   // Additional metadata
//   other: {
//     'application-name': "ToyMart Track",
//     'msapplication-TileColor': '#3279B7',
//     'theme-color': '#3279B7',
//     'page-type': 'order-tracking',
//     'user-action': 'track-orders',
//     'service-type': 'order-tracking',
//     'product-category': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',

//     // Tracking service info
//     'tracking-method': 'Phone Number',
//     'tracking-status': 'Real-time Updates',
//     'order-history': 'Available',
//     'delivery-updates': 'Live Tracking',
//     'tracking-accuracy': 'High Precision',

//     // Support information
//     'customer-support-phone': '+8801747708644',
//     'customer-support-email': 'support@toymart.com.bd',
//     'support-hours': '10:00 AM - 10:00 PM (Everyday)',
//     'toy-consultant': 'Available via Support',
//     'live-chat': 'Available',

//     // Business info
//     'business-name': "ToyMart Bangladesh",
//     'business-type': 'E-commerce Toy & Anime Figure Store',
//     'service-area': 'Nationwide Delivery',
//     'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
//     'established': '2024',

//     // Delivery info
//     'delivery-time': '1-3 Business Days',
//     'free-delivery': 'Orders over 3000 BDT',
//     'cod-charge': 'Free for all orders',
//     'delivery-partners': 'Multiple Delivery Partners',
//     'same-day-delivery': 'Available in Dhaka',
//     'express-delivery': 'Available',

//     // Product guarantees
//     'authenticity-guarantee': '100% Original Anime Figures & Toys Guaranteed',
//     'quality-check': 'Pre-shipment Quality Check',
//     'quality-guarantee': '100% Original Anime Figures & Toys Guaranteed',
//     'satisfaction-guarantee': 'Money Back Guarantee',
//     'return-policy': '7 Days Return Policy',
//     'warranty': '100% Original Anime Figures & Toys Guaranteed',

//     // Product specs
//     'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
//     'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
//     'anime-series': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach',
//     'superhero-types': 'Marvel, DC, Spider-Man, Batman, Avengers, Iron Man, Captain America',
//     'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
//     'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
//     'origin': 'Imported & Local, Bangladesh',
//     'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
//     'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
//     'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
//     'special-features': 'Anime Action Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
//     'safety-features': 'Non-Toxic Materials, Age-Appropriate Design, Safe for Kids',
//   },
// };

// // Generate JSON-LD structured data
// export const generateJsonLd = () => {
//   const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd';

//   return {
//     '@context': 'https://schema.org',
//     '@type': 'WebPage',
//     '@id': `${BASE_URL}/track`,
//     name: "Track Your Orders - ToyMart Bangladesh",
//     description: "Track your toy and anime figure orders easily with your phone number. Check order status, delivery updates, and tracking information for anime action figures, collectible figurines, dolls, building blocks, RC cars, and more.",
//     url: `${BASE_URL}/track`,
//     inLanguage: 'en',
//     about: {
//       '@type': 'Thing',
//       name: 'Toy & Anime Figure Order Tracking',
//       description: 'Track anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys, and educational toy orders in Bangladesh'
//     },
//     breadcrumb: {
//       '@type': 'BreadcrumbList',
//       itemListElement: [
//         {
//           '@type': 'ListItem',
//           position: 1,
//           name: 'Home',
//           item: BASE_URL
//         },
//         {
//           '@type': 'ListItem',
//           position: 2,
//           name: 'Track Orders',
//           item: `${BASE_URL}/track`
//         }
//       ]
//     },
//     mainEntity: {
//       '@type': 'WebApplication',
//       name: "ToyMart Order Tracking System",
//       description: 'Track anime action figures, collectible figurines, and toy orders by phone number',
//       applicationCategory: 'BusinessApplication',
//       operatingSystem: 'All',
//       browserRequirements: 'Requires modern browser',
//       offers: {
//         '@type': 'Offer',
//         description: 'Order tracking service for toy and anime figure purchases',
//         category: 'E-commerce Tracking',
//         availability: 'https://schema.org/InStock',
//         price: '0',
//         priceCurrency: 'BDT'
//       }
//     }
//   };
// };

// // Server component with Suspense
// export default function TrackPage() {
//   // Generate JSON-LD
//   const jsonLd = generateJsonLd();

//   return (
//     <>
//       {/* JSON-LD Structured Data */}
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//       />
//       <Suspense fallback={<TrackLoading />}>
//         <TrackClient />
//       </Suspense>
//     </>
//   );
// }




// app/track/page.js
import { Suspense } from 'react';
import TrackClient from './TrackClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Track page - Anime Kido themed
function TrackLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#FFFAF2] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-[#3279B7]/20 rounded-full animate-pulse mb-4"></div>
          <div className="h-6 w-48 bg-[#3279B7]/20 rounded mx-auto animate-pulse"></div>
          <div className="h-4 w-64 bg-[#3279B7]/20 rounded mx-auto mt-3 animate-pulse"></div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido - Track Order Page SEO Metadata
export const metadata = {
  title: "Track Your Orders - Anime Kido | Anime Figures, Toys & Educational Product Delivery Tracking",
  description: "Track your anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toy orders easily with your phone number. Check order status, delivery updates, and tracking information for all your purchases from Anime Kido Bangladesh.",
  keywords: [
    // Primary tracking keywords
    "track order bangladesh",
    "anime figure order tracking",
    "anime kido track",
    "anime kido bangladesh",
    "order status check bd",
    "track my order",
    "toy delivery tracking",
    "anime figure delivery status",
    "online order tracking bd",
    "track toy order bangladesh",

    // Delivery tracking
    "track order by phone",
    "bangladesh toy delivery",
    "order tracking system",
    "delivery status bd",
    "anime figure order tracking",
    "collectible figurine delivery tracking",
    "doll order status",
    "building blocks tracking bd",
    "rc car delivery tracking",
    "educational toy tracking",
    "baby toy delivery status",
    "board game tracking bd",

    // Customer support
    "toy order help",
    "tracking support bd",
    "delivery inquiry bangladesh",
    "order status support",
    "anime figure shipping tracking",
    "product delivery tracking",
    "order inquiry toy store",
    "delivery status toy store",

    // Local keywords
    "track order dhaka",
    "toy tracking bangladesh",
    "order status bangladesh",
    "anime kido delivery",
    "anime figure order tracking bd",
    "toy order tracking dhaka",
    "online toy shop delivery status",
    "anime kido order status",

    // Product specific tracking
    "anime action figure order tracking",
    "collectible figurine delivery status",
    "superhero figure order tracking",
    "doll delivery tracking",
    "building blocks order status",
    "rc car delivery tracking",
    "puzzle order status",
    "board game delivery tracking",
    "baby toy order status",
    "educational toy delivery tracking",

    // Customer service
    "toy customer support",
    "anime figure order inquiry",
    "toy products tracking",
    "educational toy support",
    "authentic anime figure tracking",
    "quality guarantee tracking",

    // Product specific
    "anime figure order tracking bangladesh",
    "collectible figurine order status bd",
    "superhero toy tracking",
    "toy delivery",
    "doll set delivery",
    "anime kido tracking",
    "anime figure order status",

    // Courier & Logistics
    "courier status toy bd",
    "delivery partner tracking",
    "shipment tracking bangladesh",
    "order dispatch status",
    "out for delivery tracking",
    "cod order tracking",
    "online payment order status",
    "bkash order tracking",
    "nagad order tracking",

    // Order types
    "anime figure gift delivery",
    "toy box tracking",
    "toy set delivery",
    "collectible figure collection tracking",
    "educational toy gift order",
    "toy haul tracking",
    "toy subscription tracking",
    "birthday gift toy tracking",
    "eid toy order tracking",
  ],
  openGraph: {
    title: "Track Your Orders - Anime Kido | Anime Figures & Toy Order Tracking",
    description: "Enter your phone number to track all your toy and anime figure orders. Get real-time updates on delivery status and order progress from Anime Kido Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/track',
    siteName: "Anime Kido",
    images: [
      {
        url: '/track-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Track Your Orders - Anime Kido Bangladesh",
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
    title: "Track Your Orders | Anime Kido Bangladesh",
    description: "Track all your toy and anime figure orders with your phone number. Check delivery status and order updates for anime action figures, collectible figurines, dolls, building blocks & more.",
    images: ['/track-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/track',
    languages: {
      'en': '/track',
      'bn': '/bn/track',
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
  // Additional metadata
  other: {
    'application-name': "Anime Kido Track",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'order-tracking',
    'user-action': 'track-orders',
    'service-type': 'order-tracking',
    'product-category': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',

    // Tracking service info
    'tracking-method': 'Phone Number',
    'tracking-status': 'Real-time Updates',
    'order-history': 'Available',
    'delivery-updates': 'Live Tracking',
    'tracking-accuracy': 'High Precision',

    // Support information
    'customer-support-phone': '+8801747708644',
    'customer-support-email': 'support@animekido.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'toy-consultant': 'Available via Support',
    'live-chat': 'Available',

    // Business info
    'business-name': "Anime Kido Bangladesh",
    'business-type': 'E-commerce Toy & Anime Figure Store',
    'service-area': 'Nationwide Delivery',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'established': '2024',

    // Delivery info
    'delivery-time': '1-3 Business Days',
    'free-delivery': 'Orders over 3000 BDT',
    'cod-charge': 'Free for all orders',
    'delivery-partners': 'Multiple Delivery Partners',
    'same-day-delivery': 'Available in Dhaka',
    'express-delivery': 'Available',

    // Product guarantees
    'authenticity-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'quality-check': 'Pre-shipment Quality Check',
    'quality-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'satisfaction-guarantee': 'Money Back Guarantee',
    'return-policy': '7 Days Return Policy',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',

    // Product specs
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'anime-series': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach',
    'superhero-types': 'Marvel, DC, Spider-Man, Batman, Avengers, Iron Man, Captain America',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Imported & Local, Bangladesh',
    'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'special-features': 'Anime Action Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'safety-features': 'Non-Toxic Materials, Age-Appropriate Design, Safe for Kids',
  },
};

// Generate JSON-LD structured data
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/track`,
    name: "Track Your Orders - Anime Kido Bangladesh",
    description: "Track your toy and anime figure orders easily with your phone number. Check order status, delivery updates, and tracking information for anime action figures, collectible figurines, dolls, building blocks, RC cars, and more.",
    url: `${BASE_URL}/track`,
    inLanguage: 'en',
    about: {
      '@type': 'Thing',
      name: 'Toy & Anime Figure Order Tracking',
      description: 'Track anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys, and educational toy orders in Bangladesh'
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: BASE_URL
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Track Orders',
          item: `${BASE_URL}/track`
        }
      ]
    },
    mainEntity: {
      '@type': 'WebApplication',
      name: "Anime Kido Order Tracking System",
      description: 'Track anime action figures, collectible figurines, and toy orders by phone number',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires modern browser',
      offers: {
        '@type': 'Offer',
        description: 'Order tracking service for toy and anime figure purchases',
        category: 'E-commerce Tracking',
        availability: 'https://schema.org/InStock',
        price: '0',
        priceCurrency: 'BDT'
      }
    }
  };
};

// Server component with Suspense
export default function TrackPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<TrackLoading />}>
        <TrackClient />
      </Suspense>
    </>
  );
}