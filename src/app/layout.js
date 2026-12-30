

// // app/layout.js
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "sonner";
// import dynamic from 'next/dynamic';

// import ScrollToTop from "./components/layout/ScrollToTop";
// import PromotionalModalWrapper from "./components/PromotionalModalWrapper";
// import NewsletterPopup from "./components/NewsletterPopup";
// import UnifiedPopupManager from "./components/UnifiedPopupManager";
// import PixelTracker from "./components/PixelTracker";
// import CustomCodeInjector from "./components/CustomCodeInjector";

// import ChatWrapper from "./components/ChatWrapper";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// // ============================================

// export const metadata = {
//   // Base metadata
//   metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'),
//   title: {
//     default: "ToyMart | Anime Action Figures, Toys & Educational Games for Every Child - Bangladesh",
//     template: "%s | ToyMart Bangladesh"
//   },
//   description: "ToyMart - Bangladesh's trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",

//   // Keywords optimized for ToyMart's anime action figures + toys market
//   keywords: [
//     // Primary keywords
//     "toymart",
//     "toymart bangladesh",
//     "toys bangladesh",
//     "kids toys bd",
//     "online toy shop bangladesh",
//     "baby toys bangladesh",
//     "educational toys bd",
//     "toy shop dhaka",

//     // Anime Action Figures (high-priority)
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
//     "buy anime figure online bangladesh",
//     "anime figure shop bd",
//     "anime store bangladesh",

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

//   authors: [{ name: "ToyMart", url: "https://toymart.com.bd" }],
//   creator: "ToyMart",
//   publisher: "ToyMart Bangladesh",

//   // Robots configuration
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-video-preview': -1,
//       'max-image-preview': 'large',
//       'max-snippet': -1,
//     },
//   },

//   // Canonical URL
//   alternates: {
//     canonical: '/',
//     languages: {
//       'en-US': '/en',
//       'bn-BD': '/bn',
//     },
//   },

//   // Open Graph for social sharing (Facebook, WhatsApp, LinkedIn)
//   openGraph: {
//     title: "ToyMart - Anime Action Figures, Toys & Educational Games for Every Child | Bangladesh",
//     description: "✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original. Shop anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys for kids of all ages.",
//     url: process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd',
//     siteName: "ToyMart",
//     images: [
//       {
//         url: '/og-image-toymart.jpg',
//         width: 1200,
//         height: 630,
//         alt: "ToyMart - Anime Action Figures, Toys & Educational Games | Bangladesh",
//       },
//     ],
//     locale: 'en_BD',
//     alternateLocale: ['bn_BD'],
//     type: 'website',
//     emails: ['support@toymart.com.bd'],
//     phoneNumbers: ['+8801747708644'],
//     countryName: 'Bangladesh',
//   },

//   // Twitter Card optimization
//   twitter: {
//     card: 'summary_large_image',
//     site: '@ToyMartBD',
//     siteId: 'toymart_bd',
//     creator: '@ToyMartBD',
//     creatorId: 'toymartbd',
//     title: "ToyMart - Anime Action Figures, Toys & Educational Games for Every Child",
//     description: "Bangladesh's trusted online toy store. Shop anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. COD & bKash/Nagad available. 100% original.",
//     images: ['/twitter-card-toymart.jpg'],
//   },

//   // Verification (add your actual verification codes)
//   verification: {
//     google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || '',
//     facebook: process.env.NEXT_PUBLIC_FACEBOOK_VERIFICATION || '',
//     me: 'toymart@contact',
//   },

//   // Additional metadata
//   category: "Anime Action Figures, Toys, Games & Educational Products E-commerce",
//   classification: "Anime Action Figures | Collectible Figurines | Dolls | Building Blocks | Puzzles | RC Toys | Baby Toys Bangladesh",

//   // App links for mobile
//   appleWebApp: {
//     title: "ToyMart",
//     statusBarStyle: "default",
//     capable: true,
//   },

//   // Format detection
//   formatDetection: {
//     email: true,
//     address: true,
//     telephone: true,
//   },

//   // Theme & Viewport - ToyMart brand colors
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#FFFAF2" },
//     { media: "(prefers-color-scheme: dark)", color: "#3279B7" },
//   ],
//   viewport: {
//     width: "device-width",
//     initialScale: 1,
//     maximumScale: 5,
//     userScalable: true,
//   },

