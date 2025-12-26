import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Toaster, toast } from "react-hot-toast";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const baseURL = process.env.REACT_APP_API_BASE_URL;

export default function AdminRegistration() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Added loading state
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
    setLoading(true);

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(form.password)) {
      toast.error(
        "⚠️ Password must be at least 8 characters long, include one uppercase, one lowercase, one number, and one special character."
      );
      setLoading(false);
      return;
    }

    axios
      .post(`${baseURL}/auth/admin/api/v1/registration`, form, {
        headers: { "Content-Type": "application/json" },
      })
      .then(() => {
        toast.success("Verify your registration!");
        setStep(2);
      })
      .catch((err) => {
        // console.log(err.response.data.message)
        if(err.response.data.message=="Email already exists!"){
          toast.error("Email already exists!")
          setLoading(false)
          return;
        }
        toast.error("Something went wrong!");
      })
      .finally(() => setLoading(false));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.dismiss();
    setLoading(true);

    axios
      .post(`${baseURL}/auth/admin/api/v1/registration-otp-verification`, form, {
        headers: { "Content-Type": "application/json" },
      })
      .then(() => {
        navigate("/admin");
        toast.success("Registration successful!");
      })
      .catch(() => {
        toast.error("Enter a valid OTP!");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-emerald-100 via-white to-emerald-200 p-4">
      <Toaster position="top-right" reverseOrder={false} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8"
      >
        {/* Logo & Header */}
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
          className="text-2xl font-bold text-center text-emerald-600 mb-6"
        >
          Admin Registration
        </motion.h2>

        {/* Step 1: Email + Password */}
        {step === 1 && (
          <motion.form
            onSubmit={handleNext}
            className="space-y-5"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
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
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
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
              type="submit"
              disabled={loading}
              whileHover={{ scale: !loading ? 1.05 : 1 }}
              whileTap={{ scale: !loading ? 0.95 : 1 }}
              className={`w-full font-medium py-3 rounded-lg shadow-md transition ${
                loading
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-emerald-500 text-white hover:bg-emerald-600"
              }`}
            >
              {loading ? "Processing..." : "Next →"}
            </motion.button>
          </motion.form>
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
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
                placeholder="Enter the OTP sent to your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition"
                maxLength={4}
                required
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 bg-gray-200 text-gray-700 font-medium py-3 rounded-lg shadow-md hover:bg-gray-300 transition"
              >
                ← Back
              </motion.button>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: !loading ? 1.05 : 1 }}
                whileTap={{ scale: !loading ? 0.95 : 1 }}
                className={`w-2/3 font-medium py-3 rounded-lg shadow-md transition ${
                  loading
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                }`}
              >
                {loading ? "Verifying..." : "Verify & Register"}
              </motion.button>
            </div>
          </motion.form>
        )}

        {/* Links */}
        <div className="flex justify-between mt-4 text-sm">
          <Link to="/admin" className="text-blue-600 hover:underline">
            Login
          </Link>
          <Link to="/admin/forget-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Apna Home Tutorial
        </p>
      </motion.div>
    </div>
  );
}
