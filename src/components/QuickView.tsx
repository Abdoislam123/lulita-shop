import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { FiX, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import type { Product } from "../assets/data/products";
import { useCart } from "../assets/context/CartContext";
import { useLanguage } from "../assets/context/LanguageContext";
import { useCatalog } from "../assets/context/useCatalog";
import Stars from "./Stars";
import SizeSelector from "./SizeSelector";

type Props = { product: Product; onClose: () => void };

export default function QuickView({ product, onClose }: Props) {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const { pName, secName } = useCatalog();
  const [sizeIdx, setSizeIdx] = useState(0);

  const size = product.sizes?.[sizeIdx];
  const price = size?.price ?? product.price;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleAdd = () => {
    addItem({
      id: size ? `${product._id}-${size.label}` : product._id,
      productId: product._id,
      name: product.name,
      size: size?.label,
      price,
      image: product.images[0],
    });
    onClose();
  };
  return createPortal(
    <div
      className="fixed inset-0 z-80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={pName(product)}
    >
      <div onClick={onClose} className="absolute inset-0 bg-[#000000]/40" />

      <div className="modal-in relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label={t("qv.close")}
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow-sm transition-colors duration-300 hover:bg-brand"
        >
          <FiX size={18} />
        </button>

        <div className="aspect-4/5 bg-gray-100 md:aspect-auto md:min-h-105">
          <img src={product.images[0]} alt={pName(product)} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <p className="text-xs uppercase tracking-widest text-gray-400">
            {secName(product.section)}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">{pName(product)}</h2>

          {product.rating && (
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={product.rating} />
              <span className="text-xs text-gray-500">({product.reviews ?? 0})</span>
            </div>
          )}

          <p className="mt-3 text-xl font-semibold">{price} {t("currency")}</p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
            {product.description ?? t("product.descriptionSoon")}
          </p>

          {product.sizes && (
            <div className="mt-5">
              <SizeSelector sizes={product.sizes} value={sizeIdx} onChange={setSizeIdx} />
            </div>
          )}

          <button
            disabled={!product.inStock}
            onClick={handleAdd}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
          >
            <FiShoppingBag size={16} />
            {product.inStock ? t("product.addToCart") : t("card.soldOut")}
          </button>

          <Link
            to={`/product/${product._id}`}
            onClick={onClose}
            className="group mt-4 inline-flex items-center justify-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            {t("qv.details")}
            <FiArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}