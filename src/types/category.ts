export interface Category {
  id: string;
  name: string;
  slug: string;
  is_active?: boolean;
  parent_id?: string;
  created_at?: string;
  updated_at?: string;
}