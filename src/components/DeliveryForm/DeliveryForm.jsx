import "./DeliveryForm.css";

function DeliveryForm({
  formData,
  handleChange,
}) {
  return (
    <div className="delivery-form">

      <div className="section-title">
        <span>2</span>
        <h2>
          Delivery Information
        </h2>
      </div>

      <div className="form-grid">

        <div className="form-group">
          <label>
            First Name
          </label>

          <input
            type="text"
            name="firstName"
            value={
              formData.firstName
            }
            onChange={
              handleChange
            }
          />
        </div>

        <div className="form-group">
          <label>
            Last Name
          </label>

          <input
            type="text"
            name="lastName"
            value={
              formData.lastName
            }
            onChange={
              handleChange
            }
          />
        </div>

      </div>

      <div className="form-group">
        <label>
          Phone Number
        </label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>
          Complete Address
        </label>

        <textarea
          rows="5"
          name="address"
          value={
            formData.address
          }
          onChange={
            handleChange
          }
        />
      </div>

      <div className="form-grid">

        <div className="form-group">
          <label>
            Delivery Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">


          <div className="delivery-slot-wrapper">

            <label>
              Delivery Slot
            </label>

            <div className="delivery-slots">

              <div
                className={`slot-card ${formData.deliverySlot === "Morning"
                  ? "active"
                  : ""
                  }`}
                onClick={() =>
                  handleChange({
                    target: {
                      name: "deliverySlot",
                      value: "Morning",
                    },
                  })
                }
              >
                <h4>Morning</h4>
                <p>9 AM - 12 PM</p>
              </div>

              <div
                className={`slot-card ${formData.deliverySlot === "Afternoon"
                  ? "active"
                  : ""
                  }`}
                onClick={() =>
                  handleChange({
                    target: {
                      name: "deliverySlot",
                      value: "Afternoon",
                    },
                  })
                }
              >
                <h4> Afternoon</h4>
                <p>12 PM - 4 PM</p>
              </div>

              <div
                className={`slot-card ${formData.deliverySlot === "Evening"
                  ? "active"
                  : ""
                  }`}
                onClick={() =>
                  handleChange({
                    target: {
                      name: "deliverySlot",
                      value: "Evening",
                    },
                  })
                }
              >
                <h4>Evening</h4>
                <p>4 PM - 8 PM</p>
              </div>

            </div>

          </div>
        </div>

      </div>

      <div className="form-group">
        <label>
          Message On Cake
          (Optional)
        </label>

        <input
          type="text"
          name="message"
          value={
            formData.message
          }
          onChange={
            handleChange
          }
        />
      </div>

    </div>
  );
}

export default DeliveryForm;