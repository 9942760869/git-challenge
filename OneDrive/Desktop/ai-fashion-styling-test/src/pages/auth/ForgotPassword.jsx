import "./ForgotPassword.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import style2 from "../../assets/style2.png";

function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const handleReset = () => {

        setEmailError("");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            setEmailError("Email is required");
            return;
        }

        if (!emailPattern.test(email)) {
            setEmailError("Enter a valid email address");
            return;
        }

        alert("Reset Link Sent Successfully");

    };

    return (

        <div className="forgot-container">

            {/* LEFT SIDE */}

            <div className="forgot-left">

                <div className="overlay-content">

                    <h2>AI Fashion & Styling</h2>

                    <p>
                        Your personal AI stylist for every occasion.
                    </p>

                    <img
                        src={style2}
                        alt="forgot"
                        className="forgot-image"
                    />

                </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="forgot-right">

                <Link
                    to="/auth/login"
                    className="back"
                >
                    ← Back to Login
                </Link>

                <h1>Forgot Password?</h1>

                <p className="desc">
                    No worries! Enter your email address and
                    we'll send you a reset link.
                </p>

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={emailError ? "error-input" : ""}
                />

                {emailError && (
                    <p className="error-text">
                        {emailError}
                    </p>
                )}

                <button
                    className="reset-btn"
                    onClick={handleReset}
                >
                    Send Reset Link
                </button>

                <p className="login-link">

                    Remember your password?

                    <Link to="/auth/login">
                        Log in
                    </Link>

                </p>

            </div>

        </div>

    );
}

export default ForgotPassword;
