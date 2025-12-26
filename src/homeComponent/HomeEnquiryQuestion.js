import React, { useState } from "react";
import { MdOutlineKeyboardArrowUp, MdOutlineKeyboardArrowDown } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

export default function HomeEnquiryQuestion() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "💬 How do I book a home tutor through Apna Home Tuition?",
      answer:
        "✅ You can call or fill out our enquiry form. Based on your child's class, subject, and location, we will match you with a suitable and verified tutor within 24–48 hours.",
    },
    {
      question: "🆓 Are your tutors qualified and verified?",
      answer:
        "✅ Yes, all our tutors go through a strict verification process. They are academically qualified, experienced, and background-checked for safety and reliability.",
    },
    {
      question: "📋 Can I choose between a male or female tutor?",
      answer:
        "✅ Absolutely. We understand the importance of comfort and safety, especially for younger students. You can specify your preference for a male or female tutor.",
    },
    {
      question: "🎯 What classes and subjects do you cover?",
      answer:
        "✅ We provide tutors for Classes 1 to 12 (CBSE, ICSE & State Boards), covering all major subjects including Maths, Science, English, Hindi, and Social Studies.",
    },
    {
      question: "📝 Do you offer demo classes before finalizing a tutor?",
      answer:
        "✅ Yes, we offer a free demo session so you can assess the teaching style and compatibility before committing to regular sessions.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="px-6 md:px-12 lg:px-20 py-12 bg-gray-50">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="rounded-md shadow-md cursor-pointer border bg-white overflow-hidden"
            onClick={() => toggleFAQ(index)}
          >
            <div className="p-4 w-full flex justify-between items-center hover:bg-black hover:text-white transition-colors duration-300 rounded-t-md">
              <p className="font-medium">{faq.question}</p>
              {openIndex === index ? (
                <MdOutlineKeyboardArrowUp size={28} />
              ) : (
                <MdOutlineKeyboardArrowDown size={28} />
              )}
            </div>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="p-4 text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-b-md">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <section className="px-6 md:px-16 py-12 bg-gray-100">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          What Parents Say
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: "Vijay Malhotra",
              role: "Businessman",
              feedback:
                "This bureau is genuine and charges nominal fees. Best tutors in Patna.",
            },
            {
              name: "Shashi Bhushan",
              role: "Govt Officer",
              feedback:
                "My child’s performance improved in just 2 months with their tutor.",
            },
            {
              name: "Dipty Agrawal",
              role: "Beautician",
              feedback:
                "Tutors are supportive, experienced, and professional. Highly recommended!",
            },
            {
              name: "Kamlesh Kr.",
              role: "Sub-inspector",
              feedback:
                "Affordable and reliable service provider. Tutors are verified and skilled.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <p className="italic text-gray-700 mb-4">“{t.feedback}”</p>
              <h4 className="font-semibold text-indigo-600">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
