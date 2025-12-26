import React, { useState } from "react";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Toaster, toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import Header from "../barComponent/Header";
import axios from "axios";

const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function ForgetPassword() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const Navigate=useNavigate();

  const [forgetPasswordForm, setForgetPasswordForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "otp") {
      const cleanedValue = value.replace(/\D/g, "").slice(0, 4);
      setForgetPasswordForm({ ...forgetPasswordForm, [name]: cleanedValue });
    } else {
      setForgetPasswordForm({ ...forgetPasswordForm, [name]: value });
    }
  };

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  // Step 1: Request OTP
  const handleSubmitStep1 = (e) => {
    e.preventDefault();
    setDisableButton(true);
    toast.dismiss();
    // console.log(forgetPasswordForm);
    // setStep(2);
    if (!strongPasswordRegex.test(forgetPasswordForm.password)) {
          toast.error(
            "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character."
          );
          setDisableButton(false);
          return;
        }

    axios
      .post(`${baseURL}/user/api/v1/forgot-password`, {
        email: forgetPasswordForm.email,
        password: forgetPasswordForm.password,
      })
      .then(() => {
        toast.success("OTP sent to your email");
        setDisableButton(false);
        setStep(2);
      })
      .catch(() => {
        toast.error("Something went wrong! Try again.");
        setDisableButton(false);
      });
  };

  // Step 2: Verify OTP & Reset Password
  const handleFinalSubmit = (e) => {
    e.preventDefault();
    setDisableButton(true);
    toast.dismiss();

    axios
      .post(`${baseURL}/user/api/v1/forgot-password-verify`, forgetPasswordForm)
      .then(() => {
        toast.success("🎉 Password reset successful!");
        setDisableButton(false);
        Navigate("/auth/login")
      })
      .catch(() => {
        toast.error("Invalid OTP or error occurred!");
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
          Forgot Password
        </h2>

        {step === 1 && (
          <form onSubmit={handleSubmitStep1} className="space-y-4">
            {/* Email */}
            <label className="block text-gray-700 font-medium">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={forgetPasswordForm.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg outline-none"
              required
            />

            {/* Password */}
            <label className="block text-gray-700 font-medium">
              New Password <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter new password"
                value={forgetPasswordForm.password}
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

            <button
              disabled={disableButton}
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg transition 
             hover:bg-blue-700 
             disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Send OTP
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleFinalSubmit} className="space-y-4">
            <p className="text-center text-gray-600">
              OTP has been sent to <b>{forgetPasswordForm.email}</b>
            </p>

            <label className="block text-gray-700 font-medium">
              Enter OTP <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={forgetPasswordForm.otp}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg outline-none"
              pattern="[0-9]{4}"
              maxLength={4}
              required
            />

            <button
              type="submit"
              disabled={disableButton}
              className="w-full bg-green-600 text-white py-2 rounded-lg transition 
             hover:bg-green-700 
             disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Verify & Reset Password
            </button>
          </form>
        )}

        <div className="flex justify-between mt-4 text-sm">
        <Link to="/auth/registration" className="text-blue-600 hover:underline">
          Create an account
        </Link>
        <Link to="/auth/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </div>
      </div>
    </div>
    </>
  );
}
