import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import ProductCard from "../../components/ProductCard";
import { products } from "../data/products";
import { useFavorites } from "../context/FavoritesContext";
import { useLanguage } from "../context/LanguageContext";

export default function Favorites() {
  const { t } = useLanguage();
  const { ids } = useFavorites();
  const list = products.filter((p) => ids.includes(p._id));

  return (
    <div>
      <PageHeader label={t("fav.label")} title={t("fav.title")} text={t("fav.text")} />

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        {list.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <FaRegHeart size={40} className="text-gray-400" />
            <p className="mt-4 text-gray-600">{t("fav.empty")}</p>
            <Link
              to="/shop"
              className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
            >
              {t("fav.discover")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            {list.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}