//   // Manifest for PWA
//   manifest: "/manifest.json",

//   // Other important SEO tags
//   other: {
//     'geo.region': 'BD',
//     'geo.placename': 'Dhaka',
//     'geo.position': '23.8103;90.4125',
//     'ICBM': '23.8103, 90.4125',
//     'copyright': `ToyMart ${new Date().getFullYear()}`,
//     'distribution': 'global',
//     'rating': 'General',
//     'revisit-after': '1 day',
//     'language': 'English, Bengali',
//     'audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
//     'target_country': 'Bangladesh',
//     'price_range': '300-15000 BDT',
//     'currency': 'BDT',
//     'delivery': 'Cash on Delivery, Free Delivery over 3000 BDT',
//     'payment_methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
//     'warranty': '100% Original Anime Figures & Toys Guaranteed',
//   },
// };

// // Structured Data for better SEO (JSON-LD)
// export const generateJsonLd = () => {
//   return {
//     '@context': 'https://schema.org',
//     '@graph': [
//       {
//         '@type': 'Organization',
//         '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/#organization`,
//         name: "ToyMart Bangladesh",
//         url: process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd',
//         logo: 'https://toymart.com.bd/logo.png',
//         sameAs: [
//           'https://facebook.com/toymartbd',
//           'https://instagram.com/toymart.bd',
//           'https://twitter.com/ToyMartBD',
//           'https://pinterest.com/toymartbd',
//           'https://youtube.com/toymartbd',
//         ],
//         description: 'Bangladesh\'s trusted online toy store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys.',
//         address: {
//           '@type': 'PostalAddress',
//           addressCountry: 'BD',
//           addressLocality: 'Dhaka',
//           addressRegion: 'Dhaka',
//           postalCode: '1200',
//           streetAddress: 'Dhaka',
//         },
//         contactPoint: {
//           '@type': 'ContactPoint',
//           telephone: '+8801747708644',
//           contactType: 'customer service',
//           availableLanguage: ['English', 'Bengali'],
//           hoursAvailable: {
//             '@type': 'OpeningHoursSpecification',
//             dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
//             opens: '10:00',
//             closes: '22:00',
//           },
//         },
//       },
//       {
//         '@type': 'WebSite',
//         '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/#website`,
//         url: process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd',
//         name: "ToyMart - Anime Action Figures, Toys & Educational Games",
//         description: 'Best online toy store in Bangladesh for anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys.',
//         publisher: { '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/#organization` },
//         potentialAction: {
//           '@type': 'SearchAction',
//           target: {
//             '@type': 'EntryPoint',
//             urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/search?q={search_term_string}`,
//           },
//           'query-input': 'required name=search_term_string',
//         },
//         inLanguage: ['en', 'bn'],
//       },
//       {
//         '@type': 'Store',
//         '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/#store`,
//         name: "ToyMart Online Store",
//         url: process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd',
//         image: 'https://toymart.com.bd/store-image.jpg',
//         priceRange: '৳300 - ৳15000',
//         currenciesAccepted: 'BDT',
//         paymentAccepted: 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
//         openingHours: 'Mo-Su 10:00-22:00',
//         telephone: '+8801747708644',
//         email: 'support@toymart.com.bd',
//         description: 'Bangladesh\'s trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys.',
//         address: {
//           '@type': 'PostalAddress',
//           addressCountry: 'BD',
//           addressLocality: 'Dhaka',
//         },
//         product: {
//           '@type': 'Product',
//           name: 'Anime Action Figures, Collectible Figurines & Toys',
//           description: 'Authentic anime action figures, collectible figurines, superhero toys, dolls, puzzles, building blocks, RC cars & educational toys for kids and collectors in Bangladesh',
//           brand: {
//             '@type': 'Brand',
//             name: "ToyMart",
//           },
//           offers: {
//             '@type': 'AggregateOffer',
//             priceCurrency: 'BDT',
//             availability: 'https://schema.org/InStock',
//             priceSpecification: {
//               '@type': 'PriceSpecification',
//               minPrice: '300',
//               maxPrice: '15000',
//               priceCurrency: 'BDT',
//             },
//           },
//         },
//       },
//       // Product category ItemList — anime figures included
//       {
//         '@type': 'ItemList',
//         name: 'Product Categories',
//         description: 'Browse our wide collection of anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys',
//         numberOfItems: 10,
//         itemListElement: [
//           {
//             '@type': 'ListItem',
//             position: 1,
//             name: 'Anime Action Figures',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/anime-action-figures`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 2,
//             name: 'Collectible Figurines',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/collectible-figurines`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 3,
//             name: 'Superhero Action Figures',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/superhero-action-figures`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 4,
//             name: 'Dolls & Soft Toys',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/dolls-soft-toys`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 5,
//             name: 'Building Blocks & STEM',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/building-blocks-stem`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 6,
//             name: 'Remote Control Toys',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/remote-control-toys`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 7,
//             name: 'Baby & Toddler Toys',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/baby-toddler-toys`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 8,
//             name: 'Educational & Learning',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/educational-learning`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 9,
//             name: 'Board Games & Puzzles',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/board-games-puzzles`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 10,
//             name: 'Outdoor & Sports Toys',
//             url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/outdoor-sports-toys`,
//           },
//         ],
//       },
//       // BreadcrumbList
//       {
//         '@type': 'BreadcrumbList',
//         name: 'Breadcrumb',
//         itemListElement: [
//           {
//             '@type': 'ListItem',
//             position: 1,
//             name: 'Home',
//             item: process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd',
//           },
//           {
//             '@type': 'ListItem',
//             position: 2,
//             name: 'Anime Action Figures',
//             item: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/category/anime-action-figures`,
//           },
//           {
//             '@type': 'ListItem',
//             position: 3,
//             name: 'All Toys',
//             item: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/products`,
//           },
//         ],
//       },
//     ],
//   };
// };

