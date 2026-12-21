import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import type { Product } from "../assets/data/products";
import { useCart } from "../assets/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group">
      <Link
        to={`/product/${product._id}`}
        className="relative block aspect-4/5 overflow-hidden rounded-2xl bg-gray-100"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium">
            Sold out
          </span>
        )}
      </Link>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link
            to={`/product/${product._id}`}
            className="text-sm font-medium transition-colors duration-300 hover:text-gray-600"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-gray-500">{product.price} EGP</p>
        </div>

        <button
          disabled={!product.inStock}
          onClick={() =>
            addItem({
              id: product._id,
              name: product.name,
              price: product.price,
              image: product.image,
            })
          }
          aria-label={`Add ${product.name} to cart`}
          className="shrink-0 rounded-full bg-brand p-2.5 transition-colors duration-300 hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          <FiShoppingBag size={18} />
        </button>
      </div>
    </div>
  );
}