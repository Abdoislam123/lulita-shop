import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog } from "../context/useCatalog";
import { products } from "../data/products";
import CouponBox from "../../components/CouponBox";

export default function Cart() {
  const { items, updateQty, removeItem, total, discount } = useCart();
  const { t } = useLanguage();
  const { pName } = useCatalog();

  // اسم المنتج حسب اللغة (بندور عليه بالـ id)
  const nameOf = (item: { productId?: string; name: string }) => {
    const p = products.find((x) => x._id === item.productId);
    return p ? pName(p) : item.name;
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center">
        <FiShoppingBag size={44} className="text-gray-400" />
        <h1 className="mt-4 font-display text-3xl font-semibold">{t("cart.emptyTitle")}</h1>
        <p className="mt-2 text-sm text-gray-500">{t("cart.emptyText")}</p>
        <Link
          to="/shop"
          className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
        >
          {t("cart.start")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <h1 className="font-display text-3xl font-semibold">{t("cart.title")}</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]"> <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-5">
              <Link to={`/product/${item.productId ?? item.id}`}>
                <img src={item.image} alt={nameOf(item)} className="h-28 w-24 rounded-xl object-cover" />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link
                      to={`/product/${item.productId ?? item.id}`}
                      className="text-sm font-medium transition-colors duration-300 hover:text-gray-600"
                    >
                      {nameOf(item)}
                    </Link>
                    {item.size && <p className="text-xs text-gray-500">{item.size}</p>}
                    <p className="mt-1 text-sm text-gray-500">{item.price} {t("currency")}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label={`${t("cart.remove")} ${nameOf(item)}`}
                    className="self-start p-1 text-gray-400 transition-colors duration-300 hover:text-black"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-gray-300">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      aria-label={t("card.decrease")}
                      className="rounded-full p-2.5 transition-colors duration-300 hover:bg-brand"
                    >
                      <FiMinus size={13} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      aria-label={t("card.increase")}
                      className="rounded-full p-2.5 transition-colors duration-300 hover:bg-brand"
                    >
                      <FiPlus size={13} />
                    </button>
                  </div>
                  <p className="text-sm font-semibold">{item.price * item.qty} {t("currency")}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-brand/40 p-6">
          <h2 className="font-display text-xl font-semibold">{t("cart.summary")}</h2>

          <div className="mt-4 flex justify-between text-sm">
            <span className="text-gray-600">{t("cart.subtotal")}</span>
            <span className="font-medium">{total} {t("currency")}</span>
          </div>

          <CouponBox />

          {discount > 0 && (
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-gray-600">{t("cart.discount")}</span>
              <span className="font-medium">-{discount} {t("currency")}</span>
            </div>
          )}

          <div className="mt-4 flex justify-between border-t border-black/10 pt-4 font-semibold">
            <span>{t("cart.total")}</span>
            <span>{total - discount} {t("currency")}</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">{t("cart.shippingNote")}</p>

          <Link
            to="/checkout"
            className="mt-6 block rounded-full bg-black py-3 text-center text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            {t("cart.checkout")}
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm underline underline-offset-4">
            {t("cart.continue")}
          </Link>
        </aside>
      </div>
    </div>
  );
}