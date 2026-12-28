import { FaWhatsapp } from "react-icons/fa";

// الرقم بالصيغة الدولية من غير + ولا صفر: 20 ثم الرقم من غير الصفر
const PHONE = "201003005888";
const MESSAGE = "Hello Lulita, I have a question";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed inset-e-4 bottom-20 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-105 md:bottom-6"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}