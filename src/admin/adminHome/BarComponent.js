import React, { useState } from "react";
import { HiBars3 } from "react-icons/hi2";
import { RxCross2 } from "react-icons/rx";
import { motion, AnimatePresence } from "framer-motion";

export default function BarComponent() {
  const [showBar, setShowBar] = useState(false);

  const menuItems = [
    "Admin Account",
    "User Profile",
    "User Feedback",
    "General Enquiry",
    "Logout",
  ];

  

  return (
    <div>
      {/* Toggle button (fixed position) */}
      <button
        className="fixed top-4 left-4 z-50 p-2 rounded-md bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
        onClick={() => setShowBar(!showBar)}
      >
        {showBar ? <RxCross2 size={28} /> : <HiBars3 size={28} />}
      </button>

      {/* Sidebar with animation */}
      <AnimatePresence>
        {showBar && (
          <motion.aside
            initial={{ x: "-100%", opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="fixed top-0 left-0 w-64 h-full bg-white text-blue-600 shadow-xl z-40 p-6 pt-20"
          >
            <ul className="space-y-4">
              {menuItems.map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#2563eb",
                    color: "#fff",
                  }}
                  className="p-3 rounded-md font-medium cursor-pointer transition-colors"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
