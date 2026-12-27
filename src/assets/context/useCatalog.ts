import { useLanguage } from "./LanguageContext";
import { categoryNames, sectionNames, productText } from "../data/catalogText";
import type { Product } from "../data/products";

export const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export function useCatalog() {
  const { lang } = useLanguage();

  return {
    catName: (cat: { slug: string; name: string }) =>
      categoryNames[cat.slug]?.[lang] ?? cat.name,

    secName: (sec: string) => sectionNames[slugify(sec)]?.[lang] ?? sec,

    pName: (p: Product) => productText[p._id]?.name[lang] ?? p.name,

    pField: (p: Product, field: "description" | "ingredients" | "howToUse") =>
      productText[p._id]?.[field]?.[lang] ?? p[field],

    // لعناصر السلة (هنحتاجها في 3ب)
    itemName: (item: { id: string; productId?: string; name: string }) =>
      productText[item.productId ?? item.id]?.name[lang] ?? item.name,
  };
}