import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVolunteers } from "../../services/UserService";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { getProfile } from "../../services/DashboardService";
import { getNotifications } from "../../services/DashboardService";
import { Search, User, Mail, Users, UserCheck, UserX, Calendar, MapPin, Phone, MoreVertical } from "lucide-react";
import { toast } from "react-toastify";
import { Pencil, Trash2 } from "lucide-react";

export default function VolunteerList() {

    const navigate = useNavigate();
    const [volunteers, setVolunteers] = useState([]);
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadVolunteers();
        loadProfile();
        loadNotifications();
    }, []);

    const loadVolunteers = async () => {
        try {
            setLoading(true);
            const response = await getVolunteers();
            setVolunteers(response.data);
            setLoading(false);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load volunteers");
            setLoading(false);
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

    const filteredVolunteers = volunteers.filter(volunteer =>
        volunteer.name?.toLowerCase().includes(search.toLowerCase()) ||
        volunteer.email?.toLowerCase().includes(search.toLowerCase()) ||
        volunteer.role?.toLowerCase().includes(search.toLowerCase())
    );

    // Get role badge color
    const getRoleBadgeColor = (role) => {
        const roleMap = {
            'Admin': 'bg-danger',
            'Organizer': 'bg-success',
            'Volunteer': 'bg-primary',
            'Coordinator': 'bg-warning',
            'Manager': 'bg-info'
        };
        return roleMap[role] || 'bg-secondary';
    };

    // Get status icon
    const getStatusIcon = (status) => {
        if (status === 'active' || status === 'ACTIVE') {
            return <UserCheck size={16} className="text-success" />;
        }
        return <UserX size={16} className="text-danger" />;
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
                                        <Users size={24} className="text-success me-2" />
                                        Volunteer Management
                                    </h3>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                                        Manage and view all volunteers in the system
                                    </p>
                                </div>
                                <div className="d-flex gap-2">
                                    <span className="badge bg-success px-3 py-2" style={{ borderRadius: "20px" }}>
                                        <UserCheck size={14} className="me-1" />
                                        {volunteers.filter(v => v.status === 'active' || v.status === 'ACTIVE').length} Active
                                    </span>
                                    <span className="badge bg-secondary px-3 py-2" style={{ borderRadius: "20px" }}>
                                        Total: {volunteers.length}
                                    </span>
                                </div>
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
                                            placeholder="Search volunteers..."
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

                            {/* Volunteers Table */}
                            <div className="table-responsive">
                                {loading ? (
                                    <div className="text-center py-5">
                                        <div className="spinner-border text-success" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        <p className="text-muted mt-3">Loading volunteers...</p>
                                    </div>
                                ) : (
                                    <table className="table table-hover align-middle mb-0">
                                        <thead
                                            style={{
                                                background: "linear-gradient(135deg, #16a34a, #059669)",
                                                color: "white"
                                            }}
                                        >
                                            <tr>

                                                <th>Volunteer</th>

                                                <th>Email</th>

                                                <th>Phone</th>

                                                <th>Address</th>

                                                <th>Role</th>

                                                <th>Registered Events</th>

                                                <th>Joined</th>

                                                <th>Actions</th>

                                            </tr>
                                        </thead>
                                        <tbody>

                                            {filteredVolunteers.length === 0 ? (

                                                <tr>

                                                    <td colSpan="8" className="text-center py-5">

                                                        No Volunteers Found

                                                    </td>

                                                </tr>

                                            ) : (

                                                filteredVolunteers.map((volunteer) => (

                                                    <tr key={volunteer.email}>

                                                        <td>

                                                            <div className="d-flex align-items-center gap-3">

                                                                <div
                                                                    style={{
                                                                        width: 40,
                                                                        height: 40,
                                                                        borderRadius: "50%",
                                                                        background: "#16a34a",
                                                                        color: "white",
                                                                        display: "flex",
                                                                        alignItems: "center",
                                                                        justifyContent: "center",
                                                                        fontWeight: "bold"
                                                                    }}
                                                                >
                                                                    {volunteer.name.charAt(0)}
                                                                </div>

                                                                <strong>{volunteer.name}</strong>

                                                            </div>

                                                        </td>

                                                        <td>{volunteer.email}</td>

                                                        <td>{volunteer.phone}</td>

                                                        <td>{volunteer.address}</td>

                                                        <td>

                                                            <span className="badge bg-primary">

                                                                {volunteer.role}

                                                            </span>

                                                        </td>

                                                        <td>

                                                            <span className="badge bg-success">

                                                                {volunteer.registeredEvents}

                                                            </span>

                                                        </td>

                                                        <td>

                                                            {new Date(volunteer.joinedDate).toLocaleDateString()}

                                                        </td>

                                                        <td>

                                                            <div className="d-flex gap-2">

                                                                <button className="btn btn-warning btn-sm">

                                                                    <Pencil size={15} />

                                                                </button>

                                                                <button className="btn btn-danger btn-sm">

                                                                    <Trash2 size={15} />

                                                                </button>

                                                            </div>

                                                        </td>

                                                    </tr>

                                                ))

                                            )}

                                        </tbody>
                                    </table>
                                )}
                            </div>

                            {/* Footer with volunteer count */}
                            {!loading && filteredVolunteers.length > 0 && (
                                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                                    <span className="text-muted" style={{ fontSize: "14px" }}>
                                        Showing {filteredVolunteers.length} of {volunteers.length} volunteers
                                    </span>
                                    <span className="text-muted" style={{ fontSize: "14px" }}>
                                        {volunteers.length} total volunteers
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