import { Link } from "react-router-dom";
import { products } from "../assets/data/products";
import { useLanguage } from "../assets/context/LanguageContext";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function BestSellers() {
  const { t } = useLanguage();
  const best = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 md:px-8 md:pb-16">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">
          {t("best.title")}
        </h2>
        <Link to="/shop" className="text-sm font-medium underline underline-offset-4">
          {t("best.viewAll")}
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
        {best.map((p, i) => (
          <Reveal key={p._id} delay={(i % 4) * 80}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}