// export default function RootLayout({ children }) {
//   const jsonLd = generateJsonLd();

//   return (
//     <html
//       lang="en"
//       data-scroll-behavior="smooth"
//       data-theme="light"
//       suppressHydrationWarning
//       style={{ colorScheme: 'light' }}
//       dir="ltr"
//     >
//       <head>
//         {/* Basic Meta Tags */}
//         <meta charSet="utf-8" />
//         <meta name="color-scheme" content="light only" />
//         <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />

//         {/* SEO Meta Tags */}
//         <meta name="description" content="ToyMart - Bangladesh's trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. ✓COD ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original" />
//         <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
//         <meta name="googlebot" content="index, follow" />

//         {/* Geo Tags for Dhaka, Bangladesh */}
//         <meta name="geo.region" content="BD" />
//         <meta name="geo.placename" content="Dhaka" />
//         <meta name="geo.position" content="23.8103;90.4125" />
//         <meta name="ICBM" content="23.8103, 90.4125" />

//         {/* Business Meta Tags */}
//         <meta name="business:contact_data:country_name" content="Bangladesh" />
//         <meta name="business:contact_data:website" content={process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'} />
//         <meta name="business:contact_data:email" content="support@toymart.com.bd" />

//         {/* E-commerce Meta Tags */}
//         <meta name="og:availability" content="in stock" />
//         <meta name="product:retailer_item_id" content="global" />
//         <meta name="shopping:price_currency" content="BDT" />
//         <meta name="shopping:authorized_seller" content="true" />
//         <meta name="shopping:return_policy" content="7 days return" />
//         <meta name="shopping:authenticity" content="100% original anime figures & toys" />
//         <meta name="product:categories" content="Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys" />
//         <meta name="product:origin" content="Bangladesh" />
//         <meta name="product:type" content="Anime Action Figures, Toys, Games, Educational Products" />

//         {/* Favicon & App Icons */}
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
//         <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
//         <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
//         <link rel="manifest" href="/site.webmanifest" />

//         {/* Theme Color - ToyMart brand colors */}
//         <meta name="theme-color" content="#FFFAF2" />
//         <meta name="msapplication-TileColor" content="#3279B7" />

//         {/* Structured Data JSON-LD */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//         />

//         {/* Preconnect for Performance */}
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

//         {/* Google Fonts - Baloo 2 + Fredoka + Nunito + Poppins (ToyMart playful fonts) */}
//         <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Fredoka:wght@300;400;500;600;700&family=Nunito:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

//         {/* Canonical URL */}
//         <link rel="canonical" href={process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'} />

//         {/* Alternate Language Versions */}
//         <link rel="alternate" hrefLang="en" href={`${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/en`} />
//         <link rel="alternate" hrefLang="bn" href={`${process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'}/bn`} />
//         <link rel="alternate" hrefLang="x-default" href={process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd'} />

