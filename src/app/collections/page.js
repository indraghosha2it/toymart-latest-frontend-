// app/collections/page.js
import { Suspense } from 'react';
import CollectionsClient from './CollectionsClient';

// Loading fallback component for Collections page - Anime Kido themed
function CollectionsLoading() {
  return (
    <div className="min-h-screen bg-[#FFFAF2]">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        {/* Hero skeleton */}
        <div className="mx-auto max-w-[900px] text-center mb-12">
          <div className="mx-auto h-3 w-40 animate-pulse rounded bg-[#3279B7]/15 mb-4" />
          <div className="mx-auto h-14 w-72 animate-pulse rounded bg-[#3279B7]/20 mb-4" />
          <div className="mx-auto h-4 w-96 animate-pulse rounded bg-[#6b7280]/20" />
        </div>

        {/* Collections grid skeleton */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-[16px] ring-1 ring-black/5 overflow-hidden animate-pulse shadow-sm"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-[#FFFAF2] to-[#EFE6D8]/40" />
              <div className="p-5">
                <div className="h-4 bg-[#3279B7]/20 rounded mb-2 w-3/4" />
                <div className="h-3 bg-[#6b7280]/20 rounded mb-3 w-full" />
                <div className="h-8 bg-[#3279B7]/15 rounded-full w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Anime Kido - Collections Page SEO Metadata
export const metadata = {
  title: "Our Collections | Anime Action Figures, Toys & Collectibles - Anime Kido Bangladesh",
  description: "Browse our curated collections of authentic Anime Action Figures, Toys, Collectibles, Building Blocks, RC Cars, Educational Toys & kids products. 100% original, delivered across Bangladesh. ✓COD ✓bKash/Nagad ✓100% Original",
  keywords: [
    // Primary collection keywords
    "anime kido collections",
    "anime kido bangladesh",
    "anime action figure collection bangladesh",
    "toy collection bd",
    "collectibles collection bangladesh",
    "anime figure collection bd",
    "kids toy collection bangladesh",
    "action figure collection bangladesh",
    "anime merch collection bd",

    // Anime action figure collections
    "one piece figure collection bangladesh",
    "demon slayer figure collection bd",
    "jujutsu kaisen figure collection bangladesh",
    "naruto figure collection bd",
    "dragon ball figure collection bangladesh",
    "chainsaw man figure collection bd",
    "attack on titan figure collection bangladesh",
    "bleach figure collection bd",
    "my hero academia figure collection bangladesh",
    "solo leveling figure collection bd",
    "pokemon figure collection bangladesh",
    "marvel action figure collection bd",
    "dc action figure collection bangladesh",
    "power rangers figure collection bd",
    "transformers figure collection bangladesh",
    "star wars figure collection bd",
    "gundam model kit collection bangladesh",

    // Toy collections
    "educational toy collection bangladesh",
    "building blocks collection bd",
    "rc car collection bangladesh",
    "remote control toy collection bd",
    "soft toy collection bangladesh",
    "plush toy collection bd",
    "wooden toy collection bangladesh",
    "STEM toy collection bd",
    "learning toy collection bangladesh",
    "baby toy collection bd",
    "toddler toy collection bangladesh",
    "kids gift collection bd",

    // Collectibles
    "anime collectibles bangladesh",
    "anime figurine collection bd",
    "anime statue collection bangladesh",
    "anime keychain collection bd",
    "anime poster collection bangladesh",
    "anime hoodie collection bd",
    "anime tshirt collection bangladesh",
    "anime accessories collection bd",

    // Seasonal collections
    "eid toy collection bangladesh",
    "birthday gift collection bd",
    "holiday toy collection bangladesh",
    "summer toy collection bd",
    "winter toy collection bangladesh",
    "festive collection bd",

    // Occasion collections
    "daily play collection bangladesh",
    "party toy collection bd",
    "gift collection bangladesh",
    "casual toy collection bd",
    "premium toy collection bangladesh",

    // Shopping intent
    "buy anime figure online bangladesh",
    "buy toys online bd",
    "action figure collection online bangladesh",
    "authentic anime figure collection bd",
    "original toy collection online bangladesh",

    // Payment & Delivery
    "cod toy collection bangladesh",
    "bkash payment anime figure bd",
    "nagad toy collection store",
    "free delivery toy dhaka",
    "nationwide toy delivery bangladesh",

    // Cultural & Trending
    "bangladeshi anime collection",
    "bengali anime fans collection",
    "trending anime figures bangladesh",
    "popular toy collection bd",
    "new anime figure collection bangladesh",
    "best anime figure collection bd",
  ],
  openGraph: {
    title: "Our Collections - Anime Kido | Anime Action Figures, Toys & Collectibles Bangladesh",
    description: "Browse curated collections of authentic Anime Action Figures, Toys, Collectibles, Building Blocks, RC Cars & kids products. 100% original, delivered across Bangladesh. COD & bKash/Nagad available.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/collections',
    siteName: "Anime Kido",
    images: [
      {
        url: '/collections-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Collections - Anime Action Figures, Toys & Collectibles Bangladesh",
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
    title: "Our Collections | Anime Kido - Anime Action Figures, Toys & Collectibles",
    description: "Browse curated collections of authentic Anime Action Figures, Toys, Collectibles & kids products from Bangladesh.",
    images: ['/collections-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/collections',
    languages: {
      'en': '/collections',
      'bn': '/bn/collections',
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
    'application-name': "Anime Kido Collections",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'collections',
    'collection-types': 'Anime Action Figures, Toys, Collectibles, Building Blocks, RC Cars, Educational Toys, Kids Products',
    'product-categories': 'Anime Action Figures, Toys, Collectibles, Building Blocks, RC Cars, Educational Toys, Plush Toys, Gundam Model Kits',
    'brand-franchises': 'One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Chainsaw Man, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Pokemon, Marvel, DC, Power Rangers, Transformers, Star Wars, Gundam',
    'age-groups': 'Toddlers, Kids, Teens, Adults, Collectors',
    'origin': 'Dhaka, Bangladesh',
    'authenticity': '100% Original Products',
    'quality-guarantee': '100% Original Products Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
    'customer-support': 'support@animekido.com',
    'support-hours': 'Always Open • 24/7 Online Ordering',
    'return-policy': '7 Days Return Policy',
    'special-features': 'Original Products, Trusted by Parents, Fast Delivery, Reward Points, Member Offers',
  },
};

// Server component with Suspense
export default function CollectionsPage() {
  return (
    <Suspense fallback={<CollectionsLoading />}>
      <CollectionsClient />
    </Suspense>
  );
}