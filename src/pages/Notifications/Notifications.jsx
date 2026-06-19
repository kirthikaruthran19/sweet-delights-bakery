import "./Notifications.css";

import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
    FaBell,
    FaTrash,
    FaCheckCircle,
    FaGift,
    FaCreditCard,
    FaBirthdayCake,
} from "react-icons/fa";

function Notifications() {

    const [notifications, setNotifications] =
        useState([]);

    useEffect(() => {

        const loadNotifications = () => {

            const savedNotifications =
                JSON.parse(
                    localStorage.getItem(
                        "notifications"
                    )
                ) || [];

            setNotifications(
                savedNotifications
            );
        };

        loadNotifications();

        window.addEventListener(
            "storage",
            loadNotifications
        );

        return () =>
            window.removeEventListener(
                "storage",
                loadNotifications
            );

    }, []);

    const clearNotifications = () => {

        localStorage.removeItem(
            "notifications"
        );

        setNotifications([]);

        window.dispatchEvent(
            new Event("storage")
        );
    };

    const getNotificationIcon = (
        type
    ) => {

        switch (type) {

            case "offer":
                return <FaGift />;

            case "payment":
                return <FaCreditCard />;

            case "order":
                return <FaBirthdayCake />;

            default:
                return (
                    <FaCheckCircle />
                );
        }
    };

    return (
        <>
            <Navbar />

            <section className="notifications-page">

                <div className="notifications-header">

                    <span>
                        🔔 Notifications Center
                    </span>

                    <h1>
                        Your Notifications
                    </h1>

                    <p>
                        Stay updated with
                        orders, payments,
                        offers and bakery
                        announcements.
                    </p>

                </div>

                <div className="notifications-container">

                    <div className="notifications-top">

                        <h2>
                            <FaBell />
                            Recent Notifications
                        </h2>

                        {notifications.length >
                            0 && (

                                <button
                                    className="clear-btn"
                                    onClick={
                                        clearNotifications
                                    }
                                >
                                    <FaTrash />
                                    Clear All
                                </button>

                            )}

                    </div>

                    {notifications.length ===
                        0 ? (

                        <div className="empty-notifications">

                            <FaBell />

                            <h3>
                                No Notifications Yet
                            </h3>

                            <p>
                                Order updates,
                                offers and
                                announcements
                                will appear here.
                            </p>

                        </div>

                    ) : (

                        <div className="notifications-list">

                            {notifications.map(
                                (
                                    notification
                                ) => (

                                    <div
                                        key={
                                            notification.id
                                        }
                                        className="notification-card"
                                    >

                                        <div className="notification-icon">

                                            {
                                                getNotificationIcon(
                                                    notification.type
                                                )
                                            }

                                        </div>

                                        <div className="notification-content">

                                            <h4>
                                                {
                                                    notification.title
                                                }
                                            </h4>

                                            <p>
                                                {
                                                    notification.message
                                                }
                                            </p>

                                            <span>
                                                {
                                                    notification.time
                                                }
                                            </span>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Notifications;