import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog, slugify } from "../context/useCatalog";
import ProductCard from "../../components/ProductCard";
import SortDropdown from "../../components/SortDropdown";
import PageLoader from "../../components/PageLoader";
import Reveal from "../../components/Reveal";

export default function Shop() {
  const { category } = useParams();
  const [params, setParams] = useSearchParams();
  const { t, lang } = useLanguage();
  const { catName, secName, pName } = useCatalog();
  const [loading, setLoading] = useState(true);

  // تأخير مصطنع للشكل بس، هنشيله لما نربط الباك
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [category]);

  const section = params.get("section") ?? "";
  const search = params.get("search") ?? "";
  const sort = params.get("sort") ?? "default";

  const activeCat = categories.find((c) => c.slug === category);
  const invalidCategory = !!category && !activeCat;

  const q = search.toLowerCase();
  let filtered = products.filter((p) => {
    if (category && p.category !== category) return false;
    if (section && slugify(p.section) !== section) return false;
    if (q && !(p.name.toLowerCase().includes(q) || pName(p).toLowerCase().includes(q)))
      return false;
    return true;
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "name")
    filtered = [...filtered].sort((a, b) => pName(a).localeCompare(pName(b), lang));

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value && value !== "default") next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const sortOptions = [
    { value: "default", label: t("shop.sort.default") },
    { value: "price-asc", label: t("shop.sort.priceAsc") },
    { value: "price-desc", label: t("shop.sort.priceDesc") },
    { value: "name", label: t("shop.sort.name") },
  ];

  // بعد كل الـ Hooks
  if (invalidCategory) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold">{t("shop.catNotFound")}</h1>
        <Link to="/shop" className="mt-4 inline-block underline">
          {t("shop.back")}
        </Link>
      </div>
    );
  }

  if (loading) return <PageLoader />;

  const tab = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
      active
        ? "border-black bg-black text-white"
        : "border-gray-300 text-gray-700 hover:border-black"
    }`;

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-300 ${
      active
        ? "border-brand-dark bg-brand font-medium text-black"
        : "border-gray-200 text-gray-600 hover:border-gray-400"
    }`;

  return (
    <div>
      {/* Title strip */}
      <div className="bg-brand/50">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
          <p className="text-xs text-gray-600">
            <Link to="/" className="hover:text-black">{t("nav.home")}</Link>
            {" / "}
            <Link to="/shop" className="hover:text-black">{t("nav.shop")}</Link>
            {activeCat && <> / {catName(activeCat)}</>}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold md:text-4xl">
            {activeCat ? catName(activeCat) : t("shop.all")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-5 md:px-8">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0 md:pb-0">
            <Link to="/shop" className={tab(!category)}>{t("shop.allShort")}</Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/${cat.slug}`}
                className={tab(category === cat.slug)}
              >
                {catName(cat)}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 md:justify-end">
            <span className="text-sm text-gray-500">
              {t("shop.count", { n: filtered.length })}
            </span>
            <SortDropdown
              value={sort}
              options={sortOptions}
              onChange={(v) => updateParam("sort", v)}
              label={t("shop.sortLabel")}
              ariaLabel={t("shop.sortAria")}
            />
          </div>
        </div>

        {/* Sub-sections + search chip */}
        {(activeCat || search) && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeCat?.sections.map((sec) => (
              <button
                key={sec}
                onClick={() =>
                  updateParam("section", section === slugify(sec) ? "" : slugify(sec))
                }
                className={chip(section === slugify(sec))}
              >
                {secName(sec)}
              </button>
            ))}
            {search && (
              <button
                onClick={() => updateParam("search", "")}
                className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1.5 text-xs text-white"
              >
                “{search}” <FiX size={12} />
              </button>
            )}
          </div>
        )}

        {/* Products */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-500">
            <p>{t("shop.noMatch")}</p>
            <Link to="/shop" className="mt-3 inline-block text-black underline">
              {t("shop.clear")}
            </Link>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            {filtered.map((p, i) => (
              <Reveal key={p._id} delay={(i % 4) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}