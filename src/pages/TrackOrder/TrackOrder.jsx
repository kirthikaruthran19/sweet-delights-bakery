import { useState } from "react";
import "./TrackOrder.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function TrackOrder() {
    const [orderId, setOrderId] = useState("");
    const [order, setOrder] = useState(null);
    const [error, setError] = useState("");

    const searchOrder = () => {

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

        const checkoutOrders =
            JSON.parse(
                localStorage.getItem(
                    "orders"
                )
            ) || [];

        const allOrders = [
            ...cakeOrders,
            ...eventRequests,
            ...checkoutOrders
        ];

        const found = allOrders.find(
            (item) =>
                item.bookingId?.toLowerCase() ===
                orderId.toLowerCase() ||

                item.requestId?.toLowerCase() ===
                orderId.toLowerCase() ||

                item.orderId?.toLowerCase() ===
                orderId.toLowerCase()
        );

        if (found) {
            setOrder(found);
            setError("");
        } else {
            setOrder(null);
            setError("Booking not found");
        }
    };
    return (
        <>
            <Navbar />

            <section className="track-order-page">
                <div className="track-order-container">

                    <h1>Track Your Order</h1>

                    <p>
                        Enter your Order ID to check
                        the latest status.
                    </p>

                    <div className="track-box">

                        <input
                            type="text"
                            placeholder="Enter Order ID"
                            value={orderId}
                            onChange={(e) =>
                                setOrderId(e.target.value)
                            }
                        />

                        <button onClick={searchOrder}>
                            Track Order
                        </button>

                    </div>

                    {error && (
                        <p className="error-msg">
                            {error}
                        </p>
                    )}

                    {order && (
                        <div className="order-card">

                            <h2>
                                {order.bookingId ||
                                    order.requestId ||
                                    order.orderId}
                            </h2>

                            {order.orderType === "Custom Cake" ? (

                                <>
                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.customer || order.customerName}
                                    </p>
                                    <p>
                                        <strong>Phone:</strong> {order.phone}
                                    </p>

                                    <p>
                                        <strong>Event:</strong> {order.eventType}
                                    </p>

                                    <p>
                                        <strong>Cake Flavor:</strong> {order.cakeFlavor}
                                    </p>

                                    <p>
                                        <strong>Cake Weight:</strong> {order.cakeWeight}
                                    </p>

                                    <p>
                                        <strong>Cake Shape:</strong> {order.cakeShape}
                                    </p>

                                    <p>
                                        <strong>Delivery Date:</strong> {order.deliveryDate}
                                    </p>

                                    <p>
                                        <strong>Message:</strong> {order.cakeMessage}
                                    </p>
                                </>

                            ) : order.requestId ? (

                                <>
                                    <p>
                                        <strong>Name:</strong> {order.name}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong> {order.phone}
                                    </p>

                                    <p>
                                        <strong>Event:</strong> {order.eventType}
                                    </p>

                                    <p>
                                        <strong>Guests:</strong> {order.guests}
                                    </p>

                                    <p>
                                        <strong>Date:</strong> {order.date}
                                    </p>

                                    <p>
                                        <strong>Theme:</strong> {order.theme}
                                    </p>

                                    <p>
                                        <strong>Requirements:</strong> {order.requirements}
                                    </p>
                                </>

                            ) : (

                                <>
                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.customer || order.customerName}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong> {order.phone}
                                    </p>

                                    <p>
                                        <strong>Total:</strong> ₹{order.total}
                                    </p>

                                    <p>
                                        <strong>Items:</strong>
                                    </p>

                                    <ul className="order-items-list">
                                        {order.items?.map((item, index) => (
                                            <li key={index}>
                                                {item.name} × {item.quantity}
                                            </li>
                                        ))}
                                    </ul>
                                </>

                            )}

                            <p>
                                <strong>Status:</strong>

                                <span
                                    className={`status ${(order.status || "pending").toLowerCase()}`}
                                >
                                    {order.status === "Pending" && "⏳ Pending"}

                                    {order.status === "Confirmed" && "✅ Confirmed"}

                                    {order.status === "Preparing" && "👨‍🍳 Preparing"}

                                    {order.status === "Delivered" && "🎉 Delivered"}

                                    {!order.status && "⏳ Pending"}
                                </span>
                            </p>

                            <p>
                                <strong>Created:</strong>{" "}
                                {order.createdAt || order.orderDate}
                            </p>

                        </div>
                    )}

                </div>
            </section>

            <Footer />
        </>
    );
}

export default TrackOrder;