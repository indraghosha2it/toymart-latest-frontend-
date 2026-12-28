// // app/product/page.js
// import { Suspense } from 'react';
// import ProductClient from './ProductClient';

// // Loading fallback component for ToyMart product page
// function ProductLoading() {
//   return (
//     <div className="min-h-screen bg-[#FFFDF9]">
//       <div className="container mx-auto px-3 sm:px-4 max-w-7xl py-4 sm:py-8 mt-16">
//         <div className="animate-pulse">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
//             {/* Image Skeleton */}
//             <div>
//               <div className="bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf] rounded-2xl h-64 sm:h-80 md:h-96"></div>
//               <div className="flex gap-2 mt-3 sm:mt-4">
//                 {[1, 2, 3, 4].map((i) => (
//                   <div
//                     key={i}
//                     className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 bg-[#3279B7]/15 rounded-lg"
//                   ></div>
//                 ))}
//               </div>
//             </div>

//             {/* Content Skeleton */}
//             <div className="space-y-3 sm:space-y-4">
//               <div className="h-6 sm:h-8 bg-[#3279B7]/25 rounded w-3/4"></div>
//               <div className="h-4 sm:h-6 bg-[#6b7280]/20 rounded w-1/2"></div>
//               <div className="h-16 sm:h-24 bg-[#6b7280]/15 rounded"></div>
//               <div className="h-10 sm:h-12 bg-[#3279B7]/20 rounded w-full"></div>
//               <div className="flex gap-3">
//                 <div className="h-8 sm:h-10 bg-[#3279B7]/15 rounded w-24"></div>
//                 <div className="h-8 sm:h-10 bg-[#3279B7]/15 rounded w-24"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ToyMart Product / Toy Details Page SEO Metadata
// export const metadata = {
//   title: "Product Details | Anime Action Figures, Toys & Educational Games | ToyMart Bangladesh",
//   description:
//     "Discover anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys at ToyMart. 100% original products with ✓Cash on Delivery ✓bKash/Nagad ✓Nationwide Delivery across Bangladesh.",
//   keywords: [
//     // Primary
//     'toymart bd',
//     'toymart product',
//     'toy shop bangladesh',
//     'online toy store bd',
//     'kids toys bangladesh',
//     'anime action figure bangladesh',
//     'action figure bd',
//     'collectible figures bangladesh',
//     'educational toys bd',
//     'baby toys bangladesh',

//     // Anime Action Figures
//     'anime action figure bangladesh',
//     'anime figure bd',
//     'anime figurine bangladesh',
//     'collectible anime figures bd',
//     'anime collectibles bangladesh',
//     'japanese anime figure bd',
//     'manga figure bangladesh',
//     'anime statue bd',
//     'premium anime figure bangladesh',
//     'otaku collectibles bd',
//     'buy anime figure online bangladesh',
//     'anime figure shop bd',
//     'anime store bangladesh',

//     // Franchise / Character terms
//     'one piece figure bangladesh',
//     'luffy figure bd',
//     'zoro figure bangladesh',
//     'demon slayer figure bd',
//     'tanjiro figure bangladesh',
//     'nezuko figure bd',
//     'jujutsu kaisen figure bangladesh',
//     'gojo figure bd',
//     'sukuna figure bangladesh',
//     'dragon ball figure bd',
//     'goku figure bangladesh',
//     'vegeta figure bd',
//     'chainsaw man figure bangladesh',
//     'denji figure bd',
//     'makima figure bangladesh',
//     'naruto figure bd',
//     'sasuke figure bangladesh',
//     'kakashi figure bd',
//     'gundam figure bangladesh',
//     'gundam model kit bd',
//     'attack on titan figure bangladesh',
//     'levi ackerman figure bd',
//     'bleach figure bangladesh',
//     'ichigo figure bd',
//     'my hero academia figure bangladesh',
//     'deku figure bd',
//     'solo leveling figure bangladesh',
//     'sung jinwoo figure bd',
//     'pokemon figure bangladesh',
//     'pikachu figure bd',
//     'charizard figure bangladesh',
//     'evangelion figure bd',
//     'eva unit-01 figure bangladesh',
//     'transformers figure bd',
//     'optimus prime figure bangladesh',
//     'marvel action figure bd',
//     'spiderman figure bangladesh',
//     'iron man figure bd',
//     'dc action figure bangladesh',
//     'batman figure bd',
//     'power rangers figure bangladesh',
//     'star wars figure bd',

