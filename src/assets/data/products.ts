export type Product = {
  _id: string;
  name: string;
  price: number;
  category: "skin-care" | "hair-care";
  section: string;
  image: string;
  inStock: boolean;
  bestSeller?: boolean;
};

export const products: Product[] = [
  {
    _id: "1",
    name: "Gentle Foaming Cleanser",
    price: 320,
    category: "skin-care",
    section: "Cleansers",
    image: "https://picsum.photos/seed/p1/600/700",
    inStock: true,
    bestSeller: true,
  },
  {
    _id: "2",
    name: "Hydrating Face Serum",
    price: 450,
    category: "skin-care",
    section: "Serums",
    image: "https://picsum.photos/seed/p2/600/700",
    inStock: true,
    bestSeller: true,
  },
  {
    _id: "3",
    name: "Nourishing Hair Oil",
    price: 280,
    category: "hair-care",
    section: "Hair Oils",
    image: "https://picsum.photos/seed/p3/600/700",
    inStock: true,
    bestSeller: true,
  },
  {
    _id: "4",
    name: "Repair Hair Mask",
    price: 390,
    category: "hair-care",
    section: "Masks",
    image: "https://picsum.photos/seed/p4/600/700",
    inStock: false,
    bestSeller: true,
  },
];