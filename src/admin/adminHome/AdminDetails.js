import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "../loader/Loader";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ConfirmPopup from "../conformation/ConfirmPopup"; // import new component

const baseURL = process.env.REACT_APP_API_BASE_URL;

export default function AdminDetails({ user }) {
  const [allAdmin, setAllAdmin] = useState([]);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch all admins
  const fetchAdmins = () => {
    setLoading(true);
    const token = localStorage.getItem("adminToken");
    axios
      .get(`${baseURL}/auth/admin/v1/profile/all-admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setAllAdmin(res.data);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // ✅ Open popup before delete
  const confirmDelete = (id) => {
    setSelectedAdmin(id);
    setPopupOpen(true);
  };

  // ✅ Delete handler
  const handleDelete = () => {
    if (!selectedAdmin) return;
    setDisabled(true);

    const token = localStorage.getItem("adminToken");
    axios
      .delete(`${baseURL}/auth/admin/v1/profile/delete/${selectedAdmin}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res.data);
        localStorage.removeItem("adminToken");
        navigate("/admin");
      })
      .catch((err) => {
        console.error("Delete failed:", err);
      })
      .finally(() => {
        setDisabled(false);
        setPopupOpen(false);
        setSelectedAdmin(null);
      });
  };

  if (loading) return <Loader />;

  return (
    <motion.div
      className="bg-white shadow-lg rounded-xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-blue-600 text-center border-b pb-4 mb-6">
        Apna Home Tutorial Admin Portal
      </h2>

      {/* Current logged-in admin */}
      {user && (
        <div className="mb-6 bg-blue-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800">
            👤 Current Admin
          </h3>
          <p className="text-gray-600">
            Name: <span className="font-medium">{user.name}</span>
          </p>
          <p className="text-gray-600">
            Email: <span className="font-medium">{user.email}</span>
          </p>
        </div>
      )}

      {/* All Admins */}
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        📋 All Admins
      </h3>
      <ul className="space-y-2">
        {allAdmin.map((admin) => (
          <motion.li
            key={admin.id}
            whileHover={{ scale: 1.01 }}
            className="flex justify-between items-center p-3 rounded-md bg-gray-50 shadow-sm border hover:bg-blue-50 transition"
          >
            <span className="font-semibold">
              {admin.name} - {admin.email}
            </span>
            <button
              onClick={() => confirmDelete(admin.id)}
              disabled={disabled}
              className={`px-3 py-1 text-sm rounded-md transition ${
                disabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-500 text-white hover:bg-red-600"
              }`}
            >
              Delete
            </button>
          </motion.li>
        ))}
      </ul>

      {/* Confirm Popup */}
      <ConfirmPopup
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        onConfirm={handleDelete}
      />
    </motion.div>
  );
  
}
