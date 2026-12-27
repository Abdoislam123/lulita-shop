import { Link } from "react-router-dom";
import { products } from "../assets/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function BestSellers() {
  const best = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-3xl font-semibold">Best sellers</h2>
        <Link
          to="/shop"
          className="text-sm font-medium underline underline-offset-4"
        >
          View all
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
        {best.map((p, i) => (
  <Reveal key={p._id} delay={(i % 4) * 80}>
    <ProductCard product={p} />
  </Reveal>
))}
      </div>
    </section>
  );
}