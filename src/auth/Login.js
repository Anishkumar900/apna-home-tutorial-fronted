import React, { useState } from "react";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Toaster, toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import Header from "../barComponent/Header";
import axios from "axios";

const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const navigate=useNavigate();

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginForm({ ...loginForm, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDisableButton(true);
    toast.dismiss();
    // console.log(loginForm);

    axios
      .post(`${baseURL}/user/api/v1/login`, loginForm, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        // ✅ Save token in localStorage (if API returns it)
        if (res?.data) {
          localStorage.setItem("token", res.data);
        }
        // console.log(res.data);
        toast.success("🎉 Login Successful!");
        setDisableButton(false);
        navigate("/");
      })
      .catch((err) => {
        toast.error("Invalid email or password!");
        setDisableButton(false);
      });
  };

  return (
    <>
    <Header/>
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 via-pink-100 to-yellow-100 p-4">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <div className="flex justify-center mb-4">
          <img
            src="/image/logo.png"
            alt="Apna Home Tutorial"
            width={80}
            height={80}
            className="rounded-full shadow-md"
          />
        </div>
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <label className="block text-gray-700 font-medium">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={loginForm.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg outline-none"
            required
          />

          {/* Password */}
          <label className="block text-gray-700 font-medium">
            Password <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={loginForm.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg outline-none pr-10"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-2 text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <IoIosEye size={22} /> : <IoIosEyeOff size={22} />}
            </button>
          </div>

          {/* Submit */}
          <button
            disabled={disableButton}
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg transition 
             hover:bg-blue-700 
             disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Login
          </button>
        </form>

        <div className="flex justify-between mt-4 text-sm">
        <Link to="/auth/registration" className="text-blue-600 hover:underline">
          Create an account
        </Link>
        <Link to="/auth/forget-password" className="text-blue-600 hover:underline">
          Forgot Password?
        </Link>
      </div>
      </div>
      

    </div>
    </>
  );
}
