export type Gender = 'men' | 'women';

export type MenCategory =
  | 'Shirts'
  | 'T-Shirts'
  | 'Trousers'
  | 'Jackets'
  | 'Ethnic Wear';

export type WomenCategory =
  | 'Dresses'
  | 'Tops'
  | 'Sarees'
  | 'Co-ord Sets'
  | 'Jackets';

export type ProductCategory = MenCategory | WomenCategory;

export type ProductTag =
  | 'new-arrival'
  | 'trending'
  | 'best-seller'
  | 'exclusive-offer';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  gender: Gender;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  fabric: string;
  care: string;
  sizes: string[];
  colors: ProductColor[];
  tags: ProductTag[];
  keywords: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: ProductColor;
  quantity: number;
}
