import { useState } from "react";
import { Link } from "react-router-dom";
import PasswordInput from "../../components/PasswordInput";

type Form = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
};
type Errors = Partial<Record<keyof Form, string>>;

const validate = (f: Form): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = "Please enter your full name";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (!/^01[0125]\d{8}$/.test(f.phone.trim()))
    e.phone = "Enter a valid Egyptian mobile number (e.g. 01012345678)";
  if (f.password.length < 8) e.password = "Password must be at least 8 characters";
  if (f.confirm !== f.password) e.confirm = "Passwords do not match";
  return e;
};

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-black ${
    hasError ? "border-red-400" : "border-gray-300"
  }`;

export default function Register() {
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
    <div className="grid min-h-[calc(100vh-64px)] md:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand p-12 md:flex">
        <Link to="/" className="font-display text-3xl font-semibold">
          Lulita
        </Link>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Join Lulita
          </h2>
          <p className="mt-3 max-w-sm text-gray-700">
            Create an account to check out faster and track your orders.
          </p>
        </div>
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/40" />
        <div className="absolute -right-6 top-24 h-28 w-28 rounded-full bg-white/30" />
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold">Create account</h1>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-black underline underline-offset-4">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div>
              <input
                value={form.name}
                onChange={set("name")}
                placeholder="Full name"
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
                placeholder="Email address"
                autoComplete="email"
                className={inputClass(!!errors.email)}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            <div>
              <input
                value={form.phone}
                onChange={set("phone")}
                placeholder="Mobile number"
                inputMode="tel"
                autoComplete="tel"
                className={inputClass(!!errors.phone)}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
            </div>

            <div>
              <PasswordInput
                value={form.password}
                onChange={set("password")}
                placeholder="Password (min 8 characters)"
                autoComplete="new-password"
                hasError={!!errors.password}
              />
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
            </div>

            <div>
              <PasswordInput
                value={form.confirm}
                onChange={set("confirm")}
                placeholder="Confirm password"
                autoComplete="new-password"
                hasError={!!errors.confirm}
              />
              {errors.confirm && <p className="mt-1 text-xs text-red-500">{errors.confirm}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
            >
              Create account
            </button>

            {submitted && (
              <p className="rounded-xl bg-brand/50 p-3 text-center text-xs text-gray-700">
                Form is valid. Registration will work once the server is connected.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}