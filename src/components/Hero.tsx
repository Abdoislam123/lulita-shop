import { Link } from "react-router-dom";
import { FiArrowRight, FiTruck, FiShield } from "react-icons/fi";
import heroImage from "../../public/lulitashop.jpeg";
// صورة مؤقتة، هنبدلها بصورة العميل


export default function Hero() {
  return (
    <section className="bg-brand">
      <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
        {/* Image (فوق على الموبايل) */}
        <div className="order-1 h-72 overflow-hidden sm:h-96 md:order-2 md:h-150">
          <img
            src={heroImage}
            alt="Lulita skin and hair care"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="order-2 px-6 py-12 md:order-1 md:px-12 md:py-0 lg:px-16">
          <span className="inline-block rounded-full bg-white/70 px-4 py-1 text-xs font-medium uppercase tracking-widest">
            New collection
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Gentle care for your skin &amp; hair
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-gray-700">
            Simple routines made with caring ingredients, so you can feel
            confident in your own glow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
            >
              Shop now
              <FiArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-black px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:bg-white"
            >
              Our story
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <FiTruck size={18} /> Fast delivery
            </li>
            <li className="flex items-center gap-2">
              <FiShield size={18} /> Cash on delivery
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}