import { Product, ProductReview, Order, Customer, Coupon, OutfitLook, AnalyticsMetrics } from '../types';
import womenBlazerImg from '../assets/images/women_tailored_blazer_1796304163609.jpg';
import womenKnitDressImg from '../assets/images/women_knit_dress_1796304164996.jpg';
import womenWideTrouserImg from '../assets/images/women_wide_trouser_1796304165147.jpg';
import womenCroppedTrenchImg from '../assets/images/women_cropped_trench_1796304164829.jpg';
import lookWomenImg from '../assets/images/look_women_editorial_1796304167566.jpg';

export const TUNISIAN_GOVERNORATES = [
  'Tunis',
  'Ariana',
  'Ben Arous',
  'Manouba',
  'Nabeul',
  'Sousse',
  'Sfax',
  'Bizerte',
  'Monastir',
  'Mahdia',
  'Kairouan',
  'Gabès',
  'Médenine',
  'Gafsa',
  'Jendouba',
  'Béja',
  'Kasserine',
  'Sidi Bouzid',
  'Le Kef',
  'Siliana',
  'Zaghouan',
  'Kebili',
  'Tataouine',
  'Tozeur'
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'raqi-01',
    slug: 'raqi-essential-overshirt',
    name: 'jiji Fahion Essential Overshirt',
    price: 89,
    originalPrice: 119,
    gender: 'men',
    category: 'Overshirts',
    description: 'The definitive cornerstone of the jiji Fahion wardrobe. Engineered in a heavyweight structured cotton blend with a tailored boxy drape, horn buttons, and clean minimalist chest pockets.',
    details: [
      'Heavyweight 290 GSM structured cotton-twill blend',
      'Modern relaxed boxy silhouette for effortless layering',
      'Custom matte charcoal engraved horn-finish buttons',
      'Twin concealed chest pockets with reinforced bar-tack stitching',
      'Designed in Tunis, pre-shrunk for zero post-wash shrinkage'
    ],
    fitInfo: {
      modelHeight: '181 cm',
      modelWeight: '76 kg',
      modelWearing: 'L',
      fitType: 'Regular'
    },
    careInstructions: [
      'Machine wash cold at 30°C on gentle cycle',
      'Wash with similar dark colors inside out',
      'Hang dry in shade to preserve crisp twill structure',
      'Medium iron temperature (max 150°C)'
    ],
    colors: [
      { name: 'Pitch Black', hex: '#111215' },
      { name: 'Slate Gray', hex: '#4b5563' },
      { name: 'Olive Drab', hex: '#3d4a3e' },
      { name: 'Sand Beige', hex: '#d1c7bd' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Pitch Black': { S: 12, M: 25, L: 31, XL: 14, XXL: 6 },
      'Slate Gray': { S: 8, M: 18, L: 20, XL: 10, XXL: 4 },
      'Olive Drab': { S: 10, M: 15, L: 19, XL: 8, XXL: 3 },
      'Sand Beige': { S: 6, M: 12, L: 15, XL: 7, XXL: 2 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85'
    },
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-in-a-black-jacket-posing-for-the-camera-42861-large.mp4',
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 37,
    createdAt: '2026-08-15'
  },
  {
    id: 'raqi-02',
    slug: 'raqi-heavyweight-raw-tee',
    name: 'jiji Fahion Heavyweight Boxy Tee',
    price: 49,
    originalPrice: 65,
    gender: 'unisex',
    category: 'T-Shirts',
    description: 'Crafted from ultra-dense 260 GSM combed Aegean cotton. Sits with a clean dropped-shoulder drape and a robust ribbed collar that will never bacon.',
    details: [
      '260 GSM 100% combed heavyweight cotton',
      'Thick 2.5cm ribbed non-sag crew neck collar',
      'Dropped shoulder seam with wide relaxed cut',
      'Silicone washed for exceptional soft-touch finish'
    ],
    fitInfo: {
      modelHeight: '183 cm',
      modelWeight: '78 kg',
      modelWearing: 'L',
      fitType: 'Relaxed / Oversized'
    },
    careInstructions: [
      'Machine wash cold at 30°C',
      'Do not bleach or tumble dry',
      'Iron inside out'
    ],
    colors: [
      { name: 'Onyx Black', hex: '#18181b' },
      { name: 'Off White', hex: '#f4f4f5' },
      { name: 'Mocha Brown', hex: '#574136' },
      { name: 'Sage Mist', hex: '#7a8d80' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Onyx Black': { S: 20, M: 45, L: 52, XL: 28, XXL: 10 },
      'Off White': { S: 18, M: 35, L: 40, XL: 22, XXL: 8 },
      'Mocha Brown': { S: 10, M: 20, L: 25, XL: 12, XXL: 5 },
      'Sage Mist': { S: 12, M: 22, L: 28, XL: 14, XXL: 4 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=85'
    },
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 52,
    createdAt: '2026-08-10'
  },
  {
    id: 'raqi-03',
    slug: 'raqi-tailored-cargo-pant',
    name: 'jiji Fahion Minimalist Tailored Cargo',
    price: 95,
    originalPrice: 129,
    gender: 'men',
    category: 'Pants',
    description: 'Smart tailoring meets utilitarian function. Clean flat front with streamlined low-profile side bellows pockets, tapered ankle finish, and hidden elasticated waistband tabs.',
    details: [
      'Stretch-cotton gabardine with high shape retention',
      'Streamlined flush cargo pockets with magnetic closures',
      'Tapered leg profile with clean ankle break',
      'Internal adjustable drawcord and belt loops'
    ],
    fitInfo: {
      modelHeight: '181 cm',
      modelWeight: '76 kg',
      modelWearing: 'M',
      fitType: 'Slim'
    },
    careInstructions: [
      'Machine wash inside out at 30°C',
      'Warm iron or steam'
    ],
    colors: [
      { name: 'Matte Charcoal', hex: '#27272a' },
      { name: 'Desert Dune', hex: '#c2b69d' },
      { name: 'Deep Olive', hex: '#2e382f' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Matte Charcoal': { S: 14, M: 30, L: 35, XL: 16, XXL: 5 },
      'Desert Dune': { S: 10, M: 22, L: 26, XL: 12, XXL: 4 },
      'Deep Olive': { S: 8, M: 18, L: 20, XL: 9, XXL: 3 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=85'
    },
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 44,
    createdAt: '2026-07-28'
  },
  {
    id: 'raqi-04',
    slug: 'raqi-structured-harrington-jacket',
    name: 'jiji Fahion Minimal Zip Harrington Jacket',
    price: 139,
    originalPrice: 179,
    gender: 'men',
    category: 'Jackets',
    description: 'A contemporary reinterpretation of the iconic Harrington. Cut with sharp architectural shoulders, matte gunmetal hardware, and clean angled welt pockets.',
    details: [
      'Water-repellent structured matte micro-poly canvas',
      'Gunmetal two-way YKK front zipper',
      'Breathable premium cupro lining with interior passport pocket',
      'Ribbed internal cuffs and waist hem'
    ],
    fitInfo: {
      modelHeight: '185 cm',
      modelWeight: '80 kg',
      modelWearing: 'L',
      fitType: 'Regular'
    },
    careInstructions: [
      'Dry clean or gentle hand wash cold',
      'Do not tumble dry'
    ],
    colors: [
      { name: 'Midnight Black', hex: '#0f1013' },
      { name: 'Espresso', hex: '#3b2f2f' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Midnight Black': { S: 9, M: 18, L: 22, XL: 11, XXL: 4 },
      'Espresso': { S: 6, M: 12, L: 15, XL: 8, XXL: 2 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1000&q=85'
    },
    isNewArrival: true,
    isBestSeller: false,
    rating: 5.0,
    reviewCount: 19,
    createdAt: '2026-08-20'
  },
  {
    id: 'raqi-05',
    slug: 'raqi-boxy-waffle-knit',
    name: 'jiji Fahion Heavy Waffle Knit Sweater',
    price: 79,
    originalPrice: 99,
    gender: 'men',
    category: 'Hoodies & Knits',
    description: 'A substantial thermal waffle knit spun from organic combed cotton yarn. Features a relaxed neckline and dropped shoulders for high-impact seasonal styling.',
    details: [
      '100% organic cotton deep waffle weave',
      'Breathable yet thermal 380 GSM yarn weight',
      'Wide ribbed hem and cuffs that stay in place',
      'Subtle minimalist side seam tag'
    ],
    fitInfo: {
      modelHeight: '180 cm',
      modelWeight: '74 kg',
      modelWearing: 'M',
      fitType: 'Regular'
    },
    careInstructions: [
      'Hand wash or delicate cycle in laundry bag',
      'Lay flat to dry — do not hang while wet'
    ],
    colors: [
      { name: 'Oatmeal Melange', hex: '#ded4c7' },
      { name: 'Charcoal Black', hex: '#222326' },
      { name: 'Forest Shadow', hex: '#263328' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Oatmeal Melange': { S: 10, M: 20, L: 24, XL: 12, XXL: 5 },
      'Charcoal Black': { S: 14, M: 28, L: 30, XL: 15, XXL: 6 },
      'Forest Shadow': { S: 8, M: 16, L: 18, XL: 8, XXL: 3 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85'
    },
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 28,
    createdAt: '2026-07-15'
  },
  {
    id: 'raqi-06',
    slug: 'raqi-relaxed-linen-trouser',
    name: 'jiji Fahion Relaxed Pleated Trousers',
    price: 89,
    originalPrice: 115,
    gender: 'men',
    category: 'Pants',
    description: 'Effortless Mediterranean elegance. Tailored with single front pleats, high-density cotton-linen blend, and an effortless straight wide-leg fall.',
    details: [
      'Breathable 60% cotton, 40% European linen blend',
      'Single front architectural pleat',
      'Side slash pockets & dual rear jetted pockets',
      'Concealed hook and bar closure'
    ],
    fitInfo: {
      modelHeight: '182 cm',
      modelWeight: '77 kg',
      modelWearing: 'L',
      fitType: 'Relaxed / Oversized'
    },
    careInstructions: [
      'Machine wash cold at 30°C',
      'Hang dry and steam lightly for natural linen texture'
    ],
    colors: [
      { name: 'Chalk White', hex: '#eceae5' },
      { name: 'Deep Black', hex: '#121214' },
      { name: 'Warm Taupe', hex: '#8a7d71' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inventory: {
      'Chalk White': { S: 7, M: 16, L: 20, XL: 9, XXL: 3 },
      'Deep Black': { S: 12, M: 25, L: 28, XL: 14, XXL: 4 },
      'Warm Taupe': { S: 9, M: 18, L: 22, XL: 10, XXL: 3 }
    },
    images: {
      front: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=1000&q=85',
      back: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=85',
      side: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=85',
      detail: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=85',
      model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85'
    },
    isNewArrival: true,
    isBestSeller: false,
    rating: 4.7,
    reviewCount: 22,
    createdAt: '2026-08-25'
  },
  {
    id: 'jiji-w-01',
    slug: 'jiji-women-tailored-linen-blazer',
    name: 'jiji Fahion Tailored Linen Blazer',
    price: 149,
    originalPrice: 185,
    gender: 'women',
    category: 'Blazers & Coats',
    description: 'Architectural women’s tailoring crafted from breathable Mediterranean linen-wool twill. Designed with clean notched lapels, tonal horn buttons, and an effortless relaxed drape.',
    details: [
      'Breathable 280 GSM Italian-weave linen-cotton blend',
      'Relaxed structured shoulder with soft viscose half-lining',
      'Two deep patch pockets & interior satin welt pocket',
      'Designed in Tunis for seamless day-to-evening versatility'
    ],
    fitInfo: {
      modelHeight: '174 cm',
      modelWeight: '59 kg',
      modelWearing: 'S',
      fitType: 'Regular'
    },
    careInstructions: [
      'Dry clean recommended or cold gentle steam',
      'Hang on wide structured hanger',
      'Low heat iron under pressing cloth'
    ],
    colors: [
      { name: 'Sand Camel', hex: '#C6A882' },
      { name: 'Onyx Black', hex: '#141416' },
      { name: 'Chalk Cream', hex: '#EFECE6' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inventory: {
      'Sand Camel': { S: 14, M: 22, L: 18, XL: 8, XXL: 0 },
      'Onyx Black': { S: 12, M: 20, L: 16, XL: 7, XXL: 0 },
      'Chalk Cream': { S: 9, M: 15, L: 12, XL: 5, XXL: 0 }
    },
    images: {
      front: womenBlazerImg,
      back: lookWomenImg,
      side: womenBlazerImg,
      detail: womenBlazerImg,
      model: lookWomenImg
    },
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 31,
    createdAt: '2026-09-01'
  },
  {
    id: 'jiji-w-02',
    slug: 'jiji-women-ribbed-knit-midi-dress',
    name: 'jiji Fahion Ribbed Knit Midi Dress',
    price: 119,
    originalPrice: 145,
    gender: 'women',
    category: 'Dresses & Sets',
    description: 'Sculpted elegance in heavyweight organic combed cotton rib. Features a refined mock neckline, long fitted sleeves, and an elongating A-line drape that moves effortlessly.',
    details: [
      'Heavyweight 340 GSM fine-gauge ribbed organic cotton',
      'Breathable stretch recovery that retains silhouette all day',
      'Refined mock-neck collar with clean seamless finish',
      'Midi length tailored for flats, loafers, or evening heels'
    ],
    fitInfo: {
      modelHeight: '173 cm',
      modelWeight: '57 kg',
      modelWearing: 'S',
      fitType: 'Slim'
    },
    careInstructions: [
      'Hand wash cold or delicate wool cycle in mesh bag',
      'Dry flat on towel — never hang while wet'
    ],
    colors: [
      { name: 'Espresso Charcoal', hex: '#383330' },
      { name: 'Onyx Black', hex: '#141416' },
      { name: 'Warm Sand', hex: '#D4C7B8' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inventory: {
      'Espresso Charcoal': { S: 16, M: 24, L: 18, XL: 9, XXL: 0 },
      'Onyx Black': { S: 18, M: 28, L: 20, XL: 10, XXL: 0 },
      'Warm Sand': { S: 10, M: 16, L: 12, XL: 5, XXL: 0 }
    },
    images: {
      front: womenKnitDressImg,
      back: womenKnitDressImg,
      side: womenKnitDressImg,
      detail: womenKnitDressImg,
      model: womenKnitDressImg
    },
    isNewArrival: true,
    isBestSeller: true,
    rating: 5.0,
    reviewCount: 27,
    createdAt: '2026-09-02'
  },
  {
    id: 'jiji-w-03',
    slug: 'jiji-women-high-waist-wide-trousers',
    name: 'jiji Fahion High-Waist Pleated Trousers',
    price: 99,
    originalPrice: 125,
    gender: 'women',
    category: 'Pants',
    description: 'Fluid high-waisted wide-leg trousers tailored from crisp cotton-linen gabardine. Double front pleats create a lengthening vertical line with all-day comfort.',
    details: [
      '65% combed cotton, 35% European linen breathable twill',
      'High-rise contoured waistband with concealed hook closure',
      'Deep double front pleats & full-length wide leg',
      'Twin side seam pockets with reinforced stitching'
    ],
    fitInfo: {
      modelHeight: '175 cm',
      modelWeight: '58 kg',
      modelWearing: 'S',
      fitType: 'Relaxed / Oversized'
    },
    careInstructions: [
      'Machine wash cold at 30°C inside out',
      'Steam lightly while damp for effortless drape'
    ],
    colors: [
      { name: 'Chalk Cream', hex: '#F3EFE6' },
      { name: 'Pitch Black', hex: '#121214' },
      { name: 'Warm Taupe', hex: '#8A7D71' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inventory: {
      'Chalk Cream': { S: 15, M: 24, L: 20, XL: 8, XXL: 0 },
      'Pitch Black': { S: 18, M: 26, L: 22, XL: 10, XXL: 0 },
      'Warm Taupe': { S: 10, M: 16, L: 14, XL: 6, XXL: 0 }
    },
    images: {
      front: womenWideTrouserImg,
      back: lookWomenImg,
      side: womenWideTrouserImg,
      detail: womenWideTrouserImg,
      model: lookWomenImg
    },
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 34,
    createdAt: '2026-09-01'
  },
  {
    id: 'jiji-w-04',
    slug: 'jiji-women-cropped-trench-jacket',
    name: 'jiji Fahion Cropped Belted Trench Jacket',
    price: 135,
    originalPrice: 169,
    gender: 'women',
    category: 'Jackets',
    description: 'A modern cropped interpretation of the timeless trench coat. Crafted in water-repellent dense cotton gabardine with wide storm lapels, adjustable cuff straps, and tonal waist belt.',
    details: [
      'Water-repellent 310 GSM combed cotton gabardine',
      'Double-breasted tortoiseshell button closure',
      'Removable waist tie belt & buttoned sleeve tabs',
      'Breathable striped poplin interior lining'
    ],
    fitInfo: {
      modelHeight: '174 cm',
      modelWeight: '58 kg',
      modelWearing: 'M',
      fitType: 'Regular'
    },
    careInstructions: [
      'Dry clean or spot wipe with cool damp cloth',
      'Steam press on low heat'
    ],
    colors: [
      { name: 'Olive Sage', hex: '#6F7B64' },
      { name: 'Sand Beige', hex: '#D1C7BD' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inventory: {
      'Olive Sage': { S: 11, M: 18, L: 15, XL: 6, XXL: 0 },
      'Sand Beige': { S: 9, M: 15, L: 12, XL: 5, XXL: 0 }
    },
    images: {
      front: womenCroppedTrenchImg,
      back: womenCroppedTrenchImg,
      side: womenCroppedTrenchImg,
      detail: womenCroppedTrenchImg,
      model: womenCroppedTrenchImg
    },
    isNewArrival: true,
    isBestSeller: false,
    rating: 4.9,
    reviewCount: 19,
    createdAt: '2026-09-03'
  },
  {
    id: 'jiji-w-05',
    slug: 'jiji-women-mediterranean-co-ord-set',
    name: 'jiji Fahion Atelier Linen Co-ord Set',
    price: 169,
    originalPrice: 210,
    gender: 'women',
    category: 'Dresses & Sets',
    description: 'Our signature two-piece tailored linen set pairing the relaxed single-breasted blazer with matching high-waisted pleated trousers for effortless Mediterranean poise.',
    details: [
      'Includes tailored Sand Camel blazer + matching wide-leg trouser',
      '100% breathable Tunisian-tailored linen-cotton weave',
      'Can be styled together or worn as separate wardrobe staples',
      'Signature jiji Fahion tonal horn hardware'
    ],
    fitInfo: {
      modelHeight: '175 cm',
      modelWeight: '59 kg',
      modelWearing: 'S',
      fitType: 'Regular'
    },
    careInstructions: [
      'Cold gentle wash or dry clean',
      'Hang dry and light steam'
    ],
    colors: [
      { name: 'Sand Camel', hex: '#C6A882' },
      { name: 'Chalk Cream', hex: '#EFECE6' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inventory: {
      'Sand Camel': { S: 10, M: 16, L: 14, XL: 6, XXL: 0 },
      'Chalk Cream': { S: 8, M: 12, L: 10, XL: 4, XXL: 0 }
    },
    images: {
      front: lookWomenImg,
      back: womenBlazerImg,
      side: womenWideTrouserImg,
      detail: womenBlazerImg,
      model: lookWomenImg
    },
    isNewArrival: true,
    isBestSeller: false,
    rating: 5.0,
    reviewCount: 16,
    createdAt: '2026-09-04'
  }
];

export const INITIAL_OUTFITS: OutfitLook[] = [
  {
    id: 'the-raqi-look-01',
    title: 'THE jiji Fahion LOOK: Men’s Urban Minimalist',
    tagline: 'Overshirt + Heavyweight Tee + Tailored Cargo',
    gender: 'men',
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    bundleDiscountPercent: 15, // Save 15% when ordering full outfit
    products: [
      { product: INITIAL_PRODUCTS[0], defaultColor: 'Pitch Black', defaultSize: 'L' },
      { product: INITIAL_PRODUCTS[1], defaultColor: 'Off White', defaultSize: 'L' },
      { product: INITIAL_PRODUCTS[2], defaultColor: 'Matte Charcoal', defaultSize: 'M' }
    ]
  },
  {
    id: 'the-jiji-women-look-01',
    title: 'THE jiji Fahion LOOK: Women’s Atelier Tailoring',
    tagline: 'Linen Blazer + Heavyweight Tee + Pleated Trousers',
    gender: 'women',
    heroImage: lookWomenImg,
    bundleDiscountPercent: 15,
    products: [
      { product: INITIAL_PRODUCTS[6], defaultColor: 'Sand Camel', defaultSize: 'S' },
      { product: INITIAL_PRODUCTS[1], defaultColor: 'Off White', defaultSize: 'S' },
      { product: INITIAL_PRODUCTS[8], defaultColor: 'Chalk Cream', defaultSize: 'S' }
    ]
  },
  {
    id: 'the-raqi-look-02',
    title: 'THE jiji Fahion LOOK: Modern Mediterranean',
    tagline: 'Zip Harrington + Boxy Waffle Knit + Pleated Trouser',
    gender: 'men',
    heroImage: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85',
    bundleDiscountPercent: 15,
    products: [
      { product: INITIAL_PRODUCTS[3], defaultColor: 'Midnight Black', defaultSize: 'L' },
      { product: INITIAL_PRODUCTS[4], defaultColor: 'Oatmeal Melange', defaultSize: 'M' },
      { product: INITIAL_PRODUCTS[5], defaultColor: 'Chalk White', defaultSize: 'L' }
    ]
  }
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-01',
    productId: 'raqi-01',
    author: 'Youssef B.',
    city: 'Tunis (La Marsa)',
    rating: 5,
    date: '2 days ago',
    title: 'Unbelievable fabric weight & crisp fit',
    comment: 'Franchement la qualité est au niveau des marques de luxe européennes. Le coton est épais, les boutons en corne et la coupe boxy tombent impeccablement. Livré en 24h à La Marsa avec paiement à la livraison.',
    verifiedPurchase: true,
    sizeBought: 'L',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-02',
    productId: 'raqi-01',
    author: 'Mohamed Ali K.',
    city: 'Sousse',
    rating: 5,
    date: '5 days ago',
    title: 'Top service et le Size Assistant ne se trompe pas',
    comment: 'J’ai utilisé le bouton Find My Size (178cm / 75kg => Taille L recommandée). Elle me va pile comme il faut. Le livreur était ponctuel et j’ai pu vérifier le colis.',
    verifiedPurchase: true,
    sizeBought: 'L',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-03',
    productId: 'raqi-01',
    author: 'Fares M.',
    city: 'Sfax',
    rating: 5,
    date: '1 week ago',
    title: 'Stylé et polyvalent',
    comment: 'Porté fermé comme chemise ou ouvert avec le t-shirt blanc jiji Fahion, c’est le combo parfait. Bravo jiji Fahion pour le professionnalisme tunisien.',
    verifiedPurchase: true,
    sizeBought: 'XL',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-04',
    productId: 'raqi-02',
    author: 'Karim D.',
    city: 'Bizerte',
    rating: 5,
    date: '3 days ago',
    title: 'Le col épais ne bouge pas au lavage',
    comment: 'Enfin un t-shirt en Tunisie avec un col épais qui ne se déforme pas. 260 GSM réel. Je vais commander les autres couleurs.',
    verifiedPurchase: true,
    sizeBought: 'M',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-05',
    productId: 'raqi-03',
    author: 'Anis T.',
    city: 'Nabeul',
    rating: 5,
    date: '1 week ago',
    title: 'Cargo élégant sans poches gonflées',
    comment: 'La coupe est très propre, élégante pour le travail ou les sorties du weekend. Poches plates discrètes.',
    verifiedPurchase: true,
    sizeBought: 'M',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-06',
    productId: 'jiji-w-01',
    author: 'Sarra M.',
    city: 'Tunis (Les Berges du Lac)',
    rating: 5,
    date: '1 day ago',
    title: 'Magnifique coupe et lin respirant',
    comment: 'Le blazer tombe parfaitement sans être trop rigide. Très chic au bureau comme en sortie. Livraison en 24h avec paiement à la réception.',
    verifiedPurchase: true,
    sizeBought: 'S',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-07',
    productId: 'jiji-w-02',
    author: 'Ines K.',
    city: 'Sousse',
    rating: 5,
    date: '3 days ago',
    title: 'Tissu épais qui gaine sans marquer',
    comment: 'La robe en maille côtelée est d’une qualité incroyable, épaisse et super confortable. Merci jiji Fahion !',
    verifiedPurchase: true,
    sizeBought: 'M',
    fitFeedback: 'True to Size',
    status: 'approved'
  },
  {
    id: 'rev-08',
    productId: 'jiji-w-03',
    author: 'Meriem B.',
    city: 'Nabeul',
    rating: 5,
    date: '4 days ago',
    title: 'Pantalon taille haute parfait',
    comment: 'Enfin un pantalon large avec de vraies poches et un tombé impeccable en lin-coton. Reçu le lendemain à Nabeul.',
    verifiedPurchase: true,
    sizeBought: 'S',
    fitFeedback: 'True to Size',
    status: 'approved'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1048',
    orderNumber: 'JIJI-1048',
    createdAt: '2026-09-02T08:30:00Z',
    customer: {
      fullName: 'Yassine Mansour',
      phone: '+216 55 892 410',
      governorate: 'Tunis',
      city: 'La Marsa',
      address: 'Avenue Habib Bourguiba, Résidence Les Palmiers Appt 4B',
      notes: 'Sonner à l’interphone Mansour ou m’appeler avant passage.',
      whatsappOptIn: true
    },
    items: [
      {
        productId: 'raqi-01',
        productName: 'jiji Fahion Essential Overshirt',
        color: 'Pitch Black',
        size: 'L',
        quantity: 1,
        price: 89,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'
      },
      {
        productId: 'raqi-02',
        productName: 'jiji Fahion Heavyweight Boxy Tee',
        color: 'Off White',
        size: 'L',
        quantity: 1,
        price: 49,
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 138,
    deliveryFee: 7,
    discount: 0,
    total: 145,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'NEW',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-09-02T08:30:00Z', note: 'Customer placed COD order via Mobile Web' }
    ],
    trafficSource: 'Meta Ads'
  },
  {
    id: 'ord-1047',
    orderNumber: 'JIJI-1047',
    createdAt: '2026-09-01T17:15:00Z',
    customer: {
      fullName: 'Sami Gharbi',
      phone: '+216 98 440 219',
      governorate: 'Sousse',
      city: 'Hammam Sousse',
      address: 'Rue Ibn Khaldoun, Près de la clinique Les Oliviers',
      notes: 'Livraison l’après-midi après 14h SVP.',
      whatsappOptIn: true
    },
    items: [
      {
        productId: 'raqi-01',
        productName: 'jiji Fahion Essential Overshirt',
        color: 'Olive Drab',
        size: 'M',
        quantity: 1,
        price: 89,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 89,
    deliveryFee: 7,
    discount: 0,
    total: 96,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'CONFIRMED',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-09-01T17:15:00Z' },
      { status: 'CONFIRMED', timestamp: '2026-09-01T17:45:00Z', note: 'Confirmed by phone with customer.' }
    ],
    trafficSource: 'TikTok'
  },
  {
    id: 'ord-1046',
    orderNumber: 'JIJI-1046',
    createdAt: '2026-09-01T14:20:00Z',
    customer: {
      fullName: 'Mehdi Ben Romdhane',
      phone: '+216 22 710 933',
      governorate: 'Sfax',
      city: 'Sfax Ville',
      address: 'Route de Téniour km 2.5',
      whatsappOptIn: true
    },
    items: [
      {
        productId: 'raqi-03',
        productName: 'jiji Fahion Minimalist Tailored Cargo',
        color: 'Matte Charcoal',
        size: 'L',
        quantity: 1,
        price: 95,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=300&q=80'
      },
      {
        productId: 'raqi-02',
        productName: 'jiji Fahion Heavyweight Boxy Tee',
        color: 'Onyx Black',
        size: 'L',
        quantity: 2,
        price: 49,
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 193,
    deliveryFee: 0, // Free delivery over 150 DT
    discount: 10,
    total: 183,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'PREPARING',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-09-01T14:20:00Z' },
      { status: 'CONFIRMED', timestamp: '2026-09-01T14:35:00Z' },
      { status: 'PREPARING', timestamp: '2026-09-01T16:00:00Z', note: 'Packaged and dispatched to Express Courier hub' }
    ],
    trafficSource: 'Instagram'
  },
  {
    id: 'ord-1045',
    orderNumber: 'JIJI-1045',
    createdAt: '2026-08-31T11:10:00Z',
    customer: {
      fullName: 'Karim Bouazizi',
      phone: '+216 52 300 811',
      governorate: 'Bizerte',
      city: 'Bizerte Centre',
      address: 'Corniche de Bizerte, Imm Marina Appt 12'
    },
    items: [
      {
        productId: 'raqi-04',
        productName: 'jiji Fahion Minimal Zip Harrington Jacket',
        color: 'Midnight Black',
        size: 'XL',
        quantity: 1,
        price: 139,
        image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 139,
    deliveryFee: 7,
    discount: 0,
    total: 146,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'SHIPPED',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-08-31T11:10:00Z' },
      { status: 'CONFIRMED', timestamp: '2026-08-31T11:30:00Z' },
      { status: 'SHIPPED', timestamp: '2026-09-01T09:00:00Z', note: 'Tracking #EXP-TN-99201' }
    ],
    trafficSource: 'Meta Ads'
  },
  {
    id: 'ord-1044',
    orderNumber: 'JIJI-1044',
    createdAt: '2026-08-30T16:00:00Z',
    customer: {
      fullName: 'Hamza Trabelsi',
      phone: '+216 97 125 604',
      governorate: 'Nabeul',
      city: 'Hammamet',
      address: 'Zone Touristique Hammamet Sud'
    },
    items: [
      {
        productId: 'raqi-01',
        productName: 'jiji Fahion Essential Overshirt',
        color: 'Sand Beige',
        size: 'M',
        quantity: 1,
        price: 89,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'
      },
      {
        productId: 'raqi-03',
        productName: 'jiji Fahion Minimalist Tailored Cargo',
        color: 'Desert Dune',
        size: 'M',
        quantity: 1,
        price: 95,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 184,
    deliveryFee: 0,
    discount: 18.4,
    total: 165.6,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'DELIVERED',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-08-30T16:00:00Z' },
      { status: 'CONFIRMED', timestamp: '2026-08-30T16:20:00Z' },
      { status: 'SHIPPED', timestamp: '2026-08-31T09:00:00Z' },
      { status: 'DELIVERED', timestamp: '2026-09-01T15:30:00Z', note: 'Cash collected: 165.6 DT' }
    ],
    trafficSource: 'Direct'
  },
  {
    id: 'ord-1043',
    orderNumber: 'JIJI-1043',
    createdAt: '2026-08-29T19:40:00Z',
    customer: {
      fullName: 'Oussama Riahi',
      phone: '+216 29 881 200',
      governorate: 'Monastir',
      city: 'Monastir',
      address: 'Boulevard de la République'
    },
    items: [
      {
        productId: 'raqi-05',
        productName: 'jiji Fahion Heavy Waffle Knit Sweater',
        color: 'Charcoal Black',
        size: 'L',
        quantity: 1,
        price: 79,
        image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=300&q=80'
      }
    ],
    subtotal: 79,
    deliveryFee: 7,
    discount: 0,
    total: 86,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'UNREACHABLE',
    statusHistory: [
      { status: 'NEW', timestamp: '2026-08-29T19:40:00Z' },
      { status: 'UNREACHABLE', timestamp: '2026-08-30T11:00:00Z', note: '3 calls with no response, sent WhatsApp alert' }
    ],
    trafficSource: 'TikTok'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-01',
    name: 'Yassine Mansour',
    phone: '+216 55 892 410',
    governorate: 'Tunis',
    city: 'La Marsa',
    ordersCount: 2,
    totalSpent: 264,
    lastOrderDate: '2026-09-02',
    preferredSizes: ['L'],
    tier: 'Repeat',
    notes: 'Very responsive on WhatsApp. Prefers Overshirt & Tees.'
  },
  {
    id: 'cust-02',
    name: 'Mehdi Ben Romdhane',
    phone: '+216 22 710 933',
    governorate: 'Sfax',
    city: 'Sfax Ville',
    ordersCount: 3,
    totalSpent: 420,
    lastOrderDate: '2026-09-01',
    preferredSizes: ['L', 'XL'],
    tier: 'VIP',
    notes: 'Always orders 2+ items. High AOV.'
  },
  {
    id: 'cust-03',
    name: 'Sami Gharbi',
    phone: '+216 98 440 219',
    governorate: 'Sousse',
    city: 'Hammam Sousse',
    ordersCount: 1,
    totalSpent: 96,
    lastOrderDate: '2026-09-01',
    preferredSizes: ['M'],
    tier: 'First-time',
    notes: 'Discovered via TikTok ad.'
  },
  {
    id: 'cust-04',
    name: 'Hamza Trabelsi',
    phone: '+216 97 125 604',
    governorate: 'Nabeul',
    city: 'Hammamet',
    ordersCount: 4,
    totalSpent: 590,
    lastOrderDate: '2026-08-30',
    preferredSizes: ['M'],
    tier: 'VIP',
    notes: 'Brand ambassador candidate.'
  },
  {
    id: 'cust-05',
    name: 'Oussama Riahi',
    phone: '+216 29 881 200',
    governorate: 'Monastir',
    city: 'Monastir',
    ordersCount: 1,
    totalSpent: 0,
    lastOrderDate: '2026-08-29',
    preferredSizes: ['L'],
    tier: 'High-return Risk',
    notes: 'Unreachable on phone after submitting order.'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'JIJI10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 80,
    isActive: true,
    usageCount: 24
  },
  {
    code: 'WELCOME5',
    discountType: 'fixed',
    discountValue: 5,
    minOrderAmount: 50,
    isActive: true,
    usageCount: 41
  },
  {
    code: 'LOOK15',
    discountType: 'percentage',
    discountValue: 15,
    minOrderAmount: 150,
    isActive: true,
    usageCount: 12
  }
];

export const INITIAL_ANALYTICS: AnalyticsMetrics = {
  visitorsToday: 1420,
  mobilePercentage: 86,
  desktopPercentage: 14,
  trafficSources: [
    { source: 'Meta Ads (Instagram & FB)', visitors: 780, percentage: 55 },
    { source: 'TikTok Ads & Organic', visitors: 370, percentage: 26 },
    { source: 'Direct / Word of mouth', visitors: 170, percentage: 12 },
    { source: 'Organic Search', visitors: 100, percentage: 7 }
  ],
  funnel: {
    visitors: 1420,
    productViews: 960,
    addToCart: 280,
    checkoutStarted: 190,
    ordersPlaced: 120,
    ordersConfirmed: 98,
    ordersDelivered: 86
  },
  financials: {
    grossRevenue: 13420, // DT
    confirmedRevenue: 10960, // DT
    deliveredRevenue: 9630, // DT
    averageOrderValue: 111.8, // DT
    avgProductCost: 38.0, // DT per order
    avgPackagingCost: 4.5, // DT per order
    avgDeliveryFeeCost: 7.0, // DT
    avgAdSpendPerOrder: 18.0, // DT
    avgReturnCost: 3.5 // DT
  }
};
