import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useLanguage } from "../assets/context/LanguageContext";

export default function PromoBanner() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <div className="relative overflow-hidden rounded-3xl">
        <img
          src="https://picsum.photos/seed/promo/1600/700"
          alt=""
          className="h-80 w-full object-cover md:h-96"
        />
        <div className="absolute inset-0 bg-[#000000]/30" />

        <div className="absolute inset-0 flex flex-col items-start justify-center px-6 text-[#ffffff] md:px-16">
          <p className="text-xs font-medium uppercase tracking-widest">
            {t("promo.label")}
          </p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-semibold leading-tight md:text-5xl">
            {t("promo.title")}
          </h2>
          <Link
            to="/shop"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-[#000000] transition-colors duration-300 hover:bg-brand-dark"
          >
            {t("promo.cta")}
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}