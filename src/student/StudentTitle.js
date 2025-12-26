import React from "react";
import student from "../assets/student.png";
import { FaChalkboardTeacher, FaClipboardList, FaFilePowerpoint } from "react-icons/fa";
import { MdSubscriptions } from "react-icons/md";

export default function StudentTitle() {
    return (
        <div className="bg-gray-50 text-gray-800">
            {/* Hero Section */}
            <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-b-3xl shadow-lg">
                <div className="max-w-2xl space-y-6 animate-fadeInUp">
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                        Need a <span className="text-yellow-300">HOME TUTOR</span>?
                    </h1>
                    <p className="text-lg md:text-xl">
                        We provide <b>qualified & experienced tutors</b> for all classes,
                        subjects, and competitive exams in Patna.
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm md:text-base">
                        <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg hover:scale-105 transition">
                            <FaChalkboardTeacher size={22} /> Enquire about Tutor
                        </div>
                        <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg hover:scale-105 transition">
                            <FaFilePowerpoint size={22} /> Schedule a Demo Class
                        </div>
                        <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg hover:scale-105 transition">
                            <FaClipboardList size={22} /> Subscribe
                        </div>
                        <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg hover:scale-105 transition">
                            <MdSubscriptions size={22} /> Classes Begin at Home
                        </div>
                    </div>
                </div>

                <div className="mt-8 md:mt-0 animate-bounce-slow">
                    <img
                        src={student}
                        alt="Student"
                        className="w-64 md:w-80 drop-shadow-xl"
                    />
                </div>
            </section>

            {/* Guardian Section */}
            {/* <section className="px-6 md:px-16 py-12">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          For Guardians & Parents
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We provide <b>experienced & result-oriented</b> tutors for all levels
          (Nursery – 10+2, JEE, NEET, Graduation, Olympiads, and more). Parents
          get a <b>FREE trial class</b>, and tuition fees are only payable once
          satisfied. Our bureau ensures safety, verified tutors, and full
          guidance throughout the teaching period.
        </p>
      </section> */}



            <section className="px-6 md:px-16 py-12">
                <h2 className="text-2xl font-bold text-indigo-600 mb-8 animate-fadeInUp">
                    For Guardians & Parents
                </h2>

                {/* Intro */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 md:p-8 rounded-2xl shadow-md mb-10 animate-fadeInUp delay-100">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        We provide <b>experienced & result-oriented, well-qualified home tutors</b>
                        for <span className="text-indigo-600 font-semibold">Nursery to 10+2</span>
                        (ICSE, CBSE, NIOS), IIT (Main & Advanced), NEET (Medical), Graduation, Olympiad,
                        and more. Our tutors specialize in <b>Physics, Chemistry, Math, Biology,
                            Accounts, Economics, Commerce, Arts, Sanskrit, English (Spoken & Academic),
                            Computer, Drawing, Music, Dance</b> and other competitive exams in Patna.
                    </p>
                </div>

                {/* Info Points */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 animate-fadeInUp delay-200">
                        <h3 className="font-semibold text-indigo-600 mb-3">For Parents / Students</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>No registration charges for students.</li>
                            <li>
                                <b>One FREE trial class</b>. If not satisfied, you don’t need to pay.
                            </li>
                            <li>
                                Do not pay tutors directly without bureau permission to avoid disputes.
                            </li>
                            <li>
                                Bureau ensures the <b>best teacher available</b> in your locality.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 animate-fadeInUp delay-300">
                        <h3 className="font-semibold text-indigo-600 mb-3">Important Guidelines</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>
                                For any issues/suggestions, <b>contact us immediately</b>.
                            </li>
                            <li>
                                Avoid discussing money matters directly with teachers.
                            </li>
                            <li>
                                Tuition fees are <b>non-refundable</b>, but can be adjusted by
                                assigning another teacher.
                            </li>
                            <li>
                                Stay in touch with our bureau during the teaching period.
                            </li>
                            <li>
                                Do not keep tutors without bureau’s permission, else we are not
                                responsible for any issues.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>


            {/* Areas Section */}
            <section className="px-6 md:px-16 py-12 bg-gray-100">
                <h2 className="text-2xl font-bold text-purple-600 mb-6">
                    Our Best Serviceable Areas
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-gray-700">
                    {[
                        "Patna City",
                        "Kankarbagh",
                        "Boring Rd.",
                        "Rajendra Nagar",
                        "Fraser Rd.",
                        "Exhibition Rd.",
                        "Patliputra",
                        "Danapur",
                        "Saguna More",
                        "Khagol",
                        "Ashiyana More",
                        "Phulwari Sharif",
                    ].map((area, i) => (
                        <span
                            key={i}
                            className="bg-white px-4 py-2 rounded-lg shadow hover:bg-indigo-50 hover:scale-105 transition"
                        >
                            {area}
                        </span>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="px-6 md:px-16 py-12">
                <h2 className="text-2xl font-bold text-pink-600 mb-6">
                    What Parents Say About Us
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        {
                            name: "Vijay Malhotra",
                            role: "Businessman",
                            feedback:
                                "Apna Home Tutorial is the best in Patna. Genuine service with nominal charges.",
                        },
                        {
                            name: "Shashi Bhushan",
                            role: "Government Officer",
                            feedback:
                                "My son's performance improved in just two months with their tutor. Highly satisfied!",
                        },
                        {
                            name: "Dipty Agrawal",
                            role: "Beautician",
                            feedback:
                                "The tutors are supportive and experienced. Great service for children’s education.",
                        },
                        {
                            name: "Kamlesh Kr.",
                            role: "Sub-inspector",
                            feedback:
                                "Tutors are verified and professional. Affordable and reliable service provider.",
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
