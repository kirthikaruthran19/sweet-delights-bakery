import "./OrderModal.css";
import { useState } from "react";

function OrderModal({ isOpen, onClose, product }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    quantity: 1,
    address: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Order Placed Successfully!\n\nProduct: ${
        product?.name || "Pastry"
      }\nCustomer: ${formData.name}`
    );

    setFormData({
      name: "",
      phone: "",
      quantity: 1,
      address: "",
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="order-modal">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <h2>Place Your Order</h2>

        {product && (
          <div className="product-details">
            <img src={product.image} alt={product.name} />
            <div>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantity"
            min="1"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            rows="4"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">
            Confirm Order
          </button>
        </form>
      </div>
    </div>
  );
}

export default OrderModal;