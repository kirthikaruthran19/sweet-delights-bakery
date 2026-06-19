import "./Pastries.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../utils/cart";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import Testimonials from "../../components/Testimonials/Testimonials";
import BehindTheScenes from "../../components/BehindTheScenes/BehindTheScenes";


import creamPuff from "../../assets/images/Pastries/cream-puff.jpg";
import cupcakes from "../../assets/images/Pastries/cupcakes.jpg";
import cheesecakes from "../../assets/images/Pastries/cheesecakes.jpg";
import macarons from "../../assets/images/Pastries/macarons.jpg";

import croissant from "../../assets/images/Pastries/croissant.jpg";
import eclair from "../../assets/images/Pastries/eclair.jpg";
import tart from "../../assets/images/Pastries/strawberry-tart.jpg";
import creamPuffCard from "../../assets/images/Pastries/cream-puff-card.jpg";
import baklava from "../../assets/images/Pastries/baklava.jpg";
import appleTurnover from "../../assets/images/Pastries/apple-turnover.jpg";
import cheeseDanish from "../../assets/images/Pastries/cheese-danish.jpg";
import donutPastry from "../../assets/images/Pastries/donut-pastry.jpg";
import milleFeuille from "../../assets/images/Pastries/mille-feuille.jpg";
import bananaSlice from "../../assets/images/Pastries/banana-pastry-slice.jpg";

import birthdayCake1 from "../../assets/images/Pastries/birthday-cake-1.jpg";
import birthdayCake2 from "../../assets/images/Pastries/birthday-cake-2.jpg";

