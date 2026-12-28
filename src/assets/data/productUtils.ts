export type Size = {
  label: string;
  price: number;
  originalPrice?: number;
  inStock?: boolean;
};

export type Product = {
  _id: string;
  name: string;
  nameAr?: string;
  category: string;
  section?: string;
  price: number;
  sizes?: Size[];
  images: string[];
  description?: string;
  descriptionAr?: string;
  ingredients?: string;
  howToUse?: string;
  inStock: boolean;
  bestSeller?: boolean;
  original?: boolean;
  rating?: number;
  reviews?: number;
};

export const hasSizes = (p: Product) => !!p.sizes && p.sizes.length > 0;

export const defaultSizeIndex = (p: Product) => {
  if (!p.sizes || p.sizes.length === 0) return 0;
  const i = p.sizes.findIndex((s) => s.inStock !== false);
  return i === -1 ? 0 : i;
};

export const sizeInStock = (p: Product, index: number) => {
  const s = p.sizes?.[index];
  return s ? s.inStock !== false : p.inStock;
};