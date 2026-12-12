
import React, { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import "./profile.css";

function Profile() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {

        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("Logged out successfully!");

        // Logout झाल्यावर Registration page वर जा
        navigate("/register", { replace: true });
    };

    if (!user) {
        return <Navigate to="/" replace />;
    }

    const address = [
        user.addressLine1,
        user.addressLine2,
        user.addressLine3,
        user.postalCode
    ].filter(Boolean).join(", ");

    return (
        <div className="profile-page">

            <button
                className="profile-logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>

            <div className="profile-content">

                <h2>User Profile</h2>

                <p>
                    <strong>User Name:</strong>{" "}
                    {user.username || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Not available"}
                </p>

                <p>
                    <strong>Date of Birth:</strong>{" "}
                    {user.dob || "Not available"}
                </p>

                <p>
                    <strong>Phone Number:</strong>{" "}
                    {user.phoneNumber || "Not available"}
                </p>

                <p>
                    <strong>Current Time:</strong>{" "}
                    {currentTime.toLocaleTimeString("en-IN")}
                </p>

                <p>
                    <strong>Address:</strong>{" "}
                    {address || "Not available"}
                </p>

            </div>

        </div>
    );
}

export default Profile;
