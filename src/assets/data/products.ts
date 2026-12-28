
import type { Product } from "./productUtils";
import data from "./products.json";
export const products: Product[] = data as Product[];
// export const products: Product[] = [
//   {
//     _id: "musky-roll-on",
//     name: "Care Me Musky Roll-On",
//     nameAr: "كار مى مسكى رول أون",
//     section: "perfumes",
//     images: ["/products/musky-1.jpg", "/products/musky-2.jpg"],
//     variants: [
//       { size: "5ml", price: 450, originalPrice: 550, inStock: true },
//       { size: "10ml", price: 700, inStock: true },
//     ],
//     description: "A soft musky roll-on perfume, long lasting.",
//     descriptionAr: "عطر رول أون مسكى ناعم، بيثبت مدة طويلة.",
//     rating: 4.8,
//     reviews: 12,
//     bestSeller: true,
//   },
//   {
//     _id: "hydrating-face-serum",
//     name: "Hydrating Face Serum",
//     nameAr: "سيروم ترطيب الوجه",
//     section: "skincare",
//     images: ["/products/serum-1.jpg"],
//     variants: [{ size: "30ml", price: 380, inStock: true }],
//     description: "Lightweight hydrating serum with hyaluronic acid.",
//     descriptionAr: "سيروم خفيف للترطيب بحمض الهيالورونيك.",
//     rating: 4.6,
//     reviews: 8,
//   },
//   {
//     _id: "repair-shampoo",
//     name: "Repair Shampoo",
//     nameAr: "شامبو للشعر التالف",
//     section: "haircare",
//     images: ["/products/shampoo-1.jpg"],
//     variants: [
//       { size: "250ml", price: 260, inStock: true },
//       { size: "500ml", price: 420, originalPrice: 480, inStock: false },
//     ],
//     rating: 4.4,
//     reviews: 5,
//   },
// ];