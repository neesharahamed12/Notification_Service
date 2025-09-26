import React, { useState } from "react";
import { ChevronDown, ChevronRight, Menu } from "lucide-react";
import SidebarItem from "../components/SidebarItem";

const dummyMenu = [
  {
    label: "Dashboard",
    icon: "📊",
    path: "/admin/dashboard",
  },

  {
    label: "Manage Project",
    icon: "🛍️",
    children: [
      {
        label: "Project Master ",
        path: "/admin/project-category",
      },
    
      {
        label: "Products",
        path: "/admin/products/manage",
        children: [
          {
            label: "Project Published",
            path: "/admin/products/published",
          },
          {
            label: "Project Pending",
            path: "/admin/products/drafts",
          },
        ],
      },
    
    ],
  },
  {
    label: "Manage CMS",
    icon: "🛍️",
    children: [
      {
        label: "Master",
        path: "/admin/master",
      },
    ],
  },

  {
    label: "Manage Service",
    icon: "🛍️",
    children: [
      {
        label: "SMS",
        path: "/admin/sms",
      },
      {
        label: "EMAIL",
        path: "/admin/email",
      },
      {
        label: "WHATSAPP",
        path: "/admin/whatsapp",
      },
      
    ],
  },
  
  {
    label: "Users",
    icon: "👥",
    path: "/admin/users",
  },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`bg-gray-900 text-white h-screen p-4 transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold">{!collapsed && "AdminPanel"}</span>
        </div>
        <button onClick={() => setCollapsed(!collapsed)}>
          <Menu />
        </button>
      </div>
      <nav className="space-y-2">
        {dummyMenu.map((item, idx) => (
          <SidebarItem key={idx} item={item} collapsed={collapsed} />
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
