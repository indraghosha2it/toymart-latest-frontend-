// app/action-figures/page.js
import { Suspense } from 'react';
import ActionFigureClient from './ActionFigureClient';

// Loading fallback for Anime Kido action figures page
function ActionFiguresLoading() {
  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#3279B7] border-t-transparent" />
      </div>
    </div>
  );
}

// Anime Kido - Anime Action Figures SEO Metadata
export const metadata = {
  title: "Anime Action Figures & Collectible Figurines Bangladesh | One Piece, Demon Slayer, Jujutsu Kaisen, Naruto",
  description:
    "Shop authentic anime action figures & collectible figurines at Anime Kido Bangladesh. One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Chainsaw Man, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Pokémon & more. ✓Cash on Delivery ✓bKash/Nagad ✓Fast Nationwide Delivery ✓100% Original",
  keywords: [
    // Primary — anime action figures
    'anime action figure bangladesh',
    'anime figure bd',
    'anime figurine bangladesh',
    'action figure bangladesh',
    'collectible anime figures bd',
    'anime collectibles bangladesh',
    'japanese anime figure bd',
    'manga figure bangladesh',
    'anime statue bd',
    'premium anime figure bangladesh',
    'anime merchandise bangladesh',
    'otaku collectibles bd',
    'anime toy shop bangladesh',
    'anime store bangladesh',
    'buy anime figure online bangladesh',
    'anime figure shop bd',
    'anime gift bangladesh',
    'anime birthday gift bd',
    'anime figure price bangladesh',

    // One Piece
    'one piece figure bangladesh',
    'one piece action figure bd',
    'luffy figure bangladesh',
    'zoro figure bd',
    'sanji figure bangladesh',
    'nami figure bd',
    'chopper figure bangladesh',
    'jinbe figure bd',
    'brook figure bangladesh',
    'usopp figure bd',
    'robin figure bangladesh',
    'franky figure bd',
    'ace figure bangladesh',
    'shanks figure bd',
    'boa hancock figure bangladesh',
    'kaido figure bd',
    'doflamingo figure bangladesh',

    // Demon Slayer
    'demon slayer figure bangladesh',
    'demon slayer action figure bd',
    'tanjiro figure bangladesh',
    'nezuko figure bd',
    'zenitsu figure bangladesh',
    'inosuke figure bd',
    'kanao figure bangladesh',
    'giyu tomioka figure bd',
    'rengoku figure bangladesh',
    'tengen uzui figure bd',
    'shinobu kocho figure bangladesh',
    'muichiro figure bd',
    'mitsuri figure bangladesh',
    'obanai figure bd',
    'sanemi figure bangladesh',
    'gyomei figure bd',
    'muzan figure bangladesh',
    'akaza figure bd',
    'kokushibo figure bangladesh',

    // Jujutsu Kaisen
    'jujutsu kaisen figure bangladesh',
    'jjk figure bd',
    'gojo figure bangladesh',
    'satoru gojo figure bd',
    'yuji itadori figure bangladesh',
    'sukuna figure bd',
    'megumi figure bangladesh',
    'toji fushiguro figure bd',
    'suguru geto figure bangladesh',
    'yuta okkotsu figure bd',
    'nanami figure bangladesh',
    'nobara figure bd',

    // Dragon Ball
    'dragon ball figure bangladesh',
    'dragon ball z figure bd',
    'goku figure bangladesh',
    'vegeta figure bd',
    'frieza figure bangladesh',
    'majin buu figure bd',
    'gogeta figure bangladesh',
    'goku black figure bd',
    'super saiyan figure bangladesh',

    // Chainsaw Man
    'chainsaw man figure bangladesh',
    'chainsaw man action figure bd',
    'denji figure bangladesh',
    'power figure bd',
    'makima figure bangladesh',
    'aki hayakawa figure bd',
    'pochita figure bangladesh',
    'katana man figure bd',

    // Naruto
    'naruto figure bangladesh',
    'naruto action figure bd',
    'naruto uzumaki figure bangladesh',
    'sasuke figure bd',
    'kakashi figure bangladesh',
    'itachi figure bd',
    'madara figure bangladesh',
    'minato figure bd',
    'obito figure bangladesh',
    'jiraiya figure bd',
    'pain figure bangladesh',
    'hashirama figure bd',
    'kurama figure bangladesh',
    'killer bee figure bd',

    // Mobile Suit Gundam
    'gundam figure bangladesh',
    'gundam model kit bd',
    'rx-78-2 gundam bangladesh',
    'nu gundam figure bd',
    'unicorn gundam bangladesh',
    'wing gundam zero bd',
    'god gundam figure bangladesh',
    'gundam gunpla bd',

    // Attack on Titan
    'attack on titan figure bangladesh',
    'aot figure bd',
    'levi ackerman figure bangladesh',
    'eren yeager figure bd',
    'mikasa figure bangladesh',
    'armin figure bd',
    'erwin smith figure bangladesh',
    'attack titan figure bd',
    'armored titan figure bangladesh',
    'colossal titan figure bd',
    'beast titan figure bangladesh',

    // Bleach
    'bleach figure bangladesh',
    'bleach action figure bd',
    'ichigo kurosaki figure bangladesh',
    'kenpachi figure bd',
    'aizen figure bangladesh',
    'toshiro hitsugaya figure bd',
    'renji figure bangladesh',
    'grimmjow figure bd',
    'yamamoto figure bangladesh',

    // My Hero Academia
    'my hero academia figure bangladesh',
    'mha figure bd',
    'deku figure bangladesh',
    'izuku midoriya figure bd',
    'bakugo figure bangladesh',
    'todoroki figure bd',
    'all might figure bangladesh',

    // Solo Leveling
    'solo leveling figure bangladesh',
    'sung jinwoo figure bd',
    'igris figure bangladesh',
    'statue of god figure bd',

    // Black Clover
    'black clover figure bangladesh',
    'asta figure bd',
    'yuno figure bangladesh',
    'yami sukehiro figure bd',

    // Fullmetal Alchemist
    'fullmetal alchemist figure bangladesh',
    'edward elric figure bd',
    'alphonse elric figure bangladesh',

    // Dan Da Dan
    'dan da dan figure bangladesh',
    'okarun figure bd',
    'jiji figure bangladesh',

    // Sailor Moon
    'sailor moon figure bangladesh',
    'usagi tsukino figure bd',
    'sailor moon action figure bangladesh',

    // Pokémon
    'pokemon figure bangladesh',
    'pikachu figure bd',
    'charizard figure bangladesh',
    'mewtwo figure bd',
    'eevee figure bangladesh',
    'rayquaza figure bd',
    'snorlax figure bangladesh',
    'bulbasaur figure bd',
    'charmander figure bangladesh',
    'squirtle figure bd',
    'blastoise figure bangladesh',
    'venusaur figure bd',
    'dragonite figure bangladesh',
    'ash ketchum figure bd',

    // Neon Genesis Evangelion
    'evangelion figure bangladesh',
    'eva unit-01 figure bd',
    'neon genesis evangelion figure bangladesh',

    // Transformers
    'transformers figure bangladesh',
    'optimus prime figure bd',
    'bumblebee figure bangladesh',
    'megatron figure bd',

    // Marvel
    'marvel action figure bangladesh',
    'marvel figure bd',
    'spiderman figure bangladesh',
    'iron man figure bd',
    'captain america figure bangladesh',
    'thor figure bd',
    'hulk figure bangladesh',
    'wolverine figure bd',
    'deadpool figure bangladesh',
    'venom figure bd',
    'black panther figure bangladesh',
    'doctor strange figure bd',
    'scarlet witch figure bangladesh',
    'thanos figure bd',
    'loki figure bangladesh',
    'daredevil figure bd',
    'moon knight figure bangladesh',
    'ghost rider figure bd',
    'green goblin figure bangladesh',
    'doctor doom figure bd',

    // DC Comics
    'dc action figure bangladesh',
    'dc figure bd',
    'batman figure bangladesh',
    'superman figure bd',
    'wonder woman figure bangladesh',
    'joker figure bd',
    'flash figure bangladesh',
    'aquaman figure bd',
    'green lantern figure bangladesh',
    'robin figure bd',

    // Power Rangers
    'power rangers figure bangladesh',
    'power rangers action figure bd',
    'green ranger figure bangladesh',
    'white ranger figure bd',
    'red ranger figure bangladesh',
    'black ranger figure bd',
    'blue ranger figure bangladesh',
    'dino thunder white ranger bd',

    // Star Wars
    'star wars figure bangladesh',
    'star wars action figure bd',
    'darth vader figure bangladesh',
    'yoda figure bd',
    'general grievous figure bangladesh',
    'stormtrooper figure bd',

    // Shopping intent
    'buy anime figure online bangladesh',
    'anime figure shop bd',
    'anime store bangladesh',
    'best anime figure shop bangladesh',
    'anime collectibles online bd',
    'anime figure price bangladesh',
    'cheap anime figure bd',
    'premium anime figure bangladesh',
    'original anime figure bangladesh',
    'authentic anime figure bd',

    // Payment & delivery
    'cod anime figure bangladesh',
    'bkash anime figure bd',
    'nagad anime figure bangladesh',
    'cash on delivery anime figure bd',
    'free delivery anime figure dhaka',
  ],
  openGraph: {
    title: "Anime Kido Anime Action Figures - One Piece, Demon Slayer, Jujutsu Kaisen, Naruto & More | Bangladesh",
    description:
      "Shop authentic anime action figures & collectible figurines. One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Chainsaw Man, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Pokémon, Marvel, DC & more. 100% original with fast delivery across Bangladesh.",
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://animekido.com') + '/action-figures',
    siteName: "Anime Kido",
    images: [
      {
        url: '/action-figures-og-animekido.jpg',
        width: 1200,
        height: 630,
        alt: "Anime Kido Anime Action Figures & Collectible Figurines | Bangladesh",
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
    title: "Anime Kido Anime Action Figures & Collectible Figurines Bangladesh",
    description:
      "One Piece, Demon Slayer, Jujutsu Kaisen, Naruto, Dragon Ball, Chainsaw Man, Attack on Titan, Bleach & more. 100% original anime figures. COD & bKash/Nagad available.",
    images: ['/action-figures-twitter-animekido.jpg'],
  },
  alternates: {
    canonical: '/action-figures',
    languages: {
      en: '/action-figures',
      bn: '/bn/action-figures',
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
    'application-name': 'Anime Kido Anime Action Figures',
    'msapplication-TileColor': '#3279B7',
    'theme-color': '#3279B7',
    'price-range': '500-15000 BDT',
    'target-audience': 'Anime Fans, Otaku Collectors, Manga Lovers, Toy Collectors, Kids in Bangladesh',
    'product-category':
      'Anime Action Figures, Collectible Figurines, Manga Statues, Anime Merchandise, Superhero Figures, Gundam Model Kits, Power Rangers, Transformers, Star Wars',
    'authenticity': '100% Original Anime Figures & Collectibles',
    'return-policy': '7 Days Return Policy',
    'product-types':
      'Anime Action Figures, Collectible Figurines, Anime Statues, Gundam Model Kits, Transformers, Power Rangers, Marvel Figures, DC Figures, Star Wars Figures, Pokémon Figures',
    'anime-franchises':
      'One Piece, Demon Slayer, Jujutsu Kaisen, Dragon Ball, Chainsaw Man, Naruto, Mobile Suit Gundam, Attack on Titan, Bleach, My Hero Academia, Solo Leveling, Black Clover, Fullmetal Alchemist, Dan Da Dan, Sailor Moon, Pokémon, Neon Genesis Evangelion, Transformers, Marvel, DC Comics, Power Rangers, Star Wars',
    'condition': 'New, Original, Brand New',
    'special-features': 'Anime Action Figures, Collectible Figurines, Premium Statues, Gundam Model Kits, 100% Original',
    'age-groups': '6-8 Years, 9-12 Years, 13+ Collectors, Adult Collectors',
    'material-types': 'Non-Toxic Plastic, ABS, PVC, Resin, Die-Cast Metal',
    'origin': 'Imported & Local, Bangladesh',
    'occasion': 'Birthday, Eid, Puja, Anime Festival, Collectors Gift, Party, New Year',
    'warranty': '100% Original Anime Figures Guaranteed',
    'payment-methods': 'Cash on Delivery, bKash, Nagad, Rocket, Credit Card',
    'delivery-info': 'Free Delivery over 3000 BDT, Nationwide Delivery in Bangladesh',
  },
};

// Server component with Suspense for Anime Kido action figures page
export default function ActionFiguresPage() {
  return (
    <Suspense fallback={<ActionFiguresLoading />}>
      <ActionFigureClient />
    </Suspense>
  );
}