//     // Toy categories
//     'building blocks bangladesh',
//     'lego blocks bd',
//     'stem toys bangladesh',
//     'dolls bangladesh',
//     'barbie doll bd',
//     'soft toys bangladesh',
//     'teddy bear bangladesh',
//     'remote control car bangladesh',
//     'rc car bd',
//     'toy car bangladesh',
//     'baby toys bangladesh',
//     'toddler toys bd',
//     'educational toys bangladesh',
//     'learning toys bd',
//     'board games bangladesh',
//     'puzzle games bd',
//     'outdoor toys bangladesh',
//     'kids bicycle bd',

//     // ToyMart brand
//     'toymart original price bd',
//     'toymart anime figure bangladesh',
//     'toymart product review',
//     'toymart authenticity bd',
//     'toymart official store',

//     // Shopping Intent
//     'buy toys online bangladesh',
//     'buy anime figure bd',
//     'authentic anime figure bangladesh',
//     'best toy shop bangladesh',
//     'toy store dhaka',
//     'kids toys online bd',

//     // Payment & Delivery
//     'cod toys bangladesh',
//     'bkash toys bd',
//     'nagad toy shop',
//     'free delivery toys dhaka',
//     'cash on delivery toys bangladesh',
//     'cod anime figure bd',

//     // Reviews & Ratings
//     'best anime figure review bd',
//     'top rated toys bangladesh',
//     'customer reviews toys',
//     'trusted toy store bangladesh',

//     // Seasonal & Gift
//     'eid toys bangladesh',
//     'birthday gifts kids bd',
//     'anime gift bangladesh',
//     'children day toys bd',
//     'puja toys bd',
//   ],
//   openGraph: {
//     title: "ToyMart - Anime Action Figures, Toys & Educational Games | Bangladesh's Trusted Store",
//     description:
//       "Shop anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. 100% original products with ✓COD ✓bKash/Nagad ✓Free Delivery on 3000+ BDT",
//     url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd') + '/product',
//     siteName: 'ToyMart',
//     images: [
//       {
//         url: '/product-og-toymart.jpg',
//         width: 1200,
//         height: 630,
//         alt: 'ToyMart - Anime Action Figures, Toys & Educational Games in Bangladesh',
//       },
//     ],
//     type: 'website',
//     locale: 'en_BD',
//     alternateLocale: ['bn_BD'],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     site: '@ToyMartBD',
//     creator: '@ToyMartBD',
//     title: 'ToyMart - Anime Action Figures, Toys & Educational Products',
//     description:
//       'Discover anime action figures, collectible figurines, dolls, building blocks & educational toys. 100% original from ToyMart Bangladesh.',
//     images: ['/product-twitter-toymart.jpg'],
//   },
//   alternates: {
//     canonical: '/product',
//     languages: {
//       en: '/product',
//       bn: '/bn/product',
//     },
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-snippet': -1,
//       'max-image-preview': 'large',
//       'max-video-preview': -1,
//     },
//   },
//   // Additional metadata for product pages
//   other: {
//     'application-name': 'ToyMart Products',
//     'msapplication-TileColor': '#3279B7',
//     'theme-color': '#3279B7',
//     'page-type': 'product-details',
//     'product-category':
//       'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles',
//     'authenticity': '100% Original Anime Figures & Toys',
//     'quality-guarantee': '100% Original Products Guaranteed',
//     'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
//     'delivery-time': '1-3 Business Days',
//     'free-delivery': 'Orders over 3000 BDT',

