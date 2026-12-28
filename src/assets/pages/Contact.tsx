import { Link } from "react-router-dom";
import { FiArrowRight, FiHeart, FiShield, FiSmile } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

const values = [
  { icon: FiHeart, title: "about.v1.title", text: "about.v1.text" },
  { icon: FiShield, title: "about.v2.title", text: "about.v2.text" },
  { icon: FiSmile, title: "about.v3.title", text: "about.v3.text" },
] as const;

export default function About() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Title strip */}
      <section className="bg-brand/50">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center md:px-8 md:py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-600">
            {t("footer.aboutUs")}
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight md:text-5xl">
            {t("about.title")}
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <div className="relative">
          <div className="aspect-4/5 overflow-hidden rounded-3xl bg-gray-100">
            <img
              src="https://picsum.photos/seed/about-story/800/1000"
              alt={t("about.imgAlt")}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -inset-e-4 -z-10 hidden h-full w-full rounded-3xl bg-brand md:block" />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
            {t("hero.story")}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-snug md:text-4xl">
            {t("about.storyTitle")}
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
            <p>{t("about.story1")}</p>
            <p>{t("about.story2")}</p>
          </div>

          <Link
            to="/shop"
            className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800 sm:w-auto"
          >
            {t("promo.cta")}
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
          <h2 className="text-center font-display text-2xl font-semibold md:text-3xl">
            {t("about.valuesTitle")}
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 md:gap-5">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-6 text-center transition-shadow duration-300 hover:shadow-lg md:p-7"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-semibold">{t(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{t(text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
        <div className="rounded-3xl bg-brand px-6 py-10 text-center md:py-16">
          <h2 className="mx-auto max-w-xl font-display text-2xl font-semibold leading-snug md:text-4xl">
            {t("about.ctaTitle")}
          </h2>
          <Link
            to="/contact"
            className="mt-7 inline-block w-full rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800 sm:w-auto"
          >
            {t("footer.contactUs")}
          </Link>
        </div>
      </section>
    </div>
  );
}