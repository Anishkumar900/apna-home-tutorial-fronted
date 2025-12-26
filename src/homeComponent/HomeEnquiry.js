import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import axios from 'axios'; // ✅ fixed import

const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function HomeEnquiry() {
    const [disableButton, setDisableButton] = useState(false);
    const [enquiryForm, setEnquiryForm] = useState({
        name: "",
        phoneNumber: "",
        studentClass: "",
        experience: "",
        location: "",
        email: "",
        query: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "phoneNumber") {
            // ✅ allow only digits & max 10 characters
            const cleanedValue = value.replace(/\D/g, "").slice(0, 10);
            setEnquiryForm({ ...enquiryForm, [name]: cleanedValue });
        } else {
            setEnquiryForm({ ...enquiryForm, [name]: value });
        }
    };

    const submitHandle = async (e) => {
        e.preventDefault();
        toast.dismiss();
        setDisableButton(true);

        if (enquiryForm.phoneNumber.length !== 10) {
            toast.error("Enter correct phone number!");
            setDisableButton(false);
            return;
        }

        toast.loading("Submitting...");

        await axios.post(`${baseURL}/user/api/v1/enquiry`, enquiryForm, {
            headers: { "Content-Type": "application/json" }
        })
            .then(() => {
                toast.dismiss();
                toast.success("Submitted Successfully! 🎉");
                setDisableButton(false);
                setEnquiryForm({
                    name: "",
                    phoneNumber: "",
                    studentClass: "",
                    experience: "",
                    location: "",
                    email: "",
                    query: ""
                })
            })
            .catch((e) => {
                toast.dismiss();
                toast.error("Something went wrong!");
                setDisableButton(false);
                console.log(e);
            });
    };

    return (
        <div className="px-6 md:px-12 lg:px-20 py-12 bg-gray-50">
            <Toaster position="top-right" reverseOrder={false} />
            <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
                    Enquiry Form
                </h2>

                <form onSubmit={submitHandle} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Full Name<span className="pl-2 text-red-600">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={enquiryForm.name}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                            required
                        />
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Phone Number<span className="pl-2 text-red-600">*</span>
                        </label>
                        <input
                            type="text" // ✅ changed from number → text
                            name="phoneNumber"
                            value={enquiryForm.phoneNumber}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                            pattern="[0-9]{10}" // ✅ ensure only 10 digits
                            required
                        />
                    </div>

                    {/* Class */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Class</label>
                        <input
                            type="text"
                            name="studentClass"
                            value={enquiryForm.studentClass}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                        />
                    </div>

                    {/* Experience */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Experience (Only for Tutors)
                        </label>
                        <input
                            type="text"
                            name="experience"
                            value={enquiryForm.experience}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Location<span className="pl-2 text-red-600">*</span>
                        </label>
                        <input
                            type="text"
                            name="location"
                            value={enquiryForm.location}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={enquiryForm.email}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 outline-none"
                        />
                    </div>

                    {/* Query */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Your Query<span className="pl-2 text-red-600">*</span>
                        </label>
                        <textarea
                            name="query"
                            value={enquiryForm.query}
                            onChange={handleChange}
                            rows={4}
                            className="w-full border rounded-md px-3 py-2 resize-y max-h-36 overflow-y-auto outline-none"
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            type="submit"
                            disabled={disableButton}
                            className={`px-6 py-3 text-white rounded-md shadow-md transition-all duration-300 ${disableButton ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-800"
                                }`}
                        >
                            {disableButton ? "Submitting..." : "Submit Enquiry"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
