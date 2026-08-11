import React, { useState } from "react";
import { ShieldCheck, Mail, KeyRound } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../services/Api";

export default function VerifyOtp() {

    const navigate = useNavigate();

    const location = useLocation();

    const [data, setData] = useState({

        email: location.state?.email || "",

        otp: ""

    });

    const handleChange = (e) => {

        setData({
            ...data,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                "/users/verify-otp",
                data
            );

            toast.success(response.data);

            navigate("/");

        } catch (error) {

            toast.error(
                error.response?.data || "Invalid OTP"
            );

        }

    };

    return (

        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light login-page">

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-md-5">

                        <div className="bg-white rounded-4 shadow-sm p-4">

                            <div className="text-center mb-4">

                                <div
                                    className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center"
                                    style={{ width: 70, height: 70 }}
                                >

                                    <ShieldCheck
                                        className="text-success"
                                        size={35}
                                    />

                                </div>

                                <h3 className="mt-3">

                                    Verify Email

                                </h3>

                                <p className="text-muted">

                                    Enter the OTP sent to your email.

                                </p>

                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <div className="position-relative">

                                        <Mail
                                            className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"
                                            size={18}
                                        />

                                        <input
                                            className="form-control ps-5"
                                            name="email"
                                            value={data.email}
                                            readOnly
                                        />

                                    </div>

                                </div>

                                <div className="mb-4">

                                    <label>OTP</label>

                                    <div className="position-relative">

                                        <KeyRound
                                            className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"
                                            size={18}
                                        />

                                        <input
                                            className="form-control ps-5"
                                            name="otp"
                                            placeholder="Enter OTP"
                                            value={data.otp}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                                <button
                                    className="btn btn-success w-100"
                                >

                                    Verify OTP

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}