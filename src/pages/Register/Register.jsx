import "./Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert(
        "Passwords do not match"
      );
      return;
    }

    const users =
      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || [];

    const existingUser =
      users.find(
        (user) =>
          user.email ===
          formData.email
      );

    if (existingUser) {
      alert(
        "Email already registered"
      );
      return;
    }

    users.push({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert(
      "Registration Successful!"
    );

    navigate("/");
  };

  return (
    <div className="register-container">

      <motion.div
        className="register-card"
        initial={{
          opacity: 0,
          y: 50,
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

        <div className="register-left">

          <div className="circle circle1"></div>
          <div className="circle circle2"></div>
          <div className="circle circle3"></div>

          <motion.img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
            alt="Bakery"
            className="register-image"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          <h1>Create Account</h1>

          <p>
            Join Sweet Delights and
            enjoy fresh cakes,
            pastries and exclusive
            offers.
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

        {/* RIGHT */}

        <div className="register-right">

          <div className="badge">
            🍰 Sweet Delights
          </div>

          <h2>
            Register Account
          </h2>

          <form
            onSubmit={handleSubmit}
          >

            <div className="input-box">
              <FaUser className="icon" />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="input-box">
              <FaEnvelope className="icon" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="input-box">
              <FaPhone className="icon" />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="input-box">
              <FaLock className="icon" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Password"
                required
                onChange={
                  handleChange
                }
              />

              <span
                className="eye"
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

            <div className="input-box">
              <FaLock className="icon" />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                onChange={
                  handleChange
                }
              />

              <span
                className="eye"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword
                  ? <FaEyeSlash />
                  : <FaEye />}
              </span>
            </div>

            <button
              type="submit"
              className="register-btn"
            >
              Create Account
            </button>

          </form>

          <p className="login-link">
            Already have an account?

            <Link to="/">
              Login
            </Link>
          </p>

        </div>

      </motion.div>

    </div>
  );
}

export default Register;