import { Link } from "react-router-dom";
import { FiTruck, FiClock, FiDollarSign, FiRefreshCw } from "react-icons/fi";
import PageHeader from "../../components/PageHeader";

// أرقام مؤقتة: لازم العميل يحدد الأسعار والمدد الحقيقية
const cards = [
  {
    icon: FiClock,
    title: "Delivery time",
    text: "2 to 5 working days, depending on your governorate.",
  },
  {
    icon: FiTruck,
    title: "Shipping fee",
    text: "50 EGP per order. Free shipping on orders over 500 EGP.",
  },
  {
    icon: FiDollarSign,
    title: "Payment",
    text: "Cash on delivery. Pay when you receive your order.",
  },
];

const returnSteps = [
  "Contact us within 14 days of receiving your order.",
  "Make sure the product is unused and in its original packaging.",
  "We will arrange the pickup and confirm your refund or exchange.",
];

export default function Shipping() {
  return (
    <div>
      <PageHeader
        label="Help"
        title="Shipping & returns"
        text="Everything you need to know about delivery and returns."
      />

      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        {/* Shipping */}
        <h2 className="font-display text-2xl font-semibold">Shipping</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 p-6 transition-colors duration-300 hover:border-black"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>

        {/* Returns */}
        <div className="mt-14 grid items-start gap-8 md:grid-cols-[1fr_1.3fr]">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
              <FiRefreshCw size={20} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold">
              Returns & exchanges
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Not happy with your order? We make it simple to return or
              exchange eligible products.
            </p>
          </div>

          <ol className="space-y-3">
            {returnSteps.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-medium text-white">
                  {i + 1}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-gray-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Note */}
        <div className="mt-10 rounded-2xl bg-brand/40 p-6 text-sm leading-relaxed text-gray-700">
          <p className="font-medium text-black">Good to know</p>
          <p className="mt-1">
            For hygiene reasons, opened skin care products may not be eligible
            for return. Replace this note with your real policy.
          </p>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">Need help with an order?</p>
          <Link
            to="/contact"
            className="mt-3 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}