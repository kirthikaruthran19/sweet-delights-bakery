import "./PaymentMethod.css";

function PaymentMethod({
  selected,
  setSelected,
}) {
  return (
    <div className="payment-method">

      <div className="section-title">
        <span>3</span>

        <h2>
          Payment Method
        </h2>
      </div>

      <div
        className={`payment-card ${
          selected === "ONLINE"
            ? "active"
            : ""
        }`}
        onClick={() =>
          setSelected("ONLINE")
        }
      >

        <input
          type="radio"
          checked={
            selected === "ONLINE"
          }
          readOnly
        />

        <div>

          <h3>
            Pay Online
          </h3>

          <p>
            Credit/Debit Card,
            UPI, Net Banking
            or Wallet
          </p>

        </div>

      </div>

      <div
        className={`payment-card ${
          selected === "COD"
            ? "active"
            : ""
        }`}
        onClick={() =>
          setSelected("COD")
        }
      >

        <input
          type="radio"
          checked={
            selected ===
            "COD"
          }
          readOnly
        />

        <div>

          <h3>
            Cash On Delivery
          </h3>

          <p>
            Pay when your
            order arrives
          </p>

        </div>

      </div>

    </div>
  );
}

export default PaymentMethod;