//         {/* CSS Variables for ToyMart Theme */}
//         <style>{`
//           :root {
//             color-scheme: light only;
//             --primary-color: #3279B7;
//             --secondary-color: #245B8A;
//             --accent-color: #F4C64E;
//             --brand-cream: #FFFAF2;
//             --brand-blue: #3279B7;
//             --brand-blue-dark: #245B8A;
//             --brand-yellow: #F4C64E;
//             --brand-border: #EFE6D8;
//             --brand-gradient: linear-gradient(135deg, #3279B7, #245B8A);
//           }
//         `}</style>
//       </head>
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//         suppressHydrationWarning
//       >
//         <div className="h-16"></div>
//         {children}

//         <PixelTracker />
//         <CustomCodeInjector />

//         {/* Toast Notifications */}
//         <Toaster
//           position="top-right"
//           richColors
//           closeButton
//           expand={true}
//           duration={4000}
//           theme="light"
//           toastOptions={{
//             style: {
//               background: '#FFFFFF',
//               color: '#2B2B2B',
//               border: '1px solid #EFE6D8',
//               borderRadius: '12px',
//               marginTop: '40px',
//             },
//           }}
//         />

//         {/* UI Components */}
//         <ScrollToTop />
//         {/* <ChatWrapper /> */}

//         {/* Optional Popup Components - Uncomment when ready */}
//         {/* <PromotionalModalWrapper /> */}
//         {/* <NewsletterPopup /> */}
//         {/* <UnifiedPopupManager /> */}
//       </body>
//     </html>
//   );
// }


// app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import dynamic from 'next/dynamic';

import ScrollToTop from "./components/layout/ScrollToTop";
import FloatingContactButton from './components/layout/FloatingContactButton';
import PromotionalModalWrapper from "./components/PromotionalModalWrapper";
import NewsletterPopup from "./components/NewsletterPopup";
import UnifiedPopupManager from "./components/UnifiedPopupManager";
import PixelTracker from "./components/PixelTracker";
import CustomCodeInjector from "./components/CustomCodeInjector";

import ChatWrapper from "./components/ChatWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ============================================

export const metadata = {
  // Base metadata
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'),
  title: {
    default: "Anime Kido | Anime Action Figures, Toys & Educational Games for Every Child - Bangladesh",
    template: "%s | Anime Kido Bangladesh"
  },
  description: "Anime Kido - Bangladesh's trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",

  // Keywords optimized for Anime Kido's anime action figures + toys market
  keywords: [
    // Primary keywords
    "anime kido",
    "anime kido bangladesh",
    "toys bangladesh",
    "kids toys bd",
    "online toy shop bangladesh",
    "baby toys bangladesh",
    "educational toys bd",
    "toy shop dhaka",

    // Anime Action Figures (high-priority)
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
    "buy anime figure online bangladesh",
    "anime figure shop bd",
    "anime store bangladesh",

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

  authors: [{ name: "Anime Kido", url: "https://animekido.com" }],
  creator: "Anime Kido",
  publisher: "Anime Kido Bangladesh",

  // Robots configuration
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Canonical URL
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
      'bn-BD': '/bn',
    },
  },

  // Open Graph for social sharing (Facebook, WhatsApp, LinkedIn)
  openGraph: {
    title: "Anime Kido - Anime Action Figures, Toys & Educational Games for Every Child | Bangladesh",
    description: "✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original. Shop anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys for kids of all ages.",
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com',
    siteName: "Anime Kido",
    images: [
      {
        url: '/og-image-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido - Anime Action Figures, Toys & Educational Games | Bangladesh",
      },
    ],
    locale: 'en_BD',
    alternateLocale: ['bn_BD'],
    type: 'website',
    emails: ['support@animekido.com'],
    phoneNumbers: ['+8801747708644'],
    countryName: 'Bangladesh',
  },

  // Twitter Card optimization
  twitter: {
    card: 'summary_large_image',
    site: '@AnimeKidoBD',
    siteId: 'animekido_bd',
    creator: '@AnimeKidoBD',
    creatorId: 'animekidobd',
    title: "Anime Kido - Anime Action Figures, Toys & Educational Games for Every Child",
    description: "Bangladesh's trusted online toy store. Shop anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. COD & bKash/Nagad available. 100% original.",
    images: ['/twitter-card-animekido.jpg'],
  },

  // Verification (add your actual verification codes)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || '',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_VERIFICATION || '',
    me: 'animekido@contact',
  },

  // Additional metadata
  category: "Anime Action Figures, Toys, Games & Educational Products E-commerce",
  classification: "Anime Action Figures | Collectible Figurines | Dolls | Building Blocks | Puzzles | RC Toys | Baby Toys Bangladesh",

  // App links for mobile
  appleWebApp: {
    title: "Anime Kido",
    statusBarStyle: "default",
    capable: true,
  },

  // Format detection
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },

  // Theme & Viewport - Anime Kido brand colors
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFAF2" },
    { media: "(prefers-color-scheme: dark)", color: "#3279B7" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },

  // Manifest for PWA
  manifest: "/manifest.json",

  // Other important SEO tags
  other: {
    'geo.region': 'BD',
    'geo.placename': 'Dhaka',
    'geo.position': '23.8103;90.4125',
    'ICBM': '23.8103, 90.4125',
    'copyright': `Anime Kido ${new Date().getFullYear()}`,
    'distribution': 'global',
    'rating': 'General',
    'revisit-after': '1 day',
    'language': 'English, Bengali',
    'audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
    'target_country': 'Bangladesh',
    'price_range': '300-15000 BDT',
    'currency': 'BDT',
    'delivery': 'Cash on Delivery, Free Delivery over 3000 BDT',
    'payment_methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
  },
};

