export type Product = {
  _id: string;
  name: string;
  price: number; // لو في أحجام، ده أقل سعر
  category: "skin-care" | "hair-care";
  section: string;
  images: string[];
  inStock: boolean;
  bestSeller?: boolean;
  original?: boolean;
  description?: string;
  ingredients?: string;
  howToUse?: string;
  rating?: number;
  reviews?: number;
  sizes?: { label: string; price: number }[];
};

const imgs = (seed: string) => [
  `https://picsum.photos/seed/${seed}a/600/750`,
  `https://picsum.photos/seed/${seed}b/600/750`,
];

export const products: Product[] = [
  { _id: "1", name: "Gentle Foaming Cleanser",rating: 4.5, reviews: 24, price: 320, category: "skin-care", section: "Cleansers", images: imgs("p1"), inStock: true, bestSeller: true, original: true },
  { _id: "2", name: "Hydrating Face Serum", price: 450, category: "skin-care", section: "Serums", images: imgs("p2"), inStock: true, bestSeller: true, original: true },
  { _id: "3", name: "Nourishing Hair Oil", price: 280, category: "hair-care", section: "Hair Oils", images: imgs("p3"), inStock: true, bestSeller: true, original: true },
  { _id: "4", name: "Repair Hair Mask", price: 390, category: "hair-care", section: "Masks", images: imgs("p4"), inStock: false, bestSeller: true, original: true },
  { _id: "5", name: "Daily Moisturizer", price: 350, category: "skin-care", section: "Moisturizers", images: imgs("p5"), inStock: true, original: true },
  { _id: "6", name: "SPF 50 Sunscreen", price: 300, category: "skin-care", section: "Sunscreen", images: imgs("p6"), inStock: true, original: true },
  { _id: "7", name: "Smooth Shampoo", price: 220, category: "hair-care", section: "Shampoo", images: imgs("p7"), inStock: true, original: true },
  { _id: "8", name: "Silky Conditioner", price: 240, category: "hair-care", section: "Conditioner", images: imgs("p8"), inStock: true, original: true },
  { _id: "9", name: "Vitamin C Serum", price: 520, category: "skin-care", section: "Serums", images: imgs("p9"), inStock: true, original: true },
  { _id: "10", name: "Deep Clean Cleanser", price: 290, category: "skin-care", section: "Cleansers", images: imgs("p10"), inStock: true, original: true },
];