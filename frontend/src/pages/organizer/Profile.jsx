import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyRegistrations } from "../../services/EventService";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Edit,
    Save,
    X,
    Camera,
    Users,
    Award,
    Clock,
    CheckCircle,
    Settings,
    LogOut,
    Shield,
    Briefcase,
    Globe,
    TrendingUp,
    Heart,
    Star,
    Activity,
    Home,
    UserCheck,
    XCircle
} from "lucide-react";
import Header from "../../components/Header";
import { getDashboardStats, getProfile, updateProfile } from "../../services/DashboardService";
import { getNotifications } from "../../services/DashboardService";
import { toast } from "react-toastify";

export default function Profile() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        role: "",
        createdAt: ""
    });



    const [stats, setStats] = useState({
        events: 0,
        registrations: 0,
        volunteers: 0,
        activeEvents: 0,
        // Volunteer specific stats
        upcoming: 0,
        completed: 0,
        attended: 0,
        cancelled: 0,
        totalRegistrations: 0
    });

    const clamp = (value, min = 0, max = 100) =>
        Math.min(Math.max(value, min), max);

    useEffect(() => {
        loadProfile();
        loadNotifications();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);
            const response = await getProfile();
            console.log("Profile Response:", response.data);
            setProfile(response.data);
            loadStats(response.data.role);
            setFormData({
                name: response.data.name || "",
                email: response.data.email || "",
                phone: response.data.phone || "",
                address: response.data.address || "",
                role: response.data.role || "",
                createdAt: response.data.createdAt || ""
            });
            setLoading(false);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load profile");
            setLoading(false);
        }
    };

    const loadNotifications = async () => {
        try {
            const response = await getNotifications();
            setNotifications(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadStats = async () => {
        try {

            const response = await getMyRegistrations();

            const registrations = response.data;

            const total = registrations.length;

            const upcoming = registrations.filter(
                r => r.status === "UPCOMING"
            ).length;

            const completed = registrations.filter(
                r => r.status === "COMPLETED"
            ).length;

            const cancelled = registrations.filter(
                r => r.status === "CANCELLED"
            ).length;

            const attended = registrations.filter(
                r => r.checkedIn === true
            ).length;

            setStats({
                totalRegistrations: total,
                upcoming,
                completed,
                cancelled,
                attended
            });

        } catch (error) {
            console.log(error);
        }
    };

    const handleLogout = () => {
        console.log("Logging out...");
    };

    const handleProfile = () => {
        navigate("/organizer/profile");
    };

    const handleSettings = () => {
        navigate("/organizer/settings");
    };

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
        if (!isEditing) {
            setFormData({
                name: profile.name || "",
                email: profile.email || "",
                phone: profile.phone || "",
                address: profile.address || "",
                role: profile.role || "",
                createdAt: profile.createdAt || ""
            });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSave = async () => {
        try {
            await updateProfile(formData);
            await loadProfile();
            setIsEditing(false);
            toast.success("Profile Updated Successfully");
        } catch (error) {
            console.log(error);
            toast.error("Failed to update profile");
        }
    };

    const isVolunteer = profile.role?.toLowerCase() === 'volunteer';

    // Stats configuration based on role
    const getStatsData = () => {
        if (isVolunteer) {
            return [
                {
                    label: "Total Registrations",
                    value: stats.totalRegistrations,
                    icon: Calendar,
                    color: "#16a34a",
                    bgColor: "rgba(22, 163, 74, 0.1)"
                },
                {
                    label: "Upcoming",
                    value: stats.upcoming,
                    icon: TrendingUp,
                    color: "#8b5cf6",
                    bgColor: "rgba(139, 92, 246, 0.1)"
                },
                {
                    label: "Completed",
                    value: stats.completed,
                    icon: CheckCircle,
                    color: "#10b981",
                    bgColor: "rgba(16, 185, 129, 0.1)"
                },
                {
                    label: "Attended",
                    value: stats.attended,
                    icon: UserCheck,
                    color: "#3b82f6",
                    bgColor: "rgba(59, 130, 246, 0.1)"
                },
                {
                    label: "Cancelled",
                    value: stats.cancelled,
                    icon: XCircle,
                    color: "#ef4444",
                    bgColor: "rgba(239, 68, 68, 0.1)"
                }
            ];
        } else {
            return [
                {
                    label: "Total Events",
                    value: stats.events,
                    icon: Calendar,
                    color: "#16a34a",
                    bgColor: "rgba(22, 163, 74, 0.1)"
                },
                {
                    label: "Total Volunteers",
                    value: stats.volunteers,
                    icon: Users,
                    color: "#3b82f6",
                    bgColor: "rgba(59, 130, 246, 0.1)"
                },
                {
                    label: "Registrations",
                    value: stats.registrations,
                    icon: Activity,
                    color: "#8b5cf6",
                    bgColor: "rgba(139, 92, 246, 0.1)"
                },
                {
                    label: "Active Events",
                    value: stats.activeEvents,
                    icon: TrendingUp,
                    color: "#f59e0b",
                    bgColor: "rgba(245, 158, 11, 0.1)"
                }
            ];
        }
    };

    const statsData = getStatsData();

    if (loading) {
        return (
            <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>

                <div className="flex-grow-1 d-flex flex-column">

                    <main className="flex-grow-1 d-flex align-items-center justify-content-center">
                        <div className="text-center">
                            <div className="spinner-border text-success" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="text-muted mt-3">Loading profile...</p>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>


            <div className="flex-grow-1 d-flex flex-column">
                

                <main className="flex-grow-1 p-4" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid">
                        {/* Profile Header */}
                        <div className="card border-0 rounded-4 shadow-lg overflow-hidden mb-4" style={{
                            background: "linear-gradient(135deg, #f8fafc, #ffffff)"
                        }}>
                            <div style={{
                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                height: "120px",
                                position: "relative"
                            }}>
                                <div style={{
                                    position: "absolute",
                                    top: "-50%",
                                    right: "-10%",
                                    width: "300px",
                                    height: "300px",
                                    background: "rgba(255,255,255,0.05)",
                                    borderRadius: "50%"
                                }}></div>
                                <div style={{
                                    position: "absolute",
                                    bottom: "-30%",
                                    left: "20%",
                                    width: "200px",
                                    height: "200px",
                                    background: "rgba(255,255,255,0.05)",
                                    borderRadius: "50%"
                                }}></div>
                            </div>

                            <div className="card-body p-4" style={{ marginTop: "-60px" }}>
                                <div className="d-flex flex-wrap align-items-end gap-4">
                                    <div className="position-relative">
                                        <div style={{
                                            width: "120px",
                                            height: "120px",
                                            borderRadius: "50%",
                                            background: "linear-gradient(135deg, #16a34a, #059669)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "white",
                                            fontSize: "48px",
                                            fontWeight: "700",
                                            border: "4px solid white",
                                            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                                            position: "relative"
                                        }}>
                                            {profile.name?.charAt(0) || "U"}
                                            <button style={{
                                                position: "absolute",
                                                bottom: "5px",
                                                right: "5px",
                                                width: "36px",
                                                height: "36px",
                                                borderRadius: "50%",
                                                background: "white",
                                                border: "2px solid #16a34a",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                cursor: "pointer",
                                                transition: "all 0.2s"
                                            }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.background = "#16a34a";
                                                    e.target.querySelector('svg').style.color = "white";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.background = "white";
                                                    e.target.querySelector('svg').style.color = "#16a34a";
                                                }}
                                            >
                                                <Camera size={16} color="#16a34a" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <h3 className="fw-bold mb-1" style={{ fontSize: "28px" }}>
                                            {profile.name || "User"}
                                        </h3>
                                        <div className="d-flex flex-wrap gap-3 align-items-center">
                                            <span className="badge px-3 py-2" style={{
                                                borderRadius: "20px",
                                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                                color: "white"
                                            }}>
                                                <Shield size={14} className="me-1" />
                                                {profile.role || "Volunteer"}
                                            </span>
                                            <span className="badge bg-light text-dark px-3 py-2" style={{
                                                borderRadius: "20px",
                                                border: "1px solid #e2e8f0"
                                            }}>
                                                <Calendar size={14} className="me-1" />
                                                Joined {
                                                    profile.createdAt
                                                        ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric'
                                                        })
                                                        : "N/A"
                                                }
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        {!isEditing ? (
                                            <button
                                                className="btn px-4 py-2 text-white"
                                                onClick={handleEditToggle}
                                                style={{
                                                    background: "linear-gradient(135deg, #16a34a, #059669)",
                                                    borderRadius: "10px",
                                                    fontWeight: "600",
                                                    transition: "all 0.3s ease",
                                                    border: "none"
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = "translateY(-2px)";
                                                    e.target.style.boxShadow = "0 6px 20px rgba(22, 163, 74, 0.3)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = "translateY(0)";
                                                    e.target.style.boxShadow = "none";
                                                }}
                                            >
                                                <Edit size={18} className="me-2" />
                                                Edit Profile
                                            </button>
                                        ) : (
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-light px-4 py-2"
                                                    onClick={handleEditToggle}
                                                    style={{
                                                        borderRadius: "10px",
                                                        fontWeight: "600",
                                                        border: "2px solid #e2e8f0",
                                                        transition: "all 0.2s"
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.background = "#f8fafc";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.background = "white";
                                                    }}
                                                >
                                                    <X size={18} className="me-2" />
                                                    Cancel
                                                </button>
                                                <button
                                                    className="btn px-4 py-2 text-white"
                                                    onClick={handleSave}
                                                    style={{
                                                        background: "linear-gradient(135deg, #16a34a, #059669)",
                                                        borderRadius: "10px",
                                                        fontWeight: "600",
                                                        transition: "all 0.3s ease",
                                                        border: "none"
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.transform = "translateY(-2px)";
                                                        e.target.style.boxShadow = "0 6px 20px rgba(22, 163, 74, 0.3)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.transform = "translateY(0)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                >
                                                    <Save size={18} className="me-2" />
                                                    Save Changes
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Cards - Dynamic based on role */}
                        <div className="row g-3 mb-4">
                            {statsData.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div className={isVolunteer ? "col-md-2 col-6" : "col-md-3"} key={index}>
                                        <div className="card border-0 p-3 h-100" style={{
                                            borderRadius: "16px",
                                            transition: "all 0.3s ease",
                                            cursor: "pointer",
                                            boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                        }}
                                            onMouseEnter={(e) => {
                                                e.target.style.transform = "translateY(-4px)";
                                                e.target.style.boxShadow = "0 12px 24px rgba(0,0,0,0.08)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = "translateY(0)";
                                                e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                                            }}>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <h3 className="fw-bold mb-1" style={{ fontSize: "clamp(1.2rem, 2vw, 1.8rem)" }}>{stat.value}</h3>
                                                    <p className="text-muted mb-0" style={{ fontSize: "clamp(0.7rem, 0.9vw, 0.8rem)" }}>{stat.label}</p>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                    width: "clamp(36px, 4vw, 48px)",
                                                    height: "clamp(36px, 4vw, 48px)",
                                                    borderRadius: "12px",
                                                    background: stat.bgColor
                                                }}>
                                                    <Icon
                                                        size={window.innerWidth < 768 ? 18 : 22}
                                                        color={stat.color}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="row g-4">
                            {/* Profile Information */}
                            <div className="col-lg-8">
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-4">
                                        <h5 className="fw-bold mb-4" style={{ color: "#1a1a1a" }}>
                                            <User size={20} className="text-success me-2" />
                                            Profile Information
                                        </h5>

                                        <div className="row g-4">
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>
                                                    Full Name
                                                </label>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        style={{
                                                            borderRadius: "10px",
                                                            border: "2px solid #e2e8f0",
                                                            transition: "all 0.2s",
                                                            padding: "10px 15px"
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#16a34a";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(22, 163, 74, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "#e2e8f0";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    />
                                                ) : (
                                                    <p className="mb-0 fw-medium" style={{ fontSize: "16px" }}>
                                                        {profile.name || "N/A"}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>
                                                    Email
                                                </label>
                                                {isEditing ? (
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        value={formData.email}
                                                        disabled
                                                        style={{
                                                            borderRadius: "10px",
                                                            border: "2px solid #e2e8f0",
                                                            background: "#f8fafc",
                                                            padding: "10px 15px",
                                                            color: "#6b7280"
                                                        }}
                                                    />
                                                ) : (
                                                    <p className="mb-0" style={{ fontSize: "16px", color: "#4b5563" }}>
                                                        {profile.email || "N/A"}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>
                                                    Phone
                                                </label>
                                                {isEditing ? (
                                                    <input
                                                        type="tel"
                                                        className="form-control"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        style={{
                                                            borderRadius: "10px",
                                                            border: "2px solid #e2e8f0",
                                                            transition: "all 0.2s",
                                                            padding: "10px 15px"
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#16a34a";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(22, 163, 74, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "#e2e8f0";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    />
                                                ) : (
                                                    <p className="mb-0" style={{ fontSize: "16px", color: "#4b5563" }}>
                                                        {profile.phone || "N/A"}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>
                                                    Role
                                                </label>
                                                <p className="mb-0">
                                                    <span className="badge px-3 py-2" style={{
                                                        borderRadius: "20px",
                                                        background: "linear-gradient(135deg, #16a34a, #059669)",
                                                        color: "white",
                                                        fontSize: "14px"
                                                    }}>
                                                        {profile.role || "Volunteer"}
                                                    </span>
                                                </p>
                                            </div>

                                        </div>

                                        <div className="mt-4 pt-3 border-top" style={{ borderColor: "#e2e8f0" }}>
                                            <h6 className="fw-bold mb-3" style={{ color: "#1a1a1a" }}>
                                                <MapPin size={16} className="text-success me-2" />
                                                Address
                                            </h6>
                                            <div className="row g-3">
                                                <div className="col-12">
                                                    <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>
                                                        Address
                                                    </label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="address"
                                                            value={formData.address}
                                                            onChange={handleChange}
                                                            style={{
                                                                borderRadius: "10px",
                                                                border: "2px solid #e2e8f0",
                                                                transition: "all 0.2s",
                                                                padding: "10px 15px"
                                                            }}
                                                            onFocus={(e) => {
                                                                e.target.style.borderColor = "#16a34a";
                                                                e.target.style.boxShadow = "0 0 0 3px rgba(22, 163, 74, 0.1)";
                                                            }}
                                                            onBlur={(e) => {
                                                                e.target.style.borderColor = "#e2e8f0";
                                                                e.target.style.boxShadow = "none";
                                                            }}
                                                            placeholder="Enter your address"
                                                        />
                                                    ) : (
                                                        <p className="mb-0" style={{ fontSize: "15px", color: "#4b5563" }}>
                                                            {profile.address || "No address added"}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Side Information */}
                            <div className="col-lg-4">
                                {/* Quick Actions */}
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-4">
                                        <h6 className="fw-bold mb-3" style={{ color: "#1a1a1a" }}>
                                            <Activity size={18} className="text-success me-2" />
                                            Quick Actions
                                        </h6>
                                        <div className="d-flex flex-column gap-2">
                                            {isVolunteer ? (
                                                <>
                                                    <button onClick={() => navigate("/volunteer/events")}
                                                        className="btn btn-outline-success btn-sm d-flex align-items-center gap-2 justify-content-center"
                                                        style={{
                                                            borderRadius: "10px",
                                                            padding: "10px",
                                                            transition: "all 0.2s",
                                                            borderColor: "#16a34a",
                                                            color: "#16a34a"
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background = "#16a34a";
                                                            e.target.style.color = "white";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background = "transparent";
                                                            e.target.style.color = "#16a34a";
                                                        }}
                                                    >
                                                        <Calendar size={16} />
                                                        Browse Events
                                                    </button>
                                                    <button onClick={() => navigate("/volunteer/registrations")}
                                                        className="btn btn-outline-primary btn-sm d-flex align-items-center gap-2 justify-content-center"
                                                        style={{
                                                            borderRadius: "10px",
                                                            padding: "10px",
                                                            transition: "all 0.2s",
                                                            borderColor: "#3b82f6",
                                                            color: "#3b82f6"
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background = "#3b82f6";
                                                            e.target.style.color = "white";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background = "transparent";
                                                            e.target.style.color = "#3b82f6";
                                                        }}
                                                    >
                                                        <UserCheck size={16} />
                                                        My Registrations
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button onClick={() => navigate("/organizer/events")}
                                                        className="btn btn-outline-success btn-sm d-flex align-items-center gap-2 justify-content-center"
                                                        style={{
                                                            borderRadius: "10px",
                                                            padding: "10px",
                                                            transition: "all 0.2s",
                                                            borderColor: "#16a34a",
                                                            color: "#16a34a"
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background = "#16a34a";
                                                            e.target.style.color = "white";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background = "transparent";
                                                            e.target.style.color = "#16a34a";
                                                        }}
                                                    >
                                                        <Calendar size={16} />
                                                        My Events
                                                    </button>
                                                    <button onClick={() => navigate("/organizer/volunteers")}
                                                        className="btn btn-outline-primary btn-sm d-flex align-items-center gap-2 justify-content-center"
                                                        style={{
                                                            borderRadius: "10px",
                                                            padding: "10px",
                                                            transition: "all 0.2s",
                                                            borderColor: "#3b82f6",
                                                            color: "#3b82f6"
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background = "#3b82f6";
                                                            e.target.style.color = "white";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background = "transparent";
                                                            e.target.style.color = "#3b82f6";
                                                        }}
                                                    >
                                                        <Users size={16} />
                                                        Volunteers
                                                    </button>
                                                </>
                                            )}
                                            <button onClick={() => navigate(isVolunteer ? "/volunteer/dashboard" : "/organizer/dashboard")}
                                                className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2 justify-content-center"
                                                style={{
                                                    borderRadius: "10px",
                                                    padding: "10px",
                                                    transition: "all 0.2s"
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.background = "#6b7280";
                                                    e.target.style.color = "white";
                                                    e.target.style.borderColor = "#6b7280";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.background = "transparent";
                                                    e.target.style.color = "#6b7280";
                                                    e.target.style.borderColor = "#6b7280";
                                                }}
                                            >
                                                <Home size={16} />
                                                Dashboard
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Member Since */}
                                <div className="card border-0 rounded-4 shadow-sm mt-4" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-4">
                                        <h6 className="fw-bold mb-2" style={{ color: "#1a1a1a" }}>
                                            <Heart size={18} className="text-success me-2" />
                                            Member Since
                                        </h6>
                                        <p style={{ fontSize: "15px", color: "#4b5563" }}>
                                            {profile.createdAt
                                                ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })
                                                : "N/A"
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}