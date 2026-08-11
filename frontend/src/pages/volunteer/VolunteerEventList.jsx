import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Calendar,
    MapPin,
    Clock,
    Users,
    Search,
    Filter,
    Grid,
    List,
    ChevronDown,
    Eye,
    UserPlus,
    CalendarDays,
    Clock as ClockIcon,
    CheckCircle,
    XCircle,
    TrendingUp,
    Heart,
    Star,
    ArrowRight,
    Sparkles,
    Award,
    TreePine,
    Droplet,
    Sun,
    Leaf,
    BookOpen,
    HeartHandshake,
    X,
    SlidersHorizontal
} from "lucide-react";
import { getAllEvents, registerEvent } from "../../services/EventService";
import { getProfile, getNotifications } from "../../services/DashboardService";
import { toast } from "react-toastify";

// Default event images based on category
const categoryImages = {
    'Tree Plantation': 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=200&fit=crop',
    'Blood Donation': 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=400&h=200&fit=crop',
    'Beach Cleanup': 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=400&h=200&fit=crop',
    'Food Distribution': 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=200&fit=crop',
    'Education': 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop',
    'Health Camp': 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=200&fit=crop',
    'default': 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=200&fit=crop'
};

// Category icons
const categoryIcons = {
    'Tree Plantation': TreePine,
    'Blood Donation': Droplet,
    'Beach Cleanup': Sun,
    'Food Distribution': HeartHandshake,
    'Education': BookOpen,
    'Health Camp': Heart,
    'default': Sparkles
};

