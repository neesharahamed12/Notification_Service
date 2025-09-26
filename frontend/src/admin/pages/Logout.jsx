import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear local storage or token
    localStorage.removeItem("admin-auth");
    localStorage.removeItem("admin-token"); // in case you store JWT token

    // Optional: Clear other session info

    // Redirect to login
    navigate("/admin/login");
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-lg font-medium text-gray-700">Logging out...</p>
    </div>
  );
};

export default AdminLogout;
