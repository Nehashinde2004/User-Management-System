
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        firstName: "",
        lastName: "",
        dob: "",
        phoneNumber: "",
        addressLine1: "",
        addressLine2: "",
        addressLine3: "",
        postalCode: ""
    });

    const [loading, setLoading] = useState(false);
    const [passwordWarning, setPasswordWarning] = useState("");

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        // Password live validation
        if (name === "password") {
            const specialCharPattern = /[^A-Za-z0-9]/;

            if (specialCharPattern.test(value)) {
                setPasswordWarning(
                    "Special characters are not allowed. Use only letters and numbers."
                );
            } else {
                setPasswordWarning("");
            }
        }
    };

    // Handle Registration
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Username validation
        if (formData.username.trim().length < 3) {
            alert("Username must contain at least 3 characters.");
            return;
        }

        // Name validation
        const namePattern = /^[A-Za-z ]+$/;

        if (!namePattern.test(formData.firstName.trim())) {
            alert("First name should contain only letters.");
            return;
        }

        if (!namePattern.test(formData.lastName.trim())) {
            alert("Last name should contain only letters.");
            return;
        }

        // Password validation
        const passwordPattern =
            /^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{8,}$/;

        if (!passwordPattern.test(formData.password)) {
            alert(
                "Password must contain at least 8 characters, one letter and one number. Special characters are not allowed."
            );
            return;
        }

        // DOB validation
        const today = new Date().toISOString().split("T")[0];

        if (!formData.dob || formData.dob >= today) {
            alert("Date of Birth must be in the past.");
            return;
        }

        // Phone validation
        if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
            alert("Enter a valid 10 digit phone number.");
            return;
        }

        // Postal code validation
        if (!/^[0-9]{6}$/.test(formData.postalCode)) {
            alert("Enter a valid 6 digit postal code.");
            return;
        }

        // Address validation
        if (
            !formData.addressLine1.trim() ||
            !formData.addressLine3.trim()
        ) {
            alert("Address Line 1 and Address Line 3 are required.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:8013/api/users/register",
                formData
            );

            alert(
                typeof response.data === "string"
                    ? response.data
                    : "Registration successful!"
            );

            navigate("/");

        } catch (error) {
            console.error(
                "Registration Error:",
                error.response?.data || error.message
            );

            const errorMessage =
                typeof error.response?.data === "string"
                    ? error.response.data
                    : error.response?.data?.message ||
                      "Registration failed. Please try again.";

            alert(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            {/* Background Blobs */}
            <div className="blob blob-top-left"></div>
            <div className="blob blob-top-right"></div>
            <div className="blob blob-bottom-left"></div>
            <div className="blob blob-bottom-right"></div>

            {/* Registration Card */}
            <div className="register-card">

                <div className="register-header">
                    <h2>Create Your Account</h2>
                    <p>Please fill in your details to register</p>
                </div>

                <form
                    className="register-form"
                    onSubmit={handleSubmit}
                >

                    {/* Username */}
                    <div className="form-group">
                        <label>
                            Username <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter username"
                            minLength="3"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label>
                            Password <span>*</span>
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Letters and numbers only"
                            minLength="8"
                            required
                        />

                        {passwordWarning && (
                            <small className="password-warning">
                                ⚠ {passwordWarning}
                            </small>
                        )}
                    </div>

                    {/* First Name */}
                    <div className="form-group">
                        <label>
                            First Name <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Enter first name"
                            required
                        />
                    </div>

                    {/* Last Name */}
                    <div className="form-group">
                        <label>
                            Last Name <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            required
                        />
                    </div>

                    {/* DOB */}
                    <div className="form-group">
                        <label>
                            Date of Birth <span>*</span>
                        </label>

                        <input
                            type="date"
                            name="dob"
                            max={new Date().toISOString().split("T")[0]}
                            value={formData.dob}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Phone Number */}
                    <div className="form-group">
                        <label>
                            Phone Number <span>*</span>
                        </label>

                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            placeholder="10 digit phone number"
                            maxLength="10"
                            required
                        />
                    </div>

                    {/* Address Line 1 */}
                    <div className="form-group">
                        <label>
                            Address Line 1 <span>*</span>
                        </label>

                        <textarea
                            name="addressLine1"
                            value={formData.addressLine1}
                            onChange={handleChange}
                            placeholder="Enter address line 1"
                            required
                        />
                    </div>

                    {/* Address Line 2 */}
                    <div className="form-group">
                        <label>Address Line 2</label>

                        <textarea
                            name="addressLine2"
                            value={formData.addressLine2}
                            onChange={handleChange}
                            placeholder="Enter address line 2 (optional)"
                        />
                    </div>

                    {/* Address Line 3 */}
                    <div className="form-group">
                        <label>
                            Address Line 3 <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="addressLine3"
                            value={formData.addressLine3}
                            onChange={handleChange}
                            placeholder="Enter city / state"
                            required
                        />
                    </div>

                    {/* Postal Code */}
                    <div className="form-group">
                        <label>
                            Postal Code <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleChange}
                            placeholder="6 digit postal code"
                            maxLength="6"
                            required
                        />
                    </div>

                    {/* Register Button */}
                    <div className="register-action">
                        <button
                            type="submit"
                            className="register-btn"
                            disabled={loading}
                        >
                            {loading ? "Registering..." : "Register Now"}

                            {!loading && (
                                <span className="arrow">→</span>
                            )}
                        </button>
                    </div>

                </form>

                <p className="signin-text">
                    Already have an account?

                    <Link to="/" className="signin-link">
                        Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
