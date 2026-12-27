const en = {
  // Navbar
  "nav.home": "Home",
  "nav.shop": "Shop",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.search": "Search",
  "nav.searchPlaceholder": "Search products...",
  "nav.noResults": "No products found",
  "nav.account": "Account",
  "nav.favorites": "Favorites",
  "nav.cart": "Cart",
  "nav.menu": "Menu",
  "nav.newIn": "New in",
  "nav.freshPicks": "Fresh picks for your routine",
  "nav.shopAll": "Shop all",
   
  // Language switch
  "lang.switchLabel": "Switch language",
  "lang.other": "عربي",
   "theme.toLight": "Light mode",
"theme.toDark": "Dark mode",
  // Announcement bar
  "announce.shipping": "Free shipping on orders over {amount} EGP",
  "announce.cod": "Cash on delivery available",
  "announce.original": "Original products, carefully selected",

  // Hero
  "hero.badge": "New collection",
  "hero.title": "Gentle care for your skin & hair",
  "hero.text":
    "Simple routines made with caring ingredients, so you can feel confident in your own glow.",
  "hero.cta": "Shop now",
  "hero.story": "Our story",
  "hero.fast": "Fast delivery",
  "hero.cod": "Cash on delivery",
  "lang.switchTo": "Switch to Arabic",
} as const;

// لو نسيت مفتاح في العربي، TypeScript هيطلعلك خطأ أحمر
const ar: Record<keyof typeof en, string> = {
  "nav.home": "الرئيسية",
  "nav.shop": "المتجر",
  "nav.about": "من نحن",
  "nav.contact": "تواصل معنا",
  "nav.search": "بحث",
  "nav.searchPlaceholder": "ابحثي عن منتج...",
  "nav.noResults": "لا توجد منتجات مطابقة",
  "nav.account": "حسابي",
  "nav.favorites": "المفضلة",
  "nav.cart": "السلة",
  "nav.menu": "القائمة",
  "nav.newIn": "وصل حديثاً",
  "nav.freshPicks": "اختيارات جديدة لروتينك",
  "nav.shopAll": "تسوقي كل المنتجات",

  "lang.switchLabel": "تغيير اللغة",
  "lang.other": "English",
   "theme.toLight": "الوضع النهاري",
"theme.toDark": "الوضع الليلي",
  "announce.shipping": "شحن مجاني للطلبات فوق {amount} جنيه",
  "announce.cod": "الدفع عند الاستلام متاح",
  "announce.original": "منتجات أصلية ومختارة بعناية",

  "hero.badge": "مجموعة جديدة",
  "hero.title": "عناية لطيفة ببشرتك وشعرك",
  "hero.text": "روتين بسيط بمكوّنات لطيفة، لإشراقة طبيعية وثقة تدوم.",
  "hero.cta": "تسوقي الآن",
  "hero.story": "قصتنا",
  "hero.fast": "توصيل سريع",
  "hero.cod": "الدفع عند الاستلام",
  "lang.switchTo": "التبديل للإنجليزية",
  
};

export const dictionaries = { en, ar };
export type Lang = keyof typeof dictionaries;
export type TranslationKey = keyof typeof en;