import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";
import BarComponent from "./BarComponent";
import AdminDetails from "./AdminDetails";


const baseURL = process.env.REACT_APP_API_BASE_URL;
export default function AdminHome() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    if (!adminToken) {
      localStorage.removeItem("adminToken");
      navigate("/admin");
      setLoading(false);
      return;
    }

    axios
      .get(`${baseURL}/auth/admin/v1/profile/token-verify`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        localStorage.removeItem("adminToken");
        navigate("/admin");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) return <Loader />;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <BarComponent />
      <div className="flex-1 p-6">
        <AdminDetails user={user} />
      </div>
    </div>
  );
}
