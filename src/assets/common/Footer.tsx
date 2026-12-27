import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { categories } from "../data/categories";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog } from "../context/useCatalog";

const socials = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/lulita" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/lulita" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@lulita" },
];

const helpLinks = [
  { to: "/about", key: "footer.aboutUs" },
  { to: "/contact", key: "nav.contact" },
  { to: "/faq", key: "footer.faq" },
  { to: "/shipping", key: "footer.shipping" },
] as const;

const linkClass = "transition-colors duration-300 hover:text-black";

export default function Footer() {
  const { t } = useLanguage();
  const { catName } = useCatalog();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: نبعت الإيميل للـ API لما نبني الباك
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-10">
      {/* Newsletter */}
      <div className="bg-brand">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-9 text-center md:flex-row md:justify-between md:text-start">
          <div>
            <h3 className="font-display text-xl font-semibold md:text-2xl">
              {t("footer.joinTitle")}
            </h3>
            <p className="mt-1 text-sm text-gray-700">{t("footer.joinText")}</p>
          </div>

          {subscribed ? (
            <p className="font-medium">{t("footer.thanks")}</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
              <input
                type="email"
                required
                dir="auto"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.emailPlaceholder")}
                className="min-w-0 flex-1 rounded-lg border border-transparent bg-white px-4 py-3 text-sm outline-none focus:border-black"
              />
              <button className="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800">
                {t("footer.subscribe")}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Columns */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="font-brand text-2xl font-semibold">
              Lulita
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{t("footer.about")}</p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full bg-brand p-3 transition-colors duration-300 hover:bg-brand-dark"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">{t("nav.shop")}</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link to="/shop" className={linkClass}>
                  {t("shop.all")}
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/shop/${cat.slug}`} className={linkClass}>
                    {catName(cat)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">{t("footer.help")}</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              {helpLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">{t("footer.contactUs")}</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <FiMail size={16} className="shrink-0" />
                <a href="mailto:hello@lulita.com" dir="ltr" className="hover:text-black">
                  hello@lulita.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone size={16} className="shrink-0" />
                <a href="tel:+201000000000" dir="ltr" className="hover:text-black">
                  +20 100 000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMapPin size={16} className="shrink-0" />
                <span>{t("footer.city")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Lulita. {t("footer.rights")}
            </p>
            <p>{t("announce.cod")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}