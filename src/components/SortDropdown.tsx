import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiCheck } from "react-icons/fi";

type Option = { value: string; label: string };

type Props = {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  label: string;
  ariaLabel: string;
};

export default function SortDropdown({ value, options, onChange, label, ariaLabel }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm transition-colors duration-300 ${
          open ? "border-black" : "border-gray-300 hover:border-black"
        }`}
      >
        <span className="text-gray-500">{label}</span>
        <span className="font-medium">{current.label}</span>
        <FiChevronDown
          size={14}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`absolute end-0 top-full z-30 mt-2 w-60 origin-top rounded-2xl border border-gray-100 bg-white p-1.5 shadow-xl transition-all duration-200 ease-out ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-1 scale-95 opacity-0"
        }`}
      >
        <ul role="listbox">
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-start text-sm transition-colors duration-200 ${
                    selected
                      ? "bg-brand font-medium"
                      : "text-gray-600 hover:bg-brand/40 hover:text-black"
                  }`}
                >
                  {opt.label}
                  {selected && <FiCheck size={15} />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}