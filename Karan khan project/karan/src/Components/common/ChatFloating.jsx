
import { useState } from "react";
import { FaPhone, FaWhatsapp, FaSms, FaTiktok, FaTimes } from "react-icons/fa";

export default function ChatFloating() {
  const [open, setOpen] = useState(false);

  const contacts = [
    { icon: <FaPhone />, bg: "bg-green-400", link: "tel:+1234567890" },
    { icon: <FaWhatsapp />, bg: "bg-green-600", link: "https://wa.me/1234567890" },
    { icon: <FaSms />, bg: "bg-pink-400", link: "sms:+1234567890" },
    { icon: <FaTiktok />, bg: "bg-black", link: "https://www.tiktok.com/@username" },
  ];

  return (
    <div className="fixed right-4 bottom-8 z-100 flex flex-col items-center gap-3">
      {/* Contact icons */}
      <div className={`flex flex-col items-center gap-3 transition-all duration-300`}>
        {contacts.map((c, i) => (
          <a
            key={i}
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-12 h-12 flex items-center justify-center text-white rounded-full shadow-lg transform transition-all duration-500 
              ${open ? "scale-100 opacity-100 translate-y-0" : "scale-0 opacity-0 translate-y-6" }`}
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <span className={`${c.bg} w-12 h-12 flex items-center justify-center rounded-full`}>{c.icon}</span>
          </a>
        ))}
      </div>

      {/* Main toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`mb-10 md:mb-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shadow-lg transform transition-transform duration-300
          ${open ? "rotate-45" : "rotate-0"}`}
      >
        <FaTimes className={`${open ? "block" : "hidden"}`} />
        <FaWhatsapp className={`${open ? "hidden" : "block"}`} />
      </button>
    </div>
  );
}