//     // Product specifications
//     'anime-franchises':
//       'One Piece, Demon Slayer, Jujutsu Kaisen, Dragon Ball, Chainsaw Man, Naruto, Mobile Suit Gundam, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Black Clover, Fullmetal Alchemist, Dan Da Dan, Sailor Moon, Pokémon, Neon Genesis Evangelion, Transformers, Marvel, DC Comics, Power Rangers, Star Wars',
//     'material-types': 'Non-Toxic Plastic, ABS, PVC, Resin, Die-Cast Metal, Soft Plush, Wood, Fabric',
//     'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
//     'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
//     'size-options': 'Standard, Large, Collectible, Mini',
//     'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
//     'origin': 'Imported & Local, Bangladesh',
//     'certification': '100% Original Anime Figures & Toys Guaranteed',
//     'special-features':
//       'Anime Action Figures, Collectible Figurines, Premium Statues, Gundam Model Kits, 100% Original, Kid-Friendly Design',

//     // Customer Service
//     'customer-support': 'support@toymart.com.bd',
//     'support-hours': '10:00 AM - 10:00 PM (Everyday)',
//     'return-policy': '7 Days Return Policy',
//     'satisfaction-guarantee': '100% Satisfaction Guarantee',

//     // Product benefits
//     'material-benefits': 'Safe, Non-Toxic, Durable, Child-Friendly',
//     'educational-benefits':
//       'STEM Learning, Creativity, Problem-Solving, Fine Motor Skills, Cognitive Development',
//     'safety-info': 'Adult Supervision Recommended, Keep Away from Water',
//   },
// };

// // Generate JSON-LD structured data for Product page
// export const generateJsonLd = () => {
//   const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://toymart.com.bd';

