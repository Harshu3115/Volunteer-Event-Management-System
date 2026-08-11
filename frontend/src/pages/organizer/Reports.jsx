import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Calendar,
    Users,
    FileText,
    TrendingUp,
    Clock,
    Settings,
    LogOut,
    Bell,
    BarChart2,
    PieChart,
    Activity,
    Award,
    CheckCircle,
    XCircle,
    Download,
    Filter,
    ChevronDown,
    MapPin,
    CalendarDays,
    Menu
} from "lucide-react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { getDashboardStats, getChartData, getProfile, getNotifications } from "../../services/DashboardService";
import { toast } from "react-toastify";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart as RePieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

export default function Reports() {
    const navigate = useNavigate();
    const [dashboardStats, setDashboardStats] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        loadDashboardStats();
        loadChart();
        loadProfile();
        loadNotifications();
    }, []);

    const loadDashboardStats = async () => {
        try {
            const response = await getDashboardStats();
            setDashboardStats(response.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load stats");
        }
    };

    const loadChart = async () => {
        try {
            const response = await getChartData();
            console.log("Chart Response:", response.data);
            setChartData(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadProfile = async () => {
        try {
            const response = await getProfile();
            console.log("Profile Response:", response.data);
            setProfile(response.data);
            setLoading(false);
        } catch (error) {
            console.log(error);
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

    const handleLogout = () => {
        console.log("Logging out...");
    };

    const handleProfile = () => {
        navigate("/organizer/profile");
    };

    const handleSettings = () => {
        navigate("/organizer/settings");
    };

    const statsData = [
        {
            title: "Total Events",
            value: dashboardStats?.totalEvents || 0,
            icon: Calendar,
            color: "#16a34a",
            bgColor: "rgba(22, 163, 74, 0.1)"
        },
        {
            title: "Total Volunteers",
            value: dashboardStats?.totalVolunteers || 0,
            icon: Users,
            color: "#3b82f6",
            bgColor: "rgba(59, 130, 246, 0.1)"
        },
        {
            title: "Pending Apps",
            value: dashboardStats?.pendingApplications || 0,
            icon: FileText,
            color: "#f59e0b",
            bgColor: "rgba(245, 158, 11, 0.1)"
        },
        {
            title: "Upcoming Events",
            value: dashboardStats?.upcomingEvents || 0,
            icon: CalendarDays,
            color: "#8b5cf6",
            bgColor: "rgba(139, 92, 246, 0.1)"
        },
        {
            title: "Completed",
            value: dashboardStats?.completedEvents || 0,
            icon: CheckCircle,
            color: "#10b981",
            bgColor: "rgba(16, 185, 129, 0.1)"
        },
        {
            title: "Cancelled",
            value: dashboardStats?.cancelledEvents || 0,
            icon: XCircle,
            color: "#ef4444",
            bgColor: "rgba(239, 68, 68, 0.1)"
        }
    ];

    const pieData = [
        { name: "Active", value: dashboardStats?.activeEvents || 0 },
        { name: "Upcoming", value: dashboardStats?.upcomingEvents || 0 },
        { name: "Completed", value: dashboardStats?.completedEvents || 0 },
        { name: "Cancelled", value: dashboardStats?.cancelledEvents || 0 }
    ];

    const COLORS = ["#16a34a", "#3b82f6", "#10b981", "#ef4444"];

    if (loading) {
        return (
            <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>
                <Sidebar />
                <div className="flex-grow-1 d-flex flex-column">
                    <Header
                        profile={profile}
                        notifications={notifications}
                        handleLogout={handleLogout}
                        handleProfile={handleProfile}
                        handleSettings={handleSettings}
                    />
                    <main className="flex-grow-1 px-2 px-md-3 px-lg-4 py-3">
                        <div className="text-center">
                            <div className="spinner-border text-success" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="text-muted mt-3">Loading reports...</p>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>
            {/* <Sidebar /> */}

            <div className="flex-grow-1 d-flex flex-column">
                <Header
                    profile={profile}
                    notifications={notifications}
                    handleLogout={handleLogout}
                    handleProfile={handleProfile}
                    handleSettings={handleSettings}
                />

                <main className="flex-grow-1 px-2 px-md-3 px-lg-4 py-3" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid px-0">
                        {/* Page Header */}
                        <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
                            <div>
                                <h3 className="fw-bold mb-1 d-flex align-items-center" style={{ color: "#1a1a1a", fontSize: isMobile ? "1.25rem" : "1.75rem" }}>
                                    <BarChart2 size={isMobile ? 20 : 24} className="text-success me-2" />
                                    Reports & Analytics
                                </h3>
                                <p className="text-muted mb-0" style={{ fontSize: isMobile ? "13px" : "14px" }}>
                                    View detailed analytics and insights about your events
                                </p>
                            </div>
                            <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-sm-auto">

                                <button
                                    className="btn btn-light d-flex align-items-center justify-content-center gap-2 flex-fill"
                                    style={{
                                        borderRadius: "10px",
                                        border: "1px solid #e2e8f0",
                                        transition: "all 0.2s",
                                        fontSize: isMobile ? "13px" : "14px",
                                        minHeight: "45px"
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = "#f8fafc";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = "white";
                                    }}
                                >
                                    <Filter size={isMobile ? 16 : 18} />
                                    <span>{isMobile ? "Filter" : "Filter"}</span>
                                    <ChevronDown size={isMobile ? 14 : 16} />
                                </button>

                                <button
                                    className="btn text-white d-flex align-items-center justify-content-center gap-2 flex-fill"
                                    style={{
                                        background: "linear-gradient(135deg, #16a34a, #059669)",
                                        borderRadius: "10px",
                                        border: "none",
                                        transition: "all 0.3s ease",
                                        fontSize: isMobile ? "13px" : "14px",
                                        minHeight: "45px"
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-2px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 6px 20px rgba(22,163,74,0.3)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow = "none";
                                    }}
                                >
                                    <Download size={isMobile ? 16 : 18} />
                                    <span>{isMobile ? "Export" : "Export Report"}</span>
                                </button>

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
                                                if (!isMobile) {
                                                    e.target.style.transform = "translateY(-4px)";
                                                    e.target.style.boxShadow = "0 12px 24px rgba(0,0,0,0.08)";
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = "translateY(0)";
                                                e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                                            }}>
                                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
                                                <div>
                                                    <h3 className="fw-bold mb-0" style={{ fontSize: isMobile ? "18px" : "24px" }}>{stat.value}</h3>
                                                    <p className="text-muted mb-0" style={{ fontSize: isMobile ? "10px" : "12px" }}>{stat.title}</p>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                    width: isMobile ? "32px" : "40px",
                                                    height: isMobile ? "32px" : "40px",
                                                    borderRadius: "12px",
                                                    background: stat.bgColor
                                                }}>
                                                    <Icon size={isMobile ? 16 : 20} color={stat.color} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Charts Section */}
                        <div className="row g-3 g-md-4">
                            {/* Area Chart - Events Overview */}
                            <div className="col-12 col-lg-8">
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-3 p-md-4">
                                        <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between mb-3 gap-2">
                                            <h5 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ fontSize: isMobile ? "15px" : "18px" }}>
                                                <TrendingUp size={isMobile ? 18 : 20} className="text-success" />
                                                Events Overview
                                            </h5>
                                            <button className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1" style={{
                                                borderRadius: "8px",
                                                transition: "all 0.2s",
                                                fontSize: isMobile ? "12px" : "14px"
                                            }}>
                                                Last 7 Days
                                                <ChevronDown size={isMobile ? 12 : 14} />
                                            </button>
                                        </div>
                                        <div style={{ width: "100%", height: isMobile ? 200 : 300 }}>
                                            <ResponsiveContainer>
                                                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: isMobile ? -20 : -20, bottom: 0 }}>
                                                    <defs>
                                                        <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="#16a34a" stopOpacity={0.3} />
                                                            <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0ee" />
                                                    <XAxis
                                                        dataKey="day"
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: "#6b7280", fontSize: isMobile ? 10 : 12 }}
                                                    />
                                                    <YAxis
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: "#6b7280", fontSize: isMobile ? 10 : 12 }}
                                                    />
                                                    <Tooltip
                                                        contentStyle={{
                                                            borderRadius: "10px",
                                                            border: "none",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                                                        }}
                                                    />
                                                    <Area
                                                        type="monotone"
                                                        dataKey="value"
                                                        stroke="#16a34a"
                                                        strokeWidth={2.5}
                                                        fill="url(#colorEvents)"
                                                        dot={{ r: isMobile ? 3 : 4, fill: "#16a34a", strokeWidth: 0 }}
                                                        activeDot={{ r: isMobile ? 4 : 5 }}
                                                    />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Pie Chart - Event Distribution */}
                            <div className="col-12 col-lg-4">
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-3 p-md-4">
                                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: isMobile ? "15px" : "18px" }}>
                                            <PieChart size={isMobile ? 18 : 20} className="text-success" />
                                            Event Distribution
                                        </h5>
                                        <div style={{ width: "100%", height: isMobile ? 220 : 260 }}>
                                            <ResponsiveContainer>
                                                <RePieChart>
                                                    <Pie
                                                        data={pieData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={isMobile ? 40 : 60}
                                                        outerRadius={isMobile ? 65 : 90}
                                                        paddingAngle={2}
                                                        dataKey="value"
                                                    >
                                                        {pieData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip
                                                        contentStyle={{
                                                            borderRadius: "10px",
                                                            border: "none",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                                                        }}
                                                    />
                                                    <Legend
                                                        verticalAlign="bottom"
                                                        height={isMobile ? 30 : 36}
                                                        iconType="circle"
                                                        iconSize={isMobile ? 6 : 8}
                                                        wrapperStyle={{ fontSize: isMobile ? "10px" : "12px" }}
                                                    />
                                                </RePieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Stats Cards */}
                            <div className="col-12 col-lg-6">
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-3 p-md-4">
                                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: isMobile ? "15px" : "18px" }}>
                                            <Activity size={isMobile ? 18 : 20} className="text-success" />
                                            Performance Overview
                                        </h5>
                                        <div className="row g-2 g-md-3">
                                            <div className="col-6">
                                                <div className="p-2 p-md-3 rounded-3" style={{ background: "#f8fafc" }}>
                                                    <p className="text-muted mb-1" style={{ fontSize: isMobile ? "11px" : "13px" }}>Total Registrations</p>
                                                    <h4 className="fw-bold mb-0" style={{ fontSize: isMobile ? "18px" : "24px" }}>{dashboardStats?.totalRegistrations || 0}</h4>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="p-2 p-md-3 rounded-3" style={{ background: "#f8fafc" }}>
                                                    <p className="text-muted mb-1" style={{ fontSize: isMobile ? "11px" : "13px" }}>Avg Per Event</p>
                                                    <h4 className="fw-bold mb-0" style={{ fontSize: isMobile ? "18px" : "24px" }}>
                                                        {dashboardStats?.totalEvents > 0
                                                            ? Math.round((dashboardStats?.totalRegistrations || 0) / dashboardStats?.totalEvents)
                                                            : 0}
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="p-2 p-md-3 rounded-3" style={{ background: "#f8fafc" }}>
                                                    <p className="text-muted mb-1" style={{ fontSize: isMobile ? "11px" : "13px" }}>Active Volunteers</p>
                                                    <h4 className="fw-bold mb-0" style={{ fontSize: isMobile ? "18px" : "24px" }}>{dashboardStats?.activeVolunteers || 0}</h4>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="p-2 p-md-3 rounded-3" style={{ background: "#f8fafc" }}>
                                                    <p className="text-muted mb-1" style={{ fontSize: isMobile ? "11px" : "13px" }}>Success Rate</p>
                                                    <h4 className="fw-bold mb-0" style={{ fontSize: isMobile ? "18px" : "24px" }}>
                                                        {dashboardStats?.totalEvents > 0
                                                            ? Math.round(((dashboardStats?.completedEvents || 0) / dashboardStats?.totalEvents) * 100)
                                                            : 0}%
                                                    </h4>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity Summary */}
                            <div className="col-12 col-lg-6">
                                <div className="card border-0 rounded-4 shadow-sm" style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                }}>
                                    <div className="card-body p-3 p-md-4">
                                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: isMobile ? "15px" : "18px" }}>
                                            <Clock size={isMobile ? 18 : 20} className="text-success" />
                                            Quick Stats
                                        </h5>
                                        <div className="d-flex flex-wrap gap-2 gap-md-3">
                                            <div className="flex-grow-1 p-2 p-md-3 rounded-3 text-center" style={{ background: "rgba(22, 163, 74, 0.05)" }}>
                                                <p className="text-muted mb-1" style={{ fontSize: isMobile ? "10px" : "13px" }}>Events This Month</p>
                                                <h4 className="fw-bold mb-0" style={{ color: "#16a34a", fontSize: isMobile ? "18px" : "24px" }}>
                                                    {dashboardStats?.eventsThisMonth || 0}
                                                </h4>
                                            </div>
                                            <div className="flex-grow-1 p-2 p-md-3 rounded-3 text-center" style={{ background: "rgba(59, 130, 246, 0.05)" }}>
                                                <p className="text-muted mb-1" style={{ fontSize: isMobile ? "10px" : "13px" }}>New Volunteers</p>
                                                <h4 className="fw-bold mb-0" style={{ color: "#3b82f6", fontSize: isMobile ? "18px" : "24px" }}>
                                                    {dashboardStats?.newVolunteers || 0}
                                                </h4>
                                            </div>
                                            <div className="flex-grow-1 p-2 p-md-3 rounded-3 text-center" style={{ background: "rgba(245, 158, 11, 0.05)" }}>
                                                <p className="text-muted mb-1" style={{ fontSize: isMobile ? "10px" : "13px" }}>Pending Approvals</p>
                                                <h4 className="fw-bold mb-0" style={{ color: "#f59e0b", fontSize: isMobile ? "18px" : "24px" }}>
                                                    {dashboardStats?.pendingApplications || 0}
                                                </h4>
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