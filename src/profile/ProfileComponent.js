import React, { useContext, useEffect, useState } from 'react';
import Header from '../barComponent/Header';
import Footer from '../barComponent/Footer';
import { UserContext } from '../context/UseContextProvider';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import profile from '../assets/profile.png';
import FeedbackForm from './FeedbackForm';
import Loader from '../loader/Loader';

export default function ProfileComponent() {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const checkUser = async () => {
            await new Promise(resolve => setTimeout(resolve, 500)); // simulate fetch delay
            if (!user) {
                navigate("/"); // redirect if no user
            } else {
                setLoading(false); // stop loader once user is found
            }
        };
        checkUser();
    }, [user, navigate]);

    if (loading) return <Loader />; // show loader till check is done

    if (!user) return null; // prevent flicker

    // console.log(user);

    return (
        <div>
            <Header />

            <div className="min-h-screen bg-gray-100 flex flex-col items-center py-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 relative"
                >
                    {/* Profile Header */}
                    <div className="flex flex-col items-center mb-6">
                        <img
                            src={profile}
                            alt="Profile Avatar"
                            className="w-24 h-24 rounded-full shadow-md border-4 border-emerald-400"
                        />
                        <h2 className="mt-4 text-2xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-500">{user.email}</p>
                    </div>

                    {/* Profile Info */}
                    <div className="space-y-4">
                        <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                            <span className="font-semibold text-gray-700">Phone: </span>
                            <span className="text-gray-600">+91 {user.phoneNumber}</span>
                        </div>

                        <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                            <span className="font-semibold text-gray-700">Location: </span>
                            <span className="text-gray-600">{user.location}</span>
                        </div>

                        {user.role === "STUDENT" && (
                            <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                                <span className="font-semibold text-gray-700">Class: </span>
                                <span className="text-gray-600">{user.studentClass}</span>
                            </div>
                        )}

                        {user.role === "TEACHER" && (
                            <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                                <span className="font-semibold text-gray-700">Experience: </span>
                                <span className="text-gray-600">{user.experience}</span>
                            </div>
                        )}

                        <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                            <span className="font-semibold text-gray-700">Role: </span>
                            <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${user.role === "STUDENT"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-green-100 text-green-700"
                                    }`}
                            >
                                {user.role}
                            </span>
                        </div>

                        <div className="p-3 rounded-lg hover:bg-gray-50 transition">
                            <span className="font-semibold text-gray-700">Payment: </span>
                            <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${user.payment === "PENDING"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-emerald-100 text-emerald-700"
                                    }`}
                            >
                                {user.payment}
                            </span>
                        </div>
                    </div>

                    {/* Edit Button */}
                    <div className="mt-6 flex justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2 rounded-lg bg-emerald-500 text-white font-medium shadow-md hover:bg-emerald-600 transition"
                            onClick={() => alert("Please contact the administrator!")}
                        >
                            Edit Profile
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            <FeedbackForm user={user} />

            <Footer />
        </div>
    );
}

