// app/flash-sale/page.js
import { Suspense } from 'react';
import FlashSaleClient from './FlashSaleClient';

// Loading fallback for Anime Kido flash sale page
function FlashSaleLoading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-4 sm:p-5">
          <div className="h-4 w-24 animate-pulse rounded bg-[#f0e9dc]" />
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-[#f0e9dc]" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl border border-[#efe6d8] bg-[#FFFAF2] p-3"
            >
              <div className="aspect-square w-full animate-pulse rounded-xl bg-[#f0e9dc]" />
              <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-[#f0e9dc]" />
              <div className="mt-1 h-3 w-1/2 animate-pulse rounded bg-[#f0e9dc]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Anime Kido - Flash Sale SEO Metadata
export const metadata = {
  title: "Flash Sale | Discounted Toys & Anime Action Figures  - Limited Time Deals",
  description:
    "Grab Anime Kido's hottest flash sale deals before they're gone! Deep discounts on anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",
  keywords: [
    // Primary flash sale keywords
    "flash sale toys bangladesh",
    "flash sale anime figures bd",
    "anime kido flash sale",
    "anime kido bangladesh",
    "discount toys bangladesh",
    "toys sale bd",
    "kids toys discount bangladesh",
    "online toy sale bangladesh",
    "toy deals bangladesh",
    "best toy deals bd",
    "limited time toy offers bangladesh",

    // Anime action figure sale
    "anime action figure sale bangladesh",
    "anime figure discount bd",
    "action figure sale bangladesh",
    "collectible anime figures sale bd",
    "discount anime figurine bangladesh",
    "cheap anime figure bd",
    "anime figure deal bangladesh",
    "anime figure offer bd",
    "buy anime figure discount bangladesh",
    "anime collectibles sale bd",

    // Superhero & Western figures sale
    "marvel action figure sale bangladesh",
    "dc action figure discount bd",
    "superhero toy sale bangladesh",
    "spiderman figure discount bd",
    "batman figure sale bangladesh",
    "avengers toy deal bd",

    // General toy categories on sale
    "doll sale bangladesh",
    "barbie doll discount bd",
    "soft toy sale bangladesh",
    "teddy bear discount bd",
    "plush toy deal bangladesh",
    "building blocks sale bangladesh",
    "lego blocks discount bd",
    "stem toy sale bangladesh",
    "remote control car sale bangladesh",
    "rc car discount bd",
    "toy car sale bangladesh",
    "baby toy sale bangladesh",
    "toddler toy discount bd",
    "educational toy sale bangladesh",
    "learning toy discount bd",
    "puzzle game sale bangladesh",
    "board game discount bd",
    "outdoor toy sale bangladesh",
    "kids bicycle discount bd",
    "art toy sale bangladesh",
    "craft kit discount bd",

    // Gift & occasion
    "kids gift sale bangladesh",
    "birthday gift discount bd",
    "eid toy sale bangladesh",
    "party favor sale bd",
    "children day toy deal bangladesh",
    "anime gift sale bangladesh",

    // Shopping intent
    "buy toys discount bangladesh",
    "cheap toys online bd",
    "best toy deals bangladesh",
    "toy sale online bd",
    "discount toy store bangladesh",
    "affordable toys bangladesh",
    "budget toys bd",

    // Payment & delivery
    "cod toys sale bangladesh",
    "bkash toy deal bd",
    "nagad toy sale",
    "free delivery toy sale dhaka",
    "cash on delivery toy discount bangladesh",

    // Seasonal
    "eid flash sale toys bangladesh",
    "puja toy sale bd",
    "new year toy deals",
    "birthday toy sale bangladesh",
  ],
  openGraph: {
    title: "Anime Kido Flash Sale - Discounted Anime Action Figures & Toys Bangladesh",
    description:
      "Limited time deals on anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. Deep discounts, 100% original. COD & bKash/Nagad accepted.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/flash-sale',
    siteName: "Anime Kido",
    images: [
      {
        url: '/flash-sale-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Flash Sale - Discounted Anime Action Figures & Toys | Bangladesh",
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
    title: "Anime Kido Flash Sale - Discounted Anime Action Figures & Toys",
    description:
      "Limited time deals on anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 100% original. COD & bKash/Nagad available.",
    images: ['/flash-sale-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/flash-sale',
    languages: {
      'en': '/flash-sale',
      'bn': '/bn/flash-sale',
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
    'application-name': 'Anime Kido Flash Sale',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'price-range': '300-15000 BDT',
    'target-audience': 'Anime Fans, Toy Collectors, Parents, Kids in Bangladesh',
    'product-category':
      'Flash Sale, Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys',
    'authenticity': '100% Original Anime Figures & Toys',
    'return-policy': '7 Days Return Policy',
    'product-types':
      'Discounted Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'condition': 'New, Original, Brand New',
    'special-features': 'Limited Time Flash Sale, Deep Discounts, Anime Action Figures, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
    'sale-type': 'Limited Time Flash Sale',
    'discount-info': 'Up to 60% off on selected items',
  },
};

// Server component with Suspense for Anime Kido flash sale page
export default function FlashSalePage() {
  return (
    <Suspense fallback={<FlashSaleLoading />}>
      <FlashSaleClient />
    </Suspense>
  );
}