//   return {
//     '@context': 'https://schema.org',
//     '@graph': [
//       {
//         '@type': 'WebPage',
//         '@id': `${BASE_URL}/product`,
//         name: 'Product Details - ToyMart',
//         description:
//           'View detailed information about anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys.',
//         url: `${BASE_URL}/product`,
//         inLanguage: 'en',
//         breadcrumb: {
//           '@type': 'BreadcrumbList',
//           itemListElement: [
//             {
//               '@type': 'ListItem',
//               position: 1,
//               name: 'Home',
//               item: BASE_URL,
//             },
//             {
//               '@type': 'ListItem',
//               position: 2,
//               name: 'Products',
//               item: `${BASE_URL}/products`,
//             },
//             {
//               '@type': 'ListItem',
//               position: 3,
//               name: 'Product Details',
//               item: `${BASE_URL}/product`,
//             },
//           ],
//         },
//       },
//       {
//         '@type': 'Product',
//         '@id': `${BASE_URL}/product#product`,
//         name: 'ToyMart Anime Action Figures, Toys & Educational Games',
//         description:
//           'High-quality anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. 100% original with quality guarantee.',
//         brand: {
//           '@type': 'Brand',
//           name: 'ToyMart',
//         },
//         offers: {
//           '@type': 'AggregateOffer',
//           priceCurrency: 'BDT',
//           priceSpecification: {
//             '@type': 'PriceSpecification',
//             minPrice: '300',
//             maxPrice: '15000',
//             priceCurrency: 'BDT',
//           },
//           availability: 'https://schema.org/InStock',
//           seller: {
//             '@type': 'Organization',
//             name: 'ToyMart Bangladesh',
//           },
//         },
//         aggregateRating: {
//           '@type': 'AggregateRating',
//           ratingValue: '4.9',
//           reviewCount: '500+',
//           bestRating: '5',
//           worstRating: '1',
//         },
//         review: {
//           '@type': 'Review',
//           reviewRating: {
//             '@type': 'Rating',
//             ratingValue: '4.9',
//             bestRating: '5',
//           },
//           author: {
//             '@type': 'Person',
//             name: 'Verified Customer',
//           },
//           reviewBody:
//             'Amazing quality anime action figure! The details and craftsmanship are excellent. Highly recommend ToyMart!',
//         },
//         additionalProperty: [
//           {
//             '@type': 'PropertyValue',
//             name: 'Product Categories',
//             value:
//               'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Anime Franchises',
//             value:
//               'One Piece, Demon Slayer, Jujutsu Kaisen, Dragon Ball, Chainsaw Man, Naruto, Mobile Suit Gundam, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Black Clover, Fullmetal Alchemist, Dan Da Dan, Sailor Moon, Pokémon, Neon Genesis Evangelion, Transformers, Marvel, DC Comics, Power Rangers, Star Wars',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Material Types',
//             value: 'Non-Toxic Plastic, ABS, PVC, Resin, Die-Cast Metal, Soft Plush, Wood, Fabric',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Age Groups',
//             value: '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Origin',
//             value: 'Imported & Local, Bangladesh',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Quality Guarantee',
//             value: '100% Original Anime Figures & Toys Guaranteed',
//           },
//           {
//             '@type': 'PropertyValue',
//             name: 'Occasion',
//             value: 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
//           },
//         ],
//       },
//       {
//         '@type': 'FAQPage',
//         '@id': `${BASE_URL}/product#faq`,
//         mainEntity: [
//           {
//             '@type': 'Question',
//             name: 'Are ToyMart anime action figures original?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'Yes, all ToyMart anime action figures and toys are 100% original products carefully sourced and quality-checked for our customers in Bangladesh.',
//             },
//           },
//           {
//             '@type': 'Question',
//             name: 'What types of products does ToyMart sell?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'ToyMart sells anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, board games, baby toys & educational toys. We cover franchises like One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Attack on Titan, Bleach, Pokémon, Marvel, DC & more.',
//             },
//           },
//           {
//             '@type': 'Question',
//             name: 'What payment methods do you accept?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'We accept Cash on Delivery, bKash, Nagad, Rocket, and Credit Card payments for your convenience.',
//             },
//           },
//           {
//             '@type': 'Question',
//             name: 'What is the delivery time for toys in Bangladesh?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'Products are delivered within 1-3 business days across Bangladesh. Free delivery is available for orders over 3000 BDT.',
//             },
//           },
//           {
//             '@type': 'Question',
//             name: 'Are ToyMart toys safe for children?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'Yes, our toys are made from non-toxic, child-safe materials. Each product is labelled with an age recommendation. Adult supervision is recommended for younger children.',
//             },
//           },
//           {
//             '@type': 'Question',
//             name: 'Do you sell anime action figures for collectors?',
//             acceptedAnswer: {
//               '@type': 'Answer',
//               text: 'Yes, we stock premium anime action figures and collectible figurines for adult collectors, including rare and special edition figures from popular anime franchises.',
//             },
//           },
//         ],
//       },
//     ],
//   };
// };

// // Server component with Suspense
// export default function ProductPage() {
//   // Generate JSON-LD
//   const jsonLd = generateJsonLd();

//   return (
//     <>
//       {/* JSON-LD Structured Data */}
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//       />
//       <Suspense fallback={<ProductLoading />}>
//         <ProductClient />
//       </Suspense>
//     </>
//   );
// }



// app/product/page.js
import { Suspense } from 'react';
import ProductClient from './ProductClient';

