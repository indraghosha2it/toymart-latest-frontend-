// app/checkout/page.js
import { Suspense } from 'react';
import CheckoutClient from './CheckoutClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Checkout page - Anime Kido themed
function CheckoutLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#FFFAF2] pt-20 sm:pt-24">
        <div className="container mx-auto px-3 sm:px-4 max-w-6xl">
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 sm:w-8 sm:h-8 border-4 border-[#3279B7] border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido Checkout Page SEO Metadata
export const metadata = {
  title: "Secure Checkout | Complete Your Toy Order - Anime Kido Bangladesh",
  description: "Secure checkout for your authentic anime action figures & toys at Anime Kido Bangladesh. ✓ Cash on Delivery ✓ bKash/Nagad ✓ Credit Card ✓ 100% Original ✓ Free delivery on orders over 3000 BDT. Complete your purchase safely.",
  keywords: [
    // Checkout specific
    "secure checkout bangladesh",
    "anime kido checkout",
    "anime kido bangladesh",
    "toy checkout page",
    "complete order toys bd",
    "payment checkout anime figure",
    "secure online payment bd",

    // Payment methods
    "cash on delivery checkout",
    "bkash payment online bd",
    "nagad payment gateway",
    "credit card payment toys",
    "online payment bd",
    "mobile payment bd",
    "digital payment toys",
    "emi payment anime figure bd",

    // Customer info
    "shipping address bd",
    "delivery information toys",
    "billing details toys",
    "order confirmation bd",
    "buyer information bd",

    // Order summary
    "review order before payment",
    "anime figure cart checkout",
    "finalize purchase toys",
    "place order anime figure bd",
    "toy checkout",

    // Security
    "secure payment bd",
    "safe online shopping toys",
    "encrypted checkout",
    "ssl commerce payment",
    "secure transaction bd",
    "protected checkout bd",
    "payment security bd",

    // Delivery
    "free delivery on toys",
    "home delivery bd",
    "anime figure shipping charges",
    "delivery inside dhaka",
    "delivery outside dhaka",
    "express delivery toys",
    "same day delivery dhaka",

    // Coupon & discount
    "toy coupon code",
    "discount on toys bd",
    "promo code anime figure",
    "offer on toy purchase",
    "festival offer bd",

    // Trust signals
    "7 day return policy",
    "secure toy shopping",
    "verified checkout",
    "100% original toys",
    "authentic products bd",
    "trusted toy store",

    // Additional
    "anime figure purchase bd",
    "toy checkout process",
    "order tracking bd",
    "invoice generation bd",
    "payment confirmation",
    "order receipt bd",

    // Product-specific
    "buy anime figure online bd",
    "collectible figurine checkout",
    "building blocks order",
    "doll purchase bd",
    "rc car order",
    "educational toy checkout"
  ],
  openGraph: {
    title: "Secure Checkout - Anime Kido | Complete Your Toy Order",
    description: "Safe and secure checkout for your toy purchase. Pay with Cash on Delivery, bKash, Nagad, or Credit Card. Free delivery on orders over 3000 BDT. 100% original anime figures & toys.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/checkout',
    siteName: "Anime Kido",
    images: [
      {
        url: '/checkout-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Secure Checkout - Complete Your Toy Order",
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
    title: "Secure Checkout | Anime Kido Bangladesh",
    description: "Complete your toy purchase securely. COD, bKash, Nagad, and Credit Card accepted. Free delivery over 3000 BDT. 100% original anime figures & toys.",
    images: ['/checkout-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/checkout',
    languages: {
      'en': '/checkout',
      'bn': '/bn/checkout',
    },
  },
  robots: {
    index: false,  // Checkout pages should not be indexed by search engines
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  // Additional metadata for better SEO
  other: {
    'application-name': "Anime Kido Checkout",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'checkout',
    'user-action': 'complete-purchase',
    'payment-methods': 'cod,bkash,nagad,credit-card',
    'secure-checkout': 'true',
    'return-policy': '7 Days Return Policy',
    'quality-guarantee': '100% Original Anime Figures & Toys',
    'delivery-estimate': '1-3 business days',
    'free-delivery-threshold': '3000 BDT',

    // Payment security
    'ssl-secured': 'true',
    'encryption': '256-bit SSL Encryption',
    'payment-processor': 'SSL Commerz',

    // Additional checkout info
    'order-tracking': 'Available',
    'invoice-format': 'Digital Invoice',
    'payment-confirmation': 'Instant Confirmation',
    'customer-support': '10:00 AM - 10:00 PM (Everyday)',

    // Order types
    'accepted-orders': 'Individual, Corporate, Bulk, Wholesale',
    'gift-option': 'Available',
    'tax-included': 'Yes (VAT Included)',

    // Product-specific
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'anime-series': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Imported & Local, Bangladesh',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'special-features': '100% Original Anime Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'customer-support-email': 'support@animekido.com',
  },
};

// Server component with Suspense
export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutClient />
    </Suspense>
  );
}