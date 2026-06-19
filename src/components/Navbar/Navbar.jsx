import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaBirthdayCake,
  FaShoppingBag,
  FaBell,
} from "react-icons/fa";

function Navbar() {

  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [cartCount, setCartCount] =
    useState(0);

  const [notificationCount,
    setNotificationCount] =
    useState(0);

  const handleLogout = () => {

    const confirmLogout =
      window.confirm(
        "Are you sure you want to logout?"
      );

    if (confirmLogout) {

      localStorage.removeItem(
        "currentUser"
      );

      navigate("/");

    }
  };

  useEffect(() => {

    const updateCounts = () => {

      const cart =
        JSON.parse(
          localStorage.getItem(
            "cart"
          )
        ) || [];

      setCartCount(
        cart.length
      );

      const notifications =
        JSON.parse(
          localStorage.getItem(
            "notifications"
          )
        ) || [];

      setNotificationCount(
        notifications.length
      );
    };

    updateCounts();

    window.addEventListener(
      "storage",
      updateCounts
    );

    return () =>
      window.removeEventListener(
        "storage",
        updateCounts
      );

  }, []);

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">

        <FaBirthdayCake
          className="logo-icon"
        />

        <h2>
          Sweet Delights
        </h2>

      </div>

      {/* NAV LINKS */}

      <ul className="nav-links">

        <li>
          <NavLink to="/home">
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/cake">
            Cakes
          </NavLink>
        </li>

        <li>
          <NavLink to="/pastries">
            Pastries
          </NavLink>
        </li>

        <li>
          <NavLink to="/about">
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact">
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink to="/track-order">
            Track Order
          </NavLink>
        </li>

        <li>
          <NavLink to="/my-orders">
            My Orders
          </NavLink>
        </li>

      </ul>

      {/* RIGHT SIDE */}

      <div className="navbar-actions">

        {/* NOTIFICATIONS */}

        <NavLink
          to="/notifications"
          className="notification-link"
        >

          <FaBell />

          {notificationCount > 0 && (

            <span className="notification-badge">

              {notificationCount}

            </span>

          )}

        </NavLink>

        {/* CART */}

        <div
          className="cart"
          onClick={() =>
            navigate("/checkout")
          }
        >

          <FaShoppingBag
            className="cart-icon"
          />

          <span>
            Cart ({cartCount})
          </span>

        </div>

        {/* USER */}

        <div
          className="logout"
          onClick={handleLogout}
        >

          <div className="user-avatar">

            {currentUser?.name
              ?.charAt(0)
              .toUpperCase() || "U"}

          </div>

          <p className="logout-text">
            LOGOUT
          </p>

          <span className="user-name">

            Welcome,
            {" "}
            {currentUser?.name ||
              "User"}

          </span>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;