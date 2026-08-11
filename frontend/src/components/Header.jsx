import React from "react";
import { Menu, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header({ profile, notifications, handleLogout, handleProfile, handleSettings }) {
    const role = profile?.role || localStorage.getItem("role");
    const navigate = useNavigate();

    return (
        <header className="d-flex align-items-center justify-content-between bg-white px-4 py-3 topbar" style={{
            borderBottom: "1px solid rgba(0,0,0,0.05)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.02)"
        }}>
            <div className="d-flex align-items-center gap-3">
                <Menu size={22} className="text-secondary d-lg-none d-flex" />
                <h1 className="h4 fw-bold mb-0" style={{
                    background: "linear-gradient(135deg, #16a34a, #059669)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                }}>
                    
                        {role === "ORGANIZER"
                            ? "Organizer Dashboard"
                            : "Volunteer Dashboard"}
                    
                </h1>
            </div>
            <div className="d-flex align-items-center gap-4">
                {/* Notifications Dropdown */}
                <div className="dropdown">
                    <button
                        className="btn btn-light position-relative rounded-circle shadow-sm"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        style={{
                            width: "40px",
                            height: "40px",
                            transition: "all 0.2s",
                            border: "none"
                        }}
                        onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                    >
                        <Bell size={18} className="text-secondary" />
                        {notifications?.length > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                                style={{
                                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                                    padding: "4px 8px",
                                    fontSize: "10px",
                                    animation: "pulse 2s infinite"
                                }}>
                                {notifications.length}
                            </span>
                        )}
                    </button>

                    <div className="dropdown-menu dropdown-menu-end notification-dropdown p-0" style={{
                        minWidth: "320px",
                        maxHeight: "400px",
                        overflowY: "auto",
                        border: "none",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
                    }}>
                        <div className="notification-header p-3 border-bottom" style={{
                            background: "linear-gradient(135deg, #16a34a, #059669)",
                            color: "white",
                            borderRadius: "8px 8px 0 0"
                        }}>
                            <h6 className="mb-0 fw-bold">
                                {role === "ORGANIZER"
                                    ? "Organizer Notifications"
                                    : "Volunteer Notifications"}
                            </h6>
                        </div>
                        {notifications?.length === 0 ? (
                            <div className="text-center p-4 text-muted">
                                <Bell size={32} className="mb-2 opacity-25" />
                                <p className="mb-0">No notifications</p>
                            </div>
                        ) : (
                            notifications?.map((notification, index) => (
                                <div key={index} className="notification-item d-flex align-items-center gap-3 p-3 border-bottom" style={{
                                    transition: "background 0.2s",
                                    cursor: "pointer"
                                }}
                                    onMouseEnter={(e) => e.target.style.background = "#f8fafc"}
                                    onMouseLeave={(e) => e.target.style.background = "white"}
                                >
                                    <div className="notification-icon" style={{
                                        width: "40px",
                                        height: "40px",
                                        borderRadius: "50%",
                                        background: "rgba(22, 163, 74, 0.1)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0
                                    }}>
                                        <Bell size={16} className="text-success" />
                                    </div>
                                    <div className="notification-content flex-grow-1">
                                        <h6 className="mb-1" style={{ fontSize: "13px" }}>{notification.message}</h6>
                                        <small className="text-muted" style={{ fontSize: "11px" }}>
                                            {new Date(notification.time).toLocaleString()}
                                        </small>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Organizer Profile Dropdown */}
                <div className="dropdown">
                    <div
                        className="d-flex align-items-center gap-2 cursor-pointer"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="avatar-circle d-flex align-items-center justify-content-center" style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #16a34a, #059669)",
                            color: "white",
                            fontWeight: "600",
                            fontSize: "16px"
                        }}>
                            {profile?.name?.charAt(0) || "O"}
                        </div>
                        <div className="d-none d-sm-block">
                            <p className="mb-0 fw-semibold small lh-sm">
                                {profile?.name || "Organizer"}
                            </p>
                            <p className="mb-0 text-muted lh-sm organizer-sub" style={{ fontSize: "11px" }}>
                                {profile?.role || "Event Organizer"}
                            </p>
                        </div>
                        <ChevronDown size={16} className="text-secondary" />
                    </div>

                    {/* Dropdown Menu */}
                    <ul className="dropdown-menu dropdown-menu-end profile-dropdown shadow-lg border-0" style={{
                        minWidth: "220px",
                        borderRadius: "12px"
                    }}>
                        <li className="dropdown-header d-flex align-items-center gap-3 px-4 py-3 border-bottom">
                            <div className="avatar-circle-lg d-flex align-items-center justify-content-center" style={{
                                width: "48px",
                                height: "48px",
                                borderRadius: "50%",
                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                color: "white",
                                fontWeight: "600",
                                fontSize: "20px"
                            }}>
                                {profile?.name?.charAt(0) || "O"}
                            </div>
                            <div>
                                <h6 className="mb-0 fw-semibold">{profile?.name || "Organizer"}</h6>
                                <small className="text-muted">{profile?.role || "Event Organizer"}</small>
                            </div>
                        </li>
                        <li>
                            <button
                                className="dropdown-item d-flex align-items-center gap-3 px-4 py-2"
                                onClick={() =>
                                    navigate(
                                        role === "ORGANIZER"
                                            ? "/organizer/profile"
                                            : "/volunteer/profile"
                                    )
                                }
                            >
                                <User size={18} className="text-secondary" />
                                <span>Profile</span>
                            </button>
                        </li>
                        <li>
                            <button
                                className="dropdown-item d-flex align-items-center gap-3 px-4 py-2"
                                onClick={handleSettings}
                                style={{ transition: "background 0.2s" }}
                            >
                                <Settings size={18} className="text-secondary" />
                                <span>Settings</span>
                            </button>
                        </li>
                        <li><hr className="dropdown-divider m-0" /></li>
                        <li>
                            <button
                                className="dropdown-item d-flex align-items-center gap-3 px-4 py-2 text-danger"
                                onClick={handleLogout}
                                onClick={() => {
                                    console.log("Logout clicked");
                                    handleLogout();
                                }}
                                style={{ transition: "background 0.2s" }}
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Add CSS animations */}
            <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        .dropdown-item:hover {
          background: #f8fafc;
        }
        
        .badge {
          font-size: 11px;
        }
        
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #c1c7cd;
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #a8b0b8;
        }
        
        .avatar-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #16a34a, #059669);
          color: white;
          font-weight: 600;
          font-size: 16px;
          text-transform: uppercase;
          flex-shrink: 0;
        }
        
        .avatar-circle-lg {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #16a34a, #059669);
          color: white;
          font-weight: 600;
          font-size: 20px;
          text-transform: uppercase;
          flex-shrink: 0;
        }
        
        .cursor-pointer {
          cursor: pointer;
        }
        
        .organizer-sub {
          font-size: 0.7rem;
          opacity: 0.8;
        }
        
        [data-bs-toggle="dropdown"]:hover .avatar-circle {
          transform: scale(1.05);
          box-shadow: 0 2px 12px rgba(22, 163, 74, 0.3);
        }
      `}</style>
        </header>
    );
}