import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Settings, User, Maximize2, Minimize2, ChevronDown,Monitor  } from "lucide-react";

const Header = () => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white shadow px-4 py-2 flex justify-between items-center relative">
      {/* Left: Admin Name */}
      <div className="text-xl font-semibold text-gray-80n0">Admin Panel</div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-4">
        <button className="text-gray-600 hover:text-gray-900" title="Notifications">
          <a href="http://localhost:5173/" target="_blank">
          <Monitor  size={20} />
          </a>
        </button>
        <button onClick={toggleFullScreen} className="text-gray-600 hover:text-gray-900" title="Toggle Fullscreen">
          {isFullScreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
        <button className="text-gray-600 hover:text-gray-900" title="Notifications">
          <Bell size={20} />
        </button>
        <button className="text-gray-600 hover:text-gray-900" title="Settings">
          <Settings size={20} />
        </button>

        {/* Profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
          >
            <User size={20} />
            <ChevronDown size={16} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-md z-20">
              <ul className="py-1 text-sm text-gray-700">
                <li>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">My Work</button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500">

                    <Link to="/admin/logout" className="">
                      Logout
                    </Link>
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
