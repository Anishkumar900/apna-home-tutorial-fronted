import React from 'react';
import { motion } from 'framer-motion';
import fontimg from '../assets/fontimg.png';
import academicSupport from '../assets/academicSupport.png';
import languageCommunication from "../assets/language&Communication.png";
import support247 from "../assets/support&Familiar.png";
import femaleTutors from '../assets/femaleTutors.png';
import maleTutors from "../assets/maleTutors.png";
import { MdSchool } from "react-icons/md";
import { FaChalkboardTeacher, FaUsers, FaStar } from "react-icons/fa";

export default function HomeCart() {
  return (
    <div>

      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-b-3xl shadow-lg">
        <div className="max-w-2xl space-y-6 animate-fadeInUp">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Find the <span className="text-yellow-300">Best Tutors</span> for
            Your Child
          </h1>
          <p className="text-lg md:text-xl">
            Qualified, experienced, and result-oriented tutors for all subjects,
            classes, and competitive exams.
          </p>
          <a
            href="https://wa.me/917903461477?text=Thank%20you%20for%20reaching%20out%20to%20Apna%20Home%20Tutorial.%20We%20will%20contact%20you%20shortly."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-yellow-400 text-indigo-900 font-semibold rounded-lg shadow hover:scale-105 transition inline-block"
          >
            Join as a Tutor
          </a>

        </div>
        <div className="mt-8 md:mt-0 animate-bounce-slow">
          <MdSchool size={180} className="drop-shadow-2xl" />
        </div>
      </section>
      <div className="px-6 md:px-12 lg:px-20 py-12 bg-gray-50">

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Section - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Home Tutors in Patna
            </h2>
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-3">
              Why Choose Perfect Tutor?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Perfect Tutor helps parents and students find skilled home tutors
              who provide personalized attention across all subjects. Parents and
              students can easily explore details about top tutors, including
              their qualifications, teaching techniques, reviews, fees, and more.
            </p>
          </motion.div>

          {/* Right Section - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex justify-center"
          >
            <img
              src={fontimg}
              alt="Perfect Tutor - Learning Support"
              className="w-64 md:w-80 lg:w-[400px] h-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Academic Support Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 text-center mb-8">
            Academic & Learning Support
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

            {/* Academic Support */}
            <motion.div whileHover={{ scale: 1.05 }} className="transition">
              <img src={academicSupport} alt="Academic Support" className="mx-auto md:mx-0 w-24 h-24 mb-4" />
              <h4 className="text-lg font-semibold text-gray-700 mb-2">📘 Academic Support</h4>
              <p className="text-gray-600">For All Classes:</p>
              <ul className="text-gray-600 mt-2 space-y-1">
                <li>📌 All Subjects – Playgroup to Class 12</li>
                <li>📌 Math & Science (Special) – Class 8 to 10</li>
                <li>📌 Physics / Chemistry / Math / Biology – Class 11 & 12 (IIT/NEET Prep)</li>
                <li>📌 Commerce (Accounts / Business Studies / Economics)</li>
                <li>📌 Arts & Humanities</li>
              </ul>
            </motion.div>

            {/* Language & Communication */}
            <motion.div whileHover={{ scale: 1.05 }} className="transition">
              <img src={languageCommunication} alt="Language & Communication" className="mx-auto md:mx-0 w-24 h-24 mb-4" />
              <h4 className="text-lg font-semibold text-gray-700 mb-2">🗣️ Language & Communication</h4>
              <p className="text-gray-600">Language Experts:</p>
              <ul className="text-gray-600 mt-2 space-y-1">
                <li>📌 Spoken English & Foreign Languages</li>
                <li>📌 Hindi & Sanskrit Specialists</li>
                <li>📌 CBSE, ICSE, ISC, IGCSE, IB, NIOS & State Boards</li>
              </ul>
            </motion.div>

            {/* 24x7 Support */}
            <motion.div whileHover={{ scale: 1.05 }} className="transition">
              <img src={support247} alt="24x7 Support" className="mx-auto md:mx-0 w-24 h-24 mb-4" />
              <h4 className="text-lg font-semibold text-gray-700 mb-2">⏰ 24×7 Support & Guidance</h4>
              <ul className="text-gray-600 mt-2 space-y-1">
                <li>📌 Round-the-clock academic help</li>
                <li>📌 Instant doubt resolution via calls & chats</li>
                <li>📌 Friendly & approachable tutors</li>
                <li>📌 Regular parent–tutor feedback sessions</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Tutors Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
            👩‍🏫👨‍🏫 Male & Female Tutors Available
          </h3>
          <p className="text-gray-600 mb-8">
            Choose tutors as per your comfort & schedule. Expert tutors at your doorstep in Patna.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Female Tutors */}
            <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
              <img src={femaleTutors} alt="Female Tutors" className="mx-auto w-28 h-28 mb-4" />
              <h4 className="text-lg font-semibold text-gray-700 mb-2">👩‍🏫 Verified Female Tutors</h4>
              <ul className="text-gray-600 space-y-1">
                <li>✅ Trusted by 100+ parents in Patna</li>
                <li>🧕 Calm, patient, and safety-first</li>
                <li>📚 Best for primary & middle school students</li>
              </ul>
            </motion.div>

            {/* Male Tutors */}
            <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
              <img src={maleTutors} alt="Male Tutors" className="mx-auto w-28 h-28 mb-4" />
              <h4 className="text-lg font-semibold text-gray-700 mb-2">🧑‍🏫 Verified Male Tutors</h4>
              <ul className="text-gray-600 space-y-1">
                <li>✅ Subject experts for senior classes</li>
                <li>📘 Strong in Math, Science & English</li>
                <li>🕐 Flexible evening & weekend slots</li>
              </ul>
            </motion.div>

          </div>
        </motion.div>

      </div>

      <section className="px-6 md:px-16 py-12">
        <h2 className="text-2xl font-bold text-indigo-600 mb-8">
          Why Choose Our Tutors?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <FaChalkboardTeacher size={40} />,
              title: "Qualified Tutors",
              desc: "All our tutors are verified and highly experienced in their subjects.",
            },
            {
              icon: <FaUsers size={40} />,
              title: "Personalized Learning",
              desc: "One-to-one sessions designed to match your child’s pace and needs.",
            },
            {
              icon: <FaStar size={40} />,
              title: "Proven Results",
              desc: "Our students consistently achieve academic excellence.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 animate-fadeInUp delay-200"
            >
              <div className="text-indigo-600 mb-4">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
