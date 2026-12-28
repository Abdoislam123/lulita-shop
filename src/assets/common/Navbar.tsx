import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiUser,
  FiShoppingBag,
  FiChevronDown,
  FiArrowRight,
  FiHeart,
   FiSun,
   FiMoon,
   FiGlobe,
} from "react-icons/fi";
import { useFavorites } from "../context/FavoritesContext";
import { categories } from "../data/categories";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog } from "../context/useCatalog";

const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 py-1 text-sm font-medium transition-colors hover:border-black ${
    isActive ? "border-black" : "border-transparent"
  }`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count, openCart } = useCart();
  const { t, toggleLang } = useLanguage();
  const { catName, secName, pName } = useCatalog();
  const { theme, toggleTheme } = useTheme();
  const { ids: favIds } = useFavorites();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
const lastY = useRef(0);

useEffect(() => {
  const onScroll = () => {
    const y = window.scrollY;

    if (y < 80) {
      setHidden(false); // قريب من فوق: ظاهر دايماً
    } else if (y > lastY.current + 8) {
      setHidden(true); // نازل لتحت: يختفي
    } else if (y < lastY.current - 8) {
      setHidden(false); // طالع لفوق: يظهر
    }

    lastY.current = y;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []);

// ما يختفيش لو قائمة الموبايل أو البحث مفتوحين
const isHidden = hidden && !mobileOpen && !searchOpen;
  const closeMobile = () => {
    setMobileOpen(false);
    setMobileShopOpen(false);
  };
  const closeSearch = () => {
  setSearchOpen(false);
  setQuery("");
};

const sq = query.trim().toLowerCase();
const suggestions =
  sq.length >= 2
    ? products
        .filter(
          (p) => p.name.toLowerCase().includes(sq) || pName(p).toLowerCase().includes(sq)
        )
        .slice(0, 5)
    : [];
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header
  className={`sticky top-0 z-50 border-b border-gray-200 bg-white text-black transition-transform duration-300 ${
    isHidden ? "-translate-y-full" : "translate-y-0"
  }`}
>
      <div className="flex h-16 items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        {/* Logo (far left) */}
     <Link
  to="/"
  onClick={closeMobile}
  className="flex items-center gap-2 justify-self-start"
>
  <img src="/lulitashop.jpeg" alt="Lulita logo" className="h-9 w-9 object-contain" />
  <span className="font-brand text-2xl font-semibold">Lulita</span>
</Link>

        {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={linkClass}>
            {t("nav.home")}
          </NavLink>

          {/* Shop + dropdown */}
          <div className="group relative">
  <NavLink
    to="/shop"
    className={(s) => `${linkClass(s)} inline-flex items-center gap-1`}
  >
    {t("nav.shop")}
    <FiChevronDown
      size={14}
      className="transition-transform duration-300 group-hover:rotate-180"
    />
  </NavLink>

  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ease-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
    <div className="relative translate-y-2 transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0">
      <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-gray-100 bg-white" />

      <div className="grid w-150 grid-cols-[1fr_1fr_1.1fr] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
        {categories.map((cat) => (
          <div key={cat.slug} className="p-7">
            <Link
              to={`/shop/${cat.slug}`}
              className="font-display text-lg font-semibold transition-colors duration-300 hover:text-gray-600"
            >
              {catName(cat)}
            </Link>
            <div className="mb-4 mt-2 h-0.5 w-8 rounded bg-brand-dark" />
            <ul className="space-y-2.5">
              {cat.sections.map((sec) => (
                <li key={sec}>
                  <Link
                    to={`/shop/${cat.slug}?section=${slugify(sec)}`}
                    className="inline-block text-sm text-gray-500 transition-all duration-300 hover:translate-x-1 hover:text-black"
                  >
                    {secName(sec)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col justify-between bg-brand p-7">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-gray-700">
              {t("nav.newIn")}
            </p>
            <p className="mt-2 font-display text-xl font-semibold leading-snug">
              {t("nav.freshPicks")}
            </p>
          </div>
          <Link
            to="/shop"
            className="group/link mt-6 inline-flex items-center gap-2 text-sm font-medium"
          >
           {t("nav.shopAll")}
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover/link:translate-x-1 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  </div>
</div>

          <NavLink to="/about" className={linkClass}>
            {t("nav.about")}
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            {t("nav.contact")}
          </NavLink>
        </nav>

        {/* Icons (far right) */}
        <div className="flex items-center justify-end gap-1 md:gap-2">
          <button
  aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
  onClick={toggleTheme}
  className="rounded-full p-2.5 transition-colors duration-300 hover:bg-brand hidden md:flex"
>
  {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
</button>
          <button
            aria-label={t("nav.search")}
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full p-2.5 transition-colors duration-300 hover:bg-brand"
          >
            <FiSearch size={20} />
          </button>
          <Link
  to="/favorites"
 aria-label={t("nav.favorites")}
  className="relative hidden rounded-full p-2.5 transition-colors duration-300 hover:bg-brand sm:block"
>
  <FiHeart size={20} />
  {favIds.length > 0 && (
    <span className="absolute -inset-e-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-black px-1 text-[11px] text-white">
      {favIds.length}
    </span>
  )}
</Link>
          <Link to="/login" aria-label={t("nav.account")} className="hidden rounded-full p-2.5 transition-colors duration-300 hover:bg-brand sm:block">
            <FiUser size={20} />
          </Link>
          <button
            aria-label={t("nav.cart")}
            onClick={openCart}
            className="relative rounded-full p-2.5 transition-colors duration-300 hover:bg-brand"
          >
            <FiShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -inset-e-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-black px-1 text-[11px] text-white">
                {count}
              </span>
            )}
          </button>
          <button
            className="rounded-full p-2.5 transition-colors duration-300 hover:bg-brand md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t("nav.menu")}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
      
      {/* Search bar */}
      {searchOpen && (
  <div className="border-t border-gray-100 bg-white px-4 py-3">
    <form onSubmit={handleSearch} className="flex gap-2 md:px-4">
      <input
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("nav.searchPlaceholder")}
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-black"
      />
      <button className="rounded-lg bg-brand px-5 py-2 text-sm font-medium transition-colors duration-300 hover:bg-brand-dark">
        {t("nav.search")}
      </button>
    </form>

    {suggestions.length > 0 && (
      <ul className="mt-2 md:px-4">
        {suggestions.map((p) => (
          <li key={p._id}>
            <Link
              to={`/product/${p._id}`}
              onClick={closeSearch}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-300 hover:bg-brand/30"
            >
              <img src={p.images[0]} alt="" className="h-12 w-10 rounded-md object-cover" />
              <span className="flex-1 text-sm">{pName(p)}</span>
              <span className="text-sm font-medium">{p.price} {t("currency")}</span>
            </Link>
          </li>
        ))}
      </ul>
    )}

    {query.trim().length >= 2 && suggestions.length === 0 && (
      <p className="mt-3 text-sm text-gray-500 md:px-4">{t("nav.noResults")}</p>
    )}
  </div>
)}

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
          <NavLink to="/" end onClick={closeMobile} className="block border-b border-gray-100 py-3">
             {t("nav.home")}
          </NavLink>

          <button
            onClick={() => setMobileShopOpen(!mobileShopOpen)}
            className="flex w-full items-center justify-between border-b border-gray-100 py-3"
          >
            {t("nav.shop")}
            <FiChevronDown
              className={`transition-transform ${mobileShopOpen ? "rotate-180" : ""}`}
            />
          </button>
          {mobileShopOpen && (
            <div className="space-y-4 border-b border-gray-100 py-3 ps-4">
              {categories.map((cat) => (
                <div key={cat.slug}>
                  <Link
                    to={`/shop/${cat.slug}`}
                    onClick={closeMobile}
                    className="font-semibold"
                  >
                    {catName(cat)}
                  </Link>
                  <ul className="mt-2 space-y-2 ps-3">
                    {cat.sections.map((sec) => (
                      <li key={sec}>
                        <Link
                          to={`/shop/${cat.slug}?section=${slugify(sec)}`}
                          onClick={closeMobile}
                          className="text-sm text-gray-600"
                        >
                            {secName(sec)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <NavLink to="/about" onClick={closeMobile} className="block border-b border-gray-100 py-3">
            {t("nav.about")}
          </NavLink>
          <NavLink to="/contact" onClick={closeMobile} className="block border-b border-gray-100 py-3">
            {t("nav.contact")}
          </NavLink>
          <NavLink to="/favorites" onClick={closeMobile} className="block border-b border-gray-100 py-3">
  {t("nav.favorites")}
</NavLink>
<NavLink to="/login" onClick={closeMobile} className="block py-3">
  {t("nav.account")}
</NavLink>

<div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4">
  <button
    onClick={toggleLang}
    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-medium"
  >
    <FiGlobe size={16} />
    {t("lang.other")}
  </button>
  <button
    onClick={toggleTheme}
    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-medium"
  >
    {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
    {theme === "dark" ? t("theme.toLight") : t("theme.toDark")}
  </button>
</div>
        </nav>
      )}
    </header>
  );
}