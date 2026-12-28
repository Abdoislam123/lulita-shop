import { Link } from "react-router-dom";
import { FiTruck, FiClock, FiDollarSign, FiRefreshCw } from "react-icons/fi";
import PageHeader from "../../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";

// أرقام مؤقتة: لازم العميل يحدد الأسعار والمدد الحقيقية
const cards = [
  { icon: FiClock, title: "shipping.card1Title", text: "shipping.card1Text" },
  { icon: FiTruck, title: "shipping.card2Title", text: "shipping.card2Text" },
  { icon: FiDollarSign, title: "shipping.card3Title", text: "shipping.card3Text" },
] as const;

const returnSteps = ["shipping.step1", "shipping.step2", "shipping.step3"] as const;

export default function Shipping() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        label={t("shipping.label")}
        title={t("shipping.title")}
        text={t("shipping.text")}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <h2 className="font-display text-2xl font-semibold">{t("shipping.heading")}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 p-6 transition-colors duration-300 hover:border-black"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{t(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{t(text)}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid items-start gap-8 md:grid-cols-[1fr_1.3fr]">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
              <FiRefreshCw size={20} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold">
              {t("shipping.returnsTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {t("shipping.returnsText")}
            </p>
          </div>

          <ol className="space-y-3">
            {returnSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-medium text-white">
                  {i + 1}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-gray-700">{t(step)}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 rounded-2xl bg-brand/40 p-6 text-sm leading-relaxed text-gray-700">
          <p className="font-medium text-black">{t("shipping.noteTitle")}</p>
          <p className="mt-1">{t("shipping.noteText")}</p>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">{t("shipping.helpText")}</p>
          <Link
            to="/contact"
            className="mt-3 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            {t("shipping.contactBtn")}
          </Link>
        </div>
      </section>
    </div>
  );
}