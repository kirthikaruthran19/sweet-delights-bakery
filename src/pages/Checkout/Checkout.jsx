import { useState, useEffect } from "react";
import "./Checkout.css";
import { toast } from "react-toastify";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import CartItem from "../../components/CartItem/CartItem";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import DeliveryForm from "../../components/DeliveryForm/DeliveryForm";
import PaymentMethod from "../../components/PaymentMethod/PaymentMethod";
import RecommendedProducts from "../../components/RecommendedProducts/RecommendedProducts";
import SuccessModal from "../../components/SuccessModal/SuccessModal";
import { saveOrder } from "../../utils/orders";
import {
    updateCartQuantity,
    removeFromCart,
    clearCart,
} from "../../utils/cart";

function Checkout() {
    const [cartItems, setCartItems] =
        useState([]);

    const [paymentMethod, setPaymentMethod] =
        useState("COD");

    const [showSuccess, setShowSuccess] =
        useState(false);
    const [lastOrderId, setLastOrderId] =
        useState("");

    const [paymentStatusState, setPaymentStatusState] =
        useState("");
    const [upiId, setUpiId] =
        useState("");

    const [cardNumber, setCardNumber] =
        useState("");

    const [formData, setFormData] =
        useState({
            firstName: "",
            lastName: "",
            phone: "",
            address: "",
            date: "",
            deliverySlot: "",
            message: "",
        });

    useEffect(() => {
        const cart =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        setCartItems(cart);
    }, []);

    const updateQuantity = (
        id,
        change
    ) => {
        updateCartQuantity(
            id,
            change
        );

        const updated =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        setCartItems(updated);
    };

    const removeItem = (id) => {
        removeFromCart(id);

        const updated =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        setCartItems(updated);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    const subtotal =
        cartItems.reduce(
            (total, item) =>
                total +
                item.price *
                item.quantity,
            0
        );

    const deliveryCharge = 50;

    const addRecommendedItem = (
        product
    ) => {
        const existing =
            cartItems.find(
                (item) =>
                    item.id === product.id
            );

        let updatedCart;

        if (existing) {
            updatedCart =
                cartItems.map(
                    (item) =>
                        item.id ===
                            product.id
                            ? {
                                ...item,
                                quantity:
                                    item.quantity +
                                    1,
                            }
                            : item
                );
        } else {
            updatedCart = [
                ...cartItems,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        }

        setCartItems(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(
                updatedCart
            )
        );
    };

    const placeOrder = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        if (
            formData.firstName
                .trim()
                .length < 3
        ) {
            alert(
                "First name must contain at least 3 characters."
            );
            return;
        }

        if (
            formData.lastName
                .trim()
                .length < 3
        ) {
            alert(
                "Last name must contain at least 3 characters."
            );
            return;
        }

        const phoneRegex =
            /^[6-9]\d{9}$/;

        if (
            !phoneRegex.test(
                formData.phone
            )
        ) {
            alert(
                "Enter a valid 10-digit mobile number."
            );
            return;
        }

        if (
            formData.address
                .trim()
                .length < 15
        ) {
            alert(
                "Please enter a complete delivery address."
            );
            return;
        }

        if (!formData.date) {
            alert(
                "Please select a delivery date."
            );
            return;
        }

        if (!formData.deliverySlot) {
            alert(
                "Please select a delivery slot."
            );
            return;
        }

        if (
            paymentMethod ===
            "ONLINE" &&
            !upiId &&
            !cardNumber
        ) {
            alert(
                "Enter UPI ID or Card Number."
            );
            return;
        }

        if (
            paymentMethod ===
            "ONLINE" &&
            upiId &&
            !/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(
                upiId
            )
        ) {
            alert(
                "Enter a valid UPI ID."
            );
            return;
        }

        if (
            paymentMethod ===
            "ONLINE" &&
            cardNumber &&
            !/^\d{16}$/.test(
                cardNumber
            )
        ) {
            alert(
                "Card number must be 16 digits."
            );
            return;
        }

        if (
            !formData.firstName ||
            !formData.lastName ||
            !formData.phone ||
            !formData.address
        ) {
            alert(
                "Please fill all delivery details."
            );
            return;
        }
        const transactionId =
            paymentMethod === "ONLINE"
                ? `TXN-${Date.now()}`
                : null;

        const paymentStatus =
            paymentMethod === "ONLINE"
                ? "Paid"
                : "Pending";
        const order = {

            orderId:
                "ORD-" +
                Math.floor(
                    100000 +
                    Math.random() * 900000
                ),

            customer:
                formData.firstName +
                " " +
                formData.lastName,

            phone: formData.phone,

            address: formData.address,

            deliveryDate:
                formData.date,

            deliverySlot:
                formData.deliverySlot,

            items: cartItems,

            paymentMethod,

            paymentStatus,

            transactionId,

            total:
                subtotal +
                deliveryCharge,

            status: "Pending",

            orderDate:
                new Date().toLocaleString(),
        };
        saveOrder(order);
        setLastOrderId(
            order.orderId
        );

        setPaymentStatusState(
            paymentStatus
        );
        const notifications =
            JSON.parse(
                localStorage.getItem(
                    "notifications"
                )
            ) || [];

        notifications.unshift({
            id: Date.now(),

            message:
                `🎉 Order ${order.orderId} placed successfully`,

            time:
                new Date().toLocaleString(),
        });

        if (paymentMethod === "ONLINE") {

            notifications.unshift({
                id: Date.now() + 1,

                message:
                    `💳 Payment successful for ${order.orderId}`,

                time:
                    new Date().toLocaleString(),
            });

        }

        localStorage.setItem(
            "notifications",
            JSON.stringify(
                notifications
            )
        );

        if (
            paymentMethod === "ONLINE"
        ) {
            toast.success(
                `🎉 Payment Successful! Order ID: ${order.orderId}`
            );
        } else {
            toast.success(
                `🎉 Order Placed Successfully! Order ID: ${order.orderId}`
            );
        }
        const allOrders =
            JSON.parse(
                localStorage.getItem(
                    "allOrders"
                )
            ) || [];

        const orderId =
            `ORD-${Date.now()}`;

        const newOrder = {

            orderId,

            orderType:
                "Cart Order",

            customerName:
                `${formData.firstName} ${formData.lastName}`,

            phone:
                formData.phone,

            address:
                formData.address,

            deliveryDate:
                formData.date,

            deliverySlot:
                formData.deliverySlot,

            items:
                cartItems,

            paymentMethod,

            paymentStatus,

            transactionId,

            total:
                subtotal + deliveryCharge,

            status:
                "Pending",

            createdAt:
                new Date().toLocaleString(),
        };

        allOrders.push(newOrder);
        

        window.dispatchEvent(
            new Event("storage")
        );

        localStorage.setItem(
            "allOrders",
            JSON.stringify(allOrders)
        );

        clearCart();

        setCartItems([]);

        setShowSuccess(true);
    };
    return (
        <>
            <Navbar />

            <section className="checkout-page">

                <div className="checkout-container">

                    <div className="checkout-header">

                        <h1>Shopping Cart</h1>

                        <p>
                            Review your order and complete checkout
                        </p>

                    </div>

                    <div className="section-title">
                        <span>1</span>
                        <h2>Cart Items</h2>
                    </div>

                    <div className="checkout-grid">

                        {/* LEFT */}

                        <div className="checkout-left">

                            <div className="cart-section">



                                {cartItems.length ===
                                    0 ? (
                                    <div className="empty-cart">
                                        Your cart is
                                        empty
                                    </div>
                                ) : (
                                    cartItems.map(
                                        (item) => (
                                            <CartItem
                                                key={item.id}
                                                item={item}
                                                updateQuantity={
                                                    updateQuantity
                                                }
                                                removeItem={
                                                    removeItem
                                                }
                                            />
                                        )
                                    )
                                )}

                            </div>

                            <RecommendedProducts
                                addRecommendedItem={
                                    addRecommendedItem
                                }
                            />

                            <DeliveryForm
                                formData={
                                    formData
                                }
                                handleChange={
                                    handleChange
                                }
                            />

                            <PaymentMethod
                                selected={
                                    paymentMethod
                                }
                                setSelected={
                                    setPaymentMethod
                                }
                            />



                        </div>

                        {/* RIGHT */}

                        <div className="checkout-right">

                            <OrderSummary
                                subtotal={subtotal}
                                delivery={deliveryCharge}
                            />

                            {paymentMethod === "ONLINE" && (
                                <div className="online-payment-box">

                                    <h3>Payment Details</h3>

                                    <input
                                        type="text"
                                        placeholder="Enter UPI ID"
                                        value={upiId}
                                        onChange={(e) =>
                                            setUpiId(e.target.value)
                                        }
                                    />

                                    <input
                                        type="text"
                                        placeholder="Enter Card Number"
                                        value={cardNumber}
                                        onChange={(e) =>
                                            setCardNumber(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>
                            )}

                            <button
                                className="place-order-btn"
                                onClick={placeOrder}
                            >
                                {paymentMethod === "ONLINE"
                                    ? "Pay & Place Order"
                                    : "Place Order"}
                            </button>

                        </div>

                    </div>

                </div>

            </section>


            <SuccessModal
                show={showSuccess}
                onClose={() =>
                    setShowSuccess(false)
                }
                orderId={lastOrderId}
                paymentStatus={paymentStatusState}
            />

            <Footer />
        </>
    );
}

export default Checkout;