export default function VolunteerEventList() {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [viewMode, setViewMode] = useState("grid");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterCategory, setFilterCategory] = useState("all");
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        loadEvents();
        loadProfile();
        loadNotifications();
    }, []);

    const loadEvents = async () => {
        try {
            setLoading(true);
            const response = await getAllEvents();
            const eventsWithImages = response.data.map(event => ({
                ...event,
                image: categoryImages[event.category] || categoryImages.default
            }));
            setEvents(eventsWithImages);
            setLoading(false);
        } catch (error) {
            console.log(error);
            toast.error("Unable to load events");
            setLoading(false);
        }
    };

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

    const handleLogout = () => {
        console.log("Logging out...");
    };

    const handleProfile = () => {
        navigate("/volunteer/profile");
    };

    const handleSettings = () => {
        navigate("/volunteer/settings");
    };

    // Get unique categories for filter
    const categories = ['all', ...new Set(events.map(event => event.category).filter(Boolean))];

    // Filter events based on search, status, and category
    const filteredEvents = events.filter(event => {
        const matchesSearch = event.eventName?.toLowerCase().includes(search.toLowerCase()) ||
            event.city?.toLowerCase().includes(search.toLowerCase()) ||
            event.category?.toLowerCase().includes(search.toLowerCase()) ||
            event.description?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filterStatus === "all" ||
            (filterStatus === "upcoming" && (event.status === "UPCOMING" || event.status === "Upcoming")) ||
            (filterStatus === "ongoing" && (event.status === "ONGOING" || event.status === "Ongoing")) ||
            (filterStatus === "completed" && (event.status === "COMPLETED" || event.status === "Completed")) ||
            (filterStatus === "cancelled" && (event.status === "CANCELLED" || event.status === "Cancelled"));

        const matchesCategory = filterCategory === "all" || event.category === filterCategory;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    // Get status badge color
    const getStatusBadgeColor = (status) => {
        const statusMap = {
            'UPCOMING': 'bg-success',
            'Upcoming': 'bg-success',
            'ONGOING': 'bg-primary',
            'Ongoing': 'bg-primary',
            'COMPLETED': 'bg-secondary',
            'Completed': 'bg-secondary',
            'CANCELLED': 'bg-danger',
            'Cancelled': 'bg-danger',
            'PENDING': 'bg-warning',
            'Pending': 'bg-warning'
        };
        return statusMap[status] || 'bg-secondary';
    };

    // Get status icon
    const getStatusIcon = (status) => {
        if (status === "UPCOMING" || status === "Upcoming") {
            return <ClockIcon size={16} className="text-success" />;
        } else if (status === "ONGOING" || status === "Ongoing") {
            return <TrendingUp size={16} className="text-primary" />;
        } else if (status === "COMPLETED" || status === "Completed") {
            return <CheckCircle size={16} className="text-secondary" />;
        } else if (status === "CANCELLED" || status === "Cancelled") {
            return <XCircle size={16} className="text-danger" />;
        }
        return <ClockIcon size={16} />;
    };

    // Filter options
    const filterOptions = [
        { value: "all", label: "All Events", icon: <Sparkles size={14} /> },
        { value: "upcoming", label: "Upcoming", icon: <ClockIcon size={14} /> },
        { value: "ongoing", label: "Ongoing", icon: <TrendingUp size={14} /> },
        { value: "completed", label: "Completed", icon: <CheckCircle size={14} /> },
        { value: "cancelled", label: "Cancelled", icon: <XCircle size={14} /> }
    ];

    const handleParticipate = async (eventId) => {

        try {

            await registerEvent(eventId);

            toast.success("Successfully Registered");

            loadEvents();

        } catch (error) {

            toast.error("Unable to register");

        }

    };

    // Get category icon
    const getCategoryIcon = (category) => {
        const Icon = categoryIcons[category] || categoryIcons.default;
        return <Icon size={16} />;
    };

    // Clear all filters
    const clearFilters = () => {
        setSearch("");
        setFilterStatus("all");
        setFilterCategory("all");
        setShowFilters(false);
    };

    // Get active filter count
    const getActiveFilterCount = () => {
        let count = 0;
        if (filterStatus !== "all") count++;
        if (filterCategory !== "all") count++;
        if (search) count++;
        return count;
    };

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>
           

            <div className="flex-grow-1 d-flex flex-column">
                

                <main className="flex-grow-1 p-3 p-md-4" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid px-0">
                        {/* Page Header */}
                        <div className="mb-4">
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                                <div>
                                    <h3 className="fw-bold mb-1 d-flex align-items-center gap-2" style={{ color: "#1a1a1a" }}>
                                        <Calendar size={24} className="text-success" />
                                        Browse Events
                                        <span className="badge bg-light text-dark ms-2" style={{ borderRadius: "20px", fontSize: "14px" }}>
                                            {filteredEvents.length}
                                        </span>
                                    </h3>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                                        Discover and participate in events that make a difference
                                    </p>
                                </div>
                                <div className="d-flex gap-2 w-100 w-md-auto">
                                    {/* View Toggle */}
                                    <div className="btn-group" role="group">
                                        <button
                                            className={`btn btn-sm ${viewMode === 'grid' ? 'btn-success' : 'btn-light'}`}
                                            onClick={() => setViewMode('grid')}
                                            style={{ border: "1px solid #e2e8f0", borderRadius: "8px 0 0 8px" }}
                                        >
                                            <Grid size={14} />
                                        </button>
                                        <button
                                            className={`btn btn-sm ${viewMode === 'list' ? 'btn-success' : 'btn-light'}`}
                                            onClick={() => setViewMode('list')}
                                            style={{ border: "1px solid #e2e8f0", borderRadius: "0 8px 8px 0" }}
                                        >
                                            <List size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Search Section */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4" style={{
                            borderRadius: "16px",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                            overflow: "hidden"
                        }}>
                            <div className="card-body p-3 p-md-4">
                                {/* Main Search Bar */}
                                <div className="row g-3">
                                    <div className="col-12 col-md-8">
                                        <div className="position-relative">
                                            <div style={{
                                                position: "absolute",
                                                left: "16px",
                                                top: "50%",
                                                transform: "translateY(-50%)",
                                                zIndex: 1,
                                                color: "#16a34a"
                                            }}>
                                                <Search size={20} />
                                            </div>
                                            <input
                                                type="text"
                                                className="form-control form-control-lg"
                                                placeholder="🔍 Search events by name, city, category..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                style={{
                                                    paddingLeft: "48px",
                                                    paddingRight: "48px",
                                                    borderRadius: "12px",
                                                    border: "2px solid #e2e8f0",
                                                    fontSize: "15px",
                                                    height: "56px",
                                                    transition: "all 0.3s ease",
                                                    background: "#fafbfc"
                                                }}
                                                onFocus={(e) => {
                                                    e.target.style.borderColor = "#16a34a";
                                                    e.target.style.boxShadow = "0 0 0 4px rgba(22, 163, 74, 0.1)";
                                                    e.target.style.background = "white";
                                                }}
                                                onBlur={(e) => {
                                                    e.target.style.borderColor = "#e2e8f0";
                                                    e.target.style.boxShadow = "none";
                                                    e.target.style.background = "#fafbfc";
                                                }}
                                            />
                                            {search && (
                                                <button
                                                    onClick={() => setSearch("")}
                                                    style={{
                                                        position: "absolute",
                                                        right: "16px",
                                                        top: "50%",
                                                        transform: "translateY(-50%)",
                                                        background: "none",
                                                        border: "none",
                                                        color: "#94a3b8",
                                                        padding: "4px",
                                                        borderRadius: "50%",
                                                        cursor: "pointer",
                                                        transition: "all 0.2s"
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.background = "#f1f5f9"}
                                                    onMouseLeave={(e) => e.target.style.background = "transparent"}
                                                >
                                                    <X size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-light flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                                                onClick={() => setShowFilters(!showFilters)}
                                                style={{
                                                    borderRadius: "12px",
                                                    border: "2px solid #e2e8f0",
                                                    height: "56px",
                                                    transition: "all 0.3s ease",
                                                    background: showFilters ? "#f0fdf4" : "#fafbfc",
                                                    borderColor: showFilters ? "#16a34a" : "#e2e8f0"
                                                }}
                                            >
                                                <SlidersHorizontal size={18} className={showFilters ? "text-success" : ""} />
                                                <span className="fw-medium">Filters</span>
                                                {getActiveFilterCount() > 0 && (
                                                    <span className="badge bg-success text-white" style={{ borderRadius: "50%", fontSize: "11px", padding: "2px 8px" }}>
                                                        {getActiveFilterCount()}
                                                    </span>
                                                )}
                                                <ChevronDown size={16} className={`ms-1 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                                            </button>
                                            {getActiveFilterCount() > 0 && (
                                                <button
                                                    onClick={clearFilters}
                                                    className="btn btn-outline-danger"
                                                    style={{
                                                        borderRadius: "12px",
                                                        height: "56px",
                                                        border: "2px solid #fee2e2",
                                                        color: "#ef4444",
                                                        transition: "all 0.3s ease"
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.background = "#fef2f2";
                                                        e.target.style.borderColor = "#fca5a5";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.background = "transparent";
                                                        e.target.style.borderColor = "#fee2e2";
                                                    }}
                                                >
                                                    <X size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Filters */}
                                <div className={`mt-3 transition-all ${showFilters ? 'd-block' : 'd-none'}`}>
                                    <div className="row g-3">
                                        <div className="col-12 col-md-6">
                                            <label className="form-label fw-semibold mb-2" style={{ fontSize: "13px" }}>
                                                <Filter size={14} className="me-1 text-success" />
                                                Status
                                            </label>
                                            <div className="d-flex flex-wrap gap-2">
                                                {filterOptions.map(option => (
                                                    <button
                                                        key={option.value}
                                                        onClick={() => setFilterStatus(option.value)}
                                                        className={`btn btn-sm d-flex align-items-center gap-1 ${filterStatus === option.value ? 'btn-success' : 'btn-light'}`}
                                                        style={{
                                                            borderRadius: "20px",
                                                            border: filterStatus === option.value ? "none" : "1px solid #e2e8f0",
                                                            padding: "6px 16px",
                                                            transition: "all 0.2s ease"
                                                        }}
                                                    >
                                                        {option.icon}
                                                        {option.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <label className="form-label fw-semibold mb-2" style={{ fontSize: "13px" }}>
                                                <TrendingUp size={14} className="me-1 text-success" />
                                                Category
                                            </label>
                                            <div className="d-flex flex-wrap gap-2">
                                                {categories.map(category => (
                                                    <button
                                                        key={category}
                                                        onClick={() => setFilterCategory(category)}
                                                        className={`btn btn-sm d-flex align-items-center gap-1 ${filterCategory === category ? 'btn-success' : 'btn-light'}`}
                                                        style={{
                                                            borderRadius: "20px",
                                                            border: filterCategory === category ? "none" : "1px solid #e2e8f0",
                                                            padding: "6px 16px",
                                                            transition: "all 0.2s ease"
                                                        }}
                                                    >
                                                        {category !== 'all' && getCategoryIcon(category)}
                                                        {category === 'all' ? 'All Categories' : category}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Active Filters Display */}
                                    {getActiveFilterCount() > 0 && (
                                        <div className="mt-3 pt-3 border-top">
                                            <div className="d-flex flex-wrap align-items-center gap-2">
                                                <span className="text-muted" style={{ fontSize: "13px" }}>Active filters:</span>
                                                {search && (
                                                    <span className="badge bg-light text-dark d-flex align-items-center gap-1" style={{ borderRadius: "20px", padding: "6px 12px" }}>
                                                        <Search size={12} />
                                                        "{search}"
                                                        <button onClick={() => setSearch("")} className="btn btn-sm p-0 ms-1">
                                                            <X size={12} />
                                                        </button>
                                                    </span>
                                                )}
                                                {filterStatus !== "all" && (
                                                    <span className="badge bg-light text-dark d-flex align-items-center gap-1" style={{ borderRadius: "20px", padding: "6px 12px" }}>
                                                        {filterOptions.find(f => f.value === filterStatus)?.icon}
                                                        {filterOptions.find(f => f.value === filterStatus)?.label}
                                                        <button onClick={() => setFilterStatus("all")} className="btn btn-sm p-0 ms-1">
                                                            <X size={12} />
                                                        </button>
                                                    </span>
                                                )}
                                                {filterCategory !== "all" && (
                                                    <span className="badge bg-light text-dark d-flex align-items-center gap-1" style={{ borderRadius: "20px", padding: "6px 12px" }}>
                                                        {getCategoryIcon(filterCategory)}
                                                        {filterCategory}
                                                        <button onClick={() => setFilterCategory("all")} className="btn btn-sm p-0 ms-1">
                                                            <X size={12} />
                                                        </button>
                                                    </span>
                                                )}
                                                <button
                                                    onClick={clearFilters}
                                                    className="btn btn-sm btn-link text-danger"
                                                    style={{ fontSize: "12px", textDecoration: "none" }}
                                                >
                                                    Clear all
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Search Results Count */}
                                <div className="mt-2">
                                    <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                                        Found <strong className="text-success">{filteredEvents.length}</strong> events
                                        {search && <span> matching "<strong>{search}</strong>"</span>}
                                        {filterStatus !== "all" && <span> with status <strong>{filterStatus}</strong></span>}
                                        {filterCategory !== "all" && <span> in category <strong>{filterCategory}</strong></span>}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Events Grid/List */}
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-success" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="text-muted mt-3">Loading events...</p>
                            </div>
                        ) : filteredEvents.length === 0 ? (
                            <div className="text-center py-5">
                                <div className="mb-3">
                                    <Calendar size={64} className="text-muted opacity-25" />
                                </div>
                                <h5 className="fw-bold">No Events Found</h5>
                                <p className="text-muted">
                                    {search ? "Try adjusting your search or filters" : "No events available at the moment"}
                                </p>
                                <button
                                    className="btn btn-outline-success"
                                    onClick={clearFilters}
                                    style={{ borderRadius: "10px" }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : viewMode === "grid" ? (
                            <div className="row g-4">
                                {filteredEvents.map((event) => {
                                    const CategoryIcon = categoryIcons[event.category] || categoryIcons.default;
                                    return (
                                        <div className="col-12 col-md-6 col-xl-4" key={event.eventId}>
                                            <div className="card border-0 h-100" style={{
                                                borderRadius: "16px",
                                                transition: "all 0.3s ease",
                                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                                                overflow: "hidden"
                                            }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = "translateY(-6px)";
                                                    e.target.style.boxShadow = "0 16px 32px rgba(0,0,0,0.1)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = "translateY(0)";
                                                    e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                                                }}>
                                                {/* Event Image */}
                                                <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                                                    <img
                                                        src={event.image}
                                                        alt={event.eventName}
                                                        style={{
                                                            width: "100%",
                                                            height: "100%",
                                                            objectFit: "cover",
                                                            transition: "transform 0.5s ease"
                                                        }}
                                                        onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                                                        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                                                    />
                                                    <div style={{
                                                        position: "absolute",
                                                        top: "12px",
                                                        right: "12px"
                                                    }}>
                                                        <span className={`badge ${getStatusBadgeColor(event.status)}`} style={{
                                                            padding: "6px 14px",
                                                            borderRadius: "20px",
                                                            fontSize: "12px",
                                                            fontWeight: "600",
                                                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                                                        }}>
                                                            {event.status}
                                                        </span>
                                                    </div>
                                                    <div style={{
                                                        position: "absolute",
                                                        bottom: "12px",
                                                        left: "12px"
                                                    }}>
                                                        <span className="badge bg-white text-dark" style={{
                                                            padding: "4px 12px",
                                                            borderRadius: "20px",
                                                            fontSize: "11px",
                                                            fontWeight: "500",
                                                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                                                        }}>
                                                            <CategoryIcon size={12} className="me-1 text-success" />
                                                            {event.category || "General"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="card-body p-3">
                                                    <h6 className="fw-bold mb-2" style={{ fontSize: "16px", lineHeight: "1.3" }}>
                                                        {event.eventName}
                                                    </h6>

                                                    <div className="mb-2">
                                                        <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: "13px" }}>
                                                            <CalendarDays size={14} className="text-success" />
                                                            <span>{event.eventStartDate}</span>
                                                        </div>
                                                        <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: "13px" }}>
                                                            <ClockIcon size={14} className="text-success" />
                                                            <span>{event.eventTime || "10:00 AM"}</span>
                                                        </div>
                                                        <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: "13px" }}>
                                                            <MapPin size={14} className="text-success" />
                                                            <span>{event.city}, {event.state || ""}</span>
                                                        </div>
                                                    </div>

                                                    {event.description && (
                                                        <p className="text-muted mb-2" style={{
                                                            fontSize: "13px",
                                                            display: "-webkit-box",
                                                            WebkitLineClamp: 2,
                                                            WebkitBoxOrient: "vertical",
                                                            overflow: "hidden",
                                                            lineHeight: "1.5"
                                                        }}>
                                                            {event.description}
                                                        </p>
                                                    )}

                                                    <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <Users size={14} className="text-muted" />
                                                            <span className="text-muted" style={{ fontSize: "12px" }}>
                                                                {event.registeredCount || 0} / {event.maxAllowedRegistrations || "∞"}
                                                            </span>
                                                        </div>
                                                        <div className="d-flex gap-2">
                                                            <button
                                                                className="btn btn-sm btn-outline-success"
                                                                onClick={() => navigate(`/volunteer/events/${event.eventId}`)}
                                                                style={{ borderRadius: "8px", padding: "4px 10px" }}
                                                            >
                                                                <Eye size={14} />
                                                            </button>
                                                            {
                                                                event.registered ?

                                                                    <button
                                                                        className="btn btn-secondary btn-sm"
                                                                        disabled
                                                                    >
                                                                        Registered
                                                                    </button>

                                                                    :

                                                                    <button
                                                                        className="btn btn-success btn-sm"
                                                                        onClick={() => handleParticipate(event.eventId)}
                                                                    >
                                                                        <UserPlus size={14} className="me-1" />
                                                                        Join
                                                                    </button>

                                                            }
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="card border-0" style={{ borderRadius: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                                <div className="card-body p-0">
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead style={{
                                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                                color: "white",
                                                borderRadius: "10px"
                                            }}>
                                                <tr>
                                                    <th style={{ padding: "12px 20px", borderRadius: "10px 0 0 0" }}>Event</th>
                                                    <th style={{ padding: "12px 20px" }}>Date</th>
                                                    <th style={{ padding: "12px 20px" }}>Location</th>
                                                    <th style={{ padding: "12px 20px" }}>Status</th>
                                                    <th style={{ padding: "12px 20px" }}>Registered</th>
                                                    <th style={{ padding: "12px 20px", borderRadius: "0 10px 0 0" }}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredEvents.map((event) => (
                                                    <tr key={event.eventId} style={{ transition: "all 0.2s" }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                                                    >
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <div className="d-flex align-items-center gap-3">
                                                                <div style={{
                                                                    width: "50px",
                                                                    height: "50px",
                                                                    borderRadius: "10px",
                                                                    overflow: "hidden",
                                                                    flexShrink: 0
                                                                }}>
                                                                    <img
                                                                        src={event.image}
                                                                        alt={event.eventName}
                                                                        style={{
                                                                            width: "100%",
                                                                            height: "100%",
                                                                            objectFit: "cover"
                                                                        }}
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <p className="fw-semibold mb-0" style={{ fontSize: "14px" }}>{event.eventName}</p>
                                                                    <small className="text-muted">{event.category || "General"}</small>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <span style={{ fontSize: "14px" }}>{event.eventStartDate}</span>
                                                        </td>
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <span style={{ fontSize: "14px" }}>{event.city}</span>
                                                        </td>
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                {getStatusIcon(event.status)}
                                                                <span className={`badge ${getStatusBadgeColor(event.status)}`} style={{
                                                                    padding: "4px 10px",
                                                                    borderRadius: "20px",
                                                                    fontSize: "11px"
                                                                }}>
                                                                    {event.status}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <span style={{ fontSize: "13px" }}>
                                                                {event.registeredCount || 0} / {event.maxAllowedRegistrations || "∞"}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: "12px 20px" }}>
                                                            <div className="d-flex gap-2">
                                                                <button
                                                                    className="btn btn-sm btn-outline-success"
                                                                    onClick={() => navigate(`/volunteer/events/${event.eventId}`)}
                                                                    style={{ borderRadius: "8px" }}
                                                                >
                                                                    <Eye size={14} className="me-1" />
                                                                    View
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-success"
                                                                    onClick={() => handleParticipate(event.eventId)}
                                                                    style={{ borderRadius: "8px" }}
                                                                    disabled={event.status === "COMPLETED" || event.status === "CANCELLED"}
                                                                >
                                                                    <UserPlus size={14} className="me-1" />
                                                                    Participate
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Footer Info */}
                        {filteredEvents.length > 0 && (
                            <div className="mt-4 p-3 rounded-3" style={{
                                background: "white",
                                borderRadius: "16px",
                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                                border: "1px solid #eef2f6"
                            }}>
                                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="d-flex align-items-center justify-content-center" style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "50%",
                                            background: "rgba(22, 163, 74, 0.1)"
                                        }}>
                                            <Heart size={20} className="text-success" />
                                        </div>
                                        <div>
                                            <p className="fw-semibold mb-0" style={{ fontSize: "14px" }}>
                                                {filteredEvents.length} Events Available
                                            </p>
                                            <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                                                Find the perfect event to make a difference
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        className="btn btn-outline-success btn-sm"
                                        onClick={() => navigate("/volunteer/registrations")}
                                        style={{ borderRadius: "8px" }}
                                    >
                                        <ArrowRight size={14} className="me-1" />
                                        View My Registrations
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}