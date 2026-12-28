// app/contact/page.js
import { Suspense } from 'react';
import ContactClient from './ContactClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Contact page - Anime Kido themed
function ContactLoading() {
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

// Anime Kido - Contact Us Page SEO Metadata
export const metadata = {
  title: "Contact Us | Get in Touch with Anime Kido Bangladesh",
  description: "Contact Anime Kido customer support for questions about anime action figures, collectible figurines, dolls, building blocks, RC cars, educational toys, orders, delivery, or product authenticity. Call, email, or visit us in Dhaka. We're here to help!",
  keywords: [
    // Contact specific
    "contact anime kido",
    "anime kido customer care bd",
    "anime kido bangladesh",
    "anime figure support bangladesh",
    "anime kido helpline",
    "customer service toy store bd",
    "toy shop contact dhaka",
    "anime figure shop contact bangladesh",

    // Contact methods
    "anime kido phone number",
    "anime kido email address",
    "toy store location dhaka",
    "customer care number anime kido",
    "anime figure support bd",
    "toys helpline bangladesh",
    "anime kido whatsapp number",

    // Support inquiries
    "anime figure order help",
    "toy delivery support bangladesh",
    "action figure return contact",
    "product inquiry anime kido",
    "authenticity check anime figure",
    "toy quality guarantee support",
    "building blocks help bangladesh",
    "doll product support bd",
    "rc car support bangladesh",
    "educational toy inquiry bd",

    // Business inquiries
    "toy business contact bangladesh",
    "anime figure wholesale inquiry",
    "toy supplier bangladesh",
    "partnership toy store bd",
    "brand collaboration toys bangladesh",
    "bulk toy order bd",
    "anime figure distributor bangladesh",

    // Social media
    "anime kido facebook",
    "anime kido instagram",
    "toy store social media bangladesh",
    "anime figure store youtube",
    "anime kido tiktok",
    "anime kido pinterest",
    "anime kido twitter",

    // Location
    "toy store dhaka address",
    "anime figure shop dhaka",
    "anime kido office location",
    "toy shop near me dhaka",
    "anime store showroom dhaka",
    "anime kido bangladesh address",

    // Product specific
    "anime figure consultation bd",
    "action figure advice bangladesh",
    "collectible help dhaka",
    "toy expert support bd",
    "anime product expert inquiry",
    "toy consultation bangladesh",
    "building blocks consultation bd",
    "rc car advice bangladesh",

    // Customer service
    "anime figure product support",
    "anime kido helpline bd",
    "toys customer care bangladesh",
    "anime kido assistance",
    "toy expert help",
    "anime figure support team",
    "toy support bangladesh",

    // Quality & Authenticity
    "authentic anime figures bangladesh",
    "anime figure authenticity check",
    "genuine toy warranty bd",
    "toy quality guarantee",
    "anime kido authenticity support",
    "toy return policy bangladesh",
    "anime figure product exchange",
    "100% original anime figures",

    // Product categories
    "anime action figure support bangladesh",
    "collectible figurine service dhaka",
    "superhero toy help bd",
    "doll support bangladesh",
    "building blocks service",
    "rc car help bangladesh",
    "baby toy support bd",
    "educational toy inquiry",
    "board game support bangladesh",
    "puzzle help bangladesh",

    // Expert advice
    "anime figure care advice bd",
    "collectible tips bangladesh",
    "toy selection help",
    "toy consultation dhaka",
    "toy care support bd",
    "toy expert guidance",
    "anime figure recommendation",
    "age appropriate toy advice",

    // Order & Delivery
    "anime figure order status bd",
    "toy delivery check bangladesh",
    "toy shipment tracking",
    "toy order support bangladesh",
    "cod toy order help",
    "bkash payment support bd",
    "nagad toy order help",
    "cash on delivery toys bangladesh",
  ],
  openGraph: {
    title: "Contact Anime Kido - We're Here to Help | Anime Action Figures, Toys & Educational Games Bangladesh",
    description: "Need help with your toy order? Have questions about anime action figures, collectible figurines, dolls, building blocks, or product authenticity? Contact our friendly toy experts via phone, email, or visit our Dhaka store.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/contact',
    siteName: "Anime Kido",
    images: [
      {
        url: '/contact-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Contact Anime Kido - Customer Support for Anime Action Figures, Toys & Educational Games",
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
    title: "Contact Anime Kido | Customer Support",
    description: "Questions about anime action figures, toys, or orders? Contact our friendly toy experts. Call, email, or visit us in Dhaka.",
    images: ['/contact-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/contact',
    languages: {
      'en': '/contact',
      'bn': '/bn/contact',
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
  // Contact page specific metadata
  other: {
    'application-name': "Anime Kido Contact",
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'contact-us',
    'contact-email': 'support@animekido.com',
    'contact-phone': '+8801747708644',
    'business-hours': 'Mon-Sun 10AM-10PM',
    'address-locality': 'Dhaka',
    'address-region': 'Dhaka',
    'address-country': 'BD',
    'product-categories': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Soft Toys, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys, Outdoor Toys',
    'authenticity': '100% Original Anime Figures & Toys Guaranteed',
    'toy-consultation': 'Available via Chat & Phone',
    'customer-care-type': 'Toy Experts Support',
    'quality-guarantee': '100% Original Anime Figures & Toys Guaranteed',
    'service-available': 'Product Support, Authenticity Check, Product Exchange, Toy Consultation, Age-Appropriate Toy Advice',
    'product-types': 'Anime Action Figures, Collectible Figurines, Superhero Action Figures, Dolls, Building Blocks, RC Cars, Puzzles, Board Games, Baby Toys, Educational Toys',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Soft Plush, Wood, Fabric',
    'origin': 'Imported & Local, Bangladesh',
    'care-instructions': 'Wipe Clean, Keep Away from Water, Adult Supervision Recommended',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'return-policy': '7 Days Return Policy',
    'free-delivery': 'Free Delivery over 3000 BDT',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'special-features': 'Authentic Anime Figures, Collectible Figurines, Educational Toys, Safe Materials, Kid-Friendly Design',
    'warranty': '100% Original Anime Figures & Toys Guaranteed',
  },
};

// Generate JSON-LD structured data
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${BASE_URL}/contact`,
    name: "Contact Anime Kido - Customer Support",
    description: "Contact Anime Kido customer support for questions about anime action figures, collectible figurines, dolls, building blocks, RC cars, educational toys, orders, delivery, or product authenticity.",
    url: `${BASE_URL}/contact`,
    inLanguage: 'en',
    about: {
      '@type': 'Thing',
      name: 'Anime Action Figures, Toys & Educational Products Customer Support',
      description: 'Support for anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, baby toys, and educational toys in Bangladesh'
    },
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
          name: 'Contact Us',
          item: `${BASE_URL}/contact`
        }
      ]
    },
    mainEntity: {
      '@type': 'Organization',
      name: "Anime Kido Bangladesh",
      url: BASE_URL,
      logo: 'https://animekido.com/logo.png',
      email: 'support@animekido.com',
      telephone: '+8801747708644',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dhaka',
        addressLocality: 'Dhaka',
        addressRegion: 'Dhaka',
        postalCode: '1200',
        addressCountry: 'BD'
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+8801747708644',
        contactType: 'customer service',
        availableLanguage: ['English', 'Bengali'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '10:00',
          closes: '22:00'
        }
      },
      sameAs: [
        'https://facebook.com/animekidobd',
        'https://instagram.com/animekido.bd',
        'https://twitter.com/AnimeKidoBD',
        'https://pinterest.com/animekidobd',
        'https://youtube.com/animekidobd'
      ],
      openingHours: ['Mo-Su 10:00-22:00']
    }
  };
};

// Server component with Suspense
export default function ContactPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<ContactLoading />}>
        <ContactClient />
      </Suspense>
    </>
  );
}