import axios from "axios";
import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const baseURL = process.env.REACT_APP_API_BASE_URL;

export default function StudentQuery() {
    const [formData, setFormData] = useState({
        name: "",
        phoneNumber: "",
        email: "",
        studentQuery: "",
    });

    const [submitting, setSubmitting] = useState(false); // 👈 new state

    // Handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle submit (send to WhatsApp)
    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true); // disable button

        // Reset previous toasts and show loading
        toast.dismiss();
        const loadingToast = toast.loading("Submitting...");

        axios
            .post(`${baseURL}/user/api/v1/student-query`, formData, {
                headers: { "Content-Type": "application/json" },
            })
            .then((res) => {
                toast.dismiss(loadingToast);
                toast.success("Query added successfully!");

                // Optional: Reset form after success
                setFormData({
                    name: "",
                    phoneNumber: "",
                    email: "",
                    studentQuery: "",
                });
            })
            .catch((err) => {
                toast.dismiss(loadingToast);
                toast.error("Something went wrong! Please try again.");
            })
            .finally(() => {
                setSubmitting(false); // re-enable button
            });
    };

    return (
        <section className="px-6 md:px-16 py-12 bg-gradient-to-r from-indigo-50 to-purple-50">
            <Toaster position="top-right" reverseOrder={false} />
            <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12 animate-fadeInUp">
                {/* Heading */}
                <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
                    Get in Touch ✨
                </h2>
                <p className="text-gray-600 text-center mb-10">
                    Have a question or want to join <b>Apna Home Tutorial?</b> <br />
                    Fill out the form and we’ll get back to you shortly.
                </p>

                {/* Form */}
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Name */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition"
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            placeholder="+91 9876543210"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="example@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition"
                        />
                    </div>

                    {/* Query */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Your Query
                        </label>
                        <textarea
                            name="studentQuery"
                            rows="4"
                            placeholder="Write your query here..."
                            value={formData.studentQuery}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition"
                            required
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            type="submit"
                            disabled={submitting} // 👈 disable while submitting
                            className={`px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg transition transform duration-200 ${
                                submitting ? "opacity-50 cursor-not-allowed" : "hover:scale-105 hover:shadow-xl"
                            }`}
                        >
                            {submitting ? "Submitting..." : "Submit Query"} {/* 👈 dynamic text */}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
