import type { Language } from '../context/LanguageContext';

export interface SiteTranslations {
  brandName: string;
  nav: {
    home: string;
    ourHoney: string;
    ourFarm: string;
    whyPureHoney: string;
    testimonials: string;
    contact: string;
    orderWhatsApp: string;
    openMenu: string;
    closeMenu: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    switchToLabel: string;
  };
  whatsappMessages: {
    navbarOrder: string;
    heroOrder: string;
    purityOrder: string;
    wholesaleOrder: string;
    floatingOrder: string;
    directContact: string;
    productOrder: (productName: string, weight: string, priceInr: number) => string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    exploreCta: string;
    whatsappCta: string;
    imageAlt: string;
    fallbackTitle: string;
    trustHighlights: Array<{
      id: 'pure-raw' | 'direct-farm' | 'zero-sugar' | 'antioxidants';
      title: string;
      detail: string;
    }>;
  };
  productsSection: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    orderButton: string;
    bulkOrderButton: string;
    weightAriaLabel: (name: string) => string;
    weightLabels: Record<'500g' | '1kg', string>;
    products: Record<
      string,
      {
        name: string;
        subtitle: string;
        floralOrigin: string;
        description: string;
        imageAlt: string;
      }
    >;
    purityFocus: {
      eyebrow: string;
      title: string;
      lead: string;
      guaranteeNote: string;
      askOrOrderButton: string;
      highlights: Array<{
        id: 'unprocessed' | 'direct-hives' | 'no-additives' | 'authentic-taste';
        title: string;
        description: string;
      }>;
    };
  };
  aboutFarm: {
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    imageAlt: string;
    fallbackTitle: string;
    pillars: Array<{
      label: string;
      value: string;
      note: string;
    }>;
  };
  purityProcess: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: Array<{
      number: '01' | '02' | '03';
      title: string;
      summary: string;
      detail: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    intro: string;
    starsAria: string;
    orderedLabel: string;
    items: Array<{
      id: string;
      quote: string;
      author: string;
      roleOrContext: string;
      location: string;
      productOrdered: string;
    }>;
  };
  bulkBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    cta: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    callLabel: string;
    whatsappChat: string;
    farmLocationLabel: string;
    farmLocationValue: string;
    businessHoursLabel: string;
    businessHoursValue: string;
    instagramLabel: string;
    formTitle: string;
    formSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    productInterestLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    dailyLimitNote: (remaining: number) => string;
    dailyLimitReached: string;
    bulkOption: string;
    giftingOption: string;
    validation: {
      nameRequired: string;
      phoneInvalid: string;
      messageRequired: string;
    };
    submitted: {
      title: string;
      subtitle: (name: string) => string;
      phoneLabel: string;
      interestLabel: string;
      messageLabel: string;
      sendWhatsApp: string;
      submitAnother: string;
      whatsAppHeader: string;
    };
  };
  footer: {
    rights: string;
  };
  floating: {
    ariaLabel: string;
    label: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    brandName: 'S.P. Sandhu Honey Bee Farm',
    nav: {
      home: 'Home',
      ourHoney: 'Our Honey',
      ourFarm: 'Our Farm',
      whyPureHoney: 'Why Pure Honey?',
      testimonials: 'Testimonials',
      contact: 'Contact',
      orderWhatsApp: 'Order on WhatsApp',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNavLabel: 'Primary Navigation',
      mobileNavLabel: 'Mobile Navigation',
      switchToLabel: 'ਪੰਜਾਬੀ',
    },
    whatsappMessages: {
      navbarOrder:
        'Hello S.P. Sandhu Honey Bee Farm! I would like to place an order for pure raw honey.',
      heroOrder:
        'Hello S.P. Sandhu Honey Bee Farm! I would like to know more and order raw honey.',
      purityOrder:
        'Hello S.P. Sandhu Honey Bee Farm! I would like to order 100% pure, unprocessed raw honey (500g / 1kg).',
      wholesaleOrder:
        'Hello S.P. Sandhu Honey Bee Farm! I would like wholesale pricing and bulk packaging details for honey orders.',
      floatingOrder:
        'Hello S.P. Sandhu Honey Bee Farm! I would like to order pure raw honey.',
      directContact:
        'Hello S.P. Sandhu Honey Bee Farm! I would like to connect regarding your raw honey products.',
      productOrder: (productName, weight, priceInr) =>
        `Hello S.P. Sandhu Honey Bee Farm! I would like to order ${productName} — ${weight} jar (₹${priceInr}).`,
    },
    hero: {
      eyebrow: 'Punjab Apiary Heritage · Cold-Extracted & Unfiltered',
      headline: 'Pure, Raw & Unprocessed Honey — Straight from Nature to Your Home.',
      subheadline:
        'Sustainably harvested at S.P. Sandhu Honey Bee Farm with zero added sugar, preservatives, or artificial flavoring.',
      exploreCta: 'Explore Our Honey',
      whatsappCta: 'Order via WhatsApp',
      imageAlt:
        'Golden raw honey dripping from a wooden dipper into a glass jar beside sunlit wooden apiary frames in Punjab',
      fallbackTitle: 'S.P. Sandhu Honey Bee Farm — Raw Apiary Harvest',
      trustHighlights: [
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
      ],
    },
    productsSection: {
      eyebrow: 'Our Harvest Collection',
      heading: '100% Pure, Unprocessed Raw Honey',
      subcopy:
        'Sourced directly from our hives with no additives. Choose your jar weight below to order fresh, unheated raw honey straight from our farm via WhatsApp.',
      orderButton: 'Order on WhatsApp',
      bulkOrderButton: 'Order or Inquire on WhatsApp',
      weightAriaLabel: (name) => `Select jar weight for ${name}`,
      weightLabels: {
        '500g': '500g',
        '1kg': '1kg',
      },
      products: {
        'raw-multifloral': {
          name: 'Raw Multifloral Honey (Wildflower)',
          subtitle: 'Seasonal Blossom Harvest',
          floralOrigin: 'Wildflowers & Orchard Clover',
          description:
            'Rich amber wildflower honey with warm floral depth and balanced sweetness. Harvested across pesticide-free meadow edges and orchard blooms.',
          imageAlt:
            'Clear glass jar of Raw Multifloral Wildflower Honey with brushed brass lid and wooden dipper',
        },
      },
      purityFocus: {
        eyebrow: '100% Pure & Unprocessed · Direct From Our Hives',
        title: 'Uncompromising Purity. Rich, Authentic Raw Honey.',
        lead: 'Sourced directly from our hives with zero additives, syrups, or preservatives. Unlike commercial alternatives that heat and strip away natural nutrients, we never compromise on quality—so you experience the rich, authentic taste of raw honey in every spoonful.',
        guaranteeNote: 'Packed fresh in food-grade glass jars · 500g (₹400) & 1kg (₹600)',
        askOrOrderButton: 'Ask or Order Directly',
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
        ],
      },
    },
    aboutFarm: {
      eyebrow: 'Our Farm & Heritage',
      heading: 'Rooted in Punjab’s Fields, Guided by Respect for the Hive',
      paragraph1:
        'At S.P. Sandhu Honey Bee Farm, beekeeping is more than honey extraction—it is a year-round commitment to healthy, thriving bee colonies. Our painted wooden hive boxes rest along flowering mustard fields, orchard edges, and eucalyptus groves across Punjab, away from heavy urban pollution.',
      paragraph2:
        'Instead of rushing harvests with artificial sugar feeds or high-heat pasteurization, we wait patiently until the bees seal each comb with natural wax. That unhurried rhythm lets us deliver thick, aromatic, unadulterated honey straight from our farm to your family’s kitchen.',
      imageAlt:
        'Sikh beekeeper at S.P. Sandhu Honey Bee Farm inspecting a honeycomb frame among lush green Punjab fields',
      fallbackTitle: 'S.P. Sandhu Honey Bee Farm — Punjab Apiaries',
      pillars: [
        {
          label: 'Colony Care',
          value: 'Ethical Apiary Stewardship',
          note: 'Hives are never smoked aggressively or stripped bare before winter.',
        },
        {
          label: 'Seasonal Migration',
          value: 'Punjab Floral Calendar',
          note: 'Colonies follow wildflower, mustard, and eucalyptus blooms naturally.',
        },
        {
          label: 'Family Table Standard',
          value: 'Zero Blending or Syrup',
          note: 'Every jar comes strictly from our own supervised wooden hive frames.',
        },
      ],
    },
    purityProcess: {
      eyebrow: 'Why Pure Honey Matters',
      heading: 'From Seasonal Bloom to Glass Jar in Three Unhurried Steps',
      intro:
        'Commercial supermarket honey is often flash-heated and ultra-filtered, stripping away natural pollen and enzymes. Our three-step harvest keeps every nutrient alive.',
      steps: [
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
      ],
    },
    testimonials: {
      eyebrow: 'Trusted by Families & Practitioners',
      heading: 'What Customers Notice in Every Spoonful',
      intro:
        'From thick texture and genuine floral aroma to reliable glass-jar delivery across Punjab and North India.',
      starsAria: '5 out of 5 stars',
      orderedLabel: 'Ordered',
      items: [
        {
          id: 'harpreet-gill',
          quote:
            'Ordered 2 kg of raw honey after tasting a sample at a relative’s home. The rich natural texture melts on warm rotis and toast, and the parcel reached Chandigarh within two days.',
          author: 'Harpreet Kaur Gill',
          roleOrContext: 'Home Baker & Family Customer',
          location: 'Chandigarh',
          productOrdered: 'Raw Multifloral Honey (1kg)',
        },
        {
          id: 'rajesh-mehta',
          quote:
            'My parents prefer raw, unheated honey for their morning ginger infusion. S.P. Sandhu’s honey has an unmistakably clean floral finish with none of the sugary throat sting found in commercial jars.',
          author: 'Dr. Rajesh Mehta',
          roleOrContext: 'Ayurvedic Practitioner',
          location: 'Jalandhar, Punjab',
          productOrdered: 'Raw Multifloral Honey (500g)',
        },
        {
          id: 'simran-bains',
          quote:
            'We booked custom-packed Multifloral jars for our sister’s wedding favors. Every glass jar arrived spotless, leak-free, and guests kept asking where the thick wildflower honey came from.',
          author: 'Simranjit Singh Bains',
          roleOrContext: 'Wedding Hamper Bulk Buyer',
          location: 'Ludhiana, Punjab',
          productOrdered: 'Raw Multifloral Honey (Bulk)',
        },
      ],
    },
    bulkBanner: {
      eyebrow: 'Wholesale, Gifting & Family Bulk Packs',
      heading: 'Planning Wedding Hampers, Festive Gifting, or Retail Stock?',
      description:
        'We supply retailers, organic grocers, corporate gift curators, and families buying 5kg+ tins or custom-labeled glass jars directly at farm-gate wholesale rates.',
      cta: 'Get Wholesale Pricing',
    },
    contact: {
      eyebrow: 'Direct Farm Contact',
      heading: 'Speak Directly With Our Apiary Team',
      intro:
        'Have questions about seasonal batches, doorstep delivery, or custom bulk packing? Call us or message on WhatsApp for fast confirmation.',
      callLabel: 'Call',
      whatsappChat: 'Chat on WhatsApp',
      farmLocationLabel: 'Farm Location',
      farmLocationValue: 'Seasonal Apiaries Across Punjab, India',
      businessHoursLabel: 'Business Hours',
      businessHoursValue: 'Monday – Saturday, 8:00 AM – 7:00 PM IST',
      instagramLabel: 'Instagram',
      formTitle: 'Send an Order or Bulk Inquiry',
      formSubtitle:
        'Fill in your details and we will respond promptly with batch availability and delivery timelines.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Gurpreet Singh',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. +91 62801 88322',
      productInterestLabel: 'Product Interest',
      messageLabel: 'Message & Quantity',
      messagePlaceholder:
        'Share preferred jar weights (500g, 1kg), delivery city, or bulk quantity...',
      submitButton: 'Submit Inquiry',
      dailyLimitNote: (remaining) =>
        remaining === 0
          ? 'Daily limit reached (2 of 2 forms submitted today). For urgent orders, please call or message us on WhatsApp directly.'
          : `Daily form limit: ${remaining} of 2 submissions remaining today.`,
      dailyLimitReached:
        'You have reached today’s limit of 2 form submissions. Please try again tomorrow or contact us on WhatsApp.',
      bulkOption: 'Bulk / Wholesale Order',
      giftingOption: 'Wedding / Festive Gift Hampers',
      validation: {
        nameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid 10-digit phone or WhatsApp number.',
        messageRequired: 'Please add a short note about your requirement.',
      },
      submitted: {
        title: 'Inquiry Ready to Send',
        subtitle: (name) =>
          `Thank you, ${name}. Your inquiry details are formatted below—tap below to open WhatsApp directly with our farm team.`,
        phoneLabel: 'Phone',
        interestLabel: 'Interest',
        messageLabel: 'Message',
        sendWhatsApp: 'Send via WhatsApp',
        submitAnother: 'Submit Another Inquiry',
        whatsAppHeader: 'Hello S.P. Sandhu Honey Bee Farm!',
      },
    },
    footer: {
      rights: '© 2026 S.P. Sandhu Honey Bee Farm. All Rights Reserved.',
    },
    floating: {
      ariaLabel: 'Chat and order on WhatsApp',
      label: 'WhatsApp Order',
    },
  },

  pa: {
    brandName: 'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ',
    nav: {
      home: 'ਮੁੱਖ ਪੰਨਾ',
      ourHoney: 'ਸਾਡਾ ਸ਼ਹਿਦ',
      ourFarm: 'ਸਾਡਾ ਫਾਰਮ',
      whyPureHoney: 'ਸ਼ੁੱਧ ਸ਼ਹਿਦ ਕਿਉਂ?',
      testimonials: 'ਗਾਹਕਾਂ ਦੀ ਰਾਏ',
      contact: 'ਸੰਪਰਕ',
      orderWhatsApp: 'ਵਟਸਐਪ ’ਤੇ ਆਰਡਰ',
      openMenu: 'ਮੇਨੂ ਖੋਲ੍ਹੋ',
      closeMenu: 'ਮੇਨੂ ਬੰਦ ਕਰੋ',
      primaryNavLabel: 'ਮੁੱਖ ਨੈਵੀਗੇਸ਼ਨ',
      mobileNavLabel: 'ਮੋਬਾਈਲ ਨੈਵੀਗੇਸ਼ਨ',
      switchToLabel: 'English',
    },
    whatsappMessages: {
      navbarOrder:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ ਸ਼ੁੱਧ ਕੱਚਾ ਸ਼ਹਿਦ ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।',
      heroOrder:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ ਤੁਹਾਡੇ ਸ਼ੁੱਧ ਕੱਚੇ ਸ਼ਹਿਦ ਬਾਰੇ ਜਾਣਕਾਰੀ ਅਤੇ ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।',
      purityOrder:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ 100% ਸ਼ੁੱਧ, ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ ਕੱਚਾ ਸ਼ਹਿਦ (500 ਗ੍ਰਾਮ / 1 ਕਿਲੋ) ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।',
      wholesaleOrder:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਨੂੰ ਸ਼ਹਿਦ ਦੇ ਥੋਕ ਰੇਟ ਅਤੇ ਬਲਕ ਪੈਕਿੰਗ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।',
      floatingOrder:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ ਸ਼ੁੱਧ ਕੱਚਾ ਸ਼ਹਿਦ ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।',
      directContact:
        'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ ਤੁਹਾਡੇ ਕੱਚੇ ਸ਼ਹਿਦ ਬਾਰੇ ਗੱਲ ਕਰਨੀ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।',
      productOrder: (productName, weight, priceInr) =>
        `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ! ਮੈਂ ${productName} — ${weight} ਜਾਰ (₹${priceInr}) ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।`,
    },
    hero: {
      eyebrow: 'ਪੰਜਾਬ ਮਧੂਮੱਖੀ ਫਾਰਮ ਵਿਰਾਸਤ · ਕੋਲਡ-ਐਕਸਟਰੈਕਟਡ ਅਤੇ ਅਣ-ਫਿਲਟਰਡ',
      headline: '100% ਸ਼ੁੱਧ, ਕੱਚਾ ਅਤੇ ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ ਸ਼ਹਿਦ — ਸਿੱਧਾ ਕੁਦਰਤ ਤੋਂ ਤੁਹਾਡੇ ਘਰ ਤੱਕ।',
      subheadline:
        'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ ’ਤੇ ਬਿਨਾਂ ਕਿਸੇ ਖੰਡ, ਪ੍ਰੀਜ਼ਰਵੇਟਿਵ ਜਾਂ ਬਨਾਵਟੀ ਸੁਆਦ ਦੇ ਕੁਦਰਤੀ ਢੰਗ ਨਾਲ ਤਿਆਰ ਕੀਤਾ ਸ਼ਹਿਦ।',
      exploreCta: 'ਸਾਡਾ ਸ਼ਹਿਦ ਦੇਖੋ',
      whatsappCta: 'ਵਟਸਐਪ ਰਾਹੀਂ ਆਰਡਰ',
      imageAlt:
        'ਪੰਜਾਬ ਦੇ ਧੁੱਪ ਵਾਲੇ ਮਧੂਮੱਖੀ ਫਾਰਮ ਦੇ ਫਰੇਮਾਂ ਕੋਲ ਲੱਕੜ ਦੇ ਡਿੱਪਰ ਤੋਂ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰ ਵਿੱਚ ਡਿੱਗਦਾ ਸੁਨਹਿਰੀ ਕੱਚਾ ਸ਼ਹਿਦ',
      fallbackTitle: 'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ — ਤਾਜ਼ਾ ਫਾਰਮ ਸ਼ਹਿਦ',
      trustHighlights: [
        {
          id: 'pure-raw',
          title: '100% ਸ਼ੁੱਧ ਅਤੇ ਕੱਚਾ',
          detail: 'ਬਿਨਾਂ ਗਰਮ ਕੀਤੇ ਅਤੇ ਬਿਨਾਂ ਬਾਰੀਕ ਫਿਲਟਰੇਸ਼ਨ ਦੇ',
        },
        {
          id: 'direct-farm',
          title: 'ਸਿੱਧਾ ਮਧੂਮੱਖੀ ਫਾਰਮ ਤੋਂ',
          detail: 'ਪੰਜਾਬ ਦੇ ਆਪਣੇ ਮਧੂਮੱਖੀ ਡੱਬਿਆਂ ਤੋਂ ਸਿੱਧੀ ਸਪਲਾਈ',
        },
        {
          id: 'zero-sugar',
          title: 'ਬਿਨਾਂ ਖੰਡ ਜਾਂ ਕੈਮੀਕਲ',
          detail: 'ਕੋਈ ਕੌਰਨ ਸਿਰਪ, ਐਂਟੀਬਾਇਓਟਿਕ ਜਾਂ ਮਿਲਾਵਟ ਨਹੀਂ',
        },
        {
          id: 'antioxidants',
          title: 'ਕੁਦਰਤੀ ਐਂਟੀਆਕਸੀਡੈਂਟਸ ਨਾਲ ਭਰਪੂਰ',
          detail: 'ਅਸਲੀ ਐਨਜ਼ਾਈਮ, ਪੋਲਨ ਅਤੇ ਖਣਿਜ ਤੱਤ ਸੁਰੱਖਿਅਤ',
        },
      ],
    },
    productsSection: {
      eyebrow: 'ਸਾਡਾ ਤਾਜ਼ਾ ਸ਼ਹਿਦ ਸੰਗ੍ਰਹਿ',
      heading: '100% ਸ਼ੁੱਧ, ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ ਕੱਚਾ ਸ਼ਹਿਦ',
      subcopy:
        'ਬਿਨਾਂ ਕਿਸੇ ਮਿਲਾਵਟ ਦੇ ਸਿੱਧਾ ਸਾਡੇ ਮਧੂਮੱਖੀ ਦੇ ਛੱਤਿਆਂ ਤੋਂ। ਵਟਸਐਪ ਰਾਹੀਂ ਫਾਰਮ ਤੋਂ ਤਾਜ਼ਾ, ਬਿਨਾਂ ਗਰਮ ਕੀਤਾ ਕੱਚਾ ਸ਼ਹਿਦ ਮੰਗਵਾਉਣ ਲਈ ਹੇਠਾਂ ਵਜ਼ਨ ਚੁਣੋ।',
      orderButton: 'ਵਟਸਐਪ ’ਤੇ ਆਰਡਰ ਕਰੋ',
      bulkOrderButton: 'ਵਟਸਐਪ ’ਤੇ ਆਰਡਰ ਜਾਂ ਪੁੱਛਗਿੱਛ',
      weightAriaLabel: (name) => `${name} ਲਈ ਜਾਰ ਦਾ ਵਜ਼ਨ ਚੁਣੋ`,
      weightLabels: {
        '500g': '500g (ਅੱਧਾ ਕਿਲੋ)',
        '1kg': '1kg (1 ਕਿਲੋ)',
      },
      products: {
        'raw-multifloral': {
          name: 'ਕੱਚਾ ਮਲਟੀਫਲੋਰਲ ਸ਼ਹਿਦ (ਜੰਗਲੀ ਫੁੱਲਾਂ ਦਾ)',
          subtitle: 'ਮੌਸਮੀ ਫੁੱਲਾਂ ਦੀ ਫ਼ਸਲ',
          floralOrigin: 'ਜੰਗਲੀ ਫੁੱਲ ਅਤੇ ਬਾਗ਼ਾਂ ਦੇ ਫੁੱਲ',
          description:
            'ਕੁਦਰਤੀ ਫੁੱਲਾਂ ਦੀ ਮਹਿਕ ਅਤੇ ਸੰਤੁਲਿਤ ਮਿਠਾਸ ਵਾਲਾ ਸੁਨਹਿਰੀ ਅੰਬਰ ਸ਼ਹਿਦ। ਕੀਟਨਾਸ਼ਕ-ਰਹਿਤ ਖੇਤਾਂ ਅਤੇ ਬਾਗ਼ਾਂ ਦੇ ਫੁੱਲਾਂ ਤੋਂ ਤਿਆਰ।',
          imageAlt:
            'ਲੱਕੜ ਦੇ ਡਿੱਪਰ ਅਤੇ ਪਿੱਤਲ ਦੇ ਢੱਕਣ ਵਾਲੇ ਸਾਫ਼ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰ ਵਿੱਚ ਕੱਚਾ ਮਲਟੀਫਲੋਰਲ ਸ਼ਹਿਦ',
        },
      },
      purityFocus: {
        eyebrow: '100% ਸ਼ੁੱਧ ਅਤੇ ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ · ਸਿੱਧਾ ਸਾਡੇ ਛੱਤਿਆਂ ਤੋਂ',
        title: 'ਸ਼ੁੱਧਤਾ ’ਤੇ ਕੋਈ ਸਮਝੌਤਾ ਨਹੀਂ। ਅਸਲੀ ਅਤੇ ਸੁਆਦੀ ਕੱਚਾ ਸ਼ਹਿਦ।',
        lead: 'ਬਿਨਾਂ ਕਿਸੇ ਮਿਲਾਵਟ, ਸਿਰਪ ਜਾਂ ਪ੍ਰੀਜ਼ਰਵੇਟਿਵ ਦੇ ਸਿੱਧਾ ਸਾਡੇ ਮਧੂਮੱਖੀ ਦੇ ਛੱਤਿਆਂ ਤੋਂ। ਬਾਜ਼ਾਰੂ ਸ਼ਹਿਦ ਵਾਂਗ ਅਸੀਂ ਗੁਣਵੱਤਾ ਨਾਲ ਕਦੇ ਸਮਝੌਤਾ ਨਹੀਂ ਕਰਦੇ — ਤਾਂ ਜੋ ਤੁਸੀਂ ਹਰ ਚਮਚ ਵਿੱਚ ਕੱਚੇ ਸ਼ਹਿਦ ਦੇ ਅਸਲੀ ਅਤੇ ਭਰਪੂਰ ਸੁਆਦ ਦਾ ਆਨੰਦ ਲੈ ਸਕੋ।',
        guaranteeNote: 'ਸਾਫ਼ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰਾਂ ਵਿੱਚ ਤਾਜ਼ੀ ਪੈਕਿੰਗ · 500g (₹400) ਅਤੇ 1kg (₹600)',
        askOrOrderButton: 'ਸਿੱਧਾ ਪੁੱਛੋ ਜਾਂ ਆਰਡਰ ਕਰੋ',
        highlights: [
          {
            id: 'unprocessed',
            title: '100% ਸ਼ੁੱਧ ਅਤੇ ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ',
            description:
              'ਸੀਲ ਕੀਤੇ ਛੱਤਿਆਂ ਤੋਂ ਠੰਢੇ ਤਰੀਕੇ ਨਾਲ ਕੱਢਿਆ ਗਿਆ — ਕਦੇ ਵੀ ਉਬਾਲਿਆ ਜਾਂ ਅਲਟਰਾ-ਫਿਲਟਰ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ।',
          },
          {
            id: 'direct-hives',
            title: 'ਸਿੱਧਾ ਸਾਡੇ ਛੱਤਿਆਂ ਤੋਂ',
            description:
              'ਬਿਨਾਂ ਕਿਸੇ ਵਿਚੋਲੇ ਦੇ ਪੰਜਾਬ ਵਿੱਚ ਸਾਡੀ ਨਿਗਰਾਨੀ ਹੇਠ ਮਧੂਮੱਖੀ ਫਾਰਮਾਂ ਤੋਂ ਸਿੱਧਾ ਤੁਹਾਡੇ ਤੱਕ।',
          },
          {
            id: 'no-additives',
            title: 'ਕੋਈ ਮਿਲਾਵਟ ਜਾਂ ਸਿਰਪ ਨਹੀਂ',
            description:
              'ਕਦੇ ਵੀ ਵਾਧੂ ਖੰਡ, ਕੌਰਨ ਸਿਰਪ, ਬਨਾਵਟੀ ਰੰਗ-ਖੁਸ਼ਬੂ ਜਾਂ ਕੈਮੀਕਲ ਪ੍ਰੀਜ਼ਰਵੇਟਿਵ ਨਹੀਂ ਪਾਇਆ ਜਾਂਦਾ।',
          },
          {
            id: 'authentic-taste',
            title: 'ਗੁਣਵੱਤਾ ਨਾਲ ਕੋਈ ਸਮਝੌਤਾ ਨਹੀਂ',
            description:
              'ਬਾਜ਼ਾਰੂ ਵਿਕਲਪਾਂ ਦੇ ਉਲਟ, ਹਰ ਜਾਰ ਵਿੱਚ ਕੁਦਰਤੀ ਐਨਜ਼ਾਈਮ, ਪੋਲਨ ਅਤੇ ਅਸਲੀ ਫੁੱਲਾਂ ਦਾ ਸੁਆਦ ਕਾਇਮ ਰਹਿੰਦਾ ਹੈ।',
          },
        ],
      },
    },
    aboutFarm: {
      eyebrow: 'ਸਾਡਾ ਫਾਰਮ ਅਤੇ ਵਿਰਾਸਤ',
      heading: 'ਪੰਜਾਬ ਦੇ ਖੇਤਾਂ ਨਾਲ ਜੁੜਿਆ, ਮਧੂਮੱਖੀਆਂ ਦੇ ਸਤਿਕਾਰ ’ਤੇ ਆਧਾਰਿਤ ਫਾਰਮ',
      paragraph1:
        'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ ’ਤੇ ਮਧੂਮੱਖੀ ਪਾਲਣ ਸਿਰਫ਼ ਸ਼ਹਿਦ ਕੱਢਣਾ ਨਹੀਂ — ਇਹ ਸਿਹਤਮੰਦ ਮਧੂਮੱਖੀ ਪਰਿਵਾਰਾਂ ਦੀ ਸਾਰਾ ਸਾਲ ਸੰਭਾਲ ਕਰਨ ਦੀ ਵਚਨਬੱਧਤਾ ਹੈ। ਸਾਡੇ ਲੱਕੜ ਦੇ ਡੱਬੇ ਸ਼ਹਿਰੀ ਪ੍ਰਦੂਸ਼ਣ ਤੋਂ ਦੂਰ ਪੰਜਾਬ ਦੇ ਸਰ੍ਹੋਂ ਦੇ ਖੇਤਾਂ, ਬਾਗ਼ਾਂ ਅਤੇ ਸਫ਼ੈਦੇ ਦੇ ਦਰੱਖਤਾਂ ਕੋਲ ਰੱਖੇ ਜਾਂਦੇ ਹਨ।',
      paragraph2:
        'ਬਨਾਵਟੀ ਖੰਡ ਖੁਆ ਕੇ ਜਾਂ ਤੇਜ਼ ਗਰਮੀ ਨਾਲ ਸ਼ਹਿਦ ਜਲਦੀ ਤਿਆਰ ਕਰਨ ਦੀ ਬਜਾਏ, ਅਸੀਂ ਸਬਰ ਨਾਲ ਇੰਤਜ਼ਾਰ ਕਰਦੇ ਹਾਂ ਜਦੋਂ ਤੱਕ ਮਧੂਮੱਖੀਆਂ ਆਪ ਛੱਤੇ ਨੂੰ ਕੁਦਰਤੀ ਮੋਮ ਨਾਲ ਸੀਲ ਨਾ ਕਰਨ। ਇਸੇ ਕਰਕੇ ਅਸੀਂ ਤੁਹਾਡੇ ਪਰਿਵਾਰ ਦੀ ਰਸੋਈ ਤੱਕ ਗਾੜ੍ਹਾ, ਖੁਸ਼ਬੂਦਾਰ ਅਤੇ 100% ਅਸਲੀ ਸ਼ਹਿਦ ਪਹੁੰਚਾਉਂਦੇ ਹਾਂ।',
      imageAlt:
        'ਪੰਜਾਬ ਦੇ ਹਰੇ-ਭਰੇ ਖੇਤਾਂ ਵਿੱਚ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ ’ਤੇ ਛੱਤੇ ਦੇ ਫਰੇਮ ਦੀ ਜਾਂਚ ਕਰਦੇ ਹੋਏ ਸਿੱਖ ਮਧੂਮੱਖੀ ਪਾਲਕ',
      fallbackTitle: 'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ — ਪੰਜਾਬ',
      pillars: [
        {
          label: 'ਮਧੂਮੱਖੀ ਸੰਭਾਲ',
          value: 'ਨੈਤਿਕ ਫਾਰਮ ਦੇਖਭਾਲ',
          note: 'ਸਰਦੀਆਂ ਤੋਂ ਪਹਿਲਾਂ ਕਦੇ ਵੀ ਛੱਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖਾਲੀ ਨਹੀਂ ਕੀਤੇ ਜਾਂਦੇ।',
        },
        {
          label: 'ਮੌਸਮੀ ਤਬਦੀਲੀ',
          value: 'ਪੰਜਾਬ ਫੁੱਲ ਕੈਲੰਡਰ',
          note: 'ਮਧੂਮੱਖੀਆਂ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਜੰਗਲੀ ਫੁੱਲਾਂ, ਸਰ੍ਹੋਂ ਅਤੇ ਸਫ਼ੈਦੇ ਦੇ ਫੁੱਲਾਂ ’ਤੇ ਰਹਿੰਦੀਆਂ ਹਨ।',
        },
        {
          label: 'ਪਰਿਵਾਰਕ ਮਿਆਰ',
          value: 'ਬਿਨਾਂ ਮਿਲਾਵਟ ਜਾਂ ਸਿਰਪ',
          note: 'ਹਰ ਜਾਰ ਸਿਰਫ਼ ਸਾਡੇ ਆਪਣੇ ਨਿਗਰਾਨੀ ਵਾਲੇ ਲੱਕੜ ਦੇ ਛੱਤਿਆਂ ਤੋਂ ਆਉਂਦਾ ਹੈ।',
        },
      ],
    },
    purityProcess: {
      eyebrow: 'ਸ਼ੁੱਧ ਸ਼ਹਿਦ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ',
      heading: 'ਮੌਸਮੀ ਫੁੱਲਾਂ ਤੋਂ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰ ਤੱਕ ਤਿੰਨ ਸਾਫ਼ ਅਤੇ ਸਬਰ ਵਾਲੇ ਕਦਮ',
      intro:
        'ਬਾਜ਼ਾਰ ਵਿੱਚ ਮਿਲਣ ਵਾਲਾ ਆਮ ਸ਼ਹਿਦ ਅਕਸਰ ਤੇਜ਼ ਗਰਮ ਕਰਕੇ ਅਤੇ ਬਾਰੀਕ ਫਿਲਟਰ ਕਰਕੇ ਤਿਆਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਕੁਦਰਤੀ ਪੋਲਨ ਅਤੇ ਐਨਜ਼ਾਈਮ ਨਸ਼ਟ ਹੋ ਜਾਂਦੇ ਹਨ। ਸਾਡਾ ਤਰੀਕਾ ਹਰ ਗੁਣ ਨੂੰ ਜਿਉਂਦਾ ਰੱਖਦਾ ਹੈ।',
      steps: [
        {
          number: '01',
          title: 'ਨੈਤਿਕ ਅਤੇ ਕੁਦਰਤੀ ਕਟਾਈ',
          summary: 'ਮਧੂਮੱਖੀਆਂ ਮੌਸਮੀ ਫੁੱਲਾਂ ਤੋਂ ਕੁਦਰਤੀ ਰਸ ਇਕੱਠਾ ਕਰਦੀਆਂ ਹਨ।',
          detail:
            'ਸਾਡੇ ਲੱਕੜ ਦੇ ਡੱਬੇ ਪੰਜਾਬ ਦੇ ਫੁੱਲਾਂ ਦੇ ਮੌਸਮ ਮੁਤਾਬਕ ਖੇਤਾਂ ਵਿੱਚ ਰੱਖੇ ਜਾਂਦੇ ਹਨ — ਫ਼ਸਲ ਦੌਰਾਨ ਕਦੇ ਵੀ ਖੰਡ ਦਾ ਘੋਲ ਨਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ ਅਤੇ ਮਧੂਮੱਖੀਆਂ ਲਈ ਲੋੜੀਂਦਾ ਸ਼ਹਿਦ ਹਮੇਸ਼ਾ ਛੱਡਿਆ ਜਾਂਦਾ ਹੈ।',
        },
        {
          number: '02',
          title: 'ਕੋਲਡ-ਐਕਸਟਰੈਕਟਡ ਅਤੇ ਬਿਨਾਂ ਗਰਮ ਕੀਤੇ',
          summary: 'ਕੁਦਰਤੀ ਐਨਜ਼ਾਈਮ ਅਤੇ ਪੋਲਨ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦੇ ਹਨ।',
          detail:
            'ਸੀਲ ਕੀਤੇ ਛੱਤੇ ਦੇ ਫਰੇਮਾਂ ਨੂੰ ਸਟੇਨਲੈੱਸ ਸਟੀਲ ਮਸ਼ੀਨਾਂ ਵਿੱਚ ਆਮ ਤਾਪਮਾਨ ’ਤੇ ਹੌਲੀ-ਹੌਲੀ ਘੁਮਾ ਕੇ ਸ਼ਹਿਦ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ। ਉਬਾਲਣ ਤੋਂ ਬਿਨਾਂ ਕੁਦਰਤੀ ਖੁਸ਼ਬੂ ਅਤੇ ਐਂਟੀਆਕਸੀਡੈਂਟ ਪੂਰੇ ਬਣੇ ਰਹਿੰਦੇ ਹਨ।',
        },
        {
          number: '03',
          title: 'ਸਾਫ਼-ਸੁਥਰੀ ਪੈਕਿੰਗ',
          summary: 'ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ ਕੀਤੇ ਸਾਫ਼ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰਾਂ ਵਿੱਚ ਸੀਲ।',
          detail:
            'ਮੋਮ ਦੇ ਕਣਾਂ ਨੂੰ ਕੁਦਰਤੀ ਤਰੀਕੇ ਨਾਲ ਹੇਠਾਂ ਬੈਠਣ ਤੋਂ ਬਾਅਦ, ਸ਼ਹਿਦ ਨੂੰ ਸਿੱਧਾ ਸਾਫ਼ ਫੂਡ-ਗ੍ਰੇਡ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰਾਂ ਵਿੱਚ ਭਰ ਕੇ ਫਾਰਮ ’ਤੇ ਹੀ ਸੀਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
        },
      ],
    },
    testimonials: {
      eyebrow: 'ਪਰਿਵਾਰਾਂ ਅਤੇ ਵੈਦਾਂ ਦਾ ਭਰੋਸਾ',
      heading: 'ਹਰ ਚਮਚ ਵਿੱਚ ਗਾਹਕਾਂ ਦਾ ਅਨੁਭਵ',
      intro:
        'ਗਾੜ੍ਹੇਪਣ ਅਤੇ ਕੁਦਰਤੀ ਫੁੱਲਾਂ ਦੀ ਖੁਸ਼ਬੂ ਤੋਂ ਲੈ ਕੇ ਪੰਜਾਬ ਅਤੇ ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਸ਼ੀਸ਼ੇ ਦੇ ਜਾਰ ਦੀ ਡਿਲੀਵਰੀ ਤੱਕ।',
      starsAria: '5 ਵਿੱਚੋਂ 5 ਸਟਾਰ',
      orderedLabel: 'ਆਰਡਰ ਕੀਤਾ',
      items: [
        {
          id: 'harpreet-gill',
          quote:
            'ਰਿਸ਼ਤੇਦਾਰਾਂ ਦੇ ਘਰ ਚੱਖਣ ਤੋਂ ਬਾਅਦ 2 ਕਿਲੋ ਕੱਚਾ ਸ਼ਹਿਦ ਆਰਡਰ ਕੀਤਾ। ਗਰਮ ਰੋਟੀ ਅਤੇ ਟੋਸਟ ’ਤੇ ਇਸਦਾ ਕੁਦਰਤੀ ਸੁਆਦ ਲਾਜਵਾਬ ਹੈ ਅਤੇ ਚੰਡੀਗੜ੍ਹ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਪਾਰਸਲ ਮਿਲ ਗਿਆ।',
          author: 'ਹਰਪ੍ਰੀਤ ਕੌਰ ਗਿੱਲ',
          roleOrContext: 'ਹੋਮ ਬੇਕਰ ਅਤੇ ਪਰਿਵਾਰਕ ਗਾਹਕ',
          location: 'ਚੰਡੀਗੜ੍ਹ',
          productOrdered: 'ਕੱਚਾ ਮਲਟੀਫਲੋਰਲ ਸ਼ਹਿਦ (1 ਕਿਲੋ)',
        },
        {
          id: 'rajesh-mehta',
          quote:
            'ਮੇਰੇ ਮਾਤਾ-ਪਿਤਾ ਸਵੇਰ ਦੇ ਅਦਰਕ ਵਾਲੇ ਕਾਹਵੇ ਲਈ ਕੱਚਾ, ਬਿਨਾਂ ਗਰਮ ਕੀਤਾ ਸ਼ਹਿਦ ਪਸੰਦ ਕਰਦੇ ਹਨ। ਐਸ.ਪੀ. ਸੰਧੂ ਦਾ ਸ਼ਹਿਦ ਬਿਲਕੁਲ ਸਾਫ਼ ਅਤੇ ਕੁਦਰਤੀ ਹੈ — ਬਾਜ਼ਾਰੂ ਜਾਰਾਂ ਵਾਂਗ ਗਲੇ ਵਿੱਚ ਖੰਡ ਦੀ ਚੁਭਣ ਨਹੀਂ ਦਿੰਦਾ।',
          author: 'ਡਾ. ਰਾਜੇਸ਼ ਮਹਿਤਾ',
          roleOrContext: 'ਆਯੁਰਵੈਦਿਕ ਵੈਦ',
          location: 'ਜਲੰਧਰ, ਪੰਜਾਬ',
          productOrdered: 'ਕੱਚਾ ਮਲਟੀਫਲੋਰਲ ਸ਼ਹਿਦ (500 ਗ੍ਰਾਮ)',
        },
        {
          id: 'simran-bains',
          quote:
            'ਅਸੀਂ ਭੈਣ ਦੇ ਵਿਆਹ ਦੇ ਤੋਹਫ਼ਿਆਂ ਲਈ ਕਸਟਮ-ਪੈਕ ਮਲਟੀਫਲੋਰਲ ਜਾਰ ਬੁੱਕ ਕੀਤੇ ਸਨ। ਹਰ ਸ਼ੀਸ਼ੇ ਦਾ ਜਾਰ ਬਿਲਕੁਲ ਸਾਫ਼ ਅਤੇ ਲੀਕ-ਪਰੂਫ਼ ਪਹੁੰਚਿਆ, ਤੇ ਮਹਿਮਾਨ ਪੁੱਛਦੇ ਰਹੇ ਕਿ ਇਹ ਸ਼ਹਿਦ ਕਿੱਥੋਂ ਲਿਆਂਦਾ ਹੈ।',
          author: 'ਸਿਮਰਨਜੀਤ ਸਿੰਘ ਬੈਂਸ',
          roleOrContext: 'ਵਿਆਹ ਹੈਂਪਰ ਬਲਕ ਖਰੀਦਦਾਰ',
          location: 'ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          productOrdered: 'ਕੱਚਾ ਮਲਟੀਫਲੋਰਲ ਸ਼ਹਿਦ (ਬਲਕ)',
        },
      ],
    },
    bulkBanner: {
      eyebrow: 'ਥੋਕ, ਤੋਹਫ਼ੇ ਅਤੇ ਪਰਿਵਾਰਕ ਬਲਕ ਪੈਕ',
      heading: 'ਵਿਆਹ ਦੇ ਹੈਂਪਰ, ਤਿਉਹਾਰਾਂ ਦੇ ਤੋਹਫ਼ੇ ਜਾਂ ਦੁਕਾਨ ਲਈ ਸਟਾਕ ਚਾਹੀਦਾ ਹੈ?',
      description:
        'ਅਸੀਂ ਰਿਟੇਲਰਾਂ, ਆਰਗੈਨਿਕ ਸਟੋਰਾਂ, ਤੋਹਫ਼ੇ ਤਿਆਰ ਕਰਨ ਵਾਲਿਆਂ ਅਤੇ 5 ਕਿਲੋ+ ਟੀਨ ਜਾਂ ਕਸਟਮ ਜਾਰ ਲੈਣ ਵਾਲੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਸਿੱਧੇ ਫਾਰਮ ਥੋਕ ਰੇਟ ’ਤੇ ਸਪਲਾਈ ਦਿੰਦੇ ਹਾਂ।',
      cta: 'ਥੋਕ ਰੇਟ ਜਾਣੋ',
    },
    contact: {
      eyebrow: 'ਸਿੱਧਾ ਫਾਰਮ ਸੰਪਰਕ',
      heading: 'ਸਾਡੀ ਮਧੂਮੱਖੀ ਫਾਰਮ ਟੀਮ ਨਾਲ ਸਿੱਧੀ ਗੱਲ ਕਰੋ',
      intro:
        'ਤਾਜ਼ੇ ਬੈਚ, ਘਰ ਡਿਲੀਵਰੀ ਜਾਂ ਬਲਕ ਪੈਕਿੰਗ ਬਾਰੇ ਕੋਈ ਸਵਾਲ ਹੈ? ਤੁਰੰਤ ਪੁਸ਼ਟੀ ਲਈ ਸਾਨੂੰ ਕਾਲ ਕਰੋ ਜਾਂ ਵਟਸਐਪ ’ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ।',
      callLabel: 'ਕਾਲ ਕਰੋ',
      whatsappChat: 'ਵਟਸਐਪ ’ਤੇ ਗੱਲ ਕਰੋ',
      farmLocationLabel: 'ਫਾਰਮ ਦਾ ਪਤਾ',
      farmLocationValue: 'ਮੌਸਮੀ ਮਧੂਮੱਖੀ ਫਾਰਮ, ਪੰਜਾਬ, ਭਾਰਤ',
      businessHoursLabel: 'ਕੰਮ ਦੇ ਘੰਟੇ',
      businessHoursValue: 'ਸੋਮਵਾਰ – ਸ਼ਨੀਵਾਰ, ਸਵੇਰੇ 8:00 – ਸ਼ਾਮ 7:00 IST',
      instagramLabel: 'ਇੰਸਟਾਗ੍ਰਾਮ',
      formTitle: 'ਆਰਡਰ ਜਾਂ ਬਲਕ ਪੁੱਛਗਿੱਛ ਭੇਜੋ',
      formSubtitle:
        'ਆਪਣੇ ਵੇਰਵੇ ਭਰੋ ਅਤੇ ਅਸੀਂ ਤਾਜ਼ੇ ਬੈਚ ਦੀ ਉਪਲਬਧਤਾ ਅਤੇ ਡਿਲੀਵਰੀ ਸਮੇਂ ਬਾਰੇ ਜਲਦੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
      fullNameLabel: 'ਪੂਰਾ ਨਾਮ',
      fullNamePlaceholder: 'ਜਿਵੇਂ ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ',
      phoneLabel: 'ਫ਼ੋਨ / ਵਟਸਐਪ ਨੰਬਰ',
      phonePlaceholder: 'ਜਿਵੇਂ +91 62801 88322',
      productInterestLabel: 'ਉਤਪਾਦ ਦੀ ਚੋਣ',
      messageLabel: 'ਸੁਨੇਹਾ ਅਤੇ ਮਾਤਰਾ',
      messagePlaceholder:
        'ਪਸੰਦੀਦਾ ਵਜ਼ਨ (500 ਗ੍ਰਾਮ, 1 ਕਿਲੋ), ਡਿਲੀਵਰੀ ਸ਼ਹਿਰ ਜਾਂ ਬਲਕ ਮਾਤਰਾ ਲਿਖੋ...',
      submitButton: 'ਪੁੱਛਗਿੱਛ ਭੇਜੋ',
      dailyLimitNote: (remaining) =>
        remaining === 0
          ? 'ਅੱਜ ਦੀ ਸੀਮਾ ਪੂਰੀ ਹੋ ਗਈ ਹੈ (ਅੱਜ 2 ਵਿੱਚੋਂ 2 ਫਾਰਮ ਭਰੇ ਜਾ ਚੁੱਕੇ ਹਨ)। ਤੁਰੰਤ ਆਰਡਰ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਸਿੱਧਾ ਕਾਲ ਜਾਂ ਵਟਸਐਪ ਕਰੋ।'
          : `ਰੋਜ਼ਾਨਾ ਸੀਮਾ: ਅੱਜ 2 ਵਿੱਚੋਂ ${remaining} ਫਾਰਮ ਬਾਕੀ ਹਨ।`,
      dailyLimitReached:
        'ਅੱਜ ਦੀ 2 ਫਾਰਮ ਭਰਨ ਦੀ ਸੀਮਾ ਪੂਰੀ ਹੋ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕੱਲ੍ਹ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਵਟਸਐਪ ’ਤੇ ਸੰਪਰਕ ਕਰੋ।',
      bulkOption: 'ਬਲਕ / ਥੋਕ ਆਰਡਰ',
      giftingOption: 'ਵਿਆਹ / ਤਿਉਹਾਰ ਤੋਹਫ਼ੇ ਹੈਂਪਰ',
      validation: {
        nameRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਲਿਖੋ।',
        phoneInvalid: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10-ਅੰਕਾਂ ਵਾਲਾ ਫ਼ੋਨ ਜਾਂ ਵਟਸਐਪ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
        messageRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਲੋੜ ਬਾਰੇ ਛੋਟਾ ਸੁਨੇਹਾ ਲਿਖੋ।',
      },
      submitted: {
        title: 'ਪੁੱਛਗਿੱਛ ਭੇਜਣ ਲਈ ਤਿਆਰ ਹੈ',
        subtitle: (name) =>
          `ਧੰਨਵਾਦ, ${name}। ਤੁਹਾਡੇ ਵੇਰਵੇ ਹੇਠਾਂ ਤਿਆਰ ਹਨ — ਸਾਡੀ ਫਾਰਮ ਟੀਮ ਨਾਲ ਸਿੱਧਾ ਵਟਸਐਪ ਖੋਲ੍ਹਣ ਲਈ ਹੇਠਾਂ ਦਬਾਓ।`,
        phoneLabel: 'ਫ਼ੋਨ',
        interestLabel: 'ਚੋਣ',
        messageLabel: 'ਸੁਨੇਹਾ',
        sendWhatsApp: 'ਵਟਸਐਪ ਰਾਹੀਂ ਭੇਜੋ',
        submitAnother: 'ਇੱਕ ਹੋਰ ਪੁੱਛਗਿੱਛ ਭੇਜੋ',
        whatsAppHeader: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ!',
      },
    },
    footer: {
      rights: '© 2026 ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।',
    },
    floating: {
      ariaLabel: 'ਵਟਸਐਪ ’ਤੇ ਗੱਲ ਕਰੋ ਅਤੇ ਆਰਡਰ ਕਰੋ',
      label: 'ਵਟਸਐਪ ਆਰਡਰ',
    },
  },
};
