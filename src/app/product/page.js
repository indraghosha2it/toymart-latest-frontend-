
// app/product/page.js
import { Suspense } from 'react';
import ProductClient from './ProductClient';

// Loading fallback component for Nishita's Creation product page
function ProductLoading() {
  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <div className="container mx-auto px-3 sm:px-4 max-w-7xl py-4 sm:py-8 mt-16">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
            {/* Image Skeleton */}
            <div>
              <div className="bg-gradient-to-br from-[#f7f4ef] to-[#A8B8A0]/30 rounded-2xl h-64 sm:h-80 md:h-96"></div>
              <div className="flex gap-2 mt-3 sm:mt-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 bg-[#29362f]/15 rounded-lg"></div>
                ))}
              </div>
            </div>
            
            {/* Content Skeleton */}
            <div className="space-y-3 sm:space-y-4">
              <div className="h-6 sm:h-8 bg-[#29362f]/25 rounded w-3/4"></div>
              <div className="h-4 sm:h-6 bg-[#5a6660]/20 rounded w-1/2"></div>
              <div className="h-16 sm:h-24 bg-[#5a6660]/15 rounded"></div>
              <div className="h-10 sm:h-12 bg-[#29362f]/20 rounded w-full"></div>
              <div className="flex gap-3">
                <div className="h-8 sm:h-10 bg-[#29362f]/15 rounded w-24"></div>
                <div className="h-8 sm:h-10 bg-[#29362f]/15 rounded w-24"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Nishita's Creation Product Details Page SEO Metadata
