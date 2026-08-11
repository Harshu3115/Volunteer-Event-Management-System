import React, { useState } from "react";
import {
    User, Mail, Lock, Phone, MapPin, Eye, EyeOff,
    UserPlus, AlertCircle, Users
} from "lucide-react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../css/login.css';
import { register } from "../../services/AuthService";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        address: "",
        role: ""
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Full name is required";
        } else if (formData.name.trim().length < 3) {
            newErrors.name = "Name must be at least 3 characters";
        }

        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.phone) {
            newErrors.phone = "Phone number is required";
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Enter a valid 10-digit phone number";
        }

        if (!formData.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!formData.role) {
            newErrors.role = "Please select a role";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        try {
            const { confirmPassword, ...payload } = formData;

            const response = await register(payload);

            toast.success("OTP sent to your email. Please verify your account.");

            navigate("/verify-otp", {
                state: {
                    email: payload.email
                }
            });
        } catch (error) {
            const message = error?.response?.data?.message || "Registration failed. Please try again.";
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light login-page py-4">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-5">
                        <div className="bg-white rounded-4 p-4 shadow-sm">
                            <div className="d-flex justify-content-center mb-3">
                                <div className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: "60px", height: "60px" }}>
                                    <UserPlus className="text-success" size={26} />
                                </div>
                            </div>

                            <h3 className="text-center fw-bold mb-1">Create Account</h3>
                            <p className="text-center text-secondary mb-4">Join us and get started</p>

                            <form onSubmit={handleSubmit} noValidate>
                                {/* Name */}
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
                                    <div className="position-relative">
                                        <User className="position-absolute top-50 start-0 translate-middle-y text-secondary"
                                            size={18} style={{ marginLeft: "12px" }} />
                                        <input
                                            id="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => handleChange("name", e.target.value)}
                                            placeholder="Enter your full name"
                                            className={`form-control ps-5 py-2 ${errors.name ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                    </div>
                                    {errors.name && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.name}
                                        </div>
                                    )}
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                                    <div className="position-relative">
                                        <Mail className="position-absolute top-50 start-0 translate-middle-y text-secondary"
                                            size={18} style={{ marginLeft: "12px" }} />
                                        <input
                                            id="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleChange("email", e.target.value)}
                                            placeholder="you@example.com"
                                            className={`form-control ps-5 py-2 ${errors.email ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                    </div>
                                    {errors.email && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.email}
                                        </div>
                                    )}
                                </div>

                                {/* Phone */}
                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label fw-semibold">Phone Number</label>
                                    <div className="position-relative">
                                        <Phone className="position-absolute top-50 start-0 translate-middle-y text-secondary"
                                            size={18} style={{ marginLeft: "12px" }} />
                                        <input
                                            id="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, ""))}
                                            placeholder="10-digit phone number"
                                            maxLength={10}
                                            className={`form-control ps-5 py-2 ${errors.phone ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                    </div>
                                    {errors.phone && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.phone}
                                        </div>
                                    )}
                                </div>

                                {/* Address */}
                                <div className="mb-3">
                                    <label htmlFor="address" className="form-label fw-semibold">Address</label>
                                    <div className="position-relative">
                                        <MapPin className="position-absolute top-0 start-0 text-secondary"
                                            size={18} style={{ marginLeft: "12px", marginTop: "10px" }} />
                                        <textarea
                                            id="address"
                                            value={formData.address}
                                            onChange={(e) => handleChange("address", e.target.value)}
                                            placeholder="Enter your address"
                                            rows={2}
                                            className={`form-control ps-5 py-2 ${errors.address ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                    </div>
                                    {errors.address && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.address}
                                        </div>
                                    )}
                                </div>

                                {/* Role */}
                                <div className="mb-3">
                                    <label htmlFor="role" className="form-label fw-semibold">Role</label>
                                    <div className="position-relative">
                                        <Users className="position-absolute top-50 start-0 translate-middle-y text-secondary"
                                            size={18} style={{ marginLeft: "12px", zIndex: 2 }} />
                                        <select
                                            id="role"
                                            value={formData.role}
                                            onChange={(e) => handleChange("role", e.target.value)}
                                            className={`form-select ps-5 py-2 ${errors.role ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        >
                                            <option value="">Select a role</option>
                                            <option value="ORGANIZER">Organizer</option>
                                            <option value="VOLUNTEER">Volunteer</option>
                                        </select>
                                    </div>
                                    {errors.role && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.role}
                                        </div>
                                    )}
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label fw-semibold">Password</label>
                                    <div className="position-relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={formData.password}
                                            onChange={(e) => handleChange("password", e.target.value)}
                                            placeholder="Create a password"
                                            className={`form-control py-2 pe-5 ${errors.password ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent text-secondary"
                                            style={{ marginRight: "10px" }}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.password}
                                        </div>
                                    )}
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4">
                                    <label htmlFor="confirmPassword" className="form-label fw-semibold">Confirm Password</label>
                                    <div className="position-relative">
                                        <input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={formData.confirmPassword}
                                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
                                            placeholder="Re-enter your password"
                                            className={`form-control py-2 pe-5 ${errors.confirmPassword ? "is-invalid" : ""}`}
                                            disabled={isLoading}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent text-secondary"
                                            style={{ marginRight: "10px" }}
                                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                        >
                                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {errors.confirmPassword && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.confirmPassword}
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            <UserPlus size={18} />
                                            Create Account
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="text-center text-secondary mt-4 mb-0">
                                Already have an account?{" "}
                                <Link
                                    to="/"
                                    className="text-success fw-semibold text-decoration-none"
                                >
                                    Login here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}