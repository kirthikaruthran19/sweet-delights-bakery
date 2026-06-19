import "./OrderSummary.css";

function OrderSummary({
  subtotal,
  delivery,
}) {

  const tax = Math.round(
    subtotal * 0.05
  );

  const total =
    subtotal +
    delivery +
    tax;

  return (
    <div className="order-summary">

      <h2>
        Order Summary
      </h2>

      <div className="summary-row">
        <span>
          Subtotal
        </span>

        <span>
          ₹{subtotal}
        </span>
      </div>

      <div className="summary-row">
        <span>
          Delivery Fee
        </span>

        <span>
          ₹{delivery}
        </span>
      </div>

      <div className="summary-row">
        <span>
          Tax
        </span>

        <span>
          ₹{tax}
        </span>
      </div>

      <div className="summary-total">
        <span>
          Total
        </span>

        <span>
          ₹{total}
        </span>
      </div>

    </div>
  );
}

export default OrderSummary;