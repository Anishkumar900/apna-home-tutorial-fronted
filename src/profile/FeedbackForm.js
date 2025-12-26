import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { Toaster, toast } from "react-hot-toast";
import axios from "axios";

const baseURL = process.env.REACT_APP_API_BASE_URL;

export default function FeedbackForm({ user }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(null);
    const [submitting, setSubmitting] = useState(false); // 👈 new state
    const [feedback, setFeedback] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        role: "Student",
        feedback: "",
        rating: 0,
    });

    const feedbackHandler = (e) => {
        const { name, value } = e.target;
        setFeedback({
            ...feedback,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please provide a rating!");
            return;
        }

        setSubmitting(true); // 👈 disable button

        const updatedFeedback = { ...feedback, rating: rating };
        setFeedback(updatedFeedback);

        const token = localStorage.getItem("token");

        axios
            .post(`${baseURL}/user/api/auth/v1/feedback`, updatedFeedback, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            })
            .then((res) => {
                toast.success("Feedback added!");
                setFeedback({
                    name: user.name,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                    role: user.role,
                    feedback: "",
                    rating: 0,
                });
                setRating(0);
            })
            .catch((err) => {
                toast.error("Something went wrong!");
            })
            .finally(() => {
                setSubmitting(false); // 👈 re-enable button
            });
    };

    useEffect(() => {
        setFeedback({
            name: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
        });
    }, [user]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
            <Toaster position="top-right" reverseOrder={false} />
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-xl w-full transform transition duration-500 "
            >
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Share Your Feedback 🌟
                </h2>

                {/* Star Rating */}
                <div className="flex justify-center mb-6 space-x-2">
                    {[...Array(5)].map((star, index) => {
                        const ratingValue = index + 1;
                        return (
                            <label key={index}>
                                <input
                                    type="radio"
                                    name="rating"
                                    value={ratingValue}
                                    className="hidden"
                                    onClick={() => setRating(ratingValue)}
                                />
                                <FaStar
                                    size={32}
                                    className={`cursor-pointer transition-transform transform hover:scale-110 ${
                                        ratingValue <= (hover || rating)
                                            ? "text-yellow-400"
                                            : "text-gray-300"
                                    }`}
                                    onMouseEnter={() => setHover(ratingValue)}
                                    onMouseLeave={() => setHover(null)}
                                />
                            </label>
                        );
                    })}
                </div>

                {/* Textarea */}
                <textarea
                    name="feedback"
                    className="w-full h-32 p-3 border-2 border-purple-300 rounded-lg focus:outline-none text-gray-700 transition-all duration-300"
                    placeholder="Write your feedback..."
                    value={feedback.feedback}
                    onChange={feedbackHandler}
                    required
                ></textarea>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={submitting} // 👈 disable while submitting
                    className={`mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg shadow-md transition-all duration-300 transform ${
                        submitting
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:shadow-lg hover:scale-105"
                    }`}
                >
                    {submitting ? "Submitting..." : "Submit Feedback"} {/* 👈 dynamic text */}
                </button>
            </form>
        </div>
    );
}
