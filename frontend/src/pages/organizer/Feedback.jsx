import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Star,
    MessageSquare,
    Calendar,
    Users,
    Filter,
    Search,
    ChevronDown,
    ThumbsUp,
    Award,
    Heart,
    TrendingUp,
    Clock,
    CheckCircle,
    User,
    Settings,
    LogOut
} from "lucide-react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { getProfile, getNotifications } from "../../services/DashboardService";
import { getAllEvents, getFeedback } from "../../services/EventService";
import { toast } from "react-toastify";

function Feedback() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState("");
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterRating, setFilterRating] = useState("all");

    useEffect(() => {
        loadProfile();
        loadNotifications();
        loadEvents();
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

    const loadEvents = async () => {
        try {
            const response = await getAllEvents();
            setEvents(response.data);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load events");
        }
    };

    const loadFeedback = async (eventId) => {
        if (!eventId) {
            setFeedbacks([]);
            return;
        }
        try {
            setLoading(true);
            const response = await getFeedback(eventId);
            setFeedbacks(response.data);
            setLoading(false);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load feedback");
            setLoading(false);
        }
    };

    const handleEventChange = (eventId) => {
        setSelectedEvent(eventId);
        loadFeedback(eventId);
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

    // Get selected event name
    const selectedEventName = events.find(e => e.eventId === selectedEvent)?.eventName || "";

    // Filter feedbacks by search and rating
    const filteredFeedbacks = feedbacks.filter(feedback => {
        const matchesSearch = feedback.emailId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            feedback.message?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesRating = filterRating === "all" || feedback.rating === parseInt(filterRating);
        
        return matchesSearch && matchesRating;
    });

    // Calculate stats
    const totalFeedbacks = feedbacks.length;
    const avgRating = totalFeedbacks > 0 
        ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / totalFeedbacks).toFixed(1)
        : 0;
    const ratingDistribution = {
        5: feedbacks.filter(f => f.rating === 5).length,
        4: feedbacks.filter(f => f.rating === 4).length,
        3: feedbacks.filter(f => f.rating === 3).length,
        2: feedbacks.filter(f => f.rating === 2).length,
        1: feedbacks.filter(f => f.rating === 1).length
    };

    // Render stars
    const renderStars = (rating, size = 16) => {
        return (
            <div className="d-flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        size={size}
                        fill={star <= rating ? '#f59e0b' : 'none'}
                        color={star <= rating ? '#f59e0b' : '#d1d5db'}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>


            <div className="flex-grow-1 d-flex flex-column">
                

                <main className="flex-grow-1 p-3 p-md-4" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid px-0">
                        {/* Page Header */}
                        <div className="mb-4">
                            <div className="d-flex flex-wrap align-items-center gap-3">
                                <div>
                                    <h4 className="fw-bold mb-1 d-flex align-items-center gap-2" style={{ color: "#0f172a" }}>
                                        <span className="d-flex align-items-center justify-content-center" style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "12px",
                                            background: "linear-gradient(135deg, #16a34a, #059669)"
                                        }}>
                                            <MessageSquare size={20} className="text-white" />
                                        </span>
                                        Volunteer Feedback
                                    </h4>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                                        View feedback from volunteers for different events
                                    </p>
                                </div>
                                {selectedEvent && totalFeedbacks > 0 && (
                                    <div className="ms-auto">
                                        <span className="badge px-3 py-2" style={{
                                            borderRadius: "20px",
                                            background: "rgba(22, 163, 74, 0.1)",
                                            color: "#16a34a",
                                            fontSize: "14px"
                                        }}>
                                            <ThumbsUp size={14} className="me-1" />
                                            {totalFeedbacks} Feedback{totalFeedbacks !== 1 ? 's' : ''}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Event Selector */}
                        <div className="card border-0 mb-4" style={{
                            borderRadius: "20px",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                            border: "1px solid rgba(22, 163, 74, 0.08)"
                        }}>
                            <div className="card-body p-4">
                                <div className="row g-3 align-items-end">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2" style={{ fontSize: "14px", color: "#0f172a" }}>
                                            <Calendar size={16} className="text-success" />
                                            Select Event
                                        </label>
                                        <select
                                            className="form-select"
                                            value={selectedEvent}
                                            onChange={(e) => handleEventChange(e.target.value)}
                                            style={{
                                                borderRadius: "12px",
                                                border: "2px solid #e2e8f0",
                                                padding: "10px 16px",
                                                fontSize: "14px",
                                                transition: "all 0.2s"
                                            }}
                                            onFocus={(e) => {
                                                e.target.style.borderColor = "#16a34a";
                                                e.target.style.boxShadow = "0 0 0 3px rgba(22, 163, 74, 0.1)";
                                            }}
                                            onBlur={(e) => {
                                                e.target.style.borderColor = "#e2e8f0";
                                                e.target.style.boxShadow = "none";
                                            }}
                                        >
                                            <option value="">Choose an event...</option>
                                            {events.map(event => (
                                                <option key={event.eventId} value={event.eventId}>
                                                    {event.eventName} - {event.city}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        {selectedEvent && (
                                            <div className="d-flex flex-wrap gap-2">
                                                <div className="input-group" style={{ flex: 1 }}>
                                                    <span className="input-group-text" style={{
                                                        background: "white",
                                                        border: "2px solid #e2e8f0",
                                                        borderRight: "none",
                                                        borderRadius: "12px 0 0 12px"
                                                    }}>
                                                        <Search size={16} className="text-secondary" />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Search feedback..."
                                                        value={searchTerm}
                                                        onChange={(e) => setSearchTerm(e.target.value)}
                                                        style={{
                                                            border: "2px solid #e2e8f0",
                                                            borderLeft: "none",
                                                            borderRadius: "0 12px 12px 0",
                                                            fontSize: "13px"
                                                        }}
                                                    />
                                                </div>
                                                <div className="dropdown">
                                                    <button
                                                        className="btn btn-light d-flex align-items-center gap-1"
                                                        data-bs-toggle="dropdown"
                                                        style={{
                                                            borderRadius: "12px",
                                                            border: "2px solid #e2e8f0",
                                                            fontSize: "13px"
                                                        }}
                                                    >
                                                        <Filter size={14} />
                                                        <span className="d-none d-sm-inline">Rating</span>
                                                        <ChevronDown size={12} />
                                                    </button>
                                                    <ul className="dropdown-menu" style={{
                                                        borderRadius: "12px",
                                                        border: "none",
                                                        boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
                                                    }}>
                                                        <li>
                                                            <button
                                                                className={`dropdown-item ${filterRating === "all" ? 'active' : ''}`}
                                                                onClick={() => setFilterRating("all")}
                                                                style={{ fontSize: "14px", borderRadius: "8px" }}
                                                            >
                                                                All Ratings
                                                            </button>
                                                        </li>
                                                        {[5, 4, 3, 2, 1].map(rating => (
                                                            <li key={rating}>
                                                                <button
                                                                    className={`dropdown-item ${filterRating === String(rating) ? 'active' : ''}`}
                                                                    onClick={() => setFilterRating(String(rating))}
                                                                    style={{ fontSize: "14px", borderRadius: "8px" }}
                                                                >
                                                                    {renderStars(rating, 14)} ({rating})
                                                                </button>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feedback Content */}
                        {selectedEvent && (
                            <>
                                {/* Stats Section */}
                                {totalFeedbacks > 0 && (
                                    <div className="row g-3 mb-4">
                                        <div className="col-md-3 col-6">
                                            <div className="card border-0 p-3" style={{
                                                borderRadius: "16px",
                                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                            }}>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="d-flex align-items-center justify-content-center" style={{
                                                        width: "40px",
                                                        height: "40px",
                                                        borderRadius: "12px",
                                                        background: "rgba(22, 163, 74, 0.1)"
                                                    }}>
                                                        <MessageSquare size={20} className="text-success" />
                                                    </div>
                                                    <div>
                                                        <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Total</p>
                                                        <h5 className="fw-bold mb-0">{totalFeedbacks}</h5>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-3 col-6">
                                            <div className="card border-0 p-3" style={{
                                                borderRadius: "16px",
                                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                            }}>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="d-flex align-items-center justify-content-center" style={{
                                                        width: "40px",
                                                        height: "40px",
                                                        borderRadius: "12px",
                                                        background: "rgba(245, 158, 11, 0.1)"
                                                    }}>
                                                        <Star size={20} className="text-warning" />
                                                    </div>
                                                    <div>
                                                        <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Average</p>
                                                        <h5 className="fw-bold mb-0 d-flex align-items-center gap-1">
                                                            {avgRating}
                                                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                                        </h5>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-3 col-6">
                                            <div className="card border-0 p-3" style={{
                                                borderRadius: "16px",
                                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                            }}>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="d-flex align-items-center justify-content-center" style={{
                                                        width: "40px",
                                                        height: "40px",
                                                        borderRadius: "12px",
                                                        background: "rgba(16, 185, 129, 0.1)"
                                                    }}>
                                                        <Award size={20} className="text-success" />
                                                    </div>
                                                    <div>
                                                        <p className="text-muted mb-0" style={{ fontSize: "12px" }}>5-Star</p>
                                                        <h5 className="fw-bold mb-0">{ratingDistribution[5]}</h5>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-3 col-6">
                                            <div className="card border-0 p-3" style={{
                                                borderRadius: "16px",
                                                boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
                                            }}>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="d-flex align-items-center justify-content-center" style={{
                                                        width: "40px",
                                                        height: "40px",
                                                        borderRadius: "12px",
                                                        background: "rgba(59, 130, 246, 0.1)"
                                                    }}>
                                                        <Users size={20} className="text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Respondents</p>
                                                        <h5 className="fw-bold mb-0">{totalFeedbacks}</h5>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Feedback List */}
                                {loading ? (
                                    <div className="text-center py-5">
                                        <div className="spinner-border text-success" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        <p className="text-muted mt-3">Loading feedback...</p>
                                    </div>
                                ) : filteredFeedbacks.length === 0 ? (
                                    <div className="card border-0" style={{
                                        borderRadius: "20px",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
                                    }}>
                                        <div className="card-body p-5 text-center">
                                            <div className="mb-3">
                                                <MessageSquare size={64} className="text-muted opacity-25" />
                                            </div>
                                            <h5 className="fw-bold">
                                                {searchTerm || filterRating !== "all" ? "No matching feedback found" : "No Feedback Yet"}
                                            </h5>
                                            <p className="text-muted">
                                                {searchTerm || filterRating !== "all" 
                                                    ? "Try adjusting your search or filters"
                                                    : "No volunteers have submitted feedback for this event yet"}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="row g-3">
                                        {filteredFeedbacks.map((feedback) => (
                                            <div className="col-12" key={feedback.feedbackId}>
                                                <div className="card border-0" style={{
                                                    borderRadius: "16px",
                                                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                                                    transition: "all 0.3s ease"
                                                }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.transform = "translateY(-2px)";
                                                        e.target.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.transform = "translateY(0)";
                                                        e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                                                    }}
                                                >
                                                    <div className="card-body p-4">
                                                        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
                                                            <div className="d-flex align-items-center gap-3">
                                                                <div className="d-flex align-items-center justify-content-center" style={{
                                                                    width: "40px",
                                                                    height: "40px",
                                                                    borderRadius: "50%",
                                                                    background: "linear-gradient(135deg, #16a34a, #059669)",
                                                                    color: "white",
                                                                    fontWeight: "600",
                                                                    fontSize: "16px",
                                                                    flexShrink: 0
                                                                }}>
                                                                    {feedback.emailId?.charAt(0).toUpperCase() || "U"}
                                                                </div>
                                                                <div>
                                                                    <h6 className="fw-semibold mb-0" style={{ fontSize: "15px" }}>
                                                                        {feedback.emailId || "Anonymous"}
                                                                    </h6>
                                                                    <div className="d-flex align-items-center gap-2 mt-1">
                                                                        {renderStars(feedback.rating || 0, 15)}
                                                                        <span className="text-muted" style={{ fontSize: "12px" }}>
                                                                            ({feedback.rating || 0})
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {feedback.createdAt && (
                                                                <span className="text-muted" style={{ fontSize: "12px" }}>
                                                                    {new Date(feedback.createdAt).toLocaleDateString('en-US', {
                                                                        year: 'numeric',
                                                                        month: 'short',
                                                                        day: 'numeric'
                                                                    })}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {feedback.message && (
                                                            <>
                                                                <hr className="my-3" />
                                                                <p className="mb-0" style={{ fontSize: "15px", color: "#4b5563", lineHeight: "1.7" }}>
                                                                    {feedback.message}
                                                                </p>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}

                        {!selectedEvent && (
                            <div className="card border-0" style={{
                                borderRadius: "20px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
                            }}>
                                <div className="card-body p-5 text-center">
                                    <div className="mb-3">
                                        <Calendar size={64} className="text-muted opacity-25" />
                                    </div>
                                    <h5 className="fw-bold">Select an Event</h5>
                                    <p className="text-muted">
                                        Choose an event from the dropdown above to view volunteer feedback
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Feedback;