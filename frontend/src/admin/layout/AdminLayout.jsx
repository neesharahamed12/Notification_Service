import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
       <ToastContainer position="bottom-right" autoClose={3000} />
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-100   overflow-y-auto">
          <Outlet />
        </main>
          <Footer />
      </div>
    </div>
  );
};

export default AdminLayout;

