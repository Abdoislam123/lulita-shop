import { Link, Navigate, useLocation } from "react-router-dom";
import { FiCheck } from "react-icons/fi";

type State = { orderNumber: string; total: number; name: string } | null;

export default function OrderSuccess() {
  const state = useLocation().state as State;

  // لو حد فتح الصفحة مباشرة من غير طلب
  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand">
        <FiCheck size={30} />
      </div>
      <h1 className="mt-6 font-display text-3xl font-semibold">Thank you, {state.name.split(" ")[0]}!</h1>
      <p className="mt-2 text-gray-600">Your order has been placed successfully.</p>

      <div className="mt-6 rounded-2xl bg-gray-50 p-5 text-sm">
        <p className="text-gray-500">Order number</p>
        <p className="mt-1 text-lg font-semibold">{state.orderNumber}</p>
        <p className="mt-3 text-gray-500">Amount to pay on delivery</p>
        <p className="mt-1 text-lg font-semibold">{state.total} EGP</p>
      </div>

      <p className="mt-5 text-sm text-gray-500">
        We will contact you soon to confirm your order.
      </p>

      <Link
        to="/shop"
        className="mt-8 inline-block rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
      >
        Continue shopping
      </Link>
    </div>
  );
}