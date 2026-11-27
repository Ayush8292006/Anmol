/**
 * OM Foods / Anmol — Complete 9 Products Master List
 * Prices are baseline placeholders (Flour ₹32/kg, Chokar ₹20/kg as per old prototype video)
 * Configurable via admin panel / DB.
 */

export const PRODUCTS = [
  // 1. Atta (Hero Product)
  {
    id: 'atta',
    slug: 'anmol-chakki-fresh-atta',
    name: 'Anmol Chakki Fresh Atta',
    hindiName: 'चक्की फ्रेश आटा',
    category: 'human-food',
    categoryLabel: 'Human Food',
    brand: 'Anmol',
    isHero: true,
    tagline: '100% Atta · 0% Maida · Whole Wheat Purity',
    description: 'Ground from carefully chosen golden wheat grains on traditional stone chakkis. Retains 100% natural bran, wheat germ, fiber, and sweet aroma for naturally softer rotis that stay fresh for hours.',
    images: [
      '/assets/pack-front-clean.png',
      '/assets/pack-on-table.jpg',
      '/assets/pack-back-1.jpg',
      '/assets/pack-lifestyle.jpg'
    ],
    variants: [
      { id: 'atta-1kg', weight: '1 kg', weightKg: 1, price: 38, stock: 120, sku: 'ANM-ATT-001', hsn: '11010000', gst: 0 },
      { id: 'atta-5kg', weight: '5 kg', weightKg: 5, price: 160, stock: 85, sku: 'ANM-ATT-005', hsn: '11010000', gst: 0, isPopular: true },
      { id: 'atta-10kg', weight: '10 kg', weightKg: 10, price: 310, stock: 50, sku: 'ANM-ATT-010', hsn: '11010000', gst: 0 },
      { id: 'atta-25kg', weight: '25 kg (PP Bag)', weightKg: 25, price: 750, stock: 30, sku: 'ANM-ATT-025', hsn: '11010000', gst: 0, bulkBag: true }
    ],
    claims: [
      '100% Atta, 0% Maida',
      '100% Natural & Pure Whole Wheat',
      'Easy to digest with more fiber',
      'Makes rotis soft & stays hour after hour',
      'Good Food Good Life',
      'A quality product of Lean Technology of Japan [OWNER TO CONFIRM CLAIM]'
    ],
    nutritionPer100g: [
      { nutrient: 'Carbohydrate', value: '73 gm' },
      { nutrient: 'Cholesterol', value: 'Not detected' },
      { nutrient: 'Fat', value: '2 gm' },
      { nutrient: 'Protein', value: '12.5 gm' },
      { nutrient: 'Vitamin A', value: '182 I.U' },
      { nutrient: 'Energy', value: '395 kcal' },
      { nutrient: 'Iron', value: '7.00 mg' },
      { nutrient: 'Calcium', value: '50 mg' }
    ],
    ingredients: '100% Whole Wheat',
    shelfLife: 'Best before 3 months from the date of packing',
    fssai: '10423150000193'
  },

  // 2. Maida
  {
    id: 'maida',
    slug: 'anmol-fine-maida',
    name: 'Anmol Fine Maida',
    hindiName: 'मैदा',
    category: 'human-food',
    categoryLabel: 'Human Food',
    brand: 'Anmol',
    tagline: 'Refined Wheat Flour for Fluffy Breads & Pastries',
    description: 'Fine-milled refined wheat flour produced under strict hygienic standards. Perfect for soft bhaturas, parathas, and bakery items.',
    images: ['/assets/products/maida/1.jpg'],
    variants: [
      { id: 'maida-1kg', weight: '1 kg', weightKg: 1, price: 40, stock: 60, sku: 'ANM-MAI-001', hsn: '11010000', gst: 0 },
      { id: 'maida-5kg', weight: '5 kg', weightKg: 5, price: 190, stock: 40, sku: 'ANM-MAI-005', hsn: '11010000', gst: 0, isPopular: true },
      { id: 'maida-25kg', weight: '25 kg (B2B)', weightKg: 25, price: 850, stock: 25, sku: 'ANM-MAI-025', hsn: '11010000', gst: 0, bulkBag: true }
    ],
    ingredients: 'Refined Wheat Flour',
    fssai: '10423150000193'
  },

  // 3. Sattu
  {
    id: 'sattu',
    slug: 'anmol-chana-sattu',
    name: 'Anmol Roasted Chana Sattu',
    hindiName: 'चना सत्तू',
    category: 'human-food',
    categoryLabel: 'Human Food',
    brand: 'Anmol',
    tagline: 'Traditional Bihari Roasted Bengal Gram Energy Drink & Filling',
    description: 'Slow-roasted desi chana ground to a fine, fragrant golden powder. Rich in high-density plant protein, cooling fiber, and authentic village aroma.',
    images: ['/assets/products/sattu/1.jpg'],
    variants: [
      { id: 'sattu-1kg', weight: '1 kg', weightKg: 1, price: 90, stock: 80, sku: 'ANM-SAT-001', hsn: '11061000', gst: 0, isPopular: true },
      { id: 'sattu-5kg', weight: '5 kg', weightKg: 5, price: 430, stock: 35, sku: 'ANM-SAT-005', hsn: '11061000', gst: 0 }
    ],
    ingredients: '100% Roasted Bengal Gram (Chana)',
    fssai: '10423150000193'
  },

  // 4. Daliya
  {
    id: 'daliya',
    slug: 'anmol-wheat-daliya',
    name: 'Anmol Whole Wheat Daliya',
    hindiName: 'गेहूं दलिया',
    category: 'human-food',
    categoryLabel: 'Human Food',
    brand: 'Anmol',
    tagline: 'Coarse Broken Wheat for Wholesome Breakfast',
    description: 'Evenly crushed high-fiber whole wheat grains for savory khichdi or sweet milk daliya. Gentle on digestion, rich in natural minerals.',
    images: ['/assets/products/daliya/1.jpg'],
    variants: [
      { id: 'daliya-1kg', weight: '1 kg', weightKg: 1, price: 48, stock: 50, sku: 'ANM-DAL-001', hsn: '11031100', gst: 0, isPopular: true },
      { id: 'daliya-5kg', weight: '5 kg', weightKg: 5, price: 230, stock: 30, sku: 'ANM-DAL-005', hsn: '11031100', gst: 0 }
    ],
    ingredients: '100% Coarse Whole Wheat',
    fssai: '10423150000193'
  },

  // 5. Oil
  {
    id: 'oil',
    slug: 'anmol-edible-oil',
    name: 'Anmol Pure Edible Oil',
    hindiName: 'खाद्य तेल',
    category: 'human-food',
    categoryLabel: 'Human Food',
    brand: 'Anmol',
    tagline: 'Cold Pressed / Filtered Pure Cooking Oil [TYPE TO BE CONFIRMED BY OWNER]',
    description: 'Clean, naturally expressed culinary oil retaining natural aroma and smoke point. Ideal for everyday Indian cooking and deep frying.',
    images: ['/assets/products/oil/1.jpg'],
    variants: [
      { id: 'oil-1l', weight: '1 Litre', weightKg: 0.92, price: 150, stock: 45, sku: 'ANM-OIL-001', hsn: '15141100', gst: 5, isPopular: true },
      { id: 'oil-5l', weight: '5 Litre Jar', weightKg: 4.6, price: 720, stock: 20, sku: 'ANM-OIL-005', hsn: '15141100', gst: 5 }
    ],
    ingredients: 'Pure Vegetable/Mustard Oil [OWNER TO CONFIRM]',
    fssai: '10423150000193'
  },

  // 6. Khalli (Oil-Cake)
  {
    id: 'khalli',
    slug: 'omfoods-khalli-oil-cake',
    name: 'Pure Mustard Khalli (Oil Cake)',
    hindiName: 'सरसों खल्ली (पशु आहार)',
    category: 'feed',
    categoryLabel: 'Animal Feed & By-products',
    brand: 'OM Foods',
    tagline: 'Nutritious High-Protein Cattle Feed Supplement',
    description: 'Residual expeller cake rich in proteins and essential minerals. Widely trusted by dairy farmers across Bihar for boosting milk yield and cattle health.',
    images: ['/assets/products/khalli/1.jpg'],
    variants: [
      { id: 'khalli-25kg', weight: '25 kg Bag', weightKg: 25, price: 750, stock: 40, sku: 'OMF-KHL-025', hsn: '23069090', gst: 0, isPopular: true, bulkBag: true },
      { id: 'khalli-50kg', weight: '50 kg Bag', weightKg: 50, price: 1450, stock: 25, sku: 'OMF-KHL-050', hsn: '23069090', gst: 0, bulkBag: true }
    ],
    fssai: '10423150000193'
  },

  // 7. Chokar (Wheat Bran)
  {
    id: 'chokar',
    slug: 'omfoods-wheat-chokar',
    name: 'Fresh Wheat Chokar (Bran)',
    hindiName: 'गेहूं चोकर (पशु आहार)',
    category: 'feed',
    categoryLabel: 'Animal Feed & By-products',
    brand: 'OM Foods',
    tagline: 'Dietary Fiber Rich Feed Direct from Barauni Milling Line',
    description: 'Clean, coarse wheat bran produced directly from our wheat separation screens. High digestibility, keeps livestock hydrated and healthy. Base placeholder ₹20/kg.',
    images: ['/assets/pack-bulk-bag.jpg'],
    variants: [
      { id: 'chokar-25kg', weight: '25 kg Bag', weightKg: 25, price: 500, stock: 60, sku: 'OMF-CHK-025', hsn: '23023000', gst: 0, isPopular: true, bulkBag: true },
      { id: 'chokar-50kg', weight: '50 kg Bag', weightKg: 50, price: 980, stock: 40, sku: 'OMF-CHK-050', hsn: '23023000', gst: 0, bulkBag: true }
    ],
    fssai: '10423150000193'
  },

  // 8. Bhussi (Husk)
  {
    id: 'bhussi',
    slug: 'omfoods-wheat-bhussi',
    name: 'Clean Wheat Bhussi (Husk)',
    hindiName: 'गेहूं भूसी',
    category: 'feed',
    categoryLabel: 'Animal Feed & By-products',
    brand: 'OM Foods',
    tagline: 'Cleaned Dry Fodder for Cows & Buffaloes',
    description: 'Dust-free, golden shredded wheat straw / husk. Highly palatable base roughage for cattle feeding throughout the year.',
    images: ['/assets/products/bhussi/1.jpg'],
    variants: [
      { id: 'bhussi-25kg', weight: '25 kg Bag', weightKg: 25, price: 450, stock: 30, sku: 'OMF-BHU-025', hsn: '12130000', gst: 0, bulkBag: true },
      { id: 'bhussi-50kg', weight: '50 kg Bag', weightKg: 50, price: 880, stock: 20, sku: 'OMF-BHU-050', hsn: '12130000', gst: 0, isPopular: true, bulkBag: true }
    ],
    fssai: '10423150000193'
  },

  // 9. Ghatta
  {
    id: 'ghatta',
    slug: 'omfoods-feed-ghatta',
    name: 'OM Foods Ghatta Feed',
    hindiName: 'घट्टा (पशु पूरक आहार)',
    category: 'feed',
    categoryLabel: 'Animal Feed & By-products',
    brand: 'OM Foods',
    tagline: 'Traditional Livestock Feed By-product [CONFIRM DETAILS WITH OWNER]',
    description: 'Wholesome feed byproduct derived from precision grain sorting. Economical nutritional bulk feed for dairy farms.',
    images: ['/assets/products/ghatta/1.jpg'],
    variants: [
      { id: 'ghatta-25kg', weight: '25 kg Bag', weightKg: 25, price: 550, stock: 20, sku: 'OMF-GHT-025', hsn: '23023000', gst: 0, bulkBag: true },
      { id: 'ghatta-50kg', weight: '50 kg Bag', weightKg: 50, price: 1050, stock: 15, sku: 'OMF-GHT-050', hsn: '23023000', gst: 0, isPopular: true, bulkBag: true }
    ],
    fssai: '10423150000193'
  }
]

export default PRODUCTS
