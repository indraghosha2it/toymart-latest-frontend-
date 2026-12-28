// app/thank-you/page.js
import { Suspense } from 'react';
import ThankYouClient from './ThankYouClient';

// Import Navbar and Footer for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component - Anime Kido themed
function ThankYouLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#FFFAF2] pt-20 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#3279B7] border-t-transparent rounded-full animate-spin"></div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido - Thank You Page SEO Metadata
export const metadata = {
  title: "Thank You | Order Placed - Anime Kido Bangladesh",
  description: "Thank you for your order at Anime Kido. Your anime action figures, collectible figurines & educational toys are being prepared with care. We'll contact you shortly to confirm delivery.",
  keywords: [
    // Order confirmation
    "thank you anime kido",
    "anime kido bangladesh",
    "order confirmed toy store bd",
    "anime figure order confirmation",
    "toy order success",
    "toy order placed",
    "anime figure order confirmed",
    "collectible figure order confirmed",

    // Post-purchase
    "order success anime figure bd",
    "thank you toy order",
    "order confirmation collectible figurine",
    "toy purchase confirmed",
    "anime figure order success bangladesh",
    "anime kido order confirmed",

    // Delivery & tracking
    "anime figure order tracking bd",
    "toy delivery confirmation",
    "collectible figurine order status",
    "toy products delivery bd",
    "toy shipment tracking",
    "track my toy order",
    "anime figure shipment tracking",

    // Customer support
    "anime kido support",
    "toy order help",
    "anime figure order inquiry",
    "toy customer care",
    "toy order assistance",
    "anime kido order support",

    // Product specific
    "anime action figure order confirmed",
    "doll order confirmation",
    "building blocks order success",
    "rc car order placed",
    "educational toy order confirmed",
    "baby toy order success",
    "board game order confirmation",
    "puzzle order success bangladesh",

    // Payment & delivery methods
    "cash on delivery order confirmed",
    "bkash order confirmation toys",
    "nagad toy order confirmed",
    "cod anime figure order",
    "free delivery toy order",
    "nationwide toy delivery bangladesh",

    // Occasion
    "birthday gift order confirmed",
    "eid toy order confirmed",
    "children day gift order",
    "anime gift order confirmation",
    "party toy order success",
  ],
  openGraph: {
    title: "Thank You - Order Confirmed | Anime Kido Bangladesh",
    description: "Thank you for your order! Your anime action figures, collectible figurines & educational toys from Anime Kido are being prepared with care. We'll contact you soon.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/thank-you',
    siteName: "Anime Kido",
    images: [
      {
        url: '/thank-you-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Thank You - Order Confirmed | Anime Kido Anime Figures & Toys Bangladesh",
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
    title: "Thank You | Order Confirmed - Anime Kido Bangladesh",
    description: "Your order has been confirmed. Thank you for shopping anime action figures, collectible figurines & educational toys from Anime Kido.",
    images: ['/thank-you-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/thank-you',
    languages: {
      'en': '/thank-you',
      'bn': '/bn/thank-you',
    },
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  // Additional metadata
  other: {
    'application-name': "Anime Kido Thank You",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'order-confirmation',
    'page-purpose': 'thank-you',
    'no-index': 'true',
    'customer-support-phone': '+8801747708644',
    'customer-support-email': 'support@animekido.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-time': '1-3 Business Days',
    'free-delivery': 'Orders over 3000 BDT',
    'authenticity-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'return-policy': '7 Days Return Policy',
  },
};

// Server component with Suspense
export default function ThankYouPage() {
  return (
    <Suspense fallback={<ThankYouLoading />}>
      <ThankYouClient />
    </Suspense>
  );
}