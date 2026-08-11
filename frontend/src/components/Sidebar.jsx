import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Calendar,
  Users,
  FileText,
  BarChart2,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  CheckCircle,
  Award,
  MessageSquare,
} from "lucide-react";

import "../css/sidebar.css";

const organizerNavItems = [
  { icon: Home, label: "Dashboard", path: "/organizer/dashboard" },
  { icon: Calendar, label: "Events", path: "/organizer/events" },
  { icon: Users, label: "Volunteers", path: "/organizer/volunteers" },
  {
    icon: MessageSquare,
    label: "Feedback",
    path: "/organizer/feedback"
  },
  { icon: BarChart2, label: "Reports", path: "/organizer/reports" },
  { icon: User, label: "Profile", path: "/organizer/profile" },
];

const volunteerNavItems = [
  { icon: Home, label: "Dashboard", path: "/volunteer/dashboard" },

  { icon: Calendar, label: "Browse Events", path: "/volunteer/events" },

  { icon: FileText, label: "My Registrations", path: "/volunteer/registrations" },

  { icon: User, label: "Profile", path: "/volunteer/profile" }
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const menuItems =
    role === "ORGANIZER"
      ? organizerNavItems
      : volunteerNavItems;


  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {

    localStorage.clear();

    sessionStorage.clear();

    navigate("/", { replace: true });

  };

  return (
    <>
      {/* Toggle Button - Visible only on mobile */}
      <button
        className="sidebar-toggle-btn"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        <Menu size={22} />
      </button>

      {/* Overlay - Visible when sidebar is open on mobile */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        {/* Close button - Visible only on mobile when sidebar is open */}
        <button
          className="sidebar-close-btn"
          onClick={closeSidebar}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>

        <div className="sidebar-brand">
          <div className="brand-icon">
            <Users size={24} />
          </div>
          <div className="brand-text">
            <h5 className="mb-0">Volunteer</h5>
            <small>Management System</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map(({ icon: Icon, label, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    isActive ? "nav-item nav-item-active" : "nav-item"
                  }
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button
            className="logout-btn"
            onClick={() => {
              closeSidebar();
              handleLogout();
            }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;