import { Routes, Route, Navigate } from "react-router-dom";
// Styles for slider
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Public layout and pages
import PublicLayout from "./public/layout/PublicLayout";
import Home from "./public/pages/Home";
import Error from "./public/pages/Error";

// Admin
import ProtectedRoute from "./admin/ProtectedRoute";
import AdminLayout from "./admin/layout/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
// import Publish from "./admin/pages/Publish";
import TableModule from "./admin/components/TableModule";
import UserManagement from "./admin/pages/UserManagement";
import AdminUsersPage from "./admin/pages/AdminUsersPage";

import AdminLogout from "./admin/pages/Logout";
import Product from "./admin/pages/product/Product";
import AddProduct from "./admin/pages/product/AddProduct";
import EditProduct from "./admin/pages/product/EditProduct";

//
import Message from "./admin/pages/message/Message";
import AddMessage from "./admin/pages/message/AddMessage";
import EditMessage from "./admin/pages/message/EditMessage";



function App() {
  return (
    <Routes>
      {/* Public Layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/error" element={<Error />} />
    
      </Route>

      {/* Admin Routes */}
      {/* <Route path="/admin" element={<AdminLogin />} /> */}
      {/* <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      /> */}


      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/logout" element={<AdminLogout />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        {/* <Route path="products/published" element={<Publish />} /> */}
        <Route path="table" element={<TableModule />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="admintable" element={<AdminUsersPage />} />
 
        {/* Product */}
        <Route path="product" element={<Product />} />
        <Route path="product/add" element={<AddProduct />} />
        <Route path="product/edit/:id" element={<EditProduct />} />

          {/* Message */}
        <Route path="message" element={<Message />} />
        <Route path="message/add" element={<AddMessage />} />
        <Route path="message/edit/:id" element={<EditMessage />} />
      </Route>

      {/* Catch-all */}
      {/* <Route
        path="*"
        element={<Navigate to="/error" replace state={{ from: window.location.pathname }} />}
      /> */}

    </Routes>
  );
}

export default App;
