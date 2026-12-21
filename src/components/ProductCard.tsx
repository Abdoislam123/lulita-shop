import { Link } from "react-router-dom";
import { FiShoppingBag, FiCheck } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { Product } from "../assets/data/products";
import { useCart } from "../assets/context/CartContext";
import { useFavorites } from "../assets/context/FavoritesContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();

  const fav = isFavorite(product._id);
  const [first, second] = product.images;

  const handleAdd = () =>
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: first,
    });

  return (
    <div className="group">
      {/* Image area */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
        <Link to={`/product/${product._id}`} className="block h-full w-full">
          <img
            src={first}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
              second ? "group-hover:opacity-0" : "group-hover:scale-105"
            }`}
          />
          {second && (
            <img
              src={second}
              alt={`${product.name} - alternate view`}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!product.inStock && (
            <span className="rounded-full bg-black px-3 py-1 text-[11px] font-medium text-white">
              Sold out
            </span>
          )}
          {product.inStock && product.bestSeller && (
            <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-medium">
              Best seller
            </span>
          )}
        </div>

        {/* Favorite heart */}
        <button
          onClick={() => toggle(product._id)}
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={fav}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform duration-300 hover:scale-110"
        >
          {fav ? (
            <FaHeart size={16} className="text-pink-500" />
          ) : (
            <FaRegHeart size={16} />
          )}
        </button>

        {/* Desktop hover panel */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[130%] flex-col gap-2 transition-transform duration-300 ease-out group-hover:translate-y-0 md:flex">
          {product.original && (
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium">
              <FiCheck size={12} /> 100% Original
            </span>
          )}
          <button
            disabled={!product.inStock}
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-medium shadow-sm transition-colors duration-300 hover:bg-brand disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
          >
            <FiShoppingBag size={16} />
            {product.inStock ? "Add to cart" : "Sold out"}
          </button>
        </div>

        {/* Mobile quick-add (مفيش hover على الموبايل) */}
        <button
          disabled={!product.inStock}
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-colors duration-300 hover:bg-brand disabled:hidden md:hidden"
        >
          <FiShoppingBag size={16} />
        </button>
      </div>

      {/* Info */}
      <div className="mt-3 px-1">
        <p className="text-[11px] uppercase tracking-widest text-gray-400">
          {product.section}
        </p>
        <Link
          to={`/product/${product._id}`}
          className="mt-0.5 block text-sm font-medium transition-colors duration-300 hover:text-gray-600"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-sm font-semibold">{product.price} EGP</p>
      </div>
    </div>
  );
}