function Pastries() {
  const navigate = useNavigate();
  const handleAddCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });

    navigate("/checkout");
  };
  const pastries = [
    {
      id: 1,
      name: "Croissant",
      price: 85,
      category: "Flaky",
      image: croissant,
      description: "Classic butter-laminated dough."
    },
    {
      id: 2,
      name: "Chocolate Éclair",
      price: 90,
      category: "Choux",
      image: eclair,
      description: "Vanilla bean cream and dark chocolate."
    },
    {
      id: 3,
      name: "Strawberry Tart",
      price: 100,
      category: "Seasonal",
      image: tart,
      description: "Fresh berries and silky cream."
    },
    {
      id: 4,
      name: "Cream Puff",
      price: 100,
      category: "Choux",
      image: creamPuffCard,
      description: "Freshly whipped chantilly cream."
    },
    {
      id: 5,
      name: "Baklava",
      price: 100,
      category: "Phyllo",
      image: baklava,
      description: "Pistachios, walnuts and honey."
    },
    {
      id: 6,
      name: "Apple Turnover",
      price: 100,
      category: "Puff",
      image: appleTurnover,
      description: "Sugar-crusted puff pastry."
    },
    {
      id: 7,
      name: "Cheese Danish",
      price: 100,
      category: "Flaky",
      image: cheeseDanish,
      description: "Sweet cream cheese center."
    },
    {
      id: 8,
      name: "Donut Pastry",
      price: 100,
      category: "Yeasted",
      image: donutPastry,
      description: "Wild honey glaze."
    },
    {
      id: 9,
      name: "Mille-Feuille",
      price: 100,
      category: "Puff",
      image: milleFeuille,
      description: "Rich crème mousseline."
    },
    {
      id: 10,
      name: "Banana Pastry ",
      price: 100,
      category: "Sweet Slices",
      image: bananaSlice,
      description: "Caramelized fruit topping."
    }
  ];
  const categories = [
    "All",
    "Flaky",
    "Choux",
    "Puff",
    "Sweet Slices",
    "Seasonal",
    "Phyllo",
    "Yeasted"
  ];

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [showEventModal, setShowEventModal] =
    useState(false);
  const [eventForm, setEventForm] = useState({
    name: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    theme: "",
    requirements: ""
  });
  const filteredPastries =
    activeFilter === "All"
      ? pastries
      : pastries.filter(
        pastry => pastry.category === activeFilter
      );


  const handleChange = (e) => {
    setEventForm({
      ...eventForm,
      [e.target.name]: e.target.value
    });
  };

  const handleEventSubmit = (e) => {
    e.preventDefault();

    const requestId =
      `EVENT-${Date.now()}`;

    const newRequest = {

      requestId,

      orderType:
        "Event Catering",

      name:
        eventForm.name,

      phone:
        eventForm.phone,

      eventType:
        eventForm.eventType,

      date:
        eventForm.date,

      guests:
        eventForm.guests,

      theme:
        eventForm.theme,

      requirements:
        eventForm.requirements,

      status:
        "Pending",

      createdAt:
        new Date().toLocaleString(),
    };

    const existingRequests =
      JSON.parse(
        localStorage.getItem(
          "eventRequests"
        )
      ) || [];

    existingRequests.push(newRequest);

    localStorage.setItem(
      "eventRequests",
      JSON.stringify(existingRequests)
    );

    alert(
      `🎉 Event Request Submitted!

Request ID:
${requestId}

Status:
Pending

Save this Request ID for tracking.`
    );

    setEventForm({
      name: "",
      phone: "",
      eventType: "",
      date: "",
      guests: "",
      theme: "",
      requirements: ""
    });

    setShowEventModal(false);
  };
  return (
    <>
      <Navbar />

      <section className="pastries-hero">
        <div className="pastries-gallery">
          <div className="gallery-item">
            <img src={creamPuff} alt="Cream Puff" />
          </div>

          <div className="gallery-item">
            <img src={cupcakes} alt="Cupcakes" />
          </div>

          <div className="gallery-item">
            <img src={cheesecakes} alt="Cheesecakes" />
          </div>

          <div className="gallery-item">
            <img src={macarons} alt="Macarons" />
          </div>
        </div>
      </section>
      <section className="morning-collection">

        <div className="collection-header">

          <h2>The Morning Collection</h2>

          <p>
            Explore our curated selection of hand-rolled pastries,
            baked daily using traditional French methods and premium
            stone-ground flour.
          </p>

          <div className="collection-filters">

            {categories.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() =>
                  setActiveFilter(filter)
                }
              >
                {filter}
              </button>
            ))}

          </div>

        </div>

        <div className="collection-grid">

          {filteredPastries.map((item) => (

            <div
              className="pastry-card"
              key={item.id}
            >
              <div className="pastry-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <span>
                  {item.category}
                </span>

              </div>

              <div className="pastry-content">

                <div className="pastry-top">

                  <h3>{item.name}</h3>

                  <h4>₹{item.price}</h4>

                </div>

                <p>
                  {item.description}
                </p>

                <button
                  className="order-btn"
                  onClick={() => handleAddCart(item)}
                >
                  Order Now
                </button>


              </div>
            </div>

          ))}

        </div>

      </section>

      <Testimonials />
      {/* Behind The Scenes */}
      <BehindTheScenes />
      <section className="events-section">

        <div className="events-container">

          <div className="events-images">

            <div className="event-image">
              <img
                src={birthdayCake1}
                alt="Birthday Cake"
              />
            </div>

            <div className="event-image">
              <img
                src={birthdayCake2}
                alt="Party Cake"
              />
            </div>

          </div>

          <div className="events-content">

            <span className="event-badge">
              🎉 Special Events
            </span>

            <h2>
              We accept birthday party &
              event orders
            </h2>

            <p>
              Make your celebrations unforgettable
              with our exquisite range of custom cakes.
              From intimate birthdays to grand gatherings,
              we bring your sweet visions to life.
            </p>

            <ul className="event-features">

              <li>
                ✓ Customized Birthday Cakes
              </li>

              <li>
                ✓ Unique Themed Designs
              </li>

              <li>
                ✓ Bulk Party Orders &
                Dessert Tables
              </li>

            </ul>

            <button
              className="event-btn"
              onClick={() => setShowEventModal(true)}
            >
              Book Event
            </button>
          </div>

        </div>

      </section>
      {showEventModal && (
        <div className="event-modal-overlay">
          <div className="event-modal">

            <button
              className="close-btn"
              onClick={() => setShowEventModal(false)}
            >
              ✕
            </button>

            <h2>Request Event Quote</h2>

            <form
              className="event-form"
              onSubmit={handleEventSubmit}
            >

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={eventForm.name}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={eventForm.phone}
                onChange={handleChange}
                required
              />

              <select
                name="eventType"
                value={eventForm.eventType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Event Type
                </option>

                <option>Birthday</option>
                <option>Wedding</option>
                <option>Anniversary</option>
                <option>Corporate Event</option>
              </select>

              <input
                type="date"
                name="date"
                value={eventForm.date}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="guests"
                placeholder="Number of Guests"
                value={eventForm.guests}
                onChange={handleChange}
                required
              />

              <textarea
                name="theme"
                placeholder="Theme Description"
                rows="3"
                value={eventForm.theme}
                onChange={handleChange}
              />

              <textarea
                name="requirements"
                placeholder="Additional Requirements"
                rows="3"
                value={eventForm.requirements}
                onChange={handleChange}
              />

              <button
                type="submit"
                className="submit-event-btn"
              >
                Submit Request
              </button>

            </form>

          </div>
        </div>
      )}
      <Footer />
    </>
  );
}

export default Pastries;