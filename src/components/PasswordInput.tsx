import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

type Props = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  hasError?: boolean;
  autoComplete?: string;
};

export default function PasswordInput({
  value,
  onChange,
  placeholder,
  hasError,
  autoComplete,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full rounded-xl border bg-white py-3 pl-4 pr-12 text-sm outline-none transition-colors duration-300 focus:border-black ${
          hasError ? "border-red-400" : "border-gray-300"
        }`}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-500 transition-colors duration-300 hover:text-black"
      >
        {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
      </button>
    </div>
  );
}