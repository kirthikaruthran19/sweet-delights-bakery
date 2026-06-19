import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import "./MyOrders.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] =
        useState(null);
    useEffect(() => {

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

            setOrders(
                [
                    ...checkoutOrders,
                    ...cakeOrders,
                    ...eventRequests
                ].reverse()
            );
        };

        loadOrders();

        window.addEventListener(
            "focus",
            loadOrders
        );

        return () =>
            window.removeEventListener(
                "focus",
                loadOrders
            );

    }, []);
    const downloadInvoice = (order) => {

        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text(
            "Sweet Delights Bakery",
            20,
            20
        );

        doc.setFontSize(14);

        doc.text(
            `Invoice No: INV-${order.orderId || order.bookingId || order.requestId}`,
            20,
            40
        );

        doc.text(
            `Customer: ${order.customerName || order.name}`,
            20,
            55
        );

        doc.text(
            `Phone: ${order.phone}`,
            20,
            70
        );

        let y = 90;

        doc.text(
            "Items:",
            20,
            y
        );

        y += 15;

        order.items?.forEach((item) => {

            doc.text(
                `${item.name} x ${item.quantity}`,
                25,
                y
            );

            y += 12;
        });

        y += 10;

        doc.text(
            `Total: ₹${order.total}`,
            20,
            y
        );

        y += 15;

        doc.text(
            "Estimated Delivery: 30-45 Minutes",
            20,
            y
        );

        y += 15;

        doc.text(
            "Thank you for choosing Sweet Delights Bakery",
            20,
            y
        );

        doc.save(
            `Invoice-${order.orderId || "Order"}.pdf`
        );
    };
    return (
        <>
            <Navbar />

            <section className="my-orders-page">

                <div className="my-orders-container">

                    <h1>My Orders</h1>

                    <p>
                        View all your custom cake
                        bookings and track their
                        status.
                    </p>

                    {orders.length === 0 ? (

                        <div className="empty-orders">
                            No Orders Found
                        </div>

                    ) : (

                        <div className="orders-grid">

                            {orders.map(
                                (order, index) => (

                                    <div
                                        className="order-card"
                                        key={index}
                                    >

                                        <div className="order-header">

                                            <h3>
                                                {
                                                    order.orderId ||
                                                    order.bookingId ||
                                                    order.requestId
                                                }
                                            </h3>

                                            <span
                                                className={`status ${(order.status || "pending").toLowerCase()}`}
                                            >
                                                {order.status === "Pending" && "⏳ Pending"}
                                                {order.status === "Confirmed" && "✅ Confirmed"}
                                                {order.status === "Preparing" && "👨‍🍳 Preparing"}
                                                {order.status === "Delivered" && "🎉 Delivered"}
                                                {!order.status && "⏳ Pending"}
                                            </span>

                                        </div>

                                        <div className="order-info">

                                            {order.bookingId ? (
                                                <>
                                                    <strong>Customer:</strong>{" "}
                                                    {order.customerName || order.customer || order.name}

                                                    <p>
                                                        <strong>Phone:</strong>{" "}
                                                        {order.phone}
                                                    </p>

                                                    <p>
                                                        <strong>Event:</strong>{" "}
                                                        {order.eventType}
                                                    </p>

                                                    <p>
                                                        <strong>Cake:</strong>{" "}
                                                        {order.cakeFlavor}
                                                    </p>

                                                    <p>
                                                        <strong>Weight:</strong>{" "}
                                                        {order.cakeWeight}
                                                    </p>
                                                </>

                                            ) : order.requestId ? (

                                                <>
                                                    <p>
                                                        <strong>Name:</strong>{" "}
                                                        {order.name}
                                                    </p>

                                                    <p>
                                                        <strong>Phone:</strong>{" "}
                                                        {order.phone}
                                                    </p>

                                                    <p>
                                                        <strong>Event:</strong>{" "}
                                                        {order.eventType}
                                                    </p>

                                                    <p>
                                                        <strong>Guests:</strong>{" "}
                                                        {order.guests}
                                                    </p>

                                                    <p>
                                                        <strong>Date:</strong>{" "}
                                                        {order.date}
                                                    </p>

                                                    <p>
                                                        <strong>Theme:</strong>{" "}
                                                        {order.theme}
                                                    </p>
                                                </>

                                            ) : (

                                                <>
                                                    <strong>Customer:</strong>{" "}
                                                    {order.customerName || order.customer || order.name}

                                                    <p>
                                                        <strong>Phone:</strong>{" "}
                                                        {order.phone}
                                                    </p>

                                                    <p>
                                                        <strong>Total:</strong>{" "}
                                                        ₹{order.total}
                                                    </p>

                                                    <p>
                                                        <strong>Items:</strong>
                                                    </p>

                                                    {order.items?.map(
                                                        (item, index) => (
                                                            <p key={index}>
                                                                {item.name} × {item.quantity}
                                                            </p>
                                                        )
                                                    )}
                                                </>

                                            )}
                                            <p>
                                                <strong>Created:</strong>{" "}
                                                {order.createdAt ||
                                                    order.orderDate}
                                            </p>

                                        </div>
                                        <button
                                            className="invoice-btn"
                                            onClick={() =>
                                                setSelectedOrder(order)
                                            }
                                        >
                                            View Invoice
                                        </button>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </section>
            {selectedOrder && (
                <div
                    className="invoice-overlay"
                    onClick={() =>
                        setSelectedOrder(null)
                    }
                >
                    <div
                        className="invoice-modal"
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >
                        <button
                            className="close-invoice"
                            onClick={() =>
                                setSelectedOrder(null)
                            }
                        >
                            ✕
                        </button>

                        <h2>🧁 Sweet Delights Bakery</h2>

                        <p className="invoice-tagline">
                            Freshly Baked Happiness Every Day
                        </p>

                        <h3>
                            Invoice
                        </h3>

                        <p>
                            <strong>Order ID:</strong>{" "}
                            {selectedOrder.orderId ||
                                selectedOrder.bookingId ||
                                selectedOrder.requestId}
                        </p>

                        <p>
                            <strong>Customer:</strong>{" "}
                            {selectedOrder.customerName ||
                                selectedOrder.customer ||
                                selectedOrder.name}
                        </p>

                        <p>
                            <strong>Phone:</strong>{" "}
                            {selectedOrder.phone}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {selectedOrder.status}
                        </p>
                        <p>
                            <strong>Payment:</strong> Paid ✅
                        </p>

                        <p>
                            <strong>Delivery:</strong> Free 🚚
                        </p>

                        <hr />

                        {selectedOrder.items?.map(
                            (item, index) => (
                                <p key={index}>
                                    {item.name} ×{" "}
                                    {item.quantity}
                                </p>
                            )
                        )}

                        <hr />

                        {selectedOrder.total ? (

                            <h3>
                                Total: ₹{selectedOrder.total}
                            </h3>

                        ) : selectedOrder.bookingId ? (

                            <h3>
                                Custom Cake Price will be shared after confirmation
                            </h3>

                        ) : selectedOrder.requestId ? (

                            <h3>
                                Event Quotation will be shared by our team
                            </h3>

                        ) : null}
                        <button
                            className="download-invoice-btn"
                            onClick={() =>
                                downloadInvoice(selectedOrder)
                            }
                        >
                            📄 Download Invoice PDF
                        </button>

                        <p>
                            <strong>Estimated Delivery:</strong>
                            {" "}30-45 Minutes
                        </p>

                        <p>
                            <strong>Date:</strong>
                            {" "}
                            {selectedOrder.createdAt ||
                                selectedOrder.orderDate}
                        </p>

                        <p className="invoice-thanks">
                            Thank you for ordering with
                            Sweet Delights Bakery ❤️
                        </p>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}

export default MyOrders;