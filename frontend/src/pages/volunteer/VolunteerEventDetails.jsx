import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    Calendar,
    MapPin,
    Clock,
    Users,
    UserCheck,
    XCircle,
    ArrowLeft,
    MessageCircle,
    CheckCircle,
    TrendingUp,
    Share2,
    CalendarDays,
    Clock as ClockIcon,
    User,
    Info,
    AlertCircle,
    Building,
    Mail,
    Phone,
    Globe,
    Star,
    Send,
    ThumbsUp
} from "lucide-react";
import { getProfile, getNotifications } from "../../services/DashboardService";
import {
    getEventById,
    cancelRegistration,
    checkIn,
    submitFeedback
} from "../../services/EventService";
import { toast } from "react-toastify";

function VolunteerEventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [event, setEvent] = useState({});
    const [checkedIn, setCheckedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [submittingFeedback, setSubmittingFeedback] = useState(false);

    useEffect(() => {
        loadProfile();
        loadNotifications();
        loadEvent();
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

    const loadEvent = async () => {
        try {
            setLoading(true);
            const response = await getEventById(id);
            console.log(response.data);
            setEvent(response.data);
            if (response.data.checkedIn !== undefined) {
                setCheckedIn(response.data.checkedIn);
            }
        } catch (error) {
            console.log(error);
            toast.error("Unable to load event details");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        if (window.confirm(`Are you sure you want to cancel your registration?`)) {
            try {
                await cancelRegistration(id);
                toast.success("Registration cancelled successfully!");
                navigate("/volunteer/registrations");
            } catch (error) {
                console.log(error);
                toast.error("Unable to cancel registration. Please try again.");
            }
        }
    };

    const handleCheckIn = async () => {
        try {
            await checkIn(id);
            toast.success("Checked In Successfully");
            setCheckedIn(true);
        } catch (error) {
            console.log(error);
            toast.error("Unable to Check In");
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

    const getStatusConfig = (status) => {
        const statusMap = {
            'UPCOMING': {
                color: '#8b5cf6',
                bgColor: 'rgba(139, 92, 246, 0.1)',
                icon: <TrendingUp size={18} />
            },
            'ONGOING': {
                color: '#3b82f6',
                bgColor: 'rgba(59, 130, 246, 0.1)',
                icon: <Clock size={18} />
            },
            'COMPLETED': {
                color: '#10b981',
                bgColor: 'rgba(16, 185, 129, 0.1)',
                icon: <CheckCircle size={18} />
            },
            'CANCELLED': {
                color: '#ef4444',
                bgColor: 'rgba(239, 68, 68, 0.1)',
                icon: <XCircle size={18} />
            }
        };
        return statusMap[status] || statusMap['UPCOMING'];
    };

    const statusConfig = getStatusConfig(event.status);

    const handleFeedback = async () => {
        if (!comment.trim()) {
            toast.warning("Please write your feedback");
            return;
        }
        setSubmittingFeedback(true);
        try {
            await submitFeedback({
                eventId: id,
                rating,
                comment
            });
            toast.success("Thank you for your feedback!");
            setComment("");
            setRating(5);
        } catch (error) {
            console.log(error);
            toast.error("Unable to Submit Feedback");
        } finally {
            setSubmittingFeedback(false);
        }
    };

    // Star rating renderer
    const renderStars = (selectedRating) => {
        return [1, 2, 3, 4, 5].map((star) => (
            <button
                key={star}
                onClick={() => setRating(star)}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: '4px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <Star
                    size={32}
                    fill={star <= selectedRating ? '#f59e0b' : 'none'}
                    color={star <= selectedRating ? '#f59e0b' : '#d1d5db'}
                    style={{
                        transition: 'all 0.2s',
                        filter: star <= selectedRating ? 'drop-shadow(0 2px 4px rgba(245, 158, 11, 0.3))' : 'none'
                    }}
                />
            </button>
        ));
    };

    const ratingLabels = {
        1: 'Poor',
        2: 'Fair',
        3: 'Good',
        4: 'Very Good',
        5: 'Excellent'
    };

    return (
        <div className="d-flex min-vh-100" style={{ background: "#f8fafc" }}>
          

            <div className="flex-grow-1 d-flex flex-column">
                

                <main className="flex-grow-1 p-3 p-md-4" style={{ background: "#f8fafc" }}>
                    <div className="container-fluid px-0">
                        {/* Back Button */}
                        <button
                            className="btn btn-light btn-sm d-flex align-items-center gap-2 mb-4"
                            onClick={() => navigate(-1)}
                            style={{
                                borderRadius: "12px",
                                border: "1px solid #e2e8f0",
                                padding: "8px 16px",
                                transition: "all 0.3s"
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = "#f8fafc";
                                e.target.style.transform = "translateX(-4px)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = "white";
                                e.target.style.transform = "translateX(0)";
                            }}
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>

                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-success" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="text-muted mt-3">Loading event details...</p>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {/* Main Content */}
                                <div className="col-lg-8">
                                    <div className="card border-0" style={{
                                        borderRadius: "20px",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                                        overflow: "hidden"
                                    }}>
                                        {/* Header */}
                                        <div style={{
                                            background: "linear-gradient(135deg, #16a34a, #059669)",
                                            padding: "28px 32px",
                                            position: "relative",
                                            overflow: "hidden"
                                        }}>
                                            <div style={{
                                                position: "absolute",
                                                top: "-50%",
                                                right: "-10%",
                                                width: "200px",
                                                height: "200px",
                                                background: "rgba(255,255,255,0.05)",
                                                borderRadius: "50%"
                                            }}></div>
                                            <div style={{
                                                position: "absolute",
                                                bottom: "-30%",
                                                left: "10%",
                                                width: "150px",
                                                height: "150px",
                                                background: "rgba(255,255,255,0.05)",
                                                borderRadius: "50%"
                                            }}></div>
                                            <div className="position-relative" style={{ zIndex: 1 }}>
                                                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                                                    <div className="flex-grow-1">
                                                        <h3 className="fw-bold text-white mb-2">
                                                            {event.eventName}
                                                        </h3>
                                                        <div className="d-flex flex-wrap align-items-center gap-3 text-white-50">
                                                            <span className="d-flex align-items-center gap-1">
                                                                <CalendarDays size={16} />
                                                                {event.eventStartDate}
                                                            </span>
                                                            <span className="d-flex align-items-center gap-1">
                                                                <ClockIcon size={16} />
                                                                {event.eventTime}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2" style={{
                                                        background: statusConfig.bgColor,
                                                        padding: "6px 16px",
                                                        borderRadius: "20px",
                                                        backdropFilter: "blur(10px)"
                                                    }}>
                                                        <span style={{ color: statusConfig.color }}>
                                                            {statusConfig.icon}
                                                        </span>
                                                        <span style={{
                                                            color: "white",
                                                            fontWeight: "600",
                                                            fontSize: "14px"
                                                        }}>
                                                            {event.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Body */}
                                        <div className="card-body p-4 p-md-5">
                                            {/* Description */}
                                            {event.description && (
                                                <>
                                                    <div className="mb-4">
                                                        <h6 className="fw-bold mb-2 d-flex align-items-center gap-2" style={{ color: "#0f172a" }}>
                                                            <Info size={18} className="text-success" />
                                                            Description
                                                        </h6>
                                                        <p className="text-muted" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                                                            {event.description}
                                                        </p>
                                                    </div>
                                                    <hr className="my-4" />
                                                </>
                                            )}

                                            {/* Details Grid */}
                                            <div className="row g-4">
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-start gap-3">
                                                        <div className="d-flex align-items-center justify-content-center" style={{
                                                            width: "40px",
                                                            height: "40px",
                                                            borderRadius: "12px",
                                                            background: "rgba(22, 163, 74, 0.1)",
                                                            flexShrink: 0
                                                        }}>
                                                            <Calendar size={20} className="text-success" />
                                                        </div>
                                                        <div>
                                                            <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Date</p>
                                                            <p className="fw-semibold mb-0" style={{ fontSize: "15px" }}>
                                                                {event.eventStartDate}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-start gap-3">
                                                        <div className="d-flex align-items-center justify-content-center" style={{
                                                            width: "40px",
                                                            height: "40px",
                                                            borderRadius: "12px",
                                                            background: "rgba(245, 158, 11, 0.1)",
                                                            flexShrink: 0
                                                        }}>
                                                            <ClockIcon size={20} className="text-warning" />
                                                        </div>
                                                        <div>
                                                            <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Time</p>
                                                            <p className="fw-semibold mb-0" style={{ fontSize: "15px" }}>
                                                                {event.eventTime}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-start gap-3">
                                                        <div className="d-flex align-items-center justify-content-center" style={{
                                                            width: "40px",
                                                            height: "40px",
                                                            borderRadius: "12px",
                                                            background: "rgba(239, 68, 68, 0.1)",
                                                            flexShrink: 0
                                                        }}>
                                                            <MapPin size={20} className="text-danger" />
                                                        </div>
                                                        <div>
                                                            <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Location</p>
                                                            <p className="fw-semibold mb-0" style={{ fontSize: "15px" }}>
                                                                {event.city}
                                                            </p>
                                                            {event.address && (
                                                                <small className="text-muted">{event.address}</small>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-start gap-3">
                                                        <div className="d-flex align-items-center justify-content-center" style={{
                                                            width: "40px",
                                                            height: "40px",
                                                            borderRadius: "12px",
                                                            background: "rgba(59, 130, 246, 0.1)",
                                                            flexShrink: 0
                                                        }}>
                                                            <Users size={20} className="text-primary" />
                                                        </div>
                                                        <div>
                                                            <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Participants</p>
                                                            <p className="fw-semibold mb-0" style={{ fontSize: "15px" }}>
                                                                {event.registeredCount || 0} / {event.maxAllowedRegistrations || "N/A"}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            {event.status === "UPCOMING" && (
                                                <div className="d-flex flex-wrap gap-2 mt-4 pt-3 border-top">
                                                    <button
                                                        className="btn btn-danger d-flex align-items-center gap-2"
                                                        onClick={handleCancel}
                                                        style={{
                                                            borderRadius: "12px",
                                                            padding: "10px 24px",
                                                            fontWeight: "600"
                                                        }}
                                                    >
                                                        <XCircle size={18} />
                                                        Cancel Registration
                                                    </button>
                                                    {checkedIn ? (
                                                        <button
                                                            className="btn btn-secondary d-flex align-items-center gap-2"
                                                            disabled
                                                            style={{
                                                                borderRadius: "12px",
                                                                padding: "10px 24px",
                                                                fontWeight: "600"
                                                            }}
                                                        >
                                                            <CheckCircle size={18} />
                                                            Checked In ✓
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className="btn btn-success d-flex align-items-center gap-2"
                                                            onClick={handleCheckIn}
                                                            style={{
                                                                borderRadius: "12px",
                                                                padding: "10px 24px",
                                                                fontWeight: "600"
                                                            }}
                                                        >
                                                            <UserCheck size={18} />
                                                            Check In
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Sidebar */}
                                <div className="col-lg-4">
                                    {/* Quick Info */}
                                    <div className="card border-0 mb-4" style={{
                                        borderRadius: "20px",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                                        border: "1px solid rgba(22, 163, 74, 0.08)"
                                    }}>
                                        <div className="card-body p-4">
                                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: "#0f172a" }}>
                                                <AlertCircle size={18} className="text-success" />
                                                Quick Info
                                            </h6>
                                            <div className="d-flex flex-column gap-3">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className="text-muted" style={{ fontSize: "14px" }}>Status</span>
                                                    <span className="badge" style={{
                                                        background: statusConfig.bgColor,
                                                        color: statusConfig.color,
                                                        padding: "4px 14px",
                                                        borderRadius: "20px",
                                                        fontSize: "12px",
                                                        fontWeight: "600"
                                                    }}>
                                                        {event.status}
                                                    </span>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className="text-muted" style={{ fontSize: "14px" }}>Registrations</span>
                                                    <span className="fw-semibold" style={{ fontSize: "14px" }}>
                                                        {event.registeredCount || 0} / {event.maxAllowedRegistrations || "N/A"}
                                                    </span>
                                                </div>
                                                {event.category && (
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <span className="text-muted" style={{ fontSize: "14px" }}>Category</span>
                                                        <span className="fw-semibold" style={{ fontSize: "14px" }}>
                                                            {event.category}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Feedback Section - Below Quick Info */}
                                    {event.status === "COMPLETED" && (
                                        <div className="card border-0 mb-4" style={{
                                            borderRadius: "20px",
                                            boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                                            border: "1px solid rgba(245, 158, 11, 0.2)",
                                            background: "linear-gradient(135deg, #fefce8, #fef3c7)"
                                        }}>
                                            <div className="card-body p-4">
                                                <div className="text-center mb-3">
                                                    <div className="d-inline-flex align-items-center justify-content-center" style={{
                                                        width: "48px",
                                                        height: "48px",
                                                        borderRadius: "50%",
                                                        background: "rgba(245, 158, 11, 0.15)",
                                                        marginBottom: "8px"
                                                    }}>
                                                        <ThumbsUp size={24} className="text-warning" />
                                                    </div>
                                                    <h6 className="fw-bold mb-1" style={{ color: "#0f172a" }}>
                                                        Share Your Experience
                                                    </h6>
                                                    <p className="text-muted mb-0" style={{ fontSize: "12px" }}>
                                                        Rate this event
                                                    </p>
                                                </div>

                                                {/* Star Rating */}
                                                <div className="mb-3">
                                                    <div className="d-flex justify-content-center gap-1">
                                                        {renderStars(rating)}
                                                    </div>
                                                    <p className="text-center mt-1 fw-semibold" style={{ color: "#f59e0b", fontSize: "12px" }}>
                                                        {ratingLabels[rating]}
                                                    </p>
                                                </div>

                                                {/* Feedback Text */}
                                                <div className="mb-3">
                                                    <textarea
                                                        className="form-control form-control-sm"
                                                        rows="3"
                                                        placeholder="Write your feedback..."
                                                        value={comment}
                                                        onChange={(e) => setComment(e.target.value)}
                                                        style={{
                                                            borderRadius: "10px",
                                                            border: "1px solid #e2e8f0",
                                                            padding: "10px 12px",
                                                            fontSize: "13px",
                                                            resize: "vertical",
                                                            background: "white"
                                                        }}
                                                    />
                                                </div>

                                                {/* Submit Button */}
                                                <button
                                                    className="btn btn-success w-100 d-flex align-items-center justify-content-center gap-2"
                                                    onClick={handleFeedback}
                                                    disabled={submittingFeedback || !comment.trim()}
                                                    style={{
                                                        borderRadius: "10px",
                                                        padding: "8px 16px",
                                                        fontWeight: "600",
                                                        fontSize: "13px",
                                                        transition: "all 0.3s"
                                                    }}
                                                >
                                                    {submittingFeedback ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm" role="status" />
                                                            Submitting...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Send size={16} />
                                                            Submit Feedback
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default VolunteerEventDetails;