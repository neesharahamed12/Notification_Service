// src/admin/routes.jsx
import { Routes, Route } from "react-router-dom";
import AdminLogin from "./pages/Login";
import Dashboard from "./pages/Dashboard"; // create this
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "./layout/AdminLayout";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AdminRoutes;
