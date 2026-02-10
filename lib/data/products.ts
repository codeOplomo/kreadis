export interface Product {
  id: string
  name: string
  slug: string
  category: string
  collection: string
  price: number
  priceOriginal?: number
  image: string
  images: string[]
  description: string
  shortDescription: string
  materials: string[]
  dimensions: {
    width: number
    height: number
    depth: number
    unit: string
  }
  colors: string[]
  featured: boolean
  isNew: boolean
  rating: number
  reviews: number
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aria Lounge Chair',
    slug: 'aria-lounge-chair',
    category: 'seating',
    collection: 'modern-minimalist',
    price: 2800,
    image: '/products/aria-chair.jpg',
    images: [
      '/products/aria-chair.jpg',
      '/products/aria-chair-2.jpg',
      '/products/aria-chair-3.jpg',
    ],
    description:
      'Designed for ultimate comfort and minimalist aesthetics, the Aria Lounge Chair features a sculptural form upholstered in premium Italian leather. The angular frame showcases hand-selected walnut wood, creating a striking visual presence in any contemporary space.',
    shortDescription: 'Sculptural lounge chair with premium Italian leather',
    materials: ['Italian Leather', 'Walnut Wood', 'Steel Frame'],
    dimensions: {
      width: 85,
      height: 78,
      depth: 95,
      unit: 'cm',
    },
    colors: ['Charcoal', 'Cognac', 'Cream'],
    featured: true,
    isNew: true,
    rating: 4.8,
    reviews: 42,
  },
  {
    id: '2',
    name: 'Verso Dining Table',
    slug: 'verso-dining-table',
    category: 'tables',
    collection: 'classic',
    price: 4200,
    image: '/products/verso-table.jpg',
    images: [
      '/products/verso-table.jpg',
      '/products/verso-table-2.jpg',
      '/products/verso-table-3.jpg',
    ],
    description:
      'A statement piece crafted from solid marble with an invisible metal base. The Verso table exemplifies Italian craftsmanship with its geometric proportions and luxurious Calacatta marble top that showcases natural veining.',
    shortDescription: 'Marble-top dining table with minimalist design',
    materials: ['Calacatta Marble', 'Brushed Steel', 'Oak Wood Base'],
    dimensions: {
      width: 180,
      height: 76,
      depth: 100,
      unit: 'cm',
    },
    colors: ['White Marble', 'Black Marble'],
    featured: true,
    isNew: false,
    rating: 4.9,
    reviews: 38,
  },
  {
    id: '3',
    name: 'Lume Floor Lamp',
    slug: 'lume-floor-lamp',
    category: 'lighting',
    collection: 'artisan',
    price: 1850,
    image: '/products/lume-lamp.jpg',
    images: [
      '/products/lume-lamp.jpg',
      '/products/lume-lamp-2.jpg',
      '/products/lume-lamp-3.jpg',
    ],
    description:
      'Inspired by Italian light traditions, the Lume floor lamp features hand-blown Murano glass diffused through a subtle metal armature. Each piece is uniquely crafted, making it a true artisanal creation.',
    shortDescription: 'Hand-blown Murano glass floor lamp',
    materials: ['Murano Glass', 'Brass', 'Steel'],
    dimensions: {
      width: 45,
      height: 165,
      depth: 45,
      unit: 'cm',
    },
    colors: ['Clear', 'Smoked Gray', 'Amber'],
    featured: true,
    isNew: true,
    rating: 4.7,
    reviews: 29,
  },
  {
    id: '4',
    name: 'Stella Storage Cabinet',
    slug: 'stella-storage-cabinet',
    category: 'storage',
    collection: 'modern-minimalist',
    price: 3200,
    image: '/products/stella-cabinet.jpg',
    images: [
      '/products/stella-cabinet.jpg',
      '/products/stella-cabinet-2.jpg',
      '/products/stella-cabinet-3.jpg',
    ],
    description:
      'The Stella Cabinet combines functionality with minimalist elegance. Featuring walnut veneer doors with leather handles and adjustable shelving, this piece seamlessly blends storage capability with refined aesthetics.',
    shortDescription: 'Minimalist storage cabinet with walnut veneer',
    materials: ['Walnut Veneer', 'Leather Handles', 'Steel Hardware'],
    dimensions: {
      width: 120,
      height: 180,
      depth: 42,
      unit: 'cm',
    },
    colors: ['Walnut', 'White Oak', 'Ebony'],
    featured: false,
    isNew: false,
    rating: 4.6,
    reviews: 24,
  },
  {
    id: '5',
    name: 'Terra Side Table',
    slug: 'terra-side-table',
    category: 'tables',
    collection: 'artisan',
    price: 1950,
    priceOriginal: 2400,
    image: '/products/terra-table.jpg',
    images: [
      '/products/terra-table.jpg',
      '/products/terra-table-2.jpg',
      '/products/terra-table-3.jpg',
    ],
    description:
      'Handcrafted from solid walnut, the Terra side table features organic forms inspired by natural landscapes. Each piece is hand-finished with artisanal precision, celebrating the unique character of the wood grain.',
    shortDescription: 'Handcrafted walnut side table with organic forms',
    materials: ['Walnut Wood', 'Natural Finish'],
    dimensions: {
      width: 50,
      height: 55,
      depth: 50,
      unit: 'cm',
    },
    colors: ['Natural Walnut', 'Dark Walnut'],
    featured: false,
    isNew: false,
    rating: 4.8,
    reviews: 35,
  },
  {
    id: '6',
    name: 'Eleganza Sofa',
    slug: 'eleganza-sofa',
    category: 'seating',
    collection: 'classic',
    price: 5600,
    image: '/products/eleganza-sofa.jpg',
    images: [
      '/products/eleganza-sofa.jpg',
      '/products/eleganza-sofa-2.jpg',
      '/products/eleganza-sofa-3.jpg',
    ],
    description:
      'The Eleganza is a timeless sofa that combines contemporary lines with traditional Italian craftsmanship. Featuring a hardwood frame and premium fabric upholstery, it embodies sophisticated luxury.',
    shortDescription: 'Contemporary Italian luxury sofa',
    materials: ['Premium Fabric', 'Hardwood Frame', 'High-Density Foam'],
    dimensions: {
      width: 240,
      height: 85,
      depth: 95,
      unit: 'cm',
    },
    colors: ['Linen Cream', 'Slate Gray', 'Navy Blue'],
    featured: true,
    isNew: false,
    rating: 4.9,
    reviews: 56,
  },
]

