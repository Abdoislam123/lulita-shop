import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center md:py-28">
      <p className="font-display text-8xl font-semibold text-brand-dark md:text-9xl">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-semibold">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-gray-600">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
        >
          Back to home
        </Link>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-2 rounded-full border border-black px-7 py-3 text-sm font-medium transition-colors duration-300 hover:bg-brand"
        >
          Go shopping
          <FiArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}