// Structured Data for better SEO (JSON-LD)
export const generateJsonLd = () => {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/#organization`,
        name: "Anime Kido Bangladesh",
        url: process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com',
        logo: 'https://animekido.com/logo.png',
        sameAs: [
          'https://facebook.com/animekidobd',
          'https://instagram.com/animekido.bd',
          'https://twitter.com/AnimeKidoBD',
          'https://pinterest.com/animekidobd',
          'https://youtube.com/animekidobd',
        ],
        description: 'Bangladesh\'s trusted online toy store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys.',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'BD',
          addressLocality: 'Dhaka',
          addressRegion: 'Dhaka',
          postalCode: '1200',
          streetAddress: 'Dhaka',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+8801747708644',
          contactType: 'customer service',
          availableLanguage: ['English', 'Bengali'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '10:00',
            closes: '22:00',
          },
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/#website`,
        url: process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com',
        name: "Anime Kido - Anime Action Figures, Toys & Educational Games",
        description: 'Best online toy store in Bangladesh for anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys.',
        publisher: { '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
        inLanguage: ['en', 'bn'],
      },
      {
        '@type': 'Store',
        '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/#store`,
        name: "Anime Kido Online Store",
        url: process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com',
        image: 'https://animekido.com/store-image.jpg',
        priceRange: '৳300 - ৳15000',
        currenciesAccepted: 'BDT',
        paymentAccepted: 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
        openingHours: 'Mo-Su 10:00-22:00',
        telephone: '+8801747708644',
        email: 'support@animekido.com',
        description: 'Bangladesh\'s trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys.',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'BD',
          addressLocality: 'Dhaka',
        },
        product: {
          '@type': 'Product',
          name: 'Anime Action Figures, Collectible Figurines & Toys',
          description: 'Authentic anime action figures, collectible figurines, superhero toys, dolls, puzzles, building blocks, RC cars & educational toys for kids and collectors in Bangladesh',
          brand: {
            '@type': 'Brand',
            name: "Anime Kido",
          },
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'BDT',
            availability: 'https://schema.org/InStock',
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: '300',
              maxPrice: '15000',
              priceCurrency: 'BDT',
            },
          },
        },
      },
      // Product category ItemList — anime figures included
      {
        '@type': 'ItemList',
        name: 'Product Categories',
        description: 'Browse our wide collection of anime action figures, collectible figurines, dolls, puzzles, building blocks & educational toys',
        numberOfItems: 10,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Anime Action Figures',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/anime-action-figures`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Collectible Figurines',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/collectible-figurines`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Superhero Action Figures',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/superhero-action-figures`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Dolls & Soft Toys',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/dolls-soft-toys`,
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Building Blocks & STEM',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/building-blocks-stem`,
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Remote Control Toys',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/remote-control-toys`,
          },
          {
            '@type': 'ListItem',
            position: 7,
            name: 'Baby & Toddler Toys',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/baby-toddler-toys`,
          },
          {
            '@type': 'ListItem',
            position: 8,
            name: 'Educational & Learning',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/educational-learning`,
          },
          {
            '@type': 'ListItem',
            position: 9,
            name: 'Board Games & Puzzles',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/board-games-puzzles`,
          },
          {
            '@type': 'ListItem',
            position: 10,
            name: 'Outdoor & Sports Toys',
            url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/outdoor-sports-toys`,
          },
        ],
      },
      // BreadcrumbList
      {
        '@type': 'BreadcrumbList',
        name: 'Breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Anime Action Figures',
            item: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/category/anime-action-figures`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'All Toys',
            item: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/products`,
          },
        ],
      },
    ],
  };
};

