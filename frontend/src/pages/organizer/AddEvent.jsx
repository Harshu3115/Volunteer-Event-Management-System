import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    createEvent,
    getEventById,
    updateEvent
} from "../../services/EventService";
import { toast } from "react-toastify";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { getProfile } from "../../services/DashboardService";
import { getNotifications } from "../../services/DashboardService";
import { Calendar, MapPin, Users, Tag, AlignLeft, Clock, Home, X, Plus, CalendarDays, ToggleLeft, ToggleRight } from "lucide-react";

export default function AddEvent() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [event, setEvent] = useState({
        eventName: "",
        description: "",
        address: "",
        city: "",
        eventStartDate: "",
        eventEndDate: "",
        eventTime: "",
        maxAllowedRegistrations: "",
        registrationAllowed: true,
        status: "UPCOMING"
    });

    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {

        loadProfile();
        loadNotifications();

        if (id) {
            loadEvent();
        }

    }, [id]);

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

    const loadEvent = async () => {

        try {

            const response = await getEventById(id);

            console.log(response.data);

            setEvent(response.data);

        } catch (error) {

            console.log(error);

            toast.error("Unable to load event");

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

    const handleChange = (e) => {
        setEvent({
            ...event,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (event.eventName.trim() === "") {
            toast.error("Event Name is required");
            return;
        }

        if (event.description.trim() === "") {
            toast.error("Description is required");
            return;
        }

        if (event.eventStartDate === "") {
            toast.error("Start Date is required");
            return;
        }

        if (event.eventEndDate === "") {
            toast.error("End Date is required");
            return;
        }

        if (new Date(event.eventEndDate) < new Date(event.eventStartDate)) {
            toast.error("End Date cannot be before Start Date");
            return;
        }

        if (event.city.trim() === "") {
            toast.error("City is required");
            return;
        }

        if (event.address.trim() === "") {
            toast.error("Address is required");
            return;
        }

        try {
            if (id) {

                await updateEvent(id, event);

                toast.success("Event Updated Successfully");

            } else {

                await createEvent(event);

                toast.success("Event Created Successfully");

            }   

            console.log("Event Created");
            toast.success("Event Created Successfully");

            setEvent({
                eventName: "",
                description: "",
                address: "",
                city: "",
                eventStartDate: "",
                eventEndDate: "",
                eventTime: "",
                maxAllowedRegistrations: "",
                registrationAllowed: true,
                status: "UPCOMING"
            });
        } catch (error) {
            console.log(error);
            toast.error("Unable to Create Event");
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
                    <div className="card shadow-lg border-0 rounded-4" style={{
                        maxWidth: "900px",
                        margin: "0 auto",
                        overflow: "hidden"
                    }}>
                        {/* Header with gradient */}
                        <div className="card-header border-0" style={{
                            background: "linear-gradient(135deg, #16a34a, #059669)",
                            padding: "1.5rem 2rem",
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
                                left: "20%",
                                width: "150px",
                                height: "150px",
                                background: "rgba(255,255,255,0.05)",
                                borderRadius: "50%"
                            }}></div>
                            <div className="d-flex align-items-center gap-3 position-relative" style={{ zIndex: 1 }}>
                                <div className="d-flex align-items-center justify-content-center" style={{
                                    width: "48px",
                                    height: "48px",
                                    borderRadius: "12px",
                                    background: "rgba(255,255,255,0.2)",
                                    backdropFilter: "blur(10px)"
                                }}>
                                    <CalendarDays size={24} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="mb-0 text-white fw-bold">{id ? "Update Event" : "Create New Event"}</h3>
                                    <p className="text-white-50 mb-0" style={{ opacity: 0.9, fontSize: "14px" }}>
                                        Fill in the details to organize a new event
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="card-body p-4 p-lg-5">
                            <form onSubmit={handleSubmit}>
                                {/* Event Name */}
                                <div className="row g-4">
                                    <div className="col-12">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Tag size={16} className="text-success" />
                                            Event Name <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            name="eventName"
                                            value={event.eventName}
                                            onChange={handleChange}
                                            placeholder="Enter event name"
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="mt-4">
                                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                        <AlignLeft size={16} className="text-success" />
                                        Description <span className="text-danger">*</span>
                                    </label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        name="description"
                                        value={event.description}
                                        onChange={handleChange}
                                        placeholder="Describe your event in detail..."
                                        style={{
                                            borderRadius: "10px",
                                            border: "2px solid #e2e8f0",
                                            transition: "all 0.2s",
                                            resize: "vertical"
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
                                </div>

                                {/* Date and Time */}
                                <div className="row g-4 mt-2">
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Calendar size={16} className="text-success" />
                                            Start Date <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            className="form-control form-control-lg"
                                            name="eventStartDate"
                                            value={event.eventStartDate}
                                            onChange={handleChange}
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Calendar size={16} className="text-success" />
                                            End Date <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            className="form-control form-control-lg"
                                            name="eventEndDate"
                                            value={event.eventEndDate}
                                            onChange={handleChange}
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Clock size={16} className="text-success" />
                                            Event Time
                                        </label>
                                        <input
                                            type="time"
                                            className="form-control form-control-lg"
                                            name="eventTime"
                                            value={event.eventTime}
                                            onChange={handleChange}
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="row g-4 mt-2">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <MapPin size={16} className="text-success" />
                                            City <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            name="city"
                                            value={event.city}
                                            onChange={handleChange}
                                            placeholder="Enter city name"
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Home size={16} className="text-success" />
                                            Address <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            name="address"
                                            value={event.address}
                                            onChange={handleChange}
                                            placeholder="Enter venue address"
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>
                                </div>

                                {/* Volunteers & Registration Settings */}
                                <div className="row g-4 mt-2">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Users size={16} className="text-success" />
                                            Maximum Volunteers
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control form-control-lg"
                                            name="maxAllowedRegistrations"
                                            value={event.maxAllowedRegistrations}
                                            onChange={handleChange}
                                            placeholder="Enter max volunteers"
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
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
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <ToggleLeft size={16} className="text-success" />
                                            Registration Allowed
                                        </label>
                                        <select
                                            className="form-select form-select-lg"
                                            name="registrationAllowed"
                                            value={event.registrationAllowed}
                                            onChange={(e) =>
                                                setEvent({
                                                    ...event,
                                                    registrationAllowed: e.target.value === "true"
                                                })
                                            }
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
                                                transition: "all 0.2s",
                                                fontWeight: "500"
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
                                            <option value="true">Yes</option>
                                            <option value="false">No</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="row g-4 mt-2">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold d-flex align-items-center gap-2">
                                            <Tag size={16} className="text-success" />
                                            Status
                                        </label>
                                        <select
                                            className="form-select form-select-lg"
                                            name="status"
                                            value={event.status}
                                            onChange={handleChange}
                                            style={{
                                                borderRadius: "10px",
                                                border: "2px solid #e2e8f0",
                                                transition: "all 0.2s",
                                                fontWeight: "500"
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
                                            <option value="ACTIVE">ACTIVE</option>
                                            <option value="UPCOMING">UPCOMING</option>
                                            <option value="COMPLETED">COMPLETED</option>
                                            <option value="CANCELLED">CANCELLED</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="d-flex justify-content-end gap-3 mt-5 pt-3 border-top">
                                    <button
                                        type="button"
                                        className="btn btn-light px-4 py-2"
                                        onClick={() => navigate("/organizer/events")}
                                        style={{
                                            borderRadius: "10px",
                                            fontWeight: "600",
                                            transition: "all 0.2s",
                                            border: "2px solid #e2e8f0"
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = "#f8fafc";
                                            e.target.style.borderColor = "#cbd5e1";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = "#ffffff";
                                            e.target.style.borderColor = "#e2e8f0";
                                        }}
                                    >
                                        <X size={18} className="me-2" />
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn px-4 py-2 text-white"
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
                                        <Plus size={18} className="me-2" />
                                        {id ? "Update Event" : "Create Event"}  
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}