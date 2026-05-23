import "./Signup.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import signupImage from "../../assets/style.png";

function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmError, setConfirmError] = useState("");

    const handleSignup = () => {

        setNameError("");
        setEmailError("");
        setPasswordError("");
        setConfirmError("");

        let valid = true;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Name Validation
        if (!name) {
            setNameError("Full name is required");
            valid = false;
        }

        // Email Validation
        if (!email) {
            setEmailError("Email is required");
            valid = false;
        }

        else if (!emailPattern.test(email)) {
            setEmailError("Enter a valid email address");
            valid = false;
        }

        // Password Validation
        if (!password) {
            setPasswordError("Password is required");
            valid = false;
        }

        else if (password.length < 8) {
            setPasswordError("Password must be at least 8 characters");
            valid = false;
        }

        // Confirm Password Validation
        if (!confirmPassword) {
            setConfirmError("Confirm your password");
            valid = false;
        }

        else if (password !== confirmPassword) {
            setConfirmError("Passwords do not match");
            valid = false;
        }

        if (!valid) {
            return;
        }

        alert("Signup Successful");
    };

    return (

        <div className="signup-container">

            {/* LEFT PANEL */}

            <div className="left-panel">

                <div className="overlay-content">

                    <h2>AI Fashion & Styling</h2>

                    <p>
                        Create your account and discover your AI-powered style.
                    </p>

                </div>

                <img
                    src={signupImage}
                    alt="signup"
                    className="signup-image"
                />

            </div>

            {/* RIGHT PANEL */}

            <div className="right-panel">

                <h1>Create Your Account</h1>

                <p className="subtitle">
                    Join AI Fashion & Styling and start your style journey.
                </p>

                {/* FULL NAME */}

                <label>Full Name</label>

                <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={nameError ? "error-input" : ""}
                />

                {nameError && (
                    <p className="error-text">{nameError}</p>
                )}

                {/* EMAIL */}

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={emailError ? "error-input" : ""}
                />

                {emailError && (
                    <p className="error-text">{emailError}</p>
                )}

                {/* PASSWORD */}

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={passwordError ? "error-input" : ""}
                />

                {passwordError && (
                    <p className="error-text">{passwordError}</p>
                )}

                {/* CONFIRM PASSWORD */}

                <label>Confirm Password</label>

                <input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={confirmError ? "error-input" : ""}
                />

                {confirmError && (
                    <p className="error-text">{confirmError}</p>
                )}

                {/* TERMS */}

                <div className="terms">

                    <input type="checkbox" />

                    <span>
                        I agree to the Terms of Service and Privacy Policy
                    </span>

                </div>

                {/* SIGNUP BUTTON */}

                <button
                    className="signup-btn"
                    onClick={handleSignup}
                >
                    Sign Up
                </button>

                {/* DIVIDER */}

                <div className="divider">
                    <span>or continue with</span>
                </div>

                {/* SOCIAL BUTTONS */}

                <div className="social-buttons">

                    <button className="google-btn">
                        Google
                    </button>

                    <button className="apple-btn">
                        Apple
                    </button>

                </div>

                {/* LOGIN */}

                <p className="login-text">

                    Already have an account?

                    <Link to="/auth/login">
                        Log in
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Signup;