export default function RootLayout({ children }) {
  const jsonLd = generateJsonLd();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
      style={{ colorScheme: 'light' }}
      dir="ltr"
    >
      <head>
        {/* Basic Meta Tags */}
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light only" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />

        {/* SEO Meta Tags */}
        <meta name="description" content="Anime Kido - Bangladesh's trusted store for anime action figures, collectible figurines, dolls, puzzles, building blocks, RC cars & educational toys. ✓COD ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />

        {/* Geo Tags for Dhaka, Bangladesh */}
        <meta name="geo.region" content="BD" />
        <meta name="geo.placename" content="Dhaka" />
        <meta name="geo.position" content="23.8103;90.4125" />
        <meta name="ICBM" content="23.8103, 90.4125" />

        {/* Business Meta Tags */}
        <meta name="business:contact_data:country_name" content="Bangladesh" />
        <meta name="business:contact_data:website" content={process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'} />
        <meta name="business:contact_data:email" content="support@animekido.com" />

        {/* E-commerce Meta Tags */}
        <meta name="og:availability" content="in stock" />
        <meta name="product:retailer_item_id" content="global" />
        <meta name="shopping:price_currency" content="BDT" />
        <meta name="shopping:authorized_seller" content="true" />
        <meta name="shopping:return_policy" content="7 days return" />
        <meta name="shopping:authenticity" content="100% original anime figures & toys" />
        <meta name="product:categories" content="Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys" />
        <meta name="product:origin" content="Bangladesh" />
        <meta name="product:type" content="Anime Action Figures, Toys, Games, Educational Products" />

        {/* Favicon & App Icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Theme Color - Anime Kido brand colors */}
        <meta name="theme-color" content="#FFFAF2" />
        <meta name="msapplication-TileColor" content="#3279B7" />

        {/* Structured Data JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Preconnect for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google Fonts - Baloo 2 + Fredoka + Nunito + Poppins (Anime Kido playful fonts) */}
        <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Fredoka:wght@300;400;500;600;700&family=Nunito:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

        {/* Canonical URL */}
        <link rel="canonical" href={process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'} />

        {/* Alternate Language Versions */}
        <link rel="alternate" hrefLang="en" href={`${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/en`} />
        <link rel="alternate" hrefLang="bn" href={`${process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'}/bn`} />
        <link rel="alternate" hrefLang="x-default" href={process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com'} />

        {/* CSS Variables for Anime Kido Theme */}
        <style>{`
          :root {
            color-scheme: light only;
            --primary-color: #3279B7;
            --secondary-color: #245B8A;
            --accent-color: #F4C64E;
            --brand-cream: #FFFAF2;
            --brand-blue: #3279B7;
            --brand-blue-dark: #245B8A;
            --brand-yellow: #F4C64E;
            --brand-border: #EFE6D8;
            --brand-gradient: linear-gradient(135deg, #3279B7, #245B8A);
          }
        `}</style>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <div className="h-16"></div>
        {children}

        <PixelTracker />
        <CustomCodeInjector />

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          richColors
          closeButton
          expand={true}
          duration={4000}
          theme="light"
          toastOptions={{
            style: {
              background: '#FFFFFF',
              color: '#2B2B2B',
              border: '1px solid #EFE6D8',
              borderRadius: '12px',
              marginTop: '40px',
            },
          }}
        />

        {/* UI Components */}
        <ScrollToTop />
        <FloatingContactButton />

        {/* <ChatWrapper /> */}

        {/* Optional Popup Components - Uncomment when ready */}
        {/* <PromotionalModalWrapper /> */}
        {/* <NewsletterPopup /> */}
        {/* <UnifiedPopupManager /> */}
      </body>
    </html>
  );
}