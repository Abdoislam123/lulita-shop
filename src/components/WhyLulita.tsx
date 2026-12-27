import { FiHeart, FiTruck, FiDollarSign } from "react-icons/fi";
import { useLanguage } from "../assets/context/LanguageContext";

const features = [
  { icon: FiHeart, title: "why.1.title", text: "why.1.text" },
  { icon: FiTruck, title: "why.2.title", text: "why.2.text" },
  { icon: FiDollarSign, title: "why.3.title", text: "why.3.text" },
] as const;

export default function WhyLulita() {
  const { t } = useLanguage();

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <h2 className="text-center font-display text-2xl font-semibold md:text-3xl">
          {t("why.title")}
        </h2>

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-semibold">{t(title)}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                {t(text)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}