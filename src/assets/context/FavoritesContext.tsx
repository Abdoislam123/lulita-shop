import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useToast } from "./ToastContext";
type FavoritesContextType = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);
const KEY = "lulita-favorites";

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [ids]);
  
const { showToast } = useToast();

const toggle = (id: string) => {
  const adding = !ids.includes(id);
  setIds((prev) => (adding ? [...prev, id] : prev.filter((x) => x !== id)));
  showToast(adding ? "Added to favorites" : "Removed from favorites");
};

  return (
    <FavoritesContext.Provider
      value={{ ids, isFavorite: (id) => ids.includes(id), toggle }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}