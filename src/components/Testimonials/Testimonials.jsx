import "./Testimonials.css";

import Customer1 from "../../assets/images/testimonials/customer1.jpg";
import Customer2 from "../../assets/images/testimonials/customer2.jpg";
import Customer3 from "../../assets/images/testimonials/customer3.jpg";

const testimonials = [
  {
    id: 1,
    image: Customer1,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    review:
      "The best chocolate truffle I have ever had! The delivery was perfectly on time and the packaging kept the cake completely intact. Highly recommend!",
  },
  {
    id: 2,
    image: Customer2,
    name: "Michael Roberts",
    role: "Event Booking",
    review:
      "We ordered a custom themed cake for my daughter's birthday. It looked absolutely stunning and tasted heavenly. Thank you for making her day special.",
  },
  {
    id: 3,
    image: Customer3,
    name: "Emily Chen",
    role: "Verified Buyer",
    review:
      "Their macarons are to die for! So fresh and the perfect texture. The hygiene and quality standards tasted heavenly they maintain are truly impressive.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="testimonials-container">

        <h2>What Our Customers Say</h2>

        <div className="testimonials-grid">

          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.id}>

              <div className="stars">
                ★★★★★
              </div>

              <p className="review">
                "{item.review}"
              </p>

              <div className="customer">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;