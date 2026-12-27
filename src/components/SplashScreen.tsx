import { useEffect, useState , useLayoutEffect} from "react";


// خليها false لو عاوز الشاشة تظهر مع كل Refresh (مفيد وقت التجربة)
const SHOW_ONCE_PER_SESSION = false;
const KEY = "lulita-splash-seen";
const DURATION = 1800; // مدة العرض بالمللي ثانية

function alreadySeen() {
  if (!SHOW_ONCE_PER_SESSION) return false;
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export default function SplashScreen() {
  const [visible, setVisible] = useState(() => !alreadySeen());
  const [leaving, setLeaving] = useState(false);
  const active = visible && !leaving;

useLayoutEffect(() => {
  if (active) document.documentElement.dataset.splash = "on";
  else delete document.documentElement.dataset.splash;
  return () => {
    delete document.documentElement.dataset.splash;
  };
}, [active]);

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = "hidden";
    const fadeTimer = setTimeout(() => setLeaving(true), DURATION);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
    }, DURATION + 600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Lulita"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img src="/lulitashop.jpeg" alt="" className="splash-pop h-20 w-20 object-contain" />
      <p className="splash-fade-up mt-4 font-display text-4xl font-semibold">
        Lulita
      </p>
      <div className="mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-white/60">
        <div className="splash-bar h-full w-full rounded-full bg-black" />
      </div>
    </div>
  );
}