// Loading fallback component for Anime Kido product page
function ProductLoading() {
  return (
    <div className="min-h-screen bg-[#FFFDF9]">
      <div className="container mx-auto px-3 sm:px-4 max-w-7xl py-4 sm:py-8 mt-16">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
            {/* Image Skeleton */}
            <div>
              <div className="bg-gradient-to-br from-[#fbf6ee] to-[#f4ecdf] rounded-2xl h-64 sm:h-80 md:h-96"></div>
              <div className="flex gap-2 mt-3 sm:mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 bg-[#3279B7]/15 rounded-lg"
                  ></div>
                ))}
              </div>
            </div>

            {/* Content Skeleton */}
            <div className="space-y-3 sm:space-y-4">
              <div className="h-6 sm:h-8 bg-[#3279B7]/25 rounded w-3/4"></div>
              <div className="h-4 sm:h-6 bg-[#6b7280]/20 rounded w-1/2"></div>
              <div className="h-16 sm:h-24 bg-[#6b7280]/15 rounded"></div>
              <div className="h-10 sm:h-12 bg-[#3279B7]/20 rounded w-full"></div>
              <div className="flex gap-3">
                <div className="h-8 sm:h-10 bg-[#3279B7]/15 rounded w-24"></div>
                <div className="h-8 sm:h-10 bg-[#3279B7]/15 rounded w-24"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Anime Kido Product / Toy Details Page SEO Metadata
