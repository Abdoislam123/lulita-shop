import { useState } from "react";
import { Link } from "react-router-dom";
import PasswordInput from "../../components/PasswordInput";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";

type Form = { email: string; password: string };
type Errors = Partial<Record<keyof Form, TranslationKey>>;

const validate = (f: Form): Errors => {
  const e: Errors = {};
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "err.email";
  if (f.password.length < 6) e.password = "err.passwordMin6";
  return e;
};

export default function Login() {
  const { t } = useLanguage();
  const [form, setForm] = useState<Form>({ email: "", password: "" });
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
            {t("login.panelTitle")}
          </h2>
          <p className="mt-3 max-w-sm text-gray-700">{t("login.panelText")}</p>
        </div>
        <div className="absolute -bottom-20 -inset-e-20 h-72 w-72 rounded-full bg-white/40" />
        <div className="absolute -inset-e-6 top-24 h-28 w-28 rounded-full bg-white/30" />
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold">{t("login.title")}</h1>
          <p className="mt-2 text-sm text-gray-600">
            {t("login.noAccount")}{" "}
            <Link
              to="/register"
              className="font-medium text-black underline underline-offset-4"
            >
              {t("login.create")}
            </Link>
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div>
              <input
                type="email"
                dir="ltr"
                value={form.email}
                onChange={set("email")}
                placeholder={t("login.email")}
                autoComplete="email"
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-black rtl:text-right ${
                  errors.email ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{t(errors.email)}</p>
              )}
            </div>

            <div>
              <PasswordInput
                value={form.password}
                onChange={set("password")}
                placeholder={t("login.password")}
                autoComplete="current-password"
                hasError={!!errors.password}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{t(errors.password)}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
            >
              {t("login.submit")}
            </button>

            {submitted && (
              <p className="rounded-xl bg-brand/50 p-3 text-center text-xs text-gray-700">
                {t("login.note")}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}