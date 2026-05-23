import "./Login.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import modelImage from "../../assets/style.png";

import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import InputField from "../../components/InputField";
import Button from "../../components/Button";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const handleLogin = () => {

        setEmailError("");
        setPasswordError("");

        let valid = true;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            setEmailError("Email is required");
            valid = false;
        } else if (!emailPattern.test(email)) {
            setEmailError("Enter a valid email address");
            valid = false;
        }

        if (!password) {
            setPasswordError("Password is required");
            valid = false;
        } else if (password.length < 6) {
            setPasswordError("Password must be at least 6 characters");
            valid = false;
        }

        if (!valid) {
            return;
        }

        alert("Login Successful");

        navigate("/dashboard");
    };

    return (

        <div className="container">

            <div className="left-side">

                <h1>AI Fashion & Styling</h1>

                <p>Your personal AI stylist</p>

                <div className="fashion-section">

                    <img
                        src={modelImage}
                        alt="model"
                        className="model-image"
                    />

                </div>

            </div>

            <div className="right-side">

                <div className="login-box">

                    <h1>Welcome Back!</h1>

                    <InputField
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={emailError ? "error-input" : ""}
                    />

                    {emailError && (
                        <p className="error-text">{emailError}</p>
                    )}

                    <div className="password-box">

                        <InputField
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={passwordError ? "error-input" : ""}
                        />

                        <span
                            className="eye-icon"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>

                    </div>

                    {passwordError && (
                        <p className="error-text">{passwordError}</p>
                    )}

                    <div className="options-row">

                        <div className="remember-section">

                            <input type="checkbox" />

                            <label>Remember me</label>

                        </div>

                        <Link
                            to="/auth/forgot-password"
                            className="forgot-password"
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    <button
                        className="login-btn"
                        onClick={handleLogin}
                    >
                        Login
                    </button>

                    <div className="divider">

                        <span>or continue with</span>

                    </div>

                    <div className="social-buttons">

                        <button className="google-btn">
                            <FcGoogle className="social-icon" />
                            Google
                        </button>

                        <button className="apple-btn">
                            <FaApple className="social-icon" />
                            Apple
                        </button>

                    </div>

                    <p className="signup-text">

                        Don't have an account?{" "}

                        <Link to="/auth/signup">
                            Sign up
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );
}

export default Login;