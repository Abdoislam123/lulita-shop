import { FiHeart, FiTruck, FiDollarSign } from "react-icons/fi";

const features = [
  {
    icon: FiHeart,
    title: "Gentle ingredients",
    text: "Carefully chosen formulas that care for your skin and hair.",
  },
  {
    icon: FiTruck,
    title: "Fast delivery",
    text: "Your order at your door, quickly and safely packed.",
  },
  {
    icon: FiDollarSign,
    title: "Cash on delivery",
    text: "Pay when you receive your order. Simple and secure.",
  },
];

export default function WhyLulita() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <h2 className="text-center font-display text-3xl font-semibold">
          Why Lulita
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}