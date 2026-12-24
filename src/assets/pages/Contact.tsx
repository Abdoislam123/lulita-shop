import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiCheck } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from "react-icons/fa";


const info = [
  { icon: FiMail, label: "Email", value: "hello@lulita.com", href: "mailto:hello@lulita.com" },
  { icon: FiPhone, label: "Phone", value: "+20 100 300 5888", href: "tel:+201003005888" },
  { icon: FiMapPin, label: "Location", value: "Sharqia, Egypt" },
  { icon: FiClock, label: "Working hours", value: "Daily, 24h" },
];

const socials = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/lulitashopp?hvrq=MWp2Y2E3ODFlbXZmZg==" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/share/1EHzx3zxJB/" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@luluitashop?_r=1&_t=ZS-9CO9OdF9Rgd" },
];

type Form = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const validate = (f: Form): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters";
  return e;
};

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-black ${
    hasError ? "border-red-400" : "border-gray-300"
  }`;

export default function Contact() {
  const [form, setForm] = useState<Form>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set =
    (key: keyof Form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // TODO: نبعت الرسالة للـ API لما نبني الباك
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      {/* Title strip */}
      <section className="bg-brand/50">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center md:px-8 md:py-16">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-600">
            Contact
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Let's talk
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">
            Questions about an order or a product? Send us a message and we'll
            get back to you soon.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        {/* Info */}
        <div>
          <h2 className="font-display text-2xl font-semibold">Get in touch</h2>

          <ul className="mt-6 space-y-3">
            {info.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-xs text-gray-500">{label}</span>
                    <span className="block text-sm font-medium">{value}</span>
                  </span>
                </>
              );

              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition-colors duration-300 hover:border-black"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <a
            href="https://wa.me/201000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            <FaWhatsapp size={18} /> Chat on WhatsApp
          </a>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-gray-500">Follow us</span>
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

        {/* Form */}
        <div className="rounded-3xl bg-gray-50 p-6 md:p-8">
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand">
                <FiCheck size={28} />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold">
                Message sent!
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Thank you for reaching out. We'll reply as soon as we can.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 text-sm underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">
                Send us a message
              </h2>

              <div>
                <input
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  autoComplete="name"
                  className={inputClass(!!errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="Your email"
                  autoComplete="email"
                  className={inputClass(!!errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  placeholder="How can we help you?"
                  rows={6}
                  className={inputClass(!!errors.message)}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}