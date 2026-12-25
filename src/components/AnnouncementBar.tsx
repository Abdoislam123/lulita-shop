import { useEffect, useState } from "react";

// رسائل مؤقتة: لازم تكون حقيقية وبتنطبق فعلاً
const messages = [
  "Free shipping on orders over 500 EGP",
  "Cash on delivery available",
  "Original products, carefully selected",
];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % messages.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-brand text-center text-xs font-medium">
      <p key={i} className="announce-fade px-4 py-2">
        {messages[i]}
      </p>
    </div>
  );
}