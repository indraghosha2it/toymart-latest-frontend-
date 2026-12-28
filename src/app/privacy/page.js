// app/privacy/page.js
import { Suspense } from 'react';
import PrivacyClient from './PrivacyClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Privacy page - Anime Kido themed
function PrivacyLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#FFFAF2] via-[#FFF7EA] to-[#D4EDEE] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-[#3279B7]/20 rounded-full animate-pulse mb-4"></div>
          <div className="h-6 w-48 bg-[#3279B7]/20 rounded mx-auto animate-pulse"></div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido Privacy Policy Page SEO Metadata
export const metadata = {
  title: "Privacy Policy | Protecting Your Personal & Order Information - Anime Kido Bangladesh",
  description: "Read Anime Kido's privacy policy to understand how we collect, use, and protect your personal information. Learn about data security, cookies, payment safety, and your privacy rights in Bangladesh.",
  keywords: [
    // Privacy policy specific
    "privacy policy anime kido",
    "anime kido bangladesh",
    "toy store privacy policy bd",
    "anime figure data protection",
    "anime kido privacy practices",
    "online toy store privacy bangladesh",
    "toy shop privacy policy dhaka",

    // Data collection
    "personal information collection toys",
    "customer data protection toys",
    "anime figure purchase privacy",
    "shopping data security toys",
    "toy store data collection",
    "anime kido customer data",

    // Security measures
    "ssl encryption toys bd",
    "secure payment anime figure bd",
    "data security toy store",
    "anime kido security policy",
    "encryption standards bd toys",
    "safe payment toys bangladesh",

    // User rights
    "data access rights toys",
    "delete my data anime kido",
    "opt out marketing anime kido",
    "gdpr compliance toy store bd",
    "ccpa rights bangladesh toys",
    "customer rights toy store",

    // Cookies & tracking
    "cookie policy toy store",
    "website tracking toys",
    "analytics privacy toys",
    "user tracking consent bd toys",
    "anime kido cookie policy",

    // Toy & anime specific privacy
    "product preferences data toys",
    "anime figure purchase history",
    "toy recommendations privacy",
    "personalized toy suggestions",
    "anime collectible preferences privacy",

    // Order & product data
    "order data protection toys",
    "anime figure product usage information privacy",
    "toy consultation data",
    "age-appropriate toy data privacy",
    "toy product warranty data",
    "delivery address privacy toys",

    // Legal compliance
    "data protection bangladesh toys",
    "privacy compliance toy store",
    "ccpa rights toy store bd",
    "gdpr rights toy customers",
    "bangladesh data protection act toys",

    // Marketing & communications
    "toy newsletter privacy",
    "promotional emails privacy toys",
    "toy offers data usage",
    "marketing consent toys",
    "email marketing opt out toys",

    // Anime figure specific
    "anime figure data protection",
    "anime figure purchase data security",
    "anime collectible preferences privacy",
    "naruto figure privacy",
    "one piece figure privacy",
    "dragon ball figure privacy",
    "demon slayer figure privacy",
    "jujutsu kaisen figure privacy",

    // Superhero & western figures
    "marvel figure data privacy",
    "dc figure data privacy",
    "superhero toy purchase information",
    "spiderman figure privacy",
    "batman figure privacy",

    // Building blocks & STEM
    "building blocks data privacy",
    "stem toy purchase information",
    "lego blocks privacy",
    "educational toy data protection",

    // Dolls & soft toys
    "doll purchase data privacy",
    "soft toy preferences information",
    "teddy bear purchase privacy",
    "plush toy data protection",

    // RC & vehicles
    "rc car purchase data privacy",
    "remote control toy preferences information",
    "toy car purchase privacy",
    "drone toy data protection",

    // Baby & toddler toys
    "baby toy purchase data privacy",
    "toddler toy preferences information",
    "infant toy purchase privacy",
    "baby rattle data protection",

    // Educational & learning
    "educational toy purchase data privacy",
    "learning toy preferences information",
    "kids book purchase privacy",
    "puzzle game data protection",

    // Board games & puzzles
    "board game purchase data privacy",
    "puzzle purchase preferences information",
    "chess board purchase privacy",
    "family game data protection",

    // Additional
    "anime kido data security",
    "toy customer privacy",
    "anime figure data protection bd",
    "toy purchase privacy",
    "online toy store privacy",
    "educational toy data privacy",
    "anime collectible data protection",
    "authentic toy privacy",
    "cash on delivery data privacy",
    "bkash payment data privacy",
  ],
  openGraph: {
    title: "Privacy Policy - Anime Kido | Your Toy & Anime Figure Data Protection & Privacy Rights",
    description: "Learn how Anime Kido protects your personal information. We're committed to transparent data practices, secure payments, and respecting your privacy rights in Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/privacy',
    siteName: "Anime Kido",
    images: [
      {
        url: '/privacy-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Privacy Policy - Your Toy & Anime Figure Data Protection",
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
    title: "Privacy Policy | Anime Kido Bangladesh",
    description: "How we collect, use, and protect your personal information. Your privacy rights and toy data security explained.",
    images: ['/privacy-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/privacy',
    languages: {
      'en': '/privacy',
      'bn': '/bn/privacy',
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
  // Privacy page specific metadata
  other: {
    'application-name': "Anime Kido Privacy",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'privacy-policy',
    'privacy-policy-version': '2.0',
    'last-updated': '2024-01-01',
    'data-controller': "Anime Kido Bangladesh",
    'privacy-contact': 'privacy@animekido.com',
    'gdpr-compliant': 'true',
    'ccpa-compliant': 'true',
    'data-retention-period': '2 years',
    'cookie-policy': 'opt-in',

    // Toy store specific data collection
    'data-collection-types': 'Name, Email, Phone, Address, Purchase History, Product Interests, Age Group Preferences, Anime Character Preferences',
    'preference-data': 'Age Group Preferences, Character Preferences, Toy Category Preferences, Color Preferences (Optional)',
    'data-usage': 'Order Processing, Product Recommendations, Toy Consultation, Marketing (with consent)',
    'third-party-sharing': 'Only with Delivery Partners and Payment Processors',

    // Security measures
    'encryption-standard': '256-bit SSL Encryption',
    'payment-security': 'PCI DSS Compliant',
    'data-storage': 'Secure Cloud Storage',
    'access-control': 'Role-Based Access Control',

    // User rights
    'rights-access': 'Access Personal Data',
    'rights-correction': 'Correct Inaccurate Data',
    'rights-deletion': 'Request Data Deletion',
    'rights-opt-out': 'Opt-out of Marketing',
    'rights-portability': 'Data Portability',

    // Children's privacy
    'children-privacy': 'COPPA Compliant',
    'age-restriction': '13+ with Parental Consent',
    'parental-consent': 'Required for Under 18',

    // Cookie policy
    'cookie-types': 'Essential, Analytics, Marketing (optional)',
    'cookie-retention': 'Session and Persistent',
    'third-party-cookies': 'Google Analytics, Social Media',

    // Toy marketing
    'marketing-consent': 'Explicit Opt-in Required',
    'email-marketing': 'Opt-out Available',
    'personalized-recommendations': 'Based on Purchase History and Toy Preferences',
    'toy-newsletters': 'Optional Subscription',

    // Toy specific privacy
    'preference-data-optional': 'Age Group and Toy Preferences (Optional)',
    'product-preferences': 'Toy Product Preferences (Optional)',
    'anime-preferences': 'Anime Character Preferences (Optional)',
    'character-preferences': 'Favorite Anime Character Preferences (Optional)',
    'age-preferences': 'Age Group Preferences (Optional)',
    'toy-category-preferences': 'Toy Category Preferences (Optional)',
    'product-feedback': 'Product Review and Feedback Data',
    'toy-consultation': 'Consultation History (Optional)',

    // Anime figure specific
    'anime-figure-data': 'Anime Figure Preferences, Character Preferences (Optional)',
    'anime-series-preferences': 'Naruto, One Piece, Dragon Ball, Demon Slayer, Jujutsu Kaisen, Attack on Titan, My Hero Academia, Chainsaw Man, Spy x Family, Bleach (Optional)',

    // Superhero & western figures
    'superhero-data': 'Marvel, DC, Spider-Man, Batman, Avengers, Iron Man, Captain America Preferences (Optional)',
    'superhero-figure-preferences': 'Superhero Figure Style Preferences (Optional)',

    // Building blocks & STEM
    'building-blocks-data': 'Building Blocks Preferences, STEM Toy Preferences (Optional)',
    'stem-preferences': 'STEM Learning Toy Preferences (Optional)',

    // Dolls & soft toys
    'dolls-data': 'Doll Preferences, Soft Toy Preferences (Optional)',
    'plush-preferences': 'Plush Toy Preferences (Optional)',

    // RC & vehicles
    'rc-data': 'RC Car Preferences, Remote Control Toy Preferences (Optional)',
    'vehicle-preferences': 'Toy Vehicle Preferences (Optional)',

    // Baby & toddler toys
    'baby-toys-data': 'Baby Toy Preferences, Toddler Toy Preferences (Optional)',
    'age-appropriate-preferences': 'Age-Appropriate Toy Preferences (Optional)',

    // Educational & learning
    'educational-data': 'Educational Toy Preferences, Learning Toy Preferences (Optional)',
    'learning-preferences': 'Learning Style Preferences (Optional)',

    // Safety & quality
    'product-safety-data': 'Toy Safety Certification Records, Non-Toxic Material Verification',
    'quality-control': 'Quality Assurance Data',
    'toy-safety': 'Toy Safety and Age-Appropriate Design Data',
    'authenticity-records': '100% Original Anime Figures & Toys Verification Records',

    // Legal compliance
    'compliance-standard': 'Bangladesh Data Protection Act',
    'international-compliance': 'GDPR, CCPA',
    'data-breach-notification': '72 Hours',
    'dispute-resolution': 'Customer Support + Regulatory',

    // Product categories & types
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Imported & Local, Bangladesh',

    // Ethical privacy
    'ethical-data': 'Authentic Product Preferences, Safe Toy Preferences (Optional)',
    'eco-friendly-preferences': 'Eco-Friendly Packaging Preferences (Optional)',
    'safe-play-preferences': 'Safe Play and Age-Appropriate Toy Preferences (Optional)',
  },
};

// Generate JSON-LD structured data for Privacy page
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/privacy`,
    name: "Privacy Policy - Anime Kido Bangladesh",
    description: "Read Anime Kido's privacy policy to understand how we collect, use, and protect your personal information.",
    url: `${BASE_URL}/privacy`,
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
          name: 'Privacy Policy',
          item: `${BASE_URL}/privacy`
        }
      ]
    },
    mainEntity: {
      '@type': 'PrivacyPolicy',
      name: "Anime Kido Privacy Policy",
      description: "This privacy policy explains how Anime Kido collects, uses, and protects your personal information.",
      datePublished: '2024-01-01',
      dateModified: '2024-01-01',
      jurisdiction: 'Bangladesh',
      appliesTo: {
        '@type': 'Organization',
        name: "Anime Kido Bangladesh",
        url: BASE_URL,
        logo: 'https://animekido.com/logo.png',
        email: 'support@animekido.com',
        telephone: '+8801747708644',
      },
      privacyPolicy: {
        '@type': 'CreativeWork',
        name: "Anime Kido Privacy Policy",
        text: "Anime Kido is committed to protecting your privacy. We collect personal information to process orders, provide toy consultation, ensure age-appropriate recommendations, and improve your shopping experience.",
      },
      dataCollection: {
        '@type': 'DataCollection',
        dataType: ['Personal Information', 'Purchase History', 'Product Preferences', 'Age Group Preferences', 'Anime Character Preferences', 'Toy Category Preferences'],
        method: 'User Provided, Automatic Collection',
        usage: 'Order Processing, Toy Consultation, Customer Service, Product Recommendations, Marketing (with consent)'
      },
      dataSecurity: {
        '@type': 'DataSecurity',
        description: 'We use 256-bit SSL encryption and PCI DSS compliant payment processing to protect your data.',
      },
      userRights: {
        '@type': 'DigitalDocument',
        name: 'User Rights',
        description: 'You have the right to access, correct, delete, and opt-out of marketing communications.',
      },
      productCategories: {
        '@type': 'ItemList',
        name: 'Product Categories Covered',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Anime Action Figures' },
          { '@type': 'ListItem', position: 2, name: 'Collectible Figurines' },
          { '@type': 'ListItem', position: 3, name: 'Superhero Action Figures' },
          { '@type': 'ListItem', position: 4, name: 'Dolls & Soft Toys' },
          { '@type': 'ListItem', position: 5, name: 'Building Blocks & STEM' },
          { '@type': 'ListItem', position: 6, name: 'RC Cars & Remote Control Toys' },
          { '@type': 'ListItem', position: 7, name: 'Board Games & Puzzles' },
          { '@type': 'ListItem', position: 8, name: 'Baby & Toddler Toys' },
          { '@type': 'ListItem', position: 9, name: 'Educational & Learning Toys' },
          { '@type': 'ListItem', position: 10, name: 'Outdoor & Sports Toys' },
        ]
      }
    },
    copyrightYear: new Date().getFullYear(),
    copyrightHolder: {
      '@type': 'Organization',
      name: "Anime Kido Bangladesh",
      url: BASE_URL,
    }
  };
};

// Server component with Suspense
export default function PrivacyPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<PrivacyLoading />}>
        <PrivacyClient />
      </Suspense>
    </>
  );
}