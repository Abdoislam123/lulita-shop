import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { useCatalog } from "../context/useCatalog";
import { products } from "../data/products";

const governorates = [
  "Cairo", "Giza", "Alexandria", "Qalyubia", "Sharqia", "Dakahlia", "Gharbia",
  "Monufia", "Beheira", "Kafr El Sheikh", "Damietta", "Port Said", "Ismailia",
  "Suez", "North Sinai", "South Sinai", "Faiyum", "Beni Suef", "Minya", "Asyut",
  "Sohag", "Qena", "Luxor", "Aswan", "Red Sea", "New Valley", "Matrouh",
];

// قيم مؤقتة: العميل هو اللي يحدد أسعار الشحن الحقيقية
const SHIPPING_FEE = 50;
const FREE_SHIPPING_OVER = 500;

type Form = {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
  notes: string;
};

type Errors = Partial<Record<keyof Form, string>>;

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-black ${
    hasError ? "border-red-400" : "border-gray-300"
  }`;

export default function Checkout() {
  const { items, total, discount, clearCart } = useCart();
  const { t } = useLanguage();
  const { pName } = useCatalog();
  const navigate = useNavigate();

  const [form, setForm] = useState<Form>({
    fullName: "",
    phone: "",
    governorate: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const nameOf = (item: { productId?: string; name: string }) => {
    const p = products.find((x) => x._id === item.productId);
    return p ? pName(p) : item.name;
  };

  const validate = (f: Form): Errors => {
    const e: Errors = {};
    if (f.fullName.trim().length < 3) e.fullName = t("co.errName");
    if (!/^01[0125]\d{8}$/.test(f.phone.trim())) e.phone = t("co.errPhone");
    if (!f.governorate) e.governorate = t("co.errGov");
    if (f.address.trim().length < 10) e.address = t("co.errAddress");
    return e;
  };

  const afterDiscount = total - discount;
  const shipping = afterDiscount >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const grandTotal = afterDiscount + shipping;

  const set = (key: keyof Form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // TODO: نبعت الطلب للـ API لما نبني الباك
    const orderNumber = "LUL-" + Math.floor(100000 + Math.random() * 900000);

    navigate("/order-success", {
      state: { orderNumber, total: grandTotal, name: form.fullName },
    });
    clearCart();
  };  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">{t("co.empty")}</h1>
        <Link to="/shop" className="mt-4 inline-block underline">
          {t("co.backShop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <h1 className="font-display text-3xl font-semibold">{t("co.title")}</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]"
      >
        {/* Delivery details */}
        <div className="space-y-4">
          <h2 className="font-semibold">{t("co.delivery")}</h2>

          <div>
            <input
              value={form.fullName}
              onChange={set("fullName")}
              placeholder={t("co.fullName")}
              autoComplete="name"
              className={inputClass(!!errors.fullName)}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
          </div>

          <div>
            <input
              value={form.phone}
              onChange={set("phone")}
              placeholder={t("co.phone")}
              inputMode="tel"
              autoComplete="tel"
              className={inputClass(!!errors.phone)}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>

          <div>
            <select
              value={form.governorate}
              onChange={set("governorate")}
              className={inputClass(!!errors.governorate)}
            >
              <option value="">{t("co.gov")}</option>
              {governorates.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            {errors.governorate && <p className="mt-1 text-xs text-red-500">{errors.governorate}</p>}
          </div>

          <div>
            <textarea
              value={form.address}
              onChange={set("address")}
              placeholder={t("co.address")}
              rows={3}
              autoComplete="street-address"
              className={inputClass(!!errors.address)}
            />
            {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
          </div>

          <textarea
            value={form.notes}
            onChange={set("notes")}
            placeholder={t("co.notes")}
            rows={2}
            className={inputClass(false)}
          />

          <div className="rounded-xl border border-black bg-brand/40 p-4 text-sm">
            <p className="font-medium">{t("co.cod")}</p>
            <p className="mt-1 text-gray-600">{t("co.codNote")}</p>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl bg-gray-50 p-6">
          <h2 className="font-display text-xl font-semibold">{t("co.summary")}</h2>

          <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto px-1 py-1">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <div className="relative">
  <img src={item.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">
  {item.qty}
</span>
</div>
                <p className="flex-1 text-sm">{nameOf(item)}</p>
                <p className="text-sm font-medium">{item.price * item.qty} {t("currency")}</p>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">{t("cart.subtotal")}</span>
              <span>{total} {t("currency")}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">{t("co.discount")}</span>
                <span>-{discount} {t("currency")}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">{t("co.shipping")}</span>
              <span>{shipping === 0 ? t("co.free") : `${shipping} ${t("currency")}`}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-semibold">
              <span>{t("co.total")}</span>
              <span>{grandTotal} {t("currency")}</span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            {t("co.place")}
          </button>
        </aside>
      </form>
    </div>
  );
}