export const metadata = {
  title: "Authentic Batik, Block Print & Applique Products | Nishita's Creation Bangladesh",
  description: "Discover authentic Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti & deshi products at Nishita's Creation. 100% original handmade products from our own factory in Jashore. ✓COD ✓bKash/Nagad ✓Nationwide Delivery.",
  keywords: [
    // Primary
    "nishitas creation bd",
    "batik store bangladesh",
    "block print shop bd",
    "handicraft store bangladesh",
    "authentic batik products bd",
    "deshi products store jashore",
    
    // Batik
    "batik saree bangladesh",
    "batik three piece bd",
    "batik kurti bangladesh",
    "batik print saree bd",
    "batik bedsheet bangladesh",
    "batik panjabi bd",
    "handmade batik saree bangladesh",
    "batik dupatta bd",
    "batik dress bangladesh",
    "batik salwar kameez bd",
    "batik cotton saree bd",
    
    // Block Print
    "block print saree bangladesh",
    "block printed three piece bd",
    "block print kurti bangladesh",
    "block print bedsheet bd",
    "hand block print saree bangladesh",
    "block print panjabi bd",
    "block print dupatta bangladesh",
    "block printed dress bd",
    "block print salwar kameez bd",
    "traditional block print saree bd",
    "block print cotton saree bd",
    
    // Applique
    "applique saree bangladesh",
    "applique three piece bd",
    "applique kurti bangladesh",
    "applique bedsheet bd",
    "applique cushion bangladesh",
    "handmade applique bd",
    "traditional applique bangladesh",
    "applique work saree bd",
    "applique quilt bangladesh",
    
    // Saree
    "saree price bangladesh",
    "batik saree online bd",
    "block print saree price bd",
    "cotton saree bangladesh",
    "handloom saree bd",
    "designer saree bangladesh",
    "daily wear saree bd",
    "party saree bangladesh",
    "wedding saree bd",
    "eid saree bangladesh",
    
    // Three Piece & Salwar Kameez
    "three piece price bangladesh",
    "batik three piece bd",
    "block print three piece bangladesh",
    "salwar kameez bd",
    "unstitched three piece bangladesh",
    "cotton three piece bd",
    "deshi three piece bangladesh",
    
    // Panjabi & Men's Wear
    "panjabi price bangladesh",
    "batik panjabi bd",
    "block print panjabi bangladesh",
    "cotton panjabi bd",
    "eid panjabi bangladesh",
    "men deshi dress bd",
    "deshi panjabi bangladesh",
    
    // Kurti & Women's Wear
    "kurti price bangladesh",
    "batik kurti bd",
    "block print kurti bangladesh",
    "cotton kurti bd",
    "deshi kurti bangladesh",
    "women deshi dress bd",
    
    // Bedsheet & Home Textile
    "bedsheet price bangladesh",
    "batik bedsheet bd",
    "block print bedsheet bangladesh",
    "cotton bedsheet bd",
    "deshi bedsheet bangladesh",
    "handmade bedsheet bd",
    "cushion cover bangladesh",
    "home textile bd",
    
    // Jashore/Khulna Region
    "jashore batik bangladesh",
    "jessore block print bd",
    "khulna batik saree",
    "jashore deshi products",
    "jessore traditional crafts",
    
    // Nishita's Creation Brand
    "nishitas creation original price bd",
    "nishitas creation batik bangladesh",
    "nishitas creation block print bd",
    "nishitas creation official store",
    "nishitas creation product review",
    "nishitas creation authenticity bd",
    "nishitas creation handicraft",
    
    // Shopping Intent
    "buy batik online bangladesh",
    "buy block print saree bd",
    "deshi products online bangladesh",
    "authentic batik bangladesh",
    "batik shop bd",
    "block print shop bangladesh",
    "traditional dress online bd",
    "online deshi shop bangladesh",
    
    // Payment & Delivery
    "cod deshi products bangladesh",
    "bkash payment batik bd",
    "nagad deshi store",
    "free delivery batik dhaka",
    "quality guarantee handicraft bd",
    "authentic batik bangladesh",
    
    // Reviews & Ratings
    "best batik review bd",
    "top rated handicraft bangladesh",
    "customer reviews batik",
    "trusted handicraft store",
    "batik rating bangladesh",
    
    // Cultural & Traditional
    "bangladeshi traditional textile",
    "bengali batik craft",
    "deshi fashion bangladesh",
    "traditional bengali dress bd",
    "heritage textile bangladesh",
    "artisan made deshi products",
    "handmade deshi dress bd",
    "eid collection bangladesh",
    "puja collection bd"
  ],
  openGraph: {
    title: "Nishita's Creation - Authentic Batik, Block Print & Handicraft Products | Bangladesh's Trusted Store",
    description: "Shop Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti & deshi products. 100% original handmade products from our own factory in Jashore. ✓COD ✓bKash/Nagad ✓Free Delivery on 3000+ BDT",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://nishitascreation.com') + '/product',
    siteName: "Nishita's Creation",
    images: [
      {
        url: '/product-og-nishitas-creation.jpg',
        width: 1200,
        height: 630,
        alt: "Nishita's Creation - Authentic Batik, Block Print & Applique Handicraft Products in Bangladesh",
      },
    ],
    type: 'website',
    locale: 'en_BD',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@NishitasCreation',
    creator: '@NishitasCreation',
    title: "Nishita's Creation - Authentic Batik, Block Print & Handicraft Products",
    description: "Discover authentic Batik, Block Print, Applique, Saree, Three Piece & Panjabi. 100% original handmade products from Jashore.",
    images: ['/product-twitter-nishitas-creation.jpg'],
  },
  alternates: {
    canonical: '/product',
    languages: {
      'en': '/product',
      'bn': '/bn/product',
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
  // Additional metadata for product pages
  other: {
    'application-name': "Nishita's Creation Products",
    'msapplication-TileColor': '#29362f',
    'theme-color': '#29362f',
    'page-type': 'product-details',
    'product-category': 'Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti, Bedsheet, Dupatta, Deshi Collection',
    'authenticity': '100% Original Handmade Products',
    'quality-guarantee': '100% Original Handmade Products Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-time': '1-3 Business Days',
    'free-delivery': 'Orders over 3000 BDT',
    
    // Craft Specifications
    'craft-techniques': 'Hand Block Print, Batik Print, Applique Work, Hand Embroidery',
    'fabric-types': 'Cotton, Handloom Cotton, Soft Cotton, Muslin, Khadi',
    'origin': 'Jashore, Khulna, Bangladesh',
    'artisan-info': 'Made by skilled local artisans in our own factory',
    'care-instructions': 'Hand Wash Recommended, Do Not Bleach, Dry in Shade',
    'color-options': 'Traditional, Natural, Earthy, Vibrant, Pastel Tones',
    'size-options': 'Free Size, Unstitched, Custom Fit Available',
    'occasion': 'Daily Wear, Eid, Puja, Wedding, Casual, Party, Office',
    'certification': 'Own Factory Production, Artisan Craftsmanship',
    
    // Customer Service
    'customer-support': 'support@nishitascreation.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'return-policy': '7 Days Return Policy',
    'satisfaction-guarantee': '100% Satisfaction Guarantee',
    
    // Product Features
    'craft-benefits': 'Authentic, Handmade, Traditional, Skin-Friendly, Breathable Fabrics',
    'fabric-benefits': 'Breathable, Natural, Comfortable, Durable',
    'handmade-quality': 'Handmade Quality Assurance Records',
    'special-features': 'Own Factory, Skilled Artisans, Traditional Craft, Handmade, Authentic Deshi Products',
  },
};

// Generate JSON-LD structured data for Product page
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://nishitascreation.com';
  
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}/product`,
        name: "Product Details - Nishita's Creation",
        description: 'View detailed information about our authentic Batik, Block Print, Applique & deshi products.',
        url: `${BASE_URL}/product`,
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
              name: 'Products',
              item: `${BASE_URL}/products`
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Product Details',
              item: `${BASE_URL}/product`
            }
          ]
        }
      },
      {
        '@type': 'Product',
        '@id': `${BASE_URL}/product#product`,
        name: "Nishita's Creation Authentic Handicraft Products",
        description: 'High-quality Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti & traditional Bangladeshi handicraft products. 100% original handmade with quality guarantee.',
        brand: {
          '@type': 'Brand',
          name: "Nishita's Creation"
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'BDT',
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: '300',
            maxPrice: '15000',
            priceCurrency: 'BDT',
          },
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: "Nishita's Creation Bangladesh"
          }
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '500+',
          bestRating: '5',
          worstRating: '1'
        },
        review: {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '4.9',
            bestRating: '5'
          },
          author: {
            '@type': 'Person',
            name: 'Verified Customer'
          },
          reviewBody: 'Amazing quality handicraft products! The Batik saree is beautiful and the craftsmanship is excellent. Highly recommend Nishita\'s Creation!'
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Product Categories',
            value: 'Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti, Bedsheet, Dupatta, Deshi Collection'
          },
          {
            '@type': 'PropertyValue',
            name: 'Craft Techniques',
            value: 'Hand Block Print, Batik Print, Applique Work, Hand Embroidery'
          },
          {
            '@type': 'PropertyValue',
            name: 'Fabric Types',
            value: 'Cotton, Handloom Cotton, Soft Cotton, Muslin, Khadi'
          },
          {
            '@type': 'PropertyValue',
            name: 'Origin',
            value: 'Jashore, Khulna, Bangladesh'
          },
          {
            '@type': 'PropertyValue',
            name: 'Artisan Info',
            value: 'Made by skilled local artisans in our own factory'
          },
          {
            '@type': 'PropertyValue',
            name: 'Care Instructions',
            value: 'Hand Wash Recommended, Do Not Bleach, Dry in Shade'
          },
          {
            '@type': 'PropertyValue',
            name: 'Quality Guarantee',
            value: '100% Original Handmade Products Guaranteed'
          },
          {
            '@type': 'PropertyValue',
            name: 'Occasion',
            value: 'Daily Wear, Eid, Puja, Wedding, Casual, Party, Office'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/product#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: "Are Nishita's Creation products authentic?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes, all Nishita's Creation products are 100% original handmade products made in our own factory by skilled local artisans in Jashore, Bangladesh."
            }
          },
          {
            '@type': 'Question',
            name: "What types of products does Nishita's Creation sell?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Nishita's Creation sells authentic Batik, Block Print, Applique, Saree, Three Piece, Panjabi, Kurti, Bedsheet, Dupatta & deshi products. All products are handmade with traditional Bangladeshi craft techniques."
            }
          },
          {
            '@type': 'Question',
            name: "What fabrics are used in Nishita's Creation products?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "We use high-quality cotton, handloom cotton, soft cotton, muslin, and khadi fabrics. All fabrics are skin-friendly and breathable for comfortable wear."
            }
          },
          {
            '@type': 'Question',
            name: 'What payment methods do you accept?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We accept Cash on Delivery, bKash, Nagad, Rocket, and Credit Card payments for your convenience.'
            }
          },
          {
            '@type': 'Question',
            name: 'What is the delivery time for handicraft products?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Products are delivered within 1-3 business days across Bangladesh. Free delivery is available for orders over 3000 BDT.'
            }
          },
          {
            '@type': 'Question',
            name: 'How should I care for my Batik or Block Print products?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We recommend hand washing with mild detergent, do not bleach, and dry in shade to preserve the colors and fabric quality of your handmade products.'
            }
          }
        ]
      }
    ]
  };
};

// Server component with Suspense
export default function ProductPage() {
  // Generate JSON-LD
  const jsonLd = generateJsonLd();
  
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<ProductLoading />}>
        <ProductClient />
      </Suspense>
    </>
  );
}