import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const items = [
  {
    name: "Skin Care",
    to: "/shop/skin-care",
    image: "https://picsum.photos/seed/skin/800/900",
  },
  {
    name: "Hair Care",
    to: "/shop/hair-care",
    image: "https://picsum.photos/seed/hair/800/900",
  },
];

export default function CategoryCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <h2 className="text-center font-display text-3xl font-semibold">
        Shop by category
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.name}
            to={item.to}
            className="group relative block aspect-4/3 overflow-hidden rounded-2xl"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#000000]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[#ffffff]">
              <span className="font-display text-2xl font-semibold">
                {item.name}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-black transition-transform duration-300 group-hover:translate-x-1">
                <FiArrowRight size={18} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}