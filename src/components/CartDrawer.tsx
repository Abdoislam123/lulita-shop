import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../assets/context/CartContext";
import { useLanguage } from "../assets/context/LanguageContext";
import { useCatalog } from "../assets/context/useCatalog";
import { products } from "../assets/data/products";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, total } = useCart();
  const { t } = useLanguage();
  const { pName } = useCatalog();

  const nameOf = (item: { productId?: string; name: string }) => {
    const p = products.find((x) => x._id === item.productId);
    return p ? pName(p) : item.name;
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-60 ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    > <div
        onClick={closeCart}
        className={`absolute inset-0 bg-[#000000]/40 transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-display text-xl font-semibold">{t("drawer.title")}</h2>
          <button
            onClick={closeCart}
            aria-label={t("drawer.close")}
            className="rounded-full p-2 hover:bg-brand"
          >
            <FiX size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-gray-500">
            <FiShoppingBag size={40} />
            <p>{t("cart.emptyTitle")}</p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="rounded-lg bg-brand px-6 py-2 font-medium text-black hover:bg-brand-dark"
            >
              {t("cart.start")}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <img src={item.image} alt={nameOf(item)} className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{nameOf(item)}</p>
                    <p className="text-sm text-gray-500">{item.price} {t("currency")}</p>
                    <div className="mt-2 inline-flex items-center rounded-lg border border-gray-300">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="p-2 hover:bg-brand"
                        aria-label={t("card.decrease")}
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="p-2 hover:bg-brand"
                        aria-label={t("card.increase")}
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label={t("cart.remove")}
                    className="self-start p-1 text-gray-400 hover:text-black"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 px-5 py-4">
              <div className="mb-4 flex justify-between font-semibold">
                <span>{t("cart.subtotal")}</span>
                <span>{total} {t("currency")}</span>
              </div>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="block rounded-lg bg-brand py-3 text-center font-medium text-black hover:bg-brand-dark"
              >
                {t("cart.checkout")}
              </Link>
              <Link
                to="/cart"
                onClick={closeCart}
                className="mt-2 block py-2 text-center text-sm underline"
              >
                {t("drawer.viewCart")}
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}