export interface Collection {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
  theme: string
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    slug: 'modern-minimalist',
    description: 'Clean lines, pure forms, and timeless elegance.',
    image: '/collections/modern-minimalist.jpg',
    productCount: 24,
    theme: 'Contemporary luxury with architectural precision',
  },
  {
    id: 'classic',
    name: 'Classic Contemporary',
    slug: 'classic',
    description: 'Timeless designs that bridge tradition and innovation.',
    image: '/collections/classic.jpg',
    productCount: 18,
    theme: 'Sophisticated heritage meets modern design',
  },
  {
    id: 'artisan',
    name: 'Artisan Heritage',
    slug: 'artisan',
    description: 'Handcrafted pieces celebrating traditional techniques.',
    image: '/collections/artisan.jpg',
    productCount: 15,
    theme: 'Artisanal craftsmanship with bespoke character',
  },
  {
    id: 'limited-edition',
    name: 'Limited Edition',
    slug: 'limited-edition',
    description: 'Exclusive pieces in restricted quantities.',
    image: '/collections/limited-edition.jpg',
    productCount: 8,
    theme: 'Rare and exclusive designer collaborations',
  },
]

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  image: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'seating',
    name: 'Seating',
    slug: 'seating',
    description: 'Chairs, sofas, and lounge furniture',
    icon: '🪑',
    image: '/categories/seating.jpg',
  },
  {
    id: 'tables',
    name: 'Tables',
    slug: 'tables',
    description: 'Dining, coffee, and side tables',
    icon: '📋',
    image: '/categories/tables.jpg',
  },
  {
    id: 'storage',
    name: 'Storage',
    slug: 'storage',
    description: 'Cabinets, shelving, and wardrobes',
    icon: '📦',
    image: '/categories/storage.jpg',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    slug: 'lighting',
    description: 'Floor, table, and pendant lights',
    icon: '💡',
    image: '/categories/lighting.jpg',
  },
]

export interface Material {
  id: string
  name: string
  description: string
  image: string
  sourcing: string
  characteristics: string[]
}

export const MATERIALS: Material[] = [
  {
    id: 'italian-leather',
    name: 'Italian Leather',
    description:
      'Premium full-grain leather sourced from Tuscany, vegetable-tanned and hand-finished for exceptional durability and patina development.',
    image: '/materials/leather.jpg',
    sourcing: 'Tuscany, Italy',
    characteristics: ['Durable', 'Breathable', 'Develops patina', 'Luxurious'],
  },
  {
    id: 'walnut-wood',
    name: 'Walnut Wood',
    description:
      'Solid American walnut featuring rich chocolate tones and fine grain. Sustainably sourced and hand-selected for each piece.',
    image: '/materials/walnut.jpg',
    sourcing: 'North America (Certified Sustainable)',
    characteristics: ['Strong', 'Fine-grained', 'Rich color', 'Sustainable'],
  },
  {
    id: 'calacatta-marble',
    name: 'Calacatta Marble',
    description:
      'Quarried from the Apuan Alps in Italy, this white marble with gold veining is hand-selected for unique character in every slab.',
    image: '/materials/marble.jpg',
    sourcing: 'Tuscany, Italy',
    characteristics: ['Unique veining', 'Premium quality', 'Timeless', 'Luxe'],
  },
  {
    id: 'murano-glass',
    name: 'Murano Glass',
    description:
      'Hand-blown glass created by master artisans in Murano, Venice. Each piece is a unique work of art with distinctive characteristics.',
    image: '/materials/glass.jpg',
    sourcing: 'Venice, Italy',
    characteristics: ['Handcrafted', 'Artisanal', 'Unique', 'Luminous'],
  },
]
