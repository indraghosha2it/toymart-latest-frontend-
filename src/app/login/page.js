// app/login/page.js
import { Suspense } from 'react';
import LoginClient from './LoginClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Login page - Anime Kido themed
function LoginLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#FFFAF2] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#3279B7] border-t-transparent rounded-full animate-spin"></div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido Login Page SEO Metadata
export const metadata = {
  title: "Login to Anime Kido | Sign In / Sign Up for Anime Action Figures & Toys",
  description: "Login to your Anime Kido account to shop anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. Track orders, save wishlist, get toy tips, and exclusive toy deals.",
  keywords: [
    // Login specific
    "login anime kido",
    "anime kido bangladesh",
    "sign in toy store bd",
    "customer login bangladesh toys",
    "anime kido account access",
    "member login toy store",

    // Account related
    "my toy account",
    "anime figure shopping login",
    "toy products account bd",
    "premium toy login",
    "anime kido member sign in",

    // Benefits
    "track toy orders",
    "save wishlist login toys",
    "exclusive toy deals",
    "anime figure discount for members",
    "toy product discount",

    // Authentication
    "secure login toys",
    "toy store authentication",
    "online toy shop login bd",
    "anime kido customer portal",

    // User intent
    "access my toy account",
    "login to buy anime figure online",
    "toy shopping account bd",
    "toy store sign in",

    // Product specific
    "anime figure account login",
    "collectible figurine store login bd",
    "building blocks account access",
    "doll store sign in",
    "rc car login bd",
    "educational toy account access",
    "board game account login",
    "baby toy login",

    // Local keywords
    "login dhaka toy store",
    "premium toy account",
    "toy store customer login",
    "toy shopping account bd",

    // Toy enthusiast
    "anime fan account",
    "anime figure collector login",
    "toy collector account bd",
    "toy community login",
    "toy tips account",

    // New customer
    "create toy account",
    "register toy store bd",
    "new toy customer",
    "toy account sign up"
  ],
  openGraph: {
    title: "Login to Anime Kido - Your Toy Account | Bangladesh",
    description: "Sign in to your Anime Kido account to shop anime action figures, collectible figurines, dolls, building blocks, RC cars & more. 100% original products!",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/login',
    siteName: "Anime Kido",
    images: [
      {
        url: '/login-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Login - Sign in to Your Toy Account",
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
    title: "Login to Anime Kido | Toy Store Bangladesh",
    description: "Sign in to access your toy account, track orders, save favorites, get toy tips, and exclusive member deals!",
    images: ['/login-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/login',
    languages: {
      'en': '/login',
      'bn': '/bn/login',
    },
  },
  robots: {
    index: false,  // Login pages should not be indexed
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  // Additional metadata
  other: {
    'application-name': "Anime Kido Login",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'login',
    'user-action': 'authentication',
    'business-name': "Anime Kido Bangladesh",
    'business-type': 'E-commerce Toy & Anime Figure Store',
    'secure-login': '256-bit SSL Encrypted',
    'session-timeout': '7 days',

    // Toy specific benefits
    'toy-consultation': 'Available with Account',
    'personalized-recommendations': 'Based on Purchase History & Preferences',
    'style-saver': 'Save Your Toy & Character Preferences',
    'wishlist-feature': 'Save Favorite Anime Figures & Toys',
    'price-alerts': 'Get Notified on Price Drops',
    'exclusive-offers': 'Member-Only Discounts',
    'early-access': 'Early Access to New Collections',
    'toy-tips': 'Exclusive Toy Tips & Care Guides',
    'order-tracking': 'Real-time Order Tracking',

    // Account features
    'saved-preferences': 'Store Your Toy & Character Preferences',
    'color-preferences': 'Color Preferences (Optional)',
    'size-preferences': 'Size & Fit Preferences (Optional)',
    'occasion-preferences': 'Occasion Preferences (Optional)',
    'product-reviews': 'Write & Read Product Reviews',
    'purchase-history': 'View Purchase History',
    'toy-consultation-history': 'View Toy Consultation History',

    // Product categories
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'anime-series': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Dhaka, Bangladesh',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',

    // Security
    'two-factor-auth': 'Available for Enhanced Security',
    'password-recovery': 'Secure Password Recovery',
    'data-protection': 'GDPR & CCPA Compliant',
    'customer-support': 'support@animekido.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',

    // Payment & delivery
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'free-delivery': 'Orders over 3000 BDT',
    'return-policy': '7 Days Return Policy',
  },
};

// Generate JSON-LD structured data
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/login`,
    name: "Login - Anime Kido",
    description: "Login to your Anime Kido account to shop anime action figures, collectible figurines & toys.",
    url: `${BASE_URL}/login`,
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
          name: 'Login',
          item: `${BASE_URL}/login`
        }
      ]
    },
    mainEntity: {
      '@type': 'WebApplication',
      name: 'Customer Login System',
      description: 'Login to access your toy account, track orders, and get personalized toy recommendations',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires modern browser'
    }
  };
};

// Server component with Suspense
export default function LoginPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<LoginLoading />}>
        <LoginClient />
      </Suspense>
    </>
  );
}