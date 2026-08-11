import React, { useEffect, useState } from "react";
import { Plus, Search, Eye, Pencil, Trash2, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteEvent, getAllEvents } from "../../services/EventService";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { getProfile } from "../../services/DashboardService";
import { getNotifications } from "../../services/DashboardService";
import { toast } from "react-toastify";

export default function EventList() {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadEvents();
        loadProfile();
        loadNotifications();
    }, []);

    const loadEvents = async () => {
        try {
            const response = await getAllEvents();
            setEvents(response.data);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load events");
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
        console.log("Navigating to profile...");
    };

    const handleSettings = () => {
        console.log("Navigating to settings...");
    };

    const filteredEvents = events.filter(event =>
        event.eventName.toLowerCase().includes(search.toLowerCase())
    );

    // Helper function to get status badge color
    const getStatusBadgeColor = (status) => {
        const statusMap = {
            'UPCOMING': 'bg-success',
            'ACTIVE': 'bg-primary',
            'COMPLETED': 'bg-secondary',
            'CANCELLED': 'bg-danger',
            'ONGOING': 'bg-info'
        };
        return statusMap[status] || 'bg-secondary';
    };


    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        try {

            await deleteEvent(id);

            toast.success("Event deleted successfully");

            loadEvents();

        } catch (error) {

            console.log(error);

            toast.error("Unable to delete event");

        }

    };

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

                <main className="flex-grow-1 p-4" style={{ background: "#f8fafc" }}>
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-header bg-white border-0 p-4">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                <div>
                                    <h3 className="fw-bold mb-1" style={{ color: "#1a1a1a" }}>
                                        Event Management
                                    </h3>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                                        Manage all your events in one place
                                    </p>
                                </div>
                                <button
                                    className="btn px-4 py-2 text-white"
                                    onClick={() => navigate("/organizer/events/add")}
                                    style={{
                                        background: "linear-gradient(135deg, #16a34a, #059669)",
                                        borderRadius: "10px",
                                        fontWeight: "600",
                                        transition: "all 0.3s ease",
                                        border: "none",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px"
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
                                    <Plus size={18} />
                                    Create Event
                                </button>
                            </div>
                        </div>

                        <div className="card-body p-4">
                            {/* Search Bar */}
                            <div className="row mb-4">
                                <div className="col-md-4">
                                    <div className="input-group" style={{ borderRadius: "10px", overflow: "hidden" }}>
                                        <span className="input-group-text" style={{
                                            background: "white",
                                            border: "2px solid #e2e8f0",
                                            borderRight: "none"
                                        }}>
                                            <Search size={18} className="text-secondary" />
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search events..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            style={{
                                                border: "2px solid #e2e8f0",
                                                borderLeft: "none",
                                                padding: "10px 15px"
                                            }}
                                            onFocus={(e) => {
                                                e.target.style.borderColor = "#16a34a";
                                                e.target.parentElement.querySelector('.input-group-text').style.borderColor = "#16a34a";
                                            }}
                                            onBlur={(e) => {
                                                e.target.style.borderColor = "#e2e8f0";
                                                e.target.parentElement.querySelector('.input-group-text').style.borderColor = "#e2e8f0";
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Events Table */}
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead style={{
                                        background: "linear-gradient(135deg, #16a34a, #059669)",
                                        color: "white",
                                        borderRadius: "10px"
                                    }}>
                                        <tr>
                                            <th style={{ padding: "15px 20px", borderRadius: "10px 0 0 0" }}>Event</th>
                                            <th style={{ padding: "15px 20px" }}>Date</th>
                                            <th style={{ padding: "15px 20px" }}>City</th>
                                            <th style={{ padding: "15px 20px" }}>Status</th>
                                            <th style={{ padding: "15px 20px", borderRadius: "0 10px 0 0" }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredEvents.length === 0 ? (
                                            <tr>
                                                <td colSpan="5" className="text-center py-5">
                                                    <div className="text-muted">
                                                        <Calendar size={48} className="mb-3 opacity-25" />
                                                        <p className="mb-0">No events found</p>
                                                        <small>Try adjusting your search or create a new event</small>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredEvents.map(event => (
                                                <tr key={event.eventId} style={{ transition: "all 0.2s" }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                                                >
                                                    <td style={{ padding: "15px 20px", fontWeight: "500" }}>
                                                        {event.eventName}
                                                    </td>
                                                    <td style={{ padding: "15px 20px" }}>
                                                        {event.eventStartDate}
                                                    </td>
                                                    <td style={{ padding: "15px 20px" }}>
                                                        {event.city}
                                                    </td>
                                                    <td style={{ padding: "15px 20px" }}>
                                                        <span className={`badge ${getStatusBadgeColor(event.status)}`} style={{
                                                            padding: "6px 14px",
                                                            borderRadius: "20px",
                                                            fontWeight: "500",
                                                            fontSize: "12px"
                                                        }}>
                                                            {event.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: "15px 20px" }}>
                                                        <div className="d-flex gap-2">
                                                            
                                                            <button
                                                                className="btn btn-warning btn-sm d-flex align-items-center justify-content-center"
                                                                onClick={() => navigate(`/organizer/events/edit/${event.eventId}`)}
                                                                style={{
                                                                    width: "36px",
                                                                    height: "36px",
                                                                    borderRadius: "8px",
                                                                    border: "1px solid #f59e0b"
                                                                }}
                                                            >
                                                                <Pencil size={16} />
                                                            </button>
                                                            <button
                                                                className="btn btn-danger btn-sm d-flex align-items-center justify-content-center"
                                                                onClick={() => handleDelete(event.eventId)}
                                                                style={{
                                                                    width: "36px",
                                                                    height: "36px",
                                                                    borderRadius: "8px"
                                                                }}
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Footer with event count */}
                            {filteredEvents.length > 0 && (
                                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                                    <span className="text-muted" style={{ fontSize: "14px" }}>
                                        Showing {filteredEvents.length} of {events.length} events
                                    </span>
                                    <span className="text-muted" style={{ fontSize: "14px" }}>
                                        {events.length} total events
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}