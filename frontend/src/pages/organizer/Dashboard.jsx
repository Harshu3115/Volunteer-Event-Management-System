import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../css/OrgnizerDashboard.css";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header"; // Import Header component
import { useEffect, useState } from "react";
import { getActivities, getDashboardStats, getNotifications } from "../../services/DashboardService";
import { getUpcomingEvents } from "../../services/EventService";
import { getChartData } from "../../services/DashboardService";
import { getProfile } from "../../services/DashboardService";
import { getNotificationCount } from "../../services/DashboardService";
import { getRecentApplications } from "../../services/DashboardService";
import { useNavigate } from "react-router-dom";

import {
  Calendar,
  Users,
  FileText,
  Plus,
  MapPin,
  CalendarDays,
  TrendingUp,
  Clock,
  Sparkles,
  ChevronDown,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {

  const [dashboardStats, setDashboardStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [applications, setApplications] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [profile, setProfile] = useState({});
  const [notificationCount, setNotificationCount] = useState(0);
  const [activities, setActivities] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardStats();
    loadUpcomingEvents();
    loadApplications();
    loadChart();
    loadProfile();
    loadNotifications();
    loadActivities();
  }, []);

  const loadApplications = async () => {
    const response = await getRecentApplications();
    setApplications(response.data);
  };

  const loadDashboardStats = async () => {
    try {
      const response = await getDashboardStats();
      setDashboardStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadUpcomingEvents = async () => {
    try {
      const response = await getUpcomingEvents();
      setEvents(response.data);
    } catch (error) {
      console.log(error);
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
    } catch (error) {
      console.log(error);
    }
  };

  const loadActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadNotifications = async () => {
    const response = await getNotifications();
    setNotifications(response.data);
  };

  // Handle logout function
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");

  };

  // Handle profile navigation
  const handleProfile = () => {
    console.log("Navigating to profile...");
  };

  // Handle settings navigation
  const handleSettings = () => {
    console.log("Navigating to settings...");
  };

  // Helper function to get status badge color
  const getStatusBadgeColor = (status) => {
    const statusMap = {
      'Upcoming': 'bg-success',
      'Ongoing': 'bg-primary',
      'Completed': 'bg-secondary',
      'Cancelled': 'bg-danger',
      'Pending': 'bg-warning',
      'Approved': 'bg-success',
      'Rejected': 'bg-danger'
    };
    return statusMap[status] || 'bg-secondary';
  };

  // Helper function to get activity icon
  const getActivityIcon = (type) => {
    const iconMap = {
      'REGISTER': <Users size={14} className="text-primary" />,
      'EVENT': <Calendar size={14} className="text-success" />,
      'UPDATE': <Settings size={14} className="text-warning" />,
      'DELETE': <LogOut size={14} className="text-danger" />,
      'APPLICATION': <FileText size={14} className="text-info" />,
    };
    return iconMap[type] || <Bell size={14} className="text-secondary" />;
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
      title: "Pending Applications",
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
  ];

  return (
    <div className="d-flex min-vh-100 dash-bg" style={{ background: "#f8fafc" }}>
      {/* Sidebar */}
      {/* <Sidebar /> */}

      {/* Main content */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <Header
          profile={profile}
          notifications={notifications}
          handleLogout={handleLogout}
          handleProfile={handleProfile}
          handleSettings={handleSettings}
        />

        <main className="p-4" style={{ background: "#f8fafc" }}>
          {/* Welcome Section */}
          <div className="mb-4 p-4 rounded-3" style={{
            background: "linear-gradient(135deg, #16a34a, #059669)",
            borderRadius: "16px !important",
            position: "relative",
            overflow: "hidden"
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
            <div className="position-relative" style={{ zIndex: 1 }}>
              <h2 className="h4 fw-bold mb-1 text-white">
                Welcome back, {profile.name || "Organizer"}! 👋
              </h2>
              <p className="text-white-50 mb-0" style={{ opacity: 0.9 }}>
                Here's what's happening with your events today.
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="row g-3 mb-4">
            {statsData.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div className="col-md-3" key={index}>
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
                        <h3 className="fw-bold mb-1" style={{ fontSize: "28px" }}>{stat.value}</h3>
                        <p className="text-muted mb-0" style={{ fontSize: "13px" }}>{stat.title}</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-center" style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        background: stat.bgColor
                      }}>
                        <Icon size={22} color={stat.color} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="row g-3">
            {/* Left column */}
            <div className="col-12 col-xl-8">
              {/* Upcoming events */}
              <div className="card border-0 panel-card p-3 mb-3" style={{
                borderRadius: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
              }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h3 className="h6 fw-bold mb-0 d-flex align-items-center gap-2">
                    <CalendarDays size={18} className="text-success" />
                    Upcoming Events
                  </h3>
                  <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => navigate("/organizer/events")}
                  >
                    View All
                  </button>
                </div>

                <div className="d-flex flex-column gap-3 mb-3">
                  {events.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                      <Calendar size={32} className="mb-2 opacity-25" />
                      <p className="mb-0">No upcoming events</p>
                    </div>
                  ) : (
                    events.map((event) => (
                      <div
                        key={event.eventId}
                        className="d-flex align-items-center justify-content-between event-row p-2 rounded-2"
                        style={{
                          transition: "background 0.2s",
                          borderRadius: "10px",
                          cursor: "pointer"
                        }}
                        onClick={() => navigate(`/organizer/events/${event.eventId}`)}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <div>
                          <h6 className="mb-1">{event.eventName}</h6>
                          <small className="text-muted d-flex align-items-center gap-2">
                            <CalendarDays size={14} className="me-1" />
                            {event.eventStartDate}
                            <span className="mx-1">•</span>
                            <MapPin size={14} className="me-1" />
                            {event.city}
                          </small>
                        </div>
                        <span className={`badge ${getStatusBadgeColor(event.status)}`} style={{
                          padding: "6px 12px",
                          borderRadius: "20px",
                          fontWeight: "500"
                        }}>
                          {event.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <button
                  className="btn btn-accent w-100 d-flex align-items-center justify-content-center gap-2 py-2 fw-semibold"
                  onClick={() => navigate("/organizer/events/add")}
                >
                  <Plus size={18} />
                  Create New Event
                </button>
              </div>

              {/* Events overview chart */}
              <div className="card border-0 panel-card p-3" style={{
                borderRadius: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
              }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h3 className="h6 fw-bold mb-0 d-flex align-items-center gap-2">
                    <TrendingUp size={18} className="text-success" />
                    Events Overview
                  </h3>
                  <button className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1" style={{
                    borderRadius: "8px",
                    transition: "all 0.2s"
                  }}>
                    Last 7 Days
                    <ChevronDown size={14} />
                  </button>
                </div>
                <div style={{ width: "100%", height: 240 }}>
                  <ResponsiveContainer>
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                        domain={[0, 15]}
                        ticks={[0, 5, 10, 15]}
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
                        dot={{ r: 4, fill: "#16a34a", strokeWidth: 0 }}
                        activeDot={{ r: 5 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="col-12 col-xl-4">
              {/* Recent applications */}
              <div className="card border-0 panel-card p-3 mb-3" style={{
                borderRadius: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
              }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h3 className="h6 fw-bold mb-0 d-flex align-items-center gap-2">
                    <FileText size={18} className="text-warning" />
                    Recent Applications
                  </h3>
                  <button
                    className="btn btn-outline-accent btn-sm"
                    onClick={() => navigate("/organizer/events")}
                  >
                    View All
                  </button>
                </div>
                <div className="d-flex flex-column gap-3">
                  {applications.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                      <FileText size={32} className="mb-2 opacity-25" />
                      <p className="mb-0">No recent applications</p>
                    </div>
                  ) : (
                    applications.map((app) => (
                      <div
                        key={app.volunteerEmail}
                        className="d-flex justify-content-between align-items-center app-row p-2 rounded-2"
                        style={{
                          transition: "background 0.2s",
                          borderRadius: "10px",
                          cursor: "pointer"
                        }}
                        onMouseEnter={(e) => e.target.style.background = "#f8fafc"}
                        onMouseLeave={(e) => e.target.style.background = "transparent"}
                      >
                        <div>
                          <h6 className="mb-1">{app.volunteerName}</h6>
                          <small className="text-muted">{app.volunteerEmail}</small>
                          <br />
                          <small className="text-muted">{app.eventName}</small>
                        </div>
                        <span className={`badge ${getStatusBadgeColor(app.status)}`} style={{
                          padding: "6px 12px",
                          borderRadius: "20px",
                          fontWeight: "500"
                        }}>
                          {app.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card border-0 panel-card p-3" style={{
                borderRadius: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
              }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                    <Sparkles size={18} className="text-primary" />
                    Recent Activity
                  </h5>
                  <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => navigate("/organizer/activity")}
                  >
                    View All
                  </button>
                </div>
                <div>
                  {activities.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                      <Clock size={32} className="mb-2 opacity-25" />
                      <p className="mb-0">No recent activity</p>
                    </div>
                  ) : (
                    activities.map((activity, index) => (
                      <div
                        key={index}
                        className="activity-item d-flex align-items-center gap-3 p-2 rounded-2"
                        style={{
                          transition: "background 0.2s",
                          borderRadius: "10px",
                          cursor: "pointer"
                        }}
                        onMouseEnter={(e) => e.target.style.background = "#f8fafc"}
                        onMouseLeave={(e) => e.target.style.background = "transparent"}
                      >
                        <div className="activity-icon d-flex align-items-center justify-content-center" style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background: "rgba(22, 163, 74, 0.1)",
                          flexShrink: 0
                        }}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-semibold" style={{ fontSize: "13px" }}>
                            {activity.message}
                          </div>
                          <small className="text-muted" style={{ fontSize: "11px" }}>
                            {new Date(activity.time).toLocaleString()}
                          </small>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}