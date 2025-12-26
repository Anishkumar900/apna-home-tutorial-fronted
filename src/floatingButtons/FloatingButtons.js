import React from "react";
import { PiPhoneCallBold } from "react-icons/pi";
import { RiWhatsappFill } from "react-icons/ri";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-40 right-6 flex flex-col gap-4 z-50">
      {/* Phone Button */}
      <a
        href="tel:+917903461477"
        className="relative group bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
      >
        <PiPhoneCallBold size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-black text-white text-sm px-2 py-1 rounded-md transition-opacity duration-300 whitespace-nowrap">
          Call Us
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917903461477"
        target="_blank"
        rel="noopener noreferrer"
        className="relative group bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <RiWhatsappFill size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-black text-white text-sm px-2 py-1 rounded-md transition-opacity duration-300 whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
