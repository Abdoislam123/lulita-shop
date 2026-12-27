import { useEffect, useState } from "react";
import { FiGlobe } from "react-icons/fi";
import { useLanguage } from "../assets/context/LanguageContext"; // عدّل المسار

const keys = ["announce.shipping", "announce.cod", "announce.original"] as const;

export default function AnnouncementBar() {
  const { t, toggleLang } = useLanguage();
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % keys.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-brand text-center text-xs font-medium">
      <p key={i} className="announce-fade px-4 py-2 md:px-28">
        {t(keys[i], { amount: 500 })}
      </p>

      {/* زرار اللغة: كمبيوتر بس */}
      <button
        onClick={toggleLang}
        aria-label={t("lang.switchLabel")}
        className="absolute inset-y-0 end-4 hidden items-center gap-1.5 text-xs font-medium transition-opacity duration-300 hover:opacity-70 md:flex"
      >
        <FiGlobe size={13} />
        {t("lang.other")}
      </button>
    </div>
  );
}