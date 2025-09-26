import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const SidebarItem = ({ item, collapsed }) => {
  const [open, setOpen] = useState(false);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex justify-between items-center px-2 py-2 hover:bg-gray-700 rounded"
        >
          <span>
            {item.icon} {!collapsed && item.label}
          </span>
          {!collapsed && (open ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
        </button>
        {open && !collapsed && (
          <div className="ml-4 space-y-1">
            {item.children.map((child, i) => (
              <SidebarItem key={i} item={child} collapsed={collapsed} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      className="block px-2 py-2 hover:bg-gray-700 rounded"
    >
      {item.icon} {!collapsed && item.label}
    </Link>
  );
};

export default SidebarItem;
