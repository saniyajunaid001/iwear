import { Category, Product, Influencer } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 's-1',
    name: 'Noor Aviators',
    price: 12500,
    category: Category.SUNGLASSES,
    description: 'Sleek oversized aviators with gold-tinted lenses, perfect for the Karachi sun.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
    tryOnImage: 'https://raw.githubusercontent.com/shadcn/ui/main/apps/www/public/placeholder.svg', // Replace with real transparent assets if possible
    trending: true,
  },
  {
    id: 'p-1',
    name: 'Lahore Classic',
    price: 8500,
    category: Category.PRESCRIPTION,
    description: 'Refined acetate frames in deep mahogany. Clear vision with a touch of heritage.',
    image: 'https://images.unsplash.com/photo-1511499767350-a1590fdb7361?auto=format&fit=crop&q=80&w=800',
    tryOnImage: 'https://raw.githubusercontent.com/shadcn/ui/main/apps/www/public/placeholder.svg',
  },
  {
    id: 'b-1',
    name: 'Digital Edge',
    price: 9500,
    category: Category.BLUE_LIGHT,
    description: 'Minimalist steel frames designed for long hours at the workspace.',
    image: 'https://images.unsplash.com/photo-1591076482161-421f3b39922f?auto=format&fit=crop&q=80&w=800',
    tryOnImage: 'https://raw.githubusercontent.com/shadcn/ui/main/apps/www/public/placeholder.svg',
    trending: true,
  },
  {
    id: 's-2',
    name: 'Zeba Cat-Eye',
    price: 15000,
    category: Category.SUNGLASSES,
    description: 'Bold cat-eye silhouette for the fashion-forward trendsetter.',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800',
    tryOnImage: 'https://raw.githubusercontent.com/shadcn/ui/main/apps/www/public/placeholder.svg',
  },
];

export const INFLUENCERS: Influencer[] = [
  {
    id: 'inf-1',
    name: 'Zara Mehmood',
    handle: '@zarastyles',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    picks: ['s-1', 's-2'],
  },
  {
    id: 'inf-2',
    name: 'Hamza Malik',
    handle: '@hamza.fit',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    picks: ['p-1', 'b-1'],
  },
];
