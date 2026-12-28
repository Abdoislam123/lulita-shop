import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, type Lang, type TranslationKey } from "../data/translations";
import type { Localized } from "../data/translations";

const KEY = "lulita-lang";

// اللغة الافتراضية للزائر الجديد. غيّرها لـ "ar" لما كل الصفحات تتترجم
function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "ar") return saved;
  } catch {
    /* ignore */
  }
  // أول زيارة: لغة المتصفح
  return navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en";
}

type Vars = Record<string, string | number>;

type LanguageContextType = {
  lang: Lang;
  dir: "ltr" | "rtl";
  isRTL: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, vars?: Vars) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);



export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";
  const tr = (v: Localized) => v[lang];
  // يحدّث اتجاه الصفحة ولغتها
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // الاختيار بيتحفظ لما الزائر يغيّر اللغة بنفسه بس
  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey, vars?: Vars) => {
      let text: string = dictionaries[lang][key] ?? dictionaries.en[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.split(`{${name}}`).join(String(value));
        }
      }
      return text;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL: dir === "rtl",
      setLang,
      toggleLang: () => setLang(lang === "ar" ? "en" : "ar"),
      t,
    }),
    [lang, dir, setLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}