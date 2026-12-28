import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiMinus, FiPlus, FiShoppingBag, FiCheck, FiChevronDown, FiTruck } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { categories } from "../data/categories";
import { products, type Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import ProductCard from "../../components/ProductCard";
import Stars from "../../components/Stars";
import SizeSelector from "../../components/SizeSelector";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog } from "../context/useCatalog";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium"
      >
        {title}
        <FiChevronDown
          size={16}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden text-sm leading-relaxed text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
}

function ProductView({ product }: { product: Product }) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [sizeIdx, setSizeIdx] = useState(0);
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const { t } = useLanguage();
  const { pName, secName, catName } = useCatalog();

  const fav = isFavorite(product._id);
  const size = product.sizes?.[sizeIdx];
  const price = size?.price ?? product.price;
  const cat = categories.find((c) => c.slug === product.category);

  const related = products
    .filter((p) => p.category === product.category && p._id !== product._id)
    .slice(0, 4);

  const handleAdd = () =>
    addItem(
      {
        id: size ? `${product._id}-${size.label}` : product._id,
        productId: product._id,
        name: product.name,
        size: size?.label,
        price,
        image: product.images[0],
      },
      qty
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      {/* Breadcrumb */}
      <p className="mb-5 text-xs text-gray-500">
        <Link to="/" className="hover:text-black">{t("product.home")}</Link>
        {" / "}
        <Link to="/shop" className="hover:text-black">{t("product.shop")}</Link>
        {" / "}
        <Link to={`/shop/${product.category}`} className="hover:text-black">
          {cat ? catName(cat) : ""}
        </Link>
        {" / "}
        <span className="text-black">{pName(product)}</span>
      </p>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        {/* Gallery */}
        <div>
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={product.images[activeImg]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {!product.inStock && (
              <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                {t("product.sold")} </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImg(i)}
                  aria-label={`${t("product.viewImage")} ${i + 1}`}
                  className={`h-20 w-16 overflow-hidden rounded-xl border-2 transition-colors duration-300 ${
                    i === activeImg ? "border-black" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400">
            {secName(product.section)}
          </p>

          <h1 className="mt-1 font-display text-3xl font-semibold md:text-4xl">
            {pName(product)}
          </h1>

          {product.rating && (
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={product.rating} />
              <span className="text-sm text-gray-500">
                ({product.reviews ?? 0} {t("product.reviews")})
              </span>
            </div>
          )}

          <p className="mt-3 text-2xl font-semibold">{price} {t("currency")}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.original && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-medium">
                <FiCheck size={13} /> {t("product.original")}
              </span>
            )}
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                product.inStock ? "bg-gray-100 text-gray-700" : "bg-gray-100 text-red-600"
              }`}
            >
              {product.inStock ? t("product.inStock") : t("product.outOfStock")}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-gray-600">
            {product.description ?? t("product.descriptionSoon")}
          </p>

          {product.sizes && (
            <div className="mt-6">
              <SizeSelector sizes={product.sizes} value={sizeIdx} onChange={setSizeIdx} />
            </div>
          )}

          {/* Qty + actions */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-gray-300">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label={t("card.decrease")}
                className="rounded-full p-3 transition-colors duration-300 hover:bg-brand">
                <FiMinus size={14} />
              </button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label={t("card.increase")}
                className="rounded-full p-3 transition-colors duration-300 hover:bg-brand"
              >
                <FiPlus size={14} />
              </button>
            </div>

            <button
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
            >
              <FiShoppingBag size={16} />
              {product.inStock ? t("product.addToCart") : t("card.soldOut")}
            </button>

            <button
              onClick={() => toggle(product._id)}
              aria-label={fav ? t("product.removeFavorite") : t("product.addFavorite")}
              aria-pressed={fav}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 transition-colors duration-300 hover:bg-brand"
            >
              {fav ? <FaHeart size={17} className="text-pink-500" /> : <FaRegHeart size={17} />}
            </button>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <FiTruck size={15} /> {t("product.cashOnDelivery")}
          </p>

          {/* Details */}
          <div className="mt-6 border-t border-gray-200">
            <Accordion title={t("product.ingredients")}>
              <p>{product.ingredients ?? t("product.ingredientsSoon")}</p>
            </Accordion>
            <Accordion title={t("product.howToUse")}>
              <p>{product.howToUse ?? t("product.usageSoon")}</p>
            </Accordion>
            <Accordion title={t("product.shippingReturns")}>
              <p>{t("product.shippingDetails")}</p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold">{t("product.youMayAlsoLike")}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-x-5">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const { t } = useLanguage();
  const product = products.find((p) => p._id === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold">{t("product.notFound")}</h1>
        <Link to="/shop" className="mt-4 inline-block underline">
          {t("product.back")}
        </Link>
      </div>
    );
  }

  // key: يعيد ضبط الصورة والكمية لما تنتقل من منتج للتاني
  return <ProductView key={product._id} product={product} />;
}