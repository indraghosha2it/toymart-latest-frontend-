import { Suspense } from 'react';
import BlogClient from './BlogClient';

// Import for loading state
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Loading fallback component for Blog page
function BlogLoading() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#FFFAF2] to-[#EFE6D8] flex items-center justify-center">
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

// Anime Kido Blog Page SEO Metadata
export const metadata = {
  title: "Anime Kido Blog | Parenting Tips, Anime Action Figures & Toy Reviews, Kids Activities",
  description: "Discover fun articles, parenting tips, toy reviews, anime action figure guides, and kids activities at Anime Kido Blog. Expert advice on child development, educational toys, building blocks, RC cars & gift guides for children in Bangladesh.",
  keywords: [
    // Blog general
    "anime kido blog",
    "toy blog bangladesh",
    "kids blog bd",
    "parenting blog bangladesh",
    "anime kido stories",
    "children blog articles",
    "kids activities blog bd",

    // Parenting topics
    "parenting tips bd",
    "child development bangladesh",
    "raising kids blog",
    "parenting advice toys",
    "toddler activities bd",
    "screen-free play ideas",
    "positive parenting bangladesh",

    // Toy related
    "toy reviews bangladesh",
    "best toys for kids",
    "educational toy guide",
    "toy recommendations bd",
    "kids gift ideas",
    "toy buying guide bangladesh",
    "safe toys for kids bd",

    // Anime action figures & collectibles
    "anime action figure blog",
    "anime figure buying guide bangladesh",
    "best anime figures 2024",
    "anime collectibles bd",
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

    // Education
    "learning through play",
    "educational activities kids",
    "STEM toys benefits",
    "Montessori methods",
    "early childhood education",
    "play based learning bangladesh",
    "brain development toys",
    "creative learning toys bd",

    // Gift guides
    "birthday gift ideas kids",
    "toy gift guide bd",
    "holiday toys bangladesh",
    "children present ideas",
    "eid gift guide kids",
    "anime gift ideas bd",
    "gift ideas for kids who love anime",

    // Activities
    "kids activities bangladesh",
    "indoor games for kids",
    "outdoor play ideas",
    "creative activities children",
    "family fun activities bd",
    "rainy day activities kids",
    "summer activities children bangladesh",

    // Safety
    "toy safety tips",
    "child safety blog",
    "non-toxic toys bd",
    "age appropriate toys",
    "safe play tips",
    "toy safety standards bangladesh",

    // Trends
    "toy trends 2024",
    "popular kids toys bd",
    "latest toy releases",
    "kids fashion blog",
    "trending anime figures 2024",
    "new toy releases bangladesh",
    "toy trends 2025",
  ],
  openGraph: {
    title: "Anime Kido Blog - Parenting Tips, Anime Action Figures & Toy Reviews, Kids Fun Activities",
    description: "Explore Anime Kido's blog for expert parenting advice, honest toy reviews, anime action figure guides, fun kids activities, and gift guides. Helping parents make informed choices for their children.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/blog',
    siteName: "Anime Kido",
    images: [
      {
        url: '/blog-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Anime Kido Blog - Parenting Tips, Anime Figures & Toy Reviews',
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
    title: "Anime Kido Blog | Parenting, Anime Figures & Kids",
    description: "Discover fun articles, parenting tips, anime action figure guides, toy reviews, and activities for kids in Bangladesh.",
    images: ['/blog-twitter.jpg'],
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
  // Blog page specific metadata
  other: {
    'application-name': 'Anime Kido Blog',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'page-type': 'blog-index',
    'blog-categories': 'parenting,toys,anime-action-figures,collectibles,education,gifts,activities,development',
    'content-language': 'en',
    'target-audience': 'Parents, Anime Fans, Toy Collectors, Kids in Bangladesh',
    'blog-topics': 'Parenting, Toy Reviews, Anime Action Figures, Educational Toys, Kids Activities, Gift Guides',
  },
};

// Server component with Suspense
export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogClient />
    </Suspense>
  );
}