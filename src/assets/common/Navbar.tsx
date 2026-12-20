import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiUser,
  FiShoppingBag,
  FiChevronDown,
} from "react-icons/fi";
import { categories } from "../data/categories";
import { useCart } from "../context/CartContext";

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
  const navigate = useNavigate();

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileShopOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white text-black">
      <div className="flex h-16 items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        {/* Logo (far left) */}
        <Link to="/" className="justify-self-start font-display text-2xl font-semibold" onClick={closeMobile}>
          Lulita
        </Link>

        {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          {/* Shop + dropdown */}
          <div className="group relative">
            <NavLink
              to="/shop"
              className={(s) => `${linkClass(s)} inline-flex items-center gap-1`}
            >
              Shop <FiChevronDown size={14} />
            </NavLink>

            <div className="invisible absolute left-0 top-full translate-y-2 pt-4 opacity-0 transition-all duration-500 ease-out group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex min-w-105 gap-12 rounded-xl border border-gray-100 bg-white p-6 shadow-lg">
                {categories.map((cat) => (
                  <div key={cat.slug}>
                    <Link
                      to={`/shop/${cat.slug}`}
                      className="mb-3 block font-semibold hover:underline"
                    >
                      {cat.name}
                    </Link>
                    <ul className="space-y-2">
                      {cat.sections.map((sec) => (
                        <li key={sec}>
                          <Link
                            to={`/shop/${cat.slug}?section=${slugify(sec)}`}
                            className="text-sm text-gray-600 hover:text-black hover:underline"
                          >
                            {sec}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Icons (far right) */}
        <div className="flex items-center justify-end gap-1 md:gap-2">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full p-2 transition-colors duration-300 hover:bg-brand"
          >
            <FiSearch size={20} />
          </button>
          <Link to="/login" aria-label="Account" className="rounded-full p-2 transition-colors duration-300 hover:bg-brand">
            <FiUser size={20} />
          </Link>
          <button
            aria-label="Cart"
            onClick={openCart}
            className="relative rounded-full p-2 transition-colors duration-300 hover:bg-brand"
          >
            <FiShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-black px-1 text-[11px] text-white">
                {count}
              </span>
            )}
          </button>
          <button
            className="rounded-full p-2 transition-colors duration-300 hover:bg-brand md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="border-t border-gray-100 bg-white px-4 py-3"
        >
          <div className="flex gap-2 md:px-4">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-black"
            />
            <button className="rounded-lg bg-brand px-5 py-2 text-sm font-medium transition-colors duration-300 hover:bg-brand-dark">
              Search
            </button>
          </div>
        </form>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
          <NavLink to="/" end onClick={closeMobile} className="block border-b border-gray-100 py-3">
            Home
          </NavLink>

          <button
            onClick={() => setMobileShopOpen(!mobileShopOpen)}
            className="flex w-full items-center justify-between border-b border-gray-100 py-3"
          >
            Shop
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
                    {cat.name}
                  </Link>
                  <ul className="mt-2 space-y-2 ps-3">
                    {cat.sections.map((sec) => (
                      <li key={sec}>
                        <Link
                          to={`/shop/${cat.slug}?section=${slugify(sec)}`}
                          onClick={closeMobile}
                          className="text-sm text-gray-600"
                        >
                          {sec}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <NavLink to="/about" onClick={closeMobile} className="block border-b border-gray-100 py-3">
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMobile} className="block py-3">
            Contact
          </NavLink>
        </nav>
      )}
    </header>
  );
}