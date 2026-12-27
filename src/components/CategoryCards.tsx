import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { categories } from "../assets/data/categories";
import { useLanguage } from "../assets/context/LanguageContext";
import { useCatalog } from "../assets/context/useCatalog";

const images: Record<string, string> = {
  "skin-care": "https://picsum.photos/seed/skin/800/900",
  "hair-care": "https://picsum.photos/seed/hair/800/900",
};

export default function CategoryCards() {
  const { t } = useLanguage();
  const { catName } = useCatalog();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <h2 className="text-center font-display text-2xl font-semibold md:text-3xl">
        {t("cat.title")}
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/shop/${cat.slug}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl"
          >
            <img
              src={images[cat.slug]}
              alt={catName(cat)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/50 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-[#ffffff]">
              <span className="font-display text-xl font-semibold md:text-2xl">
                {catName(cat)}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[#000000] transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                <FiArrowRight size={18} className="rtl:-scale-x-100" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}