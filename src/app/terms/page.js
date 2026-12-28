// app/terms/page.js
import { Suspense } from 'react';
import TermsClient from './TermsClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Terms page - Anime Kido themed
function TermsLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#FFFAF2] to-[#D4EDEE] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-[#3279B7]/20 rounded-full animate-pulse mb-4"></div>
          <div className="h-6 w-48 bg-[#3279B7]/20 rounded mx-auto animate-pulse"></div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido - Terms & Conditions Page SEO Metadata
export const metadata = {
  title: "Terms & Conditions - Anime Kido | Legal Terms for Anime Figures, Toys & Educational Products Purchase",
  description: "Read Anime Kido's terms and conditions for online anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toy purchases in Bangladesh. Learn about pricing, shipping, returns, product authenticity, and legal policies.",
  keywords: [
    // Legal terms specific
    "terms and conditions anime kido",
    "anime kido bangladesh",
    "toy store legal terms bd",
    "anime figure purchase terms",
    "anime kido policies",
    "online toy store terms bangladesh",
    "legal terms toy store bd",
    "toy shop terms and conditions dhaka",

    // Purchase terms
    "toy purchase agreement",
    "anime figure terms bd",
    "anime kido return policy",
    "toy warranty terms",
    "refund policy toy products",
    "consumer toy terms",
    "collectible figure purchase terms",

    // Shipping terms
    "toy delivery terms",
    "shipping policy toys bd",
    "cod terms toy products",
    "anime kido shipping policy",
    "toys delivery policy bd",
    "express delivery terms toys",
    "nationwide toy delivery bangladesh",

    // Payment terms
    "toy payment terms",
    "bkash payment policy toys",
    "nagad payment terms toys",
    "toy pricing policy",
    "emi payment terms bd toys",
    "credit card payment policy toys",
    "cash on delivery toys terms",

    // Authenticity & Quality
    "anime figure authenticity policy",
    "toy quality guarantee",
    "authenticity guarantee terms bd",
    "quality assurance toy products",
    "genuine products policy bd",
    "100% original anime figures",
    "authentic toy guarantee bangladesh",

    // Returns & Exchanges
    "toy return policy bangladesh",
    "anime figure exchange policy",
    "doll return terms bd",
    "building blocks product return policy",
    "rc car return policy bd",
    "toy product exchange terms",
    "7 days return policy toys",

    // Warranty & Service
    "toy warranty policy",
    "anime figure product guarantee",
    "quality claim terms bd",
    "after sales service policy toys",
    "toy support terms",
    "satisfaction guarantee terms toys",

    // Legal compliance
    "toy safety compliance",
    "consumer rights toys bd",
    "product liability toys",
    "anime kido legal information",
    "toy standards bd",
    "anime figure product regulations bd",

    // Account terms
    "user account terms toys",
    "customer agreement toys",
    "anime kido account policy",
    "toy buyer agreement",

    // Privacy & Security
    "privacy policy toy products",
    "data protection toys bd",
    "secure transaction terms toys",
    "customer data policy bd toys",

    // Product specific
    "anime figure product terms",
    "collectible figurine purchase policy",
    "toy consumer protection",
    "anime figure product warranty bd",
    "authentic toy terms",
    "toy shopping terms bd",
    "building blocks terms bd",
    "doll purchase policy bangladesh",
    "rc car terms bd",

    // Additional
    "consumer protection bd toys",
    "digital commerce terms toys",
    "online purchase policy bd toys",
    "toy buyer protection",
    "anime figure transaction terms",
    "safe toy policy bangladesh",
    "age-appropriate toy policy",
  ],
  openGraph: {
    title: "Terms & Conditions - Anime Kido | Legal Information for Anime Figures & Toy Purchases",
    description: "Review Anime Kido's complete terms and conditions. Understand our policies on pricing, shipping, returns, authenticity, privacy, and customer responsibilities for authentic anime action figures, collectible figurines & educational toys.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/terms',
    siteName: "Anime Kido",
    images: [
      {
        url: '/terms-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Terms & Conditions - Legal Information for Anime Figures & Toy Products",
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
    title: "Terms & Conditions | Anime Kido Bangladesh",
    description: "Read Anime Kido's terms for online anime action figures, collectible figurines & toy purchases in Bangladesh. Pricing, shipping, returns, authenticity, and privacy policies.",
    images: ['/terms-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/terms',
    languages: {
      'en': '/terms',
      'bn': '/bn/terms',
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
  // Terms page specific metadata
  other: {
    'application-name': "Anime Kido Terms",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'legal-terms',
    'last-updated': '2024-01-01',
    'jurisdiction': 'Bangladesh',
    'legal-entity': "Anime Kido BD",
    'company-registration': 'Registered in Bangladesh',
    'tax-id': 'TIN: 123456789',

    // Policy details
    'return-policy-period': '7 Days',
    'authenticity-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'refund-policy': 'Within 7-14 business days',
    'replacement-policy': 'Within 7 days of delivery',
    'exchange-policy': 'Subject to terms and conditions',

    // Consumer rights
    'consumer-protection': 'Bangladesh Consumer Rights Act',
    'dispute-resolution': 'Mediation and Arbitration',
    'governing-law': 'Laws of Bangladesh',

    // Shipping policy
    'shipping-policy': 'Nationwide Delivery',
    'delivery-time': '1-3 business days',
    'free-delivery': 'Orders over 3000 BDT',
    'shipping-charges': 'As per delivery location',
    'cod-charge': 'Free for all orders',

    // Payment policy
    'accepted-payments': 'COD, bKash, Nagad, Rocket, Credit Card',
    'payment-security': '256-bit SSL Encrypted',
    'refund-processing': '5-7 business days',

    // Authenticity & Quality
    'authenticity-policy': '100% Original Anime Figures & Toys Guaranteed',
    'quality-guarantee': 'Quality Assured Toys & Collectibles',
    'quality-check': 'Pre-shipment Quality Check',
    'brand-authorization': 'Authorized Toy Retailer, 100% Original Products',
    'certified-products': 'Non-Toxic Materials, Age-Appropriate Design, Quality Checked',

    // Product safety
    'safety-standards': 'Non-Toxic Materials, Age-Appropriate Design, Safe for Kids',
    'skin-safety': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'ingredient-transparency': 'Full Material & Safety Disclosure Available',
    'ethical-standards': 'Authentic Products, Safe Materials, Kid-Friendly Design',
    'eco-friendly': 'Eco-Friendly Packaging Options',

    // Data protection
    'privacy-policy': 'Data Protection Compliant',
    'data-collection': 'Order & Delivery Information Only',
    'data-sharing': 'Not shared with third parties',
    'data-security': 'Encrypted Storage',

    // Product specific policies
    'toy-care': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'age-guide': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'color-accuracy': 'Product colors may vary slightly from images',
    'product-authenticity': 'Each product is 100% original with quality verification',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',

    // Additional
    'business-hours': '10:00 AM - 10:00 PM (Everyday)',
    'customer-support': 'support@animekido.com',
    'emergency-contact': '+8801747708644',
    'terms-version': 'v2.0',
    'effective-date': 'January 1, 2024',
    'toy-expert': 'Available for Product Guidance',
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'origin': 'Imported & Local, Bangladesh',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
  },
};

// Server component with Suspense
export default function TermsPage() {
  return (
    <Suspense fallback={<TermsLoading />}>
      <TermsClient />
    </Suspense>
  );
}