import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Calendar,
    Users,
    CheckCircle,
    XCircle,
    Clock,
    MapPin,
    Eye,
    Trash2,
    ArrowLeft,
    AlertCircle,
    CalendarDays,
    Clock as ClockIcon,
    UserCheck,
    TrendingUp,
    Award,
    Filter,
    Search,
    ChevronDown,
    Download,
    RefreshCw
} from "lucide-react";
import { getProfile, getNotifications } from "../../services/DashboardService";
import { getMyRegistrations, cancelRegistration } from "../../services/EventService";
import { toast } from "react-toastify";

function MyRegistrations() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [stats, setStats] = useState({
        total: 0,
        upcoming: 0,
        completed: 0,
        cancelled: 0,
        attended: 0
    });

    useEffect(() => {
        loadProfile();
        loadNotifications();
        loadRegistrations();
    }, []);

    const loadProfile = async () => {
        try {
            const response = await getProfile();
            setProfile(response.data);
        } catch (error) {
            console.log(error);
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

    const loadRegistrations = async () => {
        try {
            setLoading(true);
            const response = await getMyRegistrations();
            setRegistrations(response.data);

            // Calculate stats
            const total = response.data.length;
            const upcoming = response.data.filter(r => r.status === "UPCOMING").length;
            const completed = response.data.filter(r => r.status === "COMPLETED").length;
            const cancelled = response.data.filter(r => r.status === "CANCELLED").length;
            const attended = response.data.filter(r => r.checkedIn === true).length;

            setStats({ total, upcoming, completed, cancelled, attended });
            setLoading(false);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load registrations");
            setLoading(false);
        }
    };

    const handleCancel = async (eventId, eventName) => {
        if (window.confirm(`Are you sure you want to cancel registration for "${eventName}"?`)) {
            try {
                await cancelRegistration(eventId);
                toast.success("Registration cancelled successfully!");
                loadRegistrations();
            } catch (error) {
                console.log(error);
                toast.error("Unable to cancel registration. Please try again.");
            }
        }
    };

    const handleLogout = () => {
        console.log("Logging out...");
        // Add logout logic here
    };

    const handleProfile = () => {
        navigate("/volunteer/profile");
    };

    const handleSettings = () => {
        navigate("/volunteer/settings");
    };

    // Filter registrations
    const filteredRegistrations = registrations.filter(registration => {
        const matchesSearch = registration.eventName?.toLowerCase().includes(search.toLowerCase()) ||
            registration.city?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filterStatus === "all" ||
            (filterStatus === "upcoming" && registration.status === "UPCOMING") ||
            (filterStatus === "completed" && registration.status === "COMPLETED") ||
            (filterStatus === "cancelled" && registration.status === "CANCELLED");

        return matchesSearch && matchesStatus;
    });

    // Filter options
    const filterOptions = [
        { value: "all", label: "All Registrations" },
        { value: "upcoming", label: "Upcoming" },
        { value: "completed", label: "Completed" },
        { value: "cancelled", label: "Cancelled" }
    ];

    // Stats cards data
    const statsData = [
        {
            label: "Total Registrations",
            value: stats.total,
            icon: Users,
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

    // Get status badge configuration
    const getStatusBadge = (status) => {
        const statusConfig = {
            'UPCOMING': {
                color: 'bg-primary',
                icon: <ClockIcon size={14} className="me-1" />
            },
            'COMPLETED': {
                color: 'bg-success',
                icon: <CheckCircle size={14} className="me-1" />
            },
            'CANCELLED': {
                color: 'bg-danger',
                icon: <XCircle size={14} className="me-1" />
            }
        };
        return statusConfig[status] || statusConfig['UPCOMING'];
    };

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>
           

            <div className="flex-grow-1 d-flex flex-column">
                

                <main className="flex-grow-1 p-3 p-md-4" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid px-0">
                        {/* Page Header */}
                        <div className="mb-4">
                            <div className="d-flex flex-wrap align-items-center gap-3">
                                <button
                                    className="btn btn-light btn-sm d-flex align-items-center gap-2"
                                    onClick={() => navigate(-1)}
                                    style={{ borderRadius: "12px", border: "1px solid #e2e8f0" }}
                                >
                                    <ArrowLeft size={16} />
                                    Back
                                </button>
                                <div>
                                    <h4 className="fw-bold mb-1 d-flex align-items-center gap-2" style={{ color: "#0f172a" }}>
                                        <span className="d-flex align-items-center justify-content-center" style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "12px",
                                            background: "linear-gradient(135deg, #16a34a, #059669)"
                                        }}>
                                            <CalendarDays size={20} className="text-white" />
                                        </span>
                                        My Registrations
                                    </h4>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                                        Track and manage your event registrations
                                    </p>
                                </div>
                                <div className="ms-auto">
                                    <button
                                        className="btn btn-outline-success btn-sm d-flex align-items-center gap-2"
                                        onClick={loadRegistrations}
                                        style={{ borderRadius: "12px" }}
                                    >
                                        <RefreshCw size={14} />
                                        Refresh
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Stats Cards */}
                        <div className="row g-2 g-md-3 mb-4">
                            {statsData.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div className="col-6 col-md-4 col-lg-2" key={index}>
                                        <div className="card border-0 p-2 p-md-3 h-100" style={{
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
                                                    <h3 className="fw-bold mb-0" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>
                                                        {stat.value}
                                                    </h3>
                                                    <p className="text-muted mb-0" style={{ fontSize: "clamp(0.65rem, 0.9vw, 0.8rem)" }}>
                                                        {stat.label}
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                    width: "clamp(32px, 4vw, 48px)",
                                                    height: "clamp(32px, 4vw, 48px)",
                                                    borderRadius: "12px",
                                                    background: stat.bgColor
                                                }}>
                                                    <Icon size={20} color={stat.color} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Registrations Table */}
                        <div className="card border-0" style={{
                            borderRadius: "20px",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                            border: "1px solid rgba(22, 163, 74, 0.08)"
                        }}>
                            <div className="card-body p-4">
                                {/* Table Header with Controls */}
                                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <h5 className="fw-bold mb-0" style={{ color: "#0f172a" }}>
                                                Your Registrations
                                            </h5>
                                            <div className="d-flex align-items-center gap-2 mt-1">
                                                <span className="badge" style={{
                                                    background: "rgba(22, 163, 74, 0.12)",
                                                    color: "#16a34a",
                                                    padding: "3px 12px",
                                                    borderRadius: "20px",
                                                    fontSize: "12px",
                                                    fontWeight: "600"
                                                }}>
                                                    {filteredRegistrations.length} Registrations
                                                </span>
                                                {filterStatus !== "all" && (
                                                    <span className="badge" style={{
                                                        background: "rgba(59, 130, 246, 0.12)",
                                                        color: "#3b82f6",
                                                        padding: "3px 12px",
                                                        borderRadius: "20px",
                                                        fontSize: "12px",
                                                        fontWeight: "600"
                                                    }}>
                                                        Filter: {filterOptions.find(f => f.value === filterStatus)?.label}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex flex-wrap gap-2 w-100 w-sm-auto">
                                        {/* Search */}
                                        <div className="input-group" style={{ maxWidth: "250px" }}>
                                            <span className="input-group-text" style={{
                                                background: "white",
                                                border: "1px solid #e2e8f0",
                                                borderRight: "none",
                                                borderRadius: "12px 0 0 12px"
                                            }}>
                                                <Search size={16} className="text-secondary" />
                                            </span>
                                            <input
                                                type="text"
                                                className="form-control form-control-sm"
                                                placeholder="Search events..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                style={{
                                                    border: "1px solid #e2e8f0",
                                                    borderLeft: "none",
                                                    borderRadius: "0 12px 12px 0",
                                                    fontSize: "13px"
                                                }}
                                            />
                                        </div>

                                        {/* Filter */}
                                        <div className="dropdown">
                                            <button
                                                className="btn btn-light btn-sm d-flex align-items-center gap-1"
                                                data-bs-toggle="dropdown"
                                                style={{ border: "1px solid #e2e8f0", borderRadius: "12px" }}
                                            >
                                                <Filter size={14} />
                                                <span className="d-none d-sm-inline">Filter</span>
                                                <ChevronDown size={12} />
                                            </button>
                                            <ul className="dropdown-menu" style={{
                                                borderRadius: "12px",
                                                border: "none",
                                                boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
                                            }}>
                                                {filterOptions.map(option => (
                                                    <li key={option.value}>
                                                        <button
                                                            className={`dropdown-item ${filterStatus === option.value ? 'active' : ''}`}
                                                            onClick={() => setFilterStatus(option.value)}
                                                            style={{ fontSize: "14px", borderRadius: "8px" }}
                                                        >
                                                            {filterStatus === option.value && (
                                                                <CheckCircle size={14} className="me-2 text-success" />
                                                            )}
                                                            {option.label}
                                                        </button>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Table */}
                                {loading ? (
                                    <div className="text-center py-5">
                                        <div className="spinner-border text-success" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        <p className="text-muted mt-3">Loading your registrations...</p>
                                    </div>
                                ) : filteredRegistrations.length === 0 ? (
                                    <div className="text-center py-5">
                                        <div className="mb-3">
                                            <Calendar size={64} className="text-muted opacity-25" />
                                        </div>
                                        <h5 className="fw-bold">No Registrations Found</h5>
                                        <p className="text-muted">
                                            {search ? "Try adjusting your search" : "You haven't registered for any events yet"}
                                        </p>
                                        <button
                                            className="btn btn-success mt-2"
                                            onClick={() => navigate("/volunteer/events")}
                                            style={{ borderRadius: "12px" }}
                                        >
                                            <Eye size={16} className="me-2" />
                                            Browse Events
                                        </button>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead style={{
                                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                                color: "white",
                                                borderRadius: "10px"
                                            }}>
                                                <tr>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Event</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Location</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Date</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Time</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Status</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Registered On</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Attendance</th>
                                                    <th style={{ padding: "12px 20px", fontWeight: "600" }}>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredRegistrations.map((registration) => {
                                                    const statusConfig = getStatusBadge(registration.status);
                                                    return (
                                                        <tr
                                                            key={registration.eventId}
                                                            style={{ transition: "all 0.2s" }}
                                                            onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                                                            onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                                                        >
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <div>
                                                                    <p className="fw-semibold mb-0" style={{ fontSize: "14px", color: "#0f172a" }}>
                                                                        {registration.eventName}
                                                                    </p>
                                                                    {registration.category && (
                                                                        <small className="text-muted">{registration.category}</small>
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <div className="d-flex align-items-center gap-1">
                                                                    <MapPin size={14} className="text-danger" />
                                                                    <span style={{ fontSize: "14px" }}>{registration.city}</span>
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <div className="d-flex align-items-center gap-1">
                                                                    <CalendarDays size={14} className="text-success" />
                                                                    <span style={{ fontSize: "14px" }}>{registration.eventStartDate}</span>
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <div className="d-flex align-items-center gap-1">
                                                                    <ClockIcon size={14} className="text-warning" />
                                                                    <span style={{ fontSize: "14px" }}>{registration.eventTime}</span>
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <span className={`badge ${statusConfig.color}`} style={{
                                                                    padding: "5px 14px",
                                                                    borderRadius: "20px",
                                                                    fontSize: "12px",
                                                                    fontWeight: "500",
                                                                    display: "inline-flex",
                                                                    alignItems: "center"
                                                                }}>
                                                                    {statusConfig.icon}
                                                                    {registration.status}
                                                                </span>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <span style={{ fontSize: "13px" }}>
                                                                    {new Date(registration.registeredAt).toLocaleDateString('en-US', {
                                                                        year: 'numeric',
                                                                        month: 'short',
                                                                        day: 'numeric'
                                                                    })}
                                                                </span>
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                {
                                                                    registration.checkedIn ?

                                                                        <span className="badge bg-success">

                                                                            Present

                                                                        </span>

                                                                        :

                                                                        <span className="badge bg-danger">

                                                                            Not Checked In

                                                                        </span>
                                                                }
                                                            </td>
                                                            <td style={{ padding: "12px 20px" }}>
                                                                <div className="d-flex gap-1">
                                                                    <button
                                                                        className="btn btn-success btn-sm me-2"
                                                                        onClick={() =>
                                                                            navigate(`/volunteer/events/${registration.eventId}`)
                                                                        }
                                                                    >
                                                                        View
                                                                    </button>
                                                                    {registration.status === "UPCOMING" && (
                                                                        <button
                                                                            className="btn btn-danger btn-sm d-flex align-items-center gap-1"
                                                                            onClick={() =>
                                                                                handleCancel(
                                                                                    registration.eventId,
                                                                                    registration.eventName
                                                                                )
                                                                            }
                                                                            style={{ borderRadius: "8px", padding: "5px 12px" }}
                                                                        >
                                                                            <Trash2 size={14} />
                                                                            Cancel
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Tips */}
                        <div className="mt-4">
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <div className="card border-0 h-100" style={{
                                        borderRadius: "16px",
                                        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                                        background: "linear-gradient(135deg, #f0fdf4, #dcfce7)"
                                    }}>
                                        <div className="card-body p-3 p-md-4">
                                            <div className="d-flex align-items-start gap-3">
                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                    width: "40px",
                                                    height: "40px",
                                                    borderRadius: "12px",
                                                    background: "rgba(22, 163, 74, 0.15)"
                                                }}>
                                                    <Award size={20} className="text-success" />
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-1" style={{ fontSize: "14px" }}>Stay Engaged</h6>
                                                    <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                                                        Participate in events and earn recognition for your contributions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="card border-0 h-100" style={{
                                        borderRadius: "16px",
                                        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                                        background: "linear-gradient(135deg, #eff6ff, #dbeafe)"
                                    }}>
                                        <div className="card-body p-3 p-md-4">
                                            <div className="d-flex align-items-start gap-3">
                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                    width: "40px",
                                                    height: "40px",
                                                    borderRadius: "12px",
                                                    background: "rgba(59, 130, 246, 0.15)"
                                                }}>
                                                    <AlertCircle size={20} className="text-primary" />
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-1" style={{ fontSize: "14px" }}>Need Help?</h6>
                                                    <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                                                        Contact event organizers for assistance with your registrations
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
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

export default MyRegistrations;