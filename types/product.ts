export type Product = {
  id: number;
  name: string;
  price: number;
  image_url: string;
  category: string;
  category_id?: number | null;
  is_featured?: boolean | null;
};