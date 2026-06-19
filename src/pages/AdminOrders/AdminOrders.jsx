import { useEffect, useState } from "react";
import "./AdminOrders.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function AdminOrders() {
    const [totalOrders, setTotalOrders] =
        useState(0);

    const [cakeOrderCount, setCakeOrderCount] =
        useState(0);

    const [eventRequestCount, setEventRequestCount] =
        useState(0);

    const [pendingCount, setPendingCount] =
        useState(0);

    const [preparingCount, setPreparingCount] =
        useState(0);

    const [deliveredCount, setDeliveredCount] =
        useState(0);

    const [revenue, setRevenue] =
        useState(0);

    const [search, setSearch] =
        useState("");

    const [orders, setOrders] =
        useState([]);

    const loadOrders = () => {

        const checkoutOrders =
            JSON.parse(
                localStorage.getItem("orders")
            ) || [];

        const cakeOrders =
            JSON.parse(
                localStorage.getItem(
                    "customCakeOrders"
                )
            ) || [];

        const eventRequests =
            JSON.parse(
                localStorage.getItem(
                    "eventRequests"
                )
            ) || [];
        const allOrders = [
            ...checkoutOrders,
            ...cakeOrders,
            ...eventRequests
        ];

        setTotalOrders(
            allOrders.length
        );

        setCakeOrderCount(
            cakeOrders.length
        );

        setEventRequestCount(
            eventRequests.length
        );

        setPendingCount(
            allOrders.filter(
                order =>
                    order.status === "Pending"
            ).length
        );

        setPreparingCount(
            allOrders.filter(
                order =>
                    order.status === "Preparing"
            ).length
        );

        setDeliveredCount(
            allOrders.filter(
                order =>
                    order.status === "Delivered"
            ).length
        );

        setRevenue(
            checkoutOrders.reduce(
                (sum, order) =>
                    sum +
                    (Number(order.total) || 0),
                0
            )
        );

        setOrders(
            [
                ...checkoutOrders,
                ...cakeOrders,
                ...eventRequests
            ].reverse()
        );
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const changeStatus = (
        orderId,
        status
    ) => {

        const updateStorage = (key) => {

            const data =
                JSON.parse(
                    localStorage.getItem(key)
                ) || [];

            const updated =
                data.map((item) => {

                    const id =
                        item.orderId ||
                        item.bookingId ||
                        item.requestId;

                    return id === orderId
                        ? {
                            ...item,
                            status,
                        }
                        : item;
                });

            localStorage.setItem(
                key,
                JSON.stringify(updated)
            );
        };

        updateStorage("orders");
        updateStorage("customCakeOrders");
        updateStorage("eventRequests");

        const notifications =
            JSON.parse(
                localStorage.getItem(
                    "notifications"
                )
            ) || [];

        notifications.unshift({
            id: Date.now(),
            message:
                `📦 Order ${orderId} is now ${status}`,
            time:
                new Date().toLocaleString(),
        });

        localStorage.setItem(
            "notifications",
            JSON.stringify(
                notifications
            )
        );

        loadOrders();
    };

    const filteredOrders =
        orders.filter((order) => {

            const id =
                (
                    order.orderId ||
                    order.bookingId ||
                    order.requestId ||
                    ""
                ).toLowerCase();

            const customer =
                (
                    order.customer ||
                    order.customerName ||
                    order.name ||
                    ""
                ).toLowerCase();

            return (
                id.includes(
                    search.toLowerCase()
                ) ||
                customer.includes(
                    search.toLowerCase()
                )
            );
        });

    return (
        <>
            <Navbar />

            <section className="admin-orders">

                <div className="admin-orders-container">

                    <h1>
                        Orders Management
                    </h1>
                    <div className="dashboard-cards">

                        <div className="dashboard-card">
                            <h3>📦 Total Orders</h3>
                            <p>{totalOrders}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>🎂 Cake Orders</h3>
                            <p>{cakeOrderCount}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>🎉 Event Requests</h3>
                            <p>{eventRequestCount}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>⏳ Pending</h3>
                            <p>{pendingCount}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>👨‍🍳 Preparing</h3>
                            <p>{preparingCount}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>✅ Delivered</h3>
                            <p>{deliveredCount}</p>
                        </div>

                        <div className="dashboard-card revenue">
                            <h3>💰 Revenue</h3>
                            <p>₹{revenue}</p>
                        </div>

                    </div>

                    <div className="admin-search">

                        <input
                            type="text"
                            placeholder="Search by Order ID or Customer Name..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    {filteredOrders.length === 0 ? (

                        <div className="empty-orders">
                            No Orders Found
                        </div>

                    ) : (

                        filteredOrders.map(
                            (order) => {

                                const orderId =
                                    order.orderId ||
                                    order.bookingId ||
                                    order.requestId;

                                return (

                                    <div
                                        className="admin-order-card"
                                        key={orderId}
                                    >

                                        <h3>
                                            {orderId}
                                        </h3>

                                        <p>
                                            <strong>
                                                Customer:
                                            </strong>{" "}
                                            {
                                                order.customer ||
                                                order.customerName ||
                                                order.name
                                            }
                                        </p>

                                        <p>
                                            <strong>
                                                Phone:
                                            </strong>{" "}
                                            {
                                                order.phone
                                            }
                                        </p>

                                        {order.total && (
                                            <p>
                                                <strong>
                                                    Total:
                                                </strong>{" "}
                                                ₹
                                                {
                                                    order.total
                                                }
                                            </p>
                                        )}

                                        {order.eventType && (
                                            <p>
                                                <strong>
                                                    Event:
                                                </strong>{" "}
                                                {
                                                    order.eventType
                                                }
                                            </p>
                                        )}

                                        <p>
                                            <strong>
                                                Status:
                                            </strong>{" "}

                                            <span
                                                className={`status ${(order.status || "Pending").toLowerCase()}`}
                                            >
                                                {
                                                    order.status ||
                                                    "Pending"
                                                }
                                            </span>
                                        </p>

                                        <div className="status-buttons">

                                            <button
                                                onClick={() =>
                                                    changeStatus(
                                                        orderId,
                                                        "Confirmed"
                                                    )
                                                }
                                            >
                                                Confirm
                                            </button>

                                            <button
                                                onClick={() =>
                                                    changeStatus(
                                                        orderId,
                                                        "Preparing"
                                                    )
                                                }
                                            >
                                                Preparing
                                            </button>

                                            <button
                                                onClick={() =>
                                                    changeStatus(
                                                        orderId,
                                                        "Delivered"
                                                    )
                                                }
                                            >
                                                Delivered
                                            </button>

                                        </div>

                                    </div>

                                );
                            }
                        )

                    )}

                </div>

            </section>

            <Footer />
        </>
    );
}

export default AdminOrders;