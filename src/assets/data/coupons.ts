export type Coupon = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder?: number;
};

// أكواد تجريبية: العميل يحدد الأكواد الحقيقية
export const coupons: Coupon[] = [
  { code: "LULITA10", type: "percent", value: 10 },
  { code: "WELCOME50", type: "fixed", value: 50, minOrder: 300 },
];

export const findCoupon = (code: string) =>
  coupons.find((c) => c.code === code.trim().toUpperCase());