export const metadata = {
  title: "Product Details | Anime Action Figures, Toys & Educational Games | Anime Kido Bangladesh",
  description:
    "Discover anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys at Anime Kido. 100% original products with ✓Cash on Delivery ✓bKash/Nagad ✓Nationwide Delivery across Bangladesh.",
  keywords: [
    // Primary
    'anime kido bd',
    'anime kido product',
    'anime kido bangladesh',
    'toy shop bangladesh',
    'online toy store bd',
    'kids toys bangladesh',
    'anime action figure bangladesh',
    'action figure bd',
    'collectible figures bangladesh',
    'educational toys bd',
    'baby toys bangladesh',

    // Anime Action Figures
    'anime action figure bangladesh',
    'anime figure bd',
    'anime figurine bangladesh',
    'collectible anime figures bd',
    'anime collectibles bangladesh',
    'japanese anime figure bd',
    'manga figure bangladesh',
    'anime statue bd',
    'premium anime figure bangladesh',
    'otaku collectibles bd',
    'buy anime figure online bangladesh',
    'anime figure shop bd',
    'anime store bangladesh',

    // Franchise / Character terms
    'one piece figure bangladesh',
    'luffy figure bd',
    'zoro figure bangladesh',
    'demon slayer figure bd',
    'tanjiro figure bangladesh',
    'nezuko figure bd',
    'jujutsu kaisen figure bangladesh',
    'gojo figure bd',
    'sukuna figure bangladesh',
    'dragon ball figure bd',
    'goku figure bangladesh',
    'vegeta figure bd',
    'chainsaw man figure bangladesh',
    'denji figure bd',
    'makima figure bangladesh',
    'naruto figure bd',
    'sasuke figure bangladesh',
    'kakashi figure bd',
    'gundam figure bangladesh',
    'gundam model kit bd',
    'attack on titan figure bangladesh',
    'levi ackerman figure bd',
    'bleach figure bangladesh',
    'ichigo figure bd',
    'my hero academia figure bangladesh',
    'deku figure bd',
    'solo leveling figure bangladesh',
    'sung jinwoo figure bd',
    'pokemon figure bangladesh',
    'pikachu figure bd',
    'charizard figure bangladesh',
    'evangelion figure bd',
    'eva unit-01 figure bangladesh',
    'transformers figure bd',
    'optimus prime figure bangladesh',
    'marvel action figure bd',
    'spiderman figure bangladesh',
    'iron man figure bd',
    'dc action figure bangladesh',
    'batman figure bd',
    'power rangers figure bangladesh',
    'star wars figure bd',

    // Toy categories
    'building blocks bangladesh',
    'lego blocks bd',
    'stem toys bangladesh',
    'dolls bangladesh',
    'barbie doll bd',
    'soft toys bangladesh',
    'teddy bear bangladesh',
    'remote control car bangladesh',
    'rc car bd',
    'toy car bangladesh',
    'baby toys bangladesh',
    'toddler toys bd',
    'educational toys bangladesh',
    'learning toys bd',
    'board games bangladesh',
    'puzzle games bd',
    'outdoor toys bangladesh',
    'kids bicycle bd',

    // Anime Kido brand
    'anime kido original price bd',
    'anime kido anime figure bangladesh',
    'anime kido product review',
    'anime kido authenticity bd',
    'anime kido official store',

    // Shopping Intent
    'buy toys online bangladesh',
    'buy anime figure bd',
    'authentic anime figure bangladesh',
    'best toy shop bangladesh',
    'toy store dhaka',
    'kids toys online bd',

    // Payment & Delivery
    'cod toys bangladesh',
    'bkash toys bd',
    'nagad toy shop',
    'free delivery toys dhaka',
    'cash on delivery toys bangladesh',
    'cod anime figure bd',

    // Reviews & Ratings
    'best anime figure review bd',
    'top rated toys bangladesh',
    'customer reviews toys',
    'trusted toy store bangladesh',

    // Seasonal & Gift
    'eid toys bangladesh',
    'birthday gifts kids bd',
    'anime gift bangladesh',
    'children day toys bd',
    'puja toys bd',
  ],
  openGraph: {
    title: "Anime Kido - Anime Action Figures, Toys & Educational Games | Bangladesh's Trusted Store",
    description:
      "Shop anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. 100% original products with ✓COD ✓bKash/Nagad ✓Free Delivery on 3000+ BDT",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/product',
    siteName: 'Anime Kido',
    images: [
      {
        url: '/product-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: 'Anime Kido - Anime Action Figures, Toys & Educational Games in Bangladesh',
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
    title: 'Anime Kido - Anime Action Figures, Toys & Educational Products',
    description:
      'Discover anime action figures, collectible figurines, dolls, building blocks & educational toys. 100% original from Anime Kido Bangladesh.',
    images: ['/product-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/product',
    languages: {
      en: '/product',
      bn: '/bn/product',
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
    'application-name': 'Anime Kido Products',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'product-details',
    'product-category':
      'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles',
    'authenticity': '100% Original Anime Figures & Toys',
    'quality-guarantee': '100% Original Products Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-time': '1-3 Business Days',
    'free-delivery': 'Orders over 3000 BDT',

    // Product specifications
    'anime-franchises':
      'One Piece, Demon Slayer, Jujutsu Kaisen, Dragon Ball, Chainsaw Man, Naruto, Mobile Suit Gundam, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Black Clover, Fullmetal Alchemist, Dan Da Dan, Sailor Moon, Pokémon, Neon Genesis Evangelion, Transformers, Marvel, DC Comics, Power Rangers, Star Wars',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Resin, Die-Cast Metal, Soft Plush, Wood, Fabric',
    'age-groups': '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
    'color-options': 'Vibrant, Pastel, Multicolor, Assorted',
    'size-options': 'Standard, Large, Collectible, Mini',
    'occasion': 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
    'origin': 'Imported & Local, Bangladesh',
    'certification': '100% Original Anime Figures & Toys Guaranteed',
    'special-features':
      'Anime Action Figures, Collectible Figurines, Premium Statues, Gundam Model Kits, 100% Original, Kid-Friendly Design',

    // Customer Service
    'customer-support': 'support@animekido.com',
    'support-hours': '10:00 AM - 10:00 PM (Everyday)',
    'return-policy': '7 Days Return Policy',
    'satisfaction-guarantee': '100% Satisfaction Guarantee',

    // Product benefits
    'material-benefits': 'Safe, Non-Toxic, Durable, Child-Friendly',
    'educational-benefits':
      'STEM Learning, Creativity, Problem-Solving, Fine Motor Skills, Cognitive Development',
    'safety-info': 'Adult Supervision Recommended, Keep Away from Water',
  },
};

// Generate JSON-LD structured data for Product page
export const generateJsonLd = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}/product`,
        name: 'Product Details - Anime Kido',
        description:
          'View detailed information about anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys.',
        url: `${BASE_URL}/product`,
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: BASE_URL,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Products',
              item: `${BASE_URL}/products`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Product Details',
              item: `${BASE_URL}/product`,
            },
          ],
        },
      },
      {
        '@type': 'Product',
        '@id': `${BASE_URL}/product#product`,
        name: 'Anime Kido Anime Action Figures, Toys & Educational Games',
        description:
          'High-quality anime action figures, collectible figurines, dolls, building blocks, RC cars, puzzles & educational toys. 100% original with quality guarantee.',
        brand: {
          '@type': 'Brand',
          name: 'Anime Kido',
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
            name: 'Anime Kido Bangladesh',
          },
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '500+',
          bestRating: '5',
          worstRating: '1',
        },
        review: {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '4.9',
            bestRating: '5',
          },
          author: {
            '@type': 'Person',
            name: 'Verified Customer',
          },
          reviewBody:
            'Amazing quality anime action figure! The details and craftsmanship are excellent. Highly recommend Anime Kido!',
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Product Categories',
            value:
              'Anime Action Figures, Collectible Figurines, Superhero Toys, Dolls, Building Blocks, RC Toys, Baby Toys, Educational Toys, Board Games, Puzzles',
          },
          {
            '@type': 'PropertyValue',
            name: 'Anime Franchises',
            value:
              'One Piece, Demon Slayer, Jujutsu Kaisen, Dragon Ball, Chainsaw Man, Naruto, Mobile Suit Gundam, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Black Clover, Fullmetal Alchemist, Dan Da Dan, Sailor Moon, Pokémon, Neon Genesis Evangelion, Transformers, Marvel, DC Comics, Power Rangers, Star Wars',
          },
          {
            '@type': 'PropertyValue',
            name: 'Material Types',
            value: 'Non-Toxic Plastic, ABS, PVC, Resin, Die-Cast Metal, Soft Plush, Wood, Fabric',
          },
          {
            '@type': 'PropertyValue',
            name: 'Age Groups',
            value: '0-2 Years, 3-5 Years, 6-8 Years, 9-12 Years, 13+ Collectors',
          },
          {
            '@type': 'PropertyValue',
            name: 'Origin',
            value: 'Imported & Local, Bangladesh',
          },
          {
            '@type': 'PropertyValue',
            name: 'Quality Guarantee',
            value: '100% Original Anime Figures & Toys Guaranteed',
          },
          {
            '@type': 'PropertyValue',
            name: 'Occasion',
            value: 'Birthday, Eid, Puja, Children\'s Day, New Year, Party, Gift',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/product#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are Anime Kido anime action figures original?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, all Anime Kido anime action figures and toys are 100% original products carefully sourced and quality-checked for our customers in Bangladesh.',
            },
          },
          {
            '@type': 'Question',
            name: 'What types of products does Anime Kido sell?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Anime Kido sells anime action figures, collectible figurines, superhero toys, dolls, building blocks, RC cars, puzzles, board games, baby toys & educational toys. We cover franchises like One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Attack on Titan, Bleach, Pokémon, Marvel, DC & more.',
            },
          },
          {
            '@type': 'Question',
            name: 'What payment methods do you accept?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We accept Cash on Delivery, bKash, Nagad, Rocket, and Credit Card payments for your convenience.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the delivery time for toys in Bangladesh?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Products are delivered within 1-3 business days across Bangladesh. Free delivery is available for orders over 3000 BDT.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are Anime Kido toys safe for children?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, our toys are made from non-toxic, child-safe materials. Each product is labelled with an age recommendation. Adult supervision is recommended for younger children.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you sell anime action figures for collectors?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, we stock premium anime action figures and collectible figurines for adult collectors, including rare and special edition figures from popular anime franchises.',
            },
          },
        ],
      },
    ],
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