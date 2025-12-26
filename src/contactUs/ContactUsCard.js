import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react"; // icons
import HomeEnquiry from "../homeComponent/HomeEnquiry";

export default function ContactUsCard() {
  return (
    <div className="px-6 md:px-12 lg:px-20 py-16 bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Contact <span className="text-orange-600">Us</span>
        </h2>
        <p className="mt-3 text-gray-600 text-lg">
          We always care about your <span className="font-semibold">Future</span>
        </p>
      </motion.div>

      {/* Content Grid */}
      <div className=" gap-12 items-start">
        {/* Left Side - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            Our Office
          </h3>
          <div className="space-y-5 text-gray-600">
            <div className="flex items-start gap-4">
              <MapPin className="text-orange-500 w-6 h-6 mt-1" />
              <p>
                Office - Nagina Nagar, Near Kali Mandir, Wasudev Path, Kumhrar,
                Patna 800026
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-orange-500 w-6 h-6" />
              <a
                href="tel:+917903461477"
                className="text-gray-700 hover:text-orange-600 transition"
              >
                +91 7903461477
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-orange-500 w-6 h-6" />
              <a
                href="mailto:anishunique900@gmail.com"
                className="text-gray-700 hover:text-orange-600 transition"
              >
                anishunique900@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-orange-500 w-6 h-6" />
              <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
            </div>
          </div>

          {/* Social Links Placeholder */}
          <div className="mt-8">
            <p className="font-medium text-gray-700 mb-3">Follow Us</p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                F
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                T
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                I
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-8 text-white shadow-lg"
        >
          <h3 className="text-xl font-semibold mb-3">Get In Touch</h3>
          <p className="mb-6 text-sm md:text-base text-orange-50">
            Fill this form for tutoring assistance, we will get back to you
            soon.
          </p>

          {/* Your Form */}

        </motion.div>
      </div>
      <div className="bg-white rounded-xl shadow-md">
        <HomeEnquiry />
      </div>
    </div>
  );
}
