import { Product } from './types';

export const PRODUCTS: Product[] = [
  // Basketballs
  {
    id: 'ball-1',
    name: 'Pro Grip Evolution',
    description: 'Official game ball with advanced moisture management.',
    price: 59.99,
    category: 'Balls',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    features: ['Composite Leather', 'Indoor Use', 'Deep Channels']
  },
  {
    id: 'ball-2',
    name: 'Street King Outdoor',
    description: 'Durable rubber construction for rough outdoor courts.',
    price: 24.99,
    category: 'Balls',
    image: 'https://images.unsplash.com/photo-1519861531473-9200362f46b3?q=80&w=800&auto=format&fit=crop',
    features: ['Ultra-Durable Rubber', 'Outdoor Use', 'Max Grip']
  },
  // Shoes
  {
    id: 'shoe-1',
    name: 'SkyLeap High Ankle',
    description: 'Maximum ankle support with responsive cushioning.',
    price: 149.99,
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    features: ['High Ankle Support', 'Air Cushioning', 'Breathable Mesh']
  },
  {
    id: 'shoe-2',
    name: 'Dunk Master Pro',
    description: 'Lightweight design for explosive vertical jumps.',
    price: 129.99,
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop',
    features: ['Carbon Fiber Plate', 'Lockdown Fit', 'Traction Pattern']
  },
  // Jerseys
  {
    id: 'jersey-1',
    name: 'Classic Bulls #23',
    description: 'Iconic red jersey with premium stitching.',
    price: 89.99,
    category: 'Jerseys',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=800&auto=format&fit=crop',
    features: ['Dri-FIT Fabric', 'Stitched Letters', 'Authentic Fit']
  },
  {
    id: 'jersey-2',
    name: 'Lakers Gold Edition',
    description: 'Special edition gold jersey for the true fan.',
    price: 79.99,
    category: 'Jerseys',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop',
    features: ['Lightweight Mesh', 'Heat-Applied Graphics', 'Standard Fit']
  },
  // Accessories
  {
    id: 'acc-1',
    name: 'Elite Compression Socks',
    description: 'Padded zones for impact protection.',
    price: 14.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=800&auto=format&fit=crop',
    features: ['Arch Support', 'Moisture Wicking', 'Extra Padding']
  },
  {
    id: 'acc-2',
    name: 'Pro Headband & Wristbands',
    description: 'Keep sweat out of your eyes during intense play.',
    price: 12.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop',
    features: ['Terry Cloth', 'Stretch Fit', 'Machine Washable']
  }
];
