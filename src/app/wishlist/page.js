
// app/wishlist/page.js
import { Suspense } from 'react';
import WishlistClient from './WishlistClient';

// Import Navbar and Footer for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Loader2 } from 'lucide-react';

// Loading fallback component for Wishlist page - Anime Kido themed
function WishlistLoading() {
  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar />
      <div className="container mx-auto px-4 max-w-7xl pt-24 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#3279B7] animate-spin" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

// Anime Kido Wishlist SEO Metadata
export const metadata = {
  title: "My Wishlist | Save Your Favorite Anime Action Figures & Toys",
  description: "View and manage your saved toys on Anime Kido wishlist. Save anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys for later purchase. Easy checkout when you're ready!",
  keywords: [
    // Wishlist specific
    "anime kido wishlist",
    "anime kido bangladesh",
    "toy wishlist bangladesh",
    "saved anime figure list",
    "favorite toys bd",
    "my toy collection",
    "my anime figure collection",

    // Shopping intent
    "save anime figure for later",
    "wishlist gift ideas toys",
    "toy favorites bd",
    "birthday gift wishlist",
    "toy shopping list bd",
    "save toys for later purchase",

    // Product categories for wishlist
    "anime action figure wishlist",
    "collectible figurine saved list",
    "doll wishlist bd",
    "building blocks save",
    "rc car favorites",
    "baby toy wishlist bd",
    "educational toy saved list",
    "board game wishlist",
    "puzzle wishlist bd",
    "soft toy wishlist",

    // User intent
    "save items for later purchase",
    "toy gift registry",
    "eid shopping list toys",
    "puja gift list toys",
    "birthday shopping list bd",
    "online toy store favorites",

    // Occasions
    "eid collection wishlist bd",
    "puja collection saved bangladesh",
    "birthday collection toys bd",
    "children day gift wishlist",

    // Payment & Delivery
    "cod toys wishlist bangladesh",
    "bkash payment toy wishlist",
    "nagad toy store wishlist",
    "free delivery toys dhaka",
    "cash on delivery toys bangladesh",
  ],
  openGraph: {
    title: "My Wishlist - Anime Kido | Save Your Favorite Anime Action Figures & Toys",
    description: "Your personal wishlist of favorite toys from Anime Kido Bangladesh. Save anime action figures, collectible figurines, dolls, building blocks, RC cars & more. Easy checkout when you're ready to buy!",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/wishlist',
    siteName: "Anime Kido",
    images: [
      {
        url: '/wishlist-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Wishlist - Save Your Favorite Anime Action Figures & Toys",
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
    title: "My Wishlist | Anime Kido Bangladesh",
    description: "Save and manage your favorite anime action figures, collectible figurines & toys. Perfect for gift planning and shopping later!",
    images: ['/wishlist-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/wishlist',
    languages: {
      'en': '/wishlist',
      'bn': '/bn/wishlist',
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
    'application-name': "Anime Kido Wishlist",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'user-wishlist',
    'user-action': 'save-favorites',
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Cars, Baby Toys, Educational Toys, Board Games, Puzzles',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Dhaka, Bangladesh',
    'authenticity': '100% Original Anime Figures & Toys Guaranteed',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'wishlist-features': 'Save for Later, Easy Checkout, Gift Planning, Price Tracking',
    'customer-support': 'support@animekido.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'special-features': '100% Original Anime Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
  },
};

// Server component with Suspense
export default function WishlistPage() {
  return (
    <Suspense fallback={<WishlistLoading />}>
      <WishlistClient />
    </Suspense>
  );
}