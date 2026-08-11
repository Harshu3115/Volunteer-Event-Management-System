import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus, AlertCircle } from "lucide-react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../css/login.css';
import { login } from "../../services/AuthService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        if (!email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Enter a valid email";

        if (!password) newErrors.password = "Password is required";
        else if (password.length < 6) newErrors.password = "At least 6 characters";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        try {
            const response = await login({ email, password });
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("email", response.data.email);
            localStorage.setItem("role", response.data.role);

            navigate(response.data.role === "ORGANIZER"
                ? "/organizer/dashboard"
                : "/volunteer/dashboard");
        } catch (error) {
            toast.error("Invalid email or password");
        } finally {
            setIsLoading(false);
        }
    };

    const clearError = (field) => {
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light login-page">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-6 col-lg-4">
                        <div className="bg-white  p-4 shadow-sm">
                            <div className="d-flex justify-content-center mb-3">
                                <div className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: "60px", height: "60px" }}>
                                    <Lock className="text-success" size={26} />
                                </div>
                            </div>

                            <h3 className="text-center fw-bold mb-1">Welcome Back</h3>
                            <p className="text-center text-secondary mb-4">Log in to continue</p>

                            <form onSubmit={handleSubmit} noValidate>
                                {/* Email */}
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
                                        placeholder="you@example.com"
                                        className={`form-control py-2 ${errors.email ? "is-invalid" : ""}`}
                                        disabled={isLoading}
                                    />
                                    {errors.email && (
                                        <div className="text-danger small mt-1">
                                            <AlertCircle size={14} className="me-1" />
                                            {errors.email}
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
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value); clearError("password"); }}
                                            placeholder="Enter your password"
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

                                <div className="text-end mb-3">
                                    <a href="#forgot-password" className="text-success small fw-semibold text-decoration-none">
                                        Forgot Password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            <LogIn size={18} />
                                            Login
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="text-center text-secondary mt-4 mb-0">
                                Don't have an account?{" "}
                                <Link
                                    to="/register"
                                    className="text-success fw-semibold text-decoration-none"
                                >
                                    Register here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}