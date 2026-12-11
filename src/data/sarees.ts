export type CollectionCategory = 'Paithani' | 'Banarasi' | 'Silk' | 'Designer';

export const BRAND_CONTACT = {
  brandName: 'Kulswamini Saree',
  marathiName: 'कुलस्वामिनी साडी',
  tagline: 'परंपरा • सौंदर्य • विश्वास',
  phoneDisplay: '+91 98231 47890',
  phoneHref: 'tel:+919823147890',
  whatsappNumber: '919823147890',
  email: 'concierge@kulswaminisaree.com',
  emailHref: 'mailto:concierge@kulswaminisaree.com',
  instagramHandle: '@kulswaminisaree',
  instagramUrl: 'https://www.instagram.com/kulswaminisaree/',
  flagshipAddress: '642 Laxmi Road, Sadashiv Peth, Pune 411030',
} as const;

export interface SareeProduct {
  id: string;
  name: string;
  marathiName: string;
  collection: CollectionCategory;
  origin: string;
  weaveHours: string;
  zariSpec: string;
  price: number;
  image: string;
  secondaryImage: string;
  story: string;
  fabric: string;
  blouse: string;
  care: string;
  badge?: string;
}

export interface CollectionChapter {
  id: string;
  number: string;
  category: CollectionCategory;
  title: string;
  marathiTitle: string;
  subtitle: string;
  description: string;
  origin: string;
  technique: string;
  image: string;
}

export const COLLECTION_CHAPTERS: CollectionChapter[] = [
  {
    id: 'paithani',
    number: '01',
    category: 'Paithani',
    title: 'Yeola Paithani',
    marathiTitle: 'येवला पैठणी',
    subtitle: 'The Queen of Maharashtrian Silks',
    description:
      'Handwoven on traditional pit looms in Yeola using interlocking tapestry technique, where luminous peacock and lotus motifs emerge without a single mechanical jacquard.',
    origin: 'Yeola, Maharashtra',
    technique: 'Interlocking Tapestry & Real Silver-Gold Zari',
    image: '/images/col-paithani.jpg',
  },
  {
    id: 'banarasi',
    number: '02',
    category: 'Banarasi',
    title: 'Banarasi Katan',
    marathiTitle: 'बनारसी कतान',
    subtitle: 'Imperial Mughal & Kashi Brocade',
    description:
      'Finely twisted two-ply mulberry silk enriched with kadhua floral jaal and shikargah borders, calibrated for heirloom weddings and evening soirees.',
    origin: 'Varanasi, Uttar Pradesh',
    technique: 'Kadhua Hand-Brocade & Antique Gold Zari',
    image: '/images/col-banarasi.jpg',
  },
  {
    id: 'silk',
    number: '03',
    category: 'Silk',
    title: 'Pure Temple Silk',
    marathiTitle: 'शुद्ध रेशीम',
    subtitle: 'Sculptural Mulberry & Kanjeevaram Drapes',
    description:
      'Three-shuttle korvai weaves pairing warm ivory tissue gold bodies with deep sindoor-maroon temple borders that hold architectural pleats effortlessly.',
    origin: 'Kanchipuram & Dharmavaram',
    technique: 'Three-Shuttle Korvai & Heavy Mulberry Warp',
    image: '/images/col-silk.jpg',
  },
  {
    id: 'designer',
    number: '04',
    category: 'Designer',
    title: 'Couture Atelier',
    marathiTitle: 'डिझायनर सिल्क',
    subtitle: 'Contemporary Zardosi & Silk Organza',
    description:
      'Fluid silk-organza and hand-dyed crepe silhouettes elevated with dabka, naqshi, and fine antique-gold scallop borders crafted in our Pune atelier.',
    origin: 'Pune Couture Atelier',
    technique: 'Hand-Embroidered Zardosi & Dabka',
    image: '/images/col-designer.jpg',
  },
];

