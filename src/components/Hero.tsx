import { Link } from "react-router-dom";
import { FiArrowRight, FiTruck, FiShield } from "react-icons/fi";
import heroImage from "../../public/lulitashop.jpeg";
// صورة مؤقتة، هنبدلها بصورة العميل
import { useLanguage } from "../assets/context/LanguageContext"; // عدّل المسار

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="bg-brand">
      <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
        {/* Image (فوق على الموبايل) */}
        <div className="order-1 h-72 overflow-hidden sm:h-96 md:order-2 md:h-150 fade-up">
          <img
            src={heroImage}
            alt="Lulita skin and hair care"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="order-2 px-6 py-12 md:order-1 md:px-12 md:py-0 lg:px-16">
          <span className="inline-block rounded-full bg-white/70 px-4 py-1 text-xs font-medium uppercase tracking-widest 	fade-up ad-1">
            {t("hero.badge")}
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl fade-up ad-2">
            {t("hero.title")}
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-gray-700 fade-up ad-3">
            {t("hero.text")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 fade-up ad-4">
            <Link
             to="/shop"
             className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800 sm:w-auto"
              >
              {t("hero.cta")}
              <FiArrowRight
                size={16}
                className="transition rtl:-scale-x-100 rtl:group-hover:-translate-x-1 -transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/about"
              className="inline-flex w-full items-center justify-center rounded-full border border-black px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:bg-white sm:w-auto"
            >
              {t("hero.story")}
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-700 fade-up ad-5">
            <li className="flex items-center gap-2">
              <FiTruck size={18} /> {t("hero.fast")}
            </li>
            <li className="flex items-center gap-2">
              <FiShield size={18} /> {t("hero.cod")}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}