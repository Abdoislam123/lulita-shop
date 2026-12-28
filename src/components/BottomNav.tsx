import { NavLink } from "react-router-dom";
import { FiHome, FiGrid, FiHeart, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../assets/context/CartContext";
import { useFavorites } from "../assets/context/FavoritesContext";
import { useLanguage } from "../assets/context/LanguageContext";

export default function BottomNav() {
  const { count, openCart } = useCart();
  const { ids } = useFavorites();
  const { t } = useLanguage();

  const item = (active: boolean) =>
    "flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium transition-colors " +
    (active ? "text-black" : "text-gray-400");

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="flex items-stretch">
        <NavLink to="/" end className={({ isActive }) => item(isActive)}>
          <FiHome size={20} />
          {t("nav.home")}
        </NavLink>

        <NavLink to="/shop" className={({ isActive }) => item(isActive)}>
          <FiGrid size={20} />
          {t("nav.shop")}
        </NavLink>

        <NavLink to="/favorites" className={({ isActive }) => item(isActive)}>
          <span className="relative">
            <FiHeart size={20} />
            {ids.length > 0 && (
              <span className="absolute -inset-e-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] text-white">
                {ids.length}
              </span>
            )}
          </span>
          {t("nav.favorites")}
        </NavLink>

        <button onClick={openCart} className={item(false)}>
          <span className="relative">
            <FiShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -inset-e-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] text-white">
                {count}
              </span>
            )}
          </span>
          {t("nav.cart")}
        </button>
      </div>
    </nav>
  );
}