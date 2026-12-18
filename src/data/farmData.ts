export type WeightOption = '500g' | '1kg';

export interface PurityHighlight {
  id: string;
  title: string;
  description: string;
}

export interface ProductVariant {
  weight: WeightOption;
  priceInr: number;
}

export interface HoneyProduct {
  id: string;
  name: string;
  subtitle: string;
  floralOrigin: string;
  description: string;
  image: string;
  imageAlt: string;
  variants: ProductVariant[];
  isBulkSpecial?: boolean;
  bulkNote?: string;
}

export interface PurityStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  roleOrContext: string;
  location: string;
  productOrdered: string;
}

export const FARM_CONFIG = {
  brandName: 'S.P. Sandhu Honey Bee Farm',
  whatsappNumberE164: '916280188322',
  displayPhone: '+91 62801 88322',
  location: 'Seasonal Apiaries Across Punjab, India',
  businessHours: 'Monday – Saturday, 8:00 AM – 7:00 PM IST',
  instagramHandle: '@sp.sandhu_',
  instagramUrl: 'https://www.instagram.com/sp.sandhu_/',
  heroImage: '/src/assets/images/hero_apiary_honey_dipper_1797521203545.jpg',
  aboutFarmImage: '/src/assets/images/about_punjab_beekeeper_1797521203162.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${FARM_CONFIG.whatsappNumberE164}?text=${encodeURIComponent(message)}`;
}

export const TRUST_HIGHLIGHTS = [
  {
    id: 'pure-raw',
    title: '100% Pure & Raw',
    detail: 'Unpasteurized and micro-filtration free',
  },
  {
    id: 'direct-farm',
    title: 'Direct from Bee Farm',
    detail: 'Sourced straight from Punjab apiaries',
  },
  {
    id: 'zero-sugar',
    title: 'Zero Added Sugar or Chemicals',
    detail: 'No corn syrup, antibiotics, or preservatives',
  },
  {
    id: 'antioxidants',
    title: 'Rich in Natural Antioxidants',
    detail: 'Retains active enzymes, bee pollen, and minerals',
  },
] as const;

export const PURITY_FOCUS = {
  eyebrow: '100% Pure & Unprocessed · Direct From Our Hives',
  title: 'Uncompromising Purity. Rich, Authentic Raw Honey.',
  lead: 'Sourced directly from our hives with zero additives, syrups, or preservatives. Unlike commercial alternatives that heat and strip away natural nutrients, we never compromise on quality—so you experience the rich, authentic taste of raw honey in every spoonful.',
  highlights: [
    {
      id: 'unprocessed',
      title: '100% Pure & Unprocessed',
      description:
        'Cold-extracted directly from capped combs—never flash-heated, pasteurized, or ultra-filtered.',
    },
    {
      id: 'direct-hives',
      title: 'Direct from Our Hives',
      description:
        'Harvested straight from our supervised Punjab apiaries with complete traceability from hive to jar.',
    },
    {
      id: 'no-additives',
      title: 'No Additives or Syrups',
      description:
        'Zero added sugar, corn syrup, artificial flavors, or chemical preservatives—ever.',
    },
    {
      id: 'authentic-taste',
      title: 'Never Compromise on Quality',
      description:
        'Unlike commercial alternatives, every jar retains live enzymes, natural pollen, and true wildflower taste.',
    },
  ] as PurityHighlight[],
  guaranteeNote: 'Packed fresh in food-grade glass jars · 500g (₹400) & 1kg (₹600)',
} as const;

const HONEY_VARIANTS: ProductVariant[] = [
  { weight: '500g', priceInr: 400 },
  { weight: '1kg', priceInr: 600 },
];

export const HONEY_PRODUCTS: HoneyProduct[] = [
  {
    id: 'raw-multifloral',
    name: 'Raw Multifloral Honey (Wildflower)',
    subtitle: 'Seasonal Blossom Harvest',
    floralOrigin: 'Wildflowers & Orchard Clover',
    description:
      'Rich amber wildflower honey with warm floral depth and balanced sweetness. Harvested across pesticide-free meadow edges and orchard blooms.',
    image: '/src/assets/images/product_multifloral_honey_1797521199516.jpg',
    imageAlt: 'Clear glass jar of Raw Multifloral Wildflower Honey with brushed brass lid and wooden dipper',
    variants: HONEY_VARIANTS,
  },
];

export const PURITY_STEPS: PurityStep[] = [
  {
    number: '01',
    title: 'Ethical Harvesting',
    summary: 'Bees collect nectar naturally from seasonal blooms.',
    detail:
      'Our wooden hives migrate respectfully with Punjab’s blooming calendar—never forced with artificial sugar syrup feeding during harvest months, always leaving ample honey stores for the colony.',
  },
  {
    number: '02',
    title: 'Cold-Extracted & Unheated',
    summary: 'Preserves natural enzymes and pollen.',
    detail:
      'Each capped honeycomb frame is spun gently at ambient temperature using stainless-steel extractors. Zero boiling or ultra-fine heating ensures delicate aroma, antioxidants, and live enzymes stay intact.',
  },
  {
    number: '03',
    title: 'Hygienically Packed',
    summary: 'Sealed in clean glass jars without processing.',
    detail:
      'After coarse gravity settling to remove stray wax flecks, honey is poured straight into sterilized food-grade glass jars and sealed at our farm—never blended with imported syrups.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'harpreet-gill',
    quote:
      'Ordered 2 kg of Sarso Honey after tasting a sample at a relative’s home. The creamy crystallized texture melts naturally on warm rotis and toast, and the parcel reached Chandigarh within two days.',
    author: 'Harpreet Kaur Gill',
    roleOrContext: 'Home Baker & Family Customer',
    location: 'Chandigarh',
    productOrdered: 'Mustard Flower Honey (1kg)',
  },
  {
    id: 'rajesh-mehta',
    quote:
      'My parents prefer raw, unheated honey for their morning ginger infusion. S.P. Sandhu’s Eucalyptus Honey has an unmistakably clean herbal finish with none of the sugary throat sting found in commercial jars.',
    author: 'Dr. Rajesh Mehta',
    roleOrContext: 'Ayurvedic Practitioner',
    location: 'Jalandhar, Punjab',
    productOrdered: 'Eucalyptus Honey (500g)',
  },
  {
    id: 'simran-bains',
    quote:
      'We booked 60 custom-packed 250g Multifloral jars for our sister’s wedding favors. Every glass jar arrived spotless, leak-free, and guests kept asking where the thick wildflower honey came from.',
    author: 'Simranjit Singh Bains',
    roleOrContext: 'Wedding Hamper Bulk Buyer',
    location: 'Ludhiana, Punjab',
    productOrdered: 'Raw Multifloral Honey (Bulk)',
  },
];
