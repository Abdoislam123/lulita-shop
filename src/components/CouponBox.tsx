import { useState } from "react";
import { FiTag, FiX } from "react-icons/fi";
import { useCart } from "../assets/context/CartContext";
import { useToast } from "../assets/context/ToastContext";

export default function CouponBox() {
  const { coupon, discount, applyCoupon, removeCoupon } = useCart();
  const { showToast } = useToast();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const res = applyCoupon(code);
    if (res.ok) {
      setCode("");
      setError("");
      showToast("Coupon applied");
    } else {
      setError(res.message);
    }
  };

  if (coupon) {
    return (
      <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm">
        <span className="inline-flex items-center gap-2">
          <FiTag size={15} />
          <strong>{coupon.code}</strong>
          <span className="text-gray-500">
            {discount > 0 ? `(-${discount} EGP)` : "(minimum order not met)"}
          </span>
        </span>
        <button onClick={removeCoupon} aria-label="Remove coupon">
          <FiX size={16} />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="mt-4">
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError("");
          }}
          placeholder="Coupon code"
          className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm uppercase outline-none transition-colors duration-300 placeholder:normal-case focus:border-black"
        />
        <button className="rounded-xl bg-black px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800">
          Apply
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </form>
  );
}