type Props = {
  sizes: { label: string; price: number }[];
  value: number;
  onChange: (index: number) => void;
};

export default function SizeSelector({ sizes, value, onChange }: Props) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-widest text-gray-500">
        Size
      </p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onChange(i)}
            aria-pressed={i === value}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-300 ${
              i === value
                ? "border-black bg-black text-white"
                : "border-gray-300 hover:border-black"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}