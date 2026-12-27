import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingBag, FiCheck, FiEye } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { Product } from "../assets/data/products";
import { useCart } from "../assets/context/CartContext";
import { useFavorites } from "../assets/context/FavoritesContext";
import { useLanguage } from "../assets/context/LanguageContext";
import { useCatalog } from "../assets/context/useCatalog";
import Stars from "./Stars";
import QuickView from "./QuickView";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const { t } = useLanguage();
  const { pName, secName } = useCatalog();
  const navigate = useNavigate();
  const [quickOpen, setQuickOpen] = useState(false);

  const fav = isFavorite(product._id);
  const [first, second] = product.images;
  const hasSizes = !!product.sizes?.length;
  const name = pName(product);

  const handleAdd = () => {
    if (hasSizes) {
      navigate(`/product/${product._id}`);
      return;
    }
    addItem({
      id: product._id,
      productId: product._id,
      name: product.name, // بنحفظ الاسم الإنجليزي، والعرض بيترجم من الملف
      price: product.price,
      image: first,
    });
  };

  const addLabel = !product.inStock
    ? t("card.soldOut")
    : hasSizes
    ? t("card.selectSize")
    : t("card.add");

  return (
    <div className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
        <Link to={`/product/${product._id}`} className="block h-full w-full">
          <img
            src={first}
            alt={name}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
              second ? "group-hover:opacity-0" : "group-hover:scale-105"
            }`}
          />
          {second && (
            <img
              src={second}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {!product.inStock && (
            <span className="rounded-full bg-black px-3 py-1 text-[11px] font-medium text-white">
              {t("card.soldOut")}
            </span>
          )}
          {product.inStock && product.bestSeller && (
            <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-medium">
              {t("card.best")}
            </span>
          )}
        </div>

        {/* Favorite */}
        <button
          onClick={() => toggle(product._id)}
          aria-label={fav ? t("card.removeFav") : t("card.addFav")}
          aria-pressed={fav}
          className="absolute end-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform duration-300 hover:scale-110"
        >
          {fav ? <FaHeart size={16} className="text-pink-500" /> : <FaRegHeart size={16} />}
        </button>

        {/* Quick view (كمبيوتر) */}
        <button
          onClick={() => setQuickOpen(true)}
          aria-label={t("card.quickView")}
          className="absolute end-3 top-16 hidden h-10 w-10 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-sm transition-all duration-300 hover:scale-110 group-hover:opacity-100 md:flex"
        >
          <FiEye size={16} />
        </button>

        {/* Hover panel (كمبيوتر) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[130%] flex-col gap-2 transition-transform duration-300 ease-out group-hover:translate-y-0 md:flex">
          {product.original && (
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium">
              <FiCheck size={12} /> {t("card.original")}
            </span>
          )}
          <button
            disabled={!product.inStock}
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-medium shadow-sm transition-colors duration-300 hover:bg-brand disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
          >
            <FiShoppingBag size={16} />
            {addLabel}
          </button>
        </div>

        {/* Quick add (موبايل) */}
        <button
          disabled={!product.inStock}
          onClick={handleAdd}
          aria-label={addLabel}
          className="absolute bottom-3 end-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-colors duration-300 hover:bg-brand disabled:hidden md:hidden"
        >
          <FiShoppingBag size={16} />
        </button>
      </div>

      {/* Info */}
      <div className="mt-3 px-1">
        <p className="text-[11px] uppercase tracking-widest text-gray-400">
          {secName(product.section)}
        </p>
        <Link
          to={`/product/${product._id}`}
          className="mt-0.5 block text-sm font-medium transition-colors duration-300 hover:text-gray-600"
        >
          {name}
        </Link>

        {product.rating && (
          <div className="mt-1 flex items-center gap-1.5">
            <Stars rating={product.rating} size={12} />
            <span className="text-xs text-gray-400">({product.reviews ?? 0})</span>
          </div>
        )}

        <p className="mt-1 text-sm font-semibold">
          {hasSizes && <span className="font-normal text-gray-500">{t("card.from")} </span>}
          {product.price} {t("currency")}
        </p>
      </div>

      {quickOpen && <QuickView product={product} onClose={() => setQuickOpen(false)} />}
    </div>
  );
}