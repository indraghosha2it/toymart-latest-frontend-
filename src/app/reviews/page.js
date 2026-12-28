// app/reviews/page.jsx
import ReviewsClient from './ReviewsClient';

// Metadata for Reviews page
export const metadata = {
  title: "Reviews - What Our Customers Say | Anime Kido Bangladesh",
  description: "Read authentic reviews from Anime Kido customers across Bangladesh. See why parents and anime fans trust us for anime action figures, collectible figurines, dolls, building blocks, RC cars & educational toys. 4.9★ rating from 500+ verified buyers.",
  keywords: [
    "anime kido reviews",
    "anime kido bangladesh",
    "customer reviews toys bangladesh",
    "anime figure reviews bd",
    "toy store reviews bangladesh",
    "verified toy reviews",
    "customer testimonials toys",
    "collectible figurine reviews bangladesh",
    "anime action figure reviews bd",
    "trusted toy store bangladesh",
    "best anime figure shop bd",
    "toy shop reviews dhaka"
  ],
  openGraph: {
    title: "Customer Reviews - What Our Customers Say | Anime Kido",
    description: "See what our customers say about Anime Kido. Real reviews from verified buyers across Bangladesh. 100% original anime figures & toys, fast delivery, excellent service.",
    url: "https://animekido.com/reviews",
    siteName: "Anime Kido",
    images: [
      {
        url: "/reviews-og.jpg",
        width: 1200,
        height: 630,
        alt: "Anime Kido Customer Reviews - Trusted Anime Action Figures & Toys Store Bangladesh"
      }
    ],
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Reviews | Anime Kido Bangladesh",
    description: "Read real reviews from anime figure & toy buyers across Bangladesh. 4.9★ rating from verified customers.",
    images: ["/reviews-og.jpg"],
    site: "@AnimeKidoBD",
  },
  alternates: {
    canonical: "/reviews"
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "your-google-site-verification", // Optional: Add if you have Google Search Console
  }
};

// Simple server component that renders the client component
export default function ReviewsPage() {
  return <ReviewsClient />;
}