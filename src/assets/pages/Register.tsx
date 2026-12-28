import { useState } from "react";
import { Link } from "react-router-dom";
import PasswordInput from "../../components/PasswordInput";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";

type Form = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
};
type Errors = Partial<Record<keyof Form, TranslationKey>>;

const validate = (f: Form): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = "err.fullName";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "err.email";
  if (!/^01[0125]\d{8}$/.test(f.phone.trim())) e.phone = "err.phone";
  if (f.password.length < 8) e.password = "err.passwordMin8";
  if (f.confirm !== f.password) e.confirm = "err.confirm";
  return e;
};

const inputClass = (hasError: boolean, ltr = false) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-black ${
    ltr ? "rtl:text-right" : ""
  } ${hasError ? "border-red-400" : "border-gray-300"}`;

export default function Register() {
  const { t } = useLanguage();
  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set =
    (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
      setSubmitted(false);
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // TODO: نبعت البيانات للـ API لما نبني الباك
    setSubmitted(true);
  };

  return (
    <div className="grid min-h-[calc(100dvh-100px)] md:grid-cols-2">
      {/* Brand panel (كمبيوتر بس) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand p-12 md:flex">
        <Link to="/" className="font-brand text-3xl font-semibold">
          Lulita
        </Link>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            {t("reg.panelTitle")}
          </h2>
          <p className="mt-3 max-w-sm text-gray-700">{t("reg.panelText")}</p>
        </div>
        <div className="absolute -bottom-20 -inset-e-20 h-72 w-72 rounded-full bg-white/40" />
        <div className="absolute -inset-e-6 top-24 h-28 w-28 rounded-full bg-white/30" />
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold">{t("reg.title")}</h1>
          <p className="mt-2 text-sm text-gray-600">
            {t("reg.haveAccount")}{" "}
            <Link
              to="/login"
              className="font-medium text-black underline underline-offset-4"
            >
              {t("reg.signIn")}
            </Link>
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div>
              <input
                value={form.name}
                onChange={set("name")}
                placeholder={t("reg.name")}
                autoComplete="name"
                className={inputClass(!!errors.name)}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{t(errors.name)}</p>}
            </div>

            <div>
              <input
                type="email"
                dir="ltr"
                value={form.email}
                onChange={set("email")}
                placeholder={t("login.email")}
                autoComplete="email"
                className={inputClass(!!errors.email, true)}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{t(errors.email)}</p>}
            </div>

            <div>
              <input
                dir="ltr"
                value={form.phone}
                onChange={set("phone")}
                placeholder={t("reg.phone")}
                inputMode="tel"
                autoComplete="tel"
                className={inputClass(!!errors.phone, true)}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-500">{t(errors.phone)}</p>}
            </div>

            <div>
              <PasswordInput
                value={form.password}
                onChange={set("password")}
                placeholder={t("reg.password")}
                autoComplete="new-password"
                hasError={!!errors.password}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{t(errors.password)}</p>
              )}
            </div>

            <div>
              <PasswordInput
                value={form.confirm}
                onChange={set("confirm")}
                placeholder={t("reg.confirm")}
                autoComplete="new-password"
                hasError={!!errors.confirm}
              />
              {errors.confirm && (
                <p className="mt-1 text-xs text-red-500">{t(errors.confirm)}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
            >
              {t("reg.submit")}
            </button>

            {submitted && (
              <p className="rounded-xl bg-brand/50 p-3 text-center text-xs text-gray-700">
                {t("reg.note")}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}