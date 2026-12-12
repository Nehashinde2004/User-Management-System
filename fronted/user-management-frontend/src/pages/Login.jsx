
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert("Please enter username and password.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:8015/api/auth/login",
                {
                    username: username,
                    password: password
                }
            );

            console.log("Login successful:", response.data);

            // Save JWT Token
            localStorage.setItem("token", response.data.token);

            // Save User Details
            const user = {
                username: response.data.username,
                firstName: response.data.firstName,
                lastName: response.data.lastName,
                dob: response.data.dob,
                phoneNumber: response.data.phoneNumber,
                addressLine1: response.data.addressLine1,
                addressLine2: response.data.addressLine2,
                addressLine3: response.data.addressLine3,
                postalCode: response.data.postalCode
            };

            localStorage.setItem("user", JSON.stringify(user));

            alert("Login successful!");

            // Login Successful → Profile Page
            navigate("/profile", { replace: true });

        } catch (error) {

            console.error(
                "Login Error:",
                error.response?.data || error.message
            );

            const errorMessage =
                typeof error.response?.data === "string"
                    ? error.response.data
                    : error.response?.data?.message ||
                      "Invalid username or password.";

            alert(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    <h2>Login</h2>
                </div>

                <p className="login-subtitle">
                    Please login to your account
                </p>

                <form onSubmit={handleLogin} className="login-form">

                    <div className="login-form-group">
                        <label>Username</label>

                        <input
                            type="text"
                            placeholder="Enter Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="signup-text">
                    Don't have an account?

                    <Link to="/register" className="signup-link">
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
