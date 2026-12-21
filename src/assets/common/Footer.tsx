import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTiktok , FaWhatsapp  } from "react-icons/fa";
import { categories } from "../data/categories";

const socials = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/lulitashopp?hvrq=MWp2Y2E3ODFlbXZmZg==" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/share/1EHzx3zxJB/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/201003005888" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@luluitashop?_r=1&_t=ZS-9CO9OdF9Rgd" },
];

const helpLinks = [
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/shipping", label: "Shipping & returns" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: ابعت الإيميل للـ API لما نبني الباك
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-16">
      {/* Newsletter */}
      <div className="bg-brand">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="font-display text-2xl font-semibold">
              Join the Lulita family
            </h3>
            <p className="mt-1 text-sm text-gray-700">
              Get early access to new arrivals and exclusive offers.
            </p>
          </div>

          {subscribed ? (
            <p className="font-medium">Thank you for subscribing! 💗</p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 rounded-lg border border-transparent bg-white px-4 py-3 text-sm outline-none focus:border-black"
              />
              <button className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main columns */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-2xl font-semibold">
              Lulita
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Gentle skin and hair care made for you. Simple routines, real
              results.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full bg-brand p-2.5 transition-colors duration-300 hover:bg-brand-dark"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 font-semibold">Shop</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link to="/shop" className="transition-colors duration-300 hover:text-black">
                  All products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/shop/${cat.slug}`}
                    className="transition-colors duration-300 hover:text-black"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="mb-4 font-semibold">Help</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              {helpLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="transition-colors duration-300 hover:text-black"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact us</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <FiMail size={16} className="shrink-0" />
                <a href="mailto:hello@lulita.com" className="hover:text-black">
                  hello@lulita.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone size={16} className="shrink-0" />
                <a href="tel:+201003005888" className="hover:text-black">
                  +20 100 300 5888
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMapPin size={16} className="shrink-0" />
                <span>Sharqia, Egypt</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Lulita. All rights reserved.</p>
            <p>Cash on delivery available</p>
          </div>
        </div>
      </div>
    </footer>
  );
}