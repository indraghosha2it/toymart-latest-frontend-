// app/search/page.js
import { Suspense } from 'react';
import SearchClient from './SearchClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Search page - Anime Kido themed
function SearchLoading() {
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

// Anime Kido Search Page SEO Metadata
export const metadata = {
  title: "Search Toys & Anime Action Figures | Anime Figure ,Dolls, Building Blocks, RC Cars ,Educational Toys & etc - Anime Kido Bangladesh",
  description: "Search for anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational toys at Anime Kido Bangladesh. Find the perfect toy or collectible for every child and anime fan.",
  keywords: [
    // Primary search keywords
    "search toys bangladesh",
    "find anime figure bd",
    "anime kido search",
    "anime kido bangladesh",
    "toy product finder",
    "search toys online bangladesh",
    "search anime figures bangladesh",
    "toy finder bd",
    "anime figure finder bangladesh",

    // Anime action figures search
    "anime action figure bangladesh",
    "anime figure bd",
    "anime figurine bangladesh",
    "collectible anime figures bd",
    "naruto figure bangladesh",
    "one piece figure bd",
    "dragon ball figure bangladesh",
    "demon slayer figure bd",
    "jujutsu kaisen figure bangladesh",
    "attack on titan figure bd",
    "my hero academia figure bangladesh",
    "chainsaw man figure bangladesh",
    "spy x family figure bd",
    "bleach figure bangladesh",
    "buy anime figure online bangladesh",
    "anime figure shop bd",

    // Superhero & Western action figures search
    "marvel action figure bangladesh",
    "dc action figure bd",
    "superhero toys bangladesh",
    "spiderman figure bd",
    "batman action figure bangladesh",
    "avengers toys bd",
    "iron man figure bangladesh",
    "captain america figure bd",

    // Building blocks & STEM search
    "building blocks bangladesh",
    "lego blocks bd",
    "stem toys bangladesh",
    "educational building toys",
    "construction toys bd",
    "puzzle blocks bangladesh",

    // Dolls & soft toys search
    "dolls bangladesh",
    "barbie doll bd",
    "soft toys bangladesh",
    "teddy bear bangladesh",
    "plush toys bd",
    "baby doll bangladesh",

    // Vehicles & remote control search
    "remote control car bangladesh",
    "rc car bd",
    "toy car bangladesh",
    "remote control toys bd",
    "toy truck bangladesh",
    "drone toy bd",

    // Baby & toddler toys search
    "baby toys bangladesh",
    "toddler toys bd",
    "rattles bangladesh",
    "activity gym bd",
    "baby rattle bangladesh",
    "infant toys bd",

    // Educational & learning search
    "educational toys bangladesh",
    "learning toys bd",
    "kids books bangladesh",
    "alphabet toys bd",
    "number learning toys",
    "puzzle games bangladesh",

    // Outdoor & sports search
    "outdoor toys bangladesh",
    "kids bicycle bd",
    "tricycle bangladesh",
    "football toys bd",
    "cricket set bangladesh",
    "skipping rope bd",

    // Board games & puzzles search
    "board games bangladesh",
    "puzzle games bd",
    "chess board bangladesh",
    "ludo board bd",
    "family board games",

    // Arts & crafts search
    "art toys bangladesh",
    "craft kits bd",
    "drawing set bangladesh",
    "coloring books bd",
    "paint sets bangladesh",

    // Gifts & party search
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

    // Payment & delivery
    "cod toys bangladesh",
    "bkash toys bd",
    "nagad toy shop",
    "free delivery toys dhaka",
    "cash on delivery toys bangladesh",
    "cod anime figure bangladesh",

    // Seasonal & cultural
    "eid toys bangladesh",
    "puja toys bd",
    "new year gifts kids",
    "birthday toys bangladesh",
    "children day toys bd",
    "anime festival bangladesh",

    // Search & filter specifics
    "search anime figures by character",
    "search toys by age",
    "search toys by category",
    "search toys by price",
    "filter toys bangladesh",
    "anime figure search bd",
    "toy search by brand",
    "search collectible figurines",
  ],
  openGraph: {
    title: "Search Toys & Anime Action Figures | Anime Kido Bangladesh",
    description: "Find anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational toys. Search and discover the best toys at Anime Kido Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/search',
    siteName: "Anime Kido",
    images: [
      {
        url: '/search-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Search Toys & Anime Action Figures - Anime Kido Bangladesh",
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
    title: "Search Toys & Anime Action Figures | Anime Kido Bangladesh",
    description: "Find anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. Search and discover the best toys at Anime Kido Bangladesh.",
    images: ['/search-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/search',
    languages: {
      'en': '/search',
      'bn': '/bn/search',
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
  other: {
    'application-name': "Anime Kido Search",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'search-results',
    'user-action': 'search-products',
    'service-type': 'product-search',
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'authenticity': '100% Original Anime Figures & Toys Guaranteed',
    'quality-guarantee': 'Quality Assured Toys & Collectibles',
    'search-capabilities': 'Product Name, Category, Character, Brand, Age Group, Color, Size, Price Range',

    // Product types
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'anime-figure-types': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach',
    'superhero-types': 'Marvel, DC, Spider-Man, Batman, Avengers, Iron Man, Captain America',
    'toy-types': 'Building Blocks, Dolls, Soft Toys, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',

    // Product features
    'origin': 'Imported & Local, Bangladesh',
    'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'size-options': 'Standard, Large, Collectible, Mini',

    // Safety & ethics
    'safety-features': 'Non-Toxic Materials, Age-Appropriate Design, Safe for Kids',
    'certification': '100% Original Products, Quality Checked',

    // Search & filter
    'search-method': 'Keyword Search',
    'filter-options': 'Price Range, Category, Character, Brand, Age Group, Color, Size, Occasion',
    'sort-options': 'Relevance, Price Low to High, Price High to Low, Newest First, Top Rated',
    'result-count': 'Dynamic',

    // Customer support
    'customer-support': 'support@animekido.com',
    'toy-consultant': 'Available for Product Guidance',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'return-policy': '7 Days Return Policy',
    'satisfaction-guarantee': '100% Satisfaction Guarantee',

    // Product details
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'special-features': 'Anime Action Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
  },
};

// Generate JSON-LD structured data for Search page
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/search`,
    name: "Search Toys & Anime Action Figures - Anime Kido Bangladesh",
    description: "Search for anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational toys at Anime Kido Bangladesh.",
    url: `${BASE_URL}/search`,
    inLanguage: 'en',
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
          name: 'Search',
          item: `${BASE_URL}/search`
        }
      ]
    },
    mainEntity: {
      '@type': 'SearchResultsPage',
      name: "Anime Kido Search Results",
      description: 'Search results for anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational toys',
      about: {
        '@type': 'Thing',
        name: 'Anime Action Figures, Toys & Educational Products Search',
        description: 'Search for anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys & educational toys in Bangladesh'
      }
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
};

// Server component with Suspense
export default function SearchPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<SearchLoading />}>
        <SearchClient />
      </Suspense>
    </>
  );
}