import { useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import PageHeader from "../../components/PageHeader";

// أسئلة مؤقتة: بدّلها بأسئلة وإجابات العميل الحقيقية
const faqs = [
  {
    q: "Are your products original?",
    a: "Yes. All our products are original and carefully selected. Replace this answer with your real sourcing information.",
  },
  {
    q: "How long does delivery take?",
    a: "Delivery usually takes 2 to 5 working days depending on your governorate.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We currently accept cash on delivery. Online payment options will be added soon.",
  },
  {
    q: "Can I return or exchange a product?",
    a: "Yes, within the return period if the product is unused and in its original packaging. See our Shipping & returns page for details.",
  },
  {
    q: "How do I know which product suits my skin or hair?",
    a: "Each product page lists its ingredients and how to use it. You can also contact us and we will gladly help you choose.",
  },
  {
    q: "How can I track my order?",
    a: "After you place your order, we will contact you to confirm it and keep you updated on delivery.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <PageHeader
        label="FAQ"
        title="Frequently asked questions"
        text="Quick answers to the things we get asked the most."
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
                  <span className="text-sm font-medium md:text-base">{item.q}</span>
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
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 rounded-3xl bg-gray-50 p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">
            Still have questions?
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            We are happy to help. Send us a message anytime.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}