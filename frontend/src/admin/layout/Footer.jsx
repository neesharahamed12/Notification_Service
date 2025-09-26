import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t px-4 py-2 text-sm text-gray-500 text-center shadow-inner">
      © {new Date().getFullYear()} Ansari Handloom Admin Panel. All rights reserved.
    </footer>
  );
};

export default Footer;
