import type { Localized } from "./translations";

export const categoryNames: Record<string, Localized> = {
  "skin-care": { en: "Skin Care", ar: "العناية بالبشرة" },
  "hair-care": { en: "Hair Care", ar: "العناية بالشعر" },
};

export const sectionNames: Record<string, Localized> = {
  cleansers: { en: "Cleansers", ar: "غسولات الوجه" },
  moisturizers: { en: "Moisturizers", ar: "المرطّبات" },
  serums: { en: "Serums", ar: "السيرومات" },
  sunscreen: { en: "Sunscreen", ar: "واقي الشمس" },
  shampoo: { en: "Shampoo", ar: "الشامبو" },
  conditioner: { en: "Conditioner", ar: "البلسم" },
  "hair-oils": { en: "Hair Oils", ar: "زيوت الشعر" },
  masks: { en: "Masks", ar: "الماسكات" },
};

type ProductText = {
  name: Localized;
  description?: Localized;
  ingredients?: Localized;
  howToUse?: Localized;
};

// المفتاح هو _id المنتج. الأوصاف والمكونات هنا أمثلة: لازم تيجي من العميل
export const productText: Record<string, ProductText> = {
  "1": {
    name: { en: "Gentle Foaming Cleanser", ar: "غسول رغوي لطيف" },
    description: {
      en: "A soft foaming cleanser that removes dirt and oil without drying your skin.",
      ar: "غسول رغوي ناعم يزيل الأوساخ والزيوت دون أن يجفف بشرتك.",
    },
    ingredients: {
      en: "Water, Glycerin, Aloe Vera Extract, ...",
      ar: "ماء، جلسرين، مستخلص الألوفيرا، ...",
    },
    howToUse: {
      en: "Massage a small amount onto damp skin, then rinse with lukewarm water.",
      ar: "دلّكي كمية صغيرة على بشرة مبللة ثم اشطفي بماء فاتر.",
    },
  },
  "2": { name: { en: "Hydrating Face Serum", ar: "سيروم مرطّب للوجه" } },
  "3": { name: { en: "Nourishing Hair Oil", ar: "زيت مغذٍّ للشعر" } },
  "4": { name: { en: "Repair Hair Mask", ar: "ماسك ترميم الشعر" } },
  "5": { name: { en: "Daily Moisturizer", ar: "مرطّب يومي" } },
  "6": { name: { en: "SPF 50 Sunscreen", ar: "واقي شمس SPF 50" } },
  "7": { name: { en: "Smooth Shampoo", ar: "شامبو للنعومة" } },
  "8": { name: { en: "Silky Conditioner", ar: "بلسم حريري" } },
  "9": { name: { en: "Vitamin C Serum", ar: "سيروم فيتامين سي" } },
  "10": { name: { en: "Deep Clean Cleanser", ar: "غسول تنظيف عميق" } },
};