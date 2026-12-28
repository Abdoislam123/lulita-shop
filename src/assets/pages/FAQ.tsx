import { useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import PageHeader from "../../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";
// أسئلة مؤقتة: بدّلها بأسئلة وإجابات العميل الحقيقية
const faqs = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5" },
  { q: "faq.q6", a: "faq.a6" },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
  label={t("faq.label")}
  title={t("faq.title")}
  text={t("faq.text")}
/>

      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <ul className="space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <li
                key={item.q}
                className={`rounded-2xl border transition-colors duration-300 ${
                  open ? "border-black bg-brand/30" : "border-gray-200"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium md:text-base">{t(item.q)}</span>
                  <FiChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-gray-600">
                      {t(item.a)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 rounded-3xl bg-gray-50 p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">
            {t("faq.stillTitle")}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {t("faq.stillText")}
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            {t("faq.contactBtn")}
          </Link>
        </div>
      </section>
    </div>
  );
}