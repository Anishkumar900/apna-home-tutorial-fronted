import React, { useState } from "react";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Toaster, toast } from 'react-hot-toast';
import axios from 'axios'; // ✅ fixed import
import { Link } from "react-router-dom";
import Header from "../barComponent/Header";
import { useNavigate } from "react-router-dom";

const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function Registration() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const Navigate = useNavigate();

  const [registrationForm, setRegistrationForm] = useState({
    name: "",
    role: "",
    phoneNumber: "",
    studentClass: "",
    experience: "",
    email: "",
    password: "",
    location: "",
    otp: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const cleanedValue = value.replace(/\D/g, "").slice(0, 10);
      setRegistrationForm({ ...registrationForm, [name]: cleanedValue });
    } else if (name === "otp") {
      const cleanedValue = value.replace(/\D/g, "").slice(0, 4);
      setRegistrationForm({ ...registrationForm, [name]: cleanedValue });
    } else {
      setRegistrationForm({ ...registrationForm, [name]: value });
    }
  };


  const handleSubmitStep1 = (e) => {
    e.preventDefault();
    if (!strongPasswordRegex.test(registrationForm.password)) {
      toast.error(
        "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character."
      );
      setDisableButton(false);
      return;
    }
    setDisableButton(true);
    toast.dismiss();
    axios.post(`${baseURL}/user/api/v1/registration`, registrationForm, {
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => {
        // console.log(res);
        toast.success("OTP sent to " + registrationForm.phoneNumber)
        setDisableButton(false);
        setStep(2);
      })
      .catch((err) => {
        console.log(err);
        if (err.response.data.error == "User already exist please login with this email id") {
          toast.error("User is already registered!");
          setDisableButton(false);
          return;
        }
        toast.error("Something want wrong!");
        setDisableButton(false);
      })
  };

  // Regex: Min 8 chars, at least 1 uppercase, 1 lowercase, 1 digit, 1 special char
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleFinalSubmit = (e) => {
    e.preventDefault();

    
    setDisableButton(true);
    toast.dismiss();
    axios.post(`${baseURL}/user/api/v1/registration-otp-verification`, registrationForm, {
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => {
        // console.log(res)
        toast.success("🎉 Registration Successful!")
        setDisableButton(false);
        Navigate("/auth/login");

      })
      .catch((error) => {
        console.log(error);
        if (error.response.data.message == "OTP has expired!") {
          toast.error("OTP has expired!")
          setDisableButton(false);
          return;
        }
        toast.error("Worng OTP!")
        setDisableButton(false);
      })
  };

  return (
    <>
      <Header />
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
            Registration Form
          </h2>

          {step === 1 && (
            <form onSubmit={handleSubmitStep1} className="space-y-4">
              {/* Full Name */}
              <label className="block text-gray-700 font-medium">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={registrationForm.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                required
              />

              {/* Role */}
              <label className="block text-gray-700 font-medium">
                Role <span className="text-red-600">*</span>
              </label>
              <select
                name="role"
                value={registrationForm.role}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                required
              >
                <option value="" disabled>
                  Select Role
                </option>
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
              </select>

              {/* Conditional Fields */}
              {registrationForm.role === "STUDENT" && (
                <>
                  <label className="block text-gray-700 font-medium">
                    Class <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentClass"
                    placeholder="Class (e.g. 10th)"
                    value={registrationForm.studentClass}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg outline-none"
                    required
                  />
                </>
              )}

              {registrationForm.role === "TEACHER" && (
                <>
                  <label className="block text-gray-700 font-medium">
                    Experience (in years) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="experience"
                    placeholder="Years of Experience"
                    value={registrationForm.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg outline-none"
                    required
                  />
                </>
              )}

              {/* Phone */}
              <label className="block text-gray-700 font-medium">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Enter 10-digit phone number"
                value={registrationForm.phoneNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                pattern="[0-9]{10}"
                maxLength={10}   // ✅ Restrict typing to 10 digits
                required
              />

              {/* Email */}
              <label className="block text-gray-700 font-medium">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={registrationForm.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                required
              />

              {/* Password with Eye Toggle */}
              <label className="block text-gray-700 font-medium">
                Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={registrationForm.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg outline-none pr-10"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-2 text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <IoIosEye size={22} />
                  ) : (
                    <IoIosEyeOff size={22} />
                  )}
                </button>
              </div>

              {/* Location */}
              <label className="block text-gray-700 font-medium">
                Location <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="location"
                placeholder="Enter your location"
                value={registrationForm.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                required
              />

              {/* Submit */}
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
                OTP has been sent to <b>{registrationForm.email}</b>
              </p>

              <label className="block text-gray-700 font-medium">
                Enter OTP <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                value={registrationForm.otp}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none"
                pattern="[0-9]{4}"
                maxLength={4}
                required
              />

              <button
                type="submit"
                disabled={disableButton}   // use another state for verify button if needed
                className="w-full bg-green-600 text-white py-2 rounded-lg transition 
             hover:bg-green-700 
             disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Verify & Submit
              </button>
            </form>
          )}

          <div className="flex justify-between mt-4 text-sm">
            <Link to="/auth/login" className="text-blue-600 hover:underline">
              Login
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
