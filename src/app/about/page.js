// app/about/page.js
import { Suspense } from 'react';
import AboutClient from './AboutClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for About page - Anime Kido themed
function AboutLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#FFFAF2] to-[#D4EDEE] flex items-center justify-center">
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

// Anime Kido - About Us Page SEO Metadata
export const metadata = {
  title: "About Anime Kido | Bangladesh's Trusted Store for Anime Action Figures, Toys & Educational Games",
  description: "Learn about Anime Kido - Bangladesh's trusted online toy store for authentic anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 100% original products, cash on delivery, and fast nationwide delivery from Dhaka.",
  keywords: [
    // About us specific
    "about anime kido",
    "anime kido bangladesh",
    "toy store bangladesh",
    "anime figure company bd",
    "toy shop company bangladesh",
    "online toy store bd",
    "dhaka toy company",
    "anime action figure store bangladesh",
    "trusted toy store bangladesh",

    // Mission & values
    "toy store mission",
    "toy shop values",
    "authentic anime figures bangladesh",
    "quality toys bd",
    "quality guarantee toys",
    "original anime figures bangladesh",
    "100% original toys bd",
    "safe toys bangladesh",

    // Trust signals
    "why choose anime kido",
    "trusted toy store bd",
    "verified toy store bangladesh",
    "genuine anime figures bangladesh",
    "authentic toy store bd",
    "premium toy store bangladesh",
    "best toy shop bangladesh",
    "reliable toy store dhaka",

    // Team & milestones
    "anime kido team",
    "toy store journey bangladesh",
    "toy industry bangladesh",
    "anime collectibles company bangladesh",
    "toy expert team dhaka",
    "anime figure experts bangladesh",

    // Company info
    "online toy store about",
    "toy retailer bangladesh",
    "anime figure retailer dhaka",
    "authorized toy seller bd",
    "authentic anime figures bangladesh",
    "anime kido bangladesh about",

    // Social proof
    "happy customers toys bd",
    "anime fans bangladesh",
    "anime kido reviews",
    "customer trust toy store bd",
    "satisfied buyers bangladesh",
    "recommended toy store bd",
    "trusted anime figure store bd",
    "anime kido customer reviews",

    // Product categories
    "anime action figures bd",
    "collectible figurines bangladesh",
    "superhero toys bd",
    "dolls store bangladesh",
    "building blocks bd",
    "rc cars bangladesh",
    "baby toys bangladesh",
    "educational toys bangladesh",
    "board games bangladesh",
    "puzzles bangladesh",

    // Additional keywords
    "best anime figure price bd",
    "authentic toy warranty bd",
    "certified toy seller bangladesh",
    "trusted toy provider dhaka",
    "quality assurance toys bd",
    "toy consultation bangladesh",
    "anime figure expert bd",
    "toy expert bangladesh",
    "cash on delivery toys bangladesh",
    "bkash toys bd",
  ],
  openGraph: {
    title: "About Anime Kido - Our Story | Anime Action Figures, Toys & Educational Games Bangladesh",
    description: "Discover the Anime Kido story. From Dhaka to your doorstep — we're on a mission to bring authentic anime action figures, collectible figurines, and educational toys to every child and collector in Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/about',
    siteName: "Anime Kido",
    images: [
      {
        url: '/about-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "About Anime Kido - Bangladesh's Trusted Store for Anime Action Figures, Toys & Educational Games",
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
    title: "About Anime Kido | Anime Action Figures, Toys & Educational Games Bangladesh",
    description: "Learn about our mission to provide authentic anime action figures, collectible figurines & educational toys with 100% originality guarantee. Trusted by parents and collectors across Bangladesh!",
    images: ['/about-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/about',
    languages: {
      'en': '/about',
      'bn': '/bn/about',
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
    'application-name': "Anime Kido About",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'about-us',
    'business-type': 'ecommerce-toy-store',
    'founded-year': '2020',
    'headquarters': 'Dhaka, Bangladesh',
    'service-area': 'Nationwide Delivery',
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'quality-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'certifications': 'Authorized Toy Retailer, 100% Original Products',
    'employee-count': 'Toy Experts & Customer Support Team',
    'customer-count': '10,000+ Satisfied Customers Across Bangladesh',
    'social-responsibility': 'Bringing Joy to Every Child in Bangladesh Through Safe & Educational Toys',
    'contact-email': 'support@animekido.com',
    'contact-phone': '+8801747708644',
    'business-hours': '10:00 AM - 10:00 PM (Everyday)',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'special-features': '100% Original Anime Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'age-appropriate': 'Toys for Every Age Group from Toddlers to Collectors',
    'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'origin': 'Imported & Local, Bangladesh',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
    'return-policy': '7 Days Return Policy',
    'brand-commitment': 'Delivering authentic anime action figures and safe, educational toys to families across Bangladesh',
  },
};

// Server component with Suspense
export default function AboutPage() {
  return (
    <Suspense fallback={<AboutLoading />}>
      <AboutClient />
    </Suspense>
  );
}