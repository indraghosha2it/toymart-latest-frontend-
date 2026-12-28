import { Suspense } from 'react';
import BlogDetailsClient from './BlogDetailsClient';

// Import for loading state
import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';

// Loading fallback component for Blog Details page
function BlogDetailsLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#FFFAF2] to-[#D4EDEE] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto">
            <div className="w-16 h-16 border-4 border-[#D4EDEE] border-t-[#3279B7] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-5 h-5 bg-[#3279B7] rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-[#6b7280]">Loading fun story... 🎈</p>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Anime Kido Blog Details Page SEO Metadata
// Note: Dynamic metadata (per-post title, image, description) is handled
// client-side by MetadataUpdater — this static metadata acts as the fallback.
export const metadata = {
  title: "Blog Post | Toy Reviews, Anime Action Figures & Parenting Tips | Anime Kido Bangladesh",
  description: "Read engaging articles about kids toys, anime action figures, parenting tips, child development, and fun activities. Expert advice for parents and collectors in Bangladesh.",
  keywords: [
    // Blog detail general
    "anime kido blog post",
    "anime kido bangladesh",
    "kids blog bangladesh",
    "parenting articles bangladesh",
    "toy stories bd",
    "child development tips",
    "kids activities bd",
    "anime kido article",
    "bangladesh parenting blog",

    // Anime action figures & collectibles
    "anime action figure blog",
    "anime figure review bangladesh",
    "anime collectibles guide bd",
    "anime figure buying guide",
    "how to collect anime figures",
    "best anime figures bangladesh",
    "one piece figure review",
    "demon slayer figure review",
    "jujutsu kaisen figure review",
    "naruto figure review",
    "dragon ball figure review",
    "chainsaw man figure review",
    "attack on titan figure review",
    "bleach figure review",
    "my hero academia figure review",
    "solo leveling figure review",
    "pokemon figure review",
    "marvel action figure review",
    "dc action figure review",
    "power rangers figure review",
    "transformers figure review",
    "star wars figure review",
    "gundam model kit guide",
    "anime figure collecting tips",
    "anime gift guide bangladesh",

    // Toy reviews & guides
    "toy review bangladesh",
    "best toys for kids bd",
    "educational toy guide bangladesh",
    "toy buying guide bd",
    "kids toy review",
    "safe toys for kids bangladesh",
    "toy safety article",
    "top toys 2024 bangladesh",
    "top toys 2025 bangladesh",

    // Parenting & child development
    "parenting tips bangladesh",
    "child development article",
    "raising kids bangladesh",
    "positive parenting tips",
    "early childhood development",
    "screen-free play ideas",
    "play based learning bangladesh",
    "montessori methods",

    // Activities & gifts
    "kids activities bangladesh",
    "indoor activities for kids",
    "outdoor play ideas bd",
    "creative activities for kids",
    "birthday gift ideas kids bd",
    "eid gift ideas for kids",
    "anime gift ideas bangladesh",
    "gift guide for kids who love anime",

    // Seasonal & trending
    "toy trends 2024",
    "toy trends 2025",
    "popular kids toys bangladesh",
    "trending anime figures 2024",
    "new toy releases bangladesh",
  ],
  openGraph: {
    title: "Anime Kido Blog Post - Toy Reviews, Anime Action Figures & Parenting Tips",
    description: "Discover engaging articles about toys, anime action figures, parenting, and child development for families in Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/blog',
    siteName: "Anime Kido",
    images: [
      {
        url: '/blog-details-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Anime Kido Blog Post - Toy Reviews, Anime Action Figures & Parenting Tips',
      },
    ],
    type: 'article',
    locale: 'en_BD',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AnimeKidoBD',
    creator: '@AnimeKidoBD',
    title: "Anime Kido Blog | Toy Reviews, Anime Figures & Parenting",
    description: "Read engaging articles for parents, kids and anime figure collectors in Bangladesh.",
    images: ['/blog-details-twitter.jpg'],
  },
  alternates: {
    canonical: '/blog',
    languages: {
      'en': '/blog',
      'bn': '/bn/blog',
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
    'application-name': 'Anime Kido Blog',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'blog-article',
    'blog-categories': 'parenting,toys,anime-action-figures,collectibles,education,gifts,activities,development',
    'content-language': 'en',
    'target-audience': 'Parents, Anime Fans, Toy Collectors, Kids in Bangladesh',
  },
};

// Server component with Suspense
export default function BlogDetailsPage() {
  return (
    <Suspense fallback={<BlogDetailsLoading />}>
      <BlogDetailsClient />
    </Suspense>
  );
}