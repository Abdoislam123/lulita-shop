import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { findCoupon, type Coupon } from "../data/coupons";

export type CartItem = {
  id: string; // لو المنتج له حجم: id المنتج + الحجم
  productId?: string;
  name: string;
  size?: string;
  price: number;
  image: string;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  count: number;
  total: number; // الإجمالي قبل الخصم
  coupon: Coupon | null;
  discount: number;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("lulita-cart") ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("lulita-cart", JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const addItem: CartContextType["addItem"] = (item, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...item, qty }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id: string, qty: number) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
  };

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  // الخصم بيتحسب من جديد مع كل تغيير في السلة
  const couponActive = coupon !== null && total >= (coupon.minOrder ?? 0);
  const discount = couponActive
    ? Math.min(
        total,
        coupon.type === "percent"
          ? Math.round((total * coupon.value) / 100)
          : coupon.value
      )
    : 0;

  const applyCoupon: CartContextType["applyCoupon"] = (code) => {
    const found = findCoupon(code);
    if (!found) return { ok: false, message: "Invalid coupon code" };
    if (found.minOrder && total < found.minOrder)
      return { ok: false, message: `Minimum order is ${found.minOrder} EGP` };
    setCoupon(found);
    return { ok: true, message: "Coupon applied" };
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQty,
        clearCart,
        count,
        total,
        coupon,
        discount,
        applyCoupon,
        removeCoupon: () => setCoupon(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}