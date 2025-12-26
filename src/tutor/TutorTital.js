import React from "react";
import { FaChalkboardTeacher, FaUsers, FaStar } from "react-icons/fa";
import { MdSchool } from "react-icons/md";

export default function TutorTital() {
    return (
        <div className="bg-gray-50 text-gray-800">
            {/* Hero Section */}
            <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-b-3xl shadow-lg">
                <div className="max-w-2xl space-y-6 animate-fadeInUp">
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                        Become a{" "}
                        <span className="text-yellow-300">Tutor with Apna Home Tutors</span>{" "}
                        in Patna
                    </h1>
                    <p className="text-lg md:text-xl">
                        Join our network of qualified, experienced, and result-oriented
                        tutors. Get regular student connections, 24/7 support, and the
                        opportunity to build a strong teaching career.
                    </p>
                    <a
                        href="https://wa.me/917903461477?text=Hello,%20I%20want%20to%20join%20as%20a%20tutor"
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

            {/* Why Join Us */}
            <section className="px-6 md:px-16 py-12">
                <h2 className="text-2xl font-bold text-indigo-600 mb-8">
                    Why Join Apna Home Tutors?
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            icon: <FaChalkboardTeacher size={40} />,
                            title: "Verified Opportunities",
                            desc: "Get connected with genuine students who are verified by our bureau.",
                        },
                        {
                            icon: <FaUsers size={40} />,
                            title: "One-to-One Teaching",
                            desc: "Engage with students directly at their homes or online with personalized sessions.",
                        },
                        {
                            icon: <FaStar size={40} />,
                            title: "Career Growth",
                            desc: "Earn well, gain teaching experience, and build long-term trust with parents and students.",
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

            {/* Services for Tutors */}
            <section className="px-6 md:px-16 py-12 bg-gray-100">
                <h2 className="text-2xl font-bold text-purple-600 mb-8">
                    Benefits for Tutors
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow hover:bg-indigo-50 transition animate-fadeInUp">
                        <h3 className="font-semibold text-indigo-600 mb-2">
                            Regular Student Leads
                        </h3>
                        <p className="text-gray-600">
                            Get matched with students in your locality for various subjects
                            from Nursery to Graduation.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow hover:bg-indigo-50 transition animate-fadeInUp delay-100">
                        <h3 className="font-semibold text-indigo-600 mb-2">
                            Exam Preparation
                        </h3>
                        <p className="text-gray-600">
                            Teach students preparing for JEE, NEET, Olympiads, and other
                            competitive exams.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow hover:bg-indigo-50 transition animate-fadeInUp delay-200">
                        <h3 className="font-semibold text-indigo-600 mb-2">
                            Languages & Arts
                        </h3>
                        <p className="text-gray-600">
                            Opportunities for tutors in English, Sanskrit, Spoken English,
                            Drawing, Dance, and Music.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow hover:bg-indigo-50 transition animate-fadeInUp delay-300">
                        <h3 className="font-semibold text-indigo-600 mb-2">
                            24/7 Bureau Support
                        </h3>
                        <p className="text-gray-600">
                            Our team provides continuous assistance to tutors for any issues
                            or queries.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tutor Testimonials */}
            <section className="px-6 md:px-16 py-12 bg-gray-100">
                <h2 className="text-2xl font-bold text-indigo-600 mb-6">
                    What Our Tutors Say
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        {
                            name: "Rahul Sharma",
                            role: "Physics Tutor",
                            feedback:
                                "Apna Home Tutors helped me find regular students. Payments are on time, and the bureau is supportive.",
                        },
                        {
                            name: "Ananya Singh",
                            role: "English & Spoken Trainer",
                            feedback:
                                "I love teaching here. I get opportunities to teach motivated students, and the bureau always provides assistance.",
                        },
                        {
                            name: "Amit Kumar",
                            role: "Mathematics Tutor",
                            feedback:
                                "This platform gave me stable income and recognition in Patna. Students are genuine and eager to learn.",
                        },
                        {
                            name: "Priya Verma",
                            role: "Biology & NEET Mentor",
                            feedback:
                                "A professional bureau with good management. I get consistent classes and full support for career growth.",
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
