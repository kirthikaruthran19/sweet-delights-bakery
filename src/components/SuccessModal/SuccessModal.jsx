import "./SuccessModal.css";
import { useNavigate } from "react-router-dom";

function SuccessModal({
    show,
    onClose,
    orderId,
    paymentStatus,
}) {
    const navigate = useNavigate();

    if (!show) return null;

    const handleContinueShopping = () => {
        onClose();
        navigate("/home");
    };

    return (
        <div className="success-overlay">

            <div className="success-modal">

                <div className="success-icon">
                    🎉
                </div>

                <h2>
                    Order Confirmed
                </h2>

                <p>
                    Thank you for ordering from Sweet Delights.
                </p>

                <div className="success-details">

                    <p>
                        <strong>
                            Order ID:
                        </strong>
                        {" "}
                        {orderId}
                    </p>

                    <p>
                        <strong>
                            Payment Status:
                        </strong>
                        {" "}
                        {paymentStatus}
                    </p>

                    <p>
                        <strong>
                            Estimated Delivery:
                        </strong>
                        {" "}
                        Today 6:00 PM
                    </p>

                </div>

                <button
                    onClick={
                        handleContinueShopping
                    }
                >
                    Continue Shopping
                </button>

            </div>

        </div>
    );
}

export default SuccessModal;