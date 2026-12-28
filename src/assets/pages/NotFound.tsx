import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center md:py-28">
      <p className="font-display text-8xl font-semibold text-brand-dark md:text-9xl">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">{t("nf.title")}</h1>
      <p className="mt-2 text-sm text-gray-600">{t("nf.text")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
        >
          {t("nf.home")}
        </Link>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-2 rounded-full border border-black px-7 py-3 text-sm font-medium transition-colors duration-300 hover:bg-brand"
        >
          {t("nf.shop")}
          <FiArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}