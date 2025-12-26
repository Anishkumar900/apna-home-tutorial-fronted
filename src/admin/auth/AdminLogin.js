import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {toast,Toaster} from "react-hot-toast";

const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate=useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role:"ADMIN"
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios.post(`${baseURL}/auth/admin/api/v1/login`,form,{
      headers: { "Content-Type": "application/json" }, // ✅ fixed here
    })
    .then((res)=>{
      // console.log(res);
      localStorage.setItem("adminToken", res.data);
      toast.success("Login successful!");
      setLoading(false);
      navigate("/admin/home");
    })
    .catch((err)=>{
      toast.error("Invalid Input!");
      // console.log(err);
      setLoading(false);
    })
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200 p-4">
      <Toaster position="top-right" reverseOrder={false} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8"
      >
        {/* Logo */}
        <motion.img
          src="/image/logo.png"
          alt="Apna Home Tutorial"
          width={80}
          height={80}
          className="rounded-full shadow-md mx-auto mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        />

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-center text-indigo-600 mb-6"
        >
          Admin Login
        </motion.h2>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Email */}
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

          {/* Password with Eye Toggle */}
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

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: !loading ? 1.05 : 1 }}
            whileTap={{ scale: !loading ? 0.95 : 1 }}
            type="submit"
            disabled={loading}
            className={`w-full font-medium py-3 rounded-lg shadow-md transition ${
              loading
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-indigo-500 text-white hover:bg-indigo-600"
            }`}
          >
            {loading ? "Logging in..." : "Login →"}
          </motion.button>

          {/* Links */}
          <div className="flex justify-between mt-4 text-sm">
            <Link to="/admin/registration" className="text-blue-600 hover:underline">
              Registration
            </Link>
            <Link
              to="/admin/forget-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </motion.form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Apna Home Tutorial
        </p>
      </motion.div>
    </div>
  );
}
