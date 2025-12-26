import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Toaster, toast } from "react-hot-toast";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const baseURL = process.env.REACT_APP_API_BASE_URL;

export default function AdminForgetPassword() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "otp") {
      const cleanedValue = value.replace(/\D/g, "").slice(0, 4);
      setForm({ ...form, [name]: cleanedValue });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    toast.dismiss();

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(form.password)) {
      toast.error(
        "⚠️ Password must be at least 8 characters long, include one uppercase, one lowercase, one number, and one special character."
      );
      return;
    }

    setLoading(true);
    axios
      .post(`${baseURL}/auth/admin/api/v1/forgot-password`, form, {
        headers: { "Content-Type": "application/json" },
      })
      .then(() => {
        toast.success("OTP sent to your email!");
        setStep(2);
      })
      .catch(() => {
        toast.error("Something went wrong. Try again!");
      })
      .finally(() => setLoading(false));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.dismiss();

    setLoading(true);
    axios
      .post(`${baseURL}/auth/admin/api/v1/forgot-password-otp-verification`, form, {
        headers: { "Content-Type": "application/json" },
      })
      .then(() => {
        toast.success("Password reset successful!");
        navigate("/admin");
      })
      .catch(() => {
        toast.error("Invalid OTP!");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-white to-pink-200 p-4">
      <Toaster position="top-right" reverseOrder={false} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8"
      >
        <img
          src="/image/logo.png"
          alt="Apna Home Tutorial"
          width={80}
          height={80}
          className="rounded-full shadow-md mx-auto"
        />
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-center text-pink-600 mb-6"
        >
          Admin Forget Password
        </motion.h2>

        {/* Step 1 */}
        {step === 1 && (
          <motion.form
            key="step1"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleNext}
            className="space-y-5"
          >
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Email ID
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition"
                required
              />
            </div>

            <div className="relative">
              <label className="block text-gray-600 font-medium mb-2">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter new password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
              </button>
            </div>

            <motion.button
              whileHover={{ scale: !loading ? 1.05 : 1 }}
              whileTap={{ scale: !loading ? 0.95 : 1 }}
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center items-center gap-2 font-medium py-3 rounded-lg shadow-md transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-pink-500 hover:bg-pink-600 text-white"
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Next →"
              )}
            </motion.button>
          </motion.form>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <motion.form
            key="step2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                name="otp"
                value={form.otp}
                onChange={handleChange}
                placeholder="Enter 4-digit OTP"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition"
                pattern="[0-9]{4}"
                maxLength={4}
                required
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                disabled={loading}
                onClick={() => setStep(1)}
                className="w-1/3 bg-gray-200 text-gray-700 font-medium py-3 rounded-lg shadow-md hover:bg-gray-300 transition"
              >
                ← Back
              </motion.button>

              <motion.button
                whileHover={{ scale: !loading ? 1.05 : 1 }}
                whileTap={{ scale: !loading ? 0.95 : 1 }}
                type="submit"
                disabled={loading}
                className={`w-2/3 flex justify-center items-center gap-2 font-medium py-3 rounded-lg shadow-md transition ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed text-white"
                    : "bg-pink-500 hover:bg-pink-600 text-white"
                }`}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Verify & Reset"
                )}
              </motion.button>
            </div>
          </motion.form>
        )}

        <div className="flex justify-between mt-4 text-sm">
          <Link to="/admin" className="text-blue-600 hover:underline">
            Login
          </Link>
          <Link to="/admin/registration" className="text-blue-600 hover:underline">
            Register
          </Link>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Apna Home Tutorial
        </p>
      </motion.div>
    </div>
  );
}
