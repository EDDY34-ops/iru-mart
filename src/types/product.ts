export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  purchase_price: number | null;
  currency: string;
  sku: string;
  stock_quantity: number;
  images: string[];
  dimensions: {
    width: number;
    height: number;
    depth: number;
    unit: string;
  };
  weight: number;
  tags: string[];
  is_active: boolean;
  is_featured?: boolean;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
  is_featured: boolean;
  is_active: boolean;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}