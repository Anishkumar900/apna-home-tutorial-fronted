import React from "react";
import { motion } from "framer-motion";
import img from "../assets/serviceBanner.png";
import work from "../assets/work.png";
import { useNavigate } from "react-router-dom";

export default function OurProgramCart() {
  const navigate=useNavigate();

  const goToContact=()=>{
      navigate("/contact-us")
  }
  return (
    <div className="px-6 md:px-12 lg:px-20 py-12 bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white p-10 shadow-xl"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Empowering Students with Stress-Free Home Tuition Services
        </h2>
        <p className="mb-2 text-lg">
          Building Stronger Futures with Seamless Home Tuition Support
        </p>
        <p className="mb-6 text-sm md:text-base max-w-3xl">
          Being a trusted home tutoring platform, Perfect Tutor serves teachers,
          students, and parents for convenient learning.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={goToContact}
          className="text-orange-600 bg-white px-6 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
        >
          Contact Us
        </motion.button>
      </motion.div>

      {/* Services Section */}
      <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Services</h3>
          <p className="text-gray-600 leading-relaxed">
            Our core service areas offer parents, students, private home tutors,
            online tutors, and users a fair choice of affordable home tutoring.
            We maintain full transparency in connecting students with home tutors,
            helping them accomplish academic goals with professional guidance.
            Our top priority is to provide quality education through qualified and
            experienced teachers.
          </p>
        </div>
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          src={img}
          alt="Service Banner"
          className="rounded-xl shadow-lg"
        />
      </div>

      {/* Facilities Section */}
      <div className="mt-20">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Our Facilities
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Facility Card */}
          {[
            {
              title: "Qualified and Experienced Tutors",
              desc: "Perfect Tutor connects students with professional, qualified, and experienced tutors for affordable home tutoring services.",
            },
            {
              title: "100% Verified and Accurate Leads",
              desc: "Tutors get accurate and verified leads after successful profile verification. Explore our subscription plans for more.",
            },
            {
              title: "Transparent and Hassle-Free Services",
              desc: "We ensure transparency and privacy with secure payment methods and no hidden terms.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
            >
              <h4 className="text-lg font-semibold text-orange-600 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="mt-20 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Process</h3>
        <motion.img
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src={work}
          alt="Our Process"
          className="mx-auto rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