export const SAREE_PRODUCTS: SareeProduct[] = [
  {
    id: 'ambari-mor-paithani',
    name: 'Ambari Mor Maharashtrian Paithani',
    marathiName: 'अंबारी मोर पैठणी',
    collection: 'Paithani',
    origin: 'Yeola Pit-Loom',
    weaveHours: '420 Hours',
    zariSpec: 'Pure Tested Silver-Gold Zari',
    price: 68500,
    image: '/images/col-paithani.jpg',
    secondaryImage: '/images/craft-zari.jpg',
    story:
      'A ceremonial deep maroon Yeola Paithani featuring twin dancing peacocks on a liquid gold pallu and classic muniya parrot borders.',
    fabric: '100% Pure Bangalore Mulberry Silk (4-Ply)',
    blouse: 'Unstitched 0.90m matching maroon silk with gold zari sleeve border',
    care: 'Dry clean only. Store wrapped in unbleached muslin away from moisture.',
    badge: 'Heirloom Edition',
  },
  {
    id: 'kashi-kadhua-banarasi',
    name: 'Kashi Sindoori Kadhua Banarasi',
    marathiName: 'काशी कढुआ बनारसी',
    collection: 'Banarasi',
    origin: 'Varanasi Loom',
    weaveHours: '340 Hours',
    zariSpec: 'Antique Tested Zari',
    price: 54000,
    image: '/images/col-banarasi.jpg',
    secondaryImage: '/images/gallery-drape-2.jpg',
    story:
      'Rich burgundy-maroon Katan silk woven with hand-knotted kadhua floral jaal and an heirloom meenakari-kissed border.',
    fabric: '100% Pure Katan Mulberry Silk',
    blouse: 'Unstitched 0.95m brocade-bordered Katan silk blouse piece',
    care: 'Dry clean only. Refold quarterly to preserve pure zari sheen.',
    badge: 'Bridal Favorite',
  },
  {
    id: 'suvarna-kanjeevaram-silk',
    name: 'Suvarna Ivory Korvai Silk',
    marathiName: 'सुवर्ण कोर्वई रेशीम',
    collection: 'Silk',
    origin: 'Kanchipuram',
    weaveHours: '260 Hours',
    zariSpec: '2G Pure Gold Electroplated Zari',
    price: 46500,
    image: '/images/col-silk.jpg',
    secondaryImage: '/images/gallery-drape-1.jpg',
    story:
      'Warm ivory tissue-kissed silk interlocked seamlessly with a deep maroon temple border and antique gold rudraksha motifs.',
    fabric: 'Pure Heavy Mulberry Silk & Tissue Weft',
    blouse: 'Unstitched 0.90m contrast maroon korvai silk blouse',
    care: 'Dry clean only. Steam press on reverse side at low silk setting.',
    badge: 'Signature Weave',
  },
  {
    id: 'rajwada-zardosi-couture',
    name: 'Rajwada Zardosi Silk Organza',
    marathiName: 'राजवाडा जरदोसी ऑर्गन्झा',
    collection: 'Designer',
    origin: 'Pune Atelier',
    weaveHours: '190 Hours',
    zariSpec: 'Hand-Couched Dabka & Resham',
    price: 39800,
    image: '/images/col-designer.jpg',
    secondaryImage: '/images/gallery-drape-3.jpg',
    story:
      'Weightless wine-maroon silk organza finished with scalloped antique-gold zardosi florals for effortless evening receptions.',
    fabric: 'Pure Mulberry Silk Organza',
    blouse: 'Unstitched 1.0m heavily embroidered raw silk blouse fabric',
    care: 'Specialist couture dry clean only.',
  },
  {
    id: 'asavali-lotus-paithani',
    name: 'Asavali Kamal Tissue Paithani',
    marathiName: 'असावली कमल पैठणी',
    collection: 'Paithani',
    origin: 'Yeola Pit-Loom',
    weaveHours: '380 Hours',
    zariSpec: 'Hand-Beaten Gold Zari',
    price: 62000,
    image: '/images/gallery-drape-1.jpg',
    secondaryImage: '/images/craft-loom.jpg',
    story:
      'Woven in warm ivory gold and deep maroon with sacred asavali lotus vines along the pallu, honoring Peshwa-era aristocracy.',
    fabric: '100% Pure Mulberry Tissue Silk',
    blouse: 'Unstitched 0.90m antique gold tissue silk blouse',
    care: 'Dry clean only. Store folded in soft cotton.',
    badge: 'Limited Loom',
  },
  {
    id: 'kumkum-butti-gadwal',
    name: 'Kumkum Narali Zari Silk',
    marathiName: 'कुमकुम नारळी रेशीम',
    collection: 'Silk',
    origin: 'Deccan Handloom',
    weaveHours: '210 Hours',
    zariSpec: 'Antique Zari Buttis',
    price: 34500,
    image: '/images/gallery-drape-2.jpg',
    secondaryImage: '/images/gallery-drape-3.jpg',
    story:
      'Luminous wine-maroon silk speckled with coin-sized gold buttis and crisp narali borders inspired by Maharashtrian festivals.',
    fabric: 'Pure Mulberry Silk',
    blouse: 'Unstitched 0.90m self-woven maroon silk blouse',
    care: 'Dry clean only.',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    code: '01 / SILK',
    title: 'Four-Ply Mulberry Warp',
    detail:
      'Hand-reeled, degummed, and dyed in small natural-mineral batches to achieve Kulswamini’s signature deep sindoor maroon and warm ivory.',
  },
  {
    code: '02 / ZARI',
    title: 'Pure Tested Silver-Gold Zari',
    detail:
      'Fine silk cores wrapped in flattened silver wire and gilded in antique gold, woven tightly so every border retains heirloom lustre for generations.',
  },
  {
    code: '03 / LOOM',
    title: 'Zero-Jacquard Tapestry',
    detail:
      'On our Yeola pit looms, master artisans count warp threads by eye and interlock coloured weft needles by hand—requiring up to 420 hours per saree.',
  },
];

export const INSTAGRAM_FEED = [
  {
    id: 'ig-1',
    image: '/images/col-paithani.jpg',
    caption: 'Draped in six yards of heritage — Wada Courtyard Series.',
    handle: '@kulswaminisaree',
    tag: 'Editorial',
  },
  {
    id: 'ig-2',
    image: '/images/craft-zari.jpg',
    caption: '420 hours of pure silver-gold zari interlocking on the pit loom.',
    handle: '@kulswaminisaree',
    tag: 'Craftsmanship',
  },
  {
    id: 'ig-3',
    image: '/images/gallery-drape-3.jpg',
    caption: 'Zardosi & Paithani details for the modern Maharashtrian bride.',
    handle: '@kulswaminisaree',
    tag: 'Bridal Couture',
  },
  {
    id: 'ig-4',
    image: '/images/col-silk.jpg',
    caption: 'Warm ivory korvai silk framed in deep sindoor temple borders.',
    handle: '@kulswaminisaree',
    tag: 'Temple Silk',
  },
];
