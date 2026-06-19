import "./Login.css";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
    FaEye,
    FaEyeSlash,
    FaGoogle
} from "react-icons/fa";



function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            email: "",
            password: "",
            remember: false,
        });



    const handleChange = (e) => {
        const {
            name,
            value,
            checked,
            type,
        } = e.target;

        setFormData({
            ...formData,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];

        console.log("Stored Users:", users);

        const user = users.find(
            (u) =>
                u.email.trim().toLowerCase() ===
                formData.email.trim().toLowerCase() &&
                u.password.trim() ===
                formData.password.trim()
        );

        if (!user) {
            alert("Invalid Email or Password");
            return;
        }

        setLoading(true);

        setTimeout(() => {

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

            navigate("/home");

        }, 1500);
    };
    const handleGoogleLogin = () => {
        localStorage.setItem(
            "currentUser",
            JSON.stringify({
                name: "Google User",
                email: "googleuser@gmail.com",
            })
        );

        alert("Google Login Successful");

        navigate("/home");
    };


    return (
        <div className="login-container">

            <motion.div
                className="login-card"
                initial={{
                    opacity: 0,
                    y: 60,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.8,
                }}
            >

                {/* LEFT */}

                <div className="login-left">

                    <div className="circle circle1"></div>
                    <div className="circle circle2"></div>
                    <div className="circle circle3"></div>

                    <motion.img
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
                        alt="Bakery"
                        className="bakery-image"
                        animate={{
                            y: [0, -15, 0]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity
                        }}
                    />

                    <div className="brand-content">

                        <h1>Sweet Delights</h1>

                        <p>
                            Freshly baked happiness
                            delivered to your door.
                        </p>

                        <div className="stats">

                            <div>
                                <h3>500+</h3>
                                <span>Orders</span>
                            </div>

                            <div>
                                <h3>4.9★</h3>
                                <span>Rating</span>
                            </div>

                            <div>
                                <h3>100%</h3>
                                <span>Fresh</span>
                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="login-right">

                    <div className="welcome-badge">
                        🍰 Premium Bakery Since 2020
                    </div>

                    <h2>
                        Welcome Back 👋
                    </h2>

                    <p className="subtitle">
                        Login to continue ordering
                        delicious cakes & pastries.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                    >

                        <div className="input-group">

                            <label>
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                                onChange={handleChange}
                            />

                        </div>

                        <div className="input-group">

                            <label>
                                Password
                            </label>

                            <div className="password-box">

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    placeholder="Enter password"
                                    required
                                    onChange={handleChange}
                                />

                                <span
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    {showPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />}
                                </span>

                            </div>

                        </div>

                        <div className="options">

                            <label>
                                <input
                                    type="checkbox"
                                    name="remember"
                                    onChange={
                                        handleChange
                                    }
                                />
                                Remember Me
                            </label>

                            <a href="#">
                                Forgot Password?
                            </a>

                        </div>

                        <button
                            type="submit"
                            className="login-btn"
                        >
                            {loading
                                ? "Signing In..."
                                : "Login"}
                        </button>
                        <button
                            type="button"
                            className="google-btn"
                            onClick={handleGoogleLogin}
                        >
                            <FaGoogle />
                            Login with Google
                        </button>



                    </form>

                    <p className="register-link">

                        Don't have an account?

                        <Link to="/register">
                            Register
                        </Link>

                    </p>



                </div>

            </motion.div>

        </div>
    );
}

export default Login;