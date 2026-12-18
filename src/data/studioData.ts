export type RouteView = 'home' | 'services' | 'academy';

export interface HomeServiceCard {
  id: string;
  title: string;
  description: string;
  icon: 'scissors' | 'spa' | 'droplets' | 'sparkles' | 'brush' | 'gem' | 'celebration' | 'draping';
  enquireText: string;
}

export interface ServiceMenuItem {
  id: string;
  category: 'hair' | 'skin' | 'bridal' | 'grooming';
  title: string;
  description: string;
  price: string;
  duration: string;
  ctaLabel: 'Book Slot' | 'Reserve Date';
  variant?: 'default' | 'blush' | 'charcoal';
}

export interface ServiceCategoryGroup {
  id: 'hair' | 'skin' | 'bridal' | 'grooming';
  title: string;
  countLabel: string;
  icon: 'scissors' | 'droplets' | 'brush' | 'sparkles';
  columns: 2 | 3;
}

export interface CourseModule {
  period: string;
  title: string;
  description: string;
}

export interface AcademyCourse {
  id: 'pro' | 'self' | 'hair';
  tabLabel: string;
  kicker: string;
  title: string;
  duration: string;
  batchSize?: string;
  certification: string;
  feeLabel: string;
  fee: string;
  modules: CourseModule[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc?: string;
  alt: string;
  lookbookMotif?: 'hair-spa' | 'party-draping';
  startingPrice: string;
  duration: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  service: string;
}

export const STUDIO_INFO = {
  brand: 'THE BLUSH',
  subtitle: 'Salon & Makeup Academy by Aditi',
  address: 'Taki Rd, beside Bijoya Cinema Hall, Champadali More, Barasat, Kolkata - 700124',
  landmark: 'Champadali More, Barasat',
  landmarkSub: 'Beside Bijoya Cinema Hall · Taki Road',
  phoneDisplay: '099038 85460',
  phoneHref: 'tel:+919903885460',
  whatsappNumber: '919903885460',
  hours: 'Mon–Sat: 10 AM – 9 PM',
  mapsUrl:
    'https://maps.google.com/?q=The+Blush+Salon+%26+Makeup+Academy+Taki+Rd+Champadali+More+Barasat+Kolkata+700124',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HOME_SALON_SERVICES: HomeServiceCard[] = [
  {
    id: 'haircut-styling',
    title: 'Haircut & Styling',
    description: 'Precision unisex cuts, layers, and voluminous blow-dry finishes tailored to your face.',
    icon: 'scissors',
    enquireText: 'Hi Aditi, I want to enquire about Haircut & Styling.',
  },
  {
    id: 'hair-spa-treatments',
    title: 'Hair Spa & Treatments',
    description: 'Deep-nourishing keratin, smoothing, and restorative scalp therapy for silky shine.',
    icon: 'spa',
    enquireText: 'Hi Aditi, I want to enquire about Hair Spa & Treatments.',
  },
  {
    id: 'hydra-facial-skincare',
    title: 'Hydra Facial & Skincare',
    description: 'Painless, ultra-hygienic multi-step hydration for instant glass-skin radiance.',
    icon: 'droplets',
    enquireText: 'Hi Aditi, I want to enquire about Hydra Facial & Skincare.',
  },
  {
    id: 'waxing-grooming',
    title: 'Waxing & Grooming',
    description: 'Gentle Rica waxing, threading, manicure, and pedicure in a spotless studio.',
    icon: 'sparkles',
    enquireText: 'Hi Aditi, I want to enquire about Waxing & Grooming.',
  },
];

export const HOME_BRIDAL_SERVICES: HomeServiceCard[] = [
  {
    id: 'hd-airbrush-bridal',
    title: 'HD & Airbrush Bridal Makeup',
    description: 'Long-wear, sweat-resistant bridal artistry crafted for traditional and modern brides.',
    icon: 'brush',
    enquireText: 'Hi Aditi, I want to enquire about HD & Airbrush Bridal Makeup.',
  },
  {
    id: 'reception-engagement',
    title: 'Reception & Engagement Looks',
    description: 'Soft-glam shimmer, sculpted contours, and camera-ready evening elegance.',
    icon: 'gem',
    enquireText: 'Hi Aditi, I want to enquire about Reception & Engagement Looks.',
  },
  {
    id: 'party-makeover',
    title: 'Party Makeover',
    description: 'Dewy skin prep and customized glam for wedding guests and festive evenings.',
    icon: 'celebration',
    enquireText: 'Hi Aditi, I want to enquire about Party Makeover.',
  },
  {
    id: 'draping-hair-styling',
    title: 'Draping & Hair Styling',
    description: 'Crisp Banarasi saree draping, floral gajra buns, and statement waves.',
    icon: 'draping',
    enquireText: 'Hi Aditi, I want to enquire about Draping & Hair Styling.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  { id: 'hair', title: 'Hair & Spa', countLabel: '4 Services', icon: 'scissors', columns: 2 },
  { id: 'skin', title: 'Skin & Hydra Facial', countLabel: '4 Services', icon: 'droplets', columns: 2 },
  { id: 'bridal', title: 'Bridal & Party Makeup', countLabel: '4 Packages', icon: 'brush', columns: 2 },
  { id: 'grooming', title: 'Waxing & Grooming', countLabel: '3 Services', icon: 'sparkles', columns: 3 },
];

export const SERVICE_MENU_ITEMS: ServiceMenuItem[] = [
  {
    id: 'precision-haircut',
    category: 'hair',
    title: 'Precision Haircut & Blow-Dry',
    description: 'Consultation, wash, tailored cut, and bouncy salon finish.',
    price: '₹599',
    duration: '45 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'deep-nourish-spa',
    category: 'hair',
    title: 'Deep Nourish Hair Spa',
    description: 'Repairing steam mask, relaxing scalp massage, and frizz control.',
    price: '₹1,199',
    duration: '60 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'keratin-smooth',
    category: 'hair',
    title: 'Keratin & Smooth Therapy',
    description: 'Formaldehyde-free protein infusion for long-lasting silky shine.',
    price: '₹3,999',
    duration: '150 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'global-colour-balayage',
    category: 'hair',
    title: 'Global Colour & Balayage',
    description: 'Ammonia-free rich pigment with bond-protecting gloss finish.',
    price: '₹2,999',
    duration: '120 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'signature-hydra-facial',
    category: 'skin',
    title: 'Signature Painless Hydra Facial',
    description: 'Multi-step vortex cleansing, gentle exfoliation, and hyaluronic glow.',
    price: '₹1,999',
    duration: '60 min',
    ctaLabel: 'Book Slot',
    variant: 'blush',
  },
  {
    id: 'korean-glass-skin',
    category: 'skin',
    title: 'Korean Glass-Skin Glow Ritual',
    description: 'Peptide ampoule infusion with ultrasonic lifting and LED therapy.',
    price: '₹2,499',
    duration: '75 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'detan-cleanup',
    category: 'skin',
    title: 'De-Tan & Brightening Cleanup',
    description: 'Gentle steam, blackhead extraction, and vitamin-C soothing mask.',
    price: '₹799',
    duration: '40 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'gold-collagen-facial',
    category: 'skin',
    title: 'Gold Collagen Bridal Facial',
    description: 'Pre-bridal firming massage and 24K luminous hydration pack.',
    price: '₹1,799',
    duration: '60 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'hd-bengali-bridal',
    category: 'bridal',
    title: 'HD Bengali Bridal Package',
    description: 'Includes HD skin-like base, kolka artistry, hair styling, and saree draping.',
    price: '₹12,999',
    duration: '210 min',
    ctaLabel: 'Reserve Date',
    variant: 'charcoal',
  },
  {
    id: 'airbrush-luxury-bridal',
    category: 'bridal',
    title: 'Airbrush Luxury Bridal Package',
    description: 'Sweat-proof 16-hour airbrush finish, mink lashes, and full bridal styling.',
    price: '₹16,999',
    duration: '240 min',
    ctaLabel: 'Reserve Date',
  },
  {
    id: 'reception-engagement-glam',
    category: 'bridal',
    title: 'Reception & Engagement Glam',
    description: 'Soft shimmer eyes, sculpted glow, waves or bun, and outfit pinning.',
    price: '₹7,999',
    duration: '150 min',
    ctaLabel: 'Reserve Date',
  },
  {
    id: 'party-makeover-draping',
    category: 'bridal',
    title: 'Party Makeover & Draping',
    description: 'Dewy party makeup, hair styling, and crisp saree or lehenga draping.',
    price: '₹2,999',
    duration: '90 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'rica-wax',
    category: 'grooming',
    title: 'Full Arms & Legs Rica Wax',
    description: 'Low-temperature Italian liposoluble wax with soothing oil.',
    price: '₹899',
    duration: '45 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'spa-mani-pedi',
    category: 'grooming',
    title: 'Spa Manicure & Pedicure',
    description: 'Cuticle care, sea-salt scrub, heel smoothing, and polish.',
    price: '₹1,299',
    duration: '75 min',
    ctaLabel: 'Book Slot',
  },
  {
    id: 'eyebrow-upper-lip',
    category: 'grooming',
    title: 'Eyebrow & Upper Lip',
    description: 'Clean organic cotton threading with calming rosewater gel.',
    price: '₹120',
    duration: '15 min',
    ctaLabel: 'Book Slot',
  },
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'pro',
    tabLabel: 'Pro Bridal Diploma',
    kicker: 'FLAGSHIP CAREER PROGRAM',
    title: 'Pro Bridal & HD Artistry Diploma',
    duration: '6 Weeks (Mon–Fri)',
    batchSize: 'Max 8 Students',
    certification: 'ISO Certificate',
    feeLabel: 'Course Fee',
    fee: '₹24,999',
    modules: [
      {
        period: 'WEEK 1–2',
        title: 'Skin Science & Color Theory',
        description:
          'Undertone analysis, Indian skin prep, colour correction, brush hygiene, and seamless foundation matching.',
      },
      {
        period: 'WEEK 3–4',
        title: 'HD, Airbrush & Eye Artistry',
        description:
          'Cut-crease, halo eyes, smokey glam, waterproof airbrush technique, and long-wear setting.',
      },
      {
        period: 'WEEK 5',
        title: 'Bengali Bridal & Reception Looks',
        description:
          'Traditional Bengali kolka artistry, sindoor & mukut placement, reception shimmer, and saree draping.',
      },
      {
        period: 'WEEK 6',
        title: 'Live Portfolio & Business Launch',
        description:
          'Professional model photoshoot, Instagram reel lighting, client pricing, and graduation certification.',
      },
    ],
  },
  {
    id: 'self',
    tabLabel: 'Self-Grooming',
    kicker: 'PERSONAL CONFIDENCE WORKSHOP',
    title: 'Self-Grooming & Party Makeup',
    duration: '5 Days (2 hrs/day)',
    certification: 'Certificate Included',
    feeLabel: 'Workshop Fee',
    fee: '₹4,999',
    modules: [
      {
        period: 'DAY 1–2',
        title: 'Everyday Skincare & No-Makeup Base',
        description:
          'Build your personal vanity kit, daily SPF layering, and 10-minute office/college glow routine.',
      },
      {
        period: 'DAY 3–5',
        title: 'Festive Eyes, Lips & Quick Hair',
        description:
          'Smudge-proof kohl, soft shimmer party eyes, bold lip precision, and effortless blow-dry waves.',
      },
    ],
  },
  {
    id: 'hair',
    tabLabel: 'Hair & Draping',
    kicker: 'SPECIALIST ADD-ON MODULE',
    title: 'Bridal Hair Styling & Saree Draping',
    duration: '2 Weeks',
    certification: 'Certificate Included',
    feeLabel: 'Module Fee',
    fee: '₹9,999',
    modules: [
      {
        period: 'WEEK 1',
        title: 'Modern Buns, Braids & Gajra',
        description:
          'Textured messy buns, Hollywood waves, floral gajra pinning, and hair extension blending.',
      },
      {
        period: 'WEEK 2',
        title: 'Banarasi & Lehenga Draping',
        description:
          'Crisp box-folding, Bengali aatpoure, and double-dupatta lehenga pinning techniques.',
      },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'bengali-bridal',
    title: 'Bengali Bridal Artistry',
    category: 'Bridal Signature',
    caption: 'Luminous skin-like HD base with hand-painted white and red kolka artistry.',
    imageSrc: '/src/assets/images/gallery_bridal_makeup_1797435107025.jpg',
    alt: 'Bengali bridal makeup transformation',
    startingPrice: '₹12,999',
    duration: '210 min',
  },
  {
    id: 'floral-bun',
    title: 'Floral Gajra Bridal Bun',
    category: 'Hair Artistry',
    caption: 'Textured braided low bun styled with fresh jasmine gajra and heirloom pins.',
    imageSrc: '/src/assets/images/gallery_hair_styling_1797435107368.jpg',
    alt: 'Bridal floral bun hair styling',
    startingPrice: '₹2,999',
    duration: '90 min',
  },
  {
    id: 'hydra-facial',
    title: 'Painless Hydra Facial',
    category: 'Skin Ritual',
    caption: 'Ultra-hygienic multi-step vortex hydration for instant glass-skin radiance.',
    imageSrc: '/src/assets/images/gallery_hydra_facial_1797435108140.jpg',
    alt: 'Hygienic hydra facial skincare treatment',
    startingPrice: '₹1,999',
    duration: '60 min',
  },
  {
    id: 'reception-glam',
    title: 'Evening Reception Glam',
    category: 'Reception Look',
    caption: 'Rose-gold shimmer eyes, sculpted cheekbones, and soft Hollywood waves.',
    imageSrc: '/src/assets/images/gallery_reception_look_1797435108276.jpg',
    alt: 'Evening reception glam makeup look',
    startingPrice: '₹7,999',
    duration: '150 min',
  },
  {
    id: 'hair-spa-keratin',
    title: 'Hair Spa & Keratin Finish',
    category: 'Hair Therapy',
    caption: 'Deep steam nourishment and formaldehyde-free protein gloss for silky shine.',
    imageSrc: '/src/assets/images/gallery_hair_spa_1797595942416.jpg',
    alt: 'Glossy hair spa and keratin finish',
    lookbookMotif: 'hair-spa',
    startingPrice: '₹1,199',
    duration: '60 min',
  },
  {
    id: 'party-makeover-look',
    title: 'Party Makeover & Draping',
    category: 'Festive & Guest',
    caption: 'Dewy long-wear party glam paired with crisp Banarasi or lehenga draping.',
    imageSrc: '/src/assets/images/gallery_party_makeover_1797595942806.jpg',
    alt: 'Modern party makeover styling',
    lookbookMotif: 'party-draping',
    startingPrice: '₹2,999',
    duration: '90 min',
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'sohini',
    quote:
      'Got my hydra facial done here—completely painless, super hygienic, and my skin felt fresh and glowing immediately without any redness.',
    author: 'Sohini Mukherjee',
    service: 'Hydra Facial',
  },
  {
    id: 'moumita',
    quote:
      'Their hair spa transformed my dry, frizzy hair into soft, manageable silk. Best unisex salon experience near Champadali More.',
    author: 'Moumita Dasgupta',
    service: 'Hair Spa',
  },
  {
    id: 'rituparna',
    quote:
      'Aditi di and her team gave me my dream bridal look within a very reasonable budget. Natural base, zero cakeyness, stayed intact all night!',
    author: 'Rituparna Sen',
    service: 'Bridal Makeup',
  },
];
