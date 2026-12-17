export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  mainImage: string;
  otherImages: string[];
  gender: string;
  type: string;
  title: string;
  price: number;
  prevPrice: number;
  quantity: number;
  briefDescription: string;
  brand: string;

  color?: string;
  colorHex?: string;
  colors?: ProductColor[];
  sizes: string[];
  jacketSizes?: string[];
  trouserSizes?: string[];
}