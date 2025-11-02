import type { Product } from '../types/product';
import type { Category } from '../types/category';

// Category mapping for product categorization
export const categoryMap = {
  accessories: '1',
  'baby-clothes': '2',
  bags: '3',
  clothing: '4',
  electronics: '5',
  'handcrafted-frame': '6',
  'handcrafted-statue': '7',
  hat: '8',
  health: '9',
  jbl: '10',
  laptops: '11',
  pant: '12',
  shirt: '13',
  shoes: '14',
  suit: '15',
  towel: '16',
  watch: '17'
} as const;

// Mock categories
export const mockCategories: Category[] = [
  { id: '1', name: 'Accessories', slug: 'accessories', is_active: true },
  { id: '2', name: 'Baby Clothes', slug: 'baby-clothes', is_active: true },
  { id: '3', name: 'Bags', slug: 'bags', is_active: true },
  { id: '4', name: 'Clothing', slug: 'clothing', is_active: true },
  { id: '5', name: 'Electronics', slug: 'electronics', is_active: true },
  { id: '6', name: 'Handcrafted Frames', slug: 'handcrafted-frame', is_active: true },
  { id: '7', name: 'Handcrafted Statues', slug: 'handcrafted-statue', is_active: true },
  { id: '8', name: 'Hats', slug: 'hat', is_active: true },
  { id: '9', name: 'Health', slug: 'health', is_active: true },
  { id: '10', name: 'JBL', slug: 'jbl', is_active: true },
  { id: '11', name: 'Laptops', slug: 'laptops', is_active: true },
  { id: '12', name: 'Pants', slug: 'pant', is_active: true },
  { id: '13', name: 'Shirts', slug: 'shirt', is_active: true },
  { id: '14', name: 'Shoes', slug: 'shoes', is_active: true },
  { id: '15', name: 'Suits', slug: 'suit', is_active: true },
  { id: '16', name: 'Towels', slug: 'towel', is_active: true },
  { id: '17', name: 'Watches', slug: 'watch', is_active: true }
];

// Mock products
export const mockProducts: Product[] = [
  {
    id: '1',
    category_id: categoryMap.towel,
    name: 'Premium Bath Towel',
    slug: 'premium-bath-towel',
    description: 'High-quality cotton bath towel',
    price: 45000,
    purchase_price: null,
    currency: 'RWF',
    sku: 'TWL-001',
    stock_quantity: 25,
    images: ['/towel/Premium Bath Towel.jpg'],
    dimensions: { width: 75, height: 140, depth: 3, unit: 'cm' },
    weight: 0.5,
    tags: ['home', 'towel', 'premium', 'bath'],
    is_active: true,
    rating: 4.8,
    review_count: 48,
    created_at: '2025-10-15T18:43:53.652Z',
    updated_at: '2025-10-15T18:43:53.652Z'
  }
];

// Local storage functions
export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user: any) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getStoredCart = () => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

export const setStoredCart = (cart: any[]) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export const getStoredWishlist = () => {
  const wishlist = localStorage.getItem('wishlist');
  return wishlist ? JSON.parse(wishlist) : [];
};

export const setStoredWishlist = (wishlist: any[]) => {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
};