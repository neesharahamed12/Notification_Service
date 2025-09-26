import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("admin-token");
  return isAuthenticated ? children : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;